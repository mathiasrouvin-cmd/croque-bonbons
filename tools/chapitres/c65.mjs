// Chapitre 65 « Carnaval Confetti » (1281 à 1300) : qui sera la reine ?
// Les amis de tout le voyage sont venus défiler. À minuit, le Roi Carnaval doit nommer la reine, puis le grand bouquet s'allumera et la fête sera finie.
// Mais une étincelle s'est échappée : elle court de char en char et allume toutes les mèches trop tôt ! On la poursuit à travers le cortège :
// on peint les chars et la collerette de la grosse tête (1-3), la bataille de confettis et la fanfare (4-5), Arlequin (6), le char coincé (7), les clowns (8),
// les oranges (9), la roue du paon (10), les amis masqués (11), les œufs à confettis (12), le char qui fond (13), les bugnes (14), les serpentins (15),
// les balcons (16), la réserve de l'artificier (17), les plumes (18), le bouquet (19). L'étincelle était au Roi : il voulait que la fête dure toujours,
// alors il s'est assis sur les dernières fusées. Quant à la reine, il la connaît depuis le premier char : c'est la joueuse (20).
// Flacons = la peinture des chars et des costumes ; pétards = les mèches allumées par l'étincelle ; confiture = les confettis ; cerises = les oranges qu'on lance.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export default [
  // --- Le cortège se prépare ---
  { nom: 'Un char encore tout blanc', idee: 'Le cortège part dans une heure et le premier char n\'est pas peint : rouge devant, bleu derrière, et du jaune plein la remorque.', couleurs: 5, coups: 17, buts: { vases: true },
    plan: [
      '    _    ',
      '    __   ',
      '    ___  ',
      ' _______ ',
      _, _, _, _,
      'aa_ccc_ee',
      'aa_ccc_ee',
      ' a     e '] },

  { nom: 'L\'étincelle s\'est échappée', idee: 'Zzzip ! Elle a couru en zigzag et allumé neuf mèches d\'un coup : souffle d\'abord les coins, les pointes du milieu s\'éteignent par paires.', couleurs: 5, coups: 17, meche: 9, buts: { timers: true, collect: { 2: 74 } },
    plan: [
      '      __ ',
      '     __  ',
      '    __   ',
      _, _, _, _, _, _,
      ' _______ ',
      ' _______ '],
    sur: [N, N, N, N, 't...t...t', '.t.t.t.t.', '..t...t..', N, N, N, N] },

  { nom: 'La collerette de la grosse tête', idee: 'Une tête en carton haute comme une maison, posée sur une collerette rose et verte : bouscule-la par les joues, ou découds la collerette d\'abord ?', couleurs: 5, coups: 21, buts: { giants: true, vases: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      'bb_ddd_bb',
      'bbbdddbbb'],
    geants: [[3, 2, 3, 5, 14]] },

  { nom: 'Bataille de confettis !', idee: 'Deux camps, deux tas de confettis, une barricade dorée au milieu : fais descendre les deux nuages, ils doivent se rejoindre derrière les planches.', couleurs: 5, coups: 23, buts: { jam: 78, crates: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _,
      '____3____',
      '___333___',
      '__33333__',
      '_3333333_'],
    fond: ['cc.....cc', 'ccc...ccc', N, N, N, N, N, N, N, N, N] },

  // --- En route ! ---
  { nom: 'La fanfare marche au pas', idee: 'Un rang part à droite, l\'autre à gauche, une mèche sur chaque chapeau : crève vite la grosse caisse, quelqu\'un a renversé de la gelée dessous, et rhabille les musiciens du fond en rouge et bleu.', couleurs: 5, coups: 19, meche: 9, buts: { timers: true, jelly: true, vases: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _,
      'aa_   _ee',
      'aaa   eee',
      'aaa   eee'],
    sur: [N, N, 't..t..t..', N, N, N, N, '..t..t..t', N, N, N],
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N],
    geants: [[2, 3, 5, 4, 15]],
    tapis: [[2, 1], [7, -1]] },

  { nom: 'Arlequin a perdu ses losanges', idee: 'Quatre losanges de gelée à repasser et trois pointes à recoudre, chacune de sa couleur : un losange lavé au-dessus de la bonne pointe, c\'est deux points de couture.', couleurs: 5, coups: 20, buts: { jelly: true, vases: true },
    plan: [
      ' __   __ ',
      _, _, _, _, _, _,
      '_a__c__e_',
      'aaaccceee',
      'aaaccceee',
      'aaaccceee'],
    fond: [N, '..J...J..', '.JJJ.JJJ.', '..J...J..', '..J...J..', '.JJJ.JJJ.', '..J...J..', N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Le char coincé sous l\'arche', idee: 'Trop haut d\'un chapeau ! Le char bouche toute la rue et les mèches brûlent dessus : sauve le toit, pousse le char, et la peinture du trottoir sera enfin à portée.', couleurs: 5, coups: 18, meche: 13, buts: { timers: true, giants: true, vases: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      '33eeeee33',
      '33eeeee33'],
    sur: [N, N, '..t.t.t..', N, N, 't.......t', N, 't.......t', N, N, N],
    geants: [[2, 4, 5, 4, 15]] },

  // 8. REPOS
  { nom: 'Pouêt ! fait le nez rouge', idee: 'Un clown attend qu\'on le maquille : appuie sur son nez, et mets-lui du rouge partout.', couleurs: 5, coups: 19, buts: { collect: { 0: 66 }, giants: true },
    plan: [
      '__     __',
      _,
      _,
      '__ ___ __',
      '__ ___ __',
      _, _,
      _,
      ' _______ ',
      ' _______ ',
      '   ___   '],
    geants: [[3, 5, 3, 2, 8]] },

  { nom: 'Attrapez les oranges !', idee: 'Au carnaval, on lance des oranges porte-bonheur : une montagne de paniers bleus et roses barre le milieu, alors fais-les rouler vers les bords, ou perce tout droit.', couleurs: 5, coups: 21, cerises: 5, buts: { cherries: 5, vases: true },
    plan: [
      '_ _ _ _ _',
      _, _, _, _, _, _,
      '___bbb___',
      '__ebbbe__',
      '_eebbbee_',
      '_eebbbee_'] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le paon fait la roue', idee: 'Le plus beau char du défilé déploie ses plumes rouges et or, une mèche au bout de chaque aigrette : éteins les aigrettes, effeuille la roue, puis salue l\'oiseau.', couleurs: 5, coups: 25, meche: 10, buts: { timers: true, vases: true, giants: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '__aaaaa__',
      '_aacccaa_',
      '_ac___ca_',
      '_ac___ca_',
      '_ac___ca_',
      '_ac___ca_'],
    sur: [N, '..t...t..', N, 't...t...t', N, N, N, N, N, N, N],
    geants: [[3, 7, 3, 4, 10]] },

  // --- La nuit tombe ---
  { nom: 'Beau masque, qui es-tu ?', idee: 'Un renard, un panda et un petit génie ont suivi le cortège jusqu\'ici : soulève les trois masques, celui du menton est le mieux attaché.', couleurs: 5, coups: 24, buts: { treasures: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _,
      '222___222',
      '222___222',
      '   333   ',
      '   333   '],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', '...JJJ...', '...JJJ...'],
    tresors: [[0, 7, 3, 2], [6, 7, 3, 2], [3, 9, 3, 2]] },

  { nom: 'Des œufs pleins de confettis', idee: 'On les casse sur la tête des copains ! Mais l\'étincelle est passée par les paniers : éteins les mèches, puis force les paniers dorés, par le couvercle ou par l\'allée du milieu.', couleurs: 5, coups: 18, meche: 9, buts: { timers: true, eggs: true, crates: true },
    plan: [
      '___   ___',
      _, _, _, _, _, _,
      '333___333',
      'FF3___3FF',
      'FFF3_3FFF',
      'FFF3_3FFF'],
    sur: [N, 't.......t', N, '..t...t..', N, '.t..t..t.', N, N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'Le char en chocolat fond', idee: 'Quelle idée, un char en chocolat à côté des fusées ! Il fond des deux côtés vers les pots de peinture : tiens une coulée, éteins l\'autre bord, puis change.', couleurs: 5, coups: 20, meche: 10, buts: { choco: true, timers: true, vases: true },
    plan: [
      '_   _   _',
      '__ ___ __',
      _, _, _, _, _,
      'X__ccc__X',
      'X3ccccc3X',
      '3XcccccX3',
      'X3ccccc3X'],
    sur: [N, '.t.....t.', N, '...t.t...', N, '.t.....t.', N, N, N, N, N] },

  // 14. REPOS
  { nom: 'Bugnes et sucre glace', idee: 'Une bugne, c\'est un losange, une fente, et on passe la pointe dedans : du jaune pour la pâte, du rose pour les doigts.', couleurs: 5, coups: 23, buts: { collect: { 2: 46, 1: 46 } },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      '____ ____',
      '____ ____',
      '____ ____',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '    _    '] },

  { nom: 'Emmêlés dans les serpentins', idee: 'Deux longs serpentins se croisent en travers de la rue : coupe-les au nœud du milieu, ou délivre un bras entier pour atteindre les pots ?', couleurs: 5, coups: 23, buts: { cages: true, vases: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _,
      'dddbbbddd',
      'dddbbbddd'],
    sur: [N, N, 'KK.....KK', '.KK...KK.', '..KK.KK..', '...KKK...', '..KK.KK..', '.KK...KK.', 'KK.....KK', N, N] },

  { nom: 'D\'un balcon à l\'autre', idee: 'Quatre balcons, une seule poignée de confettis au milieu de la rue, et l\'étincelle qui grimpe : remplis chaque balcon en allant y souffler sa mèche.', couleurs: 5, coups: 22, meche: 10, buts: { jam: 66, timers: true },
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___'],
    sur: [N, '.t.....t.', N, N, 't.......t', N, N, N, '.t.....t.', N, N],
    fond: [N, N, N, N, N, '...ccc...', N, N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'La réserve de l\'artificier', idee: 'L\'étincelle est entrée là où il ne fallait surtout pas ! Les mèches du milieu d\'abord ; puis les clés, au fond des caisses d\'or, ouvriront les deux greniers.', couleurs: 5, coups: 23, meche: 10, buts: { timers: true, keys: true, vases: true, crates: true },
    plan: [
      'GG_____GG',
      'GGG___GGG',
      'GGG___GGG',
      _, _, _, _, _,
      '33_aca_33',
      '3K3aca3K3',
      'K33aca33K'],
    sur: [N, N, '...t.t...', N, '.t.....t.', N, '..t...t..', N, N, N, N] },

  // --- Minuit approche ---
  // 18. REPOS
  { nom: 'La samba des plumes', idee: 'Cinq grandes plumes sur une seule tête, et ça danse : des rayés qui filent, des hélices qui tournent, et personne ne regarde l\'heure.', couleurs: 5, coups: 19, buts: { special: { r: 9, f: 4 } },
    plan: [
      '_  ___  _',
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   '] },

  { nom: 'Le bouquet de toutes les couleurs', idee: 'Il est parti tout seul ! Les fusées montent en éventail et toutes les couleurs du voyage éclatent dans le ciel : arrête les mèches, puis cueille le bouquet, un pétale après l\'autre.', couleurs: 5, coups: 23, envers: true, meche: 9, buts: { timers: true, vases: true },
    plan: [
      'aabcdcbee',
      'aabcdcbee',
      'aabcdcbee',
      '_ab_d_be_',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, N, N, 't.......t', '.t.....t.', '..t...t..', '...t.t...', '....t....', N, N] },

  // 20. GARDIEN
  { nom: 'Le Roi Carnaval et sa reine', idee: 'L\'étincelle, c\'était la sienne ! Il s\'est assis sur les dernières fusées pour que la fête ne finisse jamais. Éteins sa couronne, découds sa cape, fais-le rire aux éclats… Et la reine du carnaval ? Il l\'a reconnue dès le premier char : c\'est toi !', couleurs: 5, coups: 21, meche: 10, buts: { boss: 24, timers: true, vases: true },
    plan: [
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _, _, _, _,
      'aa_____aa',
      'aa_ccc_aa',
      'aa_ccc_aa'],
    sur: [N, 't.t.t.t.t', N, N, N, N, N, N, N, N, N] },
];
