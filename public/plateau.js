// Les bonbons du plateau dessinés par PixiJS (carte graphique) dans une seule toile, sur Android seulement.
// Chaque bonbon garde les commandes d'un élément de page (style, classList, animate…) : game.js anime les deux affichages avec le même code.
// PixiJS n'est chargé que si l'appareil s'en sert. Au moindre problème, la partie continue avec l'affichage ordinaire (voir game.js, secours).
import { W, H } from './engine.js';
import { dessin } from './art.js';

const BORD = .5, DEDANS = .95, HALO = .15; // en cases ; HALO : place prise autour d'un emballé pour son étincelle
const num = v => parseFloat(v) || 0, lus = new Map();
const NEUTRE = { x: 0, y: 0, px: 0, py: 0, sx: 1, sy: 1, r: 0 };
let PIXI = null;

// ---------- Animations : mêmes images clés que element.animate() ----------
/** « translate(..%,..%) scale(..) rotate(..deg) » en nombres. */
function lire(t) {
  if (!t || t === 'none') return NEUTRE; let v = lus.get(t); if (v) return v; v = { ...NEUTRE };
  const glisse = (axe, p) => { const pc = p.endsWith('%'); v[pc ? axe : 'p' + axe] += num(p) / (pc ? 100 : 1); };
  for (const [, f, a] of t.matchAll(/(\w+)\(([^)]*)\)/g)) {
    const [p, q] = a.split(',').map(s => s.trim());
    if (f === 'translate') { glisse('x', p); if (q) glisse('y', q); } else if (f === 'translateX') glisse('x', p); else if (f === 'translateY') glisse('y', p);
    else if (f === 'scale') { v.sx *= num(p); v.sy *= num(q ?? p); } else if (f === 'rotate') v.r += num(p) * Math.PI / 180;
  }
  if (lus.size > 4000) lus.clear(); lus.set(t, v); return v;
}
const PROPS = {
  transform: lire, opacity: v => ({ v: +v }), filter: v => ({ v: num(/brightness\(([^)]*)/.exec(v)?.[1] ?? 1) }),
  translate: v => { const [a, b = '0'] = v.split(' '); return { x: num(a) / 100, y: num(b) / 100 }; }
};
const REPOS = { transform: NEUTRE, opacity: { v: 1 }, filter: { v: 1 }, translate: { x: 0, y: 0 } };
const mele = (a, b, k) => { const o = {}; for (const n in a) o[n] = a[n] + (b[n] - a[n]) * k; return o; };
const COURBES = { linear: null, ease: [.25, .1, .25, 1], 'ease-in': [.42, 0, 1, 1], 'ease-out': [0, 0, .58, 1], 'ease-in-out': [.42, 0, .58, 1] }, courbes = new Map();
/** Courbe d'accélération, la même que celle du navigateur. */
function courbe(nom = 'linear') {
  if (courbes.has(nom)) return courbes.get(nom);
  const c = nom in COURBES ? COURBES[nom] : nom.match(/-?[\d.]+/g).map(Number); let f = p => p;
  if (c) {
    const [a, b, d, e] = c, B = (t, u, v) => 3 * u * t * (1 - t) ** 2 + 3 * v * t * t * (1 - t) + t ** 3;
    f = p => { if (p <= 0 || p >= 1) return p <= 0 ? 0 : 1; let l = 0, h = 1, t = p; for (let i = 0; i < 18; i++) { if (B(t, a, d) < p) l = t; else h = t; t = (l + h) / 2; } return B(t, b, e); };
  }
  courbes.set(nom, f); return f;
}
class Anim {
  constructor(couche, images, o) {
    if (typeof o === 'number') o = { duration: o };
    Object.assign(this, { couche, d: o.duration, delai: o.delay ?? 0, n: o.iterations ?? 1, alt: o.direction === 'alternate', avant: /backwards|both/.test(o.fill), apres: /forwards|both/.test(o.fill), f: courbe(o.easing), css: o.css, t0: performance.now() });
    this.pistes = [];
    images.forEach((im, i) => {
      const at = im.offset ?? (images.length > 1 ? i / (images.length - 1) : 1);
      for (const p in PROPS) if (im[p] != null) { let l = this.pistes.find(x => x.p === p); if (!l) this.pistes.push(l = { p, l: [] }); l.l.push([at, PROPS[p](im[p])]); }
    });
  }
  /** Pose sa valeur à l'instant t ; false quand elle est finie. */
  jouer(t, etat) {
    const u = t - this.t0 - this.delai; let p;
    if (u < 0) { if (!this.avant) return true; p = 0; }
    else if (u >= this.d * this.n) { if (!this.apres) return false; p = 1; this.fini = true; }
    else { const k = u / this.d; p = k % 1; if (this.alt && (k | 0) % 2) p = 1 - p; }
    const e = this.f(p);
    for (const { p: nom, l } of this.pistes) {
      const base = etat[nom]; let a = [0, base], b = [1, base];
      for (const x of l) { if (x[0] <= e) a = x; else { b = x; break; } }
      etat[nom] = e >= 1 && a[0] === 1 ? a[1] : mele(a[1], b[1], (e - a[0]) / (b[0] - a[0] || 1));
    }
    return true;
  }
  cancel() { this.couche.retirer(this); }
}

// ---------- Bonbons ----------
/** Une des deux couches d'un bonbon : l'extérieure se déplace, l'intérieure se déforme. */
class Couche {
  constructor(bonbon) {
    this.bonbon = bonbon ?? this; this.anims = []; this.dataset = {}; this.classes = new Set();
    this.classList = { add: (...c) => c.forEach(x => this.classe(x, true)), remove: (...c) => c.forEach(x => this.classe(x, false)), contains: c => this.classes.has(c) };
  }
  classe(c, on) { if (this.classes.has(c) === on) return; on ? this.classes.add(c) : this.classes.delete(c); this.bonbon.marque(c, on); }
  animate(images, o) { const a = new Anim(this, images, o); if (a.css) this.anims.unshift(a); else this.anims.push(a); this.bonbon.p.reveiller(this.bonbon); return a; }
  retirer(a) { const i = this.anims.indexOf(a); if (i >= 0) { this.anims.splice(i, 1); this.bonbon.p.reveiller(this.bonbon); } }
  etat(t, base) { const e = { ...REPOS, transform: base }; if (this.anims.length) this.anims = this.anims.filter(a => a.jouer(t, e)); return e; }
}
class Bonbon extends Couche {
  constructor(p) {
    super(null); this.p = p; this.base = NEUTRE; this.boite = new PIXI.Container(); this.corps = new PIXI.Container(); this.boite.addChild(this.corps);
    this.image = this.calque(); const moi = this; let base = '', z = '', cls = '', t;
    this.style = {
      get transform() { return base; }, set transform(v) { base = v; moi.base = lire(v); p.reveiller(moi); },
      get zIndex() { return z; }, set zIndex(v) { z = v; if (moi.boite.destroyed) return; moi.boite.zIndex = +v || 0; p.reveiller(moi); }
    };
    this.firstChild = new Couche(this);
    Object.defineProperty(this.firstChild, 'className', { get: () => cls, set: v => { cls = v; this.habiller(); } });
    Object.defineProperty(this.firstChild.dataset, 't', { get: () => t, set: v => { if (t === String(v)) return; t = String(v); if (cls) this.habiller(); } });
  }
  get isConnected() { return !!this.boite.parent; }
  calque() { const s = new PIXI.Sprite(PIXI.Texture.EMPTY); s.anchor.set(.5); this.corps.addChild(s); return s; }
  /** Une image posée sur le bonbon. x, y, l : centre et largeur, en parts de bonbon. */
  coller(s, cle, x = 0, y = 0, l = 1) { const t = this.p.texture(cle); s.texture = t?.t ?? PIXI.Texture.EMPTY; s.position.set(x, y); s.scale.set(t ? l * t.marge / t.t.width : 1); s.visible = !!t; }
  /** Le dessin du bonbon, puis ce qu'il porte : cage, abeille, pétard, caméléon, compte. Mêmes places que dans les feuilles de style. */
  habiller() {
    if (this.boite.destroyed) return;
    const [nom, ...plus] = this.firstChild.className.split(' '), k = nom.slice(2), cm = plus.includes('cm'), t = this.firstChild.dataset.t, sur = [];
    this.dedans = k.startsWith('11-') ? 1 : DEDANS; this.coller(this.image, k, cm ? -.1 : 0, cm ? -.1 : 0, cm ? .8 : 1); this.image.rotation = k === '18' && this.p.g?.level.up ? Math.PI : 0;
    for (const c of plus) {
      if (c === 'k1' || c === 'k2') sur.push([c]);
      else if (c === 'tm') { const chaud = plus.includes('hot'); sur.push([chaud ? 'hot' : 'tm', 0, 0, .82], [`n${chaud ? 'h' : ''}:${t}`, -.03, .03]); }
      else if (c === 'bf') sur.push(['bf', .25, -.27, .62]);
      else if (/^m\d$/.test(c)) sur.push([c, .25, .25]);
      else if (c === 'no') sur.push(['o:' + t, .27, -.27]);
    }
    this.sur ??= []; while (this.sur.length < sur.length) this.sur.push(this.calque());
    this.sur.forEach((s, i) => { if (sur[i]) this.coller(s, ...sur[i]); else s.visible = false; s.abeille = sur[i]?.[0] === 'bf'; if (s.abeille && this.firstChild.classes.has('soon')) s.visible = false; });
    if (this.eclat) this.copier(); this.p.reveiller(this);
  }
  copier() { const e = this.eclat, i = this.image; e.texture = i.texture; e.position.copyFrom(i.position); e.scale.copyFrom(i.scale); e.rotation = i.rotation; }
  /** Bonbon choisi ou montré par l'indice : il palpite ; « soon » : son abeille est encore en vol. */
  marque(c, on) {
    if (c === 'soon') return this.habiller(); if (c !== 'sel' && c !== 'hinted') return;
    const i = this.firstChild; i.anims = i.anims.filter(a => a.css !== c);
    if (on && !this.p.calme) i.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.14)' }], { duration: c === 'sel' ? 700 : 450, iterations: c === 'sel' ? Infinity : 8, direction: 'alternate', easing: 'ease-in-out', css: c }); else this.p.reveiller(this);
  }
  /** Met le bonbon à sa place de l'instant t ; true tant qu'il bouge. */
  poser(t) {
    const s = this.p.s, o = this.etat(t, this.base), i = this.firstChild.etat(t, NEUTRE), a = o.transform, b = i.transform, k = s * this.dedans, c = this.corps;
    this.boite.position.set((a.x + o.translate.x + .5 + BORD) * s + a.px, (a.y + o.translate.y + .5 + BORD) * s + a.py); this.boite.scale.set(a.sx, a.sy); this.boite.rotation = a.r; this.boite.alpha = o.opacity.v;
    c.position.set(b.x * k + b.px, b.y * k + b.py); c.scale.set(k * b.sx, k * b.sy); c.rotation = b.r; c.alpha = i.opacity.v;
    const l = o.filter.v * i.filter.v - 1; // l'éclat : la même image ajoutée par-dessus
    if (l > .01) { if (!this.eclat) { this.eclat = this.calque(); this.eclat.blendMode = 'add'; this.copier(); } this.eclat.visible = true; this.eclat.alpha = Math.min(1, l); } else if (this.eclat) this.eclat.visible = false;
    return [...this.anims, ...this.firstChild.anims].some(x => !x.fini);
  }
  remove() { if (this.boite.destroyed) return; this.boite.destroy({ children: true }); this.p.bonbons.delete(this); this.p.vifs.delete(this); this.p.tourner(); }
}

// ---------- Images ----------
const peindreSvg = async (svg, n) => { const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(svg.replace('<svg ', `<svg width="${n}" height="${n}" `)); await im.decode(); return im; };
const toile = n => { const c = document.createElement('canvas'); c.width = c.height = n; return [c, c.getContext('2d')]; };
/** Nombre d'un pétard (n:, nh: brûlant) ou petit compte dans sa pastille (o:), peints d'un coup : leur police est déjà là. */
function peindreNombre(cle, n) {
  const [c, g] = toile(n), [genre, t] = cle.split(':'), s = n / DEDANS; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  const ecrire = (px, trait, encre) => { g.font = `400 ${px}px Lilita,sans-serif`; const m = g.measureText(t), y = n / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2; if (trait) { g.lineWidth = trait; g.strokeStyle = encre; g.strokeText(t, n / 2, y); } g.fillStyle = '#fff'; g.fillText(t, n / 2, y); };
  if (genre === 'o') {
    const h = n * .585, x = (n - h) / 2, rond = (r, dx = 0, dy = 0) => { g.beginPath(); g.arc(n / 2 + dx, n / 2 + dy, r, 0, 7); g.fill(); }, u = n / 40, d = g.createLinearGradient(0, x, 0, x + h);
    d.addColorStop(0, '#5a2ab8'); d.addColorStop(1, '#3a1286'); g.fillStyle = '#33107a88'; rond(h / 2 + u, u, 3 * u); g.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--prune').trim() || '#2e0f45'; rond(h / 2 + 2 * u); g.fillStyle = '#fff'; rond(h / 2); g.fillStyle = d; rond(h / 2 - 2 * u); ecrire(s * .34);
  } else ecrire(s * .46, s * .07, genre === 'nh' ? '#4a0014' : '#12082a');
  return { c, marge: 1 };
}
async function peindre(cle, n) {
  const d = dessin(cle[0] === 'm' ? cle.slice(1) : cle); if (!d) return null;
  if (cle[0] === 'm') { // caméléon : le bonbon qui vient, dans son médaillon
    const im = await peindreSvg(d, n), [c, g] = toile(n), r = n * .31, b = n * .05, rond = (q, coul, dy = 0) => { g.fillStyle = coul; g.beginPath(); g.arc(n / 2, n / 2 + dy, q, 0, 7); g.fill(); };
    rond(r + n * .05, '#33107a66', n * .05); rond(r + n * .036, '#fff'); rond(r, '#5a22c4'); rond(r - b, '#fff'); const l = (r - b) * 2 * .88; g.drawImage(im, (n - l) / 2, (n - l) / 2, l, l); return { c, marge: 1 };
  }
  const im = await peindreSvg(d, n), w = /^[0-5]w$/.test(cle), b = w ? Math.round(n * HALO) : 0, [c, g] = toile(n + 2 * b); g.drawImage(im, b, b, n, n);
  if (w) { const x = b + n * .88, y = b + n * .12, r = n * .26, o = g.createRadialGradient(x, y, 0, x, y, r * Math.SQRT2); o.addColorStop(0, '#fff8c4'); o.addColorStop(.35, '#ffb51fcc'); o.addColorStop(.7, '#ff5a1e00'); g.fillStyle = o; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } // la mèche allumée
  return { c, marge: (n + 2 * b) / n };
}

// ---------- Plateau ----------
class Plateau {
  constructor() { this.textures = new Map(); this.enPeinture = new Map(); this.bonbons = new Set(); this.vifs = new Set(); this.calme = false; this.s = 40; this.n = 0; }
  async ouvrir() {
    this.toile = document.createElement('canvas'); this.toile.className = 'bonbons'; this.toile.bonbons = this.bonbons; // pour les essais : ce que montre la toile
    this.toile.addEventListener('webglcontextlost', () => { this.perdu = true; this.secours?.(); }); // la carte graphique nous a lâchés : l'affichage ordinaire prend le relais
    PIXI.Ticker.system.autoStart = false; // la boucle d'entretien de PixiJS réveillerait le téléphone à chaque image, même au menu ; nos images sont gardées et rendues ici
    this.r = new PIXI.WebGLRenderer(); await this.r.init({ canvas: this.toile, width: 100, height: 100, resolution: devicePixelRatio, autoDensity: true, backgroundAlpha: 0, antialias: false, powerPreference: 'high-performance' });
    if (!this.r.gl || this.r.gl.isContextLost()) throw new Error('pas de carte graphique');
    this.scene = new PIXI.Container(); this.scene.sortableChildren = true; return this;
  }
  /** Peint une fois chaque dessin à la taille de l'écran (s : côté d'une case) et l'envoie à la carte graphique avant le premier coup. */
  async preparer(cles, s) {
    this.taille(s); let i = 0;
    for (const k of new Set(cles)) { await this.demander(k); if (++i % 8 === 0) await new Promise(r => setTimeout(r)); } // la barre de chargement avance
  }
  taille(s) { const n = Math.min(256, Math.round(s * DEDANS * devicePixelRatio)); if (Math.abs(n - this.n) > this.n * .08) this.n = n; }
  demander(k) {
    const n = this.n, deja = this.textures.get(k); if (deja?.n === n) return; const nom = k + '@' + n; let p = this.enPeinture.get(nom);
    if (!p) { p = peindre(k, n).then(r => { if (r) this.ranger(k, r, n); else console.warn('dessin absent', k); }).catch(e => console.warn('dessin raté', k, e)).finally(() => this.enPeinture.delete(nom)); this.enPeinture.set(nom, p); }
    return p;
  }
  ranger(k, { c, marge }, n) {
    const t = PIXI.Texture.from(c), avant = this.textures.get(k); this.r.texture.initSource(t.source); this.textures.set(k, { t, n, marge });
    for (const b of this.bonbons) if (b.firstChild.className) b.habiller(); avant?.t.destroy(true);
  }
  /** L'image demandée. Pas encore peinte : elle est commandée, et le bonbon s'habille dès qu'elle arrive. */
  texture(k) {
    if (k.includes(':') && this.textures.get(k)?.n !== this.n) { const { c, marge } = peindreNombre(k, this.n), t = PIXI.Texture.from(c); this.textures.set(k, { t, n: this.n, marge }); }
    const t = this.textures.get(k); if (t?.n !== this.n) this.demander(k); return t;
  }
  /** Une partie s'ouvre : la toile prend sa place dans son plateau. */
  brancher(g, calme, secours) { for (const x of [...this.bonbons]) x.remove(); this.vifs.clear(); this.g = g; this.calme = calme; this.secours = secours; g.board.append(this.toile); this.mesurer(); }
  debrancher(g) { if (this.g !== g) return; this.g = this.secours = null; for (const x of [...this.bonbons]) x.remove(); this.toile.remove(); }
  mesurer() {
    const s = this.g?.board.clientWidth / W; if (!s) return; this.s = s; this.taille(s); this.r.resize(s * (W + 2 * BORD), s * (H + 2 * BORD), devicePixelRatio); this.toile.style.left = this.toile.style.top = -BORD * s + 'px';
    for (const x of this.bonbons) { if (x.firstChild.className) x.habiller(); this.vifs.add(x); } this.tourner();
  }
  creer() { return new Bonbon(this); }
  /** Ajoute un bonbon, ou le fait passer devant les autres. */
  ajouter(x) { this.scene.addChild(x.boite); this.bonbons.delete(x); this.bonbons.add(x); this.reveiller(x); }
  trouver(i) { for (const x of this.bonbons) if (+x.dataset.i === i) return x; return null; }
  /** Plateau au repos : ne garde que les bonbons vivants, sans animation restée accrochée (sauf choix et indice). */
  ranges(vivants) { for (const x of [...this.bonbons]) { if (!vivants.has(x)) { x.remove(); continue; } x.style.zIndex = ''; for (const c of [x, x.firstChild]) c.anims = c.anims.filter(a => a.css); this.reveiller(x); } }
  reveiller(x) { if (x.boite.destroyed) return; this.vifs.add(x); this.tourner(); }
  tourner() { if (this.enCours) return; this.enCours = true; requestAnimationFrame(() => this.image()); }
  image() {
    this.enCours = false; if (!this.g || this.perdu) return;
    try {
      const t = performance.now(); for (const x of this.vifs) if (!x.poser(t)) this.vifs.delete(x);
      let haut = 0; for (const x of this.bonbons) if (x.boite.zIndex > haut) haut = x.boite.zIndex; const z = haut > 2 ? '3' : ''; if (this.toile.style.zIndex !== z) this.toile.style.zIndex = z; // une bombe qui enfle passe devant les géants et la brume
      this.r.render(this.scene);
    } catch (e) { console.error(e); this.perdu = true; return this.secours?.(); }
    if (this.vifs.size) this.tourner();
  }
}

/** Android et son navigateur : là où l'affichage ordinaire peine. Ailleurs (iPhone, ordinateur), il est déjà fluide. */
export const VOULU = typeof document !== 'undefined' && /Android/.test(navigator.userAgent) && /Chrome\//.test(navigator.userAgent);
let ouverture = null;
/** Le plateau PixiJS, ouvert une seule fois et gardé de partie en partie ; null si l'appareil ne peut pas. */
export function ouvrirPlateau() {
  if (!VOULU) return Promise.resolve(null);
  ouverture ??= import('./pixi.js').then(m => { PIXI = m; return new Plateau().ouvrir(); }).catch(e => { console.warn('PixiJS indisponible', e); return null; });
  const moi = ouverture; return moi.then(p => { if (!p?.perdu) return p; if (ouverture === moi) ouverture = null; return ouvrirPlateau(); }); // perdue en route : une toile neuve
}
