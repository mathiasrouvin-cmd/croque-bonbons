// Cherche, pour chaque scène de public/tuto.js, une graine où seul l'alignement voulu se produit. Lancer : node tools/tuto-graines.mjs
import { LESSONS, stageOf, playMove } from '../public/tuto.js';
export function check(sc, seed) {
  const b = stageOf(sc, seed); if (b.groups().length) return false;
  const plain = !Object.values(sc.put).some(t => /[hvwfB]/.test(t)), born = () => Object.values(b.made).reduce((x, y) => x + y); let first = true;
  for (const m of sc.moves) {
    const steps = playMove(b, m); if (!steps) return false;
    const clears = steps.filter(s => s.type === 'clear' && !s.cherry).length;
    if (clears !== (sc.chain || sc.pop ? 2 : 1)) return false;
    if (plain && !sc.make && !sc.pop && steps.some(s => s.removed > (sc.mirror ? 6 : 3))) return false; // rien de plus que les 3 bonbons montrés
    if (first && sc.chain && steps.findIndex(s => s.type === 'flip') > steps.findLastIndex(s => s.type === 'clear')) return false; first = false;
  }
  if (sc.free || sc.chests?.some(g => g[3].length === 1)) return true; // un coffre ouvert offre deux bonbons spéciaux
  return born() === (sc.make ?? 0) + (Object.values(sc.put).includes('E') ? 1 : 0);
}
if (process.argv[1]?.endsWith('tuto-graines.mjs')) for (const [k, l] of Object.entries(LESSONS)) console.log(k, l.scenes.map(sc => { for (let s = 1; s < 60000; s++) if (check(sc, s)) return s; return 'AUCUNE'; }).join(' '));
