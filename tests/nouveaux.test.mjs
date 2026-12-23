// Brume, hérisson, noix, poule, boîte en fer, lampions.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Board, rng, W, H, HEDGE, NUT, TIN, LAMP, GOLD, CRATE, BOMB } from '../public/engine.js';
import { encode, decode } from '../public/world.js';
import { compile } from '../tools/dessin.mjs';
import { LESSONS, stageOf, playMove } from '../public/tuto.js';
const grid = (...on) => Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => on.find(o => (o[0] ?? o) === y * W + x)?.[1] ?? (on.includes(y * W + x) ? 1 : 0)).join(''));
function setup(level, over = [[0, 5], [1, 5], [11, 5]]) {
  const b = new Board({ colors: 5, moves: 30, ...level }, 3), keep = b.cells.map(p => (p && p.c > 9 ? p : null));
  b.cells = b.cells.map((_, i) => (b.hole[i] ? null : keep[i] ?? b.piece((i % W + ((i / W) | 0) * 2) % 5)));
  for (const [i, c, s] of over) if (!b.hole[i]) b.cells[i] = { id: b.nextId++, c, s: s ?? null };
  b.goals(); return b;
}
const goal = (b, k) => b.goals().find(g => g.k === k), clear = s => s.find(x => x.type === 'clear');

test('brume : cache ce qu\'elle couvre, compte la couleur, se lève et révèle', () => {
  let b = setup({ fogs: [[5, 3, [90, 91, 92, 93]]], crates: grid([90, 2], 91), goals: { crates: true } });
  assert.ok(b.hole[90] && !b.cells[90]); assert.equal(goal(b, 'crates').need, 2, 'les caisses cachées comptent'); assert.ok(!b.won());
  const s = clear(b.swap(11, 2)); assert.deepEqual(s.fogs, [0]); assert.equal(s.cells[90].c, CRATE); assert.equal(s.cells[90].hp, 2); assert.ok(!b.hole[93] && b.cells[93]);
  b = setup({ fogs: [[4, 9, [90, 91, 92, 93]]], goals: { collect: { 5: 60 } } }); const c = b.clone(1); b.collected[4] = 0; assert.ok(clear(b.swap(11, 2)).fogs[0] > 0); assert.ok(!c.fogs[0].up);
});
test('hérisson : endormi rien ne le touche, réveillé un alignement suffit, il alterne', () => {
  let b = setup({ hedgehogs: grid([9, 2]), goals: { hedgehogs: true } }); assert.equal(b.cells[9].z, 1); let s = b.swap(11, 2); assert.equal(clear(s).cells[9].c, HEDGE); assert.equal(b.cells.find(p => p?.c === HEDGE).z, 0);
  b.destroy(new Set([b.cells.findIndex(p => p?.c === HEDGE)]), [], 1, [], []); assert.ok(b.won());
  b = setup({ hedgehogs: grid(9), goals: { hedgehogs: true } }); b.swap(11, 2); assert.ok(b.won());
  b = setup({ hedgehogs: grid([9, 2]), goals: { hedgehogs: true } }); b.destroy(new Set([9]), [], 1, [], []); assert.ok(!b.won(), 'même un spécial'); b.hammer(9); assert.ok(b.won(), 'le marteau, si');
});
test('noix : s\'ouvre deux coups, puis se referme ; croquée si on insiste', () => {
  const b = setup({ nuts: grid(9), goals: { nuts: true } }), nut = () => b.cells.find(p => p?.c === NUT); b.destroy(new Set([9]), [], 1, [], []); assert.deepEqual([nut().hp, nut().o], [1, 3]);
  b.doze([]); assert.equal(nut().o, 2); b.doze([]); assert.equal(nut().hp, 1); b.doze([]); assert.deepEqual([nut().hp, nut().o], [2, 0]);
  b.destroy(new Set([9]), [], 1, [], []); b.destroy(new Set([9]), [], 1, [], []); assert.ok(b.won());
});
test('poule : pond 3 œufs dorés tous les 3 coups, jamais plus que demandé', () => {
  const b = setup({ hens: [[9, 2, 2]], goals: { golden: 3 } }), eggs = () => b.cells.filter(p => p?.c === GOLD).length; assert.ok(b.hole[19]);
  let s = clear(b.swap(11, 2)); assert.equal(s.hens[0], 2); b.destroy(new Set([9]), [], 1, [], []); assert.equal(eggs(), 3); assert.ok(!b.laying()); b.destroy(new Set([9, 10]), [], 1, [], []); assert.equal(eggs(), 3);
  b.cells.forEach((p, i) => { if (p?.c === GOLD) b.destroy(new Set([i]), [], 1, [], []); }); assert.ok(b.won());
});
test('boîte en fer : un alignement n\'y fait rien, un bonbon spécial l\'ouvre', () => {
  const b = setup({ tins: grid([9, 2]), goals: { tins: true } }); assert.equal(clear(b.swap(11, 2)).cells[9].hp, 2); const at = b.cells.findIndex(p => p?.c === TIN); b.destroy(new Set([at]), [], 1, [], []); assert.equal(b.cells[at].hp, 1); b.destroy(new Set([at]), [], 1, [], []); assert.ok(b.won());
});
test('lampions : restent allumés, s\'envolent tous ensemble', () => {
  const b = setup({ lamps: grid(9, 98), goals: { lamps: true } }); let s = clear(b.swap(11, 2)); assert.equal(s.cells[9].on, 1); assert.equal(goal(b, 'lamps').have, 1);
  b.destroy(new Set([98]), [], 1, [], []); assert.ok(b.won()); assert.ok(!b.cells.some(p => p?.c === LAMP)); assert.ok(b.cells.filter(p => p?.s).length >= 2);
});
test('boosts de départ', () => { const b = new Board({ colors: 5, moves: 20, goals: {}, start: ['h', 'w', 'b'] }, 4); assert.equal(b.cells.filter(p => p.s).length, 2); assert.equal(b.cells.filter(p => p.c === BOMB).length, 1); });
test('dessin et format compact', () => {
  const plan = Array(11).fill('_________'); plan[10] = 'hHNTILL__'; const zone = Array(11).fill('.........'); zone[0] = zone[1] = '111...222';
  const L = compile({ plan, couleurs: 5, coups: 20, buts: { hedgehogs: true, golden: 6 }, brume: { zone, compte: [[0, 20], [3, 15]] }, poules: [[3, 4]] });
  assert.deepEqual(L.fogs[1], [3, 15, [6, 7, 8, 15, 16, 17]]); assert.deepEqual(L.hens, [[39, 2, 2]]); L.stars = [1, 2, 3]; const D = decode(JSON.parse(JSON.stringify(encode(L)))); for (const k of ['hedgehogs', 'nuts', 'tins', 'lamps', 'fogs', 'hens']) assert.deepEqual(D[k], L[k], k);
});
test('parties au hasard avec tout à la fois : ni blocage, ni case vide, ni pièce en double', () => {
  for (let n = 0; n < 80; n++) {
    const b = new Board({ colors: n % 2 ? 4 : 5, moves: 25, stars: [1, 2, 50], up: n % 5 ? 0 : 1, hedgehogs: grid([90, 1], [98, 2]), nuts: grid(91, 97), tins: grid([92, 2], 96), lamps: grid(81, 89, 82), crates: grid([0, 2], [1, 1]), choco: grid(72), fogs: [[0, 12, [0, 1, 2, 9, 10, 11]], [2, 20, [82, 73, 74]]], hens: [[39, 2, 2]], keys: grid(9), gates: grid(6, 7, 8), belts: n % 3 ? undefined : [[7, 1]],
      goals: { golden: 9, hedgehogs: true, nuts: true, tins: true, lamps: true, keys: true } }, n), r = rng(n), full = () => b.cells.every((p, i) => !!p === !b.hole[i]) && new Set(b.cells.filter(Boolean).map(p => p.id)).size === b.cells.filter(Boolean).length;
    assert.ok(full()); while (b.moves && !b.won()) { const m = b.findMoves(); assert.ok(m.length); const c = b.clone(5), was = JSON.stringify([b.fogs, b.hens, b.cells]); c.swap(...m[0]); assert.equal(JSON.stringify([b.fogs, b.hens, b.cells]), was); b.swap(...m[(r() * m.length) | 0]); assert.ok(full(), 'partie ' + n); }
    b.finale(); assert.ok(full());
  }
});
test('leçons : la démo montre ce que dit le texte', () => {
  const end = (k, n = 0) => { const sc = LESSONS[k].scenes[n], b = stageOf(sc); return [b, sc.moves.flatMap(m => playMove(b, m))]; };
  assert.ok(end('fogs')[0].fogs[0].up); assert.ok(!end('hedgehogs')[0].cells.some(p => p?.c === HEDGE)); assert.ok(!end('nuts')[0].cells.some(p => p?.c === NUT)); assert.ok(end('hens')[1].some(s => s.laid?.length === 3));
  assert.ok(end('tins')[0].cells.some(p => p?.c === TIN)); assert.ok(!end('tins', 1)[0].cells.some(p => p?.c === TIN)); assert.ok(!end('lamps')[0].cells.some(p => p?.c === LAMP));
});
