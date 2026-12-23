// Chapitre 89 « Cap Pamplemousse » (1761 à 1780) : y a-t-il quelqu'un au bout du monde ?
// Au pied du vieux cap, Perrine la cartographe repêche une bouteille (1). Dedans, une écriture d'enfant : « Y a-t-il quelqu'un au bout du monde ? Répondez-moi. »
// Justement, il reste un blanc au bord de sa carte. Elle embarque sur Le Grand Zeste, le plus gros paquebot du port (2 à 4), avec Allô, l'opérateur radio, qui capte tout de travers (5).
// À chaque escale, la même réponse : « Le bout du monde ? Ah non, c'est plus loin, là-bas ! » Au marché flottant (6), après le détroit (7), chez les dauphins (8), d'un fuseau à l'autre (9).
// La carte se remplit (10), l'exercice de chaloupes dérape (11), la purée de pois tombe (12), le courrier attend au port des grues (13), une carte postale (14), la boussole perd le nord (15),
// on passe d'hier à demain (16), puis c'est la grande houle (17). L'eau se calme (18). Perrine roule sa carte pour la ranger… et les deux bords se touchent (19) : le bout du monde, c'est le cap d'où elle est partie !
// Et l'écriture d'enfant, c'était la sienne, à six ans : la bouteille a fait le tour, elle aussi. Au pied du Vieux Cap, elle peut enfin répondre : « Oui. Il y a moi. » (20)
// Une silhouette par étape : le quai en escalier, les trois cheminées, le paquebot qui se dégage, la piscine penchée, le poste de radio, le canal, le détroit en chicane, la queue du dauphin, le réveil,
// le globe sur son pied, la chaloupe et ses six rames, la soupière, la grue, le timbre, la rose des vents, la ligne de date, la vague, le soleil et son reflet, la carte roulée, le Vieux Cap de profil.
// Hérissons = ceux qui dorment pendant que les autres veillent (9, 20) ; noix = les continents (10, 19) ; chocolat = l'écume brune (8, 17). Géant : le paquebot (3), un seul. Caisses : 6, 14 et 18.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['lamps', 'treasures'],
  couleurs: { cadre: '#cfeaf7', ombre: '#123f63', panneau: '#4c9fc4', ciel: '#fff1ea', ciel2: '#c9e8f2', sol: '#7dbfd0', contour: '#1f6a92', carte: ['#ffb79c', '#2f8fb3'] },
  // un paquebot : la coque corail, le pont crème et ses hublots, deux cheminées, une vague
  embleme: '<path d="M30 14H46V42H30ZM56 14H72V42H56Z" fill="#ff8a1f" INK/><path d="M30 14H46V23H30ZM56 14H72V23H56Z" fill="#17304a" INK/><path d="M18 38H82V60H18Z" fill="#fff3d6" INK/><path d="M3 56H97L82 90H18Z" fill="#e8512e" INK/><g fill="#17304a"><circle cx="34" cy="48" r="5"/><circle cx="50" cy="48" r="5"/><circle cx="66" cy="48" r="5"/></g><path d="M14 71H87" fill="none" stroke="#fff3d6" stroke-width="6"/>',
};
export default [
  // --- L'appareillage ---
  { nom: 'Toc, toc, toc contre la jetée', idee: 'Deux vagues glissent en sens contraires devant le quai : sers-toi d\'elles pour amener les bonnes couleurs aux lanternes, et allume-les toutes.', couleurs: 5, coups: 16, tapis: [[5, 1], [7, -1]], buts: { lamps: true, jelly: true },
    en: 'Knock, Knock on the Jetty', conte: ['Perrine repêche une bouteille : « Y a-t-il quelqu\'un au bout du monde ? »', 'Perrine fishes out a bottle: "Is there anybody at the end of the world?"'],
    plan: [
      '___      ',
      '____     ',
      '_____    ',
      '______   ',
      '_______  ',
      _, _, _,
      '_LL___LL_',
      '_LL___LL_',
      '_LL___LL_'],
    fond: ['JJJ......', 'JJJJ.....', 'JJJjj....', N, N, N, N, N, 'J..JJJ..J', 'J..JJJ..J', 'J..JJJ..J'] },

  { nom: 'Le Grand Zeste a trois cheminées', idee: 'Trois malles dorment à fond de cale : celle du milieu se dégage tout de suite, les autres sont coincées sous le sirop rouge et le sirop vert.', couleurs: 5, coups: 23, tresors: [[1, 8, 2, 2], [6, 8, 2, 2], [3, 9, 3, 2]], buts: { vases: true, treasures: true },
    en: 'The Grand Zeste Has Three Funnels', conte: ['Le bout du monde ? Il manque sur sa carte ! Perrine monte à bord du Grand Zeste.', 'The end of the world? It is missing from her map! Perrine boards the Grand Zeste.'],
    plan: [
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      'aaa___ddd',
      'aaa___ddd',
      'aaa___ddd',
      ' aa___dd ',
      '  _____  '],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..'] },

  { nom: 'On a oublié de larguer les amarres', idee: 'Le paquebot tire sur ses cordages : pousse-le par le pont ou par la quille, dénoue les deux amarres, et laisse filer les remous.', couleurs: 5, coups: 23, geants: [[2, 4, 5, 2, 8]], buts: { giants: true, bubbles: true, cages: true },
    en: 'Someone Forgot to Untie the Ropes', conte: ['Tuuut ! Le Grand Zeste avance… et le quai avance avec lui. Les cordes, voyons !', 'Toot! The Grand Zeste moves off… and so does the quay. The ropes, for goodness\' sake!'],
    plan: [
      '   ______',
      '   ______',
      _, _, _, _, _, _, _,
      'UUUUUU   ',
      'UUUUUU   '],
    sur: [N, N, N, N, N, N, 'KKK...KKK', 'KKK...KKK', 'KKK...KKK', N, N] },

  { nom: 'La piscine penche à bâbord', idee: 'Le bateau tangue : les ballons de plage ont glissé dans deux coins opposés, et leur souffle chasse les guêpes et rince les coins que l\'on atteint mal.', couleurs: 5, coups: 18, buts: { balloons: true, flies: true, jelly: true },
    en: 'The Pool Is Leaning to Port', conte: ['À bord, il y a une piscine. Elle va à gauche, à droite, et parfois dans les transats.', 'There is a pool on board. It goes left, right, and sometimes into the deckchairs.'],
    plan: [
      '______   ',
      '_______  ',
      '________ ',
      _, _, _, _, 
      '_OO______',
      ' OO___OO_',
      '  ____OO_',
      '   ______'],
    sur: [N, N, N, '..bbbbbbb', '..bbbbbbb', '..bbbbbbb', N, N, N, N, N],
    fond: ['JJJJJJ...', 'JJJJJJJ..', 'JJJJJJJJ.', 'JJJJJJJJJ', N, N, 'JJJJJJJJJ', 'J.......J', '.JJJJJJJJ', '..JJJJJJJ', '...JJJJJJ'] },

  { nom: 'Allô, allô ? Ici le bout du monde', idee: 'Deux gros boutons à régler, chacun sur ses couleurs : ils t\'offrent de quoi percer les boîtes en fer et atteindre les clés du haut-parleur.', couleurs: 5, coups: 24, coffres: [[1, 3, [0, 2, 3]], [6, 3, [1, 3, 4]]], buts: { chests: true, jelly: true, tins: true },
    en: 'Hello, Hello? End of the World Here', conte: ['Allô, le radio, capte un message : « Bout du monde… plus loin… rapportez du pain. »', 'Allô, the radio man, picks up a message: "End of the world… further… bring bread."'],
    plan: [
      '  _____  ',
      '  _   _  ',
      _, _, _, _,
      '___GGG___',
      '___GGG___',
      'IT_GGG_TI',
      'KII___IIK',
      '__     __'],
    fond: [N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', N] },

  // --- « C'est plus loin, là-bas ! » ---
  { nom: 'Trois barques au marché flottant', idee: 'Le petit train de barques fait le tour du canal : pousse-le en jouant contre lui, puis dégage les étals bien emballés dans les deux coins.', couleurs: 5, coups: 23, rails: [[[1, 5], [7, 5], [7, 8], [1, 8]]], buts: { rails: true, crates: true, jelly: true },
    en: 'Three Boats at the Floating Market', conte: ['« Le bout du monde ? Ah non, c\'est plus loin, là-bas ! Je vous mets un melon ? »', '"The end of the world? Oh no, that\'s further on, over there! Care for a melon?"'],
    plan: [
      ' _______ ',
      _,
      '__ ___ __',
      '__ ___ __',
      _, _, _, _, _,
      '222___222',
      '333___333'],
    fond: [N, N, N, N, N, N, '.JJJJJJ..', '.JJJJJJ..', N, 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 7. DIFFICILE
  { nom: 'Rentrez le ventre, on passe', idee: 'Tout doit passer par le goulet : fais serpenter la confiture entre les deux falaises, éteins les cornes de brume du fond, et joue autour des poules, chacune dans son anse.', couleurs: 5, coups: 25, meche: 10, poules: [[7, 3], [0, 6]], buts: { jam: 62, timers: true, golden: 15 },
    en: 'Tummies In, We\'re Going Through', conte: ['Le détroit est très étroit. Tout le paquebot retient son souffle. Les poules aussi.', 'The strait is terribly narrow. The whole ship holds its breath. So do the hens.'],
    plan: [
      _, _,
      '   ______',
      '   ______',
      '   ______',
      _,
      '______   ',
      '______   ',
      '______   ',
      _, _],
    sur: [N, N, N, N, N, N, N, N, N, '.ttt.ttt.', N],
    fond: ['ccc......', N, N, N, N, N, N, N, N, N, N] },

  // 8. REPOS
  { nom: 'Les dauphins font la révérence', idee: 'Une pause : le dauphin plonge et sa queue change de couleur à chaque coup, profites-en pour chasser l\'écume de cacao.', couleurs: 5, coups: 17, buts: { choco: true, special: { r: 9 } },
    en: 'The Dolphins Take a Bow', conte: ['Ils sautent, ils saluent, ils replongent. Personne ne leur a rien demandé. Bravo !', 'They leap, they bow, they dive back in. Nobody asked them to. Bravo!'],
    plan: [
      '__     __',
      '____ ____',
      _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      _,
      'XX_____XX',
      'XXX___XXX',
      'XXXXXXXXX'],
    sur: [N, N, '.mmm.mmm.', '.mmm.mmm.', N, N, N, N, N, N, N] },

  { nom: 'Quelle heure est-il chez vous ?', idee: 'Il fait jour à gauche et nuit à droite : lève la nuit avec du bleu, et frappe chaque hérisson pendant qu\'il a les yeux ouverts.', couleurs: 5, coups: 26, buts: { hedgehogs: true, jelly: true },
    en: 'What Time Is It Over There?', conte: ['Un fuseau de plus, une heure de moins. La moitié du bateau dort, l\'autre déjeune.', 'One more time zone, one hour less. Half the ship is asleep, the other has lunch.'],
    plan: [
      '__  _  __',
      '___ _ ___',
      ' _______ ',
      _, _, _,
      '_____hHhH',
      'hHhH_HhHh',
      ' hHh_hHh ',
      ' _______ ',
      '__     __'],
    fond: [N, N, N, '.....jjjj', '.....jjjj', '.....jjjj', N, N, N, '.jjjjjjj.', 'JJ.....JJ'],
    brume: { compte: [[4, 15]], zone: [N, N, N, '.....1111', '.....1111', '.....1111', '.....1111', N, N, N, N] } },

  // 10. LE GRAND TABLEAU
  { nom: 'La mappemonde de Perrine', idee: 'Un globe à deux faces : chaque coup joué sur un hémisphère frappe aussi l\'autre. Ouvre les continents deux fois de suite, puis fais briller les mers.', couleurs: 5, coups: 22, miroir: true, buts: { nuts: true, jelly: true },
    en: 'Perrine\'s Globe', conte: ['Perrine dessine tout : les îles, les caps, les melons. Il reste un seul petit blanc.', 'Perrine draws it all: the islands, the capes, the melons. One small blank remains.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      'NNN___NNN',
      'NNN___NNN',
      'NNN___NNN',
      _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      ' _______ '],
    fond: [N, N, '...JJJ...', '...JJJ...', '...JJJ...', 'J..JJJ..J', 'JJJJJJJJJ', N, N, '...JJJ...', '.JJJJJJJ.'] },

  { nom: 'Tout le monde en chaloupe !', idee: 'La chaloupe vue du ciel, ses six rames dehors : vide les deux bancs de sirop pour atteindre les dernières lanternes, tout à l\'arrière.', couleurs: 5, coups: 20, buts: { lamps: true, vases: true },
    en: 'Everyone Into the Lifeboat!', conte: ['Ce n\'est qu\'un exercice ! La cheffe de bord a pris son parapluie et sa plante verte.', 'It is only a drill! The purser has brought her umbrella and her potted plant.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _,
      ' _______ ',
      ' _______ ',
      _,
      ' _______ ',
      ' LLL_LLL ',
      'eeeeeeeee',
      ' ccccccc ',
      '  LLLLL  '] },

  { nom: 'De la purée de pois, droit devant', idee: 'La soupière déborde : perce la croûte de gros pois par le milieu, ou par un côté, puis racle la purée jusqu\'au fond, sans oublier le couvercle.', couleurs: 5, coups: 21, buts: { eggs: true, jelly: true },
    en: 'Pea Soup Dead Ahead', conte: ['On n\'y voit plus rien : c\'est de la purée de pois. Le cuisinier a sorti sa louche.', 'We cannot see a thing: the fog is thick as pea soup. The cook fetches his ladle.'],
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      _, _,
      '_ _____ _',
      '_ _____ _',
      '_FFFFFFF_',
      '_FFFFFFF_',
      ' FFFFFFF ',
      '  FFFFF  '],
    fond: ['....J....', '..JJJJJ..', '.JJJJJJJ.', 'JJ.....JJ', 'JJ.....JJ', 'J.......J', 'J.......J', 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..'] },

  // 13. DIFFICILE
  { nom: 'La réponse est dans un conteneur', idee: 'Le filet de la grue retient tout le pied : dénoue-le, ou ouvre d\'abord les deux conteneurs pour que leurs bonbons spéciaux fassent le travail ?', couleurs: 5, coups: 23, coffres: [[5, 5, [0, 2, 3]], [7, 5, [1, 3, 4]]], buts: { chests: true, cages: true, flies: true },
    en: 'The Answer Is in a Container', conte: ['Le courrier du bout du monde est arrivé ! Dans une boîte. Parmi neuf mille boîtes.', 'Mail from the end of the world is here! In a box. Among nine thousand boxes.'],
    plan: [
      ' ________',
      _, _,
      '_____ _  ',
      '_____ _  ',
      _, _, _, _, _, _],
    sur: [N, N, N, N, 'KKKK.....', 'KKKK.....', 'KKKK.....', 'KKKKKbbbb', 'KKKKKbbbb', 'KKKKKbbbb', 'KKKKKbbbb'] },

  // 14. REPOS
  { nom: 'Bons baisers du grand bleu', idee: 'Une pause : une carte postale, son timbre en haut, l\'adresse sous scellés en bas. Gonfle les ballons de l\'image, leur souffle ouvrira le reste.', couleurs: 5, coups: 22, buts: { balloons: true, crates: true },
    en: 'Greetings from the Big Blue', conte: ['« Ici tout va bien. Il y a de l\'eau. Et derrière l\'eau, de l\'eau. Baisers, Perrine. »', '"All is well here. There is water. And behind the water, water. Love, Perrine."'],
    plan: [
      '_____ ___',
      '_____ ___',
      '_____ ___',
      '_____    ',
      _, _, _,
      '_OO______',
      '_OO__2222',
      '_OO__3333',
      '_____3333'] },

  // --- De l'autre côté ---
  { nom: 'La boussole a perdu le nord', idee: 'Les cerises cherchent le sud, les bulles cherchent le nord, et tout le monde se croise au milieu : dégage une branche à la fois.', couleurs: 5, coups: 20, cerises: 4, buts: { cherries: 4, bubbles: true, jelly: true },
    en: 'The Compass Has Lost Its North', conte: ['L\'aiguille tourne, tourne, puis montre Allô. Perrine la secoue. Elle remontre Allô.', 'The needle spins and spins, then points at Allô. Perrine shakes it. Allô again.'],
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      'UUU___UUU',
      ' UU___UU ',
      '   UUU   ',
      '   UUU   '],
    fond: [N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N] },

  { nom: 'Hier à gauche, demain à droite', idee: 'La ligne de date coupe le pont : les clés sont restées hier, sous les boîtes en fer, et tout ce qu\'elles ouvrent est déjà demain.', couleurs: 5, coups: 25, buts: { keys: true, tins: true, jelly: true },
    en: 'Yesterday Left, Tomorrow Right', conte: ['À gauche, c\'est hier. À droite, c\'est demain. Perrine déjeune deux fois, au milieu.', 'On the left, yesterday. On the right, tomorrow. Perrine has lunch twice, in between.'],
    plan: [
      _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ GGGG',
      '____ GGGG',
      'TTTT GGGG',
      'KTTK GGGG'],
    fond: [N, N, N, N, N, N, N, '.....JJJJ', '.....JJJJ', '.....JJJJ', '.....JJJJ'] },

  // 17. SUPER DIFFICILE
  { nom: 'Ça roule, ça tangue, ça valse', idee: 'Une vague énorme se dresse et retombe : retiens l\'écume de chocolat, fais descendre la confiture de la crête, et garde un œil sur les poules.', couleurs: 5, coups: 24, poules: [[1, 5], [7, 7]], buts: { choco: true, jam: 65, golden: 12 },
    en: 'It Rolls, It Pitches, It Waltzes', conte: ['La grande houle ! La soupe va à droite, les bols à gauche. Les poules, partout.', 'Here comes the big swell! Soup goes right, bowls go left. Hens go everywhere.'],
    plan: [
      '   ____  ',
      '  ______ ',
      ' ________',
      '______ __',
      '_____    ',
      '______   ',
      '________ ',
      _,
      _,
      'XXXXXXXXX',
      'XXXXXXXXX'],
    fond: ['...cccc..', N, N, N, N, N, N, N, N, N, N] },

  // 18. REPOS
  { nom: 'Plus un pli sur l\'eau', idee: 'Une pause : le soleil est posé sur l\'horizon et son reflet se cache dans une brume rose. Lève-la, puis dégage la petite barque endormie dessous.', couleurs: 5, coups: 23, buts: { jelly: true, crates: true },
    en: 'Not a Ripple on the Water', conte: ['Ce matin, la mer ne dit plus rien. Allô non plus. On entend le soleil se lever.', 'This morning, the sea has nothing to say. Nor has Allô. We can hear the sun rise.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _,
      ' _______ ',
      _,
      ' _______ ',
      '__22222__',
      ' _22222_ ',
      '   222   '],
    fond: [N, N, N, N, N, '..jjjjj..', '..jjjjj..', '..jjjjj..', '..jjjjj..', '..jjjjj..', '...jjj...'],
    brume: { compte: [[1, 15]], zone: [N, N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N] } },

  { nom: 'Les deux bords se touchent', idee: 'Perrine roule sa carte et les deux bords se rejoignent : gratte les deux rouleaux, le trésor est au bout de chacun, et casse les noix du milieu.', couleurs: 5, coups: 27, tresors: [[0, 7, 2, 4], [7, 7, 2, 4]], buts: { treasures: true, nuts: true },
    en: 'The Two Edges Meet', conte: ['Elle roule sa carte, et les deux bords se touchent : le bout du monde, c\'est chez elle !', 'She rolls up her map and the edges meet: the end of the world is her own home!'],
    plan: [
      '__     __',
      '__     __',
      _, _, _, _, _,
      '___NNN___',
      '__NNNNN__',
      '__NNNNN__',
      '__     __'],
    fond: [N, N, N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ'],
    sur: [N, N, N, N, N, N, N, 'kk.....kk', 'kk.....kk', 'kk.....kk', N] },

  // 20. GARDIEN
  { nom: 'Le Vieux Cap attendait la réponse', idee: 'Le Vieux Cap dort debout : réveille-le à coups de bonbons spéciaux, vide l\'encre bleue, et rallume toutes les lanternes de sa barbe.', couleurs: 5, coups: 20, buts: { boss: 24, vases: true, lamps: true },
    en: 'The Old Cape Was Waiting', conte: ['L\'écriture d\'enfant, c\'était la sienne ! Perrine répond enfin : « Oui. Il y a moi. »', 'The child\'s handwriting was her own! At last Perrine replies: "Yes. There is me."'],
    plan: [
      '____     ',
      '_____    ',
      '_______  ',
      '_____    ',
      '______   ',
      '________ ',
      '______   ',
      'eee______',
      'eeee__hHh',
      'eeee__HhH',
      'LLL___LLL'] },
];
