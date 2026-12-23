// Lit les chapitres dessinés à la main (tools/chapitres/cNN.mjs) et les traduit au format du jeu. Voir tools/chapitres/GUIDE.md.
import { existsSync } from 'node:fs';
import { W, H } from '../public/engine.js';
import { PER, TOTAL } from '../public/world.js';
const books = {};
for (let c = 1; c <= TOTAL / PER; c++) { const f = new URL(`./chapitres/c${String(c).padStart(2, '0')}.mjs`, import.meta.url); if (!process.env.ATELIER && existsSync(f)) books[c] = (await import(f)).default; }
export const designed = n => { const c = Math.ceil(n / PER), l = books[c]?.[(n - 1) % PER]; return l ? compile(l) : null; };
const num = (v, on = v => v) => { const g = v.map(r => r.map(on)); return g.flat().some(Boolean) ? g.map(r => r.join('')) : null; };
const POUVOIR = { marche: 'm', cadeau: 'c', double: 'd' };
/** Trajet d'un train : les coins [x, y] donnés, reliés case par case en ligne droite. */
const trajet = pts => { const out = [pts[0][1] * W + pts[0][0]]; for (let k = 1; k < pts.length; k++) { let [x, y] = pts[k - 1]; const [X, Y] = pts[k]; if ((x === X) === (y === Y)) throw new Error('rails : deux coins de suite doivent être sur la même ligne ou la même colonne'); while (x !== X || y !== Y) { x += Math.sign(X - x); y += Math.sign(Y - y); out.push(y * W + x); } } return out; };
/** Traduit un dessin ; lève une erreur claire s'il est mal formé. */
export function compile(d) {
  const read = (g, name, ok) => { if (!g) return Array.from({ length: H }, () => Array(W).fill('.')); if (g.length !== H || g.some(r => r.length !== W)) throw new Error(`${name} : il faut ${H} lignes de ${W} caractères`); g.forEach((r, y) => [...r].forEach((c, x) => { if (!ok.includes(c)) throw new Error(`${name} : caractère « ${c} » inconnu ligne ${y + 1}, colonne ${x + 1}`); })); return g.map(r => [...r]); };
  if (!d.plan) throw new Error('plan manquant');
  const p = read(d.plan, 'plan', ' _123XEFKabcdeGOoUhHNTIL'), s = read(d.sur, 'sur', '.kKbmt'), f = read(d.fond, 'fond', '.jJc'), L = { colors: d.couleurs, moves: d.coups, goals: d.buts };
  if (p.flat().includes(' ')) L.mask = p.map(r => r.map(c => (c === ' ' ? '.' : '#')).join(''));
  const put = (k, v) => { if (v) L[k] = v; };
  put('crates', num(p, c => +c || 0)); put('choco', num(p, c => +(c === 'X'))); put('eggs', num(p, c => 'EF'.indexOf(c) + 1)); put('keys', num(p, c => +(c === 'K'))); put('gates', num(p, c => +(c === 'G'))); put('vases', num(p, c => 'abcde'.indexOf(c) + 1));
  put('balloons', num(p, c => (c === 'O' ? 3 : c === 'o' ? 2 : 0))); put('bubbles', num(p, c => +(c === 'U')));
  put('hedgehogs', num(p, c => 'hH'.indexOf(c) + 1)); put('nuts', num(p, c => +(c === 'N'))); put('tins', num(p, c => 'TI'.indexOf(c) + 1)); put('lamps', num(p, c => +(c === 'L')));
  if (d.brume) { const z = read(d.brume.zone, 'brume', '.123'); L.fogs = d.brume.compte.map(([c, n], k) => { const cells = z.flatMap((r, y) => r.flatMap((v, x) => (+v === k + 1 ? [y * W + x] : []))); if (!cells.length) throw new Error(`brume : aucune case ${k + 1} dans la zone`); return [c, n, cells]; }); }
  if (d.poules) L.hens = d.poules.map(([x, y]) => [y * W + x, 2, 2]);
  put('cages', num(s, c => 'kK'.indexOf(c) + 1)); put('flies', num(s, c => +(c === 'b'))); put('cham', num(s, c => +(c === 'm'))); put('timers', num(s, c => +(c === 't')));
  put('jelly', num(f, c => 'jJ'.indexOf(c) + 1)); put('jam', num(f, c => +(c === 'c')));
  const at = ([x, y, ...r]) => [y * W + x, ...r];
  if (d.geants) { L.giants = d.geants.map(([x, y, w, h, hp, p]) => { if (p && !POUVOIR[p]) throw new Error('géant : pouvoir marche, cadeau ou double'); return [y * W + x, w, h, hp, ...(p ? [POUVOIR[p]] : [])]; }); if (d.geants.some(g => g[5])) L.alive = 1; } if (d.tresors) L.treasures = d.tresors.map(at); if (d.tapis) L.belts = d.tapis;
  if (d.coffres) L.chests = d.coffres.map(([x, y, c]) => [y * W + x, 2, 2, c]); if (d.miroir) L.mirror = 1;
  if (d.rails) L.rails = d.rails.map(trajet);
  if (d.cerises) L.cherries = d.cerises; if (d.envers) L.up = 1; if (d.meche) L.fuse = d.meche; if (d.buts?.boss) L.boss = d.buts.boss;
  return L;
}
/** { niveau: nom } de tous les niveaux dessinés. */
export const names = () => Object.fromEntries(Object.entries(books).flatMap(([c, l]) => l.map((d, k) => [(c - 1) * PER + k + 1, d.nom])));
