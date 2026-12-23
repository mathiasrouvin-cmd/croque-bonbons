// Chapitre 44 « Prairie Coquelicot » (861 à 880) : Colette la coccinelle a perdu ses œufs.
// Un coup de vent les a fait rouler dans l'herbe. Les fourmis, qui ramassent tout ce qui est rond et bien rangé, les ont chargés dans leur petit train.
// Colette remonte la ligne à hauteur d'insecte : les brins d'herbe, la poule, les pucerons, la cousine Lulu, le mulot (861-865), le petit train et la brume (866-867),
// le goûter du papillon (868), le pissenlit (869), la fourmilière en coupe (870), le miroir, l'escargot, le poulailler (871-873), la « tondeuse » (874), les lacets (875),
// les greniers des fourmis (876-877), un bain (878), les œufs, enfin, dans un nid bien chaud (879) et la Reine, qui couvait le dernier en croyant bien faire (880).
// Silhouettes = images : une poule (862), une feuille (863), un coquelicot (864), une fourmi (865), une locomotive (866), un papillon (868), une coccinelle (871),
// un escargot (872), une pelouse en pente (874), un nid (879), une couronne (880). Caisses : seulement 862, 865, 873 et 878.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['rails', 'bubbles'],
  couleurs: { cadre: '#eef7bd', ombre: '#55751a', panneau: '#b9d968', ciel: '#fffbe8', ciel2: '#ffdccb', sol: '#a9cf6c', contour: '#c8472b', carte: ['#ffb79c', '#dc5538'] },
  // Colette vue de dessus : une grosse carapace orange à pois, une tête noire, deux antennes
  embleme: '<path d="M40 20Q36 6 24 6M60 20Q64 6 76 6" fill="none" stroke="#2b1a2e" stroke-width="7" stroke-linecap="round"/><path d="M26 38C24 6 76 6 74 38Z" fill="#3a2540" INK/><ellipse cx="50" cy="60" rx="42" ry="35" fill="#ff6a1f" INK/><path d="M50 26V94" fill="none" stroke="#2b1a2e" stroke-width="6"/><g fill="#2b1a2e"><circle cx="31" cy="47" r="8"/><circle cx="69" cy="47" r="8"/><circle cx="24" cy="68" r="7"/><circle cx="76" cy="68" r="7"/><circle cx="39" cy="77" r="7"/><circle cx="61" cy="77" r="7"/></g>',
};
export default [
  // --- À hauteur d'insecte ---
  { nom: 'Colette a perdu ses œufs', idee: 'Les gouttes de rosée remontent entre les brins d\'herbe, et la file de fourmis les emporte de côté : vise là où elles vont passer.', couleurs: 5, coups: 16, buts: { bubbles: true, collect: { 0: 78, 3: 78 } },
    en: 'Colette Has Lost Her Eggs', conte: ['Un coup de vent, et hop ! Les œufs de Colette la coccinelle ont roulé dans l\'herbe.', 'One gust of wind, and whoosh! Colette the ladybug\'s eggs rolled into the grass.'],
    plan: [
      '_   _   _',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _,
      'UUUU_UUUU',
      'UUUU_UUUU',
      'UUUU_UUUU',
      'UUUU_UUUU'],
    tapis: [[4, 1]] },

  { nom: 'Une poule dans les fleurs', idee: 'La poule pond dès qu\'on joue autour d\'elle ; sous son ventre, la paille du nid cède et lui fait de la place.', couleurs: 5, coups: 25, buts: { golden: 9, crates: true },
    en: 'A Hen Among the Flowers', conte: ['« Des œufs ? J\'en ai plein ! » dit la poule. Ils sont dix fois trop gros.', '"Eggs? I have plenty!" says the hen. They are ten times too big.'],
    plan: [
      ' ___     ',
      '____    _',
      '____   __',
      ' ________',
      _, _, _, _,
      ' 1111111 ',
      ' 2222222 ',
      '  __ __  '],
    poules: [[3, 5]] },

  { nom: 'La feuille aux pucerons', idee: 'Le miellat part de la pointe de la feuille : il faut les clés de l\'autre pointe pour l\'étaler jusque derrière la porte.', couleurs: 5, coups: 24, buts: { jam: 79, keys: true },
    en: 'The Greenfly Leaf', conte: ['Les pucerons n\'ont rien vu : ils ont du miellat plein les lunettes.', 'The greenflies saw nothing: they have honeydew all over their glasses.'],
    plan: [
      '______   ',
      '_______  ',
      '________ ',
      _,
      '___GGG___',
      '___GGG___',
      '___GGG___',
      _,
      ' ________',
      '  ____KKK',
      '   ___KKK'],
    fond: ['ccc......', 'ccc......', N, N, N, N, N, N, N, N, N],
    sur: [N, N, N, N, N, N, N, '......KKK', '......KKK', '..KKKK...', '...KKK...'] },

  { nom: 'Le cœur du coquelicot', idee: 'Au cœur de la fleur dort une grosse coccinelle qui lance un cadeau à chaque chatouille : sers-t\'en pour ouvrir les pétales noués.', couleurs: 5, coups: 23, buts: { cages: true, giants: true },
    en: 'The Heart of the Poppy', conte: ['Qui ronfle dans le coquelicot ? La cousine Lulu ! Chatouillons-la un peu.', 'Who is snoring in the poppy? Cousin Lulu! Let\'s tickle her a little.'],
    plan: [
      ' ___ ___ ',
      '____ ____',
      _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _,
      '____ ____',
      ' ___ ___ '],
    sur: [N, N, 'KKK...KKK', 'KKK...KKK', N, N, N, 'KKK...KKK', 'KKK...KKK', 'KKK...KKK', N],
    geants: [[3, 4, 3, 3, 8, 'cadeau']] },

  { nom: 'Une taille de fourmi', idee: 'La fourmi a la taille si fine que tout passe par là : ouvre une noix, puis frappe encore avant qu\'elle ne se referme.', couleurs: 5, coups: 25, buts: { nuts: true, crates: true },
    en: 'The Waist of an Ant', conte: ['Une fourmi passe avec dix noix sur le dos. « Des œufs ? Voyez le petit train ! »', 'An ant goes by with ten nuts on her back. "Eggs? Ask at the little train!"'],
    plan: [
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      '22_____22',
      '22NNNNN22',
      '22NNNNN22'] },

  // --- La ligne des fourmis ---
  { nom: 'La fourmi chef de gare', idee: 'La locomotive avance quand on joue contre elle ; ses roues cachent deux trésors sous la mousse, et les abeilles font la vapeur.', couleurs: 5, coups: 25, buts: { rails: true, treasures: true, flies: true },
    en: 'The Stationmaster Ant', conte: ['« En voiture ! » Ici, tout ce qui est rond voyage en train. Même les œufs ?', '"All aboard!" Here, everything round travels by train. Even eggs?'],
    plan: [
      '__   ____',
      '__   ____',
      '___  ____',
      _, _, _, _, _, _, _,
      '___   ___'],
    sur: [N, '.....bbbb', '.....bbbb', '.....bbbb', '.....bbbb', N, N, N, N, 'kkk...kkk', 'kkk...kkk'],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'],
    tresors: [[0, 8, 3, 3], [6, 8, 3, 3]],
    rails: [[[0, 5], [8, 5]]] },

  // 7. DIFFICILE
  { nom: 'Le tour de la flaque', idee: 'Le train contourne la flaque pendant que la brume cache la mousse des deux rives : lève la rive où le train va arriver.', couleurs: 5, coups: 23, buts: { rails: true, jelly: true },
    en: 'Around the Puddle', conte: ['Une flaque ! Pour une coccinelle, c\'est la mer. Avec la brume, on n\'en voit pas le bout.', 'A puddle! To a ladybug, it is the sea. And in this fog, there is no end to it.'],
    plan: [
      ' _______ ',
      _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _,
      '____ ____'],
    fond: [N, N, N, N, N, N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ'],
    rails: [[[2, 7], [2, 3], [6, 3], [6, 7]]],
    brume: { compte: [[2, 15], [4, 16]], zone: [N, N, N, N, N, N, N, N, '1111.2222', '1111.2222', '1111.2222'] } },

  // 8. REPOS
  { nom: 'Goûter sur quatre ailes', idee: 'Une pause : quatre ailes, quatre paniers, et chacun s\'ouvre avec les couleurs de ses rubans.', couleurs: 5, coups: 20, buts: { chests: true, jelly: true },
    en: 'A Snack on Four Wings', conte: ['Le papillon invite tout le monde à goûter. La nappe ? Ses ailes, bien sûr.', 'The butterfly invites everyone for a snack. The tablecloth? His wings, of course.'],
    plan: [
      '___   ___',
      '____ ____',
      _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _, _,
      '____ ____',
      '___   ___'],
    coffres: [[1, 2, [0, 2, 3]], [6, 2, [1, 3, 4]], [1, 7, [1, 4]], [6, 7, [0, 2]]],
    fond: ['JJJ...JJJ', N, '...jjj...', '...jjj...', '...jjj...', '...jjj...', '...jjj...', '...jjj...', '...jjj...', N, 'JJJ...JJJ'] },

  { nom: 'Les parachutes du pissenlit', idee: 'Gonfle les aigrettes en haut de la tige, garde leur souffle pour les hérissons : au pied, il y en a toujours un de réveillé.', couleurs: 5, coups: 20, buts: { balloons: true, hedgehogs: true },
    en: 'The Dandelion\'s Parachutes', conte: ['Vu d\'en haut, on trouverait mieux. Colette souffle… et décolle avec le pissenlit !', 'The view is better from above. Colette blows… and takes off with the dandelion!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '_OO___OO_',
      '_OO___OO_',
      _,
      ' _______ ',
      '   ___   ',
      '   ___   ',
      ' HHh_hHH ',
      'HHh___hHH'] },

  // --- Le grand tableau ---
  { nom: 'La fourmilière en coupe', idee: 'Un puits au milieu, quatre chambres de fioles dans la terre : creuse d\'un côté sans laisser la terre reboucher l\'autre.', couleurs: 5, coups: 21, buts: { choco: true, vases: true },
    en: 'Inside the Anthill', conte: ['Tout en bas : la cuisine, la crèche, la salle de bal. Et cent mille « bonjour ! ».', 'Down below: the kitchen, the nursery, the ballroom. And a hundred thousand hellos!'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _,
      'XXX___XXX',
      'aaaX_Xccc',
      'aaaX_Xccc',
      'XXXXXXXXX',
      'bbbbXdddd'] },

  // --- Les voisins ---
  { nom: 'Les points de la coccinelle', idee: 'Six gros points de mousse sur deux ailes fermées : les bulles remontent chaque aile, éclate-les au passage d\'un point.', couleurs: 5, coups: 22, buts: { jelly: true, bubbles: true },
    en: 'The Ladybug\'s Spots', conte: ['Colette compte ses points dans une goutte : un, deux… Il y en a un de travers !', 'Colette counts her spots in a dewdrop: one, two… One of them is crooked!'],
    plan: [
      '  _   _  ',
      '  _____  ',
      ' _______ ',
      _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      ' UUU UUU ',
      '  UU UU  '],
    fond: [N, N, '.JJ...JJ.', '.JJ...JJ.', N, 'JJ.....JJ', 'JJ.....JJ', N, '..JJ.JJ..', '..JJ.JJ..', N] },

  { nom: 'L\'escargot prend son temps', idee: 'Sa traînée de sucre part de la queue et doit couvrir tout l\'escargot : contourne ou casse la grosse coquille, puis libère la tête, bien rentrée derrière ses barreaux.', couleurs: 5, coups: 18, buts: { jam: 82, giants: true, cages: true },
    en: 'The Snail Takes His Time', conte: ['« J\'ai vu passer vos œufs ! » dit l\'escargot. « Quand ça ? » « En avril. »', '"I saw your eggs go by!" says the snail. "When?" "In April."'],
    plan: [
      '  ___  __',
      ' _____ __',
      '______ __',
      _, _, _, _, _, _, _,
      ' ________'],
    fond: [N, N, N, N, N, N, N, N, N, 'ccc......', '.cc......'],
    sur: [N, '.......KK', '.......KK', '......KKK', '......KKK', '......KKK', N, N, N, N, N],
    geants: [[2, 4, 3, 3, 8]] },

  // 13. DIFFICILE
  { nom: 'Le poulailler sur pilotis', idee: 'Deux poules, des ronces tout autour et les planches des pilotis en dessous : libère d\'abord le côté où les œufs dorés tomberont.', couleurs: 5, coups: 33, buts: { golden: 9, crates: true, cages: true },
    en: 'The Henhouse on Stilts', conte: ['« Chut, on couve ! » Colette vérifie sous chaque plume. Rien. Et ça chatouille.', '"Shh, we\'re brooding!" Colette checks under every feather. Nothing. And it tickles.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _,
      '2_ ___ _2',
      '2_ ___ _2',
      '2_ ___ _2'],
    sur: [N, N, N, N, '...kkk...', '...kkk...', 'kkk...kkk', N, N, N, N],
    poules: [[1, 4], [6, 4]] },

  // 14. REPOS
  { nom: 'La tondeuse arrive !', idee: 'L\'herbe est rase à gauche, haute à droite : pousse la machine en avant, et occupe-toi en chemin des graines qui vont éclater.', couleurs: 5, coups: 18, meche: 14, buts: { rails: true, timers: true, collect: { 3: 76 } },
    en: 'Here Comes the Mower!', conte: ['Crrr, crrr… la tondeuse ! Ah non : c\'est une vache qui prend son goûter.', 'Crunch, crunch… the mower! Oh no, it is just a cow having her snack.'],
    plan: [
      '       __',
      '     ____',
      '   ______',
      ' ________',
      _, _, _, _, _, _, _],
    sur: [N, N, N, N, '......ttt', '......ttt', N, N, N, 'ttt......', 'ttt......'],
    rails: [[[0, 7], [5, 7], [5, 2], [8, 2]]] },

  { nom: 'Le sentier en lacets', idee: 'Le sentier tourne deux fois et le train aussi : les ronces bouchent chaque virage, dégage celui qui l\'attend.', couleurs: 5, coups: 24, buts: { rails: true, cages: true },
    en: 'The Winding Trail', conte: ['Le train zigzague : la fourmi qui a posé les rails suivait un moucheron.', 'The train zigzags: the ant who laid the tracks was following a gnat.'],
    plan: [
      _, _, _,
      '______   ',
      '______   ',
      _, _,
      '   ______',
      '   ______',
      _, _],
    sur: [N, 'KKK......', 'KKK......', 'KKK......', N, N, '......KKK', '......KKK', '......KKK', '......KKK', N],
    rails: [[[8, 2], [5, 2], [5, 5], [3, 5], [3, 9], [1, 9]]] },

  { nom: 'La croisée des galeries', idee: 'Les clés sont tout en bas, sous les noix ; les portes de gauche et de droite s\'ouvriront ensemble sur la mousse.', couleurs: 5, coups: 25, buts: { nuts: true, keys: true, jelly: true },
    en: 'The Tunnel Crossroads', conte: ['À gauche, le grenier. À droite, l\'autre grenier. Les fourmis sont prévoyantes.', 'On the left, the pantry. On the right, the other pantry. Ants plan ahead.'],
    plan: [
      '  _____  ',
      '  _____  ',
      _, _, _,
      'GG_____GG',
      'GG_____GG',
      'GG_____GG',
      '__NNNNN__',
      '  NNNNN  ',
      '  KNNNK  '],
    fond: [N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'La chambre aux provisions', idee: 'Les cerises doivent traverser deux greniers embrumés, puis un nuage d\'abeilles : quelle couleur cueillir d\'abord pour leur ouvrir la voie ?', couleurs: 5, coups: 24, cerises: 4, buts: { cherries: 4, flies: true, jelly: true },
    en: 'The Storeroom', conte: ['Cerises, miettes, un bouton de culotte… Tout est rangé par taille. Mais pas d\'œufs.', 'Cherries, crumbs, a trouser button… All sorted by size. But no eggs.'],
    plan: [
      _, _,
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      '__ ___ __',
      '__ ___ __',
      _, _],
    sur: [N, N, N, N, N, N, N, 'bb.....bb', 'bb.....bb', 'bbb...bbb', N],
    fond: [N, N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N, N, N, N],
    brume: { compte: [[0, 14], [3, 14]], zone: [N, N, N, N, '1111.2222', '1111.2222', '1111.2222', N, N, N, N] } },

  // 18. REPOS
  { nom: 'Bain de rosée', idee: 'Une grosse goutte où tout change de couleur : attends le bon reflet, et les cailloux du fond partent tout seuls.', couleurs: 5, coups: 19, buts: { crates: true, collect: { 1: 80 } },
    en: 'Dewdrop Bath', conte: ['Une goutte, un brin de mousse, et Colette frotte derrière les antennes.', 'One dewdrop, a bit of foam, and Colette scrubs behind her antennae.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      ' 2222222 ',
      '  33333  '],
    sur: [N, N, N, N, '...mmm...', '..mmmmm..', '..mmmmm..', '...mmm...', N, N, N] },

  // --- Retrouvailles ---
  { nom: 'Bien au chaud dans le nid', idee: 'Les œufs sont au creux du nid, sous une couverture de hérissons ; les deux paniers du bord offrent de quoi l\'ouvrir plus vite.', couleurs: 5, coups: 19, buts: { eggs: true, hedgehogs: true, chests: true },
    en: 'Snug in the Nest', conte: ['Les voilà ! Les fourmis les ont bordés, avec un hérisson pour veilleuse.', 'There they are! The ants tucked them in, with a hedgehog for a night light.'],
    plan: [
      '__     __',
      '__     __',
      '___   ___',
      _, _, _,
      '__hHhHh__',
      'HhHhHhHhH',
      ' HhHHHhH ',
      ' FFFFFFF ',
      '  FFFFF  '],
    coffres: [[0, 3, [0, 1, 3]], [7, 3, [1, 2, 4]]] },

  // 20. GARDIEN
  { nom: 'Sa Majesté la Fourmi', idee: 'La Reine se cache derrière la terre et ses fioles royales : gonfle les ballons de sa couronne et garde les bonbons spéciaux pour elle.', couleurs: 5, coups: 20, buts: { boss: 24, vases: true, choco: true },
    en: 'Her Majesty the Ant', conte: ['La Reine couvait le dernier. Crac ! « Maman ? » Elle en pleure dans sa couronne.', 'The Queen was keeping the last one warm. Crack! "Mama?" She weeps into her crown.'],
    plan: [
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _,
      '_OO___OO_',
      _,
      'aaaa_eeee',
      'aaaa_eeee',
      'aaaXXXeee',
      'XXXXXXXXX',
      'XXXXXXXXX'] },
];
