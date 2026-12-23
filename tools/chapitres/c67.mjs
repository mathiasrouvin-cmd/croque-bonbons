// Chapitre 67 « Forge Nougatine » (1321 à 1340) : la commande sans signature.
// Au pied du volcan, dame Philomène et son apprentie Escarbille forgent la plus belle nougatine du pays. Ce matin, une lettre : « Une armure pour ce soir.
// La plus brillante, la plus bruyante, avec des cloches partout. Qu'on ne voie que moi ! » Pas de nom, et l'encre change de couleur pendant qu'on lit.
// On allume, on relit, on souffle (1-3), puis on suit les mesures, et chacune est un indice : des gants à deux doigts (4), des grelots en escalier (5),
// du caramel à couler (6), une plaque coincée (7), un goûter au feu (8), un client qui change d'avis de couleur (9), l'armure entière sur son pied (10),
// un étui en colimaçon (11), une visière pour deux yeux qui ne regardent pas ensemble (12), la grosse cloche (13), la meule (14), un paiement… en mouches (15),
// quatre bottes (16) et le heaume (17). On essaie les grelots (18). L'armure est prête, mais où est le client ? Il est là depuis le début, sur le mur (19) !
// C'est le Grand Caméléon, champion de cache-cache : personne ne l'a jamais trouvé, et pour une fois il voudrait bien perdre (20).
// Géants = enclumes, cloches et grosses pièces ; caméléons = métal chaud, encre et client ; caisses en or = plaques de nougatine ; confiture = caramel ; gelée = moules.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- La lettre du matin ---
  { nom: 'Bonjour, vieille enclume', idee: 'Une table, un pied, un socle : trois morceaux pour une seule enclume, et le pied, tout étroit, se frappe des deux côtés.', couleurs: 5, coups: 21, buts: { giants: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      V],
    geants: [[1, 3, 7, 2, 12], [3, 5, 3, 2, 10], [2, 7, 5, 2, 12]] },

  { nom: 'La lettre à l\'encre changeante', idee: 'Cinq lignes, un gros cachet doré, pas de signature… et une encre qui change de couleur pendant qu\'on lit : fais sauter le cachet d\'abord, ou commence par la première ligne ?', couleurs: 5, coups: 17, buts: { jelly: true, crates: true },
    plan: [
      '______   ',
      '_______  ',
      '________ ',
      _, _, _, _, _, _,
      '______333',
      '______333'],
    sur: [N, '.m...m...', N, 'm...m...m', N, '..m...m..', N, 'm...m...m', N, N, N],
    fond: [N, '.JJJJJ...', N, 'JJJJJJJJJ', N, 'JJJJJJJJJ', N, 'JJJJJJJJJ', N, 'JJJJJ....', N] },

  { nom: 'Le grand soufflet s\'essouffle', idee: 'Pfff… Le bec est bouché par la nougatine et les plis sont collés : tout monte, alors chaque pli décollé envoie du souffle vers le bec.', couleurs: 5, coups: 23, envers: true, buts: { crates: true, jelly: true },
    plan: [
      '   222   ',
      '   333   ',
      '   222   ',
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ '],
    fond: [N, N, N, N, N, 'JJJJJJJJJ', N, 'JJJJJJJJJ', N, '.JJJJJJJ.', N] },

  { nom: 'Quatre gants à deux doigts', idee: 'Premier indice : ce client a quatre mains, et deux doigts à chacune ! Les paumes sont restées collées : celles du haut cèdent vite, celles du bas demandent deux passages.', couleurs: 5, coups: 23, buts: { cages: true },
    plan: [
      '_ _   _ _',
      '_ _   _ _',
      '___   ___',
      '___   ___',
      _, _, _, _, _,
      '_ _   _ _',
      '_ _   _ _'],
    sur: [N, N, 'kkk...kkk', 'kkk...kkk', N, 'm...m...m', N, 'KKK...KKK', 'KKK...KKK', N, N] },

  { nom: 'Do, mi, sol en escalier', idee: 'Une clochette, une cloche, un bourdon : plus la note est grave, plus il y a de bord où frapper. Commence par la petite, la plus dure à toucher ?', couleurs: 5, coups: 19, buts: { giants: true },
    plan: [
      _, _, _, _, _, _, _, _, _, _,
      _],
    sur: [N, '....m....', N, N, '.......m.', N, 'm........', N, '..m......', N, N],
    geants: [[0, 1, 1, 2, 15], [2, 3, 2, 3, 15], [5, 6, 4, 4, 15]] },

  { nom: 'La louche déborde', idee: 'Une louche de caramel, un long manche, et un moule encore plein de vieille nougatine : casse d\'un seul côté pour y verser le caramel, sans oublier le manche.', couleurs: 5, coups: 21, buts: { jam: 65 },
    plan: [
      '_______  ',
      '_______  ',
      '_______  ',
      ' _____   ',
      '   ___   ',
      '   ___   ',
      '   ______',
      _, _,
      '222222222',
      '222222222'],
    sur: [N, 'm.....m..', N, N, N, N, N, '.m.....m.', N, N, N],
    fond: ['..ccc....', N, N, N, N, N, N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Lâchez cette plaque, les tenailles !', idee: 'Deux longues mâchoires serrent une plaque de nougatine et ne veulent plus la rendre : écarte une mâchoire par l\'extérieur, ou descends droit entre les deux ?', couleurs: 5, coups: 24, buts: { giants: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _,
      '__33333__',
      '__33333__',
      '  22222  '],
    sur: [N, N, N, 'm.......m', N, N, 'm.......m', N, N, N, N],
    geants: [[2, 2, 1, 6, 11], [6, 2, 1, 6, 11]] },

  // 8. REPOS
  { nom: 'Chamallows à la braise', idee: 'On ne travaille pas le ventre vide : du rose pour les chamallows, du rouge pour la braise, et ceux qui clignotent sont presque cuits.', couleurs: 5, coups: 17, buts: { collect: { 1: 70, 0: 70 } },
    plan: [
      '    _    ',
      '   __    ',
      '   ___ _ ',
      ' _ _____ ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, N, '..m...m..', N, 'm...m...m', N, '..m...m..', N, N] },

  // --- Des mesures bizarres ---
  { nom: 'En vert ! Non, en rose !', idee: 'Deuxième lettre, puis troisième : le client change d\'avis comme de couleur. Fais sauter un couvercle, vert ou rose, et garde l\'autre couleur pour après.', couleurs: 5, coups: 25, buts: { vases: true, crates: true },
    plan: [
      _, _, _, _, _, _,
      '___ _ ___',
      '222 _ 222',
      'ddd _ bbb',
      'ddd _ bbb',
      'ddd _ bbb'],
    sur: [N, N, '.m.....m.', N, '...m.m...', N, N, N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'L\'armure debout sur son pied', idee: 'Un heaume, deux épaules d\'or, un plastron qui sonne creux et deux grandes jambes : polis-la de haut en bas, ou commence par le plastron pour avoir la place ?', couleurs: 5, coups: 25, buts: { giants: true, jelly: true, vases: true },
    plan: [
      '   ___   ',
      '   ___   ',
      _, _, _, _, _,
      '_ _____ _',
      '  __ __  ',
      ' ccc ccc ',
      ' ccc ccc '],
    sur: [N, N, 'm.......m', N, N, N, 'm.......m', N, N, N, N],
    fond: ['...JJJ...', '...JJJ...', '.jj...jj.', '.jj...jj.', N, N, N, '..JJJJJ..', '..JJ.JJ..', N, N],
    geants: [[3, 3, 3, 3, 12]] },

  { nom: 'Un étui en colimaçon', idee: 'Indice suivant : un étui enroulé sur lui-même, « pour ma queue » ! Le caramel part du cœur et doit suivre tout le tour, jusqu\'au bout du bout.', couleurs: 5, coups: 24, buts: { jam: 61 },
    plan: [
      _,
      _,
      '__     __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ______',
      '__ ______',
      '__       ',
      _,
      _],
    sur: [N, '..m...m..', N, N, N, N, N, N, N, '..m...m..', N],
    fond: [N, N, N, N, '...ccc...', N, N, N, N, N, N] },

  { nom: 'Un œil en haut, un œil en bas', idee: 'La visière a deux fenêtres, et elles ne regardent pas du même côté : le verre du haut est facile à polir, celui du bas est serti d\'or.', couleurs: 5, coups: 24, buts: { treasures: true, crates: true },
    plan: [
      ' ____    ',
      '______   ',
      '_______  ',
      '________ ',
      _, _, _,
      ' ___33333',
      '  __3___3',
      '   _3___3',
      '    33333'],
    sur: [N, N, N, N, 'm.......m', N, 'm........', N, N, N, N],
    fond: [N, '.JJJ.....', '.JJJ.....', '.JJJ.....', N, N, N, '.....JJJ.', '.....JJJ.', '.....JJJ.', N],
    tresors: [[1, 1, 3, 3], [5, 7, 3, 3]] },

  // 13. DIFFICILE
  { nom: 'Chut, on ne la réveille pas !', idee: 'La plus grosse cloche dort dans ses chaînes pour ne pas ameuter le volcan : ouvre un seul côté des chaînes, puis frappe toujours par là.', couleurs: 5, coups: 21, buts: { giants: true, cages: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _, _, _, _,
      '  _____  '],
    sur: [N, 'm.......m', '..KKKKK..', '..KKKKK..', '..K...K..', '..K...K..', '..K...K..', '..KKKKK..', '..KKKKK..', 'm.......m', N],
    geants: [[3, 4, 3, 3, 15]] },

  // 14. REPOS
  { nom: 'La meule fait des étincelles', idee: 'Frrrt ! On aiguise, on polit, et ça vole de partout : quatre bonbons en ligne pour une étincelle bien droite.', couleurs: 5, coups: 22, buts: { special: { r: 8 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '___   ___',
      '___   ___',
      '___   ___',
      _,
      ' _______ ',
      '  _____  ',
      '  _   _  ',
      ' __   __ '] },

  // --- Le client se précise ---
  { nom: 'Il paie en mouches', idee: 'Le coffre du paiement arrive enfin : bzzz ! Laisse-les sortir par un seul coin et attends-les là, ou ouvre tout le couvercle ?', couleurs: 5, coups: 22, buts: { flies: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      '222222222',
      '3_______3',
      '3_______3',
      '3_______3',
      '333333333'],
    sur: [N, N, N, N, N, N, N, '.b.b.b.b.', '.b.b.b.b.', '.b.b.b.b.', N] },

  { nom: 'Quatre bottes trop chaudes', idee: 'Deux bottes au mur, deux bottes par terre, et des semelles qui fument : éteins les mèches près d\'une botte, le même coup la fera refroidir.', couleurs: 5, coups: 22, meche: 10, buts: { giants: true, timers: true },
    plan: [
      _, _, _, _, _, _, _, _, _, _,
      '__     __'],
    sur: [N, '.t.....t.', N, N, '...t.t...', N, 't..m.m..t', N, N, 't.......t', N],
    geants: [[0, 2, 2, 3, 11], [7, 2, 2, 3, 11], [2, 7, 2, 3, 11], [5, 7, 2, 3, 11]] },

  // 17. SUPER DIFFICILE
  { nom: 'Le heaume au fond du fourneau', idee: 'La dernière pièce cuit derrière la porte du haut fourneau : le linteau vaut de la place, les clés sont dans l\'or, et le heaume ne se polit qu\'une fois la porte ouverte.', couleurs: 5, coups: 25, buts: { keys: true, giants: true, jelly: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      '33GGGGG33',
      '33GGGGG33',
      '3K     K3'],
    sur: [N, 'm.......m', N, N, N, 'm.......m', N, N, N, N, N],
    fond: [N, N, N, N, N, N, '...JJJ...', '..JJJJJ..', '..JJJJJ..', '..J.J.J..', N],
    geants: [[2, 3, 5, 2, 14]] },

  // 18. REPOS
  { nom: 'Ding, dong, grelin !', idee: 'On essaie les grelots avant de les coudre : du jaune qui brille, et des hélices qui tintent en tournant.', couleurs: 5, coups: 18, buts: { collect: { 2: 60 }, special: { f: 4 } },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _,
      '   ___   ',
      '    _    '],
    sur: [N, N, '..m...m..', N, N, '.m.....m.', N, N, 'm.......m', N, N] },

  { nom: 'Mais où est le client ?', idee: 'L\'armure est prête et personne ne vient… sauf que le lierre du mur a cligné d\'un œil. Écarte les feuilles vertes : un museau, un ventre, une queue !', couleurs: 5, coups: 22, buts: { treasures: true, vases: true },
    plan: [
      _, _, _, _, _, _,
      '_ddd_____',
      'ddddd_ddd',
      'ddddddddd',
      'ddddddddd',
      V],
    sur: [N, 'm...m...m', N, '..m...m..', N, 'm...m...m', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N],
    tresors: [[0, 7, 3, 2], [3, 8, 3, 2], [6, 7, 3, 2]] },

  // 20. GARDIEN
  { nom: 'Le Grand Caméléon veut perdre', idee: 'Champion de cache-cache : personne ne l\'a jamais trouvé, et il en a assez de gagner ! Fais sonner ses deux cloches, secoue sa branche d\'or, chatouille-le à coups de bonbons spéciaux… Trouvé !', couleurs: 5, coups: 20, buts: { boss: 24, giants: true, crates: true },
    plan: [
      '______   ',
      '_______  ',
      '________ ',
      _, _, _, _, _,
      ' ________',
      '  _______',
      '   333333'],
    sur: [N, '....m....', N, '.....m.m.', N, 'm...m...m', N, '.m.m.....', N, '....m....', N],
    geants: [[0, 2, 3, 3, 15], [6, 6, 3, 3, 15]] },
];
