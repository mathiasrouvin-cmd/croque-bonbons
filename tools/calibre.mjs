// Mesure de la difficulté et réglage des étoiles, communs au générateur et à l'atelier.
import { Board, rng } from '../public/engine.js';
import { PER, NEWS, hardOf } from '../public/world.js';
import { botMove } from './bot.mjs';
export const GAMES = 36;
export const newAt = Object.fromEntries(Object.entries(NEWS).map(([k, [n]]) => [n, k]));
export const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
export function play(L, seed, cap) {
  const b = new Board({ ...L, moves: cap }, seed), r = rng(seed ^ 0xabcdef);
  let m = 0;
  while (b.moves > 0 && !b.won() && !b.boom) { b.swap(...botMove(b, r)); m++; }
  return { b, m, won: b.won() };
}
/** Réussite visée du robot : très facile au début, puis de plus en plus dur jusqu'au bout. Pics sur les niveaux difficiles, repos juste après.
    Relevé sur les 100 premiers niveaux d'un grand match-3 : 97 % jusqu'au 20, 75 % ensuite, 58 % vers le 100. On suit cette pente, puis on continue. */
export const CURVE = [[1, 0.98], [8, 0.96], [20, 0.86], [40, 0.74], [70, 0.64], [100, 0.58], [300, 0.5], [800, 0.44], [2000, 0.36]];
export const target = n => {
  const p = n % PER, k = CURVE.findIndex(([a]) => a >= n), [b, y] = CURVE[k], [a, x] = CURVE[k - 1] ?? [0, y], base = x + (y - x) * (n - a) / (b - a);
  return Math.max(0.2, Math.min(0.98, base - [0, 0.12, 0.22, 0.1][hardOf(n)] + (p === 8 || p === 14 || p === 18 || p === 1 ? 0.15 : 0) + (newAt[n] ? 0.25 : newAt[n - 1] ? 0.1 : 0)));
};
/** Nombre de coups qui donne la réussite visée, sur beaucoup de parties : 3 coups d'écart au plus avec le dessin, jamais moins de 14. */
export function tune(L, n, games = 200) {
  const cap = Math.min(36, L.moves + 3), low = Math.max(14, L.moves - 3), want = target(n), m = Array.from({ length: games }, (_, k) => { const g = play(L, n * 7000 + k, cap); return g.won ? g.m : 99; });
  const rate = c => m.filter(x => x <= c).length / games; let best = low;
  for (let c = low; c <= cap; c++) if (Math.abs(rate(c) - want) < Math.abs(rate(best) - want)) best = c;
  L.moves = best; return +(rate(best) - want).toFixed(3);
}
/** Parties gagnées : score à la victoire, score après le feu d'artifice sans prime, coups restants. */
export function trial(L, n, games = GAMES) {
  const wins = [];
  for (let k = 0; k < games; k++) { const g = play({ ...L, stars: [1, 1, 0] }, n * 5000 + k, L.moves); if (g.won) { const w = [g.b.score, 0, g.b.moves]; g.b.finale(); w[1] = g.b.score; wins.push(w); } }
  return wins;
}
export const total = (L, w) => w[1] + w[2] * L.stars[2];
/** 3 étoiles : victoire rapide, ou riche en combos ; environ 45 % des victoires du robot (plus sur les niveaux très faciles).
    Économiser `need` coups, au plus 60 % des coups, suffit à lui seul. */
export function starsOf(L, wins) {
  const need = Math.max(2, Math.min(Math.floor(L.moves * 0.6), Math.max(Math.ceil(L.moves / 4), q(wins.map(w => w[2]), 0.8))));
  const limit = wins.map(w => (w[2] >= need ? Infinity : w[1] / (1 - w[2] / need))); // plus haut seuil que cette partie atteindrait
  const s3 = Math.max(2000, Math.round(Math.min(q(limit, 0.55), q(wins.map(w => w[0]), 0.95) * 1.25) / 500) * 500);
  L.stars = [0, s3, Math.ceil(s3 / need / 50) * 50];
  const s2 = Math.min(0.7 * s3, Math.max(0.4 * s3, q(wins.map(w => total(L, w)), 0.2)));
  return [Math.round(s2 / 500) * 500, s3, L.stars[2]];
}
export const share = (L, wins) => ({ prime: L.stars[2], e2: +(wins.filter(w => total(L, w) >= L.stars[0]).length / wins.length).toFixed(2), e3: +(wins.filter(w => total(L, w) >= L.stars[1]).length / wins.length).toFixed(2), max: Math.max(...wins.map(w => total(L, w))) });
