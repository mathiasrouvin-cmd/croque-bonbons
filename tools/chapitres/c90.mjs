// Chapitre 90 « Labyrinthe Zan » (1781 à 1800) : le livre rendu avec quatre-vingt-dix-neuf ans de retard.
// Au grenier, Domitille trouve dans une malle un livre emprunté par son arrière-grand-mère à la bibliothèque du Labyrinthe Zan (1). Il a horreur qu'on le referme
// avant la fin : il boude, il se promène et il goutte (2). Au guichet des retours, on l'envoie aux archives (3-4), et dès lors chaque porte parle par énigmes ; la réponse
// est toujours dessinée par le plateau : une clé (5), un sablier (6), l'aile interdite dans la brume (7), une pause sous la lampe (8), les encres rares (9),
// la Grande Salle en bois de noyer (10), une bulle muette, le silence (11), une éponge pour les taches (12), l'escalier (13), une tasse de chocolat (14), un trou (15),
// la chaise vissée au plafond (16), le labyrinthe lui-même (17). Par une fente, une étoile (18) ; le dôme allume tout son ciel d'un coup (19).
// Le Grand Rouleau, bibliothécaire en réglisse, calcule l'amende (20) : lire enfin la dernière page. Le marque-page y attendait, un billet pour la Lune.
// Caisses : la Grande Salle (10) et la tasse (14) seulement. Géant : le livre boudeur qui marche (2), puis le livre rentré chez lui (19).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['flies', 'cage'],
  couleurs: { cadre: '#f6e7bd', ombre: '#7a5a1e', panneau: '#d9bd78', ciel: '#fcf6e4', ciel2: '#eedfb6', sol: '#9c8a5c', contour: '#94702c', carte: ['#ecd595', '#b28d42'] },
  // le livre boudeur : une couverture aubergine, la tranche crème, un fermoir d'or, un marque-page orange
  embleme: '<path d="M22 10H78Q88 10 88 20V86Q88 92 80 92H24Q12 92 12 80V22Q12 10 22 10Z" fill="#5b2a6e" INK/><path d="M24 74H88V86H24Q18 86 18 80T24 74Z" fill="#fff3d6" INK/><path d="M60 74H74V99L67 92 60 99Z" fill="#ff8a1f" INK/><circle cx="51" cy="42" r="19" fill="#ffc93c" INK/><path d="M51 30L55 42 51 54 47 42Z" fill="#5b2a6e"/>',
};
export default [
  // --- Le livre en retard ---
  { nom: 'Quatre-vingt-dix-neuf ans de retard', idee: 'Deux malles sous le toit du grenier : leurs cadenas donnent la couleur à jouer, et les paquets ficelés du bas attendent ce qu\'elles offrent.', couleurs: 5, coups: 23, buts: { chests: true, cages: true, flies: true },
    en: 'Ninety-Nine Years Late', conte: ['Domitille ouvre la malle : un livre de bibliothèque ! À rendre… il y a 99 ans.', 'Domitille opens the trunk: a library book! It was due… 99 years ago.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '____ ____',
      '____ ____'],
    sur: [N, N, N, '.bbb.bbb.', '.bbb.bbb.', N, N, N, 'KKK...KKK', 'KKK...KKK', 'KKK...KKK'],
    coffres: [[1, 5, [0, 2]], [6, 5, [3, 4]]] },

  { nom: 'Ce livre goutte !', idee: 'Le livre fâché arpente la double page : souffle les grosses bulles d\'encre au bon moment, elles font sauter la sangle qui ferme les pages et le bousculent aussi.', couleurs: 5, coups: 22, buts: { giants: true, balloons: true, jelly: true },
    en: 'This Book Is Leaking!', conte: ['On l\'a refermé avant la fin. Depuis, il boude, il marche et il goutte partout.', 'Someone closed it before the end. Now it sulks, walks around and drips.'],
    plan: [
      '____ ____',
      '____ ____',
      _, _, _, _,
      '_OOO_OOO_',
      _, _,
      '____ ____',
      ' ___ ___ '],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJ.JJJJ', '.JJJ.JJJ.'],
    sur: [N, N, N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', 'KK.....KK', N],
    geants: [[0, 3, 3, 2, 8, 'marche']] },

  { nom: 'Le guichet des retours', idee: 'Deux tapis emportent des étiquettes qui changent de couleur : cueille du rose au passage, et déficelle la grosse pile de paquets sous le guichet.', couleurs: 5, coups: 18, buts: { jelly: true, cages: true, collect: { 1: 78 } },
    en: 'The Returns Desk', conte: ['« Un retour ? Troisième tapis à gauche. Ou à droite. Ils changent d\'avis. »', '"A return? Third belt on the left. Or the right. They keep changing."'],
    plan: [
      _, _,
      '  _____  ',
      _, _,
      '  _____  ',
      _, _,
      '  _____  ',
      _, _],
    sur: [N, N, N, '...mmm...', '...mmm...', '...mmm...', '...mmm...', '...mmm...', '..KKKKK..', '..KKKKK..', '..KKKKK..'],
    fond: [N, N, N, N, 'JJ.....JJ', N, 'JJ.....JJ', N, N, 'JJJJJJJJJ', 'JJJJJJJJJ'],
    tapis: [[3, 1], [7, -1]] },

  { nom: 'Les archives sur rails', idee: 'Le chariot fait le tour de la cour : joue contre lui pour le pousser, pendant que les bulles montent des caves et se glissent dans ses pattes.', couleurs: 5, coups: 17, buts: { rails: true, bubbles: true },
    en: 'The Archives on Rails', conte: ['Le livre voyage en chariot, couché, comme un roi. Domitille, elle, trottine.', 'The book rides the cart, lying down like a king. Domitille trots behind.'],
    plan: [
      ' _______ ',
      _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      _,
      'UUU___UUU',
      'UUU___UUU',
      'UUU   UUU'],
    rails: [[[2, 7], [2, 3], [6, 3], [6, 7], [3, 7]]] },

  // --- Les portes qui parlent ---
  { nom: 'Des dents, mais jamais faim', idee: '« J\'ai des dents et je ne mords pas. » Une clé ! Les deux petites sont calées dans l\'anneau, les boîtes en fer dorment derrière la grille, dans les dents.', couleurs: 5, coups: 25, buts: { keys: true, tins: true },
    en: 'Teeth, but Never Hungry', conte: ['« J\'ai des dents et jamais faim. Qui suis-je ? » demande la porte. Un peigne ? Raté.', '"I have teeth but never hunger. What am I?" asks the door. A comb? Nope.'],
    plan: [
      ' _______ ',
      _,
      '___   ___',
      '___   ___',
      _,
      'KI_____IK',
      '  _____  ',
      '  GGGGG  ',
      '  GGGGGGG',
      '  _____  ',
      '  IIIII__'] },

  { nom: 'Deux ventres et un cou', idee: '« Quand l\'un de mes ventres se vide, l\'autre se remplit. » Un sablier : fais passer l\'encre par le col, les poules couvent de l\'autre côté.', couleurs: 5, coups: 26, buts: { jam: 54, golden: 9, choco: true }, poules: [[2, 7], [5, 7]],
    en: 'Two Bellies and a Neck', conte: ['Un sablier ! Bravo. Mais qui a laissé entrer des poules dans une bibliothèque ?', 'An hourglass! Well done. But who let hens into a library?'],
    plan: [
      _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      'XXXX_XXXX'],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'L\'aile interdite', idee: 'Toute l\'aile droite est sous la brume, un étage par couleur. À gauche les mites s\'agitent : les chasser d\'abord, ou ouvrir l\'aile, avec le chocolat caché tout en bas ?', couleurs: 5, coups: 21, buts: { jelly: true, flies: true },
    en: 'The Forbidden Wing', conte: ['« Aile interdite, sauf aux mites. » Elles ont mangé le reste de la pancarte.', '"Forbidden wing, except for moths." They ate the rest of the sign.'],
    plan: [
      '_____    ',
      '_____    ',
      _, _, _, _, _, _,
      '_____XXXX',
      '_____XXXX',
      '_____XXXX'],
    sur: [N, N, N, N, N, N, 'bbbb.....', 'bbbb.....', 'bbbb.....', 'bbbb.....', 'bbbb.....'],
    fond: [N, N, N, N, '.....JJJJ', '.....JJJJ', '.....JJJJ', N, '.....JJJJ', '.....JJJJ', '.....JJJJ'],
    brume: { compte: [[2, 18], [4, 18]], zone: [N, N, N, N, '.....1111', '.....1111', '.....1111', N, '.....2222', '.....2222', '.....2222'] } },

  // 8. REPOS
  { nom: 'La petite lampe verte', idee: 'Une pause sous l\'abat-jour : la lumière descend du haut, les œufs surprises sont rangés de chaque côté du pied.', couleurs: 5, coups: 16, buts: { eggs: true, jelly: true },
    en: 'The Little Green Lamp', conte: ['Domitille lit une page. Le livre ronronne. C\'est normal, un livre qui ronronne ?', 'Domitille reads one page. The book purrs. Is a book supposed to purr?'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '   ___   ',
      '   ___   ',
      ' _______ ',
      'FFF___FFF',
      'FFF___FFF'],
    fond: [N, '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', '.JJJJJJJ.', N, '...JJJ...', '...JJJ...', N, N, N] },

  { nom: 'Le rayon des encres rares', idee: 'Quatre étagères, quatre encres qui n\'obéissent qu\'à leur couleur, et six lampions à réveiller tout en bas, entre les fioles.', couleurs: 5, coups: 32, buts: { vases: true, lamps: true },
    en: 'The Rare Ink Shelf', conte: ['Le livre tend son marque-page vers les encres. « Non, tu en as déjà partout. »', 'The book reaches for the inks. "No. You already have it all over you."'],
    plan: [
      _, _, _,
      '__     __',
      _,
      'aaa___ccc',
      'aaa___ccc',
      '__     __',
      _,
      'dd_LLL_bb',
      'dd_LLL_bb'] },

  // 10. LE GRAND TABLEAU
  { nom: 'Mille dos de cuir', idee: 'La Grande Salle est en vrai bois de noyer : fais tomber les balcons, puis travaille chaque rayon depuis la nef, deux coups de suite au même endroit.', couleurs: 5, coups: 28, buts: { nuts: true, crates: true },
    en: 'A Thousand Leather Spines', conte: ['La Grande Salle ! Mille livres se penchent pour voir passer le retardataire.', 'The Great Hall! A thousand books lean over to watch the latecomer go by.'],
    plan: [
      '_  ___  _',
      '__ ___ __',
      _, _,
      '___ _ ___',
      '___ _ ___',
      '111___111',
      '2NN___NN2',
      '2NN___NN2',
      '2NN___NN2',
      '2NN___NN2'] },

  // --- Perdue ---
  { nom: 'Dis mon nom, je disparais', idee: '« Qui suis-je ? » Le silence ! Une bulle toute vide, une rangée de livres enchaînés, et dessous des hérissons qui dorment un coup sur deux.', couleurs: 5, coups: 22, buts: { hedgehogs: true, cages: true },
    en: 'Say My Name and I Vanish', conte: ['« Dis mon nom et je disparais. » Le silence ! Oh, zut. Tout le monde s\'est réveillé.', '"Say my name and I vanish." Silence! Oops. Now everybody is awake.'],
    plan: [
      ' _______ ',
      _, _, _, _,
      '_hHhHhHh_',
      '_HhHhHhH_',
      ' _______ ',
      '  ____   ',
      '  ___    ',
      '  __     '],
    sur: [N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', N, N, N, N, N, N] },

  { nom: 'Pleine de trous, et je bois', idee: '« Pleine de trous, je retiens l\'eau. » Une éponge ! Gonfle les ballons de savon entre les trous, et ouvre les deux boîtes de chiffons sur les bords.', couleurs: 5, coups: 19, buts: { chests: true, balloons: true, jelly: true },
    en: 'Full of Holes, Yet I Drink', conte: ['Une éponge ! Domitille frotte ses taches. Il y en a maintenant deux fois plus.', 'A sponge! Domitille scrubs her stains. Now there are twice as many.'],
    plan: [
      ' _______ ',
      _,
      '_  ___  _',
      '_  ___  _',
      _, _, _,
      '_  OOO  _',
      '_  OOO  _',
      _,
      ' _______ '],
    fond: [N, N, N, N, '..JJJJJ..', '..JJJJJ..', N, N, N, 'JJJJJJJJJ', '.JJJJJJJ.'],
    coffres: [[0, 5, [1, 3, 4]], [7, 5, [0, 2, 3]]] },

  // 13. DIFFICILE
  { nom: 'Je monte sans bouger', idee: '« Je monte et je descends sans jamais bouger. » L\'escalier : les cerises le dévalent, les bulles le grimpent, les pétards du palier n\'attendent pas.', couleurs: 5, coups: 17, cerises: 6, meche: 10, buts: { cherries: 6, jelly: true, bubbles: true, timers: true },
    en: 'I Climb Without Moving', conte: ['Un escalier ! Le goûter descend, l\'eau du thé remonte. Personne ne range, ici.', 'A staircase! The snack rolls down, the tea water floats up. What a mess.'],
    plan: [
      '___      ',
      '_____    ',
      '_____    ',
      '_______  ',
      '_______  ',
      _, _, _,
      '_____UUUU',
      '_____UUUU',
      '_____UUUU'],
    sur: [N, N, N, N, N, N, 'tttt.....', 'tttt.....', N, N, N],
    fond: [N, N, N, N, N, N, N, N, '...JJJJJJ', '...JJJJJJ', '...JJJJJJ'] },

  // 14. REPOS
  { nom: 'Un chocolat, sans tacher', idee: 'Une tasse bien pleine : perce la croûte avant que le chocolat ne remonte, les biscuits sont coincés dans l\'anse.', couleurs: 5, coups: 19, buts: { choco: true, crates: true },
    en: 'Cocoa, and No Spilling', conte: ['Le veilleur offre un chocolat. Le livre le regarde. Le livre le regarde vraiment.', 'The night guard offers cocoa. The book stares at it. It really stares.'],
    plan: [
      '_______  ',
      _, _,
      '_______ _',
      '_______ _',
      '_______ _',
      '_______22',
      'XXXXXXX22',
      'XXXXXXX  ',
      'XXXXXXX  ',
      ' XXXXX   '] },

  // --- L'ombre et le noir ---
  { nom: 'Plus on m\'ôte, plus je grandis', idee: '« Qui suis-je ? » Un trou ! Les clés sont enchaînées sur les deux bords, les trois raretés dorment au fond, derrière la grille.', couleurs: 5, coups: 23, buts: { keys: true, treasures: true, jelly: true },
    en: 'The More You Take, the More I Grow', conte: ['Un trou ! « Exact », dit la porte. Et elle s\'ouvre… juste sous les pieds de Domitille.', 'A hole! "Correct," says the door. And it opens… right under Domitille\'s feet.'],
    plan: [
      '__     __',
      '__     __',
      '___   ___',
      _, _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      'K_GGGGG_K',
      'K_GGGGG_K'],
    sur: [N, N, N, N, N, N, 'KK.....KK', 'KK.....KK', 'KK.....KK', '.K.....K.', '.K.....K.'],
    fond: [N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'],
    tresors: [[2, 7, 2, 2], [5, 7, 2, 2], [2, 9, 5, 2]] },

  { nom: 'La salle de lecture au plafond', idee: 'La chaise est vissée au plafond et tout tombe vers le haut : fabrique tes bonbons spéciaux dans le dossier pour ouvrir les boîtes sous le siège.', couleurs: 5, coups: 24, envers: true, buts: { tins: true, jelly: true },
    en: 'The Upside-Down Reading Room', conte: ['Ici, on lit la tête en bas. Le livre adore : ses taches retournent dans l\'encrier.', 'Here you read upside down. The book loves it: its stains drip back up.'],
    plan: [
      '__     __',
      '__     __',
      '__     __',
      '__TTTTT__',
      _, _, _,
      '______   ',
      '______   ',
      '______   ',
      '______   '],
    fond: ['JJ.....JJ', 'JJ.....JJ', 'jj.....jj', N, N, N, N, N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Plus il y en a, moins on voit', idee: '« Qui suis-je ? » Le noir ! Deux murs en équerre, une poule au cœur, les mites aux deux bouts : l\'encre doit faire tout le tour.', couleurs: 5, coups: 26, buts: { golden: 12, flies: true, jam: 68 }, poules: [[4, 5]],
    en: 'The More There Is, the Less You See', conte: ['Le noir ! Les lampes s\'éteignent. « J\'ai trouvé la sortie ! » C\'était la poule.', 'Darkness! The lamps go out. "I found the exit!" No, that was the hen.'],
    plan: [
      _, _,
      '__    ___',
      '__ ______',
      '__ ______',
      _,
      '______ __',
      '______ __',
      '___    __',
      _, _],
    fond: ['cc.......', N, N, N, N, N, N, N, N, N, N],
    sur: [N, N, '.......bb', '.......bb', '.......bb', '.......bb', 'bb.......', 'bb.......', 'bb.......', 'bb.......', N] },

  // 18. REPOS
  { nom: 'Une étoile par la fente', idee: 'Une étoile et son reflet : ce que tu joues à gauche se casse aussi à droite. Cueille du bleu, la nuit se lève et il reste à la faire briller.', couleurs: 5, coups: 20, miroir: true, buts: { jelly: true, collect: { 2: 55 } },
    en: 'A Star Through the Crack', conte: ['Là-haut, par une fente, quelque chose brille. Le livre s\'arrête enfin de goutter.', 'Up there, through a crack, something shines. The book finally stops dripping.'],
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      '___   ___',
      '__     __'],
    fond: [N, N, N, 'JJJ...JJJ', 'JJJJJJJJJ', '..JJJJJ..', '..JJJJJ..', '...JJJ...', 'JJJ...JJJ', N, N],
    brume: { compte: [[4, 22]], zone: [N, N, N, N, '...111...', '..11111..', '..11111..', '...111...', N, N, N] } },

  // --- Le dôme ---
  { nom: 'Le dôme avait besoin de nuit', idee: 'Le livre a retrouvé son pupitre. Autour, seize étoiles à allumer : la dernière décide de tout, garde-lui un bonbon spécial.', couleurs: 5, coups: 23, buts: { giants: true, lamps: true, jelly: true },
    en: 'The Dome Needed Some Night', conte: ['Son étagère ! L\'encre grimpe au dôme et fait la nuit. Il manquait juste ça au ciel.', 'Its shelf! The ink climbs the dome and makes the night the stars were missing.'],
    plan: [
      '  __ __  ',
      ' ___ ___ ',
      '____ ____',
      _, _, _, _, _,
      'LL_____LL',
      'LLL___LLL',
      'LLL___LLL'],
    fond: [N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', N, N],
    geants: [[3, 5, 3, 3, 8]] },

  // 20. GARDIEN
  { nom: 'Le Grand Rouleau fait les comptes', idee: 'Déroule-le à coups de bonbons spéciaux : ses encres se vident chacune avec sa couleur, ses noix en bas demandent deux coups de suite.', couleurs: 5, coups: 22, buts: { boss: 20, vases: true, nuts: true },
    en: 'The Great Scroll Does the Sums', conte: ['L\'amende ? Lire la dernière page. Dedans, le marque-page : un billet pour la Lune !', 'The fine? Read the last page. Inside, the bookmark: a ticket to the Moon!'],
    plan: [
      _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' aa___cc ',
      ' aa___cc ',
      ' aa___cc ',
      '_NNN_NNN_',
      '_NNN_NNN_'] },
];
