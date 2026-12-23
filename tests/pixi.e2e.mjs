// Android : les bonbons sont dessinés par PixiJS. Joue de vrais coups sur chaque sorte de bloc et vérifie que la toile montre l'état du jeu,
// puis que la partie continue si PixiJS manque ou lâche. Lancer : node tests/pixi.e2e.mjs [dossier-captures]
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { openDb, serve } from '../server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2], srv = serve(await openDb()); await new Promise(r => srv.listen(0, r));
const UA = 'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), errs = [], notes = [], seen = new Set();
const page = async (o = {}) => { const p = await (await br.newContext({ viewport: { width: 390, height: 780 }, userAgent: UA, serviceWorkers: 'block', ...o })).newPage(); p.setDefaultTimeout(30000); p.on('pageerror', e => errs.push(e.message)); p.on('console', c => /dessin (absent|raté)/.test(c.text()) && notes.push(c.text())); return p; };
/** Ouvre le jeu et laisse PixiJS se préparer : sans carte graphique, il lui faut plus que l'écran d'avant partie. */
const aller = async p => { await p.goto(`http://localhost:${srv.address().port}/`); await chauffer(p); };
const chauffer = p => p.evaluate(async () => { const { ouvrirPlateau } = await import('./plateau.js'), { dessinsDuLieu } = await import('./art.js'); await (await ouvrirPlateau())?.preparer(dessinsDuLieu(), 382 / 9); });
/** Ouvre une partie sur le niveau n et attend que les bonbons soient posés. */
const ouvrir = (p, n, seed = 5) => p.evaluate(async ([n, seed]) => {
  const { playGame } = await import('./game.js'), w = await import('./world.js'), { LEVELS } = await import('./levels.js');
  playGame({ level: { ...LEVELS[n - 1], moves: 60 }, seed, title: 'Niveau ' + n, boosters: true, tier: 1, scene: w.sceneOf(w.chapterOf(n)), lose: async () => false, onstart: g => (window.partie = g) });
  while (partie.busy) await new Promise(r => setTimeout(r, 50)); await new Promise(r => setTimeout(r, 1100)); return !!partie.P;
}, [n, seed]);
/** Ce que montre l'écran, face à l'état du jeu. */
const etat = p => p.evaluate(async () => {
  const { pieceClass } = await import('./art.js'), g = partie, b = g.b, l = g.P ? [...g.board.querySelector('.bonbons').bonbons] : [...g.board.querySelectorAll('.piece')], vus = new Map(l.map(x => [+x.dataset.i, x]));
  const s = g.board.clientWidth / 9, place = x => x.boite ? [x.boite.x / s - 1, x.boite.y / s - 1] : [(new DOMMatrix(getComputedStyle(x).transform).e / s), new DOMMatrix(getComputedStyle(x).transform).f / s];
  return { n: [l.length, b.cells.filter(Boolean).length], faux: b.cells.flatMap((c, i) => { if (!c) return []; const x = vus.get(i); if (!x) return ['vide ' + i]; const [u, v] = place(x), k = pieceClass(c); return x.firstChild.className !== k || (c.t != null && +x.firstChild.dataset.t !== c.t) || Math.hypot(u - i % 9, v - (i / 9 | 0)) > .05 ? [`${i} ${x.firstChild.className} pour ${k}`] : []; }), reste: document.querySelectorAll('.flyer,.loot.won').length };
});
const juste = async (p, ou) => { await p.waitForFunction(() => !partie.P || !partie.P.vifs.size, null, { timeout: 20000 }).catch(() => { throw new Error('la toile ne se pose pas, ' + ou); }); const e = await etat(p); assert.deepEqual(e.faux, [], ou); assert.equal(e.n[0], e.n[1], 'bonbons en trop, ' + ou); assert.equal(e.reste, 0, 'animation restée, ' + ou); };
/** Le meilleur coup, joué par le jeu ; f : juste après son départ. */
const coup = (p, special) => p.evaluate(async special => {
  const g = partie, b = g.b; if (g.ending || g.dead) return false;
  if (special) { const m = b.findMoves().find(m => m.every(i => b.cells[i]?.c < 6 && !b.cells[i].k && b.cells[i].t == null)); if (!m) return true; b.cells[m[0]].s = special[0]; b.cells[m[1]].s = special[1]; g.sync(b.snapshot()); await new Promise(r => setTimeout(r, 300)); window.fin = g.trySwap(...m); return true; }
  const m = b.findMoves().map(m => { const c = b.clone(7); c.swap(...m); return [c.score, m]; }).sort((u, v) => v[0] - u[0])[0][1]; window.fin = g.trySwap(...m); return true;
}, special);
const calme = p => p.evaluate(async () => { const g = partie; while (g.busy && !g.ending && !g.dead) await new Promise(r => setTimeout(r, 40)); await new Promise(r => setTimeout(r, 1200)); return !g.ending && !g.dead && !g.b.boom; });

// 1. Chaque sorte de bloc
const niveaux = [2, 10, 13, 23, 43, 63, 83, 101, 103, 121, 141, 161, 181, 201, 221, 241, 301, 401, 501, 561, 621, 681, 761, 841, 921, 1021, 1121];
await Promise.all([0, 1, 2].map(async f => {
  const p = await page(); await aller(p);
  for (const [k, n] of niveaux.entries()) if (k % 3 === f) {
    assert.ok(await ouvrir(p, n), 'PixiJS dessine le niveau ' + n); assert.equal(await p.locator('.board .piece').count(), 0); await juste(p, `niveau ${n}, départ`);
    for (const s of [null, ['w', 'h'], null, ['w', 'w'], ['f', 'v'], null]) { if (!await coup(p, s) || !await calme(p)) break; await juste(p, `niveau ${n}, coup ${s ?? 'simple'}`); seen.add(n); }
    if (out) await p.screenshot({ path: `${out}/pixi-${n}.jpg`, type: 'jpeg', quality: 85 });
    await p.evaluate(() => partie.finish(null)); assert.equal(await p.locator('.bonbons').count(), 0);
  }
  await p.close();
}));
assert.ok(seen.size >= niveaux.length - 3, 'niveaux joués ' + seen.size);

// 2. Au doigt, avec le marteau et le mélange, puis l'écran change de taille
{
  const p = await page({ hasTouch: true }); await aller(p); await ouvrir(p, 23);
  const avant = await p.evaluate(() => partie.b.moves), m = await p.evaluate(() => { const r = partie.board.getBoundingClientRect(), s = r.width / 9; return partie.b.findMoves()[0].map(i => [r.left + (i % 9 + .5) * s, r.top + ((i / 9 | 0) + .5) * s]); });
  await p.mouse.move(...m[0]); await p.mouse.down(); assert.equal(await p.evaluate(() => [...partie.P.bonbons].filter(b => b.classList.contains('sel')).length), 1); await p.mouse.move(...m[1], { steps: 4 }); await p.mouse.up();
  await calme(p); assert.equal(await p.evaluate(() => partie.b.moves), avant - 1); await juste(p, 'au doigt');
  await p.evaluate(async () => { await partie.run(partie.b.shuffle()); }); await calme(p); await juste(p, 'mélange');
  await p.setViewportSize({ width: 820, height: 1180 }); await p.waitForTimeout(1500); await juste(p, 'écran agrandi');
  const [t, c] = await p.evaluate(() => [partie.board.clientWidth, parseFloat(partie.P.toile.style.width)]); assert.ok(Math.abs(c - t / 9 * 10) < 2, `toile ${c} pour un plateau de ${t}`);
  await p.evaluate(() => partie.finish(null)); await ouvrir(p, 23); assert.ok(await p.evaluate(() => [...partie.P.textures.values()].filter(t => t.n !== partie.P.n).length) === 0, 'tablette : tout est peint à la bonne taille avant le premier coup'); await p.close();
}
// 3. La carte graphique lâche en pleine explosion : la partie continue avec l'affichage ordinaire, et PixiJS revient à la partie suivante
{
  const p = await page(); await aller(p); await ouvrir(p, 241); await coup(p, ['w', 'w']); await p.waitForTimeout(700);
  await p.evaluate(() => partie.P.r.gl.getExtension('WEBGL_lose_context').loseContext()); await p.waitForFunction(() => !partie.P); assert.ok(await calme(p)); assert.ok(await p.locator('.board .piece').count() > 40); await juste(p, 'après la panne');
  await coup(p); await calme(p); await juste(p, 'coup après la panne'); await p.evaluate(() => partie.finish(null)); await chauffer(p); assert.ok(await ouvrir(p, 23), 'PixiJS revient'); await juste(p, 'partie suivante'); await p.evaluate(() => partie.finish(null));
  const vide = p.evaluate(async () => { const { ouvrirPlateau } = await import('./plateau.js'), P = await ouvrirPlateau(); await new Promise(r => setTimeout(r, 400)); P.r.gl.getExtension('WEBGL_lose_context').loseContext(); }); assert.equal(await ouvrir(p, 10), false, 'perdue pendant le chargement'); await vide; await juste(p, 'perdue pendant le chargement'); await p.close();
}
// Au repos, rien ne tourne : ni en partie, ni au menu
{
  const p = await page(); await p.addInitScript(() => { window.images = 0; const f = requestAnimationFrame; window.requestAnimationFrame = g => { images++; return f(g); }; }); await aller(p); await ouvrir(p, 23); await p.waitForTimeout(1500);
  const compte = () => p.evaluate(async () => { const n = images; await new Promise(r => setTimeout(r, 1500)); return images - n; }); assert.ok(await compte() < 4, 'images au repos'); await p.evaluate(() => partie.finish(null)); await p.waitForTimeout(4500); assert.ok(await compte() < 4, 'images au menu'); await p.close();
}
// 4. PixiJS introuvable, puis iPhone et ordinateur : affichage ordinaire, et rien n'est téléchargé pour rien
{
  const p = await page(); await p.route('**/pixi.js', r => r.abort()); await aller(p); assert.equal(await ouvrir(p, 23), false); await juste(p, 'sans PixiJS'); await coup(p); await calme(p); await juste(p, 'coup sans PixiJS'); await p.close();
  const q = await page({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/140.0.0.0 Mobile/15E148 Safari/604.1' }), lus = []; q.on('request', r => lus.push(r.url())); await aller(q); assert.equal(await ouvrir(q, 23), false); await coup(q); await calme(q); await juste(q, 'iPhone'); assert.ok(!lus.some(u => /pixi\.js/.test(u)), 'pixi.js inutile sur iPhone'); await q.close();
}
assert.deepEqual(errs, []); assert.deepEqual([...new Set(notes)], []); console.log('pixi ok', seen.size, 'niveaux'); process.exit(0);
