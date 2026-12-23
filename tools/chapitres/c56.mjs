// Chapitre 56 « Vignes Raisin » (1101 à 1120) : le renard qui disait « trop verts ».
// C'est la semaine des vendanges. Goupil, le renard de la fable, n'a jamais goûté un seul raisin : il a toujours une excuse, et tout le village veut lui en faire croquer un.
// Trop verts, trop haut, trop chauds (1101-1103), trop surveillés, trop coupants, trop bien triés (1104-1106) ; dans son terrier, pourtant, un garde-manger fermé à clé (1107).
// On trinque, le tonneau pétille, la vieille vigne porte ses grappes (1108-1110), le petit train, les étourneaux, le foulage pieds nus (1111-1113),
// la roue, le tire-bouchon, le clocher (1114-1116), une nuit au pressoir (1117), et c'est la fête : un chapeau emprunté, la cruche (1118-1119).
// 1120 : son grand-père a dit « trop verts » dans un livre célèbre, alors, depuis, c'est une question d'honneur. Il goûte enfin. Et il en reprend.
// Silhouettes = images : grappe, terrasses, pressoir à vis, épouvantail, sécateur, entonnoir, terrier, verre à pied, tonneau, pied de vigne, coteau penché,
// étourneau, pied nu, roue à rayons, tire-bouchon, clocher et sa nef, deux cuves et un tuyau, chapeau de paille, cruche, tête de renard.
// Caisses : le cercle du tonneau (1109) et le chemin sous la roue (1114). Géants : la vis (1103) et le raisin qui se promène dans le verre (1108).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['cage', 'flies'],
  couleurs: { cadre: '#efe0ff', ombre: '#43277f', panneau: '#9676dc', ciel: '#fbfde8', ciel2: '#dfecb4', sol: '#93b04a', contour: '#5f3fa8', carte: ['#d8e88f', '#9a7be0'] },
  // Goupil : deux grandes oreilles, une tête rousse en pointe, des joues crème, et du jus de raisin plein le museau
  embleme: '<path d="M10 6L40 30H60L90 6 94 50 76 78 50 96 24 78 6 50Z" fill="#f47a1c" INK/><path d="M18 20L32 32 18 42ZM82 20L68 32 82 42Z" fill="#5a2a3a"/><path d="M8 52Q32 48 50 66 68 48 92 52L76 78 50 96 24 78Z" fill="#fff3dc" INK/><path d="M28 76Q38 62 50 72 62 62 72 76 62 88 50 94 38 88 28 76Z" fill="#8a3fc4"/><circle cx="32" cy="47" r="6" fill="#2b1a2e"/><circle cx="68" cy="47" r="6" fill="#2b1a2e"/><ellipse cx="50" cy="71" rx="10" ry="7" fill="#2b1a2e"/>',
};
export default [
  // --- Les excuses de Goupil ---
  { nom: 'Trop verts, dit le renard', idee: 'Les hérissons font la sieste dans la pointe de la grappe, sous un filet : ouvre-le par le milieu, puis vise ceux qui sont réveillés.', couleurs: 5, coups: 22, buts: { hedgehogs: true, cages: true },
    en: 'Too Green, Says the Fox', conte: ['C\'est la vendange ! « Un raisin, Goupil ? » « Trop verts », dit le renard. Ils sont noirs.', 'It\'s harvest time! "A grape, Goupil?" "Too green," says the fox. They are black.'],
    plan: [
      '    __   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      ' HhHhHhH ',
      '  hHhHh  ',
      '   HhH   '],
    sur: [N, N, N, N, N, N, 'KKKKKKKKK', '.KKKKKKK.', N, N, N] },

  { nom: 'Trop haut perchés', idee: 'Le jus coule du haut des terrasses et la poule pond en bas : descends la pente avec lui, sans laisser filer les abeilles.', couleurs: 5, coups: 23, poules: [[3, 7]], buts: { golden: 9, jam: 68, flies: true },
    en: 'Perched Too High', conte: ['« Trop haut ! » dit Goupil. La poule de la terrasse y monte très bien, elle. En pondant.', '"Too high!" says Goupil. The terrace hen gets up there just fine. While laying eggs.'],
    plan: [
      '____     ',
      '____     ',
      '______   ',
      '______   ',
      '________ ',
      '________ ',
      _, _, _, _, _],
    fond: ['cccc.....', 'cccc.....', N, N, N, N, N, N, N, N, N],
    sur: [N, N, N, N, N, N, '......bbb', '......bbb', '......bbb', '......bbb', N] },

  { nom: 'Le pressoir fume', idee: 'La vis bloque le passage et la vapeur cache le fond du panier : récolte du rose sur les côtés, puis frappe le gros disque par en dessous.', couleurs: 5, coups: 21, geants: [[2, 3, 5, 2, 8]], buts: { giants: true, jelly: true },
    en: 'The Steaming Press', conte: ['Le jus sort tout tiède du pressoir. « Trop chaud », dit Goupil, de très loin.', 'The juice comes out of the press nice and warm. "Too hot," says Goupil, from far away.'],
    plan: [
      ' _______ ',
      ' _______ ',
      '   ___   ',
      _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', 'JJJJJJJJJ', '.JJJJJJJ.'],
    brume: { compte: [[1, 20]], zone: [N, N, N, N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..'] } },

  { nom: 'L\'épouvantail lève les bras', idee: 'Il tient trois ballons dans chaque main et des noix plein les bottes : gonfle un côté quand la botte dessous est prête à s\'ouvrir.', couleurs: 5, coups: 20, buts: { balloons: true, nuts: true },
    en: 'The Scarecrow Raises His Arms', conte: ['« Trop surveillés ! » L\'épouvantail lui fait pourtant coucou. Avec les deux bras.', '"Too well guarded!" And yet the scarecrow is waving hello. With both arms.'],
    plan: [
      '   ___   ',
      '  _____  ',
      '   ___   ',
      'O_______O',
      'O_______O',
      'O_______O',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _NN NN_ ',
      ' _NN NN_ '] },

  { nom: 'Le sécateur est coincé', idee: 'Tout passe par la vis du milieu : occupe-toi des mèches sur les lames, et garde tes bonbons spéciaux pour les poignées en fer.', couleurs: 5, coups: 28, meche: 15, buts: { tins: true, timers: true },
    en: 'The Shears Are Stuck', conte: ['Le sécateur ne coupe plus rien. « Trop dangereux », dit Goupil en comptant ses moustaches.', 'The shears will not cut a thing. "Too risky," says Goupil, counting his whiskers.'],
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      _,
      _,
      '  _____  ',
      _,
      _,
      '____ ____',
      'I__   __I',
      'II     II'],
    sur: [N, '.tt...tt.', '.tt...tt.', N, N, N, N, N, N, N, N] },

  { nom: 'L\'entonnoir du tri', idee: 'Le tapis promène les fruits au-dessus de l\'entonnoir : ouvre la bonne colonne de flacons au moment où une cerise passe.', couleurs: 5, coups: 18, cerises: 5, tapis: [[4, 1]], buts: { vases: true, cherries: 5 },
    en: 'The Sorting Funnel', conte: ['On trie : les noirs, les blancs, les cerises. Des cerises ? « Trop mélangés », dit Goupil.', 'Sorting time: black ones, white ones, cherries. Cherries? "Too mixed," says Goupil.'],
    plan: [
      ' _______ ',
      _, _, _, _,
      'aaa___eee',
      ' aa___ee ',
      '  a___e  ',
      '  ccccc  ',
      '   ccc   ',
      '   ccc   '] },

  // 7. DIFFICILE
  { nom: 'Le terrier de Goupil', idee: 'L\'entrée est au sommet de la butte, le garde-manger en bas à droite : les clés sont au fond de la petite galerie, les coffres aident à y descendre.', couleurs: 5, coups: 20, coffres: [[2, 3, [0, 2, 3]], [6, 4, [1, 3, 4]]], buts: { keys: true, chests: true, jelly: true },
    en: 'Goupil\'s Burrow', conte: ['Chez Goupil, une porte fermée à clé. Ça sent le raisin. « C\'est… le papier peint. »', 'In Goupil\'s burrow, a locked door. It smells of grapes. "That\'s… the wallpaper."'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '___ GGGGG',
      '___ GGGGG',
      'KKK GGGGG',
      'KKK GGGGG'],
    sur: [N, N, N, N, N, N, N, 'KKK......', 'KKK......', N, N],
    fond: [N, N, N, N, N, N, N, '....JJJJJ', '....JJJJJ', '....JJJJJ', '....JJJJJ'] },

  // --- On vendange ---
  // 8. REPOS
  { nom: 'Santé, au jus de raisin !', idee: 'Un gros raisin se promène dans le verre à chaque chatouille : suis-le, et guette les reflets qui changent de couleur.', couleurs: 5, coups: 21, geants: [[0, 1, 2, 2, 8, 'marche']], buts: { giants: true, collect: { 1: 80 }, special: { f: 5 } },
    en: 'Cheers, With Grape Juice!', conte: ['Tout le monde trinque. Goupil aussi, avec un verre d\'eau. Il louche sur les autres.', 'Everyone clinks glasses. So does Goupil, with water. He is eyeing the others.'],
    plan: [
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _],
    sur: [N, N, N, '..mmmmm..', '..mmmmm..', '..mmmmm..', N, N, N, N, N] },

  { nom: 'Le tonneau pétille', idee: 'Le cercle de bois retient toutes les bulles : perce-le à plusieurs endroits, elles monteront chacune par sa colonne.', couleurs: 5, coups: 21, buts: { bubbles: true, crates: true },
    en: 'The Fizzing Barrel', conte: ['Le tonneau gargouille. Goupil dit que c\'est le tonneau. C\'était son ventre.', 'The barrel is rumbling. Goupil says it is the barrel. It was his tummy.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _,
      '222222222',
      '222222222',
      'UUUUUUUUU',
      'UUUUUUUUU',
      ' UUUUUUU ',
      '__     __'] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le plus vieux pied de vigne', idee: 'Deux lourdes grappes d\'œufs pendent de chaque côté du tronc : les cerises descendent par le tronc, ou à travers les grappes que tu auras ouvertes.', couleurs: 5, coups: 25, cerises: 5, buts: { eggs: true, jelly: true, cherries: 5 },
    en: 'The Oldest Vine of All', conte: ['Cent ans, deux grappes, un oiseau dans chaque grain. « Trop vieux », dit Goupil tout bas.', 'A hundred years old, two bunches, a bird in every grape. "Too old," Goupil whispers.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      'FFF _ FFF',
      'FFF _ FFF',
      'FFF _ FFF',
      ' F  _  F ',
      '   ___   '],
    fond: [N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', '.J.....J.', N] },

  { nom: 'Le petit train du coteau', idee: 'La voie descend le coteau en marches : fais avancer le train, mais la terre du bas regagne du terrain dès qu\'on l\'oublie.', couleurs: 5, coups: 19, rails: [[[8, 1], [4, 1], [4, 5], [0, 5]]], buts: { rails: true, choco: true, jelly: true },
    en: 'The Little Hillside Train', conte: ['Le train descend la récolte. « Je ne monte pas, ça secoue. » Il court à côté.', 'The train brings the harvest down. "I won\'t board, it\'s bumpy." He runs alongside.'],
    plan: [
      '   ______',
      '   ______',
      '  _______',
      '  _______',
      _, _, _,
      'XXXXXXX  ',
      'XXXXXXX  ',
      'XXXXXX   ',
      'XXXXXX   '],
    fond: [N, N, N, N, N, N, N, N, 'jjjjjjj..', 'jjjjjj...', 'jjjjjj...'] },

  { nom: 'Gare aux étourneaux !', idee: 'L\'oiseau a les ailes et la queue prises dans le filet, et ses amis volent autour du corps : quelle aile libérer d\'abord ?', couleurs: 5, coups: 24, buts: { cages: true, flies: true },
    en: 'Look Out, Starlings!', conte: ['Un étourneau s\'est pris dans le filet. Goupil l\'aide, et refuse le raisin de merci.', 'A starling is caught in the net. Goupil helps, and declines the thank-you grape.'],
    plan: [
      '__     __',
      '___ _ ___',
      _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      '__ ___ __'],
    sur: [N, N, 'KKK...KKK', 'KKK...KKK', 'kkk...kkk', '..bbbbb..', '..bbbbb..', '..bbbbb..', N, '.kkkkkkk.', 'kk.kkk.kk'] },

  // 13. DIFFICILE
  { nom: 'Pieds nus dans la cuve', idee: 'Le jus part des orteils et doit gagner tout le pied : la cheville est étroite, et des hérissons dorment au talon.', couleurs: 5, coups: 20, buts: { jam: 60, hedgehogs: true },
    en: 'Barefoot in the Vat', conte: ['On foule le raisin pieds nus. Goupil essuie ses pattes. Puis il renifle la serviette.', 'Grapes are trodden barefoot. Goupil wipes his paws. Then he sniffs the towel.'],
    plan: [
      '__ _ _   ',
      '__ _ _ _ ',
      _, _,
      ' ________',
      ' _______ ',
      '  ______ ',
      '  _____  ',
      ' ______  ',
      ' hHhHhH  ',
      '  HhHh   '],
    fond: ['cc.......', 'cc.......', N, N, N, N, N, N, N, N, N] },

  // --- Le grand jour approche ---
  // 14. REPOS
  { nom: 'Une poule dans la roue', idee: 'Elle a fait son nid sur le moyeu : joue entre les rayons pour la faire pondre, et dégage le chemin sous la roue.', couleurs: 5, coups: 25, poules: [[4, 4]], buts: { golden: 6, crates: true },
    en: 'A Hen in the Wheel', conte: ['La charrette n\'avance plus : la poule a pondu dans la roue. Pause pour tout le monde !', 'The cart has stopped: the hen laid her eggs in the wheel. Break time, everyone!'],
    plan: [
      '  _____  ',
      ' _______ ',
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      '__ ___ __',
      '__ ___ __',
      ' 1111111 ',
      '  11111  '] },

  { nom: 'Le tire-bouchon tournicote', idee: 'La mousse suit la spirale : gonfle un ballon dans un virage, son souffle nettoie aussi le virage d\'à côté.', couleurs: 5, coups: 28, buts: { balloons: true, jelly: true },
    en: 'The Dizzy Corkscrew', conte: ['Le tire-bouchon tourne, tourne… Goupil le regarde, et doit s\'asseoir.', 'The corkscrew turns and turns… Goupil watches it, and has to sit down.'],
    plan: [
      _, _,
      '   ___   ',
      '______   ',
      '______   ',
      '   ____OO',
      '   ____OO',
      'OO____   ',
      'OO____   ',
      '  _____  ',
      '   ___   '],
    fond: [N, N, N, 'jjj......', 'jjj......', '......jjj', '......jjj', 'JJJ......', 'JJJ......', '..jjjjj..', '...jjj...'] },

  { nom: 'La vigne grimpe au clocher', idee: 'La mousse a gagné la tour, et la brume cache les noix de la nef : récolte du vert en haut pour tout préparer en bas.', couleurs: 5, coups: 24, buts: { jelly: true, nuts: true },
    en: 'The Vine Climbs the Steeple', conte: ['La vigne a fait le tour du clocher. Même la cloche sent le raisin : ding, miam !', 'The vine has wrapped the steeple. Even the bell smells of grapes: ding, yum!'],
    plan: [
      '  _      ',
      ' ___     ',
      '_____    ',
      '_____    ',
      '_____ _  ',
      '________ ',
      _, _, _,
      '____NNNNN',
      '____NNNNN'],
    fond: [N, N, 'JJJJJ....', 'JJJJJ....', 'JJJJJ....', N, N, N, '....JJJJJ', N, N],
    brume: { compte: [[3, 16]], zone: [N, N, N, N, N, N, N, N, '....11111', '....11111', '....11111'] } },

  // 17. SUPER DIFFICILE
  { nom: 'Minuit au pressoir', idee: 'Le petit train relie les deux cuves : à gauche du rouge, à droite du bleu, et le fer tout au fond ne cède qu\'aux bonbons spéciaux.', couleurs: 5, coups: 23, rails: [[[1, 2], [1, 5], [7, 5], [7, 2]]], buts: { tins: true, rails: true, vases: true },
    en: 'Midnight at the Winery', conte: ['Minuit. Deux oreilles rousses derrière les cuves. « Je vérifiais… l\'heure. »', 'Midnight. Two ginger ears behind the vats. "I was just checking… the time."'],
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      _, _, _, _,
      'aaa___eee',
      'aaa_ _eee',
      'aII_ _IIe',
      'aII_ _IIe'] },

  // --- La fête du village ---
  // 18. REPOS
  { nom: 'Le chapeau du dimanche', idee: 'Trois trésors sont cousus sous la mousse du ruban et du bord ; les deux coffres posés sur le bord offrent de quoi découdre plus vite.', couleurs: 5, coups: 17, coffres: [[0, 7, [0, 2, 3]], [7, 7, [1, 3, 4]]], tresors: [[1, 4, 3, 2], [5, 4, 3, 2], [3, 8, 3, 2]], buts: { treasures: true, chests: true, jelly: true },
    en: 'The Sunday Hat', conte: ['C\'est la fête ! Goupil a mis un chapeau. Celui de l\'épouvantail, qui le cherche partout.', 'Party time! Goupil has a hat on. The scarecrow is looking for his everywhere.'],
    plan: [
      '  __ __  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      _],
    fond: [N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', N, N, '...JJJ...', 'JJJJJJJJJ', 'JJJ...JJJ'] },

  { nom: 'La cruche ne se vide jamais', idee: 'Les bulles sont au fond et le goulot est fermé : les clés sont dans l\'anse, il faut la descendre par la droite.', couleurs: 5, coups: 19, buts: { keys: true, bubbles: true, jelly: true },
    en: 'The Jug That Never Runs Dry', conte: ['La cruche fait le tour de la table. Devant Goupil, elle s\'arrête. Tout le monde aussi.', 'The jug goes around the table. In front of Goupil, it stops. So does everyone.'],
    plan: [
      'GGGGGG   ',
      ' GGGGG   ',
      ' ________',
      ' _____  _',
      '______  _',
      '_______ _',
      _,
      '_______KK',
      'UUUUUUUKK',
      'UUUUUUU  ',
      ' UUUUU   '],
    fond: ['JJJJJJ...', '.JJJJJ...', N, N, N, N, N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Goupil goûte enfin', idee: 'Le museau est déjà barbouillé, les joues sont encore serrées : libère-les, chasse les abeilles, et sers-lui de beaux bonbons spéciaux.', couleurs: 5, coups: 26, buts: { boss: 20, choco: true, cages: true },
    en: 'Goupil Takes a Taste', conte: ['« Papi l\'a dit dans un livre… » Croc. « Papi avait tort. » Et il finit la grappe.', '"Grandpa said so in a book…" Crunch. "Grandpa was wrong." He finishes the bunch.'],
    plan: [
      '_       _',
      '__     __',
      '___   ___',
      _, _, _, _,
      ' XX___XX ',
      ' XXXXXXX ',
      '  XXXXX  ',
      '   XXX   '],
    sur: [N, N, N, '..bb.bb..', '..bb.bb..', 'KKK...KKK', 'KKK...KKK', N, N, N, N] },
];
