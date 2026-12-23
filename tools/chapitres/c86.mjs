// Chapitre 86 « Mangrove Tamarin » (1701 à 1720) : la remplaçante et l'élève en trop.
// Dans la mangrove, l'école est une pirogue. Ce matin la maîtresse, une vieille loutre, n'a plus de voix, et c'est Filoména qui la remplace : un tamarin
// haut comme un crayon, avec de grandes moustaches blanches et un trac terrible. Sa classe : les lucioles, qui bavardent en clignotant, et Arpège, un crabe
// violoniste qui lève toujours la pince et n'a jamais la réponse. L'emploi du temps suit la marée : leçons au sec quand elle est basse ; quand elle monte, tout
// flotte au plafond. Seulement, aujourd'hui, la marée monte à n'importe quelle heure ! L'appel (1), les cartables et les mangues qui s'envolent (2-3), Arpège (4),
// la lampe et les racines (5-6), la pirogue retournée (7), la récré (8), l'écriture (9), le grand palétuvier (10), la géographie et la musique (11-12), la vase
// au plafond (13), le dessin (14), la sieste (15), un lamantin qui passe (16), le tableau (17), les mangues (18). Le soir, Filoména recompte ses élèves : il y en a
// un de trop. C'est la Lune ! Elle se penchait pour lire par-dessus les épaules, et la mer montait avec elle. Les lucioles lui écrivent son premier mot (19),
// et, pour la première fois, ce n'est pas Arpège qui lève la main (20).
// À l'envers = la marée haute, tout remonte ; abeilles = les lucioles ; géants = la grosse pince, les lamantins ; chocolat = la vase ; flacons = l'encre.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Le matin : premier jour de classe ---
  { nom: 'Qui n\'est pas là lève la main', idee: 'Filoména fait l\'appel sous le tableau, et les lucioles répondent toutes en même temps en changeant de place : attrape-les une par une, du bas vers le tableau.', couleurs: 5, coups: 17, buts: { flies: true, collect: { 2: 70 } },
    plan: [
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '   ___   ',
      '   ___   ',
      _, _, _,
      ' _______ ',
      '  _____  '],
    sur: ['.b..b..b.', N, '.b..b..b.', N, N, N, 'b..b.b..b', N, 'b..b.b..b', N, '...b.b...'] },

  { nom: 'Les cartables sont au plafond', idee: 'La marée entre sans frapper, et ici tout ce qui flotte monte ! Trois cartables se coincent sous le toit : ouvre-les par en dessous, ou glisse un rayé debout entre deux.', couleurs: 5, coups: 22, envers: true, buts: { crates: true, collect: { 4: 55 } },
    plan: [
      '22_222_22',
      '22_222_22',
      '33_333_33',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  '] },

  { nom: 'Le goûter prend l\'ascenseur', idee: 'Cinq cerises entrent par en bas et sortent par le toit : débouche d\'abord leurs colonnes, sinon elles resteront collées sous les caisses.', couleurs: 5, coups: 21, envers: true, cerises: 5, buts: { cherries: 5, crates: true },
    plan: [
      '222      ',
      '222222   ',
      '111111111',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  '] },

  { nom: 'Arpège lève toujours la pince', idee: 'Une pince énorme, une toute petite, et jamais la bonne réponse : fais-les baisser toutes les deux, puis passe sous sa carapace dorée.', couleurs: 5, coups: 26, buts: { giants: true, crates: true },
    plan: [
      '_____    ',
      '______ __',
      _, _, _, _,
      _,
      '__33333__',
      '_2222222_',
      '_2222222_',
      '2 2 2 2 2'],
    geants: [[0, 1, 4, 3, 12], [7, 2, 2, 2, 8]] },

  { nom: 'Trois lampes sous la surface', idee: 'La mer remonte, et des lucioles ont gardé leur place dans les lampes du plafond : ouvre les abat-jour un par un, quand tu es prête à les suivre.', couleurs: 5, coups: 22, envers: true, buts: { flies: true, crates: true },
    plan: [
      '3__3_3__3',
      '333_3_333',
      _, _, _, _, _, _,
      '___ _ ___',
      ' __ _ __ ',
      '  _ _ _  '],
    sur: ['.bb.b.bb.', N, N, N, '.b.....b.', N, '..b...b..', N, N, N, N] },

  { nom: 'Cache-cache entre les racines', idee: 'Marée basse, les racines font des échasses et les lucioles comptent jusqu\'à vingt : la vase colle au bout de chaque racine, garde un rayé debout pour descendre.', couleurs: 5, coups: 18, buts: { flies: true, jelly: true },
    plan: [
      '    _    ',
      '  _____  ',
      _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__  _  __',
      '__  _  __'],
    sur: [N, N, 'b...b...b', N, '..b...b..', N, '.b..b..b.', N, 'b..b.b..b', N, N],
    fond: [N, N, N, N, N, N, N, N, N, 'jj..j..jj', 'jj..j..jj'] },

  // 7. DIFFICILE
  { nom: 'La pirogue s\'est retournée', idee: 'Pas de panique, il reste une poche d\'air sous la coque ! Entre par en dessous, sèche les bancs à l\'abri, puis croque la coque par l\'intérieur.', couleurs: 5, coups: 24, envers: true, buts: { crates: true, jelly: true },
    plan: [
      '  33333  ',
      ' 3333333 ',
      '333___333',
      '33_____33',
      '3_______3',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    fond: [N, N, '...JJJ...', '..JJJJJ..', '.JJJJJJJ.', N, N, N, N, N, N] },

  // 8. REPOS
  { nom: 'La récré dans les lianes', idee: 'Dix minutes pour se balancer d\'une liane à l\'autre : des rayés pour s\'élancer, des hélices pour lâcher les mains.', couleurs: 5, coups: 20, buts: { special: { r: 7, f: 6 } },
    plan: [
      _, _, _,
      '__ ___ __',
      '__ ___ __',
      _, _,
      ' _______ ',
      '___   ___',
      '___   ___',
      V] },

  { nom: 'La plume plonge, l\'encre aussi', idee: 'Un seul encrier pour toute la classe, bleu dessus et rose dessous : perce le bouchon, descends d\'une couleur, et les lucioles éclairent la page.', couleurs: 5, coups: 18, buts: { vases: true, flies: true },
    plan: [
      '      ___',
      '    _____',
      _, _, _, _, _,
      '___333___',
      '__eeeee__',
      '_eeeeeee_',
      '_bbbbbbb_'],
    sur: [N, N, 'b..b.b..b', N, '.b.b.b.b.', N, 'b..b.b..b', N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le palétuvier et son reflet', idee: 'Un arbre au-dessus de l\'eau, le même au-dessous : attrape les lucioles dans le feuillage, ou nettoie d\'abord le reflet ? L\'eau glisse entre les deux, et des caisses dorées brouillent le fond.', couleurs: 5, coups: 24, buts: { flies: true, jelly: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '   ___   ',
      _,
      '   ___   ',
      _,
      '33_____33',
      ' 33___33 ',
      '  33333  '],
    sur: ['...b.b...', '..b...b..', '.b..b..b.', 'b..b.b..b', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, '...JJJ...', 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..', '...JJJ...'],
    tapis: [[5, 1]] },

  // --- L'après-midi : la marée n'a plus d'heure ---
  { nom: 'Les clés flottent, le coffre non', idee: 'Leçon de géographie, mais le coffre aux cartes est resté au fond et ses clés sont montées au plafond : cherche en haut, puis redescends fouiller.', couleurs: 5, coups: 21, envers: true, buts: { keys: true, treasures: true },
    plan: [
      'K33 3 33K',
      '333 K 333',
      '333 3 333',
      _, _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      '  GGGGG  '],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'],
    tresors: [[2, 7, 3, 2], [5, 7, 2, 2], [3, 9, 3, 2]] },

  { nom: 'Le petit violon du crabe', idee: 'Enfin une matière où Arpège est premier ! Fais couler le vernis du manche jusqu\'au ventre du violon, et dégage les chevilles qui le bloquent en bas.', couleurs: 5, coups: 22, buts: { jam: 62, crates: true },
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      _, _,
      '22_____22',
      '333___333',
      ' 33_3_33 '],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'De la vase plein les poutres', idee: 'Encore la marée ! La vase s\'accroche au plafond et redescend vers toi : un coup au moins dans chaque coin, elle grandit du côté qu\'on oublie.', couleurs: 5, coups: 22, envers: true, buts: { choco: true, crates: true },
    plan: [
      '2X2   2X2',
      'X2X   X2X',
      '2X22_22X2',
      'XXX2_2XXX',
      '_X__X__X_',
      _, _, _, _,
      ' __   __ ',
      ' __   __ '] },

  // 14. REPOS
  { nom: 'Dessine-moi un poisson', idee: 'Du vert pour les écailles, du rouge pour les nageoires, et tant pis si on dépasse : c\'est de l\'art.', couleurs: 5, coups: 19, buts: { collect: { 0: 57, 3: 57 } },
    plan: [
      V,
      '   ___   ',
      '  ____  _',
      ' ______ _',
      _, _, _,
      ' ______ _',
      '  ____  _',
      '   ___   ',
      V] },

  { nom: 'La sieste sous la moustiquaire', idee: 'Tout le monde au lit, et les lucioles clignotent encore sous la toile : soulève-la par le bas, ou coupe la pointe pour la faire glisser ?', couleurs: 5, coups: 19, buts: { cages: true, flies: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _,
      '___   ___',
      '___   ___'],
    sur: [N, '....K....', '...KKK...', '..KKbKK..', '.KKb.bKK.', 'KKb.b.bKK', 'KK.b.b.KK', 'KK.....KK', 'KK.....KK', N, N] },

  { nom: 'Un lamantin passe dans la classe', idee: 'La marée est si haute que maman lamantin traverse l\'école avec son petit, sans s\'essuyer les nageoires : pousse-les doucement, puis lave leur passage.', couleurs: 5, coups: 25, envers: true, buts: { giants: true, jelly: true },
    plan: [
      '_____    ',
      '_______  ',
      _, _, _, _, _, _, _,
      '  _______',
      '    _____'],
    fond: [N, N, 'JJJJJJ...', 'JJJJJJ...', 'JJJJJJ...', N, '.....JJJJ', '.....JJJJ', N, N, N],
    geants: [[0, 2, 6, 3, 15], [5, 6, 4, 2, 13]] },

  // 17. SUPER DIFFICILE
  { nom: 'Le tableau noir a pris l\'eau', idee: 'Quelqu\'un lisait par-dessus l\'épaule, et la mer est montée d\'un coup ! Les clés du tableau sont sous l\'or du plafond, les lucioles éclairent : ouvre, puis efface tout.', couleurs: 5, coups: 24, envers: true, buts: { keys: true, jelly: true, flies: true, crates: true },
    plan: [
      'K33___33K',
      '333___333',
      '33_____33',
      _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      _, _,
      '  _____  '],
    sur: [N, N, N, 'b..b.b..b', N, N, N, N, '.b..b..b.', N, N],
    fond: [N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N] },

  // --- Le soir : une élève de trop ---
  // 18. REPOS
  { nom: 'Une mangue chacun, il en manque une', idee: 'Filoména recompte : cinq mangues, et pourtant six élèves. Fais-les descendre de l\'arbre, on verra bien qui n\'en a pas eu.', couleurs: 5, coups: 21, cerises: 5, buts: { cherries: 5, collect: { 2: 55 } },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      V] },

  { nom: 'Quatre lettres dans la nuit', idee: 'L, U, N, E : l\'élève en trop n\'avait jamais lu son nom ! Les lucioles se posent, une lettre par coin : finis bien chacune avant de passer à la suivante.', couleurs: 5, coups: 24, buts: { jelly: true, flies: true },
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____'],
    sur: ['..b....b.', N, '.b....b..', N, N, 'b..b.b..b', N, '.b....b..', N, '..b....b.', N],
    fond: ['J....J..J', 'J....J..J', 'J....J..J', 'J....J..J', 'JJJJ.JJJJ', N, 'j..j.jjjj', 'jj.j.j...', 'j.jj.jjj.', 'j..j.j...', 'j..j.jjjj'] },

  // 20. GARDIENNE
  { nom: 'La Lune lève la main', idee: 'Elle s\'est penchée toute la journée pour apprendre à lire, et la mer la suivait ! Souffle-lui le mot à coups de bonbons spéciaux : elle le lira tout haut, puis elle remontera, et la marée redescendra.', couleurs: 5, coups: 22, envers: true, buts: { boss: 24, flies: true, crates: true },
    plan: [
      '  33333  ',
      ' 3333333 ',
      '333___333',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, 'b..b.b..b', N, '.b..b..b.', N, 'b.......b', N, N, N] },
];
