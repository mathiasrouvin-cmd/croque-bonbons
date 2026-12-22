// Chapitre 56 « Vignes Raisin » (1101 à 1120) : le renard qui disait « trop verts ».
// C'est la semaine des vendanges, et Goupil, le renard de la fable, n'a jamais goûté un seul raisin : quand on lui en propose, il trouve toujours
// une excuse. Trop verts (1-2), trop haut perchés sur les terrasses (3), trop d'étourneaux (4) : le village se met en tête de le faire changer d'avis.
// On remplit la remorque (5-6), on presse (7), on se barbouille (8), on visite son terrier (9), on descend à la cave (10-13),
// on cuit la confiture (14-16), on passe une nuit agitée (17), et c'est la fête (18-19), où Goupil n'a plus qu'une excuse… et très soif (20).
// Confiture = le jus de raisin, qu'il faut toujours conduire quelque part ; flacons = grappes et bouteilles de jus ; abeilles = étourneaux.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Sur le coteau ---
  { nom: 'Le pied dans la grappe', idee: 'Quelqu\'un a marché sur la première grappe, tout en haut du coteau : laisse le jus dévaler la pente, il s\'étale à chaque alignement qui le touche.', couleurs: 5, coups: 15, buts: { jam: 60 },
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _, _],
    fond: ['....c....', '...ccc...', '...ccc...', N, N, N, N, N, N, N, N] },

  { nom: 'Trop verts, dit le renard', idee: 'Goupil n\'a pas tort : toutes les grappes sont vertes ! Une seule couleur compte, alors ne gaspille pas le moindre bonbon vert.', couleurs: 5, coups: 17, buts: { vases: true },
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' ddd_ddd ',
      ' ddddddd ',
      '  ddddd  ',
      '   ddd   '] },

  { nom: 'Les murets des terrasses', idee: 'Le jus dévale trois terrasses, mais les murets se sont écroulés tout en bas : descends vite, puis ouvre les pierres pour lui laisser la place.', couleurs: 5, coups: 24, buts: { jam: 63, crates: true },
    plan: [
      '___      ',
      '___      ',
      '______   ',
      '______   ',
      _, _, _,
      _,
      '22_222_22',
      '222222222',
      '222222222'],
    fond: ['ccc......', 'ccc......', N, N, N, N, N, N, N, N, N] },

  { nom: 'Le filet aux étourneaux', idee: 'Le filet protège les meilleurs rangs, et les étourneaux ne peuvent pas s\'y poser : garde-le fermé pour les coincer en haut, ou ouvre-le tout de suite ?', couleurs: 5, coups: 22, buts: { flies: true, cages: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: ['b.......b', '.b.....b.', 'b..b.b..b', N, '.b.....b.', N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', '.kkkkkkk.'] },

  // --- On vendange ---
  { nom: 'La flaque sous la treille', idee: 'Des grappes roses et noires baignent dans une flaque : cueille-les d\'abord pour libérer le jus, puis conduis-le jusqu\'en haut des deux montants.', couleurs: 5, coups: 20, buts: { vases: true, jam: 70 },
    plan: [
      '__     __',
      '__     __',
      '__     __',
      _, _, _, _,
      _,
      ' bbb_eee ',
      ' bbb_eee ',
      ' bbb_eee '],
    fond: [N, N, N, N, N, N, N, N, '.ccccccc.', '.ccccccc.', '.ccccccc.'] },

  { nom: 'Le tracteur et sa remorque', idee: 'Le tracteur est calé à gauche, la remorque déborde de grappes à droite : décharge-la, ou pousse le tracteur pour avoir enfin de la place ?', couleurs: 5, coups: 22, buts: { giants: true, vases: true },
    plan: [
      V,
      '  _______',
      _, _, _, _,
      '______aaa',
      '_____aaee',
      '____aaeec',
      '____aeecc',
      '__  _  __'],
    geants: [[0, 5, 4, 4, 15]] },

  // 7. DIFFICILE
  { nom: 'La presse est descendue', idee: 'Le plateau de la presse coupe la cuve en deux : tout le jus est resté au-dessus et rien ne coule tant que ce gros disque n\'a pas cédé.', couleurs: 5, coups: 22, buts: { giants: true, jam: 78 },
    plan: [
      '   ___   ',
      '   ___   ',
      _, _, _, _, _, _, _,
      '222222222',
      ' 2222222 '],
    fond: ['...ccc...', '...ccc...', N, N, N, N, N, N, N, N, N],
    geants: [[0, 5, 9, 2, 15]] },

  // 8. REPOS
  { nom: 'Les moustaches violettes', idee: 'Tout le monde a goûté le jus, et ça se voit : une grande frimousse à débarbouiller, avec du rose et du bleu.', couleurs: 5, coups: 18, buts: { collect: { 1: 62, 4: 62 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      ' _______ ',
      '  _____  ',
      V] },

  { nom: 'Le terrier de Goupil', idee: 'L\'entrée est à gauche, le garde-manger au fond à droite : suis la galerie, il y cache trois grappes qu\'il jure n\'avoir jamais goûtées.', couleurs: 5, coups: 21, buts: { treasures: true },
    plan: [
      '____     ',
      '_____    ',
      '_______  ',
      _, _, _, _,
      '   ______',
      '__ ______',
      '___222222',
      '___222222'],
    fond: [N, N, N, N, 'jjj......', 'jjj...JJJ', '......JJJ', '......JJJ', '....JJJ..', '....JJJ..', '....JJJ..'],
    tresors: [[0, 4, 3, 2], [6, 5, 3, 3], [4, 8, 3, 3]] },

  // 10. LE GRAND TABLEAU
  { nom: 'La cave aux trois voûtes', idee: 'Un vieux foudre dort sous la voûte du milieu, les bouteilles sous les deux autres : fais couler le jus entre les piliers, avec des alignements debout.', couleurs: 5, coups: 25, buts: { giants: true, vases: true, jam: 56 },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      'bb ___ ee',
      'bb ___ ee'],
    fond: ['...ccc...', '...ccc...', N, N, N, N, N, N, N, N, N],
    geants: [[3, 7, 3, 4, 10]] },

  { nom: 'Le petit train des bouteilles', idee: 'Les bouteilles défilent sous un plancher percé d\'un seul trou : prépare la couleur de celle qui arrive, pas de celle qui s\'en va.', couleurs: 5, coups: 21, buts: { vases: true, crates: true },
    plan: [
      V,
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '3333_3333',
      '2222_2222',
      'aebdceabd'],
    tapis: [[10, 1]] },

  { nom: 'Les ronces de la vieille vigne', idee: 'Personne n\'est venu ici depuis des années, et les ronces au chocolat repoussent des deux côtés : garde un œil sur elles pendant que tu ouvres le vieux portillon.', couleurs: 5, coups: 21, buts: { choco: true, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      'X_______X',
      'XX_333_XX',
      'XX23332XX',
      'XX23332XX'] },

  // 13. DIFFICILE
  { nom: 'Le jus sous les verrous', idee: 'Tout le jus est enfermé dans la citerne du milieu : quatre clés d\'abord, et garde assez de coups pour le conduire dans les quatre coins.', couleurs: 5, coups: 22, buts: { keys: true, jam: 81 },
    plan: [
      '__     __',
      '___   ___',
      _,
      '___GGG___',
      '___GGG___',
      '___GGG___',
      _, _,
      '33_____33',
      '333_3_333',
      'K33K_K33K'],
    fond: [N, N, N, '...ccc...', '...ccc...', '...ccc...', N, N, N, N, N] },

  // --- En cuisine ---
  // 14. REPOS
  { nom: 'L\'épouvantail prend la pose', idee: 'Il a mis son plus beau chapeau et les oiseaux l\'adorent : des rayés pour sa chemise, des hélices pour faire tourner ses manches.', couleurs: 5, coups: 19, buts: { special: { r: 8, f: 6 } },
    plan: [
      '   ___   ',
      '  _____  ',
      '   ___   ',
      _, _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' __   __ '] },

  { nom: 'Le chaudron de confiture', idee: 'La confiture de raisin bout, et ça fait des bulles : crève les plus pressées, puis étale tout jusqu\'aux deux anses.', couleurs: 5, coups: 20, meche: 8, buts: { timers: true, jam: 72 },
    plan: [
      V,
      '__ ___ __',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      ' 22___22 ',
      ' 2222222 '],
    sur: [N, N, '..t...t..', '....t....', 't.......t', N, '..t...t..', N, '..t...t..', N, N],
    fond: [N, N, N, N, N, N, N, '....c....', '...ccc...', N, N] },

  { nom: 'La vigne grimpe au clocher', idee: 'Ici tout monte, le jus aussi : les plus belles grappes ont poussé au sommet du clocher, et on y accède par une fenêtre étroite.', couleurs: 5, coups: 19, envers: true, buts: { vases: true, jam: 58 },
    plan: [
      '    c    ',
      '   ccc   ',
      '  aa_ee  ',
      '  aa_ee  ',
      '  22_22  ',
      '  22_22  ',
      ' _______ ',
      _, _, _, _],
    fond: [N, N, N, N, N, N, N, N, N, '...ccc...', '...ccc...'] },

  // 17. SUPER DIFFICILE
  { nom: 'Minuit au pressoir', idee: 'Goupil a verrouillé les bouteilles et emporté les clés dans les deux angles : ouvre un angle, puis l\'autre, et pense au jus tout au long du chemin.', couleurs: 5, coups: 24, buts: { keys: true, vases: true, jam: 70, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      '22_____22',
      '222aca222',
      'KK2aca2KK'],
    fond: ['...ccc...', '...ccc...', N, N, N, N, N, N, N, N, N] },

  // --- La fête du village ---
  // 18. REPOS
  { nom: 'La ronde autour du puits', idee: 'Tout le village danse en se tenant la main : du jaune et du vert, et on tourne dans le sens qu\'on veut.', couleurs: 5, coups: 20, buts: { collect: { 2: 62, 3: 62 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      _,
      '___   ___',
      '___   ___',
      '___   ___',
      _,
      _,
      ' _______ ',
      '  _____  '] },

  { nom: 'La charrette fleurie', idee: 'Deux grandes roues et un chargement de grappes entre les deux : débloque une roue pour dégager le flanc, ou décharge par le dessus.', couleurs: 5, coups: 23, buts: { giants: true, vases: true },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      '___bdb___',
      '___bdb___',
      '___ded___',
      '___ded___',
      '___   ___'],
    geants: [[0, 7, 3, 3, 14], [6, 7, 3, 3, 14]] },

  // 20. GARDIEN
  { nom: 'Goupil goûte enfin', idee: 'Trop verts ? Trop hauts ? Trop sucrés ? Il n\'a plus d\'excuse : montre-lui de beaux bonbons spéciaux, et fais couler le jus jusqu\'au bout de son museau.', couleurs: 5, coups: 22, buts: { boss: 20, jam: 55 },
    plan: [
      '_       _',
      '__     __',
      '___   ___',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '    _    '],
    fond: ['c.......c', 'cc.....cc', N, N, N, N, N, N, N, N, N] },
];
