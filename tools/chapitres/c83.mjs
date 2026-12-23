// Chapitre 83 « Lac Grenade » (1641 à 1660) : « Chers parents, venez me chercher. »
// Isaure, huit ans, arrive à la colonie des Petits Pépins, au bord du lac, et déteste tout dès la première minute. Alors elle écrit une lettre par jour.
// Le courrier part avec Placide, facteur en barque, qui pêche en ramant et rame en dormant. Le chapitre, ce sont ces vingt lettres, et le ton qui change…
// Le pot de grenadine renversé, les libellules qui se moquent, la barque du courrier (1-3), le canoë qui ne tourne qu'à gauche, les nénuphars, le reflet (4-6),
// le brevet de natation (7), l'aquarelle (8), l'orage sous la tente (9). Et puis l'île, au milieu du lac (10) : c'est là que tout bascule. La chasse au goûter,
// la pêche aux bottes, les guimauves (11-13), les bracelets (14), le gala de patinage et la boum (15-16), la grande traversée (17), la grenade partagée (18).
// Dernière lettre : « Surtout, ne venez plus ! » (19). Trop tard : Placide vient enfin de livrer la première, et les parents foncent… en pédalo-cygne (20).
// Confiture = la grenadine ; caméléons = les libellules patineuses, qui changent de reflet à chaque coup ; géants = barques, nénuphars, île et silure.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export default [
  // --- « C'est affreux ici » ---
  { nom: 'Chers parents, venez me chercher', idee: 'Premier jour, premier drame : le pot de grenadine s\'est ouvert dans la valise ! Elle part d\'un coin, étale-la partout, même sous les boucles, puisque c\'est déjà fichu.', couleurs: 5, coups: 16, buts: { jam: 74 },
    plan: [
      '  _____  ',
      '  _   _  ',
      _, _, _, _, _, _,
      '__2___2__',
      '__2___2__',
      '__     __'],
    fond: [N, N, N, 'c........', 'c........', N, N, N, N, N, N] },

  { nom: 'Les libellules se moquent de moi', idee: 'Bleues, et hop, vertes ! Elles patinent sur l\'eau et changent de reflet à chaque coup : regarde leur pastille, et joue pour la couleur qu\'elles vont prendre.', couleurs: 5, coups: 18, buts: { collect: { 3: 70, 4: 70 } },
    plan: [
      '   ___   ',
      '   ___   ',
      _, _, _,
      '   ___   ',
      _, _,
      ' _______ ',
      '   ___   ',
      '   ___   '],
    sur: [N, N, 'm..m.m..m', N, '.m.....m.', N, 'm..m.m..m', N, '..m...m..', N, N] },

  { nom: 'Le facteur pêche en ramant', idee: 'Ma lettre part avec Placide, qui s\'est endormi en travers du lac : la grenadine attend sur la rive gauche, contourne la barque ou réveille-la pour passer tout droit.', couleurs: 5, coups: 19, buts: { jam: 70, giants: true },
    plan: [
      '         ',
      '   ___   ',
      '  _____  ',
      _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, N, N, N, N, 'c........', 'c........', N, N, N, N],
    geants: [[2, 5, 5, 2, 15]] },

  { nom: 'Le canoë ne tourne qu\'à gauche', idee: 'Tout le lac file du même côté, et le canoë s\'est planté dans la berge : les libellules dérivent vers lui, sers-t\'en au passage, puis dégage les cailloux.', couleurs: 5, coups: 20, buts: { giants: true, crates: true },
    plan: [
      '         ',
      '    _____',
      '  _______',
      _, _, _, _, _,
      '333333___',
      '333333___',
      '333333___'],
    sur: [N, N, N, '......m.m', '.....m.m.', '......m.m', '.....m.m.', N, N, N, N],
    geants: [[0, 4, 5, 2, 15]], tapis: [[3, -1], [6, -1]] },

  { nom: 'Une goutte sur chaque nénuphar', idee: 'Trois feuilles flottent sans se toucher et la grenadine ne sait pas sauter : chacune a sa goutte, alors partage bien tes coups entre les trois.', couleurs: 5, coups: 19, buts: { jam: 63 },
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '         ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '  _____  '],
    sur: [N, 'm.......m', N, '...m.m...', N, N, '..m...m..', N, '..m...m..', N, N],
    fond: [N, 'c.......c', N, N, N, N, N, N, N, N, '....c....'] },

  { nom: 'Mon reflet est en retard', idee: 'Une montagne en haut, la même en bas, et entre les deux la ligne d\'eau qui glisse : un bon coup sur la ligne chatouille le vrai rocher et son reflet à la fois.', couleurs: 5, coups: 18, buts: { giants: true, jelly: true },
    plan: [_, _, _, _, _, _, _, _, _, _, _],
    sur: ['.m.....m.', N, 'm.......m', N, N, N, N, N, 'm.......m', N, '.m.....m.'],
    fond: [N, N, N, N, 'JJJJJJJJJ', N, 'JJJJJJJJJ', 'JJ.....JJ', N, N, N],
    geants: [[4, 1, 1, 2, 15], [2, 3, 5, 2, 15], [2, 6, 5, 2, 15], [4, 8, 1, 2, 15]], tapis: [[5, 1]] },

  // 7. DIFFICILE
  { nom: 'Le brevet des vingt-cinq mètres', idee: 'Trois couloirs, deux lignes de bouées bien serrées, et la grenadine n\'est que dans le premier : ouvre un passage en haut ou en bas, puis nage jusqu\'aux plots dorés de l\'autre bord.', couleurs: 5, coups: 18, buts: { jam: 78, cages: true },
    plan: [
      '         ',
      '__ ___ __',
      _, _, _, _, _, _,
      '_______33',
      '_______33',
      '__ ___ 33'],
    sur: [N, N, '..K...K..', '..K...K..', '..K.m.K..', '..K...K..', '..K.m.K..', '..K...K..', '..K.m.K..', '..K...K..', N],
    fond: [N, N, N, N, N, N, 'cc.......', N, N, N, N] },

  // 8. REPOS
  { nom: 'Le lac à l\'aquarelle', idee: 'Atelier peinture : du bleu pour l\'eau, du rose pour le soir. Les libellules se posent sur la toile et font les mélanges toutes seules.', couleurs: 5, coups: 18, buts: { collect: { 1: 72, 4: 72 } },
    plan: [
      '    _    ',
      _, _, _, _, _, _, _,
      '   ___   ',
      ' __ _ __ ',
      '__  _  __'],
    sur: [N, N, '.m..m..m.', N, 'm..m.m..m', N, '.m..m..m.', N, N, N, N] },

  { nom: 'Il pleut dans la tente', idee: 'La toile a un trou tout en haut et l\'orage est à la grenadine : laisse-la couler jusqu\'au sol, puis casse les sacs qui tiennent les piquets.', couleurs: 5, coups: 23, buts: { jam: 59, crates: true },
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _,
      '3_______3',
      '33_____33',
      '33_____33'],
    fond: ['....c....', '....c....', N, N, N, N, N, N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'L\'île aux mille pépins', idee: 'Au milieu du lac rond, une île ronde, et des nénuphars pour y aller à cloche-pied : pars du ponton, fais tout le tour avec la grenadine, et aborde par où tu veux.', couleurs: 5, coups: 22, buts: { jam: 80, giants: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, '..m...m..', N, N, 'm.......m', N, 'm.......m', N, N, '..m...m..', N],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'],
    geants: [[3, 4, 3, 3, 15], [1, 2, 2, 1, 12], [6, 2, 2, 1, 12], [1, 8, 2, 1, 12], [6, 8, 2, 1, 12]] },

  // --- « Bon, ça va un peu mieux » ---
  { nom: 'Le goûter est quelque part', idee: 'Les moniteurs ont caché trois goûters le long du sentier en S : un dans chaque virage, et le dernier sous le tas de bois.', couleurs: 5, coups: 24, buts: { treasures: true, crates: true },
    plan: [
      _, _,
      _,
      '______   ',
      '______   ',
      _, _,
      '   ______',
      '   ______',
      '333______',
      '333______'],
    sur: [N, '..m...m..', N, N, '....m....', N, '..m...m..', N, '....m....', N, N],
    fond: [N, N, N, 'JJJ......', 'JJJ......', N, N, '......JJJ', '......JJJ', 'jjj......', 'jjj......'],
    tresors: [[0, 3, 3, 2], [6, 7, 3, 2], [0, 9, 3, 2]] },

  { nom: 'Placide n\'attrape que des bottes', idee: 'Je l\'aide à relever ses lignes : trois bancs de poissons, trois couleurs, et la barque par-dessus. Une libellule de la bonne couleur au bon moment vaut un hameçon.', couleurs: 5, coups: 20, buts: { giants: true, vases: true },
    plan: [
      '    _    ',
      '  _____  ',
      _, _, _, _,
      'dd_____ee',
      'dd_ccc_ee',
      'dd_ccc_ee',
      'dd_ccc_ee',
      'dd_ccc_ee'],
    sur: [N, N, N, 'm.......m', '...m.m...', '.m..m..m.', N, N, N, N, N],
    geants: [[2, 2, 5, 2, 15]] },

  // 13. DIFFICILE
  { nom: 'Huit guimauves sur la braise', idee: 'Elles sont toutes à point en même temps ! Sauve celles du milieu avant qu\'elles ne brûlent, et garde les grosses bûches pour quand le feu sera calmé.', couleurs: 5, coups: 24, meche: 9, buts: { timers: true, crates: true },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '33_____33',
      '333___333',
      '3333_3333'],
    sur: [N, N, N, '..t...t..', N, 't..t.t..t', N, '..t...t..', N, N, N] },

  // 14. REPOS
  { nom: 'Des bracelets pour la chambrée', idee: 'J\'ai six amies, donc douze poignets : un rayé par rang de perles, et les libellules prêtent leurs couleurs.', couleurs: 5, coups: 21, buts: { special: { r: 12 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, '..m...m..', N, 'm.......m', N, N, N, 'm.......m', N, '..m...m..', N] },

  { nom: 'Grand gala sur l\'eau', idee: 'Les libellules patinent en rangs, chacun dans son sens, et la piste se vernit à la grenadine : vernis d\'abord la piste, les gradins dorés sont les plus longs à atteindre.', couleurs: 5, coups: 19, buts: { jam: 75, crates: true },
    plan: [
      '         ',
      '   ___   ',
      _, _, _, _, _,
      '33_____33',
      '33_____33',
      '333___333',
      '3333_3333'],
    sur: [N, N, 'm..m..m..', N, '..m..m..m', N, 'm..m..m..', N, N, N, N],
    fond: [N, '....c....', N, N, N, N, N, N, N, N, N],
    tapis: [[2, 1], [4, -1], [6, 1]] },

  { nom: 'À la boum, tout le monde colle au mur', idee: 'Seules les libellules dansent ! Les timides sont en double rang contre les murs : fais exploser quelque chose au milieu pour les inviter.', couleurs: 5, coups: 21, buts: { cages: true, special: { w: 5 } },
    plan: [
      '         ',
      '   ___   ',
      _, _, _, _, _, _, _, _, _],
    sur: [N, '...m.m...', 'KK.....KK', 'KK.....KK', 'KK.m.m.KK', 'KK.....KK', 'KK..m..KK', 'KK.....KK', 'KK.m.m.KK', 'KK.....KK', N] },

  // 17. SUPER DIFFICILE
  { nom: 'J\'ai traversé tout le lac !', idee: 'De la rive gauche au ponton d\'en face, à la nage : écarte les roseaux, fais le tour du gros silure qui dort, et garde des forces pour le ponton doré.', couleurs: 5, coups: 24, buts: { jam: 76, cages: true, giants: true, crates: true },
    plan: [
      '         ',
      '_______  ',
      _, _, _, _, _,
      '_______33',
      '_______33',
      '_______33',
      '_______33'],
    sur: [N, N, '..K......', '..K....m.', '..K......', '..K....m.', '..K......', '..K......', '..K......', '..K......', N],
    fond: [N, N, N, N, N, N, 'c........', 'c........', N, N, N],
    geants: [[4, 4, 2, 4, 15]] },

  // --- « Encore une semaine ? » ---
  // 18. REPOS
  { nom: 'Une grenade pour vingt-deux', idee: 'Dernière veillée : on ouvre la plus grosse grenade du lac et on partage. Cinq pépins gros comme des cerises à faire descendre, et du rouge plein les doigts.', couleurs: 5, coups: 17, cerises: 5, buts: { cherries: 5, collect: { 0: 76 } },
    plan: [
      '  _ _ _  ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, N, '.m..m..m.', N, 'm..m.m..m', N, '.m..m..m.', N, N, N] },

  { nom: 'Surtout, ne venez plus !', idee: 'Je reste, on a barricadé la cabane de l\'île ! Les trois clés sont sous le tas de meubles : ouvre, et que la grenadine de la fête entre jusqu\'au fond.', couleurs: 5, coups: 22, buts: { keys: true, jam: 82 },
    plan: [
      '  _____  ',
      _, _,
      '___GGG___',
      '___GGG___',
      '___GGG___',
      '___GGG___',
      _,
      '33_____33',
      '33_333_33',
      'K3_3K3_3K'],
    sur: [N, '.m.....m.', N, 'm.......m', N, 'm.......m', N, '.m.....m.', N, N, N],
    fond: [N, '....c....', N, N, N, N, N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Papa, maman et le pédalo-cygne', idee: 'Placide vient de livrer la PREMIÈRE lettre, et ils foncent me sauver ! Le grand cygne s\'est pris dans les roseaux : tire-le à coups de bonbons spéciaux, la grenadine est servie. Au fait… vous restez une semaine ?', couleurs: 5, coups: 20, buts: { boss: 24, jam: 62 },
    plan: [
      ' ___     ',
      '____     ',
      ' ___     ',
      ' ___   __',
      ' ________',
      _, _, _, _,
      '3_______3',
      '33_____33'],
    sur: [N, '..m......', N, '..m......', N, '..m..m..m', N, '.m..m..m.', N, N, N],
    fond: [N, N, N, N, N, N, N, '....c....', N, N, N] },
];
