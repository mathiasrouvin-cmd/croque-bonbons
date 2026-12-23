// Blocs inédits : ballon, bulle, coffre, train, miroir.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Board, rng, W, H, BALLOON, BUBBLE } from '../public/engine.js';
import { encode, decode } from '../public/world.js';
import { compile } from '../tools/dessin.mjs';
const grid = (...on) => Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => on.find(o => (o[0] ?? o) === y * W + x)?.[1] ?? (on.includes(y * W + x) ? 1 : 0)).join(''));
/** Plateau sans alignement ; 0-1 + 11 -> 2 aligne trois bonbons « 5 » en haut à gauche. */
function setup(level, over = [[0, 5], [1, 5], [11, 5]]) {
  const b = new Board({ colors: 5, moves: 30, ...level }, 3), keep = b.cells.map(p => (p && p.c > 9 ? p : null));
  b.cells = b.cells.map((_, i) => (b.hole[i] ? null : keep[i] ?? b.piece((i % W + ((i / W) | 0) * 2) % 5)));
  for (const [i, c, s] of over) if (!b.hole[i]) b.cells[i] = { id: b.nextId++, c, s: s ?? null };
  b.goals(); return b;
}
const goal = (b, k) => b.goals().find(g => g.k === k), clear = s => s.find(x => x.type === 'clear');

test('ballon : se gonfle à chaque alignement voisin, puis souffle 5 x 5', () => {
  let b = setup({ balloons: grid([9, 3]), goals: { balloons: true } }), s = clear(b.swap(11, 2)); assert.equal(s.cells[9].hp, 2); assert.equal(goal(b, 'balloons').have, 0);
  b = setup({ balloons: grid([9, 1]), goals: { balloons: true } }); s = b.swap(11, 2).filter(x => x.type === 'clear'); assert.equal(s[1].fx[0].t, 'w'); assert.ok([10, 11, 18, 19, 20, 27, 28, 29].every(i => !s[1].cells[i])); assert.ok(s[1].cells[30]); assert.ok(b.won());
});
test('ballon : épargne le bonbon spécial tout juste créé, un ballon en gonfle un autre', () => {
  const b = setup({ balloons: grid([10, 1], [28, 1]), goals: { balloons: true } }, [[0, 5], [1, 5], [11, 5], [3, 5]]), s = b.swap(11, 2).filter(x => x.type === 'clear');
  assert.ok(s[0].made.length); const at = s[0].made[0].at; assert.ok(s[1].cells[at]?.s); assert.equal(s.length >= 3, true); assert.equal(goal(b, 'balloons').have, 2);
});
test('bulle : monte d\'une case par coup, un bloc l\'arrête, s\'échappe en haut et revient en bas', () => {
  const at = b => b.cells.findIndex(p => p?.c === BUBBLE); let b = setup({ bubbles: grid(80), goals: { bubbles: true } }); b.rise([]); assert.equal(at(b), 71);
  b = setup({ bubbles: grid(80), crates: grid(71), goals: { bubbles: true } }); assert.ok(!b.rise([])); assert.equal(at(b), 80);
  b = setup({ bubbles: grid(8), goals: { bubbles: true } }); b.rise([]); assert.equal(at(b), 98); assert.ok(b.cells[8].c < 5);
  b = setup({ bubbles: grid(9), goals: { bubbles: true } }); b.swap(11, 2); assert.ok(b.won());
});
test('coffre : un cadenas par couleur, puis deux bonbons spéciaux', () => {
  let b = setup({ chests: [[9, 2, 2, [4, 0, 1]]], goals: { chests: true } }, [[0, 4], [1, 4], [11, 4]]); b.cells[2] = b.piece(3); assert.ok(b.hole[9]); let s = clear(b.swap(11, 2)); assert.deepEqual(s.chests[0], [0, 1]);
  b = setup({ chests: [[9, 2, 2, [0]]], goals: { chests: true } }); s = clear(b.swap(11, 2)); assert.deepEqual(s.chests[0], [0], 'mauvaise couleur');
  b.destroy(new Set([9]), [], 1, [], []); assert.ok(b.won() && b.cells[9].s && b.cells[19].s && !b.hole[10]);
});
test('train : avance le long des rails et libère la place en gare', () => {
  const b = setup({ rails: [[9, 18, 27]], goals: { rails: true } }), front = b.cells[18].id; assert.ok(b.hole[9]); const s = clear(b.swap(11, 2)); assert.deepEqual(s.trains, [1]); assert.equal(s.cells[9].id, front); assert.ok(!s.cells[18]);
  b.destroy(new Set([b.trains[0].path[b.trains[0].k]]), [], 1, [], []); b.fall([]); assert.ok(b.won()); assert.ok(b.cells.every(Boolean));
});
test('miroir : l\'alignement joué se répète de l\'autre côté, pas les suivants', () => {
  const b = setup({ mirror: 1, crates: grid(7), goals: { crates: true } }), s = clear(b.swap(11, 2)); assert.deepEqual([...s.twin].sort((x, y) => x - y), [6, 7, 8]); assert.ok(!s.cells[6] && !s.cells[8]); assert.ok(b.won());
});
test('géants vivants : marche, lance des bonbons spéciaux, se dédouble', () => {
  let b = setup({ giants: [[45, 2, 2, 5, 'm']], goals: { giants: true } }), front = b.cells[47].id; assert.ok(b.walk([])); assert.equal(b.giants[0].i, 46); assert.equal(b.cells[45].id, front); assert.ok(b.hole[47] && !b.hole[45]); for (let k = 0; k < 6; k++) b.walk([]); assert.equal(b.giants[0].i, 52); b.walk([]); assert.equal(b.giants[0].i, 51, 'demi-tour');
  b = setup({ giants: [[9, 2, 2, 5, 'c']], goals: { giants: true } }); assert.equal(clear(b.swap(11, 2)).thrown.length, 1);
  b = setup({ giants: [[9, 2, 2, 1, 'd']], goals: { giants: true } }); assert.deepEqual(goal(b, 'giants'), { k: 'giants', need: 3, have: 0 }); const s = clear(b.swap(11, 2)); assert.equal(s.giants.length, 3); assert.equal(goal(b, 'giants').have, 1); assert.ok(b.hole[9] && !b.hole[10] && b.hole[19]);
});
test('dessin et format compact', () => {
  const plan = Array(11).fill('_________'); plan[10] = 'O_o___U__';
  const L = compile({ plan, couleurs: 5, coups: 20, buts: { balloons: true }, coffres: [[0, 0, [0, 1, 2]]], rails: [[[4, 2], [4, 5], [7, 5]]], miroir: true });
  assert.deepEqual(L.rails[0], [22, 31, 40, 49, 50, 51, 52]); assert.equal(L.balloons[10], '302000000'); L.stars = [1, 2, 3]; const D = decode(JSON.parse(JSON.stringify(encode(L)))); for (const k of ['balloons', 'bubbles', 'chests', 'rails', 'mirror']) assert.deepEqual(D[k], L[k], k);
});
test('parties au hasard avec tout à la fois : jamais de blocage ni de case vide, clone indépendant', () => {
  for (let n = 0; n < 80; n++) {
    const b = new Board({ colors: 5, moves: 25, stars: [1, 2, 50], up: n % 5 ? 0 : 1, mirror: n % 2, balloons: grid([73, 3], [79, 2], [40, 1]), bubbles: grid(90, 94, 98), chests: [[18, 2, 2, [0, 1, 2]], [25, 2, 2, [3, 4, 0]]], rails: [[4, 13, 22, 31, 32, 33], [65, 64, 63]], crates: grid([81, 2], [89, 2]), belts: n % 3 ? undefined : [[10, 1]], cages: grid(50, 48), giants: [[54, 2, 2, 3, 'd'], [8, 1, 2, 3, 'c'], ...(n % 2 ? [[67, 1, 1, 4, 'm']] : [])],
      goals: { giants: true, chests: true, rails: true, balloons: true } }, n), r = rng(n), full = () => b.cells.every((p, i) => !!p === !b.hole[i]) && new Set(b.cells.filter(Boolean).map(p => p.id)).size === b.cells.filter(Boolean).length;
    while (b.moves && !b.won()) { const m = b.findMoves(); assert.ok(m.length); const c = b.clone(5), was = JSON.stringify([b.chests, b.trains, b.hole]); c.swap(...m[0]); assert.equal(JSON.stringify([b.chests, b.trains, b.hole]), was); b.swap(...m[(r() * m.length) | 0]); assert.ok(full(), 'partie ' + n); assert.ok(!b.groups().length || b.won()); }
    b.finale(); assert.ok(full());
  }
});
