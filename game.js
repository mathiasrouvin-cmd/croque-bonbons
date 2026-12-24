import { Board, W, H, BOMB, CRATE, CHERRY, CHOCO, EGG, VASE, KEY, BALLOON, BUBBLE, HEDGE, NUT, TIN, LAMP, GOLD, isBlock } from './engine.js';
import { COLORS, ICON, boss, chauffer, classesDe, dessinsDuLieu, figerTout, goalIcon, pieceClass, setPlace, giantArt, lootArt, chestArt, trainArt, trackArt, flagArt, henArt, PLACES } from './art.js';
import { $, h, ico, nf, toast, confirmBox, guard } from './ui.js';
import { S, reached, save, spend, stock, unsure } from './api.js';
import { LEVELS } from './levels.js';
import { play } from './sound.js';
import { raw, tr } from './i18n.js';
import { fissurer, ouvrirFx, preparerFx, RAINBOW } from './fx.js';
import { adresse, autonome, cadrePlateau, fond, image, palette, peindre } from './royaume.js';
import { ouvrirPlateau, VOULU } from './plateau.js';
import { CHAPTERS, chapterOf, sceneOf } from './world.js';

const wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const pos = (x, y) => `translate(${x * 100}%,${y * 100}%)`;
const FLY = 820; // durée de vol d'une hélice
const AVANT = 900, AVANT_MAX = 3500; // écran d'avant partie
const MEGA = 650; // deux bonbons explosifs : la bombe géante enfle avant de sauter
const CHARGE = 380; // le bonbon explosif se gonfle avant d'exploser
const NOVA = 900; // deux boules magiques : l'énergie s'accumule plus longtemps
const ZAP = 560; // la boule magique se charge avant de foudroyer
const MERGE = 340; // les bonbons alignés tourbillonnent jusqu'au bonbon spécial
const TWIN = 340; // le miroir répond un peu après
const FUSE = 660; // deux bonbons spéciaux échangés fusionnent
const PAS = 62, ONDE = 55; // ms par case : un rayon qui file, le souffle d'une bombe
const POSE = 620; // toutes les cibles de la boule magique sont transformées : on les regarde avant qu'elles partent
const LONG = 2400; // au-delà, une chaîne est resserrée pour rester rythmée
const ecartLaser = f => Math.min(90, 1200 / f.to.length), ecartDepart = f => Math.min(120, 1300 / f.to.length); // d'une cible à la suivante
const special = p => p && (p.s || p.c === BOMB), charging = f => f.r > 4 ? NOVA : f.r > 2 ? MEGA : CHARGE;
const colorOf = p => COLORS[p.c] ?? (p.c === CRATE ? '#d98a35' : p.c === CHOCO ? '#7d4327' : p.c === EGG ? '#fff1c9' : p.c === VASE ? COLORS[p.v] : p.c === KEY ? '#ffcf2e' : p.c === BALLOON ? '#ff5a3c' : ({ [BUBBLE]: '#8fdcff', [HEDGE]: '#8a5a42', [NUT]: '#c98d4e', [TIN]: '#9fc0de', [LAMP]: '#ff8a1e', [GOLD]: '#ffc31f' })[p.c] ?? '#ffd98a');

const CASE = 42, MARGE = 11; // le cadre est dessiné pour des cases de 42, puis mis à l'échelle
/** Chapitre dont on prend les couleurs : celui du niveau, sinon le premier du même lieu ; null hors de l'aventure. */
const chapitreDe = o => { const n = +/^Niveau (\d+)$/.exec(o.title)?.[1], c = n ? chapterOf(n) : -1; if (CHAPTERS[c] && (!o.scene || sceneOf(c) === o.scene)) return c; const l = o.scene ? CHAPTERS.findIndex((_, i) => sceneOf(i) === o.scene) : -1; return l < 0 ? null : l; };

/** Tous les bonbons que peut montrer un niveau à n couleurs. */
const bonbons = n => ['p-10', 'p-rotor', ...Array.from({ length: Math.min(6, n) }, (_, c) => ['', 'h', 'v', 'w', 'f', 'g'].map(s => `p-${c}${s}`)).flat()];
/** Côté d'une case : le dernier mesuré, sinon une estimation. */
let mesuree = 0; const coteDe = () => mesuree || (innerWidth < 600 ? (innerWidth - 8) / W : Math.min((innerWidth - 36) / W, 104));
/** Sans l'éclat des images clés : un filtre par bonbon coûterait une couche de dessin de plus par image. */
const mat = images => images.map(({ filter, ...reste }) => reste);
const gardees = []; // images du tableau de bord, lues une fois et gardées
/** Prépare les dessins du niveau n pendant que la page est tranquille : la partie s'ouvre alors sans attendre. Sans effet la deuxième fois. */
export function preparerPartie(n = Math.min(reached(), LEVELS.length)) {
  const L = LEVELS[n - 1]; if (!L) return; preparerFx(); chauffer([...classesDe(new Board(L, 1).cells, sceneOf(chapterOf(n))), ...bonbons(L.colors)]);
  if (VOULU) ouvrirPlateau().then(P => P && !P.g && $('#game').hidden && P.preparer(dessinsDuLieu(sceneOf(chapterOf(n))), coteDe()));
  if (!gardees.length) for (const a of [['medaillon'], ['medaillon', true], ['mascotte', 'assis'], ['mascotte', 'joie'], ['mascotte', 'salut'], ['sortie'], ['son'], ['muet'], ['marteau'], ['melange']]) gardees.push(Object.assign(new Image(), { src: adresse(...a) }));
}
const plusTard = ms => setTimeout(() => (globalThis.requestIdleCallback ?? setTimeout)(() => $('#game').hidden && preparerPartie()), ms);
if (typeof document !== 'undefined') plusTard(2500); // la carte d'abord
/** Laisse passer une image affichée. */
const image1 = () => new Promise(r => { const t = setTimeout(r, 120); requestAnimationFrame(() => setTimeout(() => { clearTimeout(t); r(); })); });
/** Lance une partie. opts : { level, seed, title, boosters, lose(view) }. Résout { won, score } ou null si abandon. */
export function playGame(opts) { return new Promise(done => { const g = new Game(opts, done); opts.onstart?.(g); }); }

class Game {
  constructor(o, done) {
    Object.assign(this, o);
    setPlace(this.scene); this.b = new Board(o.level, o.seed ?? (Math.random() * 2 ** 32) >>> 0);
    this.els = new Map(); this.busy = true; this.sel = null; this.tool = null; this.cur = null;
    this.build();
    // Glisser depuis le bord de l'écran ou presser « retour » ne fait rien pendant un niveau : seule la flèche en bas à gauche fait quitter.
    // iPhone, icône sur l'écran d'accueil : sans page précédente, le geste n'existe même pas.
    this.trap = !navigator.standalone; if (this.trap) history.pushState({ game: 1 }, '');
    this.onpop = () => { history.pushState({ game: 1 }, ''); };
    this.onedge = e => { const x = e.touches[0]?.clientX; if (e.cancelable && (x < 18 || x > innerWidth - 18) && !e.target.closest('button')) e.preventDefault(); };
    if (this.trap) addEventListener('popstate', this.onpop);
    $('#game').addEventListener('touchstart', this.onedge, { passive: false });
    this.stats = { moved: 0, combos: 0 };
    this.finish = r => {
      const b = this.b; this.onend?.({ won: !!r?.won, moved: this.stats.moved, crates: b.broken, made: { ...b.made }, collected: [...b.collected], combos: this.stats.combos });
      clearTimeout(this.hint); clearTimeout(this.rest); this.fx.stop(); this.dead = true; this.P?.debrancher(this);
      removeEventListener('popstate', this.onpop); removeEventListener('resize', this.onsize); $('#game').removeEventListener('touchstart', this.onedge); $('#game').removeEventListener('click', this.onskip); if (this.trap) history.back();
      this.voile?.remove(); $('#game').hidden = true; $('#game').replaceChildren(); done(r); plusTard(3000);
    };
    this.entrer();
    setTimeout(() => this.dead || this.fx.viser([this.bossEl?.firstChild, ...this.goalEls.map(el => el.firstChild)].filter(Boolean)), 700);
  }
  /** Écran d'avant partie, aux couleurs du chapitre : les bonbons du niveau sont peints pendant ce temps, rien ne se dessine plus en jeu. Jamais moins de AVANT ms, jamais plus de AVANT_MAX. */
  async charger(s) {
    const t0 = performance.now(), p = palette(chapitreDe(this)), barre = h('i'), attends = ms => new Promise(r => setTimeout(r, Math.max(0, ms)));
    this.voile = h('.avantpartie', { role: 'status', 'aria-label': 'Chargement…', style: `--h:${p.ciel[0]};--b:${p.ciel.at(-2)}` }, h('.rayons'), h('.ami2', { html: image('mascotte', 'joie'), 'aria-hidden': 'true' }), h('p.nom', {}, this.title), h('.barre', {}, h('span', {}, barre)));
    document.body.append(this.voile); await image1();
    const classes = [...new Set(s.cells.filter(Boolean).map(pieceClass))], volants = bonbons(this.level.colors);
    let P = null; const tout = ouvrirPlateau().then(async p => { if (!p) return; await image1(); mesuree = this.board.clientWidth / W || coteDe(); await p.preparer(dessinsDuLieu(this.scene ?? ''), mesuree); P = p; }).catch(console.error).then(() => figerTout(P ? volants : [...classes, ...volants])); barre.style.transform = 'translateX(-10%)'; // la barre avance d'un pas régulier
    await Promise.race([Promise.all([tout, attends(AVANT)]), attends(AVANT_MAX - (performance.now() - t0))]); barre.style.cssText = 'transform:none;transition-duration:.15s'; this.P = P;
  }
  /** L'écran d'avant partie s'efface sur le plateau vide, juste avant que les bonbons tombent. */
  lever() { const v = this.voile; if (!v) return; this.voile = null; v.classList.add('fini'); setTimeout(() => v.remove(), 260); }
  /** Le plateau s'installe en plusieurs temps, une image affichée entre chaque, au lieu d'un seul long blocage : écran, décor, puis bonbons qui tombent. */
  async entrer() {
    const root = $('#game'), s = this.b.snapshot(); root.style.opacity = 0; const pret = this.charger(s); s.jelly.forEach((v, i) => this.jelly(i, v)); this.status(s);
    await image1(); if (this.dead) return; this.board.hidden = false;
    await image1(); if (this.dead) return; const fond = this.decor(root, palette(chapitreDe(this))); root.style.opacity = '';
    await pret; if (this.dead) return; await Promise.race([fond, new Promise(r => setTimeout(r, 900))]); if (this.dead) return; await image1(); if (this.dead) return; if (this.P?.perdu) this.P = null; // perdu pendant le chargement
    this.P?.brancher(this, calm.matches, () => this.secours()); this.fx.regler(!!this.P); this.lever();
    let t0; for (const bas of [false, true]) { // le haut du plateau, puis le bas une image plus tard, avancé d'autant : la chute est la même
      await image1(); if (this.dead) return; t0 ??= performance.now(); const avance = performance.now() - t0;
      s.cells.forEach((p, i) => { const y = (i / W) | 0; if (p && (y > 4) === bas) this.drop(this.els.get(p.id) ?? this.spawn(p, i, this.level.up ? y + H : y - H), i, H, (this.level.up ? y + 1 : H - y) * 28 + (i % W) * 14 - avance); });
    }
    this.busy = false; this.armHint();
  }
  /** PixiJS a lâché en pleine partie : les bonbons redeviennent des éléments de la page, là où ils en étaient. */
  secours() {
    const P = this.P; if (!P || this.dead) return; this.P = null; P.debrancher(this); this.fx.regler(false);
    this.els.clear(); this.shown.forEach((p, i) => p && this.spawn(p, i, (i / W) | 0)); if (this.sel != null) this.select(this.sel);
  }
  /** Pose un bonbon sur le plateau, ou le fait passer devant les autres. */
  poser(el) { this.P ? this.P.ajouter(el) : this.board.append(el); }
  /** Le bonbon affiché en case i, même s'il est en train de disparaître. */
  en(i) { return this.P ? this.P.trouver(i) : this.board.querySelector(`.piece[data-i="${i}"]`); }
  build() {
    this.gauge = this.stars ? h('.gauge', { role: 'img' }, h('.track', {}, h('i'), [6, 55, 96].map(x => h('span', { style: `left:${x}%` }, ico(image('etoile', false)))))) : '';
    this.movesEl = h('b'); this.scoreEl = h('b'); this.goalsEl = h('.goals');
    this.board = h(this.level.up ? '.board.up' : '.board', { tabindex: 0, role: 'application', 'aria-label': 'Plateau de bonbons. Flèches pour se déplacer, Entrée pour choisir, puis une flèche pour échanger.' });
    this.cadre = h('.cadre'); this.stage = h('.stage', {}, this.board, this.cadre); this.canvas = h('canvas.fx'); this.fx = ouvrirFx(this.canvas, this.stage);
    this.jellies = [];
    for (let i = 0; i < W * H; i++) {
      const at = `--x:${i % W};--y:${(i / W) | 0}`;
      this.jellies.push(this.board.appendChild(h('.jelly', { style: at })));
    }
    // Sous les bonbons : tapis, trésors, confiture. Par-dessus : portes et géants, qui prennent plusieurs cases.
    const box = (cls, i, w = 1, t = 1, html = '') => this.board.appendChild(h(cls, { style: `--x:${i % W};--y:${(i / W) | 0};--w:${w};--h:${t}`, html }));
    for (const [y, d] of this.level.belts ?? []) for (let x = 0; x < W; x++) this.board.insertBefore(h('.belt' + (d < 0 ? '.left' : ''), { style: `--x:${x};--y:${y}` }), this.jellies[0]);
    this.loot = this.b.treasures.map((t, n) => { const el = box('.loot', t.i, t.w, t.h, lootArt(n, t.w, t.h)); this.board.insertBefore(el, this.jellies[0]); el.voile = box('.voile', t.i, t.w, t.h, lootArt(n, t.w, t.h, true)); return el; });
    // La nappe de neige déborde sur les cases voisines, jamais sur le cadre
    this.ourlets = this.b.jelly.map((v, i) => {
      if (!v) return null; const x = i % W, y = (i / W) | 0, bord = (a, b) => a < 0 || b < 0 || a >= W || b >= H || this.b.wall[b * W + a] ? '0' : '-20%', c = [bord(x, y - 1), bord(x + 1, y), bord(x, y + 1), bord(x - 1, y)];
      const el = this.board.insertBefore(h('.ourlet', { style: `--x:${x};--y:${y}` }), this.jellies[0]); if (c.includes('0')) el.style.clipPath = this.jellies[i].style.clipPath = `inset(${c.join(' ')})`; return el;
    });
    for (const [y, d] of this.level.belts ?? []) this.board.append(h('.rail' + (d < 0 ? '.left' : ''), { style: `--y:${y}` }));
    this.jams = this.b.jam?.map((v, i) => box('.jam' + (v ? '.on' : ''), i));
    this.gateEls = this.b.gates.map(i => [i, box('.gate', i)]);
    this.addGiant = g => { const el = box('.giant', g.i, g.w, g.h, giantArt(this.scene || 'm', g.w, g.h, 0, g.power)); el.append(h('b', {}, g.hp)); return el; }; this.giantEls = this.b.giants.map(this.addGiant);
    this.chestEls = this.b.chests.map(g => { const el = box('.coffre', g.i, g.w, g.h, chestArt(g.seals)); el.dataset.n = g.seals.length; return el; });
    this.trainEls = this.b.trains.map(t => {
      t.path.forEach((i, k) => { const d = j => j == null ? null : [j % W - i % W, ((j / W) | 0) - ((i / W) | 0)]; this.board.insertBefore(h('.track', { style: `--x:${i % W};--y:${(i / W) | 0}`, html: trackArt(d(t.path[k - 1]), d(t.path[k + 1])) }), this.jellies[0]); });
      const flag = box('.depot', t.path.at(-1), 1, 1, flagArt()), el = box('.train', 0, 1, 1, trainArt()); el.style.transform = pos(t.path[0] % W, (t.path[0] / W) | 0); el.append(h('b', {}, t.path.length - 1)); el.flag = flag; this.face(el, t.path, 0); return el;
    });
    this.henEls = this.b.hens.map(g => { const el = box('.hen', g.i, g.w, g.h, henArt(g.k)); el.dataset.k = g.k; return el; });
    this.fogEls = this.b.fogs.map(f => { // une nappe, et une seule étiquette au milieu : la couleur à récolter et le compte
      const xs = f.cells.map(i => i % W), ys = f.cells.map(i => (i / W) | 0), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x + 1, t = Math.max(...ys) - y + 1;
      const lab = box('.foglab', y * W + x, w, t), num = h('b', {}, f.n); lab.append(h('span', {}, ico(goalIcon('c' + f.c)), num)); return { cells: f.cells.map(i => box('.fog', i)), lab, num };
    });
    if (this.level.mirror) this.board.append(h('.mirror'));
    const mute = h('button.rond', { 'aria-label': 'Son', html: image(S.mute ? 'muet' : 'son'), onclick: () => { S.mute = !S.mute; save(); mute.innerHTML = image(S.mute ? 'muet' : 'son'); play('tap'); } });
    const tool = (k, label, dessin, teinte) => h('button.tool.' + teinte, { 'data-k': k, onclick: e => this.useTool(k, e.currentTarget) }, h('span.face.rond.' + teinte, { html: image(dessin), 'aria-hidden': 'true' }), h('span.nom-outil', {}, label), h('span.cost.nb'));
    this.tools = h('.tools', {}, this.boosters ? [tool('hammer', 'Marteau', 'marteau', 'rose'), tool('shuffle', 'Mélange', 'melange', 'miel')] : h('p', {}, this.note));
    this.count();
    const root = $('#game'); root.removeAttribute('style');
    root.replaceChildren(
      h('.hud', {}, h('h1.titre', {}, this.title), h('.buts', {}, this.goalsEl), h('.stat.moves', {}, this.movesEl, h('span', {}, 'coups'))),
      h('.bar', {}, h('.stat.points', { 'aria-label': 'Score', role: 'img' }, this.scoreEl), this.gauge),
      h('.bwrap', {}, this.level.boss ? (this.bossEl = h('.guard', {}, ico(boss(this.tier ?? 1)), h('.life', {}, h('i')))) : '', this.level.up ? h('p.upnote', {}, 'Monde à l\'envers : tout tombe vers le haut') : '', this.stage),
      this.dock = h('.dock', {}, h('button.rond.sortie', { 'aria-label': 'Quitter la partie', html: image('sortie'), onclick: () => this.quit() }), this.tools, mute));
    this.stage.append(this.canvas); const jeton = this.movesEl.parentElement.style; jeton.setProperty('--disque', fond('medaillon')); jeton.setProperty('--alerte', fond('medaillon', true));
    const more = (this.level.boss ? (innerHeight < 740 ? 50 : innerWidth < 600 ? 72 : 56) : 0) + (this.level.up ? innerWidth < 600 ? 22 : 34 : 0); root.style.setProperty('--more', more + 'px'); // place prise au-dessus du plateau
    const vide = (y, d) => { let n = 0; while (n < 4 && Array.from({ length: W }, (_, x) => this.b.wall[(y + n * d) * W + x]).every(Boolean)) n++; return n; }; this.creux = [vide(0, 1), vide(H - 1, -1)];
    (this.onsize = () => { this.fx.mesurer(); requestAnimationFrame(() => this.P?.mesurer()); // tablette : les rangées vides du haut et du bas ne prennent pas de place, les cases en profitent
      const large = innerWidth >= 600, [a, b] = large ? this.creux : [0, 0]; root.style.setProperty('--r0', a); root.style.setProperty('--r1', b);
      root.classList.toggle('haut', !large && innerHeight - (innerWidth - 8) / 9 * 11 - more >= 250); })(); addEventListener('resize', this.onsize); // assez de hauteur pour les grands boutons ronds
    root.hidden = false; this.board.hidden = true;
    this.board.addEventListener('pointerdown', e => this.down(e));
    this.board.addEventListener('pointermove', e => this.move(e));
    for (const t of ['pointerup', 'pointercancel']) this.board.addEventListener(t, () => (this.drag = null));
    this.board.addEventListener('keydown', e => this.key(e));
  }
  /** Paysage du chapitre, cadre en sucre d'orge qui suit la découpe du plateau, comptoir des outils et mascotte : des images préparées une seule fois. */
  decor(root, p) {
    const mur = i => this.b.wall[i], mask = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => !mur(y * W + x))), s = this.board.clientWidth / W || CASE, large = (innerWidth - W * s) / 2 * CASE / s > 8;
    const cote = q => root.querySelector(q).getBoundingClientRect().bottom, d = this.dock.getBoundingClientRect(), lieux = { t0: this.board.getBoundingClientRect().top, bar: cote('.bar'), hud: cote('.hud') }; // tout mesurer avant de rien changer
    this.cadre.style.cssText = `--m:${MARGE / CASE};--hc:${(H * CASE + 2 * MARGE + 14) / CASE};background-image:url("data:image/svg+xml,${encodeURIComponent(autonome(cadrePlateau(mask, CASE, MARGE, { ...(large ? {} : { e: 1.3, w: 4.4, o: .7 }), ...(this.level.jelly && { sol: ['#9a9be6', '#abaef0'] }) /* sol plus foncé : la neige ressort */ })))}")`;
    root.style.background = `linear-gradient(${p.ciel.join()})`; const peint = this.paysage(root, p, s, lieux); this.dock.style.setProperty('--comptoir', fond('comptoir', Math.round((d.height + 26) * 390 / d.width)));
    // Croquin s'assoit dans un coin découpé du plateau ; sans coin libre, il se tient sur le comptoir s'il y a la place
    const assise = x => { let y = 0; while (y < H && mur(y * W + x)) y++; return y > +root.style.getPropertyValue('--r0') && y < 5 ? y : 0; }, x = assise(0) ? 0 : assise(W - 1) ? W - 1 : -1;
    this.ami = h('.ami' + (x < 0 ? '.debout' : x ? '.droite' : ''), { 'aria-hidden': 'true', style: x < 0 ? '' : `--x:${x};--y:${assise(x)}`, html: image('mascotte', x < 0 ? 'salut' : 'assis') + image('mascotte', 'joie') }); if (x >= 0 || d.height > 108 || innerWidth >= 700) (x < 0 ? this.dock : this.stage).append(this.ami); return peint;
  }
  /** Le décor suit la mise en page : château posé dans la plus grande échancrure du haut du plateau, collines jusqu'au comptoir. */
  paysage(root, p, s, { t0, bar, hud }) {
    const u = 844 / innerHeight, l = innerWidth * u, [r0, r1] = this.creux, mur = Array.from({ length: W }, (_, x) => { let n = 0; while (n < H && this.b.wall[n * W + x]) n++; return n; });
    let best = { v: 0 }; for (let a = 0; a < W; a++) for (let b = a; b < W; b++) { const n = Math.min(...mur.slice(a, b + 1)), e = (b - a + 1) * s, v = Math.min(e * .86, t0 + n * s - bar + 14, 190); if (b - a < 4 && (!a && mur[0] || b === W - 1 && !mur[0])) continue; const c = (a + b + 1) / 2 - W / 2; if (v - Math.abs(c) > best.v) best = { v: v - Math.abs(c), t: v, x: (innerWidth - W * s) / 2 + (a + b + 1) / 2 * s, y: t0 + n * s + 6 }; }
    if (!(best.t > 62)) { const b = t0 + r0 * s + 14; best = { x: innerWidth / 2, y: b, t: Math.max(80, b - hud - 2) }; }
    const n = v => Math.round(v * u), haut = innerWidth > 800 ? 800 : innerWidth;
    return peindre(haut, Math.round(haut * innerHeight / innerWidth), 'fondPartie', p, Math.round(l), [n(hud), n(t0 + r0 * s), n(t0 + (H - r1) * s)], { x: Math.round(best.x * u + 195 - l / 2), y: n(best.y), t: n(best.t) }).then(i => this.dead || (root.style.backgroundImage = `${i}, linear-gradient(${p.ciel.join()})`, root.style.backgroundSize = 'cover', root.style.backgroundPosition = '50% 0'));
  }
  /** Croquin se réjouit un instant, d'un petit bond. */
  joie(ms = 1500) {
    if (!this.ami || this.ending) return; clearTimeout(this.content); this.ami.classList.add('gai'); this.content = setTimeout(() => this.ending || this.ami.classList.remove('gai'), ms);
    if (!calm.matches) this.ami.animate([{ translate: '0 0' }, { translate: '0 -16%', offset: 0.35 }, { translate: '0 0', offset: 0.7 }, { translate: '0 -5%', offset: 0.85 }, { translate: '0 0' }], { duration: 620, easing: 'ease-in-out' });
  }
  /** Le train regarde du côté où il va. */
  face(el, path, k) { const d = path[k + 1] % W - path[k] % W; if (d) el.classList.toggle('left', d < 0); }
  /** Nombre d'outils restants sur chaque bouton. */
  count() { this.tools.querySelectorAll('.tool').forEach(el => { const n = stock(el.dataset.k); el.lastChild.replaceChildren(...(n ? [h('i', {}, raw('x ')), String(n)] : [tr('Aucun')])); el.classList.toggle('none', !n); }); }
  cellAt(e) {
    const r = this.board.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * W), y = Math.floor((e.clientY - r.top) / r.height * H);
    return x < 0 || y < 0 || x >= W || y >= H ? null : y * W + x;
  }
  down(e) {
    const i = this.cellAt(e);
    if (this.busy || i == null || (!this.b.cells[i] && !(this.tool === 'hammer' && this.b.fixed(i)))) return;
    this.board.setPointerCapture(e.pointerId);
    this.pick(i);
    if (!this.busy && this.sel === i) this.drag = { i, x: e.clientX, y: e.clientY };
  }
  move(e) {
    const d = this.drag; if (!d || this.busy) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y, s = this.board.clientWidth / W * 0.42;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < s) return;
    this.drag = null;
    const hz = Math.abs(dx) > Math.abs(dy), t = d.i + (hz ? Math.sign(dx) : Math.sign(dy) * W);
    this.trySwap(d.i, t);
  }
  pick(i) {
    if (this.tool === 'hammer') return this.hit(i);
    if (this.sel != null && Board.adjacent(this.sel, i)) return this.trySwap(this.sel, i);
    this.select(this.sel === i ? null : i);
    if (this.sel == null) this.select(i);
  }
  select(i) {
    this.choisi?.classList.remove('sel'); this.choisi = null;
    this.sel = i;
    if (i != null) play('pick');
    if (i != null) { this.choisi = this.els.get(this.b.cells[i]?.id); this.choisi?.classList.add('sel'); }
  }
  key(e) {
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -W, ArrowDown: W }[e.key];
    if (!d && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault(); if (this.busy) return;
    this.cur ??= 49; // centre du plateau
    if (d) {
      const n = this.cur + d;
      if (n < 0 || n >= W * H || (Math.abs(d) === 1 && !Board.adjacent(n, this.cur))) return;
      if (this.sel != null) return this.trySwap(this.sel, n);
      this.cur = n;
      this.curEl ??= this.board.appendChild(h('.cursor'));
      this.curEl.style.cssText = `--x:${n % W};--y:${(n / W) | 0}`;
    } else if (this.b.cells[this.cur]) this.tool ? this.hit(this.cur) : this.select(this.sel === this.cur ? null : this.cur);
  }
  async trySwap(a, z) {
    this.select(null); this.drag = null; if (!this.busy) this.tidy();
    if (this.busy || z < 0 || z >= W * H || !Board.adjacent(a, z)) return;
    const p = this.els.get(this.b.cells[a]?.id), q = this.els.get(this.b.cells[z]?.id);
    if (!p || !q) return;
    this.busy = true; clearTimeout(this.hint); this.halo?.remove();
    const pa = this.b.cells[a], pz = this.b.cells[z], steps = this.b.swap(a, z);
    if (!steps) {
      play('bad');
      if (!isBlock(this.b.cells[a]) && !isBlock(this.b.cells[z])) { this.nudge(p, a, z); this.nudge(q, z, a); await wait(300); }
      this.busy = false; return this.armHint();
    }
    this.stats.moved++; this.onmove?.(); p.style.zIndex = 1; // le bonbon déplacé passe au-dessus
    play('swap');
    if (special(pa) && special(pz)) this.stats.combos++;
    if (special(pa) && special(pz) && !pa.k && !pz.k && !calm.matches) this.duo = { a, z, p, q, ca: colorOf(pa), cz: colorOf(pz), nova: pa.c === BOMB && pz.c === BOMB, mega: pa.s === 'w' && pz.s === 'w' };
    await this.run(steps); await this.check();
  }
  async useTool(k, btn) {
    if (this.busy) return;
    if (this.tool) { this.tool = null; this.board.classList.remove('aim'); return btn.classList.remove('on'); }
    if (!stock(k) && !unsure('spend', k)) return toast(`Plus de ${k === 'hammer' ? 'marteau' : 'mélange'}. Gagne-en dans l'aventure ou passe à la boutique.`);
    if (k === 'hammer') { this.tool = k; btn.classList.add('on'); this.board.classList.add('aim'); return toast('Touche la case à écraser.'); }
    this.busy = true;
    if (await guard(btn, async () => { await spend(k); this.count(); return true; })) await this.run(this.b.shuffle());
    this.busy = false; this.armHint();
  }
  async hit(i) {
    if (this.b.cells[i]?.c === CHERRY) return toast('Le marteau ne casse pas les cerises.');
    this.tool = null; this.board.classList.remove('aim');
    const btn = this.tools.querySelector('.on'); btn?.classList.remove('on');
    this.busy = true;
    if (await guard(btn, async () => { await spend('hammer'); this.count(); return true; })) { await this.run(this.b.hammer(i)); return this.check(); }
    this.busy = false;
  }
  async quit() {
    if (this.ending || this.b.won()) return this.skip(); // la partie est gagnée, même si la cascade n'est pas finie : on ne peut plus la perdre
    if (this.asking || this.dead) return;
    this.asking = true;
    const ok = await confirmBox('Quitter la partie ?', (typeof this.quitText === 'function' ? this.quitText() : this.quitText) ?? 'Ta progression dans ce niveau sera perdue.', 'Quitter');
    this.asking = false;
    if (!ok || this.dead) return;
    if (this.ending || this.b.won()) return this.skip(); // gagnée pendant que la question était posée
    this.finish(null);
  }
  /** Partie terminée : un toucher n'importe où passe les animations. Le score est déjà acquis, il ne change pas. */
  end() {
    this.joie(1e6); this.ending = true;
    this.tools.replaceChildren(h('p.skip', {}, 'Touche l\'écran pour passer'));
    this.onskip = e => { if (!e.target.closest('.dock .rond')) this.skip(); };
    $('#game').addEventListener('click', this.onskip);
  }
  skip() { this.skipped = true; this.wake?.(); }
  /** Attente que skip() interrompt. */
  pause(ms) { return this.skipped ? Promise.resolve() : new Promise(r => { this.wake = r; setTimeout(r, ms); }); }
  async check() {
    const b = this.b;
    if (this.dead) return;
    if (b.won()) {
      this.end(); this.banner('Sucré !'); play('win'); if (!calm.matches) this.fx.party(); await this.pause(900);
      if (b.moves) {
        const n = b.saved(), pts = n * b.movePoints();
        if (n && this.stars && !this.skipped) { this.banner(`${n} coup${n > 1 ? 's' : ''} : +${nf(pts)}`); play('coin'); }
        const stop = setTimeout(() => this.skip(), 9000); // les longues chaînes s'arrêtent là : le score est déjà compté
        await this.run(b.finale()); clearTimeout(stop);
      }
      await this.pause(300); if (!this.dead) this.finish({ won: true, score: b.score }); return;
    }
    if (b.moves > 0 && !b.boom) { this.busy = false; return this.armHint(); }
    if (!b.goals().length) { this.end(); this.banner('Terminé !'); await this.pause(1000); if (!this.dead) this.finish({ won: true, score: b.score }); return; }
    play('lose'); await wait(400);
    if (this.dead) return;
    this.asking = false; // la boîte qui suit remplace une éventuelle « Quitter la partie ? »
    if (await this.lose(this)) { b.extend(5); this.sync(b.snapshot()); this.busy = false; return this.armHint(); }
    if (!this.dead) this.finish({ won: false, score: b.score });
  }

  // ---------- Animation ----------
  // Chaque pièce a deux couches : l'extérieure se déplace, l'intérieure (<i>) se déforme.
  // Tout passe par transform/opacity, que le navigateur anime sans bloquer.
  async run(steps) {
    for (const s of steps) {
      if (this.dead || this.skipped) return;
      if (this.duo && s.type === 'clear') { await this.merge(this.duo); this.duo = null; if (this.dead || this.skipped) return; }
      const ms = s.type === 'clear' ? this.clear(s) : s.type === 'fall' ? this.fall(s) : (this.sync(s), { swap: 230, shuffle: 660, convert: 480, spread: 380, flip: 430, attack: 520, belt: 380, rise: 440, walk: 480, hop: 430, doze: 260, tick: s.boom ? 700 : 120 }[s.type]);
      if (s.type === 'shuffle') { this.banner('On mélange !'); play('shuffle'); }
      if (s.type === 'convert') play('make');
      if (s.type === 'spread') play('spread');
      if (s.type === 'flip') play('shuffle');
      if (s.type === 'belt') play('swap');
      if (s.type === 'rise') { play('bulle'); for (const [i, k] of s.lost) { this.grow(this.els.get(s.cells[k].id)); if (!calm.matches) this.fx.burst(i, '#8fdcff', 0, 8); } }
      if (s.type === 'walk') { play('swap'); s.giants.forEach((g, n) => { // un pas de côté, en se dandinant
        const el = this.giantEls[n], from = +el.style.getPropertyValue('--x'), to = g.i % W; if (!g.hp || from === to) return; el.style.setProperty('--x', to); if (calm.matches) return;
        const d = (from - to) * this.board.clientWidth / W; el.animate([{ translate: d + 'px 0' }, { translate: '0 0' }], { duration: 400, easing: 'ease-in-out' }); el.firstChild.animate([{ transform: 'none' }, { transform: 'translateY(-6%) rotate(-5deg)' }, { transform: 'none' }, { transform: 'translateY(-6%) rotate(5deg)' }, { transform: 'none' }], { duration: 400 }); }); }
      if (s.type === 'hop') this.buzz(s);
      if (s.type === 'attack') { play('spread'); this.bossEl?.firstChild.animate([{ transform: 'none' }, { transform: 'translateY(22%) scale(1.15)' }, { transform: 'none' }], { duration: 420, easing: 'ease-in-out' }); if (!calm.matches) this.fx.bolt(3, s.at, '#d98a35', 0, 260); }
      if (s.boom) { this.banner('Boum !'); play('wrap', 0); s.cells.forEach((p, i) => { if (p?.t === 0 && !calm.matches) { this.fx.blast(i, 2, '#ff8a1e', 0, 1); this.fissurer(i, 2, 0); } }); }
      await this.pause(calm.matches && s.type !== 'clear' ? ms * 0.6 : ms);
    }
  }
  /** Les abeilles volent d'un bonbon à l'autre. */
  buzz(s) {
    if (calm.matches) return;
    for (const [a, z] of s.jumps) {
      const x0 = a % W, y0 = (a / W) | 0, x1 = z % W, y1 = (z / W) | 0, el = h('.flyer.bee', { html: ICON.fly }), dest = this.els.get(s.cells[z].id)?.firstChild;
      this.stage.append(el); dest?.classList.add('soon'); setTimeout(() => { el.remove(); dest?.classList.remove('soon'); }, 400);
      el.animate([{ transform: pos(x0 + .2, y0 - .2) }, { transform: `${pos((x0 + x1) / 2 + .2, (y0 + y1) / 2 - .75)} scale(1.25)`, offset: 0.5 }, { transform: pos(x1 + .2, y1 - .2) }], { duration: 400, easing: 'ease-in-out', fill: 'both' });
    }
  }
  /** Ce qui n'est pas un bonbon : confiture étalée, géants usés, portes ouvertes, trésors trouvés. */
  scenery(s, when, touche, avant) {
    const plus = (t, f) => t ? setTimeout(() => this.dead || f(), t) : f(); // pas avant sa cause
    s.jam?.forEach((v, i) => { const el = this.jams[i]; if (!v || el.classList.contains('on')) return; setTimeout(() => el.classList.add('on'), when(i)); if (!calm.matches) el.animate([{ scale: 0 }, { scale: 1.2, offset: 0.6 }, { scale: 1 }], { duration: 380, delay: when(i), easing: 'ease-out', fill: 'backwards' }); });
    s.giants?.forEach((g, n) => {
      const o = this.b.giants[n], look = hp => giantArt(this.scene || 'm', o.w, o.h, hp / o.max > 0.6 ? 0 : hp / o.max > 0.3 ? 1 : 2, o.power);
      if (!this.giantEls[n]) { const el = this.giantEls[n] = this.addGiant({ ...o, i: g.i, hp: g.hp }); if (!calm.matches) el.animate([{ opacity: 0, scale: 0 }, { opacity: 0, scale: 0, offset: 0.4 }, { opacity: 1, scale: 1.25, offset: 0.75 }, { opacity: 1, scale: 1 }], { duration: 700, delay: avant, fill: 'backwards' }); return; } // il s'est dédoublé
      const el = this.giantEls[n], was = this.giantHp?.[n] ?? o.max; if (g.hp >= was) return;
      const t = touche(o.cells), mid = [o.i % W + o.w / 2, ((o.i / W) | 0) + o.h / 2];
      setTimeout(() => {
        if (this.dead) return; play('crate', 0);
        if (g.hp) { el.lastChild.textContent = g.hp; el.firstChild.outerHTML = look(g.hp); if (!calm.matches) el.firstChild.animate([{ transform: 'none' }, { transform: 'translateX(-5%) rotate(-3deg)' }, { transform: 'translateX(5%) rotate(3deg)' }, { transform: 'none' }], { duration: 300 }); return; }
        if (calm.matches) return el.remove();
        el.animate([{ opacity: 1, filter: 'brightness(1)', scale: 1 }, { opacity: 1, filter: 'brightness(1.8)', scale: 1.12, offset: 0.4 }, { opacity: 0, filter: 'brightness(2)', scale: 1.25 }], { duration: 300, fill: 'forwards' }); setTimeout(() => el.remove(), 300); play('wrap', 0);
        o.cells.forEach(i => this.fx.burst(i, PLACES[this.scene || 'm'][0], 60, 9)); this.fx.rays(...mid, Math.max(o.w, o.h) + 1, '#ffd45a', 40, 700);
      }, t);
    });
    if (s.giants) this.giantHp = s.giants.map(g => g.hp);
    s.chests?.forEach((seals, n) => {
      const el = this.chestEls[n], o = this.b.chests[n]; if (+el.dataset.n <= seals.length) return; el.dataset.n = seals.length;
      const t = touche(o.cells), mid = [o.i % W + o.w / 2, ((o.i / W) | 0) + o.h / 2];
      setTimeout(() => {
        if (this.dead) return; play('lock');
        if (seals.length) { el.firstChild.outerHTML = chestArt(seals); if (!calm.matches) el.firstChild.animate([{ transform: 'none' }, { transform: 'translateY(-6%) scale(1.06) rotate(-3deg)' }, { transform: 'rotate(3deg)' }, { transform: 'none' }], { duration: 340 }); return; }
        play('make', 0.1, 2); if (calm.matches) return el.remove();
        el.animate([{ opacity: 1, filter: 'brightness(1)', scale: 1 }, { opacity: 1, filter: 'brightness(1.8)', scale: 1.15, offset: 0.4 }, { opacity: 0, filter: 'brightness(2.4)', scale: 1.3 }], { duration: 340, fill: 'forwards' }); setTimeout(() => el.remove(), 340);
        o.cells.forEach(i => this.fx.burst(i, '#ffcf2e', 60, 9)); this.fx.rays(...mid, 3.4, '#ffd45a', 40, 800);
      }, t);
    });
    s.trains?.forEach((k, n) => {
      const el = this.trainEls[n], path = this.b.trains[n].path, was = this.trainAt?.[n] ?? 0; if (k <= was) return;
      const go = path.slice(was, k + 1).map(i => pos(i % W, (i / W) | 0)), ms = 300 * (k - was); plus(touche([path[was]]), () => {
      this.face(el, path, was); el.style.transform = go.at(-1); play('train');
      el.lastChild.textContent = path.length - 1 - k; if (!calm.matches) { el.animate(go.map(transform => ({ transform })), { duration: ms, easing: 'ease-in-out' }); el.firstChild.animate([{ translate: '0 0' }, { translate: '0 -7%' }, { translate: '0 0' }], { duration: 150, iterations: ms / 150 }); }
      setTimeout(() => {
        if (this.dead) return; if (k < path.length - 1) return this.face(el, path, k);
        play('coin'); el.flag.remove(); if (calm.matches) return el.remove();
        el.animate([{ opacity: 1, scale: 1 }, { opacity: 1, scale: 1.35, offset: 0.5 }, { opacity: 0, scale: 1.5 }], { duration: 420, fill: 'forwards' }); setTimeout(() => el.remove(), 420); this.fx.rays(path[k] % W + .5, ((path[k] / W) | 0) + .5, 2.4, '#ffd45a', 0, 700);
      }, calm.matches ? 0 : ms); });
    });
    if (s.trains) this.trainAt = [...s.trains];
    s.hens?.forEach((k, n) => {
      const el = this.henEls[n], o = this.b.hens[n]; if (+el.dataset.k === k && !s.laid) return; const hit = +el.dataset.k !== k; el.dataset.k = k; if (!hit) return;
      const t = touche(o.cells); setTimeout(() => { if (this.dead) return; el.innerHTML = henArt(k); play('crate', 0); if (!calm.matches) el.firstChild.animate([{ transform: 'none' }, { transform: 'translateY(-9%) rotate(-5deg)' }, { transform: 'translateY(0) rotate(4deg)' }, { transform: 'none' }], { duration: 360 }); }, t);
    });
    s.fogs?.forEach((left, n) => {
      const f = this.fogEls[n]; if (!f) return; if (left) { if (f.num.textContent !== String(left)) plus(avant, () => { f.num.textContent = left; if (!calm.matches) f.num.animate([{ scale: 1 }, { scale: 1.35 }, { scale: 1 }], 260); }); return; }
      this.fogEls[n] = null; plus(avant, () => { if (this.P) { f.lab.style.zIndex = 5; for (const el of f.cells) el.style.zIndex = 4; } f.num.textContent = 0; /* se lève devant la toile, même quand une bombe la fait monter */ play('make', 0.1, 2); setTimeout(() => f.lab.remove(), 260);
      f.cells.forEach((el, k) => { const t = 200 + k * 14; if (!calm.matches) el.animate([{ opacity: 1, scale: 1, translate: '0 0' }, { opacity: 0, scale: 1.7, translate: '0 -70%' }], { duration: 460, delay: t, easing: 'ease-out', fill: 'both' }); setTimeout(() => el.remove(), calm.matches ? 0 : t + 460); }); });
    });
    if (s.twin && !calm.matches) for (const i of s.twin) this.fx.bolt(i - i % W + W - 1 - i % W, i, '#9fe8ff', 0, TWIN); // le miroir renvoie l'alignement
    if (s.twin) play('miroir');
    if (s.open && this.gateEls.length && s.open.includes(this.gateEls[0][0])) { const portes = this.gateEls; this.gateEls = []; plus(avant, () => { portes.forEach(([i, el], n) => { if (!calm.matches) { el.firstChild; el.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: '1 0' }], { duration: 360, delay: 160 + n * 12, easing: 'ease-in', fill: 'forwards' }); } setTimeout(() => el.remove(), 540 + n * 12); }); this.banner('Ouvert !'); play('make', 0.15, 2); }); }
    for (const n of s.found ?? []) if (this.loot[n]) {
      const el = this.loot[n]; this.loot[n] = null; plus(Math.max(...this.b.treasures[n].cells.map(when)), () => { el.voile.remove(); el.classList.add('won'); play('coin');
      const goal = this.goalEls?.[s.goals.findIndex(g => g.k === 'treasures')]?.firstChild, a = el.getBoundingClientRect(), z = goal?.getBoundingClientRect();
      setTimeout(() => el.remove(), 1000); if (calm.matches || !z) return;
      const base = getComputedStyle(el).transform, to = `translate(${z.left + z.width / 2 - a.left - a.width / 2}px,${z.top + z.height / 2 - a.top - a.height / 2}px)`; this.stage.append(el);
      el.animate([{ transform: base }, { transform: `${base} scale(1.35) rotate(-5deg)`, offset: 0.3 }, { transform: `${base} scale(1.25) rotate(4deg)`, offset: 0.5 }, { transform: `${to} ${base} scale(.2)` }], { duration: 1000, easing: 'ease-in-out', fill: 'forwards' }); });
    }
  }
  /** Deux bonbons spéciaux : ils tournent l'un autour de l'autre avant de libérer leur effet. */
  merge({ a, z, p, q, ca, cz, nova, mega }) {
    const mx = (a % W + z % W) / 2, my = (((a / W) | 0) + ((z / W) | 0)) / 2;
    this.fx.fuse(a, z, ca, cz, FUSE); play('fuse');
    this.fused = [[p, z], [q, a]].map(([el, i]) => {
      const dx = i % W - mx, dy = ((i / W) | 0) - my; el.style.zIndex = 3;
      return [el, el.animate(Array.from({ length: 13 }, (_, n) => { const u = n / 12, t = u * u * 7.5, r = 1 + 0.5 * Math.sin(Math.PI * u) - u * u, c = Math.cos(t), s = Math.sin(t); return { transform: `${pos(mx + (dx * c - dy * s) * r, my + (dx * s + dy * c) * r)} scale(${1 + 0.35 * u})`, filter: `brightness(${1 + u})` }; }), { duration: FUSE, fill: 'forwards' }), `${pos(mx, my)} scale(1.35)`];
    });
    if (nova) setTimeout(() => this.dead || this.banner('Supernova !'), FUSE + NOVA);
    if (mega) setTimeout(() => this.dead || this.banner('Méga boum !'), FUSE + MEGA + 60);
    return this.pause(FUSE);
  }
  /** Le bonbon spécial jaillit : il surgit en tournant, s'écrase un peu, puis se pose. */
  hatch(el, delay) {
    el.style.zIndex = 2; setTimeout(() => (el.style.zIndex = ''), delay + 620);
    el.firstChild.animate([{ transform: 'scale(0) rotate(-200deg)', filter: 'brightness(3)' }, { transform: 'scale(1.75) rotate(14deg)', filter: 'brightness(1.9)', offset: 0.42 }, { transform: 'scale(.86,1.02) rotate(-5deg)', filter: 'brightness(1.2)', offset: 0.64 }, { transform: 'scale(1.14,1.08) rotate(2deg)', filter: 'brightness(1)', offset: 0.82 }, { transform: 'none', filter: 'brightness(1)' }], { duration: 560, delay, easing: 'ease-out', fill: 'backwards' });
  }
  /** L'onde de choc bouscule les bonbons encore debout. */
  ripple(i, r, delay) {
    const x = i % W, y = (i / W) | 0, far = r + 3;
    for (const el of this.els.values()) {
      const j = +el.dataset.i, dx = j % W - x, dy = ((j / W) | 0) - y, d = Math.hypot(dx, dy); if (!d || d > far) continue;
      const v = (r > 2 ? 60 : 42) * (1 - d / (far + 1)), px = dx / d * v, py = dy / d * v;
      el.firstChild.animate([{ transform: 'none' }, { transform: `translate(${px}%,${py}%) scale(.94) rotate(${px * 0.5}deg)`, offset: 0.3 }, { transform: `translate(${-px * 0.35}%,${-py * 0.35}%) scale(1.03)`, offset: 0.65 }, { transform: 'none' }], { duration: 540, delay: delay + d * ONDE, easing: 'ease-out' });
    }
  }
  /** Ce qui compte pour un objectif s'envole vers son compteur ; les coups portés au gardien volent jusqu'à lui. */
  collect(s, when) {
    if (calm.matches || !this.goalEls || !this.shown) return;
    s.goals.forEach((g, n) => {
      if (g.have <= (this.haves?.[n] ?? 0)) return;
      const gone = i => this.shown[i] && this.shown[i].id !== s.cells[i]?.id, made = s.made.map(m => m.at);
      const ok = g.k === 'boss' ? s.fx.map(f => f.i) : g.k[0] === 's' ? made : this.shown.flatMap((p, i) => p && (g.k === 'jelly' ? s.jelly[i] < this.jellyShown[i] : g.k === 'cages' ? p.k && (gone(i) || !s.cells[i].k) : g.k === 'jam' ? s.jam[i] && !this.jams[i].classList.contains('on') : g.k === 'flies' ? p.b && gone(i) : gone(i) && (/^c\d$/.test(g.k) ? p.c === +g.k[1] : p.c === { crates: CRATE, choco: CHOCO, eggs: EGG, cherries: CHERRY, vases: VASE, keys: KEY, balloons: BALLOON, bubbles: BUBBLE, hedgehogs: HEDGE, nuts: NUT, tins: TIN, lamps: LAMP, golden: GOLD }[g.k])) ? [i] : []);
      const el = g.k === 'boss' ? this.bossEl.firstChild : this.goalEls[n].firstChild;
      ok.slice(0, 6).forEach((i, m) => {
        const t = when(i) + 120 + m * 55, p = this.shown[i]; this.fx.orb(i, el, g.k === 'jelly' ? '#cfe6ff' : p ? colorOf(p) : '#ffd45a', t, 620);
        if (g.k !== 'boss') el.animate([{ transform: 'none' }, { transform: 'scale(1.4) rotate(-8deg)', offset: 0.35 }, { transform: 'none' }], { duration: 260, delay: t + 600, easing: 'ease-out' });
      });
    });
  }
  /** Déplace une pièce vers la case i. */
  place(el, i, dur = 0, delay = 0, easing = 'cubic-bezier(.35,0,.25,1)') {
    const to = pos(i % W, (i / W) | 0), from = el.style.transform;
    el.dataset.i = i;
    if (from === to) return false;
    el.style.transform = to;
    if (dur && !calm.matches) el.animate([{ transform: from }, { transform: to }], { duration: dur, delay, easing, fill: 'backwards' });
    return true;
  }
  nudge(el, a, z) {
    const f = pos(a % W, (a / W) | 0), dx = (z % W - a % W) * 0.45, dy = (((z / W) | 0) - ((a / W) | 0)) * 0.45;
    el.animate([{ transform: f }, { transform: pos(a % W + dx, ((a / W) | 0) + dy), offset: 0.45 }, { transform: f }], { duration: 280, easing: 'ease-in-out' });
  }
  spawn(p, i, y) {
    const el = this.P ? this.P.creer() : h('div.piece', {}, h('i')); this.skin(el, p);
    el.style.transform = pos(i % W, y); el.dataset.i = i;
    this.els.set(p.id, el); this.poser(el);
    return el;
  }
  skin(el, p) { const c = pieceClass(p), i = el.firstChild; if (p.t != null || p.o) i.dataset.t = p.o ? p.o : p.t; if (i.className !== c) { i.className = c; chauffer([c]); return true; } }
  /** Aligne l'affichage sur un état du moteur (échange, mélange, début de partie). */
  sync(s) {
    s.cells.forEach((p, i) => {
      if (!p) return;
      const y = (i / W) | 0, el = this.els.get(p.id) ?? this.spawn(p, i, y);
      el.classList.remove('hinted');
      if (this.skin(el, p) && (s.type === 'convert' || s.type === 'spread' || s.type === 'flip' || s.type === 'attack' || s.type === 'doze')) this.grow(el);
      if (s.type === 'belt' && Math.abs(el.dataset.i % W - i % W) > 1) el.style.transform = pos(i % W ? W : -1, y); // sort d'un côté, revient de l'autre
      this.place(el, i, s.type === 'shuffle' ? 560 : 220);
    });
    this.status(s);
  }
  jelly(i, v) { const c = 'jelly j' + v; if (this.jellies[i].className !== c) { this.jellies[i].className = c; if (!v) this.ourlets[i]?.classList.add('parti'); return true; } }
  /** Images clés d'un bonbon : l'éclat n'est gardé qu'avec PixiJS, où il ne coûte rien. */
  eclat(images) { return this.P ? images : mat(images); }
  grow(el, delay = 0) {
    if (!calm.matches) el.firstChild.animate(this.eclat([{ transform: 'scale(.3)', filter: 'brightness(2.4)' }, { transform: 'scale(1.28)', filter: 'brightness(1.5)', offset: 0.55 }, { transform: 'scale(1)', filter: 'brightness(1)' }]),
      { duration: 340, delay, easing: 'ease-out', fill: 'backwards' });
  }
  /** Chute avec accélération, puis léger rebond à l'arrivée. */
  drop(el, i, dist, delay) {
    const dur = 180 * Math.sqrt(dist);
    this.place(el, i, dur, delay, 'cubic-bezier(.5,.05,.85,.65)');
    if (!calm.matches) el.firstChild.animate([{ transform: 'none' }, { transform: 'translateY(5%) scale(1.09,.9)', offset: 0.3 }, { transform: 'translateY(-3%) scale(.97,1.04)', offset: 0.65 }, { transform: 'none' }],
      { duration: 280, delay: delay + dur, easing: 'ease-out' });
    return dur + delay;
  }
  fall(s) {
    let end = 0;
    const up = this.level.up;
    for (let x = 0; x < W; x++) for (let k = 0, n = 0; k < H; k++) {
      const y = up ? k : H - 1 - k;
      const i = y * W + x, p = s.cells[i]; if (!p) continue;
      const born = s.spawned[p.id];
      const el = this.els.get(p.id) ?? this.spawn(p, i, born ? (up ? H - 1 + born : -born) : y), from = born ? (up ? H - 1 + born : -born) : (el.dataset.i / W) | 0;
      this.skin(el, p);
      if (from !== y) end = Math.max(end, this.drop(el, i, Math.abs(y - from), n++ * 16));
    }
    this.status(s);
    if (end) setTimeout(() => this.dead || play('land'), end);
    return end + 60;
  }
  /** Instant où chaque case est touchée : les effets se propagent au lieu de tout casser d'un coup. */
  timing(s) {
    const blown = new Map(), at = new Map(), hit = (i, t) => { if (t < (at.get(i) ?? Infinity)) at.set(i, t); };
    const twin = new Set(s.twin); s.direct.forEach((i, n) => hit(i, twin.has(i) ? TWIN : s.salvo ? n * 70 : 0));
    let avant = 0; // fin du prélude : lasers, transformation, pause. Il n'est jamais resserré
    const starts = [], partir = f => {
      const t0 = at.get(f.i) ?? 0, x = f.i % W, y = (f.i / W) | 0;
      if (f.t === 'h') for (let k = 0; k < W; k++) hit(y * W + k, t0 + Math.abs(k - x) * PAS);
      if (f.t === 'v') for (let k = 0; k < H; k++) hit(k * W + x, t0 + Math.abs(k - y) * PAS);
      if (f.t === 'w') for (let i = 0; i < W * H; i++) { const d = Math.max(Math.abs(i % W - x), Math.abs(((i / W) | 0) - y)); if (d <= f.r) { const t = t0 + (d ? charging(f) : 0) + d * (f.r > 4 ? 95 : ONDE); if (f.r && t < (at.get(i) ?? Infinity)) blown.set(i, f); hit(i, t); } }
      if (f.t === 'f') {
        for (const j of [f.i - W, f.i + W, x ? f.i - 1 : -1, x < W - 1 ? f.i + 1 : -1]) if (j >= 0 && j < W * H) hit(j, t0 + 40);
        if (f.to >= 0) hit(f.to, t0 + FLY);
      }
      if (f.t === 'z') { if (f.as) avant = t0 + ZAP + f.to.length * ecartLaser(f) + POSE; f.to.forEach((i, n) => hit(i, f.as ? avant + n * ecartDepart(f) : t0 + ZAP + n * ecartLaser(f))); }
      return f.t === 'w' && f.r ? t0 + charging(f) : t0;
    };
    if (!s.fx.some(f => f.as)) s.fx.forEach((f, n) => (starts[n] = partir(f)));
    else for (const reste = s.fx.map((_, n) => n); reste.length;) { // toujours le prochain à partir : aucun bonbon n'est emporté avant son propre effet
      const quand = n => at.get(s.fx[n].i) ?? Infinity, m = reste.reduce((a, n, q) => quand(n) < quand(reste[a]) ? q : a, 0), [n] = reste.splice(m, 1); starts[n] = partir(s.fx[n]);
    }
    const max = Math.max(0, ...at.values()) - avant, k = max > LONG ? LONG / max : 1, cale = t => t <= avant ? t : avant + (t - avant) * k;
    const when = i => cale(at.get(i) ?? avant);
    // Ce qui prend plusieurs cases réagit quand l'une d'elles est touchée ; sinon, quand un alignement voisin part
    const touche = cases => { const l = cases.filter(i => at.has(i)); return Math.min(...(l.length ? l : cases.flatMap(i => this.b.sides(i))).map(when)); };
    return { when, touche, starts: starts.map(cale), k, blown, avant };
  }
  clear(s) {
    const { when, touche, starts, k, blown, avant } = this.timing(s), boules = new Map(s.fx.flatMap((f, n) => f.t === 'z' ? [[f.i, [starts[n], (ZAP + f.to.length * ecartLaser(f)) * (f.as ? 1 : k)]]] : [])), alive = new Map(), merge = new Map(), charged = new Map(calm.matches ? [] : s.fx.filter(f => f.t === 'w' && f.r).map(f => [f.i, charging(f)]));
    s.cells.forEach((p, i) => p && alive.set(p.id, i));
    for (const m of s.made) for (const i of m.cells) merge.set(i, m.at);
    const bits = calm.matches ? 0 : s.removed > 30 ? 4 : s.removed > 14 ? 6 : 9;
    let end = 0, crates = 0, jellies = 0; const partis = [];
    for (const [id, el] of this.els) {
      if (alive.has(id)) continue;
      const i = +el.dataset.i, t = when(i), goal = merge.get(i), p = this.shown?.[i], color = colorOf(p ?? { c: 0 });
      this.els.delete(id); el.classList.add('gone'); el.classList.remove('hinted', 'sel');
      if (p && isBlock(p) && crates++ < 4) play(p.c === BUBBLE ? 'bulle' : 'crate', t / 1000);
      let life = 290;
      if (goal != null && !s.fx.length) { // les bonbons alignés fusionnent dans le nouveau bonbon spécial
        life = MERGE; const gx = goal % W, gy = (goal / W) | 0, dx = i % W - gx, dy = ((i / W) | 0) - gy;
        el.animate(calm.matches ? [{ transform: el.style.transform }, { transform: pos(gx, gy) }] : Array.from({ length: 11 }, (_, n) => { const e = (n / 10) ** 2, c = Math.cos(e * 2.2) * (1 - e), v = Math.sin(e * 2.2) * (1 - e); return { transform: `${pos(gx + dx * c - dy * v, gy + dx * v + dy * c)} scale(${1 + 0.25 * Math.sin(Math.PI * n / 10) - 0.45 * e})` }; }), { duration: life, fill: 'forwards' });
        el.animate(this.eclat([{ opacity: 1, filter: 'brightness(1)' }, { opacity: 1, filter: 'brightness(1.8)', offset: 0.8 }, { opacity: 0, filter: 'brightness(2.5)' }]), { duration: life, fill: 'forwards' });
      } else if (boules.has(i) && p?.c === BOMB && !calm.matches) { // la boule magique tourne sur elle-même tant qu'elle tire, puis s'éteint
        const [t0, d] = boules.get(i); life = d + 260; el.style.zIndex = 5; this.poser(el);
        el.firstChild.animate([{ transform: 'scale(1) rotate(0deg)', opacity: 1, filter: 'brightness(1)' }, { transform: 'scale(1.35) rotate(40deg)', opacity: 1, filter: 'brightness(1.4)', offset: 0.2 }, { transform: 'scale(1.3) rotate(330deg)', opacity: 1, filter: 'brightness(1.4)', offset: 0.8 }, { transform: 'scale(1.6) rotate(400deg)', opacity: 1, filter: 'brightness(2.2)', offset: 0.88 }, { transform: 'scale(.1) rotate(470deg)', opacity: 0, filter: 'brightness(2.5)' }], { duration: life, delay: t0, fill: 'both' });
      } else if (charged.has(i)) { // il se tasse, enfle en blanchissant, tremble, puis éclate
        const c = charged.get(i) * k; life = c + 90; el.style.zIndex = 5; const big = s.fx.some(f => f.i === i && f.r === 4) ? 1.9 : 1.1; this.poser(el); // la bombe passe devant tout
        el.firstChild.animate([{ transform: 'scale(1)', filter: 'brightness(1)' }, { transform: 'scale(.84)', filter: 'brightness(1)', offset: 0.2 }, { transform: `scale(${1.25 * big}) rotate(-9deg)`, filter: 'brightness(1.3)', offset: 0.42 }, { transform: `scale(${1.45 * big}) rotate(9deg)`, filter: 'brightness(1.7)', offset: 0.56 }, { transform: `scale(${1.6 * big}) rotate(-7deg)`, filter: 'brightness(2.1)', offset: 0.68 }, { transform: `scale(${1.7 * big})`, opacity: 1, filter: 'brightness(3)', offset: 0.8 }, { transform: `scale(${2.1 * big})`, opacity: 0, filter: 'brightness(3)' }],
          { duration: life, delay: t, easing: 'ease-in', fill: 'both' });
        if (bits) this.fx.shatter(i, pieceClass(p ?? { c: 0 }), color, t + c, i % W + 0.5, ((i / W) | 0) + 0.5, 9);
      } else if (bits && p && blown.has(i)) { // soufflé par une bombe : il vole en morceaux
        const f = blown.get(i); life = 60;
        el.firstChild.animate(this.eclat([{ opacity: 1, filter: 'brightness(1)' }, { opacity: 1, filter: 'brightness(3)', offset: 0.7 }, { opacity: 0, filter: 'brightness(3)' }]), { duration: life, delay: t, fill: 'both' });
        this.fx.shatter(i, pieceClass(p), color, t + 30, f.i % W + 0.5, ((f.i / W) | 0) + 0.5, f.r > 4 ? 13 : f.r > 2 ? 14 : 10);
      } else {
        el.firstChild.animate(this.eclat([{ transform: 'scale(1)', opacity: 1, filter: 'brightness(1)' }, { transform: 'scale(1.2)', opacity: 1, filter: 'brightness(1.5)', offset: 0.35 }, { transform: 'scale(.15)', opacity: 0, filter: 'brightness(1.9)' }]),
          { duration: life, delay: t, easing: 'ease-out', fill: 'both' });
        if (bits) this.fx.burst(i, color, t + life * 0.3, bits);
      }
      partis.push(el); end = Math.max(end, t + life);
    }
    if (partis.length) setTimeout(() => partis.forEach(el => el.remove()), end + 30); // tous d'un coup : une seule mise en page au lieu de vingt
    for (const [id, i] of alive) {
      const p = s.cells[i], el = this.els.get(id);
      if (!el) {
        const m = s.made.find(m => m.at === i), t = !m ? when(i) + 60 : s.fx.length ? 60 : MERGE - 40, born = this.spawn(p, i, (i / W) | 0);
        if (calm.matches || !special(p)) this.grow(born, t); else { this.hatch(born, t); this.fx.birth(i, p.c === BOMB ? 'b' : p.s, p.c === BOMB ? '#ffb3f2' : colorOf(p), m && !s.fx.length ? m.cells : [], t); }
        play('make', calm.matches ? 0 : t / 1000, p.c === BOMB ? 2 : 1); end = Math.max(end, calm.matches ? 400 : t + 430); continue;
      }
      if (s.laid?.includes(i)) { const t = 300 + when(s.at); setTimeout(() => this.dead || this.skin(el, p), t); this.hatch(el, t); play('make', t / 1000); end = Math.max(end, t + 430); continue; } // la poule a pondu ici
      if (s.thrown?.includes(i)) { const t = 260 + when(i); setTimeout(() => this.dead || this.skin(el, p), t); this.hatch(el, t); this.fx.birth(i, p.s, colorOf(p), [], t); play('make', t / 1000); end = Math.max(end, t + 430); continue; } // cadeau du géant
      if (+el.dataset.i !== i) this.place(el, i, 300, when(i)); // le train est passé : ce bonbon se retrouve derrière lui
      if (p.c === BALLOON && pieceClass(p) !== el.firstChild.className) { // un coup de pompe
        const t = when(i); setTimeout(() => this.dead || this.skin(el, p), t); if (crates++ < 4) play('pompe', t / 1000);
        if (!calm.matches) el.firstChild.animate([{ transform: 'scale(.8)' }, { transform: 'scale(1.3,1.2)', offset: 0.35 }, { transform: 'scale(.94,1.06)', offset: 0.65 }, { transform: 'none' }], { duration: 420, delay: t, easing: 'ease-out' }); end = Math.max(end, t + 260); continue;
      }
      if (pieceClass(p) !== el.firstChild.className) { // caramel fissuré
        const t = when(i); if (t) setTimeout(() => this.dead || this.skin(el, p), t); else this.skin(el, p); if (crates++ < 4) play('crate', t / 1000);
        el.firstChild.animate([{ transform: 'none' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(6deg)' }, { transform: 'none' }], { duration: 240, delay: t });
        if (bits) this.fx.burst(i, '#8a4413', t, 4); if (t) end = Math.max(end, t + 240);
      }
    }
    s.jelly.forEach((v, i) => { const t = when(i); if (this.jellies[i].className !== 'jelly j' + v) { setTimeout(() => this.jelly(i, v), t); if (jellies++ < 4) play('jelly', t / 1000 + 0.05); } });
    this.collect(s, when); this.scenery(s, when, touche, avant);
    const shake = this.effects(s, starts, k, avant, when);
    this.fused?.forEach(([el, anim, fin]) => { // la boule magique et son bonbon se séparent : elle tire, lui attend son tour
      if (!el.isConnected) return; if (avant) { anim.cancel(); el.animate([{ transform: fin }, { transform: el.style.transform }], { duration: 280, easing: 'ease-out' }); } else if (!el.classList.contains('gone')) anim.cancel();
    }); this.fused = null;
    const casse = () => { if (this.dead || this.skipped) return; if (s.cherry) play('cherry'); else if (s.removed) play('pop', s.mult, s.removed); }; avant ? setTimeout(casse, avant) : casse();
    if (s.mult === 4) { this.banner('Délicieux !'); this.joie(); }
    if (s.mult === 6) this.banner('Divin !');
    if (s.gain) {
      const x = Math.min(W - 1, Math.max(1, s.at % W + 0.5)), el = h('.gain', { style: `left:${x / W * 100}%;top:${((s.at / W) | 0) / H * 100}%` }, '+' + nf(s.gain));
      setTimeout(() => { if (this.dead) return; this.stage.append(el); setTimeout(() => el.remove(), 900); }, avant);
    }
    this.status(s, avant);
    return end + (calm.matches ? 30 : s.fx.some(f => f.t === 'w' && f.r > 2) ? 680 : s.fx.some(f => f.t === 'w' && f.r) ? 460 : shake ? 180 : 30); // un temps d'arrêt après une explosion : on la sent mieux
  }
  effects(s, starts, k, avant, when) {
    const heard = { stripe: 0, wrap: 0, bomb: 0, fly: 0 }, dernier = {}, sound = (n, t, ...x) => { if (heard[n]++ < 3 || t - dernier[n] >= 260) { dernier[n] = t; play(n, t / 1000, ...x); } };
    let shake = 0, quake = 0, waves = 0;
    const power = Math.min(1, 1.6 / Math.sqrt(s.fx.length || 1)); // beaucoup de rayons à la fois : chacun est adouci
    s.fx.forEach((f, n) => {
      const t = starts[n], p = this.shown?.[f.i], color = colorOf(p ?? { c: 9 });
      if (f.t === 'h' || f.t === 'v') { sound('stripe', t); if (!calm.matches && n < 30) this.fx.beam(f.i, f.t, color, t, power, PAS * k); }
      else if (f.t === 'w') { sound(f.r ? 'wrap' : 'crate', t, f.r > 2 ? 4 : f.r); if (f.r) { if (heard.wrap < 4) play('charge', Math.max(0, t - charging(f) * k) / 1000, charging(f) * k / 1000); const force = f.r > 2 ? 4 : 2.4; if (force > shake) { quake = t; shake = force; } } if (!calm.matches && n < 30) { if (f.r === 4) this.fx.gather(f.i % W + 0.5, ((f.i / W) | 0) + 0.5, 4.5, ['#ffd23a', '#ff8a1e', '#ff4d6d'], t - MEGA * k, MEGA * k, 34); if (f.r > 4) this.fx.gather(f.i % W + 0.5, ((f.i / W) | 0) + 0.5, 7, RAINBOW, t - NOVA * k, NOVA * k, 50); this.fx.blast(f.i, f.r, color, t, power); if (f.r && ++waves < 4) { this.ripple(f.i, f.r, t); if (f.r < 5) this.fissurer(f.i, f.r, t); } } }
      else if (f.t === 'f') { if (f.to >= 0) { sound('fly', t); this.fly(f, p?.c < 6 ? p.c : 0, t, FLY * k); } }
      else {
        const q = f.as ? 1 : k, lag = ecartLaser(f), tir = 200 * q; // chaque cible reçoit son laser, l'une après l'autre
        sound('bomb', t, f.to.length, lag * q / 1000, ZAP * q / 1000, !!f.as); if (!shake) quake = f.as ? avant : t + ZAP * q; shake = Math.max(shake, 1);
        if (!calm.matches) this.fx.charge(f.i, t, ZAP * q * 0.65, f.to.length * lag * q);
        f.to.forEach((j, m) => {
          const touche = t + (ZAP + m * lag) * q;
          if (!calm.matches) { this.fx.bolt(f.i, j, RAINBOW[m % 6], touche - tir, tir); if (!f.as) this.shiver(j, t + ZAP * q * 0.5, touche - t - ZAP * q * 0.5); }
          if (f.as) this.transformer(j, { ...this.shown[j], s: f.as[m] }, touche, when(j));
        });
      }
    });
    // Affichage ordinaire : un simple déplacement. Tourner ou agrandir le plateau obligerait à redessiner tout ce qu'il porte
    if (shake && !calm.matches) for (const el of [this.board, this.cadre]) el.animate([[0, 0], [-0.3, 1], [0.8, -0.8], [-0.7, 0.5], [0.45, -0.35], [-0.25, 0.2], [0.1, -0.1], [0, 0]].map(([x, y]) => ({ transform: this.P ? `translate(${x * shake * 5}px,${y * shake * 5}px) rotate(${x * shake * 0.45}deg) scale(${1 + y * shake * 0.018})` : `translate(${x * shake * 5.5}px,${y * shake * 5.5}px)` })), { duration: 640, delay: quake, easing: 'ease-out' });
    return shake;
  }
  /** Le sol se casse sous une bombe : par-dessus la confiture, sous les bonbons. */
  fissurer(i, r, delay) { fissurer(this.board, (this.jams ?? this.jellies).at(-1).nextSibling, i, r, j => !this.b.wall[j], delay); }
  /** Touché par un laser de la boule magique : le bonbon devient spécial, se montre, puis frémit jusqu'à son départ. */
  transformer(i, p, t, depart) {
    const el = this.en(i); if (!el || p.c == null) return;
    setTimeout(() => {
      if (this.dead || this.skipped || !el.isConnected) return; el.firstChild.className = pieceClass(p); if (calm.matches) return;
      el.firstChild.animate(this.eclat([{ transform: 'scale(.5) rotate(-30deg)', filter: 'brightness(2.6)' }, { transform: 'scale(1.4) rotate(8deg)', filter: 'brightness(1.5)', offset: 0.45 }, { transform: 'scale(.94)', filter: 'brightness(1)', offset: 0.75 }, { transform: 'none', filter: 'brightness(1)' }]), { duration: 420, easing: 'ease-out' });
    }, t);
    if (calm.matches) return; this.fx.blast(i, 0, colorOf(p), t, 1); const fremir = Math.max(t + 420, depart - 380); if (depart > fremir) this.shiver(i, fremir, depart - fremir);
  }
  /** Visé par la foudre : le bonbon tremble jusqu'à l'impact. */
  shiver(i, delay, dur) {
    const el = this.en(i); if (!el) return;
    el.animate([{ translate: '0 0' }, { translate: '3% -2%' }, { translate: '-3% 2%' }, { translate: '2% 3%' }, { translate: '0 0' }], { duration: 110, delay, iterations: Math.ceil(dur / 110) });
  }
  /** Hélice : décolle, prend de la hauteur, puis plonge sur sa cible avec son éventuel chargement. */
  fly(f, c, delay, dur) {
    const x0 = f.i % W, y0 = (f.i / W) | 0, x1 = f.to % W, y1 = (f.to / W) | 0, color = COLORS[c];
    if (calm.matches) return this.fx.burst(f.to, color, delay + dur, 5);
    const cx = (x0 + x1) / 2 + (x1 >= x0 ? -0.6 : 0.6), cy = Math.max(-0.4, Math.min(y0, y1) - 1.6);
    const el = h('.flyer', {}, h('i.p-' + c + (f.as ?? 'g')), h('i.p-rotor')), tilt = Math.max(-16, Math.min(16, (x1 - x0) * 5));
    const at = u => { const p = u * u * (1.6 - 0.6 * u), a = (1 - p) ** 2, b = 2 * p * (1 - p); return [a * x0 + b * cx + p * p * x1, a * y0 + b * cy + p * p * y1]; };
    const frames = Array.from({ length: 13 }, (_, n) => {
      const u = n / 12;
      return { transform: `${pos(...at(u))} scale(${1 + 0.45 * Math.sin(Math.PI * u ** 0.7)}) rotate(${tilt * Math.sin(Math.PI * u)}deg)` };
    });
    this.stage.append(el); this.fx.trail(u => at(u).map(v => v + 0.5), color, delay, dur);
    el.animate(frames, { duration: dur, delay, fill: 'both' });
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay, fill: 'both' });
    setTimeout(() => el.remove(), delay + dur);
    this.fx.blast(f.i, 0, color, delay);
    this.fx.blast(f.to, 0, color, delay + dur - 30);
  }
  /** Compteurs ; mémorise aussi l'état affiché, utile à l'étape suivante. */
  status(s, plusTard = 0) { // plusTard : les compteurs attendent la fin des lasers
    this.shownBefore = this.shown; this.shown = s.cells; this.jellyShown = s.jelly; this.haves = s.goals.map(g => g.have);
    this.movesEl.textContent = s.moves; this.movesEl.parentElement.classList.toggle('low', s.moves <= 5);
    if (plusTard) setTimeout(() => this.dead || this.shown !== s.cells || this.afficher(s), plusTard); else this.afficher(s);
  }
  /** Score, étoiles, gardien et objectifs. */
  afficher(s) {
    this.scoreEl.textContent = nf(s.score);
    if (this.stars) this.fillGauge(s.score, s.goals.every(g => g.have >= g.need));
    if (!this.goalEls) {
      this.goalsEl.classList.toggle('peu', s.goals.length < 4); this.goalsEl.classList.toggle('duo', s.goals.length > 0 && s.goals.length < 3); this.goalsEl.style.setProperty('--n', s.goals.length || 1); this.goalEls = s.goals.map(g => this.goalsEl.appendChild(h('.goal', {}, ico(g.k === 'boss' ? boss(this.tier ?? 1) : goalIcon(g.k, this.scene)), h('b'))));
      if (!s.goals.length) this.goalsEl.append(h('p', {}, 'Fais le plus gros score !'));
    }
    if (this.bossEl) {
      const g = s.goals.find(x => x.k === 'boss'), left = g.need - g.have, bar = this.bossEl.lastChild.firstChild;
      if (this.bossLeft > left && !calm.matches) this.bossEl.firstChild.animate([{ transform: 'none', filter: 'brightness(1)' }, { transform: 'translateX(-9%) rotate(-7deg)', filter: 'brightness(1.8)' }, { transform: 'translateX(7%) rotate(5deg)' }, { transform: 'none', filter: 'brightness(1)' }], { duration: 380 });
      this.bossLeft = left; bar.style.transform = `scaleX(${left / g.need})`; this.bossEl.classList.toggle('ko', !left);
    }
    s.goals.forEach((g, i) => {
      const left = g.need - g.have;
      this.goalEls[i].lastChild.textContent = left ? nf(left) : 'OK'; if (!left && !this.goalEls[i].classList.contains('ok')) this.joie(); this.goalEls[i].classList.toggle('ok', !left);
    });
  }
  /** Jauge d'étoiles : la première vient avec la victoire, les deux autres avec le score. */
  fillGauge(score, won) {
    const [two, three] = this.stars, lit = score >= three ? 3 : score >= two ? 2 : 1, bar = this.gauge.firstChild;
    const at = score >= three ? 100 : score >= two ? 55 + 41 * (score - two) / (three - two) : 55 * score / two;
    bar.firstChild.style.transform = `scaleX(${at / 100})`;
    const text = lit === 3 ? '3 étoiles atteintes !' : `Encore ${nf((lit === 2 ? three : two) - score)} pour ${lit + 1} étoiles · +${nf(this.b.movePoints())} / coup restant`;
    this.gauge.setAttribute('aria-label', tr(text));
    [won, lit > 1, lit > 2].forEach((ok, i) => {
      const el = bar.children[i + 1];
      if (!ok || el.classList.contains('on')) return;
      el.classList.add('on'); el.firstChild.innerHTML = image('etoile', true); play('star', 0);
      if (!calm.matches) el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.9) rotate(-18deg)' }, { transform: 'scale(1)' }], { duration: 520, easing: 'ease-out' });
    });
  }
  /** Annonce : chaque lettre tombe à son tour. */
  banner(t) {
    let n = 0; const text = tr(t), el = h('.banner', { role: 'img', 'aria-label': t }, h('span', {}, text.split(' ').map(w => h('span.word', {}, [...w].map(c => h('b', { style: `--n:${n++}` }, raw(c)))))));
    this.stage.querySelector('.banner')?.remove(); this.stage.append(el); setTimeout(() => el.remove(), 1200);
  }
  /** Entoure d'un trait doré les bonbons qui vont s'aligner et celui à déplacer. */
  frame([a, z]) {
    const c = this.b.clone(1), was = new Set(c.cells.filter(Boolean).map(p => p.id)), s = c.swap(a, z)?.find(x => x.type === 'clear'); if (!s) return;
    for (const p of s.cells) if (p) was.delete(p.id);
    const on = new Set([a, z]); this.b.cells.forEach((p, i) => { if (p && was.has(p.id) && p.c === (this.b.cells[a].c === p.c ? this.b.cells[a].c : this.b.cells[z].c)) on.add(i); });
    const near = new Set([a, z]); for (let grew = true; grew;) { grew = false; for (const i of on) if (!near.has(i) && [i - W, i + W, i % W ? i - 1 : -1, i % W < W - 1 ? i + 1 : -1].some(j => near.has(j))) { near.add(i); grew = true; } }
    this.board.append(this.halo = h('.halo', {}, [...near].map(i => { const x = i % W; return h('b' + (near.has(i - W) ? '' : '.t') + (near.has(i + W) ? '' : '.d') + (x && near.has(i - 1) ? '' : '.l') + (x < W - 1 && near.has(i + 1) ? '' : '.r'), { style: `--x:${x};--y:${(i / W) | 0}` }); })));
  }
  /** Plateau au repos : retire toute image ou animation qui serait restée accrochée. */
  tidy() {
    this.stage.querySelectorAll('.soon').forEach(el => el.classList.remove('soon'));
    const live = new Set(this.els.values());
    this.stage.querySelectorAll('.piece,.flyer').forEach(el => { if (!live.has(el)) el.remove(); else if (el.style.zIndex) el.style.zIndex = ''; }); this.P?.ranges(live);
    // Une seule question pour tout le plateau ; sauf l'indice, animé par la feuille de style
    for (const a of this.stage.getAnimations?.({ subtree: true }) ?? []) { const x = a.effect?.target; if (!a.animationName && x && (live.has(x) || live.has(x.parentElement))) a.cancel(); }
  }
  armHint() {
    clearTimeout(this.hint); clearTimeout(this.rest); this.rest = setTimeout(() => this.busy || this.dead || this.tidy(), 900); this.halo?.remove();
    if (!S.opts.hint) return;
    this.hint = setTimeout(() => {
      if (this.busy || this.dead) return;
      const m = this.b.findMoves()[0];
      m?.forEach(i => this.els.get(this.b.cells[i].id)?.classList.add('hinted'));
      if (m) this.frame(m);
    }, 7000);
  }
}
