// Aucun effet ne doit planter, où qu'il parte sur le plateau : une seule erreur figeait toute la couche d'effets à l'écran.
import test from 'node:test';
import assert from 'node:assert/strict';

let queue = [], clock = 0, drawn = 0;
const size = (...r) => { for (const v of r) if (!(v >= 0)) throw new RangeError('rayon négatif : ' + v); drawn++; };
const context = () => new Proxy({}, { get: (o, k) => k in o ? o[k] : k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : k === 'arc' ? (x, y, r) => size(r) : k === 'ellipse' ? (x, y, a, b) => size(a, b) : () => {}, set: (o, k, v) => { o[k] = v; return true; } });
const canvas = () => ({ width: 0, height: 0, clientWidth: 390, clientHeight: 800, getContext: context, getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 800 }) });
Object.assign(globalThis, { devicePixelRatio: 2, document: { createElement: canvas }, Path2D: class { moveTo() {} lineTo() {} }, requestAnimationFrame: f => queue.push(f), cancelAnimationFrame() {} });
performance.now = () => clock;
const { Fx } = await import('../public/fx.js'), { W, H } = await import('../public/engine.js');
const home = { getBoundingClientRect: () => ({ left: 5, top: 100, width: 380, height: 464 }) };
/** Joue l'effet jusqu'au bout ; renvoie true si la couche est bien vidée. */
function run(fx) { for (let n = 0; queue.length && n < 1500; n++) { clock += 16; const f = queue; queue = []; f.forEach(g => g(clock)); } return !fx.items.length && !fx.raf; }

test('effets : aucun ne plante, sur toutes les cases', () => {
  const errors = console.error; const seen = []; console.error = e => seen.push(e);
  for (let i = 0; i < W * H; i++) {
    const fx = new Fx(canvas(), home), c = '#1668ff';
    fx.beam(i, 'h', c, 0); fx.beam(i, 'v', c, 30, 0.5, 12); fx.burst(i, c, 0, 9); for (const r of [0, 2, 4, 9]) fx.blast(i, r, c, 0);
    fx.bolt(i, W * H - 1 - i, c, 0, 180); fx.charge(i, 0, 220); for (const k of 'hvwfb') fx.birth(i, k, c, [i, (i + 1) % (W * H)], 200);
    fx.fuse(i, (i + 1) % (W * H), c, c, 500); fx.orb(i, home, c, 0, 620); fx.trail(u => [u, u], c, 0, 400); if (!i) fx.party();
    assert.ok(run(fx), 'effet figé en case ' + i);
  }
  console.error = errors; assert.deepEqual(seen, []); assert.ok(drawn > 1000);
});
test('effets : une erreur de dessin ne fige pas les autres', () => {
  const fx = new Fx(canvas(), home), errors = console.error; let ok = 0; console.error = () => {};
  fx.add(0, 100, () => { throw new Error('dessin'); }); fx.add(0, 300, () => ok++);
  assert.ok(run(fx)); console.error = errors; assert.ok(ok > 5);
});
