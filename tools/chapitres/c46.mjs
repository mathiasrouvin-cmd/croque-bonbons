// Chapitre 46, « Serre Hibiscus » (901 à 920) : l'Hibiscus de Minuit n'ouvre qu'une nuit tous les cent ans, et c'est ce soir.
// La professeure Capucine, botaniste, a une journée pour préparer sa serre : les abeilles doivent être prêtes, les élixirs versés à temps…
// et Gloup, une bébé plante carnivore, avale tout ce qui traîne (sans jamais mordre). Au bout de la nuit, sa maman, Madame Gobe-Tout.
// 1-3 le matin, on ouvre la serre ; 4-7 la tournée des pots, du colibri et des plantes carnivores ; 8 pause thé ; 9-13 les salles chaudes ;
// 14 pause arrosage ; 15-17 le soir, la recette perdue ; 18 pause sous la pluie ; 19 minuit ; 20 Madame Gobe-Tout.
// Vedettes : abeilles et flacons (les élixirs). Flacons toujours posés au bout de leur colonne ; gros massifs d'une seule couleur, pour bien les voir.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Le matin : on ouvre la serre ---
  { nom: 'La serre ouvre ses volets', idee: 'Les abeilles se réchauffent sous le dôme de verre : commence par celles des bords, elles ont moins de place pour filer, et cueille le pollen jaune en chemin.', couleurs: 5, coups: 16, buts: { flies: true, collect: { 2: 66 } },
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '___   ___',
      '___   ___'],
    sur: [N, '...b.b...', N, 'b...b...b', N, '..b...b..', N, 'b...b...b', N, '.b.....b.', N] },

  { nom: 'L\'escalier des élixirs', idee: 'Trois marches, trois couleurs : chaque élixir n\'écoute que la sienne, et la plus haute marche est aussi la plus longue à vider.', couleurs: 5, coups: 18, buts: { vases: true },
    plan: [
      '______   ',
      '_______  ',
      '________ ',
      _, _, _, _,
      '______eee',
      '___ccceee',
      'aaaccceee',
      'aaaccceee'] },

  { nom: 'Les mangeoires des colibris', idee: 'Tout s\'envole vers la verrière, où pendent trois mangeoires : prépare la bonne couleur juste en dessous, ou un rayé pour en vider deux.', couleurs: 5, coups: 21, envers: true, buts: { vases: true, collect: { 1: 50 } },
    plan: [
      'aa ccc ee',
      'aa ccc ee',
      'aa_ccc_ee',
      'a___c___e',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '] },

  // --- La tournée de la professeure ---
  { nom: 'Deux pots pour un baobab', idee: 'Deux gros pots de terre cuite à casser : le rebord cède vite, le fond est dur, et l\'allée du milieu permet de les attaquer par le côté.', couleurs: 5, coups: 25, buts: { crates: true, collect: { 3: 55 } },
    plan: [
      '  _____  ',
      _, _, _, _, _, _,
      '2222_2222',
      ' 222_222 ',
      ' 222_222 ',
      ' 33   33 '] },

  { nom: 'Le colibri en vol stationnaire', idee: 'Les abeilles bourdonnent dans ses ailes, les élixirs alourdissent sa queue : les couleurs jouées en bas décident de tout le reste.', couleurs: 5, coups: 17, buts: { flies: true, vases: true },
    plan: [
      '__       ',
      '___   __ ',
      '____ ____',
      _,
      _,
      ' ________',
      ' _______ ',
      '_______  ',
      'eeddd_   ',
      'eedd     ',
      'ee       '],
    sur: [N, '.b....b..', 'b.b..b...', '....b...b', '..b...b..', N, '...b.b...', N, N, N, N] },

  { nom: 'La plante-cobra a le hoquet', idee: 'Hic ! À chaque hoquet elle effraie les abeilles : tape dans le dos de la grande plante ou poursuis celles qui tournent autour ?', couleurs: 5, coups: 17, buts: { giants: true, flies: true },
    plan: [
      '  ______ ',
      ' _______ ',
      _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, '.b.....b.', N, 'b.......b', '.b.....b.', 'b.......b', '.b.....b.', 'b.......b', '.b.....b.', '..b...b..', N],
    geants: [[2, 2, 5, 2, 15], [3, 4, 3, 4, 15]] },

  // 7. DIFFICILE
  { nom: 'Les jarres du népenthès', idee: 'Deux longues jarres aux parois collantes, des élixirs tout au fond : descends la bonne couleur dans la bonne jarre sans la gaspiller en chemin.', couleurs: 5, coups: 25, buts: { vases: true, jelly: true },
    plan: [
      ' _______ ',
      _, _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      'bbb   ddd',
      'bbb   ddd'],
    fond: [N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N] },

  // 8. REPOS
  { nom: 'Le thé rouge de Capucine', idee: 'Une pause au bord de la tasse : des pétales rouges et roses à laisser infuser, sans se presser.', couleurs: 5, coups: 18, buts: { collect: { 0: 72, 1: 72 } },
    plan: [
      V,
      '_______  ',
      _,
      '_______ _',
      '_______ _',
      _,
      '_______  ',
      '_______  ',
      ' _____   ',
      ' _____   ',
      '_______  '] },

  // --- Les salles chaudes ---
  { nom: 'La brume passe en rafales', idee: 'Les brumisateurs poussent trois rangées en sens contraires, caisses et élixirs mêlés : prépare ta couleur là où le flacon sera au coup d\'après.', couleurs: 5, coups: 19, buts: { vases: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _,
      '333bbb333',
      'aaa333ccc',
      '333eee333'],
    tapis: [[8, -1], [9, 1], [10, -1]] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le papillon Atlas se réveille', idee: 'Deux yeux de gelée sur ses ailes, des élixirs au bout de ses traînes et les abeilles tout autour : garde une couleur pour chaque aile.', couleurs: 5, coups: 21, buts: { vases: true, jelly: true, flies: true },
    plan: [
      '___   ___',
      '____ ____',
      _, _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      '____ ____',
      'ccc   bbb',
      'cc     bb'],
    sur: [N, N, '....b....', N, '...b.b...', '..b...b..', '....b....', '..b...b..', N, N, N],
    fond: [N, '.JJ...JJ.', '.JJ...JJ.', '.JJ...JJ.', N, N, N, N, N, N, N] },

  { nom: 'La chambre des orchidées', idee: 'Une porte vitrée ferme toute l\'aile droite : trouve les clés sous les sacs de terreau, puis cherche deux orchidées derrière la buée.', couleurs: 5, coups: 20, buts: { treasures: true, flies: true },
    plan: [
      '_____GGG ',
      '______GGG',
      '______GGG',
      '______GGG',
      '______GGG',
      '______GGG',
      '______GGG',
      '______GGG',
      '333333GGG',
      '3K33K3GGG',
      V],
    sur: [N, '.b..b....', N, '..b..b...', '.b..b....', N, '..b..b...', N, N, N, N],
    fond: [N, '......JJJ', '......JJJ', '......JJJ', N, N, '......JJJ', '......JJJ', '......JJJ', N, N],
    tresors: [[6, 1, 2, 3], [7, 6, 2, 3]] },

  { nom: 'Le caméléon goûte les élixirs', idee: 'Il change de couleur à chaque gorgée : attends la bonne teinte et sers-toi de lui pour ouvrir les flacons rouges et bleus.', couleurs: 5, coups: 21, buts: { vases: true },
    plan: [
      V,
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '___   ___',
      'aa_   _ee',
      'aaa   eee',
      'aaa   eee'],
    sur: [N, N, N, '..m...m..', N, '.m.m.m.m.', N, '.m.....m.', N, N, N] },

  // 13. DIFFICILE
  { nom: 'La dionée a la bouche pleine', idee: 'Gloup a avalé les élixirs et serre les dents : ouvre la mâchoire en un seul endroit, puis glisse tes couleurs par la brèche.', couleurs: 5, coups: 24, buts: { crates: true, vases: true },
    plan: [
      ' __   __ ',
      '___   ___',
      _, _, _, _,
      '3_3_3_3_3',
      '222222222',
      '222222222',
      ' aaadddd ',
      '  aaadd  '] },

  // 14. REPOS
  { nom: 'Un arrosoir et trois arcs-en-ciel', idee: 'On arrose tout le monde : fais jaillir des rayés à travers la serre et regarde briller les gouttes.', couleurs: 5, coups: 18, buts: { special: { r: 9 }, collect: { 4: 68 } },
    plan: [
      '__       ',
      '___  ___ ',
      '____ ____',
      _, _, _,
      ' ________',
      '  _______',
      '  _______',
      '  _______',
      '  _______'] },

  // --- Le soir : la recette perdue ---
  { nom: 'L\'herbier de l\'arrière-grand-mère', idee: 'La recette est cachée entre les pages collées du grand livre : deux fleurs séchées à gauche, deux à droite, quelle page décoller d\'abord ?', couleurs: 5, coups: 23, buts: { treasures: true },
    plan: [
      V,
      _, _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      V],
    fond: [N, N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N],
    tresors: [[0, 4, 2, 3], [2, 7, 2, 3], [7, 4, 2, 3], [5, 7, 2, 3]] },

  { nom: 'Les lianes chatouillent la verrière', idee: 'Les lianes de cacao pendent du toit et cachent les élixirs : coupe-les chaque coup, mais choisis où, car le flacon derrière attend sa couleur.', couleurs: 5, coups: 18, envers: true, buts: { choco: true, vases: true },
    plan: [
      'ddXbbbXdd',
      'ddXbbbXdd',
      'ddXbbbXdd',
      'XXXXXXXXX',
      'XXXXXXXXX',
      _, _, _, _,
      ' _______ ',
      '  _____  '] },

  // 17. SUPER DIFFICILE
  { nom: 'Les élixirs sous clé', idee: 'Les derniers ingrédients dorment sous un couvercle d\'or, les clés tout au fond et la gelée attend derrière les vitres : chaque couleur dépensée trop tôt manquera à la fin.', couleurs: 5, coups: 21, buts: { vases: true, flies: true, keys: true, jelly: true },
    plan: [
      '   ___   ',
      '  _____  ',
      _, _, _, _,
      'GG22222GG',
      'GG33333GG',
      'GGaaeeeGG',
      'GGaaeeeGG',
      'GGK333KGG'],
    sur: [N, '..b...b..', N, '.b..b..b.', N, '.b..b..b.', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N] },

  // 18. REPOS
  { nom: 'Averse tiède sur les palmes', idee: 'Il pleut dans la serre, exprès ! Ramasse les feuilles vertes et les gouttes bleues le long de la grande palme.', couleurs: 5, coups: 17, buts: { collect: { 3: 68, 4: 68 } },
    plan: [
      '     ____',
      '   ______',
      '  _______',
      ' ________',
      ' ________',
      _,
      '________ ',
      '________ ',
      '_______  ',
      '______   ',
      '__       '] },

  // --- Minuit ---
  { nom: 'Minuit, le bouton s\'entrouvre', idee: 'Les abeilles se sont endormies dans le bouton d\'hibiscus : écarte les pétales un à un, elles ne sortiront que par l\'ouverture que tu choisis.', couleurs: 5, coups: 21, buts: { cages: true, flies: true },
    plan: [
      '    _    ',
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _,
      ' _______ ',
      '   ___   '],
    sur: [N, N, '...KKK...', '..KKbKK..', '.KKbbbKK.', '.KKbbbKK.', '.KKbbbKK.', '..KKbKK..', '...KKK...', N, N] },

  // 20. GARDIENNE
  { nom: 'Madame Gobe-Tout a un petit creux', idee: 'La maman de Gloup a croqué les derniers élixirs, et ils lui font des dents de toutes les couleurs : chatouille-la avec tes bonbons spéciaux, ou brosse-lui les dents d\'abord ?', couleurs: 5, coups: 22, buts: { boss: 20, vases: true },
    plan: [
      ' __   __ ',
      _, _, _,
      '__     __',
      '___   ___',
      _, _,
      'cc_____cc',
      'ccaa_aacc',
      ' caa aac '] },
];
