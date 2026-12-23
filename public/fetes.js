// Vies, bonus de départ, calendrier, événements et album : règles (fonctions pures), dessins et boîtes.
import { $, h, ico, nf, modal, guard, toast } from './ui.js';
import { ICON, NAMES, candy, emblemOf } from './art.js';
import { S, save, COST, PRIZES, LIVES, player, progress, reached, claim, claimed, today, weekOf, periodOf, gift, giftDay, lives, nextLife, buy, canPay, unsure, owed } from './api.js';
import { CHAPTERS, PER, hardOf, sceneOf } from './world.js';
import { play } from './sound.js';
import { tr, lang } from './i18n.js';
import { image, fond } from './royaume.js';
import { MARCHES } from './carte.js';

// ---------- Règles ----------
/** Bonbons spéciaux offerts selon la série de victoires, et prochaine marche de la série. */
export const SERIES = [3, 5, 8];
export const seriesGift = n => SERIES.filter(s => n >= s).length;
/** Niveau à partir duquel chaque bonus de départ se débloque. */
export const BOOSTS = { duo: 25, boule: 40 };
/** Bonbons posés au départ : série, duo (un rayé et un explosif), boule magique. */
export const startWith = (streak, chosen, rnd = Math.random) => [...Array.from({ length: seriesGift(streak) }, () => 'hvwf'[(rnd() * 4) | 0]), ...(chosen.includes('duo') ? ['hv'[(rnd() * 2) | 0], 'w'] : []), ...(chosen.includes('boule') ? ['b'] : [])];

export const FEAST_FROM = 20;
/** Hasard reproductible à partir d'un texte : le même jour donne les mêmes missions à tout le monde. */
function seeded(text) {
  let a = 2166136261; for (const c of text) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const MADE = { r: [6, 8, 10], w: [3, 4, 5], f: [4, 5, 6] };
const FAMILIES = {
  win: p => ({ k: 'win', need: p([3, 4, 5]) }), crates: p => ({ k: 'crates', need: p([20, 30, 40]) }), first: () => ({ k: 'first', need: 1 }),
  made: p => { const k = p(['r', 'w', 'f']); return { k, need: p(MADE[k]) }; }, color: p => ({ k: 'c' + p([0, 1, 2, 3, 4]), need: p([60, 80, 100]) }),
};
/** Trois missions de familles différentes pour une date « AAAA-MM-JJ ». */
export function missionsOf(day) {
  const rnd = seeded('missions ' + day), pick = a => a[(rnd() * a.length) | 0], left = Object.keys(FAMILIES);
  return [1, 2, 3].map(() => FAMILIES[left.splice((rnd() * left.length) | 0, 1)[0]](pick));
}
/** Ce qu'une partie apporte à une mission. g : { won, first, crates, made, collected }. */
export const gainOf = (m, g) => (m.k === 'win' ? +!!g.won : m.k === 'first' ? +!!(g.won && g.first) : m.k === 'crates' ? g.crates : m.k[0] === 'c' ? g.collected?.[m.k[1]] : g.made?.[m.k]) || 0;
export const TIERS = [3, 8, 15, 24, 36, 50];
export const fruitsOf = n => hardOf(n) + 1;
export const STAIRS = [3, 5, 7];
/** Marche atteinte après une partie sur un niveau nouveau. Une défaite ramène à la dernière marche-cadeau. */
export const climbTo = (step, won) => (won ? Math.min(7, step + 1) : Math.max(0, ...STAIRS.filter(s => s <= step)));
export const isWeekend = now => [0, 6].includes(new Date(now).getUTCDay());
/** Fin de l'événement : minuit pour les missions, dimanche soir pour les deux autres (heure UTC). */
export const endOf = (kind, now) => Date.parse(kind === 'missions' ? today(now) : weekOf(now)) + (kind === 'missions' ? 1 : 7) * 864e5;
export const running = (kind, now = Date.now()) => kind !== 'montee' || isWeekend(now);
/** Paliers atteints, qu'ils soient déjà récupérés ou non. */
export function wonSteps(kind, st, missions) {
  if (kind === 'panier') return TIERS.flatMap((t, i) => (st.fruits >= t ? [i + 1] : []));
  if (kind === 'montee') return STAIRS.filter(s => s <= st.climb);
  const ok = missions.flatMap((m, i) => (st.did[i] >= m.need ? [i + 1] : []));
  return ok.length === 3 ? [...ok, 4] : ok;
}
/** Remet à zéro ce qui appartient à un jour ou à une semaine passés. */
export function fresh(st, now) {
  if (st.day !== today(now)) Object.assign(st, { day: today(now), did: [0, 0, 0] });
  if (st.week !== weekOf(now)) Object.assign(st, { week: weekOf(now), fruits: 0, climb: 0 });
  return st;
}

// ---------- Progression sur cet appareil ----------
/** Événements du joueur actuel ; un compte tout neuf reprend ceux de l'invité. */
export function state(now = Date.now()) {
  const all = (S.fetes ??= {}), who = S.token ? S.me?.id ?? 0 : 0;
  return fresh(all[who] ??= structuredClone(all[0] ?? { seen: {} }), now);
}
export const open = (kind, now = Date.now()) => reached() >= FEAST_FROM && running(kind, now);
export const ready = (kind, now = Date.now()) => (open(kind, now) ? wonSteps(kind, state(now), missionsOf(today(now))).filter(s => !claimed(kind, periodOf(kind, now)).includes(s)) : []);
/** Compte une partie finie. g : { n, isNew, won, moved, first, crates, made, collected }. Renvoie ce qui a avancé, pour l'écran de fin. */
export function note(g) {
  const out = { won: !!g.won, missions: [], fruits: 0, climb: null }; if (reached() < FEAST_FROM) return out;
  const st = state(), list = missionsOf(st.day);
  list.forEach((m, i) => { const was = st.did[i]; st.did[i] = Math.min(m.need, was + gainOf(m, g)); if (st.did[i] > was) out.missions.push([m, st.did[i]]); });
  if (g.isNew && g.won) st.fruits += out.fruits = fruitsOf(g.n);
  if (g.isNew && (g.won || g.moved) && running('montee')) { const was = st.climb; st.climb = climbTo(was, g.won); if (st.climb !== was || g.won) out.climb = st.climb; }
  save(); return out;
}

// ---------- Dessins ----------
export const heartArt = on => image('coeur', on);
export const FRUIT = image('fruit', 'orange');
export const BASKET = image('panier');
const LIST = image('missions');
const STEPS = image('montee');
const BOOK = image('souvenirs');
const CHECK = image('coche');
/** Image d'un outil ou d'un bonus. */
export const itemPic = k => h('span.pic.pic-' + k, {}, k === 'duo' ? [ico(candy(4, 'v')), ico(candy(1, 'w'))] : ico(k === 'boule' ? ICON.bomb : image({ hammer: 'marteau', shuffle: 'melange', coin: 'piece' }[k])));
const NAME = { coins: 'pièces', hammer: 'Marteau', shuffle: 'Mélange', duo: 'Duo', boule: 'Boule magique' };
export const prizeChips = prize => h('span.prizes', {}, Object.entries(prize).map(([k, n]) => h('span.prize', { role: 'img', 'aria-label': `${n} ${NAME[k]}` }, itemPic(k === 'coins' ? 'coin' : k), h('b', {}, nf(n)))));
const tick = () => h('span.tick', { role: 'img', 'aria-label': 'Récupéré', html: CHECK });
export const bar = (have, need) => h('.pbar', {}, h('i', { style: `transform:scaleX(${Math.min(1, have / need)})` }), h('b', {}, `${nf(Math.min(have, need))} / ${nf(need)}`));
/** Un cadeau tel qu'on le voit posé dans le décor : tas de pièces plus ou moins haut, et ses objets à côté. */
const lot = ({ coins, ...rest }) => h('span.lot', {}, coins ? h('span.tas', { role: 'img', 'aria-label': `${coins} pièces` }, ico(image('tresor', coins < 40 ? 1 : coins < 70 ? 2 : coins < 90 ? 3 : 4)), h('b.titre', {}, nf(coins))) : null,
  Object.entries(rest).map(([k, n]) => h('span.don' + (coins ? '' : '.seul'), { role: 'img', 'aria-label': `${n} ${NAME[k]}` }, itemPic(k))));
/** Objets sur leur socle, avec leur nombre : [dessin, texte, phrase complète]. Toucher un objet dit la phrase. */
export const podiums = (list, cls = '') => h('ul.podiums.n' + list.length + cls, {}, list.map(([art, text, say]) => {
  const inside = [h('span.objet', {}, typeof art === 'string' ? ico(art) : art), h('b.compte', {}, text)];
  return h('li', {}, say ? h('button.pied', { 'aria-label': text.includes(' / ') ? `${tr(say)} : ${text}` : say, onclick: () => toast(say) }, inside) : h('span.pied', {}, inside));
}));
/** Durée courte : « 3 j 4 h », « 5 h 12 » ou « 8 min ». */
export function left(ms) {
  const m = Math.max(1, Math.ceil(ms / 6e4)), d = Math.floor(m / 1440), hr = Math.floor(m / 60) % 24;
  return d ? `${d} j ${hr} h` : hr ? `${hr} h ${String(m % 60).padStart(2, '0')}` : `${m} min`;
}
export const clock = ms => { const s = Math.ceil(ms / 1000); return `${(s / 60) | 0}:${String(s % 60).padStart(2, '0')}`; };
/** Boîte dont le contenu peut lui-même donner la réponse : body reçoit la fonction qui ferme. */
const box = (title, body, buttons, opts) => new Promise(done => { modal(title, body(v => { document.body.append($('#toast')); $('#modal').close(); done(v); }), buttons, opts).then(done); });

/** Fait patienter pendant un appel au serveur : la boîte bloque l'écran, rien d'autre ne peut être touché. */
export async function waiting(needed, f) {
  if (!needed || !S.token) return f();
  modal('Un instant…', h('p', {}, 'Je demande au serveur.'), [], { locked: true }); const mine = $('#modal .mbody');
  try { return await f(); } finally { if (mine.isConnected && $('#modal').open) { document.body.append($('#toast')); $('#modal').close(); } }
}

// ---------- Vies ----------
export const hearts = n => h('.hearts', { role: 'img', 'aria-label': `${n} vies sur ${LIVES}` }, Array.from({ length: LIVES }, (_, i) => ico(heartArt(i < n), i < n ? 'plein' : '')));
/** Boîte des vies. need : il en faut une pour jouer ; se résout avec true dès qu'on peut jouer. */
export async function livesBox(need = false) {
  for (;;) {
    const n = lives(), miss = COST.lives - player().coins, can = canPay('lives'), again = unsure('buy', 'lives'); if (need && n) return true;
    const time = h('b.count', {}, clock(nextLife())); let timer;
    const v = await box(n ? 'Tes vies' : 'Tu n\'as plus de vie', end => {
      timer = setInterval(() => { if (!el.isConnected || !$('#modal').open) return clearInterval(timer); if (lives() !== n) end('again'); else time.textContent = clock(nextLife()); }, 500);
      const el = h('.stack.lifebox', {}, hearts(n), n < LIVES ? h('.attente', {}, h('span.titre', {}, 'Prochaine vie dans'), h('span.cap', {}, ico(image('horloge')), time)) : h('p.nom', {}, 'Tes vies sont au complet.'),
        h('.conseil', {}, ico(image('mascotte', n ? 'salut' : 'assis')), h('p.bulle', {}, n < LIVES && again ? h('span.phrase', {}, 'Ton achat n\'est pas terminé. Reprends-le : tu ne paieras pas deux fois.') : n < LIVES && !can ? h('span.phrase', {}, `Remplir les vies coûte ${COST.lives} pièces. Il t'en manque ${nf(miss)}.`) : null,
          h('span.phrase', {}, need ? 'Tu peux rejouer un niveau déjà réussi : c\'est gratuit.' : 'On perd une vie quand un niveau nouveau est raté. Rejouer un niveau réussi est gratuit.')))); return el;
    }, [n < LIVES && can && { label: again ? 'Reprendre mon achat' : `Remplir les vies (${COST.lives} pièces)`, value: 'buy' }, { label: need ? 'Retour à la carte' : 'Fermer', value: false, kind: 'ghost' }].filter(Boolean), { enseigne: 'rouge', cadre: 'rose', classe: 'royale' });
    clearInterval(timer);
    if (v === 'buy') { if (await guard(null, () => waiting(true, async () => { await buy('lives'); play('coin'); return true; })) && !need) return true; await new Promise(r => setTimeout(r, lives() ? 0 : 1500)); } else if (v !== 'again') return false;
  }
}

// ---------- Avant et après un niveau ----------
/** Cases à cocher des bonus de départ. chosen est modifié sur place ; shop() mène à la boutique. */
export function boostRow(n, chosen, shop) {
  const list = Object.keys(BOOSTS).filter(k => reached() >= BOOSTS[k]);
  return list.length ? h('.boosts', { role: 'group', 'aria-label': 'Bonus de départ' }, list.map(k => {
    const have = (player()[k] ?? 0) + owed().filter(x => x === k).length; if (!have) return h('button.boost.none', { 'data-k': k, 'aria-label': `Acheter ${NAME[k]} à la boutique`, onclick: () => shop() }, itemPic(k), h('b.titre', {}, NAME[k]), h('span.nb.vert', {}, '+'));
    const b = h('button.boost', { 'data-k': k, role: 'checkbox', 'aria-checked': String(chosen.includes(k)), 'aria-label': NAME[k], onclick: () => { const on = !chosen.includes(k); on ? chosen.push(k) : chosen.splice(chosen.indexOf(k), 1); b.setAttribute('aria-checked', String(on)); play('tap'); } },
      itemPic(k), h('b.titre', {}, NAME[k]), h('span.nb', {}, have), h('i.box', { html: CHECK }));
    return b;
  })) : null;
}
/** Série de victoires : Croquin marche vers le prochain des trois cadeaux (3e, 5e et 8e victoires). */
export function seriesRow(n) {
  const next = SERIES.find(s => s > n), k = seriesGift(n), more = next - n, guide = ico(image('mascotte', next ? 'marche' : 'joie'), 'marcheur');
  const gifts = [['bleu', '#1e2f96'], ['rose', '#8c0a4c'], ['violet', '#36107c']].map((c, i) => h('span.etape-cadeau' + (i < k ? '.pris' : ''), {}, ico(image('cadeau', ...c)), i < k ? ico(CHECK, 'fait') : null)); gifts.splice(k, 0, guide);
  return h('.serie', { role: 'img', 'aria-label': next ? `Encore ${more} victoire${more > 1 ? 's' : ''} : ${k + 1} bonbon${k ? 's' : ''} offert${k ? 's' : ''}` : 'Série complète : 3 bonbons offerts !' },
    h('span.ruban', { style: `background-image:${fond('ruban', 224)}` }, h('b.titre', {}, next ? `Encore ${more} victoire${more > 1 ? 's' : ''} !` : 'Série complète !')), h('.chemin', {}, gifts));
}
const MADE_TEXT = { r: 'bonbons rayés', w: 'bonbons explosifs', f: 'bonbons-hélices' };
export const missionText = m => (m.k === 'win' ? `Gagne ${m.need} niveaux` : m.k === 'first' ? 'Réussis un niveau nouveau au premier essai' : m.k === 'crates' ? `Casse ${m.need} caramels` : MADE_TEXT[m.k] ? `Crée ${m.need} ${MADE_TEXT[m.k]}` : `Récolte ${m.need} bonbons ${NAMES[m.k[1]]}`);
const missionPic = m => ico(m.k === 'win' ? image('etoile', true) : m.k === 'first' ? image('coupe') : m.k === 'crates' ? ICON.crate : MADE_TEXT[m.k] ? candy({ r: 4, w: 1, f: 0 }[m.k], { r: 'v', w: 'w', f: 'f' }[m.k]) : candy(+m.k[1]), 'mpic');
/** Une mission qui avance, sur l'écran de fin : son dessin sur un socle et sa jauge. */
export const missionToken = (m, have) => h('.jeton' + (have >= m.need ? '.ok' : ''), { role: 'img', 'aria-label': `${tr(missionText(m))} : ${have} / ${m.need}` }, h('span.objet', {}, missionPic(m), have >= m.need ? ico(CHECK, 'fait') : null), bar(have, m.need));

// ---------- Boîtes des événements ----------
export const FEASTS = {
  missions: { name: 'Missions du jour', tab: 'Missions', art: LIST, say: 'Chaque jour, trois petites missions. Joue comme d\'habitude, puis viens chercher tes cadeaux !' },
  panier: { name: 'Le panier de la semaine', tab: 'Panier', art: BASKET, say: 'Chaque niveau nouveau réussi met des fruits dans ton panier. Les niveaux difficiles en donnent plus !' },
  montee: { name: 'La montée du week-end', tab: 'Montée', art: STEPS, say: 'Ce week-end, gagne 7 niveaux nouveaux de suite. Une défaite te fait redescendre au dernier cadeau.' },
};
const ends = kind => h('p.ends', {}, ico(image('horloge')), h('span.lu', {}, 'Encore '), h('b.cap', {}, left(endOf(kind, Date.now()) - Date.now())));
const at = (x, y, more = '') => `--x:${x};--y:${y};${more}`, socles = l => l.map(([x, y, w, on]) => [x, y, w, Math.round(w * .2), on ? 'guimO' : 'guim', on ? '#a8620a' : '#a8488a']);
/** Scène de 320 de large : le décor est une seule image, les objets se posent dessus en (x, y). Sur un écran bas, tout rapetisse pour tenir sans défiler, et la scène s'étire en largeur. */
const taille = (h, pris = 118) => { const e = innerWidth <= 380 ? .86 : 1, u = (Math.min(innerWidth, 470) - 22 - 48 * e) / 320, v = Math.max(.7, Math.min(u, (innerHeight - pris * e - 84) / h)), k = Math.round(u / v * 100) / 100; return { k, serre: v < .87 ? '.serre' : '', style: `--h:${h};${k > 1 ? `--u:${v.toFixed(3)}px;` : ''}--etire:${k};` }; };
const sentier = (kind, { pris, ...o }, ...kids) => { const t = taille(o.h, pris); return h('.sentier.' + kind + t.serre, { style: `${t.style}background-image:${fond('sentier', { ...o, k: t.k })}` }, kids); };
/** Un arrêt du sentier : le cadeau posé sur son socle, puis ce qu'il demande ou une coche. état : pris, gagne, prochain ou loin. */
const etape = (x, y, z, etat, prize, seuil) => h('.etape.' + etat, { style: at(x, y, `--z:${z}`) }, lot(prize), etat === 'pris' ? tick() : seuil);
const PANIER = [[44, 498, 62], [52, 404, 62], [152, 398, 66], [232, 330, 72], [80, 280, 70], [160, 208, 104]];
const PANEL = {
  missions() {
    const st = state(), got = claimed('missions'), list = missionsOf(st.day), ok = list.map((m, i) => st.did[i] >= m.need), n = ok.filter(Boolean).length, X = [58, 262, 58], Y = [484, 356, 228], all = n === 3;
    return sentier('missions', { h: 566, monts: [[116, 0], [276, 1], [416, 2]], chemin: 'M-14 544C30 544 40 520 58 488S250 422 262 360 70 302 58 232 130 170 160 116', fait: [0, 34, 64, 100][n], palais: null, pris: lang === 'en' ? 118 : 92, lueurs: all && !got.includes(4) ? [[160, 78, 96]] : [], socles: [[160, 104, 104, 18, 'guimB', '#5a6ad0'], ...socles(X.map((x, i) => [x, Y[i], 88, ok[i]]))] },
      list.map((m, i) => h('.mission' + (ok[i] ? '.ok' : '') + (i % 2 ? '.a-gauche' : ''), { style: at(X[i], Y[i]) }, missionPic(m), h('span.recompense', {}, got.includes(i + 1) ? tick() : h('span.plaque', {}, prizeChips(PRIZES.missions[i + 1]))), h('.texte', {}, h('strong.titre', {}, missionText(m)), bar(st.did[i], m.need)))),
      h('.etape.finale.' + (got.includes(4) ? 'pris' : all ? 'gagne' : 'loin'), { style: at(160, 104, '--z:88') }, h('span.lot', {}, ico(image('cadeau', 'rose', '#8c0a4c')), h('span.don', {}, prizeChips(PRIZES.missions[4]))), got.includes(4) ? tick() : null, h('strong.titre', {}, 'Les trois réussies')));
  },
  panier() {
    const { fruits } = state(), got = claimed('panier'), next = TIERS.findIndex(t => t > fruits), n = next < 0 ? 6 : next, P = PANIER.map((p, i) => (i === n ? [p[0] + [6, 4, 0, -12, 8, 0][i], p[1] + 6, p[2] + (i === 5 ? 20 : 38)] : p));
    const marche = [6, 20, 38, 55, 70, 88, 100], de = n ? TIERS[n - 1] : 0, fait = n > 5 ? 100 : marche[n] - (n ? 0 : 6) + (marche[n + 1] - marche[n]) * (fruits - de) / (TIERS[n] - de) * (n ? 1 : .7);
    return sentier('panier', { h: fruits ? 636 : 796, monts: [[190, 0], [336, 1], [470, 2]], chemin: 'M150 566C70 586 14 556 44 506S14 440 56 412 118 430 158 404 214 390 228 338 104 332 84 288 130 236 160 214', fait: Math.round(fait), palais: [160, 194, .66], lueurs: P.flatMap(([x, y, z], i) => (i === n || (i < n && !got.includes(i + 1)) ? [[x, y - z * .4, z * (i === n ? 1 : .75)]] : [])), socles: socles(P.map(([x, y, z], i) => [x, y, z + 6, i < n])) },
      TIERS.map((t, i) => etape(...P[i], got.includes(i + 1) ? 'pris' : i < n ? 'gagne' : i === n ? 'prochain' : 'loin', PRIZES.panier[i + 1], h('span.seuil.plaque', {}, ico(FRUIT), h('b', {}, nf(t))))),
      h('.corbeille', { style: at(182, 520), role: 'img', 'aria-label': next < 0 ? 'Le panier est plein !' : `Prochain cadeau à ${TIERS[next]} fruits` }, ico(BASKET), h('b.plaque.count', {}, nf(fruits))), fruits ? h('.croque', { style: at(286, 622) }, ico(image('mascotte', 'joie'))) : h('.conseil', {}, ico(image('mascotte', 'salut')), h('p.bulle', {}, FEASTS.panier.say)));
  },
  montee() {
    const { climb } = state(), got = claimed('montee'), [mx, my] = climb ? MARCHES[climb - 1] : [26, 506];
    const t = taille(540);
    return h('.sentier.montee' + t.serre, { style: `${t.style}background-image:${fond('escalier', climb)},${fond('sentier', { k: t.k, h: 540, monts: [[250, 0], [360, 1], [486, 2]]  })}`, role: 'group', 'aria-label': `Marche ${climb} sur 7` },
      MARCHES.map(([x, y], i) => h('b.rang.titre', { style: at(x, y + 24), 'aria-hidden': 'true' }, i + 1)),
      STAIRS.map(s => { const [x, y] = MARCHES[s - 1], done = got.includes(s); return h('.cadeau-marche' + (done ? '.pris' : climb >= s ? '.gagne' : ''), { style: at(x, y) }, done || climb === s ? null : ico(image('cadeau', ...{ 3: ['bleu', '#1e2f96'], 5: ['rose', '#8c0a4c'], 7: ['violet', '#36107c'] }[s])), h('span.sous', {}, done ? tick() : prizeChips(PRIZES.montee[s]))); }),
      h('p.bulle', {}, FEASTS.montee.say), h('.croque', { style: at(mx, my) }, ico(image('mascotte', climb === 7 ? 'joie' : climb ? 'salut' : 'marche'))));
  },
};
const LOOK = { missions: { enseigne: 'bleu', cadre: 'rose' }, panier: { enseigne: 'rose', cadre: 'bleu' }, montee: { enseigne: 'menthe', cadre: 'miel' } };
/** Récupère tous les cadeaux gagnés ; renvoie leur total. */
async function take(kind) {
  const sum = {}, now = Date.now(), at = periodOf(kind, now), list = ready(kind, now); // une seule lecture de l'heure pour toute la série
  await guard(null, async () => { for (const s of list) { await claim(kind, s, at); for (const [k, n] of Object.entries(PRIZES[kind][s])) sum[k] = (sum[k] ?? 0) + n; } });
  if (Object.keys(sum).length) play('coin');
  return sum;
}
const montreIci = part => { const here = document.querySelector('#modal .etape.prochain, #modal .corbeille'), body = $('#modal .mbody'); if (here) body.scrollTop = here.offsetTop - body.clientHeight * part; };
export async function openFeast(kind) {
  for (let sum = null; ;) {
    if (!open(kind)) return;
    const todo = ready(kind).length;
    const answer = modal(FEASTS[kind].name, h('.feast', {}, sum && Object.keys(sum).length ? h('.got', { role: 'status' }, h('strong.titre', {}, 'Ajouté à ton stock :'), prizeChips(sum)) : ends(kind), PANEL[kind]()),
      [todo ? { label: 'Récupérer', value: 'take' } : { label: 'Fermer', value: false, kind: 'ghost' }], { ...LOOK[kind], classe: 'royale pleine' });
    // Petit écran : la scène s'ouvre sur l'endroit où en est le joueur
    if (!sum) montreIci(.4);
    const v = await answer;
    if (v !== 'take') return;
    sum = await take(kind); if (!Object.keys(sum).length) await new Promise(r => setTimeout(r, 1800)); // laisse lire l'erreur
  }
}
/** Présente un événement jamais vu. Une seule fenêtre automatique par jour. */
export async function announce() {
  if (S.auto === today() || reached() < FEAST_FROM || $('#modal').open || !$('#game').hidden) return;
  const st = state(), kind = Object.keys(FEASTS).find(k => !st.seen[k] && running(k)); if (!kind) return;
  st.seen[kind] = 1; S.auto = today(); save();
  const f = FEASTS[kind];
  if (await modal(f.name, h('.stack.intro', {}, h('.vedette', {}, ico(image('aura'), 'aura'), ico(f.art, 'embleme')), h('.conseil', {}, ico(image('mascotte', 'salut')), h('p.bulle', {}, f.say))), [{ label: 'Plus tard', value: false, kind: 'ghost' }, { label: 'Voir', value: true }], { ...LOOK[kind], classe: 'royale' })) await openFeast(kind);
}

// ---------- Boutons de la carte ----------
/** Boutons ronds posés de chaque côté de la carte. Se redessine seulement quand quelque chose change. */
export function shelf() {
  const el = h('.shelf', { role: 'group', 'aria-label': 'Événements et souvenirs' }); let last = '';
  el.draw = () => {
    const now = Date.now(), list = Object.keys(FEASTS).filter(k => open(k, now)).map(k => [k, ready(k).length, left(endOf(k, now) - now)]), sig = JSON.stringify(list); if (sig === last) return; last = sig;
    el.replaceChildren(...list.map(([k, n, t]) => h('button', { 'data-k': k, onclick: () => openFeast(k).then(el.draw) }, h('span.rond.' + { missions: 'rose', panier: 'bleu', montee: 'menthe' }[k], {}, ico(FEASTS[k].art)), h('b.titre', {}, FEASTS[k].tab), h('span.plaque', {}, t), n ? h('i.nb', { role: 'img', 'aria-label': `${n} à récupérer` }, n) : null)),
      h('button', { 'data-k': 'album', onclick: album }, h('span.rond.miel', {}, ico(BOOK)), h('b.titre', {}, 'Souvenirs'), list.length ? h('span.plaque', {}, `${medals()} / ${CHAPTERS.length}`) : null));
  };
  el.draw(); return el;
}

// ---------- Calendrier ----------
const JOURS = [[56, 444, 64], [160, 428, 64], [264, 444, 64], [264, 316, 64], [160, 300, 64], [56, 316, 64], [160, 190, 100]];
const present = prize => h('.stack.recu', {}, h('.vedette', {}, ico(image('aura'), 'aura'), h('.got', { role: 'status' }, h('strong.titre', {}, 'Ajouté à ton stock :'), prizeChips(prize))));
export async function calendarBox() {
  const d = giftDay(), P = JOURS.map((p, i) => (i === d - 1 && i < 6 ? [p[0], p[1], 82] : p));
  const box = modal('Cadeau du jour', sentier('jours', { h: innerHeight > 700 ? 612 : 650, pris: 92, monts: [[170, 0], [270, 1], [394, 2]], chemin: 'M-14 466C10 472 30 450 56 450S120 434 160 434 230 452 264 450 330 372 264 322 200 306 160 306 90 326 56 322 40 224 160 196', fait: [4, 14, 30, 47, 63, 76, 100][d - 1], palais: [160, 176, .56], lueurs: [[P[d - 1][0], P[d - 1][1] - 26, P[d - 1][2] * 1.05]], socles: socles(P.map(([x, y, z], i) => [x, y, z + 10, i < d])) },
    P.map(([x, y, z], i) => etape(x, y, z, i + 1 < d ? 'pris' : i + 1 === d ? 'prochain' : 'loin', PRIZES.calendrier[i + 1], h('strong.seuil.plaque', {}, `Jour ${i + 1}`))),
    h('.conseil', {}, ico(image('mascotte', 'salut')), h('p.bulle', {}, 'Un jour manqué ? Tu reprends où tu en étais.'))), [{ label: 'Prendre mon cadeau', value: true }], { enseigne: 'rose', cadre: 'miel', classe: 'royale pleine' });
  montreIci(.6);
  if (await box && await guard(null, async () => { await gift(); play('coin'); return true; })) await modal('Cadeau du jour', present(PRIZES.calendrier[d]), [{ label: 'Fermer', value: true }], { enseigne: 'rose', cadre: 'miel', classe: 'royale' });
}

// ---------- Album ----------
const beaten = c => !!progress()[(c + 1) * PER], medals = () => CHAPTERS.filter((_, c) => beaten(c)).length;
export function album() {
  const fill = (el, c) => el.replaceChildren(h('span.cadre-or', {}, ico(sceneOf(c) ? emblemOf(sceneOf(c)) : candy(c % 5, null, true)), beaten(c) ? null : ico(image('cadenas'), 'serrure')), h('b.titre', {}, CHAPTERS[c]), h('span.numero', {}, `Chapitre ${c + 1}`));
  const tiles = CHAPTERS.map((_, c) => { const el = h('.souvenir' + (beaten(c) ? '' : '.off')); el.c = c; return el; });
  const done = modal('Mes souvenirs', h('.stack', {}, h('p.nom', {}, medals() ? `${medals()} souvenir${medals() > 1 ? 's' : ''} sur ${CHAPTERS.length}` : 'Bats le gardien d\'un chapitre pour gagner son souvenir.'), h('.album', {}, tiles)), [{ label: 'Fermer', value: 1, kind: 'ghost' }], { enseigne: 'miel', cadre: 'violet', classe: 'royale souvenirs' });
  const eye = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { eye.unobserve(e.target); fill(e.target, e.target.c); } }), { root: $('#modal .mbody'), rootMargin: '300px 0px' });
  tiles.forEach(t => eye.observe(t)); return done.then(() => eye.disconnect());
}
