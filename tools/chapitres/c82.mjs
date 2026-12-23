// Chapitre 82 « Ferme Chantilly » (1621 à 1640) : pas de rubans, pas de lait !
// Le matin de la fête du lait, les vaches les plus coquettes du pays croisent les pattes : plus une goutte tant que leurs réclamations ne seront pas
// exaucées. Duchesse, la meneuse, tend un cahier de vingt lignes au fermier Théodule, qui a jusqu'au soir. Des rubans, des laits parfumés, des tresses,
// des tricots (1-4), un bain moussant (5)… et voici les premières gouttes (6) ! L'écrémeuse (7), du vernis à sabots (8), les poules qui s'y mettent
// aussi (9), l'étable repeinte (10), une promenade en tracteur (11), la crème qui monte (12), le piquet de grève (13), une pause fouettée (14), les mouches
// (15), un défilé de mode (16), et le lait oublié sur le feu (17). On accroche les fanions (18), on monte la chantilly (19). Reste la ligne vingt, illisible,
// tachée de crème. Théodule finit par la déchiffrer : « Et que quelqu'un nous dise merci. » (20)
// Trésors = les coquetteries perdues dans la paille ; flacons = les bouteilles de lait parfumé (fraise, vanille, menthe, myrtille, grenadine).
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Le cahier de réclamations ---
  { nom: 'Pas de rubans, pas de lait', idee: 'Le cahier de Duchesse a quatre lignes bien écrites, et un ruban sous chacune : lis dans l\'ordre que tu veux, seule la dernière est cachée sous la reliure.', couleurs: 5, coups: 19, buts: { treasures: true },
    plan: [
      ' ______  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' 2222222 '],
    fond: [N, '.JJJJJJ..', N, N, '.JJJJJJJ.', N, N, '.JJJJJJJ.', N, N, '.JJJJJ...'],
    tresors: [[1, 1, 6, 1], [1, 4, 7, 1], [1, 7, 7, 1], [1, 10, 5, 1]] },

  { nom: 'Une bouteille à deux étages', idee: 'Fraise dessus, vanille dessous : le jaune ne sert à rien tant que tu n\'as pas ouvert un trou dans le rose.', couleurs: 5, coups: 19, buts: { vases: true },
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      _, _, _,
      _,
      'bbbbbbbbb',
      'ccccccccc',
      'ccccccccc'] },

  { nom: 'Deux tresses bien serrées', idee: 'Rose, bleu, rose, bleu : dans une tresse, la mèche d\'à côté n\'est jamais de la bonne couleur. Descends-les toutes les deux à la fois.', couleurs: 5, coups: 18, buts: { vases: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      'be_____eb',
      'eb_____be',
      'be     eb',
      'eb     be'] },

  { nom: 'Des aiguilles dans la botte de foin', idee: 'Quatre aiguilles à tricoter, longues et minces, deux debout et deux couchées : devine où passe la suite avant de creuser.', couleurs: 5, coups: 24, buts: { treasures: true, crates: true },
    plan: [
      V,
      ' _______ ',
      _, _, _, _,
      '___222___',
      '__22222__',
      '_2222222_',
      '_2222222_',
      '222222222'],
    fond: [N, N, N, N, N, N, '...jjj...', '..jjjjj..', '.jjjjjjj.', '.jjjjjjj.', 'jjjjjjjjj'],
    tresors: [[3, 6, 1, 4], [6, 7, 1, 3], [4, 8, 2, 1], [1, 10, 6, 1]] },

  { nom: 'Le savon a glissé dans la baignoire', idee: 'Bain moussant pour tout le monde ! Les flacons sont alignés sur les deux rebords, le savon et l\'éponge ont coulé jusqu\'au bois : verser ou plonger d\'abord ?', couleurs: 5, coups: 22, buts: { vases: true, treasures: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      'aa_____dd',
      'aa_____dd',
      'aa_____dd',
      ' 3333333 ',
      ' 33   33 '],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N],
    tresors: [[2, 7, 3, 2], [5, 8, 2, 2]] },

  // --- La traite ---
  { nom: 'Les quatre premières gouttes', idee: 'Le bain leur a plu : quatre gouttes de lait tombent enfin ! Les seaux ont encore leur couvercle, ouvre ceux qui sont juste dessous.', couleurs: 5, coups: 23, cerises: 4, buts: { cherries: 4 },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '11 222 11',
      '22 222 22'] },

  // 7. DIFFICILE
  { nom: 'L\'écrémeuse à deux becs', idee: 'Un bec pour la crème, un bec pour le lait, et rien ne passe de l\'un à l\'autre sous l\'entonnoir : ne remplis pas un côté en oubliant l\'autre.', couleurs: 5, coups: 24, buts: { vases: true, crates: true },
    plan: [
      _, _, _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '2cc2 2ee2',
      '2cc2 2ee2',
      '2222 2222'] },

  // 8. REPOS
  { nom: 'Vernis à sabots', idee: 'Deux sabots avant, deux sabots arrière, et on hésite : rouge baiser ou rose bonbon ? Les deux, mets les deux.', couleurs: 5, coups: 19, buts: { collect: { 0: 58, 1: 58 } },
    plan: [
      V,
      '_        ',
      '_______  ',
      _, _, _, _,
      '_________',
      '___   ___',
      '___   ___',
      '___   ___'] },

  { nom: 'Les poules signent aussi', idee: 'Solidarité dans le poulailler : trois perchoirs, des œufs bien gardés et les boucles d\'oreilles de ces dames sous la paille du bas.', couleurs: 5, coups: 19, buts: { eggs: true, treasures: true },
    plan: [
      '___      ',
      '_____    ',
      '_______  ',
      _, _, _, _,
      '3_______3',
      '33_____33',
      'FF3___3FF',
      'FFF3_3FFF'],
    fond: [N, N, N, N, N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ'],
    tresors: [[0, 9, 2, 2], [7, 9, 2, 2]] },

  // 10. LE GRAND TABLEAU
  { nom: 'La plus belle étable du monde', idee: 'Un miroir au grenier, trois stalles repeintes, une cloche d\'or au milieu : commence en bas, car tout ce que tu casses là-haut retombe dans les stalles.', couleurs: 5, coups: 22, buts: { treasures: true, vases: true },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      '__ ___ __',
      'bb ___ ee',
      'bb ___ ee',
      'bb ___ ee'],
    fond: [N, '...JJJ...', '...JJJ...', N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...'],
    tresors: [[3, 1, 3, 2], [3, 8, 3, 3]] },

  // --- Théodule s'accroche ---
  { nom: 'Le tracteur fait taxi', idee: 'Une petite roue devant, une énorme derrière, et de la boue jusqu\'aux essieux : débloque la petite, ou frotte autour de la grosse ?', couleurs: 5, coups: 21, buts: { giants: true, jelly: true },
    plan: [
      '      ___',
      '      ___',
      _, _, _, _, _, _, _, _, _],
    geants: [[5, 5, 4, 4, 15], [0, 7, 2, 2, 12]],
    fond: [N, N, N, N, N, N, N, '..JJJ....', '..JJJ....', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  { nom: 'La crème monte toute seule', idee: 'Au repos, la crème remonte à la surface, et tout le reste avec : seul le jaune ouvre la crème, et deux longues cuillères sont restées collées aux bords.', couleurs: 5, coups: 22, envers: true, buts: { vases: true, treasures: true },
    plan: [
      ' ccccccc ',
      'ccccccccc',
      '33_____33',
      '33_____33',
      _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    fond: [N, N, 'JJ.....JJ', 'jj.....jj', 'jj.....jj', N, N, N, N, N, N],
    tresors: [[0, 2, 2, 3], [7, 2, 2, 3]] },

  // 13. DIFFICILE
  { nom: 'Le piquet de grève', idee: 'Elles tiennent la laiterie, bouteilles au pied de la grande porte, et ont pendu les clés de chaque côté : ouvre d\'abord, sers ensuite, et garde des coups pour la fin.', couleurs: 5, coups: 22, buts: { keys: true, vases: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      '33GGGGG33',
      '3KbbdbbK3',
      'K3bdddb3K'] },

  // 14. REPOS
  { nom: 'Fouettez, fouettez encore', idee: 'Une pause pour les bras ? Non, pour le fouet : des hélices qui tournent, des gros paquets qui moussent, et un nuage de crème.', couleurs: 5, coups: 20, buts: { special: { f: 6, w: 4 } },
    plan: [
      V,
      '   ___   ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '    _    '] },

  { nom: 'Un chasse-mouches chacune', idee: 'Les mouches adorent la menthe et la myrtille : attrape celles du milieu avant de servir, sinon elles reviennent se poser juste où tu joues.', couleurs: 5, coups: 19, buts: { flies: true, vases: true },
    plan: [
      ' __   __ ',
      _, _, _, _, _, _,
      '___   ___',
      'dd_   _ee',
      'dd_   _ee',
      'dd_   _ee'],
    sur: [N, 'b..b.b..b', N, '.b.b.b.b.', N, 'b..b.b..b', N, N, N, N, N] },

  { nom: 'Défilé sur le tapis rouge', idee: 'Le podium avance d\'un pas à chaque coup, avec ses mannequins encore tout emmitouflés ; les bijoux tombés dessous, eux, ne bougent pas.', couleurs: 5, coups: 18, buts: { cages: true, treasures: true },
    plan: [
      V,
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '333333333',
      ' 3333333 '],
    sur: [N, N, N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', N, N],
    fond: [N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N],
    tresors: [[0, 7, 2, 3], [3, 7, 3, 3], [7, 7, 2, 3]],
    tapis: [[7, 1], [8, -1]] },

  // 17. SUPER DIFFICILE
  { nom: 'Le lait sur le feu', idee: 'On l\'avait oublié ! Six casseroles vont déborder : éteins les plus basses, puis attaque les bouteilles sous leurs couvercles en or.', couleurs: 5, coups: 21, meche: 8, buts: { timers: true, vases: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '333___333',
      'aa3___3ee',
      'aa3___3ee',
      'aa3   3ee'],
    sur: [N, N, '..t...t..', N, 't.......t', N, '...t.t...', N, N, N, N] },

  // --- La fête du lait ---
  // 18. REPOS
  { nom: 'Les fanions de la fête', idee: 'Deux grands fanions sur une corde, du jaune et du bleu : le soir tombe, il ne manque plus que les vedettes.', couleurs: 5, coups: 20, buts: { collect: { 2: 56, 4: 56 } },
    plan: [
      V,
      _, _, _, _, _,
      '____ ____',
      '____ ____',
      ' __   __ ',
      ' __   __ ',
      V] },

  { nom: 'La plus haute chantilly du canton', idee: 'Trois étages de crème, un sirop sur chaque marche, et trois pampilles de Duchesse cachées dans la génoise : casse le gâteau par le socle ou par les marches ?', couleurs: 5, coups: 25, buts: { treasures: true, vases: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      'bb_____bb',
      'bb_222_bb',
      'ee_222_ee',
      'ee22222ee',
      '  22222  '],
    fond: [N, N, N, N, N, N, N, N, '...JJJ...', '..jjjjj..', '..JJJJJ..'],
    tresors: [[3, 8, 3, 1], [2, 9, 2, 2], [5, 9, 2, 2]] },

  // 20. GARDIEN
  { nom: 'La ligne vingt, tachée de crème', idee: '« Et que quelqu\'un nous dise merci. » C\'était tout ! Vide les dernières bouteilles, et dis merci à Duchesse en grand, à coups de bonbons spéciaux.', couleurs: 5, coups: 23, buts: { boss: 22, vases: true },
    plan: [
      '_       _',
      '__     __',
      _, _, _,
      ' _______ ',
      ' _______ ',
      _,
      'c__   __c',
      'cc_   _cc',
      'ccc   ccc'] },
];
