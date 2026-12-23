// Atelier : vérifie et mesure des niveaux dessinés. node tools/atelier.mjs <chapitre 1-100> [positions 1-20…]   (nice conseillé)
process.env.ATELIER = '1';
import { Board, W, H, rng } from '../public/engine.js';
import { PER, CHAPTERS, NEWS, NEW_FROM, duoOf, BLOCKS, hardOf, encode, decode } from '../public/world.js';
const { compile } = await import('./dessin.mjs'), { GAMES, target, play, trial, starsOf, total, q } = await import('./calibre.mjs');
const c = +process.argv[2], only = process.argv.slice(3).map(Number), list = (await import(`./chapitres/c${String(c).padStart(2, '0')}.mjs?${Date.now()}`)).default;
const PLAIN = { crates: 'crates', choco: 'choco', eggs: 'eggs', cages: 'cage', flies: 'flies', cham: 'cham', timers: 'timers', jelly: 'jelly', jam: 'jam', vases: 'vases', keys: 'keys', giants: 'giants', treasures: 'treasures', belts: 'belts', cherries: 'cherries', up: 'up', boss: 'boss', balloons: 'balloons', bubbles: 'bubbles', chests: 'chests', rails: 'rails', mirror: 'mirror', alive: 'alive' };
console.log(`Chapitre ${c} : ${CHAPTERS[c - 1]}, vedettes ${duoOf(c - 1).map(k => BLOCKS[k]).join(' + ')} ; ${list.length} niveaux sur ${PER}`);
/** Fautes de dessin d'un niveau. */
function faults(L, n, d) {
  const out = [], b = new Board(L, n), open = b.wall.filter(x => !x).length, free = b.cells.filter(p => p && p.c < 10 && !p.k).length;
  const lost = (d.sur ?? []).flatMap((r, y) => [...r].map((c, x) => (c !== '.' && d.plan[y][x] !== '_' ? `ligne ${y + 1} colonne ${x + 1}` : null)).filter(Boolean)); if (lost.length) out.push(`« sur » posé ailleurs que sur un bonbon (${lost.slice(0, 3).join(', ')}${lost.length > 3 ? '…' : ''})`);
  if (!d.nom || !d.idee) out.push('il manque nom ou idee');
  if (open < 50) out.push(`seulement ${open} cases (50 au moins)`); if (free < 26) out.push(`seulement ${free} bonbons libres au départ (26 au moins)`);
  if (!(L.moves >= 14 && L.moves <= 36)) out.push('coups : de 14 à 36'); if (![4, 5].includes(L.colors)) out.push('couleurs : 4 ou 5');
  const g = Object.keys(L.goals ?? {}); if (!g.length || g.length > 4) out.push('de 1 à 4 buts'); if (!!L.boss !== (hardOf(n) === 3)) out.push('gardien au 20e niveau, et seulement là');
  for (const [k, v] of Object.entries(L)) if (PLAIN[k] && v && NEWS[PLAIN[k]][0] > n) out.push(`${k} n'est présenté qu'au niveau ${NEWS[PLAIN[k]][0]}`);
  for (const x of b.goals()) if (!(x.need > 0)) out.push('but impossible : ' + x.k);
  for (const k of ['jelly', 'crates', 'choco', 'eggs', 'cages', 'timers', 'vases', 'keys', 'flies', 'giants', 'treasures', 'balloons', 'bubbles', 'chests', 'rails']) if (L.goals[k] !== undefined && L.goals[k] !== true) out.push(`but ${k} : écrire true`);
  if (L.goals.cherries && L.goals.cherries !== L.cherries) out.push('cerises : même nombre dans cerises et buts.cherries'); if (L.timers && !(L.fuse >= 6 && L.fuse <= 15)) out.push('meche : de 6 à 15');
  if (!!L.keys !== !!L.gates) out.push('clés (K) et portes (G) vont ensemble'); if (L.goals.jam > open * 0.92) out.push(`confiture : ${Math.floor(open * 0.92)} cases au plus`);
  for (const t of b.treasures) if (t.cells.some(i => b.wall[i] || !(L.jelly?.[(i / W) | 0]?.[i % W] > 0))) out.push('un trésor doit être entièrement sous la gelée');
  const seen = new Set(); for (const t of [...b.giants, ...b.treasures, ...b.chests]) for (const i of t.cells) { if (i >= W * H || seen.has(i) || (i % W) < (t.i % W)) out.push('géant, coffre ou trésor mal placé (chevauchement ou hors du plateau)'); seen.add(i); }
  for (const t of [...b.giants, ...b.chests]) for (const i of t.cells) for (const k of ['balloons', 'bubbles', 'crates', 'choco', 'eggs', 'keys', 'gates', 'vases', 'cages', 'flies', 'cham', 'timers']) if (+(L[k]?.[i / W | 0]?.[i % W] ?? 0)) out.push(`${k} sous un géant ou un coffre ligne ${(i / W | 0) + 1}, colonne ${i % W + 1}`);
  for (const x of b.giants) { if (!(x.hp >= 1 && x.hp <= 8)) out.push('géant : de 1 à 8 coups'); if (x.power === 'd' && x.w * x.h < 2) out.push('géant double : 2 cases au moins'); if (x.cells.some(i => b.wall[i])) out.push('un géant déborde du plateau'); }
  if (b.giants.length > 2) out.push('2 géants au plus par niveau');
  for (const x of b.chests) { if (x.cells.some(i => b.wall[i])) out.push('un coffre déborde du plateau'); if (!(x.seals.length >= 1 && x.seals.length <= 3) || new Set(x.seals).size < x.seals.length || x.seals.some(c => !(c >= 0 && c < L.colors))) out.push('coffre : 1 à 3 cadenas de couleurs différentes'); }
  const laid = new Set(); for (const t of b.trains) { if (t.path.length < 4 || t.path.length > 16) out.push('rails : de 4 à 16 cases'); for (const [k, i] of t.path.entries()) { if (b.wall[i] || laid.has(i) || (k && b.hole[i])) out.push('rails : ni trou, ni géant, ni coffre, ni porte, ni croisement sur le trajet'); laid.add(i); if (['crates', 'choco', 'eggs', 'keys', 'vases', 'balloons', 'bubbles', 'cages'].some(k => +(L[k]?.[i / W | 0]?.[i % W] ?? 0))) out.push('rails : seulement des bonbons libres sur le trajet au départ'); } }
  if (b.trains.length > 2) out.push('2 trains au plus');
  for (const [y, k] of L.belts ?? []) if (Math.abs(k) !== 1 || b.hole.slice(y * W, y * W + W).some(Boolean)) out.push(`tapis ligne ${y} : rangée entière de 9 cases, sens 1 ou -1`);
  if (JSON.stringify(decode(JSON.parse(JSON.stringify(encode({ ...L, stars: [1, 2, 3] }))))) !== JSON.stringify(decode(encode({ ...L, stars: [1, 2, 3] })))) out.push('encodage');
  return out;
}
const PLAYS = 72, gaps = [], wrong = [], lengths = [];
for (const [k, d] of list.entries()) {
  const n = (c - 1) * PER + k + 1; if (only.length && !only.includes(k + 1)) continue;
  try {
    const L = compile(d), bad = faults(L, n, d); if (bad.length) { console.log(`#${k + 1} (${n}) FAUTES : ${[...new Set(bad)].join(' ; ')}`); continue; }
    const want = target(n), m = Array.from({ length: PLAYS }, (_, k) => { const g = play(L, n * 5000 + k, 40); return g.won ? g.m : 99; }), ideal = q(m, want), rate = m.filter(x => x <= L.moves).length / PLAYS, wins = trial(L, n, 18);
    let max = 0; if (wins.length > 3) { L.stars = starsOf(L, wins); max = Math.max(...wins.map(w => total(L, w))); }
    const gap = rate - want, note = max > 280000 ? 'TROP D\'EXPLOSIONS (moins de cases libres, moins de confiture ou de gelée double)' : Math.abs(gap) <= 0.1 ? 'ok' : gap > 0 ? 'TROP FACILE' : 'TROP DUR'; gaps.push(gap); if (note !== 'ok') wrong.push(k + 1); lengths.push(L.moves);
    console.log(`#${k + 1} (${n}) ${note} — réussite ${Math.round(rate * 100)} %, visée ${Math.round(want * 100)} % ; ${L.moves} coups, il en faudrait ${ideal > 40 ? 'plus de 40' : ideal} ; score max ${max}  « ${d.nom} »`);
  } catch (e) { console.log(`#${k + 1} (${n}) ERREUR : ${e.message}`); }
}
if (!only.length && gaps.length) {
  const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length * 100, len = lengths.reduce((a, b) => a + b, 0) / lengths.length;
  console.log(`TENDANCE : écart moyen ${mean > 0 ? '+' : ''}${mean.toFixed(1)} points (de -4 à +4 exigé) ${Math.abs(mean) <= 4 ? 'ok' : mean > 0 ? 'CHAPITRE TROP FACILE' : 'CHAPITRE TROP DUR'} ; ${len.toFixed(1)} coups en moyenne ; à revoir : ${wrong.join(' ') || 'aucun'}`);
}
