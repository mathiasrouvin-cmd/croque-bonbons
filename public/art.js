// Toutes les illustrations sont des SVG dessinés ici.
export const COLORS = ['#f0203f', '#ff7a0a', '#ffe22e', '#22b34c', '#2492ff', '#a83df0'];
const DARK = ['#8f0524', '#a83c00', '#935800', '#085c26', '#0a4796', '#4f0f86'];
export const NAMES = ['fraise', 'orange', 'citron', 'pomme', 'myrtille', 'raisin'];
const SHAPE = [
  'M50 88C18 66 9 48 12 32 15 15 38 10 50 28 62 10 85 15 88 32 91 48 82 66 50 88Z',
  'M50 12A38 38 0 1 1 49.9 12Z',
  'M50 8 62 34 90 37 69 57 75 86 50 71 25 86 31 57 10 37 38 34Z',
  'M28 14H72Q86 14 86 28V72Q86 86 72 86H28Q14 86 14 72V28Q14 14 28 14Z',
  'M50 8C62 28 84 44 84 62A34 29 0 0 1 16 62C16 44 38 28 50 8Z',
  'M50 9 86 30V70L50 91 14 70V30Z',
];
/** Un détail propre à chaque bonbon, pour le reconnaître sans se fier à la seule couleur : graines, quartiers, étoile claire, biseau, reflet, facettes. */
const MARK = [
  '<path d="M50 30C42 12 30 12 24 18 32 20 36 28 50 30 64 28 68 20 76 18 70 12 58 12 50 30Z" fill="#3fbf4a" stroke="#085c26" stroke-width="3" stroke-linejoin="round"/><g fill="#ffe9a8"><ellipse cx="32" cy="45" rx="3" ry="4.5"/><ellipse cx="50" cy="48" rx="3" ry="4.5"/><ellipse cx="68" cy="45" rx="3" ry="4.5"/><ellipse cx="41" cy="62" rx="3" ry="4.5"/><ellipse cx="59" cy="62" rx="3" ry="4.5"/></g>',
  '<circle cx="50" cy="50" r="26" fill="#ffc27a"/><g stroke="#ff7a0a" stroke-width="5" stroke-linecap="round"><path d="M50 25V75M28.3 37.5 71.7 62.5M28.3 62.5 71.7 37.5"/></g>',
  '<path d="M50 28 57 43 73 45 61 56 64 72 50 64 36 72 39 56 27 45 43 43Z" fill="#fffbd0"/>',
  '<rect x="29" y="29" width="42" height="42" rx="9" fill="#8df09a" stroke="#0f7a35" stroke-width="3"/>',
  '<path d="M31 60C31 74 42 82 54 81" fill="none" stroke="#d6f0ff" stroke-width="8" stroke-linecap="round"/><circle cx="58" cy="52" r="6" fill="#d6f0ff"/>',
  '<path d="M50 30 68 40V60L50 70 32 60V40Z" fill="#e2b4ff"/><path d="M50 30V9M68 40 86 30M68 60 86 70M50 70V91M32 60 14 70M32 40 14 30" stroke="#6a1fa3" stroke-width="3"/>',
];
const svg = (inner, box = '0 0 100 100') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${inner}</svg>`;
let uid = 0;
const ROTOR = `<path d="M50 20C38 4 12 2 6 12 4 22 30 26 50 20ZM50 20C62 4 88 2 94 12 96 22 70 26 50 20Z" fill="#fff" stroke="#3a1024" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="19" r="7" fill="#ffd02e" stroke="#3a1024" stroke-width="4"/>`;
/** Bonbon explosif : une bombe de la couleur du bonbon, sa forme dessus, mèche allumée. */
const explosive = (id, c, d) => svg(`<defs><radialGradient id="${id}" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".22" stop-color="${COLORS[c]}"/><stop offset=".7" stop-color="${COLORS[c]}"/><stop offset="1" stop-color="${DARK[c]}"/></radialGradient></defs><path d="M69 27Q72 10 86 15" fill="none" stroke="#2a0f1c" stroke-width="10" stroke-linecap="round"/><path d="M69 27Q72 10 86 15" fill="none" stroke="#f3dcb4" stroke-width="4.5" stroke-linecap="round"/><circle cx="46" cy="57" r="38" fill="url(#${id})" stroke="#2a0f1c" stroke-width="6"/><rect x="-14" y="-8" width="28" height="15" rx="4" fill="#4a3340" stroke="#2a0f1c" stroke-width="5" transform="translate(67 30) rotate(42)"/><g transform="translate(20 31.5) scale(.52)"><path d="${d}" fill="#fff" stroke="${DARK[c]}" stroke-width="8" stroke-linejoin="round"/></g><path d="M88 0 91.5 9 100 9 94 16 98 26 88 21 79 27 81 16 74 9 84 9Z" fill="#ff5a1e" stroke="#a80d31" stroke-width="2.5" stroke-linejoin="round"/><circle cx="87.5" cy="14" r="5.5" fill="#ffe95c"/>`);
/** s : 'h'/'v' rayé, 'w' explosif, 'f' hélice, 'g' corps de l'hélice en vol (l'hélice tourne à part). */
export function candy(c, s = null, face = false) {
  const id = 'g' + ++uid, d = SHAPE[c];
  if (s === 'w') return explosive(id, c, d);
  let deco = '';
  if (s === 'h' || s === 'v') {
    const bars = [18, 38, 58, 78].map(p => s === 'h' ? `<rect x="0" y="${p}" width="100" height="7.5"/>` : `<rect x="${p - 5}" y="0" width="7.5" height="100"/>`).join('');
    deco = `<g clip-path="url(#c${id})" fill="#fff" opacity=".88">${bars}</g>`;
  }
  const eyes = face ? `<g><circle cx="37" cy="50" r="8" fill="#fff"/><circle cx="63" cy="50" r="8" fill="#fff"/><circle cx="39" cy="51" r="4.5" fill="#3a1024"/><circle cx="61" cy="51" r="4.5" fill="#3a1024"/><path d="M40 65Q50 75 60 65" fill="none" stroke="#3a1024" stroke-width="4" stroke-linecap="round"/></g>` : '';
  const fly = s === 'f' || s === 'g', mast = fly ? `<path d="M50 20V36" stroke="#3a1024" stroke-width="8"/>` : '';
  return svg(`<defs><radialGradient id="${id}" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".35" stop-color="${COLORS[c]}"/><stop offset="1" stop-color="${DARK[c]}"/></radialGradient><clipPath id="c${id}"><path d="${d}"/></clipPath></defs>${mast}<g ${fly ? 'transform="translate(5 14) scale(.89)"' : ''}><path d="${d}" fill="url(#${id})" stroke="${DARK[c]}" stroke-width="5.5" stroke-linejoin="round"/>${s || face ? '' : MARK[c]}${deco}<ellipse cx="36" cy="30" rx="11" ry="6" fill="#fff" opacity=".75" transform="rotate(-28 36 30)"/>${eyes}</g>${s === 'f' ? ROTOR : ''}`, fly ? '0 0 100 100' : '7 7 86 86'); // cadrage serré : le bonbon remplit sa case
}
const bomb = () => svg(`<circle cx="50" cy="50" r="45" fill="none" stroke="#c03fa0" stroke-width="5"/><circle cx="50" cy="50" r="39" fill="#4a2115" stroke="#2a0f08" stroke-width="4"/>${Array.from({ length: 16 }, (_, i) => {
  const a = i * 2.4, r = 6 + i * 1.85; return `<rect x="-6" y="-2.6" width="12" height="5.2" rx="2.6" fill="${COLORS[i % 6]}" transform="translate(${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}) rotate(${i * 47})"/>`;
}).join('')}<ellipse cx="36" cy="26" rx="13" ry="6" fill="#fff" opacity=".4" transform="rotate(-25 36 26)"/>`);
const crate = hp => svg(`<rect x="8" y="8" width="84" height="84" rx="14" fill="${hp > 1 ? '#8a4413' : '#d98a35'}" stroke="#5e2a08" stroke-width="5"/><path d="M50 10V90M10 50H90" stroke="#5e2a08" stroke-width="4" opacity=".55"/><rect x="17" y="17" width="26" height="8" rx="4" fill="#fff" opacity=".45"/>${hp > 1 ? '' : '<path d="M22 30 40 46 32 62 52 74 60 60 78 72" fill="none" stroke="#5e2a08" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'}`);
const choco = () => svg('<rect x="6" y="6" width="88" height="88" rx="16" fill="#5a2b17" stroke="#2a0f08" stroke-width="5"/><g fill="#7d4327" stroke="#3a1a0c" stroke-width="3"><rect x="16" y="16" width="31" height="31" rx="7"/><rect x="53" y="16" width="31" height="31" rx="7"/><rect x="16" y="53" width="31" height="31" rx="7"/><rect x="53" y="53" width="31" height="31" rx="7"/></g><g fill="#fff" opacity=".4"><rect x="21" y="20" width="17" height="5" rx="2.5"/><rect x="58" y="20" width="17" height="5" rx="2.5"/><rect x="21" y="57" width="17" height="5" rx="2.5"/><rect x="58" y="57" width="17" height="5" rx="2.5"/></g>');
const egg = hp => svg(`<path d="M50 7C74 7 87 38 87 59A37 34 0 0 1 13 59C13 38 26 7 50 7Z" fill="${hp > 1 ? '#8fd6ff' : '#fff1c9'}" stroke="#5b2140" stroke-width="5"/><path d="M16 50 29 41 41 51 54 41 67 51 80 41 86 50" fill="none" stroke="#d81e5b" stroke-width="7" stroke-linejoin="round"/><circle cx="34" cy="70" r="6" fill="#2fbf5b"/><circle cx="52" cy="75" r="6" fill="#ff8a1e"/><circle cx="69" cy="69" r="6" fill="#a245e0"/><ellipse cx="38" cy="24" rx="9" ry="5" fill="#fff" opacity=".8" transform="rotate(-35 38 24)"/>${hp > 1 ? '' : '<path d="M62 14 55 25 64 31 58 39" fill="none" stroke="#5b2140" stroke-width="4" stroke-linecap="round"/>'}`);
const net = k => svg(`<g fill="none" stroke="${k > 1 ? '#ffd02e' : '#fff'}" stroke-width="${k > 1 ? 9 : 7}" stroke-linecap="round"><path d="M8 26Q50 6 92 26M8 74Q50 94 92 74M8 50H92M26 8Q6 50 26 92M74 8Q94 50 74 92"/></g><rect x="4" y="4" width="92" height="92" rx="18" fill="#ffffff33" stroke="#5b2140" stroke-width="4"/>`);
const fuse = () => svg('<path d="M60 26Q66 8 82 14" fill="none" stroke="#5b2140" stroke-width="6" stroke-linecap="round"/><path d="M84 3 88 11 97 13 90 19 92 28 84 23 76 28 78 19 71 13 80 11Z" fill="#ffd02e" stroke="#c4540a" stroke-width="3"/><circle cx="48" cy="60" r="33" fill="#3a1024" stroke="#fff" stroke-width="5"/>');
const cherry = () => svg(`<path d="M32 60Q38 26 66 12Q64 38 70 58" fill="none" stroke="#3b7d1d" stroke-width="6" stroke-linecap="round"/><path d="M66 12Q90 6 94 26 74 32 66 12Z" fill="#4eb52a" stroke="#2c6d12" stroke-width="3"/><circle cx="31" cy="70" r="21" fill="#d3103c" stroke="#7d0420" stroke-width="4"/><circle cx="71" cy="70" r="21" fill="#d3103c" stroke="#7d0420" stroke-width="4"/><ellipse cx="24" cy="62" rx="7" ry="4" fill="#fff" opacity=".8" transform="rotate(-30 24 62)"/><ellipse cx="64" cy="62" rx="7" ry="4" fill="#fff" opacity=".8" transform="rotate(-30 64 62)"/>`);
const jelly = () => svg('<rect x="6" y="6" width="88" height="88" rx="18" fill="#ff7ab0" stroke="#d81e5b" stroke-width="5"/><rect x="18" y="18" width="34" height="10" rx="5" fill="#fff" opacity=".7"/>');
const star = on => svg(`<path d="${SHAPE[2]}" fill="${on ? '#ffd02e' : '#00000026'}" stroke="${on ? '#d08f00' : '#00000022'}" stroke-width="6" stroke-linejoin="round"/>`);
const coin = () => svg('<circle cx="50" cy="50" r="42" fill="#ffc31f" stroke="#b87900" stroke-width="6"/><circle cx="50" cy="50" r="28" fill="none" stroke="#b87900" stroke-width="4" opacity=".6"/><path d="M50 32 56 45 70 46 59 55 63 69 50 61 37 69 41 55 30 46 44 45Z" fill="#fff3b8"/>');
const line = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICON = {
  bomb: bomb(), choco: choco(), egg: egg(1), net: net(1), fuse: fuse(), cherry: cherry(), jelly: jelly(), crate: crate(1), star: star(true), starOff: star(false), coin: coin(),
  map: line('<path d="M5 21c0-4 14-3 14-8S5 10 5 5"/><circle cx="5" cy="4" r="2"/><circle cx="5" cy="21" r="1"/>'),
  shield: line('<path d="M12 3 20 6v6c0 5-4 8-8 9-4-1-8-4-8-9V6Z"/>'),
  cup: line('<path d="M7 4h10v5a5 5 0 0 1-10 0ZM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 21h8"/>'),
  user: line('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>'),
  back: line('<path d="m15 5-7 7 7 7"/>'), lock: line('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  sound: line('<path d="M4 9v6h4l5 4V5L8 9ZM17 9c1 2 1 4 0 6"/>'), mute: line('<path d="M4 9v6h4l5 4V5L8 9ZM17 9l5 6M22 9l-5 6"/>'),
  gear: line('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'), save: line('<path d="M4 4h13l3 3v13H4ZM8 4v5h7V4M7 20v-6h10v6"/>'),
  globe: line('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>'), help: line('<circle cx="12" cy="12" r="9"/><path d="M9.3 9.5a2.8 2.8 0 1 1 3.7 2.7c-.7.3-1 .8-1 1.5M12 17v.1"/>'), shop: line('<path d="M5 8h14l1 13H4ZM8.5 8V7a3.5 3.5 0 0 1 7 0v1"/>'), hammer: line('<path d="m13 7 5 5M4 20l9-9M11 5l4-2 6 6-2 4Z"/>'), shuffle: line('<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M19 4l3 3-3 3M19 14l3 3-3 3"/>'),
  gift: line('<path d="M4 11h16v9H4ZM3 7h18v4H3ZM12 7v13M12 7C8 7 7 3 9 3s3 4 3 4 1-4 3-4 1 4-3 4"/>'), x: line('<path d="M6 6l12 12M18 6 6 18"/>'),
  send: line('<path d="M4 12 20 4l-4 16-5-6ZM11 14l9-10"/>'),
};
const GOALS = { choco: ICON.choco, eggs: ICON.egg, cages: svg(`<g>${candy(4)}</g>${ICON.net}`), timers: ICON.fuse };
const ORDER = { sr: candy(4, 'v'), sw: candy(5, 'w'), sf: candy(0, 'f'), sb: ICON.bomb };
export const goalIcon = k => ORDER[k] ? ORDER[k] : GOALS[k] ? GOALS[k] : k[0] === 'c' && /^c\d$/.test(k) ? candy(+k[1]) : k === 'crates' ? ICON.crate : k === 'cherries' ? ICON.cherry : ICON.jelly;

const EMB = [['#d81e5b', '#ffd02e'], ['#127a57', '#fff3b8'], ['#1262b3', '#ff8a1e'], ['#5b2140', '#ff7ab0'], ['#c4540a', '#fff'], ['#2a7f9e', '#ef2b4f']];
export const emblem = n => svg(`<path d="M50 5 90 18V48C90 74 70 89 50 96 30 89 10 74 10 48V18Z" fill="${EMB[n][0]}" stroke="#3a1024" stroke-width="5"/><g transform="translate(24 22) scale(.52)"><path d="${SHAPE[n]}" fill="${EMB[n][1]}"/></g>`);

export const BOSSES = ['Baron Carie', 'Dame Mélasse', 'Roi Réglisse', 'Ogre Praline'];
const BC = [['#7fae3a', '#486b14'], ['#a4541d', '#5e2a08'], ['#4c3a5e', '#221530'], ['#c98a52', '#7a4517']];
export const boss = tier => {
  const [a, b] = BC[(tier - 1) % 4];
  return svg(`<ellipse cx="100" cy="182" rx="66" ry="9" fill="#000" opacity=".22"/><path d="M52 60 38 18 74 44ZM148 60 162 18 126 44Z" fill="#ffe9c4" stroke="${b}" stroke-width="5" stroke-linejoin="round"/><path d="M100 34C152 34 172 74 170 116 168 160 146 180 128 176 114 172 112 160 100 160 88 160 86 172 72 176 54 180 32 160 30 116 28 74 48 34 100 34Z" fill="${a}" stroke="${b}" stroke-width="6"/><path d="M26 112C8 110 6 136 22 142M174 112C192 110 194 136 178 142" fill="none" stroke="${b}" stroke-width="13" stroke-linecap="round"/><circle cx="72" cy="88" r="19" fill="#fff"/><circle cx="128" cy="88" r="19" fill="#fff"/><circle cx="77" cy="92" r="8" fill="#3a1024"/><circle cx="123" cy="92" r="8" fill="#3a1024"/><path d="M48 66 90 78M152 66 110 78" stroke="${b}" stroke-width="9" stroke-linecap="round"/><path d="M60 122Q100 112 140 122 136 154 100 154 64 154 60 122Z" fill="#5c0f24" stroke="${b}" stroke-width="5"/><path d="M70 121 77 135 85 119ZM92 118 100 133 108 118ZM115 119 123 135 130 121Z" fill="#fff"/><g transform="translate(76 2) scale(.48)"><path d="M10 70 4 20 30 44 50 10 70 44 96 20 90 70Z" fill="#ffd02e" stroke="#b87900" stroke-width="7" stroke-linejoin="round"/></g>`, '0 0 200 195');
};

/** Une classe CSS par type de pièce : le plateau n'a qu'à changer de classe. */
export function installPieces() {
  const css = [], add = (k, s) => PIECES.set(String(k), s) && css.push(`.p-${k}{background-image:url("data:image/svg+xml,${encodeURIComponent(s)}")}`);
  for (let c = 0; c < 6; c++) for (const s of ['', 'h', 'v', 'w', 'f', 'g']) add(c + s, candy(c, s || null));
  add('rotor', svg(ROTOR)); add(10, bomb()); add('11-1', crate(1)); add('11-2', crate(2)); add(12, cherry()); add(13, choco()); add('14-1', egg(1)); add('14-2', egg(2));
  // Calques posés sur un bonbon : sucre filé, pétard, caméléon
  const url = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  css.push(`.k1::after,.k2::after{content:"";position:absolute;inset:-6%;background:${url(net(1))} center/contain no-repeat}.k2::after{background-image:${url(net(2))}}`);
  COLORS.forEach((c, i) => css.push(`.m${i}::after{background:${c}}`));
  document.head.append(Object.assign(document.createElement('style'), { textContent: css.join('') }));
}
/** Quatre éclats découpés dans l'image d'un bonbon, pour qu'il vole vraiment en morceaux. null tant que l'image n'est pas prête. */
const sprites = new Map(), pieces = new Map();
export function shards(cls) {
  const k = cls.split(' ')[0].slice(2); if (pieces.has(k)) return pieces.get(k);
  let img = sprites.get(k);
  if (!img) {
    const s = PIECES.get(k); if (!s) return null;
    img = new Image(); img.src = 'data:image/svg+xml,' + encodeURIComponent(s.replace('<svg ', '<svg width="96" height="96" ')); sprites.set(k, img);
  }
  if (!img.complete || !img.naturalWidth) return null;
  const C = [52, 45], E = [[0, 0], [58, 0], [96, 0], [96, 40], [96, 96], [38, 96], [0, 96], [0, 56]]; // cassure irrégulière
  const cut = [0, 2, 4, 6].map(n => { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 96; g.beginPath(); g.moveTo(...C); for (const m of [n + 7, n, n + 1]) g.lineTo(...E[m % 8]); g.closePath(); g.save(); g.clip(); g.drawImage(img, 0, 0, 96, 96); g.restore(); return c; });
  pieces.set(k, cut); return cut;
}
const PIECES = new Map();
export const pieceClass = p => 'p-' + p.c + (p.c === 11 || p.c === 14 ? '-' + Math.min(p.hp, 2) : p.s ?? '') + (p.k ? ' k' + Math.min(p.k, 2) : p.t != null ? (p.t > 3 ? ' tm' : ' tm hot') : p.m != null ? ' cm m' + p.m : '');
