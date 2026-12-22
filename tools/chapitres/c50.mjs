// Chapitre 50 « Pont Pain d'Épices » (981 à 1000) : le millième lampadaire.
// Le pont-ville relie les deux moitiés du voyage : mille derrière, mille devant. Il porte mille lampadaires, un par étape, et ce soir Clémentine,
// la petite allumeuse, doit allumer le dernier. Mais la millième flamme a disparu ! Elle traverse le pont de nuit pour la retrouver :
// les bâtisseurs de la première rive (1-4), le marché de Noël (5-9), le grand pont vu du fleuve (10), les boutiques et le péage (11-13),
// les marrons (14), le miel et les lanternes (15-16), la grande panne (17), le verglas (18), la fête (19), et le Grand Casse-Noisette,
// qui gardait la flamme au chaud entre ses dents… et dont la mâchoire s'est coincée (20).
// Tapis = traîneaux et trottoirs glacés ; caméléons = guirlandes qui clignotent ; œufs = noix ; flacons = lanternes ; chocolat = la nuit qui gagne.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- La première rive : les bâtisseurs ---
  { nom: 'On déneige la piste', idee: 'Les traîneaux glissent, la neige reste : dégage la piste du milieu, puis celle du bas, et laisse la rangée t\'apporter les bonnes couleurs.', couleurs: 5, coups: 16, buts: { jelly: true },
    plan: [
      '   ___   ',
      ' _______ ',
      '__ ___ __',
      _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _],
    fond: [N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ'],
    tapis: [[4, 1], [10, -1]] },

  { nom: 'Les guirlandes clignotent', idee: 'Quatre guirlandes pendent entre les mâts et changent de couleur à chaque coup : allume le rouge, le jaune et le vert en lisant leur prochaine teinte.', couleurs: 5, coups: 18, buts: { collect: { 0: 75, 2: 75, 3: 75 } },
    plan: [
      '_ __ __ _',
      _, _, _, _, _, _,
      '_ __ __ _',
      '_ __ __ _',
      '_ __ __ _',
      '_ __ __ _'],
    sur: [N, 'm..m.m..m', '.mm...mm.', N, 'm..m.m..m', '.mm...mm.', N, N, N, N, N] },

  { nom: 'Chacun son trottoir', idee: 'Les promeneurs de gauche vont à droite, ceux de droite à gauche, et leurs manteaux changent en marchant : sers-toi d\'eux pour dégager les deux bancs de brique.', couleurs: 5, coups: 20, buts: { collect: { 1: 75, 4: 75 }, crates: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      '___   ___',
      '333   333',
      '333   333'],
    sur: [N, N, N, N, 'm.m.m.m.m', N, '.m.m.m.m.', N, N, N, N],
    tapis: [[4, 1], [6, -1]] },

  { nom: 'Les trois piles du chantier', idee: 'Trois échafaudages à démonter autour des piles, et un traîneau de matériel qui passe au-dessus : celui du milieu se frappe des deux côtés.', couleurs: 5, coups: 20, buts: { giants: true, crates: true },
    plan: [
      '   ___   ',
      _, _, _, _, _, _, _, _,
      '22__2__22',
      '22__2__22'],
    geants: [[0, 4, 2, 4, 13], [4, 4, 1, 4, 13], [7, 4, 2, 4, 13]],
    tapis: [[2, 1]] },

  // --- Le marché de Noël ---
  { nom: 'Les noix sous l\'auvent', idee: 'Le souffle chaud des braseros pousse tout vers le toit : des noix pendent en grappes, casse le bois qui les entoure par la grappe la plus courte.', couleurs: 5, coups: 23, envers: true, buts: { eggs: true, crates: true },
    plan: [
      '3F3_F_3F3',
      '3F32F23F3',
      '333_F_333',
      '3_3___3_3',
      _, _, _, _,
      ' _______ ',
      '   ___   ',
      V] },

  { nom: 'Le glaçage du tablier', idee: 'Une seule louche de glaçage, posée au bout du pont : étale-la d\'arche en arche, jusqu\'aux pieds encore bardés de briques.', couleurs: 5, coups: 22, buts: { jam: 71, crates: true },
    plan: [
      V,
      _, _, _, _, _, _, _,
      '__ ___ __',
      '22 222 22',
      '22 222 22'],
    fond: [N, 'c........', 'cc.......', 'cc.......', N, N, N, N, N, N, N],
    tapis: [[4, 1]] },

  // 7. DIFFICILE
  { nom: 'Embouteillage de traîneaux', idee: 'Trois traîneaux chargés de briques se croisent sur la neige tassée : ouvre une brèche dans le premier, puis vise ce qui défile dessous.', couleurs: 5, coups: 20, buts: { crates: true, jelly: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _,
      '222_222_2',
      '333333333',
      '333333333'],
    fond: [N, N, N, N, N, N, N, N, N, N, 'JJJJJJJJJ'],
    tapis: [[8, 1], [9, -1], [10, 1]] },

  // 8. REPOS
  { nom: 'Le bonhomme sort du four', idee: 'Tout chaud, tout rond, les bras ouverts : décore-le de rose et de jaune, il ne demande que ça.', couleurs: 5, coups: 18, buts: { collect: { 1: 60, 2: 60 } },
    plan: [
      '   ___   ',
      '  _____  ',
      '  _____  ',
      '   ___   ',
      _, _, _,
      ' _______ ',
      ' _______ ',
      ' ___ ___ ',
      ' ___ ___ '] },

  { nom: 'La chorale a le trac', idee: 'Toute une chorale en pyramide, l\'écharpe nouée jusqu\'au nez : dénoue le rang du milieu à l\'aide des lampions, il donnera le ton aux autres.', couleurs: 5, coups: 20, buts: { cages: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, N, N, '..KKKKK..', 'm.......m', '.KKKKKKK.', 'm.......m', 'KKKKKKKKK', 'KKKKKKKKK', N, N] },

  // 10. GRAND TABLEAU
  { nom: 'Le grand pont dans la nuit', idee: 'Deux tours, un tablier où filent les lanternes, deux piles, et trois reflets d\'or sous la glace du fleuve : démonte une pile pour plonger plus vite.', couleurs: 5, coups: 23, buts: { giants: true, treasures: true },
    plan: [
      ' __   __ ',
      ' __   __ ',
      _, _, _, _, _, _, _,
      '111111111',
      '111111111'],
    sur: [N, N, N, 'm..m.m..m', N, N, N, N, N, N, N],
    geants: [[2, 4, 1, 4, 14], [6, 4, 1, 4, 14]],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'],
    tresors: [[0, 9, 2, 2], [3, 8, 3, 2], [7, 9, 2, 2]],
    tapis: [[3, 1]] },

  // --- Les boutiques et le péage ---
  { nom: 'La boutique aux casse-noisettes', idee: 'Quatre soldats de bois au garde-à-vous sur leur tas de noix : chaque noix ouverte peut en bousculer deux d\'un coup.', couleurs: 5, coups: 19, buts: { giants: true, eggs: true },
    plan: [
      '_ _ _ _ _',
      _, _, _, _, _, _, _, _,
      '_F_FFF_F_',
      'FF_FFF_FF'],
    geants: [[1, 3, 1, 4, 14], [3, 2, 1, 4, 14], [5, 2, 1, 4, 14], [7, 3, 1, 4, 14]] },

  { nom: 'Le péage aux lanternes', idee: 'Sous la barrière, cinq files de lanternes éteintes : chacune veut sa couleur, et on ne l\'atteint que par le dessus. Les lampions qui passent en changent, prépare le bon alignement pour le bon passage.', couleurs: 5, coups: 20, buts: { vases: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '333333333',
      'b d a c e',
      'a c e d b',
      'c d b a e',
      'e a d b c'],
    sur: [N, N, N, N, 'm.m.m.m.m', 'm.m.m.m.m', N, N, N, N, N],
    tapis: [[4, -1], [5, 1]] },

  // 13. DIFFICILE
  { nom: 'La clé de voûte', idee: 'L\'arche est fermée tant que les trois clés dorment sous les pierres : trouve-les vite, il restera toute la voûte à nettoyer.', couleurs: 5, coups: 20, buts: { keys: true, jelly: true },
    plan: [
      _, _,
      '__GGGGG__',
      '_GGGGGGG_',
      '_GG___GG_',
      '_GG___GG_',
      '_GG___GG_',
      _,
      '3_3_3_3_3',
      '333333333',
      '3K33K33K3'],
    sur: [N, '....m....', N, N, N, N, N, '..m...m..', N, N, N],
    fond: [N, N, '..JJJJJ..', '.JJJJJJJ.', '.JJ...JJ.', '.JJ...JJ.', '.JJ...JJ.', N, N, N, N] },

  // 14. REPOS
  { nom: 'Le cornet de marrons chauds', idee: 'Un cornet pour se réchauffer les doigts : aligne quatre, fais rouler les rayés, et souffle avant de croquer.', couleurs: 5, coups: 18, buts: { special: { r: 12 } },
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '   ___   '] },

  // --- Le miel et les lanternes ---
  { nom: 'Le pot de miel renversé', idee: 'Le miel du pain d\'épices a coulé et tout l\'essaim accourt : étale la flaque du centre jusque sous les caisses, en cueillant les abeilles au passage.', couleurs: 5, coups: 22, buts: { flies: true, jam: 65, crates: true },
    plan: [
      '         ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '____ ____',
      '222   222',
      '222   222'],
    sur: [N, '..b...b..', '.b.....b.', 'b..b.b..b', 'b.......b', N, 'b.......b', '.b.....b.', '..b...b..', N, N],
    fond: [N, N, N, N, '....c....', '...ccc...', '....c....', N, N, N, N] },

  { nom: 'Les lanternes s\'envolent', idee: 'Lâcher de lanternes ! Elles montent vers les étoiles, mais deux courants d\'air les déportent : ouvre le plafond là où elles arriveront.', couleurs: 5, coups: 23, envers: true, cerises: 5, buts: { cherries: 5, crates: true },
    plan: [
      '333333333',
      '333_3_333',
      _, _, _, _, _,
      '___   ___',
      '___   ___',
      ' __   __ ',
      ' __   __ '],
    tapis: [[3, 1], [5, -1]] },

  // 17. SUPER DIFFICILE
  { nom: 'La panne générale', idee: 'La nuit remonte des deux côtés vers les dernières lanternes : repousse-la un peu à chaque coup, et garde les lampions du trottoir pour le mur du milieu.', couleurs: 5, coups: 18, buts: { choco: true, vases: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      'X_______X',
      'X3333333X',
      'X3333333X',
      'XX3ace3XX',
      'XX3dbd3XX'],
    sur: [N, N, N, N, N, 'm..m.m..m', N, N, N, N, N],
    tapis: [[5, 1]] },

  // 18. REPOS
  { nom: 'Glissades sur le verglas', idee: 'La lumière revient et le trottoir est une patinoire : laisse-toi glisser, ramasse le bleu et trace de beaux rayés.', couleurs: 5, coups: 16, buts: { collect: { 4: 75 }, special: { r: 12 } },
    plan: [
      '___      ',
      '_____    ',
      '_______  ',
      _, _, _, _,
      '  _______',
      '    _____',
      '      ___',
      V],
    tapis: [[3, 1], [6, 1]] },

  // --- La millième lumière ---
  { nom: 'Le grand M de Mille', idee: 'M comme mille ! Toute la ville accroche une lettre géante au-dessus du pont : illumine les deux jambages, puis le creux du milieu.', couleurs: 5, coups: 18, buts: { jelly: true },
    plan: [
      _,
      '_ _ _ _ _',
      _, _, _, _, _, _, _, _, _],
    sur: ['m.m.m.m.m', N, N, N, N, N, N, N, N, N, N],
    fond: [
      N, N,
      'JJ.....JJ',
      'JJJ...JJJ',
      'JJJJ.JJJJ',
      'JJJJJJJJJ',
      'JJ.JJJ.JJ',
      'JJ..J..JJ',
      'JJ.....JJ',
      'JJ.....JJ',
      'JJ.....JJ'],
    tapis: [[0, 1]] },

  // 20. GARDIEN : le niveau 1000
  { nom: 'Le Grand Casse-Noisette', idee: 'La millième flamme brille entre ses dents, il la gardait au chaud ! Mais sa mâchoire est coincée : perce sa rangée de dents en bois, les noix qui défilent derrière la débloqueront. Minuit, tout s\'allume : à mi-chemin, bravo !', couleurs: 5, coups: 18, buts: { boss: 24, eggs: true, crates: true },
    plan: [
      '  _____  ',
      '  _____  ',
      _, _, _, _, _, _,
      '333333333',
      '3F33F33F3',
      'F33F3F33F'],
    sur: [N, N, N, '.m.....m.', N, '.m.....m.', N, N, N, N, N],
    tapis: [[9, 1], [10, -1]] },
];
