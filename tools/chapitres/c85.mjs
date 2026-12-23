// Chapitre 85 « Parc Pop-Corn » (1681 à 1700) : la plus longue file d'attente du monde.
// Dix heures, le parc ouvre. Devant la grille, une file immense, et personne ne sait ce qu'il y a au bout. « Si elle est si longue, c'est que c'est formidable ! »
// dit Papi Octave, et Zélie se met derrière lui. Toute la journée, la file avance d'un pas à chaque coup, et elle passe PARTOUT : la grille et le premier cornet (1-2),
// la toise et les autos (3-4). Même Mado, la dame du pop-corn, a quitté sa machine pour faire la queue : plus personne ne surveille le caramel, le chocolat ni le maïs (5-6) !
// La grande montée (7), les oreilles (8), les bûches (9), le Grand Huit (10), le cinéma en plein air (11), la mascotte coincée (12), le looping (13), un banc (14),
// les peluches (15), les moineaux (16). Le soir, Zélie reconnaît un dos : celui de Papi. La file fait une boucle, chacun attendait derrière tout le monde (17) !
// Fou rire général (18). Et puisqu'on est déjà tous en rang, il ne manque que la musique : voilà la parade (19), jusqu'à la machine géante, pleine à craquer (20).
// Tapis = la file qui avance ; chocolat = le nappage que plus personne ne surveille ; œufs = grains de maïs pas encore éclatés ; prisons = barres de sécurité et fermeture éclair.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export default [
  // --- On prend la file ---
  { nom: 'C\'est ici qu\'on fait la queue ?', idee: 'La file zigzague entre les cordons et avance d\'un pas à chaque coup : regarde de quel côté va le dernier rang, c\'est lui qui pousse la barrière dorée.', couleurs: 5, coups: 17, buts: { crates: true, collect: { 0: 50 } },
    plan: [
      _, _, _,
      '    _____',
      '    _____',
      _, _,
      '_____    ',
      '_____    ',
      _, '333333333'],
    tapis: [[2, 1], [5, -1], [9, 1]] },

  { nom: 'Un cornet pour patienter', idee: 'Une rayure de gaufrette dorée, une rayure de nappage, jusqu\'à la pointe : descends par le milieu et grignote un peu de nappage à chaque coup.', couleurs: 5, coups: 18, buts: { choco: true, crates: true },
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _, _,
      'XX_____XX',
      ' 33___33 ',
      ' XX___XX ',
      '  33_33  ',
      '  XX3XX  '] },

  { nom: 'Plus petit que la girafe', idee: 'Pour monter, il faut dépasser le genou de la girafe ! Frappe son long cou par le grand côté, et pousse les cales dorées qui défilent à ses pieds.', couleurs: 5, coups: 21, buts: { giants: true, crates: true },
    plan: [
      '  __  ___',
      ' ________',
      ' ________',
      _, _, _, _, _, _,
      '333_333_3',
      '33333333_'],
    geants: [[5, 1, 3, 2, 12], [5, 3, 2, 5, 15]],
    tapis: [[9, -1], [10, 1]] },

  { nom: 'Quatre autos, une seule flaque', idee: 'Quatre autos tamponneuses sont coincées autour d\'une flaque de soda : éponge en te faufilant entre elles, et garde tes rayés debout, chacun peut en bousculer deux d\'un coup.', couleurs: 5, coups: 20, buts: { giants: true, jelly: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, N, N, '...JJJ...', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', '...JJJ...', N, N, N],
    geants: [[1, 1, 2, 3, 12], [6, 1, 2, 3, 12], [1, 7, 2, 3, 12], [6, 7, 2, 3, 12]] },

  // --- Plus personne à la machine ---
  { nom: 'Mais qui surveille la marmite ?', idee: 'Mado fait la queue comme tout le monde, et sa marmite verse toute seule : éponge le comptoir qui défile, ou renverse la marmite d\'abord ?', couleurs: 5, coups: 20, buts: { choco: true, giants: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _,
      '333___333',
      'XX3XXX3XX',
      'X3X333X3X'],
    geants: [[3, 2, 3, 3, 15]],
    tapis: [[9, 1]] },

  { nom: 'Le maïs saute au plafond', idee: 'Pop ! Tout s\'envole, et les grains durs restent collés là-haut : perce le couvercle doré par en dessous, un rang de grains tourne pour venir à toi.', couleurs: 5, coups: 18, envers: true, buts: { eggs: true, crates: true },
    plan: [
      'FFFFFFFFF',
      'FFF3F3FFF',
      '333333333',
      '3_33333_3',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  '],
    tapis: [[1, 1]] },

  // 7. DIFFICILE
  { nom: 'Clac, clac, clac, la grande montée', idee: 'Le train grimpe marche après marche, barres de sécurité baissées, et du chocolat colle aux roues : libère les wagons du haut, le nappage du bas n\'attend pas.', couleurs: 5, coups: 23, buts: { cages: true, choco: true },
    plan: [
      '      ___',
      '      ___',
      '    _____',
      '    _____',
      '  _______',
      '  _______',
      _, _, _,
      'X33___33X',
      'XXX333XXX'],
    sur: ['......KKK', '......KKK', '....KKK..', '....KKK..', '..KKK....', '..KKK....', 'KKK......', 'KKK......', N, N, N] },

  // 8. REPOS
  { nom: 'Des oreilles pour tout le monde', idee: 'Deux grandes oreilles rondes, un bandeau, et tout le parc te sourit : du rose pour l\'intérieur, du bleu pour le ruban.', couleurs: 5, coups: 22, buts: { collect: { 1: 56, 4: 56 } },
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      ' _______ ',
      _, _, _,
      '___   ___',
      '___   ___',
      '__     __',
      '__     __'] },

  { nom: 'La rivière aux bûches', idee: 'Les bûches dorées glissent dans les deux sens, et l\'eau a éclaboussé jusqu\'aux quais : ouvre une brèche dans les bûches, elle passera devant toutes les flaques du fond.', couleurs: 5, coups: 21, buts: { jelly: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _,
      _, _, _,
      '_33___33_',
      '333___333',
      '3333_3333',
      '333333333'],
    fond: [N, N, N, 'JJJJJJJJJ', N, 'JJJJJJJJJ', N, N, N, '..JJJJJ..', '..JJJJJ..'],
    tapis: [[7, 1], [9, -1]] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le Grand Huit', idee: 'Il s\'appelle comme ça parce que c\'est un huit ! Les deux boucles se croisent sur le quai roulant : lave les rails, et ne laisse pas le chocolat quitter la gare.', couleurs: 5, coups: 23, buts: { jelly: true, choco: true },
    plan: [
      '  _____  ',
      ' _______ ',
      '___   ___',
      '___   ___',
      ' _______ ',
      _,
      ' _______ ',
      '___   ___',
      '___   ___',
      'XX_____XX',
      ' XXXXXXX '],
    fond: [
      '..JJJJJ..',
      '.JJ...JJ.',
      'JJ.....JJ',
      'JJ.....JJ',
      '.JJ...JJ.',
      '...JJJ...',
      '.JJ...JJ.',
      'JJ.....JJ',
      'JJ.....JJ',
      N, N],
    tapis: [[5, 1]] },

  // --- La file continue ---
  { nom: 'Silence, le film commence', idee: 'Le grand écran est encore noir, et les trois bobines sont au fond des glacières : ouvre-les pour lancer le film, puis cherche les trois héros sur l\'image.', couleurs: 5, coups: 23, buts: { keys: true, treasures: true },
    plan: [
      _,
      'GGGGGGGGG',
      'GGGGGGGGG',
      'GGGGGGGGG',
      'GGGGGGGGG',
      _, _, _,
      '__ ___ __',
      '33 _3_ 33',
      '3K 3K3 K3'],
    fond: [N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', N, N, N, N, N, N],
    tresors: [[1, 2, 2, 3], [3, 3, 3, 2], [6, 2, 2, 3]] },

  { nom: 'La fermeture de Poupou l\'ours', idee: 'Il fait la queue depuis ce matin et sa fermeture éclair est coincée : ouvre-la cran par cran, il a rangé son goûter dans les deux poches du ventre.', couleurs: 5, coups: 24, buts: { cages: true, treasures: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      '111___111',
      '111___111',
      ' 11___11 '],
    sur: [N, N, N, '...KKK...', '...KKK...', '...KKK...', '...KKK...', '...KKK...', N, N, N],
    fond: [N, N, N, N, N, N, N, 'jjj...jjj', 'JJJ...JJJ', 'JJ.....JJ', N],
    tresors: [[0, 7, 2, 3], [7, 7, 2, 3]] },

  // 13. DIFFICILE
  { nom: 'La tête en bas dans le looping', idee: 'En haut de la boucle, tout ce qu\'on avait dans les poches reste collé au plafond, sous le chocolat : perce par les deux côtés de l\'anneau, le rail emporte le reste.', couleurs: 5, coups: 23, envers: true, buts: { treasures: true, choco: true },
    plan: [
      ' XXXXXXX ',
      'XXXXXXXXX',
      '33_____33',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      _, _,
      ' _______ ',
      '  _____  '],
    fond: ['.JJJJJJJ.', '.JJJJJJJ.', N, N, N, N, N, N, N, N, N],
    tresors: [[1, 0, 2, 2], [3, 0, 3, 2], [6, 0, 2, 2]],
    tapis: [[7, 1]] },

  // 14. REPOS
  { nom: 'Un banc ! Garde ma place', idee: 'Cinq minutes assis, les pieds en éventail, Papi garde la place : des hélices et des rayés, autant que tu veux.', couleurs: 5, coups: 23, buts: { special: { r: 6, f: 6 } },
    plan: [
      '         ',
      _, _, _,
      '__     __',
      _, _, _,
      '__     __',
      '__     __',
      '__     __'] },

  { nom: 'La pince aux peluches', idee: 'Les peluches tournent dans leur vitrine, rouges, vertes et bleues : attends que la bonne passe sous ta couleur, puis descends la pince.', couleurs: 5, coups: 21, buts: { vases: true, crates: true },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      _, _, _, _,
      '3_3_3_3_3',
      'aa3ddd3ee',
      'aa3ddd3ee',
      '333333333'],
    tapis: [[8, 1], [9, -1]] },

  { nom: 'Les moineaux font aussi la queue', idee: 'Ils arrivent en bande devant le chariot doré aux roues en chocolat : chasse-les tout près du chariot, chaque coup comptera double, puis dégage une roue après l\'autre.', couleurs: 5, coups: 23, buts: { flies: true, choco: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _,
      '__33333__',
      '333333333',
      '3XX333XX3'],
    sur: ['..b...b..', 'b.b...b.b', '.b.....b.', 'b.b...b.b', '.b.....b.', 'b.b...b.b', '.b.....b.', N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'La file se mord la queue', idee: 'Mais… ce dos, devant, c\'est celui de Papi ! On tourne en rond depuis ce matin : deux rangs contraires, quatre clés sous les cordons dorés, et le chocolat au milieu à couper en premier.', couleurs: 5, coups: 21, buts: { keys: true, choco: true, treasures: true, crates: true },
    plan: [
      ' _______ ',
      _,
      _,
      '_GGGGGGG_',
      '_GGGGGGG_',
      '_GGGGGGG_',
      _,
      _,
      '33XX_XX33',
      '3K33X33K3',
      'K333X333K'],
    fond: [N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', N, N, N, N, N],
    tresors: [[1, 3, 2, 3], [3, 3, 3, 2], [6, 3, 2, 3]],
    tapis: [[2, 1], [6, -1]] },

  // --- Tous ensemble ---
  // 18. REPOS
  { nom: 'Le fou rire de la file', idee: 'Ha ! Ha ! Tout le monde attendait derrière tout le monde. Croise tes alignements en L ou en T, et que ça éclate de rire !', couleurs: 5, coups: 22, buts: { special: { w: 6 }, collect: { 2: 50 } },
    plan: [
      '___   ___',
      '___   ___',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      _,
      '_       _',
      '_       _'] },

  { nom: 'Puisqu\'on est déjà en rang', idee: 'Il ne manquait que la musique : la file devient parade ! Allume les lampions rouges et bleus qui défilent en sens contraires, et balaie le chocolat entre les barrières dorées.', couleurs: 5, coups: 18, buts: { vases: true, choco: true, crates: true },
    plan: [
      '_ _____ _',
      _, _, _, _, _, _,
      'X_______X',
      'aaa333aaa',
      'XX33333XX',
      'eee333eee'],
    tapis: [[8, 1], [10, -1]] },

  // 20. GARDIEN
  { nom: 'La machine prête à craquer', idee: 'Une journée entière sans Mado : la machine géante est pleine jusqu\'au couvercle ! Essuie le nappage, démonte le couvercle doré, attrape au passage les derniers grains, secoue-la à coups de bonbons spéciaux… et il y aura du pop-corn pour toute la file.', couleurs: 5, coups: 19, buts: { boss: 24, choco: true, crates: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _,
      'XX_____XX',
      'X3333333X',
      '333FFF333',
      '333FFF333'],
    tapis: [[4, 1]] },
];
