// Chapitre 52 « Bazar Loukoum » (1021 à 1040) : trois vœux, exaucés en double.
// Pour deux sous, la petite Lina achète la plus vieille lampe du bazar ; le marchand offre le miroir avec (1). Dedans habite Pouf, un génie débutant : tout ce qu'il fait
// d'un côté se refait de l'autre. Il s'échauffe : une porte à moitié ouverte, deux boutiques, une babouche pour deux pieds gauches, des noix en double (2-5).
// Premier vœu, un tapis volant : il a déjà des passagères (6), il atterrit dans le sirop de rose (7), on s'excuse avec des loukoums (8). Deuxième vœu, que ça sente bon :
// il y a des flacons jusqu'en haut des escaliers (9). Pouf, vexé, boude dans sa lampe (10). On le console (11), on cherche de l'aide par la médina, au palais des serrures,
// autour d'un thé (12-14), Pouf remercie de travers (15-16). Le grimoire explique tout : Pouf l'avait appris dans un miroir (17) ! Il le relit à l'endroit (18).
// Troisième vœu : que Pouf soit libre (19). Reste à faire signer Grand-père Tonnerre, qui cherche ses lunettes depuis trois cents ans (20).
// Silhouettes = images : miroir à main, porte entrouverte, étal en porte-à-faux, babouche, balance, tapis qui ondule, cafetière à long manche, boîte de loukoums, souk en escalier,
// lampe, fusée, arc de la médina, palais à minarets, verre à thé, pile de tapis, charrette, livre ouvert, papillon, génie qui sort en volute, grand-père à turban.
// Miroir = un côté qu'on ne peut pas jouer directement (2, 3), un pli au milieu (4), deux matières pour un seul geste (12). Caisses : 3, 9 et 12. Aucun géant.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['mirror', 'keys'],
  couleurs: { cadre: '#ffd9ec', ombre: '#86205f', panneau: '#e88bbd', ciel: '#fff6e6', ciel2: '#f6d6ee', sol: '#ecbd7c', contour: '#6d2a8f', carte: ['#ffb0d6', '#c2499a'] },
  // la lampe de Pouf vue de profil : basse et allongée (pas une théière), une anse ronde, un pied, et la fumée violette du génie qui sort du bec
  embleme: '<path d="M14 46C-2 34 10 22 22 26 34 30 38 16 26 6 48 6 56 28 40 38 30 44 24 38 20 48Z" fill="#9a5be0" INK/><circle cx="82" cy="56" r="11" fill="none" stroke="#2b1a2e" stroke-width="15"/><circle cx="82" cy="56" r="11" fill="none" stroke="#f5a81c" stroke-width="6"/><path d="M42 76H64L76 94H30Z" fill="#c9750c" INK/><path d="M4 50Q22 46 34 56H76Q80 80 52 82 28 82 18 64 14 58 4 58Z" fill="#f5a81c" INK/><path d="M40 56Q44 40 56 40 68 40 72 56Z" fill="#19a7a0" INK/><path d="M32 66Q40 74 54 74" fill="none" stroke="#fff0b8" stroke-width="5" stroke-linecap="round"/>',
};
export default [
  // --- Pouf s'échauffe : le miroir ---
  { nom: 'Le miroir offert avec la lampe', idee: 'Frotte un seul côté du miroir : le côté d\'en face brille tout seul, à la même hauteur.', couleurs: 5, coups: 20, miroir: true, buts: { jelly: true },
    en: 'A Free Mirror with the Lamp', conte: ['Deux sous la vieille lampe ! Lina paie. Le marchand offre le miroir, très content.', 'Two pennies for the old lamp! Lina pays. The merchant gladly adds a mirror.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '  _____  '],
    fond: ['..JJ.JJ..', '.JJ...JJ.', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', '.JJ...JJ.', '..JJ.JJ..', N, N, N] },

  { nom: 'Une porte à moitié ouverte', idee: 'Les clés sont tombées derrière le battant fermé : joue tout en bas à gauche, le miroir ira les chercher à droite.', couleurs: 5, coups: 20, miroir: true, buts: { keys: true, jelly: true },
    en: 'The Half-Open Door', conte: ['Toc toc ! Une petite porte s\'ouvre dans la lampe. Enfin, la moitié d\'une porte.', 'Knock knock! A little door opens in the lamp. Well, half of a door does.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '____ GGGG',
      '____ GGGG',
      '____ GGGG',
      '____ GGGG',
      '____ GGGG',
      '____ KKKK'],
    fond: [N, N, '.....JJJJ', '.....JJJJ', '.....JJJJ', '.....JJJJ', '.....JJJJ', '.....JJJJ', '.....JJJJ', '.....JJJJ', '.....JJJJ'] },

  { nom: 'Deux boutiques pour une', idee: 'Les caisses de la boutique de droite sont hors de portée : casse-les depuis l\'étal de gauche, à la même hauteur.', couleurs: 5, coups: 24, miroir: true, buts: { crates: true, collect: { 0: 50 } },
    en: 'Two Shops for One', conte: ['« Je m\'échauffe ! » dit Pouf. La boutique est en double. Le loyer aussi.', '"Just warming up!" says Pouf. Now there are two shops. And two rents.'],
    plan: [
      '_________',
      '_________',
      '_________',
      '_________',
      '_________',
      '____     ',
      '____     ',
      '____     ',
      '____ 3333',
      '____ 3333',
      '____ 3333'] },

  { nom: 'Une babouche, deux pieds gauches', idee: 'La semelle est grillagée d\'un bout à l\'autre : ce que tu ouvres d\'un côté s\'ouvre en face, sauf au milieu où le miroir ne sert à rien.', couleurs: 5, coups: 23, miroir: true, buts: { cages: true, collect: { 1: 50 } },
    en: 'One Slipper, Two Left Feet', conte: ['Des babouches neuves ! Pouf en fait apparaître une paire : deux pieds gauches.', 'New slippers! Pouf conjures up a lovely pair: two left feet.'],
    plan: [
      '__       ',
      '___      ',
      '__    ___',
      '___  ____',
      '_________',
      '_________',
      '_________',
      '_________',
      '_________',
      ' ________',
      ' __   ___'],
    sur: [N, N, N, N, N, 'KKK...KKK', 'KKK...KKK', 'KKKKKKKKK', 'KKKKKKKKK', '.KK...KKK', N] },

  { nom: 'Autant de noix de chaque côté', idee: 'Une noix veut deux coups de suite : reste sur le même plateau, l\'autre se remplit de coquilles en même temps.', couleurs: 5, coups: 25, miroir: true, buts: { nuts: true, jelly: true },
    en: 'The Same Nuts on Each Side', conte: ['Le marchand pèse ses noix. Depuis Pouf, la balance ne penche plus jamais.', 'The merchant weighs his nuts. Since Pouf came by, the scales never tip.'],
    plan: [
      '   ___   ',
      _, _, _,
      '__ ___ __',
      '__ ___ __',
      '_________',
      '___ _ ___',
      'NNN _ NNN',
      'NNN _ NNN',
      '_________'],
    fond: [N, N, N, N, N, N, N, N, 'jjj...jjj', 'jjj...jjj', N] },

  // --- Premier vœu : un tapis volant ---
  { nom: 'Le tapis a déjà des passagères', idee: 'Une poule à chaque bout du tapis, des abeilles tout autour : fais pondre celle qui a le plus de place, l\'autre viendra après.', couleurs: 5, coups: 23, poules: [[1, 1], [6, 8]], buts: { golden: 18, flies: true },
    en: 'The Carpet Has Passengers', conte: ['Premier vœu : un tapis volant ! Il arrive avec deux poules. Elles ont leur ticket.', 'First wish: a flying carpet! It comes with two hens. They have tickets.'],
    plan: [
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      _, _, _,
      ' ________',
      '  _______',
      '   ______',
      '    _____'],
    sur: [N, N, N, N, 'bbb...bbb', 'bbb...bbb', 'bbb...bbb', N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Atterrissage dans le sirop', idee: 'Le sirop est au fond, sous la vapeur : récolte du rose pour la lever, garde des bonbons spéciaux pour les boîtes à thé.', couleurs: 5, coups: 21, buts: { jam: 70, tins: true },
    en: 'Splashdown in the Syrup', conte: ['Le tapis sait voler. Atterrir, non. Plouf, droit dans le sirop de rose !', 'The carpet can fly. Landing, not so much. Splash, right into the rose syrup!'],
    plan: [
      ' ______  ',
      '________ ',
      '_________',
      '______ __',
      '______ __',
      ' ________',
      ' _______ ',
      'II____II ',
      'TT____TT ',
      '________ ',
      ' ______  '],
    fond: [N, N, N, N, N, N, N, '..cccc...', '..cccc...', '..cccc...', N],
    brume: { compte: [[1, 19]], zone: [N, N, N, N, N, N, '..1111...', '..1111...', '..1111...', '..1111...', '..1111...'] } },

  // 8. REPOS
  { nom: 'Quatre loukoums pour s\'excuser', idee: 'Chaque loukoum attend ses couleurs, les ballons du milieu soufflent sur les quatre à la fois, et la poudre du bord se nettoie avec leurs cadeaux.', couleurs: 5, coups: 19, coffres: [[1, 2, [0, 2, 3]], [6, 2, [1, 2, 4]], [1, 7, [1, 3, 4]], [6, 7, [0, 1, 3]]], buts: { chests: true, balloons: true, jelly: true },
    en: 'Four Sorry Sweets', conte: ['Pour s\'excuser, Lina offre quatre loukoums. Pouf en a déjà goûté trois.', 'To say sorry, Lina offers four sweets. Pouf has already tasted three.'],
    plan: [
      ' ___ ___ ',
      _, _, _,
      '___OOO___',
      ' __OOO__ ',
      '___OOO___',
      _, _, _,
      ' ___ ___ '],
    fond: ['.JJJ.JJJ.', 'JJJJJJJJJ', N, N, N, N, N, N, N, 'JJJJJJJJJ', '.JJJ.JJJ.'] },

  // --- Deuxième vœu : que ça sente bon ---
  { nom: 'Des parfums plein l\'escalier', idee: 'Un parfum par marche ; les caisses du milieu bouchent le parfum jaune : casse-les d\'abord, puis garde la bonne couleur pour chaque marche.', couleurs: 5, coups: 25, buts: { vases: true, crates: true },
    en: 'Perfume All the Way Up', conte: ['Deuxième vœu : que ça sente bon ! Trois rues plus loin, tout le monde éternue.', 'Second wish: a nice smell! Three streets away, everyone is sneezing.'],
    plan: [
      '      ___',
      '      ___',
      '   ______',
      '   ______',
      '_________',
      '_________',
      '______eee',
      '___333eee',
      '___333ddd',
      'aaacccddd',
      'aaacccddd'] },

  // 10. LE GRAND TABLEAU
  { nom: 'Dans la lampe de Pouf', idee: 'Le ventre de la lampe est en chocolat et ça ronfle dans le pied : creuse au milieu, puis ne vise que les hérissons réveillés.', couleurs: 5, coups: 22, buts: { choco: true, hedgehogs: true },
    en: 'Inside Pouf\'s Lamp', conte: ['Vexé, Pouf boude chez lui. C\'est tout petit, et il y a déjà treize hérissons.', 'Pouf is sulking at home. It is tiny, and thirteen hedgehogs already live there.'],
    plan: [
      '   ___   ',
      '__ ___   ',
      '__ ______',
      '_______ _',
      '_______ _',
      'XX_____XX',
      ' XX___XX ',
      ' XXXXXXX ',
      '  XhHhX  ',
      '   HhH   ',
      ' hHhHhHh '] },

  { nom: 'Une fusée pour le consoler', idee: 'Chaque mèche a sa jumelle de l\'autre côté : éteins-les par paires, les plus basses d\'abord, juste au-dessus des ailerons grillagés.', couleurs: 5, coups: 24, miroir: true, meche: 9, buts: { timers: true, jelly: true },
    en: 'A Rocket to Cheer Him Up', conte: ['Une fusée pour lui remonter le moral ! Il y en a deux, bien sûr. Rentrez la tête.', 'A rocket to cheer him up! There are two, of course. Heads down.'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '__ ___ __'],
    fond: [N, N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJ.JJJ.JJ'],
    sur: [N, N, N, '.tt...tt.', '.tt...tt.', N, N, 'ttt...ttt', 'ttt...ttt', 'kk.....kk', 'KK.....KK'] },

  // --- On cherche de l'aide ---
  { nom: 'La porte de la médina', idee: 'Un pilier de caisses, un pilier de mosaïques : le même coup use les deux, si tu joues à la bonne hauteur.', couleurs: 5, coups: 25, miroir: true, buts: { crates: true, jelly: true },
    en: 'The Medina Gate', conte: ['Pour trouver de l\'aide, c\'est à droite après la porte. Ou à gauche, dit Pouf.', 'To find help, turn right after the gate. Or left, says Pouf.'],
    plan: [
      ' _______ ',
      _, _, _, _,
      '___   ___',
      '__     __',
      '__     __',
      '333   ___',
      '333   ___',
      '333   ___'],
    fond: [N, N, N, N, N, '......JJJ', '.......JJ', '.......JJ', '......JJJ', '......JJJ', '......JJJ'] },

  // 13. DIFFICILE
  { nom: 'Le palais des mille serrures', idee: 'Les clés sont dans les caves des deux tours : ouvre, et les bulles enfermées sous les œufs pourront enfin monter.', couleurs: 5, coups: 23, buts: { keys: true, bubbles: true, eggs: true },
    en: 'The Palace of a Thousand Locks', conte: ['Le vizir a mille serrures et deux clés. Il dort très bien, merci.', 'The vizier has a thousand locks and two keys. He sleeps very well, thank you.'],
    plan: [
      '_   _   _',
      '_  ___  _',
      '_ _____ _',
      _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      'FFFFFFFFF',
      'FFUUUUUFF',
      'KFUUUUUFK'] },

  // 14. REPOS
  { nom: 'Le thé qui change d\'avis', idee: 'Les fruits glissent dans le verre et la menthe hésite entre deux couleurs : choisis la bonne pour leur ouvrir la voie.', couleurs: 5, coups: 19, cerises: 8, buts: { cherries: 8 },
    en: 'The Tea That Can\'t Decide', conte: ['Un thé, et ça ira mieux. Menthe ? Rose ? Le thé réfléchit encore.', 'Tea makes everything better. Mint? Rose? The tea is still thinking.'],
    plan: [
      _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      _],
    sur: [N, N, N, N, N, N, '.mmmmmmm.', '.mmmmmmm.', N, N, N] },

  { nom: 'Les tapis rangés au plafond', idee: 'Tout tombe vers le haut et chaque tapis roule : ouvre les grilles quand la bonne couleur passe devant, la mousse attend dessous.', couleurs: 5, coups: 19, envers: true, tapis: [[0, 1], [4, -1], [8, 1]], buts: { jelly: true, cages: true },
    en: 'Carpets Stacked on the Ceiling', conte: ['Pouf a voulu ranger les tapis. C\'est très bien rangé. C\'est juste au plafond.', 'Pouf tidied up the carpets. Very neat work. It is just on the ceiling.'],
    plan: [
      _, _,
      '  _____  ',
      '  _____  ',
      _, _,
      '  _____  ',
      '  _____  ',
      _, _,
      '  _____  '],
    fond: ['JJJJJJJJJ', 'JJJJJJJJJ', N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, N],
    sur: ['KKKKKKKKK', N, N, N, N, N, N, N, N, 'KKKKKKKKK', N] },

  { nom: 'La charrette aux œufs d\'or', idee: 'Dégage la poule de son grillage pour qu\'elle ponde, puis descends taper deux fois de suite les noix des roues.', couleurs: 5, coups: 26, poules: [[5, 3]], buts: { golden: 6, nuts: true, cages: true },
    en: 'The Golden Egg Cart', conte: ['La marchande a des noix à la place des roues. « Ça roule », dit-elle.', 'The egg seller has walnuts for wheels. "We get by," she says.'],
    plan: [
      '  _______',
      '  _______',
      '  _______',
      '  _______',
      '  _______',
      _, _,
      ' _______ ',
      '_NN___NN_',
      '_NN___NN_',
      ' __   __ '],
    sur: [N, N, N, '...KK..KK', '...KK..KK', '...kkkkkk', N, N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Le grimoire lu dans un miroir', idee: 'L\'encre part de la première page et doit couvrir l\'autre : perce la reliure en fer avec des bonbons spéciaux pour passer, et attrape les abeilles de la page de droite.', couleurs: 5, coups: 22, buts: { jam: 81, tins: true, flies: true },
    en: 'The Book Read in a Mirror', conte: ['« Page un : ne jamais lire ce livre dans un miroir. » Pouf devient tout rouge.', '"Page one: never read this book in a mirror." Pouf turns bright red.'],
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      '____I____',
      '____I____',
      '____I____',
      '____I____',
      '____T____',
      '____T____',
      '____T____',
      '___   ___'],
    fond: ['.cc......', 'cccc.....', N, N, N, N, N, N, N, N, N],
    sur: [N, N, N, '......bbb', '......bbb', '......bbb', '......bbb', '......bbb', '......bbb', N, N] },

  // 18. REPOS
  { nom: 'Un papillon et son reflet', idee: 'Un coup d\'aile à gauche, un coup d\'aile à droite : polis une seule aile, l\'autre suit.', couleurs: 5, coups: 20, miroir: true, buts: { jelly: true },
    en: 'A Butterfly and Its Reflection', conte: ['Pouf relit à l\'endroit. Un papillon ! Un seul ! L\'autre, c\'est son reflet.', 'Pouf reads it the right way. A butterfly! Just one! The other is its reflection.'],
    plan: [
      '___   ___',
      '____ ____',
      _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _, _,
      '___   ___',
      '__     __'],
    fond: ['JJJ...JJJ', 'JJJJ.JJJJ', 'JJJ...JJJ', '.JJ...JJ.', N, N, '.JJ...JJ.', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJ.....JJ'] },

  // --- Troisième vœu ---
  { nom: 'Que Pouf soit libre !', idee: 'Gonfle les ballons d\'une main, ceux de l\'autre suivent ; mais la fumée grillagée penche et n\'a pas toujours de reflet : il faut y descendre.', couleurs: 5, coups: 21, miroir: true, buts: { balloons: true, cages: true, jelly: true },
    en: 'Set Pouf Free!', conte: ['Troisième vœu : que Pouf soit libre ! Pouf se mouche dans son turban.', 'Third wish: let Pouf be free! Pouf blows his nose in his turban.'],
    plan: [
      '   ___   ',
      '   ___   ',
      _,
      'OO_____OO',
      'OO_____OO',
      _,
      ' _______ ',
      '   _____ ',
      '  _____  ',
      ' _____   ',
      '  ___    '],
    fond: ['...JJJ...', '...JJJ...', 'JJJJJJJJJ', '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', '.JJJJJJJ.', N, N, N, N],
    sur: [N, N, N, N, N, N, N, '...KKKKK.', '..KKKKK..', '.KKKKK...', '..KKK....'] },

  // 20. GARDIEN
  { nom: 'Grand-père Tonnerre', idee: 'Ses lunettes sont deux coffres : ouvre-les pour gagner des bonbons spéciaux, lève la brume et parfume sa longue barbe bleue.', couleurs: 5, coups: 22, coffres: [[1, 4, [0, 1, 4]], [6, 4, [0, 2, 3]]], buts: { boss: 24, chests: true, vases: true },
    en: 'Grandpa Thunder', conte: ['« Libre ? Où je signe ? » Il cherche ses lunettes depuis trois cents ans.', '"Free? Where do I sign?" He has been hunting for his glasses for 300 years.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      ' _eeeee_ ',
      ' _eeeee_ ',
      '  eeeee  '],
    brume: { compte: [[3, 21]], zone: [N, N, N, N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..'] } },
];
