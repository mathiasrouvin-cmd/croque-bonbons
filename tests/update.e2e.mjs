// Mise à jour installée toute seule à l'ouverture, ou proposée si le jeu est déjà ouvert : l'appli Android et le site sont simulés.
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const { SITE } = await import('../public/config.js'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
const file = p => readFile(new URL('../public/' + p, import.meta.url)), cur = JSON.parse(await file('version.json'));
const br = await chromium.launch();
async function app(code, o = {}) {
  const c = await br.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', reducedMotion: 'reduce' }), p = await c.newPage(), out = [];
  p.setDefaultTimeout(8000); p.on('pageerror', e => { throw e; });
  await c.route('**/*', async r => {
    const u = new URL(r.request().url());
    if (u.hostname === 'appassets.androidplatform.net') { if (u.pathname === '/__ok') { out.push('ok'); return r.fulfill({ body: 'ok' }); }
      if (u.pathname === '/__update') { out.push('update'); if (o.attend) await new Promise(r => setTimeout(r, o.attend)); if (o.installe) o.neuf = o.installe; return r.fulfill(o.state ? { body: o.state } : { status: 404 }); }
      const f = u.pathname.slice(1) || 'index.html'; if (f === 'index.html') { out.push('page'); o.sert = o.neuf; } if (f === 'version.json' && o.sert) return r.fulfill({ json: { ...cur, code: o.sert, name: '9.9' } }); return r.fulfill({ body: await file(f), contentType: T[f.split('.').pop()] ?? 'application/octet-stream' }); }
    if (u.href.startsWith(SITE + 'version.json') && !o.offline) return r.fulfill({ json: { ...cur, code: o.code ?? code, name: '9.9' }, headers: { 'access-control-allow-origin': '*' } });
    if (u.href.startsWith(SITE)) out.push(u.href);
    return r.abort();
  });
  if (o.avant) await p.addInitScript(o.avant); await p.goto('https://appassets.androidplatform.net/' + (o.adresse ?? '')); if (o.pendant) await o.pendant(p, out); await p.locator('.node.now').waitFor(); await p.waitForTimeout(300); assert.ok(out.includes('ok'), 'démarrage signalé avant la fin du logo'); await p.locator('#accueil').waitFor({ state: 'detached' });
  return { p, out };
}
const title = p => p.locator('#modal h2'), next = cur.code + 1;
const none = async (why, ...a) => { const { p, out } = await app(...a); await p.waitForTimeout(700); assert.equal(await p.locator('#modal[open]').count(), 0, why); return out; };
const [same] = await Promise.all([none('même version', cur.code), none('hors ligne', next, { offline: true }), none('échec', next, { state: 'fail' }), none('version abandonnée', next, { state: 'bad' })]);
assert.deepEqual(same, ['page', 'ok']);
// À l'ouverture : téléchargée derrière l'écran de démarrage, puis rechargée sans rien demander
let a = await app(next, { state: 'ready', installe: next, attend: 1500, pendant: async p => { await p.locator('#accueil .etat').waitFor(); if (process.argv[2]) await p.screenshot({ path: process.argv[2] }); await p.locator('#accueil .etat').waitFor({ state: 'detached' }); } });
await a.p.getByText('Jeu mis à jour : version 9.9').waitFor(); assert.equal(await a.p.locator('#modal[open]').count(), 0); assert.deepEqual(a.out, ['page', 'ok', 'update', 'page', 'ok'], 'déclarée bonne, téléchargée, rechargée une seule fois'); assert.equal(await a.p.evaluate(() => sessionStorage.maj ?? null), null);
// L'ancienne version revient quand même : un seul essai, pas de boucle, et le jeu reste utilisable
a = await app(next, { state: 'ready' }); await a.p.waitForTimeout(700); assert.equal(a.out.filter(x => x === 'page').length, 2); assert.equal(await a.p.locator('#modal[open]').count(), 0);
await a.p.locator('.node.now').click(); await a.p.getByRole('button', { name: 'J\'ai compris' }).click(); await a.p.getByText('Jouer', { exact: true }).waitFor(); await a.p.context().close();
// Retour de Google : son résultat s'affiche, pas de rechargement ; la version est proposée
a = await app(next, { state: 'ready', adresse: '?error=x' }); await a.p.getByText('Connexion Google annulée.').waitFor(); assert.equal(a.out.filter(x => x === 'page').length, 1); await a.p.context().close();
// Un téléchargement précédent peut encore tourner : on entre dans le jeu, sans en lancer un second
a = await app(next, { state: 'ready', avant: () => localStorage.setItem('croque-bonbons-maj', Date.now()) }); assert.ok(!a.out.includes('update'));
await a.p.evaluate(() => localStorage.removeItem('croque-bonbons-maj')); await a.p.getByText('Nouvelle version prête').waitFor(); assert.ok(a.out.includes('update')); await a.p.context().close();
// Vie perdue annoncée après la mise à jour, une seule fois
a = await app(next, { state: 'ready', installe: next, avant: () => { if (!localStorage.essai) { localStorage.essai = 1; localStorage.setItem('croque-bonbons', JSON.stringify({ playing: { n: 1, moved: true, isNew: true }, guest: { coins: 200, hammer: 0, shuffle: 0, gift: null, progress: {} } })); } } });
await a.p.getByText('Jeu mis à jour : version 9.9').waitFor(); await a.p.getByText(/Partie interrompue/).waitFor(); await a.p.waitForTimeout(100); assert.ok(!(await a.p.evaluate(() => localStorage.getItem('croque-bonbons'))).includes('Partie interrompue')); await a.p.context().close();
// Joueur pressé : le jeu est déjà ouvert, la version arrive pendant qu'il est dans une autre boîte ; elle est proposée avant le niveau suivant
const vite = {}; a = await app(cur.code, vite); vite.code = next; vite.state = 'ready'; vite.attend = 1200;
await a.p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await a.p.locator('.node.now').click(); await a.p.getByRole('button', { name: 'J\'ai compris' }).waitFor(); await a.p.waitForTimeout(1600);
assert.ok(a.out.includes('update'), 'téléchargée même si une boîte est ouverte'); assert.equal(await a.p.getByText('Nouvelle version prête').count(), 0); await a.p.getByRole('button', { name: 'J\'ai compris' }).click(); await a.p.getByText('Jouer', { exact: true }).waitFor(); await a.p.waitForTimeout(300); await a.p.getByRole('button', { name: 'Fermer' }).click();
await a.p.locator('.node.now').click(); await a.p.getByText('Nouvelle version prête').waitFor(); await a.p.waitForTimeout(300);
await a.p.getByText('Plus tard').click(); await a.p.getByText('Jouer', { exact: true }).waitFor(); // « Plus tard » : le niveau s'ouvre
const deux = {}; a = await app(cur.code, deux); deux.code = next; deux.state = 'ready'; await a.p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await a.p.getByText('Mettre à jour', { exact: true }).waitFor(); await a.p.waitForTimeout(300); await a.p.getByText('Mettre à jour', { exact: true }).click(); await a.p.waitForTimeout(1500);
assert.equal(a.out.filter(x => x === 'ok').length, 2); assert.ok(!a.out.some(x => x.includes('.apk'))); // rechargé, sans APK
for (const state of ['apk', undefined]) {
  a = await app(next, { state }); await a.p.getByText('Télécharger', { exact: true }).click(); await a.p.waitForTimeout(400);
  assert.equal(a.out.at(-1), `${SITE}croque-bonbons.apk?v=${next}`);
}
// Publiée pendant que l'appli est ouverte : proposée au retour dans l'appli, sans attendre une heure
const live = {}; a = await app(cur.code, live); live.code = next; live.state = 'ready';
const back = min => a.p.evaluate(m => { const now = Date.now; Date.now = () => now() + m * 60e3; document.dispatchEvent(new Event('visibilitychange')); }, min);
await back(0); await a.p.getByText('Nouvelle version prête').waitFor(); await a.p.getByText('Plus tard').click();
await back(5); await a.p.waitForTimeout(400); assert.equal(await a.p.locator('#modal[open]').count(), 0, 'pas de rappel juste après « Plus tard »');
// À la demande, depuis le profil : toujours une réponse
await a.p.locator('#nav').getByText('Profil').click(); await a.p.getByText('Version ' + cur.name).waitFor(); if (process.argv[3]) { await a.p.locator('.version').scrollIntoViewIfNeeded(); await a.p.screenshot({ path: process.argv[3] }); }
const ask = () => a.p.getByRole('button', { name: 'Chercher une mise à jour' }).click();
live.state = 'fail'; await ask(); await a.p.getByText(/n'a pas pu être téléchargée/).waitFor();
await ask(); await a.p.waitForTimeout(800); live.state = 'ready'; await a.p.getByText('Nouvelle version prête').waitFor(); await a.p.getByText('Plus tard').click(); // échec passager : réessayé tout seul
live.offline = true; await ask(); await a.p.getByText(/Impossible de vérifier/).waitFor(); live.offline = false;
live.code = cur.code; await ask(); await a.p.getByText('Tu as déjà la dernière version.').waitFor();
live.code = next; live.state = 'ready'; await ask(); await a.p.getByText('Nouvelle version prête').waitFor(); await a.p.getByText('Plus tard').click();
live.code = next + 1; await back(0); await a.p.getByText('Nouvelle version prête').waitFor(); // reportée, puis une autre sort : proposée aussitôt
console.log('mise à jour : ok'); await br.close();
