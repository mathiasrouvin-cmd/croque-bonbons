// Chapitre 53 « Récif Papaye » (1041 à 1060) : le colis sans adresse.
// Odile, la tortue facteur, n'a jamais perdu un paquet… jusqu'à ce matin : sa sacoche s'est percée (1), et l'eau a effacé l'adresse du plus gros colis, tout rond,
// qui fait « toc toc » quand on le secoue. À qui est-il ? Elle fait sa tournée porte à porte : l'école des poissons (2-4), les hippocampes (5-6), les anémones (7-9),
// l'épave habitée, du pont à la soute (10-13). Une pause (14), un mot envoyé à la surface (15), et les sardines montrent la route (16) du bureau des colis perdus (17).
// Le timbre retrouvé dit tout (18) : le colis est un œuf d'hippocampe, et il éclot (19) ! Reste à savoir qui décollait les timbres du récif (20)…
// Trésors = les colis ; œufs = ceux des hippocampes et des voisins ; géants = anémones et employés ; prisons = algues ; flacons = encre de seiche ; abeilles = sardines.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- L'école des poissons ---
  { nom: 'La sacoche percée', idee: 'La sacoche d\'Odile a craqué au fond : un paquet dans chaque poche, et le plus gros en bas. Vide une poche pour gagner de la place, ou creuse au milieu ?', couleurs: 5, coups: 16, buts: { treasures: true },
    plan: [
      '  _____  ',
      ' __   __ ',
      ' __   __ ',
      _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'],
    tresors: [[0, 4, 3, 3], [6, 4, 3, 3], [2, 8, 5, 3]] },

  { nom: 'Un œuf sur chaque pupitre', idee: 'Leçon de choses à l\'école des poissons : un œuf par pupitre ! Joue debout dans les allées, chaque alignement sert les deux rangs voisins.', couleurs: 5, coups: 17, buts: { eggs: true, crates: true },
    plan: [
      '    _    ',
      '  _____  ',
      _, _, _, _,
      'F_F_F_F_F',
      '3_3_3_3_3',
      'F_F_F_F_F',
      '3_3_3_3_3',
      '3_3_3_3_3'] },

  { nom: 'En rang par deux', idee: 'Les petits poissons traversent en deux files opposées, au-dessus de deux gros colis en caisse : ouvre un trou dans les files pour atteindre les caisses.', couleurs: 5, coups: 22, buts: { treasures: true, cages: true },
    plan: [
      ' __   __ ',
      ' __   __ ',
      _, _, _, _, _,
      '_222_222_',
      '_222_222_',
      '_222_222_',
      '_222_222_'],
    sur: [N, N, N, N, 'KK.KK.KK.', '.KK.KK.KK', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.'],
    tresors: [[1, 9, 3, 2], [5, 9, 3, 2]], tapis: [[4, 1], [5, -1]] },

  { nom: 'La photo de classe', idee: 'Les petits devant, les grands derrière, et personne ne bouge ! Ouvre les gradins par un côté, et garde du jaune pour le flash.', couleurs: 5, coups: 17, buts: { eggs: true, crates: true, collect: { 2: 60 } },
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _, _, _, _,
      '__33333__',
      '_33FFF33_',
      '33FFFFF33'] },

  // --- Chez les hippocampes ---
  { nom: 'La poche de papa hippocampe', idee: 'Chez les hippocampes, c\'est papa qui porte les œufs : ouvre le rebord épais de sa poche ventrale, un colis est coincé tout au fond.', couleurs: 5, coups: 24, buts: { eggs: true, treasures: true },
    plan: [
      '  ____   ',
      ' ______  ',
      ' ________',
      ' _____ __',
      ' _____   ',
      '_______  ',
      '___33333 ',
      '___3FFF3 ',
      ' __3FF3  ',
      ' __      ',
      ' ____    '],
    fond: [N, N, N, N, N, N, '...JJJJ..', '...JJJJ..', '...JJJJ..', N, N],
    tresors: [[3, 6, 4, 3]] },

  { nom: 'Le manège des hippocampes', idee: 'Le plancher tourne dans les deux sens avec ses œufs, le gros pilier ne bouge pas : attends chaque œuf là où tu joues déjà le pilier.', couleurs: 5, coups: 22, buts: { eggs: true, giants: true },
    plan: [
      '    _    ',
      '  _____  ',
      _, _, _, _, _, _,
      '33_3_3_33',
      '3F3F3F3F3',
      'F3F3F3F3F'],
    geants: [[3, 3, 3, 5, 15]], tapis: [[9, 1], [10, -1]] },

  // 7. DIFFICILE
  { nom: 'Les anémones serrent fort', idee: 'Trois anémones sont assises sur les colis d\'Odile et n\'ont pas l\'intention de bouger : chatouille la première qui cède, puis fouille le sable en dessous.', couleurs: 5, coups: 24, buts: { giants: true, treasures: true },
    plan: [_, _, _, _, _, _, _, _, _, _, _],
    sur: [N, N, N, N, N, N, N, N, N, 'KK.KKK.KK', N],
    fond: [N, N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ'],
    geants: [[0, 4, 2, 3, 13], [7, 4, 2, 3, 13], [3, 4, 3, 3, 15]], tresors: [[0, 8, 2, 3], [7, 8, 2, 3], [3, 8, 3, 3]] },

  // 8. REPOS
  { nom: 'Bercé par les tentacules', idee: 'Le poisson-clown fait la sieste et l\'anémone se balance : cueille le rose du bout des tentacules et le rouge du pied.', couleurs: 5, coups: 18, buts: { collect: { 0: 70, 1: 70 } },
    plan: [
      '_ __ __ _',
      '_ __ __ _',
      '__ ___ __',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ '] },

  { nom: 'Les grappes du plafond', idee: 'Dans la grotte tout remonte, et trois grappes de coquillages cachent les œufs du plafond : casse-les pour envoyer leurs surprises nettoyer le sol, tout en bas.', couleurs: 5, coups: 22, envers: true, buts: { eggs: true, jelly: true },
    plan: [
      'FFFFFFFFF',
      '3FF3F3FF3',
      '_3__3__3_',
      _, _, _, _, _,
      '___   ___',
      '___   ___',
      '___   ___'],
    fond: [N, N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'] },

  // --- L'épave habitée --- 10. LE GRAND TABLEAU
  { nom: 'L\'épave aux trois locataires', idee: 'Dans l\'épave il y a trois cabines, trois familles et trois colis à remettre : perce le pont au-dessus d\'une cabine, puis passe par les cloisons ou remonte.', couleurs: 5, coups: 21, buts: { treasures: true, eggs: true },
    plan: [
      '   _  _  ',
      '  __ ___ ',
      ' ___ ____',
      _, _, _, _,
      '222222222',
      'FF3FFF3FF',
      'FF3FFF3FF',
      ' 2222222 '],
    fond: [N, N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N],
    tresors: [[0, 8, 2, 2], [3, 8, 3, 2], [7, 8, 2, 2]] },

  { nom: 'Les encriers de la seiche', idee: 'La seiche du premier étage peut réécrire l\'adresse, si on ouvre son meuble : rouge et bleu dans le tiroir du haut, rose et vert dans celui du bas, des œufs tout au fond.', couleurs: 5, coups: 18, buts: { vases: true, eggs: true },
    plan: [
      ' _______ ',
      _, _, _, _,
      '__33333__',
      '__aa3ee__',
      '__33333__',
      '__bb3dd__',
      '__33333__',
      '__FFFFF__'] },

  { nom: 'Le goûter dans l\'escalier', idee: 'Le pot de papaye s\'est renversé sur la dernière marche : pousse la confiture vers le bas, et casse les marches pour tartiner dessous.', couleurs: 5, coups: 24, buts: { jam: 78, crates: true },
    plan: [
      '      ___',
      '   ______',
      _, _, _, _,
      '_______22',
      '_____2222',
      '___222222',
      '_22222222',
      '222222222'],
    fond: ['.......cc', '.......cc', N, N, N, N, N, N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'La cabine du capitaine Crevette', idee: 'L\'épave penche : ses clés ont glissé à gauche sous les œufs, et sa cabine fermée est à droite. Ne vide pas tout, vise les clés !', couleurs: 5, coups: 18, buts: { keys: true, eggs: true, treasures: true },
    plan: [
      '____     ',
      '______   ',
      '________ ',
      _,
      '____GGGGG',
      '____GGGGG',
      '____GGGGG',
      '3333GGGGG',
      '3333_____',
      '3FF3_____',
      'KFFK_____'],
    fond: [N, N, N, N, '.....JJJJ', '.....JJJJ', '.....JJJJ', '.....JJJJ', N, N, N],
    tresors: [[5, 4, 4, 2], [5, 6, 4, 2]] },

  // 14. REPOS
  { nom: 'La mer dans un coquillage', idee: 'Odile pose sa sacoche et écoute la mer : du bleu pour les vagues, du vert pour les algues, et tout le temps qu\'il faut.', couleurs: 5, coups: 20, buts: { collect: { 3: 64, 4: 64 } },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '_ _ _ _ _',
      '_________',
      '  _____  ',
      '   ___   '] },

  // --- La piste du colis ---
  { nom: 'Un mot pour la surface', idee: 'Odile demande conseil aux mouettes : ses messages remontent accrochés aux cerises, mais corail et œufs bouchent le plafond, sauf par les deux lucarnes.', couleurs: 5, coups: 18, envers: true, cerises: 5, buts: { cherries: 5, eggs: true },
    plan: [
      'FF_FFF_FF',
      '33_333_33',
      '_________',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '] },

  { nom: 'Les sardines font la flèche', idee: 'Tout le banc se met en flèche : « C\'est par là ! » Attrape les sardines en descendant, le colis attend juste à la pointe.', couleurs: 5, coups: 23, buts: { flies: true, treasures: true },
    plan: [
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '   ___   '],
    sur: [N, '..b.b.b..', N, '..b.b.b..', 'b.......b', '..b...b..', 'b.......b', N, '..KKKKK..', '..KKKKK..', '...KKK...'],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'],
    tresors: [[3, 7, 3, 4]] },

  // 17. SUPER DIFFICILE
  { nom: 'Le bureau des colis perdus', idee: 'L\'employé dort au guichet, deux grandes étagères l\'entourent : réveille-le pour gagner de la place, ou vide une étagère par le dessus ?', couleurs: 5, coups: 23, buts: { giants: true, eggs: true, treasures: true, crates: true },
    plan: [
      '  _____  ',
      _, _, _, _, _,
      '333___333',
      'FFF___FFF',
      'FFF___FFF',
      '333___333',
      '333___333'],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', N, N],
    geants: [[3, 5, 3, 3, 15]], tresors: [[0, 7, 3, 2], [6, 7, 3, 2]] },

  // 18. REPOS
  { nom: 'Le timbre retrouvé', idee: 'Le timbre du colis rond, enfin ! Recolore-le en rouge et en jaune, et regarde bien le dessin : c\'est un hippocampe.', couleurs: 5, coups: 17, buts: { collect: { 0: 74, 2: 74 } },
    plan: [
      '_ _ _ _ _',
      _,
      ' _______ ',
      _,
      ' _______ ',
      _,
      ' _______ ',
      _,
      ' _______ ',
      _,
      '_ _ _ _ _'] },

  { nom: 'Toc, toc, ça éclot !', idee: 'Le colis tout rond est un œuf géant et sa coquille se fend en zigzag : élargis les fentes, le bébé hippocampe est blotti au fond.', couleurs: 5, coups: 18, buts: { eggs: true, treasures: true, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      'F___F___F',
      '3F_F3F_F3',
      '3FFFFFFF3',
      ' 3333333 ',
      '  33333  '],
    fond: [N, N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...'],
    tresors: [[3, 8, 3, 3]] },

  // 20. GARDIEN
  { nom: 'Le Homard bien timbré', idee: 'C\'est lui qui décollait les timbres, pour sa collection ! Fouille ses deux grosses pinces, puis fais-le rire à coups de bonbons spéciaux.', couleurs: 5, coups: 23, buts: { boss: 20, treasures: true },
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      '_________',
      _, _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      '__ ___ __'],
    fond: ['JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, N, N, N],
    tresors: [[0, 0, 3, 3], [6, 0, 3, 3]] },
];
