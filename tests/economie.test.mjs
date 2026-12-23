// Vies, prix, cadeaux et événements : règles pures, puis accord entre le jeu et le serveur.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { openDb, rpc } from '../server.mjs';
import { regen, LIVES, LIFE, COST, CODE, sync, signIn, owed, useOwed, unsure, canPay, periodOf, PRIZES, MORE, STAR, weekOf, today, S, lives, loseLife, gift, giftDay, claim, claimed, buy, spend, finishLevel, nextLife } from '../public/api.js';
import { missionsOf, gainOf, climbTo, wonSteps, fresh, isWeekend, endOf, seriesGift, startWith, fruitsOf, note, state, ready, left, clock, TIERS, STAIRS } from '../public/fetes.js';

let db; const T = {};
const call = (fn, who, args = {}) => rpc(db, 'cb_' + fn, { p_token: T[who], ...args });
before(async () => { db = await openDb(); for (const n of ['Ana', 'Ben']) T[n] = (await rpc(db, 'cb_register', { p_name: n, p_password: 'motdepasse' })).token; });
after(() => db.close());
/** Fait croire au serveur qu'on est un autre jour ; late : le jour d'il y a deux heures. */
const onDay = (d, late = d) => db.exec(`create or replace function game.late_day() returns date language sql stable set search_path = '' as $$ select ${late ? `'${late}'::date` : "((now() - interval '2 hours') at time zone 'utc')::date"} $$;
  create or replace function game.day() returns date language sql stable set search_path = '' as $$ select ${d ? `'${d}'::date` : "(now() at time zone 'utc')::date"} $$`);

test('vies : retour toutes les 25 minutes, horloge qui recule, plafond', () => {
  const t = 1e12;
  assert.deepEqual(regen(5, null, t), [5, null]); assert.deepEqual(regen(2, t, t + LIFE - 1), [2, t]);
  assert.deepEqual(regen(2, t, t + 2 * LIFE + 5), [4, t + 2 * LIFE]); assert.deepEqual(regen(2, t, t + 9 * LIFE), [LIVES, null]);
  assert.deepEqual(regen(2, t, t - 5000), [2, t - 5000], 'horloge reculée : repère remis à maintenant');
  assert.equal(clock(LIFE), '25:00'); assert.equal(clock(61000), '1:01');
});
test('série : 1 cadeau à 3 victoires, 2 à 5, 3 à 8 ; bonus de départ cumulés', () => {
  assert.deepEqual([0, 2, 3, 4, 5, 7, 8, 40].map(seriesGift), [0, 0, 1, 1, 2, 2, 3, 3]);
  assert.deepEqual(startWith(0, []), []); assert.deepEqual(startWith(5, ['duo', 'boule'], () => 0), ['h', 'h', 'h', 'w', 'b']);
  for (let k = 0; k < 50; k++) assert.ok(startWith(8, ['duo', 'boule']).every(x => 'hvwfb'.includes(x)));
});
test('missions : même tirage pour tous, trois différentes, variées dans l\'année', () => {
  const seen = new Set();
  for (let d = 0; d < 366; d++) {
    const day = today(Date.UTC(2027, 0, 1) + d * 864e5), m = missionsOf(day); assert.deepEqual(m, missionsOf(day));
    assert.equal(new Set(m.map(x => x.k)).size, 3); m.forEach(x => { assert.ok(x.need > 0); seen.add(x.k); });
  }
  assert.deepEqual([...seen].sort(), ['c0', 'c1', 'c2', 'c3', 'c4', 'crates', 'f', 'first', 'r', 'w', 'win']);
  const g = { won: true, first: true, crates: 7, made: { r: 2, w: 0, f: 1 }, collected: [5, 0, 9, 0, 0, 0] };
  assert.deepEqual(['win', 'first', 'crates', 'r', 'w', 'c2'].map(k => gainOf({ k }, g)), [1, 1, 7, 2, 0, 9]);
  assert.equal(gainOf({ k: 'r' }, { won: false }), 0, 'partie sans statistiques'); assert.equal(gainOf({ k: 'first' }, { won: false, first: true }), 0);
});
test('montée : une défaite ramène au dernier cadeau ; paliers du panier', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7].map(s => climbTo(s, false)), [0, 0, 0, 3, 3, 5, 5, 7]); assert.equal(climbTo(7, true), 7); assert.equal(climbTo(2, true), 3);
  assert.deepEqual([1, 27, 37, 40].map(fruitsOf), [1, 2, 3, 4]);
  assert.deepEqual(wonSteps('panier', { fruits: 24 }), [1, 2, 3, 4]); assert.deepEqual(wonSteps('montee', { climb: 6 }), [3, 5]);
  const m = [{ need: 1 }, { need: 2 }, { need: 3 }]; assert.deepEqual(wonSteps('missions', { did: [1, 1, 3] }, m), [1, 3]); assert.deepEqual(wonSteps('missions', { did: [1, 2, 3] }, m), [1, 2, 3, 4]);
  assert.equal(TIERS.length, Object.keys(PRIZES.panier).length); assert.deepEqual(STAIRS, Object.keys(PRIZES.montee).map(Number));
});
test('jours et semaines en heure UTC', () => {
  const sun = Date.UTC(2026, 11, 27, 23, 59), mon = Date.UTC(2026, 11, 28);
  assert.equal(weekOf(sun), '2026-12-21'); assert.equal(weekOf(mon), '2026-12-28'); assert.ok(isWeekend(sun)); assert.ok(!isWeekend(mon));
  assert.equal(endOf('panier', sun), mon); assert.equal(endOf('missions', sun), mon);
  const st = fresh({ day: today(sun), week: weekOf(sun), did: [9, 9, 9], fruits: 9, climb: 4 }, sun); assert.equal(st.fruits, 9); fresh(st, mon); assert.deepEqual([st.did, st.fruits, st.climb], [[0, 0, 0], 0, 0]);
  assert.deepEqual([3 * 864e5 + 4 * 36e5, 5 * 36e5 + 12 * 6e4, 8 * 6e4, 1].map(left), ['3 j 4 h', '5 h 12', '8 min', '1 min']);
});
test('invité : cadeaux, achats et vies', async () => {
  Object.assign(S.guest, { coins: 2000, progress: {} }); S.token = null;
  const seen = []; for (let k = 0; k < 8; k++) { seen.push(giftDay()); S.guest.gift = null; await gift(); } assert.deepEqual(seen, [1, 2, 3, 4, 5, 6, 7, 1]);
  assert.deepEqual([S.guest.coins, S.guest.shuffle, S.guest.duo, S.guest.hammer], [2000 + 30 + 40 + 60 + 80 + 150 + 30, 1, 1, 1]);
  const c = S.guest.coins; await gift(); assert.equal(S.guest.coins, c, 'une seule fois par jour');
  await buy('boule'); assert.equal(S.guest.boule, 1); await spend('boule'); assert.equal(S.guest.boule, 0); await assert.rejects(spend('boule'), /plus/);
  loseLife(); loseLife(); assert.equal(lives(), 3); assert.ok(nextLife() > 0 && nextLife() <= LIFE); await buy('lives'); assert.equal(lives(), 5); assert.equal(nextLife(), 0);
  for (let k = 0; k < 9; k++) loseLife(); assert.equal(lives(), 0); S.opts.endless = true; loseLife(); assert.equal(lives(), Infinity); S.opts.endless = false; S.lives = 5;
  assert.equal(S.guest.coins, c - COST.boule - COST.lives);
  await finishLevel(1, 400000); assert.equal(S.guest.coins, c - COST.boule - COST.lives + 3 * STAR);
});
test('invité : une partie fait avancer les événements, chaque cadeau se prend une fois', async () => {
  assert.deepEqual(note({ n: 2, isNew: true, won: true }).fruits, 0, 'rien avant le niveau 20');
  for (let n = 1; n < 20; n++) S.guest.progress[n] = { stars: 1, score: 1 };
  const st = state(); assert.equal(note({ n: 27, isNew: true, won: true, first: true, crates: 99, made: { r: 99, w: 99, f: 99 }, collected: Array(6).fill(999) }).fruits, 2);
  note({ n: 28, isNew: false, won: true }); assert.equal(st.fruits, 2, 'rejouer ne donne pas de fruit');
  st.fruits = 8; assert.deepEqual(ready('panier'), [1, 2]); const c = S.guest.coins; await claim('panier', 1); await claim('panier', 1); assert.equal(S.guest.coins, c + PRIZES.panier[1].coins); assert.deepEqual(claimed('panier'), [1]); assert.deepEqual(ready('panier'), [2]);
});
test('mêmes prix et mêmes cadeaux dans le jeu et sur le serveur', async () => {
  for (const [k, n] of Object.entries(COST)) assert.equal((await db.query('select game.price($1) p', [CODE[k] ?? k])).rows[0].p, n, k);
  for (const kind of [...Object.keys(PRIZES), 'autre']) for (let s = -1; s < 10; s++) assert.deepEqual((await db.query('select game.prize($1, $2) p', [kind, s])).rows[0].p, PRIZES[kind]?.[s] ?? null, `${kind} ${s}`);
  const total = Object.values(PRIZES.panier).reduce((a, p) => a + p.coins, 0); assert.equal(total, 500);
});
test('compte : boutique, dépenses en partie et calendrier', async () => {
  await db.query("update game.users set coins = 5000 where name = 'Ana'"); let me = await call('me', 'Ana'), c = me.coins;
  for (const k of ['hammer', 'shuffle', 'duo', 'boule']) { me = await call('buy', 'Ana', { p_item: CODE[k] ?? k }); assert.equal(me[k], 1); assert.equal(me.coins, c -= COST[k]); me = await call('spend', 'Ana', { p_item: k }); assert.equal(me[k], 0); await assert.rejects(call('spend', 'Ana', { p_item: k }), /Plus de/); }
  me = await call('buy', 'Ana', { p_item: 'lives' }); assert.equal(me.coins, c -= COST.lives);
  for (const k of MORE) assert.equal((await call('spend', 'Ana', { p_item: k })).coins, c -= COST[k]);
  for (const k of ['moves2', 'rien', null]) await assert.rejects(call('buy', 'Ana', { p_item: k }), /inconnu/); await assert.rejects(call('spend', 'Ana', { p_item: 'lives' }), /inconnu/);
  const want = { coins: c, hammer: 0, shuffle: 0, duo: 0, boule: 0 };
  for (const [i, d] of ['2027-01-04', '2027-01-05', '2027-01-09', '2027-01-10', '2027-01-11', '2027-01-12', '2027-01-20', '2027-01-21'].entries()) {
    await onDay(d); me = await call('me', 'Ana'); assert.ok(me.gift); assert.equal(me.gift_day, i % 7);
    me = await call('gift', 'Ana'); for (const [k, n] of Object.entries(PRIZES.calendrier[i % 7 + 1])) want[k] += n;
    for (const k in want) assert.equal(me[k], want[k], `jour ${i + 1} ${k}`); assert.equal(me.gift, false); await assert.rejects(call('gift', 'Ana'), /déjà/);
  }
  await onDay(null);
});
test('compte : cadeaux d\'événement donnés une fois, pour la bonne période', async () => {
  let day = '2027-01-06'; const P = k => periodOf(['missions', 'panier', 'montee'].includes(k) ? k : 'missions', Date.parse(day)); await onDay(day); // mercredi
  await assert.rejects(call('claim', 'Ben', { p_kind: 'panier', p_step: 1, p_period: P('panier') }), /niveau 20/);
  await db.exec("insert into game.progress select u.id, l, 1, 1 from game.users u, generate_series(1, 19) l where u.name = 'Ben'");
  let me = await call('claim', 'Ben', { p_kind: 'panier', p_step: 1, p_period: P('panier') }); assert.equal(me.coins, 230); assert.deepEqual(me.claims.panier, { at: '2027-01-04', steps: [1] });
  await assert.rejects(call('claim', 'Ben', { p_kind: 'panier', p_step: 1, p_period: P('panier') }), /déjà/);
  for (const [k, s] of [['panier', 7], ['calendrier', 7], ['montee', 4], ['rien', 1], [null, 1], ['panier', null]]) await assert.rejects(call('claim', 'Ben', { p_kind: k, p_step: s, p_period: P(k) }), /inconnu/);
  await assert.rejects(call('claim', 'Ben', { p_kind: 'montee', p_step: 3, p_period: P('montee') }), /terminée/);
  await call('claim', 'Ben', { p_kind: 'missions', p_step: 1, p_period: P('missions') }); await call('claim', 'Ben', { p_kind: 'missions', p_step: 2, p_period: P('missions') }); await assert.rejects(call('claim', 'Ben', { p_kind: 'missions', p_step: 4, p_period: P('missions') }), /trois missions/);
  await call('claim', 'Ben', { p_kind: 'missions', p_step: 3, p_period: P('missions') }); me = await call('claim', 'Ben', { p_kind: 'missions', p_step: 4, p_period: P('missions') }); assert.deepEqual([me.coins, me.shuffle], [305, 1]);
  await onDay(day = '2027-01-09'); me = await call('me', 'Ben'); assert.deepEqual(me.claims.missions, { at: '2027-01-09', steps: [] }); assert.deepEqual(me.claims.panier.steps, [1], 'même semaine');
  me = await call('claim', 'Ben', { p_kind: 'montee', p_step: 7, p_period: P('montee') }); assert.deepEqual([me.coins, me.duo], [405, 1]);
  await onDay(day = '2027-01-11'); me = await call('claim', 'Ben', { p_kind: 'panier', p_step: 1, p_period: P('panier') }); assert.deepEqual(me.claims.panier, { at: '2027-01-11', steps: [1] });
  await onDay(null);
});
test('le client 2.11 garde ses appels ; rien de nouveau n\'est ouvert au public', async () => {
  let me = await call('submit_level', 'Ana', { p_level: 1, p_score: 300000 }); for (const k of ['id', 'name', 'avatar', 'coins', 'hammer', 'shuffle', 'guild', 'role', 'google', 'password', 'gift', 'progress']) assert.ok(k in me, k);
  for (const q of ['select * from game.rewards', "select game.give(1, '{\"coins\":9}')", "select game.prize('panier', 1)", "select game.price('duo')", 'select game.day()', 'select * from game.purchases', "select game.new_purchase(1, null)", "select game.period('panier', current_date)"])
    await assert.rejects(db.transaction(async t => { await t.exec('set local role anon'); await t.query(q); }), /permission denied/, q);
  await assert.rejects(rpc(db, 'cb_claim', { p_token: 'faux', p_kind: 'panier', p_step: 1, p_period: '2027-01-04' }), /SESSION/);
});

// ---------- Défauts de la relecture ----------
/** Relie api.js à la base. lost : fonctions dont la réponse se perd après avoir été exécutées ; down : tout est coupé. */
const net = { lost: new Set(), down: false, log: [] };
globalThis.fetch = async (u, o) => {
  const fn = u.split('/').pop(); net.log.push(fn); if (net.down) throw new TypeError('coupé');
  let r; try { r = await rpc(db, fn, JSON.parse(o.body)); } catch (e) { return { ok: false, status: 400, json: async () => ({ message: e.message }) }; }
  if (net.lost.has(fn)) throw new TypeError('réponse perdue'); return { ok: true, status: 200, json: async () => r };
};
const count = fn => net.log.filter(x => x === fn).length;
/** Compte neuf, relié au client. */
const join = async (name, set = '') => { S.guest = { coins: 200, hammer: 0, shuffle: 0, duo: 0, boule: 0, gift: null, gift_day: 0, claims: {}, progress: {} }; await signIn(true, name, 'motdepasse', 0); if (set) { await db.query(`update game.users set ${set} where name = $1`, [name]); await sync(); } net.log.length = 0; };

test('serveur0 : le client 2.11 paie les prix qu\'il affiche, avec ses appels à deux arguments', async () => {
  T.Vieux = (await rpc(db, 'cb_register', { p_name: 'Vieux', p_password: 'motdepasse' })).token; await db.exec("update game.users set coins = 1000 where name = 'Vieux'");
  assert.equal((await call('buy', 'Vieux', { p_item: 'hammer' })).coins, 700); assert.equal((await call('buy', 'Vieux', { p_item: 'shuffle' })).coins, 500); assert.equal((await call('spend', 'Vieux', { p_item: 'moves' })).coins, 400);
  const me = await call('buy', 'Vieux', { p_item: 'hammer2' }); assert.deepEqual([me.coins, me.hammer, me.shuffle], [0, 2, 1]);
  const { rows } = await db.query("select proname, count(*)::int n, bool_and(has_function_privilege('anon', oid, 'execute')) ok from pg_proc where proname in ('cb_buy', 'cb_spend') group by 1 order by 1"); assert.deepEqual(rows, [{ proname: 'cb_buy', n: 1, ok: true }, { proname: 'cb_spend', n: 1, ok: true }], 'une seule fonction par nom');
});
test('serveur1, parcours4 : une réponse perdue ne fait jamais payer deux fois', async () => {
  await join('Train', 'coins = 800, duo = 1'); S.lives = 0; S.livesAt = Date.now();
  net.lost.add('cb_buy'); await assert.rejects(buy('lives'), /deux fois/); assert.equal(lives(), 0); assert.ok(unsure('buy', 'lives')); net.lost.clear();
  await sync(); assert.equal(S.me.coins, 400); assert.equal(lives(), 0, 'la synchronisation ne remplit pas les vies');
  await db.exec("update game.users set coins = 100 where name = 'Train'"); await sync(); assert.ok(canPay('lives'), 'reprise possible sans pièces');
  await buy('lives'); assert.equal(lives(), 5); assert.equal(S.me.coins, 100); assert.ok(!unsure('buy', 'lives'));
  net.lost.add('cb_spend'); await assert.rejects(spend('duo'), /deux fois/); assert.deepEqual(owed(), []); net.lost.clear(); await sync(); assert.deepEqual(owed(), ['duo'], 'le bonus payé revient'); assert.equal(S.me.duo, 0); useOwed(['duo']);
  await db.exec("update game.users set coins = 300 where name = 'Train'"); await sync(); net.lost.add('cb_spend'); await assert.rejects(spend('moves1'), /deux fois/); net.lost.clear(); await spend('moves1'); assert.equal(S.me.coins, 150);
  S.lives = 0; await assert.rejects(buy('lives'), /Pas assez/); await assert.rejects(call('buy', 'Vieux', { p_item: 'lives', p_id: '11111111-1111-4111-8111-111111111111' }), /Pas assez/);
  assert.equal((await db.query("select count(*)::int n from game.purchases p join game.users u on u.id = p.user_id where u.name = 'Vieux'")).rows[0].n, 0, 'un refus ne consomme pas l\'identifiant');
  net.down = true; S.me.coins = 900; await assert.rejects(buy('lives'), /injoignable/); assert.ok(!unsure('buy', 'lives'), 'hors ligne, rien n\'est demandé'); net.down = false;
});
test('parcours1 : deux achats de vies en même temps n\'en font qu\'un, et rien à payer si elles sont pleines', async () => {
  await join('Presse', 'coins = 900'); S.lives = 0; S.livesAt = Date.now();
  await Promise.all([buy('lives'), buy('lives')]); assert.equal(count('cb_buy'), 1); assert.equal(S.me.coins, 500); assert.equal(lives(), 5); await buy('lives'); assert.equal(count('cb_buy'), 1);
});
test('serveur2 : la partie d\'invité suit, une seule fois, plafonnée, même si la réponse se perd', async () => {
  S.token = S.me = null; S.took = {}; const at = periodOf('panier');
  S.guest = { coins: 700, hammer: 2, shuffle: 0, duo: 1, boule: 1, gift: today(), gift_day: 4, claims: { panier: { at, steps: [1, 2] } }, progress: Object.fromEntries(Array.from({ length: 19 }, (_, i) => [i + 1, { stars: 1, score: 1 }])) }; S.paid = { 0: ['duo'] };
  net.lost.add('cb_import'); await signIn(true, 'Neuve', 'motdepasse', 0); assert.ok(S.bag, 'instantané gardé'); net.lost.clear(); await sync();
  assert.equal(S.bag, undefined); const m = S.me; assert.deepEqual([m.coins, m.hammer, m.duo, m.boule, m.gift, m.gift_day, m.claims.panier.steps, Object.keys(m.progress).length], [700, 2, 2, 1, false, 4, [1, 2], 19]);
  await assert.rejects(rpc(db, 'cb_import', { p_token: S.token, p_guest: { coins: 9999 } }), /déjà reprise/);
  T.Riche = (await rpc(db, 'cb_register', { p_name: 'Riche', p_password: 'motdepasse' })).token;
  const x = await call('import', 'Riche', { p_guest: { coins: 1e6, hammer: 99, duo: 99, gift_day: 50 } }); assert.deepEqual([x.coins, x.hammer, x.shuffle, x.duo, x.boule, x.gift_day], [1200, 10, 0, 10, 0, 6]);
  T.Vide = (await rpc(db, 'cb_register', { p_name: 'Vide', p_password: 'motdepasse' })).token; assert.equal((await call('import', 'Vide', { p_guest: {} })).coins, 200);
  await db.exec("update game.users set imported = false, created_at = now() - interval '8 days' where name = 'Vide'"); await assert.rejects(call('import', 'Vide', { p_guest: { coins: 900 } }), /déjà reprise/);
});
test('serveur3 : le cadeau va à la période vue par l\'appareil, la précédente pendant deux heures', async () => {
  const c = (p_kind, p_step, p_period) => call('claim', 'Ben', { p_kind, p_step, p_period });
  await onDay('2027-02-01', '2027-01-31'); // lundi, 1 h du matin
  let me = await c('missions', 1, '2027-01-31'); assert.deepEqual(me.claims.missions, { at: '2027-02-01', steps: [] }, 'le nouveau jour reste entier'); await assert.rejects(c('missions', 1, '2027-01-31'), /déjà/);
  await c('panier', 1, '2027-01-25'); await c('montee', 3, '2027-01-25'); me = await c('panier', 1, '2027-02-01'); assert.deepEqual(me.claims.panier.steps, [1]);
  await onDay('2027-02-01'); for (const d of ['2027-01-31', '2027-02-02', null]) await assert.rejects(c('missions', 2, d), /date et l'heure/); await assert.rejects(c('panier', 2, '2027-01-25'), /date et l'heure/);
  await onDay(null);
});
