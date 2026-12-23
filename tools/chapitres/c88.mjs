// Chapitre 88 « Alpage Yaourt » (1741 à 1760) : le yaourt qui n'arrivait pas à dormir.
// Un yaourt, ça ne se fabrique pas, ça s'endort. Il faut du lait, un ferment, une couverture, et une journée sans le moindre bruit. Or Honorat, le vacher,
// vient de remplir le plus grand pot de l'alpage… sur la montagne la plus bruyante du monde ! Avec sa nièce Clarine, il part donc tout faire taire : les cloches (1742),
// les chèvres acrobates du chalet (1743), les bidons (1744), le train à crémaillère (1745), le cor des Alpes (1746), l'écho du tunnel (1747). On chuchote dans les trèfles (1748),
// on met des chaussons aux bourdons (1749), et la montagne entière retient son souffle (1750). Même Anicet, le facteur, descend de son vélo qui couine (1751) ; les petits pots
// attendent (1752), les vaches marchent en chaussettes (1753), le soleil se couche sans bruit (1754). On soulève le couvercle : toujours liquide (1755) !
// Tout ce silence l'inquiète : sa berceuse à lui, c'était le vacarme. Alors on rend les grelots (1756), on rebat le tambour (1757), on fait un feu (1758), on lui tricote un bonnet (1759)…
// et il s'endort enfin, en ronflant plus fort que tout le monde (1760).
// Silhouettes = images : le bol et sa cuillère (1), la cloche (2), le chalet et sa cheminée (3), le bidon à anses (4), la crémaillère (5), le cor (6), la montagne percée (7), le trèfle (8),
// les deux chaussons (9), les deux sommets (10), le vélo (11), l'étagère (12), la vache (13), le soleil et son reflet (14), le couvercle levé (15), le grelot (16), le tambour et ses baguettes (17),
// la flamme (18), le bonnet et son pompon (19), le dormeur en bonnet de nuit (20).
// Caisses : la chaussette du cor (6) et les pneus du vélo (11), rien d'autre. Géants : le pot qui se promène (7), le pot au coin du feu (18).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['bubbles', 'keys'],
  couleurs: { cadre: '#e4f1ff', ombre: '#23507e', panneau: '#86b7e2', ciel: '#f1f9ff', ciel2: '#d3ebf7', sol: '#8fc873', contour: '#3a71a8', carte: ['#c4e2f8', '#7db98a'] },
  // un pot de yaourt en grès : le ventre turquoise, le yaourt blanc qui coule du bord, une grande cuillère de bois plantée dedans
  embleme: '<path d="M54 40L76 8" fill="none" stroke="#4a2410" stroke-width="17" stroke-linecap="round"/><path d="M54 40L76 8" fill="none" stroke="#e08a3a" stroke-width="9" stroke-linecap="round"/><path d="M14 42H86L78 86Q76 95 66 95H34Q24 95 22 86Z" fill="#1f8f96" INK/><path d="M10 34Q10 26 20 26H80Q90 26 90 34V48Q90 56 82 56 75 56 74 49 72 44 66 49V64Q66 72 58 72 50 72 50 64V54Q46 48 40 54 38 62 30 62 22 62 22 54 10 54 10 44Z" fill="#fffdf4" INK/>',
};
export default [
  // --- Le matin : plus un bruit ! ---
  { nom: 'Un yaourt, ça s\'endort', idee: 'Le lait frémit au fond du bol : fais éclater les bulles qui remontent, et lisse la crème du milieu pendant qu\'elles passent.', couleurs: 5, coups: 20, buts: { bubbles: true, jelly: true },
    en: 'Yogurt Needs Its Sleep', conte: ['Du lait, un ferment, une couverture. « Et maintenant, silence ! » dit Honorat.', 'Milk, a culture, a blanket. "And now, silence!" says Honorat the cowherd.'],
    plan: [
      '       __',
      '      ___',
      '     ___ ',
      _, _, _, _, _,
      ' UUUUUUU ',
      ' UUUUUUU ',
      '  UUUUU  '],
    fond: [N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N] },

  { nom: 'Vingt cloches au vestiaire', idee: 'La cloche est emmaillotée de laine et son battant est un ballon : gonfle celui du milieu, son souffle dénouera les deux flancs.', couleurs: 5, coups: 20, buts: { balloons: true, cages: true },
    en: 'Twenty Bells in the Cloakroom', conte: ['Clarine décroche les cloches. Les vaches se sentent toutes nues.', 'Clarine takes off the cowbells. The cows feel rather undressed.'],
    plan: [
      '  _____  ',
      ' __   __ ',
      ' __   __ ',
      '  _____  ',
      ' _______ ',
      _, _,
      '___OOO___',
      _, _,
      '   OOO   '],
    sur: [N, N, N, N, N, 'KK.....KK', 'KKK...KKK', 'KKK...KKK', 'KKKK.KKKK', 'KKK...KKK', N] },

  { nom: 'Des claquettes sur le toit de tôle', idee: 'Les chèvres dansent sur le toit et les clés attendent au pied des murs : ouvre la porte du chalet avant d\'y passer le balai.', couleurs: 5, coups: 20, buts: { keys: true, flies: true, jelly: true },
    en: 'Tap Dancing on the Tin Roof', conte: ['Les chèvres répètent leur numéro. « Juste le final ! » Il dure une heure.', 'The goats are rehearsing. "Just the finale!" It lasts an hour.'],
    plan: [
      '   _  __ ',
      '  ___ __ ',
      ' _______ ',
      _, _,
      ' _______ ',
      ' __GGG__ ',
      ' __GGG__ ',
      ' __GGG__ ',
      'K__GGG__K',
      'KK_____KK'],
    sur: [N, N, '.bbbbbbb.', '.bbbbbbb.', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '..JJJJJ..'] },

  { nom: 'Trois bidons qui font gling', idee: 'Les deux coffres du ventre offrent des bonbons spéciaux : ouvre-les tôt, le fer du fond ne craint rien d\'autre.', couleurs: 5, coups: 19, coffres: [[1, 5, [0, 2, 4]], [6, 5, [1, 3, 4]]], tresors: [[2, 0, 5, 2], [3, 6, 3, 2]], buts: { treasures: true, tins: true, chests: true },
    en: 'Three Milk Cans Going Clink', conte: ['Gling, gling, gling. Honorat leur met des moufles. Pof, pof, pof.', 'Clink, clink, clink. Honorat puts mittens on them. Puff, puff, puff.'],
    plan: [
      '  _____  ',
      '  _____  ',
      '   ___   ',
      _,
      '_ _____ _',
      _,
      _,
      ' _______ ',
      ' _______ ',
      ' II___II ',
      ' II___II '],
    fond: ['..JJJJJ..', '..JJJJJ..', N, N, N, N, '...JJJ...', '...JJJ...', N, N, N] },

  { nom: 'Le petit train à dents', idee: 'La crémaillère grimpe jusqu\'au sommet en trois marches : joue collé aux rails, et n\'oublie pas la poule du chef de gare.', couleurs: 5, coups: 20, rails: [[[0, 7], [2, 7], [2, 5], [4, 5], [4, 3], [6, 3], [6, 1], [8, 1]]], poules: [[6, 6]], buts: { rails: true, golden: 12 },
    en: 'The Little Train with Teeth', conte: ['Tac, tac, tac ! « Montez sur la pointe des roues », supplie Clarine.', 'Clack, clack, clack! "Please climb on the tips of your wheels," begs Clarine.'],
    plan: [
      '      ___',
      '      ___',
      '    _____',
      '    _____',
      '  _______',
      '  _______',
      _, _, _, _, _] },

  { nom: 'Une chaussette dans le cor', idee: 'La myrtille part de l\'embouchure et doit couler jusqu\'au pavillon : débouche-le vite, sinon elle n\'aura nulle part où aller.', couleurs: 5, coups: 22, buts: { jam: 63, crates: true },
    en: 'A Sock in the Alphorn', conte: ['Une chaussette ne suffit pas. Il en faut douze. Honorat rentre pieds nus.', 'One sock is not enough. It takes twelve. Honorat walks home barefoot.'],
    plan: [
      '____     ',
      '____     ',
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      _,
      ' ________',
      '  _______',
      '   222222',
      '   222222'],
    fond: ['cc.......', 'cc.......', N, N, N, N, N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Le tunnel répète tout', idee: 'L\'écho en chocolat repousse dès qu\'on l\'oublie, et le pot se promène juste au-dessus : perce la montagne sans lui tourner le dos.', couleurs: 5, coups: 25, geants: [[0, 4, 2, 2, 7, 'marche']], buts: { choco: true, giants: true, jelly: true },
    en: 'The Tunnel Repeats Everything', conte: ['« Chut ! » dit Clarine. « CHUT ! CHUT ! CHUT ! » répond le tunnel, ravi.', '"Hush!" says Clarine. "HUSH! HUSH! HUSH!" replies the delighted tunnel.'],
    plan: [
      '    _    ',
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      'XXX___XXX',
      'XXX   XXX',
      'XXX   XXX',
      'XXX___XXX'],
    fond: [N, N, N, N, N, N, N, N, 'jjj...jjj', 'jjj...jjj', 'jjjJJJjjj'] },

  // 8. REPOS
  { nom: 'On chuchote dans les trèfles', idee: 'Une pause à plat ventre : le vent pousse deux rangées en sens contraire, frappe chaque noix deux fois de suite, et garde tes bonbons rayés pour les plus basses.', couleurs: 5, coups: 19, tapis: [[2, 1], [6, -1]], buts: { nuts: true, special: { r: 5 } },
    en: 'Whispering in the Clover', conte: ['On croque des noix sans faire crac. C\'est très long. C\'est très bon.', 'They eat walnuts without a crunch. It is very slow. It is very good.'],
    plan: [
      ' ___ ___ ',
      _,
      _,
      '_NNN_NNN_',
      '  _____  ',
      _,
      _,
      '_NNN_NNN_',
      '_NNN NNN_',
      '    __   ',
      '     __  '] },

  { nom: 'Des chaussons pour les bourdons', idee: 'Le miroir enfile les deux chaussons d\'un seul geste : joue en face de la brume pour nettoyer la laine que tu ne peux pas toucher.', couleurs: 5, coups: 22, miroir: true, buts: { jelly: true, special: { r: 6 } },
    en: 'Slippers for the Bumblebees', conte: ['Bzzz, ça compte aussi ! Six chaussons par bourdon, Clarine tricote depuis midi.', 'Bzzz counts as noise too! Six slippers per bee, Clarine has knitted since noon.'],
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '___   ___',
      '___   ___',
      '____ ____',
      '____ ____',
      '____ ____',
      ' __   __ '],
    fond: [N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N],
    brume: { compte: [[2, 14], [3, 14]], zone: [N, '1111.....', '1111.....', '1111.....', N, N, N, '.....2222', '.....2222', '.....2222', N] } },

  // 10. LE GRAND TABLEAU
  { nom: 'La montagne retient son souffle', idee: 'La neige brille sur les deux sommets, les sapins gardent les versants et les hérissons ronflent dans la vallée : choisis ton versant.', couleurs: 5, coups: 28, buts: { hedgehogs: true, vases: true, jelly: true },
    en: 'The Mountain Holds Its Breath', conte: ['Plus une cloche, plus un pas. On entend un flocon se poser. « Chut, toi ! »', 'Not a bell, not a step. You can hear a snowflake land. "Hush, you!"'],
    plan: [
      ' _     _ ',
      '___   ___',
      '____ ____',
      _, _, _,
      'ddd___ddd',
      'ddd___ddd',
      'dddhHhddd',
      ' hHhHhHh ',
      '  HhHhH  '],
    fond: ['.J.....J.', 'JJJ...JJJ', 'JJJJ.JJJJ', N, N, N, N, N, N, N, N] },

  // --- L'après-midi : sur la pointe des pieds ---
  { nom: 'Le vélo du facteur couine', idee: 'Quatre lampions au moyeu de chaque roue, des pneus en gaufrette dessous : allume les huit, le dernier est toujours le plus loin.', couleurs: 5, coups: 26, buts: { lamps: true, crates: true },
    en: 'The Postman\'s Bike Squeaks', conte: ['Anicet porte son vélo sur le dos. Le vélo trouve ça très confortable.', 'Anicet carries his bike on his back. The bike finds it most comfortable.'],
    plan: [
      ' ___  ___',
      '  __  __ ',
      _, _, _,
      '____ ____',
      '____ ____',
      '_LL_ _LL_',
      '_LL_ _LL_',
      '1111 1111',
      ' 22   22 '] },

  { nom: 'Les petits pots attendent leur tour', idee: 'Six pots sur deux étagères, des ballons sous celle du bas : gonfle-les par le milieu, leur souffle fera briller la rangée entière.', couleurs: 5, coups: 26, buts: { balloons: true, jelly: true },
    en: 'The Little Pots Wait Their Turn', conte: ['« C\'est à nous ? » chuchotent les petits pots. Pas encore. « Et là ? »', '"Is it our turn?" whisper the little pots. Not yet. "What about now?"'],
    plan: [
      ' _  _  _ ',
      '__ ___ __',
      '__ ___ __',
      _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _,
      _,
      'OOO___OOO'],
    fond: [N, 'jj.jjj.jj', 'jj.jjj.jj', N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N, N, N] },

  // 13. DIFFICILE
  { nom: 'Le troupeau sur la pointe des sabots', idee: 'Les chaussettes de la vache retiennent les bulles sous ses pieds : retire-les par le haut, patte après patte, et tout remontera.', couleurs: 5, coups: 27, buts: { cages: true, bubbles: true },
    en: 'The Herd on Tiptoe', conte: ['Quatre chaussettes par vache, et Marguerite veut les siennes assorties.', 'Four socks per cow, and Marguerite insists on a matching set.'],
    plan: [
      '_  _     ',
      '____     ',
      '____    _',
      _, _, _, _,
      ' ________',
      ' ___  ___',
      ' ___  ___',
      ' UUU  UUU'],
    sur: [N, N, N, N, N, N, N, '.KKK..KKK', '.KKK..KKK', '.KKK..KKK', N] },

  // 14. REPOS
  { nom: 'Le soleil se couche sans bruit', idee: 'Les lucioles s\'allument dans le soleil et le lac en garde le reflet : cueille-les, et fais briller l\'eau jusqu\'en bas.', couleurs: 5, coups: 20, buts: { flies: true, jelly: true },
    en: 'The Sun Sets Without a Sound', conte: ['Le ciel est si beau qu\'on voudrait applaudir. On applaudit avec un doigt.', 'The sky is so lovely you want to clap. They clap with one finger.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      '  _____  ',
      _,
      '  _____  ',
      ' _______ ',
      '   ___   '],
    sur: [N, N, N, '.bbbbbbb.', '.bbbbbbb.', N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, '..JJJJJ..', 'JJJJJJJJJ', '..JJJJJ..', '.JJJJJJJ.', '...JJJ...'] },

  // --- Le soir : tout ce silence l'inquiète ---
  { nom: 'Toujours liquide !', idee: 'Le couvercle est levé mais le cœur du pot est verrouillé : les deux coffres aident à atteindre les clés, rangées tout au fond.', couleurs: 5, coups: 22, coffres: [[0, 5, [0, 3, 4]], [7, 5, [1, 2, 4]]], buts: { keys: true, chests: true, jelly: true },
    en: 'Still Runny!', conte: ['On soulève le couvercle : deux grands yeux ouverts. Il n\'a pas dormi du tout !', 'They lift the lid: two wide open eyes. It has not slept a wink!'],
    plan: [
      '    _    ',
      ' _______ ',
      _,
      '   ___   ',
      _,
      _,
      _,
      '__GGGGG__',
      '__GGGGG__',
      'K_GGGGG_K',
      ' KGGGGGK '],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'] },

  { nom: 'Rendez-leur leurs grelots', idee: 'Les grelots dorment sous un couvercle de fer : fabrique tes bonbons spéciaux dans le haut, lâche-les près de la fente, et les œufs suivront.', couleurs: 5, coups: 20, buts: { tins: true, eggs: true },
    en: 'Give Them Back Their Jingles', conte: ['Sa berceuse, c\'était le vacarme ! Clarine court rouvrir la malle aux grelots.', 'The racket was its lullaby! Clarine runs to open the trunk of jingle bells.'],
    plan: [
      '   ___   ',
      '   _ _   ',
      '  _____  ',
      ' _______ ',
      _, _,
      'II_____II',
      'IIII_IIII',
      'FFFF FFFF',
      ' FFF FFF ',
      '  FF FF  '] },

  // 17. SUPER DIFFICILE
  { nom: 'Et maintenant, tous ensemble !', idee: 'Les poules battent la mesure sur le tambour : le sirop part du cœur, les cerises des baguettes, et il faut tout mener de front.', couleurs: 5, coups: 25, cerises: 4, poules: [[1, 5], [6, 5]], buts: { golden: 15, jam: 68, cherries: 4 },
    en: 'And Now, All Together!', conte: ['Cloches, cor, train, chèvres, tambour, poules : une, deux, une, deux… BOUM !', 'Bells, horn, train, goats, drum, hens: one, two, one, two… BOOM!'],
    plan: [
      '__     __',
      '___   ___',
      ' ___ ___ ',
      _, _, _, _, _, _,
      _,
      ' _______ '],
    fond: [N, N, N, N, N, N, N, '...ccc...', N, N, N] },

  // 18. REPOS
  { nom: 'Le feu crépite, tant mieux', idee: 'Une pause au chaud : les étincelles changent de couleur à chaque coup, sers-t\'en pour réchauffer le pot posé sur les braises.', couleurs: 5, coups: 18, geants: [[3, 7, 3, 2, 8]], buts: { giants: true, special: { r: 9, w: 3 } },
    en: 'The Fire Crackles, and So Much the Better', conte: ['Crac ! fait la bûche. Le yaourt bâille. « Encore », souffle Clarine à la bûche.', 'Crack! goes the log. The yogurt yawns. "Again," Clarine whispers to the log.'],
    plan: [
      '    _    ',
      '   __    ',
      '   ___ _ ',
      ' _ _____ ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, N, '..mmmmm..', '..mmmmm..', '..mmmmm..', N, N, N, N] },

  { nom: 'Une maille à l\'endroit, tout à l\'envers', idee: 'Le bonnet se tricote de bas en haut, et tout y monte : le chocolat s\'est pris dans la pointe et dans le pompon, défais-le avant qu\'il ne grandisse.', couleurs: 5, coups: 22, envers: true, buts: { choco: true, jelly: true },
    en: 'Knit One, Turn Everything Upside Down', conte: ['Honorat tient le modèle à l\'envers. Le bonnet monte, le tricoteur aussi.', 'Honorat holds the pattern upside down. The hat goes up, and so does he.'],
    plan: [
      '  XXXX   ',
      ' XXXXXX  ',
      'XXXXXXXX ',
      'XX____XXX',
      '______ XX',
      '______ XX',
      '______ __',
      '______   ',
      '________ ',
      '________ ',
      '________ '],
    fond: ['..JJJJ...', '.JJJJJJ..', 'JJJJJJJJ.', N, N, N, N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Le Grand Yaourt ronfle enfin', idee: 'Borde-le à coups de bonbons spéciaux : lève la couverture de brume, réveille un hérisson à la fois, et garde les noix pour la fin.', couleurs: 5, coups: 25, buts: { boss: 18, nuts: true, hedgehogs: true },
    en: 'The Great Yogurt Snores at Last', conte: ['RRRon… pschhh ! Plus fort que les cloches et le cor réunis. Bonne nuit, tout le monde.', 'ZZZ… pshhh! Louder than the bells and the horn put together. Good night, all.'],
    plan: [
      '      __ ',
      '   _____ ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      '__hHhHh__',
      '__HhHhH__',
      ' NN___NN ',
      ' NN___NN '],
    brume: { compte: [[1, 20]], zone: [N, N, N, N, N, N, '..11111..', '..11111..', '..11111..', N, N] } },
];
