// Chapitre 41 « Savane Miel » (801 à 820) : la photo de famille.
// Awa et Tonton Basile, photographes en montgolfière, rêvent d'un seul cliché avec TOUS les animaux de la savane. Le grand indicateur, l'oiseau
// qui montre le miel, leur souffle l'astuce : qui apporte le miel du vieux baobab attire tout le monde ! L'aube et la piste du miel (1-3),
// les invitations, des zèbres aux crocodiles (4-9), le baobab (10), les plus timides (11-15), la traversée (16), le cœur du baobab (17),
// le goûter (18), puis la pose (19) et la Lionne, qui ne sourit jamais (20).
// Pétards = les retardateurs des appareils photo ; abeilles = les gardiennes du miel ; confiture = le miel ; géants = les gros animaux ; trésors = ceux qui se cachent.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export default [
  // --- L'aube, la piste du miel ---
  { nom: 'Le premier rayon de soleil', idee: 'Le soleil sort de la plaine et six appareils sont déjà réglés : éteins d\'abord les deux du haut, là où le disque est étroit.', couleurs: 5, coups: 16, meche: 12, buts: { timers: true, collect: { 2: 58 } },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _, _, _,
      '         ',
      '         '],
    sur: [N, '...t.t...', N, N, '.t.....t.', N, '..t...t..', N, N, N, N] },

  { nom: 'L\'oiseau qui montre le miel', idee: 'L\'oiseau file droit vers la ruche, l\'essaim dans son sillage : attends que les abeilles se regroupent, puis prends-en plusieurs d\'un coup.', couleurs: 5, coups: 20, buts: { flies: true, collect: { 2: 72 } },
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '    _    '],
    sur: ['b.......b', '.b.....b.', '..b...b..', '...b.b...', '....b....', N, '..b...b..', N, N, N, N] },

  { nom: 'Les trois termitières', idee: 'Trois tours de terre dure, la plus haute au milieu : perce par les couloirs, les abeilles y descendent toutes seules.', couleurs: 5, coups: 22, buts: { crates: true, flies: true },
    plan: [
      _, _, _, _,
      '____2____',
      '____2____',
      '_2__2__2_',
      '_2__2__2_',
      '_2_222_2_',
      '22_222_22',
      '22_333_22'],
    sur: [N, 'b.b...b.b', N, '..b.b.b..', N, 'b.......b', N, N, N, N, N] },

  // --- Les invitations ---
  { nom: 'Le zèbre a perdu ses rayures', idee: 'Quatre longues rayures à nettoyer, une bande déjà propre entre deux : un rayé debout en brosse une entière, prépares-en beaucoup.', couleurs: 5, coups: 19, buts: { jelly: true, special: { r: 14 } },
    plan: [_, _, _, _, _, _, _, _, _, '__ ___ __', '__ ___ __'],
    fond: ['.J.J.J.J.', '.J.J.J.J.', '.J.J.J.J.', '.J.J.J.J.', '.J.J.J.J.', '.J.J.J.J.', '.J.J.J.J.', '.J.J.J.J.', '.J.J.J.J.', '.J.J.J.J.', '.J.J.J.J.'] },

  { nom: 'La girafe a la tête en l\'air', idee: 'Des retardateurs accrochés à son long cou, des taches à faire briller sur son dos : le cou est étroit, il passe en premier.', couleurs: 5, coups: 22, meche: 10, buts: { timers: true, jelly: true },
    plan: [
      '___      ',
      '____     ',
      '____     ',
      '____     ',
      '____     ',
      '________ ',
      _, _, _,
      '___   ___',
      '___   ___'],
    sur: ['.t.......', N, 't..t.....', N, '.t.......', N, N, N, '........t', 't........', N],
    fond: [N, N, N, N, N, 'JJ.JJ.JJ.', 'JJ.JJ.JJ.', N, '.JJ.JJ.JJ', '.JJ...JJ.', '.JJ...JJ.'] },

  { nom: 'Trompe, queue, trompe, queue', idee: 'Papa, maman et bébé éléphant marchent à la file, et les abeilles leur font peur : le petit d\'abord, son départ ouvre un passage vers les grands.', couleurs: 5, coups: 22, buts: { giants: true, flies: true },
    plan: [_, _, _, _, _, _, _, _, _, _, '         '],
    sur: ['..b...b..', N, 'b...b...b', N, '....b..b.', N, '.........', N, 'b...b...b', N, N],
    geants: [[0, 4, 3, 4, 15], [4, 5, 2, 3, 13], [7, 6, 1, 2, 9]] },

  // 7. DIFFICILE
  { nom: 'Le gué des crocodiles', idee: 'Trois crocodiles barrent la rivière en zigzag et les retardateurs tournent sur les berges : ouvre un seul passage, le bon, et vite.', couleurs: 5, coups: 20, meche: 12, buts: { giants: true, timers: true },
    plan: [
      _, _, _, _, _, _, _, _, _, _,
      '         '],
    sur: [N, 't...t...t', N, N, 't.......t', N, N, 't.......t', N, N, N],
    geants: [[0, 2, 6, 1, 14], [3, 5, 6, 1, 14], [0, 8, 6, 1, 14]] },

  // 8. REPOS
  { nom: 'À l\'ombre de l\'acacia', idee: 'Tout le monde sous le grand parasol : du vert pour les feuilles, et rien ne presse.', couleurs: 5, coups: 20, buts: { collect: { 3: 72 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '   ___   ',
      '   ___   ',
      '   ___   ',
      '   ___   ',
      ' _______ '] },

  { nom: 'Chacun son tour au point d\'eau', idee: 'Une mare à rafraîchir, des galets plein le fond et des appareils sur les berges : les mèches d\'abord, ou les galets pendant que ça tourne ?', couleurs: 5, coups: 25, meche: 11, buts: { jelly: true, timers: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _,
      '_2222222_',
      ' 2222222 ',
      '  22222  '],
    sur: [N, '..t...t..', N, N, 't.......t', N, 't.......t', N, N, N, N],
    fond: [N, N, N, N, N, N, '..JJJJJ..', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '..JJJJJ..'] },

  // --- Le grand tableau ---
  { nom: 'Le vieux baobab à miel', idee: 'Mille ans, un tronc gros comme une maison et du miel plein les branches : fais-le couler de chaque côté du tronc jusqu\'aux racines.', couleurs: 5, coups: 22, buts: { jam: 75, flies: true },
    plan: [
      '__ ___ __',
      _,
      _,
      _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      _,
      '__ ___ __'],
    sur: ['b.......b', '..b...b..', 'b...b...b', '..b...b..', N, N, N, N, N, N, N],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N],
    geants: [[3, 4, 3, 5, 15]] },

  // --- Les plus timides ---
  { nom: 'Les suricates au garde-à-vous', idee: 'Quatre terriers, un suricate au fond de chacun, et les sentinelles font tic-tac au-dessus : un seul rayé debout vide un terrier.', couleurs: 5, coups: 21, meche: 10, buts: { treasures: true, timers: true },
    plan: [
      '_ _ _ _ _',
      _, _, _, _, _, _,
      '__ _ _ __',
      '__ _ _ __',
      '__ _ _ __',
      '__ _ _ __'],
    sur: ['t...t...t', N, N, '..t...t..', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, 'jj.j.j.jj', 'jj.j.j.jj', 'jj.j.j.jj', 'jj.j.j.jj'],
    tresors: [[0, 8, 2, 3], [3, 7, 1, 3], [5, 8, 1, 3], [7, 7, 2, 3]] },

  { nom: 'Les nids des tisserins', idee: 'Ici tout monte vers les branches, où trois nids sont bien emballés : décroche-les par-dessous, les abeilles bourdonnent plus bas.', couleurs: 5, coups: 20, envers: true, buts: { eggs: true, flies: true },
    plan: [
      'FF3FFF3FF',
      'FF3FFF3FF',
      'FF3FFF3FF',
      '333333333',
      '33_333_33',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, N, N, N, '.b..b..b.', 'b..b.b..b', '.b..b..b.', '..b...b..', '...b.b...', N] },

  // 13. DIFFICILE
  { nom: 'Cache-cache sur le rocher', idee: 'Trois lionceaux pouffent sous le gros rocher : il se perce par les flancs, et chaque appareil éteint contre la pierre l\'entame aussi.', couleurs: 5, coups: 25, meche: 12, buts: { treasures: true, timers: true },
    plan: [
      _, _, _, _, _, _,
      '___222___',
      '__22222__',
      '_1222221_',
      '_1222221_',
      '_1222221_'],
    sur: [N, '..t...t..', N, N, 't...t...t', N, N, 't.......t', N, N, N],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.'],
    tresors: [[1, 9, 2, 2], [3, 7, 3, 2], [6, 9, 2, 2]] },

  // 14. REPOS
  { nom: 'Pause dans la nacelle', idee: 'La montgolfière flotte, le vent est tombé : des carrés de quatre pour les hélices, et du rouge pour la toile.', couleurs: 5, coups: 20, buts: { special: { f: 9 }, collect: { 0: 58 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _   _  ',
      '  _____  ',
      '  _____  '] },

  { nom: 'Ça bouge dans les hautes herbes', idee: 'Les abeilles ne se posent jamais sur les herbes nouées : dénoue les touffes hautes d\'abord, ou profite de l\'essaim tant qu\'il est à l\'étroit.', couleurs: 5, coups: 23, buts: { cages: true, flies: true },
    plan: [_, _, _, _, _, _, _, _, _, _, '         '],
    sur: [N, '.b..b..b.', N, 'b.b...b.b', '....b....', 'k..k.k..k', 'k.kk.kk.k', 'KKKK.KKKK', 'KKKKKKKKK', 'KKKKKKKKK', N] },

  { nom: 'La traversée des gnous', idee: 'Deux files de gnous se croisent dans la poussière, un appareil sur le dos : vise la place où il sera au prochain coup.', couleurs: 5, coups: 25, meche: 9, buts: { timers: true, crates: true },
    plan: [
      '         ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '333___333',
      '333   333',
      '33     33'],
    sur: [N, N, N, 't..t..t..', N, N, '..t..t..t', N, N, N, N],
    tapis: [[3, 1], [6, -1]] },

  // 17. SUPER DIFFICILE
  { nom: 'Le cœur creux du baobab', idee: 'Le miel d\'or dort dans le tronc fermé, les clés sous l\'écorce de chaque côté : occupe-toi des abeilles en creusant, et garde de quoi étaler le miel jusqu\'au cœur.', couleurs: 5, coups: 22, buts: { keys: true, flies: true, jam: 82 },
    plan: [
      '__ GGG __',
      '__GGGGG__',
      '__GGGGG__',
      '___GGG___',
      _, _, _, _,
      '333___333',
      '333___333',
      'K33   33K'],
    sur: ['b.......b', N, 'b.......b', N, '..b...b..', N, 'b...b...b', '..b...b..', N, N, N],
    fond: [N, N, N, N, N, N, '...ccc...', N, N, N, N] },

  // 18. REPOS
  { nom: 'Tartines de miel pour tous', idee: 'Le grand pot est ouvert, les invités arrivent : du jaune pour le miel, du rose pour la confiture.', couleurs: 5, coups: 18, buts: { collect: { 2: 80, 1: 75 } },
    plan: [
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '         '] },

  // --- La photo ---
  { nom: 'Les grands derrière !', idee: 'La girafe, l\'éléphant et le zèbre se poussent devant les objectifs : fais bouger celui qui cache le plus d\'appareils.', couleurs: 5, coups: 23, meche: 11, buts: { giants: true, timers: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      '         '],
    sur: [N, '....t....', N, N, 't.t.....t', N, N, N, 't..t....t', N, N],
    geants: [[1, 2, 1, 6, 13], [3, 4, 3, 3, 15], [7, 5, 1, 3, 11]] },

  // 20. GARDIEN
  { nom: 'La Lionne qui ne sourit jamais', idee: 'Elle boude au beau milieu de la photo : les abeilles lui chatouillent les oreilles, les bonbons spéciaux feront le reste. Clic !', couleurs: 5, coups: 18, buts: { boss: 24, flies: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: ['bb.....bb', 'b.......b', N, '..b...b..', N, '...b.b...', N, 'b.......b', N, N, N] },
];
