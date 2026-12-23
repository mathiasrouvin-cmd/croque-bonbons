// Chapitre 78 « Dédale Gaufre » (1541 à 1560) : le garçon qui ne se perdait jamais.
// Au milieu du parc de fête se dresse le Dédale, un labyrinthe en gaufre. Anselme, neuf ans, règle et crayon derrière l'oreille, ne s'est JAMAIS perdu de sa vie.
// À l'entrée, on lui confie Pétunia, une oie qui va toujours tout droit. Les tours, la consigne (1541-1542) ; Pétunia mange la carte, imprimée sur une crêpe (1543).
// Sans carte, tout devient intéressant : le tourniquet, les reflets, l'impasse (1544-1546), les escaliers (1547), une bouchée de mur (1548), le gaufrier (1549).
// Du mirador on voit enfin le bon chemin (1550)… et on redescend du mauvais côté : l'étage à l'envers, l'averse, les portes battantes, les flèches (1551-1554),
// les objets égarés, la file qui les suit (1555-1556). Au cœur du Dédale (1557) on goûte (1558), on sort bons derniers (1559) avec le Minotaure, embauché pour faire « bouh »,
// et qui cherchait la sortie depuis mardi (1560). Anselme range sa règle : se perdre, c'était la meilleure partie.
// Silhouettes = images : tours, valise, crêpe mordue, tourniquet, deux profils nez à nez, cul-de-sac, escalier, mur croqué, gaufrier, spirale, maison retournée, nuage et ses gouttes,
// sablier, poteau à deux flèches, six impasses, patte d'oie, salle au cœur des couloirs, tasse et soucoupe, éclair, tête de Minotaure.
// Caisses : le mur derrière le miroir (1545), la croûte du gaufrier (1549), les gouttes de pâte cuite (1552). Géants : 1547 et le gardien.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['fogs', 'keys'],
  couleurs: { cadre: '#d3dcff', ombre: '#27347f', panneau: '#7f93e0', ciel: '#fff6e6', ciel2: '#d5dcfa', sol: '#d9a45c', contour: '#3f51a8', carte: ['#c3cffb', '#6a7dd0'] },
  // une gaufre carrée : neuf alvéoles brunes, un carré de beurre posé dessus
  embleme: '<rect x="6" y="6" width="88" height="88" rx="15" fill="#f7ab45" INK/><path d="M17 17H35V35H17ZM41 17H59V35H41ZM65 17H83V35H65ZM17 41H35V59H17ZM41 41H59V59H41ZM65 41H83V59H65ZM17 65H35V83H17ZM41 65H59V83H41ZM65 65H83V83H65Z" fill="#a5551a"/><path d="M34 29L73 25 78 60 39 65Z" fill="#fff3bf" INK/>',
};
export default [
  // --- L'entrée ---
  { nom: 'Les deux tours de l\'entrée', idee: 'La brume bouche la porte et du chocolat dort derrière : gratte la mousse des coins, puis ouvre quand tu es prête à tout grignoter.', couleurs: 5, coups: 22, buts: { choco: true, jelly: true },
    en: 'The Two Entrance Towers', conte: ['Anselme, neuf ans, ne s\'est jamais perdu. On lui confie Pétunia, une oie.', 'Anselme, nine, has never once been lost. He is handed Pétunia, a goose.'],
    plan: [
      '_ _   _ _',
      '___   ___',
      '___   ___',
      _, _,
      '__XXXXX__',
      '__XXXXX__',
      '__XXXXX__',
      _, _, _],
    fond: [N, N, N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ'],
    brume: { compte: [[2, 18]], zone: [N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N] } },

  { nom: 'La consigne garde nos sacs', idee: 'Les sacs sont sous la grille et les clés dans les coins, bien ficelées : quel coin défaire en premier ?', couleurs: 5, coups: 19, tresors: [[2, 5, 2, 2], [5, 5, 2, 2], [3, 7, 3, 1]], buts: { keys: true, treasures: true },
    en: 'The Cloakroom Has Our Bags', conte: ['« Pas de sac dans le Dédale ! » Pétunia garde le sien. Personne n\'ose insister.', '"No bags in the Maze!" Pétunia keeps hers. Nobody dares to argue.'],
    plan: [
      '  _____  ',
      '  _   _  ',
      _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      _,
      'K_______K',
      ' __   __ '],
    fond: [N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N],
    sur: [N, N, N, N, N, N, 'KK.....KK', 'KK.....KK', 'KK.....KK', '.KK...KK.', '.KK...KK.'] },

  { nom: 'Pétunia a mangé la carte', idee: 'Le petit train fait un crochet sous les abeilles : joue contre ses rails, et garde tes rouges et tes jaunes pour les flacons.', couleurs: 5, coups: 18, rails: [[[1, 4], [7, 4], [7, 6], [1, 6]]], buts: { rails: true, vases: true, flies: true },
    en: 'Pétunia Ate the Map', conte: ['Une carte imprimée sur une crêpe, aussi ! Pétunia rote le nord. Puis le sud.', 'A map printed on a pancake, honestly! Pétunia burps up north. Then south.'],
    plan: [
      '  ____   ',
      ' _____   ',
      '______  _',
      '______ __',
      _, _, _,
      'aaa___ccc',
      'aaa___ccc',
      ' aaa_ccc ',
      '  aa_cc  '],
    sur: ['..bbbb...', '.bbbbb...', '.bbbbb...', N, N, N, N, N, N, N, N] },

  // --- Sans carte ---
  { nom: 'Le tourniquet têtu', idee: 'Une poule couve au milieu du tourniquet : gonfle les ballons des bras du bas, leur souffle casse les œufs et ouvre la route aux cerises.', couleurs: 5, coups: 25, cerises: 3, poules: [[4, 5]], buts: { golden: 12, balloons: true, cherries: 3 },
    en: 'The Stubborn Turnstile', conte: ['Trois tours de tourniquet. Au quatrième, une poule leur demande leurs billets.', 'Three spins in the turnstile. On the fourth, a hen asks for their tickets.'],
    plan: [
      '___  ____',
      '____ ____',
      '____ ____',
      _, _,
      '  _____  ',
      _,
      _,
      '_oo_ _oo_',
      '_oo_ _oo_',
      '_oo_  oo_'] },

  { nom: 'Anselme et ses reflets', idee: 'Le mur d\'en face est bien trop dur pour y jouer : joue à gauche, le miroir tapera à droite pour toi.', couleurs: 5, coups: 25, miroir: true, buts: { crates: true, jelly: true },
    en: 'Anselme and His Reflections', conte: ['Anselme salue un garçon très bien coiffé. C\'est lui. Pétunia, elle, se pince le bec.', 'Anselme greets a very tidy boy. It is himself. Pétunia nips her own beak.'],
    plan: [
      '___   ___',
      '____ ____',
      '___   ___',
      _, _,
      '___   ___',
      '____ ____',
      '___   333',
      '____ 3333',
      '____ 3333',
      '_____3333'],
    fond: [N, N, N, N, N, N, N, '......jjj', '.....jjjj', '.....jjjj', '.....jjjj'] },

  { nom: 'Une impasse très bien fournie', idee: 'Le cul-de-sac est plein de noix, les hérissons gardent le couloir du bas : ouvre une noix quand ils dorment, tape dessous quand ils se réveillent.', couleurs: 5, coups: 26, buts: { nuts: true, hedgehogs: true },
    en: 'A Very Well-Stocked Dead End', conte: ['« Une impasse, ça n\'existe pas », dit Anselme. L\'impasse a installé des chaises.', '"Dead ends do not exist," says Anselme. The dead end has put out chairs.'],
    plan: [
      _, _, _, _,
      '_ _____ _',
      '_ _____ _',
      '_ _NNN_ _',
      '_ _NNN_ _',
      '_       _',
      _,
      'HhHhHhHhH'] },

  // 7. DIFFICILE
  { nom: 'Escalier A, escalier A, escalier A', idee: 'Une grosse gaufre bloque le palier et des ficelles tiennent les marches du bas : contourne-la, ou casse-la pour tout faire descendre ?', couleurs: 5, coups: 22, geants: [[3, 4, 3, 2, 8]], buts: { giants: true, cages: true },
    en: 'Staircase A, Staircase A, Staircase A', conte: ['Trois escaliers, trois panneaux « A ». Anselme taille son crayon très fort.', 'Three staircases, three signs saying "A". Anselme sharpens his pencil very hard.'],
    plan: [
      '_____    ',
      '_____    ',
      '_______  ',
      '_______  ',
      _, _, _, _, _,
      '  _______',
      '    _____'],
    sur: [N, N, N, N, N, N, N, 'KKK...KKK', 'KKK...KKK', '..KKKKKKK', '....KKKKK'] },

  // 8. REPOS
  { nom: 'Oups, on a croqué le mur', idee: 'Une pause : les bulles remontent de chaque côté du trou, et la mousse borde la bouchée.', couleurs: 5, coups: 17, buts: { bubbles: true, jelly: true },
    en: 'Oops, We Bit the Wall', conte: ['Une bouchée chacun, personne ne regarde. Tiens, on voit l\'autre couloir !', 'One bite each while nobody is watching. Oh look, you can see the next corridor!'],
    plan: [
      ' _______ ',
      _, _,
      '___  ____',
      '__    ___',
      '__    ___',
      '___  ____',
      _, _,
      'UU_____UU',
      'UU_____UU'],
    fond: [N, N, '..JJJJJ..', '..J..JJ..', '.J....J..', '.J....J..', '..J..JJ..', '..JJJJJ..', N, N, N] },

  { nom: 'Le gaufrier est coincé', idee: 'Les charnières sont en fer et la croûte a trop cuit : casse la croûte à petits coups, et garde tes bonbons spéciaux pour le fer.', couleurs: 5, coups: 25, buts: { tins: true, crates: true },
    en: 'The Waffle Iron Is Stuck', conte: ['Voilà d\'où sortent les murs ! Le gaufrier a hoqueté : un mur, une porte, un mur.', 'So this is where walls come from! The iron hiccups: a wall, a door, a wall.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '_TT___TT_',
      '_TT___TT_',
      ' 3333333 ',
      '   333   ',
      '   333   '] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le Dédale vu du mirador', idee: 'Le bon chemin tourne, tourne et finit au milieu : pousse le sirop d\'un couloir à l\'autre jusqu\'aux œufs cachés tout au bout.', couleurs: 5, coups: 25, buts: { jam: 75, eggs: true },
    en: 'The Maze Seen from the Tower', conte: ['De là-haut, tout est clair ! Anselme dessine le chemin. Pétunia admire les nuages.', 'It is all so clear from up here! Anselme draws the way. Pétunia admires the clouds.'],
    plan: [
      _, _,
      '      ___',
      '_____ ___',
      '_FFFF ___',
      '_FFFF ___',
      '_FFFF ___',
      '__    ___',
      _, _, _],
    fond: ['cccc.....', 'cccc.....', N, N, N, N, N, N, N, N, N] },

  // --- On redescend du mauvais côté ---
  { nom: 'Qui a retourné l\'étage ?', idee: 'Le salon est à l\'envers et le lustre dans la brume : prends d\'abord les cadeaux des coffres, ils aideront à allumer le dernier lampion.', couleurs: 5, coups: 18, coffres: [[0, 5, [0, 2, 4]], [7, 5, [0, 1, 3]]], buts: { lamps: true, chests: true },
    en: 'Who Flipped This Floor?', conte: ['Ils sont descendus du mauvais côté. Ici le tapis est au plafond, et le chat aussi.', 'They came down the wrong side. The rug is on the ceiling here, and so is the cat.'],
    plan: [
      '_____  __',
      '_____  __',
      _, _, _, _,
      '__LLLLL__',
      '__LLLLL__',
      ' _______ ',
      '  ______ ',
      '   ___ _ '],
    brume: { compte: [[1, 26]], zone: [N, N, N, N, N, '..11111..', '..11111..', '..11111..', N, N, N] } },

  { nom: 'L\'averse ramollit les murs', idee: 'Le nuage est en chocolat et il grossit : perce-le vite au-dessus d\'une goutte, puis descends la casser jusqu\'au bout.', couleurs: 5, coups: 26, buts: { choco: true, crates: true },
    en: 'The Shower Softens the Walls', conte: ['Il pleut du chocolat chaud. Les murs font la moue. Pétunia sort un gobelet.', 'It is raining hot chocolate. The walls go droopy. Pétunia takes out a mug.'],
    plan: [
      '  ___ __ ',
      ' _______ ',
      _, _, _,
      'XXXXXXXXX',
      'XXXXXXXXX',
      _,
      '_ _ _ _ _',
      '1 1 1 1 1',
      '2 2 2 2 2'] },

  // 13. DIFFICILE
  { nom: 'Les portes battantes', idee: 'Des ficelles barrent la salle et les deux clés sont au bout des couloirs : descends d\'un seul côté d\'abord, les battants s\'ouvriront ensemble.', couleurs: 5, coups: 23, buts: { keys: true, flies: true, jelly: true },
    en: 'The Swinging Doors', conte: ['Vlan ! La porte pousse Anselme à droite. Vlan ! Et Pétunia, qui a l\'habitude, passe.', 'Bang! The door shoves Anselme right. Bang! Pétunia, an old hand, strolls through.'],
    plan: [
      _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _,
      '_GGG_GGG_',
      '_GGG_GGG_',
      'KGGG_GGGK'],
    sur: [N, 'bbb...bbb', 'bbb...bbb', N, N, N, '.KKKKKKK.', 'KKKKKKKKK', 'K...K...K', 'K...K...K', '....K....'],
    fond: [N, N, N, N, N, N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.'] },

  // 14. REPOS
  { nom: 'Suivez la flèche, non, l\'autre', idee: 'Une pause au pied du poteau : fais pondre la poule entre ses flacons de fraise et de menthe.', couleurs: 5, coups: 24, poules: [[4, 9]], buts: { golden: 6, vases: true },
    en: 'Follow the Arrow, No, the Other One', conte: ['Une flèche dit « par ici », l\'autre aussi. La poule du poteau tricote et se tait.', 'One arrow says "this way", so does the other. The hen below knits and says nothing.'],
    plan: [
      '________ ',
      _,
      '________ ',
      '   ___   ',
      ' ________',
      _,
      ' ________',
      '   ___   ',
      ' _______ ',
      'bbb___ddd',
      'bbb___ddd'] },

  { nom: 'Six impasses et un parapluie', idee: 'Des bonbons indécis occupent le carrefour : choisis la bonne couleur pour gonfler les ballons du bas, et n\'oublie pas les impasses du haut.', couleurs: 5, coups: 25, buts: { balloons: true, jelly: true },
    en: 'Six Dead Ends and an Umbrella', conte: ['Ici dorment les objets égarés : un parapluie, deux gants, et la patience d\'Anselme.', 'Lost things sleep here: an umbrella, two gloves, and Anselme\'s patience.'],
    plan: [
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _, _,
      'oo ooo oo',
      'oo ooo oo',
      '__ ___ __'],
    sur: [N, N, N, N, '..mmmmm..', '..mmmmm..', N, N, N, N, N],
    fond: ['JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N, N, N, N, N, N, N, N] },

  { nom: 'Toute la file nous suit', idee: 'L\'empreinte de Pétunia est pleine de noix : elles glissent vers le talon, finis chacune en deux coups de suite avant qu\'elle ne se referme.', couleurs: 5, coups: 27, buts: { nuts: true, jelly: true },
    en: 'The Whole Queue Is Following Us', conte: ['Vingt promeneurs suivent les pas de l\'oie. « Elle a l\'air de savoir ! » Elle, oui.', 'Twenty visitors follow the goose\'s tracks. "She seems to know!" And she does.'],
    plan: [
      '_  ___  _',
      '__ ___ __',
      _, _,
      '_NNN_NNN_',
      '_NNN_NNN_',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '   ___   '],
    fond: ['J..JJJ..J', 'JJ.JJJ.JJ', N, N, N, N, N, N, '..JJJJJ..', '..jjjjj..', '...jjj...'] },

  // 17. SUPER DIFFICILE
  { nom: 'Le cœur du Dédale', idee: 'Les hérissons ferment la salle, les œufs sont dessous et les bulles filent par les couloirs : entre dès qu\'un gardien ouvre l\'œil, et gratte la mousse des tours en attendant.', couleurs: 5, coups: 20, buts: { eggs: true, bubbles: true, hedgehogs: true, jelly: true },
    en: 'The Heart of the Maze', conte: ['La salle du milieu ! Un écriteau : « Bravo. Pour sortir, refaites tout à l\'envers. »', 'The middle room! A sign reads: "Well done. To leave, do it all backwards."'],
    plan: [
      _, _,
      '__  _  __',
      '__ ___ __',
      _,
      _,
      '__HhHhH__',
      '__ HhH __',
      '__  _  __',
      'UUFFFFFUU',
      'UUFFFFFUU'],
    fond: ['JJJ...JJJ', 'JJJ...JJJ', 'JJ.....JJ', N, N, N, N, N, N, N, N] },

  // 18. REPOS
  { nom: 'Goûter dans une alvéole', idee: 'Une pause : quatre sucres en fer au fond de la tasse, des rubans autour de la soucoupe, et toute la place pour de beaux bonbons spéciaux.', couleurs: 5, coups: 23, buts: { tins: true, cages: true },
    en: 'Teatime in a Waffle Pocket', conte: ['« On est perdus. » Anselme goûte le mot. Avec du sirop, il n\'est pas mauvais.', '"We are lost." Anselme tastes the word. With syrup, it is not bad at all.'],
    plan: [
      '_______  ',
      _,
      '_______ _',
      '_______ _',
      '_______ _',
      '__TTT____',
      '__TTT__  ',
      ' _____   ',
      _, _,
      ' _______ '],
    sur: [N, N, N, N, N, N, N, N, 'KKK...KKK', 'KKK...KKK', '.kk...kk.'] },

  // --- La sortie ---
  { nom: 'Bons derniers, et alors ?', idee: 'Deux trottoirs roulants en sens contraire : fais passer le sirop de la pointe du haut à celle du bas, en coupant les ficelles qui barrent le milieu.', couleurs: 5, coups: 18, tapis: [[3, 1], [7, -1]], buts: { jam: 70, cages: true },
    en: 'Dead Last, and So What?', conte: ['Le parc éteint ses lampions. Anselme prend exprès le chemin le plus long.', 'The park is putting out its lanterns. Anselme takes the longest way on purpose.'],
    plan: [
      '    _____',
      '    _____',
      '  _______',
      _, _,
      ' _______ ',
      _, _,
      '_______  ',
      '_____    ',
      '_____    '],
    sur: [N, N, N, N, '..KKKKK..', '.KKKKKKK.', '..KKKKK..', N, N, 'KKKKK....', 'KKKKK....'],
    fond: ['......ccc', N, N, N, N, N, N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Le Minotaure cherche la sortie', idee: 'Une gaufre fait les cent pas sous ses yeux et des pétards brûlent dans son museau : fais sortir les cerises, et garde les bonbons spéciaux pour lui.', couleurs: 5, coups: 21, meche: 13, cerises: 4, geants: [[0, 4, 2, 2, 6, 'marche']], buts: { boss: 21, giants: true, timers: true, cherries: 4 },
    en: 'The Minotaur Is Looking for the Exit', conte: ['Embauché pour faire « bouh », il tourne depuis mardi. « Tout droit », cacarde Pétunia.', 'Hired to go "boo", he has been lost since Tuesday. "Straight on," honks Pétunia.'],
    plan: [
      '__     __',
      '__     __',
      '___   ___',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  '],
    sur: [N, N, N, N, N, N, N, '..tt.tt..', N, '..tt.tt..', N] },
];
