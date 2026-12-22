// Sons synthétisés : maillets doux, bulles et souffles, avec une légère réverbération.
import { S } from './api.js';
let ac, dry, wet;
function init() {
  if (ac) return;
  ac = new AudioContext(); connect(ac);
}
/** Prépare la sortie d'un contexte audio (exporté pour les mesures hors ligne). */
export function connect(ctx) {
  ac = ctx;
  const comp = ctx.createDynamicsCompressor(), soft = ctx.createBiquadFilter();
  comp.threshold.value = -16; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.18;
  soft.type = 'lowpass'; soft.frequency.value = 7500;
  dry = ctx.createGain(); dry.gain.value = 1.1; dry.connect(soft).connect(comp).connect(ctx.destination);
  const n = ctx.sampleRate * 1.3, buf = ctx.createBuffer(2, n, ctx.sampleRate), conv = ctx.createConvolver();
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { y += ((Math.random() * 2 - 1) - y) * 0.35; d[i] = y * (1 - i / n) ** 3.2; } }
  conv.buffer = buf; wet = ctx.createGain(); wet.gain.value = 0.3; wet.connect(conv).connect(dry);
}
const at = d => ac.currentTime + 0.005 + d;
function env(t, v, a, d, send = 1) {
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  g.connect(dry); if (send) g.connect(wet);
  return g;
}
function osc(f0, f1, t, d, v, a = 0.004, type = 'sine', glide = d) {
  const o = ac.createOscillator(); o.type = type;
  o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + glide);
  o.connect(env(t, v, a, d)); o.start(t); o.stop(t + a + d + 0.02);
}
/** Maillet : fondamentale chaude + harmonique brève, comme un marimba. */
const mallet = (f, d = 0, v = 0.2, len = 0.38) => { const t = at(d); osc(f, f, t, len, v); osc(f * 3.93, f * 3.93, t, 0.07, v * 0.22); };
const bell = (f, d = 0, v = 0.1, len = 0.7) => { const t = at(d); osc(f, f, t, len, v); osc(f * 2.76, f * 2.76, t, len * 0.35, v * 0.25); };
const bubble = (f, d = 0, v = 0.13) => osc(f * 0.62, f * 1.5, at(d), 0.085, v, 0.006, 'sine', 0.07);
let nb;
function breath(d, len, f0, f1, v, q = 1.2) {
  const t = at(d), s = ac.createBufferSource(), f = ac.createBiquadFilter();
  if (nb?.sampleRate !== ac.sampleRate) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
  s.buffer = nb; s.loop = true; f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len);
  s.connect(f).connect(env(t, v, len * 0.25, len * 0.75)); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.05);
}
const PENTA = [0, 2, 4, 7, 9], note = n => 392 * 2 ** (((n / 5) | 0) + PENTA[n % 5] / 12); // sol majeur pentatonique
export const SOUNDS = {
  tap: () => mallet(note(4), 0, 0.09, 0.14),
  pick: () => bubble(700, 0, 0.06),
  swap: () => { breath(0, 0.15, 700, 1700, 0.07); bubble(520, 0.02, 0.05); },
  bad: () => { mallet(247, 0, 0.13, 0.2); mallet(208, 0.09, 0.12, 0.25); },
  /** Plus la cascade est longue, plus la mélodie monte. */
  pop: (mult = 1, count = 3) => {
    const n = Math.min(mult, 9);
    for (let i = 0; i < Math.min(count, 6); i++) bubble(note(n + i % 3) * 1.1, i * 0.032, 0.1);
    mallet(note(n), 0, 0.2); mallet(note(n + 2), 0.055, 0.13);
  },
  stripe: d => { breath(d, 0.34, 600, 4200, 0.16, 0.9); for (let i = 0; i < 6; i++) mallet(note(3 + i), d + i * 0.032, 0.075, 0.22); },
  wrap: d => { osc(170, 52, at(d), 0.34, 0.36, 0.006); breath(d, 0.26, 900, 220, 0.16, 0.6); [6, 8, 10].forEach((n, i) => bell(note(n), d + 0.06 + i * 0.05, 0.05, 0.5)); },
  /** Petit vrombissement qui monte, puis un tintement à l'arrivée. */
  fly: d => { breath(d, 0.42, 500, 2600, 0.1, 1.6); for (let i = 0; i < 7; i++) bubble(330 + i * 45, d + i * 0.055, 0.055); bell(note(9), d + 0.45, 0.07, 0.4); },
  bomb: (d, count = 8) => { osc(130, 390, at(d), 0.45, 0.13, 0.08); for (let i = 0; i < Math.min(count, 14); i++) bell(note(i % 12), d + 0.05 + i * 0.03, 0.07, 0.45); },
  make: () => { bell(note(8), 0.1, 0.09, 0.6); bell(note(10), 0.19, 0.1, 0.8); },
  crate: d => { breath(d, 0.09, 1500, 500, 0.22, 0.8); mallet(196, d, 0.16, 0.12); breath(d + 0.05, 0.07, 2100, 900, 0.1, 0.8); },
  spread: () => { osc(150, 95, at(0), 0.3, 0.16, 0.03); bubble(240, 0.08, 0.1); bubble(200, 0.17, 0.09); },
  jelly: d => osc(300, 170, at(d), 0.14, 0.11, 0.01),
  cherry: () => [5, 7, 9, 12].forEach((n, i) => bell(note(n), i * 0.07, 0.11, 0.7)),
  land: () => osc(135, 85, at(0), 0.07, 0.07),
  shuffle: () => { breath(0, 0.45, 400, 2400, 0.12); for (let i = 0; i < 7; i++) bubble(note((i * 3) % 8), i * 0.055, 0.07); },
  win: () => { [0, 2, 3, 5, 7, 10].forEach((n, i) => { mallet(note(n), i * 0.095, 0.19, 0.5); bell(note(n + 5), i * 0.095, 0.05, 0.8); }); [5, 7, 8].forEach(n => mallet(note(n), 0.62, 0.12, 1)); },
  lose: () => [4, 3, 2, 0].forEach((n, i) => mallet(note(n) / 2, i * 0.17, 0.17, 0.55)),
  star: d => { bell(note(7 + d * 2), d * 0.2, 0.13, 0.9); breath(d * 0.2, 0.2, 2500, 6000, 0.04); },
  coin: () => { bell(1319, 0, 0.09, 0.3); bell(1760, 0.07, 0.1, 0.6); },
};
export function play(name, ...args) {
  if (S.mute) return;
  try { init(); if (ac.state === 'suspended') ac.resume(); SOUNDS[name](...args); } catch { /* audio indisponible */ }
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (ac?.suspend) document.hidden ? ac.suspend() : ac.resume(); });
