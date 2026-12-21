import { Board, W, H, CRATE, CHERRY } from './engine.js';
import { COLORS, ICON, goalIcon, pieceClass } from './art.js';
import { $, h, ico, nf, toast, confirmBox, guard } from './ui.js';
import { S, save, player, spend, COST } from './api.js';

const wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let ac;
function tone(f, d = 0.12, type = 'sine', v = 0.12, to = f) {
  if (S.mute) return;
  try {
    ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d);
  } catch { /* pas d'audio */ }
}
const NOTES = [392, 440, 494, 587, 659, 784, 880, 988, 1175, 1319];

/** Lance une partie. opts : { level, seed, title, boosters, lose(view) }. Résout { won, score } ou null si abandon. */
export function playGame(opts) { return new Promise(done => new Game(opts, done)); }

class Game {
  constructor(o, done) {
    Object.assign(this, o);
    this.b = new Board(o.level, o.seed ?? (Math.random() * 2 ** 32) >>> 0);
    this.els = new Map(); this.busy = false; this.sel = null; this.tool = null; this.cur = null;
    this.build();
    history.pushState({ game: 1 }, '');
    this.onpop = () => { history.pushState({ game: 1 }, ''); this.quit(); };
    addEventListener('popstate', this.onpop);
    this.finish = r => {
      clearTimeout(this.hint); cancelAnimationFrame(this.raf); this.dead = true;
      removeEventListener('popstate', this.onpop); history.back();
      $('#game').hidden = true; $('#game').replaceChildren(); done(r);
    };
    this.sync(this.b.snapshot(), true); this.armHint();
  }
  build() {
    this.movesEl = h('b'); this.scoreEl = h('b'); this.goalsEl = h('.goals');
    this.board = h('.board', { tabindex: 0, role: 'application', 'aria-label': 'Plateau de bonbons. Flèches pour se déplacer, Entrée pour choisir, puis une flèche pour échanger.' });
    this.fx = h('canvas.fx'); this.parts = [];
    this.jellies = [];
    for (let i = 0; i < W * H; i++) {
      const at = `--x:${i % W};--y:${(i / W) | 0}`;
      if (!this.b.hole[i]) this.board.append(h('.cell' + ((i % W + ((i / W) | 0)) % 2 ? '.odd' : ''), { style: at }));
      this.jellies.push(this.board.appendChild(h('.jelly', { style: at })));
    }
    const mute = h('button.round', { 'aria-label': 'Son', html: S.mute ? ICON.mute : ICON.sound, onclick: () => { S.mute = !S.mute; save(); mute.innerHTML = S.mute ? ICON.mute : ICON.sound; } });
    const tool = (k, label) => h('button.tool', { 'data-k': k, onclick: e => this.useTool(k, e.currentTarget) }, ico(ICON[k]), h('span', {}, label), h('span.cost', {}, ico(ICON.coin), COST[k]));
    this.tools = h('.tools', {}, this.boosters ? [tool('hammer', 'Marteau'), tool('shuffle', 'Mélange')] : h('p', {}, this.note));
    const root = $('#game');
    root.replaceChildren(
      h('.ghead', {}, h('button.round', { 'aria-label': 'Quitter la partie', html: ICON.back, onclick: () => this.quit() }), h('h1', {}, this.title), mute),
      h('.hud', {}, h('.stat', {}, h('span', {}, 'Coups'), this.movesEl), this.goalsEl, h('.stat', {}, h('span', {}, 'Score'), this.scoreEl)),
      h('.bwrap', {}, this.board), this.tools);
    this.board.append(this.fx);
    root.hidden = false;
    this.board.addEventListener('pointerdown', e => this.down(e));
    this.board.addEventListener('pointermove', e => this.move(e));
    for (const t of ['pointerup', 'pointercancel']) this.board.addEventListener(t, () => (this.drag = null));
    this.board.addEventListener('keydown', e => this.key(e));
  }
  cellAt(e) {
    const r = this.board.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * W), y = Math.floor((e.clientY - r.top) / r.height * H);
    return x < 0 || y < 0 || x >= W || y >= H ? null : y * W + x;
  }
  down(e) {
    const i = this.cellAt(e);
    if (this.busy || i == null || !this.b.cells[i]) return;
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
    this.board.querySelector('.sel')?.classList.remove('sel');
    this.sel = i;
    if (i != null) this.els.get(this.b.cells[i]?.id)?.classList.add('sel');
  }
  key(e) {
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -W, ArrowDown: W }[e.key];
    if (!d && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault(); if (this.busy) return;
    this.cur ??= 27;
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
    this.select(null); this.drag = null;
    if (this.busy || z < 0 || z >= W * H || !Board.adjacent(a, z)) return;
    const p = this.els.get(this.b.cells[a]?.id), q = this.els.get(this.b.cells[z]?.id);
    if (!p || !q) return;
    this.busy = true; clearTimeout(this.hint);
    const steps = this.b.swap(a, z);
    if (!steps) {
      tone(200, 0.12, 'triangle', 0.1, 140);
      if (this.b.cells[a].c !== CRATE && this.b.cells[z].c !== CRATE) {
        this.place(p, z); this.place(q, a); await wait(170); this.place(p, a); this.place(q, z); await wait(170);
      }
      this.busy = false; return this.armHint();
    }
    tone(520, 0.08, 'sine', 0.08, 660);
    await this.run(steps); await this.check();
  }
  async useTool(k, btn) {
    if (this.busy) return;
    if (this.tool) { this.tool = null; this.board.classList.remove('aim'); return btn.classList.remove('on'); }
    if (player().coins < COST[k]) return toast(`Il te faut ${COST[k]} pièces. Gagne des étoiles pour en obtenir.`);
    if (k === 'hammer') { this.tool = k; btn.classList.add('on'); this.board.classList.add('aim'); return toast('Touche la case à écraser.'); }
    this.busy = true;
    if (await guard(btn, async () => { await spend(k); return true; })) await this.run(this.b.shuffle());
    this.busy = false; this.armHint();
  }
  async hit(i) {
    if (this.b.cells[i]?.c === CHERRY) return toast('Le marteau ne casse pas les cerises.');
    this.tool = null; this.board.classList.remove('aim');
    const btn = this.tools.querySelector('.on'); btn?.classList.remove('on');
    this.busy = true;
    if (await guard(btn, async () => { await spend('hammer'); return true; })) { await this.run(this.b.hammer(i)); return this.check(); }
    this.busy = false;
  }
  async quit() {
    if (this.asking || this.dead) return;
    this.asking = true;
    const ok = await confirmBox('Quitter la partie ?', this.quitText ?? 'Ta progression dans ce niveau sera perdue.', 'Quitter');
    this.asking = false;
    if (ok && !this.dead) this.finish(null);
  }
  async check() {
    const b = this.b;
    if (this.dead) return;
    if (b.won()) {
      this.banner('Sucré !'); tone(660, 0.5, 'triangle', 0.15, 1320); await wait(900);
      if (b.moves) await this.run(b.finale(), 0.6);
      await wait(300); if (!this.dead) this.finish({ won: true, score: b.score }); return;
    }
    if (b.moves > 0) { this.busy = false; return this.armHint(); }
    if (!b.goals().length) { this.banner('Terminé !'); await wait(1000); if (!this.dead) this.finish({ won: true, score: b.score }); return; }
    tone(330, 0.5, 'triangle', 0.13, 150); await wait(400);
    if (this.dead) return;
    if (await this.lose(this)) { b.moves += 5; this.sync(b.snapshot()); this.busy = false; return this.armHint(); }
    if (!this.dead) this.finish({ won: false, score: b.score });
  }

  // ---------- Animation ----------
  async run(steps, speed = 1) {
    const k = calm.matches ? 0.5 : speed;
    for (const s of steps) {
      if (this.dead) return;
      if (s.type === 'clear') {
        this.effects(s);
        tone(NOTES[Math.min(s.mult - 1, 9)], 0.16, 'triangle', 0.13, NOTES[Math.min(s.mult, 9)]);
        if (s.fx.length) tone(180, 0.3, 'sawtooth', 0.07, 60);
      }
      this.sync(s);
      if (s.type === 'clear' && s.mult === 4) this.banner('Délicieux !');
      if (s.type === 'clear' && s.mult === 6) this.banner('Divin !');
      if (s.type === 'shuffle') this.banner('On mélange !');
      await wait({ swap: 190, clear: 240, fall: 300, shuffle: 600, convert: 500 }[s.type] * k);
    }
  }
  place(el, i) { el.style.setProperty('--x', i % W); el.style.setProperty('--y', (i / W) | 0); }
  sync(s, first) {
    const seen = new Set(), drop = [];
    s.cells.forEach((p, i) => {
      if (!p) return;
      seen.add(p.id);
      let el = this.els.get(p.id);
      const cls = 'piece ' + pieceClass(p);
      if (!el) {
        el = h('div', { style: `--x:${i % W};--y:${(i / W) | 0}` });
        const n = s.spawned?.[p.id];
        if (n || first) { el.style.setProperty('--y', n ? -n : ((i / W) | 0) - H); drop.push([el, i]); }
        el.className = cls + (s.type === 'clear' ? ' born' : '');
        this.els.set(p.id, el); this.board.insertBefore(el, this.fx);
      } else { if (!el.className.startsWith(cls) || el.classList.contains('hinted')) el.className = cls; this.place(el, i); }
    });
    if (drop.length) { this.board.offsetWidth; drop.forEach(([el, i]) => this.place(el, i)); }
    for (const [id, el] of this.els) if (!seen.has(id)) { this.els.delete(id); el.classList.add('gone'); setTimeout(() => el.remove(), 260); }
    s.jelly.forEach((v, i) => (this.jellies[i].className = 'jelly j' + v));
    this.movesEl.textContent = s.moves; this.movesEl.parentElement.classList.toggle('low', s.moves <= 5);
    this.scoreEl.textContent = nf(s.score);
    if (!this.goalEls) {
      this.goalEls = s.goals.map(g => this.goalsEl.appendChild(h('.goal', {}, ico(goalIcon(g.k)), h('b'))));
      if (!s.goals.length) this.goalsEl.append(h('p', {}, 'Fais le plus gros score !'));
    }
    s.goals.forEach((g, i) => {
      const left = g.need - g.have;
      this.goalEls[i].lastChild.textContent = left ? nf(left) : 'OK'; this.goalEls[i].classList.toggle('ok', !left);
    });
  }
  effects(s) {
    const size = this.board.clientWidth / W, at = i => [(i % W + 0.5) * size, (((i / W) | 0) + 0.5) * size];
    const alive = new Set(s.cells.filter(Boolean).map(p => p.id));
    if (!calm.matches) for (const [id, el] of this.els) if (!alive.has(id)) {
      const x = (+el.style.getPropertyValue('--x') + 0.5) * size, y = (+el.style.getPropertyValue('--y') + 0.5) * size;
      const c = COLORS[+/p-(\d+)/.exec(el.className)?.[1]] ?? '#d98a35';
      for (let n = 0; n < 6; n++) this.parts.push({ x, y, vx: (Math.random() - 0.5) * 7, vy: (Math.random() - 0.7) * 7, r: size * (0.05 + Math.random() * 0.07), c, t: 1 });
    }
    for (const f of s.fx.slice(0, 24)) {
      if (f.t === 'z') { for (const j of f.to.slice(0, 30)) this.parts.push({ line: [at(f.i), at(j)], t: 1, c: '#fff' }); continue; }
      const el = h('.beam.' + f.t, { style: `--x:${f.i % W};--y:${(f.i / W) | 0};--r:${f.r ?? 0}` });
      this.board.append(el); setTimeout(() => el.remove(), 380);
    }
    if (s.gain) {
      const el = h('.gain', { style: `--x:${s.at % W};--y:${(s.at / W) | 0}` }, '+' + nf(s.gain));
      this.board.append(el); setTimeout(() => el.remove(), 800);
    }
    if (this.parts.length && !this.raf) this.draw();
  }
  draw() {
    const c = this.fx, dpr = Math.min(devicePixelRatio, 2), w = this.board.clientWidth;
    if (c.width !== Math.round(w * dpr)) c.width = c.height = Math.round(w * dpr);
    const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    let last = performance.now();
    const tick = now => {
      const k = Math.min(3, (now - last) / 16.7); last = now;
      g.clearRect(0, 0, w, w);
      this.parts = this.parts.filter(p => (p.t -= 0.035 * k) > 0);
      for (const p of this.parts) {
        g.globalAlpha = p.t; g.fillStyle = g.strokeStyle = p.c;
        g.beginPath();
        if (p.line) { g.lineWidth = 5 * p.t; g.moveTo(...p.line[0]); g.lineTo(...p.line[1]); g.stroke(); continue; }
        p.x += p.vx * k; p.y += p.vy * k; p.vy += 0.35 * k;
        g.arc(p.x, p.y, p.r, 0, 7); g.fill();
      }
      this.raf = this.parts.length ? requestAnimationFrame(tick) : 0;
    };
    this.raf = requestAnimationFrame(tick);
  }
  banner(t) { const el = h('.banner', {}, t); this.board.append(el); setTimeout(() => el.remove(), 1100); }
  armHint() {
    clearTimeout(this.hint);
    this.hint = setTimeout(() => {
      if (this.busy || this.dead) return;
      const m = this.b.findMoves()[0];
      m?.forEach(i => this.els.get(this.b.cells[i].id)?.classList.add('hinted'));
    }, 7000);
  }
}
