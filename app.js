import { $, h, ico, nf, toast, modal, guard } from './ui.js';
import { ICON, NAMES, installPieces, goalIcon, candy, boss, BOSSES, emblemOf } from './art.js';
import { LEVELS } from './levels.js';
import { Board } from './engine.js';
import { freshLesson, lessonsFor, showLesson } from './tuto.js';
import { NOMS } from './noms.js';
import { CONTES } from './habits.js';
import { raw, lang, tr } from './i18n.js';
import { sceneOf, duoOf, BLOCKS, PER, CHAPTERS, HARD, hardOf, colorsOf, chapterOf, bonusOf, toolOf } from './world.js';
import { S, save, player, progress, reached, starsFor, finishLevel, onChange, sync, spend, buy, stock, COST, STAR, MORE, canPay, unsure, owed, useOwed, dropMoves, giftReady, online, finishGoogle, lives, nextLife, loseLife, today, LIVES } from './api.js';
import { playGame, preparerPartie } from './game.js';
import { play } from './sound.js';
import { checkUpdate, bootOk, majAuDemarrage, apresDemarrage, proposerMaj } from './update.js';
import { guildView, rankView, profileView, stopGuild, rename, prevoir } from './social.js';
import { settingsView, mayPlay } from './settings.js';
import { FEASTS, FEAST_FROM, FRUIT, BOOSTS, openFeast, album, hearts, clock, itemPic, livesBox, calendarBox, boostRow, seriesRow, startWith, missionToken, podiums, note, shelf, announce, waiting } from './fetes.js';
import { music } from './sound.js';
import { image, fond, adresse, peindre, poserRoyaume, libre, tiedir } from './royaume.js';
import { pancarte } from './onglets.js';
import { quitterAccueil, accueilParti } from './accueil.js';
import { HAUT, HORIZON, xNiveau, yNiveau, peindreChapitre, vignette, poserCarte, preparerFenetre } from './carte.js';

const TABS = [['map', 'Aventure', 'carte'], ['shop', 'Boutique', 'boutique'], ['guild', 'Guilde', 'guilde'], ['rank', 'Coupe', 'coupe'], ['me', 'Profil', 'portrait'], ['set', 'Réglages', 'reglages']];
let tab = 'map', started = false;

let lifeText, lifeN; // compteur de vies de l'en-tête, avancé chaque seconde
const lifeLabel = n => (n < LIVES ? clock(nextLife()) : 'Plein');
function header() {
  const p = player(), n = lifeN = lives();
  lifeText = h('span', {}, lifeLabel(n));
  $('#top').replaceChildren(h('strong.logo', {}, 'Croque-Bonbons'),
    n === Infinity ? '' : h('button.lives', { 'aria-label': `${n} vie${n > 1 ? 's' : ''}`, onclick: () => livesBox() }, h('span.heart', {}, ico(image('coeur', n > 0)), h('b', {}, n)), lifeText),
    giftReady() ? h('button.giftbtn.rond.miel', { 'aria-label': 'Cadeau du jour', onclick: calendarBox }, ico(image('cadeau', 'rose', '#8c0a4c')), h('span.nb', { 'aria-hidden': 'true' }, '1')) : '',
    h('span.coins', { 'aria-label': p.coins + ' pièces' }, ico(image('piece')), h('b', {}, nf(p.coins))));
  fetes?.draw();
}
let fetes = null, day = today();
setInterval(() => {
  if (document.hidden || !$('#game').hidden) return;
  if (lives() !== lifeN) header(); else if (lifeText) lifeText.textContent = tr(lifeLabel(lifeN));
  fetes?.draw(); if (day !== today()) { day = today(); header(); sync(); }
}, 1000);
function go(t) {
  tab = t; $('#view').onscroll = null; veille?.(); stopGuild(); fetes = null; header(); if (started) checkUpdate();
  $('#nav').replaceChildren(...TABS.map(([k, l, i]) => h('button', { 'data-k': k, 'aria-current': k === t ? 'page' : null, onclick: () => go(k) }, ico(image(i)), h('span', {}, l))));
  const v = $('#view'), again = () => go(tab);
  if (t !== 'map') v.scrollTop = 0; // la carte choisit sa place elle-même
  ({ map: mapView, shop: shopView, guild: guildView, rank: rankView, me: profileView, set: settingsView })[t](v, again, go, header);
}

const TOOLS = {
  hammer: ['Marteau', 'Écrase la case de ton choix, sans utiliser de coup.', 'un marteau'],
  shuffle: ['Mélange', 'Redistribue tous les bonbons du plateau, sans utiliser de coup.', 'un mélange'],
  duo: ['Duo', 'Commence le niveau avec un bonbon rayé et un explosif.', 'un duo'],
  boule: ['Boule magique', 'Commence le niveau avec une boule magique.', 'une boule magique'],
};
const MURS = ['rose', 'bleu', 'menthe', 'violet'];
function shopView(root, again) {
  const p = player(), next = k => { let n = reached(); while (toolOf(n) !== k || progress()[n]) if (++n > LEVELS.length) return null; return n; };
  root.replaceChildren(h('.page.shop', {}, pancarte('Boutique', 'rose'), h('.etal', {}, h('.auvent'), Object.entries(TOOLS).map(([k, [name, text]], i) => {
    const n = BOOSTS[k] ? null : next(k), miss = COST[k] - p.coins, shut = reached() < BOOSTS[k];
    return h('section.item' + (shut ? '.clos' : ''), { style: `--mur:${fond('vitrine', MURS[i % 4], i)}` }, h('.vitrine', {}, h('span.article', {}, itemPic(k), shut ? ico(image('cadenas'), 'verrou') : null), h('.etiq', {}, h('h2.titre', {}, name), h('p.own.cap', {}, shut ? `Dès le niveau ${BOOSTS[k]}` : `Tu en as ${stock(k)}`),
      h('button.btn.prix', { disabled: shut || miss > 0, 'aria-label': `Acheter ${TOOLS[k][2]} pour ${COST[k]} pièces`, onclick: e => guard(e.currentTarget, async () => { await buy(k); play('coin'); toast(`${name} ajouté à ton stock !`); if (tab === 'shop') again(); }) }, ico(image('piece')), nf(COST[k])))),
      h('.notice', {}, h('p.wide', {}, text), shut || !(miss > 0 || n) ? null : h('p.wide.free', {}, miss > 0 ? `Il te manque ${nf(miss)} pièces. ` : '', n ? `Offert en réussissant le niveau ${n}.` : '')));
  }))));
}

let veille; // arrête les observateurs de la carte
function mapView(root) {
  const cur = reached(), pr = progress(), here = chapterOf(cur), total = CHAPTERS.length, nuit = matchMedia('(prefers-reduced-motion:reduce)').matches; let W = root.clientWidth;
  const top = w => (total - 1 - w) * HAUT, yCur = top(here) + yNiveau((cur - 1) % PER), bas = () => (root.clientHeight < 560 ? 158 : 206); // bas de la colline du château, toujours en haut de l'écran
  /** Le niveau en cours à une place où aucun autre n'est à moitié sous la colline. */
  const aim = () => yCur - bas() - 68 - 100 * Math.max(1, Math.round((root.clientHeight * .62 - bas() - 68) / 100)) - (cur % PER ? 0 : 62); // un gardien, plus grand, descend un peu plus bas que les boutons des côtés
  /** Contenu d'un chapitre : construit seulement quand il approche de l'écran (2000 niveaux au total). */
  const fill = (el, entier = true) => {
    const w = el.w, vue = root.scrollTop + root.clientHeight / 2 - top(w), land = h('.terrain', { 'aria-hidden': 'true' }), place = sceneOf(w), got = Array.from({ length: PER }, (_, k) => pr[w * PER + k + 1]?.stars ?? 0).reduce((x, y) => x + y, 0);
    const ciel = h('.horizon', {}, h('h2', { style: `background-image:${fond('enseigne', TEINTE[w % TEINTE.length], 108)}` }, h('small', {}, w + 1), h('strong.titre', {}, CHAPTERS[w]), h('span.etat', {}, ico(image('etoile', true)), `${got} / ${PER * 3}`, NOMS[w * PER + 1] ? h('span.duo', {}, duoOf(w).map(k => blockIcon(k, place))) : '')));
    peindre(W, HORIZON, 'horizon', w, W).then(u => (ciel.style.backgroundImage = u));
    el.replaceChildren(land, ciel); el.pose = 0; if (entier) bornes(el, PER);
    el.arret?.(); el.arret = peindreChapitre(land, w, W, ouverts(w), vue); setTimeout(esquisser, 60, w);
  };
  /** Pose les nb bornes suivantes d'un chapitre. */
  const bornes = (el, nb) => {
    const w = el.w, k0 = el.pose; el.pose = Math.min(PER, k0 + nb);
    el.append(...Array.from({ length: el.pose - k0 }, (_, i) => {
        const k = k0 + i, n = w * PER + k + 1, st = pr[n]?.stars ?? 0, open = n <= cur, now = n === cur, hard = hardOf(n), x = xNiveau(n - 1, W);
        return h('button.node' + (hard ? '.h' + hard : '') + (now ? '.now' : open ? '' : '.shut'), { style: `left:${x.toFixed(1)}px;top:${yNiveau(k)}px;z-index:${now ? 40 : PER - k}`, disabled: !open, 'aria-label': `Niveau ${n}${hard ? ', ' + HARD[hard] : ''}${open ? `, ${st} étoile${st > 1 ? 's' : ''}` : ', verrouillé'}`, onclick: () => start(n) },
          now ? ico(image('aura'), 'aura') : null, ico(image('borne', now ? 'ici' : open ? ['fait', 'dur', 'super', 'maitre'][hard] : 'clos'), 'borne'), hard === 3 ? ico(boss(tierOf(n)), 'guardian') : null,
          open ? h('b', {}, n) : hard === 3 ? null : ico(image('cadenas'), 'serrure'), hard && hard < 3 ? h('span.piments', {}, Array.from({ length: hard }, () => ico(image('piment')))) : null,
          st ? h('span.st', {}, [1, 2, 3].map(s => ico(image('etoile', s <= st)))) : null, now ? ico(image('mascotte', 'salut'), 'guide' + ((hard === 3 ? x > W / 2 : x + 78 > W || (xNiveau(n, W) > x && x > 78)) ? '.gauche' : '.droite')) : null);
      }));
  };
  const ouverts = w => Math.max(0, Math.min(PER, cur - w * PER));
  /** Une petite image d'attente sous ce chapitre et ses voisins : un défilement rapide ne montre plus une couleur unie. */
  const esquisser = w => { for (const v of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 7, -7, 8, -8].map(d => worlds[w + d])) if (v && !v.vu) { v.vu = true; vignette(v.w, W, ouverts(v.w)).then(async u => { await libre(); if (u) v.style.background = `url("${u}") 0 0/100% 100%`; }); } };
  const worlds = CHAPTERS.map((_, w) => { const [a, b] = colorsOf(w), el = h('section.world', { style: `--a:${a};--b:${b};height:${HAUT}px;z-index:${w + 1}` }); el.w = w; return el; });
  root.replaceChildren(h('.map', {}, [...worlds].reverse()));
  let but = aim(), haut = root.clientHeight; root.scrollTop = but; fill(worlds[here]); setTimeout(preparerFenetre, 60, here);
  // Un morceau de chapitre par image affichée (le décor, puis dix bornes à la fois), le plus proche d'abord : tout d'un coup ferait sauter le défilement
  const attente = new Set(); let tour = 0;
  const suivant = () => {
    const y = root.scrollTop + root.clientHeight / 2, [el] = [...attente].sort((a, b) => Math.abs(top(a.w) + HAUT / 2 - y) - Math.abs(top(b.w) + HAUT / 2 - y)); tour = 0;
    if (el) { el.firstChild ? bornes(el, 10) : fill(el, false); if (el.pose >= PER) attente.delete(el); } if (attente.size) tour = requestAnimationFrame(suivant);
  };
  const eye = new IntersectionObserver(es => { for (const { target: el, isIntersecting } of es) if (isIntersecting) { if (!el.firstChild) attente.add(el); } else { attente.delete(el); el.arret?.(); el.replaceChildren(); } if (attente.size) tour ||= requestAnimationFrame(suivant); }, { root, rootMargin: '700px 0px' });
  worlds.forEach(w => eye.observe(w));
  const size = new ResizeObserver(() => { haut = root.clientHeight; but = aim(); if (root.clientWidth === W || !root.clientWidth) return; W = root.clientWidth; worlds.forEach(w => { w.vu = false; }); worlds.forEach(w => { if (w.firstChild) { attente.delete(w); fill(w); } }); }); size.observe(root);
  veille = () => { cancelAnimationFrame(tour); attente.clear(); eye.disconnect(); size.disconnect(); worlds.forEach(w => w.arret?.()); };
  // Revenir vite au niveau en cours après avoir exploré la carte
  const back = h('button.backto', { hidden: true, 'aria-label': 'Revenir au niveau en cours', onclick: () => { Math.abs(root.scrollTop - aim()) < 4000 && !nuit ? root.scrollTo({ top: aim(), behavior: 'smooth' }) : (root.scrollTop = aim()); } }, h('span.rond.miel', {}, ico(image('carte'))), h('b.titre', {}, cur));
  root.append(back, fetes = shelf());
  root.onscroll = () => { const cache = Math.abs(root.scrollTop - but) < haut * .55; if (cache !== back.hidden) back.hidden = cache; }; // rien d'écrit ni de mesuré de plus : appelé à chaque image
}
const TEINTE = ['rose', 'menthe', 'miel', 'bleu', 'violet', 'rouge'];
const tierOf = n => chapterOf(n) % BOSSES.length + 1;

/** Icône d'un bloc vedette. */
const blockIcon = (k, place) => k === 'cham' ? h('span.ico.piece', {}, h('i.p-0.cm.m1')) : k === 'up' ? h('span.ico.turn', { html: candy(2) }) : ico(k === 'belts' || k === 'mirror' ? ICON[{ belts: 'belt', mirror: 'mirror' }[k]] : goalIcon({ cage: 'cages' }[k] ?? k, place));
const ORDERS = { sr: ['bonbon rayé', 'bonbons rayés'], sw: ['bonbon explosif', 'bonbons explosifs'], sf: ['bonbon-hélice', 'bonbons-hélices'], sb: ['boule magique', 'boules magiques'] };
const TEXTS = { hedgehogs: n => n > 1 ? `Attrape les ${n} hérissons` : 'Attrape le hérisson', nuts: n => n > 1 ? `Croque les ${n} noix` : 'Croque la noix', tins: n => n > 1 ? `Ouvre les ${n} boîtes en fer` : 'Ouvre la boîte en fer', lamps: n => n > 1 ? `Allume les ${n} lampions` : 'Allume le lampion', golden: n => n > 1 ? `Ramasse ${n} œufs dorés` : 'Ramasse un œuf doré', balloons: n => n > 1 ? `Fais éclater les ${n} ballons` : 'Fais éclater le ballon', bubbles: n => n > 1 ? `Éclate les ${n} bulles` : 'Éclate la bulle', chests: n => n > 1 ? `Ouvre les ${n} coffres` : 'Ouvre le coffre', rails: n => `Fais avancer le train de ${n} cases`, flies: n => `Attrape les ${n} abeilles`, giants: n => n > 1 ? `Détruis les ${n} géants` : 'Détruis le géant', treasures: n => n > 1 ? `Trouve les ${n} trésors sous la neige` : 'Trouve le trésor sous la neige', jam: n => `Étale la confiture sur ${n} cases`, keys: n => `Casse les ${n} clés`, vases: n => `Casse les ${n} flacons`, choco: () => 'Élimine tout le chocolat', eggs: n => `Casse les ${n} œufs surprise`, cages: n => `Libère les ${n} bonbons du sucre filé`, timers: n => n > 1 ? `Désamorce les ${n} pétards` : 'Désamorce le pétard', boss: n => `Retire les ${n} cœurs du gardien` };
const goalText = g => ORDERS[g.k] ? `Crée ${g.need} ${ORDERS[g.k][+(g.need > 1)]}` : TEXTS[g.k] ? TEXTS[g.k](g.need) : /^c\d$/.test(g.k) ? `Récolte ${g.need} bonbons ${NAMES[+g.k[1]]}` : g.k === 'jelly' ? 'Efface toute la neige' : g.k === 'crates' ? `Casse les ${g.need} caramels` : g.need > 1 ? `Fais descendre ${g.need} cerises` : 'Fais descendre la cerise';

/** Ce qui manquait pour gagner : une image et « 12 / 20 » par objectif non rempli. */
const missing = (g, n) => podiums(g.b.goals().filter(x => x.have < x.need).map(x => [x.k === 'boss' ? boss(tierOf(n)) : goalIcon(x.k, sceneOf(chapterOf(n))), `${nf(x.have)} / ${nf(x.need)}`, goalText(x)]), '.missing');
/** Compte de 0 à n, ou affiche n tout de suite si les animations sont réduites. */
function countUp(n) {
  const el = h('b', {}, '+' + nf(n)); if (matchMedia('(prefers-reduced-motion:reduce)').matches) return el;
  const t0 = performance.now() + 500, step = t => { const k = Math.max(0, Math.min(1, (t - t0) / 800)); el.textContent = '+' + nf(Math.round(n * k)); if (k < 1) requestAnimationFrame(step); else play('coin'); };
  el.textContent = '+0'; requestAnimationFrame(step); return el;
}
/** Niveau nouveau raté ou quitté après un coup : une vie en moins, série et montée cassées. */
function fail(n, g) { S.streak = 0; S.tried = n; const feast = note({ n, isNew: true, won: false, ...g }); save(); loseLife(); return feast; }

/** « Presque » seulement si c'est vrai : chaque objectif restant à 80 % au moins, ou un seul élément manquant en tout. */
const almost = b => { const l = b.goals().filter(x => x.have < x.need); return l.every(x => x.have >= x.need * .8) || l.reduce((s, x) => s + x.need - x.have, 0) === 1; };
/** Chute dans la montée du week-end après une défaite, ou null. */
const fallen = f => (f?.climb == null || f.won ? null : f.climb ? `Tu redescends à la marche ${f.climb}.` : 'Tu repars du bas de la montée.');
/** Laisse le navigateur afficher et répondre au doigt entre deux morceaux de travail. */
const pause = () => new Promise(r => setTimeout(r));
/** Attend que l'écran ait montré l'état actuel ; page cachée : pas d'image affichée, on n'attend pas. */
const affichee = () => new Promise(r => { requestAnimationFrame(() => setTimeout(r)); setTimeout(r, 300); });
let launching = false; // du paiement des bonus à la fin de la partie, aucune autre partie ne peut commencer

/** chosen : bonus de départ cochés, d'abord ceux déjà payés et pas encore joués ; err : message à montrer dans la boîte. */
async function start(n, chosen = owed(), err = null) {
  if (launching || await proposerMaj() || !(await mayPlay())) return;
  const isNew = !progress()[n];
  if (isNew && !lives() && !(await livesBox(true))) return go('map');
  const L = LEVELS[n - 1], news = freshLesson(n, L, reached()), lessons = lessonsFor(n, L);
  const ch = chapterOf(n), place = sceneOf(ch);
  if (NOMS[n] && n % PER === 1 && isNew && !err) await modal(CHAPTERS[ch], h('.stack.chap', {}, h('p.badge', {}, `Chapitre ${ch + 1}`), h('.vedette', {}, ico(image('aura'), 'aura'), ico(emblemOf(place), 'embleme')), podiums(duoOf(ch).map(k => [blockIcon(k, place), BLOCKS[k]]), '.blocs')), [{ label: 'En route !', value: true }], { chapitre: ch, enseigne: 'rose', cadre: 'miel', classe: 'royale' });
  if (news) await showLesson(news, true);
  const board = new Board(L, 1), goals = board.goals(), hard = hardOf(n), tier = tierOf(n), tool = isNew ? toolOf(n) : null;
  const shop = () => { $('#modal').close(); go('shop'); };
  const fiche = h('.stack.before', {}, err ? h('p.error', { role: 'alert' }, err) : null,
    hard ? h('p.badge.piquant.b' + hard, {}, hard < 3 ? ico(image('piment')) : null, hard === 3 ? NOMS[n] ? 'Gardien' : 'Gardien : ' + BOSSES[tier - 1] : HARD[hard], isNew ? h('span', {}, ico(image('piece')), '+' + bonusOf(n)) : null, hard < 3 ? ico(image('piment'), 'droite') : null) : null,
    NOMS[n] ? h('p.nom', {}, NOMS[n]) : null, CONTES[n] ? h('p.conte', {}, raw(CONTES[n][+(lang === 'en')])) : null,
    h('.buts', {}, podiums(goals.map(g => [g.k === 'boss' ? boss(tier) : goalIcon(g.k, place), nf(g.need), goalText(g)])), h('p.nmoves.cap', {}, L.moves + ' coups')),
    boostRow(n, chosen, shop), isNew && (S.streak || n > 5) ? seriesRow(S.streak ?? 0) : null,
    tool ? h('p.streak.plaque', {}, itemPic(tool), `À gagner : ${TOOLS[tool][2]}`) : null, isNew ? null : h('p.record.plaque', {}, ico(image('coupe')), 'Record : ' + nf(progress()[n].score)));
  await pause(); // la page répond au doigt entre la préparation et l'ouverture
  const ok = await modal('Niveau ' + n, fiche, [lessons.length && { label: 'Revoir l\'explication', value: 'help', kind: 'ghost' }, { label: 'Jouer', value: true }].filter(Boolean), { chapitre: ch, classe: 'royale avant' });
  if (ok === 'help') { for (const k of lessons) await showLesson(k); return start(n, chosen); }
  if (!ok || launching) return;
  // Les bonus sortent du stock avant la partie et ne sont consommés qu'au premier coup ; rien ne se lance si aucun n'a pu servir.
  const used = []; let refused = null, view, stats, r;
  const played = () => L.moves + view.b.bought - view.b.moves;
  launching = true;
  try {
    await waiting(chosen.some(k => !owed().includes(k)), async () => { for (const k of chosen) try { if (!owed().includes(k)) await spend(k); used.push(k); } catch (e) { refused = e.message; } });
    if (refused && used.length) toast(refused);
    if (!refused || used.length) {
      S.playing = { n, moved: false, isNew }; save();
      // Partie fermée en cours de route : la vie sera perdue à la réouverture, sauf si le niveau est déjà gagné.
      const watch = setInterval(() => { const m = !!view && !view.b.won() && played() > 0; if (S.playing && m !== S.playing.moved) { S.playing.moved = m; save(); } }, 500);
      r = await playGame({
        level: { ...L, start: startWith(S.streak ?? 0, used) }, stars: L.stars, tier, scene: place, title: 'Niveau ' + n, boosters: true,
        quitText: () => (played() ? h('p', {}, h('span.phrase', {}, isNew && lives() !== Infinity ? 'Tu perds une vie.' : 'Ta progression dans ce niveau sera perdue.'), used.length ? h('span.phrase', {}, 'Tes bonus de départ seront perdus.') : null) : 'Tu n\'as pas encore joué : tu ne perds rien.'),
        onstart: g => (view = g), onend: s => (stats = s), onmove: () => useOwed(used),
        lose: async g => {
          for (;;) {
            const item = MORE[g.b.bought / 5]; if (!item || !canPay(item)) return false;
            const v = await modal(g.b.boom ? 'Le pétard a explosé !' : 'Plus de coups !', h('.stack.after', {}, h('p.dit', {}, g.b.boom ? 'Continue : 5 coups et des mèches plus longues.' : almost(g.b) ? 'Tu y étais presque.' : 'Il te restait à faire :'), missing(g, n), h('p.purse.plaque', {}, ico(image('piece')), `Tu as ${nf(player().coins)} pièces.`)),
              [{ label: 'Abandonner', value: false, kind: 'ghost' }, { label: unsure('spend', item) ? 'Reprendre mon achat' : `+5 coups (${COST[item]} pièces)`, value: true }], { locked: true, chapitre: ch, enseigne: 'rouge', cadre: 'bleu', classe: 'royale' });
            if (!v) return false;
            if (await guard(null, () => waiting(true, async () => { await spend(item); return true; }))) return true;
            await new Promise(r => setTimeout(r, 1500));
          }
        },
      });
      clearInterval(watch); delete S.playing; dropMoves();
    }
  } finally { launching = false; }
  if (!view) return start(n, owed(), refused);
  const game = { moved: stats?.moved ?? played(), crates: stats?.crates ?? 0, made: stats?.made ?? {}, collected: stats?.collected ?? [] }, lost = isNew && !r?.won && game.moved > 0, endless = lives() === Infinity;
  const feast = lost ? fail(n, game) : r?.won ? null : note({ n, isNew, won: false, ...game });
  if (!r) { go('map'); const say = [lost && !endless ? 'Tu perds une vie.' : null, fallen(feast)].filter(Boolean); if (say.length) toast(say.join(' ')); return; }
  if (!r.won) {
    go('map');
    const again = await modal('Raté…', h('.stack.after', {}, h('p.dit', {}, h('span.phrase', {}, view.b.boom ? 'Le pétard a explosé !' : 'Tu n\'as plus de coups.'), h('span.phrase', {}, 'Tu en étais là :')), missing(view, n), lost && !endless ? h('.lostlife', {}, hearts(lives()), h('p', {}, 'Tu perds une vie.')) : null, fallen(feast) ? h('p.dit', {}, fallen(feast)) : null, gains(feast)), [{ label: 'Carte', value: false, kind: 'ghost' }, { label: 'Réessayer', value: true }], { chapitre: ch, enseigne: 'bleu', cadre: 'violet', classe: 'royale' });
    return again ? start(n) : announce();
  }
  r.score = Math.min(r.score, 400000); // plafond du serveur : une partie exceptionnelle doit rester acquise
  const st = starsFor(n, r.score), before = progress()[n]?.stars ?? 0, coins = STAR * Math.max(0, st - before) + (isNew ? bonusOf(n) : 0);
  if (isNew) S.streak = (S.streak ?? 0) + 1; // rejouer un niveau gagné ne change pas la série
  const party = note({ n, isNew, won: true, first: isNew && S.tried !== n, ...game });
  await finishLevel(n, r.score); go('map'); await affichee(); // la carte, puis la fenêtre : pas les deux d'un bloc
  for (let k = 0; k < st; k++) play('star', k);
  const next = n < LEVELS.length;
  const v = await modal(st === 3 ? 'Parfait !' : 'Bravo !', h('.result', {}, h('.podium-stars', {}, ico(image('aura'), 'aura'), h('.stars3', {}, [1, 2, 3].map(s => ico(image('etoile', s <= st)))), ico(image('mascotte', 'joie'), 'fier')), h('p.bigscore', {}, nf(r.score)),
    hard === 3 && isNew ? h('p.souv.plaque', {}, ico(place ? emblemOf(place) : candy(ch % 5, null, true)), h('b', {}, `Chapitre ${ch + 1} terminé !`)) : null, st < 3 ? h('p.small', {}, `${st + 1} étoiles à ${nf(LEVELS[n - 1].stars[st - 1])} points`) : null, gains(party, coins, tool), next ? null : h('p', {}, 'Tu as terminé toute l\'aventure !')),
    [{ label: 'Carte', value: false, kind: 'ghost' }, next && { label: 'Niveau suivant', value: true }].filter(Boolean), { chapitre: ch, enseigne: 'miel', cadre: 'rose', classe: 'royale victoire' });
  if (v) start(n + 1); else announce();
}
/** Écran de fin : pièces, outil et fruits gagnés sur leur socle, puis les missions qui ont avancé. */
function gains(feast, coins = 0, tool = null) {
  const win = [coins ? h('span.win', { role: 'img', 'aria-label': `+${coins} pièces` }, ico(image('piece')), countUp(coins)) : null, tool ? h('span.win', { role: 'img', 'aria-label': `Tu gagnes ${TOOLS[tool][2]} !` }, itemPic(tool), h('b', {}, '+1')) : null,
    feast?.fruits ? h('span.win', { role: 'img', 'aria-label': `+${feast.fruits} dans le panier` }, ico(FRUIT), h('b', {}, '+' + feast.fruits)) : null,
    feast?.won && feast.climb != null ? h('span.win', {}, ico(FEASTS.montee.art), h('b', {}, `Marche ${feast.climb}`)) : null].filter(Boolean);
  return [win.length ? h('.wins', {}, win) : null, feast?.missions.length ? h('.jetons', {}, feast.missions.map(([m, have]) => missionToken(m, have))) : null];
}

/** Le démarrage, en morceaux : d'abord la carte, puis ce qui peut attendre. */
async function demarrer() {
  // Ce qui touche à la sauvegarde se fait tout de suite, avant la fin du chargement de la page
  { // partie fermée en plein jeu la dernière fois
    const g = S.playing; delete S.playing; dropMoves();
    if (g?.moved && g.isNew && !progress()[g.n]) { const say = [lives() !== Infinity ? 'Partie interrompue : tu perds une vie.' : null, fallen(fail(g.n, { moved: 1 }))].filter(Boolean); if (say.length) { S.avis = say.join(' '); save(); } }
    // Gardé jusqu'à l'affichage : une mise à jour peut recharger le jeu avant. Après elle, « Jeu mis à jour » passe d'abord.
    if (S.avis) { let maj = false; try { maj = !!sessionStorage.maj; } catch { /* rien */ } accueilParti.then(() => setTimeout(() => { toast(S.avis); delete S.avis; save(); }, maj ? 3500 : 300)); }
  }
  lives(); onChange(header);
  await pause(); installPieces(); await pause(); poserRoyaume(); poserCarte(); await pause();
  go('map'); await affichee();
  let avant = JSON.stringify(progress());
  const suivre = () => { const p = JSON.stringify(progress()); if (online() && tab === 'map' && $('#game').hidden && !$('#modal').open && p !== avant) { avant = p; go('map'); } }, envoi = sync();
  const google = finishGoogle(), lance = google.catch(() => {}).then(bootOk); // dès que le jeu tourne : fermer l'APK pendant le logo ne doit pas ramener l'ancienne version
  quitterAccueil(preparer(envoi.then(suivre, () => {})), majAuDemarrage(lance, google.then(Boolean, () => true)).catch(() => {})); envoi.then(() => accueilParti).then(() => { suivre(); if (online()) setTimeout(prevoir, 1500); });
  google.finally(() => accueilParti).then(m => { if (m) { go('me'); m === 'created' ? rename(() => go('me'), true) : toast(m); } }, e => toast(e.message)).then(() => { started = true; return apresDemarrage(); }).then(pause).then(announce);
}
/** Derrière l'écran de démarrage : données du serveur, images, puis chaque page et chaque fenêtre de la carte ouvertes une première fois. Rien ne se charge plus ensuite. */
async function preparer(envoi) {
  const la = () => !!document.querySelector('#accueil:not(.fini)') && $('#game').hidden, serveur = Promise.all([envoi, prevoir()]), d = $('#modal');
  preparerPartie(); await Promise.race([chauffer(), new Promise(r => setTimeout(r, 2500))]); if (!la()) return;
  const v = $('#view').getBoundingClientRect(), scene = h('.repet', { inert: true, style: `left:${v.left}px;top:${v.top}px;width:${v.width}px;height:${v.height}px` }), rien = () => {}; document.body.append(scene);
  const essai = async f => { try { f(); } catch { /* la vraie ouverture dira l'erreur */ } await affichee(); };
  for (const f of [shopView, profileView, settingsView]) if (la()) await essai(() => f(scene, rien, rien, rien));
  if (reached() >= FEAST_FROM || giftReady()) for (const f of [...Object.keys(FEASTS).map(k => () => openFeast(k)), giftReady() && calendarBox, lives() !== Infinity && (() => livesBox()), album]) {
    if (!f || d.open || !la()) continue;
    let fen; await essai(() => { f(); fen = d.querySelector('.fen'); }); if (d.open && fen?.isConnected) d.oncancel?.({ preventDefault() {} }); // seulement la sienne
  }
  scene.remove(); await serveur; if (!la()) return; document.body.append(scene); // la guilde et la coupe, avec leur vrai contenu
  for (const f of [rankView, (!S.token || S.me?.guild) && guildView]) if (f && la()) await essai(() => f(scene, rien));
  if (tab !== 'guild') stopGuild(); scene.remove();
}
/** Les images des autres onglets et de la fenêtre du niveau en cours, ouvertes d'avance quand rien ne presse. */
function chauffer() {
  if (!$('#game').hidden) return; // une partie est déjà lancée : ne pas la gêner
  const L = LEVELS[reached() - 1], place = sceneOf(chapterOf(reached())), boite = document.createElement('template'), style = document.documentElement.style;
  boite.innerHTML = new Board(L, 1).goals().map(g => (g.k === 'boss' ? '' : goalIcon(g.k, place))).join('');
  return tiedir([...boite.content.querySelectorAll('img')].map(i => i.src).concat(
    ['marteau', 'melange', 'musique', 'son', 'vibration', 'ampoule', 'cloche', 'sauver', 'langue', 'aide', 'assistance', 'inviter', 'parental'].map(k => adresse(k)), adresse('tresor', 3), Object.keys(TOOLS).map((_, i) => adresse('vitrine', MURS[i % 4], i)),
    [...style].filter(k => k.startsWith('--o-')).map(k => /url\("([^"]+)"/.exec(style.getPropertyValue(k))?.[1]).filter(Boolean)));
}
demarrer();
addEventListener('online', sync);
const apres = f => requestAnimationFrame(() => setTimeout(f)); // l'écran d'abord, le son juste après : le premier son est long à préparer
addEventListener('click', () => apres(() => music(S.opts.music)), { once: true }); // le navigateur n'autorise l'audio qu'après un premier toucher
addEventListener('click', e => { if (e.target.closest?.('.btn,.node,#nav button,.seg button')) apres(() => play('tap')); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && started) checkUpdate(true); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
