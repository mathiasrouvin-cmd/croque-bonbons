// Peint les dessins de royaume.js en pixels, dans un fil à part : la page ne s'arrête jamais pour un décor.
// Un fil à part ne sait pas lire le SVG. Ce fichier traduit donc en Canvas les seules balises que nos dessins utilisent ; une balise inconnue lève une erreur et la page peint elle-même.
import { DESSINS, autonome } from './royaume.js';
import { paysageChapitre, HAUT } from './carte.js';

const NB = /-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi, nombres = s => (s.match(NB) ?? []).map(Number);
const FORMES = new Set(['path', 'rect', 'circle', 'ellipse', 'polyline']), CONNUES = new Set(['svg', 'defs', 'g', 'clipPath', 'filter', 'feGaussianBlur', 'pattern', 'linearGradient', 'radialGradient', 'stop', ...FORMES]);

/** Arbre d'un dessin et ses éléments nommés. */
export function lire(svg) {
  const ids = new Map(), racine = { t: 'racine', a: {}, k: [] }, pile = [racine];
  for (const [, fin, t, reste, seul] of svg.matchAll(/<(\/?)([\w:]+)((?:\s+[\w:-]+="[^"]*")*)\s*(\/?)>/g)) {
    if (fin) { pile.pop(); continue; }
    if (!CONNUES.has(t)) throw new Error('balise ' + t);
    const n = { t, a: {}, k: [] }; for (const [, k, v] of reste.matchAll(/([\w:-]+)="([^"]*)"/g)) n.a[k] = v;
    if (n.a.id) ids.set(n.a.id, n); pile.at(-1).k.push(n); if (!seul) pile.push(n);
  }
  return { racine: racine.k[0], ids };
}
/** Boîte et longueur d'un tracé, par points rapprochés. */
function mesurer(d) {
  let x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0, av = '', L = 0; const b = [1e9, 1e9, -1e9, -1e9];
  const voir = (a, c) => { b[0] = Math.min(b[0], a); b[1] = Math.min(b[1], c); b[2] = Math.max(b[2], a); b[3] = Math.max(b[3], c); }, va = (a, c) => { L += Math.hypot(a - x, c - y); x = a; y = c; voir(x, y); };
  const courbe = P => { const [x0, y0] = [x, y]; for (let i = 1; i <= 16; i++) { const t = i / 16, u = 1 - t; P.length === 4 ? va(u * u * x0 + 2 * u * t * P[0] + t * t * P[2], u * u * y0 + 2 * u * t * P[1] + t * t * P[3]) : va(u ** 3 * x0 + 3 * u * u * t * P[0] + 3 * u * t * t * P[2] + t ** 3 * P[4], u ** 3 * y0 + 3 * u * u * t * P[1] + 3 * u * t * t * P[3] + t ** 3 * P[5]); } };
  const N = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
  for (const [, c0, reste] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
    let C = c0.toUpperCase(), v = nombres(reste); const rel = c0 !== C;
    do {
      const p = v.splice(0, N[C]), ox = rel ? x : 0, oy = rel ? y : 0, q = p.map((w, i) => w + (i % 2 ? oy : ox));
      if (C === 'M') { x = sx = q[0]; y = sy = q[1]; voir(x, y); C = 'L'; av = 'M'; continue; }
      if (C === 'L') va(q[0], q[1]); else if (C === 'H') va(p[0] + ox, y); else if (C === 'V') va(x, p[0] + oy); else if (C === 'Z') va(sx, sy);
      else if (C === 'C') { [cx, cy] = [q[2], q[3]]; courbe(q); } else if (C === 'S') { const a = av === 'C' || av === 'S' ? [2 * x - cx, 2 * y - cy] : [x, y]; [cx, cy] = q; courbe([...a, ...q]); }
      else if (C === 'Q') { [cx, cy] = q; courbe(q); } else if (C === 'T') { [cx, cy] = av === 'Q' || av === 'T' ? [2 * x - cx, 2 * y - cy] : [x, y]; courbe([cx, cy, ...q]); }
      else if (C === 'A') { // arcs de nos dessins : centre retrouvé, puis points
        let [rx, ry, , grand, sens] = p; const X = p[5] + ox, Y = p[6] + oy, dx = (x - X) / 2 / rx, dy = (y - Y) / 2 / ry, l = dx * dx + dy * dy; if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
        const k = (grand === sens ? -1 : 1) * Math.sqrt(Math.max(0, 1 / Math.min(l, 1) - 1)), ux = (x - X) / 2 / rx, uy = (y - Y) / 2 / ry, gx = k * uy, gy = -k * ux, mx = (x + X) / 2 + gx * rx, my = (y + Y) / 2 + gy * ry, t0 = Math.atan2((y - my) / ry, (x - mx) / rx); let t1 = Math.atan2((Y - my) / ry, (X - mx) / rx);
        if (sens && t1 < t0) t1 += 2 * Math.PI; if (!sens && t1 > t0) t1 -= 2 * Math.PI; for (let i = 1; i <= 16; i++) { const t = t0 + (t1 - t0) * i / 16; va(mx + rx * Math.cos(t), my + ry * Math.sin(t)); } }
      av = C;
    } while (v.length);
  }
  return { x: b[0], y: b[1], w: b[2] - b[0], h: b[3] - b[1], L };
}
const V = (n, k, d = 0) => (n.a[k] == null ? d : +n.a[k]);
/** Tracé et boîte d'une forme, calculés une fois. */
function forme(n) {
  if (n.p) return n; const p = new Path2D(), a = n.a;
  if (n.t === 'path') { n.p = new Path2D(a.d); n.boite = () => (n.m ??= mesurer(a.d)); return n; }
  if (n.t === 'rect') { const x = V(n, 'x'), y = V(n, 'y'), w = V(n, 'width'), h = V(n, 'height'), rx = Math.min(w / 2, V(n, 'rx')), ry = Math.min(h / 2, V(n, 'ry', V(n, 'rx'))); rx ? p.roundRect(x, y, w, h, { x: rx, y: ry }) : p.rect(x, y, w, h); n.m = { x, y, w, h }; }
  else if (n.t === 'polyline') { const q = nombres(a.points); for (let i = 0; i < q.length; i += 2) p.lineTo(q[i], q[i + 1]); n.m = { x: 0, y: 0, w: 1, h: 1 }; }
  else { const x = V(n, 'cx'), y = V(n, 'cy'), rx = V(n, 'rx', V(n, 'r')), ry = V(n, 'ry', V(n, 'r')); p.ellipse(x, y, rx, ry, 0, 0, 7); n.m = { x: x - rx, y: y - ry, w: 2 * rx, h: 2 * ry }; }
  n.p = p; n.boite = () => n.m; return n;
}
const teinte = s => { let c = s.a['stop-color'].slice(1); if (c.length < 5) c = [...c].map(x => x + x).join(''); const v = [0, 2, 4, 6].map(i => parseInt(c.slice(i, i + 2) || 'ff', 16)); return `rgba(${v[0]},${v[1]},${v[2]},${v[3] / 255 * V(s, 'stop-opacity', 1)})`; };
function transformer(g, s) {
  for (const [, f, v] of (s ?? '').matchAll(/(\w+)\(([^)]*)\)/g)) { const [a, b, c] = nombres(v);
    if (f === 'translate') g.translate(a, b ?? 0); else if (f === 'scale') g.scale(a, b ?? a); else if (f === 'rotate') { if (b != null) g.translate(b, c); g.rotate(a * Math.PI / 180); if (b != null) g.translate(-b, -c); } else throw new Error(f); }
}
const HERITE = ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'paint-order'], DEPART = { fill: '#000', stroke: 'none', 'stroke-width': '1', 'stroke-linecap': 'butt', 'stroke-linejoin': 'miter' };

/** Peint un arbre lu par lire() dans le contexte g, déjà mis à l'échelle. */
export function tracer(g, { racine, ids }) {
  const cible = v => { const m = /^url\(#(\w+)\)$/.exec(v); return m && ids.get(m[1]); };
  const echelle = () => { const m = g.getTransform(); return Math.hypot(m.a, m.b); };
  const degrade = (d, x, y, w, h) => { // x, y, w, h : repère du dégradé (0, 0, 1, 1 s'il est à la taille de la forme)
    const r = d.t === 'radialGradient', c = r ? g.createRadialGradient(x + w * V(d, 'cx', .5), y + h * V(d, 'cy', .5), 0, x + w * V(d, 'cx', .5), y + h * V(d, 'cy', .5), w * V(d, 'r', .5)) : g.createLinearGradient(x + w * V(d, 'x1'), y + h * V(d, 'y1'), x + w * V(d, 'x2', 1), y + h * V(d, 'y2')); let o = 0;
    for (const s of d.k) c.addColorStop(o = Math.max(o, Math.min(1, V(s, 'offset'))), teinte(s)); return c;
  };
  const motif = d => { const k = echelle(), cle = 'm' + k.toFixed(3); if (d[cle]) return d[cle]; const w = V(d, 'width'), h = V(d, 'height'), c = new OffscreenCanvas(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k))), q = c.getContext('2d'); q.scale(c.width / w, c.height / h); tracer(q, { racine: { t: 'g', a: {}, k: d.k }, ids }); const m = g.createPattern(c, 'repeat'); m.setTransform({ a: w / c.width, b: 0, c: 0, d: h / c.height, e: 0, f: 0 }); return (d[cle] = m); };
  const remplir = (n, v) => {
    const d = cible(v); if (!d) { g.fillStyle = v; g.fill(n.p); return; }
    if (d.t === 'pattern') { g.fillStyle = motif(d); g.fill(n.p); return; }
    if (d.a.gradientUnits === 'userSpaceOnUse') { g.fillStyle = degrade(d, 0, 0, 1, 1); g.fill(n.p); return; }
    const b = n.boite(); if (!b.w || !b.h) return;
    n.u ??= (() => { const u = new Path2D(); u.addPath(n.p, { a: 1 / b.w, b: 0, c: 0, d: 1 / b.h, e: -b.x / b.w, f: -b.y / b.h }); return u; })(); g.save(); g.transform(b.w, 0, 0, b.h, b.x, b.y); g.fillStyle = degrade(d, 0, 0, 1, 1); g.fill(n.u); g.restore();
  };
  const tirer = (n, s) => {
    const d = cible(s.stroke), b = d && n.boite(); g.strokeStyle = d ? (d.a.gradientUnits === 'userSpaceOnUse' ? degrade(d, 0, 0, 1, 1) : degrade(d, b.x, b.y, b.w, b.h)) : s.stroke; g.lineWidth = +s['stroke-width']; g.lineCap = s['stroke-linecap']; g.lineJoin = s['stroke-linejoin'];
    const q = s['stroke-dasharray'] ? nombres(s['stroke-dasharray']) : [], k = n.a.pathLength ? n.boite().L / +n.a.pathLength : 1; g.setLineDash(q.map(x => x * k)); g.stroke(n.p);
  };
  (function aller(n, s) {
    if (n.t !== 'svg' && n.t !== 'g' && !FORMES.has(n.t)) return;
    const e = { ...s }; for (const k of HERITE) if (n.a[k] != null) e[k] = n.a[k];
    g.save(); if (n.a.opacity) g.globalAlpha *= +n.a.opacity; transformer(g, n.a.transform);
    if (n.a['clip-path']) { const c = new Path2D(); for (const k of cible(n.a['clip-path']).k) c.addPath(forme(k).p); g.clip(c); }
    if (n.a.filter) g.filter = `blur(${1.7 * echelle()}px)`; // le seul filtre du royaume : les lointains
    if (n.t === 'g' || n.t === 'svg') for (const k of n.k) aller(k, e);
    else { forme(n); const trait = e.stroke !== 'none', avant = trait && e['paint-order']?.startsWith('stroke'); if (avant) tirer(n, e); if (e.fill !== 'none') remplir(n, e.fill); if (trait && !avant) tirer(n, e); }
    g.restore();
  })(racine, DEPART);
}
const cadreDe = l => nombres(l.racine.a.viewBox);
/** Image d'un dessin en pixels, coupée ou centrée comme le ferait « slice ». */
async function peinture(l, W, H, z, type, q) {
  const c = new OffscreenCanvas(Math.round(W * z), Math.round(H * z)), g = c.getContext('2d'), [x, y, w, h] = cadreDe(l), k = Math.max(c.width / w, c.height / h);
  g.translate((c.width - w * k) / 2, (c.height - h * k) / 2); g.scale(k, k); g.translate(-x, -y); tracer(g, l); return c.convertToBlob({ type, quality: q });
}
/** Ordres reçus. Un dessin : { nom, a, w, h, z }. Un chapitre : { ch, W, fait, z, bandes } rend une image par bande. */
const annules = new Set();
async function travailler(o, rendre) {
  if (o.nom) { if (!DESSINS[o.nom]) await import('./onglets.js'); if (!DESSINS[o.nom]) throw new Error('dessin ' + o.nom); const l = lire(autonome(DESSINS[o.nom](...o.a))), [, , w, h] = cadreDe(l), W = o.w, H = o.h ?? W * h / w; return rendre(await peinture(l, W, H, o.z, 'image/webp', o.q ?? .92)); }
  if (annules.has(o.id)) return; const l = lire(paysageChapitre(o.ch, o.W, o.fait));
  // En JPEG, dix fois plus vite prêt, partout où le décor est plein
  for (const [i, y, h] of o.bandes) { if (annules.has(o.id)) break; const c = new OffscreenCanvas(Math.round(o.W * o.z), Math.round(h * o.z)), g = c.getContext('2d', { alpha: true }); g.scale(o.z, o.z); g.translate(0, -y); tracer(g, l); rendre(await c.convertToBlob(y + h > HAUT ? { type: 'image/webp', quality: .86 } : { type: 'image/jpeg', quality: .9 }), i); }
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  // Un ordre à la fois ; le dernier chapitre demandé passe devant, les objets d'abord
  const file = []; let actif = false;
  self.onmessage = async ({ data }) => {
    if (data.annule) { annules.add(data.annule); return; } file.push(data); if (actif) return; actif = true;
    while (file.length) { let i = 0; file.forEach((o, j) => { if ((o.rang ?? 0) > (file[i].rang ?? 0)) i = j; }); const [o] = file.splice(i, 1); await new Promise(r => setTimeout(r)); // laisse entrer les ordres et les annulations
      try { await travailler(o, (b, i) => self.postMessage({ id: o.id, b, i })); self.postMessage({ id: o.id, fin: true }); } catch (e) { self.postMessage({ id: o.id, erreur: String(e?.message ?? e) }); } }
    actif = false;
  };
}
