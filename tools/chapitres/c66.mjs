// Chapitre 66 « Delta Mirabelle » (1301 à 1320) : la course la plus lente du monde.
// Dans le delta, une fois par an, on descend la rivière en barque à fond plat, et c'est le DERNIER arrivé qui gagne. Seule règle : interdit de jeter l'ancre.
// Prunelle, huit ans, la fille la plus pressée du pays, s'est inscrite sans lire le règlement jusqu'au bout ! Face à elle, Échalas le flamant, champion
// de l'immobilité, et les Rondin, une famille de castors qui bâtit une maison à chaque virage. Le courant pousse, les abeilles suivent sa cargaison de mirabelles…
// Le départ (1-3), le flamant et le marché, où l'on traîne exprès (4-5), les nasses et la hutte (6-7), la planche (8), une forêt de pattes et le delta vu
// du ciel (9-10), les cabanes, la fuite et le limon (11-13), la baignade (14), le barrage baladeur (15), la nuit et la roselière (16-17), la mer en vue (18),
// l'arrivée en marche arrière (19)… et l'arbitre, un vieux castor, qui dort sur la ligne depuis la course de l'an dernier : personne n'était jamais arrivé (20).
// Tapis = les courants ; abeilles = les gourmandes qui suivent les mirabelles (et les lucioles, la nuit) ; cerises = les mirabelles ; chocolat = le limon.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export default [
  // --- Prêts ? Doucement… partez ! ---
  { nom: 'Prêts ? Doucement… partez !', idee: 'Le dernier arrivé a gagné ! Prunelle a chargé sa barque de mirabelles et les abeilles montent à bord : attrape-les pendant qu\'elles tournent autour du mât, et garde les jaunes pour toi.', couleurs: 5, coups: 17, buts: { flies: true, collect: { 2: 48 } },
    plan: [
      '    _    ',
      '    ___  ',
      '    ____ ',
      '    ___  ',
      '    _    ',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  '],
    sur: [N, N, '.....b...', N, N, 'b.b...b.b', N, 'b..b.b..b', N, '..b...b..', '....b....'] },

  { nom: 'Le courant ne sait pas lire', idee: 'Interdit de jeter l\'ancre, et trois courants poussent la barque : la vase reste accrochée aux berges, mais les bonbons filent, alors compte où ils seront après ton coup.', couleurs: 5, coups: 17, buts: { jelly: true },
    plan: [
      '  _____  ',
      '  _____  ',
      '  _____  ',
      _,
      '   ___   ',
      '  _____  ',
      _,
      '   ___   ',
      '  _____  ',
      _,
      '  _____  '],
    fond: [N, N, N, 'JJJJJJJJJ', '...JJJ...', N, 'JJJJJJJJJ', '...JJJ...', N, 'JJJJJJJJJ', N],
    tapis: [[3, 1], [6, -1], [9, 1]] },

  { nom: 'Cinq mirabelles à la dérive', idee: 'Les caisses ferment la rive gauche et le courant emmène les mirabelles à droite : laisse-les glisser vers la sortie pendant que tu démontes la barrière, ou perce vite pour leur ouvrir un raccourci.', couleurs: 5, coups: 22, cerises: 5, buts: { cherries: 5, crates: true },
    plan: [
      '______   ',
      '_______  ',
      '________ ',
      _, _, _, _,
      '222______',
      '222222___',
      '222222___',
      '222222   '],
    tapis: [[5, 1]] },

  // --- On traîne exprès ---
  { nom: 'Échalas ne bouge plus', idee: 'Le champion en titre dort debout sur une patte ! Tape sur ses plumes par les deux côtés, et casse le ponton doré qui tient sa patte.', couleurs: 5, coups: 23, buts: { giants: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '____3____',
      '____3____',
      '____3____',
      '___333___',
      '_3333333_'],
    geants: [[1, 1, 2, 2, 12], [2, 3, 5, 3, 15]] },

  { nom: 'Un kilo, mais un par un', idee: 'Au marché, Prunelle choisit ses mirabelles une à une pour perdre du temps : passe sous les toits dorés par les deux allées, les abeilles goûtent déjà.', couleurs: 5, coups: 21, buts: { vases: true, flies: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '333_3_333',
      '3cc_d_cc3',
      '3cc_d_cc3',
      '3cc_d_cc3',
      '3cc_d_cc3'],
    sur: [N, '..b.b.b..', N, 'b.b.b.b.b', N, N, N, N, N, N, N],
    tapis: [[5, -1]] },

  { nom: 'Les deux nasses', idee: 'Des abeilles se sont enfermées dans les nasses d\'osier : elles y sont à l\'étroit, alors attrape-les dedans, avant d\'avoir trop ouvert.', couleurs: 5, coups: 24, buts: { cages: true, flies: true },
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      _, _, _, _, _, _,
      '____ ____',
      '____ ____'],
    sur: [N, N, N, 'kkkk.kkkk', 'Kb.K.K.bK', 'K.bK.Kb.K', 'Kb.K.K.bK', 'K.bK.Kb.K', 'KKKK.KKKK', N, N] },

  // 7. DIFFICILE
  { nom: 'La porte est sous l\'eau', idee: 'On entre chez les Rondin en plongeant, et là-dessous tout remonte ! Leur hutte pend au plafond : creuse une cheminée au milieu pour trouver leurs trois goûters.', couleurs: 5, coups: 25, envers: true, buts: { treasures: true, crates: true },
    plan: [
      '332222233',
      '332222233',
      '_2222222_',
      '__22222__',
      _, _, _, _,
      _,
      ' _______ ',
      '  _____  '],
    fond: ['jjj...jjj', 'jjjjjjjjj', '...jjj...', '...jjj...', N, N, N, N, N, N, N],
    tresors: [[0, 0, 3, 2], [6, 0, 3, 2], [3, 1, 3, 3]] },

  // 8. REPOS
  { nom: 'La planche, tout simplement', idee: 'Bras et jambes en étoile, les oreilles dans l\'eau, on se laisse porter : du jaune, du bleu, et un courant qui berce.', couleurs: 5, coups: 20, buts: { collect: { 2: 56, 4: 56 } },
    plan: [
      '   ___   ',
      '   ___   ',
      _, _,
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' __   __ ',
      ' __   __ ',
      ' __   __ '],
    tapis: [[2, 1]] },

  { nom: 'Une forêt de pattes', idee: 'Toute la famille d\'Échalas est venue l\'encourager : passe la barque entre les pattes, et profite des allées étroites pour y coincer les abeilles.', couleurs: 5, coups: 21, buts: { giants: true, flies: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, 'b..b.b..b', N, 'b..b.b..b', N, N, 'b..b.b..b', N, N, N, N],
    geants: [[2, 2, 1, 6, 14], [4, 3, 1, 6, 15], [6, 2, 1, 6, 14]] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le delta vu du ciel', idee: 'Vu d\'en haut, la rivière s\'ouvre comme une main avant d\'entrer dans la mer : fais descendre le jus doré entre les îles, puis étale-le sur les deux courants du large.', couleurs: 5, coups: 18, buts: { jam: 73, giants: true, flies: true },
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      _, _, _],
    sur: [N, N, N, N, 'b.......b', N, N, 'b.......b', '..b.b.b..', N, '.b.b.b.b.'],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N],
    geants: [[2, 4, 2, 4, 15], [5, 4, 2, 4, 15]], tapis: [[8, 1], [10, -1]] },

  // --- Trop de détours ---
  { nom: 'Les clés tombées à l\'eau', idee: 'Deux cabanes de pêcheurs fermées, et les clés font des ronds au fond avec le courant : suis-les des yeux et perce la caisse au-dessus de leur passage.', couleurs: 5, coups: 21, buts: { keys: true, jelly: true },
    plan: [
      ' G     G ',
      'GGG   GGG',
      'GGG___GGG',
      'GGG___GGG',
      _, _, _, _,
      '222___222',
      '333___333',
      'K33K3K33K'],
    fond: [N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, N, N],
    tapis: [[10, 1]] },

  { nom: 'Ça fuit dans la cale', idee: 'La barque a pris une bosse et le jus de mirabelle s\'échappe du tonneau : étale-le d\'un bout à l\'autre du pont, jusque sous les planches de la proue et de la poupe.', couleurs: 5, coups: 22, buts: { jam: 58, crates: true },
    plan: [
      '         ',
      '    _    ',
      '   ___   ',
      '_  ___  _',
      _, _, _,
      '2_______2',
      '33_____33',
      ' 33___33 ',
      '  33333  '],
    fond: [N, N, N, N, N, '...ccc...', N, N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'Le limon fait des îles', idee: 'Ici la rivière fabrique de la terre toute seule : trois îlots de limon grandissent sous les abeilles, ronges-en un peu à chaque coup, sinon il n\'y aura plus d\'eau.', couleurs: 5, coups: 22, buts: { choco: true, flies: true, crates: true },
    plan: [
      '__  _  __',
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      '_X__X__X_',
      'XXX_X_XXX',
      'XXX_X_XXX',
      '3X3XXX3X3',
      '333333333'],
    sur: ['b...b...b', N, '.b..b..b.', N, 'b..b.b..b', N, N, N, N, N, N],
    tapis: [[5, 1]] },

  // 14. REPOS
  { nom: 'Plouf ! font les petits Rondin', idee: 'Cinq bébés castors sautent du ponton, et l\'on s\'arrête pour les noter : des hélices pour les pirouettes, des rayés pour les plongeons.', couleurs: 5, coups: 18, buts: { special: { f: 8, r: 10 } },
    plan: [
      '_____    ',
      '_____    ',
      '______   ',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  '] },

  { nom: 'Le barrage baladeur', idee: 'Les Rondin ont oublié d\'attacher leur barrage : ses étages glissent en sens contraires et les brèches se promènent, attends qu\'elles passent l\'une sur l\'autre.', couleurs: 5, coups: 21, buts: { crates: true, flies: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _,
      '333__3333',
      '333__3333',
      '333__3333'],
    sur: [N, '.b.....b.', N, 'b.b...b.b', N, '.b.b.b.b.', N, 'b...b...b', N, N, N],
    tapis: [[8, 1], [10, -1]] },

  // --- La nuit dans les roseaux ---
  { nom: 'Mille bougies sur l\'eau', idee: 'Le soir, chaque barque pose ses bougies sur le courant, une file dans chaque sens : souffle-les quand elles se croisent, puis ouvre les roseaux des deux rives.', couleurs: 5, coups: 19, meche: 9, buts: { timers: true, cages: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      '___   ___',
      '___   ___'],
    sur: [N, N, N, 't..t.t..t', N, '.t..t..t.', 'KK.....KK', 'KK.....KK', 'KKK...KKK', 'KKK...KKK', 'KKK...KKK'],
    tapis: [[3, 1], [5, -1]] },

  // 17. SUPER DIFFICILE
  { nom: 'Perdus dans la grande roselière', idee: 'Prunelle a si bien traîné qu\'elle s\'est perdue ! Les lucioles tournent en rond, les roseaux ferment le chemin du bas, et les clés de la clairière dorment sous l\'or des deux coins.', couleurs: 5, coups: 24, buts: { keys: true, flies: true, cages: true, crates: true },
    plan: [
      '  GGGGG  ',
      '  GGGGG  ',
      '__GGGGG__',
      _, _, _, _, _,
      '33_____33',
      '333___333',
      'KK3___3KK'],
    sur: [N, N, 'b.......b', '..b.b.b..', N, 'b..b.b..b', 'K.K.K.K.K', 'K.K.K.K.K', '..K.K.K..', N, N] },

  // --- La mer en vue ---
  // 18. REPOS
  { nom: 'Passez donc, j\'insiste !', idee: 'La mer est là et plus personne ne veut passer devant : cinq mirabelles se font des politesses, laisse-les descendre à leur aise.', couleurs: 5, coups: 19, cerises: 5, buts: { cherries: 5, collect: { 2: 66 } },
    plan: [
      _, _, _, _, _,
      '____ ____',
      '___   ___',
      '___   ___',
      _, _,
      '__ ___ __'],
    tapis: [[4, -1]] },

  { nom: 'L\'arrivée en marche arrière', idee: 'Les deux barques rament à reculons, coque contre coque ! Les courants tirent chacun de son côté : décoince une barque, et la vase d\'en dessous sera enfin à portée.', couleurs: 5, coups: 20, buts: { giants: true, jelly: true, flies: true },
    plan: [
      '   ___   ',
      '  _____  ',
      _, _, _, _, _, _, _, _,
      '         '],
    sur: [N, '..b.b.b..', 'b.......b', N, N, 'b.b.b.b.b', N, N, N, N, N],
    fond: [N, N, N, 'JJJJJJ...', 'JJJJJJ...', N, N, '...JJJJJJ', '...JJJJJJ', N, N],
    geants: [[0, 3, 6, 2, 15], [3, 7, 6, 2, 15]], tapis: [[2, 1], [9, -1]] },

  // 20. GARDIEN
  { nom: 'Le Grand Castor dort sur la ligne', idee: 'L\'arbitre attend depuis l\'an dernier : personne n\'était jamais arrivé ! Les abeilles lui chatouillent les moustaches, les bonbons spéciaux feront le réveil… et la coupe ira à Prunelle, dernière d\'une demi-mirabelle.', couleurs: 5, coups: 21, buts: { boss: 24, flies: true, crates: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      '33_____33',
      '333___333',
      '333___333'],
    sur: ['b.......b', '..b...b..', N, '.b..b..b.', N, 'b.b...b.b', N, N, N, N, N],
    tapis: [[4, 1]] },
];
