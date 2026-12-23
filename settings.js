// Onglet Paramètres, et contrôle parental (réglages propres à cet appareil).
import { $, h, ico, toast, modal, confirmBox, guard } from './ui.js';
import { S, save, call, callMe, sync, inApp, reached } from './api.js';
import { SITE } from './config.js';
import { tr, lang } from './i18n.js';
import { lessonList } from './tuto.js';
import { buzz, music } from './sound.js';
import { image } from './royaume.js';
import { pancarte, cadreDe } from './onglets.js';
import { native, needApp, remind, remindState, nativeShare } from './native.js';

const O = S.opts;
const canBuzz = inApp || (typeof navigator !== 'undefined' && !!navigator.vibrate && matchMedia('(pointer: coarse)').matches);

function row(pic, label, on, change, note, off) {
  const b = h('button.switch', { role: 'switch', 'aria-checked': String(!!on), 'aria-label': label, disabled: off, onclick: async () => {
    const now = await change(b.getAttribute('aria-checked') !== 'true'); if (now != null) b.setAttribute('aria-checked', String(now)); save();
  } }, h('i'));
  return h('.opt', {}, ico(image(pic), 'oic'), h('.grow', {}, h('strong', {}, label), note ? h('span', {}, note) : null), b);
}
const btn = (icon, label, onclick, kind = '') => h('button.btn' + kind, { onclick }, icon ? ico(image(icon)) : null, h('span', {}, label));

export function settingsView(root, rerender, go, onlives) {
  const inGuild = !!S.me?.guild && !!S.token;
  const blocked = h('p.small', { hidden: true }, 'Les notifications sont bloquées dans les réglages Android du jeu.');
  if (O.notif) native().then(async ok => { if (ok && await remindState() === 'blocked') blocked.hidden = false; }).catch(() => {});
  root.replaceChildren(h('.page.settings', {}, pancarte('Paramètres', 'bleu'),
    h('.card.panneau', { style: cadreDe('bleu') },
      row('musique', 'Musique', O.music, v => { O.music = v; music(v); return v; }),
      row('son', 'Son', !S.mute, v => { S.mute = !v; return v; }),
      row('vibration', 'Vibration', canBuzz && O.vibrate, async v => {
        if (v && inApp && !(await native())) { needApp(); return false; }
        O.vibrate = v; if (v) buzz(40); return v;
      }, canBuzz ? null : 'Indisponible sur cet appareil.', !canBuzz),
      row('ampoule', 'Indices', O.hint, v => (O.hint = v), 'Montre un coup possible quand tu hésites.'),
      row('coeur', 'Vies illimitées', O.endless, async v => { if (O.parent && !(await pin('Entre le code', null, O.parent.pin))) return null; O.endless = v; save(); onlives(); return v; }, 'Pour jouer sans jamais attendre.'),
      row('cloche', 'Notifications', inApp && O.notif, async v => {
        if (v && !(await native())) { needApp(); return false; }
        const st = await remind(v, tr('Ton cadeau du jour t\'attend !'), tr('Viens ouvrir la case du jour.')).catch(() => null);
        blocked.hidden = !(v && st === 'blocked');
        if (v && st === 'ask') toast('Autorise les notifications si ton téléphone te le demande.');
        return (O.notif = v && st != null);
      }, inApp ? 'Un rappel par jour pour ton cadeau, si tu n\'as pas encore joué.' : 'Indisponible sur cet appareil.', !inApp), blocked),
    h('.tuiles', {},
      btn('sauver', 'Enregistrer ma progression', e => guard(e.currentTarget, async () => {
        if (!S.token) { go('me'); return toast('Connecte-toi pour enregistrer ta progression.'); }
        await sync(); if (S.pending.length) return toast('Pas de connexion : ta progression sera envoyée plus tard.');
        await callMe('me'); toast('Progression enregistrée sur ton compte.');
      }), '.large'),
      btn('langue', 'Langue', language, '.bleu'), btn('aide', 'Comment jouer', () => lessonList(reached()), '.miel'), btn('assistance', 'Assistance', help, '.vert'), btn('inviter', 'Inviter', e => guard(e.currentTarget, invite), '.violet')),
    h('.card.pair', {},
      btn('guilde', inGuild ? 'Voir ma guilde' : 'Chercher une guilde', () => go('guild')),
      inGuild ? btn('porte', 'Quitter la guilde', () => leave(rerender), '.danger') : null,
      btn('cadenas', 'Confidentialité', () => { location.href = 'confidentialite.html'; }, '.ghost'),
      btn('parental', O.parent ? 'Contrôle parental (actif)' : 'Contrôle parental', () => parental(rerender), '.ghost'))));
}

async function language() {
  const v = await modal('Langue', h('p.center', {}, 'Choisis la langue'), [{ label: 'Français', value: 'fr', kind: lang === 'fr' ? '' : 'ghost' }, { label: 'English', value: 'en', kind: lang === 'en' ? '' : 'ghost' }]);
  if (!v || v === lang) return;
  O.lang = v; save(); location.reload();
}
const FAQ = [
  ['Comment gagner 3 étoiles ?', 'Remplis l\'objectif en utilisant peu de coups : chaque coup restant rapporte beaucoup de points. La jauge montre ce qu\'il te manque.'],
  ['Comment avoir des marteaux et des mélanges ?', 'Un mélange est offert au 10e niveau de chaque chapitre et un marteau pour chaque gardien battu. La boutique en vend aussi.'],
  ['Comment avoir des vies ?', 'Une vie revient toutes les 25 minutes, jusqu\'à 5. Rejouer un niveau déjà réussi n\'en coûte jamais.'],
  ['Comment retrouver ma progression sur un autre téléphone ?', 'Connecte-toi avec le même compte Google, ou avec ton pseudo et ton mot de passe.'],
  ['Le jeu ne se met pas à jour ?', 'Ouvre le Profil et appuie sur « Chercher une mise à jour ».'],
];
const help = () => modal('Assistance', h('.stack.faq', {}, FAQ.map(([q, a]) => h('details', {}, h('summary', {}, q), h('p', {}, a))),
  h('p.center', {}, h('a.link', { href: 'confidentialite.html#contact' }, 'Écrire à l\'assistance'))));

async function invite() {
  let code = null;
  if (S.token && S.me?.guild) code = await call('guild_get').then(g => g.guild.code, () => null);
  const text = tr(`Rejoins-moi sur Croque-Bonbons : ${SITE || location.origin + location.pathname}` + (code ? ` Code de ma guilde : ${code}` : ''));
  if (await native()) { if (await nativeShare(text)) return; }
  else if (navigator.share && !inApp) { try { return await navigator.share({ text }); } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('Lien copié ! Colle-le dans un message.'); }
  catch { const t = h('textarea', { rows: 4, readonly: true, 'aria-label': 'Message' }); t.value = text; await modal('Copie ce message', t); }
}
async function leave(rerender) {
  if (!(await confirmBox('Quitter la guilde ?', 'Tes duels en cours seront annulés.', 'Quitter'))) return;
  guard(null, async () => { await callMe('guild_leave'); rerender(); });
}

// ---------- Contrôle parental ----------
const day = () => new Date().toLocaleDateString('sv');
/** Temps joué aujourd'hui, compté seulement plateau affiché. */
export const chatHidden = () => !!O.parent?.chat;
const used = () => (O.played?.day === day() ? O.played.min : 0);
if (typeof document !== 'undefined') setInterval(() => {
  if (!O.parent?.limit || document.hidden || $('#game').hidden) return;
  O.played = { day: day(), min: used() + 0.25 }; save();
}, 15000);
/** Vrai si l'on peut commencer une partie ; sinon l'explique. Une partie commencée n'est jamais coupée. */
export async function mayPlay() {
  if (!O.parent?.limit || used() < O.parent.limit) return true;
  await modal('C\'est fini pour aujourd\'hui', h('p.center', {}, 'Le temps de jeu fixé par tes parents est écoulé. À demain !'), [{ label: 'Fermer', value: 1 }]);
  return false;
}
async function pin(title, note, check) {
  for (let err = null; ;) {
    const inp = h('input', { id: 'f-pin', type: 'password', inputmode: 'numeric', autocomplete: 'off', maxlength: 4 });
    const ok = await modal(title, h('.stack.secret', {}, ico(image('parental'), 'ecusson'), note ? h('p', {}, note) : null, h('label.field', {}, h('span', {}, 'Code à 4 chiffres'), inp), err ? h('p.error', { role: 'alert' }, err) : null), [{ label: 'Annuler', value: false, kind: 'ghost' }, { label: 'Valider', value: true }]);
    if (!ok) return null;
    if (!/^\d{4}$/.test(inp.value)) err = 'Il faut 4 chiffres.'; else if (check && inp.value !== check) err = 'Code incorrect.'; else return inp.value;
  }
}
async function parental(rerender) {
  const on = O.parent;
  const code = await pin(on ? 'Entre le code' : 'Choisis un code', on ? null : 'Ce code protège les réglages sur cet appareil. Note-le bien : il ne peut pas être récupéré.', on?.pin);
  if (!code) return;
  const chat = h('input', { type: 'checkbox', role: 'switch', id: 'f-pchat', checked: !!on?.chat });
  const limit = h('select', { id: 'f-plimit' }, [[0, 'Illimité'], [30, '30 minutes'], [60, '1 heure'], [120, '2 heures']].map(([v, l]) => h('option', { value: v, selected: v === (on?.limit ?? 0) }, l)));
  const v = await modal('Contrôle parental', h('.stack', {}, h('label.check', {}, h('span', {}, 'Masquer la discussion de guilde'), chat), h('label.field', {}, h('span', {}, 'Temps de jeu par jour'), limit)),
    [on && { label: 'Désactiver le contrôle', value: 'off', kind: 'ghost' }, { label: 'Enregistrer', value: 'ok' }].filter(Boolean));
  if (!v) return;
  O.parent = v === 'off' ? null : { pin: code, chat: chat.checked, limit: +limit.value };
  save(); toast(v === 'off' ? 'Contrôle parental désactivé.' : 'Contrôle parental activé.'); rerender();
}
