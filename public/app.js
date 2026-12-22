import { $, h, ico, nf, toast, modal, guard } from './ui.js';
import { ICON, NAMES, installPieces, goalIcon, candy } from './art.js';
import { LEVELS } from './levels.js';
import { Board } from './engine.js';
import { S, player, progress, reached, starsFor, finishLevel, onChange, sync, spend, COST, gift, giftReady, online, finishGoogle } from './api.js';
import { playGame } from './game.js';
import { play } from './sound.js';
import { checkUpdate, bootOk } from './update.js';
import { guildView, rankView, profileView, stopGuild, rename } from './social.js';

const WORLDS = [
  ['Vallée Guimauve', '#ffb3cf', '#ff8fb8'], ['Lagon Menthe', '#8fe3cf', '#5fcdb4'], ['Dunes Caramel', '#ffc56b', '#f5a53c'],
  ['Forêt Pistache', '#b7dc77', '#93c44c'], ['Palais Cacao', '#c98f6b', '#a96c49'],
];
const PER = 12, STEP = 92;
const TABS = [['map', 'Aventure', ICON.map], ['guild', 'Guilde', ICON.shield], ['rank', 'Classement', ICON.cup], ['me', 'Profil', ICON.user]];
let tab = 'map', started = false;

function header() {
  const p = player();
  $('#top').replaceChildren(h('strong.logo', {}, 'Croque-Bonbons'),
    giftReady() ? h('button.giftbtn', { onclick: e => guard(e.currentTarget, async () => { await gift(); play('coin'); toast('Cadeau du jour : +50 pièces !'); }) }, ico(ICON.gift), 'Cadeau') : '',
    h('span.coins', { 'aria-label': p.coins + ' pièces' }, ico(ICON.coin), nf(p.coins)));
}
function go(t) {
  tab = t; stopGuild(); header(); if (started) checkUpdate();
  $('#nav').replaceChildren(...TABS.map(([k, l, i]) => h('button', { 'aria-current': k === t ? 'page' : null, onclick: () => go(k) }, ico(i), l)));
  const v = $('#view'), again = () => go(tab);
  v.scrollTop = 0;
  ({ map: mapView, guild: guildView, rank: rankView, me: profileView })[t](v, again);
}

const xAt = i => 50 + 30 * Math.sin(i * 0.95);
function mapView(root) {
  const cur = reached(), pr = progress(), H = STEP * PER;
  const worlds = WORLDS.map(([name, a, b], w) => {
    const pts = Array.from({ length: PER + 1 }, (_, k) => [xAt(w * PER + k), H - (k + 0.5) * STEP]);
    let d = `M${xAt(w * PER - 1)} ${H + STEP / 2}`, py = H + STEP / 2, px = xAt(w * PER - 1);
    for (const [x, y] of pts) { d += `C${px} ${(py + y) / 2} ${x} ${(py + y) / 2} ${x} ${y}`; px = x; py = y; }
    const got = Array.from({ length: PER }, (_, k) => pr[w * PER + k + 1]?.stars ?? 0).reduce((x, y) => x + y, 0);
    return h('section.world', { style: `--a:${a};--b:${b};height:${H}px` },
      h('div', { html: `<svg class="road" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ${H * .72}Q30 ${H * .64} 60 ${H * .7}T100 ${H * .66}V${H}H0ZM0 ${H * .3}Q40 ${H * .22} 70 ${H * .28}T100 ${H * .24}V${H * .46}Q60 ${H * .52} 0 ${H * .44}Z" fill="${b}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="22" vector-effect="non-scaling-stroke" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#d81e5b" stroke-width="22" stroke-dasharray="11 15" vector-effect="non-scaling-stroke"/></svg>` }),
      [0, 1, 2, 3, 4].map(k => { const i = w * PER + 1 + k * 2.4, x = xAt(Math.round(i)); return h('span.deco', { style: `left:${x > 50 ? 12 : 88}%;bottom:${(Math.round(i) - w * PER + .3) * STEP}px;--t:${(k * 47) % 40 - 20}deg`, html: k % 2 ? candy((w + k) % 6, 'w') : lolly(w + k) }); }),
      h('h2', {}, name, h('span', {}, ico(ICON.star), `${got} / ${PER * 3}`)),
      Array.from({ length: PER }, (_, k) => {
        const n = w * PER + k + 1, st = pr[n]?.stars ?? 0, open = n <= cur;
        return h('button.node' + (n === cur ? '.now' : open ? '' : '.shut'), { style: `left:${xAt(n - 1)}%;bottom:${(k + 0.5) * STEP}px`, disabled: !open, 'aria-label': `Niveau ${n}${open ? `, ${st} étoile${st > 1 ? 's' : ''}` : ', verrouillé'}`, onclick: () => start(n) },
          open ? h('b', {}, n) : ico(ICON.lock), st ? h('span.st', {}, [1, 2, 3].map(s => ico(s <= st ? ICON.star : ICON.starOff))) : null);
      }));
  });
  root.replaceChildren(h('.map', {}, worlds.reverse()));
  root.querySelector('.now')?.scrollIntoView({ block: 'center' });
}
const lolly = c => { const col = ['#ef2b4f', '#2b9cf0', '#a245e0', '#2fbf5b', '#ff8a1e'][c % 5];
  return `<svg viewBox="0 0 100 170"><rect x="46" y="70" width="8" height="98" rx="4" fill="#fff"/><circle cx="50" cy="46" r="42" fill="${col}"/><path d="M50 46c0-10 16-8 14 4S42 66 34 52 44 22 62 26 86 52 74 68" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></svg>`; };

const ORDERS = { sr: ['bonbon rayé', 'bonbons rayés'], sw: ['bonbon emballé', 'bonbons emballés'], sf: ['bonbon-hélice', 'bonbons-hélices'], sb: ['bombe', 'bombes'] };
const goalText = g => ORDERS[g.k] ? `Crée ${g.need} ${ORDERS[g.k][+(g.need > 1)]}` : g.k === 'choco' ? 'Élimine tout le chocolat' : /^c\d$/.test(g.k) ? `Récolte ${g.need} bonbons ${NAMES[+g.k[1]]}` : g.k === 'jelly' ? 'Efface toute la gelée' : g.k === 'crates' ? `Casse les ${g.need} caramels` : g.need > 1 ? `Fais descendre ${g.need} cerises` : 'Fais descendre la cerise';
const TIPS = { 1: 'Glisse un bonbon vers son voisin pour en aligner 3.', 2: 'Aligne 4 bonbons pour créer un rayé qui vide toute une ligne.', 3: 'Un L ou un T donne un bonbon emballé, qui explose autour de lui.', 4: 'La gelée rose disparaît quand tu détruis le bonbon posé dessus.', 5: '5 alignés donnent une bombe : échange-la avec une couleur pour tout retirer.', 6: 'Échange deux bonbons spéciaux entre eux pour un effet géant.', 7: 'Les caramels se cassent quand tu fais un alignement juste à côté.', 8: 'Forme un carré de 4 : le bonbon-hélice s\'envole vers la case la plus utile. Échange-le avec un rayé ou un emballé pour qu\'il l\'emporte !', 13: 'Casse le chocolat en faisant un alignement à côté. Si tu n\'en casses pas pendant un coup, il s\'étend !', 10: 'Vide les cases sous la cerise pour la faire tomber tout en bas.' };

async function start(n) {
  const L = LEVELS[n - 1];
  const goals = new Board(L, 1).goals();
  const ok = await modal('Niveau ' + n, h('.stack', {}, h('ul.goallist', {}, goals.map(g => h('li', {}, ico(goalIcon(g.k)), goalText(g)))), h('p.center', {}, h('b', {}, L.moves + ' coups')), TIPS[n] ? h('p.tip', {}, TIPS[n]) : null, progress()[n] ? h('p.small', {}, 'Record : ' + nf(progress()[n].score)) : null), [{ label: 'Jouer', value: true }]);
  if (!ok) return;
  const r = await playGame({
    level: L, stars: L.stars, title: 'Niveau ' + n, boosters: true,
    lose: async () => {
      for (;;) {
        const v = await modal('Plus de coups !', h('.stack', {}, h('ul.goallist', {}, h('li', {}, 'Tu y étais presque.')), h('p.small', {}, `Tu as ${nf(player().coins)} pièces.`)),
          [{ label: 'Abandonner', value: false, kind: 'ghost' }, { label: `+5 coups (${COST.moves} pièces)`, value: true }], { locked: true });
        if (!v) return false;
        if (await guard(null, async () => { await spend('moves'); return true; })) return true;
        await new Promise(r => setTimeout(r, 1500));
      }
    },
  });
  if (!r) return go('map');
  if (!r.won) { go('map'); if (await modal('Raté…', h('p.center', {}, 'Ce niveau t\'a résisté. Une autre disposition t\'attend.'), [{ label: 'Carte', value: false, kind: 'ghost' }, { label: 'Réessayer', value: true }])) start(n); return; }
  const st = starsFor(n, r.score), before = progress()[n]?.stars ?? 0;
  await finishLevel(n, r.score); go('map');
  for (let k = 0; k < st; k++) play('star', k);
  const next = n < LEVELS.length;
  const v = await modal(st === 3 ? 'Parfait !' : 'Bravo !', h('.result', {}, h('.stars3', {}, [1, 2, 3].map(s => ico(s <= st ? ICON.star : ICON.starOff))), h('p.bigscore', {}, nf(r.score)),
    st > before ? h('p.coins', {}, ico(ICON.coin), '+' + 20 * (st - before)) : null, st < 3 ? h('p.small', {}, `${st + 1} étoiles à ${nf(LEVELS[n - 1].stars[st - 1])} points`) : null, next ? null : h('p', {}, 'Tu as terminé toute l\'aventure !')),
    [{ label: 'Carte', value: false, kind: 'ghost' }, next && { label: 'Niveau suivant', value: true }].filter(Boolean));
  if (v) start(n + 1);
}

installPieces();
onChange(header);
go('map');
sync().then(() => { if (online() && tab === 'map' && $('#game').hidden && !$('#modal').open) go('map'); });
addEventListener('online', sync);
addEventListener('click', e => { if (e.target.closest?.('.btn,.node,#nav button,.seg button')) play('tap'); });
finishGoogle().then(m => { if (m) { go('me'); m === 'created' ? rename(() => go('me'), true) : toast(m); } }, e => toast(e.message)).then(() => { started = true; bootOk(); checkUpdate(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && started) checkUpdate(); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
