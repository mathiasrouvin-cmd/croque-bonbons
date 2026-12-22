// Mise à jour proposée au lancement : l'adresse de l'APK et le site sont simulés.
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const { SITE } = await import('../public/config.js'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
const file = p => readFile(new URL('../public/' + p, import.meta.url)), cur = JSON.parse(await file('version.json'));
const br = await chromium.launch();
async function app(code, { offline } = {}) {
  const c = await br.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', reducedMotion: 'reduce' }), p = await c.newPage(), out = [];
  p.setDefaultTimeout(8000); p.on('pageerror', e => { throw e; });
  await c.route('**/*', async r => {
    const u = new URL(r.request().url());
    if (u.hostname === 'appassets.androidplatform.net') { const f = u.pathname.slice(1) || 'index.html'; return r.fulfill({ body: await file(f), contentType: T[f.split('.').pop()] ?? 'application/octet-stream' }); }
    if (u.href.startsWith(SITE + 'version.json') && !offline) return r.fulfill({ json: { ...cur, code, name: '9.9' }, headers: { 'access-control-allow-origin': '*' } });
    if (u.href.startsWith(SITE)) out.push(u.href);
    return r.abort();
  });
  await p.goto('https://appassets.androidplatform.net/'); await p.locator('.node.now').waitFor();
  return { p, out };
}
const title = p => p.getByText('Mise à jour disponible');
let a = await app(cur.code); await a.p.waitForTimeout(800); assert.equal(await title(a.p).count(), 0, 'même version : rien');
a = await app(1, { offline: true }); await a.p.waitForTimeout(800); assert.equal(await title(a.p).count(), 0, 'hors ligne : rien');
a = await app(cur.code + 1); await title(a.p).waitFor(); if (process.argv[2]) await a.p.screenshot({ path: process.argv[2] });
await a.p.getByText('Plus tard').click(); await a.p.locator('.node.now').click(); await a.p.getByText('Jouer', { exact: true }).waitFor(); // le jeu reste utilisable
a = await app(cur.code + 1); await a.p.getByText('Mettre à jour', { exact: true }).click(); await a.p.waitForTimeout(500);
assert.deepEqual(a.out, [`${SITE}croque-bonbons.apk?v=${cur.code + 1}`]);
console.log('mise à jour : ok'); await br.close();
