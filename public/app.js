import { $, h, ico, nf, toast, modal, guard } from './ui.js';
import { ICON, NAMES, installPieces, goalIcon, candy, boss, BOSSES, emblemOf } from './art.js';
import { LEVELS } from './levels.js';
import { Board } from './engine.js';
import { freshLesson, lessonsFor, showLesson } from './tuto.js';
import { NOMS } from './noms.js';
import { CONTES } from './habits.js';
import { raw, lang } from './i18n.js';
import { sceneOf, duoOf, BLOCKS, NEW_FROM, PER, CHAPTERS, HARD, hardOf, colorsOf, chapterOf, bonusOf, toolOf } from './world.js';
import { S, save, player, progress, reached, starsFor, finishLevel, onChange, sync, spend, buy, stock, COST, gift, giftReady, online, finishGoogle } from './api.js';
import { playGame } from './game.js';
import { play } from './sound.js';
import { checkUpdate, bootOk } from './update.js';
import { guildView, rankView, profileView, stopGuild, rename } from './social.js';
import { settingsView, mayPlay } from './settings.js';
import { music } from './sound.js';

const STEP = 92;
const TABS = [['map', 'Aventure', ICON.map], ['shop', 'Boutique', ICON.shop], ['guild', 'Guilde', ICON.shield], ['rank', 'Classement', ICON.cup], ['me', 'Profil', ICON.user], ['set', 'Paramètres', ICON.gear]];
let tab = 'map', started = false;

function header() {
  const p = player();
  $('#top').replaceChildren(h('strong.logo', {}, 'Croque-Bonbons'),
    giftReady() ? h('button.giftbtn', { onclick: e => guard(e.currentTarget, async () => { await gift(); play('coin'); toast('Cadeau du jour : +50 pièces !'); }) }, ico(ICON.gift), 'Cadeau') : '',
    h('span.coins', { 'aria-label': p.coins + ' pièces' }, ico(ICON.coin), nf(p.coins)));
}
function go(t) {
  tab = t; $('#view').onscroll = null; watcher?.disconnect(); stopGuild(); header(); if (started) checkUpdate();
  $('#nav').replaceChildren(...TABS.map(([k, l, i]) => h('button', { 'aria-current': k === t ? 'page' : null, onclick: () => go(k) }, ico(i), l)));
  const v = $('#view'), again = () => go(tab);
  v.scrollTop = 0;
  ({ map: mapView, shop: shopView, guild: guildView, rank: rankView, me: profileView, set: settingsView })[t](v, again, go);
}

const TOOLS = {
  hammer: ['Marteau', 'Écrase la case de ton choix, sans utiliser de coup.', 'un marteau'],
  shuffle: ['Mélange', 'Redistribue tous les bonbons du plateau, sans utiliser de coup.', 'un mélange'],
};
function shopView(root, again) {
  const p = player(), next = k => { let n = reached(); while (toolOf(n) !== k || progress()[n]) if (++n > LEVELS.length) return null; return n; };
  root.replaceChildren(h('.page.shop', {}, h('h1', {}, 'Boutique'), ...Object.entries(TOOLS).map(([k, [name, text]]) => {
    const n = next(k), miss = COST[k] - p.coins;
    return h('section.card.item', {}, h('span.pic', {}, ico(ICON[k])), h('div', {}, h('h2', {}, name), h('p.own', {}, `Tu en as ${stock(k)}`)),
      h('button.btn', { disabled: miss > 0, 'aria-label': `Acheter ${TOOLS[k][2]} pour ${COST[k]} pièces`, onclick: e => guard(e.currentTarget, async () => { await buy(k); play('coin'); toast(`${name} ajouté à ton stock !`); if (tab === 'shop') again(); }) }, ico(ICON.coin), nf(COST[k])),
      h('p.wide', {}, text), h('p.wide.free', {}, miss > 0 ? `Il te manque ${nf(miss)} pièces. ` : '', n ? `Offert en réussissant le niveau ${n}.` : ''));
  })));
}

const xAt = i => 50 + 30 * Math.sin(i * 0.95);
let watcher;
function mapView(root) {
  const cur = reached(), pr = progress(), H = STEP * PER, here = chapterOf(cur), total = CHAPTERS.length;
  /** Contenu d'un chapitre : construit seulement quand il approche de l'écran (2000 niveaux au total). */
  const fill = (el, w) => {
    const pts = Array.from({ length: PER + 1 }, (_, k) => [xAt(w * PER + k), H - (k + 0.5) * STEP]), b = colorsOf(w)[1];
    let d = `M${xAt(w * PER - 1)} ${H + STEP / 2}`, py = H + STEP / 2, px = xAt(w * PER - 1);
    for (const [x, y] of pts) { d += `C${px} ${(py + y) / 2} ${x} ${(py + y) / 2} ${x} ${y}`; px = x; py = y; }
    const hills = Array.from({ length: 4 }, (_, k) => { const y = H * (0.02 + k * 0.25); return `M0 ${y + 90}Q30 ${y} 60 ${y + 70}T100 ${y + 40}V${y + 250}Q60 ${y + 330} 0 ${y + 230}Z`; }).join('');
    const got = Array.from({ length: PER }, (_, k) => pr[w * PER + k + 1]?.stars ?? 0).reduce((x, y) => x + y, 0);
    el.replaceChildren(
      h('div', { html: `<svg class="road" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${hills}" fill="${b}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="22" vector-effect="non-scaling-stroke" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#d81e5b" stroke-width="22" stroke-dasharray="11 15" vector-effect="non-scaling-stroke"/></svg>` }),
      ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const i = w * PER + 1 + k * 2.4, x = xAt(Math.round(i)); return h('span.deco', { style: `left:${x > 50 ? 12 : 88}%;bottom:${(Math.round(i) - w * PER + .3) * STEP}px;--t:${(k * 47) % 40 - 20}deg`, html: k % 2 ? sceneOf(w) ? emblemOf(sceneOf(w)) : candy((w + k) % 6, 'whvf'[w % 4]) : lolly(w + k) }); }),
      h('h2', {}, h('small', {}, w + 1), CHAPTERS[w], h('span', {}, ico(ICON.star), `${got} / ${PER * 3}`), NOMS[w * PER + 1] ? h('span.duo', {}, duoOf(w).map(k => blockIcon(k, sceneOf(w)))) : ''),
      ...Array.from({ length: PER }, (_, k) => {
        const n = w * PER + k + 1, st = pr[n]?.stars ?? 0, open = n <= cur, hard = hardOf(n);
        return h('button.node' + (hard ? '.h' + hard : '') + (n === cur ? '.now' : open ? '' : '.shut'), { style: `left:${xAt(n - 1)}%;bottom:${(k + 0.5) * STEP}px`, disabled: !open, 'aria-label': `Niveau ${n}${hard ? ', ' + HARD[hard] : ''}${open ? `, ${st} étoile${st > 1 ? 's' : ''}` : ', verrouillé'}`, onclick: () => start(n) },
          hard === 3 ? ico(boss(tierOf(n)), 'guardian') : null, open ? h('b', {}, n) : hard === 3 ? null : ico(ICON.lock), st ? h('span.st', {}, [1, 2, 3].map(s => ico(s <= st ? ICON.star : ICON.starOff))) : null);
      }));
  };
  const worlds = CHAPTERS.map((_, w) => { const [a, b] = colorsOf(w), el = h('section.world', { style: `--a:${a};--b:${b};height:${H}px` }); el.w = w; return el; });
  root.replaceChildren(h('.map', {}, [...worlds].reverse()));
  watcher?.disconnect();
  watcher = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { if (!e.target.firstChild) fill(e.target, e.target.w); } else e.target.replaceChildren(); }), { root, rootMargin: '900px 0px' });
  fill(worlds[here], here);
  root.querySelector('.now')?.scrollIntoView({ block: 'center' });
  worlds.forEach(w => watcher.observe(w));
  // Revenir vite au niveau en cours après avoir exploré la carte
  const back = h('button.backto', { hidden: true, 'aria-label': 'Revenir au niveau en cours', onclick: () => { root.scrollTop = (total - here - 1) * H + H - (((cur - 1) % PER) + 0.5) * STEP - root.clientHeight / 2; } }, ico(ICON.map), h('b', {}, cur));
  root.append(back);
  const y0 = root.scrollTop; root.onscroll = () => { back.hidden = Math.abs(root.scrollTop - y0) < root.clientHeight; };
}
const tierOf = n => chapterOf(n) % BOSSES.length + 1;
const lolly = c => { const col = ['#ef2b4f', '#2b9cf0', '#a245e0', '#2fbf5b', '#ff8a1e'][c % 5];
  return `<svg viewBox="0 0 100 170"><rect x="46" y="70" width="8" height="98" rx="4" fill="#fff"/><circle cx="50" cy="46" r="42" fill="${col}"/><path d="M50 46c0-10 16-8 14 4S42 66 34 52 44 22 62 26 86 52 74 68" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></svg>`; };

/** Icône d'un bloc vedette. */
const blockIcon = (k, place) => k === 'cham' ? h('span.ico.piece', {}, h('i.p-0.cm.m1')) : k === 'up' ? h('span.ico.turn', { html: candy(2) }) : ico(k === 'belts' || k === 'mirror' ? ICON[{ belts: 'belt', mirror: 'mirror' }[k]] : goalIcon({ cage: 'cages' }[k] ?? k, place));
const ORDERS = { sr: ['bonbon rayé', 'bonbons rayés'], sw: ['bonbon explosif', 'bonbons explosifs'], sf: ['bonbon-hélice', 'bonbons-hélices'], sb: ['boule magique', 'boules magiques'] };
const TEXTS = { balloons: n => n > 1 ? `Fais éclater les ${n} ballons` : 'Fais éclater le ballon', bubbles: n => n > 1 ? `Éclate les ${n} bulles` : 'Éclate la bulle', chests: n => n > 1 ? `Ouvre les ${n} coffres` : 'Ouvre le coffre', rails: n => `Fais avancer le train de ${n} cases`, flies: n => `Attrape les ${n} abeilles`, giants: n => n > 1 ? `Détruis les ${n} géants` : 'Détruis le géant', treasures: n => n > 1 ? `Trouve les ${n} trésors sous la gelée` : 'Trouve le trésor sous la gelée', jam: n => `Étale la confiture sur ${n} cases`, keys: n => `Casse les ${n} clés`, vases: n => `Casse les ${n} flacons`, choco: () => 'Élimine tout le chocolat', eggs: n => `Casse les ${n} œufs surprise`, cages: n => `Libère les ${n} bonbons du sucre filé`, timers: n => n > 1 ? `Désamorce les ${n} pétards` : 'Désamorce le pétard', boss: n => `Retire les ${n} cœurs du gardien` };
const goalText = g => ORDERS[g.k] ? `Crée ${g.need} ${ORDERS[g.k][+(g.need > 1)]}` : TEXTS[g.k] ? TEXTS[g.k](g.need) : /^c\d$/.test(g.k) ? `Récolte ${g.need} bonbons ${NAMES[+g.k[1]]}` : g.k === 'jelly' ? 'Efface toute la gelée' : g.k === 'crates' ? `Casse les ${g.need} caramels` : g.need > 1 ? `Fais descendre ${g.need} cerises` : 'Fais descendre la cerise';

async function start(n) {
  if (!(await mayPlay())) return;
  const L = LEVELS[n - 1], news = freshLesson(n, L, reached()), lessons = lessonsFor(n, L);
  const ch = chapterOf(n), place = sceneOf(ch);
  if (NOMS[n] && n % PER === 1 && !progress()[n]) await modal(CHAPTERS[ch], h('.stack.chap', { style: `--a:${colorsOf(ch)[0]};--b:${colorsOf(ch)[1]}` }, h('.crest', {}, ico(emblemOf(place))), h('p.center', {}, `Chapitre ${ch + 1}`), h('ul.goallist', {}, duoOf(ch).map(k => h('li', {}, blockIcon(k, place), BLOCKS[k])))), [{ label: 'En route !', value: true }]);
  if (news) await showLesson(news, true);
  const goals = new Board(L, 1).goals(), hard = hardOf(n), tier = tierOf(n), streak = Math.min(3, S.streak ?? 0);
  const ok = await modal('Niveau ' + n, h('.stack', {}, NOMS[n] ? h('p.nom', {}, NOMS[n]) : null, CONTES[n] ? h('p.conte', {}, raw(CONTES[n][+(lang === 'en')])) : null, hard ? h('p.badge.b' + hard, {}, hard === 3 ? NOMS[n] ? 'Gardien' : 'Gardien : ' + BOSSES[tier - 1] : HARD[hard], progress()[n] ? null : h('span', {}, ico(ICON.coin), '+' + bonusOf(n))) : null, h('ul.goallist', {}, goals.map(g => h('li', {}, ico(g.k === 'boss' ? boss(tier) : goalIcon(g.k, sceneOf(chapterOf(n)))), goalText(g)))), h('p.center', {}, h('b', {}, L.moves + ' coups'), h('br'), h('span.small', {}, `Chaque coup économisé : +${nf(new Board(L, 1).movePoints())} points`)), streak ? h('p.streak', {}, ico(ICON.gift), `Série de ${S.streak} victoire${S.streak > 1 ? 's' : ''} : ${streak} bonbon${streak > 1 ? 's' : ''} spécia${streak > 1 ? 'ux offerts' : 'l offert'}`) : null, toolOf(n) && !progress()[n] ? h('p.streak', {}, ico(ICON[toolOf(n)]), `À gagner : ${TOOLS[toolOf(n)][2]}`) : null, progress()[n] ? h('p.small', {}, 'Record : ' + nf(progress()[n].score)) : null), [lessons.length && { label: 'Revoir l\'explication', value: 'help', kind: 'ghost' }, { label: 'Jouer', value: true }].filter(Boolean));
  if (ok === 'help') { for (const k of lessons) await showLesson(k); return start(n); }
  if (!ok) return;
  const r = await playGame({
    level: { ...L, gift: streak }, stars: L.stars, tier, scene: sceneOf(chapterOf(n)), title: 'Niveau ' + n, boosters: true,
    lose: async g => {
      for (;;) {
        const v = await modal(g.b.boom ? 'Le pétard a explosé !' : 'Plus de coups !', h('.stack', {}, h('ul.goallist', {}, h('li', {}, g.b.boom ? 'Continue : 5 coups et des mèches plus longues.' : 'Tu y étais presque.')), h('p.small', {}, `Tu as ${nf(player().coins)} pièces.`)),
          [{ label: 'Abandonner', value: false, kind: 'ghost' }, { label: `+5 coups (${COST.moves} pièces)`, value: true }], { locked: true });
        if (!v) return false;
        if (await guard(null, async () => { await spend('moves'); return true; })) return true;
        await new Promise(r => setTimeout(r, 1500));
      }
    },
  });
  S.streak = r?.won ? (S.streak ?? 0) + 1 : 0; save(); // quitter la partie casse aussi la série
  if (!r) return go('map');
  if (!r.won) { go('map'); if (await modal('Raté…', h('p.center', {}, 'Ce niveau t\'a résisté. Une autre disposition t\'attend.'), [{ label: 'Carte', value: false, kind: 'ghost' }, { label: 'Réessayer', value: true }])) start(n); return; }
  r.score = Math.min(r.score, 400000); // plafond du serveur : une partie exceptionnelle doit rester acquise
  const st = starsFor(n, r.score), before = progress()[n]?.stars ?? 0, bonus = progress()[n] ? 0 : bonusOf(n), won = progress()[n] ? null : toolOf(n);
  await finishLevel(n, r.score); go('map');
  for (let k = 0; k < st; k++) play('star', k);
  const next = n < LEVELS.length;
  const v = await modal(st === 3 ? 'Parfait !' : 'Bravo !', h('.result', {}, h('.stars3', {}, [1, 2, 3].map(s => ico(s <= st ? ICON.star : ICON.starOff))), h('p.bigscore', {}, nf(r.score)),
    hard === 3 && bonus ? h('p', {}, h('b', {}, `Chapitre ${chapterOf(n) + 1} terminé !`)) : null, st > before || bonus ? h('p.coins', {}, ico(ICON.coin), '+' + (20 * Math.max(0, st - before) + bonus)) : null, won ? h('p.streak', {}, ico(ICON[won]), `Tu gagnes ${TOOLS[won][2]} !`) : null, st < 3 ? h('p.small', {}, `${st + 1} étoiles à ${nf(LEVELS[n - 1].stars[st - 1])} points`) : null, next ? null : h('p', {}, 'Tu as terminé toute l\'aventure !')),
    [{ label: 'Carte', value: false, kind: 'ghost' }, next && { label: 'Niveau suivant', value: true }].filter(Boolean));
  if (v) start(n + 1);
}

installPieces();
onChange(header);
go('map');
sync().then(() => { if (online() && tab === 'map' && $('#game').hidden && !$('#modal').open) go('map'); });
addEventListener('online', sync);
addEventListener('click', () => music(S.opts.music), { once: true }); // le navigateur n'autorise l'audio qu'après un premier toucher
addEventListener('click', e => { if (e.target.closest?.('.btn,.node,#nav button,.seg button')) play('tap'); });
finishGoogle().then(m => { if (m) { go('me'); m === 'created' ? rename(() => go('me'), true) : toast(m); } }, e => toast(e.message)).then(() => { started = true; bootOk(); checkUpdate(true); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && started) checkUpdate(true); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
