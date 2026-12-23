// Chapitre 50 « Pont Pain d'Épices » (981 à 1000) : le millième lampadaire.
// Le pont-ville relie les deux moitiés du voyage. Il porte mille lampadaires, un par étape, et ce soir Clémentine, la petite allumeuse, doit allumer le dernier.
// Mais la millième flamme avait froid : elle a sauté de sa lanterne ! Clémentine la suit à la trace, de fenêtre tiède en pomme d'amour, avant minuit.
// Le petit train, le marché, la chaussette, la boule à neige, le paquet (981-985), le glaçage, le fiacre, le bonhomme tout chaud, la chorale (986-989),
// le grand pont vu du fleuve (990), le sucre d'orge, la fenêtre, la clé du péage (991-993), la pomme d'amour, le cheval à bascule, le coucou (994-996),
// la grande panne (997), le flocon (998), la millième lanterne (999), et le Grand Casse-Noisette (1000) : il gardait la flamme au chaud entre ses dents… et sa mâchoire s'est coincée.
// Silhouettes = images : viaduc, étal, chaussette, boule à neige retournée, paquet à nœud, poche à douille, fiacre, bonhomme, double croche, pont à deux tours,
// sucre d'orge, fenêtre à croisillon, clé, pomme sur son bâton, cheval à bascule, coucou à poids, éclair, flocon, lanterne, tête à haut chapeau.
// Caisses : 991 seulement. Géants : 996 (le cadran) et 999 (la petite flamme qui court).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['tins', 'keys'],
  couleurs: { cadre: '#ffe9d6', ombre: '#8e1c2c', panneau: '#e0716a', ciel: '#f4f6ff', ciel2: '#ffe6c2', sol: '#dfe6fb', contour: '#b3202f', carte: ['#ffb3a4', '#e2606a'] },
  // la millième lanterne : un anneau, un toit bleu nuit coiffé de neige, une vitre jaune pâle et sa flamme orange
  embleme: '<circle cx="50" cy="13" r="9" fill="none" stroke="#2b1a2e" stroke-width="7"/><rect x="24" y="38" width="52" height="46" fill="#fff3a8" INK/><path d="M50 42Q68 60 62 72 58 81 50 81 42 81 38 72 34 60 50 42Z" fill="#ff7a1f" INK/><path d="M50 60Q57 68 54 74 50 78 46 74 43 68 50 60Z" fill="#ffe14d"/><path d="M12 42L32 20H68L88 42Z" fill="#27408f" INK/><path d="M27 27L34 18H66L73 27Q66 34 59 28 50 37 41 28 34 34 27 27Z" fill="#fff" INK/><rect x="15" y="80" width="70" height="15" rx="5" fill="#27408f" INK/>',
};
export default [
  // --- La première rive ---
  { nom: 'Le petit train de dix-sept heures', idee: 'Le petit train traverse le tablier du viaduc, les trois piles sont grillagées : casse des grilles juste sous les rails et tout avance ensemble.', couleurs: 5, coups: 24, buts: { rails: true, cages: true },
    en: 'The Five O\'Clock Train', conte: ['Neuf cent quatre-vingt-dix-neuf lampes allumées. Clémentine lève sa perche : plus qu\'une !', 'Nine hundred and ninety-nine lamps lit. Clémentine lifts her pole: one to go!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __'],
    sur: [N, N, N, N, N, N, N, 'KK.KKK.KK', 'kk.kkk.kk', 'kk.kkk.kk', N],
    rails: [[[0, 3], [0, 5], [8, 5], [8, 3]]] },

  { nom: 'Les guirlandes clignotent', idee: 'Les guirlandes de l\'auvent changent de couleur à chaque coup : elles aident à fabriquer les bonbons spéciaux pour les boîtes, puis les clés ouvrent la réserve.', couleurs: 5, coups: 18, buts: { tins: true, keys: true, jelly: true },
    en: 'Blinking Garlands', conte: ['La millième lanterne est vide ! Sa flamme avait froid, elle est partie en courant.', 'The thousandth lantern is empty! Its flame was cold and ran away.'],
    plan: [
      ' _______ ',
      _, _, _,
      ' _______ ',
      ' _______ ',
      _,
      '__TTTTT__',
      ' _GGGGG_ ',
      ' _GGGGG_ ',
      ' KGGGGGK '],
    sur: [N, N, 'mmm.m.mmm', N, N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'] },

  { nom: 'La chaussette a chaud aux orteils', idee: 'Trois surprises au fond de la chaussette, sous la mousse épaisse : tout le jeu descend par la jambe, le bout du pied s\'attrape en dernier.', couleurs: 5, coups: 21, buts: { treasures: true, jelly: true },
    en: 'A Stocking with Warm Toes', conte: ['Une chaussette toute tiède sur la corde à linge ! La flamme a dormi dedans.', 'A stocking on the line, still warm! The flame took a nap in it.'],
    plan: [
      '______   ',
      '______   ',
      ' _____   ',
      ' _____   ',
      ' _____   ',
      ' ______  ',
      _, _, _, _,
      ' _______ '],
    fond: ['JJJJJJ...', 'JJJJJJ...', N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N],
    tresors: [[0, 7, 2, 3], [3, 6, 3, 2], [6, 8, 3, 2]] },

  { nom: 'La boule à neige à l\'envers', idee: 'On a retourné la boule, tout tombe vers le haut : les boîtes en fer cachent les noix du socle, et une noix veut deux coups de suite.', couleurs: 5, coups: 26, envers: true, buts: { nuts: true, tins: true },
    en: 'The Upside-Down Snow Globe', conte: ['Clémentine secoue une boule à neige. Dedans, un tout petit monsieur proteste.', 'Clémentine shakes a snow globe. Inside, a very tiny gentleman complains.'],
    plan: [
      ' NNNNNNN ',
      ' NNNNNNN ',
      '  _____  ',
      ' TT___TT ',
      '_TT___TT_',
      _, _, _, _,
      ' _______ ',
      '  _____  '] },

  { nom: 'Le paquet qui se promène', idee: 'Le ruban du paquet est en fer et le trottoir roulant l\'emporte : vise les boîtes là où elles seront au coup d\'après.', couleurs: 5, coups: 16, buts: { tins: true, jelly: true }, tapis: [[8, 1], [10, -1]],
    en: 'The Wandering Parcel', conte: ['« À livrer avant minuit », dit l\'étiquette. Le paquet est parti tout seul.', '"Deliver before midnight," says the label. The parcel has set off on its own.'],
    plan: [
      '___   ___',
      '____ ____',
      '  _____  ',
      _, _, _, _, _,
      '___III___',
      '___III___',
      '___III___'],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // --- Le marché de Noël ---
  { nom: 'La poche à douille', idee: 'Le glaçage part du haut de la poche : ouvre la pointe grillagée et pousse-le jusqu\'au tablier du pont où bourdonnent les abeilles.', couleurs: 5, coups: 18, buts: { jam: 72, flies: true },
    en: 'The Piping Bag', conte: ['Le pâtissier recolle le pont au sucre glace. Les abeilles surveillent le chantier.', 'The baker glues the bridge together with icing. The bees are supervising.'],
    plan: [
      _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '   ___   ',
      _, _, _],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N],
    sur: [N, N, N, N, N, '..KKKKK..', '..KKKKK..', '...KKK...', 'bbb...bbb', 'bbb...bbb', 'bbb...bbb'] },

  // 7. DIFFICILE
  { nom: 'Le fiacre a deux malles', idee: 'Deux malles à trois cadenas sur les côtés : ouvertes, elles offrent les bonbons spéciaux qu\'il faut pour nettoyer les deux roues.', couleurs: 5, coups: 25, buts: { chests: true, jelly: true },
    en: 'A Carriage with Two Trunks', conte: ['« Suivez cette flamme ! » crie Clémentine. Le cocher finit d\'abord son nougat.', '"Follow that flame!" cries Clémentine. The coachman finishes his nougat first.'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' __   __ ',
      ' __   __ ',
      _, _, _, _,
      '___   ___',
      '_ _   _ _',
      '___   ___'],
    fond: [N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJ...JJJ', 'J.J...J.J', 'JJJ...JJJ'],
    coffres: [[0, 4, [0, 2, 4]], [7, 4, [1, 2, 3]]] },

  // 8. REPOS
  { nom: 'Le bonhomme sort du four', idee: 'Il fume encore : cueille du jaune pour lever la vapeur, puis glace-lui le ventre et les pieds.', couleurs: 5, coups: 26, buts: { jelly: true },
    en: 'Fresh from the Oven', conte: ['Un bonhomme de pain d\'épices, bien doré : « Une flamme ? Elle m\'a cuit à point ! »', 'A golden gingerbread man: "A flame? It baked me to perfection!"'],
    plan: [
      '   ___   ',
      '  _____  ',
      '  _____  ',
      _, _, _,
      '  _____  ',
      ' _______ ',
      ' _______ ',
      '____ ____',
      '____ ____'],
    fond: [N, N, N, N, N, '..jjjjj..', '..jjjjj..', '..jjjjj..', N, 'jjjj.jjjj', 'JJJJ.JJJJ'],
    brume: { compte: [[2, 20]], zone: [N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N] } },

  { nom: 'La chorale a le trac', idee: 'Deux grosses notes pleines de choristes à piquants : ne vise que ceux qui sont réveillés, puis chaque flacon veut sa couleur.', couleurs: 5, coups: 25, buts: { hedgehogs: true, vases: true, jelly: true },
    en: 'The Choir Has Stage Fright', conte: ['Les hérissons chantent en canon : la moitié dort pendant que l\'autre se trompe.', 'The hedgehogs sing in rounds: half of them sleep while the others get it wrong.'],
    plan: [
      '  _______',
      '  _______',
      '  _______',
      '  _______',
      '  __   __',
      '  __   __',
      '____ ____',
      '____ ____',
      '____ ____',
      'hHhH HhHh',
      'aacc ddee'],
    fond: [N, N, N, N, N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', N, N] },

  // 10. GRAND TABLEAU
  { nom: 'Mille reflets sous le grand pont', idee: 'Des reflets montent du fleuve et butent sur les piles grillagées : ouvre une pile, les bulles passeront par là.', couleurs: 5, coups: 26, buts: { bubbles: true, cages: true },
    en: 'A Thousand Reflections', conte: ['Vu du fleuve, le pont a deux mille lampes. Une carpe compte : il en manque deux.', 'From the river, the bridge has two thousand lamps. A carp counts: two are missing.'],
    plan: [
      ' __   __ ',
      ' __   __ ',
      '____ ____',
      _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      _,
      'UUUUUUUUU',
      'UUUUUUUUU'],
    sur: [N, N, N, N, N, 'KKK...KKK', 'kkk...kkk', 'kkk...kkk', N, N, N] },

  // --- Les boutiques et le péage ---
  { nom: 'Le sucre d\'orge géant', idee: 'Une rayure de ballons est coincée entre deux rayures de biscuit : perce celle du haut, puis gonfle, leur souffle fendra celle du bas.', couleurs: 5, coups: 22, buts: { balloons: true, crates: true },
    en: 'The Giant Candy Cane', conte: ['Un sucre d\'orge haut comme trois maisons ! Quelqu\'un a déjà léché le bas.', 'A candy cane as tall as three houses! Someone has already licked the bottom.'],
    plan: [
      ' _______ ',
      _, _, _,
      '___ _____',
      '___ _____',
      '    _____',
      '    33333',
      '    33333',
      '    OOOOO',
      '    33333'] },

  { nom: 'La dernière fenêtre allumée', idee: 'La nuit en chocolat grimpe derrière les deux carreaux du bas : entame-la à chaque coup, les œufs du rebord feront le reste.', couleurs: 5, coups: 19, buts: { choco: true, eggs: true },
    en: 'The Last Lit Window', conte: ['Derrière la vitre, une mamie tricote : « Elle s\'est chauffé les pieds ici, la petite. »', 'Behind the glass, a granny is knitting: "The little one warmed her feet here."'],
    plan: [
      ' _______ ',
      _,
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      '_XXX XXX_',
      'XXXX XXXX',
      'XFFX XFFX',
      'XFFXXXFFX',
      ' XXXXXXX '] },

  // 13. DIFFICILE
  { nom: 'Le péage et sa grosse clé', idee: 'Deux poules couvent dans l\'anneau de la clé, les vraies clés sont juste dessous : délivre-les tôt, il restera toute la tige à nettoyer.', couleurs: 5, coups: 25, poules: [[0, 2], [7, 2]], buts: { keys: true, golden: 9, jelly: true },
    en: 'The Toll Gate\'s Big Key', conte: ['« Pour passer, trois œufs d\'or », dit le gardien du péage. « Ou un bisou. »', '"To cross, three golden eggs," says the toll keeper. "Or a kiss."'],
    plan: [
      ' _______ ',
      _,
      '___   ___',
      '___   ___',
      _,
      'K_______K',
      '  _____  ',
      '  GGGGG  ',
      '  GGGGGGG',
      '  GGGGG  ',
      '  GGGGGGG'],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJJJ', '..JJJJJ..', '..JJJJJJJ'] },

  // --- La fête approche ---
  // 14. REPOS
  { nom: 'La pomme d\'amour', idee: 'Une pause qui colle aux doigts : fais rouler les fruits jusqu\'en bas en faisant briller le caramel du milieu.', couleurs: 5, coups: 17, cerises: 5, buts: { cherries: 5, jelly: true },
    en: 'The Toffee Apple', conte: ['Clémentine croque une pomme d\'amour. Elle ne peut plus dire que « mmf ».', 'Clémentine bites a toffee apple. All she can say now is "mmf".'],
    plan: [
      ' ___ ___ ',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   '],
    fond: [N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '...jjj...', '...jjj...'] },

  { nom: 'Le cheval à bascule', idee: 'Les noix servent de cales sous la bascule : frappe deux fois de suite depuis le ventre du cheval, et la mousse part avec elles.', couleurs: 5, coups: 28, buts: { nuts: true, jelly: true },
    en: 'The Rocking Horse', conte: ['« Hue ! » Le cheval galope depuis une heure. Il n\'a pas bougé du magasin.', '"Giddy-up!" The horse has galloped for an hour. It has not left the shop.'],
    plan: [
      '  __     ',
      ' ____    ',
      '______   ',
      '______ __',
      '  _______',
      '  _______',
      '  _______',
      ' ________',
      '___   ___',
      '_NNNNNNN_',
      ' _______ '],
    fond: [N, N, N, N, '..JJJJJJJ', '..JJJJJJJ', '..JJJJJJJ', N, N, 'jjjjjjjjj', '.jjjjjjj.'] },

  { nom: 'Minuit moins une bouchée', idee: 'Douze mèches font les douze heures autour du gros cadran : éteins-les toutes à temps, puis use le cadran et nettoie les poids du coucou.', couleurs: 5, coups: 24, meche: 9, geants: [[3, 3, 3, 3, 8]], buts: { timers: true, giants: true, jelly: true },
    en: 'One Bite to Midnight', conte: ['Le coucou sort la tête : « Cou… Oh, pardon, vous étiez pressée ? » Et il rentre.', 'The cuckoo pops out: "Cuck… Oh, sorry, are you in a hurry?" And back it goes.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      ' __   __ ',
      ' __   __ ',
      ' __      '],
    sur: [N, N, '...ttt...', '..t...t..', '..t...t..', '..t...t..', '...ttt...', N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, '.jj...jj.', '.JJ...JJ.', '.JJ......'] },

  // 17. SUPER DIFFICILE
  { nom: 'Plus une lampe sur le pont', idee: 'Le miel doit suivre tout l\'éclair, de la pointe du haut à celle du bas, mais des boîtes en fer barrent le coude et les abeilles rôdent.', couleurs: 5, coups: 21, buts: { tins: true, jam: 62, flies: true },
    en: 'Not a Lamp Left on the Bridge', conte: ['Clac ! Toutes les lampes s\'éteignent. Dans le noir, une petite lueur éternue.', 'Clack! Every lamp goes out. In the dark, a tiny glow sneezes.'],
    plan: [
      '   ______',
      '  ______ ',
      ' ______  ',
      '______   ',
      _, _,
      '   ______',
      '  ______ ',
      ' __IIII  ',
      '__IIII   ',
      '______   '],
    fond: ['......ccc', N, N, N, N, N, N, N, N, N, N],
    sur: [N, N, N, N, 'bbb...bbb', 'bbb...bbb', N, N, N, N, N] },

  // 18. REPOS
  { nom: 'Il neige des bonbons', idee: 'Un seul flocon, mais énorme : ouvre les deux coffres de son cœur, leurs cadeaux perceront les boîtes en fer au bout des branches.', couleurs: 5, coups: 20, coffres: [[2, 4, [0, 3]], [5, 4, [1, 2]]], buts: { chests: true, tins: true },
    en: 'It Is Snowing Sweets', conte: ['Un flocon se pose sur son nez. Il est à la vanille. Clémentine attend le suivant.', 'A snowflake lands on her nose. It is vanilla. Clémentine waits for the next one.'],
    plan: [
      '__ ___ __',
      '__ ___ __',
      ' _______ ',
      '  _____  ',
      _, _, _,
      '  _____  ',
      ' _______ ',
      '__ III __',
      'TT III TT'] },

  // --- La millième lumière ---
  { nom: 'La millième lanterne', idee: 'La petite flamme court derrière la vitre et lâche des cadeaux dès qu\'on la touche : sers-t\'en pour récolter le rouge et le vert qui lèvent la buée.', couleurs: 5, coups: 21, geants: [[3, 4, 3, 2, 8, 'cadeau']], buts: { giants: true, jelly: true },
    en: 'The Thousandth Lantern', conte: ['La vitre est toute couverte de buée. Quelqu\'un y a dessiné un sourire. Elle est venue !', 'The glass is all fogged up. Someone drew a smile on it. The flame was here!'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _],
    fond: [N, N, N, N, N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', 'JJJJ.JJJJ', 'JJJJ.JJJJ'],
    brume: { compte: [[0, 17], [3, 17]], zone: [N, N, N, N, N, N, N, '.111.222.', '.111.222.', '1111.2222', '1111.2222'] } },

  // 20. GARDIEN : le niveau 1000
  { nom: 'Le Grand Casse-Noisette', idee: 'Sa mâchoire est coincée : gonfle les ballons de sa moustache, réveille les hérissons de sa barbe, et garde tes bonbons spéciaux pour lui.', couleurs: 5, coups: 22, buts: { boss: 24, balloons: true, hedgehogs: true },
    en: 'The Great Nutcracker', conte: ['Elle est là, bien au chaud entre ses dents ! « Che peux plus ouvrir », avoue-t-il.', 'There it is, cosy between his teeth! "I can\'t open my mouf," he admits.'],
    plan: [
      '  _____  ',
      '  _____  ',
      _,
      ' _______ ',
      ' _ ___ _ ',
      ' _______ ',
      'OOO___OOO',
      _,
      '___   ___',
      'aahHhHhee',
      'aaHhHhHee'] },
];
