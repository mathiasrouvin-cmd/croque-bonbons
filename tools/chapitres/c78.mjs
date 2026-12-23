// Chapitre 78 « Dédale Gaufre » (1541 à 1560) : le garçon qui ne se perdait jamais.
// Dans le parc de fête, la course d'orientation du Dédale est simple : trouver les balises, y remplir ses flacons de sirop, ressortir. Anselme, neuf ans, règle et
// crayon derrière l'oreille, ne s'est JAMAIS perdu de sa vie. Le tirage au sort lui donne pour équipière Pétunia, une oie qui va toujours tout droit.
// Le départ et les trottoirs roulants (1-2) ; Pétunia mange la carte, imprimée sur une crêpe (3). Sans carte, tout devient intéressant : le tourniquet, l'impasse,
// les miroirs (4-6), les étages (7), une bouchée de mur (8), le sirop qui remplit les alvéoles (9). Du mirador, on voit enfin le bon chemin… et on redescend du mauvais
// côté (10). La balise du plafond, les portes battantes (11-12), l'averse qui ramollit les murs (13), trop de flèches (14), les objets égarés (15), les autres coureurs,
// qui les suivent en croyant qu'ils savent (16). Au cœur du Dédale (17), on goûte (18), et on y trouve le Minotaure de la fête, embauché pour faire « bouh » :
// il cherche la sortie depuis mardi ! On sort tous ensemble (19-20), bons derniers, avec le prix du plus beau détour.
// Flacons = les balises de sirop ; tapis = trottoirs roulants et cloisons qui coulissent ; caisses en or = les murs de gaufre bien cuits ; trous = les allées fermées.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Le départ ---
  { nom: 'Cinq allées, cinq sirops', idee: 'À vos marques ! Une balise de sirop au bout de chaque allée : amène la bonne couleur au-dessus de la bonne allée.', couleurs: 5, coups: 19, buts: { vases: true },
    plan: [
      _, _, _, _, _, _, _, _,
      '_ _ _ _ _',
      'a c b d e',
      'a c b d e'] },

  { nom: 'Le trottoir n\'est pas d\'accord', idee: 'Deux trottoirs roulants, un dans chaque sens, et du sirop collé dessus : la tache reste, les bonbons défilent, attends le bon wagon.', couleurs: 5, coups: 19, buts: { jelly: true, crates: true },
    plan: [
      _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _,
      '33_____33',
      '333___333'],
    fond: ['JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ'],
    tapis: [[1, 1], [9, -1]] },

  { nom: 'Pétunia a mangé la carte', idee: 'Elle était imprimée sur une crêpe, aussi ! Sauve ce qui reste du dessin en haut, ou racle tout de suite le citron et la fraise du bord ?', couleurs: 5, coups: 16, buts: { vases: true, jelly: true },
    plan: [
      '  ___    ',
      ' ____    ',
      '_____   _',
      '______ __',
      _, _, _, _,
      'ccc___bbb',
      ' ccc_bbb ',
      '  ccbbb  '],
    fond: [N, N, '.JJJ.....', '.J.JJ....', '.J..JJJJ.', '.JJJ...J.', '...JJJJJ.', N, N, N, N] },

  // --- Sans carte ---
  { nom: 'Le tourniquet têtu', idee: 'Le gros pivot du milieu ne bouge pas, tout le reste tourne autour : use le pivot, ou suis les sirops qui défilent à ses pieds ?', couleurs: 5, coups: 18, buts: { giants: true, vases: true },
    plan: [
      '   ___   ',
      _, _, _, _, _, _, _,
      '3333_3333',
      'dd3aaa3dd',
      '3aa3d3aa3'],
    geants: [[3, 3, 3, 3, 15]],
    tapis: [[1, 1], [9, -1]] },

  { nom: 'Une impasse très bien fournie', idee: 'Tout au fond du cul-de-sac, une réserve de menthe : entre par le couloir ouvert à droite, ou perce le toit et tombe pile dessus.', couleurs: 5, coups: 21, buts: { vases: true, crates: true },
    plan: [
      '_______  ',
      '________ ',
      _, _, _, _,
      '2222222__',
      '2dddd____',
      '2dddd____',
      '2dddd22__',
      '222222222'] },

  { nom: 'Anselme et ses reflets', idee: 'De l\'autre côté du miroir, rouge devient bleu et bleu devient rouge : les reflets changent d\'habit à chaque coup, guette celui qui te va.', couleurs: 5, coups: 21, buts: { vases: true, jelly: true },
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _, _,
      '____ ____',
      '____ ____',
      'a___ ___e',
      'aae_ _aee',
      'aaee aaee'],
    sur: [N, '.m.....m.', N, '..m...m..', N, '.m.....m.', N, '..m...m..', N, N, N],
    fond: [N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N, N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Escalier A, escalier A, escalier A', idee: 'Deux étages de sirop coulissent en sens contraires entre des murs bien cuits : ouvre une brèche, puis attends que le bon flacon passe dessous.', couleurs: 5, coups: 22, buts: { vases: true, crates: true },
    plan: [
      '___   ___',
      _, _, _, _, _, _,
      '333___333',
      'e3e3e3e3e',
      '333333333',
      'c3c3c3c3c'],
    tapis: [[8, 1], [10, -1]] },

  // 8. REPOS
  { nom: 'Oups, on a croqué le mur', idee: 'Une bouchée chacun, personne ne regarde : du jaune bien doré, du rose bien sucré, et on repart.', couleurs: 5, coups: 18, buts: { collect: { 2: 62, 1: 62 } },
    plan: [
      '_____    ',
      '______   ',
      '_____  __',
      _, _, _, _,
      '__  _____',
      '   ______',
      '    _____',
      '    _____'] },

  { nom: 'Le sirop remplit les alvéoles', idee: 'La gaufre vue de profil : le sirop part du haut et doit couler dans les quatre alvéoles, un alignement debout le fait descendre tout droit.', couleurs: 5, coups: 20, buts: { jam: 84 },
    plan: [
      ' _______ ',
      _, _, _, _, _, _,
      '3_3_3_3_3',
      '3_3_3_3_3',
      '3_3_3_3_3',
      '333333333'],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le Dédale vu du mirador', idee: 'De là-haut, tout est clair : le bon chemin tourne, tourne et finit au milieu. Suis-le du regard, et garde tes rouges et tes bleus pour les deux balises de la porte.', couleurs: 5, coups: 24, buts: { jelly: true, vases: true },
    plan: [
      _,
      '_ _ _ ___',
      '_______ _',
      _,
      '_ _____ _',
      _,
      '_ _____ _',
      '__ _ _ __',
      _,
      '3aa___ee3',
      '3aa3_3ee3'],
    fond: [
      'jjjjjjjjj',
      '........j',
      'jjjjjjj.j',
      'j.....j.j',
      'j.JJJ.j.j',
      'j.J...j.j',
      'j.jjjjj.j',
      'j.......j',
      'jjjjjjjjj', N, N] },

  // --- On redescend du mauvais côté ---
  { nom: 'La balise est au plafond', idee: 'Anselme a pris la descente à l\'envers, et maintenant tout monte : menthe aux deux bouts, fraise au milieu, tape sous la bonne lanterne.', couleurs: 5, coups: 23, envers: true, buts: { vases: true, crates: true },
    plan: [
      'dd3bbb3dd',
      'dd3bbb3dd',
      '333_b_333',
      _,
      _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '_   _   _'] },

  { nom: 'Les portes battantes', idee: 'Deux clés défilent sur le trottoir, deux autres dorment dessous : attrape les quatre, et les deux battants s\'ouvrent sur du sirop à nettoyer.', couleurs: 5, coups: 18, buts: { keys: true, jelly: true },
    plan: [
      ' _______ ',
      _,
      '_GGG_GGG_',
      '_GGG_GGG_',
      '_GGG_GGG_',
      '_GGG_GGG_',
      _, _,
      '33_____33',
      '3K33_33K3',
      '33K333K33'],
    fond: [N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', N, N, N, N, N],
    tapis: [[9, 1]] },

  // 13. DIFFICILE
  { nom: 'L\'averse au chocolat', idee: 'Il pleut du chocolat chaud et les murs ramollissent : éponge à chaque coup, sinon les deux balises disparaissent dans la flaque.', couleurs: 5, coups: 18, buts: { choco: true, vases: true },
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _, _,
      'X3_____3X',
      'X33___33X',
      'X3bb_dd3X',
      'X3bb3dd3X',
      'X33XXX33X'] },

  // 14. REPOS
  { nom: 'Suivez la flèche, non, l\'autre', idee: 'Quelqu\'un a peint des flèches dans tous les sens : fabrique des rayés, eux au moins savent où ils vont.', couleurs: 5, coups: 17, buts: { special: { r: 11 } },
    plan: [
      '    _    ',
      '    __   ',
      '_______  ',
      '________ ',
      _, _, _,
      '________ ',
      '_______  ',
      '    __   ',
      '    _    '] },

  { nom: 'Six impasses et un parapluie', idee: 'Le trottoir du milieu dessert six culs-de-sac où dorment les objets égarés : ceux du haut sont ouverts, ceux du bas sont murés.', couleurs: 5, coups: 23, buts: { treasures: true, crates: true },
    plan: [
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _, _, _,
      '22 222 22',
      '22 222 22'],
    fond: ['jj.jjj.jj', 'jj.jjj.jj', N, N, N, N, N, N, N, 'jj.jjj.jj', 'jj.jjj.jj'],
    tresors: [[0, 0, 2, 2], [3, 0, 3, 2], [7, 0, 2, 2], [0, 9, 2, 2], [3, 9, 3, 2], [7, 9, 2, 2]],
    tapis: [[5, 1]] },

  { nom: 'Toute la course nous suit', idee: 'Les autres coureurs, tout rouges, croient qu\'Anselme connaît la route : les trottoirs les emportent, deux couloirs seulement mènent dehors, creuse-leur d\'autres sorties.', couleurs: 5, coups: 21, cerises: 6, buts: { cherries: 6, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      _, _, _, _, _, _, _,
      '33_333_33',
      '33_333_33'],
    tapis: [[3, 1], [7, -1]] },

  // 17. SUPER DIFFICILE
  { nom: 'Le cœur du Dédale', idee: 'Quatre clés murées, deux réserves de sirop, un trottoir qui brouille tout, et la grande salle fermée au milieu : les clés d\'abord, le sirop en passant.', couleurs: 5, coups: 20, buts: { keys: true, treasures: true, vases: true, crates: true },
    plan: [
      ' _______ ',
      _,
      '_GGGGGGG_',
      '_GGGGGGG_',
      '_GGGGGGG_',
      '_GGGGGGG_',
      _, _,
      '333333333',
      'aa3K3K3ee',
      'aaK333Kee'],
    fond: [N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', N, N, N, N, N],
    tresors: [[1, 2, 3, 2], [5, 2, 3, 2], [1, 4, 2, 2], [3, 4, 3, 2], [6, 4, 2, 2]],
    tapis: [[7, 1]] },

  // 18. REPOS
  { nom: 'Goûter dans une alvéole', idee: 'On est complètement perdus, et on est très bien : assieds-toi au creux de la gaufre et fais sauter quelques gros bonbons.', couleurs: 5, coups: 18, buts: { special: { w: 5 }, collect: { 4: 60 } },
    plan: [
      '__     __',
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      ' _______ ',
      V] },

  // --- La sortie ---
  { nom: 'Bons derniers, et alors ?', idee: 'La grande porte est coincée et les deux dernières balises l\'encadrent : pousse la porte, le trottoir t\'apporte du renfort à chaque coup.', couleurs: 5, coups: 20, buts: { giants: true, vases: true, crates: true },
    plan: [
      V,
      ' _______ ',
      _, _, _, _, _,
      '333___333',
      'cc3___3bb',
      'cc3___3bb',
      'cc3___3bb'],
    geants: [[3, 7, 3, 4, 15]],
    tapis: [[5, 1]] },

  // 20. GARDIEN
  { nom: 'Le Minotaure cherche la sortie', idee: 'On l\'a embauché pour faire « bouh », et il tourne en rond depuis mardi ! Vide les flacons de ses poches et tire des bonbons spéciaux comme des fusées, pour lui montrer la sortie. Prix du plus beau détour : Anselme, Pétunia et lui.', couleurs: 5, coups: 19, buts: { boss: 24, vases: true, crates: true },
    plan: [
      '__     __',
      '__     __',
      '___   ___',
      _, _, _, _, _,
      '333___333',
      'bb33333bb',
      ' b33b33b '],
    tapis: [[5, 1]] },
];
