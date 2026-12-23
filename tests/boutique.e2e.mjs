// Boutique et stock d'outils, en invité puis avec un compte. Lancer : node tests/boutique.e2e.mjs [dossier-captures]
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { openDb, serve } from '../server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2], db = await openDb(), srv = serve(db); await new Promise(r => srv.listen(0, r));
const br = await chromium.launch(), errs = [];
const p = await (await br.newContext({ viewport: { width: 360, height: 700 }, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(8000);
p.on('pageerror', e => errs.push(e.message));
const shot = n => out && p.screenshot({ path: `${out}/${n}.png` });
const url = `http://localhost:${srv.address().port}/`;
// Ancienne partie d'invité : 20 niveaux faits, pas encore de stock
await p.addInitScript(() => { if (!localStorage.getItem('croque-bonbons')) localStorage.setItem('croque-bonbons', JSON.stringify({ guest: { coins: 650, gift: null, progress: Object.fromEntries(Array.from({ length: 20 }, (_, i) => [i + 1, { stars: 1, score: 1 }])) } })); });
await p.goto(url); await p.getByRole('button', { name: 'Plus tard' }).click(); // 21e niveau : présentation du premier événement
const guest = () => p.evaluate(() => JSON.parse(localStorage.getItem('croque-bonbons')).guest);
const shop = () => p.locator('#nav').getByText('Boutique').click();
await shop(); await p.waitForTimeout(300); await shot('boutique');
assert.match(await p.locator('.shop').innerText(), /Tu en as 1[\s\S]*niveau 40[\s\S]*Tu en as 1[\s\S]*niveau 30/);
await p.getByRole('button', { name: /Acheter un marteau/ }).click(); await p.getByText('Tu en as 2').waitFor();
let g = await guest(); assert.deepEqual([g.coins, g.hammer, g.shuffle], [250, 2, 1]);
assert.ok(await p.getByRole('button', { name: /Acheter un marteau/ }).isDisabled());
// En partie : le stock baisse, pas les pièces
await p.locator('#nav').getByText('Aventure').click(); await p.click('.node.now'); await p.getByRole('button', { name: 'Jouer' }).click();
await p.waitForTimeout(1200); await shot('partie');
await p.locator('.tool[data-k=shuffle]').click(); await p.waitForTimeout(1200);
assert.equal(await p.locator('.tool[data-k=shuffle] .cost').innerText(), 'Aucun');
await p.locator('.tool[data-k=shuffle]').click(); await p.getByText(/Plus de mélange/).waitFor(); await shot('vide');
await p.locator('.tool[data-k=hammer]').click(); const r = await p.locator('.board').boundingBox();
await p.mouse.click(r.x + r.width * .56, r.y + r.height * .56); await p.waitForTimeout(1500);
g = await guest(); assert.deepEqual([g.coins, g.hammer, g.shuffle], [250, 1, 0]);
// Avec un compte : même chose, décidé par le serveur
const q = async (fn, a) => (await fetch(`${url}rest/v1/rpc/cb_${fn}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(a) })).json();
const acc = await q('register', { p_name: 'Boutik', p_password: 'motdepasse', p_avatar: 0 }); await db.exec('update game.users set coins = 250'); acc.me.coins = 250;
await p.evaluate(a => localStorage.setItem('croque-bonbons', JSON.stringify({ token: a.token, me: a.me })), acc); await p.reload(); await p.waitForTimeout(500);
await shop(); await p.getByRole('button', { name: /Acheter un mélange/ }).click(); await p.getByText('Tu en as 1').waitFor();
const me = await q('me', { p_token: acc.token }); assert.deepEqual([me.coins, me.hammer, me.shuffle], [0, 0, 1]);
assert.deepEqual(errs, []); console.log('boutique : ok'); await br.close(); srv.close(); process.exit(0);
