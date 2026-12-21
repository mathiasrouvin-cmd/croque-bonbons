import test from 'node:test';
import assert from 'node:assert/strict';
import { Board, BOMB, CHERRY, CRATE, ARENA, W, rng } from '../public/engine.js';
import { LEVELS } from '../public/levels.js';

const L = { colors: 5, moves: 20, goals: {} };
/** Construit un plateau depuis un dessin ; le reste est un damier sans alignement. */
function setup(over) {
  const b = new Board(L, 1);
  for (let i = 0; i < 64; i++) b.cells[i] = b.piece(((i % W) + 2 * ((i / W) | 0)) % 5);
  for (const [i, c, s] of over) b.cells[+i] = b.piece(c, s ?? null);
  return b;
}
const stable = b => { assert.equal(b.groups().length, 0); assert.ok(b.findMoves(true).length); b.cells.forEach((p, i) => assert.equal(!p, b.hole[i])); };

test('un coup sans alignement est refusé et ne coûte rien', () => {
  const b = setup([]);
  assert.equal(b.swap(0, 1), null); assert.equal(b.swap(0, 9), null); assert.equal(b.moves, 20);
});
test('4 alignés = rayé, 5 = bombe, L = emballé', () => {
  const made = (over, a, z) => { const s = setup(over).swap(a, z).find(x => x.type === 'clear'); return s.cells[z]; };
  assert.equal(made([[0, 5], [1, 5], [3, 5], [10, 5]], 10, 2).s, 'v');
  assert.equal(made([[0, 5], [1, 5], [3, 5], [4, 5], [10, 5]], 10, 2).c, BOMB);
  assert.equal(made([[0, 5], [1, 5], [10, 5], [18, 5], [3, 5]], 3, 2).s, 'w');
});
test('deux bombes vident le plateau', () => {
  const s = setup([[0, BOMB], [1, BOMB]]).swap(0, 1);
  assert.equal(s.find(x => x.type === 'clear').cells.filter(Boolean).length, 0);
});
test('bombe + couleur supprime toute la couleur', () => {
  const s = setup([[0, BOMB], [1, 3]]).swap(0, 1);
  assert.equal(s.find(x => x.type === 'clear').cells.filter(p => p?.c === 3).length, 0);
});
test('une cerise en bas est récoltée', () => {
  const b = setup([[56, CHERRY]]); b.cascade([]);
  assert.equal(b.cherriesDone, 1); stable(b);
});
test('un caramel à 1 PV casse à côté d\'un alignement', () => {
  const b = setup([[0, 5], [1, 5], [10, 5]]); b.cells[8] = { id: 999, c: CRATE, s: null, hp: 1 };
  b.swap(10, 2); assert.ok(!b.cells.some(p => p?.id === 999));
});
test('même graine = même partie', () => {
  const run = () => { const b = new Board(ARENA, 42); while (b.moves) b.swap(...b.findMoves()[0]); return b.score; };
  assert.equal(run(), run());
});
test('les 60 niveaux se jouent sans jamais se bloquer', () => {
  assert.equal(LEVELS.length, 60);
  LEVELS.forEach((lv, n) => {
    const b = new Board(lv, n + 1), r = rng(n);
    b.goals().forEach(g => assert.ok(g.need > 0, `objectif vide au niveau ${n + 1}`));
    stable(b);
    while (b.moves) { const m = b.findMoves(); assert.ok(b.swap(...m[(r() * m.length) | 0])); stable(b); }
    b.finale(); stable(b);
    assert.ok(lv.stars[0] < lv.stars[1]);
  });
});
