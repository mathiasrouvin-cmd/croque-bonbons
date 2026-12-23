// Image d'un chapitre : son emblème, ses caisses, un géant, et ses 20 plateaux. node tools/chapitres/apercu.mjs <chapitre> <image.png>
import { createRequire } from 'node:module';
import { compile } from '../dessin.mjs';
import { PER } from '../../public/world.js';
import { Board, W, H } from '../../public/engine.js';
const { chromium } = createRequire(import.meta.url)('playwright'), c = +process.argv[2], out = process.argv[3] ?? 'apercu.png', { readFileSync } = await import('node:fs');
const { default: list, habillage: b } = await import(`./c${String(c).padStart(2, '0')}.mjs`), INK = 'stroke="#3a1024" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"', L = list.map(compile);
const boards = L.map((l, k) => ({ l, nom: list[k].nom, start: new Board(l, (c - 1) * PER + k + 1) }));
const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1500, height: 1560 } });
const { createServer } = await import('node:http'), root = new URL('../../public/', import.meta.url), srv = createServer((q, r) => { try { const f = q.url === '/' ? null : readFileSync(new URL('.' + q.url.split('?')[0], root)); r.setHeader('content-type', q.url === '/' ? 'text/html' : q.url.endsWith('.js') ? 'text/javascript' : q.url.endsWith('.css') ? 'text/css' : 'application/octet-stream'); r.end(f ?? '<!doctype html><link rel=stylesheet href=style.css><body>'); } catch { r.statusCode = 404; r.end(); } });
await new Promise(r => srv.listen(0, r)); p.on('pageerror', e => console.log('erreur', e.message)); await p.goto(`http://localhost:${srv.address().port}/`);
await p.evaluate(async ({ boards, b, INK, c, W, H }) => {
  const A = await import('./art.js'), h = (cls, st, html = '') => { const e = document.createElement('div'); e.className = cls; e.style.cssText = st; e.innerHTML = html; return e; };
  const K = 'c' + c, k = b.couleurs; A.PLACES[K] = [k.cadre, k.ombre, k.panneau, K, k.ciel, k.ciel2, k.sol, k.contour]; A.EMBLEM[K] = b.embleme.replaceAll('INK', INK); A.installPieces(); A.setPlace(K);
  document.body.style.cssText = `margin:0;padding:10px;width:1480px;height:auto;overflow:visible;display:block;background:linear-gradient(${k.ciel},${k.ciel2} 82%,${k.sol})`; const S = 26;
  const top = h('', 'display:flex;gap:14px;align-items:end;height:130px'); for (const [s, x] of [[A.emblemOf(K), 120], [A.emblemOf(K), 26], [A.giantArt(K, 2, 2, 0), 120], [A.giantArt(K, 2, 2, 1, 'm'), 120], [A.giantArt(K, 3, 2, 0, 'c'), 170]]) top.append(h('', `width:${x}px`, s)); for (const n of [1, 2, 3]) top.append(Object.assign(h('piece', 'position:relative;width:60px;height:60px;transform:none'), { innerHTML: `<i class="p-11-${n}${K}"></i>` })); document.body.append(top);
  const all = h('', 'display:grid;grid-template-columns:repeat(5,1fr);gap:12px 20px'); document.body.append(all);
  for (const { l, nom, start } of boards) {
    const g = h('', `position:relative;width:${W * S}px;height:${H * S}px;--s:${S}px`), at = (cls, i, w = 1, t = 1, html = '') => g.append(h(cls, `--x:${i % W};--y:${(i / W) | 0};--w:${w};--h:${t}`, html)); const d = (i, j) => (j == null ? null : [j % W - i % W, ((j / W) | 0) - ((i / W) | 0)]);
    for (let i = 0; i < W * H; i++) if (!start.wall[i]) { at('rim', i); g.lastChild.style.background = k.contour; } for (let i = 0; i < W * H; i++) if (!start.wall[i]) { at('cell', i); if (start.jelly[i]) at('jelly j' + start.jelly[i], i); }
    for (const [y, q] of l.belts ?? []) for (let x = 0; x < W; x++) at('belt' + (q < 0 ? ' left' : ''), y * W + x); start.treasures.forEach((t, n) => at('loot', t.i, t.w, t.h, A.lootArt(n, t.w, t.h))); for (const t of start.trains) t.path.forEach((i, n) => at('track', i, 1, 1, A.trackArt(d(i, t.path[n - 1]), d(i, t.path[n + 1]))));
    start.cells.forEach((q, i) => { if (!q) return; const e = h('piece', `position:absolute;left:0;top:0;width:${S}px;height:${S}px;transform:translate(${i % W * S}px,${(i / W | 0) * S}px)`, `<i class="${A.pieceClass(q)}"></i>`); g.append(e); });
    start.jam?.forEach((v, i) => v && at('jam on', i)); start.gates.forEach(i => at('gate', i)); start.giants.forEach(x => at('giant', x.i, x.w, x.h, A.giantArt(K, x.w, x.h, 0, x.power) + `<b>${x.hp}</b>`)); start.chests.forEach(x => at('coffre', x.i, 2, 2, A.chestArt(x.seals))); start.trains.forEach(t => { at('train', t.path[0], 1, 1, A.trainArt()); at('depot', t.path.at(-1), 1, 1, A.flagArt()); }); if (l.mirror) g.append(h('mirror', ''));
    const box = h('', 'font:700 14px Nunito,sans-serif;color:#3a1024', `<p style="margin:0 0 4px">${(all.children.length + 1)}. ${nom}</p>`); box.append(g); all.append(box);
  }
}, { boards: boards.map(({ l, nom, start: s }) => ({ l, nom, start: { wall: s.wall, jelly: s.jelly, cells: s.cells, treasures: s.treasures, trains: s.trains, jam: s.jam, gates: s.gates, giants: s.giants, chests: s.chests } })), b, INK, c, W, H });
await p.waitForTimeout(300); await p.screenshot({ path: out, fullPage: true }); await br.close(); srv.close(); console.log('image :', out); process.exit(0);
