// Propose la mise à jour quand le site publie une version plus récente que celle qui tourne.
// L'APK embarque son propre version.json ; le site sert celui de la dernière version publiée.
import { $, h, modal } from './ui.js';
import { SITE } from './config.js';
import { inApp } from './api.js';
const EVERY = 3600e3;
let mine, last = 0;
const read = async (url, cache) => { const r = await fetch(url, { cache, signal: AbortSignal.timeout?.(8000) }); return r.ok ? r.json() : null; };
export async function checkUpdate() {
  if (!SITE || Date.now() - last < EVERY) return;
  last = Date.now();
  try {
    mine ??= await read('version.json', 'default');
    const v = await read((inApp ? SITE : '') + 'version.json', 'no-store');
    if (!mine || !(v?.code > mine.code)) return;
    if (!$('#game').hidden || $('#modal').open) { last = 0; return; } // on ne coupe ni une partie ni une autre boîte
    const ok = await modal('Mise à jour disponible', h('.stack', {}, h('p.center', {}, h('b', {}, 'Version ' + v.name)), h('ul.news', {}, (v.news ?? []).map(t => h('li', {}, t))),
      inApp ? h('p.small', {}, 'Le fichier se télécharge dans ton navigateur : ouvre-le pour l\'installer. Ta progression est conservée.') : null),
    [{ label: 'Plus tard', value: false, kind: 'ghost' }, { label: 'Mettre à jour', value: true }]);
    if (ok) inApp ? (location.href = `${SITE}croque-bonbons.apk?v=${v.code}`) : location.reload();
  } catch { last = 0; /* hors ligne : on réessaiera */ }
}
