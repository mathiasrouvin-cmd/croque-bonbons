// Mini-tutoriels animés : une petite démo en boucle par nouveauté. C'est le vrai moteur du jeu qui joue, donc la démo dit toujours vrai.
import { Board, W, H, BOMB, CRATE, CHERRY, CHOCO, EGG, VASE, KEY, BALLOON, BUBBLE, HEDGE, NUT, TIN, LAMP, rng } from './engine.js';
import { ICON, boss, goalIcon, pieceClass, giantArt, lootArt, chestArt, trainArt, trackArt, flagArt, henArt } from './art.js';
import { h, ico, modal } from './ui.js';
import { S, save } from './api.js';
import { NEWS, TIPS } from './world.js';

const N = 5, X0 = 2, Y0 = 3; // fenêtre de 5 x 5 cases découpée dans le plateau
const at = k => (Y0 + ((k / N) | 0)) * W + X0 + k % N, back = i => ({ x: i % W - X0, y: ((i / W) | 0) - Y0 });
const MASK = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => (x >= X0 && x < X0 + N && y >= Y0 && y < Y0 + N ? '#' : '.')).join(''));
const BLOCK = { B: BOMB, K: CRATE, C: CHERRY, X: CHOCO, E: EGG, Y: KEY, U: BUBBLE, H: HEDGE, N: NUT, T: TIN, L: LAMP };

/* Une leçon : titre, icône, niveau où elle apparaît, texte, et ses scènes.
   Scène : put { case 0-24: bonbon } (0-4 couleur, puis h/v/w/f spécial, k sucre filé, cN caméléon, tN pétard ; B K C X E = boule, caramel, cerise, chocolat, œuf),
   moves [[de, vers]], jelly [cases], seed choisie par tools/tuto-graines.mjs pour que rien d'autre ne s'aligne par hasard. */
const L3 = { 10: '0', 11: '0', 7: '0' }, GO = [[7, 12]];
export const LESSONS = {
  move: { first: 1, title: 'Aligner 3 bonbons', icon: () => goalIcon('c0'), text: TIPS[1], scenes: [{ put: L3, moves: GO, seed: 5 }] },
  special: { first: 3, title: 'Le bonbon rayé', icon: () => goalIcon('sr'), text: NEWS.special[1], scenes: [{ put: { ...L3, 13: '0' }, moves: GO, make: 1, seed: 2 }, { put: { ...L3, 10: '0h' }, moves: GO, seed: 5 }] },
  wrapped: { first: 7, title: 'Le bonbon explosif', icon: () => goalIcon('sw'), text: TIPS[7], scenes: [{ put: { 10: '0', 11: '0', 17: '0', 22: '0', 13: '0' }, moves: [[13, 12]], make: 1, seed: 1 }, { put: { ...L3, 7: '0w' }, moves: GO, seed: 4 }] },
  jelly: { first: 4, field: 'jelly', title: 'La neige', icon: () => goalIcon('jelly'), text: NEWS.jelly[1], scenes: [{ put: L3, moves: GO, jelly: [10, 11, 12], seed: 5 }] },
  bomb: { first: 5, title: 'La boule magique', icon: () => goalIcon('sb'), text: TIPS[5], scenes: [{ put: { ...L3, 13: '0', 14: '0' }, moves: GO, make: 1, seed: 4 }, { put: { 12: 'B', 13: '1', 0: '1', 4: '1', 8: '1', 20: '1', 24: '1' }, moves: [[12, 13]], seed: 5 }] },
  combo: { first: 6, title: 'Mélanger deux spéciaux', icon: () => ICON.gift, text: TIPS[6], scenes: [{ put: { 12: '0h', 13: '1v' }, moves: [[12, 13]], seed: 1 }, { put: { 12: '0w', 13: '2w' }, moves: [[12, 13]], seed: 4 }] },
  crates: { first: 2, field: 'crates', title: 'Les caramels', icon: () => goalIcon('crates'), text: NEWS.crates[1], scenes: [{ put: { ...L3, 15: 'K', 16: 'K', 17: 'K' }, moves: GO, seed: 3 }] },
  heli: { first: 8, title: 'Le bonbon-hélice', icon: () => goalIcon('sf'), text: TIPS[8], scenes: [{ put: { 11: '0', 16: '0', 17: '0', 13: '0' }, moves: [[13, 12]], make: 1, seed: 3 }, { put: { ...L3, 10: '0f', 4: 'K' }, moves: GO, seed: 4 }] },
  cherries: { first: 10, field: 'cherries', title: 'Les cerises', icon: () => goalIcon('cherries'), text: NEWS.cherries[1], scenes: [{ put: { 17: 'C', 20: '0', 21: '0', 23: '0' }, moves: [[23, 22]], seed: 3 }] },
  choco: { first: 13, field: 'choco', title: 'Le chocolat', icon: () => goalIcon('choco'), text: NEWS.choco[1], scenes: [{ put: { ...L3, 17: 'X' }, moves: GO, seed: 4 }, { put: { 0: '0', 1: '0', 7: '0', 22: 'X' }, moves: [[7, 2]], seed: 5 }] },
  boss: { first: 20, field: 'boss', title: 'Le gardien', icon: () => boss(1), text: NEWS.boss[1], scenes: [{ put: { ...L3, 10: '0h' }, moves: GO, boss: 3, seed: 5 }, { put: { 12: '0h', 13: '1v' }, moves: [[12, 13]], boss: 3, seed: 1 }] },
  cage: { first: 23, field: 'cages', title: 'Le sucre filé', icon: () => goalIcon('cages'), text: NEWS.cage[1], scenes: [{ put: { ...L3, 11: '0k' }, moves: GO, seed: 5 }] },
  eggs: { first: 43, field: 'eggs', title: 'L\'œuf surprise', icon: () => goalIcon('eggs'), text: NEWS.eggs[1], scenes: [{ put: { ...L3, 16: 'E' }, moves: GO, seed: 4 }] },
  cham: { first: 63, field: 'cham', title: 'Le caméléon', icon: null, text: NEWS.cham[1], scenes: [{ put: { 0: '3', 1: '3', 7: '3', 17: '1c2', 15: '2', 16: '2' }, moves: [[7, 2]], seed: 7, chain: true }] },
  up: { first: 83, field: 'up', title: 'Le monde à l\'envers', icon: null, text: NEWS.up[1], scenes: [{ put: L3, moves: GO, up: 1, seed: 12 }] },
  treasures: { first: 101, field: 'treasures', title: 'Les trésors cachés', icon: () => goalIcon('treasures'), text: NEWS.treasures[1], scenes: [{ put: L3, moves: GO, jelly: [10, 11, 12], treasures: [[10, 3, 1]], seed: 5 }] },
  giants: { first: 121, field: 'giants', title: 'Les géants', icon: () => goalIcon('giants'), text: NEWS.giants[1], scenes: [{ put: L3, moves: GO, giants: [[15, 3, 2, 3]], seed: 3 }, { put: { ...L3, 11: '0w' }, moves: GO, giants: [[18, 2, 2, 2]], seed: 4 }] },
  flies: { first: 141, field: 'flies', title: 'Les abeilles', icon: () => goalIcon('flies'), text: NEWS.flies[1], scenes: [{ put: { ...L3, 10: '0b', 23: '1b' }, moves: GO, seed: 5 }] },
  jam: { first: 161, field: 'jam', title: 'La confiture', icon: () => goalIcon('jam'), text: NEWS.jam[1], scenes: [{ put: L3, moves: GO, jam: [10], seed: 5 }] },
  belts: { first: 181, field: 'belts', title: 'Le tapis roulant', icon: () => ICON.belt, text: NEWS.belts[1], scenes: [{ put: L3, moves: GO, belts: [[4, 1]], seed: 5 }] },
  keys: { first: 201, field: 'keys', title: 'Les clés et les portes', icon: () => goalIcon('keys'), text: NEWS.keys[1], scenes: [{ put: { ...L3, 16: 'Y' }, moves: GO, gates: [20, 21, 22, 23, 24], seed: 15 }] },
  vases: { first: 221, field: 'vases', title: 'Les flacons', icon: () => goalIcon('vases'), text: NEWS.vases[1], scenes: [{ put: { ...L3, 16: 'V0', 17: 'V4' }, moves: GO, seed: 4 }] },
  timers: { first: 241, field: 'timers', title: 'Le pétard', icon: () => goalIcon('timers'), text: NEWS.timers[1], scenes: [{ put: { 0: '3', 1: '3', 7: '3', 15: '0', 16: '0t4', 22: '0' }, moves: [[7, 2], [22, 17]], seed: 22 }] },
  balloons: { first: 301, field: 'balloons', title: 'Le ballon', icon: () => goalIcon('balloons'), text: NEWS.balloons[1], scenes: [{ put: { ...L3, 16: 'O3' }, moves: GO, seed: 4 }, { put: { 5: '0', 6: '0', 2: '0', 12: 'O1' }, moves: [[2, 7]], seed: 4, pop: 1 }] },
  alive: { first: 361, field: 'alive', title: 'Les géants vivants', icon: () => ICON.alive, text: NEWS.alive[1], scenes: [{ put: { 0: '0', 1: '0', 7: '0' }, moves: [[7, 2]], giants: [[15, 2, 2, 5, 'm']], seed: 5 }, { put: L3, moves: GO, giants: [[15, 3, 2, 5, 'c']], seed: 3, free: 1 }, { put: L3, moves: GO, giants: [[15, 3, 2, 1, 'd']], seed: 3 }] },
  bubbles: { first: 401, field: 'bubbles', title: 'Les bulles', icon: () => goalIcon('bubbles'), text: NEWS.bubbles[1], scenes: [{ put: { 0: '0', 1: '0', 7: '0', 23: 'U' }, moves: [[7, 2]], bubbles: 1, seed: 5 }, { put: { ...L3, 16: 'U' }, moves: GO, bubbles: 1, seed: 4 }] },
  fogs: { first: 501, field: 'fogs', title: 'La brume', icon: () => ICON.fog, text: NEWS.fogs[1], scenes: [{ put: L3, moves: GO, fogs: [[0, 3, [15, 16, 17, 18, 19, 20, 21, 22, 23, 24]]], seed: 2 }] },
  hedgehogs: { first: 561, field: 'hedgehogs', title: 'Le hérisson', icon: () => ICON.hedgehog, text: NEWS.hedgehogs[1], scenes: [{ put: { 0: '3', 1: '3', 7: '3', 15: '0', 16: '0', 22: '0', 18: 'H1' }, moves: [[7, 2], [22, 17]], seed: 6 }] },
  chests: { first: 621, field: 'chests', title: 'Le coffre', icon: () => goalIcon('chests'), text: NEWS.chests[1], scenes: [{ put: L3, moves: GO, chests: [[15, 2, 2, [0, 2, 4]]], seed: 3 }, { put: L3, moves: GO, chests: [[15, 2, 2, [0]]], seed: 3 }] },
  nuts: { first: 681, field: 'nuts', title: 'La noix', icon: () => ICON.nut, text: NEWS.nuts[1], scenes: [{ put: { 10: '0', 11: '0', 7: '0', 16: 'N', 20: '1', 21: '1', 17: '1' }, moves: [[7, 12], [17, 22]], seed: 5 }] },
  hens: { first: 761, field: 'hens', title: 'La poule', icon: () => ICON.hen, text: NEWS.hens[1], scenes: [{ put: L3, moves: GO, hens: [[15, 2, 2, 1]], golden: 3, seed: 3 }] },
  rails: { first: 841, field: 'rails', title: 'Le petit train', icon: () => goalIcon('rails'), text: NEWS.rails[1], scenes: [{ put: L3, moves: GO, rails: [[15, 16, 17, 18, 19]], seed: 3 }] },
  tins: { first: 921, field: 'tins', title: 'La boîte en fer', icon: () => ICON.tin, text: NEWS.tins[1], scenes: [{ put: { ...L3, 16: 'T' }, moves: GO, seed: 4 }, { put: { ...L3, 10: '0h', 13: 'T' }, moves: GO, seed: 2 }] },
  mirror: { first: 1021, field: 'mirror', title: 'Le miroir', icon: () => ICON.mirror, text: NEWS.mirror[1], scenes: [{ put: { 10: '0', 16: '0', 20: '0', 14: '1', 19: '2', 24: '3' }, moves: [[16, 15]], mirror: 1, seed: 7 }] },
  lamps: { first: 1121, field: 'lamps', title: 'Les lampions', icon: () => ICON.lamp, text: NEWS.lamps[1], scenes: [{ put: { ...L3, 15: 'L', 16: 'L', 17: 'L' }, moves: GO, free: 1, seed: 3 }] },
};

const spread = ks => Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => +ks.some(k => at(k) === y * W + x)).join(''));
const extras = sc => ({ ...(sc.giants && { giants: sc.giants.map(([k, ...r]) => [at(k), ...r]) }), ...(sc.treasures && { treasures: sc.treasures.map(([k, ...r]) => [at(k), ...r]) }), ...(sc.chests && { chests: sc.chests.map(([k, ...r]) => [at(k), ...r]) }), ...(sc.rails && { rails: sc.rails.map(p => p.map(at)) }), ...(sc.mirror && { mirror: 1 }), ...(sc.fogs && { fogs: sc.fogs.map(([c, n, ks]) => [c, n, ks.map(at)]) }), ...(sc.hens && { hens: sc.hens.map(([k, w, t]) => [at(k), w, t]) }), ...(Object.values(sc.put).includes('L') && { lamps: ['0'] }), ...(sc.bubbles && { bubbles: ['0'] }), ...(sc.gates && { gates: spread(sc.gates) }), ...(sc.jam && { jam: spread(sc.jam) }), ...(sc.belts && { belts: sc.belts.map(([y, d]) => [Y0 + y, d]) }) });
/** Met une scène en place sur un vrai plateau. */
export function stageOf(sc, seed = sc.seed) {
  const b = new Board({ colors: 5, moves: 99, goals: sc.golden ? { golden: sc.golden } : {}, mask: MASK, up: sc.up, boss: sc.boss, ...extras(sc) }, seed), r = rng(seed * 7 + 3);
  sc.hens?.forEach((g, n) => (b.hens[n].k = g[3] ?? 3)); b.shuffle = () => {}; // si petit, le plateau n'a pas toujours de coup possible : on ne mélange pas
  for (let k = 0; k < N * N; k++) {
    const m = /^(?:([BKCXEYUNTLH])1?|(\d)([hvwf])?(k)?(?:c(\d))?(?:t(\d))?(b)?|V(\d)|O(\d))$/.exec(sc.put[k] ?? String((r() * 5) | 0)), p = b.piece(m[1] ? BLOCK[m[1]] : m[8] ? VASE : m[9] ? BALLOON : +m[2], m[3] ?? null);
    if (b.hole[at(k)]) continue; if (m[8]) { p.v = +m[8]; p.hp = 1; } if (m[9]) p.hp = +m[9]; if (m[7]) p.b = 1;
    if (m[1] && m[1] !== 'B' && m[1] !== 'C') p.hp = m[1] === 'N' ? 2 : 1; if (m[1] === 'H') p.z = +(sc.put[k] === 'H1');
    if (m[4]) p.k = 1; if (m[5]) p.m = +m[5]; if (m[6]) p.t = +m[6];
    b.cells[at(k)] = p; b.jelly[at(k)] = sc.jelly?.includes(k) ? 1 : 0;
  }
  return b;
}
export const playMove = (b, [a, z]) => b.swap(at(a), at(z));

const calm = matchMediaSafe('(prefers-reduced-motion: reduce)');
function matchMediaSafe(q) { return typeof matchMedia === 'undefined' ? { matches: false } : matchMedia(q); }
const HAND = '<svg viewBox="0 0 60 70"><path d="M22 6c4 0 7 3 7 7v18l16 4c6 1 9 5 8 11l-3 14c-1 5-4 8-9 8H27c-4 0-7-1-9-5L6 45c-2-4 2-8 6-6l3 3V13c0-4 3-7 7-7Z" fill="#fff" stroke="#3a1024" stroke-width="4" stroke-linejoin="round"/></svg>';

/** Joue les scènes en boucle dans `box` jusqu'à ce que la boîte se ferme. */
async function demo(box, lesson) {
  const wait = async ms => { await new Promise(r => setTimeout(r, ms)); if (!box.isConnected || !box.closest('dialog')?.open) throw demo; };
  const glide = calm.matches ? 0 : 1;
  const spot = i => { const { x, y } = back(i); return `translate(${x * 100}%,${y * 100}%)`; };
  try {
    for (;;) for (const sc of lesson.scenes) {
      const b = stageOf(sc), els = new Map(), pad = h('.dpad'), grid = [];
      for (let k = 0; k < N * N; k++) { const st = `--x:${k % N};--y:${(k / N) | 0}`; pad.append(h('.cell', { style: st })); grid[k] = h('.jelly' + (b.jelly[at(k)] ? '.j1' : ''), { style: st }); }
      const tile = (cls, i, w = 1, t = 1, html = '') => { const { x, y } = back(i), el = h(cls, { style: `--x:${x};--y:${y};--w:${w};--h:${t}`, html }); pad.append(el); return el; };
      for (const [y, d] of sc.belts ?? []) for (let x = 0; x < N; x++) tile('.belt' + (d < 0 ? '.left' : ''), at(y * N + x)), x || pad.append(h('.rail' + (d < 0 ? '.left' : ''), { style: `--y:${y};--n:${N}` }));
      const loot = b.treasures.map((t, n) => tile('.loot', t.i, t.w, t.h, lootArt(n, t.w, t.h))); const ourlets = grid.map((e, k) => b.jelly[at(k)] ? tile('.ourlet', at(k)) : null); pad.append(...grid);
      const jam = sc.jam && grid.map((_, k) => tile('.jam' + (b.jam[at(k)] ? '.on' : ''), at(k))), gates = b.gates.map(i => tile('.gate', i)), big = g => { const el = tile('.giant', g.i, g.w, g.h, giantArt('m', g.w, g.h, 0, g.power)); el.append(h('b', {}, g.hp)); return el; }, giants = b.giants.filter((_, n) => n < (sc.giants?.length ?? 0)).map(big);
      const track = b.trains.map(t => { t.path.forEach((i, k) => { const d = j => j == null ? null : [j % W - i % W, ((j / W) | 0) - ((i / W) | 0)]; pad.insertBefore(tile('.track', i, 1, 1, trackArt(d(t.path[k - 1]), d(t.path[k + 1]))), grid[0]); }); tile('.depot', t.path.at(-1), 1, 1, flagArt()); const el = tile('.train', t.path[0], 1, 1, trainArt()); el.style.transform = spot(t.path[0]); return el; }), chests = b.chests.map(g => tile('.coffre', g.i, g.w, g.h, chestArt(g.seals)));
      const hens = b.hens.map(g => tile('.hen', g.i, g.w, g.h, henArt(g.k))), fogs = b.fogs.map(f => { const xs = f.cells.map(i => back(i).x), ys = f.cells.map(i => back(i).y), x = Math.min(...xs), y = Math.min(...ys), els = f.cells.map(i => tile('.fog', i)), lab = h('.foglab', { style: `--x:${x};--y:${y};--w:${Math.max(...xs) - x + 1};--h:${Math.max(...ys) - y + 1}` }, h('span', {}, ico(goalIcon('c' + f.c)), h('b', {}, f.n))); pad.append(lab); return { els, lab }; });
      if (sc.mirror) pad.append(h('.mirror'));
      const life = sc.boss ? h('i') : null, hand = h('.hand', { html: HAND });
      const skin = (el, p) => { const i = el.firstChild; i.className = pieceClass(p); if (p.t != null || p.o) i.dataset.t = p.o ? p.o : p.t; };
      const spawn = (p, i, from) => { const el = h('.piece', {}, h('i')); skin(el, p); el.style.transform = spot(from ?? i); els.set(p.id, el); pad.insertBefore(el, hand.parentNode ? hand : null); return el; };
      const place = (el, i, ms, easing = 'ease-in-out') => { const to = spot(i), was = el.style.transform; if (was === to) return; el.style.transform = to; if (glide) el.animate([{ transform: was }, { transform: to }], { duration: ms, easing }); };
      b.cells.forEach((p, i) => p && spawn(p, i)); pad.append(hand);
      box.replaceChildren(...(sc.boss ? [h('.guard', {}, ico(boss(1)), h('.life', {}, life))] : []), pad);
      const fx = (cls, i, more = '') => { const el = h('.' + cls, { style: `--x:${back(i).x};--y:${back(i).y};${more}` }); pad.append(el); setTimeout(() => el.remove(), 700); };
      hand.style.opacity = 0; await wait(900);
      for (const mv of sc.moves) {
        // La main montre le geste, lentement
        hand.style.transform = spot(at(mv[0])); hand.style.opacity = 1; const el = els.get(b.cells[at(mv[0])].id); el.classList.add('hinted');
        await wait(800); el.style.zIndex = 2; const steps = playMove(b, mv);
        for (const s of steps) {
          if (s.type === 'swap') { place(hand, at(mv[1]), 650); s.cells.forEach((p, i) => p && place(els.get(p.id), i, 650)); await wait(750); hand.style.opacity = 0; el.classList.remove('hinted'); continue; }
          if (s.type === 'clear') {
            for (const f of s.fx ?? []) {
              if (f.t === 'h' || f.t === 'v') fx('dray.' + f.t, f.i); else if (f.t === 'w' && f.r) fx('dboom', f.i, `--r:${f.r}`);
              else if (f.t === 'z') f.to.forEach(j => fx('dboom', j, '--r:0'));
              else if (f.t === 'f' && f.to >= 0) { const g = h('.piece.dfly', {}, h('i.p-0f')); pad.append(g); g.style.transform = spot(f.i); place(g, f.to, 700); await wait(700); g.remove(); fx('dboom', f.to, '--r:0'); }
            }
            const live = new Set(s.cells.filter(Boolean).map(p => p.id));
            for (const [id, e] of els) if (!live.has(id)) { els.delete(id); if (glide) e.firstChild.animate([{ transform: 'none' }, { transform: 'scale(1.25)', offset: 0.35 }, { transform: 'scale(0)', opacity: 0 }], { duration: 420, fill: 'forwards' }); setTimeout(() => e.remove(), glide * 420); }
            s.cells.forEach((p, i) => { if (!p) return; const old = els.get(p.id); if (old) { place(old, i, 500); return skin(old, p); } const e = spawn(p, i); if (glide) e.firstChild.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.35)', offset: 0.6 }, { transform: 'none' }], { duration: 520 }); });
            grid.forEach((e, k) => (e.className = 'jelly' + (s.jelly[at(k)] ? ' j1' : ''))); ourlets.forEach((e, k) => e?.classList.toggle('parti', !s.jelly[at(k)])); jam?.forEach((e, k) => e.classList.toggle('on', !!s.jam[at(k)])); s.giants?.forEach((g, n) => { if (!giants[n]) return void (giants[n] = big({ ...b.giants[n], i: g.i, hp: g.hp })); giants[n].lastChild.textContent = g.hp; if (glide) giants[n].animate([{ scale: 1 }, { scale: 1.12 }, { scale: 1 }], 300); if (!g.hp) setTimeout(() => giants[n].remove(), 260); }); if (s.open) gates.forEach(e => e.remove()); s.found?.forEach(n => { pad.append(loot[n]); if (glide) loot[n].animate([{ scale: 1 }, { scale: 1.3, offset: 0.5 }, { scale: 1.15 }], { duration: 700, fill: 'forwards' }); });
            s.hens?.forEach((k, n) => (hens[n].innerHTML = henArt(k))); s.fogs?.forEach((v, n) => { const f = fogs[n]; if (!f) return; f.lab.querySelector('b').textContent = v; if (v) return; fogs[n] = null; f.lab.remove(); f.els.forEach(e => { if (glide) e.animate([{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 -60%' }], { duration: 500, fill: 'forwards' }); setTimeout(() => e.remove(), glide * 500); }); });
            s.trains?.forEach((k, n) => place(track[n], b.trains[n].path[k], 500)); s.chests?.forEach((seals, n) => { if (!chests[n]) return; if (seals.length) chests[n].innerHTML = chestArt(seals); else { const el = chests[n]; chests[n] = null; if (glide) el.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: 1.3 }], { duration: 380, fill: 'forwards' }); setTimeout(() => el.remove(), 380); } });
            if (life) life.style.transform = `scaleX(${b.bossHp / sc.boss})`;
            await wait(620); continue;
          }
          const rise = {}, dir = sc.up ? 1 : -1;
          if (s.type === 'fall') s.cells.forEach((p, i) => { if (p && !els.has(p.id)) (rise[i % W] ??= []).push(i); });
          s.cells.forEach((p, i) => {
            if (!p) return; let e = els.get(p.id);
            if (!e) { e = spawn(p, i, i + dir * W * rise[i % W].length); if (glide) e.animate([{ opacity: 0 }, { opacity: 1 }], 200); }
            if (s.type === 'belt' && Math.abs(s.cells.indexOf(p) % W - +e.dataset.x) > 1) e.style.transform = spot(i % W === X0 ? i - 1 : i + 1); e.dataset.x = i % W;
            const was = e.firstChild.className, old = e.firstChild.dataset.t; skin(e, p); place(e, i, 420, 'ease-in');
            if (glide && (was !== e.firstChild.className || old !== e.firstChild.dataset.t)) e.firstChild.animate([{ transform: 'scale(.5) rotate(-20deg)' }, { transform: 'scale(1.35)', offset: 0.6 }, { transform: 'none' }], { duration: 600 });
          });
          if (s.type === 'walk') s.giants.forEach((g, n) => { const el = giants[n], from = +el.style.getPropertyValue('--x'), to = back(g.i).x; el.style.setProperty('--x', to); if (glide) el.animate([{ translate: `calc(var(--s)*${from - to}) 0` }, { translate: '0 0' }], { duration: 500, easing: 'ease-in-out' }); });
          await wait(s.type === 'fall' ? 520 : 1000);
        }
        await wait(700);
      }
      await wait(1000);
    }
  } catch (e) { if (e !== demo) throw e; } // boîte fermée : la démo s'arrête
}

/** Affiche une leçon ; se résout quand le joueur a compris. */
export function showLesson(k, fresh) {
  const l = LESSONS[k], box = h('.demo', { role: 'img', 'aria-label': 'Démonstration animée' });
  (S.tutos ??= {})[k] = 1; save();
  const done = modal(l.title, h('.lesson', {}, fresh ? h('p.badge.new', {}, 'Nouveau') : null, box, h('p', {}, l.text)), [{ label: 'J\'ai compris', value: true }]);
  demo(box, l); return done;
}
const inLevel = (k, n, L) => (LESSONS[k].field ? !!(L[LESSONS[k].field] || L.goals[LESSONS[k].field]) : LESSONS[k].first === n);
/** Leçons utiles pour ce niveau, la plus récente d'abord. */
export const lessonsFor = (n, L) => Object.keys(LESSONS).filter(k => LESSONS[k].first <= n && inLevel(k, n, L)).sort((a, b) => LESSONS[b].first - LESSONS[a].first);
/** Leçon à montrer d'office avant le niveau : jamais vue, et découverte il y a moins de 10 niveaux (les habitués ne revoient pas tout). */
export const freshLesson = (n, L, best) => lessonsFor(n, L).find(k => !S.tutos?.[k] && LESSONS[k].first >= best - 9);

/** Toutes les explications déjà rencontrées, à revoir quand on veut. */
export async function lessonList(best) {
  for (;;) {
    let pick; const list = Object.entries(LESSONS).filter(([, l]) => l.first <= best);
    await new Promise(done => { modal('Comment jouer', h('.lessons', {}, list.map(([k, l]) => h('button', { onclick: () => { pick = k; done(); } }, l.icon ? ico(l.icon()) : h('span.ico.piece', {}, h('i' + (k === 'cham' ? '.p-0.cm.m1' : '.p-3'))), h('span', {}, l.title)))), []).then(done); });
    if (!pick) return; await showLesson(pick);
  }
}
