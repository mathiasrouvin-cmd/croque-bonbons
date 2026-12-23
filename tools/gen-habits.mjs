// Écrit public/habits.js : l'habillage propre à chaque chapitre (couleurs, emblème, vedettes) et la phrase d'histoire de chaque niveau.
// Lancer : node tools/gen-habits.mjs            Vérifier un seul chapitre : node tools/gen-habits.mjs --essai 16
import { existsSync, writeFileSync } from 'node:fs';
import { PER, TOTAL, BLOCKS } from '../public/world.js';
const TONS = ['cadre', 'ombre', 'panneau', 'ciel', 'ciel2', 'sol', 'contour'], INK = 'stroke="#3a1024" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const lum = c => { const [r, g, b] = [1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16) / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
/** Fautes d'un habillage. */
export function faults(b) {
  const out = [], hex = c => /^#[0-9a-f]{6}$/i.test(c ?? '');
  for (const k of TONS) if (!hex(b.couleurs?.[k])) out.push(`couleurs.${k} : #rrggbb`); if (b.couleurs?.carte?.length !== 2 || !b.couleurs.carte.every(hex)) out.push('couleurs.carte : deux couleurs #rrggbb'); if (out.length) return out;
  const c = b.couleurs; for (const k of ['ciel', 'ciel2']) if (lum(c[k]) < 0.5) out.push(`${k} trop sombre : le fond doit rester clair`); if (lum(c.sol) < 0.25) out.push('sol trop sombre'); if (lum(c.carte[1]) < 0.18) out.push('carte trop sombre'); if (lum(c.cadre) - lum(c.ombre) < 0.12) out.push('cadre et ombre trop proches');
  if (!b.embleme || b.embleme.length > 1600) out.push('embleme : un dessin SVG de 1600 caractères au plus, dans un carré de 100 x 100'); else if (/<(?!\/?(path|circle|ellipse|rect|g|polygon)\b)/.test(b.embleme) || /\bid=|url\(|href|style=|on\w+=/.test(b.embleme)) out.push('embleme : seulement path, circle, ellipse, rect, polygon, g, sans id ni lien');
  if (b.vedettes?.length !== 2 || !b.vedettes.every(k => BLOCKS[k])) out.push('vedettes : deux blocs parmi ' + Object.keys(BLOCKS).join(' '));
  return out;
}
const HABITS = {}, CONTES = {}, essai = process.argv[2] === '--essai', only = +process.argv[3]; let bad = 0;
for (let c = 1; c <= TOTAL / PER; c++) {
  const f = new URL(`./chapitres/c${String(c).padStart(2, '0')}.mjs`, import.meta.url); if (!existsSync(f) || (essai && c !== only)) continue;
  const { default: list, habillage: b } = await import(f), wrong = b ? faults(b) : essai ? ['habillage manquant'] : [];
  list.forEach((d, k) => { if (d.conte) { CONTES[(c - 1) * PER + k + 1] = d.conte; if (d.conte.length !== 2 || d.conte.some(t => t.length > 110)) wrong.push(`#${k + 1} conte : [français, anglais], 110 caractères au plus`); } else if (b) wrong.push(`#${k + 1} conte manquant`); if (b && !d.en) wrong.push(`#${k + 1} en (nom anglais) manquant`); });
  if (b) HABITS[c] = { v: b.vedettes, p: TONS.slice(0, 3).map(k => b.couleurs[k]).concat('c' + c, TONS.slice(3).map(k => b.couleurs[k])), g: b.couleurs.carte, e: b.embleme?.replaceAll('INK', INK) };
  if (wrong.length) { bad++; console.log(`Chapitre ${c} : ${wrong.join(' ; ')}`); } else if (essai) console.log('habillage ok');
}
if (!essai && !bad) { writeFileSync(new URL('../public/habits.js', import.meta.url), `// Habillage des chapitres et phrases d'histoire. Généré par tools/gen-habits.mjs : ne pas modifier.\nexport const HABITS = ${JSON.stringify(HABITS)};\nexport const CONTES = ${JSON.stringify(CONTES)};\n`); console.log(Object.keys(HABITS).length, 'habillages,', Object.keys(CONTES).length, 'phrases'); }
process.exitCode = bad ? 1 : 0;
