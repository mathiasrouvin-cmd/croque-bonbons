// Les blocs des chapitres : trésors, géants, abeilles, confiture, tapis roulants, clés et portes, flacons.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Board, rng, W, H, VASE, KEY, BOMB } from '../public/engine.js';
import { encode, decode } from '../public/world.js';

const grid = (...on) => Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => on.find(o => (o[0] ?? o) === y * W + x)?.[1] ?? (on.includes(y * W + x) ? 1 : 0)).join(''));
/** Plateau sans aucun alignement, puis pièces posées à la main. 0-1 + 11 -> 2 aligne trois bonbons « 5 » en haut à gauche. */
function setup(level, over = [[0, 5], [1, 5], [11, 5]]) {
  const b = new Board({ colors: 5, moves: 30, ...level }, 3), keep = b.cells.map(p => (p && p.c > 9 ? p : null));
  b.cells = b.cells.map((_, i) => (b.hole[i] ? null : keep[i] ?? Object.assign(b.piece((i % W + ((i / W) | 0) * 2) % 5), b.cells[i]?.b && { b: 1 })));
  for (const [i, c, s] of over) if (!b.hole[i]) b.cells[i] = { ...b.cells[i], id: b.nextId++, c, s: s ?? null };
  b.goals(); return b;
}
const goal = (b, k) => b.goals().find(g => g.k === k), clear = s => s.find(x => x.type === 'clear');

test('géant : fixe, s\'use à chaque alignement voisin, puis rend ses cases', () => {
  const b = setup({ giants: [[9, 2, 2, 2]], goals: { giants: true } });
  assert.ok(b.hole[9] && b.hole[19] && !b.cells[10]); const s = b.swap(11, 2); assert.equal(clear(s).giants[0].hp, 1); assert.ok(b.hole[9]);
  b.destroy(new Set([10]), [], 1, [], []); assert.equal(goal(b, 'giants').have, 1); assert.ok(!b.hole[9]); b.fall([]); assert.ok(b.cells[9] && b.cells[19]);
});
test('trésor : trouvé quand toute la gelée qui le cache a disparu', () => {
  const b = setup({ jelly: grid(0, 1, 2), treasures: [[0, 3, 1]], goals: { treasures: true } }); const s = b.swap(11, 2); assert.deepEqual(clear(s).found, [0]); assert.ok(b.won());
  const c = setup({ jelly: grid(0, 1, 2, 9), treasures: [[0, 2, 2]], goals: { treasures: true } }); const t = clear(c.swap(11, 2)); assert.deepEqual(t.found, []);
});
test('abeille : change de bonbon à chaque coup, attrapée en cassant son bonbon', () => {
  const b = setup({ flies: grid(0, 80), goals: { flies: true } }); const n = () => b.cells.filter(p => p?.b).length; assert.equal(n(), 2);
  const s = b.swap(11, 2); assert.ok(goal(b, 'flies').have >= 1); assert.equal(goal(b, 'flies').have + n(), 2); const hop = s.find(x => x.type === 'hop'); if (n()) assert.ok(Board.adjacent(...hop.jumps[0]));
});
test('confiture : un alignement qui la touche l\'étale, sinon rien', () => {
  let b = setup({ jam: grid(0), goals: { jam: 3 } }); let s = clear(b.swap(11, 2)); assert.deepEqual(s.jam.slice(0, 4), [1, 1, 1, 0]);
  b = setup({ jam: grid(98), goals: { jam: 3 } }); s = clear(b.swap(11, 2)); assert.equal(s.jam.reduce((x, y) => x + y), 1);
  b = setup({ jam: grid(0), goals: { jam: 9 } }, [[0, 5, 'h'], [1, 5], [11, 5]]); s = clear(b.swap(11, 2)); assert.ok(s.jam.slice(0, 9).every(Boolean), 'le rayon étale aussi');
});
test('tapis roulant : la rangée avance d\'une case et le dernier revient au début', () => {
  const b = setup({ belts: [[10, 1]], goals: { collect: { 5: 90 } } }), s = b.swap(11, 2), i = s.findIndex(x => x.type === 'belt'), before = s[i - 1].cells.slice(90, 99).map(p => p.id);
  assert.deepEqual(s[i].cells.slice(90, 99).map(p => p.id), [before[8], ...before.slice(0, 8)]);
});
test('clés : la dernière ouvre toutes les portes', () => {
  const b = setup({ keys: grid(9), gates: grid(90, 91, 92), goals: { keys: true } }); assert.ok(b.hole[90]); const s = clear(b.swap(11, 2));
  assert.deepEqual(s.open, [90, 91, 92]); assert.ok(!b.hole[90] && b.cells[90]); assert.ok(b.won()); assert.ok(!b.cells.some(p => p?.c === KEY));
});
test('flacon : seule sa couleur le casse, ou un bonbon spécial', () => {
  const at = v => { const b = setup({ vases: grid([9, v + 1]), goals: { vases: true } }, [[0, 4], [1, 4], [11, 4]]); b.cells[2] = b.piece(3); b.swap(11, 2); return b.goals()[0].have; };
  assert.equal(at(4), 1); assert.equal(at(2), 0);
  const b = setup({ vases: grid([9, 3]), goals: { vases: true } }, []); b.destroy(new Set([9]), [], 1, [], []); assert.equal(b.goals()[0].have, 1);
});
test('format compact : aller-retour exact, clone indépendant', () => {
  const L = { colors: 4, moves: 20, stars: [1, 2, 3], goals: { giants: true }, vases: grid([9, 3], [98, 5]), keys: grid(5), gates: grid(60, 61), jam: grid(3), flies: grid(44), giants: [[30, 2, 2, 5]], treasures: [[50, 2, 1]], belts: [[10, -1]] };
  assert.deepEqual(decode(JSON.parse(JSON.stringify(encode(L)))), L);
  const b = new Board({ ...L, mask: undefined }, 1), c = b.clone(1), was = JSON.stringify([b.hole, b.giants, b.treasures, b.jam]); for (let k = 0; k < 12 && c.findMoves().length; k++) c.swap(...c.findMoves()[0]); assert.equal(JSON.stringify([b.hole, b.giants, b.treasures, b.jam]), was);
});
test('parties au hasard avec tout à la fois : jamais de blocage ni de case vide', () => {
  for (let n = 0; n < 60; n++) {
    const b = new Board({ colors: 5, moves: 25, stars: [1, 2, 50], up: n % 5 ? 0 : 1, giants: [[37, 2, 2, 4], [42, 2, 2, 3]], gates: grid(74, 75, 76, 77, 78), keys: grid(28, 34), vases: grid([81, 1], [89, 2]), jam: grid(4), flies: grid(20, 24), belts: [[0, 1]], jelly: grid(74, 75), treasures: [[74, 2, 1]],
      goals: { giants: true, keys: true, flies: true, jam: 60 } }, n), r = rng(n), full = () => b.cells.every((p, i) => !!p === !b.hole[i]) && new Set(b.cells.filter(Boolean).map(p => p.id)).size === b.cells.filter(Boolean).length;
    while (b.moves && !b.won()) { const m = b.findMoves(); assert.ok(m.length, 'coup possible'); b.swap(...m[(r() * m.length) | 0]); assert.ok(full()); assert.ok(!b.groups().length || b.won()); }
    b.finale(); assert.ok(full());
  }
});
