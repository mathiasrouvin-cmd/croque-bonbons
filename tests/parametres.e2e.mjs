// Onglet Paramètres, contrôle parental, anglais et fonctions de l'appli Android (simulées). Lancer : node tests/parametres.e2e.mjs [dossier-captures]
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { openDb, serve } from '../server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2], db = await openDb(), srv = serve(db); await new Promise(r => srv.listen(0, r));
const url = `http://localhost:${srv.address().port}/`, br = await chromium.launch(), errs = [], KEY = 'croque-bonbons';
const page = async (store, opts = {}) => {
  const c = await br.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce', hasTouch: true, permissions: ['clipboard-read', 'clipboard-write'], ...opts }), p = await c.newPage(); await p.addInitScript(() => { navigator.clipboard.writeText = async t => { window.copied = t; }; }); /* le presse-papiers est commun à toutes les pages */
  p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(([k, s]) => { globalThis.missing = new Set(); if (s && !localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(s)); }, [KEY, store]);
  return p;
};
const nav = (p, i) => p.locator('#nav button').nth(i).click(), store = p => p.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
const shot = (p, n) => out && p.screenshot({ path: `${out}/${n}.png` });
const sw = (p, n) => p.getByRole('switch', { name: n }), toast = (p, t) => p.locator('#toast').getByText(t).waitFor();
const post = async (fn, a) => (await fetch(`${url}rest/v1/rpc/cb_${fn}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(a) })).json();
const acc = await post('register', { p_name: 'Reglo', p_password: 'motdepasse', p_avatar: 0 }), ami = await post('register', { p_name: 'Ami', p_password: 'motdepasse', p_avatar: 1 });
await db.query('update game.users set coins = 5000');
const g = await post('guild_create', { p_token: acc.token, p_name: 'Jouer', p_emblem: 0, p_description: 'Niveau 5', p_open: true }); assert.ok(g.guild, JSON.stringify(g));
await post('guild_join', { p_token: ami.token, p_guild: g.guild }); await post('guild_say', { p_token: ami.token, p_body: 'Boutique' });

async function web() {
  const p = await page(null); await p.goto(url); await nav(p, 5); await shot(p, 'invite');
  for (const [n, k] of [['Musique', 'music'], ['Vibration', 'vibrate']]) { await sw(p, n).click(); assert.equal((await store(p)).opts[k], true, n); }
  await sw(p, 'Indices').click(); assert.equal((await store(p)).opts.hint, false); await sw(p, 'Son').click(); assert.equal((await store(p)).mute, true);
  assert.ok(await sw(p, 'Notifications').isDisabled());
  await p.getByRole('button', { name: 'Inviter' }).click(); await toast(p, 'Lien copié'); assert.match(await p.evaluate(() => window.copied), /Croque-Bonbons : http/);
  await p.getByRole('button', { name: 'Assistance' }).click(); await p.getByText('Comment gagner 3 étoiles').click(); await shot(p, 'aide'); await p.getByRole('button', { name: 'Fermer' }).click();
  await p.getByRole('button', { name: 'Enregistrer ma progression' }).click(); await toast(p, 'Connecte-toi pour');
  // Contrôle parental : code, limite atteinte, mauvais code
  await nav(p, 5); const open = () => p.getByRole('button', { name: /Contrôle parental/ }).click(), code = async c => { await p.fill('#f-pin', c); await p.getByRole('button', { name: 'Valider' }).click(); };
  await open(); await code('12'); await p.getByText('Il faut 4 chiffres.').waitFor(); await code('1234'); await p.selectOption('#f-plimit', '30'); await shot(p, 'parental'); await p.getByRole('button', { name: 'Enregistrer', exact: true }).click(); await toast(p, 'activé');
  await p.evaluate(k => { const s = JSON.parse(localStorage.getItem(k)); s.opts.played = { day: new Date().toLocaleDateString('sv'), min: 30 }; localStorage.setItem(k, JSON.stringify(s)); }, KEY); await p.reload();
  await p.click('.node.now'); await p.getByText('Le temps de jeu fixé').waitFor(); await p.locator('.mbtns').getByText('Fermer').click();
  await nav(p, 5); await open(); await code('9999'); await p.getByText('Code incorrect.').waitFor(); await code('1234'); await p.getByText('Désactiver le contrôle').click(); await toast(p, 'désactivé');
  await nav(p, 0); await p.click('.node.now'); await p.getByRole('button', { name: 'J\'ai compris' }).click(); await p.getByRole('button', { name: 'Jouer' }).waitFor();
}
async function member() {
  const p = await page({ token: acc.token, me: acc.me, opts: { parent: { pin: '1234', chat: true, limit: 0 } } }); await p.goto(url);
  await nav(p, 2); await p.getByRole('tab', { name: 'Membres' }).waitFor(); assert.equal(await p.getByRole('tab', { name: 'Discussion' }).count(), 0, 'discussion masquée');
  await nav(p, 5); await p.getByRole('button', { name: 'Voir ma guilde' }).waitFor(); await shot(p, 'membre'); await p.locator('#view').evaluate(v => (v.scrollTop = 9e9)); await shot(p, 'membre2');
  await p.getByRole('button', { name: 'Enregistrer ma progression' }).click(); await toast(p, 'Progression enregistrée');
  await p.getByRole('button', { name: 'Inviter' }).click(); await toast(p, 'Lien copié'); assert.match(await p.evaluate(() => window.copied), /Code de ma guilde : \w+/);
}
async function english() {
  const pr = Object.fromEntries(Array.from({ length: 119 }, (_, i) => [i + 1, { stars: 2, score: 5 }]));
  const p = await page({ auto: new Date().toISOString().slice(0, 10), guest: { coins: 100, gift: null, hammer: 1, shuffle: 0, progress: pr } }); await p.goto(url); await nav(p, 5);
  await p.getByRole('button', { name: 'Langue' }).click(); await p.getByRole('button', { name: 'English' }).click(); await p.locator('#nav').getByRole('button', { name: 'Settings' }).waitFor(); await nav(p, 5); await shot(p, 'anglais');
  for (const i of [1, 2, 3, 4, 5, 0]) { await nav(p, i); await p.waitForTimeout(250); }
  await p.click('.node.now'); await shot(p, 'anglais-niveau'); await p.getByRole('button', { name: 'Play' }).click(); await p.waitForTimeout(500); await shot(p, 'anglais-partie'); await p.locator('[data-k=shuffle]').click(); await p.getByRole('button', { name: 'Leave the game' }).click(); await p.locator('.mbtns').getByText('Leave').click();
  const m = new Set(await p.evaluate(() => [...missing]));
  await p.evaluate(([k, a]) => { const s = JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify({ ...s, token: a.token, me: a.me })); }, [KEY, acc]); await p.reload();
  await nav(p, 2); for (const t of ['Members', 'Duels', 'Chat', 'Raid']) { await p.getByRole('tab', { name: t }).click(); await p.waitForTimeout(150); if (t === 'Chat') { await p.locator('.msgs').getByText('Boutique', { exact: true }).waitFor(); await shot(p, 'anglais-chat'); } }
  await p.getByRole('heading', { name: 'Jouer' }).waitFor(); await p.getByText('Niveau 5').first().waitFor(); // textes des joueurs jamais traduits
  await p.getByRole('button', { name: 'Guild options' }).click(); await p.getByRole('button', { name: 'Close' }).click(); await nav(p, 3); await p.waitForTimeout(300); await nav(p, 4); await p.waitForTimeout(200);
  // Textes de tous les niveaux et de tous les refus du serveur
  const sql = (await Promise.all(['001_init', '003_google', '004_google_direct', '006_progression', '009_boutique', '022_economie'].map(f => readFile(new URL(`../supabase/migrations/${f}.sql`, import.meta.url), 'utf8')))).join();
  const texts = [...sql.matchAll(/(?:exception|'error',) '((?:[^']|'')+)'/g)].map(x => x[1].replaceAll("''", "'")).filter(x => x !== 'SESSION');
  const late = await p.evaluate(async t => { const { tr } = await import('./i18n.js'), w = await import('./world.js'); missing.clear?.call; [...t, ...Object.values(w.TIPS), ...w.HARD, ...Object.values((await import('./tuto.js')).LESSONS).map(l => l.title)].forEach(tr); return [...missing]; }, texts);
  late.forEach(x => m.add(x)); const { CHAPTERS } = await import('../public/world.js'), { BOSSES } = await import('../public/art.js');
  return [...m].filter(x => !/^(https:|\w{3} \d\d:\d\d$|[0-9A-F]{8}$)/.test(x) && // adresse, date, code de guilde
    !CHAPTERS.includes(x) && !BOSSES.includes(x) && !['Croque-Bonbons', 'Français', 'English', 'Reglo', 'Ami'].includes(x));
}
async function app(shell) {
  const seen = [], T = { html: 'text/html', js: 'text/javascript', css: 'text/css' }, p = await page(null);
  await p.context().route('**/*', async r => {
    const u = new URL(r.request().url()); if (u.hostname !== 'appassets.androidplatform.net') return r.abort();
    if (u.pathname.startsWith('/__')) { if (u.pathname !== '/__ok') seen.push(u.pathname + u.search); const a = { '/__shell': '13', '/__notify': u.search.includes('state') ? 'blocked' : 'ask', '/__share': 'ok' }[u.pathname]; return shell && a ? r.fulfill({ body: a }) : r.fulfill({ status: 404 }); }
    const f = u.pathname.slice(1) || 'index.html'; r.fulfill({ body: await readFile(new URL('../public/' + f, import.meta.url)), contentType: T[f.split('.').pop()] ?? 'application/octet-stream' });
  });
  await p.goto('https://appassets.androidplatform.net/'); await nav(p, 5); await sw(p, 'Notifications').click();
  if (!shell) { await p.getByText('Nouvelle appli nécessaire').waitFor(); await shot(p, 'vieille-appli'); await p.getByText('Plus tard').click(); assert.equal(await sw(p, 'Notifications').getAttribute('aria-checked'), 'false'); return; }
  await toast(p, 'Autorise les notifications'); assert.ok(seen.some(x => x.startsWith('/__notify?on=1&title=Ton+cadeau'))); assert.equal(await sw(p, 'Notifications').getAttribute('aria-checked'), 'true');
  await nav(p, 0); await nav(p, 5); await p.getByText('bloquées dans les réglages').waitFor();
  await p.getByRole('button', { name: 'Inviter' }).click(); await p.waitForTimeout(200); assert.ok(seen.some(x => x.startsWith('/__share?text=')));
  await sw(p, 'Notifications').click(); await p.waitForTimeout(200); assert.ok(seen.some(x => x.startsWith('/__notify?on=0')));
}
const r = await Promise.allSettled([web(), member(), english(), app(true), app(false)]);
r.forEach((x, i) => x.status === 'rejected' && console.log(['web', 'membre', 'anglais', 'appli', 'vieille appli'][i], ':', x.reason.message.slice(0, 500), x.reason.stack.match(/parametres.e2e.mjs:\d+/)?.[0]));
console.log('non traduits :', r[2].value); console.log('erreurs :', errs);
const ok = r.every(x => x.status === 'fulfilled') && !r[2].value.length && !errs.length; console.log('paramètres :', ok ? 'ok' : 'ÉCHEC'); process.exit(ok ? 0 : 1);
