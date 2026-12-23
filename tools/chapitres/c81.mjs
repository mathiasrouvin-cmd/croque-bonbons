// Chapitre 81 « Glacier Anis » (1601 à 1620) : la note du siècle.
// Le Vieux Glacier est musicien, mais très lent : il joue une seule note tous les cent ans. Ce matin, à la station, l'aiguille du sismographe a tremblé :
// il prend son souffle, ce sera pour ce soir ! Ottilie la glaciologue, son apprenti Nils et la chienne Cachou ont une journée pour lui bâtir un orchestre,
// car une note toute seule, même très belle, c'est un peu triste. Le matin à la station : l'alerte, le glaçon, les carottes, la motoneige (1-4) ;
// la descente dans le bleu (5), les chiens (6), le pont de neige (7), la pause au poêle (8), les partitions au vent (9), les orgues de glace (10) ;
// l'après-midi, on s'installe : contrebasse, xylophone, panne de courant (11-13), biscuits (14), patinoire et parking (15-16), la grotte (17) ;
// le soir : le triangle (18), les gradins (19), et la note (20). Elle a duré jusqu'au matin. Prochain concert dans cent ans, Nils a déjà réservé.
// Géants = blocs de glace, machines, chiens et instruments ; pétards = bulles d'air de dix mille ans qui pétillent, et lampions du soir.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Le matin, à la station ---
  { nom: 'La station sur pilotis', idee: 'L\'aiguille du sismographe a sursauté : le glacier prend son souffle ! Dégèle les deux pieds de la station, et la cabine par-dessous.', couleurs: 5, coups: 17, buts: { giants: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _, _, _, _],
    geants: [[2, 3, 5, 3, 15], [2, 6, 1, 3, 10], [6, 6, 1, 3, 10]] },

  { nom: 'Un glaçon qui pétille', idee: 'Dans ton verre, le glaçon libère des bulles vieilles de dix mille ans : attrape-les avant qu\'elles n\'éclatent, celles du bord d\'abord.', couleurs: 5, coups: 17, meche: 9, buts: { timers: true, collect: { 4: 76 } },
    plan: [
      '__     __',
      '__     __',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  '],
    sur: [N, N, 't.......t', N, '..t...t..', N, '....t....', N, '..t...t..', N, N] },

  { nom: 'Les carottes dans leurs gouttières', idee: 'Trois carottes de glace, une par époque : la plus longue est la plus vieille. Polis-les en gardant un œil sur les bulles.', couleurs: 5, coups: 18, meche: 9, buts: { jelly: true, timers: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '  _____  ',
      _,
      '_  ___  _',
      _],
    fond: [N, N, N, N, N, N, '..JJJJJ..', N, '.JJJJJJJ.', N, 'JJJJJJJJJ'],
    sur: [N, N, 't.......t', N, 't.......t', N, '...t.t...', N, N, N, N] },

  { nom: 'La motoneige tousse', idee: 'Teuf… teuf… plus rien ! Dégage la congère sous ses patins, ou chauffe d\'abord le moteur pour t\'ouvrir la place.', couleurs: 5, coups: 25, buts: { giants: true, crates: true },
    plan: [
      '         ',
      '  _______',
      _, _, _, _, _, _,
      '_________',
      '222222222',
      '_2333332_'],
    geants: [[3, 3, 2, 2, 9], [1, 5, 7, 2, 15]] },

  // --- La descente et les chiens ---
  { nom: 'Le bleu tout au fond', idee: 'Plus on descend dans la crevasse, plus la glace est bleue : seul le bleu ouvre le fond, alors élargis les parois pour l\'y amener.', couleurs: 5, coups: 24, buts: { vases: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '2_______2',
      '2_______2',
      '2_______2',
      '2_______2',
      '222eee222',
      '322eee223',
      '222eee222'] },

  { nom: 'Cinq chiens dans la neige', idee: 'Ils dorment roulés en boule sous leur couverture blanche. Cachou est au milieu : réveille-la en dernier, elle réveillera tout le monde !', couleurs: 5, coups: 21, buts: { giants: true, jelly: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, '.jj...jj.', '.jj...jj.', N, '...JJJ...', '...JJJ...', N, '.jj...jj.', '.jj...jj.', N, N],
    geants: [[1, 1, 2, 2, 11], [6, 1, 2, 2, 11], [3, 4, 3, 2, 12], [1, 7, 2, 2, 11], [6, 7, 2, 2, 11]] },

  // 7. DIFFICILE
  { nom: 'Le pont de neige', idee: 'Un seul pont entre les deux rives, et un gros bloc posé dessus. Dégage une rive à fond, ou le pont pour jouer des deux côtés ?', couleurs: 5, coups: 26, meche: 13, buts: { giants: true, crates: true, timers: true },
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      _, _, _, _,
      '____ ____',
      '____ ____',
      '2222 2222',
      '2222 2222'],
    sur: [N, 't.......t', N, N, N, N, N, 't.......t', N, N, N],
    geants: [[3, 3, 3, 3, 15]] },

  // 8. REPOS
  { nom: 'Le poêle ronfle en do', idee: 'Nils colle l\'oreille au tuyau : c\'est un do, il est engagé ! Du rouge et du jaune pour le garder bien au chaud.', couleurs: 5, coups: 20, buts: { collect: { 0: 74, 2: 74 } },
    plan: [
      ' ____    ',
      ' ____    ',
      '   __    ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      ' __   __ '] },

  { nom: 'Les partitions s\'envolent', idee: 'Un coup de vent, et toute la musique monte au plafond ! Rattrape les feuilles volantes, et décoince celles d\'en haut en cassant la glace.', couleurs: 5, coups: 23, envers: true, buts: { flies: true, crates: true },
    plan: [
      '333333333',
      '_2222222_',
      '___222___',
      _, _, _, _, _,
      '____ ____',
      '___   ___',
      '__     __'],
    sur: [N, N, N, 'b.b...b.b', '...b.b...', '.b.....b.', '...b.b...', 'b.......b', N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Les orgues de glace', idee: 'Cinq tuyaux bâtis par le vent, et un clavier couvert de givre. Le grand du milieu est coincé entre ses voisins : libère-les avant lui.', couleurs: 5, coups: 26, meche: 11, buts: { giants: true, jelly: true, timers: true },
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _],
    sur: [N, '..t...t..', N, N, N, '.t.....t.', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ'],
    geants: [[0, 5, 1, 4, 8], [3, 4, 1, 5, 9], [4, 2, 1, 7, 10], [5, 4, 1, 5, 9], [8, 5, 1, 4, 8]] },

  // --- L'après-midi, on s'installe ---
  { nom: 'La contrebasse craint le froid', idee: 'Elle est restée enfermée dans son étui, et les clés ont gelé dans les coins : ouvre l\'étui, puis réchauffe-la du manche aux hanches.', couleurs: 5, coups: 18, buts: { keys: true, jelly: true },
    plan: [
      '____G____',
      '____G____',
      '___GGG___',
      '___GGG___',
      '____G____',
      '___GGG___',
      '__GGGGG__',
      '__GGGGG__',
      _,
      '333___333',
      'K33___33K'],
    fond: ['....J....', '....J....', '...JJJ...', '...JJJ...', '....J....', '...JJJ...', '..JJJJJ..', '..JJJJJ..', N, N, N] },

  { nom: 'Le xylophone de glace', idee: 'Quatre lames, de la plus grave à la plus aiguë : joue entre deux lames, et un seul alignement les fait sonner toutes les deux.', couleurs: 5, coups: 22, meche: 11, buts: { giants: true, timers: true },
    plan: [
      _, _, _, _, _, _, _, _, _, _,
      '  _____  '],
    sur: ['t.......t', N, N, N, 't.......t', N, N, '.t.....t.', N, N, N],
    geants: [[0, 1, 9, 1, 15], [1, 3, 7, 1, 15], [2, 5, 5, 1, 15], [3, 7, 3, 1, 14]] },

  // 13. DIFFICILE
  { nom: 'La génératrice a le trac', idee: 'Plus de courant à deux heures du concert ! Sauve les lampes, dégèle le gros câble au sol, et secoue la génératrice par le côté libre.', couleurs: 5, coups: 24, meche: 12, buts: { giants: true, cages: true, timers: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _, _, _, _],
    sur: [N, '.t.....t.', N, 't.......t', N, N, N, N, 'kkkkkkkkk', 'K.KKKKK.K', 'KKKKKKKKK'],
    geants: [[3, 4, 3, 3, 15]] },

  // 14. REPOS
  { nom: 'Huit branches d\'anis', idee: 'Une étoile d\'anis dans chaque biscuit, et le chien n\'en aura qu\'un. Enfin, deux : du jaune pour la pâte, du rose pour le glaçage.', couleurs: 5, coups: 17, buts: { collect: { 1: 74, 2: 74 } },
    plan: [
      '   ___   ',
      '__ ___ __',
      _,
      ' _______ ',
      _, _, _,
      ' _______ ',
      _,
      '__ ___ __',
      '   ___   '] },

  { nom: 'On arrose la scène', idee: 'L\'eau gèle dès qu\'elle s\'étale : pousse-la jusqu\'aux bords, et bouge les deux enceintes, il en faut aussi dessous.', couleurs: 5, coups: 17, buts: { jam: 82, giants: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'],
    geants: [[0, 3, 3, 3, 15], [6, 3, 3, 3, 15]] },

  { nom: 'Qui a garé ça comme ça ?', idee: 'Cinq motoneiges garées n\'importe comment, et tous les phares clignotent : quel engin libère le plus de place si tu le bouges en premier ?', couleurs: 5, coups: 24, meche: 13, buts: { giants: true, timers: true },
    plan: [
      _, _, _, _, _, _, _, _, _, _,
      V],
    sur: ['t.......t', N, N, '...t.....', N, N, '.....t...', N, N, 't.......t', N],
    geants: [[1, 1, 3, 1, 9], [6, 1, 1, 3, 9], [3, 4, 3, 2, 13], [2, 6, 1, 3, 9], [5, 8, 3, 1, 9]] },

  // 17. SUPER DIFFICILE
  { nom: 'La grotte qui résonne', idee: 'La meilleure salle du monde est sous la glace ! Sauve les bulles, écarte un pilier, puis perce le sol doré : deux cymbales y dorment.', couleurs: 5, coups: 26, meche: 12, buts: { timers: true, giants: true, crates: true, treasures: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _,
      '__33333__',
      '__33333__',
      '__33333__'],
    sur: [N, '..t...t..', N, N, '...t.t...', N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'],
    geants: [[0, 3, 2, 5, 15], [7, 3, 2, 5, 15]],
    tresors: [[2, 8, 2, 2], [5, 9, 2, 2]] },

  // 18. REPOS
  { nom: 'Ting ! fait le triangle', idee: 'Une seule note à jouer dans tout le concert, et Nils la répète depuis midi : des rayés bien nets, et du jaune qui brille.', couleurs: 5, coups: 22, buts: { special: { r: 4 }, collect: { 2: 40 } },
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  __ __  ',
      ' ___ ___ ',
      ' __   __ ',
      '___   ___',
      _, _, _] },

  { nom: 'Des gradins taillés dans la neige', idee: 'Les spectateurs s\'emmitouflent, les lampions s\'allument : ouvre les gradins marche par marche, sans laisser s\'éteindre l\'allée.', couleurs: 5, coups: 19, meche: 10, buts: { eggs: true, crates: true, timers: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '3_______3',
      'F3_____3F',
      '3F3___3F3',
      'F3F3_3F3F'],
    sur: [N, N, 't.......t', N, '..t...t..', N, '...t.t...', N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Le Vieux Glacier joue sa note', idee: 'Chut… il inspire. Dégage ses deux longs tuyaux, garde les lampions allumés, et accompagne-le de tes plus beaux bonbons spéciaux !', couleurs: 5, coups: 20, meche: 11, buts: { boss: 24, giants: true, timers: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _, _, _, _,
      '__     __'],
    sur: [N, '...t.t...', N, N, 't.......t', N, N, '...t.t...', N, N, N],
    geants: [[1, 2, 1, 7, 15], [7, 2, 1, 7, 15]] },
];
