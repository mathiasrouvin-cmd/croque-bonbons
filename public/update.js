// Propose la mise à jour quand le site publie une version plus récente que celle qui tourne.
// L'APK embarque son propre version.json ; le site sert celui de la dernière version publiée.
import { $, h, modal } from './ui.js';
import { image } from './royaume.js';
import { SITE } from './config.js';
import { inApp } from './api.js';
const EVERY = 60e3, LATER = 3600e3; // entre deux vérifications en changeant d'onglet ; rappel d'une version reportée
let mine, last = 0, later = 0, skipped = 0, running = null;
const read = async (url, cache) => { const r = await fetch(url, { cache, signal: AbortSignal.timeout?.(8000) }); return r.ok ? r.json() : null; };
const busy = () => !$('#game').hidden || $('#modal').open;
/** Version qui tourne. */
export const version = async () => (mine ??= await read('version.json', 'default'));
/** Signale à l'APK que cette version démarre bien ; sinon il revient à la précédente. */
export const bootOk = () => { if (inApp) fetch('__ok', { cache: 'no-store' }).catch(() => {}); };
/** Vérification discrète. opened : le jeu vient d'être ouvert ou de revenir à l'écran, on vérifie toujours. */
export async function checkUpdate(opened = false) {
  if (!SITE || running || (!opened && Date.now() - last < EVERY)) return;
  last = Date.now();
  await run(false);
}
/** Vérification demandée par le joueur : renvoie toujours un message, ou null si la mise à jour a été proposée. */
export const askUpdate = async () => (running && await running, run(true));
const run = asked => (running ??= look(asked).catch(() => 'Impossible de vérifier. Regarde ta connexion et réessaie.').finally(() => (running = null)));
async function look(asked) {
  // Adresse unique à chaque fois : aucun cache ne peut répondre avec une ancienne version.
  const own = await version(), v = await read(`${inApp ? SITE : ''}version.json?t=${Date.now()}`, 'no-store');
  if (!own || !v) throw 0;
  if (!(v.code > own.code)) return 'Tu as déjà la dernière version.';
  if (!asked && v.code === skipped && Date.now() - later < LATER) return null; // reportée il y a peu ; une version encore plus récente passe
  if (busy()) { last = 0; return null; } // on ne coupe ni une partie ni une autre boîte
  // L'APK télécharge lui-même les fichiers du jeu ; « apk » (ou 404, vieil APK) : il faut en installer un nouveau.
  let state = 'ready';
  // Juste après une publication, le site peut servir quelques secondes un mélange d'ancien et de nouveau : on réessaie.
  for (let k = 0; inApp && k < 3; k++) {
    if (k) await new Promise(r => setTimeout(r, 3000));
    const r = await fetch('__update', { cache: 'no-store' }); state = r.ok ? await r.text() : 'apk';
    if (state !== 'fail') break;
  }
  if (state !== 'ready' && state !== 'apk') return `La version ${v.name} n'a pas pu être téléchargée. Réessaie dans un moment.`;
  if (busy()) { last = 0; return null; }
  const apk = state === 'apk';
  const ok = await modal(apk ? 'Mise à jour disponible' : 'Nouvelle version prête', h('.stack.maj', {}, h('.livraison', { html: image('mascotte', 'joie') + image('cadeau', 'rose', '#8c0a4c'), 'aria-hidden': 'true' }), h('p.badge.new', {}, 'Version ' + v.name), h('ul.news', {}, (v.news ?? []).map(t => h('li', {}, t))),
    apk ? h('p.small', {}, 'Le fichier se télécharge dans ton navigateur : ouvre-le pour l\'installer. Ta progression est conservée.') : null),
  [{ label: 'Plus tard', value: false, kind: 'ghost' }, { label: apk ? 'Télécharger' : 'Mettre à jour', value: true }], { enseigne: 'menthe', cadre: 'menthe' });
  if (!ok) { later = Date.now(); skipped = v.code; }
  else if (apk) location.href = `${SITE}croque-bonbons.apk?v=${v.code}`; else location.reload();
  return null;
}
