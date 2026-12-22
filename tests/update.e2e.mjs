// Mise à jour proposée au lancement : l'adresse de l'APK et le site sont simulés.
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const { SITE } = await import('../public/config.js'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
const file = p => readFile(new URL('../public/' + p, import.meta.url)), cur = JSON.parse(await file('version.json'));
const br = await chromium.launch();
async function app(code, { offline, state } = {}) {
  const c = await br.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', reducedMotion: 'reduce' }), p = await c.newPage(), out = [];
  p.setDefaultTimeout(8000); p.on('pageerror', e => { throw e; });
  await c.route('**/*', async r => {
    const u = new URL(r.request().url());
    if (u.hostname === 'appassets.androidplatform.net') { if (u.pathname === '/__ok') { out.push('ok'); return r.fulfill({ body: 'ok' }); }
      if (u.pathname === '/__update') { out.push('update'); return r.fulfill(state ? { body: state } : { status: 404 }); }
      const f = u.pathname.slice(1) || 'index.html'; return r.fulfill({ body: await file(f), contentType: T[f.split('.').pop()] ?? 'application/octet-stream' }); }
    if (u.href.startsWith(SITE + 'version.json') && !offline) return r.fulfill({ json: { ...cur, code, name: '9.9' }, headers: { 'access-control-allow-origin': '*' } });
    if (u.href.startsWith(SITE)) out.push(u.href);
    return r.abort();
  });
  await p.goto('https://appassets.androidplatform.net/'); await p.locator('.node.now').waitFor();
  return { p, out };
}
const title = p => p.locator('#modal h2'), next = cur.code + 1;
const none = async (why, ...a) => { const { p, out } = await app(...a); await p.waitForTimeout(700); assert.equal(await p.locator('#modal[open]').count(), 0, why); return out; };
const [same] = await Promise.all([none('même version', cur.code), none('hors ligne', next, { offline: true }), none('échec', next, { state: 'fail' }), none('version abandonnée', next, { state: 'bad' })]);
assert.deepEqual(same, ['ok']);
let a = await app(next, { state: 'ready' }); await a.p.getByText('Nouvelle version prête').waitFor(); if (process.argv[2]) await a.p.screenshot({ path: process.argv[2] });
await a.p.getByText('Plus tard').click(); await a.p.locator('.node.now').click(); await a.p.getByText('Jouer', { exact: true }).waitFor(); // le jeu reste utilisable
a = await app(next, { state: 'ready' }); await a.p.getByText('Mettre à jour', { exact: true }).click(); await a.p.waitForTimeout(700);
assert.equal(a.out.filter(x => x === 'ok').length, 2); assert.ok(!a.out.some(x => x.includes('.apk'))); // rechargé, sans APK
for (const state of ['apk', undefined]) {
  a = await app(next, { state }); await a.p.getByText('Télécharger', { exact: true }).click(); await a.p.waitForTimeout(400);
  assert.equal(a.out.at(-1), `${SITE}croque-bonbons.apk?v=${next}`);
}
console.log('mise à jour : ok'); await br.close();
