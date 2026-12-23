// Chapitre 77 « Pagode Mochi » (1521 à 1540) : le carnet de tampons de Mamie Fumiko.
// Pour ses 84 ans, Mamie Fumiko ne veut ni châle ni fauteuil : elle veut remplir son carnet. Un étage, une épreuve, un tampon, jusqu'au toit de la pagode.
// Son petit-fils Isao porte le sac, et c'est lui qui est essoufflé. Petite surprise : l'architecte tenait son plan à l'envers un jour sur deux,
// alors dans la moitié des étages on marche au plafond. Et chez les maîtres pâtissiers, la pâte à mochi au chocolat gonfle dès qu'on la quitte des yeux.
// L'entrée et les fourneaux (1-3), les origamis et les tambours (4-5), les clochettes et le mortier (6-7), la pause (8), les lanternes (9), la pagode vue du balcon (10),
// l'escalier, la calligraphie et les sumos (11-13), les papiers pliés (14-15), les pâtissiers (16), l'étage plié (17), les nuages (18), le gâteau (19).
// Au sommet attend Maître Gorobei : ils ont commencé une partie il y a soixante-dix ans, et c'est à Fumiko de jouer (20).
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  { nom: 'Le paillasson est au plafond', idee: 'L\'architecte tenait son plan à l\'envers : ici tout monte. Chaussons rangés là-haut, passe par le milieu pour les décrocher.', couleurs: 5, coups: 18, envers: true, buts: { crates: true },
    plan: [
      '222___222',
      '222___222',
      '111___111',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '] },

  { nom: 'Le mochi qui gonfle', idee: 'Un beau mochi tout rond sur son plateau d\'or, et la pâte gonfle dès qu\'on la quitte des yeux : une bouchée à chaque coup, en commençant par le dessus.', couleurs: 5, coups: 20, buts: { choco: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '___XXX___',
      '__XXXXX__',
      '_XXXXXXX_',
      '3XXXXXXX3',
      ' 3333333 '] },

  { nom: 'La pâte a sauté trop haut', idee: 'Isao a voulu la faire sauter comme une crêpe : trois coulures pendent du plafond, coupe les longues avant qu\'elles ne se rejoignent.', couleurs: 5, coups: 22, envers: true, buts: { choco: true, crates: true },
    plan: [
      '3XX3X3XX3',
      '3XX3X3XX3',
      '_XX_X_XX_',
      '_X__X__X_',
      '____X____',
      _, _, _,
      '___   ___',
      '___   ___',
      '__     __'] },

  // --- Les origamis et les tambours ---
  { nom: 'Un chapeau ou un bateau ?', idee: 'Fumiko voit un chapeau, Isao voit un bateau : les deux ont raison ! Déplie-le par la pointe, son ourlet d\'or est le plus dur.', couleurs: 5, coups: 25, envers: true, buts: { crates: true },
    plan: [
      '333333333',
      '_2222222_',
      '__22222__',
      '___222___',
      '____2____',
      _, _, _,
      ' _______ ',
      ' __   __ ',
      ' _     _ '] },

  { nom: 'Don, doko, don !', idee: 'Un grand tambour, un moyen, un petit : place un bonbon spécial entre deux peaux, et les deux résonnent.', couleurs: 5, coups: 21, buts: { giants: true, collect: { 0: 50 } },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    geants: [[0, 1, 4, 4, 15], [5, 4, 3, 3, 15], [2, 7, 2, 2, 15]] },

  // --- Le vent et le mortier ---
  { nom: 'Cinq clochettes au vent', idee: 'Une couleur par clochette, et la pâte s\'est collée entre elles : le vent fait défiler tes bonbons dessous, attends la bonne note.', couleurs: 5, coups: 19, envers: true, buts: { vases: true, choco: true },
    plan: [
      'a3b3c3d3e',
      'aXbXcXdXe',
      'aXbXcXdXe',
      'a3b3c3d3e',
      '3_3___3_3',
      _, _, _,
      '  _____  ',
      '  _____  ',
      '   ___   '],
    tapis: [[6, 1]] },

  // 7. DIFFICILE
  { nom: 'Le mortier renversé', idee: 'Le grand mortier est vissé au plafond, plein de pâte : tant qu\'il est fermé elle est sage. Par quel côté le perces-tu ?', couleurs: 5, coups: 25, envers: true, buts: { crates: true, choco: true },
    plan: [
      '3XXXXXXX3',
      '3XXXXXXX3',
      '33XXXXX33',
      '_3333333_',
      '___222___',
      _, _, _, _,
      '  _____  ',
      '  _____  '] },

  // 8. REPOS
  { nom: 'Isao pose le sac', idee: 'Ouf. « Déjà fatigué ? » demande Mamie. Un thé bien vert, un peu de bleu par la fenêtre, et on repart.', couleurs: 5, coups: 19, buts: { collect: { 3: 64, 4: 64 } },
    plan: [
      '  _____  ',
      '  _   _  ',
      '  _   _  ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      V] },

  { nom: 'Six lanternes, deux lucarnes', idee: 'Les lanternes montent toutes seules, mais la pâte a bouché le plafond : dégage la colonne où la prochaine s\'est accrochée.', couleurs: 5, coups: 22, envers: true, cerises: 6, buts: { cherries: 6, choco: true },
    plan: [
      '3X_3X3_X3',
      'XX_XXX_XX',
      'XX_XXX_XX',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '   ___   '] },

  // 10. LE GRAND TABLEAU
  { nom: 'La pagode vue du balcon', idee: 'Trois toits laqués, trois étages étroits, et la pâte qui gonfle à la cave : fais briller les toits de haut en bas, ou descends d\'abord calmer la cave ?', couleurs: 5, coups: 25, buts: { jelly: true, choco: true },
    plan: [
      '    _    ',
      '   ___   ',
      ' _______ ',
      '   ___   ',
      '  _____  ',
      _,
      '  _____  ',
      '  _____  ',
      _,
      'XXX___XXX',
      'XXXXXXXXX'],
    fond: [N, N, '.JJJJJJJ.', N, N, 'JJJJJJJJJ', N, N, 'JJJJJJJJJ', N, N] },

  // --- Plus haut, plus drôle ---
  { nom: 'L\'escalier vu d\'en dessous', idee: 'Les marches descendent du plafond, de plus en plus hautes : attaque le petit bout pour te faire la main, ou le gros bout avec un rayé debout.', couleurs: 5, coups: 26, envers: true, buts: { crates: true },
    plan: [
      '333333333',
      '__2222222',
      '____22222',
      '______222',
      '_______22',
      _, _, _,
      '_______  ',
      '_____    ',
      '___      '] },

  { nom: 'Haut ou bas ?', idee: 'Le maître a peint le mot « haut » ; vu d\'ici, on lirait presque « bas ». Repasse sur chaque trait, et essuie les deux pâtés d\'encre au bord d\'or.', couleurs: 5, coups: 22, envers: true, buts: { jelly: true, choco: true, crates: true },
    plan: [
      '3XXX_XXX3',
      '33XX_XX33',
      '_22___22_',
      _, _, _,
      '  _____  ',
      '  _____  ',
      '  _____  ',
      _,
      V],
    fond: [N, '....J....', '....J....', '....J....', '....JJJJ.', '....J....', '....J....', '....J....', '....J....', 'JJJJJJJJJ', N] },

  // 13. DIFFICILE
  { nom: 'Les sumos se font un câlin', idee: 'Ils devaient se pousser, ils ne se lâchent plus ! Sépare-les par les flancs, sans laisser la pâte leur tomber sur la tête.', couleurs: 5, coups: 23, envers: true, buts: { giants: true, choco: true },
    plan: [
      'XXXXXXXXX',
      'XXXXXXXXX',
      '3XX___XX3',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    geants: [[1, 4, 3, 4, 15], [4, 4, 4, 4, 15]] },

  // 14. REPOS
  { nom: 'La cocotte en papier', idee: 'Pense à un chiffre ! Des carrés pour les hélices, quelques explosifs, et la cocotte te prédit une très belle journée.', couleurs: 5, coups: 17, buts: { special: { f: 6, w: 3 } },
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      _, _, _, _, _,
      '____ ____',
      '___   ___',
      '__     __'] },

  { nom: 'Les avions en papier d\'Isao', idee: 'Il en a lancé douze d\'un coup : ils volent partout sauf dans la pâte, alors attrape-les au centre et garde le plafond à l\'œil.', couleurs: 5, coups: 17, envers: true, buts: { flies: true, choco: true },
    plan: [
      'XXXXXXXXX',
      '3XXXXXXX3',
      '333XXX333',
      _, _, _, _, _,
      '____ ____',
      '___   ___',
      '__     __'],
    sur: [N, N, N, 'b.......b', '.b.....b.', '..b...b..', '...b.b...', 'b.......b', '.b.....b.', N, N] },

  { nom: 'La boîte de douze mochis', idee: 'Douze mochis blancs rangés trois par trois sous leur couvercle doré : perce au-dessus d\'une case, la pâte du milieu voudra sa part.', couleurs: 5, coups: 17, buts: { eggs: true, choco: true, crates: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _,
      '333___333',
      'FFFXXXFFF',
      '333XXX333',
      'FFFXXXFFF'] },

  // 17. SUPER DIFFICILE
  { nom: 'L\'étage plié en quatre', idee: 'Le plancher est replié comme une lettre, et trois tampons rares ont glissé dedans : les clés sont au plafond, dans la pâte. Déplie, puis fouille.', couleurs: 5, coups: 20, envers: true, buts: { keys: true, choco: true, treasures: true },
    plan: [
      'KXX3K3XXK',
      'X3X333X3X',
      '333___333',
      _, _, _, _,
      'GGGG_GGGG',
      'GGGG_GGGG',
      'GGGG_GGGG',
      '    _    '],
    fond: [N, N, N, N, N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N],
    tresors: [[0, 7, 2, 2], [2, 8, 2, 2], [6, 7, 2, 3]] },

  // 18. REPOS
  { nom: 'Les pieds dans les nuages', idee: 'Si haut, on ne sait plus où est le ciel : du rose de soleil couchant, du jaune de soleil levant, et tout qui flotte.', couleurs: 5, coups: 17, envers: true, buts: { collect: { 1: 74, 2: 74 } },
    plan: [
      '  __     ',
      ' ______  ',
      _, _, _,
      ' _______ ',
      _, _, _,
      '  ______ ',
      '     __  '] },

  { nom: 'Quatre-vingt-quatre bougies', idee: 'Il n\'en tenait que huit sur le gâteau ! Souffle-les avant la fin de leur mèche, et mange les trois étages avant qu\'ils ne regonflent.', couleurs: 5, coups: 24, meche: 11, buts: { timers: true, choco: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      '__3XXX3__',
      '__3XXX3__',
      '3XXXXXXX3',
      '3XXXXXXX3',
      '33XXXXX33'],
    sur: [N, 't.......t', N, '..t...t..', N, '...t.t...', 't.......t', N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Maître Gorobei attend son tour', idee: 'Soixante-dix ans qu\'il réfléchit à son prochain coup, assis au plafond ! Surprends-le avec tes bonbons spéciaux, et finis sa part de mochi.', couleurs: 5, coups: 18, envers: true, buts: { boss: 24, choco: true },
    plan: [
      'XXX3_3XXX',
      'XXX3_3XXX',
      '3XX___XX3',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _   _  '] },
];
