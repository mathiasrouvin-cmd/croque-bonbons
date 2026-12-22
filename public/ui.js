import { tr, locale } from './i18n.js';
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
export const nf = n => Number(n).toLocaleString(locale);
let tt;
export function toast(msg) {
  const t = $('#toast'), open = $('#modal').open;
  (open ? $('#modal') : document.body).append(t); // une boîte modale masque tout ce qui est hors d'elle
  t.textContent = tr(msg); t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200);
}
/** Ouvre une boîte ; se résout avec la valeur du bouton choisi (null si fermée). */
export function modal(title, body, buttons = [], { locked = false } = {}) {
  const d = $('#modal');
  if (d.open) { d.oncancel = null; d.close(); }
  return new Promise(done => {
    const end = v => { document.body.append($('#toast')); d.oncancel = null; d.close(); done(v); };
    d.replaceChildren(
      h('h2', {}, title), !locked && h('button.close', { 'aria-label': 'Fermer', html: SVGX, onclick: () => end(null) }) || '',
      h('.mbody', {}, body), h('.mbtns', {}, buttons.map(b => h('button.btn' + (b.kind ? '.' + b.kind : ''), { onclick: () => end(b.value) }, b.label))));
    d.oncancel = e => { e.preventDefault(); if (!locked) end(null); };
    d.showModal();
    d.style.pointerEvents = 'none'; setTimeout(() => (d.style.pointerEvents = ''), 250); // un double toucher ne doit pas presser un bouton qui vient d'apparaître
  });
}
const SVGX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
export const confirmBox = (title, text, label, kind = 'danger') => modal(title, text, [{ label: 'Annuler', value: false, kind: 'ghost' }, { label, value: true, kind }]);
/** Exécute une action réseau : bouton bloqué pendant l'appel, erreur affichée. */
export async function guard(btn, fn) {
  if (btn) btn.disabled = true;
  try { return await fn(); } catch (e) { toast(e.message); } finally { if (btn) btn.disabled = false; }
}
