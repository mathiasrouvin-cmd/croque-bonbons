// Chapitre 98 « Soleil de Miel » (1941 à 1960) : le mardi que personne ne regarderait.
// Les jours ne tombent pas du ciel : on les cuisine la veille, à la surface tiède du soleil, avec du miel et des lueurs de toutes les couleurs.
// Aubin, commis aux rayons, n'a jamais fait qu'éplucher des lundis. Ce soir, la cheffe Zénith lui confie enfin un jour entier : « Un mardi. Tu ne peux pas le rater, personne ne le regarde. »
// Vexé, il décide d'en faire le plus beau mardi du monde. Il suit d'abord la recette : la pâte au miel, les lueurs, le tamis, le matin (1-4), les taches solaires sur le tablier, le thermostat, la crème solaire (5-7),
// une pincée de midi, un nuage, la répétition du lever (8-10). Puis il en rajoute : l'éclipse prévue pour jeudi, trop d'ombres, un midi bien trop cuit, une récré plus longue, le goûter, une boucle de flamme (11-16).
// Au four, tout se coince (17). Zénith goûte, et ne dit rien (18). Alors Aubin range ce qui est en trop (19), et il reste… un mardi, tout simple, tout doré. Même la Nuit, qui part toujours avant, voudrait rester le voir (20).
// Confiture = le miel de la pâte à jour ; caméléons = les lueurs, qui hésitent entre deux teintes ; chocolat = ce qui tache ou qui brûle ; géants = boutons, nuages, lune et midis.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export default [
  // --- La recette, à la lettre ---
  { nom: 'Il reste un mardi à faire', idee: 'Première étape, la pâte à jour : le miel dort au fond du saladier, fais-le remonter jusqu\'aux deux bords.', couleurs: 5, coups: 15, buts: { jam: 66 },
    plan: [
      '         ',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  '],
    fond: [N, N, N, N, N, N, N, N, N, '...ccc...', N] },

  { nom: 'Rose, ou plutôt doré ?', idee: 'Les lueurs du matin n\'arrivent jamais à choisir leur teinte : regarde leur pastille, et attends qu\'elles soient de la couleur qu\'il te faut.', couleurs: 5, coups: 18, buts: { collect: { 1: 70, 2: 70 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '_  ___  _',
      '    _    '],
    sur: [N, '..m...m..', N, 'm...m...m', N, '..m...m..', N, 'm...m...m', N, N, N] },

  { nom: 'Le miel passe au tamis', idee: 'Un mardi sans grumeaux, ça se filtre ! Les mailles du tamis sont fermées : ouvres-en une bien placée, et le miel coulera par là.', couleurs: 5, coups: 18, buts: { jam: 79, cages: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _,
      ' _______ ',
      '         '],
    sur: [N, N, N, N, 'KKKKKKKKK', N, 'KKKKKKKKK', N, N, N, N],
    fond: [N, '....c....', N, N, N, N, N, N, N, N, N] },

  { nom: 'Le matin, marche après marche', idee: 'Sept heures, huit heures, neuf heures… le matin est un escalier : attaque-le par le bas, où il est mince, ou par le haut, où tout s\'écroule ?', couleurs: 5, coups: 23, buts: { crates: true, collect: { 2: 60 } },
    plan: [
      '      ___',
      '    _____',
      '  _______',
      _, _, _,
      '________2',
      '______222',
      '____22233',
      '__2223322',
      '222332222'],
    sur: [N, N, N, '.m..m..m.', N, '..m..m...', N, N, N, N, N] },

  { nom: 'Des taches sur le tablier', idee: 'Zut, des taches solaires, et elles s\'agrandissent ! Frotte-les une par une avant de faire descendre le miel jusqu\'à l\'ourlet.', couleurs: 5, coups: 18, buts: { choco: true, jam: 77 },
    plan: [
      '  _   _  ',
      '  _____  ',
      '  _____  ',
      _, _, _, _, _,
      '33_____33',
      'XX_333_XX',
      'XX_XXX_XX'],
    fond: [N, '...ccc...', N, N, N, N, N, N, N, N, N] },

  { nom: 'De tiède à presque tiède', idee: 'Le thermostat a deux gros boutons et le miel monte dans le tube : tourne les boutons pour chauffer aussi les côtés.', couleurs: 5, coups: 23, buts: { jam: 78, giants: true, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      _, _, _, _, _, _,
      '33_____33',
      '33_____33',
      '333___333'],
    sur: [N, N, N, 'm...m...m', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'],
    geants: [[0, 4, 3, 3, 15], [6, 4, 3, 3, 15]], tapis: [[3, 1]] },

  // 7. DIFFICILE
  { nom: 'Indice cinquante, trois tubes', idee: 'Même au soleil on met de la crème solaire, et deux couches ! Les trois tubes sont bouchés en bas : ouvre un bouchon pour faire descendre les bonbons, ou vide la crème par en haut ?', couleurs: 5, coups: 25, buts: { jelly: true, crates: true },
    plan: [
      '         ',
      _, _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '11 111 11',
      '22 222 22'],
    fond: [N, N, N, N, N, 'JJ.JJJ.JJ', 'jj.jjj.jj', 'jj.jjj.jj', N, N, N] },

  // 8. REPOS
  { nom: 'Et une pincée de midi', idee: 'Midi, c\'est ce qui pique un peu : du jaune à pleines mains, et des L et des T pour les étincelles.', couleurs: 5, coups: 16, buts: { collect: { 2: 70 }, special: { w: 5 } },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, '..m...m..', N, 'm.......m', N, '..m...m..', N, N, N] },

  { nom: 'Un nuage en trois morceaux', idee: 'Pour la sieste, il faut un peu de gris : essore les trois nuages en zigzag, puis essuie la pluie qu\'ils cachaient.', couleurs: 5, coups: 22, buts: { giants: true, jelly: true },
    plan: [
      '         ',
      _, _, _, _, _, _, _, _, _, _],
    fond: [N, N, 'jjjj.....', 'jjjj.....', N, '.....jjjj', '.....jjjj', N, 'jjjj.....', 'jjjj.....', N],
    geants: [[0, 2, 4, 2, 15], [5, 5, 4, 2, 15], [0, 8, 4, 2, 15]] },

  // 10. LE GRAND TABLEAU
  { nom: 'Répétition générale du lever', idee: 'Il sort de l\'horizon, tout rond, tout doré, et ses rayons montent jusqu\'en haut : polis les rayons d\'abord, ou perce sa croûte et garde du jaune pour le cœur ?', couleurs: 5, coups: 25, buts: { jelly: true, vases: true, crates: true },
    plan: [
      _, _, _, _, _, _, _,
      '__33333__',
      '_33ccc33_',
      '33ccccc33',
      '33ccccc33'],
    sur: [N, N, '..m...m..', N, 'm.......m', N, N, N, N, N, N],
    fond: [
      'j...J...j',
      'jj..J..jj',
      '.j..J..j.',
      '.jj.J.jj.',
      '..j.J.j..',
      '....J....',
      'jj.....jj',
      '.jj...jj.',
      N, N, N] },

  // --- Aubin en rajoute ---
  { nom: 'L\'éclipse était pour jeudi', idee: 'Tant pis, Aubin la prend quand même ! La lune se gare sur la moitié du jour : fais le tour avec le miel, pousse-la pour dorer sa place, et casse les caisses du livreur.', couleurs: 5, coups: 22, buts: { jam: 76, giants: true, crates: true },
    plan: [
      '         ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '3_______3',
      '33_____33'],
    sur: [N, N, '.m.m.....', N, '.m.......', N, 'm..m.....', N, N, N, N],
    fond: [N, N, N, N, N, 'c........', 'c........', N, N, N, N],
    geants: [[4, 3, 5, 5, 15]] },

  { nom: 'Une ombre pour chaque chat', idee: 'Les ombres se découpent d\'avance : un grand peuplier au milieu, un chat à gauche, un banc à droite. Devine leur forme sous la gelée et ne gratte que là.', couleurs: 5, coups: 23, buts: { treasures: true },
    plan: [
      '         ',
      '   ___   ',
      _, _, _, _, _, _,
      '22_______',
      '22____222',
      '22____222'],
    sur: [N, N, 'm.......m', N, N, N, N, N, N, N, N],
    fond: [N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', 'jjjJJJjjj', 'jjjJJJjjj', 'JJjjjjjjj', 'JJjjjjJJJ', 'JJjjjjJJJ'],
    tresors: [[4, 3, 1, 5], [0, 8, 2, 3], [6, 9, 3, 2]] },

  // 13. DIFFICILE
  { nom: 'Midi attache à la casserole', idee: 'Trop cuit, il brûle et le noir remonte ! Racle vite le fond : les deux clés du garde-manger sont dessous, et ses étagères attendent un coup de chiffon.', couleurs: 5, coups: 18, buts: { choco: true, keys: true, jelly: true },
    plan: [
      '  _____  ',
      _, _,
      'GG_____GG',
      'GG_____GG',
      'GG_____GG',
      'GG_____GG',
      '3_______3',
      '33X___X33',
      '333XXX333',
      'K3333333K'],
    fond: [N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N, N] },

  // 14. REPOS
  { nom: 'La récré dure dix minutes de plus', idee: 'Personne ne s\'en plaindra : une marelle au soleil, des carrés de quatre pour les hélices, et du vert pour la cour.', couleurs: 5, coups: 17, buts: { special: { f: 8 }, collect: { 3: 62 } },
    plan: [
      '  _____  ',
      '  _____  ',
      _, _,
      '  _____  ',
      '  _____  ',
      _, _,
      '  _____  ',
      '  _____  ',
      '  _____  '],
    sur: [N, N, 'm.......m', N, '...m.m...', N, 'm.......m', N, '...m.m...', N, N] },

  { nom: 'Les cerises de quatre heures', idee: 'Le goûter descend du ciel, mais il n\'y a que deux sorties : laisse le tapis pousser chaque cerise au-dessus de la bonne file, ou casse le comptoir.', couleurs: 5, coups: 22, cerises: 5, buts: { cherries: 5, crates: true },
    plan: [
      '         ',
      _, _, _, _, _, _, _,
      '333_3_333',
      '333_3_333',
      '333_3_333'],
    sur: [N, N, '.m..m..m.', N, N, '..m...m..', N, N, N, N, N],
    tapis: [[4, 1], [7, -1]] },

  { nom: 'La flamme fait une boucle', idee: 'Une grande arche de feu saute d\'un bord à l\'autre du soleil : pousse le miel d\'un pied jusqu\'au second, en ouvrant le passage tout en haut.', couleurs: 5, coups: 24, envers: true, buts: { jam: 64, cages: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___'],
    sur: [N, '...KKK...', '...KKK...', N, N, 'm.......m', N, 'm.......m', N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'ccc......', N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Deux midis et pas de soir', idee: 'Les deux midis se bousculent dans le four et le soir est enfermé derrière : creuse au centre pour les clés, elles libèrent les côtés, puis étale le miel partout.', couleurs: 5, coups: 19, buts: { giants: true, keys: true, jam: 86 },
    plan: [
      '  _____  ',
      _, _, _, _, _, _, _,
      '333___333',
      'GGG333GGG',
      'GGGKKKGGG'],
    sur: [N, 'm.......m', N, N, N, N, N, N, N, N, N],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N],
    geants: [[0, 3, 3, 3, 15], [6, 3, 3, 3, 15]] },

  // --- Rien que du mardi ---
  // 18. REPOS
  { nom: 'Zénith goûte et ne dit rien', idee: 'La cuillère de la cheffe est immense, et son silence aussi… Du rouge et du jaune, bien doucement, en attendant le verdict.', couleurs: 5, coups: 17, buts: { collect: { 0: 72, 2: 72 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '   ___   '],
    sur: [N, N, '.m..m..m.', N, 'm..m.m..m', N, '..m...m..', N, N, N, N] },

  { nom: 'On garde l\'éclipse pour jeudi', idee: '« Il y a trop de tout, et plus assez de mardi. » Range le rose d\'un côté, le bleu de l\'autre : une lueur qui change de teinte au bon moment ouvre les bocaux.', couleurs: 5, coups: 20, buts: { vases: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _,
      '333___333',
      'bb3___3dd',
      'bb33_33dd',
      'bb33_33dd'],
    sur: [N, N, '.m..m..m.', N, 'm..m.m..m', N, '.m..m..m.', N, N, N, N] },

  // 20. GARDIEN
  { nom: 'La Nuit voudrait voir le jour', idee: 'Elle part toujours juste avant, alors elle a mis le pied dans la porte ! Chatouille-la à coups de bonbons spéciaux et fais passer le miel : Aubin lui a gardé une part de mardi à emporter.', couleurs: 5, coups: 18, buts: { boss: 24, jam: 75 },
    plan: [
      '_____ ___',
      '_____ ___',
      '_____ ___',
      '_____ ___',
      '_____ ___',
      '_____ ___',
      _, _, _,
      '3_______3',
      '33_____33'],
    sur: [N, '.m.m...m.', N, N, '.m.m...m.', N, N, 'm.......m', N, N, N],
    fond: [N, 'c........', 'c........', N, N, N, N, N, N, N, N] },
];
