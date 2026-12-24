// Structure de l'aventure : 100 chapitres de 20 niveaux. Partagé par le jeu, le générateur et les tests.
import { W, H } from './engine.js';
import { HABITS } from './habits.js';
export const PER = 20;
export const CHAPTERS = `Vallée Guimauve|Lagon Menthe|Dunes Caramel|Forêt Pistache|Palais Cacao|Baie Myrtille|Mont Meringue|Marais Réglisse|Jardin Fraise|Îles Coco
Grotte Praline|Plaine Vanille|Volcan Cannelle|Rivière Grenadine|Cité Nougat|Falaises Berlingot|Désert Sésame|Banquise Sorbet|Verger Tatin|Port Calisson
Canyon Noisette|Champs Violette|Phare Citron|Ruines Spéculoos|Étang Matcha|Clairière Mûre|Tour Macaron|Oasis Datte|Cascade Sirop|Gare Dragée
Atoll Litchi|Collines Brioche|Mine Cristal|Quais Framboise|Taïga Glacée|Temple Mangue|Bocage Cassis|Moulin Chouquette|Fjord Bergamote|Manège Barbe à Papa
Savane Miel|Archipel Goyave|Observatoire Réglisse|Prairie Coquelicot|Donjon Truffe|Serre Hibiscus|Crique Pastèque|Plateau Amande|Souterrain Ganache|Pont Pain d'Épices
Toundra Eucalyptus|Bazar Loukoum|Récif Papaye|Chalet Fondue|Théâtre Sucette|Vignes Raisin|Cratère Piment Doux|Jungle Kiwi|Abbaye Madeleine|Lande Bruyère
Horloge Sablé|Geyser Limonade|Bambouseraie Yuzu|Refuge Marron|Carnaval Confetti|Delta Mirabelle|Forge Nougatine|Steppe Halva|Aquarium Gélatine|Belvédère Figue
Galerie Florentin|Tourbière Mélasse|Cloître Cannelé|Rade Clémentine|Usine Pétillante|Combe Rhubarbe|Pagode Mochi|Dédale Gaufre|Éden Ananas|Citadelle Éclair
Glacier Anis|Ferme Chantilly|Lac Grenade|Rempart Croquant|Parc Pop-Corn|Mangrove Tamarin|Opéra Moka|Alpage Yaourt|Cap Pamplemousse|Labyrinthe Zan
Station Lunaire|Nébuleuse Sucrée|Comète Caramel|Anneaux Gomme|Voie Lactée|Aurore Boréale|Planète Bonbon|Soleil de Miel|Porte des Étoiles|Royaume Sucré`.split(/[|\n]/);
export const TOTAL = CHAPTERS.length * PER;
export const chapterOf = n => ((n - 1) / PER) | 0;
/** Couleurs de la carte : les cinq premiers chapitres à part, les autres selon leur lieu. */
const FIRST = [['#ffb3cf', '#ff8fb8'], ['#8fe3cf', '#5fcdb4'], ['#ffc56b', '#f5a53c'], ['#b7dc77', '#93c44c'], ['#c98f6b', '#a96c49']];
const GROUND = { m: ['#8fdcee', '#5bbdd8'], n: ['#cfe6fb', '#a3c9ec'], r: ['#9fd8b0', '#6fb98a'], f: ['#b9e08a', '#8fc659'], c: ['#bba6ea', '#947bd0'], p: ['#ffe08a', '#f0bf4a'], v: ['#f3a684', '#d67450'], t: ['#ffb3dc', '#f283c0'], d: ['#f7cd8d', '#e0a55a'], l: ['#cdc3e0', '#a698c4'], s: ['#7f7cd6', '#5a56b3'] };
export const colorsOf = c => HABITS[c + 1]?.g ?? FIRST[c] ?? GROUND[placeOf(c)];
/** Décor de chaque chapitre à partir du 6e : mer, neige, marais, forêt, cave, prairie, volcan, fête, désert, château, espace. */
const PLACES = '.....mnrfmcpvrtmdnpmdpmlrfldrtmpcmnlfpntdmsplfmpctntmntpvflptvfntrvdmllrlmvpltflnprltrtpmlssssssssss';
export const placeOf = c => PLACES[c] === '.' ? '' : PLACES[c];
/** Habillage à montrer : celui du chapitre s'il a le sien, sinon celui de son lieu. */
export const sceneOf = c => (HABITS[c + 1] ? 'c' + (c + 1) : placeOf(c));
export const NEW_FROM = 5; // premier chapitre (à partir de 0) construit autour de ses blocs vedettes
/** Blocs vedettes : les huit premiers chapitres en présentent un nouveau chacun, ensuite ils se croisent par deux, sans se répéter de près. */
const FRESH = ['treasures', 'giants', 'flies', 'jam', 'belts', 'keys', 'vases', 'timers'];
const STARS = [...FRESH, 'cage', 'eggs', 'cham', 'choco', 'up'];
const LIKES = { m: ['treasures', 'belts'], n: ['giants', 'cage'], r: ['flies', 'jam'], f: ['jam', 'flies'], c: ['keys', 'treasures'], p: ['vases', 'eggs'], v: ['timers', 'giants'], t: ['belts', 'vases'], d: ['treasures', 'timers'], l: ['keys', 'cage'], s: ['up', 'flies'] };
const DUO = [];
{
  const seen = Object.fromEntries(STARS.map((k, i) => [k, i - 40]));
  for (let c = 0; c < CHAPTERS.length; c++) {
    if (c < NEW_FROM) { DUO.push([]); continue; }
    const known = STARS.filter(k => !FRESH.includes(k) || FRESH.indexOf(k) < c - NEW_FROM), like = LIKES[placeOf(c)], old = k => c - seen[k] + (like.includes(k) ? 3 : 0) - (DUO[c - 1].includes(k) ? 99 : 0);
    const twice = (a, k) => 30 * DUO.filter(d => d.includes(a) && d.includes(k)).length; // un duo déjà vu ne revient pas de sitôt
    const draw = (not, a) => known.filter(k => !not.includes(k)).sort((x, y) => old(y) - twice(a, y) - old(x) + twice(a, x) || STARS.indexOf(x) - STARS.indexOf(y))[0];
    const a = FRESH[c - NEW_FROM] ?? draw([]), b = draw([a, ...(FRESH[c - NEW_FROM] ? FRESH : [])], a) ?? draw([a], a); seen[a] = seen[b] = c; DUO.push([a, b]);
  }
}
/** [vedette, second bloc] du chapitre. */
export const duoOf = c => HABITS[c + 1]?.v ?? DUO[c];
export const BLOCKS = { treasures: 'Trésors cachés', giants: 'Géants', flies: 'Abeilles', jam: 'Confiture', belts: 'Tapis roulants', keys: 'Clés et portes', vases: 'Flacons', timers: 'Pétards', cage: 'Prisons de sucre', eggs: 'Œufs surprise', cham: 'Caméléons', choco: 'Chocolat', up: 'Monde à l\'envers', balloons: 'Ballons', bubbles: 'Bulles', chests: 'Coffres', rails: 'Petits trains', mirror: 'Miroir', fogs: 'Brume', hedgehogs: 'Hérissons', nuts: 'Noix', hens: 'Poules', tins: 'Boîtes en fer', lamps: 'Lampions' };
/** 0 normal, 1 difficile, 2 super difficile, 3 gardien (dernier niveau du chapitre). Même règle côté serveur (cb_submit_level). */
export const hardOf = n => { const p = n % PER; return p === 0 ? 3 : n < PER ? 0 : p === 17 ? 2 : p === 7 || p === 13 ? 1 : 0; };
export const HARD = ['', 'Difficile', 'Super difficile', 'Gardien'];
/** Pièces offertes à la première réussite. */
export const bonusOf = n => [0, 20, 40, 100][hardOf(n)];
/** Outil offert à la première réussite : un mélange au milieu du chapitre, un marteau pour le gardien. Même règle côté serveur. */
export const toolOf = n => ({ 10: 'shuffle', 0: 'hammer' })[n % PER] ?? null;
/** Niveau où chaque nouveauté apparaît, avec son conseil. */
export const NEWS = {
  special: [3, 'Aligne 4 bonbons pour créer un rayé qui vide toute une ligne.'],
  jelly: [4, 'La neige fond quand tu détruis le bonbon posé dessus. Si elle est prise dans la glace bleue, il faut deux coups.'],
  crates: [2, 'Les caramels se cassent quand tu fais un alignement juste à côté.'],
  cherries: [10, 'Vide les cases sous la cerise pour la faire tomber tout en bas.'],
  choco: [13, 'Casse le chocolat en faisant un alignement à côté. Si tu n\'en casses pas pendant un coup, il s\'étend !'],
  boss: [20, 'Le gardien ne craint que les bonbons spéciaux : chaque effet lui retire un cœur. Tous les 3 coups, il lance un caramel.'],
  cage: [23, 'Un bonbon pris dans le sucre filé ne bouge pas. Aligne-le avec ses voisins pour le libérer.'],
  eggs: [43, 'Casse l\'œuf surprise par des alignements voisins : un bonbon spécial en sort !'],
  cham: [63, 'Le caméléon change de couleur à chaque coup. La pastille montre sa prochaine couleur.'],
  up: [83, 'Monde à l\'envers : ici, les bonbons tombent vers le haut !'],
  treasures: [101, 'Un trésor est caché sous la neige. Efface toute la neige qui le recouvre pour le trouver !'],
  giants: [121, 'Ce géant prend plusieurs cases. Fais des alignements à côté pour l\'user : le chiffre montre les coups qui restent.'],
  flies: [141, 'L\'abeille change de bonbon à chaque coup. Aligne le bonbon où elle s\'est posée pour l\'attraper !'],
  jam: [161, 'Fais un alignement qui touche la confiture : elle s\'étale sur toutes les cases du coup.'],
  belts: [181, 'Le tapis roulant avance d\'une case après chaque coup. Prévois où iront les bonbons !'],
  keys: [201, 'Casse les clés avec des alignements à côté. La dernière ouvre toutes les portes !'],
  vases: [221, 'Un flacon ne se casse qu\'avec un alignement de sa couleur, juste à côté. Les bonbons spéciaux le cassent aussi.'],
  timers: [241, 'Le pétard perd un point à chaque coup. Fais-le disparaître avant zéro, sinon c\'est perdu !'],
  balloons: [301, 'Chaque alignement à côté gonfle le ballon. Au troisième coup, il éclate et casse tout autour de lui !'],
  alive: [361, 'Certains géants sont vivants ! L\'un marche après chaque coup, l\'un lance un bonbon spécial quand on le touche, l\'autre se coupe en deux.'],
  bubbles: [401, 'La bulle monte d\'une case après chaque coup. Éclate-la avec un alignement à côté : arrivée en haut, elle repart d\'en bas !'],
  fogs: [501, 'La brume cache une partie du plateau. Récolte les bonbons de sa couleur : à zéro, elle se lève et montre sa surprise !'],
  hedgehogs: [561, 'Le hérisson dort un coup sur deux. En boule, rien ne l\'atteint : attrape-le avec un alignement voisin quand il est réveillé !'],
  chests: [621, 'Chaque cadenas s\'ouvre avec un alignement de sa couleur, juste à côté. Le coffre ouvert t\'offre deux bonbons spéciaux !'],
  nuts: [681, 'Un premier alignement à côté ouvre la noix. Croque-la avec un second avant qu\'elle se referme : le chiffre montre les coups qui restent.'],
  hens: [761, 'Tous les 3 coups reçus, la poule pond 3 œufs dorés sur le plateau. Ramasse-les avec des alignements à côté !'],
  rails: [841, 'Le train avance d\'une case à chaque alignement fait à côté de lui. Conduis-le jusqu\'au drapeau vert !'],
  tins: [921, 'La boîte en fer résiste aux alignements. Seul un bonbon spécial peut l\'ouvrir !'],
  mirror: [1021, 'Le miroir recopie ton alignement de l\'autre côté du plateau. Joue à gauche pour casser à droite !'],
  lamps: [1121, 'Un alignement à côté allume le lampion. Quand toute la guirlande brille, elle s\'envole et laisse deux bonbons spéciaux !'],
};
export const TIPS = { 1: 'Glisse un bonbon vers son voisin pour en aligner 3.', 7: 'Un L ou un T donne un bonbon explosif : une petite bombe qui souffle tout autour d\'elle.', 5: '5 alignés donnent une boule magique : échange-la avec une couleur pour tout retirer.',
  6: 'Échange deux bonbons spéciaux entre eux pour un effet géant.', 8: 'Forme un carré de 4 : le bonbon-hélice s\'envole vers la case la plus utile. Échange-le avec un rayé ou un explosif pour qu\'il l\'emporte !' };
for (const [n, tip] of Object.values(NEWS)) TIPS[n] = tip;

// Grilles compactes : 2 bits par case, soit un chiffre hexadécimal pour deux cases, ligne après ligne.
export const pack = g => (g.join('') + '0').match(/../g).map(q => (+q[0] * 4 + +q[1]).toString(16)).join('');
const unpack = s => { const d = [...s].map(x => parseInt(x, 16).toString(4).padStart(2, '0')).join(''); return Array.from({ length: H }, (_, y) => d.substr(y * W, W)); };
const GRIDS = { j: 'jelly', c: 'crates', h: 'choco', e: 'eggs', k: 'cages', m: 'cham', t: 'timers', y: 'keys', a: 'gates', p: 'jam', b: 'flies', o: 'balloons', u: 'bubbles', d: 'hedgehogs', n: 'nuts', i: 'tins', l: 'lamps' };
const LISTS = ['cherries', 'up', 'boss', 'fuse', 'giants', 'treasures', 'belts', 'chests', 'rails', 'mirror', 'alive', 'fogs', 'hens'];
export function encode(L) {
  const o = { C: L.colors, M: L.moves, S: L.stars, G: L.goals };
  if (L.mask) o.x = pack(L.mask.map(r => [...r].map(c => (c === '.' ? 1 : 0)).join('')));
  for (const [k, name] of Object.entries(GRIDS)) if (L[name]) o[k] = pack(L[name]);
  for (const k of LISTS) if (L[k]) o[k] = L[k];
  if (L.vases) o.v = L.vases.join('').replace(/0+/g, z => 'z' + z.length + '.').replace(/z1\./g, '0');
  return o;
}
export function decode(o) {
  const L = { colors: o.C, moves: o.M, stars: o.S, goals: o.G };
  if (o.x) L.mask = unpack(o.x).map(r => [...r].map(c => (c === '1' ? '.' : '#')).join(''));
  for (const [k, name] of Object.entries(GRIDS)) if (o[k]) L[name] = unpack(o[k]);
  for (const k of LISTS) if (o[k]) L[k] = o[k];
  if (o.v) { const d = o.v.replace(/z(\d+)\./g, (_, n) => '0'.repeat(n)); L.vases = Array.from({ length: H }, (_, y) => d.substr(y * W, W)); }
  return L;
}
