// Chapitre 97 « Planète Bonbon » (1921 à 1940) : le voyageur qui n'avait jamais eu d'anniversaire.
// Sur la Planète Bonbon, chaque saison dure une heure. Une année entière en fait donc quatre, et tout le monde a son anniversaire six fois par jour !
// Les habitants, hauts comme un grain de riz, n'en peuvent plus de souffler des bougies (1). À midi, en plein printemps, se pose un visiteur, Largo, grand comme une colline.
// Ambroisine, l'ambassadrice, lui ouvre la douane (2), puis l'ambassade, où il ne passe qu'un sourcil (3). Date de naissance ? Il rougit. Chez lui, une année dure trois cents ans :
// son premier anniversaire n'est pas encore arrivé. Bientôt, dit-il, dans pas longtemps, un petit siècle… Ambroisine lui fait visiter les saisons (4 à 8), il s'assoit et il fait nuit (9),
// il voit la planète entière d'un seul coup d'œil (10), l'hiver passe (11), il ouvre sa malle (12). Alors elle a une idée : la grande horloge fait tourner la planète,
// il suffit de la remonter très, très fort (13). On répète la fanfare (14), on monte le gâteau (15-16), et le siècle qui manque défile en une heure (17).
// Le silence d'avant (18), les bougies (19), et comme il en manque une à sa taille, c'est le Grand Volcan qui se dévoue (20).
// Pétards = les bougies à souffler et les petits volcans ; clés et portes = la douane, l'ambassade, les placards des saisons ; chocolat = la réglisse des volcans ; envers = l'hémisphère sud.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Une heure de printemps ---
  { nom: 'Joyeux anniversaire, encore !', idee: 'Ici l\'année dure quatre heures, alors on souffle des bougies matin, midi et soir : commence par celles du bord, elles ont moins de voisins.', couleurs: 5, coups: 17, meche: 9, buts: { timers: true, collect: { 1: 68 } },
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _, _, _,
      V],
    sur: ['....t....', N, '.t.....t.', N, '...t.t...', 't.......t', N, '..t...t..', N, N, N] },

  { nom: 'Rien à déclarer ?', idee: 'La barrière de la douane barre toute la route, et le douanier, haut comme un grain de riz, a rangé ses trois clés trop bien : ouvre vite, la poussière est juste dessous.', couleurs: 5, coups: 20, buts: { keys: true, jelly: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      'GGGGGGGGG',
      _, _, _,
      '333___333',
      '333_3_333',
      'K333K333K'],
    fond: [N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, N] },

  { nom: 'L\'ambassade est un peu petite', idee: 'Largo n\'y passe qu\'un sourcil ! Trouve les clés au pied des murs, puis cherche dans les tiroirs son formulaire, son stylo et le tampon.', couleurs: 5, coups: 23, buts: { keys: true, treasures: true },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      '33_____33',
      '333_3_333',
      'K3333333K'],
    fond: [N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '...JJJ...', N],
    tresors: [[2, 5, 2, 2], [6, 5, 1, 3], [3, 9, 3, 1]] },

  { nom: 'Le printemps ferme dans une heure', idee: 'Tous les bourgeons doivent s\'ouvrir avant la sonnerie : dégage la terre dorée entre les tiges, ou suis une tige jusqu\'au pied ?', couleurs: 5, coups: 19, buts: { eggs: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      'F___F___F',
      'F3_3F3_3F',
      'F333F333F',
      'F3F3F3F3F',
      '33F333F33'] },

  // --- Une heure d'été ---
  { nom: 'Deux volcans à la réglisse', idee: 'Pas plus hauts qu\'un tabouret, mais quel caractère ! Croque la réglisse pour qu\'elle ne déborde pas, et souffle les étincelles qui retombent autour.', couleurs: 5, coups: 23, meche: 10, buts: { choco: true, timers: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ', _, _, _, _, _,
      '_XX___XX_',
      '3XX___XX3',
      '3XX3_3XX3',
      '333333333'],
    sur: [N, '.t.....t.', N, 't..t.t..t', N, '....t....', N, N, N, N, N] },

  { nom: 'Au sud, on marche sur la tête', idee: 'La planète est ronde, alors en bas tout est à l\'envers ! L\'été y est sous clé : libère sa confiture d\'abricot, puis étale-la jusqu\'au bout de la plage.', couleurs: 5, coups: 19, envers: true, buts: { keys: true, jam: 77 },
    plan: [
      'K33GGG33K',
      '333GGG333',
      '3__GGG__3',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  '],
    fond: ['...ccc...', '...ccc...', '...ccc...', N, N, N, N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Le placard aux quatre saisons', idee: 'Une saison par porte, bien pliée. Les bougies brûlent au milieu, les clés dorment au fond : jusqu\'où peux-tu creuser avant de revenir souffler ?', couleurs: 5, coups: 22, meche: 10, buts: { keys: true, timers: true, jelly: true },
    plan: [
      ' _______ ',
      _,
      '_GG___GG_',
      '_GG___GG_',
      _,
      '_GG___GG_',
      '_GG___GG_',
      _,
      '33_____33',
      '333_3_333',
      'K3333333K'],
    sur: [N, 't.......t', N, '....t....', N, '....t....', N, 't.......t', N, N, N],
    fond: [N, N, '.JJ...JJ.', '.JJ...JJ.', N, '.JJ...JJ.', '.JJ...JJ.', N, N, N, N] },

  // --- Une heure d'automne ---
  // 8. REPOS
  { nom: 'Une heure de feuilles mortes', idee: 'L\'automne tombe d\'un coup, à quatorze heures précises : vite, un râteau ! Un tas de rouge, un tas de jaune.', couleurs: 5, coups: 19, buts: { collect: { 0: 73, 2: 73 } },
    plan: [
      '    _    ',
      '   ___   ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      _, _,
      '  _____  ',
      '    _    '] },

  { nom: 'Largo s\'assoit, et il fait nuit', idee: 'Il voulait juste se reposer ! Tout le quartier allume ses bougies : souffle-les une à une, et chatouille Largo au passage pour qu\'il se pousse.', couleurs: 5, coups: 21, meche: 10, buts: { giants: true, timers: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _, _, _,
      '___   ___',
      '__     __'],
    sur: [N, 't.......t', N, N, 't.......t', N, N, '.t.....t.', N, '.t.....t.', N],
    geants: [[3, 2, 3, 3, 15], [2, 5, 5, 2, 15]] },

  // 10. LE GRAND TABLEAU
  { nom: 'La planète en un coup d\'œil', idee: 'Vue de l\'épaule de Largo, elle tient tout entière : deux routes qui tournent, quatre petits volcans, et son cœur derrière une porte. Les clés sont sous l\'horizon !', couleurs: 5, coups: 21, meche: 11, buts: { timers: true, treasures: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _,
      '___GGG___',
      '___GGG___',
      '___GGG___',
      _,
      '33_____33',
      'K33___33K',
      ' 3333333 ',
      '   3K3   '],
    sur: [N, '..t...t..', N, N, N, '.t.....t.', N, N, N, N, N],
    fond: [N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', N, N, N, N, N],
    tresors: [[3, 3, 3, 3]],
    tapis: [[2, 1], [6, -1]] },

  // --- Une heure d'hiver ---
  { nom: 'Il gèle jusqu\'à seize heures', idee: 'Tout le village est pris dans le givre et les petits poêles chauffent trop fort : décoince les maisons autour des poêles, tu feras deux choses à la fois.', couleurs: 5, coups: 19, meche: 11, buts: { cages: true, timers: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, '....t....', N, 'KKK...KKK', 'KtK...KtK', 'KKK...KKK', N, '..KKKKK..', '..KKtKK..', '..KKKKK..', N] },

  { nom: 'La malle aux deux siècles', idee: 'Deux cents ans de souvenirs, une couleur par coin, et pas une seule bougie. Ouvre le couvercle, il te faudra de la place pour tout sortir.', couleurs: 5, coups: 21, buts: { keys: true, vases: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '_GGGGGGG_',
      '_GGGGGGG_',
      _, _,
      '333_3_333',
      'bb3ddd3ee',
      'bK3dKd3Ke'] },

  // 13. DIFFICILE
  { nom: 'Qui remonte la planète ?', idee: 'Elle tourne grâce à cette vieille horloge ! Le gros ressort est coincé et chaque heure a sa bougie : tourne autour du cadran, sans jamais oublier le côté opposé.', couleurs: 5, coups: 21, meche: 10, buts: { giants: true, timers: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '33_____33',
      ' 333_333 ',
      '  33333  '],
    sur: ['....t....', '..t...t..', N, '.t.....t.', N, 't.......t', N, '.t.....t.', N, N, N],
    geants: [[3, 3, 3, 4, 15]],
    tapis: [[2, 1]] },

  // --- Une fête à sa taille ---
  // 14. REPOS
  { nom: 'La fanfare tient dans un dé', idee: 'Seize musiciens, un tambour grand comme une lentille, et un seul morceau au programme. Des rayés pour les flûtes, des bombes pour les cymbales !', couleurs: 5, coups: 20, buts: { special: { r: 9, w: 5 } },
    plan: [
      V,
      '_________',
      '_________',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      '__ ___ __'] },

  { nom: 'Un gâteau plus haut que les nuages', idee: 'La confiture part du sommet et les étages sont encore dans leurs moules dorés : guide-la vers les bougies, tu souffleras en passant.', couleurs: 5, coups: 25, meche: 11, buts: { jam: 62, timers: true, crates: true },
    plan: [
      '   ___   ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _,
      '3_______3',
      '33_____33',
      '333_3_333'],
    sur: [N, N, N, '.t.....t.', N, N, 't.......t', '...t.t...', N, N, N],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N] },

  { nom: 'Des cerises sans passeport', idee: 'Le gâteau en réclame trois, et la douane a refermé ses deux guichets : creuse d\'abord sous les cerises, ou va chercher les clés ?', couleurs: 5, coups: 23, cerises: 3, buts: { cherries: 3, keys: true },
    plan: [
      ' _______ ',
      _, _, _,
      'GGG___GGG',
      'GGG___GGG',
      _, _,
      '33_____33',
      '333___333',
      '3K3_3_3K3'] },

  // 17. SUPER DIFFICILE
  { nom: 'Quatre cents saisons en une heure', idee: 'L\'horloge s\'emballe : fleurs, givre et feuilles à la fois ! Les bougies d\'abord, le givre au passage, et garde des coups pour le grand placard, derrière les trois clés.', couleurs: 5, coups: 22, meche: 11, buts: { keys: true, timers: true, cages: true, jelly: true },
    plan: [
      ' _______ ',
      _, _, _, _,
      '___GGG___',
      '___GGG___',
      '___GGG___',
      '333___333',
      '333_3_333',
      'K333K333K'],
    sur: [N, '..t...t..', N, 'KK.....KK', 'KK.....KK', N, 't.......t', N, N, N, N],
    fond: [N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', N, N, N] },

  // 18. REPOS
  { nom: 'Chut, il arrive', idee: 'Toute la planète s\'est cachée derrière un seul buisson. Du vert pour le feuillage, du rose pour les joues qui se retiennent de rire.', couleurs: 5, coups: 19, buts: { collect: { 1: 75, 3: 75 } },
    plan: [
      V,
      '  __ __  ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      '   ___   ',
      '   ___   '] },

  { nom: 'Trois cents ans, ça se souffle', idee: 'Largo a la tête en bas tellement il rit, et les bougies s\'envolent vers la croûte dorée : rattrape-les avant qu\'elles ne s\'y collent.', couleurs: 5, coups: 23, envers: true, meche: 10, buts: { timers: true, crates: true },
    plan: [
      '333333333',
      '33_____33',
      '3_______3',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, 't..t.t..t', N, '.t.....t.', N, 't..t.t..t', N, '.t.....t.', N] },

  // 20. GARDIEN
  { nom: 'Le Grand Volcan fait la bougie', idee: 'Il fallait bien une bougie à sa taille ! Souffle les petites, puis la grande à coups de bonbons spéciaux. Et maintenant, Largo, fais un vœu… On recommence dans quatre heures ?', couleurs: 5, coups: 22, meche: 11, buts: { boss: 18, timers: true, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '3_______3',
      '33_____33',
      '333_3_333'],
    sur: [N, '..t...t..', N, 't.......t', N, '..t...t..', N, 't.......t', N, N, N] },
];
