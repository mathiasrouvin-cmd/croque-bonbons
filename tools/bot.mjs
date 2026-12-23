import { Board, CHERRY, W, H } from '../public/engine.js';
// Joueur glouton : évalue chaque coup sans voir les vraies pièces à venir.
const value = b => {
  let v = b.score / 3000 - (b.boom ? 50 : 0);
  for (const g of b.goals()) v += 6 * (g.have / g.need);
  if (b.chests.length) v += 6 * b.chests.reduce((a, g) => a + 1 - g.seals.length / 3, 0) / b.chests.length; // chaque cadenas compte
  b.cells.forEach((p, i) => { if (p) { const y = (i / W) | 0; if (p.c === CHERRY) v += (b.level.up ? H - 1 - y : y) * 0.12; else if (p.s) v += 0.15; else if (p.c === 10) v += 0.4; else if (p.c === 17) v += (3 - p.hp) * 0.4; if (p.t) v += Math.min(0, p.t - 4) * 0.5; } });
  return v;
};
export function botMove(b, rand) {
  let best = null, bv = -Infinity;
  for (const m of b.findMoves()) {
    const c = b.clone((rand() * 2 ** 32) >>> 0);
    c.swap(...m);
    const v = value(c) + rand() * 0.05;
    if (v > bv) { bv = v; best = m; }
  }
  return best;
}
