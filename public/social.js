import { $, h, ico, nf, toast, modal, confirmBox, guard } from './ui.js';
import { ICON, candy, emblem, boss, BOSSES } from './art.js';
import { S, save, solo, call, callMe, signIn, signOut, forget, hasGoogle, googleReady, startGoogle, player, progress, NetError } from './api.js';
import { ARENA } from './engine.js';
import { playGame } from './game.js';
import { version, askUpdate } from './update.js';
import { tr, raw, locale } from './i18n.js';
import { chatHidden, mayPlay } from './settings.js';

const face = n => ico(candy(n, null, true), 'face');
const field = (label, props) => h('label.field', {}, h('span', {}, label), h('input', props));
const empty = (title, text, ...more) => h('.empty', {}, h('h2', {}, title), h('p', {}, text), more);
const seg = (items, cur, pick) => h('.seg', { role: 'tablist' }, items.map(([k, l, n]) => h('button', { role: 'tab', 'aria-selected': String(k === cur), onclick: () => pick(k) }, l, n ? h('i', {}, n) : null)));

// ---------- Compte ----------
const G_LOGO = '<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.700 1.200 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M47 24.600c0-1.600-.2-3.100-.4-4.600H24v9h12.900c-.6 3-2.200 5.500-4.800 7.200l7.700 6C44.400 38 47 31.800 47 24.600z"/><path fill="#FBBC05" d="M10.500 28.600a14.500 14.500 0 0 1 0-9.200l-8-6.200a24 24 0 0 0 0 21.600z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>';
const googleBtn = (label, link) => h('button.google', { type: 'button', onclick: e => guard(e.currentTarget, () => startGoogle(link)) }, ico(G_LOGO), label);
const avatars = (get, set) => {
  const row = h('.pickrow', { role: 'group', 'aria-label': 'Avatar' }, [0, 1, 2, 3, 4, 5].map(n => h('button.pick', { type: 'button', 'aria-label': 'Avatar ' + (n + 1), 'aria-pressed': String(n === get()), onclick: () => { set(n); [...row.children].forEach((x, i) => x.setAttribute('aria-pressed', i === n)); } }, face(n))));
  return row;
};
/** Choix du pseudo et de l'avatar : juste après la création par Google (welcome), ou depuis le profil. */
export async function rename(rerender, welcome = false) {
  let av = S.me.avatar, name = S.me.name, err = '';
  for (;;) {
    const f = field('Pseudo', { id: 'f-nick', maxlength: 16, autocapitalize: 'none', autocomplete: 'off', value: name });
    const ok = await modal(welcome ? 'Choisis ton pseudo' : 'Mon personnage', h('.stack', {},
      welcome ? h('p', {}, 'Ton compte est créé ! C\'est le nom que verront les autres joueurs.') : null,
      avatars(() => av, n => (av = n)), f, err ? h('p.error', { role: 'alert' }, err) : null), [{ label: welcome ? 'C\'est parti' : 'Enregistrer', value: true }], { locked: welcome });
    if (!ok) return;
    name = f.querySelector('input').value.trim();
    try { await callMe('rename', { p_name: name, p_avatar: av }); toast(welcome ? 'Bienvenue ' + S.me.name + ' !' : 'Enregistré.'); return rerender(); }
    catch (e) {
      if (!S.token) { toast(e.message); return rerender(); }
      if (welcome && e instanceof NetError) return toast(e.message + ' Tu pourras changer de pseudo dans le profil.');
      err = e.message;
    }
  }
}
function authForm(rerender) {
  if (solo) return empty('Version démo', 'Cet aperçu contient l\'aventure solo. Les comptes et les guildes sont dans la version complète.');
  let create = true, avatar = 0;
  const box = h('form.card.auth');
  const draw = () => {
    const btn = h('button.btn', {}, create ? 'Créer mon compte' : 'Me connecter');
    box.replaceChildren(
      seg([[true, 'Inscription'], [false, 'Connexion']], create, k => { create = k; draw(); }),
      create ? avatars(() => avatar, n => (avatar = n)) : '',
      field('Pseudo', { id: 'f-name', name: 'username', autocomplete: 'username', required: true, maxlength: 16, minlength: 3, autocapitalize: 'none' }),
      field('Mot de passe', { id: 'f-pass', name: 'password', type: 'password', autocomplete: create ? 'new-password' : 'current-password', required: true, minlength: create ? 8 : 1, maxlength: 72 }),
      btn, h('p.small', {}, create ? 'Ta progression d\'invité sera conservée. Garde bien ton mot de passe : sans compte Google lié, il ne peut pas être récupéré.' : 'Ta progression est enregistrée sur ton compte.'));
    box.onsubmit = e => {
      e.preventDefault();
      guard(btn, async () => { await signIn(create, $('#f-name').value.trim(), $('#f-pass').value, avatar); toast('Bienvenue ' + S.me.name + ' !'); rerender(); });
    };
  };
  draw();
  const srv = h('details.card', {}, h('summary', {}, 'Serveur de jeu'), h('p.small', {}, 'À remplir seulement si tu héberges ton propre serveur.'),
    field('Adresse', { id: 'f-server', type: 'url', placeholder: 'https://…', value: S.server }),
    h('button.btn.ghost', { type: 'button', onclick: () => {
      const v = $('#f-server').value.trim();
      if (v && !/^https?:\/\/[^\s/]+/.test(v)) return toast('Adresse invalide.');
      S.server = v; save(); toast('Adresse enregistrée.');
    } }, 'Enregistrer'));
  if (!hasGoogle()) return h('div', {}, box, srv);
  const other = h('details.card', {}, h('summary', {}, 'Utiliser un pseudo et un mot de passe'), box);
  box.classList.remove('card');
  googleReady().then(ok => { if (!ok) other.open = true; });
  return h('div', {}, h('.card.stack', {}, h('h2', {}, 'Joue avec ton compte'), googleBtn('Continuer avec Google', false),
    h('p.small', {}, 'Ton compte est créé en un appui et ta progression est conservée. Ton nom Google n\'est jamais montré aux autres joueurs.')), other, srv);
}

/** Version installée et recherche de mise à jour à la demande. */
function versionBox() {
  const name = h('b', {}, 'Version…'), msg = h('p.small', { role: 'status' });
  version().then(v => { name.textContent = tr('Version ' + v.name); }).catch(() => { name.textContent = tr('Version inconnue'); });
  return h('.card.stack.version', {}, name, h('button.btn.ghost', { onclick: e => guard(e.currentTarget, async () => { msg.textContent = tr('Recherche en cours…'); msg.textContent = tr((await askUpdate()) ?? ''); }) }, 'Chercher une mise à jour'), msg);
}

export function profileView(root, rerender) {
  const p = player(), stars = Object.values(progress()).reduce((a, x) => a + x.stars, 0);
  root.replaceChildren(h('.page', {},
    h('.card.id', {}, face(p.avatar ?? 1), h('div', {}, h('h1', {}, p.name ? raw(p.name) : 'Invité'), h('p', {}, S.token ? 'Compte connecté' : 'Progression gardée sur cet appareil')),
      h('dl', {}, h('div', {}, h('dt', {}, 'Étoiles'), h('dd', {}, nf(stars))), h('div', {}, h('dt', {}, 'Niveaux'), h('dd', {}, Object.keys(progress()).length)), h('div', {}, h('dt', {}, 'Pièces'), h('dd', {}, nf(p.coins))))),
    S.pending.length ? h('p.small', {}, `${S.pending.length} résultat(s) en attente de synchronisation.`) : '',
    S.token ? h('.stack', {},
      S.me.google ? h('p.small', {}, 'Compte Google lié.') : hasGoogle() ? [googleBtn('Lier mon compte Google', true), h('p.small', {}, 'Pour retrouver ton compte même sans mot de passe.')] : null,
      h('button.btn', { onclick: () => rename(rerender) }, 'Changer mon pseudo'),
      h('button.btn.ghost', { onclick: async () => {
        if (S.pending.length && !(await confirmBox('Se déconnecter ?', 'Des résultats ne sont pas encore synchronisés et seront perdus.', 'Me déconnecter'))) return;
        await signOut(); rerender();
      } }, 'Me déconnecter'),
      h('button.link', { onclick: async () => {
        const inp = S.me.password === false ? field(`Recopie ton pseudo (${S.me.name})`, { id: 'f-del', autocomplete: 'off' }) : field('Mot de passe', { id: 'f-del', type: 'password', autocomplete: 'current-password' });
        const ok = await modal('Supprimer le compte ?', h('div', {}, h('p', {}, 'Progression, pièces, messages et place dans la guilde seront effacés définitivement.'), inp), [{ label: 'Annuler', value: false, kind: 'ghost' }, { label: 'Supprimer', value: true, kind: 'danger' }]);
        if (ok) guard(null, async () => { await call('delete_account', { p_password: inp.querySelector('input').value }); forget(); toast('Compte supprimé.'); rerender(); });
      } }, 'Supprimer mon compte')) : authForm(rerender),
    solo ? '' : versionBox(),
    solo ? '' : h('p.center', {}, h('a.link', { href: 'confidentialite.html' }, 'Règles de confidentialité'))));
}

// ---------- Classement ----------
let board = 'players';
export async function rankView(root) {
  if (!S.token) return root.replaceChildren(h('.page', {}, empty('Classement', solo ? 'Le classement est disponible dans la version complète.' : 'Connecte-toi depuis l\'onglet Profil pour te mesurer aux autres joueurs.')));
  const list = h('.list', {}, h('p.small', {}, 'Chargement…'));
  const page = h('.page', {}, h('h1', {}, 'Classement'), h('div'), list);
  root.replaceChildren(page);
  let d; try { d = await call('leaderboard'); } catch (e) { return list.replaceChildren(empty('Oups', e.message)); }
  const draw = () => {
    page.children[1].replaceChildren(seg([['players', 'Joueurs'], ['guilds', 'Guildes de la semaine']], board, k => { board = k; draw(); }));
    const rows = d[board];
    list.replaceChildren(...(rows.length ? rows.map((r, i) => h('.row' + (r.me ? '.me' : ''), {}, h('b.rank', {}, i + 1),
      board === 'players' ? face(r.avatar) : ico(emblem(r.emblem), 'face'),
      h('.grow', {}, h('strong', {}, raw(r.name)), h('span', {}, board === 'players' ? `Niveau ${r.level}${r.guild ? ' · ' + r.guild : ''}` : 'Dégâts de raid')),
      h('b', {}, nf(board === 'players' ? r.stars : r.damage), board === 'players' ? ico(ICON.star) : null)))
      : [empty('Personne pour l\'instant', board === 'players' ? 'Termine un niveau pour ouvrir le classement.' : 'La première guilde à attaquer un boss prendra la tête.')]));
  };
  draw();
}

// ---------- Guilde ----------
let tab = 'raid', timer = 0, last = '', G = null;
export const stopGuild = () => { clearInterval(timer); timer = 0; };

export function guildView(root, rerender) {
  stopGuild();
  if (!S.token) return root.replaceChildren(h('.page', {},
    h('.hero', {}, ico(boss(1), 'bossart'), h('h1', {}, 'À plusieurs, c\'est plus sucré'), h('p', {}, 'Rejoins une guilde de 30 joueurs, affrontez ensemble un boss chaque semaine et défiez-vous en duel.')), authForm(rerender)));
  if (!S.me.guild) return findGuild(root, rerender);
  const page = h('.page', {}, h('p.small', {}, 'Chargement…')); root.replaceChildren(page);
  last = ''; G = null;
  const refresh = async () => {
    if (document.hidden || !$('#game').hidden) return;
    try {
      const g = await call('guild_get');
      if (!page.isConnected) return;
      const j = JSON.stringify(g); if (j === last) return;
      const first = !last; last = j; G = g; first ? frame() : content();
    } catch (e) {
      if (!page.isConnected) return;
      if (!(e instanceof NetError)) { await callMe('me').catch(() => {}); stopGuild(); return rerender(); } // exclu ou session expirée
      if (!last) page.replaceChildren(empty('Hors ligne', e.message, h('button.btn', { onclick: refresh }, 'Réessayer')));
    }
  };
  let body, tabs;
  const act = (btn, fn, msg) => guard(btn, async () => { await fn(); if (msg) toast(msg); await refresh(); });
  function frame() {
    tabs = h('div'); body = h('.gbody');
    page.replaceChildren(h('.ghd', {}, ico(emblem(G.guild.emblem), 'emb'), h('div', {}, h('h1', {}, raw(G.guild.name)), h('p', {}, G.guild.description || 'Pas encore de description.')),
      h('button.round', { 'aria-label': 'Options de la guilde', html: ICON.shield, onclick: options })), tabs, body);
    content(true);
  }
  function content(fresh) {
    page.querySelector('.ghd p').textContent = G.guild.description || tr('Pas encore de description.');
    const todo = G.duels.filter(d => d.playable).length;
    if (tab === 'chat' && chatHidden()) tab = 'raid';
    tabs.replaceChildren(seg([['raid', 'Raid', G.chests.length], ...(chatHidden() ? [] : [['chat', 'Discussion']]), ['members', 'Membres'], ['duels', 'Duels', todo]], tab, k => { tab = k; content(true); }));
    if (tab === 'chat') return chat(fresh);
    const y = $('#view').scrollTop;
    body.replaceChildren({ raid, members, duels }[tab]());
    if (!fresh) $('#view').scrollTop = y;
  }
  function raid() {
    const r = G.raid, pct = Math.max(0, r.hp / r.max * 100);
    const contrib = G.members.filter(m => m.damage > 0);
    return h('div', {},
      G.chests.map(c => h('.chest', {}, ico(ICON.gift), h('.grow', {}, h('strong', {}, `Coffre du palier ${c.tier}`), h('span', {}, 'Boss vaincu, bravo !')),
        h('button.btn', { onclick: e => act(e.currentTarget, () => callMe('raid_claim', { p_raid: c.raid }), `+${c.coins} pièces !`) }, `+${c.coins}`))),
      h('.bosscard', {}, h('.bosshead', {}, h('h2', {}, BOSSES[(r.tier - 1) % 4]), h('span', {}, 'Palier ' + r.tier)), ico(boss(r.tier), 'bossart'),
        h('.hp', { role: 'img', 'aria-label': `${nf(r.hp)} points de vie sur ${nf(r.max)}` }, h('i', { style: `width:${pct}%` }), h('b', {}, `${nf(r.hp)} / ${nf(r.max)}`)),
        h('button.btn.big', { disabled: r.left <= 0, onclick: e => attack(e.currentTarget) }, r.left > 0 ? 'Attaquer' : 'Reviens demain'),
        h('p', {}, r.left > 0 ? `${r.left} attaque${r.left > 1 ? 's' : ''} aujourd'hui · ton score = tes dégâts` : 'Tes 3 attaques du jour sont utilisées.')),
      h('h3', {}, 'Dégâts de la semaine'),
      h('.list', {}, contrib.length ? contrib.map((m, i) => h('.row' + (m.id === G.me ? '.me' : ''), {}, h('b.rank', {}, i + 1), face(m.avatar), h('.grow', {}, h('strong', {}, raw(m.name))), h('b', {}, nf(m.damage)))) : h('p.small', {}, 'Personne n\'a encore attaqué. Le boss change chaque lundi.')));
  }
  async function arena(start, title, quitText, finish) {
    if (!(await mayPlay())) return;
    const s = await guard(null, start); if (!s) return;
    const r = await playGame({ level: ARENA, seed: s.seed, title, boosters: false, note: 'Bonus désactivés : tout le monde joue à armes égales.', quitText });
    if (r) for (;;) { // le score ne doit pas se perdre sur une coupure réseau
      try { await finish(s, Math.min(r.score, 80000)); break; } catch (e) {
        if (!(e instanceof NetError)) { toast(e.message); break; }
        if (!(await modal('Score non envoyé', e.message, [{ label: 'Abandonner', value: false, kind: 'ghost' }, { label: 'Réessayer', value: true }], { locked: true }))) break;
      }
    }
    refresh();
  }
  const attack = async btn => {
    btn.disabled = true;
    await arena(() => call('raid_start'), BOSSES[(G.raid.tier - 1) % 4], 'Cette attaque sera perdue.', async (s, score) => {
      const d = await call('raid_finish', { p_attack: s.attack, p_score: score });
      modal(d.defeated ? 'Boss vaincu !' : 'Touché !', h('.result', {}, ico(boss(G.raid.tier), 'bossart'), h('p.bigscore', {}, '−' + nf(d.damage)), h('p', {}, d.defeated ? 'Un coffre t\'attend dans l\'onglet Raid.' : `Il lui reste ${nf(d.hp)} points de vie.`)), [{ label: 'Continuer', value: 1 }]);
    });
    if (btn.isConnected) btn.disabled = false;
  };
  function members() {
    const role = { chief: 'Chef', officer: 'Officier', member: 'Membre' };
    return h('div', {}, h('p.small', {}, `${G.members.length} / 30 membres`), h('.list', {}, G.members.map(m => h('button.row' + (m.id === G.me ? '.me' : ''), { onclick: () => m.id !== G.me && memberMenu(m), disabled: m.id === G.me },
      face(m.avatar), h('.grow', {}, h('strong', {}, raw(m.name)), h('span', {}, role[m.role])), h('b', {}, nf(m.stars), ico(ICON.star))))));
  }
  async function memberMenu(m) {
    const b = [{ label: 'Défier en duel', value: 'duel' }];
    if (G.role === 'chief') b.push({ label: m.role === 'officer' ? 'Rétrograder membre' : 'Nommer officier', value: m.role === 'officer' ? 'member' : 'officer', kind: 'ghost' }, { label: 'Transmettre le commandement', value: 'chief', kind: 'ghost' });
    if (G.role === 'chief' || (G.role === 'officer' && m.role === 'member')) b.push({ label: 'Exclure', value: 'kick', kind: 'danger' });
    const v = await modal(m.name, h('.center', {}, face(m.avatar), h('p', {}, `${nf(m.stars)} étoiles · ${nf(m.damage)} dégâts cette semaine`)), b);
    if (v === 'duel') { await act(null, () => call('duel_create', { p_user: m.id }), 'Défi lancé !'); tab = 'duels'; content(true); }
    else if (v === 'kick') { if (await confirmBox('Exclure ' + m.name + ' ?', 'Ce membre devra rejoindre à nouveau la guilde.', 'Exclure')) act(null, () => call('guild_kick', { p_user: m.id })); }
    else if (v === 'chief') { if (await confirmBox('Transmettre le commandement ?', m.name + ' deviendra chef et tu deviendras officier.', 'Transmettre')) act(null, () => call('guild_role', { p_user: m.id, p_role: v })); }
    else if (v) act(null, () => call('guild_role', { p_user: m.id, p_role: v }));
  }
  function duels() {
    if (!G.duels.length) return empty('Aucun duel', 'Même plateau pour les deux joueurs, 10 coups chacun, le meilleur score gagne 30 pièces.', h('button.btn', { onclick: () => { tab = 'members'; content(true); } }, 'Choisir un adversaire'));
    return h('.list', {}, G.duels.map(d => {
      const mineA = d.a_id === G.me, my = mineA ? d.a_score : d.b_score, ot = mineA ? d.b_score : d.a_score, foe = mineA ? d.b : d.a;
      const done = d.a_done && d.b_done, txt = done ? (my > ot ? 'Victoire' : my < ot ? 'Défaite' : 'Égalité') : d.playable ? 'À toi de jouer' : my == null ? 'Partie abandonnée' : 'En attente de ' + foe;
      return h('.row', {}, h('.grow', {}, h('strong', {}, 'Contre ' + foe), h('span', {}, txt + (my != null ? ` · ${nf(my)}` : '') + (done ? ` à ${nf(ot)}` : ''))),
        d.playable ? h('button.btn', { onclick: () => arena(() => call('duel_start', { p_duel: d.id }), 'Duel contre ' + foe, 'Ce duel ne pourra pas être rejoué.', async (s, score) => {
          const r = await call('duel_finish', { p_duel: d.id, p_score: score });
          modal(r.other == null ? 'Score envoyé' : score > r.other ? 'Victoire !' : score < r.other ? 'Défaite…' : 'Égalité', h('.result', {}, h('p.bigscore', {}, nf(score)), h('p', {}, r.other == null ? `Au tour de ${foe} de jouer.` : `${foe} a fait ${nf(r.other)}.`)), [{ label: 'Continuer', value: 1 }]);
        }) }, 'Jouer') : h('b.tag' + (txt === 'Victoire' ? '.win' : ''), {}, done ? txt : '…'));
    }));
  }
  function chat(fresh) {
    if (fresh || !body.querySelector('.msgs')) {
      const inp = h('input', { id: 'f-chat', maxlength: 300, placeholder: 'Écris à ta guilde', 'aria-label': 'Message', autocomplete: 'off' });
      const btn = h('button.round.send', { 'aria-label': 'Envoyer', html: ICON.send });
      body.replaceChildren(h('.msgs'), h('form.say', { onsubmit: e => { e.preventDefault(); const t = inp.value.trim(); if (t) act(btn, async () => { await call('guild_say', { p_body: t }); inp.value = ''; }); } }, inp, btn));
    }
    const box = body.querySelector('.msgs'), stick = fresh || box.scrollHeight - box.scrollTop - box.clientHeight < 60;
    box.replaceChildren(...G.messages.map(m => {
      if (m.uid == null) return h('p.sys', {}, m.body);
      const mine = m.uid === G.me, el = h('.msg' + (mine ? '.mine' : ''), {}, mine ? null : face(m.avatar),
        h('div', {}, mine ? null : h('strong', {}, raw(m.name)), h('p', {}, raw(m.body)), h('time', {}, new Date(m.at).toLocaleString(locale, { weekday: 'short', hour: '2-digit', minute: '2-digit' })),
          mine || G.role !== 'member' ? h('button.del', { 'aria-label': 'Supprimer ce message', html: ICON.x, onclick: async e => { const b = e.currentTarget; if (await confirmBox('Supprimer ce message ?', raw(m.body), 'Supprimer')) act(b, () => call('guild_unsay', { p_message: m.id })); } }) : null));
      return el;
    }));
    if (stick) box.scrollTop = box.scrollHeight;
  }
  async function options() {
    const boss = G.role !== 'member';
    const desc = h('textarea', { id: 'f-gdesc', maxlength: 140, rows: 3 }, raw(G.guild.description)), open = h('input', { type: 'checkbox', id: 'f-gopen', checked: G.guild.open });
    const v = await modal('Ma guilde', h('.stack', {}, h('p', {}, 'Code d\'invitation'), h('p.code', {}, G.guild.code),
      boss ? [h('label.field', {}, h('span', {}, 'Description'), desc), h('label.check', {}, open, 'Ouverte à tous (sinon, sur code)')] : null),
      [boss && { label: 'Enregistrer', value: 'save' }, { label: 'Quitter la guilde', value: 'leave', kind: 'danger' }].filter(Boolean));
    if (v === 'save') act(null, () => call('guild_edit', { p_description: desc.value, p_open: open.checked }), 'Enregistré.');
    if (v === 'leave' && await confirmBox('Quitter la guilde ?', G.members.length === 1 ? 'Tu es seul : la guilde sera supprimée.' : 'Tes duels en cours seront annulés.', 'Quitter'))
      guard(null, async () => { await callMe('guild_leave'); stopGuild(); rerender(); });
  }
  refresh(); timer = setInterval(refresh, 5000);
}

function findGuild(root, rerender) {
  const list = h('.list');
  const q = h('input', { id: 'f-q', type: 'search', placeholder: 'Chercher une guilde', 'aria-label': 'Chercher une guilde' });
  const code = h('input', { id: 'f-code', placeholder: 'Code d\'invitation', 'aria-label': 'Code d\'invitation', maxlength: 8, autocapitalize: 'characters' });
  const join = (btn, args) => guard(btn, async () => { await callMe('guild_join', args); toast('Bienvenue dans la guilde !'); rerender(); });
  const load = () => guard(null, async () => {
    const r = await call('guild_search', { p_query: q.value });
    list.replaceChildren(...(r.length ? r.map(g => h('.row', {}, ico(emblem(g.emblem), 'face'), h('.grow', {}, h('strong', {}, raw(g.name)), h('span', {}, `${g.members} / 30${g.description ? ' · ' + g.description : ''}`)),
      h('button.btn', { onclick: e => join(e.currentTarget, { p_guild: g.id }) }, 'Rejoindre'))) : [h('p.small', {}, 'Aucune guilde ouverte trouvée. Et si tu fondais la tienne ?')]));
  });
  let t; q.oninput = () => { clearTimeout(t); t = setTimeout(load, 300); };
  root.replaceChildren(h('.page', {}, h('h1', {}, 'Trouve ta guilde'),
    h('button.btn.big', { onclick: () => createGuild(rerender) }, 'Fonder une guilde'),
    h('form.say', { onsubmit: e => { e.preventDefault(); if (code.value.trim()) join(e.submitter, { p_code: code.value }); } }, code, h('button.btn', {}, 'Entrer')),
    q, list));
  load();
}
async function createGuild(rerender) {
  let em = 0;
  const name = h('input', { id: 'f-gname', maxlength: 24 }), desc = h('input', { id: 'f-gd', maxlength: 140 }), open = h('input', { type: 'checkbox', checked: true, id: 'f-go' });
  const picks = h('.pickrow', {}, [0, 1, 2, 3, 4, 5].map(n => h('button.pick', { type: 'button', 'aria-label': 'Blason ' + (n + 1), 'aria-pressed': String(!n), onclick: () => { em = n; [...picks.children].forEach((x, i) => x.setAttribute('aria-pressed', i === n)); } }, ico(emblem(n), 'face'))));
  const ok = await modal('Fonder une guilde', h('.stack', {}, picks, h('label.field', {}, h('span', {}, 'Nom'), name), h('label.field', {}, h('span', {}, 'Description'), desc), h('label.check', {}, open, 'Ouverte à tous')), [{ label: 'Fonder', value: true }]);
  if (ok) guard(null, async () => { await callMe('guild_create', { p_name: name.value, p_emblem: em, p_description: desc.value, p_open: open.checked }); rerender(); });
}
