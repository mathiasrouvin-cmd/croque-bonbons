// Chapitre 100 « Royaume Sucré » (1981 à 2000) : la part qu'on garde.
// Au bout du voyage il y a un palais, et dans ce palais vivent des géants : le roi Baba, qui danse, la reine Pavlova, qui a toujours trop chaud, et leurs cousins gourmands.
// Miette, elle, n'est pas plus haute qu'un sucre. C'est elle qui tient la maison, et qui fait respecter la seule loi du royaume : à chaque fête, on garde la dernière part
// pour quelqu'un qui est encore en route. Voilà cent ans qu'elle la garde ! Ce matin, on frappe enfin à la grande porte (1). Vite, vite, la plus belle fête du monde.
// Le roi danse de joie et les meubles sautent au plafond (2) ; Barnabé, le saint-bernard, a encore enterré les clés (3) ; on met le couvert, taille géant (4), que Pouf, génie débutant,
// installe au plafond (5) ; Truffe, le dragon qui a le hoquet, chauffe le four (6) ; Miette grimpe le grand escalier (7) ; la reine s'évente (8) ; Cacahuète, le perroquet, récite la recette à l'envers (9).
// Le palais ouvre ses fenêtres, une par pays traversé (10). Les amis arrivent : Paulette la citrouille (11), Rivet le robot, qui goûte avec les oreilles (14), la Nuit dans sa robe de couleurs (16), Zig l'éclair
// et Baoum le tonnerre (18). On remue la pâte (12), elle lève beaucoup trop (13), les gros doigts s'approchent de la dernière part (15), et on dresse le Grand Gâteau (17).
// Le trône ? Il est vide depuis toujours : trop large pour une seule personne. C'était une banquette, il y a de la place pour tout le monde (19).
// Et celle qui était encore en route depuis le premier niveau, celle à qui on gardait la dernière part… c'est la joueuse (20).
// Géants = tout ce qui est à la taille du roi : portes, couverts, doigts, gâteau, trône ; monde à l'envers = quand le roi danse, quand Pouf s'en mêle, quand la pâte lève.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- On frappe à la porte ---
  { nom: 'Toc, toc, chez les géants', idee: 'La poignée est plus haute que toi, alors frappe ! Dans la fente du milieu, un seul coup fait trembler les deux battants.', couleurs: 5, coups: 17, buts: { giants: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _],
    geants: [[1, 3, 3, 6, 14], [5, 3, 3, 6, 14]] },

  { nom: 'Le roi danse, les meubles aussi', idee: 'Le roi Baba pèse trois collines : il danse de joie, et hop, tables et tabourets au plafond ! Décroche les meubles en haut, ou cire d\'abord le parquet en bas ?', couleurs: 5, coups: 20, envers: true, buts: { crates: true, jelly: true },
    plan: [
      '222222222',
      '_2_222_2_',
      '_2__2__2_',
      '_2_____2_',
      _, _, _, _, _, _, _],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N] },

  { nom: 'Barnabé a encore enterré les clés', idee: 'Le vieux saint-bernard les prend toujours pour des os ! Fouille les sacs de farine : derrière les deux portes attendent la nappe et la vaisselle.', couleurs: 5, coups: 19, buts: { keys: true, treasures: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '_GGG_GGG_',
      '_GGG_GGG_',
      '_GGG_GGG_',
      _,
      '3_______3',
      '33_____33',
      '333_3_333',
      'K333K333K'],
    fond: [N, N, N, '.jjj.jjj.', '.JJJ.JJJ.', '.JJJ.JJJ.', N, N, N, N, N],
    tresors: [[1, 4, 3, 2], [5, 3, 3, 3]] },

  { nom: 'Une fourchette de deux étages', idee: 'On met le couvert à la taille du roi : l\'assiette au milieu, la fourchette à gauche, le couteau à droite. Pousse-les un peu, puis repasse la nappe : c\'est sous l\'assiette qu\'elle est la plus froissée.', couleurs: 5, coups: 21, buts: { giants: true, jelly: true },
    plan: ['  _____  ', ' _______ ', _, _, _, _, _, _, _, _, ' _______ '],
    fond: [N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', N, N, N, 'JJJJJJJJJ', '.JJJJJJJ.'],
    geants: [[3, 3, 3, 3, 15], [1, 2, 1, 5, 13], [7, 2, 1, 5, 13]] },

  { nom: 'Pouf monte la table', idee: 'On avait dit « monter la table », pas « au plafond » ! Ce génie débutant a tout pris au mot : ouvre les buffets, là-haut, et récupère les couverts.', couleurs: 5, coups: 26, envers: true, buts: { treasures: true, crates: true },
    plan: [
      '33 333 33',
      '22__2__22',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '   ___   ',
      '   ___   '],
    fond: ['JJ.JJJ.JJ', 'jj.....jj', N, N, N, N, N, N, N, N, N],
    tresors: [[0, 0, 2, 2], [3, 0, 3, 1], [7, 0, 2, 2]] },

  { nom: 'Le four a le hoquet', idee: 'C\'est Truffe, le dragon, qui le chauffe, et à chaque « hic ! » une étincelle s\'échappe. Souffle-les, puis sauve les choux avant qu\'ils ne soient trop dorés.', couleurs: 5, coups: 20, meche: 11, buts: { giants: true, timers: true, eggs: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '33_____33',
      'FF3___3FF',
      'FF3___3FF'],
    sur: [N, '..t...t..', N, 't.......t', N, 't.......t', N, '..t...t..', N, N, N],
    geants: [[2, 3, 5, 3, 15]] },

  // 7. DIFFICILE
  { nom: 'Trois marches de géant', idee: 'Chaque marche arrive au menton de Miette, et le tapis rouge est tout froissé. On passe d\'un palier à l\'autre par une seule brèche : joue près des angles.', couleurs: 5, coups: 26, buts: { jelly: true, crates: true },
    plan: [
      '      ___',
      '      ___',
      '   ______',
      '   ______',
      _,
      '_________',
      '______222',
      '______   ',
      '___222   ',
      '___      ',
      '222      '],
    fond: [N, N, N, N, N, '......JJJ', '......JJJ', '...JJJ...', '...JJJ...', 'JJJ......', 'JJJ......'] },

  // 8. REPOS
  { nom: 'La reine Pavlova a chaud', idee: 'Une géante, ça transpire comme une cascade ! Déplie son éventail : du rose sur un pli, du bleu sur l\'autre.', couleurs: 5, coups: 18, buts: { collect: { 1: 72, 4: 72 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '   ___   ',
      '    _    '] },

  { nom: 'La recette commence par la fin', idee: '« Servez bien frais ! » crie Cacahuète, le perroquet, qui récite tout à l\'envers. Alors on obéit : les sirops se cueillent dans l\'ordre, du plus bas au plus haut.', couleurs: 5, coups: 20, envers: true, buts: { vases: true },
    plan: [
      'ccccccccc',
      'bbbbbbbbb',
      'eeeeeeeee',
      '__ddddd__',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le palais ouvre ses fenêtres', idee: 'Il y en a une pour chaque pays que tu as traversé ! Ouvre celles des tours, celles de la grande salle, et pousse la porte : tout le voyage est dedans.', couleurs: 5, coups: 24, buts: { jelly: true, giants: true },
    plan: [
      '_   _   _',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _, _, _, _, _],
    fond: [N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N, '..JJJJJ..', '..JJJJJ..', N, 'JJ.....JJ', 'JJ.....JJ', N, N],
    geants: [[3, 7, 3, 4, 15]] },

  // --- Les amis arrivent ---
  { nom: 'Paulette est venue en roulant', idee: 'La citrouille qui ne sait pas s\'arrêter de grossir s\'est endormie dans l\'allée, enroulée dans ses vrilles : dénoue-les, et elle ira ronfler plus loin.', couleurs: 5, coups: 26, buts: { cages: true, giants: true },
    plan: [_, _, _, _, _, _, _, _, _, _, ' _______ '],
    sur: [N, N, '.KKKKKKK.', '.K.....K.', '.K.....K.', '.K.....K.', '.K.....K.', '.K.....K.', '.KKKKKKK.', N, N],
    geants: [[2, 3, 5, 5, 15]] },

  { nom: 'La cuillère tient toute seule', idee: 'La pâte est si épaisse que la cuillère de la reine y reste plantée ! Fais monter la pâte par les deux côtés du saladier, puis dégage le manche.', couleurs: 5, coups: 20, buts: { jam: 78, giants: true },
    plan: [
      _, _, _, _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  '],
    fond: [N, N, N, N, N, N, N, N, N, N, '..ccccc..'],
    geants: [[4, 0, 1, 5, 13], [3, 5, 3, 3, 14]] },

  // 13. DIFFICILE
  { nom: 'Le gâteau lève un peu trop', idee: 'Une pincée de levure pour géant, et tout monte ! Le chocolat court au plafond entre les moules dorés : arrête-le d\'abord, tu appuieras sur le gâteau ensuite.', couleurs: 5, coups: 21, envers: true, buts: { choco: true, crates: true, giants: true },
    plan: [
      '33XX3XX33',
      '33X_3_X33',
      '3_______3',
      _, _, _, _, _, _, _, _],
    geants: [[2, 6, 5, 4, 15]] },

  // 14. REPOS
  { nom: 'Rivet goûte avec les oreilles', idee: 'Ce petit robot n\'a pas de langue, alors il écoute la crème pétiller. Une cuillerée de jaune, une cuillerée de vert… chut ! Il dit que c\'est bon.', couleurs: 5, coups: 19, buts: { collect: { 2: 66, 3: 66 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '   ___   ',
      '   ___   '] },

  { nom: 'Bas les pattes !', idee: 'La dernière part est gardée pour quelqu\'un qui est encore en route, c\'est la loi du royaume. Mais les géants ont de gros doigts : repousse-les, et sauve la part jusqu\'à la pointe.', couleurs: 5, coups: 20, buts: { giants: true, jelly: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '....J....', N, N],
    geants: [[0, 2, 3, 1, 13], [6, 2, 3, 1, 13], [0, 5, 3, 1, 13], [6, 5, 3, 1, 13], [0, 8, 3, 1, 13], [6, 8, 3, 1, 13]] },

  { nom: 'La Nuit a mis sa robe de couleurs', idee: 'Elle n\'est plus en noir ! Quand elle tourne, tout s\'envole vers son col, et ses paillettes hésitent entre deux teintes : attrape-les au bon moment, et repasse l\'ourlet.', couleurs: 5, coups: 19, envers: true, buts: { jelly: true, collect: { 0: 78, 4: 78 } },
    plan: [
      '  __ __  ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _, _, _],
    sur: [N, N, N, N, '.m.....m.', '...m.m...', '.m.....m.', '...m.m...', 'm.......m', N, N],
    fond: [N, N, '...JJJ...', N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 17. SUPER DIFFICILE
  { nom: 'Un gâteau de cent étages', idee: 'Un étage par pays, et chacun pèse son poids de géant ! Souffle les bougies sur les rebords, cale les trois plateaux, et casse les moules dorés du pied.', couleurs: 5, coups: 26, meche: 13, buts: { giants: true, timers: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _,
      _,
      '333333333'],
    sur: [N, '.t.....t.', N, N, 't.......t', N, '..t...t..', N, N, N, N],
    geants: [[3, 1, 3, 2, 6], [2, 4, 5, 2, 9], [1, 7, 7, 2, 12]] },

  // --- La fête ---
  // 18. REPOS
  { nom: 'Zig brille, Baoum gronde', idee: 'L\'éclair et le tonnerre tirent le feu d\'artifice, et pour une fois ils arrivent ensemble ! Des rayés pour l\'un, des bombes pour l\'autre, et tout monte au ciel.', couleurs: 5, coups: 20, envers: true, buts: { special: { r: 9, w: 5 } },
    plan: [
      '_ _ _ _ _',
      '_________',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '   ___   ',
      '   ___   '] },

  { nom: 'Un trône pour tout le monde', idee: 'Il est resté vide depuis toujours, bien trop large pour une seule personne. Mais c\'est une banquette ! Dénoue les rubans, tasse les coussins, et serrez-vous un peu.', couleurs: 5, coups: 21, buts: { giants: true, cages: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _, _],
    sur: [N, N, '..KKKKK..', '..K...K..', '..KKKKK..', N, N, N, N, N, N],
    geants: [[0, 4, 2, 4, 14], [7, 4, 2, 4, 14], [2, 6, 5, 2, 15]] },

  // 20. GARDIEN, et dernier niveau du jeu
  { nom: 'La dernière part est pour toi', idee: 'Celle qui était encore en route, c\'était toi ! Soulève la cloche, cueille les cinq couleurs du voyage, et croque : le Grand Gâteau t\'attend depuis deux mille niveaux. Et tous tes amis aussi.', couleurs: 5, coups: 23, buts: { boss: 24, giants: true, vases: true },
    plan: [
      '    _    ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      'a_______e',
      'ab_ccc_de',
      'abbcccdde'],
    geants: [[3, 4, 3, 3, 15]] },
];
