// Chapitre 92 « Nébuleuse Sucrée » (1821 à 1840) : l'étoile qui posait des questions avant de naître.
// Au milieu d'un nuage de barbe à papa, il y a une pouponnière d'étoiles. Bérénice, tisseuse de brume, y couve douze œufs au chaud. Ce soir, onze étoiles sont prêtes.
// La douzième refuse de sortir : de l'intérieur de sa coquille, une petite voix demande d'abord… à savoir. Alors Bérénice répond à tout, et chaque niveau est une question.
// C'est où, en haut (1) ? Il y a quelqu'un (2) ? Ça tient comment (3) ? Fait-il froid (4) ? Que devient-on (5-6) ? Et cette porte (7) ? On mange quoi (8) ? Faut-il dormir (9) ?
// Cette grande ombre, c'est Cumula, la baleine des nuages, qui porte les œufs contre son ventre (10). Viennent les peurs : tomber (11), être trop petite (12), le noir (13) ;
// puis les envies : briller (14), choisir sa couleur (15), voir derrière la brume (16). Les onze autres naissent toutes ensemble (17), et la voix se fait toute petite (18).
// C'est là que Bérénice tend l'oreille : une question grave, une question aiguë… il y a deux voix dans l'œuf (19) ! Une étoile double. Elles ne se décidaient pas, car elles voulaient sortir ensemble (20).
// Monde à l'envers = l'apesanteur de la nébuleuse ; œufs = les étoiles à naître ; géants = la baleine et les grosses étoiles ; prisons = les mailles de brume.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Les premières questions ---
  { nom: 'C\'est où, en haut ?', idee: 'Ici, tout monte : les bonbons s\'envolent vers les bosses du nuage. Joue juste sous la brume, elle se dissipera plus vite.', couleurs: 5, coups: 18, envers: true, buts: { jelly: true },
    plan: [
      ' __   __ ',
      '____ ____',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    fond: ['.JJ...JJ.', 'JJJJ.JJJJ', 'JJJJJJJJJ', '.jj...jj.', N, N, N, N, N, N, N] },

  { nom: 'Il y a quelqu\'un ?', idee: 'Douze œufs au chaud dans leur panier d\'or, et l\'un d\'eux vient de parler : casse l\'anse, puis écoute-les un par un.', couleurs: 5, coups: 19, buts: { eggs: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '__33333__',
      '_3FFFFF3_',
      '3FFFFFFF3',
      '333333333'] },

  { nom: 'Ça tient comment ?', idee: 'Des œufs en grappe sur trois fils, et tous les fils pendent du même crochet : détache le long d\'abord, ou les deux courts ?', couleurs: 5, coups: 25, envers: true, buts: { eggs: true, crates: true },
    plan: [
      '333333333',
      '3F33333F3',
      '_F_3F3_F_',
      '_3_3F3_3_',
      '____F____',
      '____3____',
      _, _, _,
      '___   ___',
      '__     __'] },

  { nom: 'Il fait froid, dehors ?', idee: 'Alors, une couverture ! La navette passe et repasse juste au-dessus de l\'ouvrage : profite de chaque passage pour défaire l\'ourlet doré, puis lisse les trois bandes.', couleurs: 5, coups: 24, buts: { jelly: true, crates: true },
    plan: [
      V,
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '333333333',
      '333333333',
      '__ ___ __'],
    fond: [N, N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ'],
    tapis: [[6, 1]] },

  { nom: 'Qui était là avant moi ?', idee: 'Une vieille étoile toute ronde se balance sous le toit, entre deux nids : gratte la vieille dame, ou ouvre les nids qu\'elle garde ?', couleurs: 5, coups: 18, envers: true, buts: { giants: true, eggs: true },
    plan: [
      'FF_____FF',
      'FF_____FF',
      'FF_____FF',
      '33_____33',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    geants: [[3, 0, 3, 4, 15]] },

  { nom: 'Elles vont où, les grandes ?', idee: 'Le jour venu, elles s\'envolent par le toit : ouvre le nuage au-dessus de chacune, les œufs bouchent encore presque toutes les sorties.', couleurs: 5, coups: 21, envers: true, cerises: 5, buts: { cherries: 5, eggs: true },
    plan: [
      'F3F_F_F3F',
      'F3F_F_F3F',
      '333_3_333',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  '] },

  // 7. DIFFICILE
  { nom: 'Et derrière cette porte ?', idee: 'La réserve de brume est fermée, et les deux clés dorment tout au fond des couveuses : vide un côté à fond, puis l\'autre, et garde des coups pour la réserve.', couleurs: 5, coups: 21, buts: { keys: true, eggs: true, crates: true, jelly: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '333___333',
      'FF3___3FF',
      'FF3GGG3FF',
      '333GGG333',
      'K33GGG33K'],
    fond: [N, N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...'] },

  // 8. REPOS
  { nom: 'On mange quoi, ici ?', idee: 'Un grand biberon de lait de lune, un peu de rose, un peu de jaune : à boire la tête en bas, évidemment.', couleurs: 5, coups: 16, envers: true, buts: { collect: { 1: 78, 2: 78 } },
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      _, _] },

  { nom: 'Il faut vraiment dormir ?', idee: 'La berceuse part d\'un seul coin et doit passer entre tous les berceaux : étale-la d\'abord dans les couloirs, les œufs s\'ouvriront au passage.', couleurs: 5, coups: 23, envers: true, buts: { jam: 66, eggs: true },
    plan: [
      '3F3_3_3F3',
      '3F3_3_3F3',
      '333___333',
      _, _,
      '__ ___ __',
      '__ ___ __',
      _, _,
      '___   ___',
      '___   ___'],
    fond: [N, N, N, N, N, N, N, N, N, 'c........', 'cc.......'] },

  // 10. LE GRAND TABLEAU
  { nom: 'C\'est quoi, cette ombre ?', idee: 'C\'est Cumula, la baleine des nuages : elle nage au plafond et porte les œufs contre son ventre. Chatouille d\'abord la queue, ou va droit aux petits ?', couleurs: 5, coups: 25, envers: true, buts: { giants: true, eggs: true, crates: true },
    plan: [
      _, _, _,
      '3FFFFF3__',
      '33FFF33__',
      '_33333___',
      _, _, _,
      ' _______ ',
      '  __ __  '],
    geants: [[0, 0, 6, 3, 15], [7, 1, 2, 3, 15]] },

  // --- Les peurs ---
  { nom: 'Et si je tombe ?', idee: 'Bérénice a noué un filet de brume d\'un bord à l\'autre, et deux nids dorment juste dessous : défais les mailles du creux, tout le reste suivra.', couleurs: 5, coups: 20, buts: { cages: true, eggs: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _,
      '333___333',
      'FFF333FFF',
      'FFF333FFF'],
    sur: [N, N, N, 'KK.....KK', 'KKK...KKK', '.KKKKKKK.', '..KKKKK..', N, N, N, N] },

  { nom: 'Je serai grande comment ?', idee: 'Voilà une géante : elle remplit tout le berceau ! Use-la en tournant autour, puis essuie la lumière qu\'elle laissera dessous.', couleurs: 5, coups: 19, envers: true, buts: { giants: true, jelly: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N],
    geants: [[2, 2, 5, 5, 15]] },

  // 13. DIFFICILE
  { nom: 'Et s\'il fait tout noir ?', idee: 'Ce n\'est qu\'un nuage de poussière en forme de cheval, les oreilles en bas ! Prends-lui les oreilles sans tarder, ses deux yeux sont des œufs.', couleurs: 5, coups: 21, envers: true, buts: { choco: true, eggs: true, crates: true },
    plan: [
      '333XXX333',
      '3FFXXXFF3',
      '3FFXXXFF3',
      '33XXXXX33',
      '_3XX_XX3_',
      '__X___X__',
      _, _, _,
      ' _______ ',
      '  _____  '] },

  // --- Les envies ---
  // 14. REPOS
  { nom: 'Ça chatouille, de briller ?', idee: 'Un peu, au bout des cinq branches ! Des L et des T pour les étincelles, des rayés pour les rayons.', couleurs: 5, coups: 20, buts: { special: { w: 5, r: 6 } },
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      '____ ____',
      '__     __'] },

  { nom: 'Faut-il choisir une couleur ?', idee: 'Rose ou bleue, deux gros écheveaux sèchent au plafond, et tu as le droit d\'hésiter : garde les bonbons indécis pour la pelote la plus têtue.', couleurs: 5, coups: 20, envers: true, buts: { vases: true, crates: true },
    plan: [
      'bbb333eee',
      'bbb333eee',
      'bbb_3_eee',
      '3b3___3e3',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  '],
    sur: [N, N, N, N, N, '.m..m..m.', N, '.m..m..m.', N, N, N] },

  { nom: 'Il y a quoi, dans la brume ?', idee: 'Un hochet, un chausson et un doudou, mais quatre poches de brume : dès qu\'un bout dépasse, suis-le, et laisse la poche vide tranquille.', couleurs: 5, coups: 21, buts: { treasures: true },
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _, _, _,
      '___   ___',
      '___   ___',
      '___   ___'],
    fond: ['JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'],
    tresors: [[0, 0, 1, 3], [6, 1, 3, 2], [7, 8, 2, 2]] },

  // 17. SUPER DIFFICILE
  { nom: 'Elles naissent toutes, ce soir ?', idee: 'Onze d\'un coup, et la grosse lampe chauffe trop fort entre les deux couveuses ! Éteins-la ou perce les couvercles, mais défais les langes du bas avant la fin.', couleurs: 5, coups: 25, envers: true, buts: { eggs: true, giants: true, cages: true, crates: true },
    plan: [
      'FF3_F_3FF',
      'FF3___3FF',
      'F33___33F',
      '333___333',
      _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, N, N, N, 'KKK...KKK', 'KKK...KKK', N, N, N],
    geants: [[3, 1, 3, 4, 15]] },

  // 18. REPOS
  { nom: 'Et toi, tu seras là ?', idee: '« Tous les soirs », dit Bérénice, et elle serre le nuage un peu plus fort. Du rouge et du bleu, rien ne presse.', couleurs: 5, coups: 18, envers: true, buts: { collect: { 0: 76, 4: 76 } },
    plan: [
      ' __   __ ',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '    _    '] },

  { nom: 'Pourquoi tu dis « tu » ?', idee: 'Une voix grave à gauche, une voix claire à droite : il y a deux cœurs dans l\'œuf ! Partage tes coups entre les deux chambres, chacune a sa coquille.', couleurs: 5, coups: 24, envers: true, buts: { eggs: true, crates: true },
    plan: [
      'FFF3 3FFF',
      '3FF3 3FF3',
      '3333 3333',
      '____ ____',
      '____ ____',
      _, _, _,
      '____ ____',
      '____ ____',
      ' __   __ '] },

  // 20. GARDIEN
  { nom: 'On sort ensemble ?', idee: 'Voilà pourquoi elles tardaient : une étoile double ne naît jamais à moitié. Fends la plus grosse coquille du ciel à coups de bonbons spéciaux… et dis bonjour aux jumelles.', couleurs: 5, coups: 19, envers: true, buts: { boss: 24, eggs: true, crates: true },
    plan: [
      '  3FFF3  ',
      ' 33FFF33 ',
      '333_3_333',
      '33_____33',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  '] },
];
