// Chapitre 12 « Plaine Vanille » : une journée à la ferme, de la traite du matin au taureau de la foire.
// Rappel : un flacon ou un œuf ne reste en place que s'il touche le fond de sa colonne. Les plans posent donc tout sur le sol.
const _ = '.........';
const P = '_________';
export default [
  { nom: 'Cinq flacons de lait', idee: 'Un flacon de chaque couleur, bien séparés : on aligne la bonne couleur juste à côté de chacun.', couleurs: 5, coups: 18, buts: { vases: true },
    plan: [
      '         ',
      ' _______ ',
      P, P, P, P, P, P, P, P,
      'a_b_c_d_e'] },

  { nom: 'Le réveil du poulailler', idee: 'Trois nids sous un toit pointu : les bonbons spéciaux sortis d\'un nid servent à ouvrir le suivant.', couleurs: 5, coups: 15, buts: { eggs: true, collect: { 2: 75 } },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      P, P, P, P, P,
      'FF_FFF_FF',
      'FF_FFF_FF'] },

  { nom: 'La boîte à huit œufs', idee: 'Une boîte en caramel solide à vider entièrement : percer vite jusqu\'à un œuf, dont le bonbon spécial ouvrira le reste.', couleurs: 5, coups: 18, buts: { eggs: true, crates: true },
    plan: [
      '         ',
      '___   ___',
      '___   ___',
      P, P, P, P, P,
      '222222222',
      '2F2F2F2F2',
      '2F2F2F2F2'] },

  { nom: 'Rouge ici, bleu là-bas', idee: 'Les flacons rouges sont tous à gauche, les bleus tous à droite : la bonne couleur doit être alignée du bon côté.', couleurs: 5, coups: 17, buts: { vases: true },
    plan: [
      '         ',
      P, P, P, P, P,
      'a_______e',
      'a_______e',
      'aa_____ee',
      'aa_____ee',
      'aaa___eee'] },

  { nom: 'L\'omelette arc-en-ciel', idee: 'Des œufs posés sur les flacons : leurs bonbons spéciaux cassent toutes les couleurs, mieux vaut commencer par eux.', couleurs: 5, coups: 16, buts: { vases: true, eggs: true },
    plan: [
      '  _____  ',
      ' _______ ',
      P, P, P, P, P,
      '_F__F__F_',
      'bbbcccddd',
      'bbbcccddd',
      'bbbcccddd'] },

  { nom: 'Tartines du matin', idee: 'Une cuillère de confiture au bas de la tartine : on l\'étale jusqu\'aux bords, et les œufs à la coque aident à atteindre les coins.', couleurs: 5, coups: 16, buts: { jam: 75, eggs: true },
    plan: [
      ' ___ ___ ',
      P, P, P,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' FF___FF ',
      ' FF___FF '],
    fond: [_, _, _, _, _, _, _, _, _, '...ccc...', _] },

  { nom: 'La laiterie aux trois couloirs', idee: 'Trois couloirs étroits, une couleur au fond de chacun : il faut faire descendre la bonne couleur dans le bon couloir.', couleurs: 5, coups: 20, buts: { vases: true },
    plan: [
      P, P, P, P, P, P,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      'bb ccc ee',
      'bb ccc ee'] },

  { nom: 'Sieste dans le foin', idee: 'Une grosse meule de foin au milieu : on la démonte tranquillement, par le haut ou par les côtés.', couleurs: 5, coups: 20, buts: { crates: true },
    plan: [
      '         ',
      ' _______ ',
      P, P, P, P, P,
      '___111___',
      '__11111__',
      '_1111111_',
      '222222222'] },

  { nom: 'Marguerite et sa sœur', idee: 'Deux grandes vaches et leur veau barrent le pré : un bonbon spécial sorti d\'un œuf les pousse deux fois plus fort.', couleurs: 5, coups: 17, buts: { giants: true, eggs: true },
    plan: [
      '__     __',
      P, P, P, P, P, P, P, P,
      'FF_____FF',
      'FF_____FF'],
    geants: [[0, 3, 4, 3, 9], [5, 3, 4, 3, 9], [3, 7, 3, 2, 9]] },

  { nom: 'Arc-en-ciel sur la plaine', idee: 'Un arc-en-ciel de flacons, une couleur sous l\'autre : on le pèle du rouge vers le cœur, en préparant déjà la couleur suivante.', couleurs: 5, coups: 18, buts: { vases: true },
    plan: [
      P, P, P, P, P, P,
      '___aaa___',
      '__accca__',
      '_accdcca_',
      '_acdedca_',
      '_acdedca_'] },

  { nom: 'Le tri des œufs', idee: 'Les œufs roulent sous un couvercle immobile : inutile de tout casser, une seule ouverture suffit et les œufs viennent s\'y présenter.', couleurs: 5, coups: 15, buts: { eggs: true },
    plan: [
      '   ___   ',
      ' _______ ',
      P, P, P, P, P, P,
      '222222222',
      '222222222',
      'FFFFFFFFF'],
    tapis: [[10, 1]] },

  { nom: 'Les clapiers à lapins', idee: 'Deux clapiers grillagés et deux caméléons entre les deux : le couloir du milieu sert à ouvrir un côté puis l\'autre.', couleurs: 5, coups: 18, buts: { cages: true },
    plan: [
      '         ',
      '____ ____',
      P, P, P, P, P, P, P, P,
      '____ ____'],
    sur: [_, _, _, _, _, 'KKK...KKK', 'KKK.m.KKK', 'KKK.m.KKK', 'KKK...KKK', _, _] },

  { nom: 'La grange fermée', idee: 'Les flacons sont au fond de la grange : trop à l\'étroit tant que les quatre clés n\'ont pas ouvert la grande porte.', couleurs: 5, coups: 17, buts: { vases: true, keys: true },
    plan: [
      P, P, P, P,
      '___GGG___',
      '___GGG___',
      '___GGG___',
      '__ ___ __',
      '__ ddd __',
      'K_ ccc _K',
      'K_ ddd _K'] },

  { nom: 'Les ruches au soleil', idee: 'Une alvéole tranquille où butinent huit abeilles : on attrape celle qui passe à portée.', couleurs: 5, coups: 16, buts: { flies: true, collect: { 2: 60 } },
    plan: [
      '         ',
      '  _____  ',
      ' _______ ',
      P, P, P, P, P,
      ' _______ ',
      '  _____  ',
      '         '],
    sur: [_, _, '....b....', '..b...b..', '....b....', '..b...b..', _, '..b...b..', _, _, _] },

  { nom: 'Le grenier à l\'envers', idee: 'Tout tombe vers le toit : les flacons suivent la charpente, et ceux du faîte attendent que leurs voisins soient partis.', couleurs: 5, coups: 17, envers: true, buts: { vases: true },
    plan: [
      '    c    ',
      '   bcb   ',
      '  bb_bb  ',
      ' dd___dd ',
      'dd_____dd',
      P, P, P, P, P,
      '         '] },

  { nom: 'Les carottes du potager', idee: 'Cinq carottes enterrées debout sous la terre en gelée, juste sous les cinq pointes du haut : on creuse là, pas partout.', couleurs: 5, coups: 17, buts: { treasures: true },
    plan: [
      '_ _ _ _ _',
      P, P, P, P, P, P, P, P, P, P],
    fond: [_, _, _, _, _, _, _, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'],
    tresors: [[0, 7, 1, 4], [2, 7, 1, 4], [4, 7, 1, 4], [6, 7, 1, 4], [8, 7, 1, 4]] },

  { nom: 'La foire aux flacons', idee: 'Le chocolat des forains coule des deux côtés vers le stand central : le contenir, casser les œufs ou servir les flacons ?', couleurs: 5, coups: 17, buts: { vases: true, choco: true, eggs: true },
    plan: [
      '    _    ',
      '  _____  ',
      P, P, P, P,
      'X__222__X',
      'XX_eee_XX',
      'XX_bbb_XX',
      'XX_ddd_XX',
      'XXFdddFXX'] },

  { nom: 'La cueillette des cerises', idee: 'Un cerisier généreux : on vide sous les cerises pour les faire tomber dans l\'herbe.', couleurs: 5, coups: 16, cerises: 4, buts: { cherries: 4 },
    plan: [
      '  _____  ',
      ' _______ ',
      P, P, P, P, P,
      ' _______ ',
      '   ___   ',
      '   ___   ',
      '  _____  '] },

  { nom: 'Le comptoir qui défile', idee: 'Flacons et œufs passent en vitrine sur le tapis : on prépare une couleur en haut et on la sert quand son flacon arrive dessous.', couleurs: 5, coups: 15, buts: { vases: true, eggs: true },
    plan: [
      '___   ___',
      '___   ___',
      P, P, P, P, P, P,
      'cc_____cc',
      'bbddcddbb',
      'aaeeFeeaa'],
    tapis: [[9, 1], [10, -1]] },

  { nom: 'Le taureau de la foire', idee: 'Le taureau ne craint que les bonbons spéciaux : les œufs en donnent, les flacons rouges l\'attirent au bas du plateau.', couleurs: 5, coups: 20, buts: { boss: 24, vases: true },
    plan: [
      '__     __',
      '___   ___',
      P, P, P, P, P, P,
      'F_______F',
      ' FaaaaaF ',
      '  aaaaa  '] },
];
