// Chapitre 95 « Voie Lactée » (1881 à 1900) : l'étoile filante qui cherchait une place assise.
// Siméon est passeur sur le grand fleuve de lait. Un soir, une étoile filante tombe pile dans sa barque : Fugue, qui file depuis toujours et qui a mal aux pieds.
// Elle ne demande qu'une chose, une place assise (1). Siméon connaît tout le monde : il l'emmène de constellation en constellation voir s'il en reste une.
// Mais là-haut on se dispute déjà la moindre étoile : le Cygne ne pousse pas ses ailes (2), Cassiopée garde son fauteuil (4), les Gémeaux finissent leurs phrases (5),
// Orion et le Scorpion ne se parlent plus (7). Entre deux refus, il y a le laitier des étoiles (3), un pont (6), la Girafe (8), et le lait qui monte (9).
// Les Ourses la gardent à dîner (10, 11), la Balance hésite (12), le Dragon prend toute la place (13), le Verseau en renverse (15)… et on lui prête enfin un fauteuil :
// au bout d'une minute, elle a des fourmis dans les branches (16) ! Tout le ciel s'en mêle (17). Au calme (18), Siméon regarde le sillage de la nuit : toutes leurs
// escales, reliées d'un trait, dessinent une barque (19). Il y reste une place, à l'avant : assise, et qui voyage. Le Cocher, contrôleur du ciel, n'a plus qu'à tamponner (20).
// Chaque plateau est une constellation ou une escale : méandre, cygne, bouteilles, W de Cassiopée, jumeaux, pont suspendu, deux pays décalés, girafe, casserole, tête d'ourse,
// petite casserole, balance, dragon lové, ricochets, cruche, fauteuil, table du conseil, barque vue d'en haut, barque à voile, tampon.
// Abeilles = les étoiles filantes, sœurs de Fugue ; confiture = le lait ; chocolat = le lait au cacao qui déborde ; pétards = les fourmis.
// Caisses : les pattes de la Girafe (8) et les bancs de la barque (18), rien d'autre. Géants : le promeneur du pont (6) et le fléau de la Balance (12).
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export const habillage = {
  vedettes: ['nuts', 'bubbles'],
  couleurs: { cadre: '#dcdcff', ombre: '#2c2a7c', panneau: '#8486e0', ciel: '#f3f2ff', ciel2: '#d3d3f6', sol: '#f1e3c4', contour: '#4a47ad', carte: ['#cfd0fb', '#7f7ddb'] },
  // un gros fauteuil orange vu de face : un haut dossier, deux accoudoirs ronds, un coussin crème, deux pieds
  embleme: '<path d="M26 82V95M74 82V95" fill="none" stroke="#4a2412" stroke-width="10" stroke-linecap="round"/><path d="M22 60V28Q22 6 50 6 78 6 78 28V60Z" fill="#f0761a" INK/><path d="M34 46V30Q34 18 50 18 66 18 66 30V46Z" fill="#ffab54"/><rect x="24" y="50" width="52" height="22" rx="9" fill="#fff0cf" INK/><path d="M4 54Q4 40 16 40 28 40 28 54V68H72V54Q72 40 84 40 96 40 96 54V78Q96 88 86 88H14Q4 88 4 78Z" fill="#d9540f" INK/>',
};
export default [
  // --- Une place assise, s'il vous plaît ---
  { nom: 'Une passagère qui a mal aux pieds', idee: 'Le fleuve remonte vers sa source : tout grimpe, et la crème épaisse s\'est déposée dans les deux virages.', couleurs: 5, coups: 20, envers: true, buts: { jelly: true, collect: { 2: 65 } },
    en: 'A Passenger with Sore Feet', conte: ['Plouf ! Une étoile filante tombe dans la barque de Siméon. « Une place assise ? »', 'Splash! A shooting star lands in Siméon\'s boat. "Any seats left?"'],
    plan: [
      '______   ',
      '_______  ',
      '________ ',
      '  _______',
      '   ______',
      '  _______',
      ' _______ ',
      '_______  ',
      '______   ',
      '________ ',
      '_________'],
    fond: [N, N, '......JJ.', '......JJJ', '......JJJ', '......JJJ', '......J..', 'JJJJJ....', 'JJJJJ....', 'JJJJJ....', 'JJJJJ....'] },

  { nom: 'Le Cygne ne pousse pas ses ailes', idee: 'Ses deux ailes sont des noix, à frapper deux fois de suite ; les étoiles de son cou changent de couleur : choisis laquelle tu lâches.', couleurs: 5, coups: 22, buts: { nuts: true },
    en: 'The Swan Won\'t Fold Its Wings', conte: ['Le Cygne occupe quatre places. « Ce sont mes ailes », dit-il. Il ne pousse rien.', 'The Swan takes up four seats. "These are my wings," it says. It won\'t budge.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '   ___   ',
      '__ ___ __',
      _, _,
      'NNN___NNN',
      'NNN___NNN',
      ' NNN_NNN ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, '...mmm...', '...mmm...', '...mmm...', N, N, N, N, N, N] },

  { nom: 'Le laitier des étoiles est pressé', idee: 'Trois bouteilles bien séparées sous le casier : ouvre leurs goulots pour libérer les bulles et décoller la crème du fond.', couleurs: 5, coups: 21, buts: { bubbles: true, flies: true, jelly: true },
    en: 'The Star Milkman Is in a Hurry', conte: ['« Pas le temps ! » Le laitier livre la galaxie avant l\'aube. À pied. En pantoufles.', '"No time!" The milkman serves the galaxy before dawn. On foot. In slippers.'],
    plan: [
      '__ ___ __',
      _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      'UU UUU UU',
      'UU UUU UU',
      'UU UUU UU'],
    sur: [N, N, '.bbb.bbb.', '.bbb.bbb.', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, 'jj.jjj.jj', 'jj.jjj.jj', 'jj.jjj.jj', N] },

  { nom: 'Cassiopée garde son fauteuil', idee: 'Le grand W de la reine : le tapis promène ses cerises, elles ne sortent que par les deux pointes, bouchées par des parfums.', couleurs: 5, coups: 21, cerises: 4, buts: { cherries: 4, vases: true },
    en: 'Cassiopeia Keeps Her Armchair', conte: ['La reine Cassiopée est assise depuis mille ans. Se lever ? « Quelle drôle d\'idée. »', 'Queen Cassiopeia has been sitting for a thousand years. Get up? "How odd."'],
    plan: [
      '__     __',
      '__  _  __',
      '__ ___ __',
      _, _, _, _,
      'bbb___eee',
      'bbbb eeee',
      ' bbb eee ',
      '  b   e  '],
    tapis: [[4, 1]] },

  { nom: 'Les Gémeaux finissent leurs phrases', idee: 'Le train passe d\'un jumeau à l\'autre par leurs mains ; chacun cache ses ballons sous sa brume, chacun la sienne.', couleurs: 5, coups: 22, buts: { rails: true, balloons: true },
    en: 'The Twins Finish Each Other\'s…', conte: ['« Il n\'y a plus… » « … de place ! » « Revenez… » « … jamais ! Enfin, demain. »', '"There is no…" "…room left!" "Come back…" "…never! Well, tomorrow."'],
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      '____ ____',
      _, _, _,
      '____ ____',
      'OOO_ _OOO',
      'OOO_ _OOO',
      '__     __'],
    rails: [[[0, 3], [3, 3], [3, 6], [5, 6], [5, 3], [8, 3]]],
    brume: { compte: [[0, 15], [4, 15]], zone: [N, N, N, N, N, N, N, '1111.2222', '1111.2222', '1111.2222', '11.....22'] } },

  { nom: 'Un pont pour se dire bonsoir', idee: 'Quelqu\'un fait les cent pas sur le pont : sous ses pieds, deux rangées d\'étoiles bien nouées, et sur les quais des lampions à rallumer tous.', couleurs: 5, coups: 25, buts: { giants: true, cages: true, lamps: true },
    en: 'A Bridge for Saying Goodnight', conte: ['Deux étoiles se disent bonsoir sur un pont. Depuis hier. Siméon passe dessous.', 'Two stars are saying goodnight on a bridge. Since yesterday. Siméon rows under.'],
    plan: [
      '__     __',
      '__     __',
      '___   ___',
      _, _, _, _, _,
      'LL_____LL',
      'LL_   _LL',
      'LL_   _LL'],
    sur: [N, N, N, N, N, N, 'kkkkkkkkk', 'KKKKKKKKK', N, N, N],
    geants: [[0, 4, 2, 2, 5, 'marche']] },

  // 7. DIFFICILE
  { nom: 'Orion et le Scorpion ne se parlent plus', idee: 'Deux pays décalés, un seul passage : fabrique tes bonbons spéciaux chez l\'un, le fer et la crème épaisse sont chez l\'autre.', couleurs: 5, coups: 25, buts: { tins: true, jelly: true },
    en: 'Orion and Scorpius Aren\'t Speaking', conte: ['Quand l\'un se lève, l\'autre se couche. « Dites-lui que je ne lui parle pas ! »', 'When one rises, the other sets. "Tell him I am not speaking to him!"'],
    plan: [
      '____     ',
      '____     ',
      '____     ',
      '____ ____',
      _, _, _,
      'IIII ____',
      '     ____',
      '     ____',
      '     IIII'],
    fond: [N, N, N, N, N, N, 'JJJJ.....', '.....JJJJ', '.....JJJJ', '.....JJJJ', N] },

  // 8. REPOS
  { nom: 'La Girafe a trop soif pour discuter', idee: 'Une pause au bord du fleuve : une poule voyage sur son dos, et ses bottes en bois partent quand on joue juste au-dessus.', couleurs: 5, coups: 23, buts: { golden: 9, crates: true }, poules: [[5, 5]],
    en: 'The Giraffe Is Too Thirsty to Talk', conte: ['Il y a une girafe au ciel ! Elle voudrait bien répondre, mais elle a la bouche pleine.', 'There is a giraffe in the sky! She would love to answer, but her mouth is full.'],
    plan: [
      '_____    ',
      '_____    ',
      ' ____    ',
      ' ____    ',
      ' ________',
      ' ________',
      ' ________',
      ' ________',
      ' ________',
      ' 111  111',
      ' 111  111'] },

  { nom: 'Le lait monte, le lait monte !', idee: 'Le cacao épaissit au fond de la casserole et des hérissons dorment sur la croûte : réveillé, un seul coup suffit, endormi, rien ne l\'atteint.', couleurs: 5, coups: 20, buts: { hedgehogs: true, choco: true },
    en: 'The Milk Is Rising!', conte: ['Le fleuve gonfle comme une casserole oubliée. Qui surveillait ? Tous regardent Siméon.', 'The river swells like a forgotten saucepan. Who was watching? All eyes on Siméon.'],
    plan: [
      '  ___    ',
      ' _____   ',
      '_______  ',
      '_________',
      '_________',
      'hHhHhHh__',
      'HhHhHhH  ',
      'hHhHhHh  ',
      'XXXXXXX  ',
      'XXXXXXX  ',
      ' XXXXX   '] },

  // 10. LE GRAND TABLEAU
  { nom: 'Dîner chez les deux Ourses', idee: 'Une grande tête d\'ourse : le lait part de ses oreilles, les clés sont dans ses joues, et le dîner attend derrière son museau.', couleurs: 5, coups: 24, buts: { treasures: true, keys: true, jam: 48 },
    en: 'Dinner with the Two Bears', conte: ['Les Ourses n\'ont pas de siège : chez elles, on dîne par terre. Fugue se ressert.', 'The Bears own no chairs: here, dinner is on the floor. Fugue has seconds.'],
    plan: [
      '___   ___',
      _, _,
      '__ ___ __',
      '__ ___ __',
      _, _,
      '__GGGGG__',
      '__GGGGG__',
      ' KGGGGGK ',
      '  _____  '],
    sur: [N, N, N, N, N, N, 'KKKKKKKKK', N, N, N, N],
    fond: ['cc.....cc', N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N],
    tresors: [[2, 7, 3, 2], [5, 8, 2, 2]] },

  { nom: 'La Petite Ourse compte jusqu\'à sept', idee: 'Deux coffres au bord de la casserole, des noix et des parfums dans le fond : le vert ouvre un cadenas et les flacons, ne le gaspille pas.', couleurs: 5, coups: 22, buts: { chests: true, nuts: true, vases: true },
    en: 'The Little Bear Counts to Seven', conte: ['« Un, deux, trois… sept ! » Elle a compté toutes ses étoiles. Aucune n\'est à prêter.', '"One, two, three… seven!" She counted all her stars. Not one of them is for loan.'],
    plan: [
      '___      ',
      '_____    ',
      '______   ',
      _, _, _,
      '  _______',
      '  NNN_ddd',
      '  NNN_ddd',
      '  NNN_ddd',
      '  NNN_ddd'],
    coffres: [[2, 4, [0, 2, 3]], [6, 4, [1, 3, 4]]] },

  // --- Encore non ---
  { nom: 'La Balance pèse le pour et le contre', idee: 'Des filantes dans un plateau, des bulles dans l\'autre, un gros poids au milieu : de quel côté faut-il jouer d\'abord ?', couleurs: 5, coups: 21, buts: { giants: true, flies: true, bubbles: true },
    en: 'The Scales Weigh Pros and Cons', conte: ['« D\'un côté, oui. De l\'autre, non. » La Balance réfléchit. Une saison passe.', '"On one hand, yes. On the other, no." The Scales think it over. A season passes.'],
    plan: [
      '   ___   ',
      _, _, _,
      '__ ___ UU',
      '__ ___ UU',
      '___ _ UUU',
      '___ _ UUU',
      '___ _ UUU',
      '___ _ UUU',
      '  _____  '],
    sur: [N, N, N, N, 'bb.......', 'bb.......', 'bbb......', 'bbb......', 'bbb......', 'bbb......', N],
    geants: [[3, 4, 3, 2, 8]] },

  // 13. DIFFICILE
  { nom: 'Le Dragon prend toute la place', idee: 'Il est enroulé sur son nid : la brume cache les œufs, les lampions de son dos ne partent que tous ensemble. Garde du bleu pour la brume.', couleurs: 5, coups: 20, buts: { eggs: true, lamps: true },
    en: 'The Dragon Takes Up All the Room', conte: ['Le Dragon s\'étale autour du pôle. « Asseyez-vous ! » Oui, mais où ? « Ah. »', 'The Dragon sprawls around the pole. "Do sit down!" Yes, but where? "Ah."'],
    plan: [
      '  _______',
      ' ________',
      '____   __',
      '____     ',
      '________ ',
      _,
      'LLLL LLLL',
      '____ ____',
      '_FFFFFFF_',
      '_FFFFFFF_',
      ' FFFFFFF '],
    brume: { compte: [[4, 26]], zone: [N, N, N, N, N, N, N, N, '.1111111.', '.1111111.', '.1111111.'] } },

  // 14. REPOS
  { nom: 'Trois ricochets sur la crème', idee: 'Une pause : trois ronds de plus en plus petits. Le souffle d\'un ballon défait les étoiles nouées tout autour.', couleurs: 5, coups: 20, buts: { balloons: true, cages: true },
    en: 'Three Skips Across the Cream', conte: ['Fugue sait faire des ricochets avec elle-même. Un, deux, trois… et plouf.', 'Fugue can skip herself across the cream like a stone. One, two, three… splash.'],
    plan: [
      '  _____  ',
      _, _,
      '__OO_OO__',
      '  _____  ',
      ' _______ ',
      ' __OOO__ ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, N, N, '..KKKKK..', '.KK...KK.', '.KK...KK.', '...KKK...', '..KKKKK..', '..KKKKK..', '...KKK...'] },

  { nom: 'Le Verseau verse à côté', idee: 'La cruche lâche ses cerises à droite, une nappe de cacao bouche le bassin : perce sous elles, la poule surveille l\'autre bord.', couleurs: 5, coups: 21, cerises: 4, buts: { cherries: 4, choco: true, golden: 9 }, poules: [[1, 5]],
    en: 'Aquarius Pours and Misses', conte: ['Le Verseau offre un siège trempé. Et un cacao. Dans le siège, le cacao.', 'Aquarius offers a soaking wet seat. And a cocoa. The cocoa is in the seat.'],
    plan: [
      '    _____',
      '    _____',
      '    _____',
      '   ______',
      _, _, _, _,
      'XXXXXXXXX',
      'XXXXXXXXX',
      ' _______ '] },

  { nom: 'Des fourmis dans les branches', idee: 'Enfin un fauteuil ! Les fourmis du coussin explosent si on tarde, et le fer des accoudoirs ne cède qu\'aux bonbons spéciaux.', couleurs: 5, coups: 24, meche: 12, buts: { timers: true, tins: true },
    en: 'Pins and Needles in Her Points', conte: ['Assise ! Une minute de bonheur. Puis ça picote. Une étoile filante, ça doit filer.', 'Seated! One minute of bliss. Then it tingles. A shooting star has got to shoot.'],
    plan: [
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      'II_____II',
      'II_____II',
      'II_____II',
      '__     __'],
    sur: [N, N, N, N, N, '..ttttt..', N, '..ttttt..', N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Tout le ciel tape du poing', idee: 'Le miroir joue les deux côtés à la fois : ouvre les coffres, libère les deux clés, puis réveille ceux qui dorment sous la table du conseil.', couleurs: 5, coups: 23, miroir: true, buts: { keys: true, chests: true, hedgehogs: true, jelly: true },
    en: 'The Whole Sky Bangs the Table', conte: ['« C\'est MA place ! » « Non, la mienne ! » Même les hérissons s\'en mêlent.', '"That is MY seat!" "No, mine!" Even the hedgehogs are getting involved.'],
    plan: [
      '__     __',
      '___   ___',
      _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      '_KhHhHhK_',
      ' HhHhHhH ',
      ' hHhHhHh '],
    sur: [N, N, N, N, 'K.......K', 'KK.....KK', 'KK.....KK', 'KK.....KK', 'K.......K', N, N],
    fond: [N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', 'JJJJJJJJJ', '.JJJJJJJ.', '.JJJJJJJ.'],
    coffres: [[1, 3, [0, 2, 4]], [6, 3, [1, 2, 3]]] },

  // 18. REPOS
  { nom: 'Rames levées, on se tait', idee: 'La barque vue d\'en haut, entre ses deux rames : fais glisser le lait de la proue à la poupe, par-dessus les bancs de bois.', couleurs: 5, coups: 22, buts: { jam: 59, crates: true },
    en: 'Oars Up, Not a Word', conte: ['Plus de disputes, plus de voix. Juste le lait qui glisse sous la coque.', 'No more quarrels, no more voices. Just the milk gliding under the hull.'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      '__33333__',
      _,
      ' _______ ',
      ' _33333_ ',
      '  _____  ',
      '   ___   '],
    fond: ['....c....', N, N, N, N, N, N, N, N, N, N] },

  // --- La vingtième escale ---
  { nom: 'Leurs escales, reliées d\'un trait', idee: 'La nuit entière dessine une barque : la coque est en noix, la cale est pleine de parfums rouges et jaunes. Ouvre la coque par un bout.', couleurs: 5, coups: 24, buts: { vases: true, nuts: true },
    en: 'Their Stops, Joined by One Line', conte: ['Siméon relie du doigt leurs escales… et ça dessine une barque. Sa barque !', 'Siméon joins up their stops with a finger… and it draws a boat. His own boat!'],
    plan: [
      '   __    ',
      '   ____  ',
      '   ____  ',
      '_  ____ _',
      '__ ____ _',
      _, _,
      'NNN___NNN',
      'NNaaaccNN',
      ' aaaaccc ',
      '  aaacc  '] },

  // 20. GARDIEN
  { nom: 'Le Cocher contrôle les billets', idee: 'Un gros tampon et son encre qui mousse : les bulles ne montent que si tu ouvres la semelle dorée, garde un bonbon spécial pour le Cocher.', couleurs: 5, coups: 21, buts: { boss: 24, flies: true, bubbles: true },
    en: 'The Charioteer Checks the Tickets', conte: ['« Barque de Siméon, à l\'avant, place assise qui voyage. » Tamponné ! En route.', '"Siméon\'s boat, up front, one seat that travels." Stamped! Off they go.'],
    plan: [
      ' _______ ',
      _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      _,
      'UUUUUUUUU',
      'UUUUUUUUU',
      'UUUUUUUUU'],
    sur: [N, 'bbb...bbb', 'bbbb.bbbb', N, N, N, '..bbbbb..', 'KKKKKKKKK', N, N, N] },
];
