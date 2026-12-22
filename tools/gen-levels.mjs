// Génère public/levels.js : chaque niveau est dessiné selon le rythme du chapitre, puis calibré par des parties simulées.
// `node tools/gen-levels.mjs` : tout (10 à 20 min). `… 1 2 40-60` : seulement ces niveaux. `… --essai 1 2` : mesure sans écrire. `… --etoiles` : refait seulement les seuils d'étoiles.
import { writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { Board, rng, W, H } from '../public/engine.js';
import { PER, TOTAL, NEWS, hardOf, chapterOf, encode, decode } from '../public/world.js';
import { botMove } from './bot.mjs';

const GAMES = 36;
const MASKS = [
  ['.#######.', '#########', '#########', '#########', '#########', '#########', '#########', '#########', '#########', '#########', '.#######.'],
  ['..#####..', '.#######.', '#########', '#########', '#########', '#########', '#########', '#########', '#########', '.#######.', '..#####..'],
  ['#########', '#########', '#########', '#########', '###...###', '###...###', '###...###', '#########', '#########', '#########', '#########'],
  ['###...###', '#########', '#########', '#########', '#########', '#########', '#########', '#########', '#########', '#########', '###...###'],
  ['.###.###.', '#########', '#########', '#########', '#########', '#########', '#########', '.#######.', '.#######.', '..#####..', '...###...'],
  ['#########', '#########', '#########', '.#######.', '.#######.', '..#####..', '.#######.', '.#######.', '#########', '#########', '#########'],
  ['#########', '#.#####.#', '#########', '#########', '#########', '####.####', '#########', '#########', '#########', '#.#####.#', '#########'],
  ['#####....', '######...', '#######..', '########.', '#########', '#########', '#########', '#########', '#########', '#########', '#########'],
  ['#########', '#########', '##.###.##', '##.###.##', '#########', '#########', '#########', '##.###.##', '##.###.##', '#########', '#########'],
  ['#########', '#########', '#########', '####.####', '####.####', '##.....##', '####.####', '####.####', '#########', '#########', '#########'],
];
const PATTERNS = [
  (x, y) => y >= 7, (x, y) => (x + y) % 2 === 0 && y > 3, (x, y) => x > 1 && x < 7 && y > 2 && y < 9,
  (x, y) => (x === y - 1 || x + y === 9) && y > 0, (x, y) => y === 4 || y === 8, (x, y) => (x < 2 || x > 6) && y > 3,
  (x, y) => y > 8 || (y > 5 && x % 4 === 0), (x, y) => x % 2 === 0 && y >= 4,
  (x, y) => Math.abs(x - 4) + Math.abs(y - 6) < 4.5, (x, y) => y >= 9 - Math.min(x, 8 - x), (x, y) => x > 2 && x < 6 && y > 2,
  (x, y) => y > 2 && (x + 2 * y) % 5 === 0, (x, y) => (x === 0 || x === 8 || y === 10) && y > 2, (x, y) => (((x / 3) | 0) + ((y / 2) | 0)) % 2 === 0 && y > 1,
];
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const INTRO = { 1: ['collect'], 2: ['special'], 3: ['collect'], 4: ['jelly'], 5: ['collect'], 6: ['jelly'], 7: ['crates'], 8: ['special'], 9: ['jelly', 'collect'], 10: ['cherries'], 11: ['crates'], 12: ['jelly', 'cherries'], 13: ['choco'] };
const POOL = ['jelly', 'crates', 'cherries', 'choco', 'cage', 'eggs', 'cham', 'up', 'timers']; // tout sauf classiques et gardien
const newAt = Object.fromEntries(Object.entries(NEWS).map(([k, [n]]) => [n, k]));

/** Éléments du niveau n : chaque chapitre a une signature (deux éléments dominants) et un rythme difficile / repos. */
function recipe(n, r) {
  const pick = a => a[(r() * a.length) | 0];
  if (INTRO[n]) return INTRO[n];
  if (newAt[n]) return [newAt[n]];
  const pos = n % PER || PER, ch = chapterOf(n), pool = POOL.filter(k => NEWS[k][0] < n), cr = rng(ch * 6007 + 11);
  const bag = [...pool], draw = () => bag.splice((cr() * bag.length) | 0, 1)[0], fresh = newAt[ch * PER + 3];
  if (fresh) bag.splice(bag.indexOf(fresh) >>> 0, 1);
  const B = draw(), A = fresh && n > NEWS[fresh][0] ? fresh : draw() ?? B; // jamais avant son niveau de présentation
  const classic = () => pick(['collect', 'special']), other = () => pick(pool);
  let k;
  if (pos === PER) k = ['boss', ch > 1 ? A : null, ch > 14 && r() < 0.5 ? B : null];
  else if (hardOf(n) === 2) k = [A, B, other()];
  else if (hardOf(n) === 1) k = [A, B];
  else if (pos === 8 || pos === 14 || pos === 18) k = [classic()]; // repos après un niveau difficile
  else k = [[B, classic()], [classic(), other()], [A], [other(), other()], [A, classic()], [B]][(pos + ch) % 6];
  return [...new Set(k.filter(Boolean))];
}
const flipX = m => m.map(r => [...r].reverse().join(''));
function randomMask(r) { // symétrique, 74 cases ou plus, sans colonne vide
  for (;;) {
    const cut = new Set(), k = 1 + ((r() * 8) | 0);
    for (let i = 0; i < k; i++) cut.add(((r() * 5) | 0) + 5 * ((r() * H) | 0));
    const g = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => (cut.has(Math.min(x, W - 1 - x) + 5 * y) ? '.' : '#')).join(''));
    if (g.join('').split('#').length - 1 >= 74) return g;
  }
}
function draft(n, r) {
  const t = Math.min(1, n / 500), pick = a => a[(r() * a.length) | 0], kinds = recipe(n, r), has = k => kinds.includes(k), hard = hardOf(n);
  const L = { colors: n <= 60 ? 5 : r() < 0.22 && !has('boss') && !has('special') ? 6 : 5, goals: {} };
  if (n > 4 && r() < 0.8) { L.mask = r() < 0.45 ? pick(MASKS) : randomMask(r); if (r() < 0.5) L.mask = flipX(L.mask); }
  if (has('up')) { L.up = 1; if (L.mask) L.mask = [...L.mask].reverse(); }
  const used = new Set(), ok = (x, y) => L.mask?.[y][x] !== '.';
  /** Place au plus `max` cases d'un motif, du côté où les bonbons s'accumulent. */
  const lay = (name, max, val, solid = true) => {
    const f = pick(PATTERNS), mir = r() < 0.5, spots = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const yy = L.up ? H - 1 - y : y; if (f(mir ? W - 1 - x : x, yy) && (yy > 0 || !solid) && ok(x, y) && !(solid && used.has(y * W + x))) spots.push(y * W + x); }
    while (spots.length > max) spots.splice((r() * spots.length) | 0, 1);
    if (!spots.length) return false;
    const on = new Map(spots.map(i => { if (solid) used.add(i); return [i, val()]; }));
    L[name] = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => on.get(y * W + x) ?? 0).join(''));
    return true;
  };
  const amount = (a, b) => Math.round(a + (b - a) * t * (0.6 + 0.4 * r())) + (hard === 2 ? 1 : 0), two = p => () => (r() < p ? 2 : 1);
  const goal = {
    jelly: () => { if (lay('jelly', 52, two(n < 25 ? 0.05 : 0.2 + 0.5 * t), false)) L.goals.jelly = true; },
    crates: () => { if (lay('crates', amount(12, 28), two(n < 25 ? 0 : 0.15 + 0.5 * t))) L.goals.crates = true; },
    choco: () => { if (lay('choco', amount(3, 9), () => 1)) L.goals.choco = true; },
    eggs: () => { if (lay('eggs', amount(5, 11), two(n < 140 ? 0 : 0.5))) L.goals.eggs = true; },
    cage: () => { if (lay('cages', amount(9, 25), two(n < 120 ? 0 : 0.4))) L.goals.cages = true; },
    cham: () => { lay('cham', amount(9, 22), () => 1); if (!L.goals.collect) goal.collect(2); },
    timers: () => { L.fuse = 8 + ((r() * 6) | 0); if (lay('timers', amount(3, 8), () => 1)) L.goals.timers = true; },
    up: () => { if (kinds.length === 1) (r() < 0.5 ? goal.jelly : goal.cherries)(); },
    cherries: () => { L.cherries = L.goals.cherries = 1 + Math.min(4, ((t * 3.5 + r()) | 0)); },
    boss: () => { L.boss = L.goals.boss = 10 + Math.round(t * 20 + r() * 5); },
    special: () => {
      const all = { r: 4 + Math.round(t * 6 + r()), f: 5 + Math.round(t * 6 + r()), w: 2 + Math.round(t * 3 + r()), b: 1 + Math.round(t * r()) };
      const names = n === 2 ? ['r'] : n === 8 ? ['f'] : n < 30 ? ['r', 'f', 'w'] : ['r', 'f', 'w', 'b'];
      L.goals.special = {};
      for (let k = n > 14 && kinds.length === 1 ? 2 : 1; k--;) { const s = names.splice((r() * names.length) | 0, 1)[0]; L.goals.special[s] = all[s]; if (!names.length) break; }
    },
    collect: k => {
      const cs = [...Array(L.colors).keys()]; L.goals.collect = {};
      for (k ??= kinds.length > 1 || n < 8 ? 1 : 2; k--;) L.goals.collect[cs.splice((r() * cs.length) | 0, 1)[0]] = 5 * Math.round((32 + 34 * t + r() * 15) / 5);
    },
  };
  for (const k of kinds) goal[k]();
  if (!Object.keys(L.goals).length) goal.collect(2);
  return L;
}
function play(L, seed, cap) {
  const b = new Board({ ...L, moves: cap }, seed), r = rng(seed ^ 0xabcdef);
  let m = 0;
  while (b.moves > 0 && !b.won() && !b.boom) { b.swap(...botMove(b, r)); m++; }
  return { b, m, won: b.won() };
}
/** Réussite visée du robot : baisse lentement, plonge sur les niveaux difficiles, remonte juste après. */
const target = n => {
  const p = n % PER, base = n <= 6 ? 0.98 : 0.94 - 0.24 * (1 - Math.exp(-n / 350));
  return Math.max(0.3, Math.min(0.98, base - [0, 0.18, 0.32, 0.14][hardOf(n)] + (p === 8 || p === 14 || p === 18 || p === 1 ? 0.12 : 0) + (newAt[n] ? 0.1 : 0)));
};
/** Parties gagnées : score à la victoire, score après le feu d'artifice sans prime, coups restants. */
function trial(L, n) {
  const wins = [];
  for (let k = 0; k < GAMES; k++) { const g = play({ ...L, stars: [1, 1, 0] }, n * 5000 + k, L.moves); if (g.won) { const w = [g.b.score, 0, g.b.moves]; g.b.finale(); w[1] = g.b.score; wins.push(w); } }
  return wins;
}
const total = (L, w) => w[1] + w[2] * L.stars[2];
/** 3 étoiles : victoire rapide, ou riche en combos ; environ 45 % des victoires du robot (plus sur les niveaux très faciles).
    Économiser `need` coups, au plus 60 % des coups, suffit à lui seul. */
function starsOf(L, wins) {
  const need = Math.max(2, Math.min(Math.floor(L.moves * 0.6), Math.max(Math.ceil(L.moves / 4), q(wins.map(w => w[2]), 0.8))));
  const limit = wins.map(w => (w[2] >= need ? Infinity : w[1] / (1 - w[2] / need))); // plus haut seuil que cette partie atteindrait
  const s3 = Math.max(2000, Math.round(Math.min(q(limit, 0.55), q(wins.map(w => w[0]), 0.95) * 1.25) / 500) * 500);
  L.stars = [0, s3, Math.ceil(s3 / need / 50) * 50];
  const s2 = Math.min(0.7 * s3, Math.max(0.4 * s3, q(wins.map(w => total(L, w)), 0.2)));
  return [Math.round(s2 / 500) * 500, s3, L.stars[2]];
}
const share = (L, wins) => ({ prime: L.stars[2], e2: +(wins.filter(w => total(L, w) >= L.stars[0]).length / wins.length).toFixed(2), e3: +(wins.filter(w => total(L, w) >= L.stars[1]).length / wins.length).toFixed(2), max: Math.max(...wins.map(w => total(L, w))) });
/** Mode --etoiles : garde le dessin et les coups, refait seulement les seuils. */
const restar = (n, L) => { const w = trial(L, n); L.stars = starsOf(L, w); return { L, row: { n, reussite: +(w.length / GAMES).toFixed(2), s3: L.stars[1], ...share(L, w) } }; };
function build(n) {
  let best = null;
  for (let attempt = 0; attempt < 60; attempt++) {
    const r = rng(n * 7919 + attempt * 104729), L = draft(n, r), want = target(n);
    const probe = Array.from({ length: 5 }, (_, k) => play(L, n * 3000 + k, 40)); // tri rapide avant la vraie mesure
    if (probe.filter(g => g.won).length < 2) continue;
    const m = Array.from({ length: GAMES }, (_, k) => { const g = play(L, n * 1000 + k, 40); return g.won ? g.m : 99; });
    L.moves = q(m, want);
    if (L.moves > 36 || L.moves < 5) continue;
    L.moves = Math.max(n <= 3 ? 14 : 9, L.moves);
    const wins = trial(L, n), rate = wins.length / GAMES, // autres graines : la vraie réussite, et les scores qui fixent les étoiles
      miss = Math.abs(rate - want);
    if (rate < 0.2 || (best && miss >= best.miss)) continue;
    L.stars = starsOf(L, wins);
    best = { miss, L, row: { n, but: Object.keys(L.goals).join('+') + (L.up ? ' ↑' : '') + (L.cham ? ' cham' : ''), coups: L.moves, vise: +want.toFixed(2), reussite: +rate.toFixed(2), ...share(L, wins), essais: attempt } };
    if (miss <= 0.2) break;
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
writeFileSync(new URL('../data/rapport-niveaux.json', import.meta.url), JSON.stringify(report));
if (!dry) {
  writeFileSync(new URL('../public/levels.js', import.meta.url),
    '// Fichier généré par tools/gen-levels.mjs — ne pas modifier à la main. Format : voir encode() dans world.js.\nimport { decode } from \'./world.js\';\nexport const LEVELS = [\n' + levels.map(l => JSON.stringify(encode(l))).join(',\n') + ',\n].map(decode);\n');
  // Seuils d'étoiles lus par le serveur (supabase/migrations/010_grille.sql)
  writeFileSync(new URL('../supabase/migrations/010_grille.sql', import.meta.url),
    '-- Fichier généré par tools/gen-levels.mjs\ninsert into game.levels (id, star2, star3) values\n' + levels.map((l, i) => `(${i + 1},${l.stars[0]},${l.stars[1]})`).join(',\n') +
    '\non conflict (id) do update set star2 = excluded.star2, star3 = excluded.star3;\n');
}
