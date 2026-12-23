// Effets dessinés sur un seul canvas qui couvre tout l'écran de jeu : ils débordent du plateau.
// Chaque effet est une fonction du temps écoulé, donc la vitesse ne dépend pas du nombre d'images par seconde.
// Unité = une case ; (0, 0) = coin haut gauche du plateau. Pas de clignotement rapide : chaque éclair est unique et s'éteint en douceur.
import { W, H } from './engine.js';
import { COLORS, shards, recevoirImage, versAtelier } from './art.js';
const TAU = Math.PI * 2, out = p => 1 - (1 - p) ** 3, rnd = (a, b) => a + Math.random() * (b - a), clamp = v => Math.max(0, Math.min(1, v));
export const RAINBOW = ['#ff4d6d', '#ff9a3d', '#ffe75a', '#4fe07a', '#4db4ff', '#c07bff'];
const GOLD = '#ffd45a', FIRE = '#ff8a2a';

// ---------- Images préparées une fois par couleur : bien plus rapide que de recalculer un dégradé ----------
const cache = new Map();
function sprite(kind, color) {
  const key = kind + color; let c = cache.get(key); if (c) return c;
  const n = kind === 'rays' ? 256 : 96, m = n / 2; c = typeof document === 'undefined' ? new OffscreenCanvas(n, n) : document.createElement('canvas'); c.width = c.height = n;
  const g = c.getContext('2d'), k = g.createRadialGradient(m, m, 0, m, m, m);
  if (kind === 'glow') { k.addColorStop(0, color); k.addColorStop(0.35, color + 'a0'); k.addColorStop(1, color + '00'); g.fillStyle = k; g.fillRect(0, 0, n, n); }
  if (kind === 'puff') { k.addColorStop(0, color + 'cc'); k.addColorStop(0.55, color + '88'); k.addColorStop(1, color + '00'); g.fillStyle = k; g.fillRect(0, 0, n, n); }
  if (kind === 'star') { k.addColorStop(0, '#ffffff'); k.addColorStop(0.3, color); k.addColorStop(1, color + '00'); g.fillStyle = k; g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? m * 0.13 : m, a = i * TAU / 8; g.lineTo(m + Math.cos(a) * r, m + Math.sin(a) * r); } g.fill(); }
  if (kind === 'rays') { k.addColorStop(0, color + 'ee'); k.addColorStop(0.45, color + '66'); k.addColorStop(1, color + '00'); g.fillStyle = k; for (let i = 0; i < 12; i++) { const a = i * TAU / 12, w = i % 2 ? 0.07 : 0.15; g.beginPath(); g.moveTo(m, m); g.arc(m, m, m, a - w, a + w); g.fill(); } }
  if (DEHORS) c = c.transferToImageBitmap(); // image figée : une toile servirait de source à refaire à chaque tampon
  cache.set(key, c); return c;
}
function stamp(g, kind, x, y, r, color, a, rot = 0) {
  if (a <= 0.01 || r <= 0) return;
  g.globalAlpha = Math.min(1, a);
  if (!rot) return g.drawImage(sprite(kind, color), x - r, y - r, r * 2, r * 2);
  g.save(); g.translate(x, y); g.rotate(rot); g.drawImage(sprite(kind, color), -r, -r, r * 2, r * 2); g.restore();
}
const glow = (g, x, y, r, color, a) => stamp(g, 'glow', x, y, r, color, a);
const cx = i => i % W + 0.5, cy = i => ((i / W) | 0) + 0.5;
function ring(g, x, y, r, w, color, a) { if (a <= 0.01 || w <= 0) return; g.globalAlpha = a; g.strokeStyle = color; g.lineWidth = w; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); }

/** Teintes courantes préparées d'avance, pour ne rien fabriquer pendant une explosion. */
const chauffer = () => { for (const c of [...COLORS, ...RAINBOW, '#ffffff', GOLD, FIRE, '#fff3c4', '#fff0b8']) { sprite('glow', c); sprite('star', c); } for (const c of ['#2a0a45', '#f5dcef']) sprite('puff', c); };

/** Cassure du sol, en un seul tracé : un trou irrégulier d'où partent des fentes qui s'affinent et se ramifient. k : épaisseur. */
function cassure(R, n) {
  const fentes = [], pousse = (x, y, a, l, w, m) => { const pts = [[x, y, w]]; let b = a; for (let i = 1; i <= m; i++) { b = a + rnd(-0.42, 0.42); x += Math.cos(b) * l / m; y += Math.sin(b) * l / m; pts.push([x, y, i === m ? 0 : w * (1 - i / m) ** 0.75 * rnd(0.8, 1.2)]); } fentes.push(pts); return pts; };
  const bord = Array.from({ length: n * 2 }, (_, k) => { const a = k / (n * 2) * TAU, d = R * (k % 2 ? rnd(0.17, 0.23) : rnd(0.28, 0.38)); return [Math.cos(a) * d, Math.sin(a) * d]; });
  for (let k = 0; k < n; k++) { const a = (k + rnd(-0.25, 0.25)) / n * TAU, l = R * (k % 2 ? rnd(0.5, 0.75) : rnd(0.85, 1.15)), p = pousse(Math.cos(a) * R * 0.15, Math.sin(a) * R * 0.15, a, l, 0.24 + R * 0.026, 5);
    for (const [m, s] of k % 2 ? [[2, k % 4 < 2 ? 1 : -1]] : [[2, 1], [3, -1]]) pousse(p[m][0], p[m][1], a + s * rnd(0.55, 0.95), l * rnd(0.26, 0.42), p[m][2] * 0.75, 3); }
  return k => { const c = new Path2D(); bord.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x * (0.55 + 0.45 * k), y * (0.55 + 0.45 * k))); c.closePath();
    for (const p of fentes) { const g = [], d = []; p.forEach(([x, y, w], i) => { const [u, v] = p[Math.max(0, i - 1)], [q, r] = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(q - u, r - v) || 1, nx = -(r - v) / l * w * k / 2, ny = (q - u) / l * w * k / 2; g.push([x - nx, y - ny]); d.unshift([x + nx, y + ny]); }); [...g, ...d].forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); }
    return c; };
}
/** Le sol se casse sous une bombe : posé sous les bonbons, qui retombent par-dessus. Peint une seule fois, puis seulement agrandi et estompé.
 *  board : plateau ; avant : élément devant lequel se glisser ; sol(i) : la case i a un sol, les fentes s'arrêtent au bord ; delay : instant de l'explosion. */
export function fissurer(board, avant, i, r, sol, delay) {
  const x = i % W + 0.5, y = ((i / W) | 0) + 0.5, R = r + 0.7, big = r > 3, d = R * 1.3, l = Math.max(0, Math.floor(x - d)), t = Math.max(0, Math.floor(y - d)), w = Math.min(W, Math.ceil(x + d)) - l, h = Math.min(H, Math.ceil(y + d)) - t;
  const e = board.clientWidth / W * Math.min(devicePixelRatio, 1.5), forme = cassure(R, big ? 11 : 9), trou = forme(1), fond = forme(0.62), coeur = forme(0.3), boite = document.createElement('div');
  const couche = dessin => {
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = Math.round(w * e); c.height = Math.round(h * e); g.scale(e, e); g.translate(-l, -t); g.beginPath();
    for (let b = t; b < t + h; b++) for (let a = l; a < l + w; a++) if (sol(b * W + a)) g.rect(a - 0.02, b - 0.02, 1.04, 1.04); g.clip(); g.translate(x, y); dessin(g); return boite.appendChild(c);
  };
  const halo = (g, q, tons) => { const k = g.createRadialGradient(0, 0, 0, 0, 0, q); tons.forEach((c, n) => k.addColorStop(n / (tons.length - 1), c)); g.fillStyle = k; g.fillRect(-q, -q, 2 * q, 2 * q); }, plein = (g, c, p) => { g.fillStyle = c; g.fill(p); };
  couche(g => { halo(g, R * 1.2, ['#5a1c4a88', '#5a1c4a55', '#5a1c4a00']); g.save(); g.translate(0.035, 0.06); plein(g, '#fffffff2', trou); g.restore(); plein(g, '#4a1040', trou); plein(g, '#2e0830', fond); }); // bord éclairé, paroi, fond éteint
  const chaud = couche(g => { halo(g, R * 0.95, ['#ff9a3d99', '#ff9a3d44', '#ff9a3d00']); plein(g, '#4a1040', trou); plein(g, '#a04a6a', fond); plein(g, '#ffe06a', coeur); }); // la braise, qui s'éteint
  boite.className = 'fissure'; boite.style.cssText = `left:${l / W * 100}%;top:${t / H * 100}%;width:${w / W * 100}%;height:${h / H * 100}%;transform-origin:${(x - l) / w * 100}% ${(y - t) / h * 100}%`; board.insertBefore(boite, avant);
  const duration = big ? 1500 : 1250; boite.animate([{ transform: 'scale(.25)', opacity: 0 }, { transform: 'scale(.8)', opacity: 1, offset: 0.06 }, { transform: 'none', opacity: 1, offset: 0.16 }, { transform: 'none', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 0 }], { duration, delay, fill: 'both' });
  chaud.animate([{ opacity: 1 }, { opacity: 1, offset: 0.42 }, { opacity: 0, offset: 0.85 }, { opacity: 0 }], { duration, delay, fill: 'both' }); setTimeout(() => boite.remove(), delay + duration);
}
let riche = false; // bonbons dessinés par PixiJS : la page a de la marge, les effets gardent toute leur finesse
let quality = 1; // baisse d'elle-même si le téléphone peine, et reste ainsi pour la suite
const DEHORS = typeof document === 'undefined' && typeof WorkerGlobalScope !== 'undefined'; // ce fichier tourne dans l'atelier des effets
const LENT = DEHORS ? 20 : 27; // ms par image au-delà desquelles on allège ; dans l'atelier, seul le dessin compte, on peut réagir plus tôt
/** Place de la toile et du plateau dans la page, en px de page. */
const situer = (c, home) => { const b = home.getBoundingClientRect(), o = c.getBoundingClientRect(); return { w: c.clientWidth, h: c.clientHeight, x: b.left - o.left, y: b.top - o.top, l: b.width, z: globalThis.devicePixelRatio }; };
export class Fx {
  /** home : élément posé exactement sous le plateau, qui ne bouge pas quand le plateau tremble. */
  constructor(canvas, home) { this.c = canvas; this.home = home; this.g = canvas.getContext('2d'); this.items = []; this.raf = 0; this.slow = 0; this.until = 0; this.last = 0; this.montrer(false); }
  montrer(oui) { this.c.style.visibility = oui ? 'visible' : 'hidden'; }
  /** À appeler quand la page change de taille. */
  mesurer() { this.lieu = null; }
  viser() {}
  /** plein : effets sans économie. */
  regler(plein) { riche = plein; }
  add(delay, dur, draw, light = false) {
    const now = performance.now(), t0 = (this.heure ?? now) + Math.max(0, delay);
    this.items.push({ t0, dur, draw, light }); this.until = Math.max(this.until, t0 + dur);
    if (this.raf && now - this.last > 600) { cancelAnimationFrame(this.raf); this.raf = 0; } // le téléphone a cessé d'afficher : on relance
    if (!this.raf) { this.last = now; this.montrer(true); this.mesurer(); this.raf = requestAnimationFrame(() => this.frame()); }
    this.dog ||= setTimeout(() => this.watch(), this.until - now + 200);
  }
  /** Garde-fou sans lien avec l'affichage : une fois le dernier effet terminé, la toile est vidée et cachée quoi qu'il arrive. */
  watch() { const left = this.until - performance.now(); this.dog = left > 0 ? setTimeout(() => this.watch(), left + 200) : 0; if (left <= 0) this.stop(); }
  stop() { cancelAnimationFrame(this.raf); clearTimeout(this.dog); this.raf = this.dog = this.until = 0; this.items = []; this.montrer(false); this.g.setTransform(1, 0, 0, 1, 0, 0); this.g.clearRect(0, 0, this.c.width, this.c.height); }
  many(n) { return Math.max(2, Math.round(n * quality)); }
  frame() {
    if (DEHORS && !riche && performance.now() - this.last < 9.7) { this.raf = requestAnimationFrame(() => this.frame()); return; } // écran à 120 Hz : les effets se contentent de 60 (à 90 Hz, 11,1 ms par image, on les dessine toutes), les bonbons gardent tout
    const now = performance.now(), gap = now - this.last, dt = Math.min(200, gap); this.last = now; this.raf = 0;
    if (gap > 0 && gap < 1000) { // au-delà, c'est l'appli qui était en arrière-plan
      this.slow = this.slow * 0.92 + dt * 0.08; if (this.slow > (riche ? 24 : LENT) && quality > 0.4) { quality -= 0.2; this.slow = 16; } }
    const { w, h: hgt, x, y, l, z } = this.lieu ??= situer(this.c, this.home), dpr = Math.min(z, quality > 0.5 ? DEHORS && !(riche && quality > 0.9) || quality <= 0.7 ? 1.5 : 2 : 1), g = this.g;
    const pw = Math.round(w * dpr), ph = Math.round(hgt * dpr);
    if (this.c.width !== pw || this.c.height !== ph) { this.c.width = pw; this.c.height = ph; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, pw, ph);
    const s = l * dpr / W, ox = x * dpr, oy = y * dpr;
    this.view = { l: -ox / s, t: -oy / s, r: (pw - ox) / s, b: (ph - oy) / s };
    this.items = this.items.filter(e => now < e.t0 + e.dur);
    for (const e of this.items) {
      const p = (now - e.t0) / e.dur; if (p < 0) continue;
      g.setTransform(s, 0, 0, s, ox, oy); g.globalAlpha = 1; g.globalCompositeOperation = e.light ? 'lighter' : 'source-over';
      g.save();
      try { e.draw(g, p, (now - e.t0) / 1000); } catch (err) { e.dur = 0; console.error(err); } // un dessin raté s'arrête seul, sans figer les autres
      g.restore();
    }
    if (this.items.length) this.raf = requestAnimationFrame(() => this.frame()); else this.stop();
  }

  // ---------- Briques ----------
  /** Ombre violette locale : sur le plateau clair, c'est elle qui fait briller les lumières posées dessus. */
  shade(x, y, r, delay, dur, a = 0.6) { this.add(delay, dur, (g, p) => stamp(g, 'puff', x, y, r, '#2a0a45', a * Math.min(1, p * 9) * (1 - p) ** 1.5)); }
  /** Pénombre : fait ressortir la lumière des grands moments. */
  dim(delay, dur, a = 0.5) {
    this.add(delay, dur, (g, p) => { const v = this.view; g.globalAlpha = a * Math.min(1, p * 5, (1 - p) * 3.5); g.fillStyle = '#16041f'; g.fillRect(v.l, v.t, v.r - v.l, v.b - v.t); });
  }
  /** Braises : traits lumineux projetés, freinés par l'air puis rattrapés par la gravité. */
  embers(x, y, color, delay, n, v, life = 900, up = 1.5) {
    const bits = Array.from({ length: this.many(n) }, (_, k) => { const a = rnd(0, TAU), s = v * rnd(0.35, 1); return { vx: Math.cos(a) * s, vy: Math.sin(a) * s - up, w: rnd(0.04, 0.1), c: k % 3 ? color : '#fff3c4', e: rnd(0.6, 1) }; });
    const at = (b, t) => { const d = (1 - Math.exp(-3 * t)) / 3; return [x + b.vx * d, y + b.vy * d + 3.2 * t * t]; };
    this.add(delay, life, (g, p, t) => {
      g.lineCap = 'round';
      for (const b of bits) {
        const q = p / b.e; if (q >= 1) continue;
        const [x1, y1] = at(b, t), [x0, y0] = at(b, Math.max(0, t - 0.055));
        g.globalAlpha = 1 - q * q; g.strokeStyle = b.c; g.lineWidth = b.w * (1 - q * 0.7); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1 + 0.001); g.stroke();
      }
    });
  }
  /** Étoiles à quatre branches qui scintillent sur place. */
  twinkle(x, y, r, color, delay, n, spread = 420) {
    for (let k = this.many(n); k--;) {
      const a = rnd(0, TAU), d = r * Math.sqrt(Math.random()), sx = x + Math.cos(a) * d, sy = y + Math.sin(a) * d, z = rnd(0.18, 0.42), w = rnd(-1.5, 1.5);
      this.add(delay + rnd(0, spread), 420, (g, p) => stamp(g, 'star', sx, sy - p * 0.15, z * Math.sin(Math.PI * p), color, 1, w * p + 0.01));
    }
  }
  rays(x, y, r, color, delay, dur, a = 0.8) {
    this.add(delay, dur, (g, p) => { const k = Math.min(1, p * 5) * (1 - p) ** 1.3; stamp(g, 'rays', x, y, r * (0.4 + 0.6 * out(p)), color, a * k, 0.2 + p * 1.5); stamp(g, 'rays', x, y, r * 0.7 * out(p), '#ffffff', a * k * 0.5, -p * 1.8 - 0.1); }, true);
  }
  /** Lumière aspirée vers un point avant une détonation. */
  gather(x, y, r, colors, delay, dur, n = 16) {
    const bits = Array.from({ length: this.many(n) }, (_, k) => ({ a: rnd(0, TAU), d: r * rnd(0.6, 1), s: rnd(0, 0.45), c: colors[k % colors.length] }));
    this.add(delay, dur, (g, p) => {
      for (const b of bits) {
        const q = clamp((p - b.s) / (1 - b.s)); if (!q) continue;
        const e = q * q, d = b.d * (1 - e), a = b.a + e * 2.4;
        for (let k = 0; k < 4; k++) { const dd = d + k * 0.14 * q, aa = a - k * 0.1 * q; glow(g, x + Math.cos(aa) * dd, y + Math.sin(aa) * dd, 0.2 - k * 0.035, k ? b.c : '#ffffff', q * (1 - k / 5)); }
      }
      glow(g, x, y, 0.5 + p * 0.7, colors[0], p * p * 0.9);
    }, true);
  }
  /** Bouffées de feu puis fumée de sucre. */
  fire(x, y, r, color, delay) {
    const puffs = Array.from({ length: this.many(6 + r * 5) }, () => ({ a: rnd(0, TAU), d: r * rnd(0.25, 0.95), s: rnd(0.3, 0.55) * (0.8 + r * 0.2), l: rnd(0, 0.15) }));
    this.add(delay + 90, 1000, (g, p) => { const e = out(p); for (const b of puffs) stamp(g, 'puff', x + Math.cos(b.a) * b.d * e * 1.15, y + Math.sin(b.a) * b.d * e * 1.15 - p * 0.7, b.s * (0.8 + e), '#f5dcef', 0.3 * Math.min(1, p * 6) * (1 - p)); });
    this.add(delay, 560, (g, p) => {
      for (const b of puffs) { const q = clamp((p - b.l) / (1 - b.l)), e = out(q); if (q) stamp(g, 'glow', x + Math.cos(b.a) * b.d * e, y + Math.sin(b.a) * b.d * e - q * 0.25, b.s * (0.6 + 0.9 * e), q < 0.22 ? '#fff0b8' : q < 0.5 ? FIRE : color, 0.75 * (1 - q)); }
    }, true);
  }

  // ---------- Casse ----------
  /** Un bonbon éclate : coque brisée, bouffée de lumière, petit anneau et scintillement. */
  burst(i, color, delay, n) {
    const x = cx(i), y = cy(i);
    this.add(delay, 360, (g, p) => { const e = out(p); glow(g, x, y, 0.3 + 0.6 * e, color, 0.8 * (1 - p)); ring(g, x, y, 0.2 + 0.5 * e, 0.14 * (1 - p), color, 0.9 * (1 - p)); });
    if (n > 5) this.twinkle(x, y, 0.55, color, delay + 60, 2, 160);
    const bits = Array.from({ length: this.many(n) }, (_, k) => {
      const a = (k + Math.random() * 0.8) / n * TAU, v = rnd(2, 5);
      return { vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, r: rnd(0.06, 0.14), w: rnd(-9, 9), light: k % 3 === 0, round: k % 2 };
    });
    this.add(delay, 850, (g, p, t) => {
      for (const b of bits) {
        const drag = (1 - Math.exp(-3 * t)) / 3, r = b.r * (1 - p * p);
        g.save(); g.translate(x + b.vx * drag, y + b.vy * drag + 5.5 * t * t); g.rotate(b.w * t);
        g.fillStyle = b.light ? '#fff' : color; g.globalAlpha = 1 - p ** 3; g.beginPath(); // éclats clairs et colorés
        if (b.round) g.arc(0, 0, r * 0.8, 0, TAU); else { g.moveTo(0, -r * 1.4); g.lineTo(r, 0); g.lineTo(0, r * 1.4); g.lineTo(-r, 0); }
        g.fill(); g.restore();
      }
    });
  }
  /** Bonbon rayé : deux comètes filent vers les bords et sèment des étincelles. pace : ms par case, calé sur la casse. */
  beam(i, dir, color, delay, power = 1, pace = 42) {
    const hz = dir === 'h', N = hz ? W : H, c = hz ? cx(i) : cy(i), l = hz ? cy(i) : cx(i), far = Math.max(c, N - c) + 1.5, run = far * pace, dur = run + 420, xy = (u, v) => hz ? [u, v] : [v, u];
    this.add(delay, dur, (g, p, t) => {
      if (!hz) g.transform(0, 1, 1, 0, 0, 0); // même dessin, axes échangés
      const ms = t * 1000, reach = Math.min(far, ms / pace), fade = 1 - clamp((ms - run * 0.6) / (dur - run * 0.6)), from = Math.max(-1.2, c - reach), to = Math.min(N + 1.2, c + reach), len = to - from;
      for (const [w, a, col] of [[0.56, 0.3, color], [0.36, 0.95, color], [0.14, 1, '#ffffff']]) { const z = w * (0.3 + 0.7 * fade); g.globalAlpha = a * fade * power; g.fillStyle = col; g.beginPath(); g.ellipse(from + len / 2, l, len / 2, z, 0, 0, TAU); g.fill(); }
      if (reach < far) for (const [u, s] of [[from, 1], [to, -1]]) for (let k = 0; k < 6; k++) glow(g, u + s * k * 0.24, l, 0.62 - k * 0.08, k ? color : '#ffffff', (1 - k / 6) * power);
      glow(g, c, l, 1.3 * out(clamp(ms / 260)), color, 0.9 * (1 - clamp(ms / 260)) * power);
    });
    if (power > 0.45) for (let u = 0; u < N; u++) { const [x, y] = xy(u + 0.5, l); this.embers(x, y, color, delay + Math.abs(u + 0.5 - c) * pace, 4 * power, 3.4, 620, 0.6); }
  }
  /** Explosion. r = 0 : simple impact ; 1 et 2 : bonbon explosif ; au-delà : supernova. */
  blast(i, r, color, delay, power = 1) { // power : adouci quand beaucoup explosent ensemble, sinon tout devient blanc
    const x = cx(i), y = cy(i), R = r + 0.9;
    if (r > 4) return this.nova(x, y, delay);
    if (r) return this.boom(x, y, r, color, delay, power);
    this.add(delay, 480, (g, p) => { const e = out(p); glow(g, x, y, 0.5 + 0.8 * e, color, 0.9 * (1 - p)); ring(g, x, y, 1.05 * e, 0.3 * (1 - p), color, 1 - p); });
    this.embers(x, y, color, delay, 6, 4.5, 600);
  }
  /** La bombe : cratère fissuré, éclair en étoile, boule de feu épaisse, onde de choc, puis fumée. Dessinée en couleurs pleines pour rester forte sur fond clair. */
  boom(x, y, r, color, delay, power = 1) {
    const R = r + 0.7, big = r > 3, full = power > 0.6, puffs = this.many(full ? 12 + r * 6 : 6), life = big ? 1050 : 850;
    // Éclair en étoile, comme dans une bande dessinée
    const tips = Array.from({ length: 28 }, (_, k) => [k / 28 * TAU, k % 2 ? 0.55 : rnd(0.95, 1.3)]);
    this.add(delay, 260, (g, p) => { for (const [z, c] of [[1.12, '#ff5a1e'], [0.92, '#ffd23a'], [0.62, '#fffdf0']]) { g.globalAlpha = p < 0.45 ? 1 : (1 - p) / 0.55; g.fillStyle = c; g.beginPath(); for (const [a, l] of tips) { const d = R * l * z * (0.55 + 0.6 * out(p)); g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.fill(); } });
    // Boule de feu : ronds pleins cernés de sombre, du blanc au rouge, puis fumée
    const balls = Array.from({ length: puffs }, (_, k) => ({ a: rnd(0, TAU), d: R * Math.sqrt((k + 0.5) / puffs) * 0.95, s: rnd(0.42, 0.8) * (big ? 1.35 : 1), l: rnd(0, 0.14) }));
    const heat = q => q < 0.12 ? '#fffbe0' : q < 0.26 ? '#ffe04a' : q < 0.42 ? '#ff9a1f' : q < 0.56 ? '#ec4a1c' : '#d9bccb';
    this.add(delay + 100, life, (g, p) => {
      for (const edge of [true, false]) for (const b of balls) {
        const q = clamp((p - b.l) / (1 - b.l)); if (!q) continue;
        const e = out(Math.min(1, q * 1.7)), z = b.s * (0.5 + 0.75 * e) * (q > 0.5 ? 1 - (q - 0.5) * 1.1 : 1); if (z <= 0) continue;
        g.globalAlpha = q < 0.5 ? 1 : (1 - q) * 1.1; g.fillStyle = edge ? (q < 0.56 ? '#7a1c12' : '#b892a6') : heat(q); g.beginPath(); g.arc(x + Math.cos(b.a) * b.d * e, y + Math.sin(b.a) * b.d * e - q * q * 1.3, z + (edge ? 0.07 : 0), 0, TAU); g.fill();
        if (!edge && q < 0.5) { g.globalAlpha *= 0.55; g.fillStyle = '#fff6c4'; g.beginPath(); g.arc(x + Math.cos(b.a) * b.d * e - z * 0.25, y + Math.sin(b.a) * b.d * e - q * q * 1.3 - z * 0.25, z * 0.45, 0, TAU); g.fill(); }
      }
    });
    // Ondes de choc qui dépassent largement la zone détruite
    for (const [lag, w, c] of big ? [[0, 0.7, '#ffffff'], [90, 0.5, '#ff8a1e'], [200, 0.35, color]] : [[0, 0.5, '#ffffff'], [80, 0.32, '#ff8a1e']]) this.add(delay + lag, big ? 720 : 520, (g, p) => { const e = out(p); ring(g, x, y, R * (0.5 + 1.5 * e), (w + 0.16) * (1 - p), '#7a1c12', (1 - p) * 0.55); ring(g, x, y, R * (0.5 + 1.5 * e), w * (1 - p), c, 1 - p); });
    this.embers(x, y, FIRE, delay, (24 + r * 12) * power, 11 + r * 3, 1150, 3);
  }
  /** Un bonbon soufflé par une bombe : ses vrais morceaux sont projetés loin du centre (ox, oy), grossissent vers le joueur puis tombent hors de l'écran. */
  shatter(i, cls, color, delay, ox, oy, force) {
    const cut = shards(cls), x = cx(i), y = cy(i), n = quality > 0.7 ? 4 : 2; if (!cut) return this.burst(i, color, delay, 6);
    const away = Math.atan2(y - oy || rnd(-1, 1), x - ox || rnd(-1, 1)), near = 1.25 - 0.09 * Math.hypot(x - ox, y - oy), Q = [[-0.27, -0.27], [0.25, -0.27], [0.25, 0.25], [-0.27, 0.25]];
    const bits = Array.from({ length: n }, (_, k) => { const m = n === 4 ? k : k * 2, a = away + rnd(-0.75, 0.75), v = force * near * rnd(0.55, 1.25); return { c: cut[m], q: Q[m], vx: Math.cos(a) * v, vy: Math.sin(a) * v - rnd(3, 7), w: rnd(-13, 13), z: rnd(0.25, 0.8) }; });
    this.add(delay, 1350, (g, p, t) => {
      for (const b of bits) {
        const d = (1 - Math.exp(-1.5 * t)) / 1.5, z = 1 + b.z * Math.min(1, t * 2.5); g.save(); g.translate(x + b.q[0] + b.vx * d, y + b.q[1] + b.vy * d + 9 * t * t); g.rotate(b.w * t); g.scale(z, z);
        g.globalAlpha = Math.min(1, (1 - p) * 4); g.drawImage(b.c, -0.5 - b.q[0], -0.5 - b.q[1], 1, 1); g.restore();
      }
    });
  }
  /** Deux boules magiques : tout l'écran s'embrase en arc-en-ciel. */
  nova(x, y, delay) {
    this.add(delay, 1500, (g, p) => {
      const e = out(p); glow(g, x, y, 3 + 9 * e, '#ffffff', 0.8 * (1 - clamp(p / 0.4))); glow(g, x, y, 2 + 8 * e, '#c07bff', 0.6 * (1 - p));
      RAINBOW.forEach((c, k) => { const q = clamp((p - k * 0.07) / 0.6); if (q && q < 1) ring(g, x, y, 11 * out(q), 0.75 * (1 - q) + 0.05, c, 1 - q); });
    }, true);
    this.rays(x, y, 11, GOLD, delay, 1500, 0.8); this.rays(x, y, 8, '#ff7ad0', delay + 120, 1300, 0.6);
    RAINBOW.forEach((c, k) => this.embers(x, y, c, delay + k * 40, 14, 17, 1500, 3)); this.twinkle(W / 2, H / 2, 6.5, '#fff3c4', delay + 300, 34, 900);
  }
  /** Éclair brisé de la boule magique vers sa cible : il s'étire, tient un instant, puis s'éteint. */
  bolt(a, b, color, delay, dur) {
    const x0 = cx(a), y0 = cy(a), x1 = cx(b), y1 = cy(b), len = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / len, ny = (x1 - x0) / len, n = Math.max(4, Math.round(len * 1.6));
    const jag = Array.from({ length: n + 1 }, (_, k) => k && k < n ? [rnd(-0.28, 0.28), rnd(0, TAU)] : [0, 0]), bow = rnd(-0.12, 0.12) * len;
    this.add(delay, dur + 300, (g, raw, t) => {
      const p = clamp(raw * (dur + 300) / dur), a1 = 1 - clamp((raw * (dur + 300) - dur) / 300), last = p * n; let hx = x0, hy = y0;
      const path = new Path2D(); path.moveTo(x0, y0);
      for (let k = 1; k <= Math.ceil(last); k++) { const u = Math.min(k, last) / n, [d, f] = jag[k], o = (d + Math.sin(t * 16 + f) * 0.07) * (k < n ? 1 : 0) + bow * Math.sin(Math.PI * u); hx = x0 + (x1 - x0) * u + nx * o; hy = y0 + (y1 - y0) * u + ny * o; path.lineTo(hx, hy); }
      g.lineJoin = g.lineCap = 'round';
      for (const [w, al, c] of [[0.34, 0.3, color], [0.15, 0.8, color], [0.055, 1, '#ffffff']]) { g.globalAlpha = al * a1; g.lineWidth = w * (0.4 + 0.6 * a1); g.strokeStyle = c; g.stroke(path); }
      glow(g, hx, hy, 0.55 + 0.35 * (1 - a1), color, a1); glow(g, hx, hy, 0.25, '#ffffff', a1);
    }, true);
  }
  /** La boule magique se charge : anneau de six couleurs qui tourne de plus en plus vite. */
  charge(i, delay, dur) {
    const x = cx(i), y = cy(i);
    this.gather(x, y, 2.4, RAINBOW, delay, dur, 18);
    this.add(delay, dur + 500, (g, p) => { const a = Math.min(1, p * 4) * Math.min(1, (1 - p) * 2.5); RAINBOW.forEach((c, k) => { const t = k / 6 * TAU + p * p * 14; for (let m = 0; m < 5; m++) glow(g, x + Math.cos(t - m * 0.13) * 0.72, y + Math.sin(t - m * 0.13) * 0.72, 0.3 - m * 0.04, m ? c : '#ffffff', a * (1 - m / 5)); }); }, true);
    this.rays(x, y, 3.2, '#c07bff', delay + dur * 0.5, dur + 500, 0.7);
  }

  // ---------- Naissance d'un bonbon spécial ----------
  /** kind : 'h', 'v', 'w', 'f' ou 'b'. La lumière des bonbons fusionnés converge, puis chaque type a sa signature. */
  birth(i, kind, color, from, delay) {
    const x = cx(i), y = cy(i), t0 = delay, magic = kind === 'b';
    for (const j of from) if (j !== i) {
      const x0 = cx(j) - x, y0 = cy(j) - y, d = Math.hypot(x0, y0), a = Math.atan2(y0, x0);
      this.add(0, t0 + 60, (g, p) => { for (let k = 0; k < 7; k++) { const u = clamp(p - k * 0.045), e = u * u, dd = d * (1 - e), aa = a + e * 2.2; glow(g, x + Math.cos(aa) * dd, y + Math.sin(aa) * dd, 0.42 - k * 0.045, k ? color : '#ffffff', 0.8 * (1 - k / 7)); } }, true);
    }
    if (magic) this.dim(0, 1300, 0.6);
    this.shade(x, y, magic ? 5 : 2.2, t0 - 120, magic ? 1450 : 780, 0.85);
    this.rays(x, y, magic ? 4.2 : 2.6, magic ? '#ffd9ff' : color, t0, magic ? 1300 : 850, 0.9);
    this.add(t0, 620, (g, p) => { const e = out(p); glow(g, x, y, 0.8 + 1.1 * e, '#ffffff', 0.85 * (1 - clamp(p / 0.45))); ring(g, x, y, 0.4 + 1.5 * e, 0.28 * (1 - p), color, 1 - p); ring(g, x, y, 0.3 + e, 0.12 * (1 - p), '#ffffff', 1 - p); }, true);
    this.twinkle(x, y, magic ? 2 : 1.1, magic ? '#ffffff' : color, t0 + 60, magic ? 16 : 7);
    if (kind === 'h' || kind === 'v') { // deux lames de lumière dans le sens du futur rayon
      this.add(t0 + 40, 520, (g, p) => { const e = out(p), l = 3.4 * e; g.fillStyle = '#ffffff'; for (const [w, a, c] of [[0.24, 0.6, color], [0.08, 1, '#ffffff']]) { g.globalAlpha = a * (1 - p); g.fillStyle = c; g.beginPath(); g.ellipse(x, y, kind === 'h' ? l : w * (1 - p), kind === 'h' ? w * (1 - p) : l, 0, 0, TAU); g.fill(); } }, true);
    } else if (kind === 'w') { this.embers(x, y, FIRE, t0, 20, 6, 950, 3); this.add(t0, 600, (g, p) => glow(g, x, y, 1.5, FIRE, 0.7 * (1 - p)), true); } // la mèche prend feu
    else if (kind === 'f') { // tourbillon de l'hélice
      this.add(t0, 760, (g, p) => { for (let b = 0; b < 3; b++) for (let k = 0; k < 9; k++) { const u = clamp(p * 1.25 - k * 0.022); if (!u) continue; const a = b * TAU / 3 + u * 9, d = 0.3 + 1.3 * u; glow(g, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6 - u * 0.5, 0.26 - k * 0.022, k ? color : '#ffffff', (1 - p) * (1 - k / 9)); } }, true);
    } else if (magic) { // couronne arc-en-ciel
      this.add(t0, 1100, (g, p) => { const e = out(p); RAINBOW.forEach((c, k) => { ring(g, x, y, 0.4 + (2.4 + k * 0.16) * e, 0.17 * (1 - p), c, 1 - p); for (let m = 0; m < 6; m++) { const a = k / 6 * TAU + e * 6 - m * 0.1; glow(g, x + Math.cos(a) * 1.7 * e, y + Math.sin(a) * 1.7 * e, 0.34 - m * 0.045, c, (1 - p) * (1 - m / 6)); } }); }, true);
      RAINBOW.forEach(c => this.embers(x, y, c, t0, 5, 7, 1000, 2));
    }
  }
  /** Deux bonbons spéciaux se cherchent, tournent l'un autour de l'autre et fusionnent. */
  fuse(a, b, ca, cb, dur) {
    const x = (cx(a) + cx(b)) / 2, y = (cy(a) + cy(b)) / 2;
    this.dim(0, dur + 900, 0.7); this.gather(x, y, 3.6, [ca, cb, '#ffffff'], 0, dur, 26); this.rays(x, y, 4.5, GOLD, dur * 0.45, dur * 1.3, 0.8);
    this.add(dur - 40, 520, (g, p) => { glow(g, x, y, 1 + 2.6 * out(p), '#ffffff', 0.8 * (1 - p)); ring(g, x, y, 3.4 * out(p), 0.35 * (1 - p), cb, 1 - p); }, true);
  }
  // ---------- Récompenses ----------
  /** Une lueur s'envole vers un élément de l'écran (objectif, gardien), puis y éclate. */
  orb(i, el, color, delay, dur) { // el : élément visé, ou sa place [x, y] en cases
    const x0 = cx(i), y0 = cy(i), side = rnd(-2.2, 2.2); let to = Array.isArray(el) ? el : null;
    this.add(delay, dur, (g, p) => {
      if (!to) { const b = this.home.getBoundingClientRect(), r = el.getBoundingClientRect(), s = b.width / W; to = [(r.left + r.width / 2 - b.left) / s, (r.top + r.height / 2 - b.top) / s]; }
      const mx = (x0 + to[0]) / 2 + side, my = Math.max(y0, to[1]) + 0.6;
      for (let k = 0; k < 8; k++) { const u = clamp(p - k * 0.022) ** 1.7, v = 1 - u; glow(g, v * v * x0 + 2 * u * v * mx + u * u * to[0], v * v * y0 + 2 * u * v * my + u * u * to[1], 0.36 - k * 0.036, k ? color : '#ffffff', 1 - k / 8); }
    });
    this.add(delay + dur, 380, (g, p) => { if (to) { glow(g, to[0], to[1], 0.4 + 0.7 * out(p), color, 0.9 * (1 - p)); ring(g, to[0], to[1], 0.8 * out(p), 0.14 * (1 - p), color, 1 - p); } });
  }
  /** Traînée de poussière lumineuse le long d'un trajet at(u) -> [x, y], ou d'une liste de points régulièrement espacés. */
  trail(at, color, delay, dur) {
    if (Array.isArray(at)) { const P = at, n = P.length - 1; at = u => { const k = Math.min(n - 1, u * n | 0), t = u * n - k; return P[k].map((v, m) => v + (P[k + 1][m] - v) * t); }; }
    this.add(delay, dur + 260, (g, raw) => { const p = raw * (dur + 260) / dur; for (let k = 1; k < 14; k++) { const u = p - k * 0.035; if (u <= 0 || u > 1) continue; const [x, y] = at(u); glow(g, x + Math.sin(k * 5) * 0.12, y + Math.cos(k * 7) * 0.12, 0.36 - k * 0.018, k % 3 ? color : '#ffffff', 0.75 * (1 - k / 14)); } });
  }
  /** Victoire : fusées, bouquets et pluie de confettis. */
  party() {
    const v = this.view ?? { l: 0, r: W, t: -5, b: H + 4 };
    for (let n = 0; n < 6; n++) {
      const x = rnd(0.8, W - 0.8), y = rnd(-1.5, 3.5), c = RAINBOW[n], d = n * 230;
      this.add(d, 420, (g, p) => { const e = out(p), yy = H + 2 + (y - H - 2) * e; for (let k = 0; k < 7; k++) glow(g, x, yy + k * 0.3 * (1 - p), 0.26 - k * 0.03, k ? GOLD : FIRE, 1 - k / 7); });
      this.add(d + 400, 600, (g, p) => { glow(g, x, y, 1 + 2 * out(p), c, 0.7 * (1 - p)); ring(g, x, y, 2.4 * out(p), 0.14 * (1 - p), c, 0.7 * (1 - p)); });
      this.embers(x, y, c, d + 400, 34, 9, 1300, 1); this.twinkle(x, y, 2.2, c, d + 700, 6);
    }
    const bits = Array.from({ length: this.many(70) }, (_, k) => ({ x: rnd(v.l, v.r), y: v.t - rnd(0.3, 6), v: rnd(3.2, 5.5), w: rnd(3, 9), f: rnd(0, TAU), r: rnd(0.1, 0.19), c: RAINBOW[k % 6] }));
    this.add(150, 3600, (g, p, t) => {
      for (const b of bits) { const y = b.y + b.v * t; if (y < v.t - 0.5 || y > v.b + 0.5) continue; g.save(); g.translate(b.x + Math.sin(t * 2.2 + b.f) * 0.5, y); g.rotate(b.f + t * 1.5); g.scale(1, Math.cos(t * b.w + b.f)); g.globalAlpha = Math.min(1, (1 - p) * 4); g.fillStyle = b.c; g.fillRect(-b.r, -b.r * 0.6, b.r * 2, b.r * 1.2); g.restore(); }
    });
  }
}

// ---------- L'atelier des effets ----------
// Les effets se dessinent dans un fil à part, quand le navigateur sait le faire : l'animation du jeu et celle des effets ne s'attendent plus l'une l'autre.
// Safari garde le dessin dans la page, où il est déjà fluide.
if (DEHORS && self instanceof WorkerGlobalScope) {
  chauffer(); let fx = null, recu = 0;
  self.onmessage = ({ data: { toile, lieu, image, ordres, n, t, reglage } }) => {
    if (image) return recevoirImage(...image);
    if (toile) { fx?.stop(); fx = new (class extends Fx { montrer(oui) { if (!oui) self.postMessage(recu); } mesurer() {} })(toile); }
    if (lieu) fx.lieu = lieu; if (reglage) fx.regler(reglage.plein);
    if (!ordres) return;
    recu = n; fx.heure = t - performance.timeOrigin; // le temps de route est rattrapé
    for (const [nom, ...a] of ordres) fx[nom](...a); fx.heure = null; if (!fx.items.length) self.postMessage(recu);
  };
  self.postMessage('pret');
}
let atelier = null, pret = false, distant = null;
/** Ouvre l'atelier et prépare les teintes ; à appeler quand la page est tranquille. */
export function preparerFx() {
  if (atelier) return; atelier = true;
  if (!/Chrome\//.test(navigator.userAgent) || typeof Worker === 'undefined' || !HTMLCanvasElement.prototype.transferControlToOffscreen || navigator.hardwareConcurrency < 4) return chauffer();
  try {
    atelier = new Worker(new URL('fx.js', import.meta.url), { type: 'module' }); atelier.onerror = () => { pret = false; };
    atelier.onmessage = ({ data }) => { if (data === 'pret') { pret = true; versAtelier((k, b) => atelier.postMessage({ image: [k, b] }, [b])); } else if (data === distant?.n && !distant.ordres.length) distant.montrer(false); };
  } catch { chauffer(); }
}
/** Mêmes méthodes que Fx ; les ordres d'un même instant partent ensemble. */
class FxLoin {
  constructor(canvas, home) { distant = this; this.c = canvas; this.home = home; this.ordres = []; this.n = 0; this.buts = new Map(); this.montrer(false); const toile = canvas.transferControlToOffscreen(); atelier.postMessage({ toile }, [toile]); }
  /** Repère d'avance les objectifs visés par les lueurs, page au repos, plutôt qu'en pleine cascade. */
  regler(plein) { atelier.postMessage({ reglage: { plein } }); }
  viser(els) { for (const el of els) this.but(el); }
  montrer(oui) { if (this.vu === oui) return; this.vu = oui; this.c.style.visibility = oui ? 'visible' : 'hidden'; }
  mesurer() { this.lieu = null; this.buts.clear(); if (this.vu) this.placer(); }
  placer() { if (this.lieu) return; this.lieu = situer(this.c, this.home); atelier.postMessage({ lieu: this.lieu }); }
  dire(...ordre) {
    if (this.ordres.push(ordre) > 1) return;
    const t = performance.timeOrigin + performance.now();
    queueMicrotask(() => { const ordres = this.ordres; if (!ordres.length || distant !== this) return; this.ordres = []; this.placer(); this.montrer(true); atelier.postMessage({ ordres, n: ++this.n, t });
      clearTimeout(this.garde); this.garde = setTimeout(() => this.montrer(false), 8000); }); // garde-fou : aucun effet ne dure autant
  }
  stop() { clearTimeout(this.garde); this.ordres = []; this.n++; this.montrer(false); if (distant === this) atelier.postMessage({ ordres: [['stop']], n: this.n, t: 0 }); }
  but(el) {
    let to = this.buts.get(el); if (!to) { this.placer(); const r = el.getBoundingClientRect(), o = this.c.getBoundingClientRect(), { x, y, l } = this.lieu, s = l / W; this.buts.set(el, to = [(r.left + r.width / 2 - o.left - x) / s, (r.top + r.height / 2 - o.top - y) / s]); }
    return to;
  }
  orb(i, el, ...a) { this.dire('orb', i, this.but(el), ...a); }
  trail(at, ...a) { this.dire('trail', Array.from({ length: 41 }, (_, k) => at(k / 40)), ...a); }
}
for (const nom of ['shade', 'dim', 'embers', 'twinkle', 'rays', 'gather', 'fire', 'burst', 'beam', 'blast', 'shatter', 'bolt', 'charge', 'birth', 'fuse', 'party']) FxLoin.prototype[nom] = function (...a) { this.dire(nom, ...a); };
/** Effets d'une partie : dans l'atelier s'il est prêt, sinon dans la page. */
export const ouvrirFx = (canvas, home) => { preparerFx(); return pret ? new FxLoin(canvas, home) : new Fx(canvas, home); };
