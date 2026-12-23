import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { openDb, rpc } from '../server.mjs';

let db;
const T = {}, ID = {};
const call = (fn, who, args = {}) => rpc(db, 'cb_' + fn, { p_token: T[who], ...args });
const fails = (p, re) => assert.rejects(p, re);
const rewind = () => db.exec("update game.attacks set started_at = started_at - interval '30 seconds'; update game.duels set a_started = a_started - interval '30 seconds', b_started = b_started - interval '30 seconds'");
before(async () => {
  db = await openDb();
  for (const n of ['Alice', 'Bob', 'Chloe', 'Eve']) { const r = await rpc(db, 'cb_register', { p_name: n, p_password: 'motdepasse' + n }); T[n] = r.token; ID[n] = r.me.id; }
});
after(() => db.close());

test('comptes : doublon, mot de passe, session', async () => {
  await fails(rpc(db, 'cb_register', { p_name: 'ALICE', p_password: 'xxxxxxxxx' }), /déjà pris/);
  await fails(rpc(db, 'cb_register', { p_name: '<b>x</b>', p_password: 'xxxxxxxxx' }), /Pseudo/);
  await fails(rpc(db, 'cb_me', { p_token: 'faux' }), /SESSION/);
  assert.equal((await rpc(db, 'cb_login', { p_name: 'alice', p_password: 'motdepasseAlice' })).me.name, 'Alice');
});
test('le blocage après 8 échecs fonctionne', async () => {
  for (let i = 0; i < 8; i++) assert.match((await rpc(db, 'cb_login', { p_name: 'Eve', p_password: 'non' })).error, /incorrect/);
  assert.match((await rpc(db, 'cb_login', { p_name: 'Eve', p_password: 'motdepasseEve' })).error, /Trop/);
});
test('les tables et fonctions internes sont inaccessibles au public', async () => {
  for (const q of ['select * from game.users', 'select game.open_session(1)', 'select game.profile(1)'])
    await fails(db.transaction(async t => { await t.exec('set local role anon'); await t.query(q); }), /permission denied/);
});
test('progression : verrou, étoiles, pièces, bonus', async () => {
  await fails(call('submit_level', 'Alice', { p_level: 2, p_score: 5000 }), /verrouillé/);
  let me = await call('submit_level', 'Alice', { p_level: 1, p_score: 300000 });
  assert.equal(me.progress[1].stars, 3); assert.equal(me.coins, 230);
  me = await call('submit_level', 'Alice', { p_level: 1, p_score: 10 });
  assert.equal(me.progress[1].stars, 3); assert.equal(me.coins, 230);
  await fails(call('spend', 'Alice', { p_item: 'hammer' }), /Plus de marteau/);
  await fails(call('buy', 'Alice', { p_item: 'hammer' }), /Pas assez/);
  await fails(call('buy', 'Alice', { p_item: 'moves' }), /inconnu/);
  await db.query('update game.users set coins = 260 where lower(name) = $1', ['alice']);
  me = await call('buy', 'Alice', { p_item: 'shuffle2' }); assert.equal(me.coins, 10); assert.equal(me.shuffle, 1);
  me = await call('spend', 'Alice', { p_item: 'shuffle' }); assert.equal(me.coins, 10); assert.equal(me.shuffle, 0);
  await fails(call('spend', 'Alice', { p_item: 'shuffle' }), /Plus de mélange/);
  await db.query('update game.users set coins = 200 where lower(name) = $1', ['alice']);
  assert.equal((await call('gift', 'Alice')).coins, 230);
  await fails(call('gift', 'Alice'), /déjà/);
});
test('guilde : création, adhésion, rôles', async () => {
  await call('guild_create', 'Alice', { p_name: 'Les Croqueurs', p_emblem: 1, p_description: 'Salut', p_open: false });
  assert.equal((await call('guild_search', 'Bob', { p_query: 'croq' })).length, 0);
  const g = await call('guild_get', 'Alice');
  await fails(call('guild_join', 'Bob', { p_guild: g.guild.id }), /fermée/);
  await call('guild_join', 'Bob', { p_code: g.guild.code });
  await fails(call('guild_edit', 'Bob', { p_description: 'x', p_open: true }), /Réservé/);
  await call('guild_edit', 'Alice', { p_description: 'x', p_open: true });
  await call('guild_join', 'Chloe', { p_guild: g.guild.id });
  await fails(call('guild_kick', 'Bob', { p_user: ID.Chloe }), /exclure/);
  await fails(call('guild_role', 'Bob', { p_user: ID.Bob, p_role: 'chief' }), /chef/);
  await call('guild_role', 'Alice', { p_user: ID.Bob, p_role: 'officer' });
  await call('guild_say', 'Chloe', { p_body: '<script>coucou</script>' });
  const m = (await call('guild_get', 'Bob')).messages.at(-1);
  assert.equal(m.name, 'Chloe');
  await fails(call('guild_unsay', 'Eve', { p_message: m.id }), /aucune guilde/);
  await call('guild_unsay', 'Bob', { p_message: m.id });
});
test('raid : quota, dégâts partagés, boss vaincu, coffre unique', async () => {
  const atk = async (who, score) => { const a = await call('raid_start', who); await rewind(); return call('raid_finish', who, { p_attack: a.attack, p_score: score }); };
  const a = await call('raid_start', 'Alice');
  await fails(call('raid_finish', 'Alice', { p_attack: a.attack, p_score: 100 }), /refusé/); // trop rapide
  await rewind();
  await fails(call('raid_finish', 'Alice', { p_attack: a.attack, p_score: 999999 }), /refusé/);
  await fails(call('raid_finish', 'Bob', { p_attack: a.attack, p_score: 100 }), /invalide/);
  assert.equal((await call('raid_finish', 'Alice', { p_attack: a.attack, p_score: 20000 })).hp, 40000);
  await fails(call('raid_finish', 'Alice', { p_attack: a.attack, p_score: 20000 }), /invalide/);
  assert.equal((await atk('Bob', 45000)).defeated, true);
  const g = await call('guild_get', 'Alice');
  assert.equal(g.raid.tier, 2); assert.equal(g.raid.hp, 90000); assert.equal(g.raid.left, 2);
  assert.equal((await call('raid_claim', 'Alice', { p_raid: g.chests[0].raid })).coins, 330);
  await fails(call('raid_claim', 'Alice', { p_raid: g.chests[0].raid }), /déjà/);
  await fails(call('raid_claim', 'Chloe', { p_raid: g.chests[0].raid }), /Aucun/);
  await atk('Alice', 1000); await atk('Alice', 1000);
  await fails(call('raid_start', 'Alice'), /3 attaques/);
  assert.equal((await call('leaderboard', 'Bob')).guilds[0].damage, 67000);
});
test('prime de première réussite : même règle côté serveur et côté jeu', async () => {
  const { rows } = await db.query('select id, game.level_bonus(id) as b from game.levels order by id'), { bonusOf } = await import('../public/world.js'), { LEVELS } = await import('../public/levels.js');
  assert.equal(rows.length, LEVELS.length); rows.forEach(r => assert.equal(r.b, bonusOf(r.id), 'niveau ' + r.id));
});
test('duel : même graine, score caché, gagnant payé', async () => {
  await call('duel_create', 'Alice', { p_user: ID.Bob });
  await fails(call('duel_create', 'Bob', { p_user: ID.Alice }), /déjà en cours/);
  const id = (await call('guild_get', 'Alice')).duels[0].id;
  const s = await call('duel_start', 'Alice', { p_duel: id });
  await fails(call('duel_start', 'Alice', { p_duel: id }), /déjà joué/);
  await rewind(); await call('duel_finish', 'Alice', { p_duel: id, p_score: 5000 });
  const d = (await call('guild_get', 'Bob')).duels[0];
  assert.equal(d.a_score, null); assert.equal(d.a_done, true);
  assert.equal((await call('duel_start', 'Bob', { p_duel: id })).seed, s.seed);
  await rewind();
  assert.equal((await call('duel_finish', 'Bob', { p_duel: id, p_score: 6000 })).other, 5000);
  assert.equal((await call('me', 'Bob')).coins, 230);
  await fails(call('duel_start', 'Chloe', { p_duel: id }), /introuvable/);
});
test('Google : création, reconnexion, liaison, jamais de connexion sans mot de passe', async () => {
  const as = (sub, fn, args = {}, provider = 'google') => db.transaction(async t => {
    await t.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub, app_metadata: { provider } })]);
    const k = Object.keys(args); return (await t.query(`select public.cb_${fn}(${k.map((n, i) => `${n} => $${i + 1}`)}) r`, Object.values(args))).rows[0].r;
  });
  const g1 = '11111111-1111-4111-8111-111111111111', g2 = '22222222-2222-4222-8222-222222222222';
  await fails(rpc(db, 'cb_google', {}), /invalide/);
  await fails(as(g1, 'google', {}, 'email'), /invalide/);
  const r = await as(g1, 'google'); assert.equal(r.created, true); assert.match(r.me.name, /^[A-Z][a-z]+\d{4}$/);
  await fails(rpc(db, 'cb_rename', { p_token: r.token, p_name: 'bob', p_avatar: 1 }), /déjà pris/);
  await fails(rpc(db, 'cb_rename', { p_token: r.token, p_name: '<b>', p_avatar: 1 }), /Pseudo/);
  assert.equal((await rpc(db, 'cb_rename', { p_token: r.token, p_name: 'Gigi', p_avatar: 9 })).avatar, 5); assert.equal(r.me.password, false);
  assert.equal((await as(g1, 'google')).me.id, r.me.id);
  for (const p of ['', null, 'x']) assert.match((await rpc(db, 'cb_login', { p_name: 'Gigi', p_password: p })).error, /incorrect/);
  await fails(as(g1, 'google_link', { p_token: T.Bob }), /déjà lié/);
  assert.equal((await as(g2, 'google_link', { p_token: T.Bob })).google, true);
  assert.equal((await as(g2, 'google')).me.name, 'Bob');
  await fails(rpc(db, 'cb_delete_account', { p_token: r.token, p_password: null }), /pseudo/);
  await rpc(db, 'cb_delete_account', { p_token: r.token, p_password: 'Gigi' });
});
test('départ du chef : l\'officier hérite ; suppression de compte', async () => {
  await fails(call('delete_account', 'Alice', { p_password: 'non' }), /incorrect/);
  await call('delete_account', 'Alice', { p_password: 'motdepasseAlice' });
  await fails(call('me', 'Alice'), /SESSION/);
  assert.equal((await call('guild_get', 'Bob')).role, 'chief');
  await call('guild_leave', 'Bob'); await call('guild_leave', 'Chloe');
  assert.equal((await call('guild_search', 'Bob')).length, 0);
});
