// Chapitre 52 « Bazar Loukoum » (1021 à 1040) : trois vœux et pas un de plus.
// Pour deux sous, la petite Lina achète la plus vieille lampe du bazar (1). Dedans dort Pouf, un génie débutant qui exauce tout de travers.
// Premier vœu : « Je voudrais un tapis volant. » Pouf fait s'envoler TOUT le bazar (2-6) ! On répare les dégâts chez les marchands (7-9), puis on entre
// dans la lampe pour réveiller Pouf, qui s'est rendormi (10). Deuxième vœu : « Que ça sente bon ! » Les flacons se multiplient jusqu'aux coupoles (11-13).
// On souffle (14), on range (15-16), on cherche le grimoire du parfait génie (17). Fête aux lanternes (18), troisième vœu : que Pouf soit libre (19)…
// à condition de convaincre son grand-père, le Génie Tonnerre (20).
// Flacons = les parfums, toujours au bout de leur colonne ; à l'envers = le bazar qui s'envole ; géants = marchands et lampe.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Premier vœu : un tapis volant ---
  { nom: 'La lampe à deux sous', idee: 'Une vieille lampe est en vente derrière la pyramide de parfums : vide un côté, puis l\'autre, le jaune du milieu se laisse prendre par le sommet.', couleurs: 5, coups: 15, buts: { vases: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '____c____',
      '___ccc___',
      '_bbcccdd_',
      'bbbcccddd'] },

  { nom: 'Le tapis ondule', idee: 'Pouf ! Tout s\'envole, et le tapis fait une grande vague d\'un mur à l\'autre : frotte d\'abord ses deux pointes, on ne les atteint que par un côté.', couleurs: 5, coups: 19, envers: true, buts: { jelly: true },
    plan: [
      '____     ',
      '_____    ',
      '_______  ',
      _, _, _, _, _,
      '  _______',
      '    _____',
      '     ____'],
    fond: ['JJJJ.....', 'JJJJJ....', 'JJJJJ....', '...jjj...', '...jjj...', '...jjj...', '...jjj...', '...jjj...', '....JJJJJ', '....JJJJJ', '.....JJJJ'] },

  { nom: 'Des ballots sous les arcades', idee: 'Les ballots de laine sont montés se coller aux deux arcades : perce le pilier du milieu ou croque les voûtes par-dessous ?', couleurs: 5, coups: 25, envers: true, buts: { crates: true, collect: { 0: 60 } },
    plan: [
      '333333333',
      '33__3__33',
      '2___2___2',
      _, _, _, _, _, _,
      '__ ___ __',
      '__ ___ __'] },

  { nom: 'Le marchand bavard', idee: 'Il raconte ses soixante-dix cousins et te tient par la manche : défais ses deux bras pour le pousser par les côtés, ou vise son gros ventre.', couleurs: 5, coups: 21, buts: { giants: true, cages: true },
    plan: [
      '   ___   ',
      '  _____  ',
      _, _, _, _, _, _, _, _,
      '____ ____'],
    sur: [N, N, N, N, 'KKK...KKK', 'KKK...KKK', 'KK.....KK', 'KK.....KK', N, N, N],
    geants: [[3, 3, 3, 5, 15]] },

  { nom: 'Le grand lustre', idee: 'Un lustre de verre pend à la voûte et tout monte vers lui : le bras vert, le bras rouge, et la longue goutte jaune à prendre par ses deux flancs.', couleurs: 5, coups: 19, envers: true, buts: { vases: true },
    plan: [
      'dddcccaaa',
      'dddcccaaa',
      'dd_ccc_aa',
      '___ccc___',
      '____c____',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '    _    '] },

  { nom: 'Embouteillage de tapis volants', idee: 'Trois gros tapis en panne bloquent le ciel et les autres klaxonnent autour : pousse les gros par leurs grands côtés, là où la circulation t\'apporte des couleurs.', couleurs: 5, coups: 17, envers: true, buts: { giants: true, cages: true },
    plan: [
      '_________',
      _, _, _, _, _, _, _, _, _,
      '__     __'],
    sur: [N, N, 'KKKK.KKKK', N, N, 'KKKK.KKKK', N, N, 'KKKK.KKKK', N, N],
    geants: [[0, 3, 5, 2, 15], [4, 6, 5, 2, 15], [2, 0, 5, 2, 15]],
    tapis: [[2, 1], [5, -1], [8, 1]] },

  // 7. DIFFICILE
  { nom: 'Le café déborde', idee: 'Le café monte autour des petits verres : éponge un peu à chaque coup, et garde du vert et du bleu pour quand les verres apparaîtront.', couleurs: 5, coups: 19, buts: { choco: true, vases: true },
    plan: [
      '  _____  ',
      _, _, _, _,
      '__XXXXX__',
      '_XXXXXXX_',
      'XXXXXXXXX',
      'dddXXXeee',
      'ddd333eee',
      'ddd333eee'] },

  // 8. REPOS
  { nom: 'Quatre loukoums poudrés', idee: 'Une petite boîte de quatre, pour se remettre : à la rose et à la pistache, et on se lèche les doigts.', couleurs: 5, coups: 21, buts: { collect: { 1: 64, 3: 64 } },
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____'] },

  { nom: 'Le prix change tout le temps', idee: 'Deux sous ? Trois sous ? Les étiquettes changent de couleur à chaque coup : attends la bonne pour décrocher les parfums du plafond.', couleurs: 5, coups: 21, envers: true, buts: { vases: true, crates: true },
    plan: [
      'bb33333cc',
      'bbb333ccc',
      'bbb_3_ccc',
      _, _, _, _, _,
      '___   ___',
      '__     __',
      '__     __'],
    sur: [N, N, N, N, '.m.m.m.m.', N, '.m.m.m.m.', N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Dans la lampe de Pouf', idee: 'Chut, Pouf ronfle dans le ventre de la lampe, et son bonnet et sa babouche ont glissé dans l\'anse : frotte la gelée, puis vide le pied plein d\'huile parfumée.', couleurs: 5, coups: 19, buts: { treasures: true, vases: true },
    plan: [
      '    _    ',
      '   ___   ',
      '_ _____  ',
      '_________',
      '_______ _',
      '_______ _',
      '_________',
      ' _______ ',
      '  aacee  ',
      '  aacee  ',
      ' aaaceee '],
    fond: [N, N, N, '..JJJJ.JJ', '..JJJJ...', '..JJJJ...', '..JJJJ.JJ', N, N, N, N],
    tresors: [[2, 3, 4, 4], [7, 3, 2, 1], [7, 6, 2, 1]] },

  // --- Deuxième vœu : que ça sente bon ! ---
  { nom: 'La ronde des parfums', idee: 'Deuxième vœu, et les flacons défilent au plafond : ouvre une trappe dans le treillis, puis attends que ta couleur passe au-dessus.', couleurs: 5, coups: 21, envers: true, buts: { vases: true, crates: true },
    plan: [
      'aaabbbeee',
      'aaabbbeee',
      '333333333',
      _, _, _, _, _,
      ' _______ ',
      ' __   __ ',
      ' __   __ '],
    tapis: [[0, 1], [1, 1]] },

  { nom: 'Le marchand de serrures', idee: 'Il vend mille serrures et a perdu ses clés dans ses propres tiroirs : ouvre les trois tiroirs du bas pour fouiller sa vitrine.', couleurs: 5, coups: 22, buts: { keys: true, treasures: true },
    plan: [
      '  _____  ',
      _,
      '_GGG_GGG_',
      '_GGG_GGG_',
      '_GGG_GGG_',
      _, _, _,
      '222222222',
      '333333333',
      '3K33K33K3'],
    fond: [N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', N, N, N, N, N, N],
    tresors: [[1, 2, 3, 2], [5, 3, 3, 2]] },

  // 13. DIFFICILE
  { nom: 'La coupole aux mosaïques', idee: 'Les flacons roses se sont nichés tout en haut du dôme : monte par le milieu, et polis les mosaïques des deux côtés avec ce qui reste.', couleurs: 5, coups: 24, envers: true, buts: { vases: true, jelly: true },
    plan: [
      '    b    ',
      '   bbb   ',
      '  bbbbb  ',
      ' __bbb__ ',
      _, _, _,
      _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __'],
    fond: [N, N, N, '.JJ...JJ.', 'JJJ...JJJ', 'JJJJJJJJJ', N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ'] },

  // 14. REPOS
  { nom: 'Le thé versé de très haut', idee: 'Plus on verse de haut, plus ça mousse : des rayés debout le long du filet de thé, et un verre plein de menthe.', couleurs: 5, coups: 19, buts: { special: { r: 9 }, collect: { 3: 55 } },
    plan: [
      ' _______ ',
      _, _, _,
      ' _______ ',
      '   ___   ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      ' _______ ',
      ' _______ '] },

  // --- On range tout ---
  { nom: 'Le sac de safran percé', idee: 'La poudre d\'or coule du sac et doit couvrir tout l\'étal : passe entre les deux piles de caisses, le bas se dore en dernier.', couleurs: 5, coups: 22, buts: { jam: 74, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '_________',
      '222___222',
      '222___222',
      '333___333'],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N] },

  { nom: 'Deux parfumeurs fâchés', idee: 'Rouge et jaune à gauche, bleu et rose à droite, et ils ne se parlent plus : le passage du milieu est le seul endroit où servir les deux.', couleurs: 5, coups: 22, buts: { vases: true },
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      _, _, _,
      '____ ____',
      '____ ____',
      'aacc eebb',
      'aacc eebb',
      'aacc eebb'] },

  // 17. SUPER DIFFICILE
  { nom: 'Le grimoire du parfait génie', idee: 'Il flotte derrière deux rideaux, et les clés sont au plafond entre les parfums : la bonne couleur d\'abord, les rideaux ensuite, le grimoire à la fin.', couleurs: 5, coups: 22, envers: true, buts: { keys: true, vases: true, treasures: true },
    plan: [
      'aaK333Kdd',
      'aa33333dd',
      'aa33333dd',
      _, _, _, _,
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      'GGG   GGG'],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'],
    tresors: [[0, 7, 3, 2], [0, 9, 2, 2], [6, 7, 2, 2], [6, 9, 3, 2]] },

  // 18. REPOS
  { nom: 'Mille lanternes s\'envolent', idee: 'Le grimoire est retrouvé, on fait la fête : des carrés de quatre pour lâcher les hélices, et du jaune pour les allumer.', couleurs: 5, coups: 19, envers: true, buts: { special: { f: 9 }, collect: { 2: 55 } },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '    _    ',
      '   ___   '] },

  // --- Troisième vœu ---
  { nom: 'Que Pouf soit libre !', idee: 'Le troisième vœu fait trembler la lampe, retenue au plafond par ses chaînes d\'or : lime les chaînes, ou cogne tout de suite sur le cuivre ?', couleurs: 5, coups: 25, envers: true, buts: { giants: true, crates: true },
    plan: [
      '_33___33_',
      '_33___33_',
      '_22___22_',
      _, _, _, _, _, _,
      '___   ___',
      '__     __'],
    geants: [[2, 5, 5, 3, 15], [4, 3, 1, 2, 10]] },

  // 20. GARDIEN
  { nom: 'Grand-père Tonnerre', idee: 'Le plus vieux génie du monde refuse de laisser partir son petit-fils : fais-le rire avec tes bonbons spéciaux et parfume sa longue barbe bleue.', couleurs: 5, coups: 19, buts: { boss: 22, vases: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _,
      '__ ___ __',
      _, _, _,
      '_eeeeeee_',
      ' eeeeeee ',
      '   eee   '] },
];
