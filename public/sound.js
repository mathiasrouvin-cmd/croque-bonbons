// Sons synthétisés, volontairement feutrés : registre grave et moyen, départs progressifs, aigus coupés, volume modéré.
import { S } from './api.js';
let ac, dry, wet;
function init() {
  if (ac) return;
  ac = new AudioContext(); connect(ac);
}
/** Prépare la sortie d'un contexte audio (exporté pour les mesures hors ligne). */
export function connect(ctx) {
  ac = ctx;
  // Deux filtres en série coupent ce qui pique (au-delà de 2 kHz) ; le limiteur évite les à-coups quand les sons s'empilent.
  const comp = ctx.createDynamicsCompressor(), out = ctx.createGain(), cut = [0, 1].map(() => { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2200; f.Q.value = 0.5; return f; });
  comp.threshold.value = -22; comp.knee.value = 18; comp.ratio.value = 6; comp.attack.value = 0.003; comp.release.value = 0.25;
  out.gain.value = 0.5;
  dry = ctx.createGain(); dry.gain.value = 0.9; dry.connect(cut[0]).connect(cut[1]).connect(comp).connect(out).connect(ctx.destination);
  const n = ctx.sampleRate * 1.3, buf = ctx.createBuffer(2, n, ctx.sampleRate), conv = ctx.createConvolver();
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { y += ((Math.random() * 2 - 1) - y) * 0.35; d[i] = y * (1 - i / n) ** 3.2; } }
  conv.buffer = buf; wet = ctx.createGain(); wet.gain.value = 0.22; wet.connect(conv).connect(dry);
}
const at = d => ac.currentTime + 0.005 + d;
function env(t, v, a, d, send = 1) {
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  g.connect(dry); if (send) g.connect(wet);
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
function breath(d, len, f0, f1, v, q = 1.2) {
  const t = at(d), s = ac.createBufferSource(), f = ac.createBiquadFilter();
  if (nb?.sampleRate !== ac.sampleRate) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
  s.buffer = nb; s.loop = true; f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len);
  s.connect(f).connect(env(t, v, len * 0.25, len * 0.75)); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.05);
}
const PENTA = [0, 2, 4, 7, 9];
/** Do majeur pentatonique à partir du do central ; au-delà de la dixième note on redescend d'une octave : jamais plus haut que 880 Hz. */
const note = n => { while (n > 9) n -= 5; return 261.6 * 2 ** (((n / 5) | 0) + PENTA[n % 5] / 12); };
export const SOUNDS = {
  tap: () => mallet(note(2), 0, 0.07, 0.12),
  pick: () => bubble(420, 0, 0.05),
  swap: () => { breath(0, 0.18, 400, 800, 0.05); bubble(340, 0.02, 0.05); },
  bad: () => { mallet(220, 0, 0.1, 0.2); mallet(185, 0.1, 0.09, 0.25); },
  /** Plus la cascade est longue, plus la mélodie monte. */
  pop: (mult = 1, count = 3) => {
    const n = Math.min(mult - 1, 7);
    for (let i = 0; i < Math.min(count, 4); i++) bubble(note(n + i % 3), i * 0.04, 0.06);
    mallet(note(n), 0, 0.15, 0.42); mallet(note(n + 2), 0.07, 0.08, 0.4);
  },
  stripe: d => { breath(d, 0.38, 350, 1300, 0.09, 0.8); for (let i = 0; i < 4; i++) mallet(note(2 + i), d + i * 0.05, 0.06, 0.28); },
  wrap: d => { osc(130, 55, at(d), 0.36, 0.24, 0.02); breath(d, 0.3, 600, 200, 0.09, 0.6); [3, 5, 7].forEach((n, i) => bell(note(n), d + 0.08 + i * 0.07, 0.045, 0.5)); },
  /** Petit vrombissement qui monte, puis un tintement à l'arrivée. */
  fly: d => { breath(d, 0.42, 350, 900, 0.05, 1.2); for (let i = 0; i < 5; i++) bubble(260 + i * 35, d + i * 0.08, 0.045); bell(note(6), d + 0.45, 0.055, 0.45); },
  bomb: (d, count = 8) => { osc(110, 220, at(d), 0.5, 0.11, 0.1); for (let i = 0; i < Math.min(count, 8); i++) bell(note(i), d + 0.05 + i * 0.055, 0.05, 0.5); },
  make: () => { bell(note(5), 0.1, 0.07, 0.6); bell(note(7), 0.21, 0.07, 0.8); },
  crate: d => { breath(d, 0.1, 700, 320, 0.13, 0.7); mallet(165, d, 0.13, 0.15); },
  spread: () => { osc(140, 95, at(0), 0.3, 0.12, 0.04); bubble(220, 0.08, 0.07); bubble(185, 0.18, 0.06); },
  jelly: d => osc(260, 165, at(d), 0.16, 0.08, 0.02),
  cherry: () => [3, 5, 7, 8].forEach((n, i) => bell(note(n), i * 0.09, 0.075, 0.7)),
  land: () => osc(130, 90, at(0), 0.08, 0.045),
  shuffle: () => { breath(0, 0.45, 300, 900, 0.07); for (let i = 0; i < 5; i++) bubble(note((i * 3) % 6), i * 0.08, 0.05); },
  win: () => { [0, 2, 3, 5, 7].forEach((n, i) => mallet(note(n), i * 0.12, 0.13, 0.6)); [3, 5, 7].forEach(n => bell(note(n), 0.68, 0.06, 1.2)); },
  lose: () => [4, 3, 2, 0].forEach((n, i) => mallet(note(n) * 0.75, i * 0.19, 0.12, 0.55)),
  star: d => bell(note(5 + d), d * 0.22, 0.09, 0.9),
  coin: () => { bell(note(6), 0, 0.065, 0.35); bell(note(8), 0.09, 0.07, 0.6); },
};
// ---------- Vibreur ----------
const BUZZ = { stripe: 18, wrap: 35, bomb: 45, crate: 10, bad: 12, cherry: 20, win: [30, 60, 40], lose: 60 };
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
  try { init(); if (ac.state === 'suspended') ac.resume(); SOUNDS[name](...args); } catch { /* audio indisponible */ }
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (ac?.suspend) document.hidden ? ac.suspend() : ac.resume(); });
