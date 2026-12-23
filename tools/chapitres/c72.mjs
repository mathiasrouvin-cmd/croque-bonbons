// Chapitre 72 « Tourbière Mélasse » (1421 à 1440) : la Grande Course des Échasses.
// Une fois l'an, tout ce qui a de longues pattes traverse la tourbière sans se mouiller les genoux. Philibert le héron a gagné huit fois.
// Fantine, sept ans, n'a pas d'échasses… mais sa cabane, si ! Guibolle, assise depuis quarante ans, se lève pour la première fois (1-2).
// Les planches, la mélasse et les rainettes (3-5), les droséras et les grosses bulles (6-7), les crêpes du ravitaillement (8), la toile (9), Guibolle debout,
// en entier (10), les affaires des coureurs perdues au fond (11), le tronc et la mélasse noire (12-13), le concours de plops (14), le bac (15), la brume (16).
// Au Grand Bourbier, tous les coureurs sont coincés : Guibolle perd sa place pour les tirer de là (17). Les mûres (18), la ligne droite (19), et Philibert,
// si sûr de gagner qu'il s'est endormi debout à un pas de l'arrivée (20). On peut passer sans bruit… ou le réveiller et finir ensemble.
// Abeilles = les libellules, arbitres de la course ; géants = Guibolle, les souches, les bulles et les coureurs embourbés ; confiture = la mélasse.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export default [
  // --- Le départ ---
  { nom: 'Les libellules donnent le départ', idee: 'Elles sont les arbitres et ne tiennent pas en place : attrape-les sous le portique, et tresse une guirlande verte pour le ruban.', couleurs: 5, coups: 16, buts: { flies: true, collect: { 3: 72 } },
    plan: [
      ' _______ ',
      _,
      '__     __',
      '__     __',
      _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, N, '.b..b..b.', N, 'b..b.b..b', N, '.b..b..b.', N, '..b...b..'] },

  { nom: 'Debout, Guibolle !', idee: 'Quarante ans que la cabane est assise, les bagages empilés contre ses murs : pousse-la par le toit, ou vide un côté pour la prendre aussi par le flanc.', couleurs: 5, coups: 22, buts: { giants: true, crates: true },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      _, _, _, _,
      _,
      '22_____22',
      '22_____22',
      '22_____22'],
    geants: [[2, 7, 5, 4, 13]] },

  { nom: 'Il manque une planche sur deux', idee: 'La passerelle est à trous et la mousse glisse dessus : une libellule ne saute pas le vide, alors finis une travée avant de passer à l\'autre.', couleurs: 5, coups: 20, buts: { flies: true, jelly: true },
    plan: [
      _, _, _,
      ' __   __ ',
      _, _, _,
      ' __   __ ',
      _, _, _],
    sur: [N, 'b..b.b..b', N, N, N, 'b..b.b..b', N, N, N, 'b..b.b..b', N],
    fond: [N, N, 'JJJJJJJJJ', N, N, N, 'JJJJJJJJJ', N, N, N, 'JJJJJJJJJ'] },

  { nom: 'Floc, jusqu\'aux genoux', idee: 'Le premier faux pas ! La mélasse gicle d\'une seule empreinte à gauche : fais-la passer par le gué, puis casse les pierres de l\'autre rive.', couleurs: 5, coups: 24, buts: { jam: 66, crates: true },
    plan: [
      '____     ',
      '____  ___',
      '____  ___',
      '____  ___',
      _, _,
      _,
      '____  ___',
      '____  222',
      '____  222',
      '____  222'],
    fond: [N, N, N, N, N, N, N, N, 'cc.......', 'cc.......', N] },

  { nom: 'Saute-mouton chez les rainettes', idee: 'L\'équipe des rainettes avance en se sautant par-dessus, et chacune barre la route : dégage celle qui touche le plus de libellules, les autres suivront.', couleurs: 5, coups: 19, buts: { giants: true, flies: true },
    plan: [
      '______   ',
      '_______  ',
      '________ ',
      _, _, _, _, _,
      ' ________',
      '  _______',
      '   ______'],
    sur: ['....b....', '.b.......', '....b....', 'b......b.', '.......b.', '.b.......', '.b......b', '....b....', '....b....', '....b....', N],
    geants: [[1, 2, 2, 2, 15], [4, 4, 2, 2, 15], [6, 7, 2, 2, 15]] },

  { nom: 'Les droséras ont les doigts collants', idee: 'Trois plantes rouges tendent leurs gouttes de miel, et les libellules tournent autour : alignements rouges au bout des feuilles, verts au pied.', couleurs: 5, coups: 20, buts: { vases: true, flies: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '_a__a__a_',
      'aaa_a_aaa',
      'dd_aaa_dd',
      'dd_ddd_dd',
      'dd_ddd_dd'],
    sur: ['..b...b..', N, '.b..b..b.', N, '..b...b..', 'b...b...b', N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Blop… blop… BLOP !', idee: 'Ici tout remonte. Deux bulles énormes se sont coincées sous la croûte : crève-les par en dessous ou par la cheminée du milieu, la croûte est encore derrière.', couleurs: 5, coups: 24, envers: true, buts: { giants: true, jelly: true, crates: true },
    plan: [
      '222___222',
      '222___222',
      _, _, _, _, _, _,
      ' _______ ',
      '  __ __  ',
      '  __ __  '],
    fond: [N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, N],
    geants: [[0, 2, 3, 3, 10], [6, 2, 3, 3, 10]] },

  // 8. REPOS
  { nom: 'Crêpes au ravitaillement', idee: 'Tout le monde s\'arrête, même les pressés : du jaune pour la pâte, du rouge pour les joues.', couleurs: 5, coups: 18, buts: { collect: { 2: 76, 0: 76 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '    _    ',
      '    _    '] },

  { nom: 'Une toile en travers du chemin', idee: 'Une araignée a tricoté un cercle parfait, avec les arbitres dedans : coupe un seul fil pour entrer, ou défais tout le rond en passant ?', couleurs: 5, coups: 18, buts: { cages: true, flies: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '         '],
    sur: [N, '..KKKKK..', '.KKK.KKK.', '.KK.b.KK.', '.K.b.b.K.', '.KK.b.KK.', '.KKK.KKK.', '..KKKKK..', N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'La cabane qui court', idee: 'La voilà, debout, plus haute que les roseaux ! Fais trembler la cabane, dégage ses échasses dorées, et va chercher les libellules qui jouent entre ses jambes.', couleurs: 5, coups: 25, buts: { giants: true, crates: true, flies: true },
    plan: [
      '    _    ',
      '  _____  ',
      _,
      _, _, _, _,
      '__3___3__',
      '__3___3__',
      '_33___33_',
      '_33___33_'],
    sur: [N, N, 'b.......b', N, 'b.......b', N, N, '...b.b...', 'b.......b', '...b.b...', N],
    geants: [[2, 3, 5, 4, 15]] },

  // --- Au cœur de la tourbière ---
  { nom: 'Une botte, un casque, un parapluie', idee: 'La tourbière garde tout et ne rend rien sans qu\'on fouille : les affaires des coureurs dorment sur trois marches, la plus basse sous des mottes.', couleurs: 5, coups: 22, buts: { treasures: true, crates: true },
    plan: [
      '_________',
      _, _, _, _, _, _,
      '______222',
      '   ___222',
      '   ___222',
      '      222'],
    fond: [N, N, N, N, N, 'JJJ......', 'JJJ......', 'JJJJJJ...', '...JJJJJJ', '...JJJJJJ', '......JJJ'],
    tresors: [[0, 5, 3, 3], [3, 8, 3, 2], [6, 9, 3, 2]] },

  { nom: 'Le tronc fait semblant de dormir', idee: 'Un vieux tronc barre toute la piste, sauf deux petits passages : pendant qu\'on le secoue d\'en haut, les libellules s\'amusent en bas, entre deux talus de champignons. Tu commences où ?', couleurs: 5, coups: 24, buts: { giants: true, flies: true, crates: true },
    plan: [
      ' __   __ ',
      ' _______ ', _, _,
      _, _,
      _, _,
      _,
      '333___333',
      '333___333'],
    sur: [N, N, N, N, N, N, 'b..b.b..b', N, '...b.b...', N, '...b.b...'],
    geants: [[1, 4, 7, 2, 15]] },

  // 13. DIFFICILE
  { nom: 'La mélasse noire a faim', idee: 'Elle ronge les bords et grimpe vers les trois souches : prends un coup de mélasse, un coup de souche, jamais deux tours sans la faire reculer.', couleurs: 5, coups: 18, buts: { choco: true, giants: true },
    plan: [
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _, _,
      'XX_____XX',
      'XX_____XX',
      'XXX___XXX',
      'XXXX_XXXX'],
    geants: [[3, 2, 3, 2, 12], [0, 4, 3, 3, 15], [6, 4, 3, 3, 15]] },

  // 14. REPOS
  { nom: 'Le concours de plops', idee: 'Pause au bord de la mare : un alignement en L ou en T, et plop ! Le plus beau plop gagne une bise de crapaud.', couleurs: 5, coups: 20, buts: { special: { w: 7 } },
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _, _, _, _,
      ' _______ ',
      '  __ __  ',
      '         '] },

  { nom: 'Le bac ne part pas sans ses clés', idee: 'Le passeur les a laissées dans les deux casiers de la rive : ouvre les casiers, la cale se découvre, et il ne reste qu\'à pousser le bac.', couleurs: 5, coups: 20, buts: { keys: true, giants: true, jelly: true },
    plan: [
      '  _____  ',
      _, _, _, _, _,
      _,
      '33GGGGG33',
      '33GGGGG33',
      '3KGGGGGK3',
      '33GGGGG33'],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'],
    geants: [[2, 5, 5, 2, 15]] },

  { nom: 'Suivez le bourdonnement', idee: 'La brume coupe la tourbière de biais, on ne voit plus ses pieds : guide-toi aux libellules, chacune attrapée dans le blanc en efface un morceau.', couleurs: 5, coups: 18, buts: { jelly: true, flies: true },
    plan: [
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      _, _, _,
      ' ________',
      '  _______',
      '   ______',
      '    _____'],
    sur: [N, '.b..b....', '.b...b...', '...b..b..', '.b.....b.', 'b...b...b', '.b.....b.', '..b..b...', '...b...b.', '....b..b.', N],
    fond: ['...JJ....', '...JJJ...', '....JJJ..', '.....JJJ.', 'JJ....JJJ', 'JJJ...JJJ', 'JJJ....JJ', '.JJJ.....', '..JJJ....', '...JJJ...', '....JJ...'] },

  // 17. SUPER DIFFICILE
  { nom: 'Demi-tour, on ne laisse personne', idee: 'Quatre coureurs enlisés, la piste est libre… et Guibolle fait demi-tour. Tire d\'abord ceux du haut, leurs cordes serrent le milieu ; les caisses du bas attendront la fin.', couleurs: 5, coups: 26, buts: { giants: true, cages: true, flies: true, crates: true },
    plan: [
      '_________',
      _, _, _, _, _, _, _, _,
      '333___333',
      '333___333'],
    sur: ['...b.b...', N, N, N, 'KKKK.KKKK', N, '...b.b...', N, '...b.b...', N, '...b.b...'],
    geants: [[1, 1, 2, 3, 10], [6, 1, 2, 3, 10], [1, 6, 2, 3, 10], [6, 6, 2, 3, 10]] },

  // --- L'arrivée ---
  // 18. REPOS
  { nom: 'Les mûres du bord de piste', idee: 'On est bons derniers, alors autant goûter : cinq mûres à faire rouler jusqu\'au panier.', couleurs: 5, coups: 18, cerises: 5, buts: { cherries: 5, collect: { 1: 62 } },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '         '] },

  { nom: 'Coude à coude', idee: 'Deux couloirs, une haie de troncs au milieu, et les arbitres partout : cours dans un seul couloir jusqu\'au bout, ou fais tomber la haie pour jouer sur toute la largeur ?', couleurs: 5, coups: 22, buts: { giants: true, flies: true },
    plan: [
      '____ ____',
      _, _, _, _, _, _, _, _, _,
      '____ ____'],
    sur: [N, 'b.......b', '.b.....b.', N, 'b.......b', '.b.....b.', N, 'b.......b', '.b.....b.', N, N],
    geants: [[4, 1, 1, 3, 13], [4, 4, 1, 3, 13], [4, 7, 1, 3, 13]] },

  // 20. GARDIEN
  { nom: 'Philibert ronfle sur une patte', idee: 'À un pas du ruban, le champion s\'est endormi debout ! On pourrait le doubler sur la pointe des échasses… Mais non : chatouille-lui la patte, réveille-le, et vous passerez la ligne ensemble.', couleurs: 5, coups: 19, buts: { boss: 24, flies: true, crates: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _,
      '____3____',
      '____3____',
      '____3____',
      '_3333333_'],
    sur: [N, '.b.....b.', N, '..b...b..', N, 'b...b...b', N, '..b...b..', N, 'b.......b', N] },
];
