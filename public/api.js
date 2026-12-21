import { API_URL, API_KEY, SOLO_ONLY } from './config.js';
import { LEVELS } from './levels.js';

const KEY = 'croque-bonbons';
const blank = () => ({ coins: 200, gift: null, progress: {} });
let mem = null;
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
/** État local : { token, me (cache du compte), guest, pending (résultats à synchroniser), mute, server } */
export const S = (mem = { token: null, me: null, guest: blank(), pending: [], mute: false, server: '', ...load() });
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { /* stockage indisponible */ } };
export const solo = SOLO_ONLY;
export const online = () => !!S.token;
export const player = () => (S.token && S.me) || S.guest;
export const progress = () => player().progress;
export const reached = () => Math.min(LEVELS.length, Math.max(0, ...Object.keys(progress()).map(Number)) + 1);
export const starsFor = (n, score) => (score >= LEVELS[n - 1].stars[1] ? 3 : score >= LEVELS[n - 1].stars[0] ? 2 : 1);

export class NetError extends Error {}
const listeners = new Set();
export const onChange = f => listeners.add(f);
const changed = () => { save(); listeners.forEach(f => f()); };

export async function call(fn, args = {}, auth = true, bearer = null) {
  const base = (S.server || API_URL).replace(/\/+$/, ''), headers = { 'content-type': 'application/json' };
  if (API_KEY && !S.server) headers.apikey = API_KEY;
  if (bearer) headers.authorization = 'Bearer ' + bearer;
  let r, data;
  try {
    r = await fetch(`${base}/rest/v1/rpc/cb_${fn}`, { method: 'POST', headers, body: JSON.stringify(auth ? { p_token: S.token, ...args } : args), signal: AbortSignal.timeout(15000) });
    data = await r.json();
  } catch { throw new NetError('Serveur injoignable. Vérifie ta connexion.'); }
  if (data?.message === 'SESSION') { S.token = S.me = null; S.pending = []; changed(); throw new Error('Session expirée, reconnecte-toi.'); }
  if (!r.ok) {
    if (r.status >= 500 || r.status === 404) throw new NetError('Serveur indisponible pour le moment.');
    throw new Error(data?.message || 'Action refusée.');
  }
  if (data?.error) throw new Error(data.error);
  return data;
}
/** Appel qui renvoie le profil à jour. */
export async function callMe(fn, args) { const me = await call(fn, args); S.me = me; applyPending(); changed(); return me; }

export async function signIn(create, name, password, avatar) {
  await enter(await call(create ? 'register' : 'login', create ? { p_name: name, p_password: password, p_avatar: avatar } : { p_name: name, p_password: password }, false), create);
}
async function enter(r, create) {
  S.token = r.token; S.me = r.me;
  // À l'inscription, la progression d'invité est transférée sur le compte.
  S.pending = create ? Object.entries(S.guest.progress).map(([l, p]) => ({ level: +l, score: p.score })).sort((a, b) => a.level - b.level) : [];
  if (create) S.guest = blank();
  applyPending(); changed();
  await sync();
}

// ---------- Google (Supabase Auth, flux PKCE) ----------
const inApp = typeof location !== 'undefined' && location.hostname === 'appassets.androidplatform.net';
const authApi = path => fetch(API_URL + '/auth/v1/' + path, { headers: { apikey: API_KEY }, signal: AbortSignal.timeout(10000) });
let ready;
/** Vrai si le serveur propose Google : le bouton apparaît dès que le fournisseur est activé dans Supabase. */
export const googleReady = () => (ready ??= API_KEY && !S.server ? authApi('settings').then(r => r.json()).then(d => !!d.external?.google).catch(() => (ready = null, false)) : Promise.resolve(false));
const b64 = u8 => btoa(String.fromCharCode(...u8)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
export async function startGoogle(link = false) {
  const verifier = b64(crypto.getRandomValues(new Uint8Array(48)));
  const challenge = b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
  S.oauth = { verifier, link }; save();
  const back = inApp ? 'croquebonbons://auth' : location.origin + location.pathname;
  location.href = `${API_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(back)}&code_challenge=${challenge}&code_challenge_method=s256`;
}
/** Au retour de Google. askName(erreur) demande un pseudo aux nouveaux joueurs. Renvoie un message ou null. */
export async function finishGoogle(askName) {
  const q = new URLSearchParams(location.search), code = q.get('code'), o = S.oauth;
  if (!code && !q.has('error')) return null;
  history.replaceState(null, '', location.pathname);
  delete S.oauth; save();
  if (!code || !o) throw new Error('Connexion Google annulée.');
  let t;
  try {
    const r = await fetch(API_URL + '/auth/v1/token?grant_type=pkce', { method: 'POST', headers: { apikey: API_KEY, 'content-type': 'application/json' }, body: JSON.stringify({ auth_code: code, code_verifier: o.verifier }), signal: AbortSignal.timeout(15000) });
    t = (await r.json()).access_token;
  } catch { throw new NetError('Serveur injoignable. Vérifie ta connexion.'); }
  if (!t) throw new Error('Connexion Google refusée, recommence.');
  if (o.link && S.token) { S.me = await call('google_link', {}, true, t); applyPending(); changed(); return 'Compte Google lié !'; }
  let r = await call('google', {}, false, t), err = '';
  while (r.needs_name) {
    const a = await askName(err); if (!a) return null;
    try { r = await call('google', { p_name: a.name, p_avatar: a.avatar }, false, t); } catch (e) { err = e.message; }
  }
  await enter(r, !!r.created);
  return 'Bienvenue ' + S.me.name + ' !';
}
export async function signOut() { try { await call('logout'); } catch { /* hors ligne : on oublie le jeton */ } S.token = S.me = null; S.pending = []; changed(); }
export function forget() { S.token = S.me = null; S.pending = []; changed(); }

function record(p, level, score) {
  const st = starsFor(level, score), old = p.progress[level];
  p.progress[level] = { stars: Math.max(st, old?.stars ?? 0), score: Math.max(score, old?.score ?? 0) };
  p.coins += 20 * Math.max(0, st - (old?.stars ?? 0));
}
const applyPending = () => S.pending.forEach(x => record(S.me, x.level, x.score));

let syncing = null;
export const sync = () => (syncing ??= doSync().finally(() => (syncing = null)));
async function doSync() {
  if (!S.token) return;
  const token = S.token;
  try {
    while (S.pending.length) {
      const x = S.pending[0];
      let me;
      try { me = await call('submit_level', { p_level: x.level, p_score: x.score }); }
      catch (e) { if (e instanceof NetError || S.token !== token) throw e; } // refus définitif : on passe au suivant
      if (S.token !== token) return;
      S.pending.shift();
      if (me) { S.me = me; applyPending(); }
      save();
    }
    await callMe('me');
  } catch { /* nouvelle tentative au retour du réseau */ }
}
export async function finishLevel(level, score) {
  if (!S.token) record(S.guest, level, score);
  else { S.pending.push({ level, score }); record(S.me, level, score); sync(); }
  changed();
}
export const COST = { shuffle: 40, hammer: 60, moves: 100 };
export async function spend(item) {
  if (player().coins < COST[item]) throw new Error('Pas assez de pièces.');
  if (S.token) { await sync(); return callMe('spend', { p_item: item }); }
  S.guest.coins -= COST[item]; changed();
}
const today = () => new Date().toISOString().slice(0, 10); // jour UTC, comme le serveur
export const giftReady = () => (S.token ? S.me?.gift : S.guest.gift !== today());
export async function gift() {
  if (S.token) return callMe('gift');
  S.guest.coins += 50; S.guest.gift = today(); changed();
}
