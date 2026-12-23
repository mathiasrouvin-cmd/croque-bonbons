// Chapitre 65 « Carnaval Confetti » (1281 à 1300) : qui sera la reine ?
// Ce soir, le Roi Carnaval doit nommer sa reine, puis tirer la dernière fusée, et la fête sera finie. Mais Zip, une étincelle minuscule, s'est sauvée de son allumette :
// elle court de char en char et met tout le cortège sens dessus dessous. C'est la joueuse qui la poursuit (les contes lui disent « tu »).
// On peint le premier char (1), bataille de confettis (2), la fanfare des hérissons (3), le casse-noix géant (4), les serpentins (5), le clown (6), deux poules qui se disent
// reines (7), la bataille de farine (8), les œufs à confettis (9), le paon (10). On coince Zip… elle file en éclair (11), se cache derrière un masque (12), d'un balcon à l'autre (13),
// dans les bugnes (14), chez le maire (15), dans l'orchestre (16), et devant les miroirs elle devient mille (17). Une danse (18), la dernière fusée (19).
// Zip obéissait au Roi : il voulait que la fête dure toujours. Quant à la reine, il l'a reconnue dès le premier char : c'est la joueuse (20).
// Une silhouette par étape : le camion, les deux camps, le tambour et ses baguettes, le casse-noix, le serpentin, le clown et sa collerette, le char à quatre fenêtres, le sac de farine,
// les deux paniers, le paon, l'éclair, le loup, les balcons, la bugne fendue, le beffroi, le nœud papillon, les deux salles en miroir, les fanions, la fusée, la couronne du Roi.
// Caisses : 9, 12 et 18 seulement. Géant : le nez du clown (6). Cerises = les fruits que jongle le clown ; confiture = confettis ; brume = farine (8) et fumée (19).
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export const habillage = {
  vedettes: ['jam', 'tins'],
  couleurs: { cadre: '#e9deff', ombre: '#3f2592', panneau: '#9a78ea', ciel: '#fff7df', ciel2: '#ffdfe6', sol: '#f2b56e', contour: '#6b42c1', carte: ['#ffc766', '#a97cf0'] },
  // un bonnet de bouffon : trois cornes, trois grelots d'or, un bandeau crème
  embleme: '<path d="M18 74Q20 48 8 46 18 14 52 40V74Z" fill="#ff7a1f" INK/><path d="M82 74Q80 48 92 46 82 14 48 40V74Z" fill="#16b3b8" INK/><path d="M31 74Q34 34 50 15 66 34 69 74Z" fill="#fff3d6" INK/><rect x="13" y="70" width="74" height="19" rx="9" fill="#d92b86" INK/><g fill="#ffc928" INK><circle cx="13" cy="50" r="9"/><circle cx="87" cy="50" r="9"/><circle cx="50" cy="13" r="10"/></g>',
};
export default [
  // --- Le cortège s'ébranle ---
  { nom: 'Un char encore tout blanc', idee: 'Le camion du premier char attend sa peinture, rouge à l\'arrière et bleu à l\'avant ; ses roues en fer ne cèdent qu\'aux bonbons spéciaux.', couleurs: 5, coups: 25, buts: { vases: true, tins: true },
    en: 'A Float Still All White', conte: ['Le cortège part dans une heure et le premier char est tout blanc. À toi le pinceau !', 'The parade leaves in an hour and the first float is all white. Grab a brush!'],
    plan: [
      '______   ',
      '______   ',
      '______   ',
      _, _, _,
      'aaa___eee',
      'aaa___eee',
      'aaa___eee',
      ' __   __ ',
      ' II   II '],
    sur: [N, 'bbbbbb...', 'bbbbbb...', N, N, N, N, N, N, N, N] },

  { nom: 'Bataille de confettis !', idee: 'Deux camps, deux tas de confettis, un coffre dans chacun et un mur de chocolat au milieu : attaque le mur, il gagne du terrain.', couleurs: 5, coups: 19, coffres: [[1, 5, [0, 2, 4]], [6, 5, [1, 3, 4]]], buts: { jam: 80, chests: true, choco: true },
    en: 'Confetti Battle!', conte: ['Zip ! Une étincelle minuscule saute de l\'allumette du Roi et file dans les confettis.', 'Zip! A tiny spark hops off the King\'s match and darts into the confetti.'],
    plan: [
      '___   ___',
      '___   ___',
      _, _, _,
      '___XXX___',
      '___XXX___',
      '___XXX___',
      '___XXX___',
      '___XXX___',
      ' __XXX__ '],
    fond: ['cc.....cc', N, N, N, N, N, N, N, N, N, N] },

  { nom: 'La fanfare des hérissons', idee: 'Le petit train fait le tour du tambour pendant que les musiciens piquent un somme dessous : vise ceux qui ont les yeux ouverts.', couleurs: 5, coups: 20, rails: [[[0, 6], [0, 4], [8, 4], [8, 8]]], buts: { rails: true, hedgehogs: true },
    en: 'The Hedgehog Marching Band', conte: ['Zip a chatouillé le tambour. La fanfare se réveille, se rendort, joue la moitié d\'un air.', 'Zip tickled the drum. The band wakes, dozes off, and plays half a tune.'],
    plan: [
      '__     __',
      ' __   __ ',
      '  _____  ',
      _, _, _, _, _,
      '_HhHhHhH_',
      '_hHhHhHh_',
      'hHhHhHhHh'] },

  { nom: 'Le casse-noix claque des dents', idee: 'Deux tapis roulants font la mâchoire et les noix attendent sous le menton : ouvre une noix et finis-la avant qu\'elle ne se referme.', couleurs: 5, coups: 18, tapis: [[3, 1], [7, -1]], buts: { nuts: true, jelly: true },
    en: 'The Chattering Nutcracker', conte: ['Un casse-noix haut comme une maison ! Il claque des dents : il a peur des noix.', 'A nutcracker as tall as a house! Its teeth are chattering: it is scared of nuts.'],
    plan: [
      ' _______ ',
      ' _______ ',
      _, _,
      '  _____  ',
      '  _____  ',
      _, _,
      'NNNN_NNNN',
      'NNNN_NNNN',
      ' NNN_NNN '],
    fond: ['.jjjjjjj.', '.JJJJJJJ.', N, N, '..JJJJJ..', '..JJJJJ..', N, N, N, N, N] },

  { nom: 'Emmêlés dans les serpentins', idee: 'Un long serpentin noué en son milieu : défais les nœuds pour faire descendre les clés, et la dernière boucle s\'ouvrira.', couleurs: 5, coups: 28, buts: { cages: true, keys: true, jelly: true },
    en: 'Tangled in the Streamers', conte: ['Un serpentin de cent mètres ! Zip a fait un nœud au milieu. Puis onze autres.', 'A streamer a hundred metres long! Zip tied a knot in the middle. Then eleven more.'],
    plan: [
      '______   ',
      '_______  ',
      ' _______ ',
      '  _______',
      '   ______',
      '  ______K',
      ' _______ ',
      '_______  ',
      'GGGG__   ',
      'GGGG___  ',
      ' GGG___K '],
    sur: [N, N, N, '..KKKKKKK', '...KKKKKK', '..KKKKKK.', '.KKKKKKK.', N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'jjjj.....', 'jjjj.....', '.jjj.....'] },

  { nom: 'Pouêt ! fait le nez rouge', idee: 'Le clown a lancé tous ses fruits en l\'air : son gros nez leur barre la route, et la mousse de son bain remonte par la collerette.', couleurs: 5, coups: 23, cerises: 8, geants: [[3, 4, 3, 2, 6]], buts: { cherries: 8, giants: true, bubbles: true },
    en: 'Honk! Goes the Red Nose', conte: ['Le clown jongle avec huit cerises. Zip passe dessous. Il ne jongle plus du tout.', 'The clown is juggling eight cherries. Zip runs under him. He is not juggling now.'],
    plan: [
      '   ___   ',
      '  _____  ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '_________',
      'UUUUUUUUU',
      'UU UUU UU'] },

  // 7. DIFFICILE
  { nom: 'Deux reines, c\'est une de trop', idee: 'Deux poules sur le même char, et chacune veut sa part : partage tes coups, et n\'oublie pas les lampions, ils ne partent que tous ensemble.', couleurs: 5, coups: 28, poules: [[1, 5], [6, 5]], buts: { golden: 9, lamps: true },
    en: 'Two Queens Is One Too Many', conte: ['« La reine, c\'est moi ! » « Non, moi ! » Elles pondent des œufs d\'or pour le prouver.', '"I am the queen!" "No, me!" They are laying golden eggs to prove it.'],
    plan: [
      ' _______ ',
      _,
      '_  ___  _',
      '_  ___  _',
      _, _, _, _,
      '_  LLL  _',
      '_  LLL  _',
      '___LLL___'] },

  // 8. REPOS
  { nom: 'La bataille de farine', idee: 'Une pause toute blanche : cueille du rouge pour que la farine retombe, et des ballons apparaîtront dans le sac.', couleurs: 5, coups: 20, buts: { balloons: true, jelly: true },
    en: 'The Flour Fight', conte: ['Un sac de farine a éclaté. Tout le monde est déguisé en fantôme, sans le vouloir.', 'A sack of flour has burst. Everyone is dressed as a ghost, quite by accident.'],
    plan: [
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      _,
      '__OO_OO__',
      '__OO_OO__',
      _, _,
      ' _______ '],
    fond: [N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N],
    brume: { compte: [[0, 20]], zone: [N, N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N] } },

  { nom: 'Des œufs pleins de confettis', idee: 'Deux paniers fermés par un couvercle : lequel ouvrir d\'abord ? Sous le bois, les œufs demandent deux coups chacun.', couleurs: 5, coups: 19, buts: { eggs: true, crates: true, jelly: true },
    en: 'Eggs Full of Confetti', conte: ['On les casse sur la tête des copains. Tu en as déjà trois dans les cheveux.', 'You crack them on your friends\' heads. There are already three in your hair.'],
    plan: [
      _, _, _, _, _,
      '____ ____',
      '3333 3333',
      'FFFF FFFF',
      'FFFF FFFF',
      'FFFF FFFF',
      ' FF   FF '],
    fond: [N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le paon fait la roue', idee: 'Ses plumes changent de couleur à chaque coup : attends la bonne teinte pour fabriquer les bonbons spéciaux que réclame son ventre en fer.', couleurs: 5, coups: 19, buts: { jelly: true, tins: true },
    en: 'The Peacock Struts', conte: ['Le plus beau char du défilé. « Je sais », dit le paon, qui n\'avait rien demandé.', 'The finest float in the parade. "I know," says the peacock, though no one asked.'],
    plan: [
      ' _ _ _ _ ',
      _, _, _, _, _, _,
      ' _______ ',
      '  _III_  ',
      '   III   ',
      '   III   '],
    sur: [N, '.mmmmmmm.', 'mm.....mm', 'mm.....mm', N, N, N, N, N, N, N],
    fond: [N, N, N, '...JJJ...', '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', '.JJJJJJJ.', N, N, N] },

  // --- On poursuit Zip ---
  { nom: 'Zip a filé en éclair', idee: 'L\'étincelle a dessiné un éclair et allumé la barre du milieu : souffle les mèches d\'abord, les papillons de papier t\'attendront aux deux bouts.', couleurs: 5, coups: 19, meche: 10, buts: { timers: true, flies: true, jelly: true },
    en: 'Zip Is Off in a Flash', conte: ['Tu la tenais ! Presque. Elle zigzague, et toutes les mèches font « pchhh ».', 'You had her! Nearly. She zigzags off, and every fuse goes "fssss".'],
    plan: [
      '   ______',
      '  ______ ',
      ' ______  ',
      '______   ',
      _, _, _,
      '   ______',
      '  ______ ',
      ' ______  ',
      '______   '],
    sur: [N, '..bbbbbb.', '.bbbbbb..', 'bbbbbb...', N, 'ttttttttt', N, N, N, N, N],
    fond: [N, N, N, N, N, N, 'JJJJJJJJJ', '...JJJJJJ', '..JJJJJJ.', '.JJJJJJ..', 'JJJJJJ...'] },

  { nom: 'Beau masque, qui es-tu ?', idee: 'Une joue rose, une joue verte, du jaune sur le nez : chaque couleur du masque se décolle avec la sienne, et les deux rubans du bas sont bien attachés.', couleurs: 5, coups: 28, buts: { vases: true, crates: true },
    en: 'Fine Mask, Who Are You?', conte: ['Derrière ce masque, ça brille un peu trop. « Je suis… un lampadaire », dit Zip.', 'Something behind this mask is glowing a bit much. "I am… a lamp post," says Zip.'],
    plan: [
      '__     __',
      '___   ___',
      _, _,
      '_  ___  _',
      '__ ___ __',
      _,
      'bb__c__dd',
      'bbbcccddd',
      '111   111',
      ' 1     1 '] },

  // 13. DIFFICILE
  { nom: 'D\'un balcon à l\'autre', idee: 'Une seule poignée de confettis au milieu de la rue : porte-la jusqu\'aux quatre balcons, les coffres d\'en haut t\'aideront à atteindre ceux d\'en bas.', couleurs: 5, coups: 20, coffres: [[0, 1, [0, 1, 2]], [7, 1, [2, 3, 4]]], buts: { jam: 70, chests: true, jelly: true },
    en: 'From Balcony to Balcony', conte: ['Zip saute de balcon en balcon. Les dames du troisième lui offrent un biscuit.', 'Zip hops from balcony to balcony. The ladies on the third floor give her a biscuit.'],
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      _, _],
    fond: [N, N, N, N, '...ccc...', N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N] },

  // 14. REPOS
  { nom: 'Bugnes et sucre glace', idee: 'Une bugne, c\'est un losange avec une fente : croque le chocolat du bas et secoue le sucre glace sur les côtés.', couleurs: 5, coups: 23, buts: { choco: true, jelly: true },
    en: 'Fritters and Icing Sugar', conte: ['Une pause bugnes. Tu en prends une. Le plateau est vide. Personne n\'a rien vu.', 'Fritter break. You take one. The tray is empty. Nobody saw a thing.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      'XXXXXXXXX',
      ' XXXXXXX ',
      ' XXXXXXX ',
      '  XXXXX  '],
    fond: [N, N, N, 'jj.....jj', 'jj.....jj', 'jj.....jj', 'jj.....jj', N, N, N, N] },

  { nom: 'Monsieur le maire a perdu les clés', idee: 'Les clés de la ville sont dans les coins, sous une foule de hérissons : ouvre un côté, puis l\'autre, et la grande porte du beffroi cédera.', couleurs: 5, coups: 25, buts: { keys: true, hedgehogs: true, jelly: true },
    en: 'The Mayor Has Lost the Keys', conte: ['Le maire doit donner les clés de la ville au Roi. Il fouille son autre pantalon.', 'The mayor must hand the King the keys to the city. He checks his other trousers.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '   ___   ',
      _, _, _, _,
      '___GGG___',
      'hHhGGGhHh',
      'HhHGGGHhH',
      'KhHGGGHhK'],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'] },

  { nom: 'Les castagnettes du chef', idee: 'Un nœud papillon géant : le nœud du milieu est ficelé serré, et les deux ailes sont pleines de noix à claquer deux fois de suite.', couleurs: 5, coups: 27, buts: { nuts: true, cages: true },
    en: 'The Conductor\'s Castanets', conte: ['Clac, clac ! Le chef d\'orchestre joue des noix. Zip s\'est cachée dans son nœud papillon.', 'Clack, clack! The conductor is playing walnuts. Zip is hiding in his bow tie.'],
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      _, _, _, _,
      'NNN___NNN',
      'NN__ __NN',
      '___   ___',
      '__     __'],
    sur: [N, N, N, '..kkkkk..', '..KKKKK..', '..kkkkk..', N, N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Mille Zip dans les miroirs', idee: 'Deux salles jumelles : ce que tu joues à gauche se casse aussi à droite. Sers la poule d\'un côté, et le miroir grattera la mousse de l\'autre.', couleurs: 5, coups: 19, miroir: true, poules: [[1, 3]], tresors: [[0, 6, 3, 2], [6, 6, 3, 2]], buts: { golden: 15, treasures: true, jelly: true, bubbles: true },
    en: 'A Thousand Zips in the Mirrors', conte: ['Une étincelle, ça allait. Mais mille ? La poule salue poliment chacune.', 'One spark was fine. But a thousand? The hen politely greets each one.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '_UUUUUUU_',
      '_UUUUUUU_'],
    fond: [N, N, 'JJJJ.JJJJ', '...J.JJJJ', '...J.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N, N] },

  // --- Minuit approche ---
  // 18. REPOS
  { nom: 'On danse sous les fanions', idee: 'Une pause en musique : les lampions s\'allument un par un et partent tous ensemble, puis la pointe des fanions se décroche.', couleurs: 5, coups: 20, buts: { lamps: true, crates: true },
    en: 'Dancing Under the Bunting', conte: ['La musique est trop belle. Zip danse avec toi, et personne ne regarde l\'heure.', 'The music is too lovely. Zip dances with you, and nobody checks the time.'],
    plan: [
      ' _______ ',
      _, _, _, _,
      'LLL___LLL',
      'LLL___LLL',
      '_________',
      '111111111',
      ' 1  1  1 ',
      ' 1  1  1 '] },

  { nom: 'La dernière fusée', idee: 'Deux nuages de fumée cachent le fer des réservoirs : lève-les quand tu as de quoi le percer, et garde le souffle des ballons pour la fin.', couleurs: 5, coups: 24, buts: { balloons: true, tins: true },
    en: 'The Last Rocket', conte: ['Plus qu\'une fusée, et la fête sera finie. Zip se cache derrière toi : elle ne veut pas.', 'One rocket left, then the party is over. Zip hides behind you: she does not want to.'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' __OOO__ ',
      ' __OOO__ ',
      _, _,
      'II_____II',
      'II_____II',
      '__ ___ __'],
    brume: { compte: [[2, 14], [4, 14]], zone: [N, N, N, N, N, N, N, '111...222', '111...222', '111...222', '11.....22'] } },

  // 20. GARDIEN
  { nom: 'Le Roi Carnaval et sa reine', idee: 'Le petit train promène la traîne de son manteau : couvre-la de confettis et fais rire le Roi avec tes bonbons spéciaux.', couleurs: 5, coups: 21, rails: [[[0, 4], [0, 7], [8, 7], [8, 4]]], buts: { boss: 24, rails: true, flies: true, jam: 72 },
    en: 'King Carnival and His Queen', conte: ['Il voulait que la fête dure toujours. Et sa reine ? Depuis le premier char, c\'est toi !', 'He wanted the party to last forever. And his queen? Since the first float, it is you!'],
    plan: [
      '_   _   _',
      '__ ___ __',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  '],
    sur: [N, N, '.bbbbbbb.', '.bbbbbbb.', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'] },
];
