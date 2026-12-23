// Chapitre 80 « Citadelle Éclair » (1581 à 1600) : le tonnerre qui arrivait toujours en retard.
// Depuis que le monde est monde, Zig l'éclair entre le premier, tout le monde fait « ooooh », et Baoum le tonnerre arrive après, quand on ne regarde plus.
// Ampérine, inventrice d'électricité au caramel, a un chronomètre et un pari : ce soir, ils arriveront ENSEMBLE. Son idée est juste : plus l'orage est près, plus
// le tonnerre arrive vite. Il suffit donc d'attirer l'orage pile au-dessus de la citadelle ! Le chapitre est un compte à rebours, de dix-neuf secondes à zéro.
// On chronomètre et on fait des provisions (1-2), on fabrique la pile, le téléphérique et le ballon de Mamie Dynamo (3-6), la grande bobine (7), une ampoule (8),
// les plombs sautent (9), on voit la citadelle entière (10), le caramel conduit le courant (11), le cerf-volant (12), la cage de Faraday (13), un essai (14),
// la ganache déborde (15), le laboratoire (16), on dresse le Grand Mât (17). L'orage est là, tout se tait (18), les deux partent en même temps (19)… et zéro (20) !
// Prisons = caramel durci par le courant ; œufs = éclairs au chocolat fourrés d'étincelles ; abeilles = étincelles ; tapis = câbles entre les tours ; envers = le ballon monte.
const N = '.........', _ = '_________', V = '         '; // ligne vide d'un calque ; rangée pleine ; rangée de trous
export default [
  // --- Dix-neuf secondes de retard ---
  { nom: 'Compte jusqu\'à dix-neuf', idee: 'Zig vient de passer, et sa trace a durci dans le ciel : casse le zigzag par ses deux coudes, là où il est le plus large. Et… dix-neuf ! Baoum arrive enfin.', couleurs: 5, coups: 17, buts: { cages: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, '.....KKK.', '....KKK..', '...KKK...', '..KKKKKK.', '....KKK..', '...KKK...', '..KKK....', '..KK.....', '..K......', N] },

  { nom: 'Deux plateaux d\'éclairs', idee: 'Pas d\'expérience le ventre vide ! Une planche dorée sépare les deux plateaux : entre par le bout libre du premier pour atteindre le second.', couleurs: 5, coups: 20, buts: { eggs: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      'FFFFFFF__',
      '3333333__',
      '333333333',
      '__3333333',
      '__FFFFFFF'] },

  // --- On fabrique ---
  { nom: 'Le plus et le moins', idee: 'Une pile, c\'est un grand plus en haut et un grand moins en bas : descends par les côtés, ou fais tomber le plus sur le moins ?', couleurs: 5, coups: 20, buts: { cages: true, eggs: true },
    plan: [
      '   ___   ',
      _, _, _, _, _, _, _,
      '_3333333_',
      '33FFFFF33',
      '33FFFFF33'],
    sur: [N, '...KKK...', '...KKK...', '.KKKKKKK.', '.KKKKKKK.', '...KKK...', '...KKK...', N, N, N, N] },

  { nom: 'Trois tours, deux câbles', idee: 'Les câbles avancent d\'un cran à chaque coup et c\'est le seul passage d\'une tour à l\'autre : prépare ta couleur dans une tour, livre-la dans la voisine.', couleurs: 5, coups: 22, buts: { eggs: true, jelly: true },
    plan: [
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _,
      '__ ___ __',
      '__ ___ __',
      _,
      '__ ___ __',
      '33 333 33',
      'FF FFF FF',
      'FF FFF FF'],
    fond: [N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N, N],
    tapis: [[3, 1], [6, -1]] },

  { nom: 'Le ballon de Mamie Dynamo', idee: 'Mamie Dynamo va chercher l\'orage en dirigeable, et tout monte avec elle : crève la ceinture dorée, le goûter est rangé tout en haut du ballon.', couleurs: 5, coups: 19, envers: true, buts: { eggs: true, crates: true },
    plan: [
      '  FFFFF  ',
      ' FFFFFFF ',
      '333333333',
      '333___333',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  '] },

  { nom: 'Les étincelles s\'échappent', idee: 'Tant que le caramel tient, les étincelles tournent en rond dans leurs deux bocaux : ouvre un bocal à la fois, sinon elles filent partout.', couleurs: 5, coups: 17, buts: { flies: true, cages: true },
    plan: [
      ' __   __ ',
      _, _, _, _, _, _, _, _, _,
      '  _____  '],
    sur: [N, 'KKKK.KKKK', 'KbbK.KbbK', 'KbbK.KbbK', 'KbbK.KbbK', 'KKKK.KKKK', N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'La grande bobine', idee: 'Trois gros tours de fil au-dessus d\'un panier d\'éclairs : dévide la bobine rang par rang depuis les côtés, chaque rayé couché en déroule un entier.', couleurs: 5, coups: 18, buts: { cages: true, eggs: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _,
      '33FFFFF33',
      '33FFFFF33'],
    sur: [N, '..KKKKK..', '..KKKKK..', N, '..KKKKK..', '..KKKKK..', N, '.KKKKKKK.', '.KKKKKKK.', N, N] },

  // 8. REPOS
  { nom: 'L\'ampoule au miel', idee: 'Elle s\'allume du premier coup ! Du jaune pour la lumière, du rouge pour le filament, et on compte : douze secondes.', couleurs: 5, coups: 17, buts: { collect: { 2: 66, 0: 66 } },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '   ___   '] },

  { nom: 'Les plombs ont sauté', idee: 'Tout le couloir en zigzag crépite dans le noir : éteins d\'abord les deux bouts serrés, le palier du milieu te laisse plus de place.', couleurs: 5, coups: 18, meche: 10, buts: { timers: true, crates: true },
    plan: [
      '   ______',
      '   ______',
      '  ______ ',
      '  ______ ',
      _,
      _,
      ' ______  ',
      ' ______  ',
      '______   ',
      '______   ',
      '333333   '],
    sur: [N, '....t.t..', N, '...t.t...', N, 't...t...t', N, '..t.t....', N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'La Citadelle Éclair', idee: 'La voilà sur son pic, ses tours, son câble et son paratonnerre : ouvre les volets de caramel, puis choisis ta cave, à gauche ou à droite.', couleurs: 5, coups: 20, buts: { cages: true, eggs: true, crates: true },
    plan: [
      '    _    ',
      '    _    ',
      '_  ___  _',
      '__ ___ __',
      _,
      _, _, _, _,
      'FF33333FF',
      'FFF333FFF'],
    sur: [N, N, N, N, N, 'KK.KKK.KK', 'KK.KKK.KK', N, N, N, N] },

  // --- L'orage approche ---
  { nom: 'Le caramel fait passer le courant', idee: 'Deux gouttes de caramel, une à chaque borne, et quatre isolateurs qui n\'en veulent pas : fais le tour, ou use-les pour couper au plus court ?', couleurs: 5, coups: 21, buts: { jam: 77, giants: true },
    plan: [
      '__     __',
      _, _, _, _, _, _, _, _, _,
      '__     __'],
    fond: ['cc.......', N, N, N, N, N, N, N, N, N, '.......cc'],
    geants: [[2, 2, 1, 3, 10], [6, 2, 1, 3, 10], [2, 6, 1, 3, 10], [6, 6, 1, 3, 10]] },

  { nom: 'Un cerf-volant pour l\'orage', idee: 'Un losange de toile et une queue de papillotes : le losange se nettoie à grands coups, la queue se gagne tout au fond.', couleurs: 5, coups: 21, buts: { jelly: true, eggs: true },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  33333  ',
      '  FFFFF  ',
      '  FFFFF  '],
    fond: [N, '...JJJ...', '..JJJJJ..', '.JJJJJJJ.', 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..', '....J....', '....J....', '....J....', '....J....'] },

  // 13. DIFFICILE
  { nom: 'La cage de Faraday', idee: 'Assise dans sa cage, Ampérine ne craint plus la foudre… mais elle a oublié de prévoir une porte ! Ouvre une seule brèche, puis attaque le fauteuil.', couleurs: 5, coups: 25, buts: { cages: true, giants: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, N, '.KKKKKKK.', '.KKKKKKK.', '.KK...KK.', '.KK...KK.', '.KK...KK.', '.KKKKKKK.', '.KKKKKKK.', N, N],
    geants: [[3, 4, 3, 3, 15]] },

  // 14. REPOS
  { nom: 'Un nuage, un petit essai', idee: 'Un seul nuage est venu, bien gentil : fais-lui lancer des éclairs droits, couchés ou debout. Six secondes !', couleurs: 5, coups: 20, buts: { special: { r: 11 } },
    plan: [
      '  ___    ',
      ' ______  ',
      _, _, _, _,
      ' _______ ',
      '   ____  ',
      '  ____   ',
      ' ______  ',
      '   ___   '] },

  { nom: 'La ganache a débordé', idee: 'Baoum a ri trop près de la casserole ! La ganache monte entre les deux boîtes d\'éclairs : arrête-la au milieu avant d\'ouvrir les boîtes.', couleurs: 5, coups: 18, buts: { choco: true, eggs: true },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      '33_____33',
      '333XXX333',
      'FF3XXX3FF',
      'FF3XXX3FF',
      'FF3XXX3FF'] },

  { nom: 'Le laboratoire sous le toit', idee: 'Les plans du Grand Mât sont enfermés au milieu, les deux clés sont en bas des cages d\'escalier : choisis un côté, mais il faudra faire les deux.', couleurs: 5, coups: 23, buts: { keys: true, cages: true, treasures: true },
    plan: [
      '    _    ',
      '  _____  ',
      _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      _,
      _,
      _,
      '333___333',
      '3K3___3K3'],
    sur: [N, N, N, N, N, N, 'KKK...KKK', 'KKK...KKK', 'KKK...KKK', N, N],
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N, N],
    tresors: [[2, 3, 2, 3], [5, 3, 2, 3]] },

  // 17. SUPER DIFFICILE
  { nom: 'Hissez le Grand Mât', idee: 'Trois tronçons de mât coupent le toit en deux et leurs cordes ont durci : un rayé couché frappe le mât et tranche les cordes des deux côtés à la fois.', couleurs: 5, coups: 21, buts: { giants: true, cages: true, eggs: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _,
      'FFF___FFF',
      'FFF___FFF'],
    sur: [N, N, '...K.K...', '...K.K...', '..KK.KK..', '..KK.KK..', '.KK...KK.', '.KK...KK.', N, N, N],
    geants: [[4, 1, 1, 2, 12], [4, 3, 1, 3, 12], [4, 6, 1, 3, 12]] },

  // 18. REPOS
  { nom: 'Plus un souffle de vent', idee: 'L\'orage est juste au-dessus, et tout se tait. Du bleu pour la nuit, du rose pour les joues d\'Ampérine : deux secondes…', couleurs: 5, coups: 20, buts: { collect: { 4: 66, 1: 66 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      _,
      '___   ___',
      '___   ___',
      _,
      _,
      ' _______ ',
      '  _____  ',
      V] },

  // --- Ensemble ! ---
  { nom: 'À vos marques, tous les deux', idee: 'Zig descend en zigzag à gauche, Baoum roule ses tonneaux à droite : fais-les avancer à la même allure, il faut qu\'ils finissent ensemble.', couleurs: 5, coups: 19, buts: { cages: true, eggs: true, crates: true },
    plan: [
      '___   ___',
      '____ ____',
      _, _, _, _, _,
      '_____3333',
      '_____3FFF',
      '_____3FFF',
      '_____3FFF'],
    sur: [N, '.KK......', '.KK......', '..KK.....', '..KK.....', '.KK......', '.KK......', '..KK.....', '..KK.....', N, N] },

  // 20. GARDIEN
  { nom: 'Zéro seconde, et baoum !', idee: 'Zig est prêt, Baoum retient son souffle, les joues toutes gonflées : décroche ses gros sourcils de caramel, dégonfle les joues, et chatouille-le à coups de bonbons spéciaux. ENSEMBLE !', couleurs: 5, coups: 19, buts: { boss: 24, cages: true, giants: true },
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, 'KKK...KKK', 'KKKK.KKKK', '.KKK.KKK.', N, N, N, N, N, N],
    geants: [[0, 6, 2, 3, 14], [7, 6, 2, 3, 14]] },
];
