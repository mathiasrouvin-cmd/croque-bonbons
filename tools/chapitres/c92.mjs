// Chapitre 92 « Nébuleuse Sucrée » (1821 à 1840) : l'étoile qui posait des questions avant de naître.
// Au milieu d'un nuage de barbe à papa, il y a une pouponnière d'étoiles. Bérénice, tisseuse de brume, y couve douze œufs. Ce soir, onze étoiles sont prêtes ;
// la douzième, du fond de sa coquille, veut d'abord savoir. Alors Bérénice répond à tout, et chaque niveau est une question, dessinée par le plateau :
// le nuage (1), la bobine de fil (2), le chandail (3), le papillon du miroir (4), le fauteuil de la doyenne (5), la locomotive des départs (6), la serrure (7), le biberon (8),
// le lit à baldaquin (9), Cumula la baleine des nuages, son jet et sa queue (10). Puis les peurs : l'escalier du vide (11), la poupée gigogne (12), le cheval de poussière noire (13) ;
// les envies : la grande étoile (14), la palette (15), la cloche (16). Les onze autres naissent sous leur couronne (17), et la voix se fait toute petite, blottie dans un cœur (18).
// C'est là que Bérénice tend l'oreille : l'œuf se fend, et il y a deux voix dedans (19) ! Une étoile double : elles ne se décidaient pas, car elles voulaient sortir ensemble (20).
// Caisses : le socle du biberon (8) et la pointe du cœur (18) seulement. Géant : la baleine en peluche de la doyenne (5), seul du chapitre.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['nuts', 'eggs'],
  couleurs: { cadre: '#ffd6ea', ombre: '#7d2a68', panneau: '#e59ac8', ciel: '#fff1f8', ciel2: '#f6cfe6', sol: '#a98fd0', contour: '#ad4a93', carte: ['#ffc4e2', '#c866a8'] },
  // Cumula, la baleine des nuages : un gros corps violet, un ventre crème, la queue levée, un petit nuage de sucre citron en guise de jet
  embleme: '<path d="M70 52Q80 48 79 34 64 32 62 18 77 14 84 25 90 13 98 20 98 34 88 36 92 62 74 78 56 92 34 88 6 84 5 60 6 38 34 37 56 37 70 52Z" fill="#6a4fd0" INK/><path d="M7 66Q34 74 62 70 52 88 34 87 12 84 7 66Z" fill="#fff1d2" INK/><path d="M31 40V26" fill="none" INK/><path d="M14 28A9 9 0 0 1 17 11 13 13 0 0 1 41 9 10 10 0 0 1 48 28Z" fill="#fff1a8" INK/><circle cx="25" cy="54" r="6" fill="#3a1024"/><circle cx="23" cy="52" r="2" fill="#fff"/>',
};
export default [
  // --- Les premières questions ---
  { nom: 'C\'est où, en haut ?', idee: 'Les œufs dorment au creux du nuage derrière leur rideau : libère les deux clés prises dans les mailles, chaque flanc a la sienne.', couleurs: 5, coups: 21, buts: { keys: true, eggs: true, cages: true },
    en: 'Which Way Is Up?', conte: ['Dans la pouponnière d\'étoiles, un œuf parle. « En haut, c\'est où ? » Bérénice sourit.', 'In the star nursery, an egg speaks up. "Which way is up?" Bérénice smiles.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      'K_FFFFF_K',
      ' _FFFFF_ '],
    sur: [N, N, N, N, N, 'KK.....KK', 'KK.....KK', 'KK.....KK', 'KK.....KK', '.K.....K.', '.K.....K.'] },

  { nom: 'Ça tient comment ?', idee: 'Le fil passe par la taille de la bobine : fais briller le milieu, puis ouvre les noix en deux coups avant que le chocolat ne monte.', couleurs: 5, coups: 24, buts: { nuts: true, choco: true, jelly: true },
    en: 'What Holds It All Up?', conte: ['« Et le ciel, ça tient comment ? » Avec du fil, mon œuf. Et beaucoup de nœuds.', '"What holds the sky up?" Thread, my little egg. And a great many knots.'],
    plan: [
      _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      '_NNNNNNN_',
      '_NNNNNNN_',
      'XXXX_XXXX',
      'XXXXXXXXX'],
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N, N] },

  { nom: 'Il fait froid, dehors ?', idee: 'Un chandail à trois rayures : les bulles montent du bas et passent le col, fais-les éclater en tricotant les rayures.', couleurs: 5, coups: 22, buts: { bubbles: true, jelly: true },
    en: 'Is It Cold Outside?', conte: ['Un peu. Bérénice tricote. Combien de bras, au fait ? « Je sais pas, il fait noir. »', 'A little. Bérénice knits. How many arms, by the way? "Dunno, it\'s dark in here."'],
    plan: [
      '___   ___',
      '____ ____',
      _, _, _,
      '_ _____ _',
      '_ _____ _',
      '_ _____ _',
      '  UUUUU  ',
      '  UUUUU  ',
      '  UUUUU  '],
    fond: [N, N, N, 'JJJJJJJJJ', N, 'J.JJJJJ.J', N, 'J.JJJJJ.J', N, N, N] },

  { nom: 'C\'est qui, dans le miroir ?', idee: 'Une aile du papillon est cousue serré : joue dans l\'autre, le miroir casse les mailles d\'en face, puis étale le sirop partout.', couleurs: 5, coups: 21, miroir: true, buts: { jam: 70, cages: true },
    en: 'Who Is That in the Mirror?', conte: ['« Il y a quelqu\'un en face ! » C\'est toi. « Ah. Il a l\'air gentil. »', '"There\'s somebody over there!" That is you. "Oh. Looks nice."'],
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      '____ ____',
      _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '___   ___',
      '__     __'],
    sur: [N, N, N, N, N, '.....KKKK', '.....KKKK', '.....KKKK', '.....KKKK', '......KKK', '.......KK'],
    fond: [N, 'cc.......', 'cc.......', N, N, N, N, N, N, N, N] },

  { nom: 'Qui était là avant moi ?', idee: 'Une grosse baleine en peluche occupe le fauteuil de la doyenne : chatouille-la, et lève la brume des deux accoudoirs pour les faire briller.', couleurs: 5, coups: 24, buts: { giants: true, jelly: true },
    en: 'Who Was Here Before Me?', conte: ['La doyenne a sept milliards d\'années. Elle en avoue six. Et une peluche.', 'The eldest star is seven billion years old. She admits to six. And to one plush toy.'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _, _, _,
      '___   ___',
      '__     __'],
    fond: [N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ'],
    brume: { compte: [[1, 13], [3, 13]], zone: [N, N, N, N, N, '11.....22', '11.....22', '11.....22', '11.....22', '11.....22', '11.....22'] },
    geants: [[3, 3, 3, 3, 8]] },

  { nom: 'Elles vont où, les grandes ?', idee: 'La locomotive du soir emmène les étoiles : joue le long des rails, attrape les abeilles au milieu et graisse les trois roues.', couleurs: 5, coups: 22, buts: { rails: true, flies: true, jelly: true },
    en: 'Where Do the Big Ones Go?', conte: ['Le jour venu, elles prennent le train. « Et mon billet ? » Il est cousu dans ta coquille.', 'When it is time, they take the train. "My ticket?" Sewn inside your shell.'],
    plan: [
      '___  ____',
      '___  ____',
      ' _   ____',
      _, _, _, _, _, _,
      '___ _ ___',
      ' _  _  _ '],
    sur: [N, N, N, N, N, '..bbbbb..', '..bbbbb..', N, N, N, N],
    fond: [N, '......JJ.', '......JJ.', N, N, N, N, N, 'JJJJJJJJJ', 'JJJ.J.JJJ', '.J..J..J.'],
    rails: [[[1, 4], [7, 4], [7, 7], [1, 7]]] },

  // 7. DIFFICILE
  { nom: 'Et derrière cette porte ?', idee: 'Par le trou de la serrure : du fer au milieu, des hérissons autour. Les poules paient en œufs d\'or, les bonbons spéciaux ouvrent le reste.', couleurs: 5, coups: 24, buts: { tins: true, hedgehogs: true, golden: 12 }, poules: [[1, 3], [6, 3]],
    en: 'And Behind This Door?', conte: ['Bérénice regarde par la serrure. Deux poules la regardent aussi. On referme.', 'Bérénice peeks through the keyhole. Two hens peek back. Best leave it shut.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      'hHhTTTHhH',
      'HhHTTThHh'] },

  // 8. REPOS
  { nom: 'On mange quoi, ici ?', idee: 'Un grand biberon de lait de lune, moitié fraise, moitié banane : vide les fioles, puis le socle.', couleurs: 5, coups: 23, buts: { vases: true, crates: true },
    en: 'What Do We Eat Here?', conte: ['Du lait de lune, matin, midi et soir. « Et au goûter ? » Du lait de lune, avec une paille.', 'Moon milk, morning, noon and night. "And at snack time?" Moon milk, with a straw.'],
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' bbb_ccc ',
      ' bbb_ccc ',
      ' bbb_ccc ',
      ' 2222222 '] },

  { nom: 'Il faut vraiment dormir ?', idee: 'Deux tables de chevet, douze veilleuses : allume-les toutes, mais souffle d\'abord les pétards qui sautent sur le lit, et fais briller les deux montants.', couleurs: 5, coups: 23, meche: 10, buts: { lamps: true, timers: true, jelly: true },
    en: 'Do I Really Have to Sleep?', conte: ['« Je dors si on laisse la lumière. » Laquelle ? « Toutes. »', '"I will sleep if you leave the light on." Which one? "All of them."'],
    plan: [
      ' _______ ',
      _, _,
      '_  ___  _',
      '_  ___  _',
      '_  ___  _',
      _, _,
      'LL_____LL',
      'LL_____LL',
      'LL     LL'],
    sur: [N, N, N, N, N, N, '.ttttttt.', '..ttttt..', N, N, N],
    fond: [N, N, N, 'j.......j', 'j.......j', 'j.......j', N, N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'C\'est quoi, cette ombre ?', idee: 'Cumula nage au-dessus des berceaux : ses ballons soufflent par l\'évent et dans son ventre, ses deux malles gardent de quoi les faire éclater.', couleurs: 5, coups: 23, buts: { balloons: true, chests: true, jelly: true },
    en: 'What Is That Shadow?', conte: ['C\'est Cumula, la baleine des nuages. Elle vient compter les œufs. Elle en trouve treize.', 'That is Cumula, the cloud whale. She comes to count the eggs. She finds thirteen.'],
    plan: [
      ' OOO     ',
      ' _O_  _ _',
      '  _   ___',
      ' _____ __',
      '______ __',
      _, _, _,
      '__OOOO___',
      '__OOOO__ ',
      ' ______  '],
    fond: [N, '......J.J', '......JJJ', '.JJJJJ.JJ', 'JJJJJJ.JJ', 'J..JJ..JJ', 'J..JJ..JJ', 'JJJJJJJJ.', 'JJJJJJJJ.', 'JJJJJJJJ.', '.JJJJJJ..'],
    coffres: [[1, 5, [0, 4, 1]], [5, 5, [2, 3, 1]]] },

  // --- Les peurs ---
  { nom: 'Et si je tombe ?', idee: 'L\'escalier descend vers un filet bien serré : les deux tapis t\'amènent les couleurs, défais les mailles pour atteindre la mousse du bas.', couleurs: 5, coups: 21, buts: { cages: true, jelly: true },
    en: 'What If I Fall?', conte: ['Tu tomberas dans le filet. « Et si je rate le filet ? » Il fait trois mille kilomètres.', 'You will land in the net. "What if I miss it?" It is two thousand miles wide.'],
    plan: [
      '____     ',
      '____     ',
      '_______  ',
      '_______  ',
      _, _, _, _, _,
      '  _______',
      '  _______'],
    sur: [N, N, N, N, N, N, N, 'KKKKKKKKK', '..KKKKKKK', '..KKKKKKK', '..KKKKKKK'],
    fond: [N, N, N, N, N, N, N, N, N, '..JJJJJJJ', '..jjjjjjj'],
    tapis: [[4, 1], [6, -1]] },

  { nom: 'Je serai grande comment ?', idee: 'Une poupée dans la poupée : les cerises passent par la taille, le ventre s\'ouvre avec deux clés, et les noix gardent les hanches.', couleurs: 5, coups: 23, cerises: 4, buts: { cherries: 4, keys: true, nuts: true },
    en: 'How Big Will I Get?', conte: ['Grande comme mille Terres. « Et mon chandail ? » Bérénice pâlit et reprend ses aiguilles.', 'As big as a thousand Earths. "And my sweater?" Bérénice turns pale and grabs her needles.'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _, _,
      _,
      'NN_GGG_NN',
      'NN_GGG_NN',
      ' K_GGG_K '] },

  // 13. DIFFICILE
  { nom: 'Et s\'il fait tout noir ?', idee: 'Un cheval de poussière noire : perce son encolure pour libérer les bulles, et mène le sirop du museau jusqu\'aux oreilles.', couleurs: 5, coups: 21, buts: { choco: true, bubbles: true, jam: 70 },
    en: 'What If It Is All Dark?', conte: ['Le noir, c\'est un cheval de poussière. Il a peur de toi. « Bonjour, cheval. »', 'The dark is just a horse made of dust. It is scared of you. "Hello, horse."'],
    plan: [
      '   _ _   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      '__  _____',
      '   XXXXXX',
      '  XXXXXXX',
      ' XXUUUUXX',
      ' XXUUUUXX'],
    fond: [N, N, N, N, 'cc.......', 'cc.......', N, N, N, N, N] },

  // --- Les envies ---
  // 14. REPOS
  { nom: 'Ça chatouille, de briller ?', idee: 'Trois trésors dorment dans l\'étoile : un grand au cœur, un dans chaque pied. Frotte où tu veux, rien ne presse.', couleurs: 5, coups: 25, buts: { treasures: true, jelly: true },
    en: 'Does Shining Tickle?', conte: ['Un peu, au bout des branches. « Et là, au milieu ? » Là, ça tient chaud.', 'A little, at the tips. "And here, in the middle?" There, it keeps you warm.'],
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
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, 'jj.....jj', 'JJ.....JJ', 'JJ.....JJ'],
    tresors: [[2, 3, 5, 3], [0, 8, 2, 3], [7, 8, 2, 3]] },

  { nom: 'Faut-il choisir une couleur ?', idee: 'Trois taches de brume sur la palette, trois couleurs à cueillir : les hérissons dorment dessous, réveille une tache à la fois.', couleurs: 5, coups: 24, buts: { hedgehogs: true, jelly: true },
    en: 'Must I Pick a Color?', conte: ['Rose ? Bleue ? Jaune ? Trois hérissons donnent leur avis. Aucun n\'est d\'accord.', 'Pink? Blue? Yellow? Three hedgehogs give their opinion. None of them agree.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '_hHh_HhH_',
      '_HhH_hHh_',
      _,
      '_  ______',
      '_  _hHhH_',
      '____HhHh_',
      ' _______ ',
      '  _____  '],
    fond: [N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', N, '....JJJJ.', '....JJJJ.', '....JJJJ.', N, N],
    brume: { compte: [[1, 9], [4, 9], [2, 14]], zone: [N, N, '.111.222.', '.111.222.', '.111.222.', N, '....3333.', '....3333.', '....3333.', N, N] } },

  { nom: 'Ça fait quel bruit, une étincelle ?', idee: 'Une cloche au bord de fer : les abeilles bourdonnent dans le ventre, le battant te laisse un passage entre les boîtes. Où poser tes bonbons spéciaux ?', couleurs: 5, coups: 22, buts: { tins: true, flies: true },
    en: 'What Sound Does a Spark Make?', conte: ['« Bzz ? » Non, ça, c\'est une abeille. « Clong ? » Non, ça, c\'est la cloche du goûter.', '"Bzz?" No, that is a bee. "Clang?" No, that is the snack bell.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      'III___III',
      'III___III',
      '   ___   '],
    sur: [N, N, N, '.bbbbbbb.', '..bbbbb..', '..bbbbb..', N, N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Elles naissent toutes, ce soir ?', idee: 'Seize coquilles sous trois étagères de fioles, et deux rangées de mailles par-dessus : garde les indécis du haut pour la couleur la plus têtue.', couleurs: 5, coups: 21, buts: { vases: true, eggs: true },
    en: 'Are They All Hatching Tonight?', conte: ['Crac, crac, crac ! Onze étoiles d\'un coup. Bérénice n\'a que deux mains et un chandail.', 'Crack, crack, crack! Eleven stars at once. Bérénice has only two hands and one sweater.'],
    plan: [
      '_   _   _',
      '__ ___ __',
      '__ ___ __',
      _, _,
      _,
      'aaadddeee',
      'aaadddeee',
      'aaadddeee',
      'FFFFFFFFF',
      ' FFFFFFF '],
    sur: [N, N, 'mm.mmm.mm', '.mmmmmmm.', 'KKKKKKKKK', 'KKKKKKKKK', N, N, N, N, N] },

  // 18. REPOS
  { nom: 'Et toi, tu seras là ?', idee: 'Deux poules se serrent au chaud dans le cœur : cueille leurs œufs d\'or, et adoucis la pointe.', couleurs: 5, coups: 23, buts: { golden: 12, crates: true }, poules: [[1, 3], [6, 3]],
    en: 'And You, Will You Be There?', conte: ['« Tous les soirs », dit Bérénice, et elle serre le nuage un peu plus fort.', '"Every single night," says Bérénice, and she hugs the cloud a little tighter.'],
    plan: [
      ' __   __ ',
      '____ ____',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  11111  ',
      '   222   ',
      '    2    '] },

  { nom: 'Pourquoi tu dis « nous » ?', idee: 'La coquille se fend, il y a deux cœurs dedans : ouvre la malle de chaque côté, puis allume les deux rangs de lampions en même temps.', couleurs: 5, coups: 23, buts: { lamps: true, chests: true, cages: true },
    en: 'Why Do You Say "We"?', conte: ['« Nous, on hésite. » Nous ? Bérénice tend l\'oreille : il y a deux voix dans l\'œuf !', '"We are not sure." We? Bérénice leans in: there are two voices inside the egg!'],
    plan: [
      '  __ __  ',
      ' ___ ___ ',
      '___ _____',
      '____ ____',
      '_____ ___',
      '____ ____',
      _,
      'LL_____LL',
      'LL_____LL',
      ' LL___LL ',
      '  _____  '],
    sur: [N, N, N, N, N, N, 'KKK...KKK', '..K...K..', N, N, '..KKKKK..'],
    coffres: [[1, 4, [1, 2, 3]], [6, 4, [0, 4, 3]]] },

  // 20. GARDIEN
  { nom: 'On sort ensemble ?', idee: 'Tout s\'envole ! Les ballons poussent sous le couvercle de la coquille : fends-la à coups de bonbons spéciaux, puis lève la brume qui cache la seconde jumelle et fais-la briller.', couleurs: 5, coups: 21, envers: true, buts: { boss: 24, balloons: true, jelly: true },
    en: 'Shall We Go Out Together?', conte: ['Une étoile double ne naît jamais à moitié. À trois ! Un, deux… bonjour, les jumelles.', 'A double star is never half born. On three! One, two… well, hello, twins.'],
    plan: [
      '    OOOO ',
      '   _OOOO_',
      '   ______',
      '  _______',
      _, _, _,
      '_______  ',
      '______   ',
      '______   ',
      ' ____    '],
    fond: [N, N, N, N, N, N, 'JJJJJ....', 'JJJJJ....', 'JJJJJ....', 'JJJJJ....', '.JJJJ....'],
    brume: { compte: [[1, 22]], zone: [N, N, N, N, N, N, '11111....', '11111....', '11111....', '11111....', '.1111....'] } },
];
