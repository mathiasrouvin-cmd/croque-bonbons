// Chapitre 58 « Jungle Kiwi » (1141 à 1160) : qui chante la nuit ?
// Les œufs de Tico le toucan refusent d'éclore : ils attendent la berceuse qu'on entend chaque nuit dans la jungle, et qui s'arrête dès qu'on approche.
// Les abeilles connaissent l'air et le bourdonnent sans vouloir dire de qui il est. Tico mène l'enquête : la nuit et les nids (1-4), les témoins,
// tous très lents ou très endormis (5-9), Tico lui-même (10), la rivière (11-12), la pyramide oubliée (13-17), le petit déjeuner (18),
// et le concert (19), où la chanteuse, une panthère affreusement timide, sort enfin de l'ombre (20).
// Prisons = les lianes ; géants = les ruches et les endormis ; œufs à deux coups = la couvée de Tico ; chocolat = la gadoue.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- La nuit, les nids ---
  { nom: 'La double croche de minuit', idee: 'Une berceuse flotte dans le noir et les abeilles la bourdonnent : attrape-les dans les deux queues de la note, elles n\'ont presque pas de place pour fuir.', couleurs: 5, coups: 23, buts: { flies: true, collect: { 2: 48 } },
    plan: [
      '  _______',
      '  _______',
      '  _______',
      '  _______',
      '  __   __',
      '  __   __',
      '  __   __',
      '____ ____',
      '____ ____',
      '____ ____',
      ' __   __ '],
    sur: [N, '...b...b.', N, '....b.b..', '..b....b.', '...b....b', N, '.b....b..', N, '..b....b.', N] },

  { nom: 'Des œufs qui boudent', idee: 'La couvée de Tico refuse d\'éclore sans sa berceuse : deux petits nids sur les bords, un grand au milieu, tous coiffés de brindilles, et du vert à cueillir pour les amadouer.', couleurs: 5, coups: 16, buts: { eggs: true, collect: { 3: 80 } },
    plan: [
      V,
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '22_222_22',
      'FF_FFF_FF',
      'FF_FFF_FF',
      '   FFF   '] },

  { nom: 'Le grand rideau de lianes', idee: 'Quatre lianes pendent d\'un bout à l\'autre de la clairière : un alignement couché n\'en coupe qu\'un brin, un rayé debout coupe tout.', couleurs: 5, coups: 16, buts: { cages: true },
    plan: [
      '__ ___ __',
      _, _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: ['.K.....K.', '.K.K.K.K.', '.K.K.K.K.', '.K.K.K.K.', '.K.K.K.K.', '.K.K.K.K.', '.K.K.K.K.', '.K.....K.', '.K.....K.', N, N] },

  { nom: 'Un nid à chaque étage', idee: 'La forêt a trois étages et une branche à chacun : les nids du haut s\'atteignent tout de suite, celui du sol demande de descendre le tronc.', couleurs: 5, coups: 17, buts: { eggs: true, crates: true },
    plan: [
      '  _____  ',
      _, _, _,
      'FF_____FF',
      '33_____33',
      '  _____  ',
      '  F___F  ',
      '  3___3  ',
      '   FFF   ',
      '   333   '] },

  // --- Les témoins ---
  { nom: 'Ne secouez pas les ruches', idee: 'Deux ruches se balancent au bout de leur corde, et tout le voisinage est dehors : sers-toi de l\'allée du milieu pour toucher les deux à la fois, et cueille le jaune du miel en passant.', couleurs: 5, coups: 19, buts: { giants: true, flies: true, collect: { 2: 60 } },
    plan: [
      ' _     _ ',
      ' _     _ ',
      _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, '...b.b...', '....b....', '...b.b...', '....b....', N, '...b.b...', 'b.b...b.b', N, N],
    geants: [[0, 3, 3, 5, 15], [6, 3, 3, 5, 15]] },

  { nom: 'Le fromager ne sent pas le fromage', idee: 'C\'est un arbre ! Entre ses hautes racines, la gadoue recouvre les nids : nettoie un creux à la fois, ou empêche-la de grimper partout ?', couleurs: 5, coups: 20, buts: { choco: true, eggs: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      '__ ___ __',
      'XX XXX XX',
      'XX XXX XX',
      'FF FFF FF',
      'FF FFF FF'] },

  // 7. DIFFICILE
  { nom: 'Une queue dépasse des feuilles', idee: 'Quelqu\'un se cache là-haut, mais sa longue queue pend jusqu\'au sol : suis-la jusqu\'à la pointe, elle est toute emmêlée de lianes.', couleurs: 5, coups: 24, buts: { jelly: true, cages: true },
    plan: [
      _, _, _, _,
      '     ___ ',
      '     ___ ',
      '     ___ ',
      '___  ___ ',
      '________ ',
      '________ ',
      ' ______  '],
    sur: [N, N, N, N, N, N, N, N, 'KKK......', 'KKKKK....', '.KKKK....'],
    fond: [N, N, N, N, '.....JJJ.', '.....JJJ.', '.....JJJ.', '.....JJJ.', '.....JJJ.', '.....JJJ.', '.....JJ..'] },

  // 8. REPOS
  { nom: 'Un kiwi à la petite cuillère', idee: 'Pause fruitée : du vert pour la chair, du jaune pour le soleil, et on tourne autour du cœur.', couleurs: 5, coups: 20, buts: { collect: { 2: 66, 3: 66 } },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      _, _,
      ' _______ ',
      '   ___   '] },

  { nom: 'Cette liane a des yeux', idee: 'C\'est un boa, et il dort en travers du chemin : ses trois boucles laissent un passage tantôt à droite, tantôt à gauche, et les abeilles s\'y faufilent.', couleurs: 5, coups: 21, buts: { giants: true, flies: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: ['..b...b..', '....b....', '.......b.', '......b..', '.b..b..b.', N, '.b.......', '..b..b...', N, N, N],
    geants: [[0, 2, 6, 2, 14], [3, 5, 6, 2, 14], [0, 8, 6, 2, 14]] },

  // 10. LE GRAND TABLEAU
  { nom: 'Tico le toucan prend la pose', idee: 'Quel bec ! Chaque bande a sa couleur et se vide par le dessus ou par la gorge ; ses derniers œufs sont bien au chaud entre ses pattes et la branche.', couleurs: 5, coups: 20, buts: { vases: true, eggs: true, crates: true },
    plan: [
      '  ____   ',
      ' ______  ',
      '________ ',
      _,
      '_____cccc',
      '_____cccc',
      '_____aaaa',
      '_____ aae',
      '_FFF_  ee',
      'FFFF     ',
      '3333     '] },

  // --- La rivière ---
  { nom: 'La pirogue file toute seule', idee: 'Personne ne pagaie, et les abeilles font la traversée : attends que la coque de bois passe devant toi avant de tirer.', couleurs: 5, coups: 21, buts: { crates: true, flies: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      '33_____33',
      '333333333',
      '_333333__'],
    sur: ['b.......b', '.b.....b.', '...b.b...', '..b...b..', '....b....', '.b.....b.', N, N, N, N, N],
    tapis: [[8, 1], [9, 1], [10, 1]] },

  { nom: 'Le nectar goutte de feuille en feuille', idee: 'Trois grandes feuilles en quinconce, une goutte de nectar tout en haut : fais-la glisser par les tiges jusqu\'à la dernière.', couleurs: 5, coups: 19, buts: { jam: 61 },
    plan: [
      '______   ',
      '_______  ',
      '_______  ',
      '    ___  ',
      '  _______',
      '  _______',
      '  _______',
      '  ___    ',
      '_______  ',
      '_______  ',
      '______   '],
    fond: ['cc.......', 'c........', N, N, N, N, N, N, N, N, N] },

  // --- La pyramide oubliée ---
  // 13. DIFFICILE
  { nom: 'Un œuf sur chaque marche', idee: 'Une pyramide sous la mousse, et des œufs égarés sur chaque marche : grimpe par un flanc, ou défonce le sommet pour tout faire descendre ?', couleurs: 5, coups: 24, buts: { eggs: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _,
      '___FFF___',
      '___222___',
      '_FF333FF_',
      '_2233322_',
      'F3333333F',
      '333333333'] },

  // 14. REPOS
  { nom: 'Tam-tam sur le tronc creux', idee: 'Pause en musique : frappe fort avec des explosifs, frappe vite avec des rayés, le tambour adore ça.', couleurs: 5, coups: 18, buts: { special: { r: 8, w: 5 } },
    plan: [
      _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _] },

  { nom: 'Le monde vu par le paresseux', idee: 'Accroché à sa branche, il voit tout tomber vers le haut : les nids sont calés de chaque côté derrière du bois dur, perce-le ou chatouille le dormeur pour passer par son flanc.', couleurs: 5, coups: 19, envers: true, buts: { giants: true, eggs: true },
    plan: [
      'FF_____FF',
      'FF_____FF',
      'FF_____FF',
      '33_____33',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '   ___   '],
    geants: [[2, 0, 5, 3, 15]] },

  { nom: 'Chut, les rainettes !', idee: 'Elles vont se mettre à coasser et faire fuir la chanteuse : fais-les taire toutes les huit avant zéro, puis dégage les lianes qui leur servent de balcon.', couleurs: 5, coups: 24, meche: 10, buts: { timers: true, cages: true },
    plan: [
      '__ ___ __',
      _, _, _, _, _, _, _, _,
      '___   ___',
      '__     __'],
    sur: [N, 't...t...t', N, '..t...t..', N, '.t..t..t.', N, N, 'KKK...KKK', 'KKK...KKK', 'KK.....KK'] },

  // 17. SUPER DIFFICILE
  { nom: 'La chambre du sommet', idee: 'La voix vient de tout en haut, derrière une porte ; les clés, elles, sont restées au pied des marches, sous les œufs et la pierre. Garde des coups pour remonter !', couleurs: 5, coups: 17, buts: { keys: true, jelly: true, eggs: true, flies: true },
    plan: [
      '  GGGGG  ',
      '  GGGGG  ',
      '  GGGGG  ',
      '  GGGGG  ',
      ' _______ ',
      _, _,
      'FF_____FF',
      '33FF_FF33',
      '333333333',
      'K333K333K'],
    sur: [N, N, N, N, '.b.b.b.b.', '.b.....b.', '...b.b...', N, N, N, N],
    fond: ['..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N, N, N, N] },

  // --- Le concert ---
  // 18. REPOS
  { nom: 'Le petit déjeuner de Tico', idee: 'Pause avant le concert : les fruits rebondissent de palier en palier, dégage simplement leurs colonnes.', couleurs: 5, coups: 19, cerises: 6, buts: { cherries: 6 },
    plan: [
      ' __   __ ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      '__ ___ __'] },

  { nom: 'Chacun sa branche au concert', idee: 'Toute la jungle s\'installe en gradins : la couvée est au premier rang, les abeilles dans l\'allée, et il reste à débarrasser les bancs de leurs caisses.', couleurs: 5, coups: 20, buts: { eggs: true, flies: true, crates: true },
    plan: [
      '___   ___',
      _, _, _, _, _,
      'FF_____FF',
      '33_____33',
      '33FF_FF33',
      '333333333',
      '  33333  '],
    sur: ['.b.....b.', N, '.b..b..b.', N, '.b..b..b.', '...b.b...', N, N, N, N, N] },

  // 20. GARDIENNE
  { nom: 'La Panthère Timide ose enfin', idee: 'C\'était elle ! Elle se cache encore derrière ses lianes, et les abeilles jouent l\'introduction : écarte le rideau, ou encourage-la avec tes plus beaux bonbons ?', couleurs: 5, coups: 19, buts: { boss: 22, flies: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '   ___   '],
    sur: [N, N, '.b.....b.', '...b.b...', '.b.....b.', '...b.b...', 'KKK.b.KKK', 'KKKK.KKKK', '.KKKKKKK.', '.KKKKKKK.', N] },
];
