// Sons synthétisés en couches (choc, matière, note). Doux à l'oreille : pas d'aigus stridents ; l'impact vient du grave et du contraste.
import { S } from './api.js';
let ac, dry, wet, boom, drive, to; // dry : sons courants ; boom : explosions ; to : sortie des sons en cours de création
function init() {
  if (ac) return;
  ac = new AudioContext(); connect(ac, true);
}
/** Prépare la sortie d'un contexte audio (exporté pour les mesures hors ligne). */
export function connect(ctx, plusTard) { // plusTard : l'écho, long à calculer, arrive juste après, une oreille à la fois
  ac = ctx;
  // Deux filtres en série coupent ce qui pique ; le limiteur évite les à-coups quand les sons s'empilent.
  const comp = ctx.createDynamicsCompressor(), out = ctx.createGain(), cut = [0, 1].map(() => { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2600; f.Q.value = 0.5; return f; });
  comp.threshold.value = -14; comp.knee.value = 14; comp.ratio.value = 5; comp.attack.value = 0.006; comp.release.value = 0.2;
  out.gain.value = 0.62;
  dry = ctx.createGain(); dry.gain.value = 0.9; dry.connect(cut[0]).connect(cut[1]).connect(comp).connect(out).connect(ctx.destination);
  // Explosions : une légère saturation leur donne du corps même sur le petit haut-parleur d'un téléphone, qui ne rend pas le grave.
  boom = ctx.createGain(); drive = ctx.createWaveShaper(); drive.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 2.6) * 0.8);
  const body = ctx.createBiquadFilter(); body.type = 'lowpass'; body.frequency.value = 1700; body.Q.value = 0.5;
  boom.connect(drive).connect(body).connect(comp); to = dry;
  const n = ctx.sampleRate * 1.3, buf = ctx.createBuffer(2, n, ctx.sampleRate), conv = ctx.createConvolver();
  const oreille = c => { const d = buf.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { y += ((Math.random() * 2 - 1) - y) * 0.35; d[i] = y * (1 - i / n) ** 3.2; } if (c) conv.buffer = buf; };
  if (plusTard) [0, 1].forEach(c => setTimeout(oreille, 60 + c * 60, c)); else { oreille(0); oreille(1); }
  wet = ctx.createGain(); wet.gain.value = 0.22; wet.connect(conv).connect(dry);
}
const at = d => ac.currentTime + 0.005 + d;
function env(t, v, a, d, send = 1) {
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  g.connect(to); if (send) g.connect(wet);
  return g;
}
function osc(f0, f1, t, d, v, a = 0.014, type = 'sine', glide = d) {
  const o = ac.createOscillator(); o.type = type;
  o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + glide);
  o.connect(env(t, v, a, d)); o.start(t); o.stop(t + a + d + 0.02);
}
/** Maillet feutré : fondamentale et un peu d'octave, sans harmonique métallique. */
const mallet = (f, d = 0, v = 0.2, len = 0.38) => { const t = at(d); osc(f, f, t, len, v); osc(f * 2, f * 2, t, len * 0.4, v * 0.1); };
const bell = (f, d = 0, v = 0.1, len = 0.7) => { const t = at(d); osc(f, f, t, len, v, 0.025); osc(f * 2, f * 2, t, len * 0.5, v * 0.08, 0.025); };
const bubble = (f, d = 0, v = 0.13) => osc(f * 0.75, f * 1.15, at(d), 0.1, v, 0.018, 'sine', 0.09);
let nb;
/** Bruit blanc partagé par tous les souffles. */
function noise() {
  if (nb?.sampleRate !== ac.sampleRate) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
}
function breath(d, len, f0, f1, v, q = 1.2) {
  const t = at(d), s = ac.createBufferSource(), f = ac.createBiquadFilter();
  noise();
  s.buffer = nb; s.loop = true; f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len);
  s.connect(f).connect(env(t, v, len * 0.25, len * 0.75)); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.05);
}
/** Choc sourd : souffle filtré qui s'assombrit très vite. */
function thud(d, len, f0, f1, v, a = 0.004) {
  const t = at(d), s = ac.createBufferSource(), f = ac.createBiquadFilter();
  noise(); s.buffer = nb; s.loop = true; f.type = 'lowpass'; f.Q.value = 0.4;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len);
  s.connect(f).connect(env(t, v, a, len)); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.05);
}
const rnd = (a, b) => a + Math.random() * (b - a);
// En jeu, les sons se fabriquent par petits morceaux entre deux images : une explosion en demande plus de cent d'un coup.
const file = []; let enJeu = false, prevu = false;
const suivant = () => { prevu = true; setTimeout(() => { prevu = false; enJeu = true; const t = performance.now(); do { try { file.shift()?.(); } catch { /* audio indisponible */ } } while (file.length && performance.now() - t < 3); enJeu = false; if (file.length) suivant(); }); };
/** Grain court : éclat de sucre, débris. Ceux qui s'entendront plus tard attendent leur tour. */
const grain = (d, f, v, len = 0.04) => {
  if (!enJeu || d < 0.1) return breath(d, len, f, f * 0.6, v, 1.1);
  const t = ac.currentTime + d; file.push(() => breath(Math.max(0, t - ac.currentTime), len, f, f * 0.6, v, 1.1));
};
/** Une vraie explosion : tout le reste s'efface un instant, puis choc, souffle, grondement et débris qui retombent. */
let lastBoom = -1;
function explode(d, size = 1, power = 1) {
  const t = at(d), g = dry.gain, near = Math.abs(t - lastBoom) < 0.25, v = power * (near ? 0.4 : 0.8); // plusieurs à la fois : elles se fondent en une seule
  lastBoom = t;
  g.setTargetAtTime(0.3, t, 0.012); g.setTargetAtTime(0.9, t + 0.2 + size * 0.06, 0.16);
  to = boom;
  osc(210, 46, t, 0.34 + size * 0.08, 0.62 * v, 0.004, 'triangle', 0.2);
  thud(d, 0.3 + size * 0.08, 2000, 160, 0.75 * v);
  thud(d + 0.03, 0.75 + size * 0.2, 420, 80, 0.5 * v, 0.05);
  to = dry;
  if (power > 0.6 && !near) for (let i = 0; i < 5 + size * 3; i++) crunch(d + 0.03 + Math.random() * (0.2 + size * 0.05), 0.17); // tous les bonbons brisés d'un coup
  for (let i = 0; i < 7 + size * 3; i++) { const u = Math.random(); grain(d + 0.16 + u * (0.45 + size * 0.12), rnd(450, 1300), 0.16 * (1.1 - u), rnd(0.03, 0.07)); }
}
const PENTA = [0, 2, 4, 7, 9];
/** Do majeur pentatonique à partir du do central ; au-delà de la dixième note on redescend d'une octave : jamais plus haut que 880 Hz. */
const note = n => { while (n > 9) n -= 5; return 261.6 * 2 ** (((n / 5) | 0) + PENTA[n % 5] / 12); };
/** Croquant : le bonbon se brise en deux ou trois petits éclats, jamais deux fois pareil. */
const crunch = (d, v = 0.16) => { for (let i = 0; i < 3; i++) grain(d + i * rnd(0.014, 0.026), rnd(750, 1500), v * (1 - i * 0.25), 0.035); };
let riff = 0;
const RIFFS = [[0, 2, 4], [0, 1, 3], [2, 0, 4], [0, 3, 2]];
export const SOUNDS = {
  tap: () => { mallet(note(2), 0, 0.07, 0.12); grain(0, 700, 0.04, 0.02); },
  pick: () => bubble(rnd(380, 450), 0, 0.06),
  swap: () => { breath(0, 0.2, 380, 950, 0.08); bubble(rnd(300, 360), 0.02, 0.07); bubble(rnd(400, 460), 0.1, 0.05); },
  bad: () => { osc(170, 120, at(0), 0.14, 0.16, 0.008); osc(150, 100, at(0.12), 0.18, 0.15, 0.008); },
  /** Croquant, bulle et petite mélodie. Chaque cascade monte d'un cran, avec une basse et un choc de plus en plus présents. */
  pop: (mult = 1, count = 3) => {
    const n = Math.min(mult - 1, 5), r = RIFFS[riff++ % RIFFS.length];
    for (let i = 0; i < Math.min(count, 5); i++) { crunch(i * 0.045, 0.2); bubble(note(n + i % 3) * rnd(0.97, 1.03), i * 0.045, 0.09); }
    r.forEach((k, i) => mallet(note(n + k), i * 0.075, 0.17 - i * 0.03, 0.4));
    mallet(note(n % 5) / 2, 0, 0.16, 0.35);
    if (mult > 1) { thud(0, 0.16, 900, 140, Math.min(0.16 + mult * 0.05, 0.4)); bell(note(n + 4), 0.24, 0.06, 0.6); }
    if (mult > 3) [0, 2, 4].forEach(k => bell(note(n + k), 0.32, 0.045, 0.9));
  },
  /** Départ claqué, puis le rayon file en descendant. */
  stripe: d => {
    thud(d, 0.14, 1500, 200, 0.4); osc(760, 170, at(d), 0.36, 0.11, 0.008, 'triangle', 0.32); osc(764, 255, at(d + 0.02), 0.34, 0.07, 0.01, 'triangle', 0.3);
    breath(d, 0.5, 500, 1900, 0.2, 0.7); for (let i = 0; i < 6; i++) crunch(d + 0.05 + i * 0.05, 0.1);
  },
  wrap: (d, size = 1) => { explode(d, size); if (size > 3) { to = boom; thud(d + 0.12, 1.3, 520, 60, 0.55, 0.03); osc(95, 34, at(d + 0.1), 0.9, 0.5, 0.01, 'triangle', 0.6); to = dry; } }, // la double bombe gronde une seconde fois, plus grave
  /** Le bonbon explosif se gonfle avant de partir. */
  charge: (d, len = 0.2) => { breath(d, len, 220, 900, 0.1, 0.9); osc(120, 330, at(d), len, 0.12, len * 0.45, 'triangle', len * 0.9); },
  /** Vrombissement d'hélice qui monte, puis un impact. */
  fly: d => {
    for (let i = 0; i < 11; i++) bubble(210 + i * 24 + (i % 2) * 40, d + i * 0.071, 0.07);
    breath(d, 0.8, 300, 1100, 0.09, 1.1); thud(d + 0.82, 0.18, 1200, 150, 0.35); crunch(d + 0.83, 0.16); bell(note(6), d + 0.84, 0.05, 0.45);
  },
  /** Montée électrique, pluie d'étincelles accordées, puis souffle final. */
  bomb: (d, count = 8, pas = 0.045, charge = 0.36, transforme = false) => { // une note par laser ; transforme : un accord au lieu du souffle
    osc(90, 360, at(d), charge + 0.06, 0.18, 0.12, 'triangle', charge + 0.04); osc(136, 540, at(d), charge + 0.04, 0.07, 0.15, 'triangle', charge + 0.02);
    const n = Math.min(count, 12);
    const e = pas * count / n || pas; for (let i = 0; i < n; i++) { mallet(note((i * 2) % 9), d + charge + i * e, 0.085, 0.3); grain(d + charge + i * e, rnd(700, 1400), 0.12); }
    if (transforme) [0, 2, 4, 7].forEach((x, i) => bell(note(x), d + charge + n * e + i * 0.07, 0.07, 0.7)); else explode(d + charge + 0.06 + n * e, 0.6, 0.65);
  },
  /** Naissance d'un bonbon spécial : aspiration, éclosion ronde, puis arpège qui monte. big = 2 pour la boule magique. */
  make: (d = 0, big = 1) => {
    breath(0, Math.max(0.24, d), 260, 1300, 0.11); osc(150, 420, at(0), Math.max(0.2, d), 0.08, 0.08, 'triangle');
    thud(d, 0.22, 900, 130, 0.3); osc(130.8 * big, 130.8, at(d), 0.5, 0.15, 0.01);
    (big > 1 ? [0, 2, 4, 5, 7, 9] : [2, 4, 5, 7]).forEach((n, i) => { bell(note(n), d + i * 0.06, 0.075, 0.55 + i * 0.1); mallet(note(n) / 2, d + i * 0.06, 0.05, 0.3); });
    for (let i = 0; i < 5 * big; i++) grain(d + 0.1 + i * 0.05, rnd(900, 1700), 0.06);
  },
  /** Deux bonbons spéciaux tournent et fusionnent : la tension monte. */
  fuse: () => { osc(98, 392, at(0), 0.66, 0.2, 0.28, 'triangle', 0.65); osc(147, 588, at(0), 0.64, 0.08, 0.3, 'triangle', 0.63); breath(0, 0.68, 220, 1300, 0.16); for (let i = 0; i < 8; i++) bubble(note(i % 7) * 0.8, 0.64 * Math.sqrt(i / 8), 0.06); },
  crate: d => { thud(d, 0.13, 1100, 180, 0.42); mallet(rnd(145, 170), d, 0.17, 0.14); for (let i = 0; i < 4; i++) grain(d + 0.03 + i * rnd(0.02, 0.04), rnd(500, 1100), 0.15); },
  pompe: (d = 0) => { breath(d, 0.22, 300, 1000, 0.12); osc(180, 330, at(d), 0.22, 0.1, 0.06); },
  bulle: (d = 0) => { bubble(rnd(420, 520), d, 0.09); bubble(rnd(620, 760), d + 0.07, 0.06); },
  lock: () => { mallet(note(4), 0, 0.09, 0.14); bell(note(6), 0.06, 0.05, 0.3); grain(0, 1100, 0.08); },
  train: () => { for (let i = 0; i < 4; i++) breath(i * 0.09, 0.08, 500, 900, 0.09); [note(2), note(4)].forEach(f => osc(f / 2, f / 2, at(0.05), 0.32, 0.06, 0.05)); },
  miroir: () => { [6, 7, 8].forEach((n, i) => bell(note(n), i * 0.06, 0.05, 0.4)); },
  spread: () => { osc(140, 95, at(0), 0.3, 0.14, 0.04); [230, 190, 215].forEach((f, i) => bubble(f, 0.06 + i * 0.09, 0.09)); },
  jelly: d => { osc(280, 150, at(d), 0.18, 0.11, 0.015); bubble(240, d + 0.07, 0.07); },
  cherry: () => { [3, 5, 7, 8].forEach((n, i) => { bell(note(n), i * 0.09, 0.08, 0.7); mallet(note(n) / 2, i * 0.09, 0.08, 0.3); }); },
  land: () => { thud(0, 0.07, 500, 120, 0.12); thud(0.05, 0.06, 420, 110, 0.07); },
  shuffle: () => { breath(0, 0.55, 280, 1100, 0.12); for (let i = 0; i < 9; i++) { bubble(note((i * 3) % 7), i * 0.055, 0.06); if (i % 2) grain(i * 0.055, rnd(600, 1100), 0.08); } },
  win: () => {
    explode(0, 0.4, 0.5); [0, 2, 3, 5, 7].forEach((n, i) => { mallet(note(n), 0.1 + i * 0.11, 0.17, 0.6); mallet(note(n % 5) / 2, 0.1 + i * 0.11, 0.1, 0.4); });
    [0, 3, 5, 7].forEach(n => bell(note(n), 0.72, 0.07, 1.4)); osc(130.8, 130.8, at(0.72), 1.2, 0.14, 0.03);
  },
  lose: () => [4, 3, 2, 0].forEach((n, i) => { mallet(note(n) * 0.75, i * 0.2, 0.14, 0.55); osc(note(n) * 0.375, note(n) * 0.36, at(i * 0.2), 0.4, 0.09, 0.03); }),
  star: d => { bell(note(5 + d), d * 0.26, 0.1, 0.9); mallet(note(d) , d * 0.26, 0.12, 0.4); thud(d * 0.26, 0.14, 900, 150, 0.25); },
  coin: () => { bell(note(6), 0, 0.07, 0.35); bell(note(8), 0.08, 0.075, 0.6); grain(0, 1300, 0.06); grain(0.08, 1500, 0.05); },
};
// ---------- Vibreur ----------
const BUZZ = { stripe: 18, wrap: [90, 30, 45, 30, 25], bomb: 45, crate: 10, bad: 12, make: 22, fuse: [20, 60, 20, 60, 40], cherry: 20, win: [30, 60, 40], lose: 60 };
export const buzz = v => { try { navigator.vibrate?.(v); } catch { /* sans vibreur */ } };
let lastBuzz = 0;
function shake(name, d) {
  const v = S.opts.vibrate && BUZZ[name]; if (!v) return;
  setTimeout(() => { if (Date.now() - lastBuzz < 90) return; lastBuzz = Date.now(); buzz(v); }, typeof d === 'number' ? d * 1000 : 0);
}
// ---------- Musique ----------
// Nappe très douce sur quatre accords, avec quelques notes au hasard de la gamme : jamais deux fois la même boucle.
const CHORDS = [[130.8, 196, 329.6], [110, 164.8, 261.6], [87.3, 174.6, 220], [98, 146.8, 246.9]], BAR = 4;
let song = 0, bar = 0, next = 0;
export function musicBar(t) {
  CHORDS[bar % 4].forEach(f => osc(f, f, t, BAR, 0.028, 1.4));
  for (let k = 0; k < 4; k++) if (Math.random() < 0.6) { const f = note(2 + (Math.random() * 6 | 0)), at = t + 0.4 + k * BAR / 4; osc(f, f, at, 0.9, 0.022, 0.04); }
  bar++;
}
export function music(on) {
  clearInterval(song); song = 0;
  if (!on) return;
  try { init(); if (ac.state === 'suspended' && !document.hidden) ac.resume(); } catch { return; }
  next = Math.max(next, ac.currentTime + 0.1);
  const fill = () => { if (ac.state !== 'running') return; next = Math.max(next, ac.currentTime + 0.05); while (next < ac.currentTime + 1.5) { musicBar(next); next += BAR; } };
  song = setInterval(fill, 500);
}
export function play(name, ...args) {
  shake(name, args[0]);
  if (S.mute) return;
  try { init(); if (ac.state === 'suspended') ac.resume(); file.push(() => SOUNDS[name](...args)); if (!prevu && !enJeu) suivant(); } catch { /* audio indisponible */ }
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (ac?.suspend) document.hidden ? ac.suspend() : ac.resume(); });
