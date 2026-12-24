// Chapitres à thème : joue de vrais coups et vérifie que l'écran montre exactement l'état du jeu. Lancer : node tests/chapitres.e2e.mjs [dossier-captures]
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { openDb, serve } from '../server.mjs';
import { designed } from '../tools/dessin.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2], srv = serve(await openDb()); await new Promise(r => srv.listen(0, r));
const br = await chromium.launch(), errs = [], seen = new Set();
// Un niveau par bloc nouveau et par chapitre, choisi parmi les niveaux dessinés
const want = []; for (const k of ['treasures', 'giants', 'flies', 'jam', 'belts', 'keys', 'vases', 'timers', 'up', 'eggs', 'balloons', 'bubbles', 'alive']) for (let n = k === 'balloons' ? 301 : k === 'bubbles' ? 401 : k === 'alive' ? 361 : 101 + 190 * want.length; n <= 2000; n++) { const l = designed(n); if (l?.[k] && !want.some(w => w[0] === n)) { want.push([n, l]); break; } }
if (process.env.VOIR) console.log("choix", want.map(w => w[0]).join(" "), Math.round(performance.now()));
const pages = await Promise.all([0, 1, 2, 3].map(async () => { const p = await (await br.newContext({ viewport: { width: 390, height: 780 } })).newPage(); p.on('pageerror', e => errs.push(e.message)); await p.goto(`http://localhost:${srv.address().port}/`); return p; }));
await Promise.all(pages.map(async (p, lane) => {
  for (const [k, [n, l]] of want.entries()) if (k % 4 === lane) {
    await p.evaluate(async ([n, l]) => { const { playGame } = await import('./game.js'), w = await import('./world.js'); playGame({ level: { ...l, moves: 60 }, seed: n, title: 'Niveau ' + n, boosters: true, tier: 1, scene: w.sceneOf(w.chapterOf(n)), onstart: g => (window.partie = g) }); while (window.partie.busy) await new Promise(r => setTimeout(r, 50)); /* écran de chargement */ }, [n, l]);
    if (process.env.VOIR) console.log("ouvert", n, Math.round(performance.now()));
    if (l.keys) { // la dernière clé ouvre toutes les portes
      const left = await p.evaluate(async () => { const g = window.partie, b = g.b; for (let i = 0; i < 99; i++) if (b.cells[i]?.c === 16) { const s = b.hammer(i); await g.run(s); i = -1; if (g.ending) break; } await new Promise(r => setTimeout(r, 1200)); return [g.board.querySelectorAll('.gate').length, b.gates.filter(i => b.hole[i]).length, b.cells.filter(p => p?.c === 16).length]; });
      assert.deepEqual(left, [0, 0, 0], `portes du niveau ${n}`);
    }
    for (let turn = 0; turn < 6; turn++) {
      const r = await p.evaluate(async () => {
        const g = window.partie, b = g.b; if (g.ending || g.dead) return { end: true };
        const best = b.findMoves().map(m => { const c = b.clone(7); c.swap(...m); return [c.score, m]; }).sort((u, v) => v[0] - u[0])[0]?.[1];
        await Promise.race([g.trySwap(...best), new Promise(r => { const t = setInterval(() => { if (g.ending) { clearInterval(t); r(); } }, 50); })]); if (g.ending) return { end: true };
        await new Promise(r => setTimeout(r, 1100)); g.tidy(); await new Promise(r => setTimeout(r, 60));
        const q = s => [...g.board.querySelectorAll(s)], s = g.board.getBoundingClientRect().width / 9, box = g.board.getBoundingClientRect();
        const off = q('.piece').filter(e => { const r = e.getBoundingClientRect(), i = e.dataset.i; return Math.hypot(r.left - box.left - i % 9 * s, r.top - box.top - (i / 9 | 0) * s) > 3; }).length;
        return { off, pieces: [q('.piece:not(.gone)').length, b.cells.filter(Boolean).length], jam: [q('.jam.on').length, b.jam ? b.jam.filter(Boolean).length : 0], giants: [q('.giant').map(e => +e.querySelector('b').textContent).join(), b.giants.filter(g => g.hp > 0).map(g => g.hp).join()],
          gates: [q('.gate').length, b.gates.filter(i => b.hole[i] && !b.wall[i]).length], loot: [q('.loot').length, b.treasures.filter(t => !t.found).length], bees: [q('.bf').length, b.cells.filter(p => p?.b === 1).length], stray: document.querySelectorAll('.flyer, .loot.won, .soon').length, b: b.boom };
      });
      if (process.env.VOIR) console.log(n, turn, JSON.stringify(r), Math.round(performance.now()));
      if (r.end) break; seen.add(n);
      assert.equal(r.off, 0, `bonbons décalés au niveau ${n}`); assert.equal(r.stray, 0, `animation restée au niveau ${n}`);
      for (const k of ['pieces', 'jam', 'giants', 'gates', 'loot', 'bees']) assert.equal(r[k][0], r[k][1], `${k} au niveau ${n}, coup ${turn + 1}`);
      if (turn === 2 && out) await p.screenshot({ path: `${out}/niveau-${n}.jpg`, type: 'jpeg', quality: 85 });
      if (r.b) break;
    }
    await p.evaluate(() => { window.partie.finish(null); });
  }
}));
assert.deepEqual(errs, []); assert.ok(seen.size >= 8, 'niveaux joués ' + seen.size); console.log('chapitres ok', [...seen].join(' ')); process.exit(0);
