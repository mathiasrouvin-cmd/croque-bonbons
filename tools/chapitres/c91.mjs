// Chapitre 91 « Station Lunaire » (1801 à 1820) : la lettre arrivée avec cinquante ans de retard.
// Apolline, factrice, fait sa dernière tournée avant la retraite, et c'est la plus longue : la Lune ! Dans sa sacoche, une ruche pour la serre de là-haut (1), des timbres
// qui changent de prix (2), et une vieille enveloppe, « À l'habitant de la Lune », retrouvée derrière une armoire du bureau de poste. Décollage (3), pagaille en apesanteur (4),
// alunissage (5), sas (6), jeep au fond du trou (7), un thé qui flotte (8). On sonne partout (9), la Terre se lève (10), les abeilles découvrent la serre (11), le robot Tamponneur
// tamponne (12), la nuit tombe pour quatorze jours (13), on saute pour se réchauffer (14)… et toujours personne pour la lettre ! Une vieille trace (15) mène au plus ancien robot
// de la station (16), une pluie de cailloux enferme tout le monde dans la serre (17), et là, on l'ouvre : « Il y a quelqu'un, là-haut ? Si oui, allumez la lumière. » Apolline
// reconnaît l'écriture : c'est la sienne, à sept ans (18). Alors on allume tout, fenêtre après fenêtre (19), jusqu'au Grand Projecteur (20). Sur la Terre, une petite fille lève le nez.
// Abeilles = la ruche en voyage ; caméléons = timbres, voyants et reflets qui changent ; confiture = la lumière qui se répand.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Le voyage ---
  { nom: 'La sacoche qui bourdonne', idee: 'Une ruche part pour la Lune, et le couvercle ferme mal : attrape les abeilles en passant, sans oublier le jaune du miel pour la route.', couleurs: 5, coups: 16, buts: { flies: true, collect: { 2: 78 } },
    plan: [
      '   ___   ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _, _,
      '  _____  '],
    sur: [N, '...b.b...', N, '...b.b...', N, '.b..b..b.', N, 'b..b.b..b', N, '.b.b.b.b.', N] },

  { nom: 'Un timbre pour la Lune, combien ?', idee: 'Le prix change à chaque coup d\'œil, comme les couleurs du timbre : décolle le bord collant, puis sers-toi des indécis du milieu pour nettoyer l\'image.', couleurs: 5, coups: 17, buts: { jelly: true, cages: true },
    plan: [
      '_ _ _ _ _',
      _, ' _______ ', _, ' _______ ', _, ' _______ ', _, ' _______ ', _,
      '_ _ _ _ _'],
    sur: [N, N, '.KKKKKKK.', '.K.....K.', '.K.m.m.K.', '.K.....K.', '.K.m.m.K.', '.K.....K.', '.KKKKKKK.', N, N],
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N] },

  { nom: 'Trois, deux, un, timbrez !', idee: 'La fusée attend entre ses deux réservoirs, sur un gros nuage de fumée : détache les réservoirs, ou pousse-la par en dessous une fois la fumée dissipée ?', couleurs: 5, coups: 24, buts: { giants: true, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      _, _, _, _, _, _,
      '_________',
      '222222222',
      '222222222'],
    sur: [N, N, N, 'm.......m', N, 'm.......m', N, N, N, N, N],
    geants: [[3, 2, 3, 5, 15], [1, 4, 1, 3, 10], [7, 4, 1, 3, 10]] },

  { nom: 'Les colis nagent au plafond', idee: 'Plus de haut, plus de bas, et tout le courrier flotte dans le filet du toit : déchire le filet par un seul côté, puis déballe de l\'intérieur.', couleurs: 5, coups: 19, envers: true, buts: { eggs: true, crates: true },
    plan: [
      ' 3FFFFF3 ',
      '33FFFFF33',
      '33FFFFF33',
      '333333333',
      _, _, _, _, _,
      ' _______ ',
      V] },

  { nom: 'Quatre pattes et pas un accroc', idee: 'Le module se pose sur ses quatre pieds, un par cerise : creuse quatre couloirs dans la croûte de lune, là où les pieds vont descendre.', couleurs: 5, coups: 24, cerises: 4, buts: { cherries: 4, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      '222222222',
      '33 222 33'],
    sur: [N, N, N, '.m.....m.', N, '.m.....m.', N, N, N, N, N] },

  { nom: 'Une porte à la fois, dit le sas', idee: 'Deux chambres, et trois hublots collés entre les deux : ouvre le passage au milieu et les abeilles changeront de pièce, alors vide d\'abord ton côté.', couleurs: 5, coups: 20, buts: { cages: true, flies: true },
    plan: [
      '___   ___',
      '___   ___',
      _, _, _, _, _, _, _,
      '___   ___',
      '___   ___'],
    sur: [N, 'b.......b', '...KKK...', '.b.KKK.b.', '...KKK...', 'b..KKK..b', '...KKK...', '.b.KKK.b.', '...KKK...', 'b.......b', N] },

  // 7. DIFFICILE
  { nom: 'La jeep au fond du trou', idee: 'Le chemin tournait, pas la jeep ! Elle dort sur le toit au fond du cratère : la pousser d\'en haut suffit pour elle, mais les bords demandent de creuser des deux côtés.', couleurs: 5, coups: 25, buts: { giants: true, crates: true },
    plan: [
      _, _, _, _, _, _,
      '3_______3',
      '33_____33',
      '222___222',
      '222___222',
      V],
    geants: [[3, 8, 3, 2, 10], [2, 6, 5, 2, 11]] },

  // 8. REPOS
  { nom: 'Le thé flotte hors de la tasse', idee: 'On l\'attrape au vol, une boule après l\'autre, sans enlever son casque : du rose pour la framboise, du vert pour la menthe.', couleurs: 5, coups: 19, buts: { collect: { 1: 68, 3: 68 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '__     __',
      '__     __',
      _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  '] },

  // --- La tournée ---
  { nom: 'Trois dômes, trois sonnettes', idee: '« Ce n\'est pas pour moi ! » Chaque voisin n\'ouvre qu\'à sa couleur, rouge, jaune ou bleue : sers-toi des timbres indécis pour sonner deux fois.', couleurs: 5, coups: 21, buts: { vases: true, crates: true },
    plan: [
      _, _, _, _, _, _,
      '_________',
      'aa_ccc_ee',
      'aa2ccc2ee',
      'aa2ccc2ee',
      '222222222'],
    sur: [N, N, '.m..m..m.', N, '.m..m..m.', N, N, N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'La Terre se lève, tout s\'arrête', idee: 'Une grosse bille bleue au-dessus de l\'horizon, et même les abeilles la regardent : fais-la monter, ou balaie d\'abord la colline où tout le monde s\'assoit ?', couleurs: 5, coups: 25, buts: { giants: true, flies: true, jelly: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '___222___',
      '_2222222_',
      '222222222'],
    sur: [N, N, '..m...m..', N, '.b.....b.', N, 'b.......b', '..b.b.b..', 'b.......b', N, N],
    fond: [N, N, N, N, N, N, N, N, '..jjjjj..', '.jjjjjjj.', 'jjjjjjjjj'],
    geants: [[3, 3, 3, 3, 15]] },

  { nom: 'Premier jour de travail à la serre', idee: 'Trois bacs de boutons bien fermés, et une ruche entière qui s\'impatiente : fais craquer les cloisons, puis ouvre les fleurs par le haut.', couleurs: 5, coups: 19, buts: { eggs: true, flies: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      '3_______3',
      '333333333',
      'FF3FFF3FF',
      'FF3FFF3FF',
      'FF3FFF3FF'],
    sur: [N, '..b...b..', N, 'b..b.b..b', N, '.b..b..b.', N, N, N, N, N] },

  { nom: 'Le robot tamponne plus vite', idee: 'Le robot a mis ses deux tapis en marche, et les boîtes rouges croisent les bleues : attends que la bonne couleur passe sous ton alignement.', couleurs: 5, coups: 19, buts: { vases: true, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      'aaa___eee',
      'eee___aaa',
      '333333333',
      '3333 3333'],
    sur: [N, N, N, N, '..m...m..', N, N, N, N, N, N],
    tapis: [[7, 1], [8, -1]] },

  // 13. DIFFICILE
  { nom: 'La nuit dure quatorze jours', idee: 'L\'ombre avance des deux côtés du cratère et ne dort jamais : repousse-la à chaque coup, sans laisser les abeilles se cacher derrière.', couleurs: 5, coups: 21, buts: { choco: true, flies: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '33_____33',
      'X33___33X',
      'XX33333XX',
      'XXX333XXX'],
    sur: [N, '..b...b..', N, 'b..b.b..b', N, '.b.b.b.b.', N, N, N, N, N] },

  // 14. REPOS
  { nom: 'Un petit saut, dix mètres', idee: 'Pour se réchauffer, rien de tel qu\'un grand bond : des hélices pour s\'envoler, des rayés pour freiner.', couleurs: 5, coups: 20, buts: { special: { f: 6, r: 8 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '____ ____',
      '___   ___',
      '___   ___',
      '___   ___',
      '__     __'] },

  // --- Mais à qui est cette lettre ? ---
  { nom: 'Ici, une trace ne s\'efface jamais', idee: 'Pas de vent, pas de pluie : les roues d\'une très vieille jeep sont encore là. Suis les deux ornières jusque sous l\'éboulement : trois souvenirs sont tombés en route.', couleurs: 5, coups: 23, buts: { treasures: true, jelly: true },
    plan: [
      _, _, _, _, _, _, _,
      _,
      '222222222',
      '222222222',
      V],
    sur: [N, '....m....', N, 'm........', N, '........m', N, N, N, N, N],
    fond: ['.JJ..JJ..', '.JJ..JJ..', '.JJ..JJ..', '..JJ..JJ.', '..JJ..JJ.', '..JJ..JJ.', '.JJ..JJ..', '.JJ..JJ..', '.JJ..JJ..', '.JJ..JJ..', N],
    tresors: [[1, 0, 2, 3], [6, 3, 2, 3], [1, 6, 2, 4]] },

  { nom: 'Le doyen rouille debout', idee: 'Pépin-Mécano, premier robot de la Lune, a les deux bras coincés depuis cinquante ans : décoince les bras, ou réveille la tête et le ventre ?', couleurs: 5, coups: 23, buts: { giants: true, cages: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _,
      '___   ___'],
    sur: [N, N, N, N, 'KK.....KK', 'KK.....KK', 'KK.....KK', 'KK.....KK', N, 'm.......m', N],
    geants: [[3, 1, 3, 2, 13], [3, 4, 3, 4, 15]] },

  // 17. SUPER DIFFICILE
  { nom: 'Pluie de cailloux sur la serre', idee: 'Tous à l\'abri, les volets sont tombés ! Deux gros cailloux pèsent sur le toit, les clés sont sous l\'or : garde les abeilles près de toi, et libère un côté à la fois.', couleurs: 5, coups: 24, buts: { giants: true, keys: true, flies: true, crates: true },
    plan: [
      ' GGGGGGG ',
      'GGGGGGGGG',
      _, _, _, _, _, _,
      '33_____33',
      '333___333',
      '3K3___3K3'],
    sur: [N, N, 'b.......b', N, '...b.b...', N, '...b.b...', N, '...b.b...', N, N],
    geants: [[1, 4, 2, 3, 14], [6, 4, 2, 3, 14]] },

  // 18. REPOS
  { nom: '« Allumez la lumière »', idee: 'L\'enveloppe est ouverte, et Apolline reconnaît sa propre écriture : elle avait sept ans. Du jaune et du bleu, le temps de sécher une larme.', couleurs: 5, coups: 19, buts: { collect: { 2: 64, 4: 64 } },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      '____ ____',
      '___   ___',
      _, _, _, _],
    sur: [N, N, N, N, N, N, N, N, '..m...m..', N, N] },

  { nom: 'Une fenêtre, puis deux, puis toutes', idee: 'On répond ! La lumière part de la petite cuisine, tout en bas : étale-la autour des quatre piliers, les abeilles portent aussi leur lampion.', couleurs: 5, coups: 20, buts: { jam: 73, flies: true },
    plan: [
      ' _______ ',
      _, _,
      '__ ___ __',
      '__ ___ __',
      _, _,
      '__ ___ __',
      '__ ___ __',
      _, _],
    sur: [N, 'b..b.b..b', N, N, '...b.b...', N, 'b.......b', N, '...b.b...', N, N],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'] },

  // 20. GARDIEN
  { nom: 'Le Grand Projecteur ouvre l\'œil', idee: 'Il n\'a rien éclairé depuis cinquante ans, on ne lui avait rien demandé. Soulève ses deux paupières, réveille-le à coups de bonbons spéciaux… et sur la Terre, une petite fille lève le nez.', couleurs: 5, coups: 20, buts: { boss: 24, cages: true, flies: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, '..KKKKK..', '.KKKKKKK.', '.KK...KK.', '..b.b.b..', 'b..m.m..b', '..b.b.b..', '.KK...KK.', '.KKKKKKK.', '..KKKKK..', N] },
];
