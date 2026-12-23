// Chapitre 39 « Fjord Bergamote » (761 à 780) : la recette perdue de la marmelade.
// La marmelade de bergamote de grand-mère Solveig est gravée sur des pierres à runes, tout au fond du fjord, chez le Vieux Troll. Et la première ligne dit : « des œufs d'or ».
// Astrid embarque donc ses deux poules, Gudrun et Petit-Pull, sur son drakkar « La Tartine ». Le port, sa chaîne et la chope (761-764), la première rune, la baleine (765-766),
// la cascade gelée, la gaufre, le portage (767-769), La Tartine toutes voiles gonflées (770), le péage, les pierres levées, les boucliers (771-773), les nattes (774), le casque, le serpent (775-776),
// le garde-manger (777), la corne et les récifs (778-779). Et le Vieux Troll (780) ? C'est lui qui a gravé la recette, par gourmandise, le jour où Solveig l'a invité à goûter.
// Poule = la nouveauté : deux poules bien en vue (761), entre deux quais (762), au-dessus d'une chaîne (763), au milieu d'une chope (764), au pied d'une rune (765), de part et d'autre
// de la brume (771), au pied des pierres (772), dans une corne (778), chacune derrière son récif (779).
// Caisses : seulement le fond de la gaufre (768) et les socles des pierres levées (772). Un seul géant vivant (773), un géant (776).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['hens', 'keys'],
  couleurs: { cadre: '#d3e4f8', ombre: '#1f3d6e', panneau: '#7fa6d6', ciel: '#eff6fd', ciel2: '#c9def2', sol: '#6f97b8', contour: '#3f6aa3', carte: ['#a9caec', '#6f9bd0'] },
  // La Tartine : une coque de bois relevée aux deux bouts, un mât, une voile rayée orange et crème
  embleme: '<path d="M46 8H54V70H46Z" fill="#8a4a1c" INK/><path d="M18 16H82Q90 34 80 54H20Q10 34 18 16Z" fill="#fff3d6" INK/><path d="M33 16H44V54H33Q28 34 33 16ZM56 16H67Q72 34 67 54H56Z" fill="#ff8a1f" INK/><path d="M4 42Q14 36 19 46 20 62 32 64H68Q80 62 81 46 86 36 96 42 98 92 66 94H34Q2 92 4 42Z" fill="#a85a24" INK/><g fill="#ffd34d" INK><circle cx="33" cy="78" r="8"/><circle cx="50" cy="78" r="8"/><circle cx="67" cy="78" r="8"/></g>',
};
export default [
  // --- Le port : les poules embarquent ---
  { nom: 'Deux poules à bord', idee: 'Un plateau en forme d\'œuf, une poule de chaque côté : trois alignements collés à elle, et elle pond trois œufs d\'or à casser.', couleurs: 5, coups: 20, buts: { golden: 9 },
    en: 'Two Hens Aboard', conte: ['Astrid veut refaire la marmelade de mamie Solveig. Ses deux poules embarquent !', 'Astrid wants to remake Grandma Solveig\'s marmalade. Her two hens hop aboard!'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    poules: [[1, 5], [6, 5]] },

  { nom: 'L\'écume entre deux quais', idee: 'Le bassin du port est plein d\'écume épaisse, une poule attend sur chaque quai : nettoie dessous pendant que les œufs tombent au hasard.', couleurs: 5, coups: 22, buts: { golden: 12, jelly: true },
    en: 'Foam Between Two Docks', conte: ['Gudrun a le pied marin. Petit-Pull, elle, a surtout un petit pull.', 'Gudrun has sea legs. Little Sweater mostly has a little sweater.'],
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, N, N, N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.'],
    poules: [[0, 3], [7, 3]] },

  { nom: 'La chaîne du port', idee: 'La grosse chaîne barre le port : les bulles coincées sous les quais cachent les deux clés, la poule pond juste au-dessus.', couleurs: 5, coups: 24, buts: { golden: 12, keys: true, bubbles: true },
    en: 'The Harbour Chain', conte: ['Une chaîne barre la sortie. Un mot est accroché : « Fermé. Signé : le Troll. »', 'A chain bars the way out. A note hangs on it: "Closed. Signed: the Troll."'],
    plan: [
      '____ ____',
      '____ ____',
      _,
      'G_______G',
      'GG_____GG',
      'GGG___GGG',
      '_GGGGGGG_',
      '__GGGGG__',
      _,
      'UUU___UUU',
      'KUU   UUK'],
    poules: [[4, 3]] },

  { nom: 'La chope de l\'auberge', idee: 'Une chope avec son anse : le rouge et le jaune sont rangés au fond de chaque côté, la poule trône au milieu et gêne le passage.', couleurs: 5, coups: 24, buts: { golden: 9, vases: true },
    en: 'The Inn\'s Tankard', conte: ['À l\'auberge, on trinque au sirop. Petit-Pull s\'est endormie dans la chope.', 'At the inn, they toast with syrup. Little Sweater fell asleep in the tankard.'],
    plan: [
      ' _____   ',
      '_______  ',
      _,
      '_______ _',
      '_______ _',
      '_______ _',
      _,
      '_______  ',
      'aaa_ccc  ',
      'aaa_ccc  ',
      'aaa_ccc  '],
    poules: [[3, 4]] },

  // --- La première rune, la baleine ---
  { nom: 'La première pierre à runes', idee: 'Une rune en flèche est creusée dans la pierre : au pied, les pétards grésillent entre les deux poules. Éteindre d\'abord, ou faire pondre ?', couleurs: 5, coups: 24, meche: 15, buts: { golden: 6, timers: true },
    en: 'The First Runestone', conte: ['Première ligne de la recette : « des œufs d\'or ». Les poules font les modestes.', 'First line of the recipe: "golden eggs". The hens pretend to be modest.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '____ ____',
      '___   ___',
      '__  _  __',
      '____ ____',
      '____ ____',
      '____ ____',
      _, _, _],
    sur: [N, N, N, N, N, N, N, N, '...ttt...', '...ttt...', N],
    poules: [[1, 7], [6, 7]] },

  { nom: 'La baleine dit bonjour', idee: 'Une queue immense sort de l\'eau : gonfle les ballons dans les nageoires, leur souffle descend sur l\'écume ; les deux coffres flottent dans les vagues.', couleurs: 5, coups: 20, buts: { balloons: true, chests: true, jelly: true },
    en: 'The Whale Says Hello', conte: ['La baleine salue d\'un coup de queue. Tout le monde à bord est très propre.', 'The whale waves its tail. Everyone aboard is now very clean.'],
    plan: [
      '__     __',
      '____ ____',
      '_________',
      'OOO___OOO',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      _, _, _],
    fond: [N, N, N, N, '.JJJJJJJ.', '..JJJJJ..', '...JJJ...', '..JJJJJ..', 'J..JJJ..J', 'J..JJJ..J', 'JJJJJJJJJ'],
    coffres: [[1, 8, [0, 3, 4]], [6, 8, [1, 2, 3]]] },

  // --- La cascade, l'escale, le portage ---
  // 7. DIFFICILE
  { nom: 'La cascade prise dans la glace', idee: 'La glace descend en escalier et retient les abeilles au pied de la cascade : suis les marches, ou passe par le côté ouvert ?', couleurs: 5, coups: 22, buts: { cages: true, flies: true },
    en: 'The Frozen Waterfall', conte: ['La cascade a gelé en plein saut. Les abeilles attendent en bas, avec des moufles.', 'The waterfall froze mid-leap. The bees wait below, wearing mittens.'],
    plan: [
      '_____    ',
      '_____    ',
      '_______  ',
      '_______  ',
      _, _, _, _, _,
      '  _______',
      '    _____'],
    sur: [N, N, 'KKKKK....', 'KKKKK....', '..KKKK...', '..KKKK...', '....KKKKK', '....KKKKK', '....bbbbb', '....bbbbb', '....bbbbb'] },

  // 8. REPOS
  { nom: 'La gaufre en cœur', idee: 'Une pause à l\'auberge du col : croque le chocolat des bords avant qu\'il ne s\'étale, le fond croustillant vient tout seul.', couleurs: 5, coups: 21, buts: { choco: true, crates: true },
    en: 'The Heart-Shaped Waffle', conte: ['Ici, les gaufres ont la forme d\'un cœur. Astrid en reprend, par politesse.', 'Here, waffles come heart-shaped. Astrid has seconds, just to be polite.'],
    plan: [
      ' __   __ ',
      '____ ____',
      _, _, _,
      'XX_____XX',
      'XX_____XX',
      ' XX___XX ',
      '  X333X  ',
      '   333   ',
      '    2    '] },

  { nom: 'Le drakkar sur les rondins', idee: 'Trois rondins roulent en sens contraires, reliés par un tronc : les caméléons du milieu décident de la couleur, l\'écume et la glace collent au bout des rondins.', couleurs: 5, coups: 21, buts: { jelly: true, collect: { 2: 65 } },
    en: 'The Longship on Logs', conte: ['Pour passer la colline, on roule le drakkar. Les poules regardent en expertes.', 'To cross the hill, they roll the longship. The hens look on like experts.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '  _____  ',
      '  _____  ',
      _, _,
      '  _____  ',
      '  _____  ',
      _, _],
    sur: [N, N, N, '...mmm...', '...mmm...', N, 'KKK...KKK', '...mmm...', '...mmm...', N, 'KKK...KKK'],
    fond: [N, N, 'JJJ...JJJ', '...JJJ...', '...JJJ...', 'JJJ...JJJ', 'JJJ...JJJ', N, N, 'JJJ...JJJ', 'JJJ...JJJ'],
    tapis: [[2, 1], [5, -1], [9, 1]] },

  // --- Le grand tableau : La Tartine ---
  { nom: 'Cap au nord sur La Tartine', idee: 'Le drakkar entier : la marmelade part de la voile et doit descendre par le mât jusqu\'à la coque, bordée de noix à ouvrir en deux coups rapprochés.', couleurs: 5, coups: 27, buts: { nuts: true, jam: 62 },
    en: 'Northward on The Tartine', conte: ['Vent dans la voile, noix sur le pont : La Tartine n\'a jamais été aussi belle.', 'Wind in the sail, nuts on the deck: The Tartine has never looked so fine.'],
    plan: [
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '_  ___  _',
      '__ ___ __',
      '_________',
      '_NNN_NNN_',
      ' NNN_NNN ',
      '  NN_NN  '],
    fond: ['...ccc...', '...ccc...', '...ccc...', N, N, N, N, N, N, N, N] },

  // --- Chez les trolls ---
  { nom: 'Le péage du troll', idee: 'La brume bouche le pont : chaque berge a sa poule, et sous la nappe les planches sont couvertes d\'écume épaisse. Du rose pour y voir clair !', couleurs: 5, coups: 25, buts: { golden: 9, jelly: true },
    en: 'The Troll\'s Toll', conte: ['« Péage : une tartine par passager. » Et les poules, ça compte comme passager ?', '"Toll: one slice of toast per passenger." Do hens count as passengers?'],
    plan: [
      '___   ___',
      '___   ___',
      _, _, _, _, _, _, _,
      '___   ___',
      '___   ___'],
    fond: [N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, 'jjj...jjj'],
    brume: { compte: [[1, 18]], zone: [N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N, N] },
    poules: [[0, 4], [7, 4]] },

  { nom: 'Les trois pierres levées', idee: 'Trois pierres côte à côte, une poule au pied des deux petites : ouvre les socles du bas, ou fais pondre d\'abord ?', couleurs: 5, coups: 24, buts: { golden: 9, crates: true },
    en: 'The Three Standing Stones', conte: ['Deuxième ligne : « touiller trois fois ». Trois pierres pour dire ça !', 'Second line: "stir three times". It took three stones to say that!'],
    plan: [
      '   ___   ',
      '   ___   ',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _,
      '222___222',
      '111___111'],
    poules: [[1, 5], [6, 5]] },

  // 13. DIFFICILE
  { nom: 'Le mur de boucliers', idee: 'Un défilé étroit, deux carrés de hérissons serrés comme des boucliers, et un drakkar en bois qui patrouille devant : vise ceux qui sont réveillés.', couleurs: 5, coups: 19, buts: { hedgehogs: true, giants: true },
    en: 'The Shield Wall', conte: ['La garde du troll : des hérissons très sérieux. La moitié dort. Très sérieusement.', 'The troll\'s guard: hedgehogs, all very serious. Half asleep. Very seriously.'],
    plan: [
      _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _,
      'hHhH_HhHh',
      'HhHh_hHhH',
      'hHhH_HhHh'],
    geants: [[3, 6, 2, 2, 8, 'marche']] },

  // --- La fête à bord ---
  // 14. REPOS
  { nom: 'Les nattes d\'Astrid', idee: 'Une pause coiffure : de l\'écume sur les joues, et des œufs noués au bout de chaque natte.', couleurs: 5, coups: 24, buts: { eggs: true, jelly: true },
    en: 'Astrid\'s Braids', conte: ['Le vent défait ses nattes, Astrid les refait. Avec un œuf au bout, ça tient mieux.', 'The wind undoes her braids, Astrid redoes them. An egg at the end helps.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      'FF  _  FF',
      'FF     FF',
      'FF     FF'],
    fond: [N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', N, N, N, N, N] },

  { nom: 'Le casque à cornes', idee: 'La dernière rune dort sous la visière : les deux clés ferment la jugulaire, parmi les bulles, et deux trésors attendent déjà sur les tempes.', couleurs: 5, coups: 21, buts: { keys: true, treasures: true, bubbles: true },
    en: 'The Horned Helmet', conte: ['Dernière ligne, gravée dans un casque : « et l\'ingrédient secret, demande au Troll ».', 'Last line, carved in a helmet: "and for the secret ingredient, ask the Troll".'],
    plan: [
      '_       _',
      '__     __',
      '__ ___ __',
      _, _, _,
      ' __GGG__ ',
      ' __GGG__ ',
      '___GGG___',
      ' UUUUUUU ',
      '  KUUUK  '],
    fond: [N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', '...JJJ...', '...JJJ...', '...JJJ...', N, N],
    tresors: [[0, 3, 2, 3], [7, 3, 2, 3], [3, 6, 3, 3]] },

  { nom: 'Le serpent de mer', idee: 'Le serpent fait un grand S et tient La Tartine dans ses anneaux : libère-la au milieu, puis suis le corps jusqu\'aux fioles roses et vertes.', couleurs: 5, coups: 23, buts: { giants: true, vases: true },
    en: 'The Sea Serpent', conte: ['Le serpent serre La Tartine dans ses bras. Enfin, dans lui. Il adore les câlins.', 'The serpent hugs The Tartine in its arms. Well, in its coils. It loves cuddles.'],
    plan: [
      ' ________',
      _, _,
      '______   ',
      '______   ',
      _, _,
      '   ___ddd',
      '   ___ddd',
      'bbb___ddd',
      'bbb___dd '],
    geants: [[3, 5, 3, 2, 7]] },

  // --- Le garde-manger du troll ---
  // 17. SUPER DIFFICILE
  { nom: 'Le garde-manger du troll', idee: 'Deux placards séparés par un pilier : les coffres et une grille de glace barrent la descente des cerises, les ballons du bas soufflent l\'écume. Quel placard d\'abord ?', couleurs: 5, coups: 22, cerises: 6, buts: { cherries: 6, chests: true, balloons: true, jelly: true },
    en: 'The Troll\'s Larder', conte: ['Le garde-manger du Troll : quarante pots vides, bien léchés, rangés par taille.', 'The Troll\'s larder: forty empty jars, licked clean, sorted by size.'],
    plan: [
      ' _______ ',
      ' _______ ',
      _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      '_OO___OO_',
      '____ ____',
      '____ ____'],
    sur: [N, N, N, N, N, N, N, 'KKKK.KKKK', N, N, N],
    fond: [N, N, N, N, N, N, 'JJJJ.JJJJ', N, 'JJJ...JJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ'],
    coffres: [[1, 4, [0, 2, 4]], [6, 4, [1, 3, 4]]] },

  // --- La marmelade ---
  // 18. REPOS
  { nom: 'La grande corne à boire', idee: 'Une longue corne penchée : la poule est au large, la mousse est tout au bout, là où la corne se resserre.', couleurs: 5, coups: 23, buts: { golden: 12, jelly: true },
    en: 'The Great Drinking Horn', conte: ['On répète la fête : un toast à Solveig, un toast aux poules, un toast au toast.', 'Party rehearsal: a toast to Solveig, a toast to the hens, a toast to toast.'],
    plan: [
      '   ______',
      '  _______',
      ' ________',
      _, _,
      '________ ',
      '________ ',
      '_______  ',
      '______   ',
      '_____    ',
      ' ___     '],
    fond: [N, N, N, N, N, N, 'JJJJJ....', 'JJJJJ....', 'JJJJJ....', 'JJJJJ....', '.JJJ.....'],
    poules: [[5, 3]] },

  { nom: 'Entre les deux récifs', idee: 'Deux récifs en travers du chenal : une poule au large de chacun, et l\'écume coincée dans le passage étroit, entre la roche et le bord.', couleurs: 5, coups: 28, buts: { golden: 9, jelly: true },
    en: 'Between the Two Reefs', conte: ['Il manque trois œufs, deux récifs et un bonjour. Le Troll habite juste derrière.', 'Three eggs, two reefs and one hello to go. The Troll lives just behind.'],
    plan: [
      ' _______ ',
      '_________',
      '__  _____',
      '__  _____',
      '__  _____',
      '_________',
      '_____  __',
      '_____  __',
      '_____  __',
      '_________',
      ' _______ '],
    fond: [N, N, 'jj.......', 'jj.......', 'jj.......', 'jj.......', '.......jj', '.......jj', '.......jj', '.......jj', N],
    poules: [[5, 3], [2, 7]] },

  // 20. GARDIEN
  { nom: 'Le Vieux Troll du fjord', idee: 'Il a des abeilles plein les joues et la barbe nouée de glace : dénoue la barbe, puis étale la marmelade depuis sa bouche.', couleurs: 5, coups: 30, buts: { boss: 12, cages: true, jam: 46 },
    en: 'The Old Troll of the Fjord', conte: ['L\'ingrédient secret ? « Quelqu\'un avec qui goûter. » C\'est lui qui a gravé les pierres !', 'The secret ingredient? "Someone to share it with." He carved the stones himself!'],
    plan: [
      '  _____  ',
      ' _______ ',
      '__  _  __',
      '__  _  __',
      _, _, _,
      ' __   __ ',
      ' _______ ',
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, N, 'bbb...bbb', 'bbb...bbb', N, '.KK...KK.', '.KKKKKKK.', '.kkkkkkk.', N],
    fond: [N, N, N, N, N, '...ccc...', '...ccc...', N, N, N, N] },
];
