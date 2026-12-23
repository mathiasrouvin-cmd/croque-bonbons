// Chapitre 97 « Planète Bonbon » (1921 à 1940) : le voyageur qui n'avait jamais eu d'anniversaire.
// Sur la Planète Bonbon, chaque saison dure une heure. Une année entière en fait donc quatre, et tout le monde a son anniversaire six fois par jour !
// Les habitants, hauts comme un grain de riz, n'en peuvent plus de déballer des cadeaux (1). À midi, en plein printemps, se pose un visiteur, Largo, grand comme une colline.
// Ambroisine, l'ambassadrice, lui ouvre la douane (2), puis l'ambassade, où il ne passe qu'un sourcil (3). Date de naissance ? Il rougit. Chez lui, une année dure trois cents ans :
// son premier anniversaire n'est pas encore arrivé. Ambroisine lui fait visiter les saisons (4 à 8), il pose son chapeau et il fait nuit (9), il voit la planète d'un seul coup d'œil (10),
// l'hiver passe (11), il ouvre sa malle (12). Alors elle a une idée : une grande horloge fait tourner la planète, il suffit de la remonter très, très fort (13).
// On répète la fanfare (14), on monte le gâteau (15), on livre les bougies (16), et le siècle qui manque défile en une heure (17).
// On se cache (18), Largo souffle (19), et comme il manque une bougie à sa taille, c'est le Grand Volcan qui se dévoue (20).
// Silhouettes = images : le cadeau et son nœud, les deux guérites, l'ambassade à colonnes, la tulipe, les volcans jumeaux, le placard à quatre casiers, la maison à l'envers, la feuille morte,
// le haut-de-forme, le globe sur son pied, le bonhomme de neige, la malle entrouverte, l'engrenage, le tambour et ses baguettes, le gâteau, le camion, le lacet des saisons, le buisson en pot, la tête de Largo, le Grand Volcan.
// Caisses : les coins du cadeau (1), le bas du tambour (14), le pot du buisson (18), et nulle part ailleurs. Géants : le cœur de la tulipe (4) et le petit volcan qui se promène (19).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['lamps', 'balloons'],
  couleurs: { cadre: '#ffd3c4', ombre: '#8c2f3c', panneau: '#ee8d7c', ciel: '#fff4ef', ciel2: '#ffd9cf', sol: '#7cc4b4', contour: '#b84a4e', carte: ['#ffc0ae', '#dc6a68'] },
  // le Grand Volcan déguisé en bougie : un cône turquoise, un glaçage crème qui coule, une grosse flamme orange
  embleme: '<path d="M8 94L36 46H64L92 94Z" fill="#159a9c" INK/><path d="M36 46H64L78 70Q72 80 66 69 60 62 56 74 50 88 44 74 40 62 34 69 28 80 22 70Z" fill="#fff3d6" INK/><path d="M50 3Q74 24 64 40 58 50 50 50 42 50 36 40 28 26 50 3Z" fill="#ff7a1f" INK/><path d="M50 24Q60 35 55 42 50 47 45 42 40 35 50 24Z" fill="#ffe36b"/>',
};
export default [
  // --- Une heure de printemps ---
  { nom: 'Joyeux anniversaire, encore !', idee: 'Un gros cadeau et son ruban de ballons : gonfle-les par le haut et les côtés, leur souffle fera sauter les deux coins de l\'emballage.', couleurs: 5, coups: 21, buts: { balloons: true, crates: true },
    en: 'Happy Birthday, Again!', conte: ['Ici, l\'année dure quatre heures. Ambroisine a six anniversaires par jour. Ouf !', 'Here, a year lasts four hours. Ambroisine has six birthdays a day. Phew!'],
    plan: [
      ' ___ ___ ',
      ' _ ___ _ ',
      '  _____  ',
      _, _, _,
      _,
      _,
      '33_OOO_33',
      '33_OOO_33',
      '333OOO333'] },

  { nom: 'Rien à déclarer ?', idee: 'La barrière de la douane coupe la route : ouvre-la par un bout, puis allume les lanternes des deux guérites jusqu\'à la dernière.', couleurs: 5, coups: 25, buts: { cages: true, lamps: true },
    en: 'Anything to Declare?', conte: ['Un visiteur se pose : Largo, grand comme une colline. Le douanier lève la tête. Longtemps.', 'A visitor lands: Largo, as big as a hill. The customs officer looks up. And up.'],
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      _, _, _, _, _,
      'LLL___LLL',
      'LLL_ _LLL',
      ' __   __ '],
    sur: [N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', N, N, N, N] },

  { nom: 'L\'ambassade est un peu petite', idee: 'Déroule le tapis rouge le long du mur et du fronton, et lève la brume de la grande porte pour faire briller le hall.', couleurs: 5, coups: 24, buts: { rails: true, jelly: true },
    en: 'The Embassy Is a Bit Small', conte: ['« Entrez donc ! » dit Ambroisine. Largo essaie. Il ne passe qu\'un sourcil.', '"Do come in!" says Ambroisine. Largo tries. Only one eyebrow fits.'],
    plan: [
      '    _    ',
      '  _____  ',
      _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _],
    fond: [N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '..jjjjj..', '..jjjjj..'],
    rails: [[[0, 8], [0, 3], [8, 3]]],
    brume: { compte: [[1, 17]], zone: [N, N, N, N, N, '...111...', '...111...', '...111...', '...111...', '..11111..', '..11111..'] } },

  { nom: 'Le printemps ferme dans une heure', idee: 'Tout ce que tu joues à gauche se répète à droite : éteins les pétards des pétales et des feuilles deux par deux, puis ouvre le cœur de la tulipe.', couleurs: 5, coups: 20, miroir: true, meche: 11, geants: [[3, 3, 3, 2, 8]], buts: { timers: true, giants: true, jelly: true },
    en: 'Spring Closes in an Hour', conte: ['Vite, une tulipe ! Dans dix minutes, elle sera déjà en vacances d\'été.', 'Quick, a tulip! In ten minutes it will already be on summer vacation.'],
    plan: [
      '_   _   _',
      '__ ___ __',
      _, _, _, _,
      ' _______ ',
      '   ___   ',
      '__ ___ __',
      _,
      ' _______ '],
    sur: [N, N, 'tt.....tt', N, N, N, N, N, 'tt.....tt', N, N],
    fond: [N, N, N, N, N, N, N, '...JJJ...', 'JJ.JJJ.JJ', 'JJJJJJJJJ', '.JJJJJJJ.'] },

  // --- Une heure d'été ---
  { nom: 'Des œufs déjà cuits', idee: 'Une poule couve sur chaque volcan : fais-la pondre, fabrique des bonbons spéciaux dans la vallée, et sers-toi d\'eux pour les boîtes du fond.', couleurs: 5, coups: 26, poules: [[1, 4], [6, 4]], buts: { golden: 12, tins: true, jelly: true },
    en: 'Eggs, Already Cooked', conte: ['Ici, les poules couvent sur des volcans. L\'œuf sort dur, avec une pincée de sel.', 'Here, hens nest on volcanoes. The egg comes out boiled, with a pinch of salt.'],
    plan: [
      ' _     _ ',
      '___   ___',
      '____ ____',
      _, _, _, _, _, _,
      'TTT___TTT',
      'III___III'],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'] },

  { nom: 'Le placard aux quatre saisons', idee: 'Une saison par casier : en haut les coffres veulent des couleurs, en bas le chocolat garde les clés. Quel casier ouvrir en premier ?', couleurs: 5, coups: 23, coffres: [[1, 2, [0, 2, 4]], [6, 2, [1, 2, 3]]], buts: { chests: true, choco: true, keys: true },
    en: 'The Four Seasons Cupboard', conte: ['Une saison par casier, bien pliée. L\'été a fondu sur les autres.', 'One season per shelf, neatly folded. Summer has melted all over the others.'],
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      '____ ____',
      'XXGG GGXX',
      'XXGG GGXX',
      'XXXX XXXX',
      'KXXX XXXK'] },

  // 7. DIFFICILE
  { nom: 'Au sud, on marche sur la tête', idee: 'La maison est à l\'envers et tout tombe vers le haut : frotte le toit en bas, et guette les hérissons réveillés de chaque côté de la porte.', couleurs: 5, coups: 20, envers: true, buts: { hedgehogs: true, jelly: true },
    en: 'Down South, We Walk Upside Down', conte: ['La planète est ronde, alors au sud tout pend. Même la soupe. Même les hérissons.', 'The planet is round, so down south everything hangs. Even soup. Even hedgehogs.'],
    plan: [
      'hHh   hHh',
      'HhH   HhH',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    fond: [N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..', '...JJJ...'] },

  // --- Une heure d'automne ---
  // 8. REPOS
  { nom: 'Une heure de feuilles mortes', idee: 'Une pause : du rouge d\'un côté de la feuille, du jaune de l\'autre, et des noix à ouvrir en deux coups de suite dans la tige.', couleurs: 5, coups: 21, buts: { vases: true, nuts: true },
    en: 'One Hour of Falling Leaves', conte: ['L\'automne tombe d\'un coup, à quatorze heures précises. Vite, un râteau !', 'Autumn falls all at once, at two o\'clock sharp. Quick, a rake!'],
    plan: [
      '    _    ',
      '  _____  ',
      '_ _____ _',
      _, _, _,
      'aaa___ccc',
      'aaa___ccc',
      ' aaNNNcc ',
      '   NNN   ',
      '   ___   '] },

  { nom: 'Largo pose son chapeau, il fait nuit', idee: 'La confiture coule du ruban : étale-la sur tout le chapeau, et gratte la mousse du haut et des bords pour trouver ce qu\'il cache.', couleurs: 5, coups: 24, buts: { treasures: true, jam: 68 },
    en: 'Largo Puts Down His Hat, Night Falls', conte: ['Il a juste posé son chapeau. Dessous, tout le quartier s\'est mis en pyjama.', 'He only put down his hat. Underneath, the whole neighborhood got into pajamas.'],
    plan: [
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ '],
    fond: ['..JJJJJ..', '..JJJJJ..', N, '..ccccc..', N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N],
    sur: [N, N, N, N, N, N, N, 'KKK...KKK', 'KKK...KKK', 'KKK...KKK', N],
    tresors: [[2, 0, 5, 2], [0, 7, 3, 3], [6, 7, 3, 3]] },

  // 10. LE GRAND TABLEAU
  { nom: 'La planète en un coup d\'œil', idee: 'Deux continents d\'œufs surprise tournent sur un globe : casse-les pour laisser monter les bulles coincées dans le pied.', couleurs: 5, coups: 21, buts: { eggs: true, bubbles: true, jelly: true },
    en: 'The Planet at a Glance', conte: ['Vue de l\'épaule de Largo, elle tient tout entière. « Je vois ma cuisine ! »', 'From Largo\'s shoulder, you can see all of it. "I can see my kitchen!"'],
    plan: [
      '   ___   ',
      ' _______ ',
      _,
      '_FFF_____',
      '_FFFF_FF_',
      '__FF_FFFF',
      '__F__FFF_',
      ' _______ ',
      '   UUU   ',
      '  UUUUU  ',
      ' UUUUUUU '],
    sur: [N, N, N, N, N, N, N, '.KKKKKKK.', N, N, N],
    fond: [N, N, 'JJJJJJJJJ', '.JJJJ....', '.JJJJJJJJ', '.JJJJJJJJ', '.JJJJJJJJ', N, '...JJJ...', '..JJJJJ..', '.JJJJJJJ.'] },

  // --- Une heure d'hiver ---
  { nom: 'Il gèle jusqu\'à seize heures', idee: 'Les abeilles se serrent dans l\'écharpe du bonhomme de neige : attrape-les avant qu\'elles ne filent, puis gonfle les ballons à ses pieds.', couleurs: 5, coups: 19, buts: { flies: true, balloons: true, jelly: true },
    en: 'Freezing Until Four O\'Clock', conte: ['Le bonhomme de neige a une heure pour vivre sa vie. Il demande une écharpe et un ballon.', 'The snowman has one hour to enjoy himself. He asks for a scarf and a balloon.'],
    plan: [
      '   ___   ',
      '  _____  ',
      '  _____  ',
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      'OOO___OOO',
      ' OO___OO '],
    sur: [N, N, N, N, '.bbbbbbb.', 'bbbbbbbbb', N, N, N, N, N],
    fond: ['...JJJ...', '..JJJJJ..', '..JJJJJ..', '...JJJ...', N, N, N, N, '..JJJJJ..', 'JJJJJJJJJ', '.JJ...JJ.'] },

  { nom: 'La malle aux deux siècles', idee: 'Défais les deux grosses sangles pour atteindre les lampions par les côtés : ils attendent tous le dernier, au fond.', couleurs: 5, coups: 26, buts: { cages: true, lamps: true },
    en: 'The Two-Century Trunk', conte: ['Deux cents ans de souvenirs. Mais pas une bougie : « Je n\'ai jamais eu d\'anniversaire. »', 'Two hundred years of keepsakes. Not one candle: "I have never had a birthday."'],
    plan: [
      ' _______ ',
      _, _,
      '__     __',
      _, _, _,
      '___LLL___',
      '___LLL___',
      '___LLL___',
      '___   ___'],
    sur: [N, N, N, N, N, '.kk...kk.', '.kk...kk.', '.KK...KK.', '.KK...KK.', '.KK...KK.', N] },

  // 13. DIFFICILE
  { nom: 'Qui remonte la planète ?', idee: 'Le cœur de l\'engrenage est dans la brume et bouche la chute des cerises : lève-la avec du rose, puis frotte et fais descendre.', couleurs: 5, coups: 24, cerises: 4, buts: { cherries: 4, jelly: true },
    en: 'Who Winds Up the Planet?', conte: ['Une horloge fait tourner la planète. « Et si on la remontait très, très fort ? »', 'A clock makes the planet spin. "What if we wound it up really, really hard?"'],
    plan: [
      '__ ___ __',
      _,
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      _,
      '__ ___ __'],
    fond: [N, N, N, '...JJJ...', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '...JJJ...', N, N, N],
    sur: [N, N, N, N, N, N, N, N, N, '.kkkkkkk.', N],
    brume: { compte: [[1, 20]], zone: [N, N, N, '...111...', '..11111..', '..11111..', '..11111..', '...111...', N, N, N] } },

  // --- Une fête à sa taille ---
  // 14. REPOS
  { nom: 'La fanfare tient dans un dé', idee: 'Une pause en musique : deux baguettes au-dessus d\'un tambour au chocolat, frappe où tu veux, mais frappe souvent.', couleurs: 5, coups: 18, buts: { choco: true, crates: true },
    en: 'The Band Fits in a Thimble', conte: ['Seize musiciens, un tambour grand comme une lentille, et un seul morceau.', 'Sixteen musicians, a drum the size of a lentil, and only one tune.'],
    plan: [
      '_       _',
      '__     __',
      '___   ___',
      ' _______ ',
      _, _, _,
      'XXX___XXX',
      'XXXXXXXXX',
      'XXXXXXXXX',
      ' 2222222 '] },

  { nom: 'Un gâteau plus haut que les nuages', idee: 'Le glaçage change de couleur au milieu du gâteau : choisis le bon moment pour jouer près des deux poules, et frotte le socle.', couleurs: 5, coups: 23, poules: [[0, 7], [7, 7]], buts: { golden: 15, jelly: true },
    en: 'A Cake Higher Than the Clouds', conte: ['Il faut mille œufs. Les poules se regardent. « On va avoir besoin d\'un café. »', 'It takes a thousand eggs. The hens look at each other. "We will need coffee."'],
    plan: [
      '  _ _ _  ',
      '  _ _ _  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _, _],
    sur: [N, N, N, N, '.mmmmmmm.', '.mmmmmmm.', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'] },

  { nom: 'Trois cents bougies à livrer', idee: 'Les clés sont coincées dans la cabine, les bougies au fond du camion : garde les bonbons spéciaux des coffres pour percer les boîtes.', couleurs: 5, coups: 21, coffres: [[4, 1, [0, 2, 3]], [7, 1, [1, 3, 4]]], buts: { tins: true, keys: true, chests: true, jelly: true },
    en: 'Three Hundred Candles to Deliver', conte: ['« Trois cents bougies ? Signez là. » Le livreur n\'a pas prévu d\'échelle.', '"Three hundred candles? Sign here." The delivery man did not bring a ladder.'],
    plan: [
      '   ______',
      '   ______',
      ' ________',
      ' ________',
      _, _,
      '____GGGGG',
      '____GGGGG',
      '____TTTTT',
      'K___TTTTT',
      ' K_   __ '],
    sur: [N, N, N, N, N, N, N, N, 'KKKK.....', '.KKK.....', N],
    fond: [N, N, N, N, N, N, '....JJJJJ', '....JJJJJ', '....JJJJJ', '....JJJJJ', '......JJ.'] },

  // 17. SUPER DIFFICILE
  { nom: 'Quatre cents saisons en une heure', idee: 'Les saisons défilent en lacet : le tapis amène les bonbons d\'un virage à l\'autre, et les hérissons du fond ne se laissent prendre que réveillés.', couleurs: 5, coups: 22, buts: { hedgehogs: true, vases: true, jelly: true },
    en: 'Four Hundred Seasons in an Hour', conte: ['L\'horloge s\'emballe ! Maillot, bonnet, maillot, bonnet… Ambroisine garde les deux.', 'The clock goes wild! Swimsuit, hat, swimsuit, hat… Ambroisine wears both.'],
    plan: [
      _, _,
      '______   ',
      '______   ',
      _, _,
      '   ______',
      '   ______',
      'bbbHhHddd',
      'bbbhHhddd',
      'bbbHhHddd'],
    fond: [N, N, 'JJJJJJ...', 'JJJJJJ...', N, N, '...JJJJJJ', '...JJJJJJ', '...JJJ...', '...JJJ...', '...JJJ...'],
    sur: [N, N, 'KKKKKK...', 'KKKKKK...', N, N, '...KKKKKK', '...KKKKKK', N, N, N],
    tapis: [[4, 1]] },

  // 18. REPOS
  { nom: 'Chut, il arrive', idee: 'Une pause : toute la planète se cache derrière un buisson. Deux yeux de confiture brillent dans le feuillage : étale-les partout, puis casse le pot.', couleurs: 5, coups: 19, buts: { jam: 66, crates: true },
    en: 'Shh, He\'s Coming', conte: ['Toute la planète s\'est cachée derrière un seul buisson. Le buisson pouffe.', 'The whole planet is hiding behind a single bush. The bush is giggling.'],
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      '   ___   ',
      '  22222  ',
      '  22222  '],
    fond: [N, N, N, '.cc...cc.', '.cc...cc.', N, N, N, N, N, N] },

  { nom: 'Trois cents ans, ça se souffle', idee: 'Le petit volcan se promène sur le grand sourire de Largo : prépare ton coup double, une noix à moitié ouverte se referme vite.', couleurs: 5, coups: 24, geants: [[0, 5, 2, 2, 8, 'marche']], buts: { nuts: true, giants: true },
    en: 'Three Hundred Years to Blow Out', conte: ['Largo gonfle les joues. Partout sur la planète, on s\'accroche aux meubles.', 'Largo puffs up his cheeks. All over the planet, people hold on to the furniture.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '_  ___  _',
      '_  ___  _',
      _, _, _,
      'NN_____NN',
      'NNNNNNNNN',
      ' _NNNNN_ '] },

  // 20. GARDIEN
  { nom: 'Le Grand Volcan fait la bougie', idee: 'Les lampions tiennent les bulles au fond : allume-les tous pour libérer la montée, et garde tes bonbons spéciaux pour souffler le Volcan.', couleurs: 5, coups: 20, buts: { boss: 24, lamps: true, bubbles: true, flies: true },
    en: 'The Great Volcano Plays the Candle', conte: ['Voilà une bougie à sa taille ! Fais un vœu, Largo. On recommence dans quatre heures ?', 'Now that is a candle his size! Make a wish, Largo. Same again in four hours?'],
    plan: [
      '  _   _  ',
      '  __ __  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      'LLLL_LLLL',
      'UUUU_UUUU',
      'UUUU_UUUU'],
    sur: [N, N, '..bbbbb..', '.bbbbbbb.', '.bbbbbbb.', N, N, '.KKK.KKK.', N, N, N] },
];
