// Chapitre 60 « Lande Bruyère » (1181 à 1200) : qui gémit la nuit au bord du lac ?
// Chaque soir de brume, une plainte affreuse monte du lac et les lutins se cachent sous leur lit. Bergamote la lutine et Réglisse, le mouton noir,
// vont voir. Des empreintes, une lessive de kilts et un troupeau en travers (1-3), un cairn, des feux follets et un arc-en-ciel (4-6), un donjon qui
// penche (7), un chardon (8), un cottage vide où traîne une méthode de cornemuse (9)… et voilà la coupable : Nessine, le monstre du lac, qui
// apprend à jouer en cachette, avec un instrument où manquent la moitié des tuyaux (10) ! Trop timide pour venir au bal, elle a besoin d'aide :
// ouvrir les enclos (11), teindre une écharpe à sa taille (12), repêcher et rattraper les tuyaux perdus (13-17), essayer l'écharpe (18),
// souffler dans la cornemuse réparée (19), et la décider à sortir de l'eau (20).
// Trésors = les tuyaux perdus et les indices ; flacons = les teintures à tartan ; chocolat = les moutons noirs ; abeilles = les feux follets.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export default [
  // --- L'enquête commence ---
  { nom: 'Des pieds grands comme des tables', idee: 'Quatre empreintes palmées dans la bruyère, et quelque chose brille au creux de chacune : suis la piste dans l\'ordre que tu veux.', couleurs: 5, coups: 16, buts: { treasures: true },
    plan: [
      '   ______',
      '   ______',
      _, _, _, _, _, _, _,
      '______   ',
      '______   '],
    fond: [
      N,
      '.....J.J.',
      '.....JJJ.',
      'J.J..JJJ.',
      'JJJ......',
      'JJJ......',
      '......J.J',
      '......JJJ',
      '.J.J..JJJ',
      '.JJJ.....',
      '.JJJ.....'],
    tresors: [[5, 2, 3, 2], [0, 4, 3, 2], [6, 7, 3, 2], [1, 9, 3, 2]] },

  { nom: 'Les kilts sèchent au vent', idee: 'Ici le vent souffle vers le haut ! Un gilet, une culotte et un gilet pendent à la corde : glisse-toi entre deux pour teindre sur les côtés.', couleurs: 5, coups: 17, envers: true, buts: { vases: true },
    plan: [
      'aa_ccc_ee',
      'aa_ccc_ee',
      'aa_c_c_ee',
      'aa_c_c_ee',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  '] },

  { nom: 'Des moutons plein la route', idee: 'Le troupeau noir s\'est couché entre deux chariots de teinture et prend ses aises : pousse un mouton à chaque coup, sinon ils gagnent la lande.', couleurs: 5, coups: 18, buts: { choco: true, vases: true },
    plan: [
      '         ',
      '___   ___',
      _, _, _, _, _,
      'dd_XXX_bb',
      'ddXXXXXbb',
      'ddXXXXXbb',
      'ddXXXXXbb'] },

  { nom: 'Le cairn du bout du monde', idee: 'Chaque promeneur y pose sa pierre, et on a glissé des tuyaux de chaque côté : joue tout contre le tas, un seul alignement servira deux fois.', couleurs: 5, coups: 24, buts: { giants: true, treasures: true },
    plan: [
      '         ',
      ' _______ ',
      _, _, _, _, _, _, _, _, _],
    geants: [[4, 2, 1, 2, 5], [3, 4, 3, 3, 10], [2, 7, 5, 4, 13]],
    fond: [N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', N, N, N, 'JJ.....JJ', 'JJ.....JJ'],
    tresors: [[0, 4, 2, 2], [7, 4, 2, 2], [0, 9, 2, 2], [7, 9, 2, 2]] },

  { nom: 'Suis les feux follets', idee: 'Ils dansent autour de la mare et sautent à chaque coup : attrape-les pendant qu\'ils éclairent les trois cachettes.', couleurs: 5, coups: 21, buts: { flies: true, treasures: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '___   ___',
      '__     __',
      '__     __',
      '__     __',
      '___   ___',
      _, _,
      ' _______ '],
    sur: [N, '.b.b.b.b.', N, N, N, 'b.......b', N, 'b.......b', N, '..b...b..', N],
    fond: [N, N, N, N, 'jj.....jj', 'jj.....jj', 'jj.....jj', N, '...JJJ...', '...JJJ...', '...JJJ...'],
    tresors: [[0, 4, 2, 3], [7, 4, 2, 3], [3, 8, 3, 3]] },

  { nom: 'Au pied de l\'arc-en-ciel', idee: 'Un chaudron enfoui à chaque pied, sous deux couches de couleurs : tout glisse depuis la voûte, choisis de quel côté envoyer ta couleur.', couleurs: 5, coups: 25, buts: { vases: true, treasures: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      'aaa   eee',
      'ccc   ddd'],
    fond: [N, N, N, N, N, N, N, N, N, 'jjj...jjj', 'jjj...jjj'],
    tresors: [[0, 9, 3, 2], [6, 9, 3, 2]] },

  // 7. DIFFICILE
  { nom: 'Le donjon qui penche', idee: 'Il penche depuis mille ans et ses pierres se sont calées sur chaque rebord : à gauche on casse, à droite on fouille, et les deux bouts sont les plus étroits.', couleurs: 5, coups: 22, buts: { crates: true, treasures: true },
    plan: [
      '______   ',
      '3_____   ',
      '33____   ',
      ' 3_____  ',
      ' 33____  ',
      ' 33____  ',
      '  3_____ ',
      '  3_____ ',
      '  3_____ ',
      '   ______',
      '   ______'],
    fond: [N, N, N, '.....JJ..', '.....JJ..', N, '......JJ.', '......JJ.', N, '.......JJ', '.......JJ'],
    tresors: [[5, 3, 2, 2], [6, 6, 2, 2], [7, 9, 2, 2]] },

  // 8. REPOS
  { nom: 'Un chardon à la boutonnière', idee: 'Réglisse en veut un pour faire chic : du rose pour le plumet, du vert pour les feuilles, et gare au nez.', couleurs: 5, coups: 20, buts: { collect: { 1: 66, 3: 66 } },
    plan: [
      '  _ _ _  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _,
      ' _______ ',
      '   ___   ',
      '__ ___ __',
      _,
      '   ___   '] },

  { nom: 'La clé est sous le paillasson', idee: 'Un cottage tout noir, personne ne répond : soulève le paillasson par les côtés, la porte s\'ouvrira sur un drôle de livre de musique.', couleurs: 5, coups: 19, buts: { keys: true, treasures: true },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _,
      '_ _GGG_ _',
      '___GGG___',
      '___GGG___',
      '_3333333_',
      '_3K3K3K3_'],
    fond: [N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', N, N],
    tresors: [[3, 6, 3, 3]] },

  // 10. LE GRAND TABLEAU
  { nom: 'C\'était donc toi, Nessine !', idee: 'Une tête, un long cou, deux bosses : le monstre du lac apprend la cornemuse en cachette ! Écarte l\'eau verte et bleue, et trouve les tuyaux qu\'elle serre contre elle.', couleurs: 5, coups: 18, buts: { treasures: true, vases: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      'eeedddeee',
      'eeedddeee'],
    fond: [
      N,
      N,
      'JJJ......',
      'JJJ......',
      '.JJ......',
      '.JJ.JJJ..',
      '.JJJJJJ..',
      '.JJJJJJJJ',
      '.JJJJJJJJ',
      N, N],
    tresors: [[0, 2, 3, 2], [4, 5, 3, 2], [7, 7, 2, 2], [1, 4, 2, 2], [1, 7, 3, 2]] },

  // --- Une cornemuse à réparer, une écharpe à teindre ---
  { nom: 'N\'ouvre qu\'un enclos à la fois', idee: 'Tant que la barrière tient, les moutons noirs ne bougent pas. Ouvre un enclos, vide-le entièrement, et seulement après passe au suivant.', couleurs: 5, coups: 24, buts: { choco: true, crates: true },
    plan: [
      '         ',
      '  _____  ',
      _, _, _, _, _,
      '333222333',
      'XX3XXX3XX',
      'XX3XXX3XX',
      'XX3XXX3XX'] },

  { nom: 'L\'écharpe de douze mètres', idee: 'Un cou pareil, ça ne s\'habille pas en deux minutes : les carreaux alternent, alors la bonne couleur d\'un côté n\'est jamais la bonne de l\'autre.', couleurs: 5, coups: 19, buts: { vases: true },
    plan: [
      '         ',
      _, _, _, _, _, _,
      'bb_ddd_bb',
      'bb_ddd_bb',
      'dddbbbddd',
      'dddbbbddd'] },

  // 13. DIFFICILE
  { nom: 'Le trou le plus profond du lac', idee: 'Deux tuyaux ont coulé tout au fond, et les teintures se sont posées sur les marches : descends par le milieu, mais garde des couleurs pour les rebords.', couleurs: 5, coups: 23, buts: { vases: true, treasures: true },
    plan: [
      _, _, _, _,
      'aa_____ee',
      'aa_____ee',
      ' cc___dd ',
      ' cc___dd ',
      '   ___   ',
      '   ___   ',
      '   333   '],
    fond: [N, N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...'],
    tresors: [[3, 8, 3, 1], [3, 9, 3, 2]] },

  // 14. REPOS
  { nom: 'Un trèfle à quatre feuilles', idee: 'Quatre feuilles, comme les carrés de quatre qui font les hélices : fais-en une belle poignée, ça porte bonheur.', couleurs: 5, coups: 22, buts: { special: { f: 6 } },
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      ' _______ ',
      '   ___   ',
      ' _______ ',
      '____ ____',
      '____ ____',
      ' __   __ ',
      '    _    ',
      '    __   '] },

  { nom: 'Le train passe sur le viaduc', idee: 'Tout monte vers les wagons de teinture, qui avancent d\'une case par coup : prépare la couleur là où ils arrivent, et fouille les trois piles entre deux passages.', couleurs: 5, coups: 22, envers: true, buts: { vases: true, treasures: true },
    plan: [
      'aa_dd_cc_',
      _, _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __'],
    fond: [N, N, N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ'],
    tresors: [[0, 9, 2, 2], [3, 9, 3, 2], [7, 9, 2, 2]],
    tapis: [[0, 1]] },

  { nom: 'La vache poilue a tout léché', idee: 'Avec sa frange, elle ne voit rien, alors elle goûte : la confiture part de sa langue, fais-la remonter jusqu\'aux cornes en lui grattant les joues.', couleurs: 5, coups: 20, buts: { giants: true, jam: 70 },
    plan: [
      '_       _',
      '__     __',
      _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    geants: [[2, 3, 5, 4, 15]],
    fond: [N, N, N, N, N, N, N, N, N, N, '....c....'] },

  // 17. SUPER DIFFICILE
  { nom: 'Réglisse a invité ses cousins', idee: 'Le dernier tuyau est sous les dalles du château, et les moutons descendent des deux tours : retiens-les d\'un coup par-ci par-là, perce les dalles, et garde la teinture pour la fin.', couleurs: 5, coups: 22, buts: { choco: true, vases: true, treasures: true },
    plan: [
      '__ ___ __',
      '__ ___ __',
      _, _, _, _,
      'X_______X',
      'XX_____XX',
      'dd_____aa',
      'dd33333aa',
      'dd33333aa'],
    fond: [N, N, N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..'],
    tresors: [[2, 9, 5, 2]] },

  // --- Le bal de la lande ---
  // 18. REPOS
  { nom: 'Le plus long cou de la lande', idee: 'Essayage ! L\'écharpe fait trois tours et il en reste : du rouge et du bleu pour les dernières mailles.', couleurs: 5, coups: 18, buts: { collect: { 0: 66, 4: 66 } },
    plan: [
      ' ____    ',
      '_____    ',
      '_____    ',
      '  ___    ',
      '  ____   ',
      '  ______ ',
      _, _, _, _,
      ' _______ '] },

  { nom: 'Souffle, Nessine, souffle !', idee: 'L\'air monte du sac vers les trois grands tuyaux, encore bouchés de teinture : débouche-les un par un, et retrouve les deux anches au fond du sac.', couleurs: 5, coups: 24, envers: true, buts: { vases: true, treasures: true },
    plan: [
      'bb ccc ee',
      'bb ccc ee',
      'bb ccc ee',
      '__ ___ __',
      _, _, _, _, _,
      '  _____  ',
      '   ___   '],
    fond: [N, N, N, N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', N, N, N],
    tresors: [[1, 6, 3, 2], [5, 6, 3, 2]] },

  // 20. GARDIEN
  { nom: 'Nessine n\'ose pas entrer au bal', idee: 'Tout le monde l\'attend, et elle reste cachée dans les roseaux ! Écarte-les, déniche ses trois bosses, et fais-la rire à coups de bonbons spéciaux.', couleurs: 5, coups: 20, buts: { boss: 22, treasures: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      _,
      '22_____22',
      '22_____22',
      '22_____22'],
    fond: [N, N, N, N, N, N, N, N, '...JJJ...', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ'],
    tresors: [[3, 8, 3, 3], [0, 9, 2, 2], [7, 9, 2, 2]] },
];
