// Connexion Google avec un faux fournisseur : vérifie le flux PKCE, la création directe, le changement de pseudo, le transfert et la liaison.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { openDb, serve, rpc } from '../server.mjs';
import { API_URL } from '../public/config.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const db = await openDb(), srv = serve(db); await new Promise(r => srv.listen(0, r));
const url = `http://localhost:${srv.address().port}/`, br = await chromium.launch(), errs = [];
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type, apikey, authorization' };
const config = await readFile(new URL('../public/config.js', import.meta.url), 'utf8');
let sub, challenge, enabled = false;

const asGoogle = (fn, args) => db.transaction(async t => {
  await t.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub, app_metadata: { provider: 'google' } })]);
  const k = Object.keys(args);
  return (await t.query(`select public.${fn}(${k.map((n, i) => `${n} => $${i + 1}`)}) r`, Object.values(args))).rows[0].r;
});
async function supabase(r) {
  const q = r.request(), u = new URL(q.url()), json = (b, status = 200) => r.fulfill({ status, headers: cors, json: b });
  if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: cors });
  if (u.pathname.endsWith('/settings')) return json({ external: { google: enabled } });
  if (u.pathname.endsWith('/authorize')) {
    challenge = u.searchParams.get('code_challenge');
    return r.fulfill({ status: 302, headers: { location: u.searchParams.get('redirect_to') + '?code=abc' } });
  }
  if (u.pathname.endsWith('/token')) {
    const b = q.postDataJSON();
    const ok = b.auth_code === 'abc' && createHash('sha256').update(b.code_verifier).digest('base64url') === challenge;
    return json(ok ? { access_token: 'jeton' } : { error: 'pkce' }, ok ? 200 : 400);
  }
  const fn = u.pathname.split('/').pop(), args = q.postDataJSON();
  try { return json(await (q.headers().authorization === 'Bearer jeton' ? asGoogle(fn, args) : rpc(db, fn, args))); }
  catch (e) { return json({ message: e.message }, 400); }
}
async function open() {
  const c = await br.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' }), p = await c.newPage();
  p.setDefaultTimeout(6000);
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**/config.js', r => r.fulfill({ contentType: 'text/javascript', body: config }));
  await p.route(API_URL + '/**', supabase);
  await p.goto(url);
  return p;
}
const profile = p => p.locator('#nav').getByText('Profil').click();
const google = p => p.getByText('Continuer avec Google').click();

await rpc(db, 'cb_register', { p_name: 'Pris', p_password: 'motdepasse' });
// 0. Google pas encore activé : bouton visible, message clair, formulaire classique ouvert
const z = await open(); await profile(z); await z.locator('#f-name').waitFor(); await google(z); await z.getByText('pas encore activée').waitFor();
enabled = true;
// 1. Nouveau joueur : compte créé directement, progression d'invité transférée, pseudo modifiable
sub = '11111111-1111-4111-8111-111111111111';
const a = await open();
await a.evaluate(() => localStorage.setItem('croque-bonbons', JSON.stringify({ guest: { coins: 200, gift: null, progress: { 1: { stars: 1, score: 15000 } } } })));
await a.reload(); await profile(a); await a.getByText('Continuer avec Google').waitFor();
if (process.argv[2]) await a.screenshot({ path: process.argv[2] + '/google.png' });
await google(a); await a.getByText('Choisis ton pseudo').waitFor();
assert.equal((await db.query('select count(*)::int n from game.users where google_id is not null')).rows[0].n, 1); // compte déjà créé
await a.waitForTimeout(400); if (process.argv[2]) await a.screenshot({ path: process.argv[2] + '/google2.png' });
await a.fill('#f-nick', 'pris'); await a.getByText('est parti').click(); await a.getByText('déjà pris').waitFor();
await a.fill('#f-nick', 'Gigi'); await a.getByText('est parti').click(); await a.locator('h1', { hasText: 'Gigi' }).waitFor(); await a.getByText('Compte Google lié.').waitFor();
await a.getByText('Changer mon pseudo').click(); await a.fill('#f-nick', 'Gigi2'); await a.getByText('Enregistrer').click(); await a.locator('h1', { hasText: 'Gigi2' }).waitFor();
assert.equal(new URL(a.url()).search, '');
await a.waitForTimeout(400);
assert.equal((await db.query("select count(*)::int n from game.progress p join game.users u on u.id = p.user_id where u.name = 'Gigi2'")).rows[0].n, 1);
// 2. Autre appareil : même compte retrouvé
const b = await open(); await profile(b); await google(b); await b.locator('h1', { hasText: 'Gigi' }).waitFor();
// 3. Compte à mot de passe existant : liaison
sub = '22222222-2222-4222-8222-222222222222';
const c = await open(); await profile(c); await c.locator('summary').first().click(); await c.getByRole('tab', { name: 'Connexion' }).click();
await c.fill('#f-name', 'Pris'); await c.fill('#f-pass', 'motdepasse'); await c.getByText('Me connecter').click();
await c.getByText('Lier mon compte Google').click(); await c.getByText('Compte Google lié.').waitFor(); await c.locator('h1', { hasText: 'Pris' }).waitFor();
assert.deepEqual(errs, []);
console.log('Google : ok');
process.exit(0);
