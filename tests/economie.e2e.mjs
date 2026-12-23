// Vies, bonus de départ, calendrier, événements et album dans un vrai navigateur, invité puis compte. Lancer : node tests/economie.e2e.mjs [dossier-captures]
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { openDb, serve } from '../server.mjs';
import { missionsOf } from '../public/fetes.js';
import { today, weekOf, COST, PRIZES } from '../public/api.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2], db = await openDb(), srv = serve(db); await new Promise(r => srv.listen(0, r));
const url = `http://localhost:${srv.address().port}/`, KEY = 'croque-bonbons', br = await chromium.launch(), errs = [], small = new Set();
const done = n => Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, { stars: 2, score: 9000 }]));
const seen = { missions: 1, panier: 1, montee: 1 }, tutos = Object.fromEntries('special jelly crates cherries choco boss cage eggs cham up treasures giants flies jam belts keys vases timers'.split(' ').map(k => [k, 1]));
const page = async (store, size = [390, 844], time = null, reducedMotion = 'reduce') => {
  const c = await br.newContext({ viewport: { width: size[0], height: size[1] }, hasTouch: true, reducedMotion }), p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message)); p.size = size;
  if (time) await p.clock.setFixedTime(time);
  await p.addInitScript(([k, s]) => { globalThis.missing = new Set(); if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(s)); }, [KEY, { tutos, ...store }]);
  await p.goto(url); await p.locator('.node.now').waitFor(); await p.locator('#accueil').waitFor({ state: 'detached' }); await rig(p); return p;
};
/** Partie truquée : après un coup, window.cheat = 'win' gagne et 'lose' vide les coups. */
const rig = p => p.evaluate(async () => {
  const { Board } = await import('./engine.js'), P = Board.prototype, { goals, swap, won } = P;
  P.goals = function () { if (this.turn != null) window.board = this; return goals.call(this); };
  P.won = function () { return this.turn > 0 && window.cheat === 'win' || (window.cheat !== 'lose' && won.call(this)); };
  P.swap = function (...a) { const r = swap.apply(this, a); if (r && window.cheat === 'lose') this.moves = 0; return r; };
});
const move = async (p, cheat) => {
  await p.locator('.board').waitFor(); await p.locator('.avantpartie').waitFor({ state: 'detached' }); await p.waitForTimeout(300);
  const m = await p.evaluate(c => { window.cheat = c; const r = document.querySelector('.board').getBoundingClientRect(); return board.findMoves()[0].map(i => [r.left + (i % 9 + .5) * r.width / 9, r.top + ((i / 9 | 0) + .5) * r.width / 9]); }, cheat);
  await p.mouse.move(...m[0]); await p.mouse.down(); await p.mouse.move(...m[1], { steps: 3 }); await p.mouse.up();
};
const store = p => p.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY), btn = (p, n) => p.locator('#modal').getByRole('button', { name: n }), title = async p => (await p.waitForTimeout(350), p.locator('#modal h2').innerText());
/** Capture, puis contrôle : rien ne déborde, cibles d'au moins 48 px, textes d'au moins 16 px. */
const look = async (p, n) => {
  await p.waitForTimeout(300); if (out) await p.screenshot({ path: `${out}/${n}-${p.size[0]}.png` });
  const bad = await p.evaluate(() => {
    const d = document.querySelector('#modal'), root = d.open ? d : document.body, bad = [], name = e => `${e.tagName}.${e.className} « ${e.textContent.slice(0, 30)} »`;
    if (d.open && d.scrollWidth > d.clientWidth + 1) bad.push('boîte trop large'); if (document.documentElement.scrollWidth > innerWidth) bad.push('page trop large');
    for (const e of root.querySelectorAll(d.open ? '*' : '#top *, .shelf *, .shop *')) {
      const r = e.getBoundingClientRect(); if (!r.width || e.closest('svg') || e.closest('[hidden]')) continue;
      if (r.right > innerWidth + 1 || r.left < -1) bad.push('dépasse : ' + name(e));
      if (e.tagName === 'BUTTON' && (r.width < 47.5 || r.height < 47.5)) bad.push(`petit bouton ${r.width | 0}x${r.height | 0} : ` + name(e));
      if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline' && e.closest('.btn,.shelf button,.boost>*,.tier,.day,.prize,.souvenir,.win')) bad.push('texte coupé : ' + name(e));
      if ([...e.childNodes].some(c => c.nodeType === 3 && c.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 16 && !e.matches('.avant .mbtns .ghost')) /* bouton rond « ? » : son texte n'est lu qu'à voix haute */ bad.push(`petit texte ${getComputedStyle(e).fontSize} : ` + name(e));
    }
    if (d.open) for (const b of d.querySelectorAll('.mbtns .btn')) if (b.getBoundingClientRect().bottom > innerHeight) bad.push('bouton hors écran');
    return bad;
  });
  bad.forEach(b => small.add(`${n}-${p.size[0]} : ${b}`));
};

async function solo(size) {
  const day = today(), p = await page({ guest: { coins: 1000, hammer: 1, shuffle: 2, duo: 2, boule: 1, gift: null, gift_day: 2, progress: done(56) }, streak: 4, fetes: { 0: { seen, day, week: weekOf(), did: missionsOf(day).map(m => m.need), fruits: 23, climb: 0 } } }, size), guest = async () => (await store(p)).guest;
  await look(p, 'carte'); assert.deepEqual([await p.locator('.shelf [data-k=missions] i').innerText(), await p.locator('.shelf [data-k=panier] i').innerText()], ['4', '3']);
  // Calendrier : troisième case, un mélange
  await p.getByRole('button', { name: 'Cadeau du jour' }).click(); await look(p, 'calendrier'); await btn(p, 'Prendre mon cadeau').click(); await p.locator('.got').waitFor(); await look(p, 'cadeau-pris'); await btn(p, 'Fermer').last().click();
  let g = await guest(); assert.deepEqual([g.shuffle, g.gift_day], [3, 3]); assert.equal(await p.locator('.giftbtn').count(), 0);
  // Missions et panier : tout se prend d'un geste, une seule fois
  await p.click('.shelf [data-k=missions]'); await look(p, 'missions'); await btn(p, 'Récupérer').click(); await p.locator('.got').waitFor(); await look(p, 'missions-prises'); await btn(p, 'Fermer').last().click();
  g = await guest(); assert.deepEqual([g.coins, g.shuffle], [1075, 4]); assert.equal(await p.locator('.shelf [data-k=missions] i').count(), 0);
  await p.click('.shelf [data-k=panier]'); await look(p, 'panier'); await btn(p, 'Récupérer').click(); await p.locator('.got').waitFor(); await btn(p, 'Fermer').last().click(); g = await guest(); assert.deepEqual([g.coins, g.shuffle], [1225, 5]);
  await p.click('.shelf [data-k=album]'); await p.waitForTimeout(300); await look(p, 'album'); assert.ok(await p.locator('.souvenir .ico').count() < 60, 'vignettes construites au besoin'); assert.equal(await p.locator('.souvenir:not(.off)').count(), 2); await p.locator('#modal .mbody').evaluate(d => (d.scrollTop = 4000)); await look(p, 'album-bas'); await btn(p, 'Fermer').last().click();
  // Bonus de départ cochés, consommés au lancement, posés sur le plateau
  await p.click('.node.now'); await look(p, 'avant'); await p.getByRole('checkbox', { name: 'Duo' }).click(); await p.getByRole('checkbox', { name: 'Boule magique' }).click(); await look(p, 'avant-coche'); await btn(p, 'Jouer').click();
  await p.locator('.board').waitFor(); g = await guest(); assert.deepEqual([g.duo, g.boule], [1, 0]); const sp = await p.evaluate(() => board.level.start); assert.equal(sp.length, 4); assert.ok(sp.includes('b') && sp.includes('w'));
  assert.equal(await p.evaluate(() => board.cells.filter(c => c && (c.s || c.c === 10)).length), 4, 'bonbons posés');
  // Défaite : +5 coups de plus en plus chers, puis une vie en moins
  for (const cost of [150, 250, 400]) { await move(p, 'lose'); await p.locator('#modal h2').getByText('Plus de coups !').waitFor(); await p.waitForTimeout(300); if (cost === 150) { await look(p, 'plus-de-coups'); assert.equal(await p.getByText('Tu y étais presque.').count(), 0); await p.getByText('Il te restait à faire :').waitFor(); } await btn(p, `+5 coups (${cost} pièces)`).click(); await p.waitForTimeout(300); }
  assert.equal((await guest()).coins, 425); await move(p, 'lose'); await p.locator('#modal h2').getByText('Raté…').waitFor(); await look(p, 'rate'); let s = await store(p); assert.deepEqual([s.lives, s.streak, s.tried], [4, 0, 57]);
  // Réessayer, gagner
  await btn(p, 'Réessayer').click(); await btn(p, 'Jouer').click(); await move(p, 'win'); await p.locator('.bigscore').waitFor({ timeout: 20000 }); await look(p, 'victoire'); s = await store(p); assert.deepEqual([s.lives, s.streak, s.fetes[0].fruits], [4, 1, 26]); assert.ok(s.guest.progress[57]); assert.equal(s.playing, undefined);
  const one = await btn(p, 'Niveau suivant').count(); assert.equal(one, 1); await btn(p, 'Niveau suivant').click(); assert.equal(await title(p), 'Niveau 58');
  // Quitter sans jouer est gratuit ; après un coup, une vie
  await btn(p, 'Jouer').click(); await p.locator('.board').waitFor(); await p.getByRole('button', { name: 'Quitter la partie' }).click(); await look(p, 'quitter'); await p.getByText('tu ne perds rien').waitFor(); await btn(p, 'Quitter').click(); await p.waitForTimeout(300); assert.equal((await store(p)).lives, 4);
  await p.click('.node.now'); await btn(p, 'Jouer').click(); await move(p, ''); await p.waitForTimeout(1500); await p.getByRole('button', { name: 'Quitter la partie' }).click(); await btn(p, 'Quitter').click(); await p.locator('#toast').getByText('Tu perds une vie').waitFor(); assert.equal((await store(p)).lives, 3);
  // Jeu fermé en pleine partie : vie perdue à la réouverture, une seule fois
  await p.click('.node.now'); await btn(p, 'Jouer').click(); await move(p, ''); await p.waitForTimeout(1500); await p.reload(); await p.locator('#toast').getByText('Partie interrompue').waitFor(); assert.equal((await store(p)).lives, 2); await p.reload(); await p.waitForTimeout(900); assert.equal((await store(p)).lives, 2); await rig(p);
  // Plus de vies : on peut revenir à la carte et rejouer un niveau gagné, ou remplir
  await p.evaluate(async () => { const a = await import('./api.js'); a.loseLife(); a.loseLife(); }); await p.click('.node.now'); assert.equal(await title(p), 'Tu n\'as plus de vie'); assert.match(await p.locator('.count').innerText(), /^\d+:\d\d$/); await look(p, 'plus-de-vies');
  await btn(p, 'Retour à la carte').click(); await p.locator('.node:not(.now):not(.shut)').last().dispatchEvent('click'); await btn(p, 'Jouer').waitFor(); await p.waitForTimeout(300); await btn(p, 'Fermer').click();
  const c = (await guest()).coins; if (c < COST.lives) await p.evaluate(async () => { const a = await import('./api.js'); a.S.guest.coins = 900; }); await p.click('.node.now'); await btn(p, /Remplir les vies/).click(); await btn(p, 'Jouer').waitFor(); s = await store(p); assert.equal(s.lives, 5); await p.waitForTimeout(300); await btn(p, 'Fermer').click();
  await p.locator('.lives').click(); await look(p, 'vies'); await btn(p, 'Fermer').last().click(); await p.locator('#nav').getByText('Boutique').click(); await look(p, 'boutique');
  // Un bonus à 0 mène à la boutique
  await p.locator('#nav').getByText('Aventure').click(); await p.click('.node.now'); await look(p, 'avant-sans-boule'); await p.getByRole('button', { name: /Acheter Boule magique/ }).click(); await p.locator('.shop').waitFor(); await p.context().close();
}
async function weekend() {
  const sat = Date.UTC(2027, 0, 9, 10), p = await page({ auto: '2000-01-01', guest: { coins: 100, gift: today(sat), progress: done(140) }, streak: 9, fetes: { 0: { seen: { missions: 1, panier: 1 }, day: today(sat), week: weekOf(sat), did: [0, 0, 0], fruits: 0, climb: 4 } } }, [390, 844], sat);
  await p.locator('#modal[open]').waitFor(); assert.equal(await title(p), 'La montée du week-end'); await look(p, 'presentation'); await btn(p, 'Voir').click(); await p.waitForTimeout(300); await look(p, 'montee'); await btn(p, 'Récupérer').click(); await p.locator('.got').waitFor(); await btn(p, 'Fermer').last().click();
  assert.equal((await store(p)).guest.coins, 140); assert.equal(await p.locator('.shelf button').count(), 4); await look(p, 'carte-week-end'); await p.setViewportSize({ width: 360, height: 640 }); p.size = [360, 640]; await look(p, 'carte-week-end');
  await p.reload(); await p.waitForTimeout(700); assert.equal(await p.locator('#modal').evaluate(d => d.open), false, 'une seule fenêtre automatique par jour'); await rig(p);
  await p.click('.node.now'); if (await btn(p, 'En route !').count()) await btn(p, 'En route !').click(); await look(p, 'avant-141'); await p.waitForTimeout(300); await btn(p, 'Jouer').click(); await move(p, 'win'); await p.locator('.bigscore').waitFor({ timeout: 20000 }); await look(p, 'victoire-141'); assert.equal((await store(p)).fetes[0].climb, 5);
  // Une chute dans la montée est dite, sans médaille ; elle ne ressemble pas à un gain
  for (const [from, say] of [[4, 'Tu redescends à la marche 3.'], [2, 'Tu repars du bas de la montée.']]) {
    await p.evaluate(async c => { const { S } = await import('./api.js'); S.fetes[0].climb = c; S.guest.coins = 0; }, from); await btn(p, from === 4 ? 'Niveau suivant' : 'Réessayer').click(); await btn(p, 'Jouer').click(); await move(p, 'lose');
    await p.locator('#modal h2').getByText('Raté…').waitFor(); await p.getByText(say).waitFor(); assert.equal(await p.locator('.win').getByText('Marche').count(), 0); await look(p, 'rate-montee-' + from);
  }
  await p.context().close();
}
async function account() {
  const q = async (fn, a) => (await fetch(`${url}rest/v1/rpc/cb_${fn}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(a) })).json(), acc = await q('register', { p_name: 'Econome', p_password: 'motdepasse', p_avatar: 0 });
  await db.exec("insert into game.progress select u.id, l, 1, 1 from game.users u, generate_series(1, 45) l; update game.users set coins = 1000, duo = 1"); const me = await q('me', { p_token: acc.token });
  const p = await page({ token: acc.token, me, lives: 0, livesAt: Date.now(), fetes: { [me.id]: { seen, day: today(), week: weekOf(), did: [0, 0, 0], fruits: 3, climb: 0 } } });
  await p.getByRole('button', { name: 'Cadeau du jour' }).click(); await btn(p, 'Prendre mon cadeau').click(); await p.locator('.got').waitFor(); await p.waitForTimeout(300); await btn(p, 'Fermer').last().click(); await p.click('.shelf [data-k=panier]'); await btn(p, 'Récupérer').click(); await p.locator('.got').waitFor(); await btn(p, 'Fermer').last().click();
  await p.click('.node.now'); await btn(p, /Remplir les vies/).click(); await p.getByRole('checkbox', { name: 'Duo' }).waitFor(); await p.waitForTimeout(300);
  let m = await q('me', { p_token: acc.token }); assert.equal(m.coins, 1000 + PRIZES.calendrier[1].coins + PRIZES.panier[1].coins - COST.lives); assert.deepEqual([m.claims.panier.steps, m.gift, m.gift_day], [[1], false, 1]);
  // Hors ligne, un bonus coché ne peut pas être payé : la boîte l'explique et rien n'est lancé
  await p.context().setOffline(true); await p.getByRole('checkbox', { name: 'Duo' }).click(); await btn(p, 'Jouer').click(); await p.locator('#modal .error').waitFor(); await look(p, 'hors-ligne'); await p.context().setOffline(false);
  await p.waitForTimeout(300); await p.getByRole('checkbox', { name: 'Duo' }).click(); await btn(p, 'Jouer').click(); await p.locator('.board').waitFor(); m = await q('me', { p_token: acc.token }); assert.equal(m.duo, 0); await p.context().close();
}
/** Défauts de la relecture : sortie pendant une victoire, boîte coincée, bonus payés non joués, double lancement. */
async function review() {
  const leave = p => p.getByRole('button', { name: 'Quitter la partie' }).click(), day = today(), fetes = { 0: { seen, day, week: weekOf(), did: [0, 0, 0], fruits: 0, climb: 0 } };
  const p = await page({ guest: { coins: 1000, hammer: 0, shuffle: 0, duo: 1, boule: 1, gift: day, progress: done(56) }, fetes }), won = async n => { await p.locator('.bigscore').waitFor({ timeout: 20000 }); const s = await store(p); assert.ok(s.guest.progress[n]); assert.equal(s.lives ?? 5, 5); };
  // parcours0 : flèche pendant la cascade gagnante, puis confirmation d'une boîte ouverte avant la victoire
  await p.click('.node.now'); await btn(p, 'Jouer').click(); await move(p, 'win'); await leave(p); await won(57); assert.equal(await p.getByText('Quitter la partie ?').count(), 0);
  await btn(p, 'Niveau suivant').click(); await btn(p, 'Jouer').click(); await move(p, ''); await leave(p); await p.getByText('Quitter la partie ?').waitFor(); await p.evaluate(() => { window.cheat = 'win'; }); await btn(p, 'Quitter').click(); await won(58);
  // parcours5 : « Plus de coups ! » par-dessus la question, puis la flèche marche encore
  await btn(p, 'Niveau suivant').click(); await btn(p, 'Jouer').click(); await move(p, 'lose'); await leave(p); await p.locator('#modal h2').getByText('Plus de coups !').waitFor(); await p.waitForTimeout(300); await btn(p, /\+5 coups/).click(); await p.waitForTimeout(500);
  await leave(p); await p.getByText('Quitter la partie ?').waitFor(); await p.waitForTimeout(300); await btn(p, 'Quitter').click(); await p.locator('.node.now').waitFor();
  // parcours3 : bonus payés, partie quittée ou fermée sans jouer : ils reviennent cochés, sur n'importe quel niveau
  const duo = p.getByRole('checkbox', { name: 'Duo' }), checked = () => duo.getAttribute('aria-checked');
  await p.click('.node.now'); assert.equal(await checked(), 'false'); await duo.click(); await btn(p, 'Jouer').click(); await p.locator('.board').waitFor(); assert.deepEqual((await store(p)).paid[0], ['duo']); await leave(p); await p.getByText('tu ne perds rien').waitFor(); await p.waitForTimeout(300); await btn(p, 'Quitter').click();
  await p.locator('.node:not(.now):not(.shut)').last().dispatchEvent('click'); assert.equal(await checked(), 'true'); await look(p, 'bonus-rendu'); await btn(p, 'Jouer').click(); await p.locator('.board').waitFor(); await p.reload(); await p.locator('.node.now').waitFor(); await rig(p);
  await p.click('.node.now'); assert.equal(await checked(), 'true'); await btn(p, 'Jouer').click(); await move(p, ''); await p.waitForTimeout(1500); let s = await store(p); assert.deepEqual([s.paid[0], s.guest.duo], [[], 0]);
  await leave(p); await p.getByText('Tes bonus de départ seront perdus.').waitFor(); await p.getByText('Tu perds une vie.').waitFor(); await look(p, 'quitter-bonus'); await btn(p, 'Quitter').click(); await p.click('.node.now'); await p.getByRole('button', { name: /Acheter Duo/ }).waitFor(); await p.context().close();
  // parcours2 : paiement lent, second lancement ignoré
  const q = async (fn, a) => (await fetch(`${url}rest/v1/rpc/cb_${fn}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(a) })).json(), acc = await q('register', { p_name: 'Presse', p_password: 'motdepasse', p_avatar: 0 });
  await db.exec("insert into game.progress select u.id, l, 1, 1 from game.users u, generate_series(1, 45) l where u.name = 'Presse'; update game.users set duo = 2 where name = 'Presse'"); const me = await q('me', { p_token: acc.token });
  const a = await page({ token: acc.token, me, fetes: { [me.id]: fetes[0] } }); let calls = 0; await a.route('**/cb_spend', async r => { calls++; await new Promise(f => setTimeout(f, 1500)); await r.continue(); });
  await a.click('.node.now'); await a.getByRole('checkbox', { name: 'Duo' }).click(); await btn(a, 'Jouer').click(); await a.getByText('Un instant…').waitFor(); await look(a, 'attente'); await a.locator('.node.now').dispatchEvent('click'); await a.locator('.node:not(.now):not(.shut)').last().dispatchEvent('click');
  await a.locator('.board').waitFor(); await a.waitForTimeout(800); assert.equal(await a.locator('.board').count(), 1); assert.equal(calls, 1); assert.equal(await a.locator('#modal').evaluate(d => d.open), false); assert.equal((await q('me', { p_token: acc.token })).duo, 1); await a.context().close();
}
/** Avec les animations : la montre des pièces finit sur le bon nombre. */
async function animated() {
  const p = await page({ guest: { coins: 100, gift: today(), progress: done(26) }, fetes: { 0: { seen } } }, [390, 844], null, 'no-preference');
  await p.locator('.node.now').dispatchEvent('click'); await btn(p, 'Jouer').click({ timeout: 8000 }); await p.waitForTimeout(700); await move(p, 'win'); await p.locator('.skip').click(); await p.locator('.win b').first().waitFor({ timeout: 20000 }); await p.waitForTimeout(2200); await look(p, 'victoire-animee');
  const g = (await store(p)).guest; assert.equal(await p.locator('.win b').first().innerText(), '+' + (g.coins - 100)); await p.context().close();
}
async function settings() {
  const p = await page({ opts: { parent: { pin: '1234', chat: false, limit: 0 } }, guest: { coins: 100, gift: today(), progress: done(3) } }), sw = p.getByRole('switch', { name: 'Vies illimitées' });
  assert.equal(await p.locator('.shelf button').count(), 1, 'pas d\'événement avant le niveau 20'); await look(p, 'carte-debut'); await p.locator('#nav button').nth(5).click(); assert.equal(await sw.getAttribute('aria-checked'), 'false');
  await sw.click(); await btn(p, 'Annuler').click(); assert.equal(await sw.getAttribute('aria-checked'), 'false'); await sw.click(); await p.fill('#f-pin', '1234'); await btn(p, 'Valider').click(); await p.waitForTimeout(200); assert.equal(await sw.getAttribute('aria-checked'), 'true'); assert.equal(await p.locator('.lives').count(), 0); if (out) await p.screenshot({ path: `${out}/parametres.png` }); await p.context().close();
}
async function english() {
  const sat = Date.UTC(2027, 0, 9, 10), day = today(sat), p = await page({ opts: { lang: 'en' }, lives: 2, livesAt: sat, guest: { coins: 1000, hammer: 1, shuffle: 0, duo: 1, boule: 0, gift: null, gift_day: 6, progress: done(56) }, streak: 1, fetes: { 0: { seen: { panier: 1 }, day, week: weekOf(sat), did: missionsOf(day).map(m => m.need), fruits: 50, climb: 7 } } }, [360, 640], sat);
  await p.locator('#modal[open]').waitFor(); await look(p, 'en-presentation'); await btn(p, 'See').click(); await p.waitForTimeout(300); await btn(p, 'Collect').click(); await p.locator('.got').waitFor(); await btn(p, 'Close').last().click();
  for (const k of ['panier', 'montee']) { await p.click(`.shelf [data-k=${k}]`); await look(p, 'en-' + k); await btn(p, 'Collect').click(); await p.locator('.got').waitFor(); await p.waitForTimeout(300); await btn(p, 'Close').last().click(); }
  await p.click('.shelf [data-k=album]'); await p.waitForTimeout(300); await btn(p, 'Close').last().click(); await p.getByRole('button', { name: 'Daily gift' }).click(); await look(p, 'en-calendrier'); await btn(p, 'Take my gift').click(); await p.locator('.got').waitFor(); await p.waitForTimeout(300); await btn(p, 'Close').last().click(); await p.locator('.lives').click(); await look(p, 'en-vies'); await btn(p, 'Close').last().click(); await p.locator('#nav button').nth(1).click(); await look(p, 'en-boutique'); await p.locator('#nav button').nth(0).click();
  await p.click('.node.now'); await look(p, 'en-avant'); await btn(p, 'Play').click(); await move(p, 'lose'); await btn(p, /\+5 moves/).waitFor(); await look(p, 'en-plus-de-coups'); await btn(p, 'Give up').click(); await btn(p, 'Try again').waitFor(); await look(p, 'en-rate'); await btn(p, 'Try again').click(); await btn(p, 'Play').click(); await move(p, 'win'); await p.locator('.bigscore').waitFor({ timeout: 20000 }); await look(p, 'en-victoire');
  await p.evaluate(async () => { const { tr } = await import('./i18n.js'), f = await import('./fetes.js'), out = {}; for (let d = 0; d < 60; d++) for (const m of f.missionsOf('jour ' + d)) out[f.missionText(m)] = tr(f.missionText(m)); for (const t of ['Encore 2 victoires : 1 bonbon offert', 'Encore 1 victoire : 3 bonbons offerts', 'Remplir les vies coûte 400 pièces. Il t\'en manque 30.', '3 j 4 h', '5 h 12', 'Ramasse 4 œufs dorés', '1 souvenir sur 100', 'Tu n\'en as plus : la boutique en vend.', 'Tu perds une vie.', 'Partie interrompue : tu perds une vie.', 'Tu redescends à la marche 3.', 'Tu perds une vie. Tu redescends à la marche 3.', 'Partie interrompue : tu perds une vie. Tu repars du bas de la montée.', 'Tes bonus de départ seront perdus.', 'Tu n\'as pas encore joué : tu ne perds rien.', 'Reprendre mon achat', 'Un instant…', 'Vérifie la date et l\'heure de ton téléphone.', 'Connexion coupée. Réessaie : tu ne paieras pas deux fois.', 'Plus de duo : la boutique en vend.', 'Cadeau déjà récupéré.', 'Termine d\'abord les trois missions.']) out[t] = tr(t); window.sample = out; });
  if (process.env.VOIR) console.log(await p.evaluate(() => sample));
  const { CHAPTERS } = await import('../public/world.js'); return (await p.evaluate(() => [...missing])).filter(x => !CHAPTERS.includes(x) && x !== 'Croque-Bonbons' && x !== 'https://…'); // une adresse ne se traduit pas
}
const jobs = [['petit téléphone', () => solo([360, 640])], ['téléphone', () => solo([390, 844])], ['week-end', weekend], ['compte', account], ['relecture', review], ['animations', animated], ['paramètres', settings], ['anglais', english]].filter(([n]) => !process.env.SEUL || n === process.env.SEUL); let ok = true, lost = [];
for (const [n, f] of jobs) try { lost = lost.concat((await f()) ?? []); console.log(n, ': ok'); } catch (e) { ok = false; console.log(n, ':', e.message.slice(0, 600), e.stack.match(/economie.e2e.mjs:\d+:\d+/g)?.slice(0, 3)); }
console.log('non traduits :', lost); console.log('erreurs :', errs); console.log('lisibilité :', [...small]);
ok &&= !lost.length && !errs.length && !small.size; console.log('économie :', ok ? 'ok' : 'ÉCHEC'); process.exit(ok ? 0 : 1);
