// Chapitre 82 « Ferme Chantilly » (1621 à 1640) : pas de rubans, pas de lait !
// Le matin de la fête du lait, les vaches les plus coquettes du pays croisent les pattes : plus une goutte tant que leurs réclamations ne seront pas
// exaucées. Duchesse, la meneuse, tend un cahier de vingt lignes au fermier Théodule, qui a jusqu'au soir. Un ruban, un miroir, de la crème de jour,
// un bain moussant (1-4), du foin bien coiffé (5), les poules qui signent aussi (6)… et voici les premières gouttes (7) ! Une balade en tracteur (8),
// des tresses (9), l'étable repeinte (10), le piquet de grève (11), un défilé de mode (12), un bidon qui se sauve (13), un milk-shake (14), les parfums (15),
// le fouet (16), les bijoux (17). On accroche les fanions (18), on monte la chantilly (19). Reste la ligne vingt, illisible, tachée de crème.
// Théodule finit par la déchiffrer : « Et que quelqu'un nous dise merci. » (20)
// Silhouettes = images : le ruban, le miroir à main, le pot à lait et son anse, la baignoire et sa mousse, la charrette de foin, la poule, l'entonnoir, un bec court et un bec long,
// le tracteur, les deux tresses, l'étable, la pancarte, l'escarpin, le sablier, le verre et sa paille, la bouteille, le fouet, le diadème, trois fanions, la pièce montée, la tête de Duchesse.
// Boîtes en fer = les bidons ; lampions = la fête et le brasero ; hérissons = les aiguilles du foin. Caisses : la semelle et le talon (12), les pointes des fanions (18). Géants : 10 et 13.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['lamps', 'choco'],
  couleurs: { cadre: '#fff0dc', ombre: '#6e3420', panneau: '#dd9c78', ciel: '#f4fbff', ciel2: '#ffe3cf', sol: '#9ccb74', contour: '#a35a38', carte: ['#ffe4c8', '#c97f58'] },
  // le bidon de lait de Duchesse : couvercle, col, deux anses, gros ventre crème et un nœud turquoise
  embleme: '<path d="M28 42Q8 42 14 66M72 42Q92 42 86 66" fill="none" INK/><path d="M36 22H64V34Q82 42 82 58V92H18V58Q18 42 36 34Z" fill="#fffaf0" INK/><rect x="30" y="7" width="40" height="17" rx="6" fill="#ff9a3c" INK/><path d="M50 62L26 48V78ZM50 62L74 48V78Z" fill="#17b3a6" INK/><circle cx="50" cy="63" r="8" fill="#ffd23f" INK/>',
};
export default [
  // --- Le cahier de réclamations ---
  { nom: 'Pas de rubans, pas de lait', idee: 'Un grand nœud de ruban : casse les œufs du nœud, puis descends le long des deux pans pour allumer tous les lampions.', couleurs: 5, coups: 17, buts: { lamps: true, eggs: true },
    en: 'No Ribbons, No Milk', conte: ['Duchesse la vache croise les pattes : vingt réclamations, ou plus une goutte !', 'Duchesse the cow crosses her legs: twenty demands, or not one more drop!'],
    plan: [
      '___   ___',
      '____ ____',
      _, _,
      '___FFF___',
      '__ FFF __',
      '  _FFF_  ',
      'L__   __L',
      'L__   __L',
      'L__   __L',
      'L__   __L'] },

  { nom: 'Ligne deux : un miroir', idee: 'Tout ce que tu joues à gauche se casse aussi à droite : creuse le chocolat pour atteindre les ballons du manche, puis fais briller tout le cadre.', couleurs: 5, coups: 21, miroir: true, buts: { choco: true, balloons: true, jelly: true },
    en: 'Line Two: a Mirror', conte: ['« Qui est la plus belle ? » Le miroir réfléchit. C\'est un peu son métier.', '"Who is the fairest?" The mirror reflects on it. That is its job, after all.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      'XXXX_XXXX',
      'XXXXXXXXX',
      ' XXXXXXX ',
      '   XXX   ',
      '   OOO   ',
      '   OOO   '],
    fond: ['..JJJJJ..', '.JJ...JJ.', 'JJ.....JJ', 'JJ.....JJ', N, N, N, N, N, '...JJJ...', '...JJJ...'] },

  { nom: 'La crème monte toute seule', idee: 'Ici tout remonte, même les clés : défais les rubans pour les atteindre, et le couvercle du pot s\'ouvrira sur la crème.', couleurs: 5, coups: 24, envers: true, buts: { keys: true, cages: true, jelly: true },
    en: 'The Cream Rises by Itself', conte: ['Crème de jour, crème de nuit… Théodule n\'a que de la crème de lait. Adjugé !', 'Day cream, night cream… Théodule only has dairy cream. Sold!'],
    plan: [
      ' GGGGG   ',
      'GGGGGGG  ',
      'K__K__K__',
      '_______ _',
      '_______ _',
      '_______ _',
      '_________',
      '_______  ',
      '_______  ',
      '_______  ',
      ' _____   '],
    sur: [N, N, '.KK.KK...', 'KKKKKKK..', 'KKKKKKK..', N, N, N, N, N, N],
    fond: ['.JJJJJ...', 'JJJJJJJ..', N, N, N, N, N, N, N, N, N] },

  { nom: 'Le savon a glissé dans la baignoire', idee: 'Les bulles montent du fond, les sels de bain sont rangés sur les deux bords : rouge à gauche, bleu à droite, et la crasse au milieu.', couleurs: 5, coups: 22, buts: { bubbles: true, vases: true, jelly: true },
    en: 'The Soap Slipped into the Tub', conte: ['Bain moussant pour toutes ! Huit vaches, une baignoire. Théodule prend sa douche.', 'Bubble bath for all! Eight cows, one tub. Théodule gets the splash.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _,
      'aaa___eee',
      'aaa___eee',
      'aaa___eee',
      _,
      ' UUUUUUU ',
      ' UUUUUUU ',
      ' __   __ '],
    fond: [N, N, N, N, N, '...JJJ...', '...JJJ...', 'JJJJJJJJJ', '.JJJJJJJ.', N, N] },

  { nom: 'Des aiguilles dans la charrette', idee: 'La poussière de foin cache un nid de hérissons : récolte du jaune pour la lever, et frappe ceux qui ont les yeux ouverts.', couleurs: 5, coups: 24, buts: { hedgehogs: true, special: { r: 6 } },
    en: 'Needles in the Hay Cart', conte: ['Ligne cinq : du foin bien peigné. Tiens, les aiguilles du foin ronflent !', 'Line five: nicely combed hay. Odd, the needles in this haystack are snoring!'],
    plan: [
      '   ____  ',
      '  ______ ',
      ' ________',
      ' ________',
      _,
      '___HhHhH_',
      '___hHhHh_',
      '___HhHhH_',
      ' Hh____hH',
      '  __  __ ',
      '  __  __ '],
    brume: { compte: [[2, 20]], zone: [N, N, N, N, '...11111.', '...11111.', '...11111.', '...11111.', N, N, N] } },

  // --- La traite ---
  { nom: 'Les poules signent aussi', idee: 'La poule du milieu pond si on joue tout contre elle ; la confiture part de sa crête et de sa queue : fais-les se rejoindre autour du nid.', couleurs: 5, coups: 25, poules: [[4, 5]], buts: { golden: 12, jam: 68 },
    en: 'The Hens Are Signing Too', conte: ['Les poules sont solidaires. Elles ont signé la pétition à la confiture.', 'The hens show solidarity. They signed the petition in jam.'],
    plan: [
      ' ___     ',
      '____   __',
      '____  ___',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  '],
    fond: ['.ccc.....', '.ccc...cc', '......ccc', N, N, N, N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'L\'écrémeuse à deux becs', idee: 'Les bidons en fer bouchent le bec court et le bec long : fabrique tes bonbons spéciaux dans l\'entonnoir, puis fais sortir les cerises.', couleurs: 5, coups: 22, cerises: 3, buts: { tins: true, cherries: 3, jelly: true },
    en: 'The Two-Spout Skimmer', conte: ['Une goutte ! Deux gouttes ! Et une cerise. Duchesse, on avait dit du lait.', 'One drop! Two drops! And a cherry. Duchesse, we did say milk.'],
    plan: [
      _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      'TT__ ____',
      'TT__ ____',
      '     __TT',
      '     __TT'],
    fond: [N, N, N, N, N, N, N, '..JJ.JJJJ', '..JJ.JJJJ', N, N] },

  // 8. REPOS
  { nom: 'Le tracteur fait taxi', idee: 'Une pause : le petit train traverse le capot, joue contre ses rails, et décrotte les deux roues au passage.', couleurs: 5, coups: 18, rails: [[[1, 4], [5, 4], [5, 6], [8, 6]]], buts: { rails: true, jelly: true },
    en: 'The Tractor Taxi', conte: ['Balade à l\'heure de pointe : trois vaches, deux canards, et le compteur qui tourne.', 'A ride at rush hour: three cows, two ducks, and the meter is running.'],
    plan: [
      '_____    ',
      '_____    ',
      '_____  __',
      _, _, _, _, _, _,
      '_____ ___',
      ' ___  ___'],
    fond: [N, N, N, N, N, N, N, 'JJJJJ....', 'JJJJJ.JJJ', 'JJJJJ.JJJ', '.JJJ..JJJ'] },

  { nom: 'Deux tresses bien serrées', idee: 'Les boîtes à barrettes attendent leurs couleurs en haut : leurs cadeaux t\'aideront à défaire les deux tresses, jusqu\'au bout.', couleurs: 5, coups: 24, coffres: [[1, 3, [0, 3]], [6, 3, [2, 4]]], buts: { cages: true, chests: true, flies: true },
    en: 'Two Very Tight Braids', conte: ['Théodule a appris à tresser sur son râteau. Le râteau est ravissant.', 'Théodule learned to braid on his rake. The rake looks lovely.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '____ ____',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___'],
    sur: [N, '..bbbbb..', '...bbb...', '...bbb...', N, N, N, 'KKK...KKK', 'KKK...KKK', 'KKK...KKK', N] },

  // 10. LE GRAND TABLEAU
  { nom: 'La plus belle étable du monde', idee: 'Un gros bidon trône entre deux tas de noix, sous un toit qui change de couleur : ouvre un tas, finis-le vite, puis passe à l\'autre.', couleurs: 5, coups: 23, buts: { giants: true, nuts: true, cham: true },
    en: 'The Finest Barn in the World', conte: ['Un lustre, des rideaux, un toit arc-en-ciel. Théodule dormirait bien ici, lui.', 'A chandelier, curtains, a rainbow roof. Théodule would gladly move in himself.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      '__ ___ __',
      '__ ___ __',
      _, _,
      'NN_____NN',
      'NN_____NN',
      'NNN___NNN'],
    sur: ['...mmm...', '..mmmmm..', '.mmmmmmm.', N, N, N, N, N, N, N, N],
    geants: [[3, 6, 3, 2, 7]] },

  // --- Théodule s'accroche ---
  { nom: 'Le piquet de grève', idee: 'La pancarte est fermée à clé, et les clés sont au bout du manche en chocolat : perce la barre brune, les lampions sont juste dessous.', couleurs: 5, coups: 25, buts: { keys: true, choco: true, lamps: true },
    en: 'The Picket Line', conte: ['Sur la pancarte : « MEUH ». C\'est clair, c\'est court, tout le monde est d\'accord.', 'The sign says "MOO". Clear, short, and everybody agrees.'],
    plan: [
      _, _,
      '__GGGGG__',
      '__GGGGG__',
      _,
      'XXXXXXXXX',
      'LLLXXXLLL',
      '   XXX   ',
      '   XXX   ',
      '   XXX   ',
      '   KXK   '] },

  { nom: 'Défilé sur le tapis rouge', idee: 'Un escarpin sur deux tapis qui roulent en sens contraire : sers-toi du courant pour user le talon à droite et la semelle à gauche.', couleurs: 5, coups: 20, tapis: [[4, 1], [6, -1]], buts: { crates: true, jelly: true },
    en: 'Red Carpet Show', conte: ['Rubis défile en escarpins. Il lui en faut quatre : le cordonnier s\'est évanoui.', 'Rubis struts by in high heels. She needs four of them: the cobbler has fainted.'],
    plan: [
      '      ___',
      '     ____',
      '    _____',
      '  _______',
      _, _, _, _,
      '_____  22',
      '33333  22',
      '3333   22'],
    fond: ['......JJJ', '.....JJJJ', '....JJJJJ', N, N, N, N, 'JJJJJ....', 'JJJJJ....', N, N] },

  // 13. DIFFICILE
  { nom: 'Un bidon a la bougeotte', idee: 'Le bidon se promène au fond du sablier au-dessus de deux nids de ballons : souffle ceux du côté où il se trouve, il sera touché aussi.', couleurs: 5, coups: 22, buts: { giants: true, balloons: true, jelly: true },
    en: 'A Milk Can on the Run', conte: ['Le sablier coule, la fête approche, et voilà le bidon qui part se promener.', 'The sand is running out, the party is near, and off goes the milk can for a stroll.'],
    plan: [
      _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _,
      'OOO___OOO',
      'OOO___OOO'],
    fond: ['JJ.....JJ', 'JJ.....JJ', N, N, N, N, N, '..JJJJJJJ', '..JJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'],
    geants: [[0, 7, 2, 2, 8, 'marche']] },

  // 14. REPOS
  { nom: 'Le milk-shake des négociations', idee: 'Une pause fraîche : les bulles remontent jusqu\'à la paille, gratte la mousse pendant qu\'elles passent.', couleurs: 5, coups: 17, buts: { bubbles: true, jelly: true },
    en: 'The Negotiation Milkshake', conte: ['On négocie autour d\'un milk-shake. Sans lait. C\'est donc un verre de fraises.', 'Talks are held over a milkshake. Without milk. So, a glass of strawberries.'],
    plan: [
      '     ____',
      '     ___ ',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      ' UUUUUUU ',
      '  UUUUU  '],
    fond: [N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, N, N, N] },

  { nom: 'Une bouteille à deux étages', idee: 'L\'étiquette de brume cache trois parfums, et les hérissons dorment dessous : du vert pour la décoller, puis chaque fiole veut sa couleur.', couleurs: 5, coups: 25, buts: { vases: true, hedgehogs: true },
    en: 'A Two-Storey Bottle', conte: ['Lait à la fraise, à la vanille, à la myrtille. Et au hérisson ? Ah non, il dort.', 'Strawberry, vanilla, blueberry milk. And hedgehog? Oh no, he is just asleep.'],
    plan: [
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _,
      'aaaccceee',
      'aaaccceee',
      '___hHh___',
      'hHhHhHhHh'],
    brume: { compte: [[3, 15]], zone: [N, N, N, N, N, N, N, '111111111', '111111111', N, N] } },

  { nom: 'Fouettez, fouettez encore', idee: 'Deux poules sont assises dans le fouet : fais-les pondre, monte la confiture depuis le manche, et garde tes bonbons spéciaux pour les bidons.', couleurs: 5, coups: 26, poules: [[1, 3], [6, 3]], buts: { golden: 9, jam: 42, tins: true },
    en: 'Whisk, Whisk Some More', conte: ['Le bras droit fatigue, puis le gauche. Au tour des poules, assises dedans.', 'His right arm tires, then his left. Next up: the hens, who are sitting in it.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '__ ___ __',
      '__ ___ __',
      ' TT___TT ',
      ' TT___TT ',
      '   ___   ',
      '   ___   '],
    fond: [N, N, N, N, N, N, N, N, N, '...ccc...', '...ccc...'] },

  // 17. SUPER DIFFICILE
  { nom: 'Les bijoux de Duchesse', idee: 'Trois bijoux sous la paille, noués de rubans, deux coffrets au front du diadème et des mouches qui brillent : ouvre les coffrets avant de creuser les bords.', couleurs: 5, coups: 24, coffres: [[1, 2, [0, 2, 4]], [6, 2, [1, 3, 4]]], tresors: [[0, 7, 3, 3], [6, 7, 3, 3], [3, 8, 3, 2]], buts: { treasures: true, flies: true, chests: true },
    en: 'Duchesse\'s Jewels', conte: ['Un diadème, deux boucles, un collier. Pour aller au pré, il faut ce qu\'il faut.', 'A tiara, two earrings, a necklace. One must dress properly for the meadow.'],
    plan: [
      '_   _   _',
      '__ ___ __',
      _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, N, N, N, 'bbb...bbb', 'bbb...bbb', N, 'KKK...KKK', 'KKKKKKKKK', 'KKKKKKKKK', N],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N] },

  // --- La fête du lait ---
  // 18. REPOS
  { nom: 'Les fanions de la fête', idee: 'Une pause : les œufs garnissent trois fanions sous la corde, casse-les et finis par la pointe en bois du plus long.', couleurs: 5, coups: 18, buts: { eggs: true, crates: true },
    en: 'Party Pennants', conte: ['On accroche les fanions. Bise en a mangé un. Il était très joli, dit-elle.', 'Up go the pennants. Bise ate one. It was very pretty, she says.'],
    plan: [
      _, _, _, _,
      '__ ___ __',
      '__ FFF __',
      'FF FFF FF',
      'FF FFF FF',
      '   ___   ',
      '   222   ',
      '   222   '] },

  { nom: 'La plus haute chantilly du canton', idee: 'Trois étages de génoise tenus par des rubans : ouvre les bonnes colonnes pour que les cerises descendent jusqu\'au plat.', couleurs: 5, coups: 24, cerises: 4, buts: { cherries: 4, cages: true },
    en: 'The Tallest Whipped Cream Around', conte: ['Du lait, enfin ! Et de la chantilly si haute que les hirondelles la contournent.', 'Milk at last! And whipped cream so tall the swallows have to fly around it.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _],
    sur: [N, N, N, N, '..kkkkk..', N, N, '.KKKKKKK.', N, 'kkkkkkkkk', N] },

  // 20. GARDIEN
  { nom: 'La ligne vingt, tachée de crème', idee: 'La tête de Duchesse : lèche la tache de chocolat, ouvre les noix de ses naseaux, et allume son collier pour lui dire merci.', couleurs: 5, coups: 21, buts: { boss: 22, choco: true, nuts: true, lamps: true },
    en: 'Line Twenty, Stained with Cream', conte: ['Ligne vingt : « Et que quelqu\'un nous dise merci. » Merci, Duchesse. Pour tout.', 'Line twenty: "And let someone say thank you." Thank you, Duchesse. For everything.'],
    plan: [
      '_       _',
      '__     __',
      ' _______ ',
      _,
      'XXXX_____',
      ' XXX____ ',
      ' XXX____ ',
      ' _______ ',
      '_NN___NN_',
      '_NN___NN_',
      'LLLLLLLLL'] },
];
