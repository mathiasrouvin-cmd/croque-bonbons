// Chapitre 55 « Théâtre Sucette » (1081 à 1100) : qui grignote le décor ?
// Ce soir, première de « La Belle au bois fondant », avec un décor entièrement en sucre. Mais Ninon, la souffleuse, trouve le château à moitié croqué (1),
// une main en chocolat sur le mur (2) et la jupe de la diva tachée (3). Enquête dans les loges (4), sur le plateau (5-6), jusque dans les cintres (7). Entracte (8).
// Le trou du souffleur est encombré (9), le grand rideau rouge doit s'ouvrir (10). La malle aux costumes (11-12) mène aux dessous du théâtre (13) ; roses et rampe (14-15),
// l'orchestre s'emballe (16), et tout en bas, le lac de chocolat (17). Le masque tombe (18) : le Fantôme ne voulait pas voler, il rêvait d'un rôle. Le dernier acte (19) est pour lui (20).
// Tapis = décors qui coulissent ; chocolat = les traces du gourmand ; flacons = maquillage et velours ; prisons = fils ; abeilles = bourdons de l'orchestre.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export default [
  // --- Avant la première ---
  { nom: 'Le château entre en scène', idee: 'Un château de carton roule sur ses rails, tout en bas : aligne là où ses tours passeront après ton coup.', couleurs: 5, coups: 17, buts: { crates: true, collect: { 2: 62 } },
    plan: [
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '3_3_3____',
      '33333____',
      '33_33____'],
    tapis: [[8, 1], [9, 1], [10, 1]] },

  { nom: 'Une main dans le décor', idee: 'Quatre doigts, un pouce, tout en chocolat : grignote un doigt à chaque coup, le mur doré s\'ouvrira entre les autres.', couleurs: 5, coups: 20, buts: { choco: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      '___X_X___',
      '_X_X_X_X_',
      '3X3X3X3XX',
      '3XXXXXXXX',
      '33XXXXXX3'] },

  { nom: 'La jupe de la diva', idee: 'L\'ourlet a trempé dans le chocolat et la jupe est toute tachée : descends par la taille, puis nettoie d\'un bord à l\'autre.', couleurs: 5, coups: 19, buts: { choco: true, jelly: true },
    plan: [
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      'X_XX_XX_X',
      'XXXXXXXXX'],
    fond: [N, N, N, N, N, N, 'j.j.j.j.j', 'jjjjjjjjj', 'jjjjjjjjj', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  { nom: 'La loge de maquillage', idee: 'Rouge à lèvres d\'un côté, bleu à paupières de l\'autre, poudre jaune au milieu : garde la bonne couleur devant le bon pot.', couleurs: 5, coups: 16, buts: { vases: true },
    plan: [
      '_ _____ _',
      '_ _____ _',
      _,
      '_ _____ _',
      '_ _____ _',
      _, _,
      'a_______e',
      'aa_____ee',
      'aab_c_dee',
      'abbcccdde'] },

  // --- Le plateau ---
  { nom: 'La scène tournante', idee: 'Deux plateaux tournent en sens contraires avec leurs murs dorés et leurs taches : entame les murs par le centre, et grignote chaque tache dès qu\'elle passe devant la brèche.', couleurs: 5, coups: 21, buts: { choco: true, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '__33333__',
      '3X33X33X3',
      '33X333X33'],
    tapis: [[9, 1], [10, -1]] },

  { nom: 'La marionnette emmêlée', idee: 'Trois fils pleins de nœuds et deux gros sabots de bois : démêle les fils par le haut, ou réveille les sabots par le bas ?', couleurs: 5, coups: 24, buts: { cages: true, giants: true },
    plan: [
      _,
      _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _,
      ' _______ ',
      ' _______ ',
      '____ ____',
      '____ ____'],
    sur: [N, N, '.K..K..K.', '.K..K..K.', '.k..k..k.', '.k..k..k.', '.k..k..k.', N, N, N, N],
    geants: [[1, 9, 2, 2, 6], [6, 9, 2, 2, 6]] },

  // 7. DIFFICILE
  { nom: 'Perchés dans les cintres', idee: 'Là-haut, tout monte : les nuages de chocolat glissent entre les contrepoids dorés. Crève les nuages avant qu\'ils ne remplissent le ciel.', couleurs: 5, coups: 21, envers: true, buts: { choco: true, crates: true },
    plan: [
      '33X333X33',
      '3X3XXX3X3',
      '3X3___3X3',
      _, _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '_   _   _'],
    tapis: [[1, 1]] },

  // 8. REPOS
  { nom: 'Esquimaux à l\'entracte !', idee: 'Tiens, quelqu\'un a déjà croqué dans celui-ci… Du rose, quelques rayés, et l\'entracte est à toi.', couleurs: 5, coups: 18, buts: { collect: { 1: 54 }, special: { r: 3 } },
    plan: [
      '  ___    ',
      ' ____    ',
      ' _____   ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '   ___   ',
      '   ___   ',
      '   ___   '] },

  { nom: 'Le trou du souffleur', idee: 'Les cerises sont des répliques à souffler : les deux planchers roulants les promènent, le trou du milieu est la seule sortie sans chocolat.', couleurs: 5, coups: 19, cerises: 6, buts: { cherries: 6, choco: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      'XX_____XX',
      '3XX___XX3',
      '33XX_XX33',
      '333X_X333'],
    tapis: [[3, 1], [6, -1]] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le velours rouge s\'ouvre', idee: 'Seul le rouge écarte les deux pans de velours, et le gâteau de la Belle fond au milieu : grignote le gâteau, garde tes rouges pour les bords.', couleurs: 5, coups: 19, buts: { vases: true, choco: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      'a_______a',
      'a_______a',
      'aa_____aa',
      'aa_____aa',
      'aa_____aa',
      'aa__X__aa',
      'aa_XXX_aa',
      'aaaXXXaaa'] },

  // --- L'enquête ---
  { nom: 'La malle aux moustaches', idee: 'Un chapeau, une cape et une fausse moustache dorment dans deux compartiments : par le couvercle ou par la cloison du milieu ?', couleurs: 5, coups: 21, buts: { treasures: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      '222222222',
      '2___3___2',
      '2___3___2',
      '2___3___2',
      '222232222'],
    fond: [N, N, N, N, N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', N],
    tresors: [[1, 7, 3, 2], [1, 9, 3, 1], [5, 7, 3, 3]] },

  { nom: 'Vite, on change de costume !', idee: 'Les acteurs filent sur les tapis et changent de couleur en route : compte le tapis ET le costume, et replie les trois gros paravents.', couleurs: 5, coups: 17, buts: { giants: true, collect: { 1: 72 } },
    plan: [
      _, _,
      _, _,
      '_  ___  _',
      '_  ___  _',
      _, _,
      _, _, _],
    geants: [[3, 0, 3, 3, 15], [0, 8, 3, 3, 15], [6, 8, 3, 3, 15]],
    sur: [N, N, N, 'm.m.m.m.m', N, N, 'm.m.m.m.m', N, N, N, N],
    tapis: [[3, 1], [6, -1]] },

  // 13. DIFFICILE
  { nom: 'Au cinquième dessous', idee: 'La grande trappe est fermée et ses quatre clés sont restées dans la cave, collées au chocolat : dégage un coin entier, puis l\'autre.', couleurs: 5, coups: 21, buts: { keys: true, choco: true, crates: true },
    plan: [
      '___   ___',
      _,
      _,
      '__GGGGG__',
      '__GGGGG__',
      _,
      _,
      _,
      'X33___33X',
      'XK3___3KX',
      'KX33333XK'] },

  // 14. REPOS
  { nom: 'Bravo, des roses !', idee: 'La salle debout, les fleurs qui volent : ramasse les rouges et les roses, sans te presser.', couleurs: 5, coups: 18, buts: { collect: { 0: 64, 1: 64 } },
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '__ ___ __',
      '_________',
      '  _____  '] },

  { nom: 'Les feux de la rampe', idee: 'Quatre lampes chauffent sous leur capot, serrées entre des piliers de chocolat : ouvre un pilier et tu atteins deux lampes d\'un coup.', couleurs: 5, coups: 18, meche: 13, buts: { timers: true, choco: true, crates: true },
    plan: [
      _, _, _, _, _, _,
      ' _______ ',
      _,
      '22_222_22',
      'X2X2X2X2X',
      'X_X_X_X_X'],
    sur: [N, N, N, N, N, N, N, N, N, N, '.t.t.t.t.'] },

  { nom: 'Le vol du bourdon', idee: 'Deux contrebasses ronflent, trois lignes de musique défilent, et les notes piquent : chasse les bourdons près d\'une contrebasse, puis range les pupitres dorés.', couleurs: 5, coups: 18, buts: { flies: true, giants: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _,
      '333333333',
      ' 3333333 '],
    sur: [N, 'b..b.b..b', N, '..b.b.b..', '...b.b...', '..b.b.b..', '...b.b...', N, '.b..b..b.', N, N],
    geants: [[0, 3, 2, 4, 15], [7, 3, 2, 4, 15]],
    tapis: [[1, 1], [8, -1], [9, 1]] },

  // 17. SUPER DIFFICILE
  { nom: 'Le lac sous l\'Opéra', idee: 'Un lac de chocolat, un courant, des coffres dorés, un grand orgue et ses deux lanternes : contiens le lac d\'abord, l\'orgue ne s\'enfuira pas.', couleurs: 5, coups: 22, buts: { choco: true, giants: true, crates: true },
    plan: [
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _, _, _, _,
      '33_____33',
      '33X333X33',
      'X3X333X3X'],
    geants: [[3, 3, 3, 3, 15], [0, 4, 2, 2, 12], [7, 4, 2, 2, 12]], tapis: [[9, 1]] },

  // --- Le masque tombe ---
  // 18. REPOS
  { nom: 'Le masque tombe', idee: 'Derrière le demi-masque, deux joues pleines de chocolat et un grand trac : forme des carrés pour le faire sourire.', couleurs: 5, coups: 19, buts: { special: { f: 9 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '_  ___  _',
      '_  ___  _',
      _, _,
      '______   ',
      ' ____    ',
      ' ___     '] },

  { nom: 'Tartes à la crème, acte trois', idee: 'La bataille finale ! Une seule tarte pour tout napper, mais le décor de chocolat coulisse et bouche les coins : ouvre-lui un passage.', couleurs: 5, coups: 18, buts: { jam: 86, choco: true },
    plan: [
      '__ ___ __',
      _, _, _, _, _, _, _,
      'X3_____3X',
      'XX33333XX',
      '3X3XXX3X3'],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N],
    tapis: [[9, 1]] },

  { nom: 'Le Fantôme du troisième balcon', idee: 'Il voulait juste un rôle ! Nettoie sa cape, démonte la balustrade dorée, et fais-le rire à coups de bonbons spéciaux jusqu\'au salut final.', couleurs: 5, coups: 19, buts: { boss: 24, choco: true, crates: true },
    plan: [
      '___   ___',
      '___   ___',
      _, _, _, _, _,
      'X_______X',
      'XX_____XX',
      'XX33333XX',
      'X3333333X'],
    tapis: [[4, 1]] },
];
