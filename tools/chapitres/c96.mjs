// Chapitre 96 « Aurore Boréale » (1901 à 1920) : la Nuit voudrait une robe de couleur.
// Tout là-haut, au-dessus des rideaux de lumière, il y a un atelier de couture. Quand un tissu déteint, sur la Terre, sa couleur n'est pas perdue : elle monte jusqu'ici, et Garance,
// teinturière de lumière, l'enroule sur une bobine. Un soir, une très grande cliente pousse la porte. C'est la Nuit : elle porte du noir depuis toujours, et pour une fois… (1).
// On chauffe les cuves (2), on retrouve le rouge d'un ballon envolé (3), on répare la fermeture (4), on chasse les mites (5), on cherche le dé (6), l'armoire résiste (7), et Ourlet, le renard
// du ciel, dort dans la laine (8). On mesure la Nuit : le mètre n'en voit pas le bout (9) ! Vue d'en haut, l'aurore est l'étoffe la plus longue du monde (10). Viennent le bleu d'un vieux jean (11),
// la coupe (12), une bobine emmêlée (13), un coup de queue du renard (14), le rose d'une moufle (15), la machine (16) et l'essayage, où tous les boutons sautent (17).
// Mais devant son miroir, la Nuit s'inquiète : en couleurs, qui la reconnaîtra ? Comment les enfants s'endormiront-ils (18) ? Garance réfléchit, et retourne le tissu :
// noir dehors, couleurs dedans (19). Une doublure ! D'en bas, on ne la voit que les soirs où la Nuit est contente et tourne sur elle-même (20). D'en haut, on la voit toujours.
// Trésors = bobines, boutons et couleurs perdues dans les plis (la gelée) ; monde à l'envers = au-dessus de l'aurore, tout monte ; prisons = points de couture ; abeilles = mites de lumière.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- La commande ---
  { nom: 'Une cliente tout en noir', idee: 'La Nuit voudrait une robe de couleur, pour une fois ! Une longue bobine dort dans chacun des cinq plis du rideau : lisse un pli de haut en bas avant de passer au suivant.', couleurs: 5, coups: 16, buts: { treasures: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      '_ _ _ _ _'],
    fond: [N, 'J.j.J.j.J', 'J.j.J.j.J', 'J.j.J.j.J', 'J.j.J.j.J', 'J.j.J.j.J', 'J.j.J.j.J', 'J.j.J.j.J', 'J.j.J.j.J', N, N],
    tresors: [[0, 1, 1, 4], [2, 5, 1, 4], [4, 3, 1, 4], [6, 5, 1, 4], [8, 1, 1, 4]] },

  { nom: 'Trois cuves au plafond', idee: 'Ici, au-dessus de l\'aurore, tout monte, même la teinture : prépare du rouge, du jaune et du bleu juste sous leur cuve.', couleurs: 5, coups: 19, envers: true, buts: { vases: true, crates: true },
    plan: [
      'aa3ccc3ee',
      'aa3ccc3ee',
      'aa3ccc3ee',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  '] },

  { nom: 'Le rouge d\'un ballon envolé', idee: 'Première couleur perdue : un ballon lâché un jour de fête. Ouvre son ventre doré, là où il est le plus rond, et tire-le par la ficelle.', couleurs: 5, coups: 21, envers: true, buts: { treasures: true, crates: true },
    plan: [
      '  22222  ',
      ' 2333332 ',
      '22_____22',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   '],
    fond: ['..jjjjj..', '.jjJJJjj.', 'JJ.JJJ.JJ', 'JJ.....JJ', N, N, N, N, N, N, N],
    tresors: [[3, 0, 3, 3], [0, 2, 2, 2], [7, 2, 2, 2]] },

  { nom: 'La fermeture est coincée', idee: 'Une dent à gauche, une dent à droite, et deux boutons tombés au bout du rail : tire la fermeture du haut vers le bas, ou force-la par les côtés ?', couleurs: 5, coups: 20, buts: { cages: true, treasures: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _, _, _, _],
    sur: [N, N, '..KKK....', '....KKK..', '..KKK....', '....KKK..', '..KKK....', '....KKK..', '..KKK....', '....KKK..', '..KKK....'],
    fond: [N, N, N, N, N, N, N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.'],
    tresors: [[1, 9, 3, 2], [5, 9, 3, 2]] },

  // --- L'atelier s'agite ---
  { nom: 'Les mites aiment la lumière', idee: 'Une lampe allumée, et les voilà toutes : attrape celles qui tournent sous l\'abat-jour avant de fouiller dedans, sinon elles reviennent se poser là où tu joues.', couleurs: 5, coups: 21, envers: true, buts: { flies: true, treasures: true, crates: true },
    plan: [
      '   333   ',
      '  22222  ',
      ' 22___22 ',
      _, _, _, _, _,
      '   ___   ',
      '   ___   ',
      ' _______ '],
    sur: [N, N, N, 'b.b.b.b.b', N, 'b.b.b.b.b', N, 'b.b.b.b.b', N, N, N],
    fond: ['...JJJ...', '..JJJJJ..', '.JJJJJJJ.', N, N, N, N, N, N, N, N],
    tresors: [[3, 0, 3, 2], [1, 2, 3, 1], [5, 2, 3, 1]] },

  { nom: 'Qui a posé ce dé ici ?', idee: 'Un dé à coudre grand comme une maison ! Use-le par les deux côtés à la fois, et décolle la poussière qu\'il a laissée sur l\'étagère.', couleurs: 5, coups: 18, envers: true, buts: { giants: true, jelly: true },
    plan: [
      _, _, _, _, _, _, _, _, _,
      '__     __',
      '__     __'],
    fond: ['JJJJJJJJJ', '..JJJJJ..', N, N, N, N, N, N, N, N, N],
    geants: [[3, 2, 3, 4, 15], [2, 6, 5, 1, 12]] },

  // 7. DIFFICILE
  { nom: 'L\'armoire aux mille étoffes', idee: 'Deux grandes portes, trois clés tout en haut, derrière une planche d\'or, et les plus beaux tissus derrière : vise les clés tout de suite, il faudra du temps pour les étagères.', couleurs: 5, coups: 22, envers: true, buts: { keys: true, treasures: true },
    plan: [
      '333KKK333',
      '333333333',
      _,
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      _, _, _,
      ' __   __ '],
    fond: [N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N],
    tresors: [[0, 3, 3, 2], [0, 5, 2, 2], [6, 3, 2, 2], [6, 5, 3, 2]] },

  // 8. REPOS
  { nom: 'Ourlet dort dans la laine', idee: 'Le renard du ciel a choisi le panier à pelotes, et on ne réveille pas un renard qui ronfle : trie doucement le rose et le vert autour de lui.', couleurs: 5, coups: 19, buts: { collect: { 1: 63, 3: 63 } },
    plan: [
      '_       _',
      '__     __',
      '___   ___',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      V] },

  { nom: 'Mesurer la Nuit', idee: 'Tour de taille : quatre mille lieues, et le mètre n\'en voit pas le bout ! Il serpente sur trois étages : les virages sont étroits, prépare tes rayés dans les longues lignes.', couleurs: 5, coups: 22, envers: true, buts: { treasures: true, cages: true },
    plan: [
      _, _, _,
      '      ___',
      _, _, _,
      '___      ',
      _, _, _],
    sur: [N, N, N, '......KKK', '......KKK', N, 'KKK......', 'KKK......', N, N, N],
    fond: [N, 'JJJJJJJJ.', N, N, N, '.jjjjjjj.', N, N, N, '.JJJJJJJJ', N],
    tresors: [[0, 1, 4, 1], [5, 1, 3, 1], [1, 5, 3, 1], [4, 5, 4, 1], [1, 9, 4, 1], [6, 9, 3, 1]] },

  // 10. LE GRAND TABLEAU
  { nom: 'L\'aurore vue d\'en haut', idee: 'D\'ici, on voit toute l\'étoffe onduler sous sa tringle d\'or, avec une couleur roulée dans chaque vague : commence par les vagues du bas, ou décroche d\'abord la tringle ?', couleurs: 5, coups: 22, envers: true, buts: { treasures: true, crates: true },
    plan: [
      '333333333',
      '__ ___ __',
      _, _, _, _, _, _, _,
      '_________',
      '__ ___ __'],
    fond: [N, N, 'JJ.....JJ', 'JJJ...JJJ', '.JJJ.JJJ.', '..JJJJJ..', '...JJJ...', 'JJ.....JJ', 'JJJ...JJJ', N, N],
    tresors: [[0, 2, 2, 2], [7, 2, 2, 2], [3, 5, 3, 2], [0, 7, 2, 2], [7, 7, 2, 2]] },

  // --- On coupe, on coud ---
  { nom: 'Le bleu d\'un vieux jean', idee: 'Lavé cent fois, il est devenu blanc, et son bleu est monté jusqu\'à nous : découds les poches pour les vider, puis descends chercher les pièces des genoux.', couleurs: 5, coups: 23, buts: { treasures: true, cages: true },
    plan: [
      _, _, _, _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____'],
    sur: [N, 'KKK...KKK', 'KKK...KKK', N, N, N, N, N, N, 'kkkk.kkkk', N],
    fond: [N, 'jjj...jjj', 'jjj...jjj', N, N, N, '.JJ...JJ.', '.JJ...JJ.', '.JJ...JJ.', N, N],
    tresors: [[0, 1, 3, 2], [6, 1, 3, 2], [1, 6, 2, 3], [6, 6, 2, 3]] },

  { nom: 'Les grands ciseaux', idee: 'Les deux lames mordent dans l\'ourlet, là-haut : passe par la vis au milieu, chaque bonbon spécial posé là sert les deux lames.', couleurs: 5, coups: 24, envers: true, buts: { crates: true, jelly: true },
    plan: [
      '222_ _222',
      '222_ _222',
      '____ ____',
      '____ ____',
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _,
      '_ _____ _',
      '_ _____ _',
      '___   ___'],
    fond: [N, N, N, N, '..jjjjj..', '..jjjjj..', '..jjjjj..', 'jjj...jjj', N, N, N] },

  // 13. DIFFICILE
  { nom: 'Le fil est tout emmêlé', idee: 'Tours et détours : le fil serre le milieu de la bobine, et les boutons attendent en haut, sous le bois. Démêle assez de tours pour respirer, puis perce la joue de la bobine.', couleurs: 5, coups: 25, envers: true, buts: { cages: true, treasures: true, crates: true },
    plan: [
      '333333333',
      '_________',
      _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _],
    sur: [N, N, N, '.KKKKKKK.', N, '.KKKKKKK.', N, '.KKKKKKK.', N, N, N],
    fond: ['JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, N, N, N, N],
    tresors: [[0, 0, 3, 2], [6, 0, 3, 2]] },

  // 14. REPOS
  { nom: 'Un coup de queue dans la neige', idee: 'Ourlet s\'étire, sa queue balaie la neige du ciel, et chaque flocon devient une étincelle : fais filer des rayés et ramasse du jaune.', couleurs: 5, coups: 18, envers: true, buts: { special: { r: 10 }, collect: { 2: 55 } },
    plan: [
      '    ___  ',
      '   _____ ',
      '  _______',
      '  _______',
      ' ________',
      ' ________',
      '________ ',
      '_______  ',
      '______   ',
      '____     ',
      '__       '] },

  { nom: 'La moufle restée toute seule', idee: 'Sa jumelle s\'est perdue, alors elle a pâli de chagrin : reverse du rose dans le poignet, et retrouve les deux grelots cousus dessous.', couleurs: 5, coups: 21, buts: { vases: true, treasures: true },
    plan: [
      '  ____   ',
      ' ______  ',
      ' ______  ',
      ' ______ _',
      ' ________',
      ' ________',
      ' ________',
      ' _______ ',
      ' bbbbbb  ',
      ' bbbbbb  ',
      ' bbbbbb  '],
    fond: [N, N, N, N, N, N, N, N, '.JJJJJJ..', '.JJJJJJ..', '.JJJJJJ..'],
    tresors: [[1, 8, 3, 3], [4, 8, 3, 3]] },

  { nom: 'La machine pique droit', idee: 'Tac tac tac ! Le tissu avance d\'un côté, revient de l\'autre, et les points passent sous l\'aiguille : ouvre-les au passage pour monter jusqu\'aux canettes.', couleurs: 5, coups: 20, envers: true, buts: { treasures: true, crates: true, cages: true },
    plan: [
      '333333333',
      '333333333',
      _, _, _, _, _, _, _,
      ' ___ ___ ',
      ' ___ ___ '],
    sur: [N, N, N, 'KK.KKK.KK', N, 'KK.KKK.KK', N, N, N, N, N],
    fond: ['jj.JJJ.jj', 'jj.JJJ.jj', N, N, N, N, N, N, N, N, N],
    tresors: [[0, 0, 2, 2], [3, 0, 3, 2], [7, 0, 2, 2]],
    tapis: [[3, 1], [5, -1]] },

  // 17. SUPER DIFFICILE
  { nom: 'Tous les boutons sautent', idee: 'La Nuit a respiré trop fort pendant l\'essayage ! Rattrape d\'abord les boutons qui vont sauter, puis pousse les deux mannequins pour atteindre les rubans.', couleurs: 5, coups: 25, meche: 9, envers: true, buts: { timers: true, giants: true, treasures: true, crates: true },
    plan: [
      '333   333',
      '___   ___',
      _, _, _, _, _, _, _, _,
      '  _____  '],
    sur: [N, N, N, '...t.t...', N, '...t.t...', N, '...t.t...', N, N, N],
    fond: ['JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, N, N, N, N],
    tresors: [[0, 0, 3, 2], [6, 0, 3, 2]],
    geants: [[0, 3, 2, 5, 11], [7, 3, 2, 5, 11]] },

  // 18. REPOS
  { nom: 'La robe pend au cintre', idee: 'Et si, en couleurs, plus personne ne reconnaissait la Nuit ? Elle hésite. En attendant, du rouge et du bleu pour lui préparer une infusion.', couleurs: 5, coups: 19, buts: { collect: { 0: 58, 4: 58 } },
    plan: [
      '   ___   ',
      '     _   ',
      '    __   ',
      '   ___   ',
      ' _______ ',
      _, _, _,
      '  _____  ',
      '  _____  ',
      ' _______ '] },

  // --- La doublure ---
  { nom: 'Noir dehors, couleurs dedans', idee: 'Garance a trouvé : il suffit de retourner le tissu ! Le noir s\'étend si tu l\'oublies, alors grignote-le à chaque coup, la doublure brille juste dessous.', couleurs: 5, coups: 22, envers: true, buts: { choco: true, treasures: true },
    plan: [
      'XXXXXXXXX',
      'XXXXXXXXX',
      '___   ___',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    fond: ['JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, N, N, N, N, N],
    tresors: [[0, 0, 3, 2], [3, 0, 3, 2], [6, 0, 3, 2]] },

  // 20. GARDIEN
  { nom: 'La Nuit tourne sur elle-même', idee: 'Elle est si contente qu\'elle tourne, tourne, et tout le ciel voit sa doublure ! Défais les derniers points, déplie les couleurs de sa jupe, et fais-la valser à coups de bonbons spéciaux.', couleurs: 5, coups: 22, envers: true, buts: { boss: 22, treasures: true, cages: true },
    plan: [
      '   ___   ',
      '  _____  ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '__ ___ __'],
    sur: [N, N, N, '...KKK...', '..KKKKK..', N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, 'JJ.....JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N, N],
    tresors: [[0, 6, 2, 3], [3, 7, 3, 2], [7, 6, 2, 3]] },
];
