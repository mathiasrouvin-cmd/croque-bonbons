// Effets dessinés sur un seul canvas. Chaque effet est une fonction du temps écoulé :
// la fluidité ne dépend pas du nombre d'images par seconde.
import { W, H } from './engine.js';
const TAU = Math.PI * 2, out = p => 1 - (1 - p) ** 3;
export class Fx {
  constructor(canvas) { this.c = canvas; this.g = canvas.getContext('2d'); this.items = []; this.raf = 0; }
  add(delay, dur, draw, glow = false) {
    this.items.push({ t0: performance.now() + delay, dur, draw, glow });
    this.raf ||= requestAnimationFrame(t => this.frame(t));
  }
  stop() { cancelAnimationFrame(this.raf); this.items = []; }
  frame(now) {
    const w = this.c.clientWidth, dpr = Math.min(devicePixelRatio, 2), px = Math.round(w * dpr), g = this.g;
    if (this.c.width !== px) this.c.width = this.c.height = px;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, px, px);
    const s = px / W; // unité = une case
    this.items = this.items.filter(o => now < o.t0 + o.dur);
    for (const o of this.items) {
      const p = (now - o.t0) / o.dur; if (p < 0) continue;
      g.setTransform(s, 0, 0, s, 0, 0); g.globalAlpha = 1;
      g.globalCompositeOperation = o.glow ? 'lighter' : 'source-over';
      o.draw(g, p, (now - o.t0) / 1000);
    }
    this.raf = this.items.length ? requestAnimationFrame(t => this.frame(t)) : 0;
  }
  /** Éclats de bonbon : morceaux qui tournent + bouffée de lumière. */
  burst(i, color, delay, n) {
    const x = i % W + 0.5, y = ((i / W) | 0) + 0.5;
    this.add(delay, 340, (g, p) => { glow(g, x, y, 0.25 + 0.55 * out(p), color, 0.7 * (1 - p)); }, true);
    const bits = Array.from({ length: n }, (_, k) => {
      const a = (k + Math.random() * 0.8) / n * TAU, v = 1.8 + Math.random() * 2.6;
      return { vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.6, r: 0.055 + Math.random() * 0.075, w: (Math.random() - 0.5) * 16, light: k % 3 === 0 };
    });
    this.add(delay, 800, (g, p, t) => {
      for (const b of bits) {
        const drag = (1 - Math.exp(-3 * t)) / 3, r = b.r * (1 - p * p);
        g.save(); g.translate(x + b.vx * drag, y + b.vy * drag + 5 * t * t); g.rotate(b.w * t);
        g.fillStyle = b.light ? '#fff' : color; g.globalAlpha = 1 - p ** 3;
        g.beginPath(); g.moveTo(0, -r * 1.3); g.lineTo(r, 0); g.lineTo(0, r * 1.3); g.lineTo(-r, 0); g.fill(); g.restore();
      }
    });
  }
  /** Rayon qui part du bonbon rayé et file vers les deux bords. */
  beam(i, dir, color, delay, power = 1) {
    const h = dir === 'h', c = h ? i % W + 0.5 : ((i / W) | 0) + 0.5, l = (h ? ((i / W) | 0) : i % W) + 0.5;
    this.add(delay, 620, (g, p) => {
      if (!h) g.transform(0, 1, 1, 0, 0, 0); // même dessin, axes échangés
      const reach = out(Math.min(1, p / 0.6)) * Math.max(c, W - c), a = p < 0.55 ? 1 : 1 - (p - 0.55) / 0.45, t = 0.42 * (0.35 + 0.65 * a);
      const from = Math.max(0, c - reach), to = Math.min(W, c + reach), k = g.createLinearGradient(0, l - t, 0, l + t);
      k.addColorStop(0, color + '00'); k.addColorStop(0.3, color + 'aa'); k.addColorStop(0.5, '#ffffff'); k.addColorStop(0.7, color + 'aa'); k.addColorStop(1, color + '00');
      g.globalAlpha = a * power; g.fillStyle = k; g.fillRect(from, l - t, to - from, t * 2);
      if (p < 0.6) { glow(g, from, l, 0.6, '#ffffff', 0.9 * power); glow(g, to, l, 0.6, '#ffffff', 0.9 * power); }
    }, true);
  }
  /** Explosion : éclair au centre, double onde de choc, puis fumée de sucre et morceaux projetés. r = 0 : simple impact. */
  blast(i, r, color, delay) {
    const x = i % W + 0.5, y = ((i / W) | 0) + 0.5, R = r + 0.9;
    this.add(delay, r ? 780 : 520, (g, p) => {
      const e = out(p); glow(g, x, y, R * (0.45 + 0.8 * e), color, 0.9 * (1 - p));
      if (r && p < 0.3) glow(g, x, y, R * (0.5 + p), '#fff3c4', 1 - p / 0.3);
      for (const lag of r ? [0, 0.16] : [0]) {
        const q = (p - lag) / (1 - lag); if (q <= 0) continue;
        g.globalAlpha = (1 - q) * (lag ? 0.55 : 1); g.strokeStyle = lag ? color : '#fff'; g.lineWidth = 0.4 * (1 - q) + 0.02; g.beginPath(); g.arc(x, y, R * 1.12 * out(q), 0, TAU); g.stroke();
      }
    }, true);
    if (!r) return;
    const puffs = Array.from({ length: 9 }, (_, k) => ({ a: (k + Math.random()) / 9 * TAU, d: R * (0.45 + Math.random() * 0.5), s: 0.3 + Math.random() * 0.3 }));
    this.add(delay + 60, 900, (g, p) => {
      const e = out(p);
      for (const b of puffs) { g.globalAlpha = 0.3 * (1 - p) * Math.min(1, p * 8); g.fillStyle = '#fff1e2'; g.beginPath(); g.arc(x + Math.cos(b.a) * b.d * e, y + Math.sin(b.a) * b.d * e - 0.35 * p, b.s * (0.5 + 0.8 * e), 0, TAU); g.fill(); }
    });
    const chunks = Array.from({ length: 14 }, (_, k) => { const a = (k + Math.random()) / 14 * TAU, v = R * (2 + Math.random() * 2.4); return { vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2.4, r: 0.07 + Math.random() * 0.1, w: (Math.random() - 0.5) * 14 }; });
    this.add(delay, 950, (g, p, t) => {
      for (const b of chunks) {
        const drag = (1 - Math.exp(-3.2 * t)) / 3.2, z = b.r * (1 - p * p);
        g.save(); g.translate(x + b.vx * drag, y + b.vy * drag + 6 * t * t); g.rotate(b.w * t); g.globalAlpha = 1 - p ** 3; g.fillStyle = b.w > 3 ? '#fff' : color; g.fillRect(-z, -z * 0.7, z * 2, z * 1.4); g.restore();
      }
    });
  }
  /** Étincelle qui voyage en courbe de la bombe à sa cible, avec sa traînée. */
  bolt(a, b, color, delay, dur) {
    const x0 = a % W + 0.5, y0 = ((a / W) | 0) + 0.5, x1 = b % W + 0.5, y1 = ((b / W) | 0) + 0.5, side = a % 2 === b % 2 ? 0.22 : -0.22;
    const cx = (x0 + x1) / 2 - (y1 - y0) * side, cy = (y0 + y1) / 2 + (x1 - x0) * side;
    const q = p => [(1 - p) ** 2 * x0 + 2 * p * (1 - p) * cx + p * p * x1, (1 - p) ** 2 * y0 + 2 * p * (1 - p) * cy + p * p * y1];
    this.add(delay, dur + 130, (g, raw) => {
      const p = raw * (dur + 130) / dur;
      for (let k = 0; k < 8; k++) { const u = p - k * 0.05; if (u < 0 || u > 1) continue; const [x, y] = q(u); glow(g, x, y, 0.34 - k * 0.03, k ? color : '#ffffff', 1 - k / 8); }
    }, true);
  }
}
function glow(g, x, y, r, color, a) {
  const k = g.createRadialGradient(x, y, 0, x, y, r);
  k.addColorStop(0, color); k.addColorStop(0.35, color + 'a0'); k.addColorStop(1, color + '00');
  g.globalAlpha = Math.max(0, a); g.fillStyle = k; g.fillRect(x - r, y - r, r * 2, r * 2);
}
