import { API_URL, API_KEY, SOLO_ONLY } from './config.js';
import { LEVELS } from './levels.js';
import { bonusOf, toolOf } from './world.js';

const KEY = 'croque-bonbons';
const blank = () => ({ coins: 200, hammer: 0, shuffle: 0, duo: 0, boule: 0, gift: null, gift_day: 0, claims: {}, progress: {} });
let mem = null;
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
/** État local : { token, me (cache du compte), guest, pending (résultats à synchroniser), mute, server } */
export const S = (mem = { token: null, me: null, guest: blank(), pending: [], mute: false, server: '', ...load() });
/** Réglages de l'appareil (onglet Paramètres). */
S.opts = { music: false, vibrate: false, hint: true, notif: false, endless: false, lang: 'fr', parent: null, ...S.opts };
if (S.guest.hammer == null) { // partie d'invité d'avant la boutique : outils des niveaux déjà réussis
  S.guest.hammer = S.guest.shuffle = 0;
  for (const n in S.guest.progress) if (toolOf(+n)) S.guest[toolOf(+n)]++;
}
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
  if (create) { // le reste de sa partie suit après les niveaux ; gardé jusqu'à la réponse du serveur
    const g = structuredClone(S.guest), paid = S.paid?.[0] ?? []; delete g.progress; paid.forEach(k => (g[k] = (g[k] ?? 0) + 1)); if (S.paid) delete S.paid[0];
    S.bag = { who: S.me.id, guest: g }; S.guest = blank();
  }
  applyPending(); changed();
  await sync();
}

// ---------- Google (Supabase Auth, flux PKCE) ----------
export const inApp = typeof location !== 'undefined' && location.hostname === 'appassets.androidplatform.net';
const authApi = path => fetch(API_URL + '/auth/v1/' + path, { headers: { apikey: API_KEY }, signal: AbortSignal.timeout(10000) });
let ready;
export const hasGoogle = () => !!API_KEY && !S.server;
/** Vrai si le fournisseur Google est activé dans Supabase, faux sinon, null si le serveur ne répond pas. */
export const googleReady = () => (ready ??= authApi('settings').then(r => r.json()).then(d => {
  if (!d.external?.google) ready = null; // redemander la prochaine fois : il peut être activé entre-temps
  return !!d.external?.google;
}).catch(() => (ready = null)));
const b64 = u8 => btoa(String.fromCharCode(...u8)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
export async function startGoogle(link = false) {
  const ok = await googleReady();
  if (ok == null) throw new NetError('Serveur injoignable. Vérifie ta connexion.');
  if (!ok) throw new Error('La connexion Google n\'est pas encore activée sur le serveur.');
  const verifier = b64(crypto.getRandomValues(new Uint8Array(48)));
  const challenge = b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
  S.oauth = { verifier, link }; save();
  const back = inApp ? 'croquebonbons://auth' : location.origin + location.pathname;
  location.href = `${API_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(back)}&code_challenge=${challenge}&code_challenge_method=s256`;
}
/** Au retour de Google : connecte le joueur, en créant son compte si besoin. Renvoie 'created', un message ou null. */
export async function finishGoogle() {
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
  const r = await call('google', {}, false, t);
  await enter(r, !!r.created);
  return r.created ? 'created' : 'Bienvenue ' + S.me.name + ' !';
}
export async function signOut() { try { await call('logout'); } catch { /* hors ligne : on oublie le jeton */ } S.token = S.me = null; S.pending = []; changed(); }
export function forget() { S.token = S.me = null; S.pending = []; changed(); }

/** Pièces par étoile nouvelle. Même règle côté serveur (cb_submit_level). */
export const STAR = 10;
function record(p, level, score) {
  const st = starsFor(level, score), old = p.progress[level];
  p.progress[level] = { stars: Math.max(st, old?.stars ?? 0), score: Math.max(score, old?.score ?? 0) };
  p.coins += STAR * Math.max(0, st - (old?.stars ?? 0)) + (old ? 0 : bonusOf(level));
  const t = toolOf(level); if (t && !old) p[t] = (p[t] ?? 0) + 1;
}
const applyPending = () => S.pending.forEach(x => record(S.me, x.level, x.score));

let syncing = null;
/** Envoie ce qui attend. Vrai si le serveur a tout reçu. */
export const sync = () => (syncing ??= doSync().finally(() => (syncing = null)));
async function doSync() {
  if (!S.token) return false;
  const token = S.token;
  try {
    while (S.pending.length) {
      const x = S.pending[0];
      let me;
      try { me = await call('submit_level', { p_level: x.level, p_score: Math.min(x.score, 400000) }); }
      catch (e) { if (e instanceof NetError || S.token !== token) throw e; } // refus définitif : on passe au suivant
      if (S.token !== token) return false;
      S.pending.shift();
      if (me) { S.me = me; applyPending(); }
      save();
    }
    if (S.bag?.who === S.me.id) {
      try { await call('import', { p_guest: S.bag.guest }); } catch (e) { if (e instanceof NetError || S.token !== token) throw e; }
      delete S.bag; save();
    }
    await callMe('me');
    // Achats restés sans réponse : redemandés tels quels. Pas les vies (elles ont pu revenir) ni ce qui sert en pleine partie.
    for (const o of Object.values(S.orders ?? {})) if (o.who === S.me.id && (o.fn === 'buy' ? o.item !== 'lives' : BONUS.includes(o.item)))
      try { await pay(o.fn, o.item); } catch (e) { if (e instanceof NetError || S.token !== token) throw e; }
    return S.token === token;
  } catch { return false; } // nouvelle tentative au retour du réseau
}
export async function finishLevel(level, score) {
  score = Math.min(score, 400000); // plafond accepté par le serveur
  if (!S.token) record(S.guest, level, score);
  else { S.pending.push({ level, score }); record(S.me, level, score); sync(); }
  changed();
}
/** Prix en pièces, comme game.price côté serveur. Outils et bonus de départ s'achètent à la boutique et sortent ensuite du stock. */
export const COST = { shuffle: 250, hammer: 400, duo: 250, boule: 350, lives: 400, moves1: 150, moves2: 250, moves3: 400 };
/** Codes d'achat : les anciens noms gardent les prix de la 2.11 sur le serveur. */
export const CODE = { shuffle: 'shuffle2', hammer: 'hammer2' };
/** Achats de 5 coups dans une même partie, de plus en plus chers. */
export const MORE = ['moves1', 'moves2', 'moves3'];
const BONUS = ['duo', 'boule'], who = () => (S.token && S.me?.id) || 0;
export const stock = item => player()[item] ?? 0;
function give(p, prize) { for (const k in prize) p[k] = (p[k] ?? 0) + prize[k]; }

// Chaque achat porte un identifiant, gardé dans S.orders jusqu'à une réponse certaine : le redemander ne fait jamais payer deux fois.
const doing = {}, keyOf = (fn, item) => `${who()} ${fn} ${item}`;
const uuid = () => { const b = crypto.getRandomValues(new Uint8Array(16)); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128; return [...b].map(x => x.toString(16).padStart(2, '0')).join('').replace(/^(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-'); };
/** Un même achat demandé deux fois en même temps n'est fait qu'une fois. */
const once = (key, f) => (doing[key] ??= f().finally(() => { delete doing[key]; }));
/** Achat parti sans réponse sûre : le finir est gratuit s'il avait été payé. */
export const unsure = (fn, item) => !!S.orders?.[keyOf(fn, item)];
export const canPay = (item, fn = MORE.includes(item) ? 'spend' : 'buy') => player().coins >= COST[item] || unsure(fn, item);
/** Bonus de départ payés et pas encore joués. */
export const owed = () => [...(S.paid?.[who()] ?? [])];
export function useOwed(list) { const p = S.paid?.[who()]; if (!p) return; for (const k of list) if (p.includes(k)) p.splice(p.indexOf(k), 1); save(); }
function deliver(fn, item) {
  if (item === 'lives') [S.lives, S.livesAt] = [LIVES, null];
  if (fn === 'spend' && BONUS.includes(item)) ((S.paid ??= {})[who()] ??= []).push(item);
}
const pay = (fn, item) => once('pay ' + keyOf(fn, item), async () => {
  const key = keyOf(fn, item), o = ((S.orders ??= {})[key] ??= { who: who(), fn, item, id: uuid() }); save();
  try { await callMe(fn, { p_item: (fn === 'buy' && CODE[item]) || item, p_id: o.id }); } catch (e) {
    if (e instanceof NetError) throw new NetError('Connexion coupée. Réessaie : tu ne paieras pas deux fois.');
    if (S.token) { delete S.orders[key]; save(); }
    throw e;
  }
  delete S.orders[key]; deliver(fn, item); changed();
});
const order = (fn, item) => once(keyOf(fn, item), async () => {
  if (!unsure(fn, item) && !(await sync())) throw new NetError('Serveur injoignable. Vérifie ta connexion.');
  return pay(fn, item);
});
/** Fin de partie : un achat de coups resté sans réponse ne sert plus à rien. */
export function dropMoves() { for (const [k, o] of Object.entries(S.orders ?? {})) if (MORE.includes(o.item)) delete S.orders[k]; save(); }

export async function buy(item) {
  if (item === 'lives' && lives() >= LIVES) return; // rien à remplir, rien à payer
  if (!canPay(item)) throw new Error('Pas assez de pièces.');
  if (S.token) return order('buy', item);
  S.guest.coins -= COST[item]; if (item !== 'lives') give(S.guest, { [item]: 1 });
  deliver('buy', item); changed();
}
export async function spend(item) {
  if (!MORE.includes(item)) {
    if (!stock(item) && !unsure('spend', item)) throw new Error('Tu n\'en as plus : la boutique en vend.');
    if (S.token) return order('spend', item);
    S.guest[item]--; deliver('spend', item); return changed();
  }
  if (!canPay(item)) throw new Error('Pas assez de pièces.');
  if (S.token) return order('spend', item);
  S.guest.coins -= COST[item]; changed();
}

// ---------- Cadeaux ----------
/** Contenu de chaque cadeau, comme game.prize côté serveur : c'est lui qui décide pour un compte, ce tableau sert à l'affichage et aux invités. */
export const PRIZES = {
  calendrier: { 1: { coins: 30 }, 2: { coins: 40 }, 3: { shuffle: 1 }, 4: { coins: 60 }, 5: { coins: 80 }, 6: { duo: 1 }, 7: { coins: 150, hammer: 1 } },
  missions: { 1: { coins: 25 }, 2: { coins: 25 }, 3: { coins: 25 }, 4: { shuffle: 1 } },
  panier: { 1: { coins: 30 }, 2: { coins: 50 }, 3: { coins: 70, shuffle: 1 }, 4: { coins: 90 }, 5: { coins: 110, hammer: 1 }, 6: { coins: 150, boule: 1 } },
  montee: { 3: { coins: 40 }, 5: { coins: 60, shuffle: 1 }, 7: { coins: 100, duo: 1 } },
};
export const today = (now = Date.now()) => new Date(now).toISOString().slice(0, 10); // jour UTC, comme le serveur
/** Lundi de la semaine en cours. */
export const weekOf = (now = Date.now()) => today(now - (new Date(now).getUTCDay() + 6) % 7 * 864e5);
export const periodOf = (kind, now) => (kind === 'missions' ? today(now) : weekOf(now));
export const giftReady = () => (S.token ? S.me?.gift : S.guest.gift !== today());
/** Prochaine case du calendrier, de 1 à 7. */
export const giftDay = () => (player().gift_day ?? 0) + 1;
export async function gift() {
  if (S.token) return callMe('gift');
  const g = S.guest; if (g.gift === today()) return;
  give(g, PRIZES.calendrier[giftDay()]); g.gift_day = giftDay() % 7; g.gift = today(); changed();
}
/** Paliers déjà récupérés pour la période en cours. S.took garde ceux pris sur cet appareil, au cas où son horloge retarde sur le serveur. */
export const claimed = (kind, at = periodOf(kind)) => [...new Set([player().claims?.[kind], S.took?.[who()]?.[kind]].flatMap(c => (c?.at === at ? c.steps : [])))];
/** at : période lue par l'appelant au moment où il a dressé la liste des cadeaux. */
export async function claim(kind, step, at = periodOf(kind)) {
  if (claimed(kind, at).includes(step)) return;
  if (S.token) {
    if (!(await sync())) throw new NetError('Serveur injoignable. Vérifie ta connexion.');
    if (claimed(kind, at).includes(step)) return;
    let err = null; try { await callMe('claim', { p_kind: kind, p_step: step, p_period: at }); } catch (e) { if (e.message !== 'Cadeau déjà récupéré.') throw e; err = e; }
    ((S.took ??= {})[who()] ??= {})[kind] = { at, steps: [...claimed(kind, at), step] }; changed();
    if (err) throw err; return;
  }
  (S.guest.claims ??= {})[kind] = { at, steps: [...claimed(kind, at), step] };
  give(S.guest, PRIZES[kind][step]); changed();
}

// ---------- Vies ----------
export const LIVES = 5, LIFE = 25 * 60e3;
/** Vies à l'instant « now » : [nombre, repère de la vie en cours de retour, ou null si tout est plein]. */
export function regen(n, at, now) {
  if (n >= LIVES) return [LIVES, null];
  if (at == null || at > now) at = now; // l'horloge a reculé : on repart de maintenant
  const got = Math.floor((now - at) / LIFE), k = Math.min(LIVES, n + got);
  return [k, k >= LIVES ? null : at + got * LIFE];
}
export function lives(now = Date.now()) {
  const [n, at] = regen(S.lives ?? LIVES, S.livesAt, now);
  if (n !== S.lives || at !== (S.livesAt ?? null)) { S.lives = n; S.livesAt = at; save(); }
  return S.opts.endless ? Infinity : n;
}
/** Millisecondes avant la prochaine vie, 0 si tout est plein. */
export const nextLife = (now = Date.now()) => (lives(now) < LIVES ? S.livesAt + LIFE - now : 0);
export function loseLife(now = Date.now()) { if (lives(now) === Infinity) return; S.lives = Math.max(0, S.lives - 1); S.livesAt ??= now; changed(); }
