// Propose la mise à jour quand le site publie une version plus récente que celle qui tourne.
// L'APK embarque son propre version.json ; le site sert celui de la dernière version publiée.
import { $, h, modal } from './ui.js';
import { SITE } from './config.js';
import { inApp } from './api.js';
const EVERY = 3600e3;
let mine, last = 0;
const read = async (url, cache) => { const r = await fetch(url, { cache, signal: AbortSignal.timeout?.(8000) }); return r.ok ? r.json() : null; };
const busy = () => !$('#game').hidden || $('#modal').open;
/** Signale à l'APK que cette version démarre bien ; sinon il revient à la précédente. */
export const bootOk = () => { if (inApp) fetch('__ok', { cache: 'no-store' }).catch(() => {}); };
export async function checkUpdate() {
  if (!SITE || Date.now() - last < EVERY) return;
  last = Date.now();
  try {
    mine ??= await read('version.json', 'default');
    const v = await read((inApp ? SITE : '') + 'version.json', 'no-store');
    if (!mine || !(v?.code > mine.code)) return;
    if (busy()) { last = 0; return; } // on ne coupe ni une partie ni une autre boîte
    // L'APK télécharge lui-même les fichiers du jeu ; « apk » (ou 404, vieil APK) : il faut en installer un nouveau.
    let state = 'ready';
    if (inApp) { const r = await fetch('__update', { cache: 'no-store' }); state = r.ok ? await r.text() : 'apk'; }
    if (state !== 'ready' && state !== 'apk') return;
    if (busy()) { last = 0; return; }
    const apk = state === 'apk';
    const ok = await modal(apk ? 'Mise à jour disponible' : 'Nouvelle version prête', h('.stack', {}, h('p.center', {}, h('b', {}, 'Version ' + v.name)), h('ul.news', {}, (v.news ?? []).map(t => h('li', {}, t))),
      apk ? h('p.small', {}, 'Le fichier se télécharge dans ton navigateur : ouvre-le pour l\'installer. Ta progression est conservée.') : null),
    [{ label: 'Plus tard', value: false, kind: 'ghost' }, { label: apk ? 'Télécharger' : 'Mettre à jour', value: true }]);
    if (ok) apk ? (location.href = `${SITE}croque-bonbons.apk?v=${v.code}`) : location.reload();
  } catch { last = 0; /* hors ligne : on réessaiera */ }
}
