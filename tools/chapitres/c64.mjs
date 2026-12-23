// Chapitre 64 « Refuge Marron » (1261 à 1280) : l'écho a répondu « J'arrive ! ».
// Dernier soir de la saison là-haut. Célestine, la gardienne du refuge, a mis mille marrons à glacer sur le toit, puis elle a crié « À table ! » vers la montagne.
// D'habitude l'écho répète. Ce soir, il a répondu « J'arrive ! »… et tout le toit est parti en avalanche (1261) ! Célestine et Bogue, un petit hérisson qui se prend
// pour un marron, déblaient (1262), courent après la coulée (1263), décrochent la cordée (1264), prennent le métro des marmottes, qui ont les joues bien pleines (1265-1266),
// passent sous le sérac (1267), soufflent (1268), couchent tout le monde (1269) et rallument le poêle (1270).
// Mais qui a répondu ? On interroge le lac, qui répète aussi (1271), on refait de la crème (1272), la dame en parapente a entendu une voix barbue (1273), un vieil anorak plein de poils (1274),
// l'aigle (1275), le garde-manger (1276), la nuit en paroi (1277). Au matin, une feuille (1278) et des sabots jusqu'à la porte (1279) : c'était un vieux bouquetin qui faisait
// l'écho depuis trente ans et qui, pour une fois, avait trop faim pour se taire (1280).
// Une silhouette par étape : le porte-voix, la pelle, la pente, le mousqueton, le M du métro, la marmotte et ses dents, le sérac, la gourde, les lits, le poêle et son tuyau coudé,
// les sommets et leur reflet, le tube de crème, le parapente, l'anorak, l'aigle sur son nid, le flocon, la tente, la feuille, l'empreinte fendue, le bouquetin.
// Noix = les marrons dans leur coque ; œufs = les marrons en papier doré ; hérissons = Bogue et ses cousins. Caisses : 1262, 1266 et 1278. Géant : 1277.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['hens', 'balloons'],
  couleurs: { cadre: '#f9dfc4', ombre: '#5a2717', panneau: '#b8693f', ciel: '#f0f3fd', ciel2: '#cdd3f0', sol: '#e9e3f0', contour: '#84402a', carte: ['#e9b98c', '#b5714f'] },
  // un marron dans sa bogue ouverte : les piquants, le gros marron luisant, son chapeau crème
  embleme: '<path d="M50 98L38 91 26 94 22 83 9 80 12 67 1 58 11 49 5 36 18 33 20 19 33 24 42 12 50 22 58 12 67 24 80 19 82 33 95 36 89 49 99 58 88 67 91 80 78 83 74 94 62 91Z" fill="#bcd640" INK/><path d="M50 20Q56 33 70 38 86 48 82 66 76 86 50 86 24 86 18 66 14 48 30 38 44 33 50 20Z" fill="#9a4522" INK/><path d="M23 75Q36 67 50 70 64 67 77 75 68 86 50 86 32 86 23 75Z" fill="#f3cf9c" INK/><path d="M30 56Q32 47 42 43" fill="none" stroke="#ffc08a" stroke-width="7" stroke-linecap="round"/>',
};
export default [
  // --- Tout le toit est parti ! ---
  { nom: 'L\'écho répond de travers', idee: 'Le porte-voix est bouché : gonfle les ballons du pavillon, leur souffle nettoiera le bord et chassera les abeilles.', couleurs: 5, coups: 18, buts: { balloons: true, flies: true, jelly: true },
    en: 'The Echo Answers Back', conte: ['« À table ! » crie Célestine à la montagne. Et l\'écho répond : « J\'arrive ! »', '"Dinner time!" Célestine calls to the mountain. And the echo replies: "Coming!"'],
    plan: [
      '      ___',
      '    _____',
      '  _______',
      _, _, _,
      '___OOOO__',
      ' __OOOO__',
      ' __ _____',
      ' __   ___',
      ' __      '],
    fond: ['......JJJ', '......JJJ', '......JJJ', '......JJJ', '......JJJ', '.......JJ', '.......JJ', '.......JJ', '......JJJ', '......JJJ', N],
    sur: [N, N, N, 'bbbb.....', 'bbbb.....', 'bbbb.....', N, N, N, N, N] },

  { nom: 'Mille marrons à la pelle', idee: 'La crème part du manche et doit couvrir toute la pelle : casse le gros tas du milieu, il lui barre la route.', couleurs: 5, coups: 23, buts: { jam: 62, crates: true },
    en: 'Chestnuts by the Shovelful', conte: ['Tout le toit dévale d\'un coup ! Mille marrons à glacer, et une seule pelle.', 'The whole roof comes sliding down! A thousand chestnuts, and only one shovel.'],
    plan: [
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '   ___   ',
      _, _, _,
      '__33333__',
      '__33333__',
      ' _33333_ ',
      '  _____  '],
    fond: ['..ccccc..', N, N, N, N, N, N, N, N, N, N] },

  { nom: 'Un marron qui éternue', idee: 'La pente pousse tout vers le bas : fais pondre la poule en haut, puis descends réveiller les petits piquants en boule.', couleurs: 5, coups: 22, poules: [[1, 2]], buts: { golden: 9, hedgehogs: true },
    en: 'A Chestnut That Sneezes', conte: ['Atchoum ! Ce marron-là a un museau. C\'est Bogue, un hérisson qui se croit marron.', 'Achoo! That chestnut has a snout. It is Bogue, a hedgehog who thinks he is a nut.'],
    plan: [
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      _, _, _,
      ' __hHhHhH',
      '  _hHhHhH',
      '   __hHhH',
      '    _HhHh'] },

  // --- La cordée et les marmottes ---
  { nom: 'Encordés par cinq', idee: 'Le mousqueton est grippé : fabrique tes bonbons spéciaux dans la grande boucle du haut, et ouvre chaque marron en deux coups bien suivis.', couleurs: 5, coups: 26, buts: { nuts: true, tins: true },
    en: 'Five on One Rope', conte: ['Cinq grimpeurs pendent à la corde. « On est bien, là », dit le dernier.', 'Five climbers dangle from one rope. "It is rather nice here," says the last.'],
    plan: [
      '  _______',
      ' ________',
      _,
      '___   ___',
      '___   ___',
      '___   ___',
      '___    __',
      '___      ',
      '_NNN__TT_',
      ' NNN__TT_',
      '  ______ '] },

  { nom: 'Le métro des marmottes', idee: 'La rame fait le tour du grand M : joue tout contre elle pour qu\'elle avance, aide-toi des caméléons entre les rails, et ne laisse pas le cacao remonter des tunnels.', couleurs: 5, coups: 24, rails: [[[0, 6], [0, 4], [8, 4], [8, 6]]], buts: { rails: true, choco: true },
    en: 'The Marmot Metro', conte: ['Ligne M, direction Terrier. « Attention à la marche », siffle la marmotte.', 'Line M, to Burrow Central. "Mind the gap," whistles the marmot.'],
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      _, _, _, _,
      '___   ___',
      'XXX   XXX',
      'XXX   XXX',
      'XXX   XXX'],
    sur: [N, N, N, N, N, '..mmmmm..', '..mmmmm..', N, N, N, N] },

  { nom: 'Les joues pleines', idee: 'Un coffre dans chaque joue et deux grandes dents bien serrées : ouvre une joue, ses cadeaux casseront les dents.', couleurs: 5, coups: 23, coffres: [[1, 5, [0, 1, 3]], [6, 5, [1, 2, 4]]], buts: { chests: true, crates: true, jelly: true },
    en: 'Full Cheeks', conte: ['« Des marrons ? Quels marrons ? » dit la marmotte, la bouche très, très pleine.', '"Chestnuts? What chestnuts?" says the marmot, with her mouth very, very full.'],
    plan: [
      ' __   __ ',
      ' _______ ',
      _, _, _, _, _, _,
      ' __333__ ',
      '   333   ',
      '   333   '],
    fond: [N, N, N, N, 'JJJ...JJJ', 'J.......J', 'J.......J', 'JJJ...JJJ', N, N, N] },

  // 7. DIFFICILE
  { nom: 'Chut, sous le sérac', idee: 'La glace penche au-dessus du vide : ouvre d\'abord un passage dans le plafond, sinon les bulles resteront coincées dessous.', couleurs: 5, coups: 22, buts: { bubbles: true, cages: true },
    en: 'Hush, Under the Ice', conte: ['On passe dessous sur la pointe des pieds. Bogue a envie d\'éternuer. Oh non.', 'Everyone tiptoes underneath. Bogue feels a sneeze coming. Oh no.'],
    plan: [
      '  _______',
      ' ________',
      _, _,
      '_______  ',
      '_____    ',
      '_____    ',
      '______   ',
      _,
      '__UUUUUUU',
      '__UUUUUUU'],
    sur: [N, N, '..KKKKKKK', 'KKKKKKKKK', 'KKKKKKK..', N, N, N, N, N, N] },

  // 8. REPOS
  { nom: 'La gourde en peau', idee: 'Une clé de chaque côté, le sirop au milieu : débouche, puis rince le fond.', couleurs: 5, coups: 20, buts: { keys: true, jelly: true },
    en: 'The Leather Flask', conte: ['Halte ! Une gorgée chacun. Le bouchon est fermé à clé : Célestine connaît ses clients.', 'A break! One sip each. The cap is locked: Célestine knows her guests.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      'K_GGGGG_K',
      ' _______ ',
      '  _____  '],
    fond: [N, N, N, N, N, '..jjjjj..', '..jjjjj..', '..jjjjj..', '..jjjjj..', '.JJJJJJJ.', '..JJJJJ..'] },

  { nom: 'Les lits superposés', idee: 'Les draps de droite sont coincés, mais le miroir y joue pour toi : range tout, lève la brume, et allume les veilleuses sous les lits.', couleurs: 5, coups: 24, miroir: true, buts: { lamps: true, cages: true, jelly: true },
    en: 'Bunk Beds', conte: ['Trois lits, vingt-deux ronfleurs. Bogue veut celui du haut. Personne ne veut Bogue.', 'Three bunks, twenty-two snorers. Bogue wants the top one. Nobody wants Bogue.'],
    plan: [
      '__     __',
      _, _,
      '__     __',
      _, _, _,
      '__     __',
      '_________',
      'LLLLLLLLL',
      'LL     LL'],
    sur: [N, '......kkk', '......kkk', N, '......KKK', '......KKK', '......kkk', N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'jjjjjjjjj', 'jjjjjjjjj', N],
    brume: { compte: [[4, 18]], zone: [N, N, N, N, N, N, N, N, '..11111..', '..11111..', N] } },

  // 10. LE GRAND TABLEAU
  { nom: 'Le poêle ronfle plus fort que nous', idee: 'Les flammes ont chacune leur couleur, et les braises tombent du tuyau : ouvre-leur un passage à travers le feu.', couleurs: 5, coups: 25, cerises: 4, buts: { vases: true, cherries: 4, jelly: true },
    en: 'The Stove Out-Snores Us All', conte: ['Le poêle ronfle, les grimpeurs aussi. Ensemble, ça fait presque une chanson.', 'The stove snores, and so do the climbers. Together it is almost a song.'],
    plan: [
      '     ____',
      '    _____',
      '    ___  ',
      ' _______ ',
      _, _,
      '___ccc___',
      '__accca__',
      '__aacaa__',
      ' _aacaa_ ',
      ' __   __ '],
    fond: [N, N, N, N, N, N, '.jjjjjjj.', '.J.....J.', '.J.....J.', '.jjjjjjj.', N] },

  // --- Mais qui a répondu ? ---
  { nom: 'Le lac répète aussi', idee: 'En haut les sommets, en bas leur reflet : les deux poules nagent entre les deux, et le souffle des bouées chasse les abeilles et rince le reflet.', couleurs: 5, coups: 23, poules: [[0, 4], [7, 4]], buts: { golden: 12, balloons: true, jelly: true },
    en: 'The Lake Repeats Too', conte: ['« C\'est toi qui as répondu ? » Le lac répète la question. Ça n\'aide pas.', '"Was it you who answered?" The lake repeats the question. That does not help.'],
    plan: [
      '  _   _  ',
      ' ___ ___ ',
      _, _, _, _, _,
      '___OOO___',
      '___OOO___',
      ' ___ ___ ',
      '  _   _  '],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJ.JJJ.', '..J...J..'],
    sur: [N, N, N, N, N, N, 'bbb...bbb', 'bbb...bbb', N, N, N] },

  { nom: 'Qui a pressé le tube ?', idee: 'La crème descend du haut du tube et le bouchon est en fer : défais les plis du milieu, puis dévisse à coups de bonbons spéciaux.', couleurs: 5, coups: 19, buts: { jam: 68, tins: true },
    en: 'Who Squeezed the Tube?', conte: ['Célestine sauve la crème de marrons. Quelqu\'un a pressé le tube par le milieu !', 'Célestine rescues the chestnut cream. Someone squeezed the tube in the middle!'],
    plan: [
      _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _,
      '  IIIII  ',
      '  TTTTT  '],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N],
    sur: [N, N, N, N, '..KKKKK..', '..KKKKK..', '.KKKKKKK.', N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'L\'air chaud de la vallée', idee: 'L\'air chaud pousse tout vers le haut : nettoie les deux bouts de la voile, puis chatouille les hérissons qui s\'y sont accrochés.', couleurs: 5, coups: 22, envers: true, buts: { hedgehogs: true, jelly: true },
    en: 'Warm Air from the Valley', conte: ['« Une voix grave, avec de la barbe dedans », crie la dame en parapente. Bogue note.', '"A deep voice, with a beard in it!" calls the paraglider lady. Bogue takes notes.'],
    plan: [
      '  hHhHh  ',
      ' _HhHhH_ ',
      '__hHhHh__',
      _, _,
      '___   ___',
      ' __   __ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  __ __  '],
    fond: [N, N, 'JJ.....JJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', '.JJ...JJ.', N, N, N, N] },

  // 14. REPOS
  { nom: 'L\'anorak oublié', idee: 'Des marrons en guise de boutons, du chocolat dans les deux poches : vide les poches avant qu\'elles débordent.', couleurs: 5, coups: 20, buts: { nuts: true, choco: true },
    en: 'The Forgotten Parka', conte: ['Il pend là depuis trente ans, avec des poils blancs au col. Tiens, tiens.', 'It has hung there for thirty years, with white hairs on the collar. Well, well.'],
    plan: [
      '   ___   ',
      '  _____  ',
      _, _, _,
      '_ _____ _',
      '_ _NNN_ _',
      '_ _NNN_ _',
      ' _______ ',
      ' XXX_XXX ',
      ' XXX_XXX '] },

  { nom: 'L\'aigle a couvé un marron', idee: 'Dix-neuf marrons dorés au fond du nid et un coffre sur chaque bord : défais les branches du dessus, puis épluche.', couleurs: 5, coups: 23, coffres: [[0, 6, [0, 2, 3]], [7, 6, [1, 3, 4]]], buts: { eggs: true, chests: true, jelly: true },
    en: 'The Eagle\'s Chestnut Egg', conte: ['Elle attend depuis hier que ça éclose. Bogue n\'ose rien dire. Elle a l\'air si contente.', 'She has been waiting for it to hatch. Bogue says nothing. She looks so happy.'],
    plan: [
      '  ____   ',
      ' ______  ',
      '_______  ',
      '  _____  ',
      '   ____  ',
      _, _, _,
      '_FFFFFFF_',
      ' FFFFFFF ',
      '  FFFFF  '],
    sur: [N, N, N, N, N, '..KKKKK..', '..KKKKK..', '..KKKKK..', N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..'] },

  { nom: 'Le garde-manger givré', idee: 'Le cœur du flocon est fermé et sa branche du bas est givrée : va chercher les deux clés au bout des autres branches.', couleurs: 5, coups: 26, buts: { keys: true, cages: true, jelly: true },
    en: 'The Frosted Pantry', conte: ['Trente saucissons, tous grignotés du même côté. Notre voix a bon appétit.', 'Thirty sausages, all nibbled on the same side. Our voice has a good appetite.'],
    plan: [
      '__ ___ __',
      '__ ___ __',
      '_________',
      '  _____  ',
      '___GGG___',
      '___GGG___',
      '___GGG___',
      '  _____  ',
      '_________',
      '__ ___ __',
      'K_ ___ _K'],
    sur: [N, N, N, N, N, N, N, '..KKKKK..', '..KKKKK..', '...KKK...', N],
    fond: [N, N, N, N, '...jjj...', '...jjj...', '...jjj...', N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Une nuit accrochés à la paroi', idee: 'Un gros dormeur fait les cent pas dans la tente : profite de ses allers-retours pour fouiller les deux sacs et lâcher les bulles.', couleurs: 5, coups: 21, geants: [[3, 5, 2, 2, 8, 'marche']], tresors: [[0, 8, 2, 3], [7, 8, 2, 3]], buts: { giants: true, treasures: true, bubbles: true, jelly: true },
    en: 'A Night on the Rock Face', conte: ['On campe dans le vide. Quelqu\'un marche en dormant. Dans une tente. Accrochée.', 'Camping over thin air. Someone is sleepwalking. In a tent. Hanging from a rope.'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _,
      '___UUU___',
      '___UUU___',
      '___UUU___'],
    sur: [N, N, N, N, N, N, N, 'KKKKKKKKK', N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 18. REPOS
  { nom: 'La feuille du châtaignier', idee: 'Une pause au soleil : allume les gouttes de rosée des deux côtés, et casse la tige tout en bas.', couleurs: 5, coups: 21, buts: { lamps: true, crates: true },
    en: 'The Chestnut Leaf', conte: ['Au matin, le vent pose une feuille devant la porte. Quelqu\'un a croqué le bord.', 'In the morning the wind drops a leaf at the door. Someone has nibbled the edge.'],
    plan: [
      '     ____',
      '   ______',
      '  _______',
      ' ________',
      '______   ',
      '______   ',
      '________ ',
      '_LL__LL_ ',
      '_LL__LL_ ',
      '_222___  ',
      '_222_    '] },

  // --- Il arrive ! ---
  { nom: 'Des sabots jusqu\'à la porte', idee: 'Une empreinte fendue en deux, une poule de chaque côté : choisis la moitié à dégager d\'abord, il faut laver les deux.', couleurs: 5, coups: 26, poules: [[1, 3], [6, 3]], buts: { golden: 9, jelly: true },
    en: 'Hoofprints to the Door', conte: ['Des sabots dans la neige ! Ils viennent jusqu\'à la porte… et ils ne repartent pas.', 'Hoofprints in the snow! They come right up to the door… and they do not leave.'],
    plan: [
      ' __   __ ',
      ' ___ ___ ',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      ' _______ ',
      ' __   __ '],
    fond: [N, N, N, N, N, N, N, 'jjjj.jjjj', 'jjjj.jjjj', '.jjj.jjj.', '.jj...jj.'],
    brume: { compte: [[0, 11], [3, 11]], zone: [N, N, N, N, N, N, N, '1111.2222', '1111.2222', '.111.222.', N] } },

  // 20. GARDIEN
  { nom: 'Le Bouquetin qui faisait l\'écho', idee: 'Entre ses grandes cornes, les pétards grésillent : éteins-les à temps et gonfle les ballons de sa barbe pour le faire rire.', couleurs: 5, coups: 21, meche: 12, buts: { boss: 24, timers: true, balloons: true },
    en: 'The Ibex Who Played the Echo', conte: ['Trente ans qu\'il répète tout, poliment. Mais « À table ! », ça, il ne pouvait pas.', 'For thirty years he politely repeated it all. But "Dinner time!" was too much.'],
    plan: [
      ' __   __ ',
      '__     __',
      '__     __',
      '___ _ ___',
      _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '  OOOOO  ',
      '   OOO   '],
    sur: [N, N, N, N, '.tt...tt.', '.tt...tt.', N, N, N, N, N] },
];
