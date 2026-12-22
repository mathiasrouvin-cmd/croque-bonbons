// Structure de l'aventure : 100 chapitres de 20 niveaux. Partagé par le jeu, le générateur et les tests.
import { W, H } from './engine.js';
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
/** Couleurs du décor : les cinq premières choisies à la main, les autres en tournant sur le cercle des teintes. */
const FIRST = [['#ffb3cf', '#ff8fb8'], ['#8fe3cf', '#5fcdb4'], ['#ffc56b', '#f5a53c'], ['#b7dc77', '#93c44c'], ['#c98f6b', '#a96c49']];
export const colorsOf = c => FIRST[c] ?? (c >= 90 ? [`hsl(${230 + c * 11 % 80} 42% 46%)`, `hsl(${230 + c * 11 % 80} 44% 36%)`] : [`hsl(${(c * 137.5) % 360 | 0} 62% 76%)`, `hsl(${(c * 137.5) % 360 | 0} 52% 64%)`]);
/** 0 normal, 1 difficile, 2 super difficile, 3 gardien (dernier niveau du chapitre). Même règle côté serveur (cb_submit_level). */
export const hardOf = n => { const p = n % PER; return p === 0 ? 3 : n < PER ? 0 : p === 17 ? 2 : p === 7 || p === 13 ? 1 : 0; };
export const HARD = ['', 'Difficile', 'Super difficile', 'Gardien'];
/** Pièces offertes à la première réussite. */
export const bonusOf = n => [0, 10, 20, 100][hardOf(n)];
/** Outil offert à la première réussite : un mélange au milieu du chapitre, un marteau pour le gardien. Même règle côté serveur. */
export const toolOf = n => ({ 10: 'shuffle', 0: 'hammer' })[n % PER] ?? null;
/** Niveau où chaque nouveauté apparaît, avec son conseil. */
export const NEWS = {
  special: [2, 'Aligne 4 bonbons pour créer un rayé qui vide toute une ligne.'],
  jelly: [4, 'La gelée turquoise disparaît quand tu détruis le bonbon posé dessus.'],
  crates: [7, 'Les caramels se cassent quand tu fais un alignement juste à côté.'],
  cherries: [10, 'Vide les cases sous la cerise pour la faire tomber tout en bas.'],
  choco: [13, 'Casse le chocolat en faisant un alignement à côté. Si tu n\'en casses pas pendant un coup, il s\'étend !'],
  boss: [20, 'Le gardien ne craint que les bonbons spéciaux : chaque effet lui retire un cœur. Tous les 3 coups, il lance un caramel.'],
  cage: [23, 'Un bonbon pris dans le sucre filé ne bouge pas. Aligne-le avec ses voisins pour le libérer.'],
  eggs: [43, 'Casse l\'œuf surprise par des alignements voisins : un bonbon spécial en sort !'],
  cham: [63, 'Le caméléon change de couleur à chaque coup. La pastille montre sa prochaine couleur.'],
  up: [83, 'Monde à l\'envers : ici, les bonbons tombent vers le haut !'],
  timers: [103, 'Le pétard perd un point à chaque coup. Fais-le disparaître avant zéro, sinon c\'est perdu !'],
};
export const TIPS = { 1: 'Glisse un bonbon vers son voisin pour en aligner 3.', 3: 'Un L ou un T donne un bonbon explosif : une petite bombe qui souffle tout autour d\'elle.', 5: '5 alignés donnent une boule magique : échange-la avec une couleur pour tout retirer.',
  6: 'Échange deux bonbons spéciaux entre eux pour un effet géant.', 8: 'Forme un carré de 4 : le bonbon-hélice s\'envole vers la case la plus utile. Échange-le avec un rayé ou un explosif pour qu\'il l\'emporte !' };
for (const [n, tip] of Object.values(NEWS)) TIPS[n] = tip;

// Grilles compactes : 2 bits par case, soit un chiffre hexadécimal pour deux cases, ligne après ligne.
export const pack = g => (g.join('') + '0').match(/../g).map(q => (+q[0] * 4 + +q[1]).toString(16)).join('');
const unpack = s => { const d = [...s].map(x => parseInt(x, 16).toString(4).padStart(2, '0')).join(''); return Array.from({ length: H }, (_, y) => d.substr(y * W, W)); };
const GRIDS = { j: 'jelly', c: 'crates', h: 'choco', e: 'eggs', k: 'cages', m: 'cham', t: 'timers' };
export function encode(L) {
  const o = { C: L.colors, M: L.moves, S: L.stars, G: L.goals };
  if (L.mask) o.x = pack(L.mask.map(r => [...r].map(c => (c === '.' ? 1 : 0)).join('')));
  for (const [k, name] of Object.entries(GRIDS)) if (L[name]) o[k] = pack(L[name]);
  for (const k of ['cherries', 'up', 'boss', 'fuse']) if (L[k]) o[k] = L[k];
  return o;
}
export function decode(o) {
  const L = { colors: o.C, moves: o.M, stars: o.S, goals: o.G };
  if (o.x) L.mask = unpack(o.x).map(r => [...r].map(c => (c === '1' ? '.' : '#')).join(''));
  for (const [k, name] of Object.entries(GRIDS)) if (o[k]) L[name] = unpack(o[k]);
  for (const k of ['cherries', 'up', 'boss', 'fuse']) if (o[k]) L[k] = o[k];
  return L;
}
