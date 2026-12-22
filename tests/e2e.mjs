// Parcours complet dans un navigateur, avec deux joueurs. Lancer : node tests/e2e.mjs [dossier-captures]
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { openDb, serve } from '../server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2];
const db = await openDb(), srv = serve(db); await new Promise(r => srv.listen(0, r));
const url = `http://localhost:${srv.address().port}/`, br = await chromium.launch(), errs = [];
const open = async () => {
  const c = await br.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(8000);
  await p.addInitScript(() => { const t = window.setTimeout; window.setTimeout = (f, d = 0, ...a) => t(f, d / 4, ...a); }); // animations accélérées
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto(url); return p;
};
const shot = (p, n) => out && p.screenshot({ path: `${out}/${n}.png` });
const nav = (p, t) => p.locator('#nav').getByText(t).click();
/** Rejoue le plateau affiché : lit les pièces du DOM, cherche un coup valide avec le moteur, le glisse. */
const step = async p => {
  const m = await p.evaluate(async () => {
    const { Board } = await import('./engine.js');
    const b = new Board({ colors: 5, moves: 9, goals: {} }, 1); b.cells.fill(null);
    let id = 1;
    for (const el of document.querySelectorAll('.piece:not(.gone)')) {
      const [, c, s] = /p-(\d+)-?(\w?)/.exec(el.firstChild.className);
      b.cells[el.dataset.i] = { id: id++, c: +c, s: +c === 11 ? null : s || null, hp: 1 };
    }
    const r = document.querySelector('.board')?.getBoundingClientRect(), m = b.findMoves().map(k => { const c = b.clone(7); c.swap(...k); return [c.score, k]; }).sort((u, v) => v[0] - u[0])[0]?.[1];
    return r && m ? m.map(i => [r.left + (i % 9 + .5) * r.width / 9, r.top + ((i / 9 | 0) + .5) * r.width / 9]) : null;
  });
  if (m) { await p.mouse.move(...m[0]); await p.mouse.down(); await p.mouse.move(...m[1], { steps: 3 }); await p.mouse.up(); }
  await p.waitForTimeout(40);
};
const finish = async (p, pic) => { for (let k = 0; k < 2500 && !(await p.locator('#modal').evaluate(d => d.open)); k++) { await step(p); if (k === 12 && pic) await shot(p, pic); } assert.ok(await p.locator('#modal').evaluate(d => d.open), 'la partie se termine'); };
const register = async (p, name) => { await p.fill('#f-name', name); await p.fill('#f-pass', 'motdepasse'); await p.getByText('Créer mon compte').click(); };

const a = await open(), b = await open();
await a.waitForTimeout(300); await shot(a, '1-carte');
await a.click('.node.now'); await a.getByRole('button', { name: 'J\'ai compris' }).click(); await shot(a, '2-objectif'); await a.getByRole('button', { name: 'Jouer' }).click();
await finish(a, '3-partie'); await a.waitForTimeout(400); await shot(a, '4-fin');
console.log('niveau 1 :', await a.locator('#modal h2').innerText());
assert.match(await a.locator('#modal h2').innerText(), /Bravo|Parfait/);
await a.locator('#modal .ghost').click();
await nav(a, 'Guilde'); await shot(a, '5-guilde-invite'); await register(a, 'Alice');
await a.getByText('Fonder une guilde').click(); await a.fill('#f-gname', 'Les Croqueurs'); await a.fill('#f-gd', 'On tape le boss tous les soirs'); await a.locator('#modal .btn').click();
await a.locator('.bosscard').waitFor(); await shot(a, '6-raid');
await nav(b, 'Guilde'); await register(b, 'Bob'); await b.getByRole('button', { name: 'Rejoindre' }).click(); await b.locator('.bosscard').waitFor();
await b.getByText('Attaquer').click(); await b.locator('.board').waitFor(); await db.exec("update game.attacks set started_at = started_at - interval '1 minute'");
await finish(b, '7-attaque'); await shot(b, '8-degats'); assert.equal(await b.locator('#modal h2').innerText(), 'Touché !');
await b.locator('#modal .btn').click();
await b.getByRole('tab', { name: 'Discussion' }).click(); await b.fill('#f-chat', 'Salut <b>Alice</b> !'); await b.press('#f-chat', 'Enter');
await a.getByRole('tab', { name: 'Discussion' }).click(); await a.getByText('Salut <b>Alice</b> !').waitFor({ timeout: 9000 }); await shot(a, '9-chat');
await a.getByRole('tab', { name: 'Membres' }).click(); await a.getByRole('button', { name: /Bob/ }).click(); await shot(a, '10-membre'); await a.getByText('Défier en duel').click();
await a.getByRole('button', { name: 'Jouer' }).click(); await a.locator('.board').waitFor(); await db.exec("update game.duels set a_started = a_started - interval '1 minute'");
await finish(a); assert.equal(await a.locator('#modal h2').innerText(), 'Score envoyé'); await a.locator('#modal .btn').click();
await nav(a, 'Classement'); await a.waitForTimeout(400); await shot(a, '11-classement');
await nav(a, 'Profil'); await shot(a, '12-profil');
assert.equal((await db.query('select count(*)::int n from game.progress')).rows[0].n, 1, 'progression invité transférée');
await a.setViewportSize({ width: 1200, height: 800 }); await nav(a, 'Aventure'); await a.waitForTimeout(200); await shot(a, '13-bureau');
// hors ligne : le service worker sert l'application
await a.evaluate(() => navigator.serviceWorker.ready); await a.reload(); await a.waitForTimeout(500);
await a.context().setOffline(true); await a.reload(); await a.locator('.node.now').waitFor(); console.log('hors ligne : ok');
await br.close(); srv.close(); srv.closeAllConnections(); await db.close();
const real = errs.filter(e => !/ERR_INTERNET_DISCONNECTED|Failed to load resource/.test(e));
assert.deepEqual(real, []); console.log('parcours complet : ok');
process.exit(0);
