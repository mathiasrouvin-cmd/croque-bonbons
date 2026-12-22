// Génère public/levels.js : chaque niveau est dessiné selon le rythme du chapitre, puis calibré par des parties simulées.
// `node tools/gen-levels.mjs` : tout (10 à 20 min). `… 1 2 40-60` : seulement ces niveaux. `… --essai 1 2` : mesure sans écrire. `… --etoiles` : refait seulement les seuils d'étoiles.
import { writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { Board, rng, W, H } from '../public/engine.js';
import { PER, TOTAL, NEWS, NEW_FROM, duoOf, placeOf, hardOf, chapterOf, encode, decode } from '../public/world.js';
import { GAMES, newAt, q, play, target, trial, total, starsOf, share, tune } from './calibre.mjs';
import { designed, names } from './dessin.mjs';

/** Formes de plateau : des coins retirés et un trou au centre, toujours symétriques et en gros blocs pour rester faciles à lire. */
const CORNERS = [() => false, (a, b) => a + b < 1, (a, b) => a + b < 2, (a, b) => a < 2 && b < 2, (a, b) => a < 1 && b < 3, (a, b) => a < 2 && b < 1, (a, b) => a + b < 3];
const MIDDLES = [
  () => false, () => false, (a, y) => a > 2 && (y === 4 || y === 5), (a, y) => a === 4 && y > 2 && y < 7, (a, y) => a === 2 && y > 2 && y < 6,
  (a, y) => (a === 4 && y > 2 && y < 8) || (a === 3 && y === 5), (a, y) => a > 1 && y === 5, (a, y) => a < 2 && (y === 5 || y === 4), (a, y) => a === 0 && y > 2 && y < 8,
  (a, y) => a < 3 && y === 5, (a, y) => a > 2 && y > 3 && y < 7, (a, y) => a === 2 && (y === 2 || y === 3 || y === 6 || y === 7), (a, y) => a === 4 && y !== 4 && y !== 5 && y !== 6 && y > 0 && y < 10,
];
/** Blocs à casser, posés sur le sol. a : distance au bord le plus proche (0 à 4), b : hauteur depuis le sol. */
const STACKS = [
  (a, b) => b < 2, (a, b) => b < 3, (a, b) => b < 3 || (a < 3 && b < 4), (a, b) => b < 4, (a, b) => a < 2 && b < 4, (a, b) => a > 2 && b < 5, (a, b) => b <= a, (a, b) => b < 5 - a, (a, b) => b < 5,
  (a, b) => a === 2 && b < 6, (a, b) => a < 3 && b < 3, (a, b) => a > 1 && b < 3, (a, b) => b === 0 || (a === 0 && b < 7), (a, b) => b < 1 || (a === 4 && b < 6),
];
/** Zones pour ce qui ne gêne pas la chute : gelée, sucre filé, caméléons, pétards. */
const AREAS = [
  (a, b) => b < 4, (a, b) => b < 6, (a, b) => a > 0 && b > 0 && b < 8, (a, b) => a > 1 && b > 1 && b < 9, (a, b) => a < 2 && b < 9, (a, b) => a < 3 && b < 6, (a, b) => a > 2, (a, b) => b > 2 && b < 7,
  (a, b) => Math.abs(4 - a) + Math.abs(b - 5) < 5,
];
/** Silhouettes des chapitres : moitié gauche et colonne centrale, le reste par symétrie. */
const DRAW = {
  coeur: '.###./#####/#####/#####/#####/#####/#####/.####/..###/...##/....#', chateau: '##.##/##.##/#####/#####/#####/#####/#####/#####/###../###../###..', pont: '#####/#####/#####/#####/#####/#####/#####/###../##.../##.../##...',
  anneau: '..###/.####/#####/#####/####./###../####./#####/#####/.####/..###', sablier: '#####/#####/#####/.####/..###/..###/..###/.####/#####/#####/#####', losange: '...##/..###/.####/#####/#####/#####/#####/#####/.####/..###/...##',
  papillon: '##..#/###.#/#####/#####/#####/.####/#####/#####/#####/###.#/##..#', couronne: '#.#.#/#####/#####/#####/#####/#####/#####/#####/#####/.####/.....', fenetres: '#####/#####/#..##/#..##/#####/#####/#####/#..##/#..##/#####/#####',
  escalier: '....#/...##/...##/..###/..###/.####/.####/#####/#####/#####/#####', champignon: '..###/.####/#####/#####/#####/#####/#####/..###/..###/..###/.####', fusee: '....#/...##/..###/..###/.####/.####/#####/#####/#####/#####/##.##',
  flocon: '#..##/##.##/.####/#####/#####/#####/#####/#####/.####/##.##/#..##', vague: '.##../####./#####/#####/#####/#####/#####/#####/#####/#..##/....#', maison: '....#/..###/#####/#####/#####/#####/#####/#####/#####/####./####.',
  croix: '..###/..###/#####/#####/#####/#####/#####/#####/#####/..###/..###', poisson: '..###/.####/#####/#####/#####/#####/#####/.####/..###/.####/##.##', temple: '....#/..###/#####/#####/##.##/##.##/##.##/#####/#####/#####/#####',
  volcan: '...../..##./..###/..###/.####/.####/#####/#####/#####/#####/#####', planete: '..###/.####/.####/#####/#####/#####/#####/#####/.####/.####/..###', iles: '####./####./#####/#####/#####/#####/#####/#####/#####/####./####.', vase: '#####/.####/..###/.####/#####/#####/#####/#####/#####/#####/.####',
};
const FORMS = { m: ['vague', 'poisson', 'iles', 'anneau'], n: ['flocon', 'escalier', 'losange', 'maison'], r: ['pont', 'vague', 'champignon', 'papillon'], f: ['champignon', 'papillon', 'coeur', 'vase'], c: ['losange', 'anneau', 'sablier', 'fenetres'], p: ['maison', 'papillon', 'coeur', 'vase'],
  v: ['volcan', 'sablier', 'croix', 'losange'], t: ['couronne', 'maison', 'coeur', 'fenetres'], d: ['sablier', 'temple', 'escalier', 'vase'], l: ['chateau', 'temple', 'pont', 'couronne'], s: ['fusee', 'planete', 'anneau', 'croix'] };
const drawn = k => DRAW[k].split('/').map(h => h + [...h].slice(0, 4).reverse().join(''));
/** Géants : positions symétriques [x, y, largeur, hauteur]. */
const GIANTS = [
  [[1, 4, 2, 2], [6, 4, 2, 2]], [[3, 4, 3, 3]], [[1, 7, 2, 2], [6, 7, 2, 2]], [[3, 7, 3, 2]], [[0, 5, 2, 3], [7, 5, 2, 3]], [[1, 3, 2, 2], [6, 3, 2, 2], [3, 7, 3, 2]], [[1, 2, 2, 2], [6, 2, 2, 2], [1, 7, 2, 2], [6, 7, 2, 2]], [[3, 2, 3, 2], [3, 7, 3, 2]],
  [[2, 5, 2, 2], [5, 5, 2, 2]], [[0, 8, 2, 2], [7, 8, 2, 2], [3, 4, 3, 2]], [[2, 7, 5, 2]], [[3, 3, 3, 4]], [[0, 3, 2, 2], [7, 3, 2, 2], [0, 7, 2, 2], [7, 7, 2, 2]],
];
/** Zones fermées par des portes : distance au bord, hauteur depuis le sol. */
const GATES = [(a, b) => b < 3, (a, b) => b < 4 && a > 1, (a, b) => a < 2 && b < 6, (a, b) => a > 2 && b > 2 && b < 7, (a, b) => b < 4, (a, b) => a < 1 || b < 2, (a, b) => a > 2 && b < 6, (a, b) => b < 5 && a < 3];
const TREASURES = [[2, 2], [3, 1], [1, 3], [2, 1], [1, 2], [3, 2]];
const INTRO = { 1: ['collect'], 2: ['crates'], 3: ['special'], 4: ['jelly'], 5: ['crates'], 6: ['collect'], 7: ['special'], 8: ['special'], 9: ['jelly', 'collect'], 10: ['cherries'], 11: ['crates'], 12: ['jelly', 'cherries'], 13: ['choco'] };
const POOL = ['jelly', 'crates', 'cherries', 'choco', 'cage', 'eggs', 'cham', 'up', 'timers']; // tout sauf classiques et gardien

/** Éléments du niveau n : chaque chapitre a une signature (deux éléments dominants) et un rythme difficile / repos. */
function recipe(n, r) {
  const pick = a => a[(r() * a.length) | 0];
  if (INTRO[n]) return INTRO[n];
  if (newAt[n]) return [newAt[n]];
  if (chapterOf(n) >= NEW_FROM) return story(n, r);
  const pos = n % PER || PER, ch = chapterOf(n), pool = POOL.filter(k => NEWS[k][0] < n), cr = rng(ch * 6007 + 11);
  const bag = [...pool], draw = () => bag.splice((cr() * bag.length) | 0, 1)[0], fresh = newAt[ch * PER + 3];
  if (fresh) bag.splice(bag.indexOf(fresh) >>> 0, 1);
  const B = draw(), A = fresh && n > NEWS[fresh][0] ? fresh : draw() ?? B; // jamais avant son niveau de présentation
  // Comme dans les grands match-3, on casse presque toujours quelque chose : récolter une couleur ou créer des spéciaux reste rare
  const classic = () => (r() < 0.2 ? pick(['collect', 'special']) : pick(['jelly', 'crates', 'crates', other()])), other = () => pick(pool);
  let k;
  if (pos === PER) k = ['boss', ch > 1 ? A : null];
  else if (hardOf(n) === 2) k = [A, B, r() < (n > 100 ? 0.6 : 0.3) ? other() : null]; // peu de choses différentes à la fois
  else if (hardOf(n) === 1) k = [A, B];
  else if (pos === 8 || pos === 14 || pos === 18) k = [classic()]; // repos après un niveau difficile
  else k = [[B, classic()], [classic(), other()], [A], [other(), other()], [A, classic()], [B]][(pos + ch) % 6];
  return [...new Set(k.filter(Boolean))];
}
/** Un chapitre raconte une histoire : ses deux blocs vedettes (A, B) se présentent, se croisent avec deux invités, puis le gardien. Jamais la même vedette deux niveaux de suite. */
function story(n, r) {
  const ch = chapterOf(n), pos = n % PER || PER, [A, B] = duoOf(ch), cr = rng(ch * 6007 + 11), bag = ['jelly', 'crates', 'cherries', ...['cage', 'eggs', 'cham', 'choco', 'treasures', 'giants', 'flies', 'jam', 'vases'].filter(k => NEWS[k][0] < ch * PER && k !== A && k !== B)];
  const draw = () => bag.splice((cr() * bag.length) | 0, 1)[0], X = draw(), Y = draw(), Z = draw(), calm = r() < 0.5 ? 'collect' : 'special';
  return [...new Set([[A], [B], [A, 'jelly'], [X, 'crates'], [A, B], [Y], [A, X], [calm], [B, Y], [A, Z], [X, Y], [B, A], [A, Y], [calm, 'crates'], [B, 'jelly'], [A, 'cherries'], [B, A, X], [Y], [A, X], ['boss', A === 'up' || A === 'belts' ? B : A]][pos - 1])];
}
function shape(r) { // 58 cases ou plus, colonnes assez hautes
  const pick = a => a[(r() * a.length) | 0];
  for (;;) {
    const plain = r() < 0.6, top = plain ? CORNERS[0] : pick(CORNERS), low = plain ? CORNERS[0] : pick(CORNERS), mid = r() < 0.65 ? MIDDLES[0] : pick(MIDDLES), cut = plain || r() < 0.4 ? 1 : 0; // cut : plateau plus court, une ligne de moins en haut et en bas
    const g = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => { const a = Math.min(x, W - 1 - x); return y < cut || y >= H - cut || top(a, y - cut) || low(a, H - 1 - y - cut) || mid(a, y) ? '.' : '#'; }).join(''));
    const n = g.join('').split('#').length - 1; if (n >= 58 && n < 99) return g;
  }
}
function draft(n, r) {
  const t = Math.min(1, n / 500), pick = a => a[(r() * a.length) | 0], kinds = recipe(n, r), has = k => kinds.includes(k), hard = hardOf(n);
  const L = { colors: n >= NEWS.crates[0] && n !== 4 && r() < 0.85 ? 4 : 5, goals: {} };
  const themed = chapterOf(n) >= NEW_FROM; if (n > 4 && r() < 0.85) L.mask = themed && r() < 0.45 ? drawn(pick(FORMS[placeOf(chapterOf(n))])) : shape(r);
  if (has('up')) { L.up = 1; if (L.mask) L.mask = [...L.mask].reverse(); }
  const used = new Set(), blocked = new Set(), ok = (x, y) => L.mask?.[y][x] !== '.' && !blocked.has(y * W + x), grid = f => Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => f(y * W + x, x, y)).join(''));
  /** Place au plus `max` cases d'un motif, en gardant la symétrie. solid : bloc posé sur le sol, retiré par le haut. */
  const lay = (name, max, val, solid = true) => {
    const heavy = name === 'crates' || name === 'choco' || name === 'eggs' || name === 'vases', floor = x => { for (let b = 0; b < H; b++) if (ok(x, L.up ? b : H - 1 - b)) return b; return H; };
    let spots = [];
    for (let t = 0; t < 12; t++) { // un motif assez grand
      const f = pick(heavy ? STACKS : AREAS), now = [];
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const h = L.up ? y : H - 1 - y, a = Math.min(x, W - 1 - x); if (ok(x, y) && h < H - 2 && f(a, heavy ? h - floor(x) : h) && !(solid && used.has(y * W + x))) now.push(y * W + x); }
      if (now.length > spots.length) spots = now; if (spots.length >= max * 0.7 && r() < 0.6) break;
    }
    const height = i => { const y = (i / W) | 0; return L.up ? y : H - 1 - y; }, twin = i => i - i % W + W - 1 - i % W;
    while (spots.length > max) { // retire les cases par paires : les plus hautes pour un tas, au hasard pour les objets dispersés
      const top = Math.max(...spots.map(height)), from = name === 'crates' || name === 'cages' || name === 'vases' ? spots.filter(i => height(i) === top) : spots, i = pick(from);
      spots = spots.filter(j => j !== i && j !== twin(i));
    }
    if (!spots.length) return false;
    const deep = val() === 2 ? 2 + ((r() * 2) | 0) : 0, on = new Map(); for (const i of spots) { if (solid) used.add(i); on.set(i, name === 'keys' || name === 'flies' || name === 'jam' ? 1 : deep && height(i) < deep ? (n > 260 && name === 'crates' && height(i) === 0 ? 3 : 2) : heavy || name === 'jelly' || name === 'cages' ? 1 : val()); } // les cases à deux coups forment un bloc au fond
    L[name] = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => on.get(y * W + x) ?? 0).join(''));
    return true;
  };
  const amount = (a, b) => Math.round(a + (b - a) * t * (0.6 + 0.4 * r())) + (hard === 2 ? 1 : 0), two = p => () => (r() < p ? 2 : 1);
  const goal = {
    jelly: () => { if (lay('jelly', 52, two(n < 25 ? 0.05 : 0.2 + 0.5 * t), false)) L.goals.jelly = true; },
    crates: () => { if (lay('crates', L.colors === 4 ? 36 : amount(n < 12 ? 14 : 18, 32), two(n < 25 ? 0 : 0.15 + 0.5 * t))) L.goals.crates = true; },
    choco: () => { if (lay('choco', amount(3, 9), () => 1)) L.goals.choco = true; },
    eggs: () => { if (lay('eggs', newAt[n] ? 6 : amount(4, 7), two(newAt[n] || newAt[n - 1] ? 0 : 1))) L.goals.eggs = true; },
    cage: () => { if (lay('cages', amount(9, 25), two(n < 120 ? 0 : 0.4))) L.goals.cages = true; },
    cham: () => { lay('cham', amount(5, 10), () => 1); if (!L.goals.collect) goal.collect(1); },
    timers: () => { L.fuse = 8 + ((r() * 6) | 0); if (lay('timers', amount(3, 8), () => 1)) L.goals.timers = true; },
    up: () => { if (kinds.length === 1) (r() < 0.5 ? goal.jelly : goal.cherries)(); },
    cherries: () => { L.cherries = L.goals.cherries = (n > 30 ? 2 : 1) + Math.min(3, ((t * 3 + r()) | 0)); },
    treasures: () => {
      const rects = []; let want = 2 + Math.round(t * 2 + r()), cells = new Set();
      for (let k = 0; k < 60 && rects.length < want; k++) { const [w, h] = pick(TREASURES), x = (r() * (W - w + 1)) | 0, y = 1 + ((r() * (H - h - 1)) | 0), at = Array.from({ length: w * h }, (_, m) => (y + ((m / w) | 0)) * W + x + m % w); if (at.some(i => cells.has(i) || !ok(i % W, (i / W) | 0))) continue; at.forEach(i => cells.add(i)); rects.push([y * W + x, w, h]); }
      if (!rects.length) return; L.treasures = rects; L.goals.treasures = true;
      const reach = new Set(cells); for (const i of cells) for (const j of [i - 1, i + 1, i - W, i + W]) if (j >= 0 && j < W * H && ok(j % W, (j / W) | 0) && Math.abs(j % W - i % W) < 2 && r() < 0.75) reach.add(j);
      L.jelly = grid(i => (reach.has(i) ? (n > 140 && cells.has(i) && r() < 0.2 + 0.4 * t ? 2 : 1) : 0)); // la gelée déborde : on ne sait pas où est le trésor
    },
    giants: () => {
      const free = GIANTS.filter(g => g.every(([x, y, w, h]) => Array.from({ length: w * h }, (_, m) => ok(x + m % w, (L.up ? H - y - h : y) + ((m / w) | 0))).every(Boolean))); if (!free.length) return;
      const g = pick(free), hp = Math.round((newAt[n] ? 3 : 4 + t * 3 + r() * 2) * (g.length > 2 ? 0.75 : g.length < 2 ? 1.5 : 1));
      L.giants = g.map(([x, y, w, h]) => { y = L.up ? H - y - h : y; for (let m = 0; m < w * h; m++) blocked.add((y + ((m / w) | 0)) * W + x + m % w); return [y * W + x, w, h, Math.min(9, hp)]; }); L.goals.giants = true;
    },
    flies: () => { if (lay('flies', newAt[n] ? 6 : amount(6, 14), () => 1)) L.goals.flies = true; },
    jam: () => { if (!lay('jam', newAt[n] ? 8 : amount(8, 5), () => 1, false)) return; const all = Array.from({ length: W * H }, (_, i) => i).filter(i => ok(i % W, (i / W) | 0)).length; L.jamCells = Math.floor(all * 0.88); L.goals.jam = Math.round(all * (0.55 + 0.2 * t + 0.1 * r())); },
    belts: () => { L.belts = []; if (kinds.length === 1) (r() < 0.5 ? goal.jelly : goal.crates)(); }, // les rangées sont choisies à la fin
    keys: () => {
      const all = Array.from({ length: W * H }, (_, i) => i).filter(i => ok(i % W, (i / W) | 0)), f = pick(GATES), shut = all.filter(i => { const x = i % W, y = (i / W) | 0; return f(Math.min(x, W - 1 - x), L.up ? y : H - 1 - y); });
      if (shut.length < 8 || all.length - shut.length < 46) return; shut.forEach(i => blocked.add(i)); L.gates = grid(i => (shut.includes(i) ? 1 : 0));
      if (lay('keys', newAt[n] ? 4 : amount(4, 8), () => 1)) L.goals.keys = true; else { delete L.gates; blocked.clear(); }
    },
    vases: () => { if (!lay('vases', newAt[n] ? 10 : amount(10, 22), () => 1)) return; const tint = Array.from({ length: W * H }, () => 1 + ((r() * L.colors) | 0)); L.vases = L.vases.map((row, y) => [...row].map((v, x) => (+v ? tint[Math.min(x, W - 1 - x) + y * W] : 0)).join('')); L.goals.vases = true; },
    boss: () => { L.boss = L.goals.boss = 10 + Math.round(t * 20 + r() * 5); },
    special: () => {
      const all = { r: 4 + Math.round(t * 6 + r()), f: 5 + Math.round(t * 6 + r()), w: 2 + Math.round(t * 3 + r()), b: 1 + Math.round(t * r()) };
      const names = n === 3 ? ['r'] : n === 7 ? ['w'] : n === 8 ? ['f'] : n < 30 ? ['r', 'f', 'w'] : ['r', 'f', 'w', 'b'];
      L.goals.special = {};
      for (let k = n > 14 && kinds.length === 1 ? 2 : 1; k--;) { const s = names.splice((r() * names.length) | 0, 1)[0]; L.goals.special[s] = all[s]; if (!names.length) break; }
    },
    collect: k => {
      const cs = [...Array(L.colors).keys()]; L.goals.collect = {};
      for (k ??= kinds.length > 1 || n < 2 ? 1 : 2; k--;) L.goals.collect[cs.splice((r() * cs.length) | 0, 1)[0]] = 5 * Math.round((32 + 34 * t + r() * 15) / 5);
    },
  };
  if (themed) kinds.sort((a, b) => (b === 'giants' || b === 'keys') - (a === 'giants' || a === 'keys')); // d'abord ce qui prend de la place
  for (const k of kinds) goal[k]();
  if (L.goals.eggs && !themed && !newAt[n] && !L.goals.crates && !L.boss) goal.crates(); // chaque œuf donne un bonbon spécial : sans mur à casser, le niveau finit trop vite
  if (!Object.keys(L.goals).length) goal.collect(2);
  // Des caramels à casser dans presque tous les niveaux, même quand ils ne sont pas l'objectif
  const bare = !L.vases && !L.giants && !L.gates && !L.eggs && !L.cages && !L.choco;
  if (n > NEWS.crates[0] && !L.crates && n !== 4 && r() < (themed ? (bare ? 0.6 : 0.25) : 1) && r() < (L.colors === 4 ? 1 : L.choco || L.eggs ? 0.4 : 0.9)) {
    const laid = lay('crates', L.colors === 4 ? (themed ? 20 : 32) : amount(10, 22), two(n < 25 ? 0 : 0.1 + 0.4 * t));
    if (laid && n > 14 && !themed && !L.boss && Object.keys(L.goals).length === 1 && !newAt[n] && r() < 0.5) L.goals.crates = true;
  }
  // Quatre couleurs seulement si le plateau est bien rempli : sinon tout explose en chaîne sans qu'on joue
  if (L.belts) { // rangées entières, de préférence sans rien de solide dessus
    const rows = [...Array(H).keys()].filter(y => [...Array(W).keys()].every(x => ok(x, y))), clean = rows.filter(y => !['crates', 'choco', 'eggs', 'vases', 'keys'].some(k => /[1-9]/.test(L[k]?.[y] ?? ''))), from = clean.length > 1 ? clean : rows;
    for (let k = 1 + ((r() * 2.6) | 0), d = r() < 0.5 ? 1 : -1; k-- && from.length; d = -d) L.belts.push([from.splice((r() * from.length) | 0, 1)[0], d]);
    if (!L.belts.length) return null; L.belts.sort((a, b) => a[0] - b[0]);
  }
  if (kinds.some(k => k !== 'belts' && k !== 'up' && k !== 'cham' && !L.goals[{ cage: 'cages' }[k] ?? k])) return null; // un bloc n'a pas trouvé sa place : autre dessin
  const solid = i => blocked.has(i) || ['crates', 'choco', 'eggs', 'vases', 'keys'].some(k => +(L[k]?.[(i / W) | 0][i % W] ?? 0));
  if (L.colors === 4 && Array.from({ length: W * H }, (_, i) => i).filter(i => ok(i % W, (i / W) | 0) && !solid(i)).length > 54) L.colors = 5;
  return L;
}
/** Mode --etoiles : garde le dessin et les coups, refait seulement les seuils. */
const restar = (n, L) => { const w = trial(L, n); L.stars = starsOf(L, w); return { L, row: { n, reussite: +(w.length / GAMES).toFixed(2), s3: L.stars[1], ...share(L, w) } }; };
/** Nombre de coups voulu : généreux au début, plus serré ensuite (relevé sur 100 niveaux d'un grand match-3 : 23 à 35 jusqu'au niveau 20, puis 20 à 33 sans se resserrer). */
const movesOf = n => n <= 20 ? [25, 36] : [20, 33];
/** Quantités à récolter, à créer ou à retirer, multipliées pour que le niveau dure le temps voulu. */
function scale(L, f) {
  const g = L.goals, up = (v, max, step = 1) => Math.min(max, Math.max(v + step, step * Math.round(v * f / step))); let done = false;
  for (const k in g.collect) if (g.collect[k] < 80) { g.collect[k] = up(g.collect[k], 80, 5); done = true; }
  for (const k in g.special) { const max = { r: 18, f: 18, w: 9, b: 3 }[k]; if (g.special[k] < max) { g.special[k] = up(g.special[k], max); done = true; } }
  if (g.giants && L.giants.some(x => x[3] < 9)) { L.giants.forEach(x => (x[3] = up(x[3], 9))); done = true; }
  if (g.jam && L.mask !== 0 && g.jam < (L.jamMax ??= L.jamCells)) { g.jam = up(g.jam, L.jamMax); done = true; }
  if (g.boss && g.boss < 60) { L.boss = g.boss = up(g.boss, 60); done = true; }
  return done;
}
function build(n) {
  const own = designed(n); // niveau dessiné à la main : on ne règle que les coups et les étoiles
  if (own) { const ecart = tune(own, n), wins = trial(own, n); own.stars = starsOf(own, wins); return { L: own, row: { n, but: 'dessin ' + Object.keys(own.goals).join('+'), coups: own.moves, vise: +target(n).toFixed(2), reussite: +(wins.length / GAMES).toFixed(2), ...share(own, wins), ecart, essais: 0 } }; }
  let best = null;
  for (let attempt = 0; attempt < 90; attempt++) {
    const r = rng(n * 7919 + attempt * 104729), L = draft(n, r), want = target(n); if (!L) continue;
    const probe = Array.from({ length: 5 }, (_, k) => play(L, n * 3000 + k, 40)); // tri rapide avant la vraie mesure
    if (probe.filter(g => g.won).length < 2) continue;
    const m = Array.from({ length: GAMES }, (_, k) => { const g = play(L, n * 1000 + k, 40); return g.won ? g.m : 99; });
    const [few, many] = movesOf(n), mid = (few + many) / 2; L.moves = q(m, want);
    for (let k = 0; k < 4 && L.moves < few && scale(L, Math.min(2, mid / L.moves)); k++) L.moves = q(Array.from({ length: GAMES }, (_, k) => { const g = play(L, n * 1000 + k, 40); return g.won ? g.m : 99; }), want);
    if (L.moves > 36 || L.moves < (attempt < 6 ? few - 1 : attempt < 14 ? 15 : 5)) continue; // assez de coups pour avoir le temps de jouer
    L.moves = Math.max(n <= 20 ? 20 : 12, L.moves);
    let wins, rate, miss; // autres graines : la vraie réussite, et les scores qui fixent les étoiles
    for (let k = 0; ; k++) { // même plateau, un ou deux coups de plus ou de moins jusqu'à la bonne difficulté
      wins = trial(L, n); rate = wins.length / GAMES; miss = Math.abs(rate - want);
      const next = L.moves + (rate > want ? -1 : 1) * (miss > 0.2 ? 2 : 1); if (miss <= 0.08 || k > 3 || next > 36 || next < 12) break;
      L.moves = next;
    }
    if (rate < 0.14 || (best && miss >= best.miss)) continue;
    L.stars = starsOf(L, wins); if (Math.max(...wins.map(w => total(L, w))) > 300000) continue; // trop d'explosions en chaîne
    best = { miss, L, row: { n, but: Object.keys(L.goals).join('+') + (L.up ? ' ↑' : '') + (L.cham ? ' cham' : '') + (L.belts ? ' tapis' : ''), coups: L.moves, vise: +want.toFixed(2), reussite: +rate.toFixed(2), ...share(L, wins), essais: attempt } };
    if (miss <= 0.12 || (attempt > 8 && miss <= 0.18)) break;
  }
  if (!best) throw new Error('Niveau impossible à calibrer : ' + n);
  return best;
}
if (!isMainThread) { parentPort.on('message', ({ n, keep }) => { const { L, row } = keep ? restar(n, keep) : build(n); parentPort.postMessage({ n, L, row }); }); await new Promise(() => {}); }

const args = process.argv.slice(2), dry = args[0] === '--essai', restars = args[0] === '--etoiles';
const only = args.slice(+(dry || restars)).flatMap(a => { const [x, y = x] = a.split('-').map(Number); return Array.from({ length: y - x + 1 }, (_, i) => x + i); });
const levels = restars || (only.length && !dry) ? [...(await import('../public/levels.js')).LEVELS] : [], report = [], todo = only.length ? [...only] : Array.from({ length: TOTAL }, (_, i) => i + 1);
await Promise.all(Array.from({ length: Math.min(availableParallelism(), todo.length) }, () => new Promise((done, fail) => {
  const w = new Worker(new URL(import.meta.url)), next = () => (todo.length ? w.postMessage((n => ({ n, keep: restars && levels[n - 1] }))(todo.shift())) : w.terminate().then(done));
  w.on('error', fail); w.on('message', ({ n, L, row }) => { levels[n - 1] = L; report.push(row); if (report.length % 100 === 0) console.log(report.length, 'niveaux'); next(); }); next();
})));
report.sort((a, b) => a.n - b.n);
if (report.length <= 80) console.table(report);
if (!dry) writeFileSync(new URL('../public/noms.js', import.meta.url), `// Noms des niveaux dessinés à la main. Généré par tools/gen-levels.mjs : ne pas modifier.\nexport const NOMS = ${JSON.stringify(names())};\n`);
writeFileSync(new URL('../data/rapport-niveaux.json', import.meta.url), JSON.stringify(report));
if (dry) writeFileSync(new URL('../data/essai-niveaux.json', import.meta.url), JSON.stringify(todo.concat(only).map(n => [n, encode(levels[n - 1])])));
if (!dry) {
  writeFileSync(new URL('../public/levels.js', import.meta.url),
    '// Fichier généré par tools/gen-levels.mjs — ne pas modifier à la main. Format : voir encode() dans world.js.\nimport { decode } from \'./world.js\';\nexport const LEVELS = [\n' + levels.map(l => JSON.stringify(encode(l))).join(',\n') + ',\n].map(decode);\n');
  // Seuils d'étoiles lus par le serveur (supabase/migrations/012_chapitres.sql)
  writeFileSync(new URL('../supabase/migrations/012_chapitres.sql', import.meta.url),
    '-- Fichier généré par tools/gen-levels.mjs\ninsert into game.levels (id, star2, star3) values\n' + levels.map((l, i) => `(${i + 1},${l.stars[0]},${l.stars[1]})`).join(',\n') +
    '\non conflict (id) do update set star2 = excluded.star2, star3 = excluded.star3;\n');
}
