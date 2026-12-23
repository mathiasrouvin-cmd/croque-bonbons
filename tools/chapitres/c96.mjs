// Chapitre 96 « Aurore Boréale » (1901 à 1920) : la Nuit voudrait une robe de couleur.
// Tout là-haut, il y a un atelier de couture. Quand un tissu déteint, sur la Terre, sa couleur monte jusqu'ici, et Garance, teinturière de lumière, l'enroule sur une bobine.
// Un soir, une très grande cliente pousse la porte : la Nuit, en noir depuis toujours (1). On chauffe la cuve (2), on retrouve le rouge d'un ballon envolé (3), on répare une fermeture (4),
// on ouvre la boîte à biscuits (5), le fer brûle (6), l'armoire résiste (7), les pelotes à épingles ronflent (8). On mesure la Nuit (9), on admire l'étoffe (10), on lave un vieux jean (11),
// on coupe (12), on démêle (13), on pique (14), une moufle est déjà habitée (15), on essaie (16), et tous les boutons sautent (17). Mais en couleurs, qui reconnaîtra la Nuit (18) ?
// Ourlet, le renard du ciel, retourne une chaussette : noir dehors, couleurs dedans (19). Une doublure ! On ne la voit que les soirs où la Nuit, contente, tourne sur elle-même (20) : c'est l'aurore.
// Silhouettes = images : la cape, le chaudron, le ballon, le blouson, la boîte ouverte, le fer à repasser, l'armoire, la pelote et ses épingles, le mètre en spirale, l'étoffe qui ondule,
// le jean, les ciseaux, la bobine, la machine à coudre, la moufle, le mannequin, le gros bouton, la robe à bretelles, la chaussette, la valse et sa traîne.
// Caisses : la bûche sous la cuve (2), les bords de la boîte (5), les pieds de l'armoire (7), et nulle part ailleurs. Géant : la bobine qui valse (20), et elle seule.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['lamps', 'cage'],
  couleurs: { cadre: '#cfc6ff', ombre: '#2a1d66', panneau: '#8574dd', ciel: '#ecfdf4', ciel2: '#bff0da', sol: '#9aa6dc', contour: '#43349c', carte: ['#8fe8c4', '#8b7bdc'] },
  // une bobine de fil aux couleurs de l'aurore, le bout du fil qui s'échappe
  embleme: '<path d="M72 66Q98 62 90 40" fill="none" INK/><rect x="25" y="22" width="50" height="56" fill="#19b7a6" INK/><path d="M25 36L75 28V44L25 52Z" fill="#b8f36b"/><path d="M25 60L75 52V66L25 74Z" fill="#7b3fd0"/><rect x="25" y="22" width="50" height="56" fill="none" INK/><rect x="13" y="6" width="74" height="18" rx="8" fill="#f0a75a" INK/><rect x="13" y="76" width="74" height="18" rx="8" fill="#f0a75a" INK/>',
};
export default [
  // --- La commande ---
  { nom: 'Une cliente tout en noir', idee: 'La grande cape est boutonnée des deux côtés : défais les boutons pour libérer la mousse du milieu.', couleurs: 5, coups: 19, buts: { cages: true, jelly: true },
    en: 'A Customer All in Black', conte: ['« Du noir, toujours du noir ! » soupire la Nuit. Garance sort son mètre.', '"Black, always black!" sighs the Night. Garance takes out her tape measure.'],
    plan: [
      '   ___   ',
      '  _____  ',
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _,
      '__ ___ __'],
    fond: [N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'],
    sur: [N, N, N, N, N, N, '.KK...KK.', '.KK...KK.', '.KK...KK.', '.KK...KK.', N] },

  { nom: 'Le feu sous la grande cuve', idee: 'Les flammes s\'allument une à une et partent toutes ensemble : ensuite seulement, on peut casser la bûche.', couleurs: 5, coups: 22, buts: { lamps: true, crates: true },
    en: 'Fire Under the Big Vat', conte: ['Pour teindre la lumière, il faut une cuve bien chaude, et surtout de longs gants.', 'To dye light you need a very hot vat, and above all very long gloves.'],
    plan: [
      ' _______ ',
      '  _____  ',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      ' LLLLLLL ',
      '_3333333_'] },

  { nom: 'Le rouge d\'un ballon envolé', idee: 'La brume cache le ventre du ballon : du rouge pour la lever, puis gonfle ce qu\'elle cachait, le souffle frotte la mousse.', couleurs: 5, coups: 22, buts: { balloons: true, jelly: true },
    en: 'The Red of a Runaway Balloon', conte: ['Ce rouge vient d\'un ballon lâché un jour de fête. Il a mis trois ans à monter.', 'This red comes from a balloon let go at a party. It took three years to float up.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, 
      '__OO_OO__',
      _,
      '__OO_OO__',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  ____   ',
      '    ____ '],
    fond: [N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, '..JJJJ...', '....JJJJ.'],
    brume: { compte: [[0, 20]], zone: [N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N, N, N] } },

  { nom: 'La fermeture est coincée', idee: 'La fermeture éclair grimpe en zigzag : joue contre elle, tout en laissant de la place aux poules des deux poches.', couleurs: 5, coups: 24, poules: [[1, 7], [6, 7]], buts: { rails: true, golden: 18 },
    en: 'The Zipper Is Stuck', conte: ['Qui a mis des poules dans les poches ? « Pour les boutons dorés », dit Garance.', 'Who put hens in the pockets? "For the golden buttons," says Garance.'],
    plan: [
      '___   ___',
      '____ ____',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ '],
    rails: [[[3, 10], [3, 8], [5, 8], [5, 6], [3, 6], [3, 4], [5, 4], [5, 2]]] },

  { nom: 'Pas un seul biscuit dedans', idee: 'Tout le monde connaît cette boîte ! Fabrique des bonbons spéciaux sous le couvercle, puis envoie-les au fond.', couleurs: 5, coups: 24, buts: { tins: true, crates: true },
    en: 'Not a Single Cookie Inside', conte: ['Une boîte à biscuits ! La Nuit l\'ouvre : du fil et des aiguilles. Comme toujours.', 'A cookie tin! The Night opens it: thread and needles. As always.'],
    plan: [
      '     ____',
      '   ______',
      ' ________',
      '_______  ',
      '_____    ',
      _, _, _,
      '_________',
      '33ITTTI33',
      '33TITIT33'] },

  { nom: 'Le fer était trop chaud', idee: 'Le brun s\'étend sous la semelle : gratte-le à chaque coup, sans oublier les couleurs demandées par les deux malles.', couleurs: 5, coups: 21, coffres: [[1, 5, [0, 2, 3]], [6, 5, [1, 3, 4]]], buts: { choco: true, chests: true, jelly: true },
    en: 'The Iron Was Too Hot', conte: ['Ça sent le roussi ! Ourlet, le renard du ciel, jure qu\'il ne surveillait rien.', 'Something is burning! Ourlet, the sky fox, swears he was not watching it.'],
    plan: [
      '  ______ ',
      ' ________',
      ' __   ___',
      ' __   ___',
      ' ________',
      _, _, _,
      'XXXXXXXXX',
      'XXXXXXXXX',
      'XXXXXXXXX'],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 7. DIFFICILE
  { nom: 'L\'armoire aux mille étoffes', idee: 'Les clés ont glissé sous les pieds de l\'armoire : descends par le milieu, et garde des coups pour les étagères.', couleurs: 5, coups: 24, meche: 12, buts: { keys: true, jelly: true, timers: true },
    en: 'The Wardrobe of a Thousand Fabrics', conte: ['Dans l\'armoire : du vert sapin, du bleu lundi, et un jaune qui refuse de sortir.', 'In the wardrobe: pine green, Monday blue, and a yellow that refuses to come out.'],
    plan: [
      ' _______ ',
      _, _, _,
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      _,
      '333___333',
      'KK_   _KK'],
    fond: [N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N],
    sur: [N, '.tt...tt.', N, N, N, N, N, N, N, N, N] },

  // 8. REPOS
  { nom: 'Les pelotes à épingles ronflent', idee: 'Une pause : elles dorment chacune leur tour, il y en a toujours une de réveillée. Frotte le coussin en attendant.', couleurs: 5, coups: 19, buts: { hedgehogs: true, jelly: true },
    en: 'The Snoring Pincushions', conte: ['Garance pique une aiguille dans la pelote. La pelote dit « aïe ». C\'est un hérisson.', 'Garance sticks a pin in the pincushion. It says "ouch". It is a hedgehog.'],
    plan: [
      ' _  _  _ ',
      ' _  _  _ ',
      ' _______ ',
      _, _, _,
      'hHh___hHh',
      'HhH___HhH',
      _,
      ' _hHhHh_ ',
      '  _____  '],
    fond: [N, N, N, N, '..JJJJJ..', '..JJJJJ..', '...JJJ...', '...JJJ...', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'] },

  // --- On prend les mesures ---
  { nom: 'Mesurer la Nuit', idee: 'La couleur part du cœur et du bout du ruban : étale-la des deux côtés, les flacons ferment les virages du bas.', couleurs: 5, coups: 32, buts: { jam: 56, vases: true },
    en: 'Measuring the Night', conte: ['Tour de taille : quarante mille kilomètres. Garance va chercher un autre mètre.', 'Waist: forty thousand kilometers. Garance goes to fetch another tape measure.'],
    plan: [
      _, _,
      '__     __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ______',
      '__       ',
      'aa_____ee',
      'aa_____ee'],
    fond: ['cc.......', 'cc.......', N, '...ccc...', '...ccc...', '...ccc...', '...ccc...', '...cccccc', N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'L\'aurore vue d\'en haut', idee: 'L\'étoffe ondule et change de teinte au milieu : une couleur est roulée dans chaque creux, et les noix tiennent l\'ourlet.', couleurs: 5, coups: 19, buts: { treasures: true, jelly: true, nuts: true },
    en: 'The Aurora Seen from Above', conte: ['D\'ici, on voit toute l\'étoffe. La Nuit ne dit rien. Elle a oublié comment on parle.', 'From here you see the whole cloth. The Night is silent. She forgot how to speak.'],
    plan: [
      '_______  ',
      '________ ',
      ' ________',
      '  _______',
      '  _______',
      ' ________',
      '________ ',
      '_______  ',
      '_______  ',
      '__NNNNNN ',
      ' _NNNNNN_'],
    fond: [N, '.....JJJ.', '.....JJJJ', '.....JJJJ', '.....JJJJ', '..JJJJJ..', 'JJJJJJJ..', 'JJJ......', 'JJJ......', N, N],
    sur: [N, N, N, N, N, '..mmmmm..', '..mmmmm..', N, N, N, N],
    tresors: [[5, 1, 3, 2], [6, 3, 3, 2], [0, 6, 3, 2]] },

  // --- On coupe, on coud ---
  { nom: 'Le bleu d\'un vieux jean', idee: 'La lessive mousse au fond des jambes et les mites se sont cachées dans les poches : découds les genoux pour laisser monter les bulles.', couleurs: 5, coups: 20, buts: { flies: true, bubbles: true, cages: true },
    en: 'The Blue of Old Jeans', conte: ['Lavé cent fois, ce jean est devenu blanc. Son bleu ? Il est monté jusqu\'à nous !', 'Washed a hundred times, these jeans went white. Their blue? It rose up to us!'],
    plan: [
      _, _, _, _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      'UUUU UUUU',
      'UUUU UUUU'],
    sur: [N, 'bbb...bbb', 'bbb...bbb', 'bb.....bb', N, N, N, 'KKKK.KKKK', 'kkkk.kkkk', N, N] },

  { nom: 'Les grands ciseaux', idee: 'Tout passe par la vis, cachée dans la brume : du jaune pour la dégager, puis allume les anneaux et libère les lames.', couleurs: 5, coups: 28, buts: { lamps: true, cages: true },
    en: 'The Big Scissors', conte: ['Garance ferme les yeux, et clic ! Couper un morceau de ciel, ça ne se rattrape pas.', 'Garance shuts her eyes, and snip! You cannot uncut a piece of sky.'],
    plan: [
      '__     __',
      '___   ___',
      ' ___ ___ ',
      ' _______ ',
      '  _LLL_  ',
      ' _______ ',
      '_________',
      '_  ___  _',
      '_  ___  _',
      '_________',
      '_LL_ _LL_'],
    sur: ['kk.....kk', 'kkk...kkk', '.KKK.KKK.', N, N, N, N, N, N, N, N],
    brume: { compte: [[2, 14]], zone: [N, N, N, '..11111..', '..11111..', '..11111..', N, N, N, N, N] } },

  // 13. DIFFICILE
  { nom: 'Le fil est tout emmêlé', idee: 'Le fil serre le milieu de la bobine : les ballons sont coincés dans les deux joues du bas, leur souffle démêle aussi les derniers tours.', couleurs: 5, coups: 23, buts: { balloons: true, jelly: true },
    en: 'The Thread Is All Tangled', conte: ['« J\'ai juste tiré sur un petit bout », dit Ourlet, emballé comme un saucisson.', '"I only pulled one little end," says Ourlet, wrapped up like a parcel.'],
    plan: [
      _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      'OO_____OO',
      'OO_____OO'],
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, 'JJJ...JJJ', 'JJJ...JJJ'] },

  // 14. REPOS
  { nom: 'La machine pique droit', idee: 'Une pause : le tissu avance tout seul sous l\'aiguille, fabrique des rayés, ils nettoient le bras étroit et les œufs surprise du socle.', couleurs: 5, coups: 17, buts: { eggs: true, special: { r: 12 }, jelly: true },
    en: 'The Machine Sews Straight', conte: ['Tac tac tac ! La machine chante. Faux, mais avec beaucoup de cœur.', 'Tac tac tac! The machine is singing. Off key, but with all its heart.'],
    plan: [
      ' ________',
      '_________',
      '_________',
      '__    ___',
      ' _    ___',
      ' _    ___',
      _, _,
      'FFFFFFFFF',
      'FFFFFFFFF',
      'FFFFFFFFF'],
    fond: ['......JJJ', '......JJJ', '......JJJ', 'JJ....JJJ', '.J....JJJ', '.J....JJJ', N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'],
    tapis: [[6, 1]] },

  { nom: 'La moufle restée toute seule', idee: 'Une poule couve dans la paume : récolte ses œufs dorés, frotte le poignet et fais sortir les pompons par le bas.', couleurs: 5, coups: 24, cerises: 4, poules: [[2, 4]], buts: { cherries: 4, golden: 9, jelly: true },
    en: 'The Mitten Left All Alone', conte: ['Une moufle sans sa jumelle ? « Occupé ! » dit une poule, bien au chaud.', 'A mitten without its twin? "Occupied!" says a hen, nice and warm inside.'],
    plan: [
      ' ____    ',
      '______   ',
      '______   ',
      '______ __',
      '______ __',
      _, _,
      '________ ',
      ' ______  ',
      '________ ',
      '________ '],
    fond: [N, N, N, N, N, N, N, N, '.JJJJJJ..', 'JJJJJJJJ.', 'JJJJJJJJ.'] },

  // --- L'essayage ---
  { nom: 'Le mannequin retient son souffle', idee: 'Deux malles sur les épaules offrent des bonbons spéciaux : ouvre-les au bon moment, pour les boîtes en fer des hanches.', couleurs: 5, coups: 19, coffres: [[1, 2, [0, 3, 4]], [6, 2, [1, 2, 3]]], buts: { chests: true, tins: true },
    en: 'The Dummy Holds Its Breath', conte: ['Premier essayage. Le mannequin rentre le ventre. Il n\'en a pourtant pas.', 'First fitting. The dummy sucks in its tummy. It does not even have one.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _, _,
      'III___III',
      '   III   '] },

  // 17. SUPER DIFFICILE
  { nom: 'Tous les boutons sautent', idee: 'Perce le noir pour toucher les deux clés du bas : elles ouvrent les côtés, et les hérissons ne se laissent prendre que réveillés.', couleurs: 5, coups: 29, buts: { choco: true, hedgehogs: true, jelly: true, keys: true },
    en: 'All the Buttons Pop Off', conte: ['La Nuit a respiré trop fort. Baissez la tête : ça fait douze boutons en vol !', 'The Night breathed in too deeply. Duck! That is twelve buttons in flight!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '___ _ ___',
      '___ _ ___',
      '_________',
      'GGG _ GGG',
      'GGG _ GGG',
      'XXXhHhXXX',
      ' XXHhHXX ',
      '  KXXXK  '],
    fond: [N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', N, N, N] },

  // 18. REPOS
  { nom: 'La robe n\'ose pas sortir', idee: 'Une pause : du rouge et du bleu pour les parfums de la jupe, et un corsage à faire briller.', couleurs: 5, coups: 19, buts: { vases: true, jelly: true },
    en: 'The Dress Is Too Shy to Go Out', conte: ['« Et si, en couleurs, les enfants ne savaient plus quand dormir ? » dit la Nuit.', '"What if, in colors, children no longer know when to sleep?" says the Night.'],
    plan: [
      ' __   __ ',
      ' __   __ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _,
      '_________',
      'aaa___eee',
      'aaa___eee'],
    fond: [N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, '...JJJ...', '...JJJ...', '...JJJ...'] },

  // --- La doublure ---
  { nom: 'Noir dehors, couleurs dedans', idee: 'La couleur est au bout du pied et doit remonter toute la chaussette : les noix bouchent le talon, ouvre-les en deux coups de suite.', couleurs: 5, coups: 19, buts: { jam: 72, nuts: true },
    en: 'Black Outside, Colors Inside', conte: ['Ourlet retourne une chaussette. Garance s\'arrête net : « Mais oui ! Une doublure ! »', 'Ourlet turns a sock inside out. Garance freezes: "Of course! A lining!"'],
    plan: [
      '______   ',
      '______   ',
      '______   ',
      '______   ',
      '______   ',
      '_______  ',
      '________ ',
      'NNN______',
      'NNN______',
      'NNN______',
      ' _______ '],
    fond: [N, N, N, N, N, N, N, '.......cc', '.......cc', N, N] },

  // 20. GARDIEN
  { nom: 'La Nuit tourne sur elle-même', idee: 'La bobine valse avec elle : attrape les mites, découds la jupe pour laisser filer les bulles, et garde tes bonbons spéciaux pour la faire tourner.', couleurs: 5, coups: 17, geants: [[0, 4, 3, 2, 8, 'marche']], buts: { boss: 24, flies: true, bubbles: true, giants: true },
    en: 'The Night Twirls Around', conte: ['Elle est si contente qu\'elle tourne, et sa doublure se voit d\'en bas : une aurore !', 'She is so happy that she twirls, and her lining shows from below: an aurora!'],
    plan: [
      '______   ',
      '_______  ',
      '________ ',
      _, _, _, _, _,
      ' UUUUUUUU',
      '  UUUUUUU',
      '   UUUUUU'],
    sur: ['bbb......', 'bbbb.....', 'bbbbb....', N, N, N, '..KKKKKKK', '..KKKKKKK', N, N, N] },
];
