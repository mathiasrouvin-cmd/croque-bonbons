import { HABITS } from './habits.js';
// Toutes les illustrations sont des SVG dessinés ici.
// Cinq couleurs très éloignées ; l'orange, trop proche du rouge et du jaune, n'est plus tiré par les niveaux.
export const COLORS = ['#ee1c2e', '#ff4fc8', '#ffc107', '#17b52b', '#1668ff', '#ff7a0a'];
const LIGHT = ['#ff6b72', '#ff9be2', '#ffe168', '#5fe06a', '#62a4ff', '#ffb067'];
const DARK = ['#a30718', '#b3128a', '#d07a00', '#067518', '#0a3cab', '#b84a00'];
export const NAMES = ['fraise', 'framboise', 'citron', 'pomme', 'myrtille', 'orange'];
const SHAPE = [ // formes pleines, de même poids à l'œil
  'M50 90C20 68 9 50 11 33 14 14 38 9 50 24 62 9 86 14 89 33 91 50 80 68 50 90Z',
  'M43 11Q50 7 57 11L82 26Q88 30 88 37V63Q88 70 82 74L57 89Q50 93 43 89L18 74Q12 70 12 63V37Q12 30 18 26Z',
  'M44 13Q50 3 56 13L65 30 84 33Q95 36 87 45L74 59 77 78Q78 90 67 86L50 78 33 86Q22 90 23 78L26 59 13 45Q5 36 16 33L35 30Z',
  'M29 12H71Q88 12 88 29V71Q88 88 71 88H29Q12 88 12 71V29Q12 12 29 12Z',
  'M50 8C60 24 87 40 87 61A37 30 0 0 1 13 61C13 40 40 24 50 8Z',
  'M50 11A39 39 0 1 1 49.9 11Z',
];
/** Dessin volontairement simple : une forme pleine, un bord de la même teinte, un reflet. Seule la fraise garde ses feuilles. */
const LEAF = '<path d="M50 31C42 13 30 13 24 19 32 22 37 29 50 31 63 29 68 22 76 19 70 13 58 13 50 31Z" fill="#2fc23c" stroke="#067518" stroke-width="3" stroke-linejoin="round"/>';
const SHINE = ['27 38 9 5 -50', '34 27 10 5 -30', '38 38 9 5 -30', '34 25 14 5 0', '33 53 5 11 28', '34 28 12 5 -30'];
const svg = (inner, box = '0 0 100 100') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${inner}</svg>`;
let uid = 0;
const ROTOR = `<path d="M50 20C38 4 12 2 6 12 4 22 30 26 50 20ZM50 20C62 4 88 2 94 12 96 22 70 26 50 20Z" fill="#fff" stroke="#3a1024" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="19" r="7" fill="#ffd02e" stroke="#3a1024" stroke-width="4"/>`;
/** Bonbon explosif : une bombe de la couleur du bonbon, sa forme dessus, mèche allumée. */
const explosive = (id, c, d) => svg(`<defs><radialGradient id="${id}" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".22" stop-color="${COLORS[c]}"/><stop offset=".7" stop-color="${COLORS[c]}"/><stop offset="1" stop-color="${DARK[c]}"/></radialGradient></defs><path d="M76 24Q79 12 89 13" fill="none" stroke="#2a0f1c" stroke-width="10" stroke-linecap="round"/><path d="M76 24Q79 12 89 13" fill="none" stroke="#f3dcb4" stroke-width="4.5" stroke-linecap="round"/><circle cx="48" cy="54" r="43" fill="url(#${id})" stroke="#2a0f1c" stroke-width="6"/><rect x="-14" y="-7" width="28" height="14" rx="4" fill="#4a3340" stroke="#2a0f1c" stroke-width="5" transform="translate(74 23) rotate(42)"/><g transform="translate(15 22) scale(.65)"><path d="${d}" fill="#fff" stroke="${DARK[c]}" stroke-width="7" stroke-linejoin="round"/></g><path d="M89 -1 92.5 8 101 8 95 15 99 25 89 20 80 26 82 15 75 8 85 8Z" fill="#ff5a1e" stroke="#a80d31" stroke-width="2.5" stroke-linejoin="round"/><circle cx="88.5" cy="13" r="5.5" fill="#ffe95c"/>`, '1 0 99 99');
/** s : 'h'/'v' rayé, 'w' explosif, 'f' hélice, 'g' corps de l'hélice en vol (l'hélice tourne à part). */
export function candy(c, s = null, face = false) {
  const id = 'g' + ++uid, d = SHAPE[c];
  if (s === 'w') return explosive(id, c, d);
  let deco = '';
  if (s === 'h' || s === 'v') {
    const bars = [18, 38, 58, 78].map(p => s === 'h' ? `<rect x="0" y="${p}" width="100" height="7.5"/>` : `<rect x="${p - 5}" y="0" width="7.5" height="100"/>`).join('');
    deco = `<g clip-path="url(#c${id})" fill="#fff" opacity=".88">${bars}</g>`;
  }
  const [sx, sy, rx, ry, ra] = SHINE[c].split(' ');
  const eyes = face ? `<g><circle cx="37" cy="50" r="8" fill="#fff"/><circle cx="63" cy="50" r="8" fill="#fff"/><circle cx="39" cy="51" r="4.5" fill="#3a1024"/><circle cx="61" cy="51" r="4.5" fill="#3a1024"/><path d="M40 65Q50 75 60 65" fill="none" stroke="#3a1024" stroke-width="4" stroke-linecap="round"/></g>` : '';
  const fly = s === 'f' || s === 'g', mast = fly ? `<path d="M50 20V36" stroke="#3a1024" stroke-width="8"/>` : '';
  return svg(`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${LIGHT[c]}"/><stop offset=".5" stop-color="${COLORS[c]}"/><stop offset="1" stop-color="${COLORS[c]}"/></linearGradient><clipPath id="c${id}"><path d="${d}"/></clipPath></defs>${mast}<g ${fly ? 'transform="translate(1 13) scale(.98)"' : ''}><path d="${d}" fill="${DARK[c]}" stroke="${DARK[c]}" stroke-width="4" stroke-linejoin="round"/><g transform="translate(4.5 2.5) scale(.91)"><path d="${d}" fill="url(#${id})"/></g>${c || s || face ? '' : LEAF}${deco}<ellipse cx="${sx}" cy="${sy}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".85" transform="rotate(${ra} ${sx} ${sy})"/>${eyes}</g>${s === 'f' ? ROTOR : ''}`, fly ? '1 1 99 99' : '7 7 86 86'); // cadrage serré : le bonbon remplit sa case
}
const bomb = () => svg(`<circle cx="50" cy="50" r="45" fill="none" stroke="#c03fa0" stroke-width="5"/><circle cx="50" cy="50" r="39" fill="#4a2115" stroke="#2a0f08" stroke-width="4"/>${Array.from({ length: 16 }, (_, i) => {
  const a = i * 2.4, r = 6 + i * 1.85; return `<rect x="-6" y="-2.6" width="12" height="5.2" rx="2.6" fill="${COLORS[i % 6]}" transform="translate(${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}) rotate(${i * 47})"/>`;
}).join('')}<ellipse cx="36" cy="26" rx="13" ry="6" fill="#fff" opacity=".4" transform="rotate(-25 36 26)"/>`, '2 2 96 96');
/** Caisse en bois : un cadre clair et un panneau, qui forment un bloc uni quand elles se touchent. Cadre de métal quand il faut deux coups. */
const crate = hp => svg(`<rect x="2" y="2" width="96" height="96" rx="17" fill="${hp > 1 ? '#5d7290' : '#b8661a'}"/><rect x="4" y="3" width="92" height="90" rx="15" fill="${hp > 1 ? '#b4c6dc' : '#f0a63c'}"/><rect x="19" y="18" width="62" height="62" rx="9" fill="#8f431b"/><rect x="21" y="22" width="58" height="56" rx="8" fill="#c0622a"/><path d="M50 65C38 56 34 49 35 43 37 36 46 35 50 42 54 35 63 36 65 43 66 49 62 56 50 65Z" fill="#96471d"/>${hp > 1 ? '<g fill="#5d7290"><circle cx="12" cy="11" r="4"/><circle cx="88" cy="11" r="4"/><circle cx="12" cy="86" r="4"/><circle cx="88" cy="86" r="4"/></g>' : ''}`);
/** Décors des chapitres : cadre, ombre, panneau, nom de l'emblème, ciel haut et bas, relief, contour du plateau. */
export const PLACES = {
  m: ['#ffd98a', '#c98a2e', '#f2b95a', 'shell', '#d9f5ff', '#a5e3f2', '#ffe9b8', '#1f9fc4'], n: ['#d5f1ff', '#6fb2d8', '#a9def7', 'flake', '#eef8ff', '#cfe6fb', '#ffffff', '#5d9fd6'], r: ['#b98a55', '#6d4a22', '#8d6536', 'lily', '#e2f6e4', '#b5e0c4', '#8ecf9c', '#3f9a72'],
  f: ['#8fd36a', '#3c7f26', '#67b544', 'leaf', '#eefbd9', '#cdeeb0', '#a3d97c', '#4d9a33'], c: ['#a996d6', '#574488', '#7d68b4', 'gem', '#efe8ff', '#d3c5f5', '#b7a3e6', '#6a51ad'], p: ['#ffd65c', '#c08512', '#eeb02f', 'wheat', '#fff6d6', '#ffe49a', '#c5e283', '#d38f1b'],
  v: ['#8b8ea3', '#42455c', '#64677f', 'flame', '#ffeadd', '#ffc9ab', '#e59a78', '#c4492a'], t: ['#ff9ccf', '#b3347c', '#f06bb0', 'balloon', '#fff0fa', '#ffd0ea', '#ffe27a', '#c43a92'], d: ['#f0bd7e', '#a5662a', '#d99550', 'cactus', '#fff1d8', '#ffdca6', '#f3bf72', '#bd7430'],
  l: ['#d9d4e2', '#807892', '#b0a8c2', 'tower', '#f3f0fa', '#dcd4ec', '#c4bad9', '#75689a'], s: ['#8f9cf5', '#3b3f9c', '#5e67cf', 'planet', '#e6e3ff', '#c3bcf5', '#a79df0', '#4b46ad'],
};
const INK = 'stroke="#3a1024" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
export const EMBLEM = {
  shell: `<path d="M50 84 38 78 14 48C12 26 32 12 50 12S88 26 86 48L62 78Z" fill="#ff9fb8" ${INK}/><path d="M50 78V18M44 76 29 24M56 76 71 24M40 74 17 42M60 74 83 42" fill="none" stroke="#c9486f" stroke-width="4" stroke-linecap="round"/>`,
  flake: '<g stroke="#2f7fc0" stroke-width="13" stroke-linecap="round"><path d="M50 12V88M17 31 83 69M83 31 17 69"/></g><g stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"><path d="M50 12V88M17 31 83 69M83 31 17 69M40 18 50 28 60 18M40 82 50 72 60 82M17 44 30 40 26 27M83 56 70 60 74 73M83 44 70 40 74 27M17 56 30 60 26 73"/></g>',
  lily: `<path d="M50 60 92 46C92 76 72 90 50 90S8 76 8 50C8 34 24 22 40 24Z" fill="#54b56a" ${INK}/><path d="M56 56C38 46 40 28 46 20 52 28 54 32 56 38 60 24 68 18 74 16 78 30 74 40 72 44 80 40 88 40 92 42 86 56 72 62 56 56Z" fill="#ffc2dd" ${INK}/><circle cx="64" cy="48" r="6" fill="#ffd02e"/>`,
  leaf: `<path d="M16 84C8 40 34 10 88 12 90 66 60 92 16 84Z" fill="#3fbf4d" ${INK}/><path d="M18 82 70 30M36 64V42M52 48V32M42 60H62M56 46H74" fill="none" stroke="#1d7a2c" stroke-width="5" stroke-linecap="round"/>`,
  gem: `<path d="M28 16H72L92 42 50 90 8 42Z" fill="#8ee9ff" ${INK}/><path d="M8 42H92M28 16 36 42 50 88 64 42 72 16M36 42 50 16 64 42" fill="none" stroke="#1d7fb0" stroke-width="4" stroke-linejoin="round"/>`,
  wheat: `<path d="M50 92V30" stroke="#a5660a" stroke-width="6" stroke-linecap="round"/><g fill="#ffcf3a" ${INK}><ellipse cx="50" cy="18" rx="9" ry="13"/><ellipse cx="33" cy="34" rx="8" ry="13" transform="rotate(-35 33 34)"/><ellipse cx="67" cy="34" rx="8" ry="13" transform="rotate(35 67 34)"/><ellipse cx="33" cy="56" rx="8" ry="13" transform="rotate(-35 33 56)"/><ellipse cx="67" cy="56" rx="8" ry="13" transform="rotate(35 67 56)"/></g>`,
  flame: `<path d="M52 8C58 28 84 38 84 62A34 30 0 0 1 16 62C16 46 28 40 30 26 40 30 44 38 44 44 52 34 54 22 52 8Z" fill="#ff7a1f" ${INK}/><path d="M50 46C56 58 66 60 66 72A16 14 0 0 1 34 72C34 62 46 58 50 46Z" fill="#ffe04a"/>`,
  balloon: `<path d="M50 70Q42 82 52 94" fill="none" ${INK}/><path d="M50 8C72 8 82 24 82 38 82 56 62 70 50 72 38 70 18 56 18 38 18 24 28 8 50 8Z" fill="#ff4f7b" ${INK}/><path d="M50 8C40 22 40 56 50 72 60 56 60 22 50 8Z" fill="#ffe27a" ${INK}/>`,
  cactus: `<path d="M40 92V26A10 10 0 0 1 60 26V52H68V38A8 8 0 0 1 84 38V58Q84 68 74 68H60V92ZM40 74H26Q16 74 16 64V48A8 8 0 0 1 32 48V58H40Z" fill="#3fae5a" ${INK}/><circle cx="50" cy="14" r="8" fill="#ff7ab0" ${INK}/>`,
  tower: `<path d="M20 90V44H14V14H28V24H42V14H58V24H72V14H86V44H80V90Z" fill="#c9bfe0" ${INK}/><path d="M38 90V68A12 12 0 0 1 62 68V90Z" fill="#6c4a2c" ${INK}/><path d="M40 40H60" ${INK}/>`,
  planet: `<circle cx="50" cy="50" r="29" fill="#ffb13d" ${INK}/><path d="M26 40Q50 50 76 38M24 56Q50 66 76 56" fill="none" stroke="#e5761a" stroke-width="6"/><path d="M22 58C-4 74 10 84 50 62 92 38 100 20 76 32" fill="none" stroke="#3a1024" stroke-width="11" stroke-linecap="round"/><path d="M22 58C-4 74 10 84 50 62 92 38 100 20 76 32" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
};
for (const c in HABITS) { PLACES['c' + c] = HABITS[c].p; EMBLEM['c' + c] = HABITS[c].e; } // chapitres qui ont leur propre décor
export const emblemOf = k => svg(EMBLEM[PLACES[k][3]]);
/** Caisse au thème du chapitre. Deux coups : cerclée de métal ; trois coups : cerclée d'or. */
const themedCrate = (k, hp) => { const [a, d, i, e] = PLACES[k], rim = hp > 2 ? ['#a86a00', '#ffcf3a'] : hp > 1 ? ['#55687f', '#c3d2e4'] : [d, a]; return svg(`<rect x="2" y="2" width="96" height="96" rx="17" fill="${rim[0]}"/><rect x="4" y="3" width="92" height="90" rx="15" fill="${rim[1]}"/><rect x="17" y="16" width="66" height="66" rx="11" fill="${d}"/><rect x="18" y="19" width="64" height="62" rx="10" fill="${i}"/><g transform="translate(26 25) scale(.48)">${EMBLEM[e]}</g>${hp > 1 ? `<g fill="${rim[0]}"><circle cx="11" cy="10" r="4.5"/><circle cx="89" cy="10" r="4.5"/><circle cx="11" cy="86" r="4.5"/><circle cx="89" cy="86" r="4.5"/></g>` : ''}`); };
/** Géant vivant : des yeux, un sourire, et un écusson qui dit ce qu'il sait faire. */
const alive = (X, Y, power) => `<g transform="translate(${X / 2} ${Y / 2 - 22})"><g ${INK}><circle cx="-24" cy="-12" r="21" fill="#fff"/><circle cx="24" cy="-12" r="21" fill="#fff"/></g><circle cx="-19" cy="-9" r="9" fill="#3a1024"/><circle cx="29" cy="-9" r="9" fill="#3a1024"/><path d="M-22 22Q0 44 22 22Z" fill="#fff" ${INK}/></g><g transform="translate(10 ${Y - 82})"><rect width="72" height="62" rx="20" fill="#fff" stroke="#3a1024" stroke-width="6"/>${{ m: '<path d="M14 31H58M24 19 12 31 24 43M48 19 60 31 48 43" fill="none" stroke="#1668ff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>', c: '<path d="M14 27H58V52H14ZM36 27V52M36 27C24 26 20 10 30 11S36 27 36 27 38 12 46 11 48 26 36 27Z" fill="#ff7ab0" stroke="#b3128a" stroke-width="5" stroke-linejoin="round"/>', d: '<rect x="10" y="18" width="23" height="27" rx="7" fill="#17b52b"/><rect x="39" y="18" width="23" height="27" rx="7" fill="#17b52b"/>' }[power]}</g>`;
/** Géant de w x h cases, qui se fissure en s'usant (0 intact, 1 abîmé, 2 presque cassé). */
export const giantArt = (k, w, h, worn, power) => {
  const [a, d, i, e] = PLACES[k], X = w * 100, Y = h * 100, z = Math.min(X, Y) / 100 * 0.72, crack = [`M${X * .2} 8 ${X * .3} ${Y * .2} ${X * .2} ${Y * .34}`, `M${X * .8} ${Y - 10} ${X * .7} ${Y * .8} ${X * .82} ${Y * .64}`, `M${X - 10} ${Y * .25} ${X * .82} ${Y * .32} ${X * .76} ${Y * .16}`, `M10 ${Y * .72} ${X * .16} ${Y * .66} ${X * .24} ${Y * .84}`].slice(0, worn * 2).map(c => `<path d="${c}" fill="none" stroke="#3a1024" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`).join('');
  return svg(`<rect x="4" y="4" width="${X - 8}" height="${Y - 8}" rx="30" fill="${d}"/><rect x="8" y="6" width="${X - 16}" height="${Y - 24}" rx="27" fill="${a}"/><rect x="24" y="22" width="${X - 48}" height="${Y - 58}" rx="20" fill="${i}"/><path d="M38 20H${X * .55}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".75"/><g transform="translate(${X / 2 - 50 * z} ${Y / 2 - 54 * z}) scale(${z})">${EMBLEM[e]}</g>${crack}${power ? alive(X, Y, power) : ''}`, `0 0 ${X} ${Y}`);
};
/** Trésors, dessinés en grand sous la gelée. */
const LOOT = [
  `<path d="M12 78 6 28 32 48 50 14 68 48 94 28 88 78Z" fill="#ffcf2e" ${INK}/><path d="M12 78H88V90H12Z" fill="#f0a51c" ${INK}/><circle cx="50" cy="62" r="7" fill="#ff4d6d"/><circle cx="28" cy="66" r="5" fill="#3fb8ff"/><circle cx="72" cy="66" r="5" fill="#3fb8ff"/>`,
  `<circle cx="50" cy="62" r="28" fill="none" stroke="#3a1024" stroke-width="17"/><circle cx="50" cy="62" r="28" fill="none" stroke="#ffcf2e" stroke-width="10"/><path d="M34 14H66L76 28 50 48 24 28Z" fill="#8ee9ff" ${INK}/>`,
  `<path d="M50 6 61 36 93 37 68 57 77 89 50 71 23 89 32 57 7 37 39 36Z" fill="#ffcf2e" ${INK}/>`,
  `<path d="M34 24H66L60 38C84 48 92 66 86 82 80 92 20 92 14 82 8 66 16 48 40 38Z" fill="#c98a4a" ${INK}/><path d="M36 38H64" ${INK}/><circle cx="50" cy="66" r="13" fill="#ffcf2e" ${INK}/>`,
];
export const lootArt = (n, w = 1, h = 1) => { const z = Math.min(w, h), long = Math.max(w, h) / z > 1.6 ? 2 : 1, one = (x, y) => `<g transform="translate(${x} ${y}) scale(${z})">${LOOT[n % LOOT.length]}</g>`, X = w * 100, Y = h * 100, mid = [(X - z * 100) / 2, (Y - z * 100) / 2]; return svg(`<rect x="6" y="6" width="${X - 12}" height="${Y - 12}" rx="22" fill="#fff3c0" stroke="#e0a21a" stroke-width="7"/>` + (long > 1 ? w > h ? one(X * .25 - 50 * z, mid[1]) + one(X * .75 - 50 * z, mid[1]) : one(mid[0], Y * .25 - 50 * z) + one(mid[0], Y * .75 - 50 * z) : one(...mid)), `0 0 ${X} ${Y}`); };
/** Flacon : un bocal de la couleur à aligner, avec la forme du bonbon dessus. */
const vase = c => svg(`<rect x="28" y="4" width="44" height="17" rx="6" fill="#a9713c" ${INK}/><path d="M30 20H70V28C86 34 92 46 92 60 92 84 78 95 50 95S8 84 8 60C8 46 14 34 30 28Z" fill="#f4fbff" ${INK}/><path d="M16 48C30 41 40 54 52 48S78 42 85 49C88 78 76 89 50 89S12 78 16 48Z" fill="${COLORS[c]}"/><g transform="translate(27 44) scale(.46)"><path d="${SHAPE[c]}" fill="#fff" stroke="${DARK[c]}" stroke-width="8" stroke-linejoin="round"/></g><path d="M22 42Q26 34 34 32" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`);
const key = () => svg(`<g transform="rotate(-38 50 50)"><path d="M46 44H54V80H70V90H54V96H46Z" fill="#ffcf2e" ${INK}/><path d="M50 4A24 24 0 1 1 49.9 4ZM50 18A10 10 0 1 0 50.1 18Z" fill="#ffcf2e" ${INK} fill-rule="evenodd"/></g>`, '4 4 92 92');
const gate = () => svg('<rect width="100" height="100" fill="#7d5a3a"/><path d="M0 50H100M50 0V50M25 50V100M75 50V100" stroke="#5a3d24" stroke-width="5"/><rect x="0" y="0" width="100" height="9" fill="#9a734d"/><circle cx="50" cy="50" r="24" fill="#ffcf2e" stroke="#3a1024" stroke-width="5"/><path d="M50 38A8 8 0 0 1 55 52L58 64H42L45 52A8 8 0 0 1 50 38Z" fill="#3a1024"/>');
const fly = () => svg(`<ellipse cx="33" cy="38" rx="26" ry="17" fill="#fff" ${INK} transform="rotate(28 33 38)"/><ellipse cx="67" cy="38" rx="26" ry="17" fill="#fff" ${INK} transform="rotate(-28 67 38)"/><ellipse cx="50" cy="60" rx="17" ry="28" fill="#3a1024"/><path d="M34 62H66M35 74H65" stroke="#fff04a" stroke-width="9"/><circle cx="50" cy="32" r="14" fill="#3a1024"/><circle cx="44" cy="30" r="4.5" fill="#fff"/><circle cx="56" cy="30" r="4.5" fill="#fff"/>`);
const jam = () => svg('<path d="M14 10Q26 2 38 9 50 2 62 9 74 2 86 10 98 14 92 28 98 40 92 50 98 62 92 74 98 88 86 91 74 98 62 92 50 98 38 92 26 98 14 91 2 88 8 74 2 62 8 50 2 40 8 28 2 14 14 10Z" fill="#8a4fd3" stroke="#5f2ba3" stroke-width="4"/><path d="M20 20Q30 14 40 18" fill="none" stroke="#d9bbff" stroke-width="7" stroke-linecap="round"/>');
const rail = () => svg('<rect width="100" height="20" fill="#4a5670"/><path d="M12 4 22 10 12 16M37 4 47 10 37 16M62 4 72 10 62 16M87 4 97 10 87 16" fill="none" stroke="#ffd45a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>', '0 0 100 20');
const belt = () => svg('<rect width="100" height="100" rx="16" fill="#59657d"/><path d="M26 22 54 50 26 78M54 22 82 50 54 78" fill="none" stroke="#ffd45a" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>');
/** Ballon qu'on gonfle : tout petit et mou, puis rond, puis prêt à éclater. */
const balloon = hp => { const z = [1, .84, .68][Math.min(hp, 3) - 1], y = [0, 6, 14][Math.min(hp, 3) - 1]; return svg(`<path d="M50 ${80 - (1 - z) * 20 + y * .3}Q40 88 50 98" fill="none" stroke="#3a1024" stroke-width="4" stroke-linecap="round"/><g transform="translate(${50 - 50 * z} ${y}) scale(${z})"><path d="M50 3C76 3 92 21 92 42 92 64 70 78 56 81L62 90H38L44 81C30 78 8 64 8 42 8 21 24 3 50 3Z" fill="#ff5a3c" stroke="#3a1024" stroke-width="${5 / z}" stroke-linejoin="round"/><path d="M50 6C62 24 62 60 50 79 38 60 38 24 50 6Z" fill="#ffe27a"/><ellipse cx="28" cy="27" rx="9" ry="13" fill="#fff" opacity=".85" transform="rotate(32 28 27)"/></g>${hp < 2 ? '<path d="M5 12 12 18M95 12 88 18M3 66 11 62M97 66 89 62" stroke="#ff5a3c" stroke-width="6" stroke-linecap="round"/>' : ''}`); };
/** Bulle : on voit la case au travers, une flèche dit qu'elle monte. */
const bubble = () => svg('<circle cx="50" cy="50" r="43" fill="#dff8ff" fill-opacity=".82" stroke="#1583b8" stroke-width="6"/><circle cx="50" cy="50" r="35" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/><path d="M50 74V34M32 50 50 31 68 50" fill="none" stroke="#1583b8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="29" cy="27" rx="11" ry="6" fill="#fff" transform="rotate(-42 29 27)"/>', '3 3 94 94');
/** Coffre de 2 x 2 cases : un cadenas par couleur qui reste à aligner. */
export const chestArt = seals => svg(`<path d="M12 84C12 36 40 12 100 12S188 36 188 84V96H12Z" fill="#c9702a" ${INK}/><rect x="12" y="92" width="176" height="94" rx="12" fill="#a8551c" ${INK}/><path d="M12 92H188" stroke="#ffcf2e" stroke-width="13"/><path d="M42 26V184M158 26V184" stroke="#ffcf2e" stroke-width="13"/><path d="M60 30Q100 20 140 30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>${seals.map((c, i) => { const n = seals.length, x = n === 1 ? 50 : n === 2 ? 8 + i * 94 : [6, 104, 55][i], z = n === 1 ? 1 : n === 2 ? .9 : .82; return `<g transform="translate(${x} ${n === 3 ? (i < 2 ? 0 : 92) : n === 2 ? 66 : 58}) scale(${z})"><path d="M30 42V28A20 20 0 0 1 70 28V42" fill="none" stroke="#3a1024" stroke-width="17"/><path d="M30 42V28A20 20 0 0 1 70 28V42" fill="none" stroke="#e8edf5" stroke-width="8"/><rect x="4" y="38" width="92" height="84" rx="20" fill="#fff" stroke="#3a1024" stroke-width="6"/><g transform="translate(14 44) scale(.72)"><path d="${SHAPE[c]}" fill="${COLORS[c]}" stroke="${DARK[c]}" stroke-width="7" stroke-linejoin="round"/></g></g>`; }).join('')}`, '0 0 200 200');
/** Petit train, vu de côté, qui roule vers la droite. */
export const trainArt = () => svg(`<path d="M8 22H48V62H8Z" fill="#ff4d6d" ${INK}/><path d="M4 14H52V25H4Z" fill="#ffcf2e" ${INK}/><rect x="16" y="32" width="22" height="17" rx="4" fill="#cdf3ff" ${INK}/><path d="M46 40H82A12 12 0 0 1 82 66H46Z" fill="#2f8bff" ${INK}/><path d="M66 40V22H60V12H84V22H78V40Z" fill="#3a1024"/><path d="M8 60H88L97 78H8Z" fill="#ffcf2e" ${INK}/><g fill="#fff" ${INK}><circle cx="26" cy="80" r="13"/><circle cx="56" cy="82" r="11"/><circle cx="81" cy="82" r="11"/></g><g fill="#3a1024"><circle cx="26" cy="80" r="4"/><circle cx="56" cy="82" r="3.5"/><circle cx="81" cy="82" r="3.5"/></g>`, '0 4 100 94');
/** Rail d'une case : a et z sont les côtés reliés, [dx, dy] ou null au bout. */
export const trackArt = (a, z) => { const end = d => (d ? `${50 + d[0] * 50} ${50 + d[1] * 50}` : '50 50'), d = `M${end(a)}Q50 50 ${end(z)}`, line = (c, w, dash = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${dash}/>`, wood = ' stroke-dasharray="11 14" stroke-dashoffset="-7"'; return svg(`<rect width="100" height="100" fill="#f1dcae"/>${line('#9a6233', 84, wood)}${line('#55627c', 62)}${line('#f1dcae', 46)}${line('#9a6233', 46, wood)}`); };
export const flagArt = () => svg(`<path d="M24 96V8" ${INK} stroke-width="8"/><path d="M26 10H88L74 32 88 54H26Z" fill="#17b52b" ${INK}/><path d="M38 32 48 42 64 22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`);
/** Miroir à main de l'objectif et du tutoriel. */
const mirror = () => svg(`<path d="M44 66H56V94H44Z" fill="#ffcf2e" ${INK}/><ellipse cx="50" cy="38" rx="32" ry="34" fill="#ffcf2e" ${INK}/><ellipse cx="50" cy="38" rx="23" ry="25" fill="#c9f1ff" ${INK}/><path d="M38 44 54 22M48 50 62 30" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`);
const choco = () => svg('<rect x="6" y="6" width="88" height="88" rx="16" fill="#5a2b17" stroke="#2a0f08" stroke-width="5"/><g fill="#7d4327" stroke="#3a1a0c" stroke-width="3"><rect x="16" y="16" width="31" height="31" rx="7"/><rect x="53" y="16" width="31" height="31" rx="7"/><rect x="16" y="53" width="31" height="31" rx="7"/><rect x="53" y="53" width="31" height="31" rx="7"/></g><g fill="#fff" opacity=".4"><rect x="21" y="20" width="17" height="5" rx="2.5"/><rect x="58" y="20" width="17" height="5" rx="2.5"/><rect x="21" y="57" width="17" height="5" rx="2.5"/><rect x="58" y="57" width="17" height="5" rx="2.5"/></g>');
const egg = hp => svg(`<path d="M50 7C74 7 87 38 87 59A37 34 0 0 1 13 59C13 38 26 7 50 7Z" fill="${hp > 1 ? '#8fd6ff' : '#fff1c9'}" stroke="#5b2140" stroke-width="5"/><path d="M16 50 29 41 41 51 54 41 67 51 80 41 86 50" fill="none" stroke="#d81e5b" stroke-width="7" stroke-linejoin="round"/><circle cx="34" cy="70" r="6" fill="#2fbf5b"/><circle cx="52" cy="75" r="6" fill="#ff8a1e"/><circle cx="69" cy="69" r="6" fill="#a245e0"/><ellipse cx="38" cy="24" rx="9" ry="5" fill="#fff" opacity=".8" transform="rotate(-35 38 24)"/>${hp > 1 ? '' : '<path d="M62 14 55 25 64 31 58 39" fill="none" stroke="#5b2140" stroke-width="4" stroke-linecap="round"/>'}`);
/** Sucre filé : une petite cage, deux barreaux blancs (dorés s'il faut deux coups), le bonbon reste visible. */
const net = k => svg(`<rect x="6" y="6" width="88" height="88" rx="16" fill="#ffffff30" stroke="#5b2140" stroke-width="12"/><path d="M33 8V92M67 8V92" stroke="#5b2140" stroke-width="9"/><rect x="6" y="6" width="88" height="88" rx="16" fill="none" stroke="${k > 1 ? '#ffd02e' : '#fff'}" stroke-width="6"/><path d="M33 8V92M67 8V92" stroke="${k > 1 ? '#ffd02e' : '#fff'}" stroke-width="4.5"/>`);
const fuse = () => svg('<path d="M60 26Q66 8 82 14" fill="none" stroke="#5b2140" stroke-width="6" stroke-linecap="round"/><path d="M84 3 88 11 97 13 90 19 92 28 84 23 76 28 78 19 71 13 80 11Z" fill="#ffd02e" stroke="#c4540a" stroke-width="3"/><circle cx="48" cy="60" r="33" fill="#3a1024" stroke="#fff" stroke-width="5"/>');
const cherry = () => svg(`<path d="M32 60Q38 26 66 12Q64 38 70 58" fill="none" stroke="#3b7d1d" stroke-width="6" stroke-linecap="round"/><path d="M66 12Q90 6 94 26 74 32 66 12Z" fill="#4eb52a" stroke="#2c6d12" stroke-width="3"/><circle cx="31" cy="70" r="21" fill="#d3103c" stroke="#7d0420" stroke-width="4"/><circle cx="71" cy="70" r="21" fill="#d3103c" stroke="#7d0420" stroke-width="4"/><ellipse cx="24" cy="62" rx="7" ry="4" fill="#fff" opacity=".8" transform="rotate(-30 24 62)"/><ellipse cx="64" cy="62" rx="7" ry="4" fill="#fff" opacity=".8" transform="rotate(-30 64 62)"/>`);
const jelly = () => svg('<rect x="6" y="6" width="88" height="88" rx="14" fill="#6fe3cf" stroke="#0f9a86" stroke-width="6"/><path d="M20 22H56" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".75"/>');
const star = on => svg(`<path d="${SHAPE[2]}" fill="${on ? '#ffd02e' : '#00000026'}" stroke="${on ? '#d08f00' : '#00000022'}" stroke-width="6" stroke-linejoin="round"/>`);
const coin = () => svg('<circle cx="50" cy="50" r="42" fill="#ffc31f" stroke="#b87900" stroke-width="6"/><circle cx="50" cy="50" r="28" fill="none" stroke="#b87900" stroke-width="4" opacity=".6"/><path d="M50 32 56 45 70 46 59 55 63 69 50 61 37 69 41 55 30 46 44 45Z" fill="#fff3b8"/>');
const line = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICON = {
  balloon: balloon(1), bubble: bubble(), chest: chestArt([0, 2, 4]), train: trainArt(), mirror: mirror(), bomb: bomb(), choco: choco(), egg: egg(1), net: net(1), fuse: fuse(), cherry: cherry(), key: key(), fly: fly(), jam: jam(), loot: lootArt(0), vase: vase(4), gate: gate(), belt: belt(), giant: giantArt('m', 2, 2, 0), alive: giantArt('t', 2, 2, 0, 'm'), jelly: jelly(), crate: crate(1), star: star(true), starOff: star(false), coin: coin(),
  map: line('<path d="M5 21c0-4 14-3 14-8S5 10 5 5"/><circle cx="5" cy="4" r="2"/><circle cx="5" cy="21" r="1"/>'),
  shield: line('<path d="M12 3 20 6v6c0 5-4 8-8 9-4-1-8-4-8-9V6Z"/>'),
  cup: line('<path d="M7 4h10v5a5 5 0 0 1-10 0ZM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 21h8"/>'),
  user: line('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>'),
  back: line('<path d="m15 5-7 7 7 7"/>'), lock: line('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  sound: line('<path d="M4 9v6h4l5 4V5L8 9ZM17 9c1 2 1 4 0 6"/>'), mute: line('<path d="M4 9v6h4l5 4V5L8 9ZM17 9l5 6M22 9l-5 6"/>'),
  gear: line('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'), save: line('<path d="M4 4h13l3 3v13H4ZM8 4v5h7V4M7 20v-6h10v6"/>'),
  globe: line('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>'), help: line('<circle cx="12" cy="12" r="9"/><path d="M9.3 9.5a2.8 2.8 0 1 1 3.7 2.7c-.7.3-1 .8-1 1.5M12 17v.1"/>'), shop: line('<path d="M5 8h14l1 13H4ZM8.5 8V7a3.5 3.5 0 0 1 7 0v1"/>'), hammer: line('<path d="m13 7 5 5M4 20l9-9M11 5l4-2 6 6-2 4Z"/>'), shuffle: line('<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M19 4l3 3-3 3M19 14l3 3-3 3"/>'),
  gift: line('<path d="M4 11h16v9H4ZM3 7h18v4H3ZM12 7v13M12 7C8 7 7 3 9 3s3 4 3 4 1-4 3-4 1 4-3 4"/>'), x: line('<path d="M6 6l12 12M18 6 6 18"/>'),
  send: line('<path d="M4 12 20 4l-4 16-5-6ZM11 14l9-10"/>'),
};
/** Flacon de l'objectif : toutes les couleurs comptent. */
const anyVase = () => svg(`<rect x="28" y="4" width="44" height="17" rx="6" fill="#a9713c" ${INK}/><path d="M30 20H70V28C86 34 92 46 92 60 92 84 78 95 50 95S8 84 8 60C8 46 14 34 30 28Z" fill="#f4fbff" ${INK}/><path d="M13 50H29V84Q14 76 13 50Z" fill="${COLORS[0]}"/><path d="M29 50H43V89L29 84Z" fill="${COLORS[2]}"/><path d="M43 50H57V89H43Z" fill="${COLORS[3]}"/><path d="M57 50H71V84L57 89Z" fill="${COLORS[4]}"/><path d="M71 50H87Q86 76 71 84Z" fill="${COLORS[1]}"/><path d="M22 42Q26 34 34 32" fill="none" stroke="#9fb4d6" stroke-width="6" stroke-linecap="round"/>`);
const GOALS = { choco: ICON.choco, eggs: ICON.egg, cages: svg(`<g>${candy(4)}</g>${ICON.net}`), timers: ICON.fuse, keys: ICON.key, flies: ICON.fly, jam: ICON.jam, treasures: ICON.loot, vases: anyVase(), giants: ICON.giant, balloons: ICON.balloon, bubbles: ICON.bubble, chests: ICON.chest, rails: ICON.train };
const ORDER = { sr: candy(4, 'v'), sw: candy(1, 'w'), sf: candy(0, 'f'), sb: ICON.bomb };
/** place : lieu du chapitre, pour montrer la caisse et le géant tels qu'ils sont sur le plateau. */
export const goalIcon = (k, place) => place && k === 'crates' ? themedCrate(place, 1) : place && k === 'giants' ? giantArt(place, 2, 2, 0) : ORDER[k] ? ORDER[k] : GOALS[k] ? GOALS[k] : k[0] === 'c' && /^c\d$/.test(k) ? candy(+k[1]) : k === 'crates' ? ICON.crate : k === 'cherries' ? ICON.cherry : ICON.jelly;

const EMB = [['#d81e5b', '#ffd02e'], ['#127a57', '#fff3b8'], ['#1262b3', '#ff8a1e'], ['#5b2140', '#ff7ab0'], ['#c4540a', '#fff'], ['#2a7f9e', '#ef2b4f']];
export const emblem = n => svg(`<path d="M50 5 90 18V48C90 74 70 89 50 96 30 89 10 74 10 48V18Z" fill="${EMB[n][0]}" stroke="#3a1024" stroke-width="5"/><g transform="translate(24 22) scale(.52)"><path d="${SHAPE[n]}" fill="${EMB[n][1]}"/></g>`);

export const BOSSES = ['Baron Carie', 'Dame Mélasse', 'Roi Réglisse', 'Ogre Praline'];
const BC = [['#7fae3a', '#486b14'], ['#a4541d', '#5e2a08'], ['#4c3a5e', '#221530'], ['#c98a52', '#7a4517']];
export const boss = tier => {
  const [a, b] = BC[(tier - 1) % 4];
  return svg(`<ellipse cx="100" cy="182" rx="66" ry="9" fill="#000" opacity=".22"/><path d="M52 60 38 18 74 44ZM148 60 162 18 126 44Z" fill="#ffe9c4" stroke="${b}" stroke-width="5" stroke-linejoin="round"/><path d="M100 34C152 34 172 74 170 116 168 160 146 180 128 176 114 172 112 160 100 160 88 160 86 172 72 176 54 180 32 160 30 116 28 74 48 34 100 34Z" fill="${a}" stroke="${b}" stroke-width="6"/><path d="M26 112C8 110 6 136 22 142M174 112C192 110 194 136 178 142" fill="none" stroke="${b}" stroke-width="13" stroke-linecap="round"/><circle cx="72" cy="88" r="19" fill="#fff"/><circle cx="128" cy="88" r="19" fill="#fff"/><circle cx="77" cy="92" r="8" fill="#3a1024"/><circle cx="123" cy="92" r="8" fill="#3a1024"/><path d="M48 66 90 78M152 66 110 78" stroke="${b}" stroke-width="9" stroke-linecap="round"/><path d="M60 122Q100 112 140 122 136 154 100 154 64 154 60 122Z" fill="#5c0f24" stroke="${b}" stroke-width="5"/><path d="M70 121 77 135 85 119ZM92 118 100 133 108 118ZM115 119 123 135 130 121Z" fill="#fff"/><g transform="translate(76 2) scale(.48)"><path d="M10 70 4 20 30 44 50 10 70 44 96 20 90 70Z" fill="#ffd02e" stroke="#b87900" stroke-width="7" stroke-linejoin="round"/></g>`, '0 0 200 195');
};

/** Une classe CSS par type de pièce : le plateau n'a qu'à changer de classe. */
export function installPieces() {
  const css = [], add = (k, s) => PIECES.set(String(k), s) && css.push(`.p-${k}{background-image:url("data:image/svg+xml,${encodeURIComponent(s)}")}`);
  for (let c = 0; c < 6; c++) for (const s of ['', 'h', 'v', 'w', 'f', 'g']) add(c + s, candy(c, s || null));
  add('rotor', svg(ROTOR)); add(10, bomb()); add('11-1', crate(1)); add('11-2', crate(2)); add('11-3', themedCrate('p', 3)); for (let c = 0; c < 6; c++) add('15-' + c, vase(c)); add(16, key()); for (const n of [1, 2, 3]) add('17-' + n, balloon(n)); add(18, bubble()); for (const k in PLACES) if (!HABITS[k.slice(1)]) for (const n of [1, 2, 3]) add('11-' + n + k, themedCrate(k, n)); add(12, cherry()); add(13, choco()); add('14-1', egg(1)); add('14-2', egg(2));
  // Calques posés sur un bonbon : sucre filé, pétard, caméléon
  const url = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  css.push(`.k1::after,.k2::after{content:"";position:absolute;inset:0;background:${url(net(1))} center/contain no-repeat}.k2::after{background-image:${url(net(2))}}`);
  css.push(`.bf::after{content:"";position:absolute;right:-6%;top:-8%;width:62%;height:62%;background:${url(fly())} center/contain no-repeat}.jam.on{background-image:${url(jam())}}.gate{background-image:${url(gate())}}.belt{background-image:${url(belt())}}.rail{background-image:${url(rail())}}`);
  COLORS.forEach((c, i) => css.push(`.m${i}::after{background:${c}}`));
  document.head.append(Object.assign(document.createElement('style'), { textContent: css.join('') }));
}
/** Quatre éclats découpés dans l'image d'un bonbon, pour qu'il vole vraiment en morceaux. null tant que l'image n'est pas prête. */
const sprites = new Map(), pieces = new Map();
export function shards(cls) {
  const k = cls.split(' ')[0].slice(2); if (pieces.has(k)) return pieces.get(k);
  let img = sprites.get(k);
  if (!img) {
    const s = PIECES.get(k); if (!s) return null;
    img = new Image(); img.src = 'data:image/svg+xml,' + encodeURIComponent(s.replace('<svg ', '<svg width="96" height="96" ')); sprites.set(k, img);
  }
  if (!img.complete || !img.naturalWidth) return null;
  const C = [52, 45], E = [[0, 0], [58, 0], [96, 0], [96, 40], [96, 96], [38, 96], [0, 96], [0, 56]]; // cassure irrégulière
  const cut = [0, 2, 4, 6].map(n => { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 96; g.beginPath(); g.moveTo(...C); for (const m of [n + 7, n, n + 1]) g.lineTo(...E[m % 8]); g.closePath(); g.save(); g.clip(); g.drawImage(img, 0, 0, 96, 96); g.restore(); return c; });
  pieces.set(k, cut); return cut;
}
const PIECES = new Map();
/** Lieu du chapitre en cours : change le dessin des caisses. */
let place = '';
export const setPlace = k => {
  place = k ?? ''; if (!PLACES[place] || PIECES.has('11-1' + place)) return; // les caisses d'un chapitre sont dessinées à sa première partie
  document.head.append(Object.assign(document.createElement('style'), { textContent: [1, 2, 3].map(n => { const s = themedCrate(place, n); PIECES.set('11-' + n + place, s); return `.p-11-${n}${place}{background-image:url("data:image/svg+xml,${encodeURIComponent(s)}")}`; }).join('') }));
};
export const pieceClass = p => 'p-' + p.c + (p.c === 11 ? '-' + Math.min(p.hp, 3) + place : p.c === 14 ? '-' + Math.min(p.hp, 2) : p.c === 17 ? '-' + Math.min(p.hp, 3) : p.c === 15 ? '-' + p.v : p.s ?? '') + (p.b ? ' bf' : '') + (p.k ? ' k' + Math.min(p.k, 2) : p.t != null ? (p.t > 3 ? ' tm' : ' tm hot') : p.m != null ? ' cm m' + p.m : '');
