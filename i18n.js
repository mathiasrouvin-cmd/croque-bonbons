// Langue de l'interface. Les textes sont écrits en français dans le code ; en.js donne leur équivalent anglais.
const read = () => { try { return JSON.parse(localStorage.getItem('croque-bonbons'))?.opts?.lang; } catch { return null; } };
export const lang = read() === 'en' ? 'en' : 'fr';
export const locale = lang === 'en' ? 'en-GB' : 'fr-FR';
const T = lang === 'en' ? (await import('./en.js')).default : null, exact = new Map(), models = [];
for (const [fr, en] of T ?? []) {
  if (!fr.includes('{}')) { exact.set(fr, en); continue; }
  models.push([new RegExp('^' + fr.split('{}').map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)') + '$', 's'), en]);
}
/** Traduit un texte de l'interface. Les textes inconnus restent tels quels. */
export function tr(s) {
  if (!T || typeof s !== 'string' || !/\p{L}/u.test(s)) return s;
  if (exact.has(s)) return exact.get(s);
  for (const [re, en] of models) { const m = re.exec(s); if (m) { let k = 0; return en.replace(/\{\}/g, () => { const a = m[++k]; return exact.get(a) ?? a; }); } }
  globalThis.missing?.add(s); // relevé par les tests
  return s;
}
/** Texte écrit par un joueur : jamais traduit. */
export const raw = s => document.createTextNode(s ?? '');
if (typeof document !== 'undefined') document.documentElement.lang = lang;
