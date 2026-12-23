import { designed } from '../../tools/dessin.mjs';
for (let n = 101; n <= 2000; n++) { let L; try { L = designed(n); } catch (e) { console.log(n, e.message); continue; } if (!L?.giants) continue;
  for (const [p, w, h] of L.giants) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const Y = (p / 9 | 0) + y, X = p % 9 + x;
    for (const k of ['crates','choco','eggs','keys','gates','vases','cages','flies','cham','timers']) if (+(L[k]?.[Y]?.[X] ?? 0)) console.log(n, 'géant sur', k, X, Y); if (L.mask && L.mask[Y][X] === '.') console.log(n, 'géant sur trou'); } }
