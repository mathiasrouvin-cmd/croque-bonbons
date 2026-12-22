// Ce que l'appli Android sait faire en plus du navigateur. Une appli plus ancienne répond 404 à ces adresses.
import { inApp } from './api.js';
import { SITE } from './config.js';
import { modal, h } from './ui.js';
const ask = async (path, args) => { const r = await fetch(path + (args ? '?' + new URLSearchParams(args) : ''), { cache: 'no-store' }); return r.ok ? r.text() : null; };
let shell;
/** L'appli installée a-t-elle les fonctions natives (rappels, vibreur, partage) ? */
export const native = () => (shell ??= inApp ? ask('__shell').then(v => +v >= 13, () => false) : Promise.resolve(false));
/** state : on, ask (Android demande l'autorisation) ou blocked. */
export const remind = (on, title = '', text = '') => ask('__notify', { on: on ? 1 : 0, title, text });
export const remindState = () => ask('__notify', { state: 1 });
export const nativeShare = text => ask('__share', { text });
export async function needApp() {
  if (await modal('Nouvelle appli nécessaire', h('p.center', {}, 'Cette option demande la dernière appli Android. Installe-la par-dessus l\'ancienne : ta progression est conservée.'),
    [{ label: 'Plus tard', value: false, kind: 'ghost' }, { label: 'Télécharger', value: true }])) location.href = `${SITE}croque-bonbons.apk?v=${Date.now()}`;
}
