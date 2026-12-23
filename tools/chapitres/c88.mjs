// Chapitre 88 « Alpage Yaourt » (1741 à 1760) : le yaourt qui n'arrivait pas à dormir.
// Un yaourt, ça ne se fabrique pas, ça s'endort. Il faut du lait, un ferment, une couverture, et une journée sans le moindre bruit. Or Honorat, le vacher,
// vient de remplir le plus grand pot de l'alpage… sur la montagne la plus bruyante du monde ! Avec sa nièce Clarine, il part donc tout faire taire : les cloches (1),
// les bidons (2), les chèvres acrobates sur le toit de tôle (3), le vélo du facteur (4), le cor des Alpes (5), le train à crémaillère et son tunnel (6-7). On chuchote dans les trèfles (8),
// on met des chaussons aux bourdons (9), et la montagne entière retient son souffle (10). Même la lettre recommandée arrive sur la pointe des pieds (11-13). Au soir (14), on soulève
// le couvercle : toujours liquide (15) ! Le yaourt n'a pas fermé l'œil : tout ce silence, ça l'inquiète. Sa berceuse à lui, c'était le vacarme. Alors on rend les grelots (16),
// on rallume toute la fanfare (17), on fait un feu (18), on le borde (19)… et il s'endort enfin, en ronflant plus fort que tout le monde (20).
// Prisons = le matin, les cloches à décrocher ; le soir, la laine à retirer. Géants = tout ce qui est gros et bruyant : bidons, chèvres, cor, wagons, pots.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Le matin : plus un bruit ! ---
  { nom: 'Un yaourt, ça s\'endort', idee: 'Et pour s\'endormir il lui faut du silence : décroche les deux grosses cloches du troupeau, par le flanc ou par le battant.', couleurs: 5, coups: 18, buts: { cages: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, N, '..K...K..', '.KKK.KKK.', '.KKK.KKK.', '.KKK.KKK.', 'KKKK.KKKK', '..k...k..', N, N, N] },

  { nom: 'Trois bidons qui font gling', idee: 'Un petit, un moyen, un grand, rangés en escalier : vide celui que tu touches par deux côtés à la fois, les autres auront plus de place.', couleurs: 5, coups: 21, buts: { giants: true },
    plan: [
      '___      ',
      '______   ',
      _, _, _, _, _, _, _, _, _],
    geants: [[0, 3, 2, 3, 12], [3, 5, 2, 4, 14], [6, 6, 3, 5, 15]] },

  { nom: 'Des claquettes sur le toit de tôle', idee: 'Trois chèvres répètent leur numéro sur le faîte : fais descendre les danseuses, ou démonte le toit sous leurs sabots ?', couleurs: 5, coups: 23, buts: { giants: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '___222___',
      '__22222__',
      '_2222222_',
      '111111111'],
    geants: [[4, 2, 1, 3, 8], [1, 4, 2, 2, 10], [6, 4, 2, 2, 10]] },

  { nom: 'Le vélo du facteur couine', idee: 'Il couine de la roue avant ET de la roue arrière : ouvre chaque roue par la jante, puis nettoie le moyeu tout au milieu.', couleurs: 5, coups: 21, buts: { cages: true, jelly: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _, _, _,
      '____ ____'],
    sur: [N, N, N, N, N, 'KKKK.KKKK', 'K..K.K..K', 'K..K.K..K', 'KKKK.KKKK', N, N],
    fond: [N, N, N, N, N, N, '.JJ...JJ.', '.JJ...JJ.', N, N, N] },

  { nom: 'Une chaussette dans le cor', idee: 'Le cor des Alpes traverse tout le pré : son long tuyau se pousse par les deux côtés, mais son pavillon est bourré de laine.', couleurs: 5, coups: 22, buts: { giants: true, cages: true },
    plan: [
      '___      ',
      '_____    ',
      '_______  ',
      _, _, _, _, _, _, _,
      '_________'],
    sur: [N, N, N, N, N, '......KKK', '......KKK', '......KKK', '......KKK', N, N],
    geants: [[0, 3, 3, 1, 11], [2, 5, 3, 1, 12], [4, 7, 2, 3, 14]] },

  { nom: 'Le petit train à dents', idee: 'Tac, tac, tac, chaque dent de la crémaillère claque : pousse les trois wagons vers le sommet, ou casse les dents qui dépassent dessous ?', couleurs: 5, coups: 25, buts: { giants: true, crates: true },
    plan: [
      '   ______',
      '   ______',
      _, _, _, _, _, _,
      '______222',
      '___222111',
      '222111111'],
    geants: [[6, 3, 3, 2, 10], [3, 5, 3, 2, 11], [0, 7, 3, 2, 11]] },

  // 7. DIFFICILE
  { nom: 'Le tunnel répète tout', idee: 'Dis « chut » dedans, il crie « CHUT » ! Le passage est tapissé de bruits collés : creuse tout droit, ou perce la montagne par ses deux flancs.', couleurs: 5, coups: 23, buts: { cages: true, giants: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _],
    sur: [N, N, N, N, '...KKK...', '...KKK...', '...KKK...', '...KKK...', '...KKK...', '...KKK...', N],
    geants: [[1, 4, 2, 6, 15], [6, 4, 2, 6, 15]] },

  // 8. REPOS
  { nom: 'On chuchote dans les trèfles', idee: 'Une pause à plat ventre, sans parler : du vert pour les feuilles, du rose pour les fleurs, et celui à quatre feuilles pour toi.', couleurs: 5, coups: 20, buts: { collect: { 1: 66, 3: 66 } },
    plan: [
      ' ___ ___ ',
      '____ ____',
      _, _,
      ' _______ ',
      _, _,
      '____ ____',
      ' ___ ___ ',
      '    __   ',
      '     __  '] },

  { nom: 'Des chaussons pour les bourdons', idee: 'Bzzz, ça compte aussi ! Ils tournent autour de leur nid de laine : attrape d\'abord ceux du dehors, ou perce le nid pour réveiller les autres ?', couleurs: 5, coups: 20, buts: { flies: true, cages: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      '___   ___',
      '__     __'],
    sur: [N, '.b.....b.', N, 'bKKKKKKKb', '.KKb.bKK.', '.Kb.b.bK.', '.KKb.bKK.', 'bKKKKKKKb', N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'La montagne retient son souffle', idee: 'Deux sommets sous la neige, le chalet au milieu, le lac à ses pieds, et pas un bruit : la neige des pics tombe toute seule si tu creuses dessous.', couleurs: 5, coups: 25, buts: { cages: true, giants: true, jelly: true },
    plan: [
      ' _     _ ',
      '___   ___',
      '___   ___',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: ['.K.....K.', 'KKK...KKK', 'KKK...KKK', N, N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..'],
    geants: [[3, 4, 3, 3, 15]] },

  // --- L'après-midi : sur la pointe des pieds ---
  { nom: 'Une lettre, et sans sonner', idee: 'Anicet a glissé le courrier sous la porte : trouve les quatre clés sous les caisses en or, décachette l\'enveloppe, puis lis ce qui est caché dedans.', couleurs: 5, coups: 22, buts: { keys: true, treasures: true },
    plan: [
      _, _,
      _,
      '_GG___GG_',
      '_GGG_GGG_',
      '_GGGGGGG_',
      '_GGGGGGG_',
      _,
      '333___333',
      '333___333',
      'K33K_K33K'],
    fond: [N, N, N, '.JJ...JJ.', '.JJJ.JJJ.', '.JJJJJJJ.', '.JJJJJJJ.', N, N, N, N],
    tresors: [[1, 3, 2, 2], [6, 3, 2, 2], [2, 5, 5, 2]] },

  { nom: 'Les petits pots attendent leur tour', idee: 'Six petits frères sur l\'étagère, et leur sirop rangé dessous, fraise à gauche, myrtille à droite : ouvre une allée entre deux pots.', couleurs: 5, coups: 20, buts: { giants: true, vases: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      'aaa___eee',
      'aaa___eee'],
    geants: [[1, 3, 1, 2, 9], [4, 3, 1, 2, 9], [7, 3, 1, 2, 9], [1, 6, 1, 2, 9], [4, 6, 1, 2, 9], [7, 6, 1, 2, 9]] },

  // 13. DIFFICILE
  { nom: 'Le troupeau sur la pointe des sabots', idee: 'Deux files de vaches en chaussettes se croisent devant l\'étable barricadée : ouvre un trou dans la barrière, puis cueille celles qui passent au-dessus.', couleurs: 5, coups: 21, buts: { cages: true, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '333333333',
      '333333333',
      '333   333'],
    sur: [N, N, N, N, N, N, 'KKK.KKK.K', '.KKK.KKK.', N, N, N],
    tapis: [[6, 1], [7, -1]] },

  // 14. REPOS
  { nom: 'Le soleil se couche sans bruit', idee: 'Il descend derrière la crête et personne n\'ose applaudir : du jaune, du rouge, et on se tait encore un peu.', couleurs: 5, coups: 19, buts: { collect: { 0: 72, 2: 72 } },
    plan: [
      V,
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _, _, _,
      '__  _  __'] },

  // --- Le soir : tout ce silence l'inquiète ---
  { nom: 'Toujours liquide !', idee: 'On soulève le couvercle : il n\'a pas fermé l\'œil ! La grande cuillère coupe le pot en deux : remue de chaque côté, jusqu\'aux bords.', couleurs: 5, coups: 20, buts: { jam: 78, giants: true },
    plan: [
      _, _, _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    fond: [N, N, N, N, N, N, N, N, N, '.c.......', '..c......'],
    geants: [[4, 0, 1, 6, 14], [3, 6, 3, 2, 14]] },

  { nom: 'Rendez-leur leurs grelots', idee: 'Sa berceuse, c\'était le vacarme ! Les grelots dorment dans une malle, sous une grosse couverture de laine : découds-la par le milieu ou par un bout.', couleurs: 5, coups: 18, buts: { cages: true, eggs: true },
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _, _, _,
      '33_____33',
      '33FFFFF33',
      '33FFFFF33',
      '33FFFFF33'],
    sur: [N, N, N, N, N, '..KKKKK..', 'KKKKKKKKK', '..KKKKK..', N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Et maintenant, tous ensemble !', idee: 'Le cor à gauche, le train à droite, les cloches au milieu et les clés de la grange tout en bas : réveille un musicien, il laissera passer les autres.', couleurs: 5, coups: 24, buts: { giants: true, cages: true, keys: true, crates: true },
    plan: [
      '  GGGGG  ',
      ' GGGGGGG ',
      _, _, _, _, _, _,
      '_________',
      '333___333',
      'K33___33K'],
    sur: [N, N, N, N, '...KKK...', '...KKK...', '...KKK...', '...KKK...', N, N, N],
    geants: [[0, 4, 2, 4, 15], [7, 4, 2, 4, 15]] },

  // 18. REPOS
  { nom: 'Le feu crépite, tant mieux', idee: 'Ce soir on a le droit de faire du bruit : des rayés pour les étincelles, des gros paquets pour les bûches qui claquent.', couleurs: 5, coups: 20, buts: { special: { r: 8, w: 4 } },
    plan: [
      '    _    ',
      '   __    ',
      '   ____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      V,
      _] },

  { nom: 'Quatre carrés de laine pour le border', idee: 'Chacun a tricoté le sien, et ils sont cousus en croix : suis les coutures pour toucher deux carrés d\'un seul alignement.', couleurs: 5, coups: 21, buts: { cages: true, jelly: true },
    plan: [
      _, _, _, _, _, _, _, _, _, _,
      '         '],
    sur: [N, 'KKKK.....', 'KKKK.....', 'KKKK.....', 'KKKK.....', N, '.....KKKK', '.....KKKK', '.....KKKK', '.....KKKK', N],
    fond: [N, '.....jjjj', '.....jJJj', '.....jJJj', '.....jjjj', N, 'jjjj.....', 'jJJj.....', 'jJJj.....', 'jjjj.....', N] },

  // 20. GARDIEN
  { nom: 'Le Grand Yaourt ronfle enfin', idee: 'Plus fort que les cloches, le cor et le train réunis ! Borde-le à coups de bonbons spéciaux, desserre son bonnet, et pousse ses deux gros chaussons.', couleurs: 5, coups: 22, buts: { boss: 24, giants: true, cages: true },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '____ ____'],
    sur: [N, '...KKK...', '..KKKKK..', '.KKKKKKK.', N, N, N, N, N, N, N],
    geants: [[0, 8, 3, 2, 13], [6, 8, 3, 2, 13]] },
];
