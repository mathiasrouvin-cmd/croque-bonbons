// Moteur match-3 pur (sans DOM) : partagé par le jeu, le générateur de niveaux et les tests.
// En plus sur un bonbon : k = couches de sucre filé (immobile), t = compte à rebours, m = prochaine couleur (caméléon).
// b = une abeille posée dessus. VASE : flacon, v = seule couleur qui le casse. KEY : clé ; toutes ramassées, les portes s'ouvrent.
// BALLOON : ballon, hp = coups de pompe avant d'éclater en soufflant 5 x 5. BUBBLE : bulle, monte d'une case après chaque coup.
// HEDGE : hérisson, z = 1 quand il dort ; il change d'humeur après chaque coup et ne s'attrape que réveillé. NUT : noix, s'ouvre puis se referme (o = coups restants).
// TIN : boîte en fer, seul un bonbon spécial la cabosse. LAMP : lampion, on = allumé ; tous allumés, la guirlande s'envole. GOLD : œuf doré pondu par une poule.
// Une pièce : { id, c, s, hp } — c : 0..5 couleur, BOMB, CRATE, CHERRY, CHOCO, EGG, VASE ou KEY ; s : null | 'h' | 'v' | 'w' | 'f' (hélice)
export const W = 9, H = 11;
export const BOMB = 10, CRATE = 11, CHERRY = 12, CHOCO = 13, EGG = 14, VASE = 15, KEY = 16, BALLOON = 17, BUBBLE = 18, HEDGE = 19, NUT = 20, TIN = 21, LAMP = 22, GOLD = 23;
/** Portée du bonbon explosif, en cases : 2 donne un carré de 5 x 5 ; deux explosifs ensemble vont deux fois plus loin (9 x 9). */
const BLAST = 2;
const isColor = c => c < 10;
export const isBlock = p => p.c > BOMB && p.c !== CHERRY; // ne s'échange pas, se casse par à-coups
const plain = p => isColor(p.c) && !p.s && !p.k && !p.t && p.m == null && !p.b;
/** Points en plus dans l'aventure : bonbon spécial créé, et combinaison de deux bonbons. */
const CREATE = { r: 200, f: 200, w: 400, b: 1000 };
const comboPoints = (p, q) => (p.c === BOMB && q.c === BOMB ? 6000 : p.c === BOMB || q.c === BOMB ? (p.s || q.s ? 3000 : 1000) : p.s === 'w' && q.s === 'w' ? 2000 : 1200);
const MADE = { h: 'r', v: 'r', w: 'w', f: 'f', b: 'b' }; // bonbon créé -> commande : rayé, emballé, hélice, bombe

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Niveau : { colors, moves, mask?: string[11] ('.' = trou), jelly?: string[11] ('1'/'2'),
   crates?: string[11] ('1'/'2'), choco?: string[11] ('1'), eggs?, cages?, cham?, timers?: string[11], fuse?: n, cherries?: n,
   vases?: string[11] (couleur + 1), keys?, gates?, jam?, flies?: string[11], giants?: [[case, l, h, coups, pouvoir?]] (m marche, c cadeau, d se dédouble), treasures?: [[case, l, h]], belts?: [[ligne, ±1]],
   balloons?, bubbles?: string[11], chests?: [[case, l, h, [couleurs]]], rails?: [[cases du trajet]], mirror?: 1 (l'alignement joué se répète de l'autre côté),
   hedgehogs? (1 réveillé, 2 endormi), nuts?, tins? ('1'/'2'), lamps?: string[11], fogs?: [[couleur, nombre, [cases]]] (la brume se lève quand on a récolté le compte), hens?: [[case, l, h]] (pond 3 œufs dorés tous les 3 coups reçus),
   start?: ['h'|'v'|'w'|'f'|'b'] (spéciaux posés au départ), up?: 1 (chute vers le haut), boss?: n (cœurs), goals: { collect?: {c:n}, special?: {r|w|f|b: n}, jelly?, crates?, choco?, eggs?, cages?, timers?, boss?, cherries?, vases?, keys?, flies?, giants?, treasures?, hedgehogs?, nuts?, tins?, lamps?, golden?: n, jam?: n cases } }. Le score ne sert qu'aux étoiles. */
const rect = (i, w, h) => Array.from({ length: w * h }, (_, k) => i + k % w + ((k / w) | 0) * W);
export class Board {
  constructor(level, seed = 1) {
    this.level = level;
    this.rand = rng(seed);
    this.nextId = 1;
    this.score = 0;
    this.moves = level.moves;
    this.turn = 0; this.boom = false; this.bought = 0; this.extra = 0; this.bossHp = level.boss ?? 0;
    this.collected = Array(6).fill(0);
    this.cherriesDone = 0;
    this.made = { r: 0, w: 0, f: 0, b: 0 };
    this.hole = Array.from({ length: W * H }, (_, i) => level.mask?.[(i / W) | 0]?.[i % W] === '.');
    this.wall = [...this.hole]; // trous définitifs ; les portes et les géants, eux, finissent par libérer leurs cases
    this.jelly = Array.from({ length: W * H }, (_, i) =>
      this.hole[i] ? 0 : +(level.jelly?.[(i / W) | 0]?.[i % W] ?? 0) || 0);
    const bit = (g, i) => +(g?.[(i / W) | 0]?.[i % W] ?? 0) || 0;
    this.gates = []; if (level.gates) for (let i = 0; i < W * H; i++) if (bit(level.gates, i) && !this.hole[i]) { this.gates.push(i); this.hole[i] = true; }
    this.giants = (level.giants ?? []).map(([i, w, h, hp, power], id) => { const cells = rect(i, w, h); cells.forEach(j => (this.hole[j] = true)); return { id, i, w, h, hp, max: hp, power, dir: 1, cells }; });
    this.chests = (level.chests ?? []).map(([i, w, h, seals], id) => { const cells = rect(i, w, h); cells.forEach(j => (this.hole[j] = true)); return { id, i, w, h, cells, seals: [...seals] }; });
    this.trains = (level.rails ?? []).map((path, id) => { this.hole[path[0]] = true; return { id, path, k: 0 }; });
    this.hens = (level.hens ?? []).map(([i, w, h], id) => { const cells = rect(i, w, h); cells.forEach(j => (this.hole[j] = true)); return { id, i, w, h, cells, k: 3 }; }); this.golden = 0; this.broken = 0;
    this.treasures = (level.treasures ?? []).map(([i, w, h], id) => ({ id, i, w, h, cells: rect(i, w, h), found: false }));
    this.jam = level.jam ? Array.from({ length: W * H }, (_, i) => (this.wall[i] ? 0 : bit(level.jam, i))) : null; this.flies = 0;
    this.cells = Array(W * H).fill(null);
    for (let i = 0; i < W * H; i++) {
      const hp = +(level.crates?.[(i / W) | 0]?.[i % W] ?? 0) || 0;
      if (hp && !this.hole[i]) this.cells[i] = { id: this.nextId++, c: CRATE, s: null, hp };
      else if (+level.choco?.[(i / W) | 0]?.[i % W] && !this.hole[i]) this.cells[i] = { id: this.nextId++, c: CHOCO, s: null, hp: 1 };
      else if (bit(level.vases, i) && !this.hole[i]) this.cells[i] = { id: this.nextId++, c: VASE, s: null, hp: 1, v: bit(level.vases, i) - 1 };
      else if (bit(level.keys, i) && !this.hole[i]) this.cells[i] = { id: this.nextId++, c: KEY, s: null, hp: 1 };
      else if (bit(level.balloons, i) && !this.hole[i]) this.cells[i] = { id: this.nextId++, c: BALLOON, s: null, hp: bit(level.balloons, i) };
      else if (bit(level.bubbles, i) && !this.hole[i]) this.cells[i] = { id: this.nextId++, c: BUBBLE, s: null, hp: 1 };
      else if (bit(level.hedgehogs, i) && !this.hole[i]) this.cells[i] = { id: this.nextId++, c: HEDGE, s: null, hp: 1, z: bit(level.hedgehogs, i) - 1 };
      else if (bit(level.nuts, i) && !this.hole[i]) this.cells[i] = { id: this.nextId++, c: NUT, s: null, hp: 2 };
      else if (bit(level.tins, i) && !this.hole[i]) this.cells[i] = { id: this.nextId++, c: TIN, s: null, hp: bit(level.tins, i) };
      else if (bit(level.lamps, i) && !this.hole[i]) this.cells[i] = { id: this.nextId++, c: LAMP, s: null, hp: 1 };
    }
    const grid = (g, i) => +(g?.[(i / W) | 0]?.[i % W] ?? 0) || 0;
    for (let i = 0; i < W * H; i++) { const hp = grid(level.eggs, i); if (hp && !this.hole[i] && !this.cells[i]) this.cells[i] = { id: this.nextId++, c: EGG, s: null, hp }; }
    this.fogs = (level.fogs ?? []).map(([c, n, cells], id) => { const keep = cells.map(i => { const p = this.cells[i]; this.cells[i] = null; this.hole[i] = true; return p; }); return { id, c, n, cells, keep, up: false }; }); // la brume garde ce qu'elle cache
    this.placeCherries();
    let tries = 0;
    do {
      for (let i = 0; i < W * H; i++) {
        if (this.hole[i] || (this.cells[i] && !isColor(this.cells[i].c))) continue;
        this.cells[i] = null;
        let c, guard = 0;
        do { c = this.randColor(); } while (this.makesRun(i, c) && ++guard < 40);
        this.cells[i] = this.piece(c);
      }
    } while ((this.groups().length || !this.findMoves(true).length) && ++tries < 200);
    this.cells.forEach((p, i) => {
      if (!p || !isColor(p.c)) return;
      if (grid(level.cages, i)) p.k = grid(level.cages, i);
      else if (grid(level.timers, i)) p.t = level.fuse;
      else if (grid(level.flies, i)) p.b = 1;
      else if (grid(level.cham, i)) p.m = (p.c + 1 + ((this.rand() * (level.colors - 1)) | 0)) % level.colors;
    });
    if (level.cages && !this.findMoves(true).length) this.shuffle();
    for (const s of [...(level.start ?? []), ...Array(level.gift ?? 0).fill(null)]) { // cadeaux de départ : bonbons spéciaux déjà posés
      const free = this.cells.filter(p => p && plain(p));
      if (!free.length) break; const p = free[(this.rand() * free.length) | 0]; if (s === 'b') p.c = BOMB; else p.s = s ?? ['h', 'f', 'w', 'v'][(this.rand() * 4) | 0];
    }
  }

  piece(c, s = null) { return { id: this.nextId++, c, s }; }
  randColor() { return (this.rand() * this.level.colors) | 0; }
  placeCherries() {
    const n = this.level.cherries || 0;
    const cols = [...Array(W).keys()].filter(x => this.topOf(x) >= 0);
    for (let k = 0; k < n && cols.length; k++) {
      const x = cols.splice((this.rand() * cols.length) | 0, 1)[0];
      this.cells[this.topOf(x)] = this.piece(CHERRY);
    }
  }
  /** Case d'arrivée des nouveaux bonbons, et case de sortie des cerises. */
  topOf(x) { return this.level.up ? this.low(x) : this.high(x); }
  bottomOf(x) { return this.level.up ? this.high(x, this.wall) : this.low(x, this.wall); } // sous une porte fermée, la cerise attend
  high(x, hole = this.hole) { for (let y = 0; y < H; y++) if (!hole[y * W + x]) return y * W + x; return -1; }
  low(x, hole = this.hole) { for (let y = H - 1; y >= 0; y--) if (!hole[y * W + x]) return y * W + x; return -1; }
  /** Pièces du plateau, y compris celles que la brume cache encore. */
  all() { return this.level.fogs ? [...this.cells, ...this.fogs.flatMap(f => (f.up ? [] : f.keep))] : this.cells; }
  colorAt(x, y) {
    if (x < 0 || y < 0 || x >= W || y >= H) return -1;
    const p = this.cells[y * W + x];
    return p && isColor(p.c) ? p.c : -1;
  }
  makesRun(i, c) {
    const x = i % W, y = (i / W) | 0, eq = (dx, dy) => this.colorAt(x + dx, y + dy) === c;
    const count = (dx, dy) => { let n = 0; while (eq(dx * (n + 1), dy * (n + 1))) n++; return n; };
    if (count(-1, 0) + count(1, 0) >= 2 || count(0, -1) + count(0, 1) >= 2) return true;
    return [-1, 1].some(dx => [-1, 1].some(dy => eq(dx, 0) && eq(0, dy) && eq(dx, dy))); // carré de 4
  }

  /** Groupes alignés : [{ cells, c, make, at }] */
  groups(prefer = []) {
    const runs = [];
    const scan = (n, m, idx, dir) => {
      for (let a = 0; a < n; a++) for (let b = 0; b < m;) {
        const p = this.cells[idx(a, b)];
        const c = p && isColor(p.c) ? p.c : -1;
        let e = b + 1;
        if (c >= 0) while (e < m) { const q = this.cells[idx(a, e)]; if (!q || q.c !== c) break; e++; }
        if (c >= 0 && e - b >= 3) runs.push({ c, dir, cells: Array.from({ length: e - b }, (_, k) => idx(a, b + k)) });
        b = e;
      }
    };
    scan(H, W, (y, x) => y * W + x, 'h');
    scan(W, H, (x, y) => y * W + x, 'v');
    for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
      const c = this.colorAt(x, y), i = y * W + x;
      if (c >= 0 && this.colorAt(x + 1, y) === c && this.colorAt(x, y + 1) === c && this.colorAt(x + 1, y + 1) === c)
        runs.push({ c, dir: 'sq', cells: [i, i + 1, i + W, i + W + 1] });
    }
    const out = [];
    const used = new Set();
    runs.forEach((r, i) => {
      if (used.has(i)) return;
      used.add(i);
      const members = [r], set = new Set(r.cells);
      for (let grew = true; grew;) {
        grew = false;
        runs.forEach((q, j) => {
          if (!used.has(j) && q.c === r.c && q.cells.some(k => set.has(k))) {
            used.add(j); members.push(q); q.cells.forEach(k => set.add(k)); grew = true;
          }
        });
      }
      const lines = members.filter(m => m.dir !== 'sq'), square = lines.length < members.length;
      const longest = (lines.length ? lines : members).reduce((a, b) => (b.cells.length > a.cells.length ? b : a));
      let make = null, at = longest.cells[longest.cells.length >> 1];
      if (!lines.length) make = 'f';
      else if (longest.cells.length >= 5) make = 'b';
      else if (lines.some(m => m.dir !== longest.dir)) {
        make = 'w';
        at = longest.cells.find(k => lines.some(m => m !== longest && m.cells.includes(k))) ?? at;
      } else if (longest.cells.length === 4) make = longest.dir === 'h' ? 'v' : 'h';
      else if (square) make = 'f';
      const pref = prefer.find(k => set.has(k));
      if (pref !== undefined) at = pref;
      out.push({ cells: [...set], c: r.c, make, at });
    });
    return out;
  }

  static adjacent(a, b) {
    return Math.abs((a % W) - (b % W)) + Math.abs(((a / W) | 0) - ((b / W) | 0)) === 1;
  }
  canSwap(a, b) {
    if (!Board.adjacent(a, b)) return false;
    const p = this.cells[a], q = this.cells[b];
    if (!p || !q || isBlock(p) || isBlock(q) || p.k || q.k) return false;
    if (this.isCombo(p, q)) return true;
    this.cells[a] = q; this.cells[b] = p;
    const ok = (isColor(q.c) && this.makesRun(a, q.c)) || (isColor(p.c) && this.makesRun(b, p.c));
    this.cells[a] = p; this.cells[b] = q;
    return ok;
  }
  isCombo(p, q) {
    if (p.c === CHERRY || q.c === CHERRY) return false;
    return p.c === BOMB || q.c === BOMB || !!(p.s && q.s);
  }
  findMoves(first = false) {
    const out = [];
    for (let i = 0; i < W * H; i++) {
      if (i % W < W - 1 && this.canSwap(i, i + 1)) out.push([i, i + 1]);
      if (i < W * (H - 1) && this.canSwap(i, i + W)) out.push([i, i + W]);
      if (first && out.length) break;
    }
    return out;
  }

  snapshot(extra = {}) {
    return {
      cells: this.cells.map(p => (p ? { ...p } : null)), jelly: [...this.jelly],
      score: this.score, moves: this.moves, goals: this.goals(), ...extra,
      ...(this.jam && { jam: [...this.jam] }), ...(this.level.giants && { giants: this.giants.map(g => ({ id: g.id, i: g.i, hp: g.hp })) }), ...(this.level.chests && { chests: this.chests.map(g => [...g.seals]) }), ...(this.level.rails && { trains: this.trains.map(t => t.k) }), ...(this.level.fogs && { fogs: this.fogs.map(f => (f.up ? 0 : Math.max(1, f.n - this.collected[f.c]))) }), ...(this.level.hens && { hens: this.hens.map(g => g.k) }), ...(this.level.treasures && { found: this.treasures.filter(t => t.found).map(t => t.id) }),
    };
  }

  /** Joue un coup. Renvoie null si invalide, sinon la liste des étapes à animer. */
  swap(a, b) {
    if (this.moves <= 0 || !this.canSwap(a, b)) return null;
    const p = this.cells[a], q = this.cells[b];
    this.moves--;
    this.cells[a] = q; this.cells[b] = p;
    const steps = [this.snapshot({ type: 'swap' })];
    this.chocoHit = false;
    this.cascadeAll(steps, a, b, p, q);
    return steps;
  }

  cascadeAll(steps, a, b, p, q) {
    if (this.isCombo(p, q)) this.combo(a, b, steps);
    this.cascade(steps, [b, a]);
    if (this.won()) return;
    this.turn++;
    const cham = this.cells.filter(p => p?.m != null);
    if (cham.length) {
      for (const p of cham) [p.c, p.m] = [p.m, p.c];
      steps.push(this.snapshot({ type: 'flip' }));
      this.cascade(steps);
      if (this.won()) return;
    }
    for (const [y, d] of this.level.belts ?? []) { // tapis roulant : toute la rangée avance d'une case, le dernier revient de l'autre côté
      const at = Array.from({ length: W }, (_, x) => y * W + x).filter(i => !this.hole[i]), row = at.map(i => this.cells[i]); row.forEach((p, k) => (this.cells[at[(k + d + at.length) % at.length]] = p));
    }
    if (this.level.belts) { steps.push(this.snapshot({ type: 'belt' })); this.cascade(steps); if (this.won()) return; }
    if (this.walk(steps)) { this.cascade(steps); if (this.won()) return; }
    if (this.level.bubbles && this.rise(steps)) { this.cascade(steps); if (this.won()) return; }
    this.hop(steps); this.doze(steps);
    if (!this.chocoHit) this.spread(steps);
    if (this.bossHp > 0 && this.turn % 3 === 0) this.attack(steps);
    const lit = this.cells.filter(p => p?.t);
    if (lit.length) {
      for (const p of lit) if (--p.t <= 0) this.boom = true;
      steps.push(this.snapshot({ type: 'tick', boom: this.boom }));
    }
  }
  /** Les géants marcheurs font un pas de côté : les bonbons de devant passent derrière. Contre un mur, demi-tour. */
  walk(steps) {
    let moved = false; const rails = this.trains.flatMap(t => t.path);
    for (const g of this.giants) if (g.hp > 0 && g.power === 'm') for (let k = 0; k < 2; k++, g.dir = -g.dir) {
      const x = g.i % W, to = g.dir > 0 ? x + g.w : x - 1, back = g.dir > 0 ? x : x + g.w - 1, rows = Array.from({ length: g.h }, (_, y) => (((g.i / W) | 0) + y) * W);
      if (to < 0 || to >= W || rows.some(r => this.hole[r + to] || rails.includes(r + to))) continue;
      for (const r of rows) { this.cells[r + back] = this.cells[r + to]; this.cells[r + to] = null; this.hole[r + back] = false; this.hole[r + to] = true; }
      g.i += g.dir; g.cells = g.cells.map(i => i + g.dir); moved = true; break;
    }
    if (moved) steps.push(this.snapshot({ type: 'walk' }));
    return moved;
  }
  /** Case suivante dans la colonne, à contre-courant de la chute ; -1 au bout. */
  above(i) { const d = this.level.up ? W : -W; for (i += d; i >= 0 && i < W * H; i += d) if (!this.hole[i]) return i; return -1; }
  /** Chaque bulle monte d'une case. Arrivée en haut, elle s'échappe et une autre se forme tout en bas de la colonne. Un bloc ou une prison l'arrête. */
  rise(steps) {
    const at = []; this.cells.forEach((p, i) => { if (p?.c === BUBBLE) at.push(i); }); if (this.level.up) at.reverse(); // les plus hautes d'abord
    let moved = false; const lost = [];
    for (const i of at) {
      const j = this.above(i), p = this.cells[i];
      if (j >= 0) { const q = this.cells[j]; if (!q || isBlock(q) || q.k) continue; this.cells[i] = q; this.cells[j] = p; moved = true; continue; }
      const x = i % W, k = this.level.up ? this.high(x) : this.low(x), q = this.cells[k]; if (k === i || !q || !plain(q)) continue;
      this.cells[i] = { id: p.id, c: this.randColor(), s: null }; this.cells[k] = { id: q.id, c: BUBBLE, s: null, hp: 1 }; lost.push([i, k]); moved = true;
    }
    if (moved) steps.push(this.snapshot({ type: 'rise', lost }));
    return moved;
  }
  /** Chaque abeille s'envole vers un bonbon ordinaire voisin. */
  hop(steps) {
    const from = []; this.cells.forEach((p, i) => { if (p?.b && !p.k) from.push(i); });
    const jumps = [];
    for (const i of from) {
      const to = this.sides(i).filter(j => this.cells[j] && plain(this.cells[j])); if (!to.length) continue;
      const j = to[(this.rand() * to.length) | 0]; delete this.cells[i].b; this.cells[j].b = 1; jumps.push([i, j]);
    }
    if (jumps.length) steps.push(this.snapshot({ type: 'hop', jumps }));
  }
  /** Les hérissons s'endorment ou se réveillent ; les noix ouvertes se referment peu à peu. */
  doze(steps) {
    let n = 0; for (const p of this.cells) { if (p?.c === HEDGE) { p.z = 1 - p.z; n++; } else if (p?.o) { if (--p.o <= 0) { p.o = 0; p.hp = 2; } n++; } }
    if (n) steps.push(this.snapshot({ type: 'doze' }));
  }
  /** Reste-t-il des œufs dorés à pondre ? */
  laying() { return this.golden + this.cells.filter(p => p?.c === GOLD).length < (this.level.goals.golden ?? 0); }
  /** Le gardien change un bonbon ordinaire en caramel. */
  attack(steps) {
    const to = [];
    this.cells.forEach((p, i) => { if (p && plain(p)) to.push(i); });
    if (to.length < 24) return; // le plateau doit rester jouable
    const i = to[(this.rand() * to.length) | 0];
    this.cells[i] = { id: this.cells[i].id, c: CRATE, s: null, hp: 1 };
    steps.push(this.snapshot({ type: 'attack', at: i }));
    if (!this.findMoves(true).length) this.shuffle(steps);
  }
  /** Coups achetés après une défaite : les pétards sont rallongés aussi. */
  extend(n) { this.moves += n; this.bought += n; this.boom = false; for (const p of this.cells) if (p?.t != null) p.t = Math.max(p.t, 0) + n; }
  /** Chocolat : si aucun carré n'a été cassé pendant le coup, il recouvre un bonbon voisin. */
  spread(steps) {
    const to = new Set();
    this.cells.forEach((p, i) => {
      if (p?.c !== CHOCO) return;
      for (const j of this.sides(i)) { const q = this.cells[j]; if (q && plain(q)) to.add(j); }
    });
    if (!to.size) return;
    const i = [...to][(this.rand() * to.size) | 0], id = this.cells[i].id;
    this.cells[i] = { id, c: CHOCO, s: null, hp: 1 };
    steps.push(this.snapshot({ type: 'spread' }));
    if (!this.findMoves(true).length) this.shuffle(steps);
  }
  sides(i) {
    const x = i % W;
    return [x ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W].filter(j => j >= 0 && j < W * H);
  }

  combo(a, b, steps) {
    const q = this.cells[a], p = this.cells[b]; // p vient d'arriver en b
    const x = b % W, y = (b / W) | 0, fx = [], hit = new Set([a, b]);
    if (this.level.stars) this.extra = comboPoints(p, q);
    const spent = new Set([a, b]), launch = [];
    const row = r => { if (r >= 0 && r < H) { fx.push({ t: 'h', i: r * W + x }); for (let k = 0; k < W; k++) hit.add(r * W + k); } };
    const col = c => { if (c >= 0 && c < W) { fx.push({ t: 'v', i: y * W + c }); for (let k = 0; k < H; k++) hit.add(k * W + c); } };
    if (p.c === BOMB && q.c === BOMB) {
      fx.push({ t: 'w', i: b, r: H });
      for (let i = 0; i < W * H; i++) hit.add(i);
    } else if (p.c === BOMB || q.c === BOMB) {
      const other = p.c === BOMB ? q : p, from = p.c === BOMB ? b : a;
      const to = [];
      this.cells.forEach((o, i) => { if (o && o.c === other.c) to.push(i); });
      if (other.s) for (const i of to) if (!this.cells[i].s) {
        this.cells[i].s = other.s === 'w' || other.s === 'f' ? other.s : this.rand() < 0.5 ? 'h' : 'v';
        this.made[MADE[other.s]]++; // les bonbons transformés par la boule comptent pour l'objectif
      }
      to.forEach(i => hit.add(i));
      fx.push({ t: 'z', i: from, to, as: other.s ? to.map(i => this.cells[i].s) : null });
      spent.clear(); spent.add(from);
    } else if (p.s === 'f' || q.s === 'f') { // deux hélices : trois envols ; sinon l'hélice emporte l'autre bonbon
      const cargo = p.s === 'f' ? q.s : p.s;
      if (cargo === 'f') launch.push({ i: b }, { i: b }, { i: a }); else launch.push({ i: b, as: cargo });
    } else if (p.s === 'w' && q.s === 'w') {
      fx.push({ t: 'w', i: b, r: BLAST * 2 });
      this.around(b, BLAST * 2).forEach(i => hit.add(i));
    } else if (p.s === 'w' || q.s === 'w') {
      for (let d = -1; d <= 1; d++) { row(y + d); col(x + d); }
    } else { row(y); col(x); }
    this.destroy(hit, [], 2, fx, steps, spent, null, launch, this.jam && (this.jam[a] || this.jam[b]) ? hit : []);
    this.fall(steps);
  }

  around(i, r) {
    const out = [], x = i % W, y = (i / W) | 0;
    for (let yy = Math.max(0, y - r); yy <= Math.min(H - 1, y + r); yy++)
      for (let xx = Math.max(0, x - r); xx <= Math.min(W - 1, x + r); xx++) out.push(yy * W + xx);
    return out;
  }

  /** Détruit un ensemble de cases, déclenche les spéciaux en chaîne, abîme les caramels voisins. */
  destroy(hit, creates, mult, fx, steps, spent = new Set(), splash = null, launch = [], jammed = [], twin = null) {
    const queue = [...hit], seen = new Set(hit), wet = new Set(jammed), tint = new Map([...splash ?? []].map(i => [i, this.cells[i]?.c]));
    let src = -1; // case d'où part l'effet : si elle a de la confiture, tout ce qu'il touche en reçoit
    const add = i => { if (wet.has(src)) wet.add(i); if (!seen.has(i)) { seen.add(i); queue.push(i); } };
    const flights = [...launch];
    const row = i => { fx.push({ t: 'h', i }); for (let k = 0; k < W; k++) add(((i / W) | 0) * W + k); };
    const col = i => { fx.push({ t: 'v', i }); for (let k = 0; k < H; k++) add(k * W + i % W); };
    const wrap = i => { fx.push({ t: 'w', i, r: BLAST }); this.around(i, BLAST).forEach(add); };
    for (let n = 0; n < queue.length || flights.length;) {
      if (n === queue.length) { // les hélices choisissent leur cible en dernier, parmi ce qui reste
        const f = flights.shift(); src = f.i;
        this.sides(f.i).forEach(add);
        const to = this.target(seen);
        fx.push({ t: 'f', i: f.i, to, as: f.as ?? null });
        if (to < 0) continue;
        add(to); if (wet.has(src)) wet.add(to); src = to;
        if (f.as === 'h') row(to); else if (f.as === 'v') col(to); else if (f.as === 'w') wrap(to);
        continue;
      }
      const i = queue[n++], p = this.cells[i]; src = i;
      if (!p || p.k || spent.has(i)) continue; // le sucre filé retient l'effet
      if (p.s === 'h') row(i);
      if (p.s === 'v') col(i);
      if (p.s === 'w') wrap(i);
      if (p.s === 'f') flights.push({ i });
      if (p.c === BOMB) {
        const c = this.commonColor(), to = [];
        this.cells.forEach((o, k) => { if (o && o.c === c) { to.push(k); add(k); } });
        fx.push({ t: 'z', i, to });
      }
    }
    const crates = new Set(), before = this.score;
    let removed = 0;
    this.score += this.extra; this.extra = 0;
    if (this.bossHp > 0) this.bossHp = Math.max(0, this.bossHp - fx.filter(f => f.t !== 'w' || f.r).length);
    for (const i of seen) {
      const p = this.cells[i];
      if (this.hole[i] || !p) continue;
      if (isBlock(p)) { crates.add(i); continue; }
      if (p.c === CHERRY) continue;
      if (p.k) { p.k--; this.score += 40 * mult; continue; }
      if (p.c < 6) this.collected[p.c]++;
      if (p.b) this.flies++;
      if (this.jam && wet.has(i) && !this.jam[i]) { this.jam[i] = 1; this.score += 30 * mult; }
      this.cells[i] = null;
      removed++;
      this.score += (p.c === BOMB ? 100 : 20) * mult;
      if (this.jelly[i]) { this.jelly[i]--; this.score += 50 * mult; }
    }
    for (const i of splash ?? []) {
      for (const j of this.sides(i)) if (this.cells[j] && isBlock(this.cells[j]) && this.cells[j].c !== TIN && (this.cells[j].c !== VASE || this.cells[j].v === tint.get(i))) crates.add(j);
    }
    const open = [], born = []; let presents = 0; // cases rendues au plateau, petits géants, cadeaux lancés
    for (const g of this.giants) if (g.hp > 0) { // un coup par alignement voisin, deux par bonbon spécial
      const n = g.cells.some(i => seen.has(i)) ? 2 : splash && g.cells.some(i => this.sides(i).some(j => splash.has(j))) ? 1 : 0; if (!n) continue;
      this.score += 40 * n * mult; g.hp = Math.max(0, g.hp - n); if (g.power === 'c') presents++;
      if (!g.hp) { this.score += 300 * mult; const kids = g.power === 'd' ? [g.cells[0], g.cells.at(-1)] : []; open.push(...g.cells.filter(i => !kids.includes(i))); born.push(...kids); }
    }
    for (const i of born) this.giants.push({ id: this.giants.length, i, w: 1, h: 1, hp: 2, max: 2, dir: 1, cells: [i] }); // le géant se dédouble
    const gifts = [], pops = [], rides = [];
    for (const g of this.chests) if (g.seals.length) { // un cadenas par alignement de sa couleur, ou n'importe lequel avec un bonbon spécial
      const was = g.seals.length;
      if (g.cells.some(i => seen.has(i))) g.seals.shift();
      else if (splash) for (const c of new Set(g.cells.flatMap(i => this.sides(i)).filter(j => splash.has(j)).map(j => tint.get(j)))) { const k = g.seals.indexOf(c); if (k >= 0) g.seals.splice(k, 1); }
      this.score += 60 * (was - g.seals.length) * mult; if (!g.seals.length) { this.score += 300 * mult; open.push(...g.cells); gifts.push(g.cells[0], g.cells.at(-1)); }
    }
    for (const t of this.trains) if (t.k < t.path.length - 1) { const at = t.path[t.k], n = seen.has(at) ? 2 : splash && this.sides(at).some(j => splash.has(j)) ? 1 : 0; if (n) rides.push([t, n]); }
    let lay = 0; for (const g of this.hens) { const n = g.cells.some(i => seen.has(i)) ? 2 : splash && g.cells.some(i => this.sides(i).some(j => splash.has(j))) ? 1 : 0; if (!n || !this.laying()) continue; this.score += 40 * n * mult; g.k -= n; if (g.k <= 0) { g.k += 3; lay += 3; } }
    for (const i of crates) {
      const b = this.cells[i]; if (b.c === HEDGE && b.z) continue; // endormi, il est en boule : rien ne l'attrape
      if (b.c === LAMP) { if (!b.on) { b.on = 1; this.score += 60 * mult; } continue; }
      if (b.c === NUT && b.hp === 2) b.o = 3;
      if (b.c === CRATE && b.hp === 1) this.broken++; if (b.c === GOLD) this.golden++;
      this.score += 40 * mult;
      if (this.cells[i].c === CHOCO) this.chocoHit = true;
      if (--this.cells[i].hp > 0) continue;
      if (this.cells[i].c === BALLOON) pops.push(i);
      if (this.cells[i].c !== EGG) { this.cells[i] = null; continue; }
      this.cells[i] = this.piece(this.randColor(), ['h', 'v', 'w', 'f'][(this.rand() * 4) | 0]); // l'œuf laisse un bonbon spécial, qui compte aussi
      this.made[MADE[this.cells[i].s]]++;
    }
    for (const g of creates) { this.made[MADE[g.make]]++; if (this.level.stars) this.score += CREATE[MADE[g.make]] * mult; }
    for (const g of creates) this.cells[g.at] = g.make === 'b' ? this.piece(BOMB) : this.piece(g.c, g.make);
    if (this.gates.length && !this.shut && !this.all().some(p => p?.c === KEY)) { this.shut = true; open.push(...this.gates); }
    if (this.level.lamps) { const lamps = this.all().filter(p => p?.c === LAMP); if (lamps.length && lamps.every(p => p.on)) { this.cells.forEach((p, i) => { if (p?.c === LAMP) this.cells[i] = null; }); this.score += 100 * lamps.length * mult; presents += 2; } } // la guirlande entière est allumée : elle s'envole et laisse deux cadeaux
    const lifted = this.fogs.filter(f => !f.up && this.collected[f.c] >= f.n); for (const f of lifted) { f.up = true; open.push(...f.cells); this.score += 300 * mult; }
    for (const i of open) this.hole[i] = this.wall[i];
    for (const f of lifted) f.cells.forEach((i, k) => { this.cells[i] = f.keep[k]; });
    for (const i of gifts) { this.cells[i] = this.piece(this.randColor(), ['h', 'v', 'w', 'f'][(this.rand() * 4) | 0]); this.made[MADE[this.cells[i].s]]++; } // le coffre ouvert offre deux bonbons spéciaux
    const laid = []; while (lay-- > 0 && this.laying()) { const to = this.cells.flatMap((p, i) => (p && plain(p) && !creates.some(g => g.at === i) ? [i] : [])); if (to.length < 12) break; const i = to[(this.rand() * to.length) | 0]; this.cells[i] = { id: this.cells[i].id, c: GOLD, s: null, hp: 1 }; laid.push(i); }
    const thrown = []; while (presents--) { const to = this.cells.flatMap((p, i) => (p && plain(p) && !creates.some(g => g.at === i) ? [i] : [])); if (!to.length) break; const i = to[(this.rand() * to.length) | 0], p = this.cells[i]; p.s = ['h', 'v', 'w', 'f'][(this.rand() * 4) | 0]; this.made[MADE[p.s]]++; thrown.push(i); } // le géant généreux lance un bonbon spécial
    for (const [t, n] of rides) for (let m = n; m-- && t.k < t.path.length - 1;) { // le train avance : le bonbon de devant passe derrière lui
      const a = t.path[t.k], z = t.path[t.k + 1]; if (this.hole[z]) break;
      this.cells[a] = this.cells[z]; this.cells[z] = null; this.hole[a] = false; this.hole[z] = true; t.k++; this.score += 60 * mult;
      if (t.k === t.path.length - 1) { this.hole[z] = false; this.score += 500; } // arrivé en gare : il libère la place
    }
    for (const t of this.treasures) if (!t.found && t.cells.every(i => !this.jelly[i] && !this.hole[i])) { t.found = true; this.score += 500; }
    // direct : cases touchées d'emblée (les autres le sont par un effet) ; made : fusions en bonbon spécial
    steps.push(this.snapshot({ type: 'clear', fx, gain: this.score - before, removed, mult, at: [...hit][0],
      direct: spent.size ? [...spent] : [...hit], made: creates.map(g => ({ at: g.at, cells: g.cells })), ...(open.length && { open }), ...(twin?.length && { twin }), ...(thrown.length && { thrown }), ...(laid.length && { laid }) }));
    if (pops.length) { // un ballon éclate : il souffle comme un bonbon explosif, sans abîmer le bonbon qu'on vient de créer
      const all = new Set(pops); for (const i of pops) for (const j of this.around(i, BLAST)) all.add(j); for (const g of creates) all.delete(g.at); for (const i of gifts) all.delete(i);
      this.destroy(all, [], mult, pops.map(i => ({ t: 'w', i, r: BLAST })), steps, new Set(pops));
    }
  }
  /** Case la plus utile pour une hélice : objectif d'abord, sinon un bonbon au hasard. -1 si tout est déjà touché. */
  target(seen) {
    const g = this.level.goals || {};
    let best = [], top = 0;
    const over = this.level.up ? W : -W;
    this.cells.forEach((p, i) => {
      if (seen.has(i) || p?.c === CHERRY) return;
      if (!p) { if ((g.giants && this.giants.some(x => x.hp > 0 && x.cells.includes(i))) || (g.chests && this.chests.some(x => x.seals.length && x.cells.includes(i))) || (g.rails && this.trains.some(t => t.path[t.k] === i && this.hole[i])) || (g.golden && this.hens.some(x => x.cells.includes(i)) && this.laying())) { if (top < 8) { top = 8; best = []; } if (top === 8) best.push(i); } return; }
      let v = 1, up = i + over;
      while (up >= 0 && up < W * H && this.hole[up]) up += over;
      if ((p.c === HEDGE && p.z) || (p.c === LAMP && p.on)) return; // rien à y gagner maintenant
      if (p.c === CRATE) v = g.crates ? 8 : 3;
      else if (p.c === TIN || p.c === GOLD || p.c === HEDGE) v = 9;
      else if (p.c === NUT) v = p.o ? 9 : 7;
      else if (p.c === LAMP) v = 8;
      else if (p.c === CHOCO) v = 8;
      else if (p.t || p.b || p.c === KEY) v = 9;
      else if (p.c === VASE) v = g.vases ? 8 : 4;
      else if (p.c === BUBBLE) v = g.bubbles ? 9 : 2;
      else if (p.c === BALLOON) v = g.balloons ? 8 : 5;
      else if (p.c === EGG) v = g.eggs ? 8 : 4;
      else if (p.k) v = g.cages ? 7 : 3;
      else if (this.jelly[i]) v = g.jelly ? 7 : 2;
      else if ((g.collect?.[p.c] ?? 0) > this.collected[p.c]) v = 5;
      if (this.cells[up]?.c === CHERRY) v += 6;
      if (v > top) { top = v; best = []; }
      if (v === top) best.push(i);
    });
    return best.length ? best[(this.rand() * best.length) | 0] : -1;
  }
  commonColor() {
    const n = Array(6).fill(0);
    for (const p of this.cells) if (p && p.c < 6) n[p.c]++;
    return n.indexOf(Math.max(...n));
  }

  cascade(steps, prefer = []) {
    for (let mult = 1; mult < 60; mult++) {
      this.collectCherries(steps);
      const gs = this.groups(prefer), played = this.level.mirror && prefer.length;
      prefer = [];
      if (!gs.length) break;
      const hit = new Set(gs.flatMap(g => g.cells)), twin = played ? [...hit].map(i => i - i % W + W - 1 - i % W).filter(i => !hit.has(i) && !this.wall[i]) : [];
      this.destroy(new Set([...hit, ...twin]), gs.filter(g => g.make), Math.min(mult, 10), [], steps, new Set(), hit, [], this.jam ? gs.filter(g => g.cells.some(i => this.jam[i])).flatMap(g => g.cells) : [], twin);
      this.fall(steps);
    }
    if (!this.findMoves(true).length) this.shuffle(steps);
  }
  collectCherries(steps) {
    for (let again = true; again;) {
      again = false;
      for (let x = 0; x < W; x++) {
        const i = this.bottomOf(x);
        if (i >= 0 && this.cells[i]?.c === CHERRY) {
          this.cells[i] = null; this.cherriesDone++; this.score += 500; again = true;
        }
      }
      if (again) { steps.push(this.snapshot({ type: 'clear', fx: [], gain: 500, removed: 1, mult: 1, at: 0, direct: [], made: [], cherry: true })); this.fall(steps); }
    }
  }
  fall(steps) {
    const spawned = {};
    for (let x = 0; x < W; x++) {
      const slots = [];
      for (let y = H - 1; y >= 0; y--) if (!this.hole[y * W + x]) slots.push(y * W + x);
      if (this.level.up) slots.reverse();
      const pieces = slots.map(i => this.cells[i]).filter(Boolean);
      let n = 0;
      slots.forEach((i, k) => {
        if (pieces[k]) this.cells[i] = pieces[k];
        else { this.cells[i] = this.piece(this.randColor()); spawned[this.cells[i].id] = ++n; }
      });
    }
    steps.push(this.snapshot({ type: 'fall', spawned }));
  }
  shuffle(steps = []) {
    const idx = [];
    this.cells.forEach((p, i) => { if (p && (isColor(p.c) || p.c === BOMB)) idx.push(i); });
    let ok = false;
    for (let t = 0; t < 300 && !ok; t++) {
      for (let k = idx.length - 1; k > 0; k--) {
        const j = (this.rand() * (k + 1)) | 0;
        [this.cells[idx[k]], this.cells[idx[j]]] = [this.cells[idx[j]], this.cells[idx[k]]];
      }
      ok = !this.groups().length && this.findMoves(true).length > 0;
    }
    // Plateau bloqué malgré tout : on offre une bombe, toujours jouable dès qu'elle a un voisin.
    if (!ok && idx.length) this.cells[idx[idx.length >> 1]] = this.piece(BOMB);
    steps.push(this.snapshot({ type: 'shuffle' }));
    return steps;
  }

  /** Géant, coffre ou train posé sur cette case ? */
  fixed(i) { return (this.laying() && this.hens.some(g => g.cells.includes(i))) || this.giants.some(g => g.hp > 0 && g.cells.includes(i)) || this.chests.some(g => g.seals.length && g.cells.includes(i)) || this.trains.some(t => t.k < t.path.length - 1 && t.path[t.k] === i); }
  /** Bonus marteau : détruit une case sans consommer de coup. */
  hammer(i) {
    const p = this.cells[i];
    if (p ? p.c === CHERRY : !this.fixed(i)) return null;
    const steps = []; if (p?.z) p.z = 0;
    this.destroy(new Set([i]), [], 1, [{ t: 'w', i, r: 0 }], steps);
    this.fall(steps);
    this.cascade(steps);
    return steps;
  }

  goals() {
    const g = this.level.goals || {}, out = [];
    for (const [c, n] of Object.entries(g.collect || {})) out.push({ k: 'c' + c, need: n, have: Math.min(n, this.collected[c]) });
    for (const [s, n] of Object.entries(g.special || {})) out.push({ k: 's' + s, need: n, have: Math.min(n, this.made[s]) });
    const left = (k, now, total) => out.push({ k, need: total, have: total - now });
    if (g.jelly) {
      this.jellyTotal ??= this.jelly.reduce((a, b) => a + b, 0);
      left('jelly', this.jelly.reduce((a, b) => a + b, 0), this.jellyTotal);
    }
    if (g.crates) {
      const now = this.all().filter(p => p?.c === CRATE).length;
      this.crateTotal ??= now;
      left('crates', now, this.crateTotal);
    }
    if (g.choco) { // le total grandit avec le chocolat : il faut tout retirer
      const now = this.all().filter(p => p?.c === CHOCO).length;
      this.chocoTotal = Math.max(this.chocoTotal ?? 0, now);
      left('choco', now, this.chocoTotal);
    }
    for (const [k, test] of [['eggs', p => p.c === EGG], ['cages', p => p.k], ['timers', p => p.t != null], ['vases', p => p.c === VASE], ['keys', p => p.c === KEY], ['balloons', p => p.c === BALLOON], ['bubbles', p => p.c === BUBBLE], ['hedgehogs', p => p.c === HEDGE], ['nuts', p => p.c === NUT], ['tins', p => p.c === TIN], ['lamps', p => p.c === LAMP && !p.on]]) if (g[k]) {
      const now = this.all().filter(p => p && test(p)).length;
      this[k + 'Total'] ??= now;
      left(k, now, this[k + 'Total']);
    }
    if (g.flies) { this.flyTotal ??= this.flies + this.cells.filter(p => p?.b).length; out.push({ k: 'flies', need: this.flyTotal, have: this.flies }); }
    if (g.giants) { const count = list => list.reduce((a, x) => a + (x.power === 'd' ? 3 : 1), 0); this.giantTotal ??= count(this.level.giants.map(x => ({ power: x[4] }))); left('giants', count(this.giants.filter(x => x.hp > 0)), this.giantTotal); } // un géant qui se dédouble en vaut trois
    if (g.treasures) left('treasures', this.treasures.filter(t => !t.found).length, this.treasures.length);
    if (g.chests) left('chests', this.chests.filter(x => x.seals.length).length, this.chests.length);
    if (g.rails) out.push({ k: 'rails', need: this.trains.reduce((a, t) => a + t.path.length - 1, 0), have: this.trains.reduce((a, t) => a + t.k, 0) }); // cases à parcourir
    if (g.golden) out.push({ k: 'golden', need: g.golden, have: Math.min(g.golden, this.golden) });
    if (g.jam) out.push({ k: 'jam', need: g.jam, have: Math.min(g.jam, this.jam.reduce((a, b) => a + b, 0)) });
    if (g.boss) left('boss', this.bossHp, this.level.boss);
    if (g.cherries) out.push({ k: 'cherries', need: g.cherries, have: this.cherriesDone });
    return out;
  }
  won() { const g = this.goals(); return g.length > 0 && g.every(x => x.have >= x.need); }

  /** Valeur d'un coup économisé, réglée par niveau : finir avec 60 % des coups restants suffit toujours pour 3 étoiles. Les coups achetés ne comptent pas. */
  movePoints() { return this.level.stars?.[2] ?? 200; }
  saved() { return Math.max(0, this.moves - this.bought); }
  /** Feu d'artifice final : chaque coup restant devient une rayure, puis tout explose. */
  finale() {
    const steps = [];
    let n = Math.min(this.moves, 15);
    this.score += this.saved() * this.movePoints();
    this.moves = 0;
    const plain = [];
    this.cells.forEach((p, i) => { if (p && p.c < 6 && !p.s) plain.push(i); });
    while (n-- > 0 && plain.length) {
      const i = plain.splice((this.rand() * plain.length) | 0, 1)[0];
      this.cells[i].s = this.rand() < 0.5 ? 'h' : 'v';
    }
    steps.push(this.snapshot({ type: 'convert' }));
    for (let guard = 0; guard < 12; guard++) {
      const sp = [];
      this.cells.forEach((p, i) => { if (p && (p.s || p.c === BOMB)) sp.push(i); });
      if (!sp.length) break;
      this.destroy(new Set(sp), [], 1, [], steps);
      steps.at(-1).salvo = true;
      this.fall(steps);
      this.cascade(steps);
    }
    return steps;
  }

  clone(seed) {
    const b = Object.create(Board.prototype);
    Object.assign(b, this, {
      rand: rng(seed), collected: [...this.collected], made: { ...this.made }, jelly: [...this.jelly],
      cells: this.cells.map(p => (p ? { ...p } : null)), hole: [...this.hole], jam: this.jam && [...this.jam],
      giants: this.giants.map(g => ({ ...g })), treasures: this.treasures.map(t => ({ ...t })), chests: this.chests.map(g => ({ ...g, seals: [...g.seals] })), trains: this.trains.map(t => ({ ...t })), fogs: this.fogs.map(f => ({ ...f, keep: f.keep.map(p => (p ? { ...p } : null)) })), hens: this.hens.map(g => ({ ...g })),
    });
    return b;
  }
}

/** Plateau commun aux raids de guilde et aux duels : même graine = même plateau. */
export const ARENA = { colors: 5, moves: 8, goals: {} }; // 8 coups en 9 × 11 rapportent autant que 20 coups sur l'ancien plateau 8 × 8
