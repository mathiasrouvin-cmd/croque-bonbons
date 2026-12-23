import test from 'node:test';
import assert from 'node:assert/strict';
import { Board, BOMB, CHERRY, CRATE, CHOCO, EGG, ARENA, W, H, rng } from '../public/engine.js';
import { LEVELS } from '../public/levels.js';
import { PER, TOTAL, CHAPTERS, NEWS, hardOf, encode, decode } from '../public/world.js';

const L = { colors: 5, moves: 20, goals: {} };
/** Construit un plateau depuis un dessin ; le reste est un damier sans alignement. */
function setup(over) {
  const b = new Board(L, 1);
  for (let i = 0; i < W * H; i++) b.cells[i] = b.piece(((i % W) + 2 * ((i / W) | 0)) % 5);
  for (const [i, c, s] of over) b.cells[+i] = b.piece(c, s ?? null);
  return b;
}
const stable = b => { assert.equal(b.groups().length, 0); assert.ok(b.findMoves(true).length); b.cells.forEach((p, i) => assert.equal(!p, b.hole[i])); };

test('un coup sans alignement est refusé et ne coûte rien', () => {
  const b = setup([]);
  assert.equal(b.swap(0, 1), null); assert.equal(b.swap(0, W), null); assert.equal(b.moves, 20);
});
test('4 alignés = rayé, 5 = bombe, L = emballé', () => {
  const made = (over, a, z) => { const s = setup(over).swap(a, z).find(x => x.type === 'clear'); return s.cells[z]; };
  assert.equal(made([[0, 5], [1, 5], [3, 5], [11, 5]], 11, 2).s, 'v');
  assert.equal(made([[0, 5], [1, 5], [3, 5], [4, 5], [11, 5]], 11, 2).c, BOMB);
  assert.equal(made([[0, 5], [1, 5], [11, 5], [20, 5], [3, 5]], 3, 2).s, 'w');
});
const clearOf = steps => steps.find(x => x.type === 'clear');
const flights = s => s.fx.filter(f => f.t === 'f');
test('un carré de 4 donne une hélice', () => {
  const s = clearOf(setup([[0, 5], [1, 5], [9, 5], [19, 5]]).swap(19, 10));
  assert.deepEqual([s.cells[10].c, s.cells[10].s], [5, 'f']);
  assert.equal(s.cells[0], null);
});
test('une ligne de 4, un L et une bombe restent prioritaires sur le carré', () => {
  const made = (over, a, z) => clearOf(setup(over).swap(a, z)).cells[z];
  assert.equal(made([[0, 5], [1, 5], [3, 5], [9, 5], [10, 5], [11, 5]], 11, 2).s, 'v');
  assert.equal(made([[0, 5], [1, 5], [10, 5], [11, 5], [20, 5], [3, 5]], 3, 2).s, 'w');
  assert.equal(made([[0, 5], [1, 5], [3, 5], [4, 5], [10, 5], [11, 5]], 11, 2).c, BOMB);
  assert.equal(made([[0, 5], [1, 5], [9, 5], [10, 5], [11, 5]], 11, 2).s, 'f'); // 3 alignés + carré
});
test('l\'hélice vise l\'objectif du niveau', () => {
  const b = new Board({ colors: 5, moves: 9, goals: { crates: true } }, 1);
  for (let i = 0; i < W * H; i++) b.cells[i] = b.piece(((i % W) + 2 * ((i / W) | 0)) % 5);
  b.cells[0] = b.piece(5, 'f'); b.cells[1] = b.piece(5); b.cells[11] = b.piece(5);
  b.cells[98] = { id: 999, c: CRATE, s: null, hp: 1 };
  const s = clearOf(b.swap(11, 2));
  assert.equal(flights(s)[0].to, 98); assert.equal(s.cells[98], null);
  assert.equal(s.cells[9], null); // les voisines du décollage partent aussi
});
test('combinaisons d\'hélices', () => {
  const go = (p, q) => clearOf(setup([[30, ...p], [31, ...q]]).swap(30, 31));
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
  const b = setup([[90, CHERRY]]); b.cascade([]);
  assert.equal(b.cherriesDone, 1); stable(b);
});
test('un caramel à 1 PV casse à côté d\'un alignement', () => {
  const b = setup([[0, 5], [1, 5], [11, 5]]); b.cells[9] = { id: 999, c: CRATE, s: null, hp: 1 };
  b.swap(11, 2); assert.ok(!b.cells.some(p => p?.id === 999));
});
const withGoals = (goals, over) => { const b = setup(over); b.level = { ...L, goals }; b.goals(); return b; };
const choco = b => b.cells.filter(p => p?.c === CHOCO).length;
test('le chocolat s\'étend si on ne le casse pas, et recule sinon', () => {
  let b = withGoals({ choco: true }, [[0, 5], [1, 5], [11, 5], [98, CHOCO]]); b.cells[98].hp = 1;
  assert.equal(b.swap(97, 98), null); // ne s'échange pas
  const n = b.swap(11, 2); assert.ok(n.at(-1).type === 'spread' ? choco(b) === 2 : choco(b) <= 1);
  b = withGoals({ choco: true }, [[0, 5], [1, 5], [11, 5], [9, CHOCO]]); b.cells[9].hp = 1;
  const s = b.swap(11, 2); assert.equal(choco(b), 0); assert.ok(b.won()); assert.ok(!s.some(x => x.type === 'spread'));
});
test('les commandes comptent les bonbons spéciaux créés, jamais le score', () => {
  const b = withGoals({ special: { f: 1 } }, [[0, 5], [1, 5], [9, 5], [19, 5]]);
  b.score = 1e6; assert.ok(!b.won()); const c = b.clone(3); b.swap(19, 10); assert.ok(b.won());
  assert.equal(c.made.f, 0);
  LEVELS.forEach((lv, n) => { assert.ok(Object.keys(lv.goals).length, 'niveau ' + (n + 1)); assert.ok(!('score' in lv.goals)); });
});
test('même graine = même partie', () => {
  const run = () => { const b = new Board(ARENA, 42); while (b.moves) b.swap(...b.findMoves()[0]); return b.score; };
  assert.equal(run(), run());
});
test('sucre filé : immobile, puis libéré par un alignement', () => {
  const b = withGoals({ cages: true }, [[0, 5], [1, 5], [11, 5]]); b.cells[0].k = 1; b.cagesTotal = undefined; b.goals();
  assert.equal(b.swap(0, 9), null);
  const id = b.cells[0].id; b.swap(11, 2);
  const p = b.cells.find(p => p?.id === id); assert.ok(!p?.k); assert.ok(b.won());
});
test('œuf surprise : laisse un bonbon spécial', () => {
  const b = withGoals({ eggs: true }, [[0, 5], [1, 5], [11, 5], [9, EGG]]); b.cells[9].hp = 1; b.eggsTotal = undefined; b.goals();
  const s = clearOf(b.swap(11, 2)); assert.ok(s.cells[9].s); assert.ok(b.goals().find(g => g.k === 'eggs').have === 1);
});
test('pétard : explose à zéro, rallongé par les coups achetés', () => {
  const b = withGoals({ timers: true }, [[0, 5], [1, 5], [11, 5], [98, 0]]); b.cells[98].t = 1; b.timersTotal = undefined; b.goals();
  const s = b.swap(11, 2), lit = () => b.cells.find(p => p?.t != null);
  assert.ok(lit()); assert.ok(b.boom && s.at(-1).boom && !b.won()); b.extend(5); assert.ok(!b.boom); assert.equal(lit().t, 5);
});
test('caméléon : alterne entre deux couleurs', () => {
  const b = new Board({ ...L, goals: { collect: { 0: 99 } }, cham: Array(H).fill('0'.repeat(W)).with(H - 1, '0'.repeat(W - 1) + '1') }, 5), p = b.cells[98], { c, m } = p;
  assert.notEqual(c, m); const s = b.swap(...b.findMoves()[0]); const f = s.find(x => x.type === 'flip');
  const q = f.cells.find(x => x?.id === p.id); if (q) assert.deepEqual([q.c, q.m], [m, c]);
});
test('monde à l\'envers : la cerise sort par le haut', () => {
  const b = new Board({ ...L, up: 1, cherries: 1, goals: { cherries: 1 } }, 3), i = b.cells.findIndex(p => p?.c === CHERRY);
  assert.ok(i >= W * (H - 1)); [b.cells[i], b.cells[i % W]] = [b.cells[i % W], b.cells[i]]; b.cascade([]); assert.equal(b.cherriesDone, 1);
});
test('gardien : chaque effet spécial retire un cœur, il attaque tous les 3 coups', () => {
  const b = new Board({ ...L, boss: 9, goals: { boss: 9 } }, 4); b.cells[30] = b.piece(1, 'h'); b.cells[31] = b.piece(2, 'v');
  b.swap(30, 31); assert.ok(b.bossHp <= 7); let hit = 0;
  for (let k = 0; k < 2 && !b.won(); k++) hit += b.swap(...b.findMoves()[0]).filter(x => x.type === 'attack').length;
  assert.ok(b.won() || hit === 1);
});
test('finir vite donne toujours 3 étoiles, sur les 2000 niveaux', () => {
  LEVELS.forEach((lv, i) => {
    const b = new Board(lv, 1), left = Math.floor(lv.moves * 0.6);
    assert.ok(Math.max(2, left) * b.movePoints() >= lv.stars[1], 'niveau ' + (i + 1)); assert.ok(lv.stars[1] < 200000);
  });
  const b = new Board(LEVELS[4], 7); b.moves -= 3; const before = b.score, n = b.saved(); b.finale(); assert.ok(b.score >= before + n * b.movePoints());
  assert.ok(b.score >= LEVELS[4].stars[1], 'niveau 5 en 3 coups');
  const c = new Board(LEVELS[4], 7); c.moves = 0; c.extend(5); assert.equal(c.saved(), 0); // les coups achetés ne rapportent pas
});
test('combos : bonus dans l\'aventure, rien de changé en raid et en duel', () => {
  const go = stars => { const b = setup([[0, BOMB], [1, BOMB]]); if (stars) b.level = { ...L, stars: [1, 2, 0] }; const s = b.swap(0, 1); return clearOf(s).score; };
  assert.equal(go(true) - go(false), 6000);
});
test('série de victoires : bonbons spéciaux offerts au départ', () => {
  assert.equal(new Board({ ...L, gift: 3 }, 8).cells.filter(p => p.s).length, 3);
});
test('aventure : chapitres, nouveautés et gardiens au bon endroit', () => {
  assert.equal(LEVELS.length, TOTAL); assert.ok(TOTAL >= 2000); assert.equal(new Set(CHAPTERS).size, CHAPTERS.length);
  const field = { special: 'special', jelly: 'jelly', crates: 'crates', cherries: 'cherries', choco: 'choco', boss: 'boss', cage: 'cages', eggs: 'eggs', cham: 'cham', up: 'up', timers: 'timers', treasures: 'treasures', giants: 'giants', flies: 'flies', jam: 'jam', belts: 'belts', keys: 'keys', vases: 'vases', balloons: 'balloons', bubbles: 'bubbles', chests: 'chests', rails: 'rails', mirror: 'mirror', alive: 'alive', fogs: 'fogs', hedgehogs: 'hedgehogs', nuts: 'nuts', hens: 'hens', tins: 'tins', lamps: 'lamps' };
  const SOON = []; // blocs prêts, pas encore placés : tous le sont désormais
  LEVELS.forEach((lv, i) => {
    const n = i + 1; assert.deepEqual(decode(encode(lv)), lv);
    assert.equal(!!lv.boss, hardOf(n) === 3, 'gardien ' + n); assert.ok(Object.keys(lv.goals).length <= 4 && !('score' in lv.goals), 'objectifs ' + n);
    assert.ok(lv.moves >= 9 && lv.moves <= 36 && lv.stars[0] < lv.stars[1], 'réglages ' + n);
    for (const [k, [first]] of Object.entries(NEWS)) { const on = !!(lv[field[k]] ?? lv.goals[field[k]]); if (n === first && !SOON.includes(k)) assert.ok(on, k); if (n < first) assert.ok(!on, `${k} avant l'heure au niveau ${n}`); }
  });
  assert.equal(new Set(LEVELS.map(l => JSON.stringify(encode(l)))).size, TOTAL); assert.equal(PER, 20);
});
test('tous les niveaux démarrent, et un sur quatre est joué jusqu\'au bout sans blocage', () => {
  LEVELS.forEach((lv, n) => {
    const b = new Board(lv, n + 1), r = rng(n);
    b.goals().forEach(g => assert.ok(g.need > 0, `objectif vide au niveau ${n + 1}`));
    stable(b); if (n % 4) return;
    while (b.moves && !b.boom) { const m = b.findMoves(); assert.ok(b.swap(...m[(r() * m.length) | 0])); stable(b); }
    b.finale(); stable(b);
  });
});

test('objectif bonbons spéciaux : ceux créés par la boule magique ou par un œuf comptent', () => {
  for (const [s, k] of [['f', 'f'], ['w', 'w'], ['h', 'r'], ['v', 'r']]) for (const flip of [false, true]) {
    const b = withGoals({ special: { [k]: 3 } }, [[30, BOMB], [31, 5, s], [0, 5], [4, 5], [60, 5]]);
    flip ? b.swap(31, 30) : b.swap(30, 31);
    assert.ok(b.made[k] >= 3, s + ' : ' + b.made[k]); assert.ok(b.won());
  }
  const b = withGoals({ eggs: true }, [[0, 5], [1, 5], [11, 5], [9, EGG]]); b.cells[9].hp = 1; const sum = () => b.made.r + b.made.w + b.made.f;
  const before = sum(); clearOf(b.swap(11, 2)); assert.ok(sum() > before);
});

test('mini-tutos : chaque démo fait exactement ce que dit son texte', async () => {
  const { LESSONS, stageOf, playMove } = await import('../public/tuto.js'), { check } = await import('../tools/tuto-graines.mjs');
  for (const [k, [n]] of Object.entries(NEWS)) assert.equal(LESSONS[k].first, n, k); // une leçon par nouveauté
  for (const [k, l] of Object.entries(LESSONS)) for (const sc of l.scenes) assert.ok(check(sc, sc.seed), k);
  const end = (k, n = 0) => { const sc = LESSONS[k].scenes[n], b = stageOf(sc); return [b, sc.moves.flatMap(m => playMove(b, m))]; };
  assert.equal(end('special')[0].made.r, 1); assert.equal(end('wrapped')[0].made.w, 1); assert.equal(end('bomb')[0].made.b, 1); assert.equal(end('heli')[0].made.f, 1);
  assert.equal(end('cherries')[0].cherriesDone, 1); assert.ok(end('jelly')[0].jelly.every(v => !v)); assert.ok(!end('crates')[0].cells.some(p => p?.c === CRATE)); assert.ok(!end('heli', 1)[0].cells.some(p => p?.c === CRATE));
  assert.ok(!end('choco')[0].cells.some(p => p?.c === CHOCO)); assert.ok(end('choco', 1)[1].some(s => s.type === 'spread')); assert.ok(end('boss')[0].bossHp < 3); assert.ok(!end('cage')[0].cells.some(p => p?.k));
  assert.ok(!end('eggs')[0].cells.some(p => p?.c === EGG)); assert.ok(!end('timers')[0].cells.some(p => p?.t)); assert.ok(end('cham')[1].some(s => s.type === 'flip'));
  assert.ok(end('treasures')[0].treasures[0].found ?? end('treasures')[1].some(s => s.found?.length)); for (const n of [0, 1]) assert.ok(end('giants', n)[0].giants[0].hp < [3, 2][n]); assert.ok(end('flies')[1].some(s => s.type === 'hop')); assert.ok(end('jam')[0].jam.filter(Boolean).length >= 3); assert.ok(end('belts')[1].some(s => s.type === 'belt')); assert.ok(end('keys')[1].some(s => s.open)); assert.ok(end('vases')[0].cells.filter(p => p?.c === 15).length === 1);
});
