// Chapitre 80 « Citadelle Éclair » (1581 à 1600) : le tonnerre qui arrivait toujours en retard.
// Depuis que le monde est monde, Zig l'éclair entre le premier, tout le monde fait « ooooh », et Baoum le tonnerre arrive après, quand on ne regarde plus.
// Ampérine, inventrice d'électricité au caramel, a un chronomètre et un pari : ce soir, ils arriveront ENSEMBLE. Son idée est juste : plus l'orage est près, plus
// le tonnerre arrive vite. Il suffit donc d'attirer l'orage pile au-dessus de la citadelle ! Le chapitre est un compte à rebours, de dix-neuf secondes à zéro.
// On compte (1581), Mamie Dynamo part chercher l'orage en dirigeable (1582), on fabrique la pile, l'épuisette, les câbles, la prise et la bobine (1583-1587), l'ampoule s'allume (1588),
// les plombs sautent (1589), on voit la citadelle entière (1590), le pylône, la ganache, la cage de Faraday (1591-1593), un nuage d'essai (1594), les cheveux se dressent (1595),
// le laboratoire (1596), on hisse le Grand Mât (1597). L'orage est là, tout se tait (1598), les deux partent en même temps (1599)… et zéro (1600) !
// Silhouettes = images : l'éclair, le dirigeable, la pile couchée, l'épuisette, trois tours et deux câbles, la prise, la bobine, l'ampoule, le fil coupé, la citadelle,
// le pylône, la casserole, la cage à anneau, le nuage, une tête aux cheveux dressés, le toit et sa cheminée, le mât et ses haubans, la manche à air qui pend, deux tours et leur pont, Baoum.
// Caisses : le goûter du dirigeable (1582), le pied des tours (1585), le socle du pylône (1591), le pied de la manche à air (1598). Géants : 1596 seulement.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['lamps', 'keys'],
  couleurs: { cadre: '#eadbff', ombre: '#3c1a70', panneau: '#8d63d6', ciel: '#fff8e2', ciel2: '#ddd0f7', sol: '#a795d6', contour: '#5a2fa0', carte: ['#ffd98a', '#a57fe0'] },
  // l'orage : un gros nuage bleu pâle, un éclair orange qui en tombe
  embleme: '<path d="M24 58Q4 56 6 38 9 23 25 25 31 5 52 7 71 8 75 25 94 25 95 42 94 58 76 58Z" fill="#b9d6ff" INK/><path d="M50 32H74L61 55H79L38 98 47 68H28Z" fill="#ff8a1c" INK/>',
};
export default [
  // --- Dix-neuf secondes de retard ---
  { nom: 'Compte jusqu\'à dix-neuf', idee: 'La trace de Zig est restée dans le ciel : gratte le large coude du milieu pour trouver ses deux trésors, puis descends allumer la pointe.', couleurs: 5, coups: 19, tresors: [[1, 4, 3, 3], [5, 4, 3, 3]], buts: { lamps: true, treasures: true },
    en: 'Count to Nineteen', conte: ['Zig l\'éclair passe : oooh ! Dix-neuf secondes plus tard, Baoum : « J\'ai raté quoi ? »', 'Zig the lightning goes by: oooh! Nineteen seconds later, Baoum: "What did I miss?"'],
    plan: [
      '   ______',
      '   ______',
      '  ______ ',
      ' ______  ',
      ' ________',
      '_________',
      '________ ',
      '   _____ ',
      '  _____  ',
      ' LLLLL   ',
      'LLLLL    '],
    sur: [N, '...mmmmmm', '..mmmmmm.', N, N, N, N, N, N, N, N],
    fond: [N, N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', N, N, N, N] },

  { nom: 'Le dirigeable de Mamie Dynamo', idee: 'Tout monte avec le dirigeable : le goûter est calé au plafond, crève les caisses par en dessous et gratte les deux ailerons.', couleurs: 5, coups: 25, envers: true, buts: { crates: true, jelly: true },
    en: 'Granny Dynamo\'s Airship', conte: ['Mamie Dynamo part chercher l\'orage. Elle a pris des sandwichs, au cas où il aurait faim.', 'Granny Dynamo is off to fetch the storm. She packed sandwiches in case it is hungry.'],
    plan: [
      '__ 33333 ',
      '__3333333',
      _, _, _, _, _, _,
      '__ _____ ',
      '   ____  ',
      '   ____  '],
    fond: ['JJ.......', 'JJ.......', 'JJ.......', N, N, N, 'JJ.......', 'JJ.......', 'JJ.......', '...JJJJ..', '...JJJJ..'] },

  // --- On fabrique ---
  { nom: 'Le plus et le moins', idee: 'Une pile couchée, son grand plus fermé à clé, et du chocolat qui remonte : creuse vers les clés sans laisser filer les étincelles.', couleurs: 5, coups: 22, buts: { keys: true, choco: true, flies: true },
    en: 'The Plus and the Minus', conte: ['Une pile au chocolat : le plus est délicieux, le moins aussi. Ampérine note tout.', 'A chocolate battery: the plus is delicious, and so is the minus. Ampérine notes it down.'],
    plan: [
      '________ ',
      '________ ',
      '________ ',
      '___GGG___',
      '_GGGGGGG_',
      '_GGGGGGG_',
      '___GGG___',
      '_________',
      'XXX__XXX ',
      'XXXXXXXX ',
      'KXXXXXXK '],
    sur: ['bbb..bbb.', 'bbb..bbb.', N, N, N, N, N, N, N, N, N] },

  { nom: 'L\'épuisette à nuages', idee: 'Quelque chose gonfle dans le filet : récolte du bleu pour lever la brume, puis fais éclater les ballons en chaîne le long du manche.', couleurs: 5, coups: 20, buts: { balloons: true, jelly: true },
    en: 'The Cloud Net', conte: ['Un nuage, ça s\'attrape par-derrière, en sifflotant. Celui-ci a éternué. Raté !', 'You catch a cloud from behind, whistling softly. This one sneezed. Missed!'],
    plan: [
      ' _____   ',
      '_______  ',
      '_OOOOO__ ',
      '_OOOOO__ ',
      '_OOOOO__ ',
      '_______  ',
      ' _______ ',
      '   ______',
      '     ____',
      '     ____',
      '      ___'],
    fond: [N, N, N, N, N, N, N, '...JJJJJJ', '.....JJJJ', '.....JJJJ', '......JJJ'],
    brume: { compte: [[4, 18]], zone: [N, '.11111...', '.11111...', '.11111...', '.11111...', N, N, N, N, N, N] } },

  { nom: 'Trois tours, deux câbles', idee: 'Les câbles avancent d\'un cran à chaque coup et relient les tours : prépare ta couleur dans l\'une, livre-la dans l\'autre.', couleurs: 5, coups: 25, tapis: [[3, 1], [6, -1]], buts: { crates: true, jelly: true },
    en: 'Three Towers, Two Cables', conte: ['Le câble amène le courant, le courrier, et la voisine d\'en face, qui dit bonjour.', 'The cable brings the current, the mail, and the lady next door, who says hello.'],
    plan: [
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _,
      '__ ___ __',
      '__ ___ __',
      _,
      '__ ___ __',
      '__ ___ __',
      '22 222 22',
      '22 222 22'],
    fond: ['jj.....jj', 'jj.....jj', 'jj.....jj', N, 'jj.....jj', 'jj.....jj', N, N, N, N, N] },

  { nom: 'La prise fait des bulles', idee: 'Les hérissons bouchent la prise et les bulles poussent dessous : ouvre le passage dès qu\'ils se réveillent, elles fileront par les broches.', couleurs: 5, coups: 20, buts: { hedgehogs: true, bubbles: true },
    en: 'The Plug Is Bubbling', conte: ['Ampérine a branché la limonade. Les hérissons du voisin sont tout ébouriffés.', 'Ampérine plugged in the lemonade. The neighbour\'s hedgehogs are all frizzy.'],
    plan: [
      ' __   __ ',
      ' __   __ ',
      ' __   __ ',
      _, _, _,
      'HHHhhhHHH',
      'HHHhhhHHH',
      ' HHhhhHH ',
      '  UUUUU  ',
      '   UUU   '] },

  // 7. DIFFICILE
  { nom: 'La grande bobine', idee: 'La poule couve au cœur de la bobine, le fil rouge à gauche et le fil bleu à droite : dévide un côté pour lui faire de la place.', couleurs: 5, coups: 21, poules: [[4, 5]], buts: { golden: 12, vases: true },
    en: 'The Great Big Coil', conte: ['Mille tours de fil, à la main. Au neuf centième, une poule s\'est installée dedans.', 'A thousand turns of wire, by hand. At nine hundred, a hen moved in.'],
    plan: [
      _, _, _,
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '_________',
      'aaa___eee',
      'aaa___eee'] },

  // 8. REPOS
  { nom: 'L\'ampoule au miel', idee: 'Une pause : le petit train suit le filament, joue tout contre ses rails et la lumière vient toute seule.', couleurs: 5, coups: 17, rails: [[[2, 7], [2, 2], [6, 2], [6, 8]]], buts: { rails: true, jelly: true },
    en: 'The Honey Light Bulb', conte: ['Elle s\'allume ! Baoum en pleure de joie. Douze secondes après tout le monde.', 'It lights up! Baoum weeps for joy. Twelve seconds after everybody else.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '   ___   '],
    fond: [N, '.JJJJJJJ.', N, N, '...JJJ...', '...JJJ...', '...JJJ...', '.JJJJJJJ.', '..JJJJJ..', '..JJJJJ..', '...JJJ...'] },

  { nom: 'Les plombs ont sauté', idee: 'Le fil fait deux virages et tout est dans le bas : défais les rubans du milieu, puis fabrique tes bonbons spéciaux pour les plombs en fer.', couleurs: 5, coups: 25, buts: { nuts: true, tins: true, cages: true },
    en: 'Who Blew the Fuse?', conte: ['Pouf, tout noir ! « C\'est pas moi », dit Baoum. Dix secondes après.', 'Poof, all dark! "It wasn\'t me," says Baoum. Ten seconds later.'],
    plan: [
      _, _, _,
      '    _____',
      _, _, _,
      '_____    ',
      '_________',
      'TT_NNNNNN',
      'TT_NNNNNN'],
    sur: [N, N, N, N, 'KKKKK....', 'KKKKK....', N, N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'La Citadelle Éclair', idee: 'La voilà, ses tours, sa flèche et sa grande porte : éteins les deux fenêtres qui crépitent, puis coule le caramel des toits jusqu\'à la herse dorée.', couleurs: 5, coups: 25, meche: 13, buts: { jam: 72, timers: true },
    en: 'The Lightning Citadel', conte: ['Quatre cents marches, un toit en caramel, et le paratonnerre où sèche le linge.', 'Four hundred steps, a caramel roof, and a lightning rod to dry the laundry on.'],
    plan: [
      '    _    ',
      '_  ___  _',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _, _, _, _],
    sur: [N, N, N, N, N, '.tt...tt.', '.tt...tt.', '...KKK...', '..KKKKK..', '..KKKKK..', '..KKKKK..'],
    fond: ['....c....', '...ccc...', N, N, N, N, N, N, N, N, N] },

  // --- L'orage approche ---
  { nom: 'Un pylône bien rangé', idee: 'Quatre coffres pendent aux bras du pylône : choisis lequel ouvrir d\'abord, ses cadeaux aideront à casser le socle.', couleurs: 5, coups: 20, coffres: [[0, 1, [0, 2, 3]], [7, 1, [1, 3, 4]], [0, 5, [4, 1, 3]], [7, 5, [0, 2, 4]]], buts: { chests: true, crates: true },
    en: 'A Very Tidy Pylon', conte: ['Dans le premier coffre : les vis. Dans le deuxième : la clé du premier. Bravo.', 'In the first chest: the screws. In the second: the key to the first. Well done.'],
    plan: [
      '   ___   ',
      _, _, _,
      '  _____  ',
      _, _, _,
      ' _______ ',
      '_3333333_',
      '_3333333_'] },

  { nom: 'La ganache a débordé', idee: 'La casserole déborde et les lampions sont tout au fond : traverse la ganache d\'un côté, puis glisse-toi dessous pour allumer le dernier.', couleurs: 5, coups: 20, buts: { choco: true, lamps: true },
    en: 'The Ganache Boiled Over', conte: ['Baoum a ri trop près de la casserole. Toute la cuisine est à lécher. Quel dommage !', 'Baoum laughed too near the pan. The whole kitchen needs licking. What a shame!'],
    plan: [
      '_______  ',
      '_______  ',
      '_______  ',
      '_________',
      '_XXXXX___',
      'XXXXXXX__',
      'XXXXXXX  ',
      'XXXXXXX  ',
      'XXXXXXX  ',
      'LLLLLLL  ',
      ' LLLLL   '] },

  // 13. DIFFICILE
  { nom: 'La cage de Faraday', idee: 'Un couvercle de rubans, une grille dessous, et les clés tout au fond : perce un seul côté pour descendre jusqu\'au premier coin, puis longe les œufs.', couleurs: 5, coups: 23, buts: { keys: true, eggs: true, flies: true, jelly: true },
    en: 'The Faraday Cage', conte: ['Dans une cage, la foudre ne peut rien. Ampérine y est, ravie. Et la porte, au fait ?', 'Inside a cage, lightning cannot touch you. Ampérine is delighted. Now, where is the door?'],
    plan: [
      '   ___   ',
      '   _ _   ',
      ' _______ ',
      _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      'FFFFFFFFF',
      'KFFFFFFFK'],
    sur: [N, N, N, 'bbb...bbb', 'bbb...bbb', 'KKKKKKKKK', 'KK.....KK', 'KK.....KK', 'KK.....KK', N, N],
    fond: [N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', '.JJJJJJJ.'] },

  // 14. REPOS
  { nom: 'Un tout petit nuage d\'essai', idee: 'Une pause : les ballons s\'entassent sous le nuage, leur souffle ouvre la route aux cerises.', couleurs: 5, coups: 18, cerises: 9, buts: { balloons: true, cherries: 9 },
    en: 'One Tiny Test Cloud', conte: ['Un petit nuage vient essayer. Il pleut neuf cerises, il rougit, il recommence.', 'A little cloud comes to practise. It rains nine cherries, blushes, and tries again.'],
    plan: [
      '    ___  ',
      ' _______ ',
      _, _, _, _, _,
      ' OOOOOOO ',
      '  OOOOO  ',
      '  OOOOO  ',
      '   OOO   '] },

  { nom: 'Tous les cheveux debout', idee: 'La brume cache la mousse du visage et les hérissons font la barbe : récolte du jaune partout, puis guette ceux qui ouvrent l\'œil.', couleurs: 5, coups: 25, buts: { hedgehogs: true, jelly: true },
    en: 'Hair Standing on End', conte: ['L\'orage approche : tout le monde est coiffé en brosse. Même le chat. Même la brosse.', 'The storm is close: everyone\'s hair is on end. Even the cat\'s. Even the hairbrush\'s.'],
    plan: [
      '_  _ _  _',
      '__ ___ __',
      _, _, _, _, _, _,
      ' HHhhhHH ',
      ' HHhhhHH ',
      '  _____  '],
    fond: [N, N, N, '..JJJJJ..', '..jjjjj..', '..jjjjj..', '..jjjjj..', N, N, N, N],
    brume: { compte: [[2, 22]], zone: [N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N, N] } },

  { nom: 'Le laboratoire sous le toit', idee: 'Un nuage captif lance un bonbon spécial chaque fois qu\'on le touche : chatouille-le pour vider les étagères de flacons.', couleurs: 5, coups: 18, geants: [[3, 5, 3, 2, 8, 'cadeau']], buts: { giants: true, vases: true },
    en: 'The Laboratory Under the Roof', conte: ['Un nuage d\'orage dans le grenier ! Il fait des étincelles dès qu\'on le chatouille.', 'A storm cloud in the attic! It throws out sparks whenever you tickle it.'],
    plan: [
      '    _  __',
      '   ___ __',
      '  _______',
      ' ________',
      _, _, _,
      'cccbbbaaa',
      'cccbbbaaa',
      'dddbbbeee',
      'dddbbbeee'] },

  // 17. SUPER DIFFICILE
  { nom: 'Hissez le Grand Mât', idee: 'Le côté droit est tout en fer : joue à gauche, le miroir frappera en face, et garde la poule et les bulles pour souffler entre deux coups.', couleurs: 5, coups: 23, miroir: true, poules: [[1, 7]], buts: { tins: true, golden: 21, bubbles: true },
    en: 'Raise the Great Mast', conte: ['Oh hisse ! Il est plus haut que la citadelle. Un oiseau réserve déjà la chambre du haut.', 'Heave-ho! It is taller than the citadel. A bird is already booking the top room.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _,
      '______TTT',
      '______TTT',
      '______TTT',
      'UUUUUUTTT'] },

  // 18. REPOS
  { nom: 'Plus un souffle de vent', idee: 'Une pause : la manche à air pend, tout endormie. Défais ses rubans à droite, puis libère le pied du poteau.', couleurs: 5, coups: 25, buts: { cages: true, crates: true },
    en: 'Not a Breath of Wind', conte: ['L\'orage est juste au-dessus. Chut… Baoum retient son souffle. Deux secondes.', 'The storm is right overhead. Hush… Baoum is holding his breath. Two seconds.'],
    plan: [
      '_______  ',
      _, _, _,
      '___ _____',
      '___ _____',
      '___ _____',
      '___ _____',
      '___ ____ ',
      '222 ____ ',
      '222 ___  '],
    sur: [N, N, N, N, N, '....kkkkk', '....kkkkk', N, '....kkkk.', '....kkkk.', N] },

  // --- Ensemble ! ---
  { nom: 'À vos marques, tous les deux', idee: 'Zig est sur la tour de gauche, Baoum sur celle de droite : étale le caramel d\'un bout à l\'autre du pont et fouille les deux caves.', couleurs: 5, coups: 24, tresors: [[0, 8, 3, 2], [6, 8, 3, 2]], buts: { jam: 67, treasures: true },
    en: 'On Your Marks, Both of You', conte: ['Zig a mis ses baskets, Baoum a mis les siennes. À l\'envers, mais il les a mises.', 'Zig has put on his trainers, Baoum has too. On the wrong feet, but they are on.'],
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___'],
    fond: ['ccc......', 'ccc......', N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'] },

  // 20. GARDIEN
  { nom: 'Zéro seconde, et baoum !', idee: 'Baoum retient son souffle : ouvre ses deux yeux en coffre, casse les noix de sa barbe sous sa bouche en zéro, et chatouille-le à coups de bonbons spéciaux.', couleurs: 5, coups: 25, coffres: [[1, 2, [0, 2]], [6, 2, [1, 3]]], buts: { boss: 18, nuts: true, chests: true },
    en: 'Zero Seconds, and Boom!', conte: ['Trois, deux, un… OOOH-BAOUM ! Ensemble ! Toute la citadelle s\'embrasse.', 'Three, two, one… OOOH-BOOM! Together! The whole citadel is hugging.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      _,
      '__NNNNN__',
      ' NNNNNNN ',
      '  _____  '] },
];
