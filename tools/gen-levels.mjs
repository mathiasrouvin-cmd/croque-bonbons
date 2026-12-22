// Génère public/levels.js : chaque niveau est dessiné selon le rythme du chapitre, puis calibré par des parties simulées.
// `node tools/gen-levels.mjs` : tout (10 à 20 min). `… 1 2 40-60` : seulement ces niveaux. `… --essai 1 2` : mesure sans écrire. `… --etoiles` : refait seulement les seuils d'étoiles.
import { writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { Board, rng, W, H } from '../public/engine.js';
import { PER, TOTAL, NEWS, hardOf, chapterOf, encode, decode } from '../public/world.js';
import { botMove } from './bot.mjs';

const GAMES = 36;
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
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const INTRO = { 1: ['collect'], 2: ['crates'], 3: ['special'], 4: ['jelly'], 5: ['crates'], 6: ['collect'], 7: ['special'], 8: ['special'], 9: ['jelly', 'collect'], 10: ['cherries'], 11: ['crates'], 12: ['jelly', 'cherries'], 13: ['choco'] };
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
  if (n > 4 && r() < 0.85) L.mask = shape(r);
  if (has('up')) { L.up = 1; if (L.mask) L.mask = [...L.mask].reverse(); }
  const used = new Set(), ok = (x, y) => L.mask?.[y][x] !== '.';
  /** Place au plus `max` cases d'un motif, en gardant la symétrie. solid : bloc posé sur le sol, retiré par le haut. */
  const lay = (name, max, val, solid = true) => {
    const heavy = name === 'crates' || name === 'choco' || name === 'eggs', floor = x => { for (let b = 0; b < H; b++) if (ok(x, L.up ? b : H - 1 - b)) return b; return H; };
    let spots = [];
    for (let t = 0; t < 12; t++) { // un motif assez grand
      const f = pick(heavy ? STACKS : AREAS), now = [];
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const h = L.up ? y : H - 1 - y, a = Math.min(x, W - 1 - x); if (ok(x, y) && h < H - 2 && f(a, heavy ? h - floor(x) : h) && !(solid && used.has(y * W + x))) now.push(y * W + x); }
      if (now.length > spots.length) spots = now; if (spots.length >= max * 0.7 && r() < 0.6) break;
    }
    const height = i => { const y = (i / W) | 0; return L.up ? y : H - 1 - y; }, twin = i => i - i % W + W - 1 - i % W;
    while (spots.length > max) { // retire les cases par paires : les plus hautes pour un tas, au hasard pour les objets dispersés
      const top = Math.max(...spots.map(height)), from = name === 'crates' || name === 'cages' ? spots.filter(i => height(i) === top) : spots, i = pick(from);
      spots = spots.filter(j => j !== i && j !== twin(i));
    }
    if (!spots.length) return false;
    const deep = val() === 2 ? 2 + ((r() * 2) | 0) : 0, on = new Map(); for (const i of spots) { if (solid) used.add(i); on.set(i, deep && height(i) < deep ? 2 : heavy || name === 'jelly' || name === 'cages' ? 1 : val()); } // les cases à deux coups forment un bloc au fond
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
  for (const k of kinds) goal[k]();
  if (L.goals.eggs && !newAt[n] && !L.goals.crates && !L.boss) goal.crates(); // chaque œuf donne un bonbon spécial : sans mur à casser, le niveau finit trop vite
  if (!Object.keys(L.goals).length) goal.collect(2);
  // Des caramels à casser dans presque tous les niveaux, même quand ils ne sont pas l'objectif
  if (n > NEWS.crates[0] && !L.crates && n !== 4 && r() < (L.colors === 4 ? 1 : L.choco || L.eggs ? 0.4 : 0.9)) {
    const laid = lay('crates', L.colors === 4 ? 32 : amount(10, 22), two(n < 25 ? 0 : 0.1 + 0.4 * t));
    if (laid && n > 14 && !L.boss && Object.keys(L.goals).length === 1 && !newAt[n] && r() < 0.5) L.goals.crates = true;
  }
  // Quatre couleurs seulement si le plateau est bien rempli : sinon tout explose en chaîne sans qu'on joue
  const solid = i => ['crates', 'choco', 'eggs'].some(k => +(L[k]?.[(i / W) | 0][i % W] ?? 0));
  if (L.colors === 4 && Array.from({ length: W * H }, (_, i) => i).filter(i => ok(i % W, (i / W) | 0) && !solid(i)).length > 54) L.colors = 5;
  return L;
}
function play(L, seed, cap) {
  const b = new Board({ ...L, moves: cap }, seed), r = rng(seed ^ 0xabcdef);
  let m = 0;
  while (b.moves > 0 && !b.won() && !b.boom) { b.swap(...botMove(b, r)); m++; }
  return { b, m, won: b.won() };
}
/** Réussite visée du robot : très facile au début, puis de plus en plus dur jusqu'au bout. Pics sur les niveaux difficiles, repos juste après.
    Relevé sur les 100 premiers niveaux d'un grand match-3 : 97 % jusqu'au 20, 75 % ensuite, 58 % vers le 100. On suit cette pente, puis on continue. */
const CURVE = [[1, 0.98], [8, 0.96], [20, 0.86], [40, 0.74], [70, 0.64], [100, 0.58], [300, 0.5], [800, 0.44], [2000, 0.36]];
const target = n => {
  const p = n % PER, k = CURVE.findIndex(([a]) => a >= n), [b, y] = CURVE[k], [a, x] = CURVE[k - 1] ?? [0, y], base = x + (y - x) * (n - a) / (b - a);
  return Math.max(0.2, Math.min(0.98, base - [0, 0.12, 0.22, 0.1][hardOf(n)] + (p === 8 || p === 14 || p === 18 || p === 1 ? 0.15 : 0) + (newAt[n] ? 0.25 : newAt[n - 1] ? 0.1 : 0)));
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
/** Nombre de coups voulu : généreux au début, plus serré ensuite (relevé sur 100 niveaux d'un grand match-3 : 23 à 35 jusqu'au niveau 20, puis 20 à 33 sans se resserrer). */
const movesOf = n => n <= 20 ? [25, 36] : [20, 33];
/** Quantités à récolter, à créer ou à retirer, multipliées pour que le niveau dure le temps voulu. */
function scale(L, f) {
  const g = L.goals, up = (v, max, step = 1) => Math.min(max, Math.max(v + step, step * Math.round(v * f / step))); let done = false;
  for (const k in g.collect) if (g.collect[k] < 80) { g.collect[k] = up(g.collect[k], 80, 5); done = true; }
  for (const k in g.special) { const max = { r: 18, f: 18, w: 9, b: 3 }[k]; if (g.special[k] < max) { g.special[k] = up(g.special[k], max); done = true; } }
  if (g.boss && g.boss < 60) { L.boss = g.boss = up(g.boss, 60); done = true; }
  return done;
}
function build(n) {
  let best = null;
  for (let attempt = 0; attempt < 60; attempt++) {
    const r = rng(n * 7919 + attempt * 104729), L = draft(n, r), want = target(n);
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
    best = { miss, L, row: { n, but: Object.keys(L.goals).join('+') + (L.up ? ' ↑' : '') + (L.cham ? ' cham' : ''), coups: L.moves, vise: +want.toFixed(2), reussite: +rate.toFixed(2), ...share(L, wins), essais: attempt } };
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
writeFileSync(new URL('../data/rapport-niveaux.json', import.meta.url), JSON.stringify(report));
if (dry) writeFileSync(new URL('../data/essai-niveaux.json', import.meta.url), JSON.stringify(todo.concat(only).map(n => [n, encode(levels[n - 1])])));
if (!dry) {
  writeFileSync(new URL('../public/levels.js', import.meta.url),
    '// Fichier généré par tools/gen-levels.mjs — ne pas modifier à la main. Format : voir encode() dans world.js.\nimport { decode } from \'./world.js\';\nexport const LEVELS = [\n' + levels.map(l => JSON.stringify(encode(l))).join(',\n') + ',\n].map(decode);\n');
  // Seuils d'étoiles lus par le serveur (supabase/migrations/011_obstacles.sql)
  writeFileSync(new URL('../supabase/migrations/011_obstacles.sql', import.meta.url),
    '-- Fichier généré par tools/gen-levels.mjs\ninsert into game.levels (id, star2, star3) values\n' + levels.map((l, i) => `(${i + 1},${l.stars[0]},${l.stars[1]})`).join(',\n') +
    '\non conflict (id) do update set star2 = excluded.star2, star3 = excluded.star3;\n');
}
