// Boule magique mélangée à un bonbon spécial : chaque cible est d'abord transformée, toutes restent visibles un instant, puis elles partent. Lancer : node tests/boule.e2e.mjs
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { openDb, serve } from '../server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const srv = serve(await openDb()); await new Promise(r => srv.listen(0, r));
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), errs = [];
const ANDROID = 'Mozilla/5.0 (Linux; Android 16; A069P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';
for (const [nom, options] of [['ordinaire', {}], ['android', { userAgent: ANDROID }], ['calme', { reducedMotion: 'reduce' }]]) {
  const p = await (await br.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', ...options })).newPage(); p.on('pageerror', e => errs.push(nom + ' : ' + e.message));
  await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForTimeout(3000);
  for (const genre of ['h', 'w', 'f', 'geant']) {
    const r = await p.evaluate(async genre => {
      const geant = genre === 'geant'; if (geant) genre = 'h'; const { playGame } = await import('./game.js'), dors = ms => new Promise(r => setTimeout(r, ms)); let g;
      playGame({ level: { colors: 5, moves: 40, goals: { collect: { 0: 9999 } }, stars: [1e9, 2e9, 3e9], ...(geant && { giants: [[72, 3, 2, 30]] }) }, seed: 5, title: 'Essai', boosters: true, scene: 'm', onstart: x => (g = window.partie = x) }); while (g.busy) await dors(50); await dors(900);
      const c = g.b.cells, i = 40; c[i].c = 10; c[i].s = null; c[i + 1].s = genre; g.sync(g.b.snapshot()); await dors(400);
      const pv = () => g.giantEls[0]?.lastChild.textContent, clear = g.clear.bind(g), fall = g.fall.bind(g); let fin = 0, chute = null, pvAvant, score; g.clear = s => { const ms = clear(s); fin ||= performance.now() + ms; return ms; }; g.fall = s => { chute ??= Math.round(performance.now() - fin); return fall(s); };
      const timing = g.timing.bind(g), mesure = []; let vus = null;
      g.timing = s => { const t = timing(s), z = s.fx.find(f => f.as); if (z) { const cibles = z.to.map(j => g.en(j)); mesure.push(t.avant, Math.min(...z.to.map(t.when)), z.to.length); setTimeout(() => { vus = cibles.filter(el => el.isConnected && /^p-\d[hvwf]/.test(el.firstChild.className)).length; pvAvant = pv(); score = g.scoreEl.textContent; }, t.avant - 60); } return t; };
      await g.trySwap(i, i + 1); g.tidy(); await dors(100);
      const montres = g.P ? g.P.bonbons.size : g.board.querySelectorAll('.piece:not(.gone)').length, r = { avant: mesure[0], premier: mesure[1], cibles: mesure[2], vus, montres, attendus: g.b.cells.filter(Boolean).length, pixi: !!g.P, chute, score, pv: [pvAvant, pv()] }; g.finish(null); return r;
    }, genre);
    assert.ok(r.cibles > 5 && r.avant > 1000, `${nom} ${genre} : un vrai prélude ${JSON.stringify(r)}`); assert.ok(r.premier >= r.avant, `${nom} ${genre} : rien ne part avant la fin des transformations`);
    assert.equal(r.vus, r.cibles, `${nom} ${genre} : toutes les cibles sont transformées et visibles`); assert.equal(r.montres, r.attendus, `${nom} ${genre} : plateau juste à la fin`); assert.ok(r.chute > -20, `${nom} ${genre} : la chute attend la fin des départs`); assert.equal(r.score, '0', `${nom} ${genre} : le score attend`); if (genre === 'geant') { assert.equal(r.pv[0], '30', 'le géant ne réagit pas pendant les lasers'); assert.ok(+r.pv[1] < 30, 'puis il est touché'); }
    console.log(nom, genre, JSON.stringify(r)); await p.waitForTimeout(300);
  }
}
assert.deepEqual(errs, []); console.log('boule ok'); process.exit(0);
