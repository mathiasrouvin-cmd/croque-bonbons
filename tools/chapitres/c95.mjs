// Chapitre 95 « Voie Lactée » (1881 à 1900) : l'étoile filante qui cherchait une place assise.
// Siméon est passeur sur le grand fleuve de lait. Un soir, une étoile filante tombe pile dans sa barque : Fugue, qui file depuis toujours et qui a mal aux pieds.
// Elle ne demande qu'une chose, une place assise (1). Siméon connaît tout le monde : il l'emmène de constellation en constellation voir s'il en reste une.
// Mais là-haut on se dispute déjà la moindre étoile : le Cygne ne pousse pas ses ailes (2), Cassiopée garde son fauteuil (4), les Gémeaux finissent leurs phrases (5),
// Orion et le Scorpion ne se parlent plus (7). Entre deux refus, il y a le laitier des étoiles (3), un pont (6), la Girafe (8), et le lait qui monte (9).
// Les Ourses la gardent à dîner (10, 11), la Balance hésite (12), le Dragon prend toute la place (13), le Verseau en renverse (15)… et on lui prête enfin une chaise :
// au bout d'une minute, elle a des fourmis dans les branches (16) ! Tout le ciel s'en mêle (17). Au calme (18), Siméon regarde le sillage de la nuit : toutes leurs
// escales, reliées d'un trait, dessinent une barque (19). Il y reste une place, à l'avant : assise, et qui voyage. Le Cocher, contrôleur du ciel, n'a plus qu'à tamponner (20).
// Abeilles = les étoiles filantes, Fugue et ses sœurs ; prisons = les étoiles fixes, bien attachées ; confiture = le lait ; géants = les bêtes du ciel ; envers = le lait qui monte.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Une place assise, s'il vous plaît ---
  { nom: 'Une passagère qui a mal aux pieds', idee: 'Fugue et ses sœurs filent dans les méandres du fleuve : coince-les dans les virages, là où le lit se resserre.', couleurs: 5, coups: 19, buts: { flies: true, collect: { 2: 50 } },
    plan: [
      '_____    ',
      '_______  ',
      ' _______ ',
      '   ______',
      '     ____',
      '   ______',
      ' _______ ',
      '______   ',
      '____     ',
      '_______  ',
      ' ________'],
    sur: ['.b.......', '...b.b...', N, '....b..b.', N, '....b..b.', N, '.b..b....', N, '.b..b....', '......b..'] },

  { nom: 'Le Cygne ne pousse pas ses ailes', idee: 'Il descend le fleuve ailes grandes ouvertes, et chaque plume est une étoile bien attachée : un rayé couché suit l\'aile, un rayé debout suit le cou.', couleurs: 5, coups: 20, buts: { cages: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _, _,
      ' _______ ',
      '   ___   '],
    sur: [N, '....K....', '....K....', '....K....', 'KK.KKK.KK', 'KKKKKKKKK', '..KKKKK..', '...KKK...', '..KK.KK..', N, N] },

  { nom: 'Le laitier des étoiles est pressé', idee: 'Sa tournée glisse d\'un pas à chaque coup, et les filantes voyagent avec elle : garde le rose, le jaune et le bleu pour les bouteilles.', couleurs: 5, coups: 20, buts: { vases: true, flies: true },
    plan: [
      V,
      '  _____  ',
      _, _, _, _,
      '333333333',
      'bb3ccc3ee',
      'bb3ccc3ee',
      'bb3ccc3ee',
      'bb3ccc3ee'],
    sur: [N, '..b...b..', N, 'b..b.b..b', N, 'b..b.b..b', N, N, N, N, N],
    tapis: [[3, 1], [5, -1]] },

  { nom: 'Cassiopée garde son fauteuil', idee: 'La reine vit la tête en bas une moitié de la nuit, accrochée à son grand W : défais d\'abord les deux pointes, le dossier doré est derrière.', couleurs: 5, coups: 23, envers: true, buts: { cages: true, crates: true },
    plan: [
      '333333333',
      _, _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, 'K...K...K', 'KK.KKK.KK', '.KKK.KKK.', '..K...K..', N, N, N, N, N, N] },

  { nom: 'Les Gémeaux finissent leurs phrases', idee: 'Ils se tiennent par la main et répètent tout en double : les filantes passent de l\'un à l\'autre par ce petit pont, tiens-le pour jouer des deux côtés.', couleurs: 5, coups: 22, buts: { flies: true, jelly: true },
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '__ _ _ __'],
    sur: [N, 'b..b.b..b', N, '.b.....b.', N, 'b.......b', N, '.b.....b.', N, 'b..b.b..b', N],
    fond: ['.JJ...JJ.', '.JJ...JJ.', N, N, N, N, N, '.JJ...JJ.', '.JJ...JJ.', '.JJ...JJ.', '.J.....J.'] },

  { nom: 'Un pont pour se dire bonsoir', idee: 'Deux étoiles s\'aiment d\'une rive à l\'autre : détache les planches du pont pour que le lait passe dessus, dessous, et jusqu\'à l\'autre berge.', couleurs: 5, coups: 25, buts: { jam: 64, cages: true },
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      _, _],
    sur: [N, N, N, '..KKKKK..', '.KKKKKKK.', 'kk.....kk', N, N, N, N, N],
    fond: ['cc.......', 'cc.......', N, N, N, N, N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Orion et le Scorpion ne se parlent plus', idee: 'Depuis des siècles, quand l\'un se lève, l\'autre se couche, et ils ont bâti un mur ! Détache les pinces à gauche, chasse les filantes à droite, ou commence par ouvrir le mur ?', couleurs: 5, coups: 24, buts: { crates: true, cages: true, flies: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '____3____',
      '___333___',
      '___333___',
      '___333___',
      '___333___',
      '___333___',
      '___333___'],
    sur: [N, N, '......b.b', N, 'K.K...b.b', 'K.K....b.', 'KKK...b.b', '.K.....b.', '.K....b.b', '.KK......', N] },

  // 8. REPOS
  { nom: 'La Girafe a trop soif pour discuter', idee: 'Eh oui, il y a une girafe là-haut, et elle boit le fleuve à grandes gorgées. Du jaune pour le pelage, du rouge pour les taches.', couleurs: 5, coups: 20, buts: { collect: { 0: 60, 2: 60 } },
    plan: [
      '_____    ',
      '_____    ',
      ' ____    ',
      ' ____    ',
      ' _____   ',
      ' ________',
      ' ________',
      ' ________',
      ' ________',
      ' ___  ___',
      ' ___  ___'] },

  { nom: 'Le lait monte, le lait monte !', idee: 'Le fleuve gonfle comme une casserole oubliée et tout grimpe vers le bord : pousse la crème du fond jusqu\'en haut, sous le couvercle aussi.', couleurs: 5, coups: 20, envers: true, buts: { jam: 78, flies: true },
    plan: [
      '333333333',
      '333333333',
      _,
      ' _______ ',
      _, _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ '],
    sur: [N, N, 'b..b.b..b', N, 'b..b.b..b', N, '..b...b..', N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, '...ccc...', '...ccc...'] },

  // 10. LE GRAND TABLEAU
  { nom: 'Dîner chez les deux Ourses', idee: 'La Grande dort en travers du ciel, la Petite se cache contre ses pattes, et une guirlande d\'étoiles les relie : réveille la maman, ou suis la guirlande jusqu\'au petit ?', couleurs: 5, coups: 26, buts: { giants: true, cages: true, flies: true },
    plan: [
      '_ _      ',
      '______   ',
      _, _, _, _, _, _, _, _,
      '__ __ __ '],
    sur: [N, N, '......KK.', '.......KK', '.......KK', 'b.....KK.', '..KKKKK..', '.KK.b...b', '.KK......', '....b...b', N],
    geants: [[1, 2, 5, 4, 15], [5, 7, 3, 2, 9]] },

  { nom: 'La Petite Ourse compte jusqu\'à sept', idee: 'Une étoile à chaque coin de la casserole, trois sur le manche : ses sept étoiles sont-elles bien là ? Suis le manche en crème, ou soulève d\'abord le couvercle doré ?', couleurs: 5, coups: 26, buts: { treasures: true, flies: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _,
      '____33333',
      '____32223',
      '____32223',
      '____22222'],
    sur: [N, '....b..b.', N, '.....b..b', N, 'b.....b..', N, N, '.b.......', N, '..b......'],
    fond: [N, N, 'Jj.......', '.jj......', '..Jj.....', '...jj....', '....J....', '....JJJJJ', '....J...J', '....J...J', '....JJJJJ'],
    tresors: [[0, 2, 1, 1], [2, 4, 1, 1], [4, 6, 1, 1], [4, 8, 1, 1], [8, 7, 1, 1], [4, 10, 1, 1], [8, 10, 1, 1]] },

  // --- Encore non ---
  { nom: 'La Balance pèse le pour et le contre', idee: 'Le plateau de gauche est lourd d\'or, celui de droite plein d\'étoiles attachées, et le fléau barre le milieu : par quel plateau faire pencher la réponse ?', couleurs: 5, coups: 25, buts: { giants: true, crates: true, cages: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _,
      '333______',
      '222___   ',
      '222___   '],
    sur: [N, N, N, N, N, N, '......kkk', '......KKK', '......KKK', N, N],
    geants: [[2, 3, 5, 1, 12], [4, 4, 1, 5, 10]] },

  // 13. DIFFICILE
  { nom: 'Le Dragon prend toute la place', idee: 'Il s\'enroule autour du pôle et s\'allonge dès qu\'on l\'oublie : croque-lui le dos à chaque coup, puis suis la spirale jusqu\'au bout de sa queue.', couleurs: 5, coups: 25, buts: { choco: true, cages: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '_XXXXXXX_',
      '2X22222X2',
      '2X2XXX2X2',
      '2X2222XX2',
      '2XXXXXX22'],
    sur: [N, N, N, 'KKK...KKK', N, N, N, N, N, N, N] },

  // 14. REPOS
  { nom: 'Trois ricochets sur la crème', idee: 'Fugue sait faire une chose mieux que personne : rebondir ! Des carrés de quatre pour les hélices, et du bleu pour les ronds dans le lait.', couleurs: 5, coups: 21, buts: { special: { f: 8 }, collect: { 4: 50 } },
    plan: [
      V,
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      '____ ____',
      '___   ___',
      '____ ____',
      _, _,
      ' __ _ __ '] },

  { nom: 'Le Verseau verse à côté', idee: 'Il lui offrirait bien un siège, mais tout est trempé : guide le lait de sa cruche, en haut à droite, jusqu\'aux étoiles attachées au fond du bassin.', couleurs: 5, coups: 23, buts: { jam: 72, cages: true },
    plan: [
      '    _____',
      '    _____',
      '    _____',
      '   ______',
      '  _______',
      _, _, _, _, _,
      ' _______ '],
    sur: [N, N, N, N, N, N, 'KK.....KK', 'KK.....KK', 'KKKKKKKKK', '.KKKKKKK.', N],
    fond: ['.......cc', '.......cc', N, N, N, N, N, N, N, N, N] },

  { nom: 'Des fourmis dans les branches', idee: 'Enfin une chaise ! Mais une minute sans bouger, et ça picote de partout : calme les picotements avant qu\'ils n\'éclatent, les filantes attendront bien un peu.', couleurs: 5, coups: 23, meche: 15, buts: { timers: true, flies: true, crates: true },
    plan: [
      '____     ',
      '____     ',
      '____     ',
      '_____    ',
      _, _, _, _,
      '22_222_22',
      '222___222',
      '222   222'],
    sur: [N, 't........', N, '.b.......', '...b.t..b', 't......b.', '..b..b..t', '.t..t....', N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Tout le ciel tape du poing', idee: '« C\'est MA place ! » Le registre des places est sous clé, un clan attaché de chaque côté : prends les clés par le bas des piles, le registre s\'ouvrira au milieu.', couleurs: 5, coups: 21, buts: { keys: true, cages: true, flies: true, jelly: true },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      '333___333',
      '333GGG333',
      '33_GGG_33',
      '333GGG333',
      'K33GGG33K'],
    sur: [N, '..b...b..', '....b....', 'KKb...bKK', 'KK.....KK', 'KK.b.b.KK', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'] },

  // 18. REPOS
  { nom: 'Rames levées, on se tait', idee: 'Au milieu du fleuve, il n\'y a plus de voix, juste le lait qui glisse sous la coque. Du rose et du bleu, à la dérive.', couleurs: 5, coups: 18, buts: { collect: { 1: 74, 4: 74 } },
    plan: [
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      ' ________',
      '  _______',
      ' ________',
      '________ ',
      '_______  ',
      '______   ',
      '_____    '] },

  // --- La vingtième escale ---
  { nom: 'Leurs escales, reliées d\'un trait', idee: 'Siméon relie du doigt tous leurs arrêts de la nuit… et ça fait une barque ! Détache la voile, puis ouvre la coque dorée, par la proue ou par la poupe.', couleurs: 5, coups: 25, buts: { cages: true, crates: true },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      _, _, _, _,
      '3_______3',
      '33_____33',
      ' 2222222 ',
      '  22222  '],
    sur: [N, '....K....', '...KK....', '..KKK....', '.KKKK.k..', '....K.kk.', '....K....', N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Le Cocher contrôle les billets', idee: 'Personne ne s\'assoit au ciel sans son tampon ! Présente-lui tes plus beaux bonbons spéciaux, et laisse filer les sœurs venues applaudir : « Barque, à l\'avant, place assise. »', couleurs: 5, coups: 20, buts: { boss: 24, flies: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '_________',
      '____ ____',
      '___   ___',
      '____ ____',
      _,
      ' _______ ',
      '__ ___ __'],
    sur: [N, '..b...b..', N, 'b.b...b.b', N, '.b.....b.', N, '.b.....b.', N, '..b...b..', N] },
];
