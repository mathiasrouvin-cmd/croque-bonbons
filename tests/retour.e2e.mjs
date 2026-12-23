// Le geste « retour » du téléphone ne doit ni quitter le niveau ni ouvrir de boîte ; la flèche, elle, demande confirmation. Lancer : node tests/retour.e2e.mjs
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { openDb, serve } from '../server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const srv = serve(await openDb()); await new Promise(r => srv.listen(0, r)); const br = await chromium.launch(), url = `http://localhost:${srv.address().port}/`;
for (const iphone of [false, true]) {
  const p = await (await br.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true })).newPage(); p.setDefaultTimeout(8000);
  const errs = []; p.on('pageerror', e => errs.push(e.message)); if (iphone) await p.addInitScript(() => Object.defineProperty(navigator, 'standalone', { value: true }));
  await p.goto(url); await p.locator('#accueil').waitFor({ state: 'detached' }); const n0 = await p.evaluate(() => history.length);
  await p.locator('.node.now').dispatchEvent('click'); await p.getByRole('button', { name: 'J\'ai compris' }).click(); await p.getByRole('button', { name: 'Jouer' }).click(); await p.locator('.piece').first().waitFor(); await p.waitForTimeout(1500);
  const state = () => p.evaluate(() => [!document.querySelector('#game').hidden, document.querySelector('#modal').open]);
  if (iphone) assert.equal(await p.evaluate(() => history.length), n0, 'aucune page où revenir');
  else for (let k = 0; k < 4; k++) { await p.touchscreen.tap(195, 400); await p.evaluate(() => history.back()); await p.waitForTimeout(300); assert.deepEqual(await state(), [true, false], 'retour n° ' + (k + 1)); }
  const edge = x => p.evaluate(x => { const el = document.elementFromPoint(x, 400), t = new Touch({ identifier: 1, target: el, clientX: x, clientY: 400 }), e = new TouchEvent('touchstart', { touches: [t], cancelable: true, bubbles: true }); el.dispatchEvent(e); return e.defaultPrevented; }, x);
  assert.deepEqual([await edge(5), await edge(195), await edge(386)], [true, false, true], 'bords bloqués, centre libre');
  await p.getByRole('button', { name: 'Quitter la partie' }).click(); await p.getByRole('button', { name: 'Quitter', exact: true }).click(); await p.locator('.node.now').waitFor(); await p.waitForTimeout(300);
  assert.equal((await state())[0], false); assert.equal(await p.url(), url); assert.deepEqual(errs, []);
}
console.log('retour : ok'); await br.close(); process.exit(0);
