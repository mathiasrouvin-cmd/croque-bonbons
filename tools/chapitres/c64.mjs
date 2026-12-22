// Chapitre 64 « Refuge Marron » (1261 à 1280) : l'écho a répondu « J'arrive ! ».
// Dernier soir de la saison là-haut. Célestine, la gardienne du refuge, a mis mille marrons à glacer sur le toit, puis elle a crié « À table ! » vers la montagne.
// D'habitude l'écho répète. Ce soir, il a répondu « J'arrive ! »… et tout le toit est parti en avalanche ! Marrons, cordées et marmottes : tout le monde est pris dans le sucre.
// On ramasse les marrons (1-3), on délivre les cordées et les couloirs à marmottes (4-6), on passe sous le sérac (7), on souffle (8), le dortoir et le grand poêle (9-10).
// Mais qui a répondu ? On interroge le lac, qui répète aussi (11), on refait de la crème (12), le brouillard descend (13), un vieil anorak (14), l'aigle, qui a couvé un marron (15),
// le garde-manger (16), la nuit en paroi (17). Au matin (18), des traces de sabots arrivent jusqu'à la porte (19) : c'était un vieux bouquetin timide, qui faisait l'écho
// depuis trente ans et qui, pour une fois, a osé répondre. Il a couru si vite que tout a dévalé. Et il a très faim (20) !
// Œufs = les marrons glacés dans leur papier doré ; prisons = le sucre glace qui a tout figé ; envers = l'air chaud ou le vent qui remonte la paroi.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Tout le toit est parti ! ---
  { nom: 'L\'écho répond de travers', idee: '« À table ! » crie Célestine, et la montagne répond « J\'arrive ! » : les ondes de sa voix ont gelé en l\'air, brise-les en partant du centre.', couleurs: 5, coups: 16, buts: { cages: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, N, '.k.....k.', 'k..K.K..k', 'K.K...K.K', 'K.K...K.K', 'K.K...K.K', 'k..K.K..k', '.k.....k.', N, N] },

  { nom: 'Mille marrons en papier doré', idee: 'Le plus gros tas s\'est arrêté sur le perron : épluche les marrons en deux coups, et garde leurs bonbons spéciaux pour déblayer les marches dessous.', couleurs: 5, coups: 18, buts: { eggs: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '___FFF___',
      '__FFFFF__',
      '_3333333_',
      '333333333'] },

  { nom: 'Ça roule encore', idee: 'La coulée n\'est pas finie : creuse sous les marrons et ils dévaleront vers toi, jusqu\'aux barrières à neige.', couleurs: 5, coups: 19, buts: { eggs: true, crates: true },
    plan: [
      'FF       ',
      'FFF      ',
      '_FFF     ',
      '__FFF    ',
      '___FFF   ',
      '________ ',
      _, _,
      '_____3333',
      '____33333',
      '___333333'] },

  // --- La cordée et les marmottes ---
  { nom: 'Encordés par cinq', idee: 'Cinq grimpeurs sur la pente, et la corde a gelé entre eux : dégage un grimpeur, ou la corde qui le relie au suivant ?', couleurs: 5, coups: 23, buts: { giants: true, cages: true },
    plan: [
      '     ____',
      '    _____',
      '   ______',
      '  _______',
      ' ________',
      _, _, _, _, _, _],
    sur: [N, '.......K.', '.......K.', '.....K...', '.....K...', '...K.....', '...K.....', '.K.......', '.K.......', N, N],
    geants: [[8, 0, 1, 2, 11], [6, 2, 1, 2, 11], [4, 4, 1, 2, 11], [2, 6, 1, 2, 11], [0, 8, 1, 2, 11]] },

  { nom: 'L\'air chaud de la vallée', idee: 'Le vent remonte la paroi et colle les marrons sous le surplomb : fends le sucre qui les retient, tout le reste montera.', couleurs: 5, coups: 18, envers: true, buts: { eggs: true, cages: true },
    plan: [
      'FFFFFFFFF',
      'FFFFFFFFF',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, 'KKKKKKKKK', 'KKKKKKKKK', 'KKKKKKKKK', N, N, N, N, N, N] },

  { nom: 'Le métro des marmottes', idee: 'Deux galeries, deux sens, des marrons plein les wagons, et trois entrées de terrier figées : débouche un puits, puis attends que les wagons passent dessous.', couleurs: 5, coups: 18, buts: { eggs: true, cages: true },
    plan: [
      ' __   __ ',
      '____ ____',
      _, _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      'FF_FF_FF_',
      '_FF_FF_FF'],
    sur: [N, N, N, N, N, 'KK.KKK.KK', 'KK.KKK.KK', 'KK.KKK.KK', 'KK.KKK.KK', N, N],
    tapis: [[9, 1], [10, -1]] },

  // 7. DIFFICILE
  { nom: 'Chut, sous le sérac', idee: 'Un énorme bloc de glace penche au-dessus des marrons : use-le par en haut, ou faufile-toi sans bruit par les deux couloirs ?', couleurs: 5, coups: 20, buts: { giants: true, eggs: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _, _,
      '_FFFFFFF_',
      'FFFFFFFFF',
      'FFFFFFFFF'],
    geants: [[1, 3, 7, 5, 15]] },

  // 8. REPOS
  { nom: 'La gourde en peau', idee: 'Halte au soleil, une gorgée chacun : du rouge pour la grenadine, du bleu pour l\'eau du torrent.', couleurs: 5, coups: 19, buts: { collect: { 0: 62, 4: 62 } },
    plan: [
      '   ___   ',
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      '  _____  ',
      V] },

  { nom: 'Les lits superposés', idee: 'Six couchettes aux draps tout raides, une seule échelle : du milieu tu touches les deux côtés, un rayé couché défait deux lits d\'un coup.', couleurs: 5, coups: 22, buts: { cages: true, jelly: true },
    plan: [
      '  _____  ',
      _,
      _,
      '   ___   ',
      _,
      _,
      '   ___   ',
      _,
      _,
      '   ___   ',
      '   ___   '],
    sur: [N, 'kkk...kkk', N, N, 'kkk...kkk', N, N, 'kkk...kkk', N, N, N],
    fond: [N, N, 'jjj...jjj', N, N, 'jjj...jjj', N, N, 'jjj...jjj', N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le poêle ronfle plus fort que nous', idee: 'Entre ses deux flancs de fonte, une grille de sucre, et derrière, la dernière fournée de marrons : descends par le tuyau, ou démonte un flanc.', couleurs: 5, coups: 25, buts: { cages: true, eggs: true, giants: true },
    plan: [
      '     ____',
      '     __  ',
      '  _____  ',
      _, _, _, _, _,
      '__FFFFF__',
      '__FFFFF__',
      '__     __'],
    sur: [N, N, N, N, '..KKKKK..', '..KKKKK..', '..KKKKK..', '..KKKKK..', N, N, N],
    geants: [[1, 4, 1, 6, 12], [7, 4, 1, 6, 12]] },

  // --- Mais qui a répondu ? ---
  { nom: 'Le lac répète aussi', idee: 'La montagne est prise dans le sucre, son reflet dans la gelée : ce que tu casses en haut tombe dans le lac et t\'aide à le rincer.', couleurs: 5, coups: 21, buts: { cages: true, jelly: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _,
      V,
      _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: [N, '...KKK...', '..KKKKK..', '.KKKKKKK.', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', '..JJJJJ..', '...JJJ...', N] },

  { nom: 'La crème de marrons remonte', idee: 'Avec les marrons cabossés, Célestine fait de la crème : elle part du fond de la bassine, et c\'est à toi de la faire grimper jusqu\'aux deux anses figées.', couleurs: 5, coups: 18, buts: { jam: 74, cages: true, eggs: true },
    plan: [
      '__     __',
      '__     __',
      _, _, _, _, _, _,
      ' _______ ',
      ' FF___FF ',
      ' FFF_FFF '],
    sur: ['KK.....KK', 'KK.....KK', 'KK.....KK', 'KK.....KK', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, '...ccc...', N, N] },

  // 13. DIFFICILE
  { nom: 'On ne voit plus ses moufles', idee: 'Le brouillard descend du sommet et la cordée est figée juste dessous : ouvre une fenêtre dans le sucre avant qu\'il gagne toute la paroi.', couleurs: 5, coups: 21, envers: true, buts: { choco: true, cages: true },
    plan: [
      'XXXXXXXXX',
      'XXX___XXX',
      _, _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  __ __  '],
    sur: [N, '...KKK...', 'KKKKKKKKK', 'KKKKKKKKK', '..KKKKK..', N, N, N, N, N, N] },

  // 14. REPOS
  { nom: 'L\'anorak oublié', idee: 'Il pend au clou depuis trente ans, avec des poils de bouquetin dessus… Du rose pour le recoudre, et des hélices pour les boutons.', couleurs: 5, coups: 20, buts: { collect: { 1: 68 }, special: { f: 3 } },
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _, _,
      _,
      '_ _____ _',
      '_ _____ _',
      '  _____  ',
      '  _____  ',
      '  __ __  '] },

  { nom: 'L\'aigle a couvé un marron', idee: 'Elle en a même couvé quinze, et elle attend qu\'ils éclosent : son nid de branches est épais sur les bords, entre plutôt par le dessus.', couleurs: 5, coups: 21, buts: { eggs: true, crates: true },
    plan: [
      '_       _',
      '___   ___',
      _, _, _, _, _,
      '33_____33',
      '33FFFFF33',
      '333FFF333',
      '333FFF333'] },

  { nom: 'Le garde-manger givré', idee: 'Les bocaux de la fête sont sous les deux portes, et les clés au fond du couloir gelé : descends-y tout droit, puis fouille des deux côtés.', couleurs: 5, coups: 20, buts: { keys: true, cages: true, treasures: true },
    plan: [
      '    _    ',
      '  _____  ',
      _, _, _,
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      '_________',
      '_________',
      '___KKK___'],
    sur: [N, N, N, N, N, '...KKK...', '...KKK...', '...KKK...', '...KKK...', '...KKK...', N],
    fond: [N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N],
    tresors: [[0, 5, 3, 2], [6, 5, 3, 2]] },

  // 17. SUPER DIFFICILE
  { nom: 'Une nuit accrochés à la paroi', idee: 'Les lampes frontales faiblissent entre deux gros piliers : sauve d\'abord les lumières, puis délivre les dormeurs et leur sac de marrons.', couleurs: 5, coups: 19, meche: 9, buts: { timers: true, giants: true, cages: true, eggs: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _, _,
      '__FFFFF__',
      '__FFFFF__',
      '__FFFFF__'],
    sur: [N, '...t.t...', N, '...t.t...', '..KKKKK..', '..KKKKK..', '..KKKKK..', '..KKKKK..', N, N, N],
    geants: [[0, 4, 2, 5, 15], [7, 4, 2, 5, 15]] },

  // 18. REPOS
  { nom: 'La feuille du châtaignier', idee: 'Au matin, le vent a posé une feuille de la vallée devant la porte : cueille son vert et ses bords dorés.', couleurs: 5, coups: 19, buts: { collect: { 2: 64, 3: 64 } },
    plan: [
      '    _    ',
      '   ___   ',
      ' _______ ',
      _,
      _,
      _,
      _,
      ' _______ ',
      '  _____  ',
      '    _    ',
      '    _    '] },

  // --- Il arrive ! ---
  { nom: 'Des sabots jusqu\'à la porte', idee: 'Un pas à gauche, un pas à droite, un marron croqué au bout : suis les traces gelées dans l\'ordre que tu veux, elles mènent toutes à la porte.', couleurs: 5, coups: 18, buts: { cages: true, eggs: true, crates: true },
    plan: [
      _, _, _, _, _, _, _, _,
      'FF_333_FF',
      'FF33333FF',
      'FF33333FF'],
    sur: ['.....K.K.', '.....K.K.', '.K.K.....', '.K.K.....', '.....K.K.', '.....K.K.', '.K.K.....', '.K.K.....', N, N, N] },

  // 20. GARDIEN
  { nom: 'Le Bouquetin qui faisait l\'écho', idee: 'Trente ans qu\'il répète, une fois qu\'il répond ! Décroche le sucre de ses deux grandes cornes, et sers-lui ses marrons : il a couru, il a très faim.', couleurs: 5, coups: 18, buts: { boss: 24, cages: true, eggs: true },
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  FF_FF  ',
      '  FFFFF  '],
    sur: ['.KK...KK.', 'KKK...KKK', 'KK.....KK', 'KK.....KK', '.K.....K.', N, N, N, N, N, N] },
];
