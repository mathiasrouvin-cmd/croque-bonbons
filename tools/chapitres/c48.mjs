// Chapitre 48 « Plateau Amande » (941 à 960) : où est passé l'agneau Cacao ?
// Le jour de la transhumance, Cacao, l'agneau brun, file par le portail et laisse partout ses traces de chocolat. La bergère Aubépine
// le suit : la montée (1-4), les vieilles pierres et le verger (5-9), le cercle de menhirs où brille sa clochette (10),
// la fromagerie (11-14), le grand vent des planeurs (15-17), puis les retrouvailles, tout contre le Vieux Bélier (18-20).
// Chocolat = les traces de Cacao ; œufs = les nids d'alouettes, posés à même le sol ; prisons = la laine des brebis ; géants = menhirs et planeurs.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export default [
  // --- La montée ---
  { nom: 'Le portail est resté ouvert', idee: 'Cacao a filé entre les deux barrières en laissant ses traces : nettoie le passage un peu à chaque coup, puis démonte les côtés.', couleurs: 5, coups: 18, buts: { choco: true, crates: true },
    plan: [
      '         ',
      ' _______ ',
      _, _, _, _, _, _,
      '2__XXX__2',
      '22_XXX_22',
      '22XXXXX22'] },

  { nom: 'L\'alouette niche par terre', idee: 'Trois nids au ras de l\'herbe : celui du milieu est à découvert, ses surprises ouvriront les deux nids bordés de bois.', couleurs: 5, coups: 18, buts: { eggs: true, collect: { 3: 72 } },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      '___   ___',
      '2F2_F_2F2',
      '2F2FFF2F2'] },

  { nom: 'Le muret de pierres sèches', idee: 'Le chocolat sert de mortier entre les pierres : gratte un joint, et deux pierres se retrouvent à portée.', couleurs: 5, coups: 20, buts: { crates: true, choco: true },
    plan: [
      '         ',
      _, _, _, _, _, _, _,
      '22X222X22',
      'X222X222X',
      '22X222X22'] },

  { nom: 'La tonte des brebis', idee: 'Deux brebis en gros manteau de laine : tonds par le dos ou passe entre les deux, là où un seul alignement sert deux fois.', couleurs: 5, coups: 25, buts: { cages: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _, _,
      '_ _ _ _ _',
      '         '],
    sur: [N, N, N, N, '.KKK.KKK.', 'KKKK.KKKK', 'KKKK.KKKK', 'KKKK.KKKK', N, N, N] },

  // --- Les vieilles pierres et le verger ---
  { nom: 'Sous la table du dolmen', idee: 'Une grande dalle sur deux piliers, et des nids murés dessous : chaque alignement glissé dans la chambre use les pierres et le mur à la fois.', couleurs: 5, coups: 25, buts: { giants: true, eggs: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '__33333__',
      '__3FFF3__',
      '__FF3FF__'],
    geants: [[1, 4, 7, 2, 15], [1, 6, 1, 5, 14], [7, 6, 1, 5, 14]] },

  { nom: 'Des sabots dans l\'herbe', idee: 'Cacao a pataugé autour des nids sans rien casser : deux traces fourchues, des œufs au creux, et la boue garde la marque. Laquelle effacer d\'abord ?', couleurs: 5, coups: 18, buts: { choco: true, eggs: true, jelly: true },
    plan: [
      '         ',
      '  __ __  ',
      ' _______ ',
      _, _, _, _,
      'X__X_X__X',
      'XX_X_X_XX',
      'XFFX_XFFX',
      'XFFX_XFFX'],
    fond: [N, N, N, N, N, N, N, 'J..J.J..J', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ'] },

  // 7. DIFFICILE
  { nom: 'Au fond de l\'aven', idee: 'Un puits étroit, puis une grotte bouchée d\'éboulis : perce tout droit sous l\'ouverture, les surprises des nids feront les côtés.', couleurs: 5, coups: 22, buts: { eggs: true, crates: true },
    plan: [
      _, _, _, _,
      '  _____  ',
      '   ___   ',
      '  _____  ',
      _,
      '333222333',
      '3F32F23F3',
      'FF3FFF3FF'] },

  // 8. REPOS
  { nom: 'L\'amandier en fleurs', idee: 'Le plus vieil amandier du plateau a mis sa robe : cueille les fleurs roses, sans oublier les feuilles vertes.', couleurs: 5, coups: 17, buts: { collect: { 1: 72, 3: 68 } },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      '   ___   ',
      '   ___   ',
      '  _____  '] },

  { nom: 'L\'ombre du planeur', idee: 'Une grande ombre glisse sur le plateau et l\'air chaud emporte tout vers le haut : le fuselage est facile, garde des rayés pour le bout des ailes.', couleurs: 5, coups: 17, envers: true, buts: { jelly: true },
    plan: [
      '   ___   ',
      '  _____  ',
      '  _____  ',
      _, _, _,
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      '   ___   '],
    fond: [
      '....J....',
      '....J....',
      '..JJJJJ..',
      'JJJJJJJJJ',
      'JJJJJJJJJ',
      '...JJJ...',
      '....J....',
      '...JJJ...',
      '..JJJJJ..',
      N, N] },

  // 10. GRAND TABLEAU
  { nom: 'Le cercle de menhirs', idee: 'Huit pierres veillent en rond, et quelque chose tinte au centre : la clochette de Cacao ! Fouille le cœur, et bouscule les pierres au passage.', couleurs: 5, coups: 25, buts: { giants: true, treasures: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    geants: [[4, 0, 1, 2, 11], [2, 1, 1, 2, 10], [6, 1, 1, 2, 10], [0, 4, 1, 3, 12], [8, 4, 1, 3, 12], [2, 8, 1, 2, 10], [6, 8, 1, 2, 10], [4, 9, 1, 2, 11]],
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N],
    tresors: [[3, 4, 3, 3]] },

  // --- La fromagerie ---
  { nom: 'La cave aux tommes', idee: 'Les tommes mûrissent derrière la porte, entre deux escaliers, et Cacao a piétiné les deux trousseaux : sauve les clés avant que le chocolat ne monte.', couleurs: 5, coups: 22, buts: { keys: true, jelly: true, choco: true },
    plan: [
      _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      _, _,
      '___   ___',
      'XXX   XXX',
      '2X2   2X2',
      '2K2   2K2'],
    fond: [N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N, N, N] },

  { nom: 'La gaule et le panier', idee: 'Quatre fruits tombent du verger dans un panier au fond de bois : ouvre-le là où ils se posent, sans laisser remonter le chocolat des bords.', couleurs: 5, coups: 21, cerises: 4, buts: { cherries: 4, choco: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _, _,
      'XX_____XX',
      '222222222',
      ' 2222222 '] },

  // 13. DIFFICILE
  { nom: 'Versant soleil, versant ombre', idee: 'Au soleil les nids sous les pierres, à l\'ombre les traces qui gagnent : rien ne passe de l\'un à l\'autre, partage bien tes coups.', couleurs: 5, coups: 20, buts: { eggs: true, choco: true, crates: true },
    plan: [
      _, _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ XX__',
      '2222 XXX_',
      '2F2F XXXX',
      'F2F2 XXXX'] },

  // 14. REPOS
  { nom: 'La cloche à fromage', idee: 'Soulève la cloche, coupe-toi une belle part bien jaune et fais filer les rayés.', couleurs: 5, coups: 17, buts: { collect: { 2: 65 }, special: { r: 6 } },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '         '] },

  // --- Le grand vent ---
  { nom: 'Le vent rase le plateau', idee: 'Deux rafales contraires font rouler nids et cailloux sous un couvercle en or : perce une brèche tôt, et guette ce qui passe dessous.', couleurs: 5, coups: 18, buts: { eggs: true, crates: true },
    plan: [
      '         ',
      '___   ___',
      _, _, _, _, _, _,
      '333333333',
      'F2F2F2F2F',
      '2F2F2F2F2'],
    tapis: [[9, 1], [10, -1]] },

  { nom: 'Deux planeurs dans les nuages', idee: 'Tout s\'envole ! Les nuages au chocolat s\'étalent au plafond et gagnent les ailes : dégage le ciel avant de pousser les planeurs.', couleurs: 5, coups: 22, envers: true, buts: { choco: true, giants: true },
    plan: [
      'XXX___XXX',
      'XXXX_XXXX',
      '_XX___XX_',
      _, _, _, _, _, _,
      ' _______ ',
      '   ___   '],
    geants: [[0, 4, 5, 1, 14], [2, 5, 1, 2, 9], [4, 7, 5, 1, 14], [6, 8, 1, 2, 9]] },

  // 17. SUPER DIFFICILE
  { nom: 'Perdus dans le brouillard', idee: 'Un œil sur les traces qui montent des deux côtés, l\'autre sur les nids murés au centre : un coup par bord pour les contenir, tout le reste dans le mur.', couleurs: 5, coups: 22, buts: { choco: true, eggs: true, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      'X_33333_X',
      'X_33333_X',
      'XX33333XX',
      'XX3F3F3XX',
      'XX3FFF3XX'] },

  // 18. REPOS
  { nom: 'Pluie de pétales', idee: 'Le brouillard se lève et le vent secoue les amandiers : balaie les pétales, cinq petits tas tout légers.', couleurs: 5, coups: 17, buts: { jelly: true, collect: { 1: 55 } },
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      ' _______ ',
      '   ___   '],
    fond: [N, '..JJ.JJ..', '..JJ.JJ..', N, 'JJ.....JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N, '..JJ.JJ..', '..JJ.JJ..', N] },

  // --- Les retrouvailles ---
  { nom: 'Qui dort dans la paille ?', idee: 'Une boule brune, là, sous les traces de chocolat ! Écarte la paille en silence : Cacao est au milieu, deux copains sur les côtés.', couleurs: 5, coups: 23, buts: { treasures: true, choco: true },
    plan: [
      '         ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '___XXX___',
      '22XXXXX22',
      '22XXXXX22'],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'],
    tresors: [[3, 8, 3, 3], [0, 9, 2, 2], [7, 9, 2, 2]] },

  // 20. GARDIEN
  { nom: 'Le Vieux Bélier fait la tête', idee: 'Tout ce chemin, et Papi Bélier bougonnait tout seul là-haut ! Débarrasse ses cornes du bois et du chocolat, et déride-le à coups de bonbons spéciaux.', couleurs: 5, coups: 21, buts: { boss: 22, choco: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _,
      '2_______2',
      '2XX___XX2',
      '2X2   2X2',
      '22     22'] },
];
