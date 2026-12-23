// Chapitre 20, Port Calisson : une journée d'Anouk, apprentie grutière, qui veut relever Rosalie, un vieux remorqueur échoué dans la vase.
// L'aube : on ramasse des bouées gonflables sur les quais roulants (1-6). Le jour : le cargo, le cacao, la douane (7-13). Le soir : on gonfle
// tout (14-19)… un peu trop : Rosalie s'envole, avec le Baron des quais à bord (20).
// Tapis = quais roulants ; ballons = bouées de levage, qu'il faut éclater AU BON ENDROIT ; caisses = conteneurs ; trésors = pièces de Rosalie.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons

export const habillage = {
  vedettes: ['belts', 'balloons'],
  couleurs: { cadre: '#4fa8a4', ombre: '#0f4a54', panneau: '#1f7078', ciel: '#e6f7f5', ciel2: '#ffe9cf', sol: '#8cc4c0', contour: '#17606a', carte: ['#ffd9a8', '#3f9c9a'] },
  embleme: '<circle cx="50" cy="50" r="44" fill="#ff7a1f" INK/><path d="M38 6H62L58 34H42ZM38 94H62L58 66H42ZM6 38V62L34 58V42ZM94 38V62L66 58V42Z" fill="#fff6e6" INK/><circle cx="50" cy="50" r="20" fill="#1f7078" INK/>',
};

export default [
  // ——— L'aube : on ramasse les bouées ———
  // 1. Les tapis seuls
  { nom: 'Le quai roulant', idee: 'Les conteneurs défilent, les coffres restent : frappe quand un vide passe au-dessus d\'un coffre.', couleurs: 5, coups: 18, buts: { treasures: true },
    plan: [
      _,
      _,
      _,
      _,
      _,
      _,
      _,
      _,
      _,
      '333_333__',
      '333_333__'],
    fond: [N, N, N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ'],
    tresors: [[0, 9, 3, 2], [6, 9, 3, 2]], tapis: [[9, 1], [10, 1]],
    en: 'The Rolling Quay', conte: ['Six heures : Anouk, apprentie grutière, met en route les quais roulants.', 'Six o\'clock: Anouk, apprentice crane driver, starts up the rolling quays.'] },

  // 2. Les ballons seuls, sur un tapis
  { nom: 'Les bouées en balade', idee: 'Le quai du bas passe dans un tunnel et n\'est à toi qu\'au milieu : prépare tes alignements pour l\'instant où deux bouées y passent ensemble.', couleurs: 5, coups: 17, buts: { balloons: true },
    en: 'Buoys on Parade', conte: ['Au bout du quai dort Rosalie, un vieux remorqueur. Il faudrait des bouées !', 'At the end of the quay sleeps Rosalie, an old tugboat. She needs buoys!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      _,
      _,
      _,
      _,
      '   ___   ',
      '   ___   ',
      '   222   ',
      'OOOO_OOOO'],
    tapis: [[10, 1]] },

  // 3. La bouée utile : elle casse ce que rien d'autre n'atteint
  { nom: 'Livraison par les deux bouts', idee: 'Les piles des côtés ne se touchent que par le haut… ou par le bas, quand le quai amène une bouée dessous : à toi de l\'éclater au bon moment.', couleurs: 5, coups: 24, buts: { crates: true, balloons: true },
    en: 'Delivery at Both Ends', conte: ['Rosalie a perdu ses boulons ? Ils sont dans ces conteneurs, tout au fond.', 'Rosalie lost her bolts? They are in these containers, right at the bottom.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _,
      _,
      _,
      _,
      '22 ___ 22',
      '22 ___ 22',
      '11 ___ 11',
      '11 ___ 11',
      '_O__O__O_'],
    tapis: [[10, 1]] },

  // 4. À l'envers : les ballons montent
  { nom: 'La grue soulève tout', idee: 'Ici tout monte : casse les bonbons au-dessus d\'une bouée pour la hisser jusqu\'au plafond, et ne la gonfle qu\'une fois arrivée.', couleurs: 5, coups: 22, buts: { crates: true }, envers: true,
    en: 'The Crane Lifts Everything', conte: ['Premier essai de grue : Anouk tire le mauvais levier, tout le quai monte.', 'First go on the crane: Anouk pulls the wrong lever and the whole quay goes up.'],
    plan: [
      '333333333',
      '222222222',
      '2_______2',
      _,
      _,
      ' _______ ',
      ' _______ ',
      'O__O_O__O',
      '   ___   ',
      '   ___   ',
      '  _____  '] },

  // 5. Trésors et tapis
  { nom: 'Les trois cales sèches', idee: 'Trois bassins étroits, un seul quai roulant pour les relier : descends un bonbon spécial dans le bassin que tu veux vider.', couleurs: 5, coups: 22, buts: { treasures: true, crates: true },
    plan: [
      ' _______ ',
      _,
      _,
      _,
      _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '11 111 11',
      '11 111 11'],
    fond: [N, N, N, N, N, N, N, N, 'jj.jjj.jj', 'jj.jjj.jj', 'jj.jjj.jj'],
    tresors: [[0, 8, 2, 3], [3, 8, 3, 3], [7, 8, 2, 3]], tapis: [[4, -1]],
    en: 'The Three Dry Docks', conte: ['L\'hélice, le gouvernail et la cloche de Rosalie sont restés en cale sèche.', 'Rosalie\'s propeller, rudder and bell were left behind in dry dock.'] },

  // 6. Le distributeur : la colonne se vide sur le tapis
  { nom: 'Le distributeur de bouées', idee: 'Les bouées des deux tubes sont hors d\'atteinte : fais un vide juste dessous et le quai roulant viendra les chercher une par une.', couleurs: 5, coups: 20, buts: { balloons: true },
    en: 'The Buoy Dispenser', conte: ['Le distributeur du port avale les pièces, mais jamais les coups de pied.', 'The harbour vending machine takes coins, but never kicks.'],
    plan: [
      '  _____  ',
      _,
      _,
      _,
      _,
      'O _____ O',
      'O _____ O',
      'O _____ O',
      'O _____ O',
      'O _____ O',
      _],
    tapis: [[10, 1]] },

  // ——— Le jour : le travail du port ———
  // 7. Difficile : quatre ballons, pas un de plus
  { nom: 'Quatre bouées, pas une de plus', idee: 'La pile est trop épaisse pour tes alignements : laisse descendre les bouées jusqu\'à elle avant de les gonfler, une bouée éclatée en l\'air est perdue.', couleurs: 5, coups: 24, buts: { crates: true },
    en: 'Four Buoys, Not One More', conte: ['La chaudière est sous la pile. Le Baron des quais compte les bouées : quatre !', 'The boiler is under the pile. The Quay Baron counts the buoys: four!'],
    plan: [
      '__O___O__',
      _,
      '__O___O__',
      _,
      _,
      _,
      '_       _',
      '_ 22222 _',
      '_ 22222 _',
      '_ 11111 _',
      '_ 11111 _'] },

  // 8. Repos
  { nom: 'La gamelle des dockers', idee: 'C\'est la pause : forme des L et des T, chaque bonbon explosif réchauffe la gamelle.', couleurs: 5, coups: 18, buts: { special: { w: 6 } },
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      _,
      _,
      _,
      _,
      _,
      _,
      ' _______ ',
      '  _____  '],
    en: 'The Dockers\' Lunchbox', conte: ['Midi pile. Au menu des dockers : ragoût, ragoût, et un peu de ragoût.', 'Noon sharp. On the dockers\' menu: stew, stew, and a little stew.'] },

  // 9. Les fûts
  { nom: 'Les fûts de sirop', idee: 'Chaque coffre est gardé par une seule couleur de flacons : rouge à gauche, jaune au milieu, bleu à droite. À toi de choisir l\'ordre.', couleurs: 5, coups: 19, buts: { vases: true, treasures: true },
    plan: [
      ' _______ ',
      _,
      _,
      _,
      _,
      _,
      _,
      _,
      '_________',
      'aa_ccc_ee',
      'aa_ccc_ee'],
    fond: [N, N, N, N, N, N, N, N, N, 'JJ.jjj.JJ', 'JJ.JJJ.JJ'],
    tresors: [[0, 9, 2, 2], [3, 9, 3, 2], [7, 9, 2, 2]],
    en: 'The Syrup Barrels', conte: ['Pour repeindre Rosalie, Anouk hésite : rouge, jaune ou bleu ? Les trois !', 'What colour for Rosalie: red, yellow or blue? Anouk picks all three!'] },

  // 10. Le grand tableau : la coque du cargo, ses bouées et ses cales
  { nom: 'Le grand cargo', idee: 'Sa coque est bordée de bouées : éclate celles du pont pour ouvrir les cales, et les autres partiront avec elles.', couleurs: 5, coups: 18, buts: { treasures: true, balloons: true },
    en: 'The Great Cargo Ship', conte: ['Le grand cargo accoste, et tout le port retient son souffle. Même les mouettes.', 'The great cargo ship docks, and the whole port holds its breath. Even the gulls.'],
    plan: [
      ' __   __ ',
      ' __   __ ',
      ' __   __ ',
      _,
      _,
      _,
      _,
      _,
      '3O33O33O3',
      ' 3333333 ',
      '  O_O_O  '],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', '.JJJJJJJ.', N],
    tresors: [[1, 8, 3, 2], [5, 8, 3, 2]], tapis: [[4, 1]] },

  // 11. Le chalut
  { nom: 'Le chalut trop plein', idee: 'Un coffre s\'est pris dans le chalut : démaille le filet par les bords, puis fouille le fond de la poche.', couleurs: 5, coups: 21, buts: { cages: true, treasures: true },
    plan: [
      '_       _',
      '__     __',
      _,
      _,
      _,
      _,
      _,
      _,
      _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, N, 'KK.....KK', '.KK...KK.', '.KKKKKKK.', '..KKKKK..', '..KKKKK..', '...KKK...', N],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', N],
    tresors: [[3, 7, 3, 3]], tapis: [[3, 1]],
    en: 'The Overstuffed Trawl', conte: ['Dans le chalut : du plancton, une botte, et la boussole de Rosalie.', 'In the trawl net: some plankton, one boot, and Rosalie\'s compass.'] },

  // 12. La course contre le cacao
  { nom: 'Le cacao sur les quais', idee: 'Le cacao regagne une case dès que tu le laisses tranquille : garde les bouées pour le moment où il s\'étale, un seul éclat en balaie un grand carré.', couleurs: 5, coups: 17, buts: { choco: true, crates: true },
    en: 'Cocoa on the Quays', conte: ['Un sac de cacao a craqué sur le quai roulant. Il a déjà fait trois tours.', 'A sack of cocoa burst on the rolling quay. It has gone round three times.'],
    plan: [
      _,
      _,
      _,
      _,
      _,
      _,
      _,
      'XXXXXXXXX',
      '33O333O33',
      'XXXXXXXXX',
      '3333O3333'],
    tapis: [[8, 1], [10, -1]] },

  // 13. Difficile : la douane
  { nom: 'Les hangars de la douane', idee: 'Les clés tournent sous une dalle de conteneurs : seules les bouées du dessus la percent assez vite, puis il reste les deux hangars à vider.', couleurs: 5, coups: 24, buts: { keys: true, treasures: true },
    en: 'The Customs Sheds', conte: ['La douane a mis les voiles de Rosalie sous clé, et perdu les clés.', 'Customs locked up Rosalie\'s sails, then lost the keys.'],
    plan: [
      ' _______ ',
      _,
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      _,
      _,
      '_O_____O_',
      '333333333',
      '333333333',
      'K_K_K_K_K'],
    fond: [N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, N],
    tresors: [[0, 2, 3, 3], [6, 2, 3, 3]], tapis: [[10, 1]] },

  // ——— Le soir : on gonfle tout ———
  // 14. Repos
  { nom: 'L\'ancre du musée', idee: 'Une belle ancre toute simple : remplis ses bras larges, les cascades font le reste.', couleurs: 5, coups: 20, buts: { collect: { 2: 45, 4: 45 } },
    plan: [
      '   ___   ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      ' _______ ',
      '   ___   ',
      '_  ___  _',
      '__ ___ __',
      _,
      ' _______ ',
      '   ___   '],
    en: 'The Museum Anchor', conte: ['Le musée prête sa plus belle ancre, à condition qu\'on la rende propre.', 'The museum lends its finest anchor, as long as it comes back clean.'] },

  // 15. Cargaison fragile
  { nom: 'Haut, bas, fragile', idee: 'On a rangé les œufs tout en dessous ! Perce les conteneurs, puis lance les bonbons spéciaux des œufs sur les deux coffres.', couleurs: 5, coups: 20, buts: { eggs: true, treasures: true },
    plan: [
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _,
      _,
      _,
      _,
      _,
      '333_3_333',
      '333_3_333',
      'FFFFFFFFF'],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'],
    tresors: [[0, 7, 3, 4], [6, 7, 3, 4]], tapis: [[9, 1], [10, -1]],
    en: 'This Way Up, Fragile', conte: ['« Fragile » était écrit dessus. Dessous, plutôt. Enfin, quelque part.', 'It said "fragile" on top. Or underneath. Well, somewhere.'] },

  // 16. Le géant vivant : frapper quand il passe
  { nom: 'Les conteneurs somnambules', idee: 'Ils laissent des traces de gelée en marchant, même sous leurs pieds : nettoie derrière eux, et garde les bouées pour l\'instant où ils passent.', couleurs: 5, coups: 20, buts: { giants: true, jelly: true },
    en: 'The Sleepwalking Containers', conte: ['Ces conteneurs se promènent la nuit. Personne n\'ose les réveiller, sauf Anouk.', 'These containers go for walks at night. No one dares wake them, except Anouk.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '   ___   ',
      '   ___   ',
      _,
      _,
      _,
      _,
      _,
      _,
      'OO_OO_OO_'],
    fond: [N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, N],
    geants: [[0, 4, 4, 2, 8, 'marche'], [5, 7, 4, 2, 8, 'marche']], tapis: [[10, -1]] },

  // 17. Super difficile
  { nom: 'Le sous-marin secret', idee: 'Tout remonte vers la surface : hisse les bouées de chaque côté du sous-marin pour percer le plafond des clés, puis vide ses deux soutes.', couleurs: 5, coups: 20, buts: { keys: true, treasures: true }, envers: true,
    en: 'The Secret Submarine', conte: ['Sous Rosalie, un sous-marin ! Son capitaine cherchait la sortie depuis 1962.', 'Under Rosalie, a submarine! Its captain has been looking for the exit since 1962.'],
    plan: [
      '3K33K33K3',
      '333333333',
      _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      _,
      'O___O___O',
      ' _______ ',
      '  _____  ',
      '   ___   '],
    fond: [N, N, N, '..JJ.JJ..', '..JJ.JJ..', '..JJ.JJ..', N, N, N, N, N],
    tresors: [[2, 3, 2, 3], [5, 3, 2, 3]] },

  // 18. Repos
  { nom: 'Les cornes de brume', idee: 'Le brouillard tombe, les bateaux se répondent : un rayé pour un coup long, un explosif pour un coup bref.', couleurs: 5, coups: 18, buts: { special: { r: 7, w: 4 } },
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      _,
      _,
      _,
      _,
      ' _______ ',
      '  _____  '],
    en: 'The Foghorns', conte: ['Dans le brouillard, les bateaux se disent bonsoir. Rosalie tousse, puis répond.', 'In the fog, the boats say good evening. Rosalie coughs, then answers.'] },

  // 19. Pétards et ballons : le souffle éteint les fusées
  { nom: 'Les fusées de détresse', idee: 'Le souffle d\'une bouée éteint les fusées voisines : garde-les pour les côtés, où les alignements sont rares.', couleurs: 5, coups: 18, buts: { timers: true, balloons: true }, meche: 14,
    en: 'The Distress Flares', conte: ['Trop de bouées ! Rosalie quitte l\'eau, puis le quai. Anouk tire les fusées.', 'Too many buoys! Rosalie leaves the water, then the quay. Anouk fires the flares.'],
    plan: [
      _,
      _,
      '__     __',
      '__     __',
      _,
      _,
      _,
      '__     __',
      '__     __',
      '__2___2__',
      'O_O_O_O_O'],
    sur: ['t.......t', N, '.t.....t.', 't.......t', N, N, N, 't.......t', '.t.....t.', N, N],
    tapis: [[10, 1]] },

  // 20. Gardien
  { nom: 'Le Baron des quais', idee: 'Chaque bouée qui éclate blesse le Baron autant qu\'un bonbon spécial : fais-les éclater en chaîne, elles sont faites pour ça.', couleurs: 5, coups: 18, buts: { boss: 24, balloons: true },
    en: 'The Quay Baron', conte: ['« Mon port ne vole pas ! » crie le Baron, accroché à Rosalie, à dix mètres du sol.', '"My port does not fly!" yells the Baron, clinging to Rosalie ten metres up.'],
    plan: [
      '_  _ _  _',
      '__ ___ __',
      _,
      _,
      _,
      _,
      _,
      '33_____33',
      '33_____33',
      '333___333',
      'O3O3_3O3O'],
    tapis: [[10, -1]] },
];
