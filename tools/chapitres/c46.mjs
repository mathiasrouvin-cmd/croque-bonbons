// Chapitre 46 « Serre Hibiscus » (901 à 920) : l'Hibiscus de Minuit n'ouvre qu'une nuit tous les cent ans, et c'est ce soir.
// La professeure Capucine, botaniste, a une journée pour préparer sa serre. Seulement voilà : Gloup, son bébé plante carnivore, qui avale tout sans jamais mordre,
// vient de gober le réveil. Plus personne ne sait l'heure… sauf son ventre, qui fait tic-tac.
// Le matin : les volets, les colibris, le réveil (901-903) ; la tournée en petit train : la fougère, la fontaine, la palme (904-906) ; le cactus (907), le terrarium (908),
// la cabosse (909), le cœur de l'Hibiscus encore fermé (910) ; l'après-midi : les tiroirs à graines, les bottes, les jarres (911-913), l'arrosoir (914), le colibri (915),
// l'herbier de l'arrière-grand-mère (916) ; le soir : la pendule (917), le sourire de Gloup (918) ; minuit sonne dans son ventre et le bouton s'ouvre (919) ;
// une ombre immense à la porte (920) : Madame Gobe-Tout, sa maman, qui avait seulement un bisou à donner.
// Silhouettes = images : toit en dents de scie (901), réveil (903), crosse de fougère (904), fontaine à étages (905), palme en éventail (906), cactus en pot (907), bocal à bouchon (908),
// cabosse (909), fleur (910), botte (912), arrosoir (914), colibri (915), pendule (917), sourire (918), bouton (919). Caisses : seulement 908, 911, 915 et 919. Géant : 903.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['rails', 'chests'],
  couleurs: { cadre: '#c8f3e6', ombre: '#0d6357', panneau: '#58bfa8', ciel: '#effcf6', ciel2: '#bfeee0', sol: '#58b59a', contour: '#12806f', carte: ['#8fe0cb', '#2f9f8a'] },
  // Gloup : une grande bouche rose à quatre dents, deux mâchoires vert citron, un pot de terre cuite
  embleme: '<path d="M27 74H73L67 96H33Z" fill="#d9622b" INK/><rect x="21" y="64" width="58" height="14" rx="5" fill="#f58a4b" INK/><path d="M7 34Q10 66 50 66Q90 66 93 34Z" fill="#c4e63c" INK/><path d="M10 32H90Q82 56 50 56Q18 56 10 32Z" fill="#c2186b" INK/><path d="M5 36Q8 4 50 4Q92 4 95 36Q50 22 5 36Z" fill="#c4e63c" INK/><path d="M20 31L28 44 35 28ZM41 27L50 41 59 27ZM65 28L72 44 80 31Z" fill="#ffffff" INK/>',
};
export default [
  // --- Le matin ---
  { nom: 'La serre ouvre ses volets', idee: 'Deux coffres à outils sous le toit de verre : ouvre leurs cadenas couleur par couleur pendant que le nectar s\'étale depuis le seuil.', couleurs: 5, coups: 14, buts: { jam: 77, chests: true },
    en: 'The Greenhouse Wakes Up', conte: ['Ce soir, l\'Hibiscus de Minuit fleurit. La dernière fois, c\'était il y a cent ans !', 'Tonight the Midnight Hibiscus blooms. Last time was a hundred years ago!'],
    plan: [
      '_  _  _  ',
      '__ __ __ ',
      _, _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'],
    coffres: [[1, 4, [0, 1, 3]], [6, 4, [2, 3, 4]]] },

  { nom: 'Les mangeoires des colibris', idee: 'Tout s\'envole vers la verrière, où pendent trois mangeoires : prépare la bonne couleur juste en dessous, ou un rayé pour en vider deux.', couleurs: 5, coups: 26, envers: true, buts: { vases: true },
    en: 'The Hummingbird Feeders', conte: ['Les colibris prennent leur petit-déjeuner la tête en bas. Capucine essaie. Aïe.', 'Hummingbirds have breakfast upside down. Capucine gives it a try. Ouch.'],
    plan: [
      'aa ccc ee',
      'aa ccc ee',
      'aa ccc ee',
      'aa_ccc_ee',
      _, _, _, _,
      '___ _ ___',
      ' __   __ ',
      ' __   __ '] },

  { nom: 'Gloup a gobé le réveil', idee: 'Le réveil sonne dans le ventre de Gloup : éteins les pétards qui l\'entourent avant de le chatouiller, la mousse épaisse est cachée sous son pot.', couleurs: 5, coups: 22, meche: 12, buts: { giants: true, timers: true, jelly: true },
    en: 'Gloup Gulped the Alarm Clock', conte: ['Gloup, bébé plante carnivore, avale le réveil. Tic, tac, burp. Quelle heure est-il ?', 'Gloup, a baby flytrap, swallows the alarm clock. Tick, tock, burp. What time is it?'],
    plan: [
      '___   ___',
      '___ _ ___',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      ' __   __ '],
    sur: [N, N, N, N, 'tt.....tt', 'tt.....tt', 'tt.....tt', N, N, N, N],
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', '.JJJJJJJ.', '.JJ...JJ.'],
    geants: [[3, 4, 3, 3, 8]] },

  // --- La tournée ---
  { nom: 'La fougère se déroule', idee: 'Le petit train grimpe la tige et tourne dans la crosse : suis-le, mais garde des coups pour la mousse épaisse du pied.', couleurs: 5, coups: 24, buts: { rails: true, jelly: true },
    en: 'The Fern Unrolls', conte: ['En route pour la tournée ! La fougère s\'étire, bâille, et se rendort en rond.', 'Time for the rounds! The fern stretches, yawns, and curls back to sleep.'],
    plan: [
      '  ______ ',
      ' ________',
      '_________',
      '____  ___',
      '____  ___',
      '____ ____',
      '____ ____',
      '____     ',
      '____     ',
      '______   ',
      '______   '],
    fond: [N, N, N, N, N, '.....jjjj', '.....jjjj', N, 'JJJJ.....', 'JJJJJJ...', 'jjjjjj...'],
    rails: [[[1, 7], [1, 2], [7, 2], [7, 5]]] },

  { nom: 'Le train remonte la fontaine', idee: 'Le train part du bassin et grimpe jusqu\'à la vasque ; les bulles montent aussi, et la vase du fond est tapissée de mousse épaisse.', couleurs: 5, coups: 19, buts: { rails: true, bubbles: true, jelly: true },
    en: 'The Train Climbs the Fountain', conte: ['« Terminus Fontaine ! » La grenouille demande si son billet est valable. Non.', '"Fountain, last stop!" The frog asks if her ticket is valid. It is not.'],
    plan: [
      '   ___   ',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      _, _, _,
      '_UUUUUUU_',
      '_UUUUUUU_',
      ' _______ '],
    fond: [N, '.jjjjjjj.', '.jjjjjjj.', N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.'],
    rails: [[[0, 6], [6, 6], [6, 2], [2, 2]]] },

  { nom: 'Trois graines sous la palme', idee: 'Une graine géante dans la tige, deux sous les feuilles : la tige est étroite, garde-lui tes bonbons spéciaux.', couleurs: 5, coups: 20, buts: { treasures: true, jelly: true },
    en: 'Three Seeds Under the Palm', conte: ['La palme évente Capucine. Capucine dit merci. La palme rougit un peu.', 'The palm fans Capucine. Capucine says thank you. The palm blushes a little.'],
    plan: [
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   '],
    fond: [N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJJJJJJJ', '.JJJJJJJ.', '...JJJ...', '...JJJ...', '...JJJ...'],
    tresors: [[0, 3, 2, 3], [7, 3, 2, 3], [3, 8, 3, 3]] },

  // 7. DIFFICILE
  { nom: 'Les poules couvent un cactus', idee: 'Deux poules sur les bras du cactus, des épines doubles dans le pot : joue entre elles pour les œufs dorés, ou descends d\'abord libérer le pot ?', couleurs: 5, coups: 29, poules: [[1, 4], [6, 4]], buts: { golden: 9, cages: true },
    en: 'The Hens Hatch a Cactus', conte: ['Deux poules couvent le cactus. « Il pique un peu, mais il est très poli. »', 'Two hens are sitting on the cactus. "Prickly, but such good manners."'],
    plan: [
      '   ___   ',
      '   ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      _,
      ' _______ '],
    sur: [N, N, N, N, N, N, N, N, N, 'kKKKKKKKk', '.kkkkkkk.'] },

  // 8. REPOS
  { nom: 'La buée du terrarium', idee: 'Une pause : la buée cache un village miniature. Récolte du rouge pour essuyer la vitre, puis range les petites maisons.', couleurs: 5, coups: 23, buts: { crates: true },
    en: 'The Foggy Terrarium', conte: ['Capucine essuie la buée du bocal. De l\'autre côté, quelqu\'un essuie aussi. Coucou !', 'Capucine wipes the foggy jar. On the other side, someone wipes too. Hello!'],
    plan: [
      '   ___   ',
      '  _____  ',
      '   ___   ',
      ' _______ ',
      _,
      '__22222__',
      '__22222__',
      '__22222__',
      _,
      ' _______ ',
      ' _______ '],
    brume: { compte: [[0, 19]], zone: [N, N, N, N, N, '..11111..', '..11111..', '..11111..', N, N, N] } },

  { nom: 'La cabosse trop pleine', idee: 'Une grande cabosse penchée : ouvre les noix en deux coups de suite, tout en empêchant le cacao de les rejoindre.', couleurs: 5, coups: 22, buts: { nuts: true, choco: true },
    en: 'The Overstuffed Cocoa Pod', conte: ['La cabosse craque de partout. Gloup propose de l\'aider. À la cuillère.', 'The cocoa pod is bursting at the seams. Gloup offers to help. With a spoon.'],
    plan: [
      '_____    ',
      '_______  ',
      '________ ',
      '________ ',
      '__NNNNN__',
      '__NNNNN__',
      _,
      ' ________',
      ' XXXXXXXX',
      '  XXXXXXX',
      '    XXXXX'] },

  // --- 10. Le grand tableau ---
  { nom: 'L\'Hibiscus dort encore', idee: 'Les abeilles butinent les pétales du haut, les clés dorment sous la mousse de ceux du bas : libère-les pour ouvrir le cœur et le faire briller.', couleurs: 5, coups: 22, buts: { keys: true, flies: true, jelly: true },
    en: 'The Hibiscus Is Still Asleep', conte: ['Le voilà ! Quatre pétales, un gros cœur, et un tout petit ronflement.', 'There it is! Four petals, one big heart, and a very small snore.'],
    plan: [
      ' ___ ___ ',
      '____ ____',
      _, _,
      ' __GGG__ ',
      ' __GGG__ ',
      '___GGG___',
      _,
      '____ ____',
      '____ ____',
      ' KK   KK '],
    fond: [N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', 'JJJ...JJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N],
    sur: [N, 'bbb...bbb', 'bbb...bbb', 'bbb...bbb', N, N, N, N, N, N, N] },

  // --- L'après-midi ---
  { nom: 'Le cabinet aux mille graines', idee: 'Le meuble serpente et chaque étage a son coffre : ceux du haut offrent les bonbons spéciaux qui briseront le tiroir coincé du bas.', couleurs: 5, coups: 23, buts: { chests: true, crates: true },
    en: 'The Thousand-Seed Cabinet', conte: ['Mille tiroirs, mille étiquettes. Toutes disent : « Graine, je crois ».', 'A thousand drawers, a thousand labels. They all say "Seed, I think".'],
    plan: [
      '______   ',
      '______   ',
      _, _,
      '   ______',
      '   ______',
      _, _,
      '______   ',
      '333333   ',
      '333333   '],
    coffres: [[1, 1, [0, 1]], [6, 4, [2, 3]], [1, 6, [1, 4]]] },

  { nom: 'Des hérissons dans la botte', idee: 'Le nectar coule du haut de la botte ; au bout du pied, un hérisson sur deux dort : étale en attendant leur réveil.', couleurs: 5, coups: 21, buts: { hedgehogs: true, jam: 68 },
    en: 'Hedgehogs in the Boot', conte: ['Capucine enfile sa botte. Quelqu\'un éternue à l\'intérieur. Plusieurs quelqu\'uns.', 'Capucine pulls on her boot. Someone sneezes inside. Several someones.'],
    plan: [
      '_____    ',
      '_____    ',
      '_____    ',
      '_____    ',
      '______   ',
      '________ ',
      _, _,
      '___hHhHhH',
      '___HhHhHh',
      '___ hHhHh'],
    fond: ['ccccc....', N, N, N, N, N, N, N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'Les jarres du népenthès', idee: 'Deux courants contraires agitent la serre au-dessus de deux jarres : les ballons sont coincés tout au fond, sous des fioles roses à gauche, vertes à droite, dans des parois collantes.', couleurs: 5, coups: 20, tapis: [[2, 1], [5, -1]], buts: { vases: true, balloons: true, jelly: true },
    en: 'The Pitcher Plant\'s Jars', conte: ['Les brumisateurs soufflent des deux côtés. Le chapeau de Capucine fait la navette.', 'The misters blow from both sides. Capucine\'s hat commutes between them.'],
    plan: [
      '  _____  ',
      _, _,
      '___ _ ___',
      '___ _ ___',
      _,
      _,
      _,
      'bbb___ddd',
      'bbb___ddd',
      'OOO   OOO'],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'] },

  // 14. REPOS
  { nom: 'L\'arrosoir fait des bulles', idee: 'Une pause fraîcheur : les bulles montent toutes seules du fond de l\'arrosoir, éclate-les au passage en nettoyant la mousse du bec et du ventre.', couleurs: 5, coups: 21, buts: { bubbles: true, jelly: true },
    en: 'The Bubbly Watering Can', conte: ['Gloup a mis du savon dans l\'arrosoir. Les roses n\'ont jamais été aussi propres.', 'Gloup put soap in the watering can. The roses have never been cleaner.'],
    plan: [
      '__       ',
      '___  ___ ',
      '____ ____',
      _, _, _,
      ' ________',
      '  _______',
      '  _______',
      '  UUUUUUU',
      '  UUUUUUU'],
    fond: ['JJ.......', 'JJJ......', 'JJJJ.....', N, N, '....JJJJJ', '....JJJJJ', '....JJJJJ', N, N, N] },

  // --- Le soir approche ---
  { nom: 'Le colibri pique une cerise', idee: 'Les cerises tombent du bec et des ailes, mais la queue du colibri est pleine d\'œufs sous des brindilles serrées : ouvre-la pour les laisser sortir.', couleurs: 5, coups: 23, cerises: 5, buts: { cherries: 5, eggs: true },
    en: 'The Hummingbird Steals a Cherry', conte: ['Le colibri vole sur place depuis une heure. Il a oublié où il allait.', 'The hummingbird has hovered for an hour. It forgot where it was going.'],
    plan: [
      '__       ',
      '___   __ ',
      '____ ____',
      _, _,
      ' ________',
      ' _______ ',
      '22222__  ',
      'FFFFF__  ',
      'FFFFF    ',
      'FFFF     '] },

  { nom: 'L\'herbier de l\'arrière-grand-mère', idee: 'Les pages du grand livre sont collées : décolle la gauche ou la droite d\'abord, la mousse est dessous.', couleurs: 5, coups: 25, buts: { cages: true, jelly: true },
    en: 'Great-Grandmother\'s Herbarium', conte: ['Page cent, elle a écrit : « Il faut lui chanter quelque chose. » Aïe, Capucine chante.', 'On page one hundred: "You must sing to it." Oh dear, Capucine is singing.'],
    plan: [
      '___   ___',
      _, _, _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '___   ___'],
    sur: [N, N, N, N, N, 'KKKK.KKKK', 'KKKK.KKKK', 'kkkk.kkkk', N, N, N],
    fond: [N, N, N, N, N, N, N, 'jjjj.jjjj', 'jjjj.jjjj', 'jjjj.jjjj', N] },

  // 17. SUPER DIFFICILE
  { nom: 'La pendule aux deux coucous', idee: 'Le train fait le tour du cadran, les poules sonnent l\'heure et la vapeur cache les poids de la pendule : quel côté lever pendant que le train avance ?', couleurs: 5, coups: 28, poules: [[1, 3], [6, 3]], buts: { rails: true, golden: 9, jelly: true },
    en: 'The Two-Cuckoo Clock', conte: ['La pendule n\'a plus de coucou. Deux poules se dévouent : « Coucot ! Coucot ! »', 'The clock has lost its cuckoo. Two hens step in: "Cluckoo! Cluckoo!"'],
    plan: [
      '    _    ',
      '  _____  ',
      _, _, _, _, _, _,
      '___ _ ___',
      '___ _ ___',
      '___ _ ___'],
    fond: [N, N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'],
    brume: { compte: [[1, 13], [4, 13]], zone: [N, N, N, N, N, N, N, N, '111...222', '111...222', '111...222'] },
    rails: [[[0, 6], [8, 6], [8, 2]]] },

  // 18. REPOS
  { nom: 'Le sourire de Gloup', idee: 'Une pause : le petit train suit le sourire d\'un coin à l\'autre, et la mousse fait briller les dents.', couleurs: 5, coups: 20, buts: { rails: true, jelly: true },
    en: 'Gloup\'s Big Smile', conte: ['Gloup sourit de toutes ses dents. Capucine compte : trois, et une petite cuillère.', 'Gloup gives a toothy grin. Capucine counts three teeth and a teaspoon.'],
    plan: [
      '__     __',
      '___   ___',
      '___   ___',
      '____ ____',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..', '...JJJ...'],
    rails: [[[1, 1], [1, 6], [7, 6], [7, 3]]] },

  // --- Minuit ---
  { nom: 'Minuit sonne dans son ventre', idee: 'Le bouton est tenu par des sépales solides : ouvre les noix du cœur en deux coups de suite, puis descends jusqu\'à la base.', couleurs: 5, coups: 26, buts: { nuts: true, crates: true },
    en: 'Midnight Rings in His Tummy', conte: ['Driiing ! C\'est le ventre de Gloup : il est minuit pile. Le bouton frémit…', 'Rrring! It is Gloup\'s tummy: midnight exactly. The bud begins to quiver…'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _,
      '__NNNNN__',
      '_NNNNNNN_',
      '_________',
      ' 3333333 ',
      '  33333  '] },

  // 20. GARDIENNE
  { nom: 'Madame Gobe-Tout a sa clé', idee: 'Sa grande bouche est barbouillée de cacao et fermée à clé dans les coins : perce le cacao pour rouvrir le bas, et garde tes bonbons spéciaux pour elle.', couleurs: 5, coups: 22, buts: { boss: 16, choco: true, keys: true },
    en: 'Madame Gobe-Tout Has Her Own Key', conte: ['Une bouche immense s\'ouvre… pour un bisou. « Il est minuit, mon Gloup : au lit ! »', 'A huge mouth opens… for a kiss. "It is midnight, my little Gloup: bedtime!"'],
    plan: [
      ' __   __ ',
      _, _, _,
      '__     __',
      '__     __',
      _, _,
      'XXXXXXXXX',
      'XXGGGGGXX',
      'KXGGGGGXK'] },
];
