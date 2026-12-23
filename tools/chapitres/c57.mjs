// Chapitre 57 « Cratère Piment Doux » (1121 à 1140) : qui souffle là-dessous ?
// Ce soir, tout le village cuit une seule grande soupe au bord du cratère, et on ne la goûte que lorsque tous les lampions brillent. Paprika, neuf ans, a la recette
// de sa grand-mère ; Tison, une petite salamandre, allume les mèches. Mais un grand souffle monte du fond, par bouffées : le lampion s'éteint (1), le mortier (2), le fourneau (3),
// la planche (4) et le moulin à poivre (5) sont prêts quand même. Une poule s'installe dans la poêle (6), on pèse (7), on pose pour la photo (8), le chef perd sa moustache (9),
// Tison se chauffe (10), le chocolat (11), le tablier plein d'abeilles (12), la cocotte siffle (13), pause brochettes (14), les œufs (15). Un souffle emporte le cerf-volant dans le cratère (16) :
// on descend le chercher (17). En bas, quelqu'un souffle sur sa soupe trop chaude : la grand-mère de Tison ! Un éventail (18), une pile de bols (19), et on dîne ensemble (20).
// Lampions = le fil du chapitre : seuls (1), sous la pâte (2), derrière la porte du four (3), entre les hérissons (4), autour des ballons (5), dans le chocolat (11),
// dans la poche (12), sous les caisses (18), sous les pétards (19).
// Silhouettes = images : lampion, mortier et pilon, fourneau à cheminée, planche à découper, moulin à poivre, poêle à manche, balance, piment, chef à moustache, salamandre vue de dessus,
// chocolatière, tablier, cocotte, brochettes, tagine, cerf-volant, wagonnet, éventail, pile de bols, la Grande Salamandre.
// Caisses : 3, 8, 14, 18. Miroir : 9. Aucun géant.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export const habillage = {
  vedettes: ['lamps', 'hedgehogs'],
  couleurs: { cadre: '#efe4ea', ombre: '#43303d', panneau: '#8f7686', ciel: '#fff4ea', ciel2: '#ffd6c0', sol: '#cf9278', contour: '#5c3546', carte: ['#ff9f6e', '#d6563c'] },
  // un piment doux : une longue corne orange recourbée, son reflet, son chapeau vert et sa queue
  embleme: '<path d="M22 34Q46 18 72 32 88 62 58 82 34 97 8 92 34 82 34 64 32 48 22 34Z" fill="#ff7a14" INK/><path d="M62 42Q70 62 48 76" fill="none" stroke="#ffd08a" stroke-width="7" stroke-linecap="round"/><path d="M17 38Q22 18 46 18 72 16 79 36 66 32 60 42 50 32 42 42 32 30 17 38Z" fill="#3f9e4d" INK/><path d="M43 20Q42 8 56 4L62 11Q54 13 54 21Z" fill="#3f9e4d" INK/>',
};
export default [
  // --- Au bord du cratère ---
  // 1. NOUVEAUTÉ : le lampion
  { nom: 'Le premier lampion', idee: 'Joue à côté d\'un lampion : il s\'allume et reste là. Quand les onze brillent, toute la guirlande s\'envole.', couleurs: 5, coups: 14, buts: { lamps: true },
    en: 'The First Paper Lantern', conte: ['Pas de soupe avant que tout brille ! Tison, la petite salamandre, sert d\'allumette.', 'No soup until everything glows! Tison the little salamander is the matchstick.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      _, _,
      'LL_____LL',
      'LL_____LL',
      ' _______ ',
      '  _____  ',
      '   LLL   '] },

  { nom: 'Le mortier de grand-mère', idee: 'La pâte de piment colle au fond du mortier et les lampions en gardent les bords et le pied : allume un côté en frottant, l\'autre suivra.', couleurs: 5, coups: 21, buts: { lamps: true, jelly: true },
    en: 'Grandma\'s Mortar', conte: ['Paprika, neuf ans, pile le piment. « Doux », dit la recette. Elle vérifie. Ouh là.', 'Paprika, aged nine, pounds the pepper. "Mild", says the recipe. She checks. Oh my.'],
    plan: [
      '      ___',
      '     ____',
      '    ____ ',
      _, _,
      'LL_____LL',
      'LL_____LL',
      'LL_____LL',
      ' _______ ',
      '  _____  ',
      ' LL___LL '],
    fond: [N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', '..JJJJJ..', '...JJJ...'] },

  { nom: 'Le fourneau qui tousse', idee: 'La porte du four est en caisses et les lampions sèchent derrière : perce-la par le haut ou contourne-la par les côtés.', couleurs: 5, coups: 25, buts: { lamps: true, crates: true },
    en: 'The Coughing Stove', conte: ['Pfffou ! Un souffle remonte par la cheminée. Paprika est toute noire. Tison aussi.', 'Whoosh! A gust comes up the chimney. Paprika is all black. So is Tison.'],
    plan: [
      ' __      ',
      ' __      ',
      ' __      ',
      _, _, _,
      _,
      '_3333333_',
      '__3LLL3__',
      '__3LLL3__',
      '__ LLL __'] },

  { nom: 'Des hérissons sur la planche', idee: 'La purée part du bas de la planche, les hérissons dorment au milieu : allume les lampions en l\'étalant, et vise ceux qui sont réveillés.', couleurs: 5, coups: 25, buts: { lamps: true, hedgehogs: true, jam: 75 },
    en: 'Hedgehogs on the Board', conte: ['« Ce ne sont pas des châtaignes ! » crie Paprika. Le couteau s\'arrête. Ouf.', '"Those are not chestnuts!" cries Paprika. The knife stops. Phew.'],
    plan: [
      '  _____  ',
      '  _   _  ',
      '  _____  ',
      _, _, _,
      'LLhHhHhLL',
      'LLHhHhHLL',
      'LLhHhHhLL',
      _,
      _],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'] },

  { nom: 'Le moulin à poivre', idee: 'Les ballons sont les grains de poivre : gonfle-les au milieu, leur souffle allume les lampions des coins et balaie le poivre renversé.', couleurs: 5, coups: 25, buts: { lamps: true, balloons: true, jelly: true },
    en: 'The Pepper Mill', conte: ['Un tour de moulin, et la moitié du village éternue. L\'autre moitié dit « à tes souhaits ».', 'One turn of the mill and half the village sneezes. The other half says "bless you".'],
    plan: [
      '   ___   ',
      '  _____  ',
      '   ___   ',
      ' _______ ',
      _, _,
      ' _______ ',
      ' _______ ',
      'LL_OOO_LL',
      'LL_OOO_LL',
      'LL_____LL'],
    fond: [N, N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // --- On cuisine ---
  { nom: 'La poule dans la poêle', idee: 'La fumée cache la moitié de la poêle, et les œufs dorés tombent partout : fais pondre à gauche, puis lève la fumée pour les ramasser.', couleurs: 5, coups: 24, poules: [[1, 4]], buts: { golden: 15, jelly: true },
    en: 'The Hen in the Pan', conte: ['Une poule s\'est assise dans la poêle. Elle trouve la baignoire bien chauffée.', 'A hen has sat down in the frying pan. She finds the bathtub nicely heated.'],
    plan: [
      ' _____   ',
      '_______  ',
      '_______  ',
      '_______  ',
      _, _, _,
      '_______  ',
      '_______  ',
      '_______  ',
      ' _____   '],
    fond: [N, N, N, N, '....JJJ..', '....JJJ..', '....JJJ..', '....JJJ..', '....JJJ..', N, N],
    brume: { compte: [[3, 20]], zone: [N, N, N, '....111..', '....111..', '....111..', '....111..', '....111..', '....111..', N, N] } },

  // 7. DIFFICILE
  { nom: 'La balance penche', idee: 'Une noix s\'ouvre au premier coup et se referme si on l\'oublie : finis un plateau avant de toucher l\'autre, et fais descendre les cerises.', couleurs: 5, coups: 27, cerises: 2, buts: { nuts: true, cherries: 2 },
    en: 'The Tipping Scales', conte: ['Autant de noix que de cerises, dit la recette. La balance, elle, hésite.', 'As many nuts as cherries, says the recipe. The scales cannot decide.'],
    plan: [
      '   ___   ',
      _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ______',
      '__ ___NNN',
      '______NNN',
      'NNN___   ',
      'NNN___   ',
      '   ___   '] },

  // 8. REPOS
  { nom: 'Un piment pour la photo', idee: 'Du rouge pour la peau, du vert pour la queue : chaque flacon ne répond qu\'à sa couleur, et six caisses calent la pointe.', couleurs: 5, coups: 22, buts: { vases: true, crates: true },
    en: 'A Pepper Poses for a Photo', conte: ['« On sourit ! » Le piment ne bouge pas. Un vrai professionnel.', '"Say cheese!" The pepper does not move. A true professional.'],
    plan: [
      '      __ ',
      '     __  ',
      '  dd___  ',
      ' ddd____ ',
      '_________',
      _,
      _,
      ' aaaa____',
      '  aaaaa__',
      '    __222',
      '      222'] },

  { nom: 'La moustache du chef Cumin', idee: 'Les pointes de la moustache sont sucrées et des boîtes en fer calent le menton : un bonbon spécial d\'un côté compte aussi de l\'autre.', couleurs: 5, coups: 21, miroir: true, buts: { tins: true, jelly: true },
    en: 'Chef Cumin\'s Moustache', conte: ['Le chef Cumin se mire dans une louche. Pfffou ! Sa moustache part à l\'envers.', 'Chef Cumin admires himself in a ladle. Whoosh! His moustache flips over.'],
    plan: [
      ' ___ ___ ',
      _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '____ ____',
      _,
      '___III___',
      '__ III __',
      '   III   '],
    fond: [N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJ.....JJ', N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Tison se chauffe le ventre', idee: 'Ses taches sont des nappes à faire briller sous les grilles, et deux coffres dorment entre ses pattes : ouvre-les pour gagner de quoi finir la queue.', couleurs: 5, coups: 26, coffres: [[2, 5, [0, 2, 3]], [5, 5, [1, 2, 4]]], buts: { cages: true, chests: true, jelly: true },
    en: 'Tison Warms His Tummy', conte: ['La pierre est tiède. Tison s\'étale. « Il manque quelqu\'un à cette fête », soupire-t-il.', 'The stone is warm. Tison sprawls out. "Someone is missing at this party," he sighs.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '  _____  ',
      _,
      '__ ___ __',
      ' _______ ',
      ' _______ ',
      _,
      '__ ___ __',
      '   ____  ',
      '     ____'],
    sur: [N, N, N, N, N, N, N, '..KKKKK..', '...kkk...', '...kkkk..', N],
    fond: [N, N, N, 'jj.....jj', 'jj.....jj', N, N, 'jj.....jj', 'jj.....jj', N, '.....JJJJ'] },

  // --- Ça chauffe ---
  { nom: 'Le chocolat au piment', idee: 'Les lampions sont pris dans le chocolat : perce une cheminée vers eux, et n\'oublie pas d\'entamer la nappe à chaque coup.', couleurs: 5, coups: 20, buts: { lamps: true, choco: true },
    en: 'Chocolate with a Kick', conte: ['Une pincée de piment dans le chocolat. Une pincée de Tison, aussi : il est tombé dedans.', 'A pinch of pepper in the chocolate. A pinch of Tison too: he fell in.'],
    plan: [
      '  ___    ',
      '  ___    ',
      '_______  ',
      '_________',
      '_________',
      '_________',
      ' ______  ',
      'XXXXXXXX ',
      'XXLLLLXX ',
      'XXLLLLXX ',
      'XXXXXXXX '] },

  { nom: 'Le tablier qui bourdonne', idee: 'Les abeilles tournent sur la ceinture, les lampions dorment dans la poche et l\'ourlet est taché : descends par un pan, puis par l\'autre.', couleurs: 5, coups: 23, buts: { lamps: true, flies: true, jelly: true },
    en: 'The Buzzing Apron', conte: ['Une goutte de miel sur le tablier, et voilà quatorze abeilles qui veulent l\'essayer.', 'One drop of honey on the apron, and now fourteen bees want to try it on.'],
    plan: [
      '  _   _  ',
      '  _   _  ',
      '  _____  ',
      '  _____  ',
      _, _, _,
      '___LLL___',
      '__LLLLL__',
      '__LLLLL__',
      ' _______ '],
    sur: [N, N, N, N, '.bbbbbbb.', '.bbbbbbb.', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJ.....JJ', 'JJ.....JJ', '.jj...jj.'] },

  // 13. DIFFICILE
  { nom: 'La cocotte siffle un air', idee: 'Les clés sont sous le couvercle vissé et les bulles poussent d\'en bas : libère un côté, puis l\'autre, avant d\'ouvrir la soupape.', couleurs: 5, coups: 22, buts: { keys: true, bubbles: true, cages: true },
    en: 'The Pressure Cooker Whistles', conte: ['La cocotte siffle. Du fond du cratère, quelque chose lui répond. Juste. En rythme.', 'The cooker whistles. From deep in the crater, something answers. In tune. In time.'],
    plan: [
      '   ___   ',
      _,
      _,
      ' _______ ',
      _,
      _,
      _,
      ' __GGG__ ',
      ' __GGG__ ',
      ' KKUUUKK ',
      ' UUUUUUU '],
    sur: [N, N, N, N, N, N, 'KKKKKKKKK', '.KK...KK.', '.KK...KK.', N, N] },

  // 14. REPOS
  { nom: 'Brochettes et verre de lait', idee: 'Tout le monde a la bouche en feu : les broches tournent seules, cueille le bleu bien frais et croque les six cubes du bas.', couleurs: 5, coups: 19, tapis: [[2, 1], [8, -1]], buts: { crates: true, collect: { 4: 72 } },
    en: 'Skewers and a Glass of Milk', conte: ['« C\'est DOUX ? » hurle le village, bouche ouverte. Paprika distribue le lait.', '"This is MILD?" howls the village, mouths open. Paprika hands out the milk.'],
    plan: [
      '__ ___ __',
      '__ ___ __',
      _,
      '__ ___ __',
      '__ ___ __',
      _,
      '__ ___ __',
      '__ ___ __',
      _,
      '__ 222 __',
      '__ 222 __'] },

  { nom: 'Le tagine aux œufs', idee: 'La sauce est tout au fond, sous une croûte grillagée et des œufs à coquille épaisse : ouvre une brèche, puis fais-la remonter sous le couvercle.', couleurs: 5, coups: 18, buts: { eggs: true, jam: 62 },
    en: 'The Egg Tagine', conte: ['Tison soulève le couvercle : la sauce rit, les œufs aussi. On repose le couvercle.', 'Tison lifts the lid: the sauce giggles, so do the eggs. He puts the lid back.'],
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _,
      _,
      _,
      'FFFFFFFFF',
      ' FFFFFFF '],
    fond: [N, N, N, N, N, N, N, N, N, N, '..ccccc..'],
    sur: [N, N, N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', N, N] },

  { nom: 'Le cerf-volant s\'échappe', idee: 'Tout tombe vers le haut : les hérissons sont collés à la pointe, et les bonbons changeants du milieu te laissent choisir la couleur.', couleurs: 5, coups: 20, envers: true, buts: { hedgehogs: true, collect: { 1: 70 } },
    en: 'The Runaway Kite', conte: ['PFFFOU ! Le cerf-volant de Paprika monte, monte… puis plonge droit dans le cratère.', 'WHOOOSH! Paprika\'s kite climbs and climbs, then dives straight into the crater.'],
    plan: [
      '   HhH   ',
      '  hHhHh  ',
      ' HhHhHhH ',
      '_hHhHhHh_',
      _, _,
      ' _______ ',
      '  _____  ',
      '   ____  ',
      '    ____ ',
      '     ____'],
    sur: [N, N, N, N, '..mmmmm..', '..mmmmm..', N, N, N, N, N] },

  // --- Au fond du cratère ---
  // 17. SUPER DIFFICILE
  { nom: 'Le wagonnet dans le noir', idee: 'La poule bloque un côté, la fumée l\'autre, et le train doit passer entre les deux : quel côté dégager pendant que les ballons gonflent ?', couleurs: 5, coups: 26, poules: [[0, 3]], rails: [[[4, 1], [4, 6], [2, 6]]], buts: { golden: 18, balloons: true, rails: true },
    en: 'The Mine Cart in the Dark', conte: ['On descend. Il fait noir, il fait chaud, et ça sent… la soupe ? Au fond d\'un volcan ?', 'Down we go. It is dark, it is hot, and it smells of… soup? Inside a volcano?'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      'OO_____OO',
      'OOO   OOO',
      ' OO   OO '],
    brume: { compte: [[1, 18]], zone: [N, N, '......111', '......111', '......111', '......111', N, N, N, N, N] } },

  // --- À table ! ---
  // 18. REPOS
  { nom: 'Un éventail pour mamie', idee: 'Les lampions pendent au bord de l\'éventail et six caisses en tiennent le manche : suis l\'arrondi, il n\'y a rien de pressé.', couleurs: 5, coups: 21, buts: { lamps: true, crates: true },
    en: 'A Fan for Grandma', conte: ['Une vieille salamandre souffle sur son bol. Tison bondit : « MAMIE ! »', 'An old salamander is blowing on her bowl. Tison leaps up: "GRANDMA!"'],
    plan: [
      '____     ',
      '______   ',
      '_______  ',
      '________ ',
      '________ ',
      _, _,
      '_______LL',
      '22____LLL',
      '22___LLLL',
      '22       '] },

  { nom: 'Une pile de bols fumants', idee: 'Les bols du haut fument déjà : éteins la vapeur de pétards entre les bols en descendant, et garde un bonbon spécial pour les lampions du dernier bol.', couleurs: 5, coups: 19, meche: 8, buts: { lamps: true, timers: true },
    en: 'A Stack of Steaming Bowls', conte: ['Il faut un bol de plus. Un grand. Non, plus grand que ça. Encore plus grand.', 'We need one more bowl. A big one. No, bigger than that. Even bigger.'],
    plan: [
      _,
      _,
      ' _______ ',
      '  _____  ',
      _,
      _,
      ' _______ ',
      '  _____  ',
      'LLL___LLL',
      'LLL___LLL',
      ' LL___LL '],
    sur: [N, N, N, '..ttttt..', N, N, N, '..ttttt..', N, N, N] },

  // 20. GARDIEN
  { nom: 'La Grande Salamandre', idee: 'Elle souffle depuis ce matin sur sa soupe trop chaude : ses noix dans les pattes, ses trésors sous les joues, à toi de lui faire goûter le piment doux.', couleurs: 5, coups: 26, tresors: [[0, 2, 3, 2], [6, 2, 3, 2]], buts: { boss: 20, treasures: true, nuts: true },
    en: 'The Great Salamander', conte: ['Sa soupe est brûlante depuis ce matin. Et si on soufflait tous ensemble ?', 'Her soup has been scalding since this morning. What if we all blew together?'],
    plan: [
      ' __   __ ',
      ' _______ ',
      _, _,
      _,
      ' _______ ',
      '  _____  ',
      '_________',
      '__aaaaa__',
      'NNaaaaaNN',
      'NN ___ NN'],
    fond: [N, N, 'jjj...jjj', 'jjj...jjj', N, N, N, N, N, N, N] },
];
