// Chapitre 79 « Éden Ananas » (1561 à 1580) : le pari des vies échangées.
// Anatole le paresseux vit la tête en bas et trouve que tout le monde se dépêche ; Vrille, le colibri, bat des ailes mille fois par gorgée et trouve
// qu'Anatole dort sa vie. Un matin, ils topent là : jusqu'au bal de ce soir, chacun vivra la journée de l'autre ! Le premier qui abandonne a perdu.
// La patte à trois doigts (1561), la branche où le monde est à l'envers (1562), l'escargot qui double Vrille (1563), les cent fleurs d'Anatole (1564),
// son nez coincé (1565), la cruche du petit déjeuner (1566), le tour de l'arbre (1567), le goûter (1568), le crocodile qui bâille (1569), Anatole et ses locataires (1570).
// L'après-midi, chacun prend goût à la vie de l'autre : le toucan (1571), les yeux dans l'étang (1572), la fermeture des fleurs (1573), la valse au ralenti (1574),
// la cosse (1575), le nœud de cérémonie (1576), la couronne (1577), le haut-de-forme (1578), le vol de Vrille (1579), et l'arbitre (1580) : Sa Majesté Tête-Bêche,
// l'ananas qui a une couronne à chaque bout et n'a jamais su où était l'endroit. Verdict : égalité, une couronne chacun.
// envers = vu depuis la branche d'Anatole (1562, 1570, 1580). Silhouettes = images, toutes différentes.
// Caisses : l'écorce de la branche (1562), le fond de l'ananas (1568), l'ourlet de la robe (1574), le bord du chapeau (1578). Géant : le museau d'Anatole (1570), et lui seul.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['chests', 'lamps'],
  couleurs: { cadre: '#ffdfea', ombre: '#7a1747', panneau: '#ec86ac', ciel: '#fffbe6', ciel2: '#ffe7a8', sol: '#8cc56f', contour: '#b0336a', carte: ['#ffc9dc', '#cf4a84'] },
  // Tête-Bêche : un ananas orange bien rond, ses écailles, et une couronne de feuilles à chaque bout
  embleme: '<path d="M50 32L24 22 36 19 31 4 44 13 50 0 56 13 69 4 64 19 76 22Z" fill="#17a08a" INK/><path d="M50 68L24 78 36 81 31 96 44 87 50 100 56 87 69 96 64 81 76 78Z" fill="#17a08a" INK/><ellipse cx="50" cy="50" rx="33" ry="27" fill="#ff9124" INK/><path d="M25 40L58 74M42 26L76 60M75 40L42 74M58 26L24 60" fill="none" stroke="#a8480c" stroke-width="5" stroke-linecap="round"/>',
};
export default [
  // --- Le matin : tope là ! ---
  { nom: 'Tope là, dit le colibri', idee: 'Une grande patte à trois doigts : les lampions attendent tous au creux de la paume, descends par les doigts et n\'oublie pas les deux bords.', couleurs: 5, coups: 18, buts: { lamps: true, jelly: true },
    en: 'High Five, Says the Hummingbird', conte: ['« Jusqu\'à ce soir, je vis ta vie et toi la mienne ! » Anatole met une minute à toper.', '"Until tonight, I live your life and you live mine!" Anatole takes a minute to high-five.'],
    plan: [
      '__ __ __ ',
      '__ __ __ ',
      '__ __ __ ',
      '________ ',
      _, _, _, _,
      'LLL___LLL',
      ' _______ ',
      '  _____  '],
    fond: [N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', 'JJJJJJJJJ', '.JJJJJJJ.', N] },

  { nom: 'Le ciel est en bas, tu verras', idee: 'Pends-toi à la branche : ici tout monte. L\'écorce s\'use par en dessous, et les deux coffres pendus attendent leurs couleurs.', couleurs: 5, coups: 24, envers: true, coffres: [[1, 5, [0, 2, 3]], [6, 5, [1, 2, 4]]], buts: { chests: true, crates: true },
    en: 'The Sky Is Down There', conte: ['Vrille se pend à la branche. « Et maintenant ? » « Maintenant, rien. C\'est tout l\'art. »', 'Vrille hangs from the branch. "Now what?" "Now, nothing. That is the whole art."'],
    plan: [
      '333333333',
      '333333___',
      '333______',
      _, _, _, _,
      ' ________',
      '  _______',
      '    _____',
      '      ___'] },

  { nom: 'Doublée par un escargot', idee: 'La coquille est dans la brume et le pied dans le chocolat : grignote en bas à chaque coup, la mousse de la coquille viendra après.', couleurs: 5, coups: 20, buts: { choco: true, jelly: true },
    en: 'Overtaken by a Snail', conte: ['Vrille avance au pas. Un escargot la double. Il s\'excuse, il est pressé.', 'Vrille goes at a crawl. A snail overtakes her. It says sorry, it is in a hurry.'],
    plan: [
      '  ____   ',
      ' ______ _',
      '_______ _',
      '_______ _',
      '_______ _',
      _, _, _,
      'XXXX__XXX',
      'XXXXXXXXX',
      ' XXXXXXX '],
    fond: [N, N, '.JJJJJ...', '.JJJJJ...', '.JJJJJ...', '.JJJJJ...', N, N, N, N, N],
    brume: { compte: [[4, 22]], zone: [N, N, '.11111...', '.11111...', '.11111...', '.11111...', N, N, N, N, N] } },

  { nom: 'Cent fleurs avant midi', idee: 'Deux pétales sont ouverts, deux sont fermés à clé : cherche les premiers trésors en haut, et casse les deux clés des coins pour les autres.', couleurs: 5, coups: 24, buts: { treasures: true, keys: true, jelly: true },
    en: 'A Hundred Flowers Before Noon', conte: ['Anatole a cent fleurs à saluer. À la deuxième, il demande où l\'on s\'assoit.', 'Anatole has a hundred flowers to greet. By the second, he asks where to sit.'],
    plan: [
      ' ___ ___ ',
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      '  _____  ',
      _,
      '_GGG_GGG_',
      '_GGG_GGG_',
      'KGGG_GGGK',
      ' GG   GG '],
    fond: [N, 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', N],
    sur: [N, N, N, N, N, N, 'KK.....KK', 'K.......K', 'K.......K', N, N],
    tresors: [[0, 1, 3, 2], [6, 1, 3, 2], [1, 7, 3, 2], [5, 7, 3, 2]] },

  { nom: 'Un gros nez dans une petite fleur', idee: 'Le tube de la fleur est plein de ballons : gonfle celui du haut, son souffle fait gonfler tous les autres, mais les abeilles filent sur la mousse des pétales.', couleurs: 5, coups: 19, buts: { flies: true, balloons: true, jelly: true },
    en: 'A Big Nose in a Small Flower', conte: ['Vrille a un long bec fin. Anatole a un gros nez rond. La fleur ne le rend plus.', 'Vrille has a long thin beak. Anatole has a big round nose. The flower will not give it back.'],
    plan: [
      '__  _  __',
      '___ _ ___',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  OOOOO  ',
      '  OOOOO  ',
      '   OOO   '],
    fond: [N, 'jjj...jjj', 'jjj...jjj', 'jjj...jjj', N, N, N, N, '..JJJJJ..', '..JJJJJ..', '...JJJ...'],
    sur: [N, 'bbb...bbb', 'bbb...bbb', 'bbb...bbb', 'bb.....bb', N, N, N, N, N, N] },

  { nom: 'La cruche du petit déjeuner', idee: 'La poule tient la cruche par le milieu : joue tout autour d\'elle, et sers les fioles du fond, rouges d\'un côté, jaunes de l\'autre.', couleurs: 5, coups: 24, poules: [[3, 5]], buts: { golden: 9, vases: true, jelly: true },
    en: 'The Breakfast Jug', conte: ['« Du nectar ? Moi je prends des œufs », dit Anatole. La poule est d\'accord.', '"Nectar? I will have eggs," says Anatole. The hen approves.'],
    plan: [
      '______   ',
      ' ________',
      ' _____ __',
      ' _____  _',
      _,
      _, _,
      '________ ',
      'aaa__ccc ',
      'aaa__ccc ',
      ' aa__cc  '],
    fond: [N, '.JJJJJ...', '.JJJJJ...', '.JJJJJ...', N, N, N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Le tour de l\'arbre en liane', idee: 'La liane fait le tour du tronc : colle tes coups au petit train, et réveille les hérissons des racines en passant.', couleurs: 5, coups: 26, rails: [[[1, 7], [1, 2], [7, 2], [7, 6]]], buts: { rails: true, hedgehogs: true },
    en: 'Round the Tree by Vine', conte: ['« Terminus ! » crie la liane. Anatole est revenu à son point de départ. Il est ravi.', '"Last stop!" cries the vine. Anatole is back where he started. He is delighted.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      _,
      '___   ___',
      '___   ___',
      '___   ___',
      _,
      '_hHhHhHh_',
      'HhHhHhHhH',
      'hHhH HhHh'] },

  // 8. REPOS
  { nom: 'L\'ananas du goûter', idee: 'Une pause : casse les noix en deux coups rapides, elles tiennent l\'écorce du fond.', couleurs: 5, coups: 20, buts: { nuts: true, crates: true },
    en: 'The Teatime Pineapple', conte: ['Même les parieurs font une pause. Une tranche pour lui, une goutte pour elle.', 'Even bettors take a break. A slice for him, a drop for her.'],
    plan: [
      '_  ___  _',
      '__ ___ __',
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      '_NNN_NNN_',
      ' NN222NN ',
      '  22222  '] },

  { nom: 'Le crocodile bâille aussi', idee: 'Ses dents sont en fer : fabrique tes bonbons spéciaux sur sa tête, les bulles remonteront dans sa gueule.', couleurs: 5, coups: 21, buts: { tins: true, bubbles: true, jelly: true },
    en: 'The Crocodile Yawns Too', conte: ['Vrille bâille, le crocodile bâille. On voit très bien le fond. C\'est propre.', 'Vrille yawns, the crocodile yawns. You can see right to the back. It is very clean.'],
    plan: [
      '_______  ',
      _, _, _,
      '_____    ',
      '____     ',
      _,
      '____TTTTT',
      '____TTTTT',
      '__UUUUUU_',
      ' UUUUUUU '],
    fond: [N, N, N, N, 'JJJJ.....', 'JJJJ.....', 'JJJJ.....', 'JJJJJJJJJ', 'JJJJJJJJJ', N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Anatole et ses locataires', idee: 'Il pend par les bras à une branche nouée de lianes : pars de la confiture de ses flancs, remonte jusqu\'aux nœuds, et chatouille-lui le museau.', couleurs: 5, coups: 29, envers: true, buts: { giants: true, cages: true, jam: 54 },
    en: 'Anatole and His Lodgers', conte: ['Dans le pelage d\'Anatole vivent onze papillons. Vrille reprend aussi les loyers.', 'Eleven moths live in Anatole\'s fur. Vrille has to collect the rent, too.'],
    plan: [
      _,
      _,
      '__     __',
      '__     __',
      _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: ['kkkkkkkkk', 'KKKKKKKKK', N, N, N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, 'cc.....cc', 'cc.....cc', N, N, N, N],
    geants: [[3, 5, 3, 3, 8]] },

  // --- L'après-midi : on y prend goût ---
  { nom: 'Le toucan garde les graines', idee: 'Deux coffres sous l\'aile, des lampions dans les pattes : ouvre un coffre d\'abord, ses bonbons spéciaux allumeront le reste.', couleurs: 5, coups: 22, coffres: [[1, 5, [0, 2, 3]], [4, 5, [1, 3, 4]]], buts: { lamps: true, chests: true, jelly: true },
    en: 'The Toucan Minds the Seeds', conte: ['« Deux graines par jour », dit le toucan. Anatole en gagne déjà trois. Il ralentit.', '"Two seeds a day," says the toucan. Anatole has three already. He slows down.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '______ __',
      '_______  ',
      '_______  ',
      '_______  ',
      'LLL_LLL  ',
      'LLL_LLL  ',
      '__   __  '],
    fond: ['..JJJJJ..', '..JJJJJ..', N, N, N, N, N, N, 'JJJ.JJJ..', 'JJJ.JJJ..', 'JJ...JJ..'] },

  { nom: 'Les yeux dans l\'étang', idee: 'L\'étang copie chacun de tes coups de l\'autre côté : joue là où il reste de la place, et le chocolat fondra des deux côtés à la fois.', couleurs: 5, coups: 18, miroir: true, buts: { choco: true, jelly: true },
    en: 'Eyes in the Pond', conte: ['Pour la première fois, Vrille reste assez longtemps pour voir son reflet. « Enchantée ! »', 'For the first time, Vrille stays long enough to see her reflection. "Pleased to meet you!"'],
    plan: [
      ' _______ ',
      _,
      '_  ___  _',
      '_  ___  _',
      _, _,
      '______XXX',
      '_____XXXX',
      'XX___XXXX',
      'XXXXXXXXX',
      ' XXXXXXX '],
    fond: [N, 'JJJ...JJJ', 'J.......J', 'J.......J', 'JJJ...JJJ', N, '......JJJ', '.....JJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.'] },

  // 13. DIFFICILE
  { nom: 'Les fleurs ferment à cinq heures', idee: 'Un gros cadenas : les deux clés sont nouées dans les coins, les abeilles filent par l\'anse. Ouvre d\'abord, ou chasse d\'abord ?', couleurs: 5, coups: 26, buts: { keys: true, flies: true, jelly: true },
    en: 'The Flowers Close at Five', conte: ['Cinq heures : les fleurs baissent le rideau. Anatole arrive, à cinq heures une.', 'Five o\'clock: the flowers pull down the shutters. Anatole arrives at one minute past.'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' __   __ ',
      ' __   __ ',
      _, _, _,
      '___GGG___',
      '___GGG___',
      '___GGG___',
      'K__GGG__K'],
    sur: [N, '.bb...bb.', '.bb...bb.', '.bb...bb.', '.bb...bb.', N, N, 'KK.....KK', 'KK.....KK', 'KK.....KK', N],
    fond: [N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', '...JJJ...'] },

  // 14. REPOS
  { nom: 'Une valse au ralenti', idee: 'Une pause : la brume est la jupe de la danseuse, elle se lève avec du rose et découvre un ourlet de bois.', couleurs: 5, coups: 23, buts: { crates: true, special: { r: 5 } },
    en: 'A Slow-Motion Waltz', conte: ['Un pas. Une sieste. Un pas. Vrille trouve que la musique est enfin jolie.', 'One step. A nap. One step. Vrille finds the music lovely at last.'],
    plan: [
      '  _ _ _  ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '_2222222_',
      '_2222222_'],
    brume: { compte: [[1, 14]], zone: [N, N, N, N, N, N, '..11111..', '..11111..', '..11111..', '.1111111.', N] } },

  // --- Le soir : on se prépare ---
  { nom: 'La cosse n\'en peut plus d\'attendre', idee: 'Une longue cosse penchée : les ballons tiennent le petit bout, les lianes ferment le gros bout où attendent les œufs.', couleurs: 5, coups: 18, buts: { eggs: true, balloons: true, jelly: true },
    en: 'The Pod Cannot Wait', conte: ['Les graines du feu d\'artifice s\'impatientent. « Encore cinq minutes », dit Anatole.', 'The firework seeds are getting restless. "Five more minutes," says Anatole.'],
    plan: [
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      _,
      'O________',
      'OO_______',
      ' O_______',
      '  FFFFFFF',
      '   FFFFFF',
      '    FFFFF'],
    sur: [N, N, N, N, N, '....KKKKK', '...KKKKKK', '...KKKKKK', N, N, N],
    fond: [N, N, N, N, N, N, N, N, '..JJJJJJJ', '...JJJJJJ', '....JJJJJ'] },

  { nom: 'Un nœud pour trois orteils', idee: 'Deux poules tirent chacune sur leur bout du nœud, les fioles sont dressées dans les deux boucles : garde le bleu pour la gauche et le rose pour la droite.', couleurs: 5, coups: 29, poules: [[2, 4], [5, 4]], buts: { vases: true, golden: 9 },
    en: 'A Bow Tie with Three Toes', conte: ['Nouer un nœud avec trois orteils prend une heure. Anatole a commencé hier.', 'Tying a bow with three toes takes an hour. Anatole started yesterday.'],
    plan: [
      '___   ___',
      '____ ____',
      _, _, _, _,
      _,
      'ee_____bb',
      'ee_____bb',
      'ee__ __bb',
      'ee_   _bb'] },

  // 17. SUPER DIFFICILE
  { nom: 'Qui portera la couronne ?', idee: 'Les lianes couvrent les noix, les noix tiennent la bande, les hérissons dorment sur les bulles : ouvre un seul côté jusqu\'en bas, puis l\'autre.', couleurs: 5, coups: 21, buts: { nuts: true, hedgehogs: true, bubbles: true },
    en: 'Who Will Wear the Crown?', conte: ['Une seule couronne pour deux têtes. Personne n\'a abandonné. Aïe.', 'Only one crown for two heads. Nobody has given up. Uh-oh.'],
    plan: [
      '_   _   _',
      '_   _   _',
      '__ ___ __',
      _, _, _, _,
      'NNN___NNN',
      'NNN___NNN',
      'hHhHhHhHh',
      ' UUUUUUU '],
    sur: ['K...K...K', 'K...K...K', N, N, N, 'KKK...KKK', 'KKK...KKK', N, N, N, N] },

  // 18. REPOS
  { nom: 'Le haut-de-forme du colibri', idee: 'Une pause : beaucoup de place en haut pour les bonbons spéciaux, du fer et du bois sur le bord du chapeau.', couleurs: 5, coups: 20, buts: { tins: true, crates: true },
    en: 'The Hummingbird\'s Top Hat', conte: ['Le chapeau est dix fois trop grand. Vrille s\'y installe : c\'est un très bon hamac.', 'The hat is ten times too big. Vrille settles in: it makes a very good hammock.'],
    plan: [
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _,
      '__TTTTT__',
      '222___222',
      '222___222'] },

  // --- Le bal ---
  { nom: 'Vrille vole au ralenti', idee: 'Les cerises du bec sortent vite, celles des ailes doivent descendre par la queue : coupe les lianes des deux longues plumes pour leur ouvrir le passage.', couleurs: 5, coups: 28, cerises: 4, buts: { cherries: 4, cages: true },
    en: 'Vrille Flies in Slow Motion', conte: ['Vrille plane, les ailes immobiles. Anatole, lui, court partout. Qui est qui ?', 'Vrille glides, wings still. Anatole runs about. Who is who?'],
    plan: [
      '  __   __',
      '  ___ ___',
      '  _______',
      '  _______',
      _, _,
      '  _______',
      '  _______',
      '  ___ ___',
      '  ___ ___',
      '  __   __'],
    sur: [N, N, N, N, N, N, N, N, '..kkk.kkk', '..KKK.KKK', '..kk...kk'] },

  // 20. GARDIEN
  { nom: 'Sa Majesté Tête-Bêche tranche', idee: 'Une couronne en haut, une en bas : ouvre ses deux coffres, polis ses deux couronnes, étale la confiture et garde tes plus beaux bonbons pour l\'arbitre.', couleurs: 5, coups: 25, envers: true, coffres: [[2, 5, [0, 2, 3]], [5, 5, [1, 2, 4]]], buts: { boss: 24, jam: 66, chests: true, jelly: true },
    en: 'His Majesty Topsy-Turvy Decides', conte: ['L\'arbitre a deux couronnes et n\'a jamais su où était l\'endroit. « Égalité ! Une chacun ! »', 'The referee has two crowns and no idea which way is up. "A tie! One each!"'],
    plan: [
      '_ __ __ _',
      _,
      '  _____  ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      '  _____  ',
      _,
      '_ __ __ _'],
    fond: ['J.JJ.JJ.J', 'JJJJJJJJJ', N, N, N, N, N, '.ccccccc.', N, 'JJJJJJJJJ', 'J.JJ.JJ.J'] },
];
