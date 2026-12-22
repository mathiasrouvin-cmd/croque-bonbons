// Génère public/levels.js et la table SQL des seuils d'étoiles, calibrés par des parties simulées.
import { writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { Board, rng, ARENA, W, H } from '../public/engine.js';
import { botMove } from './bot.mjs';

// Sans argument : tout régénérer (~1 min). `node tools/gen-levels.mjs 1 2` : seulement ces niveaux.
const only = process.argv.slice(2).map(Number);
const old = only.length ? (await import('../public/levels.js')).LEVELS : [];

const N = 60, GAMES = 40;
const MASKS = [
  null,
  ['.######.', '########', '########', '########', '########', '########', '########', '.######.'],
  ['..####..', '.######.', '########', '########', '########', '########', '.######.', '..####..'],
  ['########', '########', '########', '###..###', '###..###', '########', '########', '########'],
  ['###..###', '########', '########', '########', '########', '########', '########', '###..###'],
  ['.##..##.', '########', '########', '########', '########', '.######.', '..####..', '...##...'],
  ['########', '########', '.######.', '.######.', '.######.', '.######.', '########', '########'],
  ['########', '#.####.#', '########', '########', '########', '########', '#.####.#', '########'],
  ['####....', '#####...', '######..', '#######.', '########', '########', '########', '########'],
];
const PATTERNS = [
  (x, y) => y >= 5, (x, y) => (x + y) % 2 === 0 && y > 2, (x, y) => x > 1 && x < 6 && y > 1 && y < 6,
  (x, y) => x === y || x + y === 7, (x, y) => y === 3 || y === 6, (x, y) => (x < 2 || x > 5) && y > 2,
  (x, y) => y > 5 || (y > 3 && x % 3 === 0), (x, y) => x % 2 === 0 && y >= 3,
];
const grid = (f, v) => Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => (f(x, y) ? v(x, y) : 0)).join(''));
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const KINDS = ['special', 'collect', 'jelly', 'choco', 'crates', 'cherries', 'mix'];
// Premiers niveaux : une nouveauté à la fois, dans l'ordre des conseils affichés (TIPS dans app.js).
const INTRO = { 1: 'collect', 2: 'special', 3: 'collect', 4: 'jelly', 5: 'collect', 6: 'jelly', 7: 'crates', 8: 'special', 9: 'jelly', 10: 'cherries', 11: 'crates', 12: 'mix', 13: 'choco' };

function draft(n, r) {
  const t = n / N, pick = a => a[(r() * a.length) | 0];
  const L = { colors: n <= 6 ? 4 : n <= 38 ? 5 : r() < 0.4 ? 6 : 5, goals: {} };
  if (n > 4) { const m = pick(MASKS.slice(0, n < 15 ? 5 : 9)); if (m) L.mask = m; }
  const kind = INTRO[n] ?? (n % 12 === 0 ? 'mix' : KINDS[(n * 3) % KINDS.length]); // 7 types qui tournent
  const jelly = () => { L.jelly = grid(pick(PATTERNS), () => (r() < t * 0.8 ? 2 : 1)); L.goals.jelly = true; };
  const crates = () => {
    const f = pick(PATTERNS), dens = 0.45 + t * 0.3;
    L.crates = grid((x, y) => f(x, y) && y > 1 && r() < dens, () => (r() < t * 0.7 ? 2 : 1)); L.goals.crates = true;
  };
  const cherries = () => { L.cherries = L.goals.cherries = 1 + Math.min(3, Math.floor(t * 4)); };
  const choco = () => {
    const spots = [[2, 5], [3, 5], [4, 5], [5, 5], [1, 4], [6, 4], [3, 4], [4, 4]], k = 2 + Math.round(t * 3), on = new Set();
    while (on.size < k) { const [x, y] = pick(spots); if (L.mask?.[y][x] !== '.') on.add(y * W + x); }
    L.choco = grid((x, y) => on.has(y * W + x), () => 1); L.goals.choco = true;
  };
  const special = k => {
    const all = { r: 2 + Math.round(t * 4 + r()), f: 3 + Math.round(t * 4 + r()), w: 1 + Math.round(t * 2 + r()), b: 1 };
    const names = n === 2 ? ['r'] : n === 8 ? ['f'] : n < 30 ? ['r', 'f', 'w'] : ['r', 'f', 'w', 'b'];
    L.goals.special = {};
    while (k-- && names.length) { const s = names.splice((r() * names.length) | 0, 1)[0]; L.goals.special[s] = all[s]; }
  };
  const collect = k => {
    const cs = [...Array(L.colors).keys()]; L.goals.collect = {};
    while (k--) L.goals.collect[cs.splice((r() * cs.length) | 0, 1)[0]] = 5 * Math.round((18 + 22 * t + r() * 8) / 5);
  };
  if (kind === 'special') special(n < 15 ? 1 : 2);
  if (kind === 'choco') choco();
  if (kind === 'collect') collect(n < 8 ? 1 : 2);
  if (kind === 'jelly') jelly();
  if (kind === 'crates') crates();
  if (kind === 'cherries') { cherries(); if (n > 25) crates(), delete L.goals.crates; }
  if (kind === 'mix') { pick(n > 20 ? [jelly, crates, choco] : [jelly, crates])(); pick([cherries, () => collect(1), () => special(1)])(); }
  return L;
}
function play(L, seed, cap, stop) {
  const b = new Board({ ...L, moves: cap }, seed), r = rng(seed ^ 0xabcdef);
  let m = 0;
  while (b.moves > 0 && !(stop && b.won())) { b.swap(...botMove(b, r)); m++; }
  return { b, m, won: b.won() };
}
const target = n => (n <= 6 ? 0.97 : 0.95 - 0.4 * (n / N) - (n % 12 === 0 ? 0.08 : 0)); // réussite visée du robot

function build(n) {
  for (let attempt = 0; ; attempt++) {
    const r = rng(n * 7919 + attempt * 104729), L = draft(n, r);
    const m = Array.from({ length: GAMES }, (_, k) => { const g = play(L, n * 1000 + k, 45, true); return g.won ? g.m : 99; });
    L.moves = q(m, target(n));
    if (L.moves > 38 || L.moves < 6) continue; // trop long ou trop court : on retire un brouillon
    L.moves = Math.max(10, L.moves) + (n <= 3 ? 4 : 0); // premiers niveaux : prise en main
    // Étoiles : quantiles des scores gagnants, sur d'autres graines
    const wins = [];
    for (let k = 0; k < GAMES; k++) { const g = play(L, n * 5000 + k, L.moves, true); if (g.won) { g.b.finale(); wins.push(g.b.score); } }
    const rate = wins.length / GAMES;
    if (rate < 0.3 && attempt < 40) continue;
    L.stars = [Math.round(q(wins, 0.35) / 500) * 500, Math.round(q(wins, 0.75) / 500) * 500];
    if (L.stars[1] <= L.stars[0]) L.stars[1] = L.stars[0] + 1000;
    return { L, row: { n, but: Object.keys(L.goals).join('+'), coups: L.moves, reussite: rate, e2: L.stars[0], e3: L.stars[1], max: Math.max(...wins), essais: attempt } };
  }
}
if (!isMainThread) { parentPort.on('message', n => parentPort.postMessage({ n, ...build(n) })); await new Promise(() => {}); }
const levels = [...old], report = [], todo = only.length ? only : Array.from({ length: N }, (_, i) => N - i);
await Promise.all(Array.from({ length: Math.min(availableParallelism(), todo.length) }, () => new Promise((done, fail) => {
  const w = new Worker(new URL(import.meta.url)), next = () => (todo.length ? w.postMessage(todo.shift()) : w.terminate().then(done));
  w.on('error', fail); w.on('message', ({ n, L, row }) => { levels[n - 1] = L; report[n - 1] = row; next(); }); next();
})));
console.table(report.filter(Boolean));
if (!only.length) {
const arena = Array.from({ length: 200 }, (_, k) => play(ARENA, 9e5 + k, ARENA.moves, false).b.score);
console.log('arène: médiane', q(arena, 0.5), 'p10', q(arena, 0.1), 'max', Math.max(...arena));
}
writeFileSync(new URL('../public/levels.js', import.meta.url),
  '// Fichier généré par tools/gen-levels.mjs — ne pas modifier à la main.\nexport const LEVELS = [\n' + levels.map(l => '  ' + JSON.stringify(l)).join(',\n') + ',\n];\n');
writeFileSync(new URL('../supabase/migrations/005_levels.sql', import.meta.url),
  '-- Fichier généré par tools/gen-levels.mjs\ninsert into game.levels (id, star2, star3) values\n' + levels.map((l, i) => `  (${i + 1}, ${l.stars[0]}, ${l.stars[1]})`).join(',\n') +
  '\non conflict (id) do update set star2 = excluded.star2, star3 = excluded.star3;\n');
