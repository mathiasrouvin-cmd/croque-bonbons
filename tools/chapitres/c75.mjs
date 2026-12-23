// Chapitre 75 « Usine Pétillante » (1481 à 1500) : le robot qui voulait savoir quel goût ça a.
// Au pied du volcan, l'usine remplit mille sachets de bonbons pétillants par jour. Rivet, le plus maladroit des robots trieurs, en a rempli un million
// et n'en a jamais goûté un seul : il n'a pas de langue ! Aujourd'hui il pose la question à tout le monde : « C'est quoi, le goût ? »
// Huguette la contremaîtresse, la clé géante, les toits de l'usine, la grande fiole (1-5) ; l'infirmerie, les tuyaux jumeaux, la gamelle, l'étagère (6-9) ;
// le volcan qui chauffe tout (10) ; le croqueur d'essai, la botte, le court-circuit, le bouton rouge (11-14) ; la papillote, la cheminée, la réserve (15-17).
// Le crépitement lui souffle la réponse : le pétillant, ça s'ÉCOUTE ! Il met un casque et entend enfin le goût (18), remplit son sachet à lui (19),
// et le partage avec la Grande Chaudière, qui chauffe l'usine depuis cent ans sans que personne lui ait rien offert (20). Pas de voleur, pas de méchant.
// Silhouettes = images : tête de robot, cuve, clé plate, toits en dents de scie, fiole renversée, croix de secours, tuyaux en H, gamelle, étagère en escalier, volcan,
// mâchoire, botte, éclair, gros bouton, papillote, cheminée et sa fumée, armoire, casque audio, sachet dentelé, chaudière à deux cheminées.
// Caisses : la gamelle (8) et les oreillettes du casque (18), rien d'autre. Géants : 3 (vivant) et 12. Caméléons : 18 seulement, les bonbons qui dansent.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['tins', 'bubbles'],
  couleurs: { cadre: '#fff0b8', ombre: '#5b3a10', panneau: '#e3ab35', ciel: '#fff4ea', ciel2: '#ffd8c8', sol: '#c3a3b4', contour: '#8a5a1c', carte: ['#ffdf8a', '#c9853a'] },
  // la tête de Rivet : une boîte turquoise, deux gros yeux ronds, une antenne à boule orange, deux écrous aux oreilles, une bouche en grille
  embleme: '<path d="M50 30V14" fill="none" stroke="#3a1024" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="12" r="9" fill="#ff8a1f" INK/><path d="M4 48H20V74H4ZM80 48H96V74H80Z" fill="#ff8a1f" INK/><path d="M26 28H74Q86 28 86 40V82Q86 94 74 94H26Q14 94 14 82V40Q14 28 26 28Z" fill="#25bfae" INK/><circle cx="34" cy="52" r="14" fill="#ffffff" INK/><circle cx="66" cy="52" r="14" fill="#ffffff" INK/><circle cx="37" cy="54" r="6" fill="#3a1024"/><circle cx="63" cy="54" r="6" fill="#3a1024"/><path d="M30 74H70V86H30Z" fill="#fff0c4" INK/><path d="M43 74V86M57 74V86" fill="none" INK/>',
};
export default [
  // --- La question de Rivet ---
  { nom: 'Rivet pose une question', idee: 'Le ventre du robot est en fer : ouvre la grille de sa bouche pour avoir de la place, puis fabrique des bonbons spéciaux juste au-dessus.', couleurs: 5, coups: 23, buts: { tins: true, cages: true },
    en: 'Rivet Has a Question', conte: ['Rivet a emballé un million de bonbons. « C\'est quoi, le goût ? » Il n\'a pas de langue.', 'Rivet has wrapped a million sweets. "What is taste?" He has no tongue.'],
    plan: [
      '    _    ',
      ' _______ ',
      _,
      '__ ___ __',
      '__ ___ __',
      _,
      _,
      ' _______ ',
      '  _____  ',
      '___III___',
      '___III___'],
    sur: [N, N, N, N, N, '..KKKKK..', '..kkkkk..', N, N, N, N] },

  { nom: 'La louche est tombée dedans', idee: 'La trappe tient les bulles au fond de la cuve : trouve les deux clés aux pieds, ou commence par les coffres qui offrent de quoi aller vite ?', couleurs: 5, coups: 22, coffres: [[1, 3, [0, 1, 2]], [6, 3, [1, 3, 4]]], buts: { chests: true, bubbles: true, jelly: true },
    en: 'The Ladle Fell In', conte: ['Huguette, la chef, dit : « Le goût ? C\'est comme retrouver sa louche. » Plouf.', 'Huguette, the boss, says: "Taste? It is like finding your ladle." Splash.'],
    plan: [
      _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _GGGGG_ ',
      ' _GGGGG_ ',
      '__UUUUU__',
      '__UUUUU__',
      'K_     _K'],
    sur: [N, N, N, N, N, N, '.K.....K.', '.K.....K.', 'KK.....KK', 'KK.....KK', '.K.....K.'],
    fond: [N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', '..JJJJJ..', N] },

  { nom: 'La clé du très gros boulon', idee: 'Les cerises descendent tout le long de la clé plate : écarte le visiteur qui se promène, et lève la brume pour ouvrir le chemin du bas.', couleurs: 5, coups: 22, cerises: 6, geants: [[1, 3, 2, 2, 7, 'marche']], buts: { cherries: 6, giants: true },
    en: 'A Spanner for a Huge Bolt', conte: ['Le mécano répond : « Le goût, ça se serre d\'un quart de tour. » Rivet prend note.', 'The mechanic says: "Taste? Tighten it a quarter turn." Rivet writes that down.'],
    plan: [
      '___   ___',
      '___   ___',
      _, _, _,
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _,
      ' _______ '],
    brume: { compte: [[3, 22]], zone: [N, N, N, N, N, N, N, '.1111111.', '111111111', '111111111', N] } },

  { nom: 'Les toits rayés de sirop', idee: 'Deux tapis courent sous les toits en dents de scie : le sirop part du coin du bas, à toi de le faire monter jusqu\'aux pointes.', couleurs: 5, coups: 18, tapis: [[5, 1], [8, -1]], buts: { jam: 82, special: { r: 8 } },
    en: 'Syrup-Striped Roofs', conte: ['Sur les toits, le ramoneur dit : « Le goût, ça colle. » Ses deux chaussures aussi.', 'Up on the roof, the sweep says: "Taste is sticky." So are both his shoes.'],
    plan: [
      '_  _  _  ',
      '__ __ __ ',
      _, _, _, _, _, _, _, _, _],
    sur: [N, N, N, N, N, N, 'KKK...KKK', 'KKK...KKK', N, 'KKK...KKK', N],
    fond: [N, N, N, N, N, N, N, N, N, N, 'c........'] },

  { nom: 'La chimiste tient tout à l\'envers', idee: 'La fiole est retournée et tout tombe vers le haut : le col te nourrit par en dessous, choisis quel rayon de flacons vider le premier.', couleurs: 5, coups: 22, envers: true, buts: { vases: true },
    en: 'The Chemist Holds It Upside Down', conte: ['« Le goût, c\'est de la chimie ! » Elle retourne la fiole. Tout tombe au plafond.', '"Taste is chemistry!" She flips the flask. Everything falls onto the ceiling.'],
    plan: [
      'bbbcccddd',
      'bbbcccddd',
      'bbbcccddd',
      'bb_____dd',
      _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '  _____  '] },

  // --- Le tour des ateliers ---
  { nom: 'Rien de cassé, docteur ?', idee: 'Les voyants sont aux deux bras de la croix, là où il y a le moins de place : allume-les tous, et chasse les abeilles avant de laver le bas.', couleurs: 5, coups: 23, buts: { lamps: true, flies: true, jelly: true },
    en: 'Nothing Broken, Doctor?', conte: ['À l\'infirmerie : « Dites aaah. » Rivet dit bip. Tous les voyants s\'allument.', 'In the sick bay: "Say aaah." Rivet says beep. Every light comes on.'],
    plan: [
      '  _____  ',
      '  _____  ',
      '  _____  ',
      _, _, _,
      'LL_____LL',
      'LL_____LL',
      'LL_____LL',
      '  _____  ',
      '  _____  '],
    sur: [N, N, N, '.bbbbbbb.', '.bbbbbbb.', '..bbbbb..', N, N, N, N, N],
    fond: [N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', '..JJJJJ..', '..JJJJJ..'] },

  // 7. DIFFICILE
  { nom: 'Les tuyaux jumeaux', idee: 'Le chocolat bouche le tuyau de droite : joue à gauche, le miroir frappe en face, et coupe la tache avant qu\'elle ne passe le pont.', couleurs: 5, coups: 22, miroir: true, buts: { choco: true, jelly: true },
    en: 'The Twin Pipes', conte: ['Rivet crie dans un tuyau : « Quel goût ? » L\'autre répond : « Quel goût ? »', 'Rivet shouts into one pipe: "What taste?" The other replies: "What taste?"'],
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _, _,
      '____ XXXX',
      '____ XXXX',
      '____ XXXX',
      '____ XXXX',
      '____ XXXX'],
    sur: [N, N, N, N, N, N, N, N, 'KKKK.....', 'KKKK.....', 'KKKK.....'],
    fond: [N, N, N, N, N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ'] },

  // 8. REPOS
  { nom: 'La gamelle du midi', idee: 'Une pause : des hérissons font la sieste dans la gamelle, ouvre le bord et cueille ceux qui se réveillent.', couleurs: 5, coups: 22, buts: { hedgehogs: true, crates: true },
    en: 'The Midday Lunchbox', conte: ['La sirène sonne, on ouvre la gamelle. Le dessert ronfle. Il a des piquants.', 'The whistle blows, the lunchbox opens. Dessert is snoring. It has spikes.'],
    plan: [
      '  _____  ',
      '  _   _  ',
      _, _, _, _, _,
      '22_____22',
      '22hHhHh22',
      '22HhHhH22',
      ' 2hHhHh2 '] },

  { nom: 'L\'étagère des goûts ratés', idee: 'Des bocaux chauffent sur les marches : éteins-les en descendant, puis fais sauter les ficelles pour atteindre les œufs de la réserve.', couleurs: 5, coups: 20, meche: 11, buts: { eggs: true, timers: true, jelly: true },
    en: 'The Shelf of Failed Flavours', conte: ['Goût chaussette. Goût mardi. Goût rideau. « Ceux-là, dit Huguette, on n\'ouvre pas. »', 'Sock flavour. Tuesday flavour. Curtain flavour. "Those," says Huguette, "stay shut."'],
    plan: [
      '___      ',
      '___      ',
      '_____    ',
      '_____    ',
      '_______  ',
      '_______  ',
      _, _,
      'FFFFFFFFF',
      'FFFFFFFFF',
      'FFFFFFFFF'],
    sur: [N, N, '...tt....', '...tt....', '.....tt..', N, '.......tt', 'KKKKKKKKK', N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le volcan fait tourner la boutique', idee: 'Une poule au chaud sur chaque pente, une coulée brillante au milieu, et le trésor de fer dans le foyer : de quel côté descendre ?', couleurs: 5, coups: 25, poules: [[1, 5], [6, 5]], buts: { golden: 9, tins: true, jelly: true },
    en: 'The Volcano Runs the Shop', conte: ['C\'est le volcan qui chauffe les cuves. Les poules ont trouvé les meilleures places.', 'The volcano heats the vats. The hens have found the best seats.'],
    plan: [
      '  __ __  ',
      '  __ __  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '___III___',
      '___III___',
      _],
    fond: [N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '..JJJJJ..', N, N, N] },

  // --- Chacun son avis ---
  { nom: 'Le croqueur d\'essai', idee: 'Une mâchoire de noix, il faut deux coups de suite pour chacune : gonfle les ballons du menton, leur souffle ouvrira les dents du bas.', couleurs: 5, coups: 25, buts: { nuts: true, balloons: true },
    en: 'The Test Muncher', conte: ['Cette machine croque tout pour voir. « Alors, ce goût ? » demande Rivet. « Crunch. »', 'This machine munches everything. "So, how does it taste?" asks Rivet. "Crunch."'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '_NNNNNNN_',
      '__     __',
      '__     __',
      '_NNNNNNN_',
      ' _______ ',
      '  OOOOO  '] },

  { nom: 'Huguette a perdu une botte', idee: 'Les lacets serrent toute la tige et un gros caillou s\'est coincé au bout du pied : délace d\'abord, ou creuse par la semelle ?', couleurs: 5, coups: 23, geants: [[6, 7, 3, 2, 8]], buts: { giants: true, cages: true, jelly: true },
    en: 'Huguette Has Lost a Boot', conte: ['« Mon goût préféré ? Trouve ma botte et je te le dis. » C\'était la soupe.', '"My favourite taste? Find my boot and I will tell you." It was soup.'],
    plan: [
      '_______  ',
      '_______  ',
      ' ______  ',
      ' ______  ',
      ' ______  ',
      ' _______ ',
      _, _, _, _,
      '____ ____'],
    sur: [N, N, '..KKKKK..', '..KKKKK..', '..KKKKK..', '..KKKKK..', '..KKKK...', N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJ.JJJJ'] },

  // 13. DIFFICILE
  { nom: 'Qui a branché la bouilloire ?', idee: 'L\'éclair est plein de bulles tout en bas : elles ne monteront que si tu dégages les virages, où la mousse est la plus épaisse.', couleurs: 5, coups: 24, buts: { bubbles: true, jelly: true },
    en: 'Who Plugged In the Kettle?', conte: ['Zzzap ! Toute l\'usine s\'éteint. Dans le noir, on entend : « C\'était ça, le goût ? »', 'Zzzap! The whole factory goes dark. A voice asks: "Was that the taste?"'],
    plan: [
      '   ______',
      '  ______ ',
      ' ______  ',
      '______   ',
      _,
      ' ________',
      '   ______',
      '  ______ ',
      ' _____   ',
      ' UUUU    ',
      'UUUU     '],
    sur: [N, N, N, N, N, N, N, N, '.KKKKK...', N, N],
    fond: [N, N, N, N, 'jjjjjjjjj', '.JJJJJJJJ', '...JJJJJJ', '..JJJJJJ.', '.JJJJJ...', '.JJJJ....', 'JJJJ.....'] },

  // 14. REPOS
  { nom: 'Surtout, ne pas appuyer', idee: 'Une pause : les deux coffres sont vissés aux coins du socle, leurs cadeaux feront sauter les ficelles du milieu.', couleurs: 5, coups: 21, coffres: [[0, 9, [0, 1, 2]], [7, 9, [0, 3, 4]]], buts: { chests: true, jelly: true },
    en: 'Whatever You Do, Don\'t Press', conte: ['Un gros bouton, un écriteau : « Défense d\'appuyer ». Rivet appuie. Pluie de confettis !', 'A big button, a sign: "Do not press". Rivet presses. It rains confetti!'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _, _, _],
    sur: [N, N, N, N, N, N, N, N, N, '..KKKKK..', '..KKKKK..'],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', '..JJJJJ..', '..JJJJJ..'] },

  // --- Et si ça s'écoutait ? ---
  { nom: 'La papillote fait cric crac', idee: 'Le sirop entre par un coin et la porte barre le milieu : prends les deux clés du bas pour qu\'il traverse la papillote entière.', couleurs: 5, coups: 25, buts: { keys: true, jam: 56, jelly: true },
    en: 'The Wrapper Goes Crinkle', conte: ['Rivet froisse un papier. Cric, crac. Il recommence. Tiens, c\'est joli.', 'Rivet crumples a wrapper. Crinkle, crackle. He does it again. Oh, that is nice.'],
    plan: [
      '___   ___',
      '____ ____',
      _,
      ' _______ ',
      '  _____  ',
      '  GGGGG  ',
      '  GGGGG  ',
      ' _GGGGG_ ',
      _,
      '____ ____',
      'K__   __K'],
    sur: [N, N, N, N, N, N, N, N, 'KKK...KKK', 'KKKK.KKKK', '.KK...KK.'],
    fond: ['cc.......', 'cc.......', N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N] },

  { nom: 'La cheminée fredonne', idee: 'La fumée cache la moitié des lampions : récolte du rose pour la chasser, et vide les flacons du foyer en attendant les derniers.', couleurs: 5, coups: 26, buts: { lamps: true, vases: true },
    en: 'The Chimney Is Humming', conte: ['L\'air chaud passe dans la cheminée : hou, hou. Rivet colle son écrou contre la brique.', 'Warm air blows through the chimney: hoo, hoo. Rivet puts his ear-nut to the brick.'],
    plan: [
      '  ______ ',
      ' ________',
      ' __LLLLL_',
      ' ________',
      ' ________',
      ' _______ ',
      ' _____   ',
      ' _____   ',
      'aaa___eee',
      'aaaLLLeee',
      'aaaLLLeee'],
    brume: { compte: [[1, 22]], zone: [N, '...11111.', '...11111.', '...11111.', N, N, N, N, N, N, N] } },

  // 17. SUPER DIFFICILE
  { nom: 'La réserve du treizième bocal', idee: 'Le chariot serpente entre les rayons pendant que le chocolat grimpe par les deux coins : coupe-le d\'abord, les abeilles attendront.', couleurs: 5, coups: 22, rails: [[[7, 1], [1, 1], [1, 4], [7, 4]]], buts: { rails: true, choco: true, flies: true, jelly: true },
    en: 'The Thirteenth Jar', conte: ['Douze bocaux sont muets. Le treizième crépite tout seul dans le noir. Chut…', 'Twelve jars are silent. The thirteenth crackles all alone in the dark. Shh…'],
    plan: [
      ' _______ ',
      _,
      '___   ___',
      '___   ___',
      _, _, _,
      'XXX___XXX',
      'XXXX_XXXX',
      'XXXX_XXXX',
      'XXX   XXX'],
    sur: [N, N, N, N, N, 'bbb...bbb', '.bbbbbbb.', '...bbb...', N, N, N],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJ...JJJ'] },

  // 18. REPOS
  { nom: 'Rivet entend le goût', idee: 'Une pause avec un casque sur les oreilles : les bonbons dansent et changent de couleur, cueille le jaune au bon moment.', couleurs: 5, coups: 23, buts: { crates: true, collect: { 2: 60 } },
    en: 'Rivet Hears the Taste', conte: ['Cric, crac, pop ! Le pétillant, ça s\'écoute ! Rivet danse. Il perd deux vis.', 'Crackle, pop! Fizzy sweets are for listening! Rivet dances. He loses two screws.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '___   ___',
      '___   ___',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '1111 1111',
      ' 222 222 '],
    sur: [N, N, N, N, N, N, '.mmm.mmm.', '.mmm.mmm.', '.mmm.mmm.', N, N] },

  // --- À partager ---
  { nom: 'Le premier sachet de Rivet', idee: 'Trois surprises sont tombées dans le sachet : ouvre une poche entière avant d\'en entamer une autre, la plus grande est cachée au fond.', couleurs: 5, coups: 24, tresors: [[1, 4, 3, 2], [5, 4, 3, 2], [2, 7, 5, 2]], buts: { treasures: true, jelly: true },
    en: 'Rivet\'s Very First Bag', conte: ['Le million et unième sachet est pour lui. Il écrit « Rivet » dessus. À l\'envers.', 'Bag one million and one is for him. He writes "Rivet" on it. Upside down.'],
    plan: [
      '_ _ _ _ _',
      _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      '_ _ _ _ _'],
    sur: [N, N, N, N, '.KKK.KKK.', '.KKK.KKK.', N, '..KKKKK..', '..KKKKK..', N, N],
    fond: [N, N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', N, '..JJJJJ..', '..JJJJJ..', N, N] },

  // 20. GARDIEN
  { nom: 'La Grande Chaudière tend l\'oreille', idee: 'Deux poules se chauffent au pied de la chaudière, de chaque côté du foyer aux hérissons : tout se joue en bas, entre elles.', couleurs: 5, coups: 28, poules: [[1, 6], [6, 6]], buts: { boss: 16, golden: 6, hedgehogs: true },
    en: 'The Great Boiler Leans In', conte: ['Cent ans qu\'elle chauffe, et personne ne lui a rien offert. « Écoute ça », dit Rivet.', 'A hundred years of heating, and never one treat. "Listen to this," says Rivet.'],
    plan: [
      '__     __',
      '__     __',
      _,
      '___   ___',
      '___   ___',
      _, _, _,
      _,
      '___hHh___',
      ' __HhH__ '] },
];
