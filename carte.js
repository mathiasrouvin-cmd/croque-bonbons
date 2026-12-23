// La carte de l'aventure et les scènes des fenêtres : le paysage d'un chapitre, sa route, et les sentiers de cadeaux. Matière et couleurs : royaume.js.
import { PER } from './world.js';
import { DESSINS, ROYAUME, mele, fond, LILAS, BLEU, palette, autonome, defsDe, terre, touffe, buisson, gateau, maison, sucette, fanion, embleme, nuage, lointain, socle, eclat, rayons, chateau, tour, confier, nettete, preparer, poserVariables } from './royaume.js';

const f = v => +v.toFixed(1), list = (k, fn) => Array.from({ length: k }, (_, i) => fn(i)).join('');
const suite = g => () => (g = (g * 16807) % 2147483647) / 2147483647;

// ---------- Mesures d'un chapitre, en pixels de page ----------
const PAS = 100, TETE = 320, BORD = 100, BANDE = 405; // écart entre deux niveaux, ciel du chapitre, débord des nuages sur le chapitre du dessous, hauteur d'une image du décor
export const HAUT = TETE + PAS * PER;
/** Le château et sa colline (image à part, qui reste en haut de l'écran) : hauteur de l'image, et de la crête où le château est posé. */
export const HORIZON = 304; const CRETE = 252;
/** Milieu du niveau i (compté depuis 0) sur une carte large de W. */
export const xNiveau = (i, W) => W / 2 + Math.min(118, Math.max(50, W * .165)) * Math.sin(i * .95);
/** Hauteur du k-ième niveau d'un chapitre, depuis le haut du chapitre. */
export const yNiveau = k => HAUT - (k + .5) * PAS;

/** Crête d'une colline sur toute la largeur. */
const crete = (y, W, r) => { const k = Math.max(2, Math.round(W / 200)), l = (W + 20) / k, s = r() < .5 ? 1 : -1; return `M-10 ${f(y)}Q${f(l * .45 - 10)} ${f(y - 36 * s)} ${f(l - 10)} ${f(y - 8 * s)}` + list(k - 1, i => `T${f(l * (i + 2) - 10)} ${f(y + (i % 2 ? -8 : 5) * s)}`); };
const TOITS = [['rBleu', 'rViolet', 'rRose'], ['rRose', 'rBleu', 'rViolet'], ['rViolet', 'rRose', 'rBleu']];
/** Château du chapitre : les toits changent de couleur, l'emblème est accroché au mur. */
const chateauDe = ch => { const [a, b, c] = TOITS[ch % 3], m = { rBleu: a, rViolet: b, rRose: c }; return chateau().replace(/url\(#(rBleu|rViolet|rRose)\)/g, (_, k) => `url(#${m[k]})`) + (embleme(ch) ? `<circle cx="0" cy="-60" r="27" fill="#8f4a00"/><circle cx="0" cy="-62" r="26" fill="url(#or)"/><circle cx="0" cy="-62" r="21" fill="#fffdf4" stroke="#8f4a00" stroke-width="2"/><g transform="translate(-16 -78) scale(.32)">${embleme(ch)}</g>` : ''); };
/** L'emblème en grand sur un socle de guimauve. */
const statue = (ch, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${socle(0, -14, 74, 14)}<g transform="translate(-31 -70) scale(.62)">${embleme(ch)}</g></g>`;
const route = (d, fait, l = 36) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#5a1a86" stroke-width="${l + 2}" opacity=".34" transform="translate(6 8)"/><path d="${d}" stroke="#a8488a" stroke-width="${l + 1}" transform="translate(0 2)"/><path d="${d}" stroke="#fff" stroke-width="${l - 3}"/><path d="${d}" stroke="#d3c0fa" stroke-width="${l - 14}"/>${fait ? `<path d="${fait}" stroke="#ff9a2a" stroke-width="${l - 14}"/><path d="${fait}" stroke="#ffd84a" stroke-width="${l - 21}"/>` : ''}<path d="${d}" stroke="#fff" stroke-width="6" stroke-dasharray="1 19" opacity=".95"/></g>`;

const angle = c => { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), M = Math.max(r, g, b), d = M - Math.min(r, g, b); return d ? ((M === r ? (g - b) / d : M === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + 360) % 360 : 0; };
const ecartAngle = (a, b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));
const VIVES = [...ROYAUME.terres, { g: ['#ffe27a', '#f0a020'], glace: ['#fffdf0', '#fff0bc'], k: '#8a4a08' }, { g: ['#9adcff', '#3f92ee'], glace: ['#f6fcff', '#cfeaff'], k: '#1a3f9a' }];
/** Couleurs de la carte : celles du chapitre, avec toujours une colline de teinte opposée. Un chapitre tout violet ou tout vert reçoit sa couleur de contraste. */
export function couleursCarte(ch) {
  const q = palette(ch), ciel = q.ciel.map((c, i) => mele(c, ROYAUME.ciel[i], .5)), p = { ...q, ciel }, A = p.terres.map(t => angle(t.g[1])), proche = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => ecartAngle(A[i], A[j])); if (Math.max(...proche) >= 85) return p;
  const loin = v => Math.min(...A.map(a => ecartAngle(a, angle(v.g[1])))), v = VIVES.reduce((a, b) => (loin(b) > loin(a) ? b : a)); return { ...p, ciel, terres: [v, p.terres[1], p.terres[2]] };
}

/** Haut du chapitre ch : ciel, château, et la colline derrière laquelle la route disparaît. Large de W, haut de HORIZON. */
const horizon = (ch, W) => {
  const p = couleursCarte(ch), large = W / 390, cx = W / 2, r = suite(ch * 7919 + 13), ici = p.terres[ch % 3].glace;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HORIZON}"><defs>${defsDe(p)}</defs><g>${ciel_(p, W)}${nuage(-8, 176, .8, p.nuage)}${nuage(W - 78, 164, .88, p.nuage)}${W > 560 ? nuage(W * .2, 150, .7, p.nuage) + nuage(W * .7, 140, .75, p.nuage) : ''}<g transform="translate(0 ${CRETE - 10}) scale(${f(large)} 1)">${lointainCourt(p)}</g></g>
  <circle cx="${cx}" cy="${CRETE - 70}" r="96" fill="url(#jour)"/><g transform="translate(${cx} ${CRETE + 2}) scale(.5)">${chateauDe(ch)}</g>
  ${terre(p, ch % 3, `M-10 ${CRETE + 6}Q${f(W * .2)} ${CRETE - 20} ${f(W * .46)} ${CRETE - 4}T${W + 10} ${CRETE - 2}`, { graine: ch + 11, prof: .62, bas: CRETE + 26 })}${feston_(W, CRETE + 24, ici, p.terres[ch % 3].k, r)}
  ${buisson(cx - 112, CRETE + 4, .5, LILAS)}${buisson(cx + 110, CRETE + 4, .5)}${maison(f(W * .115), CRETE + 12, .62)}${sucette(f(W * .885), CRETE + 14, 13, 44, ['or', 'rose', 'bleu', 'viol'][ch % 4])}${sucette(f(W * .885 + 24), CRETE + 18, 9, 28, ['bleu', 'or', 'viol', 'rose'][ch % 4])}</svg>`;
};
const ciel_ = (p, W) => `<rect width="${W}" height="${CRETE + 22}" fill="url(#ciel2)"/><circle cx="${f(W * .14)}" cy="90" r="${f(260 * Math.min(1.5, W / 390))}" fill="url(#jour)"/>${list(5, i => eclat(f(W * [.08, .9, .27, .72, .5][i]), [190, 160, 130, 205, 112][i], [7, 8, 6, 5, 5][i]))}`;
const lointainCourt = p => { const id = 'lc'; return `<clipPath id="${id}"><rect x="-30" y="-140" width="460" height="162"/></clipPath><g clip-path="url(#${id})">${lointain(0, ...p.loin)}</g>`; };
/** Bas de la colline du château : une bande de glaçage qui coule sur ce qui passe dessous. */
const feston_ = (W, y, [a, b], k, r) => { let x = W + 10, d = `M-10 ${y - 14}H${W + 10}V${y}`; while (x > -10) { const w = 15 + r() * 20, h = 5 + r() ** 2 * 15, e = 6 + r() * 9; d += `C${f(x)} ${f(y + h * 1.3)} ${f(x - w)} ${f(y + h * 1.3)} ${f(x - w)} ${y}Q${f(x - w - e / 2)} ${y - 7} ${f(x - w - e)} ${y}`; x -= w + e; } d += 'Z';
  return `<path d="${d}" fill="${k}" opacity=".34" transform="translate(3 6)"/><path d="${d}" fill="${b}"/><path d="${d}" fill="${a}" transform="translate(-1 -4)"/>`; };

/** Paysage du chapitre ch pour une carte large de W. fait : niveaux déjà ouverts dans ce chapitre (leur bout de route est doré). */
export function paysageChapitre(ch, W, fait) {
  const p = couleursCarte(ch), r = suite(ch * 7919 + 13), total = HAUT + BORD, cx = W / 2, out = [], devant = ch ? HAUT + 18 : total;
  const vert = [p.terres[2].glace[0], p.terres[2].glace[1], p.terres[2].g[1]], perso = [p.terres[0].glace[1], p.terres[0].g[0], p.terres[0].g[1]], S4 = ['or', 'rose', 'bleu', 'viol'];
  out.push(ciel_(p, W), terre(p, ch % 3, crete(CRETE + 10, W, r), { graine: ch + 11, prof: .6, bas: TETE + 150 }));
  // La route au plus à gauche et au plus à droite entre deux hauteurs : les grands objets vont là où elle laisse de la place
  const bords = (y1, y2) => { const X = Array.from({ length: 9 }, (_, i) => xNiveau(ch * PER + (HAUT - (y1 + (y2 - y1) * i / 8)) / PAS - .5, W)); return [Math.min(...X) - 50, Math.max(...X) + 50]; };
  // Ce qui pousse sur les collines, par groupes ; [largeur, hauteur, dessin] à l'échelle 1, d : vers la route
  const rose = ch % 2 ? ['pRose', '#c0186c'] : ['pVert', '#1c9130'], groupes = [
    [122, 106, (x, y, s, d) => sucette(f(x - 50 * d * s), f(y - 4), f(15 * s), f(58 * s), 'viol') + maison(x, y, s) + buisson(f(x + 46 * d * s), f(y + 8), f(.42 * s), BLEU) + sucette(f(x + 54 * d * s), f(y + 14), f(8 * s), f(26 * s), 'or')],
    [104, 92, (x, y, s, d) => (embleme(ch) ? statue(ch, x, y, f(1.28 * s)) : gateau(x, y, f(1.05 * s), ...rose)) + buisson(f(x - 44 * d * s), f(y + 6), f(.46 * s), LILAS) + sucette(f(x + 46 * d * s), f(y + 10), f(11 * s), f(34 * s), 'rose') + touffe(f(x + 22 * d * s), f(y + 14), f(.7 * s), vert)],
    [110, 112, (x, y, s, d) => sucette(f(x + 4 * d * s), y, f(24 * s), f(86 * s), S4[ch % 4]) + sucette(f(x - 32 * d * s), f(y + 8), f(16 * s), f(50 * s), S4[(ch + 1) % 4]) + sucette(f(x + 40 * d * s), f(y + 12), f(12 * s), f(34 * s), S4[(ch + 2) % 4]) + buisson(f(x + 8 * d * s), f(y + 16), f(.5 * s), perso)],
    [108, 100, (x, y, s, d) => gateau(f(x - 22 * d * s), y, f(s), 'pRose', '#c0186c') + gateau(f(x + 28 * d * s), f(y + 12), f(.66 * s), 'pJaune', '#c97a00') + touffe(f(x - 4 * d * s), f(y + 18), f(.8 * s))],
    [112, 110, (x, y, s, d) => tour(x, y, f(40 * s), f(62 * s), f(48 * s), 'tCreme', TOITS[ch % 3][0], '#36107c', 1, '#ff7ab8') + (fanion(ch, f(x + 26 * d * s), f(y + 6), f(1.05 * s)) || sucette(f(x + 36 * d * s), f(y + 6), f(13 * s), f(44 * s), 'or')) + buisson(f(x - 34 * d * s), f(y + 6), f(.5 * s), LILAS)],
    [104, 92, (x, y, s, d) => buisson(x, y, f(1.05 * s), perso) + gateau(f(x + 18 * d * s), f(y + 10), f(.72 * s), ...rose) + sucette(f(x - 40 * d * s), f(y + 8), f(12 * s), f(46 * s), 'bleu')]];
  const petits = [(x, y) => sucette(x, y, 13, 42, S4[ch % 4]) + touffe(x + 16, y + 6, .6), (x, y) => gateau(x, y, .5, 'pJaune', '#c97a00') + touffe(x - 20, y + 5, .5, vert), (x, y) => buisson(x, y, .6, BLEU) + sucette(x + 14, y + 4, 9, 28, 'or'), (x, y) => fanion(ch, x - 14, y, .9) || buisson(x, y, .6, vert)];
  let y = TETE + 60, i = 0;
  while (y < HAUT + 60) {
    const ecart = 158 + r() * 26, n = [1, 2, 0][(i + ch) % 3], z = Math.min(devant, y + ecart + 130);
    if (y < HAUT - 30) {
      out.push(terre(p, n, crete(y, W, r), { graine: ch * 3 + i * 5 + 2, prof: .82 + r() * .25, bas: f(z) }));
      const [l, h, pose] = groupes[(i + ch) % 6], pied = f(y + ecart * .72), [g, d] = bords(pied - h, pied + 10), cote = g > W - d ? 1 : -1, libre = Math.max(g, W - d), s = f(Math.min(W > 560 ? 1.75 : 1.5, Math.max(.72, libre / l)));
      out.push(pose(f(cote > 0 ? libre / 2 : W - libre / 2), pied, s, cote));
      const libre2 = Math.min(g, W - d); if (libre2 > 22) out.push(petits[(i * 3 + ch) % 4](f(cote > 0 ? W - Math.max(20, libre2 * .5) : Math.max(20, libre2 * .5)), f(y + ecart * (.42 + .3 * r()))));
      if (W > 560) out.push(groupes[(i + ch + 3) % 6][2](f(cote > 0 ? W - libre2 * .5 : libre2 * .5), f(pied - 14), .95, -cote));
    }
    y += ecart; i++;
  }
  // Route : du bas du chapitre jusqu'à la colline du château, qui la cache
  let px = xNiveau(ch * PER - 1, W), py = HAUT + (ch ? PAS / 2 : BORD), d = `M${f(px)} ${py}`, dore = '';
  for (let k = 0; k <= PER; k++) { const fin = k === PER, x = fin ? cx : xNiveau(ch * PER + k, W), v = fin ? CRETE + 14 : yNiveau(k); d += `C${f(px)} ${f((py + v) / 2)} ${f(x)} ${f((py + v) / 2)} ${f(x)} ${f(v)}`; px = x; py = v; if (k < fait) dore = d; }
  out.push(route(d, dore));
  if (ch) for (const [dy, s, dec] of [[18, 1.05, 0], [44, .9, 52]]) for (let x = -30 - dec; x < W + 60; x += 96 * s) out.push(nuage(f(x), HAUT + dy + f(r() * 8), s, p.nuage)); // le chapitre repose sur des nuages, au-dessus du ciel du précédent
  return autonome(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${total}" width="${W}" height="${total}"><defs>${defsDe(p)}</defs>${out.join('')}</svg>`);
}

const PEINTS = new Map(), GARDES = 14; // paysages déjà peints, le plus récent à la fin
/** Pose le paysage dans el, par images de BANDE de haut, en commençant par celle qui est à la hauteur y. Ce qui a déjà été peint sert aussitôt ; sinon l'atelier peint et la page reste libre. Rend de quoi arrêter. */
export function peindreChapitre(el, ch, W, fait, y = 0) {
  const cle = `${ch} ${W} ${fait}`, z = W > 560 ? Math.min(1.5, nettete()) : nettete(), vus = PEINTS.get(cle) ?? new Map(); PEINTS.delete(cle); PEINTS.set(cle, vus);
  for (const [k, m] of PEINTS) { if (PEINTS.size <= GARDES) break; PEINTS.delete(k); m.forEach(u => URL.revokeObjectURL(u)); }
  const poser = i => { const e = new Image(); e.alt = ''; e.decoding = 'async'; e.draggable = false; e.src = vus.get(i); e.style.cssText = `top:${i * BANDE}px;width:${W}px;height:${BANDE + 1}px`; el.append(e); return e; };
  vus.forEach((_, i) => poser(i));
  const reste = Array.from({ length: Math.ceil((HAUT + BORD) / BANDE) }, (_, i) => i).filter(i => !vus.has(i)).sort((a, b) => Math.abs(a * BANDE + 200 - y) - Math.abs(b * BANDE + 200 - y));
  const recu = (b, i) => { vus.set(i, URL.createObjectURL(b)); if (el.isConnected) poser(i).className = 'neuf'; };
  // Ce qu'on voit d'abord, le reste du chapitre quand l'atelier est libre
  const signaux = [], confie = (l, rang) => { const signal = {}; signaux.push(signal); return l.length ? confier({ ch, W, fait, z, bandes: l.map(i => [i, i * BANDE, BANDE + 1]), ...rang }, recu, signal) : null; };
  if (reste.length) Promise.all([confie(reste.slice(0, 3)), confie(reste.slice(3), { rang: .5 })]).catch(() => sansAtelier(el, ch, W, fait, z, reste.filter(i => !vus.has(i)), recu));
  return () => signaux.forEach(s => s.annuler?.());
}
const VIGNETTES = new Map();
/** Toute petite image d'un chapitre, montrée le temps que ses vraies images soient peintes. Rend une promesse d'adresse, ou de null sans atelier. */
export function vignette(ch, W, fait) {
  const cle = `${ch} ${W} ${fait}`; if (!VIGNETTES.has(cle)) VIGNETTES.set(cle, new Promise(ok => confier({ ch, W, fait, z: 90 / W, bandes: [[0, 0, HAUT]], rang: -1 }, b => ok(URL.createObjectURL(b))).catch(() => ok(null))));
  return VIGNETTES.get(cle);
}
/** Téléphone sans atelier : la page peint, une image à la fois et jamais pendant que la carte bouge. */
async function sansAtelier(el, ch, W, fait, z, reste, recu) {
  const i = new Image(), calme = async () => { const v = document.querySelector('#view'); for (let y = -1; el.isConnected && y !== v.scrollTop;) { y = v.scrollTop; await new Promise(r => setTimeout(r, 180)); } return el.isConnected; };
  if (!await calme()) return; i.src = 'data:image/svg+xml,' + encodeURIComponent(paysageChapitre(ch, W, fait)); try { await i.decode(); } catch { return; }
  for (const b of reste) { if (!await calme()) return; const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = W * z; c.height = (BANDE + 1) * z; g.setTransform(z, 0, 0, z, 0, -b * BANDE * z); g.drawImage(i, 0, 0, W, HAUT + BORD); recu(await new Promise(r => c.toBlob(r)), b); c.width = 0; }
}

// ---------- Scènes des fenêtres (320 de large) ----------
/** Décor d'une fenêtre à sentier. k : étirement en largeur ; les objets s'écartent sans se déformer. monts : [hauteur, couleur 0 à 2] ; route : tracé ; fait : part dorée en % ; socles : [x, y, largeur, hauteur, teinte, contour] ; rayons : [x, y, rayon]. */
export const sentier = ({ h, monts, chemin, fait = 0, socles = [], lueurs = [], palais, k = 1, p = ROYAUME }) => {
  const L = f(320 * k), route = chemin?.replace(/([A-Z])([^A-Z]*)/g, (_, t, v) => t + v.trim().split(/\s+/).map((n, i) => (t === 'V' || i % 2 ? n : f(n * k))).join(' ')), c = (q, l, x = '') => `<path d="${route}" stroke="${q}" stroke-width="${l}" ${x}/>`, part = `pathLength="100" stroke-dasharray="${fait} 200"`, y0 = monts[0][0], X = f((palais?.[0] ?? 160) * k);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${h}" width="${L}" height="${h}"><defs>${defsDe(p)}</defs><rect width="${L}" height="${y0 + 120}" fill="url(#ciel2)"/><circle cx="16" cy="60" r="220" fill="url(#jour)"/>${rayons(L / 2, y0 - 60, 220, '#fff', .5, 16)}${nuage(-16, y0 - 84, .7, p.nuage)}${nuage(L - 48, y0 - 96, .7, p.nuage)}<g transform="translate(${f(-35 * k)} 0) scale(${f(k)} 1)">${lointain(y0 - 6, ...p.loin)}</g>
  ${monts.map(([y, n], i) => terre(p, n, i % 2 ? `M-10 ${y + 14}Q${f(80 * k)} ${y - 34} ${f(190 * k)} ${y}T${f(L + 20)} ${y - 16}` : `M-10 ${y + 6}Q${f(80 * k)} ${y - 32} ${f(170 * k)} ${y - 14}T${f(L + 20)} ${y - 8}`, { graine: 21 + i * 7, prof: i ? .9 : .7, bas: i === monts.length - 1 ? h : (monts[i + 1][0] + 60) }) + (i || !palais ? '' : `<ellipse cx="${X}" cy="${palais[1] + 4}" rx="106" ry="12" fill="#4a1a90" opacity=".38"/><g transform="translate(${X} ${palais[1]}) scale(${palais[2]})">${chateau()}</g><ellipse cx="${X}" cy="${palais[1] + 4}" rx="130" ry="18" fill="url(#brume)"/>${buisson(X - 94, palais[1] + 8, .5, LILAS)}${buisson(X + 96, palais[1] + 8, .5)}`)).join('')}
  ${chemin ? `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${c('#5a1a86', 25, 'opacity=".38" transform="translate(4 6)"')}${c('#a8488a', 25)}${c('#fff', 21)}${c('#d3c0fa', 13)}${fait ? c('#ffb52a', 13, part) + c('#ffe98a', 5, part) : ''}</g>` : ''}
  ${lueurs.map(([x, y, r]) => `<circle cx="${f(x * k)}" cy="${y}" r="${f(r * .82)}" fill="url(#halo)"/>${rayons(f(x * k), y, r, '#fff', .95, 14)}`).join('')}${socles.map(([x, ...s]) => socle(f(x * k), ...s)).join('')}</svg>`;
};
/** Halo et rayons derrière ce qui compte. */
export const aura = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 212 212"><circle cx="106" cy="106" r="104" fill="url(#halo)"/>${rayons(106, 106, 104, '#fff', .95, 14)}</svg>`;
/** Escalier de guimauve de la montée : sept marches de 42, posées de gauche à droite. */
export const MARCHES = Array.from({ length: 7 }, (_, i) => [34 + i * 42, 392 - i * 34]);
export const escalier = n => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 540" width="320" height="540" preserveAspectRatio="none"><path d="M10 500V400L316 176V500Z" fill="#5a1a86" opacity=".3" transform="translate(6 12)"/>${MARCHES.map(([x, y], i) => { const on = i < n; return `<path d="M${x - 21} ${y}H${x + 21}V486H${x - 21}Z" fill="url(#${on ? 'guimO' : 'guim'})" stroke="${on ? '#a8620a' : '#a8488a'}" stroke-width="3" stroke-linejoin="round"/><path d="M${x - 23} ${y - 3}H${x + 23}V${y + 11}q-6 12-11 0-6 16-12 0-5 10-11 0-6 14-12 0Z" fill="#fff" stroke="${on ? '#d9902a' : '#d98fc6'}" stroke-width="2" stroke-linejoin="round"/>`; }).join('')}</svg>`;
Object.assign(DESSINS, { sentier, aura, escalier, horizon });
const CADRE = 188; // largeur naturelle d'un cadre, dont les coins font 60
/** Pose en variables CSS le socle et les deux coussins, communs à toutes les fenêtres, puis confie à l'atelier les objets de la carte. */
export function poserCarte() {
  const r = document.documentElement.style, C2 = ['#e6c4ff', '#9a55f0', '#4a1794'], images = () => ({ '--r-socle': fond('socle'), '--r-coussin': fond('coussin'), '--r-coussin2': fond('coussin', C2) });
  for (const [k, v] of Object.entries(images())) r.setProperty(k, v); const o = (w, ...l) => Promise.all(l.map(a => preparer(w, ...a)));
  o(130, ['borne', 'ici']); o(104, ['borne', 'fait'], ['borne', 'clos'], ['borne', 'dur'], ['borne', 'super'], ['borne', 'maitre']); o(60, ['cadenas'], ['piment']);
  o(240, ['aura']); o(130, ['etoile', true], ['etoile', false], ['mascotte', 'salut']); o(80, ['coeur', true], ['coeur', false], ['piece'], ['cadeau', 'rose', '#8c0a4c'], ['missions'], ['panier'], ['montee'], ['souvenirs'], ['carte'], ['boutique'], ['guilde'], ['coupe'], ['portrait'], ['reglages']);
  o(426, ...['rose', 'menthe', 'miel', 'bleu', 'violet', 'rouge'].map(t => ['enseigne', t, 108])); o(170, ['socle'], ['coussin'], ['coussin', C2]).then(() => poserVariables(images()));
}
/** Les pièces de la fenêtre d'avant niveau, prêtes avant qu'on touche la borne. ch : chapitre du niveau en cours. */
export function preparerFenetre(ch) {
  const p = palette(ch); for (const t of ['violet', 'rose', 'bleu', 'miel']) preparer(CADRE, 'cadre', t);
  preparer(430, 'cielFenetre', p); preparer(430, 'terresFenetre', p, innerHeight > 700 ? ch : ''); preparer(240, 'ruban', 224); preparer(110, 'mascotte', 'marche'); preparer(60, 'coche'); preparer(70, 'croix'); preparer(90, 'cadeau', 'bleu', '#1e2f96'); preparer(90, 'cadeau', 'violet', '#36107c');
}
