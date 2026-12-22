import test from 'node:test';
import assert from 'node:assert/strict';
import { Board, BOMB, CHERRY, CRATE, CHOCO, ARENA, W, rng } from '../public/engine.js';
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
const clearOf = steps => steps.find(x => x.type === 'clear');
const flights = s => s.fx.filter(f => f.t === 'f');
test('un carré de 4 donne une hélice', () => {
  const s = clearOf(setup([[0, 5], [1, 5], [8, 5], [17, 5]]).swap(17, 9));
  assert.deepEqual([s.cells[9].c, s.cells[9].s], [5, 'f']);
  assert.equal(s.cells[0], null);
});
test('une ligne de 4, un L et une bombe restent prioritaires sur le carré', () => {
  const made = (over, a, z) => clearOf(setup(over).swap(a, z)).cells[z];
  assert.equal(made([[0, 5], [1, 5], [3, 5], [8, 5], [9, 5], [10, 5]], 10, 2).s, 'v');
  assert.equal(made([[0, 5], [1, 5], [9, 5], [10, 5], [18, 5], [3, 5]], 3, 2).s, 'w');
  assert.equal(made([[0, 5], [1, 5], [3, 5], [4, 5], [9, 5], [10, 5]], 10, 2).c, BOMB);
  assert.equal(made([[0, 5], [1, 5], [8, 5], [9, 5], [10, 5]], 10, 2).s, 'f'); // 3 alignés + carré
});
test('l\'hélice vise l\'objectif du niveau', () => {
  const b = new Board({ colors: 5, moves: 9, goals: { crates: true } }, 1);
  for (let i = 0; i < 64; i++) b.cells[i] = b.piece(((i % W) + 2 * ((i / W) | 0)) % 5);
  b.cells[0] = b.piece(5, 'f'); b.cells[1] = b.piece(5); b.cells[10] = b.piece(5);
  b.cells[63] = { id: 999, c: CRATE, s: null, hp: 1 };
  const s = clearOf(b.swap(10, 2));
  assert.equal(flights(s)[0].to, 63); assert.equal(s.cells[63], null);
  assert.equal(s.cells[8], null); // les voisines du décollage partent aussi
});
test('combinaisons d\'hélices', () => {
  const go = (p, q) => clearOf(setup([[27, ...p], [28, ...q]]).swap(27, 28));
  const three = flights(go([5, 'f'], [4, 'f']));
  assert.equal(three.length, 3); assert.equal(new Set(three.map(f => f.to)).size, 3);
  for (const as of ['h', 'v', 'w']) for (const s of [go([5, 'f'], [4, as]), go([4, as], [5, 'f'])]) {
    const [f] = flights(s); assert.equal(flights(s).length, 1); assert.equal(f.as, as);
    assert.ok(s.fx.some(e => e.t === as && e.i === f.to)); assert.equal(s.cells[f.to], null);
  }
  const b = go([BOMB], [3, 'f']); assert.ok(flights(b).length > 5); assert.equal(b.cells.filter(p => p?.c === 3).length, 0);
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
const withGoals = (goals, over) => { const b = setup(over); b.level = { ...L, goals }; b.goals(); return b; };
const choco = b => b.cells.filter(p => p?.c === CHOCO).length;
test('le chocolat s\'étend si on ne le casse pas, et recule sinon', () => {
  let b = withGoals({ choco: true }, [[0, 5], [1, 5], [10, 5], [63, CHOCO]]); b.cells[63].hp = 1;
  assert.equal(b.swap(62, 63), null); // ne s'échange pas
  const n = b.swap(10, 2); assert.ok(n.at(-1).type === 'spread' ? choco(b) === 2 : choco(b) <= 1);
  b = withGoals({ choco: true }, [[0, 5], [1, 5], [10, 5], [8, CHOCO]]); b.cells[8].hp = 1;
  const s = b.swap(10, 2); assert.equal(choco(b), 0); assert.ok(b.won()); assert.ok(!s.some(x => x.type === 'spread'));
});
test('les commandes comptent les bonbons spéciaux créés, jamais le score', () => {
  const b = withGoals({ special: { f: 1 } }, [[0, 5], [1, 5], [8, 5], [17, 5]]);
  b.score = 1e6; assert.ok(!b.won()); const c = b.clone(3); b.swap(17, 9); assert.ok(b.won());
  assert.equal(c.made.f, 0);
  LEVELS.forEach((lv, n) => { assert.ok(Object.keys(lv.goals).length, 'niveau ' + (n + 1)); assert.ok(!('score' in lv.goals)); });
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
