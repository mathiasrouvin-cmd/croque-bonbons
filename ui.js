import { tr, raw, locale } from './i18n.js';
import { fond, image, palette, CADRES, TEINTES } from './royaume.js';
export const $ = s => document.querySelector(s);
/** Crée un élément. Le texte passe toujours par textContent ; `html` est réservé à nos propres SVG. */
export function h(tag, props = {}, ...kids) {
  const [name, ...cls] = tag.split('.');
  const el = document.createElement(name || 'div');
  if (cls.length) el.className = cls.join(' ');
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v == null || v === false) continue;
    if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style') el.style.cssText = v;
    else el.setAttribute(k, v === true ? '' : k === 'aria-label' || k === 'placeholder' ? tr(v) : v);
  }
  el.append(...kids.flat(9).filter(k => k != null && k !== false).map(tr));
  return el;
}
export const ico = (html, cls = '') => h('span.ico' + (cls && '.' + cls), { html, 'aria-hidden': 'true' });
const MILLE = locale === 'fr-FR' ? '\u202f' : ','; // même écriture que toLocaleString, sans charger le format du pays (long au démarrage)
export const nf = n => (n = Number(n), Number.isInteger(n) ? String(n).replace(/\B(?=(\d{3})+$)/g, MILLE) : n.toLocaleString(locale));
let tt;
export function toast(msg) {
  const t = $('#toast'), open = $('#modal').open;
  (open ? $('#modal') : document.body).append(t); // une boîte modale masque tout ce qui est hors d'elle
  t.textContent = tr(msg); t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200);
}
/** Titre en lettres de sucre : une couche de contours, puis les lettres. Sur deux lignes si besoin, et légèrement bombé. */
function titre(text) {
  const mots = (fn, espace) => tr(text).split(' ').flatMap((m, i) => [i ? espace() : null, h('u', {}, [...m].map(fn))]);
  return h('h2.enseigne', { 'aria-label': text }, h('span.dessous', { 'aria-hidden': 'true' }, mots(l => h('i', { 'data-l': l }), () => h('s'))), h('span.dessus', {}, mots(l => h('b', {}, raw(l)), () => raw(' '))));
}
/** Plus grande taille qui tient sur l'enseigne, puis courbure lettre par lettre. */
function cintrer(el, teinte) {
  // Une seule mesure, en grand et sur une ligne : le reste se calcule, la page n'est pas remise en forme à chaque essai
  const [bas, haut] = el.children, w = el.clientWidth / 426, taille = t => (bas.style.fontSize = haut.style.fontSize = t * w + 'px'); haut.style.whiteSpace = 'nowrap'; taille(54);
  const large = haut.clientWidth + 1, M = [...haut.children].map(u => [u.offsetLeft, u.offsetLeft + u.offsetWidth]), bout = (i, j) => (M[j][1] - M[i][0]) / 54, tient = l => t => l * t <= large;
  const t1 = [54, 48, 43, 39, 35].find(tient(bout(0, M.length - 1))), deux = t1 == null, moitie = deux && Math.min(...M.slice(1).map((_, i) => Math.max(bout(0, i), bout(i + 1, M.length - 1))));
  haut.style.whiteSpace = ''; taille(t1 ?? [40, 36, 32, 29, 26, 23].find(tient(moitie)) ?? 20);
  el.classList.toggle('haute', deux); el.style.setProperty('--enseigne', fond('enseigne', teinte, deux ? 128 : 108));
  // La couche de contours passe à la ligne au même mot que les lettres
  const hauts = [...haut.children].map(u => u.offsetTop), espaces = bas.querySelectorAll('s'), m = haut.getBoundingClientRect(), k = dialogZoom(haut), pose = [...haut.querySelectorAll('b')].map(b => { const r = b.getBoundingClientRect(), x = ((r.left + r.right) / 2 - (m.left + m.right) / 2) / (155 * w * k); return `translateY(${(17 * w * x * x).toFixed(1)}px) rotate(${(x * 11).toFixed(1)}deg)`; });
  espaces.forEach((e, i) => e.classList.toggle('saut', hauts[i + 1] > hauts[i] + 4));
  [haut.querySelectorAll('b'), bas.querySelectorAll('i')].forEach(l => l.forEach((b, i) => (b.style.transform = pose[i])));
}
const dialogZoom = el => el.getBoundingClientRect().width / el.offsetWidth || 1; // la fenêtre grandit encore pendant son ouverture
/** « Texte (150 pièces) » : le prix s'écrit avec la pièce dessinée, comme à la boutique. La phrase entière reste lue à voix haute. */
const PRIX = / \((\d+) (?:pièces|coins)\)$/, etiquette = t => { const m = PRIX.exec(t); return m ? [raw(t.slice(0, m.index)), h('span.cout', {}, ico(image('piece')), raw(m[1]))] : raw(t); };
/** Ouvre une boîte ; se résout avec la valeur du bouton choisi (null si fermée).
 *  Habillage facultatif : enseigne et cadre (violet, rose, bleu, rouge, menthe, miel), chapitre (teinte le décor), classe (posée sur la fenêtre). */
export function modal(title, body, buttons = [], { locked = false, enseigne, cadre, chapitre = null, classe = '' } = {}) {
  const d = $('#modal'), grave = buttons.some(b => b.kind === 'danger'), sign = enseigne ?? (grave ? 'rouge' : 'violet'), bord = cadre ?? (grave ? 'bleu' : 'violet'), p = palette(chapitre);
  if (d.open) { d.oncancel = null; d.close(); }
  // Trop de texte pour une seule rangée : les boutons s'empilent, l'action principale en haut et en grand
  const pile = !classe.includes('avant') && (buttons.length > 2 || buttons.length === 2 && buttons.reduce((n, b) => n + tr(b.label).length, 0) > 20), rang = b => ({ ghost: 1, danger: 2 })[b.kind] ?? 0;
  if (pile) buttons = [...buttons].sort((a, b) => rang(a) - rang(b));
  return new Promise(done => {
    const end = v => { document.body.append($('#toast')); d.oncancel = null; d.close(); done(v); };
    const parle = !(body instanceof Element) || body.matches('p'), h2 = titre(title);
    const corps = h('.mbody', {}, parle ? h('.parle', {}, h('.bulle', {}, body), h('span.croquin', { html: image('mascotte', 'salut'), 'aria-hidden': 'true' })) : body);
    d.className = ('parsemee ' + classe).trim();
    for (const [k, v] of Object.entries({ '--tk': TEINTES[sign].k, '--ck': CADRES[bord].k, '--cadre': fond('cadre', bord), '--ciel': fond('cielFenetre', p), '--terres': fond('terresFenetre', p, innerHeight > 700 ? chapitre : '') })) d.style.setProperty(k, v);
    const fen = h('.fen', {}, !locked && h('button.close.rond.rose', { 'aria-label': 'Fermer', html: image('croix'), onclick: () => end(null) }) || '', corps,
      h('.mbtns' + (pile ? '.pile' : ''), {}, h('span.suite', { 'aria-hidden': 'true' }), buttons.map(b => h('button.btn' + (b.kind ? '.' + b.kind : '') + (tr(b.label).length < 11 ? '.court' : ''), { onclick: () => end(b.value), 'aria-label': PRIX.test(tr(b.label)) ? b.label : null }, etiquette(tr(b.label))))));
    d.replaceChildren(h2, fen);
    // La fiche d'un niveau est riche : son contenu est mis en page juste après l'ouverture, pendant que la fenêtre est encore transparente
    if (classe.includes('avant') && !matchMedia('(prefers-reduced-motion:reduce)').matches) { const btns = fen.lastChild; corps.hidden = btns.hidden = true; setTimeout(() => { corps.hidden = false; setTimeout(() => (btns.hidden = false)); }); }
    d.oncancel = e => { e.preventDefault(); if (!locked) end(null); };
    d.showModal(); cintrer(h2, sign); document.fonts?.ready.then(() => h2.isConnected && cintrer(h2, sign)); corps.scrollTop = 0;
    const suite = () => fen.classList.toggle('defile', corps.scrollHeight - corps.clientHeight - corps.scrollTop > 12);
    corps.addEventListener('scroll', suite, { passive: true }); const oeil = new ResizeObserver(() => (corps.isConnected ? suite() : oeil.disconnect())); oeil.observe(corps); for (const k of corps.children) oeil.observe(k);
    d.style.pointerEvents = 'none'; setTimeout(() => (d.style.pointerEvents = ''), 250); // un double toucher ne doit pas presser un bouton qui vient d'apparaître
  });
}
export const confirmBox = (title, text, label, kind = 'danger') => modal(title, text, [{ label: 'Annuler', value: false, kind: 'ghost' }, { label, value: true, kind }]);
/** Exécute une action réseau : bouton bloqué pendant l'appel, erreur affichée. */
export async function guard(btn, fn) {
  if (btn) btn.disabled = true;
  try { return await fn(); } catch (e) { toast(e.message); } finally { if (btn) btn.disabled = false; }
}
