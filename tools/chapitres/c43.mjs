// Chapitre 43 « Observatoire Réglisse » (841 à 860) : le train qui raccompagne les étoiles.
// Madame Véga, astronome très distraite, a mis les étoiles en bocal pour les compter… puis elle a oublié où elle avait rangé les bocaux.
// Son chat Pluton, coiffé d'une casquette de chef de gare, déroule des rails de réglisse dans le ciel : il ramènera les étoiles chez elles, une par une.
// Le départ et la coupole (1-2), la Flèche, le Cheval, la planète à anneau (3-5), le télescope, le croissant croqué, le pyjama (6-8), la poule en fusée (9),
// la doyenne des étoiles (10), la station, la Voie lactée, la réserve aux bocaux (11-13), la promenade lunaire (14), l'escalier, la soucoupe (15-16),
// le levier de l'apesanteur (17), la sieste de Pluton (18), le retour de la Grande Casserole (19), et la miette sur la lentille : un bébé trou noir affamé (20).
// Train = il n'avance que si l'on joue contre lui : c'est lui qui dit où jouer. 1 un virage ; 2 vers le hangar ; 3 il remonte la pointe ; 4 au-dessus de la brume ;
// 5 le long de l'anneau penché ; 11 deux trains en sens contraires ; 12 l'escalier de la Voie lactée ; 18 sous la queue du chat ; 19 du manche au fond de la casserole.
// Caisses : le hangar (2), les pieds du télescope (6), la soute centrale (11), le dessous de l'escalier (15), les pattes de Pluton (18).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['rails', 'nuts'],
  couleurs: { cadre: '#d3dcff', ombre: '#23307c', panneau: '#7587dc', ciel: '#eef2ff', ciel2: '#c6d1fa', sol: '#93a3e4', contour: '#3d4db0', carte: ['#a9b8f7', '#6c80de'] },
  // le télescope de Madame Véga : un tube de laiton penché, sa grosse lentille claire, un trépied
  embleme: '<path d="M46 56L26 89M50 56V90M54 56L74 89" fill="none" stroke="#3a1024" stroke-width="13" stroke-linecap="round"/><path d="M46 56L26 89M50 56V90M54 56L74 89" fill="none" stroke="#c8692a" stroke-width="6" stroke-linecap="round"/><g transform="rotate(-28 50 45)"><rect x="4" y="36" width="20" height="18" rx="4" fill="#8a4a24" INK/><rect x="20" y="30" width="38" height="30" rx="4" fill="#f0a030" INK/><rect x="54" y="23" width="36" height="44" rx="6" fill="#ffc95a" INK/><ellipse cx="90" cy="45" rx="8" ry="22" fill="#c9f6ff" INK/><rect x="62" y="23" width="8" height="44" fill="#c8692a"/></g>',
};
export default [
  // --- Le train de réglisse ---
  { nom: 'En voiture, les étoiles !', idee: 'Le train n\'avance que si l\'on joue tout contre lui : suis-le le long du quai, puis dans son virage.', couleurs: 5, coups: 14, buts: { rails: true },
    en: 'All Aboard, Little Stars!', conte: ['Pluton, le chat, met sa casquette. Les rails sont en réglisse : défense de grignoter !', 'Pluton the cat dons his cap. The rails are liquorice: no nibbling!'],
    plan: [
      '____     ',
      '____  __ ',
      '____  __ ',
      '_________',
      _, _, _, _, _,
      '___   ___',
      '___   ___'],
    rails: [[[0, 4], [7, 4], [7, 8], [4, 8]]] },

  { nom: 'La coupole s\'entrouvre', idee: 'La fente de la coupole coupe le ciel en deux : amène le train d\'un côté à l\'autre, il finit sa course devant le hangar en planches.', couleurs: 5, coups: 20, buts: { rails: true, crates: true },
    en: 'The Dome Slides Open', conte: ['Madame Véga ouvre la coupole. « Tiens, il n\'y a plus d\'étoiles. Ai-je bien dormi ? »', 'Madame Véga opens the dome. "Oh, no stars left. Did I oversleep?"'],
    plan: [
      '  __ __  ',
      ' ___ ___ ',
      '____ ____',
      '____ ____',
      _, _, _, _,
      '__22222__',
      '__22222__',
      '__33333__'],
    rails: [[[1, 3], [1, 6], [7, 6], [7, 9]]] },

  { nom: 'La Flèche indique le chemin', idee: 'Le train file vers la pointe : les abeilles nichent dans la plume, et les noix, serrées dans l\'aile du bas, veulent deux coups de suite.', couleurs: 5, coups: 22, buts: { rails: true, nuts: true, flies: true },
    en: 'The Arrow Points the Way', conte: ['« La Flèche ? C\'est par là. » Pour une fois, une constellation facile à lire.', '"The Arrow? It\'s that way." For once, a constellation that is easy to read.'],
    plan: [
      '   __    ',
      '   ___   ',
      '   ____  ',
      '________ ',
      _, _, _,
      '________ ',
      '   NNNN  ',
      '   NNN   ',
      '   NN    '],
    sur: [N, N, N, 'bbbb.....', 'bbbb.....', N, 'bbbb.....', N, N, N, N],
    rails: [[[0, 5], [8, 5]]] },

  { nom: 'La nébuleuse du Cheval', idee: 'Le train passe sur le museau du cheval ; dessous, la brume cache une crinière de mousse épaisse : on la lève avec du bleu, tout en roulant.', couleurs: 5, coups: 23, buts: { rails: true, jelly: true },
    en: 'The Horse Nebula', conte: ['Un cheval tout en brume ! Pluton lui tend un sucre. Le sucre disparaît.', 'A horse made of fog! Pluton offers it a sugar lump. The lump vanishes.'],
    plan: [
      '   _ _   ',
      '  _____  ',
      ' _______ ',
      _, _,
      '_________',
      '__  _____',
      '   ______',
      '  _______',
      '  _______',
      '  _______'],
    fond: [N, N, N, N, N, N, N, '...JJJJJJ', '..JJJJJJJ', '..JJJJJJJ', '..JJJJJJJ'],
    brume: { compte: [[4, 20]], zone: [N, N, N, N, N, N, N, '...111111', '..1111111', '..1111111', '..1111111'] },
    rails: [[[0, 5], [0, 3], [7, 3], [7, 5]]] },

  { nom: 'Un tour d\'anneau gratuit', idee: 'Le train grimpe l\'anneau penché de la planète ; au-dessus, des reflets changeants à prendre quand ils virent au jaune ou au vert ; dessous, un hémisphère de mousse épaisse.', couleurs: 5, coups: 16, buts: { rails: true, jelly: true, collect: { 2: 74, 3: 74 } },
    en: 'A Free Ride on the Ring', conte: ['L\'anneau change de couleur à chaque tour. Pluton refait un tour. Pour vérifier.', 'The ring changes colour on every lap. Pluton takes another lap. Just to check.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' ________',
      ' ________',
      ' ________',
      ' _______ ',
      '________ ',
      '________ ',
      '________ ',
      '  _____  ',
      '   ___   '],
    sur: [N, '..mmmmm..', '..mmmmm..', '..mmmmm..', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '...JJJ...'],
    rails: [[[0, 8], [0, 6], [4, 6], [4, 4], [8, 4], [8, 2]]] },

  // --- Les instruments de Madame Véga ---
  { nom: 'Des étoiles dans le tube', idee: 'Deux coffres sont coincés dans le télescope : chaque cadenas veut sa couleur, et les bonbons spéciaux libérés cassent les cales des pieds.', couleurs: 5, coups: 25, buts: { chests: true, crates: true },
    en: 'Stars in the Tube', conte: ['« Mes bocaux ! » Ils étaient dans le télescope. Depuis mardi. Ou un autre mardi.', '"My jars!" They were in the telescope. Since Tuesday. Or some other Tuesday.'],
    plan: [
      '      ___',
      '    _____',
      '  _______',
      _, _,
      '________ ',
      '_______  ',
      '  _____  ',
      ' _______ ',
      '222 _ 222',
      '222 _ 222'],
    coffres: [[6, 2, [0, 2]], [1, 4, [1, 3]]] },

  // 7. DIFFICILE
  { nom: 'Qui a croqué la lune ?', idee: 'Le chocolat remonte dans le croissant et les hérissons dorment un coup sur deux : contiens l\'un en guettant le réveil des autres.', couleurs: 5, coups: 20, buts: { choco: true, hedgehogs: true },
    en: 'Who Took a Bite of the Moon?', conte: ['La lune est croquée, et Pluton a du chocolat plein les moustaches. Quel mystère…', 'The moon has a bite in it, and Pluton has cocoa on his whiskers. What a mystery…'],
    plan: [
      ' _______ ',
      _,
      '_______  ',
      '______   ',
      '______   ',
      '______   ',
      'hHhHhH   ',
      'HhHhHhH  ',
      'XXXXXXXXX',
      'XXXXXXXXX',
      ' XXXXXXX '] },

  // 8. REPOS
  { nom: 'Le pyjama de Madame Véga', idee: 'Une pause couture : gonfle les boutons au milieu, puis vide les fioles des manches et des jambes, chacune avec sa couleur.', couleurs: 5, coups: 22, buts: { vases: true, balloons: true },
    en: 'Madame Véga\'s Pyjamas', conte: ['Elle cherche ses lunettes partout. Pluton n\'ose pas dire qu\'elles sont sur son nez.', 'She looks everywhere for her glasses. Pluton dares not say: they are on her nose.'],
    plan: [
      ' __   __ ',
      _, _,
      'aa_____ee',
      'aa_____ee',
      '  __O__  ',
      '  __O__  ',
      '  __O__  ',
      '  cc dd  ',
      '  cc dd  ',
      '  cc dd  '] },

  { nom: 'Les poules prennent la fusée', idee: 'Deux poules aux hublots, des bulles plein les réacteurs : joue entre les hublots pour les œufs, et laisse un couloir libre aux bulles.', couleurs: 5, coups: 22, poules: [[2, 4], [5, 4]], buts: { golden: 18, bubbles: true },
    en: 'The Hens Take the Rocket', conte: ['« Cinq, quatre, trois… cot ! » La fusée a pondu avant de décoller.', '"Five, four, three… cluck!" The rocket laid an egg before lift-off.'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _,
      'UUU___UUU',
      'UUUUUUUUU',
      'UU UUU UU'] },

  // --- Le grand tableau : la doyenne ---
  { nom: 'La doyenne des étoiles', idee: 'Une grande étoile à cinq branches : les clés sont dans ses pieds, un trésor dans chaque bras, et le plus beau derrière la porte de son cœur.', couleurs: 5, coups: 25, buts: { keys: true, treasures: true, jelly: true },
    en: 'The Oldest Star of All', conte: ['« Je n\'étais pas perdue, dit la doyenne. Je brille ici depuis toujours, ma petite. »', '"I was never lost," says the oldest star. "I have always shone here, my dear."'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      _, _,
      ' _______ ',
      ' __GGG__ ',
      ' __GGG__ ',
      '___GGG___',
      '___   ___',
      'K_     _K'],
    fond: [N, N, N, 'JJ.....JJ', 'JJ.....JJ', N, '...JJJ...', '...JJJ...', '...JJJ...', 'JJJ...JJJ', '.J.....J.'],
    tresors: [[0, 3, 2, 2], [7, 3, 2, 2], [3, 6, 3, 3]] },

  // --- La station et la Voie lactée ---
  { nom: 'Correspondance à la station', idee: 'Deux trains se croisent entre les panneaux solaires : fais avancer celui du bas pour ouvrir la soute centrale, ou les deux à la fois avec un rayé debout.', couleurs: 5, coups: 24, buts: { rails: true, crates: true },
    en: 'Change at the Space Station', conte: ['« Station Orbite, deux minutes d\'arrêt ! » Pluton annonce, personne ne descend.', '"Orbit Station, two-minute stop!" Pluton announces. Nobody gets off.'],
    plan: [
      '__ ___ __',
      '__ ___ __',
      _, _,
      '__ ___ __',
      '__ ___ __',
      _, _,
      '__ 222 __',
      '__ 222 __',
      '__ 333 __'],
    rails: [[[2, 2], [7, 2]], [[6, 7], [1, 7]]] },

  { nom: 'La Voie lactée a débordé', idee: 'Le train descend la Voie lactée marche après marche, et chaque rive est couverte de lait épais : nettoie-la en le suivant.', couleurs: 5, coups: 20, buts: { rails: true, jelly: true },
    en: 'The Milky Way Spilled Over', conte: ['Quelqu\'un a renversé un bol de lait dans le ciel. Un bol au nom de Pluton.', 'Someone spilled a bowl of milk across the sky. A bowl marked "Pluton".'],
    plan: [
      '     ____',
      '   ______',
      '  _______',
      ' ________',
      _, _, _,
      '________ ',
      '_______  ',
      '______   ',
      '____     '],
    fond: [N, '...JJJ...', '..JJJJ...', '.JJJJJ...', 'JJJJJJ...', 'JJ.....JJ', '....JJJJJ', '....JJJJ.', '....JJJ..', '..JJJJ...', 'JJJJ.....'],
    rails: [[[8, 2], [6, 2], [6, 5], [3, 5], [3, 8], [1, 8]]] },

  // 13. DIFFICILE
  { nom: 'La réserve aux bocaux', idee: 'Trois étagères, une seule échelle à gauche : fais monter la confiture d\'étage en étage et ouvre les bocaux par leur bout libre.', couleurs: 5, coups: 26, buts: { cages: true, jam: 58 },
    en: 'The Jar Storeroom', conte: ['Voilà les étoiles, bien rangées ! L\'étiquette dit : « Ne pas oublier ». Oups.', 'Here are the stars, neatly shelved! The label says "Do not forget". Oops.'],
    plan: [
      _, _, _,
      '____     ',
      _, _, _,
      '____     ',
      _, _, _],
    sur: [N, N, '....kkkkk', N, N, '....KKKKK', '....KKKKK', N, N, '...KKKKKK', '...KKKKKK'],
    fond: [N, N, N, N, N, N, N, N, N, 'cc.......', 'cc.......'] },

  // --- La grande promenade ---
  // 14. REPOS
  { nom: 'Promenade entre deux cratères', idee: 'Une pause sur la lune : le télescope part se promener entre les cratères, et les noix s\'ouvrent en deux petits coups.', couleurs: 5, coups: 23, buts: { nuts: true, giants: true },
    en: 'A Stroll Between Two Craters', conte: ['Un petit bond pour le chat, un grand bond pour ses croquettes.', 'One small leap for a cat, one giant leap for his kibble.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '_  ______',
      '_  ______',
      _, _,
      '______  _',
      '______  _',
      ' NNNNNNN ',
      '  NNNNN  '],
    geants: [[3, 5, 2, 2, 5, 'marche']] },

  { nom: 'Des mèches dans l\'escalier', idee: 'Les étoiles filantes crépitent sur les marches : éteins-les en descendant, avant de fendre les malles rangées sous l\'escalier.', couleurs: 5, coups: 26, meche: 12, buts: { timers: true, crates: true },
    en: 'Sparklers on the Staircase', conte: ['Cent marches à monter. En haut, Madame Véga a oublié pourquoi elle montait.', 'A hundred steps to climb. At the top, Madame Véga forgets why she came up.'],
    plan: [
      '___      ',
      '___      ',
      '_____    ',
      '_____    ',
      '_______  ',
      '_______  ',
      _, _,
      '_____3333',
      '_____3333',
      '_____3333'],
    sur: [N, N, N, N, 'ttt......', 'ttt......', N, N, '..ttt....', '..ttt....', N] },

  { nom: 'La soucoupe aime les cerises', idee: 'Les cerises descendent dans le rayon de la soucoupe : les abeilles bourdonnent aux hublots, et seul le milieu mène en bas.', couleurs: 5, coups: 25, cerises: 5, buts: { cherries: 5, flies: true },
    en: 'The Saucer Loves Cherries', conte: ['Une soucoupe ! Elle ne veut pas la Terre. Juste les cerises du gâteau.', 'A flying saucer! It does not want the Earth. Just the cherries off the cake.'],
    plan: [
      '   ___   ',
      '  _____  ',
      _, _, _,
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _],
    sur: [N, N, 'bbbb.bbbb', 'bbbb.bbbb', N, N, N, N, N, 'KKKKKKKKK', N] },

  // 17. SUPER DIFFICILE
  { nom: 'Le levier de l\'apesanteur', idee: 'Tout tombe vers le haut ! Deux nappes de brume cachent les œufs collés au plancher : quelle couleur cueillir d\'abord, et quel coffre garder pour la fin ?', couleurs: 5, coups: 20, envers: true, buts: { eggs: true, chests: true, jelly: true },
    en: 'The Zero-Gravity Lever', conte: ['« À quoi sert ce levier ? » demande Madame Véga, assise au plafond.', '"What does this lever do?" asks Madame Véga, sitting on the ceiling.'],
    plan: [
      'FFFF_FFFF',
      'FFFF_FFFF',
      'FFFF_FFFF',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, N, 'KKKK.KKKK', '..KK.KK..', N, N, N, N, N, N],
    fond: ['JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N, N, N, N, N, N, N, N],
    brume: { compte: [[0, 24], [3, 26]], zone: ['1111.2222', '1111.2222', '1111.2222', N, N, N, N, N, N, N, N] },
    coffres: [[1, 5, [1, 2, 4]], [6, 5, [0, 2, 3]]] },

  // 18. REPOS
  { nom: 'Le chef de gare fait la sieste', idee: 'Une pause douce : le train passe au ras des pattes de Pluton puis grimpe le long de sa queue, sans le réveiller.', couleurs: 5, coups: 22, buts: { rails: true, crates: true },
    en: 'The Stationmaster Takes a Nap', conte: ['« Je ne dors pas, je surveille l\'intérieur de mes paupières. » Signé : Pluton.', '"I am not asleep, I am watching the inside of my eyelids." Signed: Pluton.'],
    plan: [
      '__ __    ',
      '_____  __',
      '_____  __',
      '_____  __',
      ' ___   __',
      ' ________',
      _, _, _,
      '_3333____',
      '_3333____'],
    rails: [[[0, 7], [7, 7], [7, 1]]] },

  // --- Les étoiles rentrent chez elles ---
  { nom: 'La Grande Casserole mijote', idee: 'Le train suit le manche puis tourne au bord de la casserole ; au fond, les hérissons s\'endorment et se réveillent : joue là où l\'un des deux avance.', couleurs: 5, coups: 21, buts: { rails: true, hedgehogs: true },
    en: 'The Big Dipper Simmers', conte: ['Sept étoiles, sept places. Pluton recompte. Huit ! Ah non, ça, c\'est lui.', 'Seven stars, seven seats. Pluton counts again. Eight! Oh no, that one is him.'],
    plan: [
      '___      ',
      '____     ',
      _, _,
      ' ________',
      '  _______',
      '  _______',
      '  _______',
      '  hHhHhHh',
      '  HhHhHhH',
      '   hHhHh '],
    rails: [[[0, 2], [7, 2], [7, 7], [4, 7]]] },

  // 20. GARDIEN
  { nom: 'Le petit Trou noir gourmand', idee: 'Il avale tout par le milieu : le chocolat gagne d\'un côté, les fioles bleues attendent de l\'autre, et le souffle des ballons aide des deux côtés.', couleurs: 5, coups: 26, buts: { boss: 14, choco: true, vases: true },
    en: 'The Hungry Little Black Hole', conte: ['La miette sur la lentille ? Un bébé trou noir ! Il avait faim. On lui offre un gâteau.', 'The crumb on the lens? A baby black hole! It was hungry. We give it a cake.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      'XXXOOOeee',
      'XXXXOeeee',
      ' XXX_eee ',
      '  XX_ee  '] },
];
