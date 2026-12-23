// Chapitre 49 « Souterrain Ganache » (961 à 980) : qui a bouché la rivière ?
// Sous la ville, le métro des taupes roule à la ganache. Ce matin la rivière est à sec et toutes les rames sont à l'arrêt.
// Séraphine, spéléologue à bottes jaunes, descend par la bouche de métro ; Velours, la taupe chef de gare, lui sert de guide (il connaît tout par cœur, il n'y voit rien).
// Ils remontent la rivière à pied : la bouche, l'escalier, la rame, le ventilateur (1-4), les objets trouvés (5-6), l'étroiture (7), le plan (8), le robinet (9),
// Velours lui-même (10), le distributeur, l'aiguillage, le grand orgue (11-13), la fanfare (14), le Gaufrosaure, la station fantôme (15-16), la Grande Vanne (17),
// puis la ganache coule de nouveau (18-19)… et on trouve enfin le bouchon : le crocodile des égouts, qui s'était endormi dans son bain (20).
// Silhouettes = images, une par niveau : un M, un escalier, un wagon, quatre pales et leur moyeu, une moufle, un cadenas, un goulet, un repère de plan, un robinet sur sa vasque, la tête de Velours,
// un distributeur, un Y, des tuyaux d'orgue, une double croche, un dinosaure, un fantôme, une roue de vanne, une pente, une flèche, une baignoire à gros yeux.
// Boîtes en fer = gamelles et cymbales du métro ; abeilles = vers luisants ; confiture = la ganache ; brume = la vapeur.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['tins', 'vases'],
  couleurs: { cadre: '#d3f1ec', ombre: '#1d5a63', panneau: '#7fc6c2', ciel: '#f0faf7', ciel2: '#c9e6e4', sol: '#a98468', contour: '#2c7078', carte: ['#9ad8d2', '#3f8b94'] },
  // Velours : une tête de velours prune, un gros nez rose, une casquette jaune de chef de gare
  embleme: '<path d="M12 72Q12 34 50 34 88 34 88 72 88 94 50 94 12 94 12 72Z" fill="#59477a" INK/><path d="M22 36Q18 8 50 8 82 8 78 36Z" fill="#ffc52e" INK/><path d="M12 38Q50 24 88 38 88 48 78 47 50 38 22 47 12 48 12 38Z" fill="#2b2140" INK/><ellipse cx="50" cy="78" rx="27" ry="14" fill="#cbb6e6" INK/><ellipse cx="50" cy="67" rx="15" ry="11" fill="#ff8fa0" INK/><circle cx="50" cy="20" r="6" fill="#fff6e0" INK/>',
};
export default [
  // --- On descend ---
  { nom: 'La bouche de métro', idee: 'Un grand M de métro : perce le chocolat qui coiffe les deux jambes, puis donne à chaque jambe sa couleur.', couleurs: 5, coups: 22, buts: { vases: true, choco: true },
    en: 'The Metro Mouth', conte: ['La rivière de ganache est à sec ! Séraphine enfile ses bottes et descend.', 'The ganache river has run dry! Séraphine pulls on her boots and heads down.'],
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      _, _, _,
      _,
      '___ _ ___',
      'XXX   XXX',
      'aaa   eee',
      'aaa   eee'] },

  { nom: 'L\'escalier mécanique boude', idee: 'Un escalier : deux marches roulent encore, en sens contraire, entre les cadenas. Descends par la gauche ou laisse la marche t\'apporter la couleur.', couleurs: 5, coups: 19, tapis: [[6, 1], [9, -1]], buts: { cages: true, jelly: true },
    en: 'The Sulking Escalator', conte: ['Plus de ganache, plus d\'escalator. Velours, la taupe chef de gare, dit : « À pied ! »', 'No ganache, no escalator. Velours, the mole stationmaster, says: "On foot!"'],
    plan: [
      '___      ',
      '___      ',
      '_____    ',
      '_____    ',
      '_______  ',
      '_______  ',
      _, _, _, _, _],
    sur: [N, N, N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', N, 'KKKKKKKKK'],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, 'JJJJJJJJJ'] },

  { nom: 'La rame de 8 h 12', idee: 'Le wagon est posé sur des gamelles en fer : seuls les bonbons spéciaux les cabossent, prépare-les entre les fenêtres et vise les roues.', couleurs: 5, coups: 20, buts: { tins: true, crates: true },
    en: 'The 8:12 Train', conte: ['La rame de 8 h 12 est à l\'heure. À l\'heure, mais pas en marche.', 'The 8:12 train is right on time. On time, just not moving.'],
    plan: [
      ' _______ ',
      _,
      '_  ___  _',
      '_  ___  _',
      _, _, _, _,
      '222___222',
      'TTT   TTT',
      ' TT   TT '] },

  { nom: 'Le grand ventilateur', idee: 'Quatre pales pleines de vers luisants autour d\'un moyeu en fer : attrape-les, et garde les bonbons spéciaux pour cabosser le moyeu.', couleurs: 5, coups: 21, buts: { tins: true, flies: true },
    en: 'The Big Fan', conte: ['Le ventilateur est en panne. Des vers luisants le poussent en chantant « oh hisse ».', 'The fan has broken down. Glow-worms push it round, singing "heave-ho".'],
    plan: [
      '___   ___',
      '____ ____',
      '____ ____',
      '_________',
      ' _______ ',
      ' __TTT__ ',
      ' __TTT__ ',
      '___TTT___',
      '___   ___',
      '___   ___',
      '___   ___'],
    sur: [N, 'bb.....bb', 'bb.....bb', N, N, N, N, N, 'bb.....bb', 'bb.....bb', N] },

  // --- Les objets trouvés ---
  { nom: 'Une moufle au guichet', idee: 'Une clé dans le pouce, une à chaque coin du poignet : retrouve-les pour ouvrir la pièce cousue, où dorment les trésors ; les noix du poignet, elles, veulent deux coups de suite.', couleurs: 5, coups: 23, buts: { keys: true, nuts: true, treasures: true },
    en: 'A Mitten at the Counter', conte: ['Au guichet des objets trouvés, une moufle. L\'autre a pris la ligne 4.', 'At the lost property desk, one mitten. The other one took line 4.'],
    plan: [
      ' ____    ',
      '______   ',
      '______   ',
      '______ __',
      '_GGGG_ __',
      '_GGGG____',
      '_GGGG___K',
      '________ ',
      '_______  ',
      '_NNNNN_  ',
      'KNNNNNK  '],
    fond: [N, N, N, N, '.JJJJ....', '.JJJJ....', '.JJJJ....', N, N, N, N],
    tresors: [[1, 4, 2, 3], [3, 4, 2, 3]] },

  { nom: 'La consigne ronfle', idee: 'Un gros cadenas, deux coffres dedans : ouvre-en un d\'abord, son cadeau secouera les hérissons qui dorment au fond.', couleurs: 5, coups: 22, buts: { chests: true, hedgehogs: true },
    en: 'The Snoring Lockers', conte: ['La consigne ronfle. Séraphine colle l\'oreille : elle ronfle à seize voix.', 'The luggage lockers snore. Séraphine listens: they snore in sixteen voices.'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' __   __ ',
      ' __   __ ',
      ' __   __ ',
      _, _,
      '____ ____',
      '____ ____',
      'HhHhHhHhH',
      ' hHhHhHh '],
    coffres: [[1, 5, [0, 2, 4]], [6, 5, [1, 3, 4]]] },

  // 7. DIFFICILE
  { nom: 'Ça passe ou ça coince', idee: 'La ganache attend sous la vapeur, tout en bas : lève la nappe avec du jaune, puis fais remonter la ganache dans le goulet, une rangée à la fois.', couleurs: 5, coups: 19, buts: { jam: 66 },
    en: 'A Tight Squeeze', conte: ['Le passage fait trois cases. Velours a mangé quatre crêpes. Ça va être juste.', 'The gap is three squares wide. Velours had four pancakes. It will be tight.'],
    plan: [
      _, _,
      ' _______ ',
      ' _______ ',
      '   ___   ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      ' _______ ',
      _, _],
    fond: [N, N, N, N, N, N, N, N, N, '...ccc...', '..ccccc..'],
    brume: { compte: [[2, 20]], zone: [N, N, N, N, N, N, N, N, '.1111111.', '111111111', '111111111'] } },

  // 8. REPOS
  { nom: 'Vous êtes ici', idee: 'Une pause sur le repère du plan : gonfle les ballons au bord de la mousse, leur souffle descend jusqu\'à la pointe.', couleurs: 5, coups: 22, buts: { balloons: true, jelly: true },
    en: 'You Are Here', conte: ['« Vous êtes ici », dit le plan. « Impossible, dit Velours, je le tiens à l\'envers. »', '"You are here," says the map. "Can\'t be," says Velours, "it\'s upside down."'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '___   ___',
      '___   ___',
      '___   ___',
      'OO_____OO',
      ' _______ ',
      '  _____  ',
      '  __O__  ',
      '   _O_   '],
    fond: [N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, '.JJJJJJJ.', '..JJJJJ..', N, N] },

  { nom: 'Le robinet qui glougloute', idee: 'Le robinet est vide mais la vasque pétille : la poule pond sur le tuyau, les bulles remontent, et les flacons du fond ne cèdent qu\'à leur couleur.', couleurs: 5, coups: 25, poules: [[2, 4]], buts: { bubbles: true, vases: true, golden: 6 },
    en: 'The Gurgling Tap', conte: ['Séraphine ouvre le robinet. Il en sort une bulle, un hoquet, puis une poule.', 'Séraphine turns on the tap. Out come a bubble, a hiccup, then a hen.'],
    plan: [
      ' _____   ',
      ' _____   ',
      '  ___    ',
      '________ ',
      _, _, _,
      '      ___',
      '      ___',
      'ee_____bb',
      ' eeUUUbb '] },

  // --- Le grand tableau : Velours ---
  { nom: 'Velours sort de terre', idee: 'Velours pousse le chocolat de ses grosses pattes : chatouille-lui le nez, il éternue des bonbons spéciaux juste au-dessus de la terre.', couleurs: 5, coups: 21, buts: { choco: true, giants: true, jelly: true },
    en: 'Velours Pops Up', conte: ['Raccourci ! Velours creuse, pousse, éternue… et sort au milieu d\'un pot de fleurs.', 'Shortcut! Velours digs, pushes, sneezes… and pops up inside a flowerpot.'],
    plan: [
      '  _____  ',
      '  _____  ',
      _,
      ' _______ ',
      ' _ ___ _ ',
      ' _______ ',
      _,
      _,
      'XXX___XXX',
      'XXXXXXXXX',
      'XXXXXXXXX'],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'],
    geants: [[3, 5, 3, 2, 8, 'cadeau']] },

  // --- De l'autre côté des portillons ---
  { nom: 'Le distributeur fait sa tête', idee: 'Les œufs sont coincés dans le tiroir du bas et la vitre empêche de les toucher par-dessus : force un des deux loquets, à gauche ou à droite.', couleurs: 5, coups: 21, buts: { eggs: true, crates: true },
    en: 'The Moody Vending Machine', conte: ['Une pièce, deux pièces, un coup de hanche. Le distributeur rend un œuf en chocolat.', 'One coin, two coins, a hip bump. The machine hands back a chocolate egg.'],
    plan: [
      ' _______ ',
      _, _,
      '______  _',
      '______  _',
      _, _, _,
      '__     __',
      '33FFFFF33',
      '33FFFFF33'] },

  { nom: 'L\'aiguillage hésite', idee: 'Le train descend la branche de gauche puis plonge dans le tronc : dégage les cadenas le long de la voie, ceux de droite attendront leur tour.', couleurs: 5, coups: 25, buts: { rails: true, cages: true },
    en: 'The Dithering Points', conte: ['À gauche ou à droite ? L\'aiguillage réfléchit. Depuis mardi.', 'Left or right? The points are thinking it over. Since Tuesday.'],
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      '____ ____',
      _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  '],
    sur: [N, N, N, '......KKK', '......KKK', '......KKK', N, N, '..kk.kk..', '..kk.kk..', '..kk.kk..'],
    rails: [[[0, 0], [0, 4], [4, 4], [4, 10]]] },

  // 13. DIFFICILE
  { nom: 'Le grand orgue des égouts', idee: 'Les cerises descendent dans les tuyaux et la grille du bas les arrête : casse les gamelles à coups de bonbons spéciaux pour libérer les deux clés.', couleurs: 5, coups: 25, cerises: 4, buts: { cherries: 4, tins: true, keys: true },
    en: 'The Great Sewer Organ', conte: ['Velours joue un air dans les tuyaux. Toute la ville entend son évier chanter.', 'Velours plays a tune in the pipes. The whole town hears its kitchen sink sing.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _,
      '__GGGGG__',
      'TTGGGGGTT',
      'KTGGGGGTK'] },

  // 14. REPOS
  { nom: 'La fanfare du quai numéro 3', idee: 'Une pause en musique : fabrique des bonbons spéciaux sur la barre du haut, ils font sonner les cymbales au fond des deux notes.', couleurs: 5, coups: 22, buts: { tins: true, crates: true },
    en: 'The Platform 3 Brass Band', conte: ['Sans métro, on s\'ennuie. Alors les taupes jouent du couvercle de casserole.', 'No trains, nothing to do. So the moles play the saucepan lids.'],
    plan: [
      '  _______',
      '  _______',
      '  _______',
      '  __   __',
      '  __   __',
      '  __   __',
      ' ___  ___',
      '____ ____',
      '____ ____',
      '_22_ _22_',
      ' TT   TT '] },

  // --- Les vieux tunnels ---
  { nom: 'Le Gaufrosaure du tunnel 9', idee: 'Il a gardé ses noix dans les pattes et des vers luisants dans le cou : gratte la mousse du dos, puis ouvre une noix et frappe encore avant qu\'elle se referme.', couleurs: 5, coups: 24, buts: { nuts: true, flies: true, jelly: true },
    en: 'The Waffleosaur of Tunnel 9', conte: ['Un squelette en gaufre ! Séraphine prend des notes. Velours prend du sirop.', 'A waffle skeleton! Séraphine takes notes. Velours takes syrup.'],
    plan: [
      '     ____',
      '     ____',
      '     ___ ',
      '    ____ ',
      '_  _____ ',
      '________ ',
      '________ ',
      '________ ',
      ' _______ ',
      ' ___ ___ ',
      ' NNN NNN '],
    sur: [N, '.....bbbb', '.....bbb.', '....bbbb.', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, 'JJJJJ....', 'JJJJJ....', 'JJJJJ....', N, N, N] },

  { nom: 'La station fantôme', idee: 'Le fantôme tient un coffre dans chaque main et son drap traîne dans la vapeur : lève le drap avec du rose, la mousse est dessous.', couleurs: 5, coups: 24, buts: { chests: true, jelly: true },
    en: 'The Ghost Station', conte: ['« Hou ! » fait le fantôme. « Vous descendez ici ? » demande poliment Velours.', '"Boo!" says the ghost. "Is this your stop?" asks Velours politely.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _,
      '__  _  __',
      '__  _  __',
      _, _, _, _, _,
      '__ ___ __'],
    coffres: [[0, 5, [0, 2, 3]], [7, 5, [2, 3, 4]]],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJ.JJJ.JJ'],
    brume: { compte: [[1, 20]], zone: [N, N, N, N, N, N, N, N, '111111111', '111111111', '11.111.11'] } },

  // 17. SUPER DIFFICILE
  { nom: 'La Grande Vanne est rouillée', idee: 'Le moyeu bloque toute la roue : casse-le pour faire passer la ganache d\'un bord à l\'autre, pendant que les hérissons agrippés des deux côtés changent d\'humeur.', couleurs: 5, coups: 26, buts: { giants: true, hedgehogs: true, jam: 40 },
    en: 'The Great Rusty Valve', conte: ['On pousse, on tire, on dit s\'il vous plaît. La Grande Vanne grince : « Non. »', 'They push, they pull, they say please. The Great Valve creaks: "No."'],
    plan: [
      '  _____  ',
      ' _______ ',
      '__  _  __',
      '__  _  __',
      _, _, _,
      'Hh  _  hH',
      'hH  _  Hh',
      ' h_____h ',
      '  _____  '],
    fond: ['..ccccc..', N, N, N, N, N, N, N, N, N, N],
    geants: [[3, 4, 3, 3, 6]] },

  // 18. REPOS
  { nom: 'Le toboggan de service', idee: 'Une pause sur la pente : tout glisse vers la gauche. Soulève les planches, puis donne aux flacons leur couleur.', couleurs: 5, coups: 19, buts: { vases: true, crates: true },
    en: 'The Service Slide', conte: ['La vanne cède ! Le plus court chemin vers le bas ? Sur les fesses.', 'The valve gives way! The quickest way down? On your bottom.'],
    plan: [
      '     ____',
      '    _____',
      '   ______',
      '  _______',
      '_________',
      '_________',
      '________ ',
      '_______  ',
      '222222   ',
      'ddccc    ',
      'ddccc    '] },

  // --- La rivière revient ---
  { nom: 'Par ici la sortie !', idee: 'Une grosse flèche de sortie : gonfle les ballons de sa queue, leur souffle nettoie la mousse, et guette les bonbons changeants qui virent au jaune.', couleurs: 5, coups: 21, buts: { balloons: true, jelly: true, collect: { 2: 50 } },
    en: 'This Way Out!', conte: ['La ganache revient ! Tout le monde vers la sortie. Velours part de l\'autre côté.', 'The ganache is back! Everyone to the exit. Velours heads the other way.'],
    plan: [
      '   __    ',
      '   ___   ',
      '   ____  ',
      '________ ',
      '_________',
      '_________',
      '_________',
      'OOO_____ ',
      '   ____  ',
      '   ___   ',
      '   OO    '],
    sur: [N, N, '...mmmm..', '...mmmmm.', '...mmmmmm', N, N, N, N, N, N],
    fond: [N, N, N, 'JJJ......', 'JJJ......', 'JJJ......', 'JJJJJJ...', 'JJJJJJ...', '...JJJJ..', '...JJJ...', '...JJ....'] },

  // 20. GARDIEN
  { nom: 'Le Crocodile dans son bain', idee: 'Le bouchon, c\'était lui ! Ses deux poules de bain pondent sur le rebord : perce la ganache figée, libère les bulles et réveille-le en douceur.', couleurs: 5, coups: 25, poules: [[1, 3], [6, 3]], buts: { boss: 18, choco: true, golden: 6 },
    en: 'The Crocodile in His Bath', conte: ['Le bouchon, c\'était lui ! Il s\'était endormi dans son bain. « Encore cinq minutes… »', 'He was the plug all along! He fell asleep in his bath. "Five more minutes…"'],
    plan: [
      ' __   __ ',
      ' __   __ ',
      _, _, _, _, _,
      'XXXX_XXXX',
      ' XXXXXXX ',
      ' UUUUUUU ',
      ' UU   UU '] },
];
