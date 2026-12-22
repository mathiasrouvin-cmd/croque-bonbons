// Chapitre 51 « Toundra Eucalyptus » (1001 à 1020) : la première fleur.
// Le grand dégel commence et les abeilles se sont levées bien trop tôt : pas une fleur dans toute la toundra ! Naya, la petite éleveuse de rennes,
// part leur en trouver une avec son traîneau (1-6), passe la rivière en crue (7) et fait halte chez les siens (8-9). La seule fleur du pays, elle la découvre
// au bout de la trompe d'un mammouth pris dans la glace depuis dix mille ans (10). Il fond, se réveille… et il a attrapé un gros rhume : chaque
// « atchoum ! » regèle tout (11). On cherche le remède, l'eucalyptus (12-14), les abeilles et les oies montrent le chemin (15-16), le dernier rameau
// dort dans le glacier (17). Alors la toundra fleurit (18), le miel coule (19), et il ne reste qu'à le faire boire au Mammouth enrhumé (20).
// Prisons = le givre et la glace ; abeilles = l'essaim affamé ; géants = rennes et mammouth ; chocolat = la tourbe ; flacons = l'eucalyptus.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Le grand dégel ---
  { nom: 'Le dernier flocon', idee: 'Le tout dernier flocon de l\'hiver s\'est posé au milieu de la toundra : casse son cœur, et ses six branches tomberont vers toi.', couleurs: 5, coups: 16, buts: { cages: true },
    plan: [V, _, _, _, _, _, _, _, _, _, V],
    sur: [N, '....K....', '.k..k..k.', '..k.k.k..', '...kKk...', '.KKKKKKK.', '...kKk...', '..k.k.k..', '.k..k..k.', '....k....', N] },

  { nom: 'Des abeilles trop matinales', idee: 'Tout l\'essaim se serre sous le toit de la yourte pour avoir chaud : prends-en plusieurs d\'un coup avant qu\'elles s\'éparpillent.', couleurs: 5, coups: 18, buts: { flies: true, collect: { 1: 66 } },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' __   __ ',
      ' __   __ '],
    sur: [N, '...b.b...', '..b.b.b..', '.b.b.b.b.', '..b...b..', N, N, N, N, N, N] },

  { nom: 'Le traîneau sans neige', idee: 'Plus de neige, plus de glisse ! Décharge les sacs du traîneau par l\'avant ou par l\'arrière, et profite des abeilles venues les renifler.', couleurs: 5, coups: 24, buts: { crates: true, flies: true },
    plan: [
      '         ',
      '   ____  ',
      '  ______ ',
      _, _, _, _,
      '___222___',
      '_2222222_',
      '_2222222_',
      '222222222'],
    sur: [N, '...b..b..', N, 'b...b...b', N, '.b..b..b.', 'b.......b', N, N, N, N] },

  { nom: 'La source fume', idee: 'La vapeur emporte tout vers le haut, où pendent de gros glaçons : fais-les fondre par la pointe, la source réchauffera le reste.', couleurs: 5, coups: 26, envers: true, buts: { cages: true, jelly: true },
    plan: [
      _, _, _, _, _, _,
      '___   ___',
      '__     __',
      '__     __',
      '___   ___',
      ' _______ '],
    sur: ['KKKKKKKKK', 'KK..K..KK', '.K..K..K.', N, N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, '..jjjjj..', '.Jj...jJ.', '.j.....j.', '.j.....j.', '.JJ...JJ.', '..jjjjj..'] },

  { nom: 'Un renne dans la gadoue', idee: 'Le gros Tuktu s\'est enlisé dans la tourbe, qui gagne du terrain : bois-en un peu à chaque coup, et pousse-lui les fesses entre deux.', couleurs: 5, coups: 21, buts: { choco: true, giants: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      'XX_____XX',
      'XXX___XXX',
      'XXXX_XXXX'],
    geants: [[3, 4, 3, 5, 15]] },

  { nom: 'Les saules nains givrés', idee: 'Entre les buissons givrés, trois allées où l\'essaim tourne en rond : une allée bien dégagée laisse filer les abeilles chez la voisine.', couleurs: 5, coups: 19, buts: { flies: true, cages: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      '         '],
    sur: [N, 'b..b.b..b', N, 'b.K.b.K.b', '..K...K..', 'b.K.b.K.b', '.KKK.KKK.', '.KKKbKKK.', '.KKK.KKK.', N, N] },

  // 7. DIFFICILE
  { nom: 'L\'embâcle', idee: 'Les glaces en dérive ont bouché la rivière entre ses deux berges : perce un seul passage, puis rince la gelée retenue en aval.', couleurs: 5, coups: 21, buts: { cages: true, jelly: true },
    plan: [
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _,
      _],
    sur: [N, N, N, N, '.KKKKKKK.', '..KKKKK..', '..KKKKK..', '..KKKKK..', N, N, N],
    fond: [N, N, N, N, N, N, N, N, '.JJJJJJJ.', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 8. REPOS
  { nom: 'Le soleil de minuit', idee: 'Il se pose sur l\'horizon et ne se couche pas : prends ton temps, cueille ses rayons jaunes et leurs reflets rouges.', couleurs: 5, coups: 21, buts: { collect: { 0: 63, 2: 63 } },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      V,
      ' _______ ',
      '  _____  ',
      '   ___   '] },

  { nom: 'Deux yourtes, une marmite', idee: 'À gauche les abeilles se sont invitées, à droite le givre est entré : la marmite du milieu relie les deux yourtes, joue-la pour les deux.', couleurs: 5, coups: 25, buts: { flies: true, cages: true },
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _, _, _,
      '____ ____',
      '____ ____',
      V],
    sur: [N, 'b..b.....', '.bb...KKK', 'b..b..KKK', '......KKK', '......KKK', '......KKK', '......KKK', N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Dix mille ans de sieste', idee: 'Un mammouth entier dans la glace, et une fleur au bout de sa trompe ! Libère son gros dos, puis descends la trompe jusqu\'au trésor.', couleurs: 5, coups: 27, buts: { cages: true, treasures: true },
    plan: [
      '  ___    ',
      ' ______  ',
      ' ________',
      _,
      _,
      _,
      '__ ______',
      '__ ______',
      '__ __ __ ',
      '__ __ __ ',
      '__ __ __ '],
    sur: [N, N, '.....kkk.', '....KKKKK', '....KKKKK', '....kkkkk', '....kkkkk', N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, 'jj.......', 'JJ.......'],
    tresors: [[0, 9, 2, 2]] },

  // --- Le mammouth a un rhume ---
  { nom: 'Atchoum !', idee: 'Le mammouth éternue et deux courants d\'air emportent l\'essaim : attends les abeilles là où le vent les pousse, puis réchauffe sa grosse tête entre les congères.', couleurs: 5, coups: 24, buts: { giants: true, flies: true, crates: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _,
      '22_____22',
      '22_____22',
      '33_____33',
      '222___222'],
    sur: [N, 'b.b...b.b', 'b.b...b.b', N, 'b.b...b.b', 'b.......b', N, N, N, N, N],
    geants: [[2, 6, 5, 4, 15]], tapis: [[2, 1], [4, -1]] },

  { nom: 'Tisane d\'eucalyptus', idee: 'Naya cherche le remède au fond de la grande marmite : le vert et le bleu infusent sous une croûte d\'écorce, ouvre le côté dont tu as la couleur.', couleurs: 5, coups: 23, buts: { vases: true, crates: true },
    plan: [
      '__     __',
      _, _, _, _, _,
      ' _______ ',
      ' 333_333 ',
      ' 333_333 ',
      ' ddd3eee ',
      '  dd3ee  '] },

  // 13. DIFFICILE
  { nom: 'La nuit a tout regelé', idee: 'Un éternuement de trop, et la toundra est reprise d\'un seul bloc : le ciel est encore libre, choisis la colonne par où commencer le dégel.', couleurs: 5, coups: 27, buts: { cages: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', 'KKKKKKKKK', 'KKKKKKKKK', 'KKKKKKKKK', '.KKKKKKK.'] },

  // 14. REPOS
  { nom: 'La botte de feutre', idee: 'Une botte sèche au coin du poêle : la tige est étroite, le pied est large, prépare tes rayés en bas et la laine bleue suivra.', couleurs: 5, coups: 20, buts: { collect: { 4: 72 }, special: { r: 5 } },
    plan: [
      '______   ',
      '______   ',
      '_____    ',
      '_____    ',
      '_____    ',
      '______   ',
      '________ ',
      _, _,
      V,
      '_________'] },

  // --- La piste du remède ---
  { nom: 'La danse en huit', idee: 'Pour indiquer un chemin, une abeille danse en huit : suis sa trace de gelée, elle tourne autour de deux gros cailloux qui gênent toute la ronde.', couleurs: 5, coups: 18, buts: { flies: true, jelly: true, giants: true },
    plan: [_, _, _, _, _, _, _, _, _, _, _],
    sur: ['b.......b', N, '.b.....b.', 'b.......b', N, 'b..b.b..b', N, 'b.......b', '.b.....b.', N, 'b.......b'],
    fond: [N, '..JJJJJ..', '.JJ...JJ.', '.JJ...JJ.', '.JJJ.JJJ.', '..JJJJJ..', '.JJJ.JJJ.', '.JJ...JJ.', '.JJ...JJ.', '..JJJJJ..', N],
    geants: [[3, 2, 3, 2, 15], [3, 7, 3, 2, 15]] },

  { nom: 'Les oies reviennent', idee: 'Elles volent en V, le bec dans les nuages et du givre sur les plumes : tout monte avec elles, ouvre le ciel pour le chef de file.', couleurs: 5, coups: 27, envers: true, buts: { cages: true, crates: true },
    plan: [
      '222222222',
      '22_____22',
      '_________',
      _, _, _, _, _,
      '____ ____',
      '___   ___',
      '__     __'],
    sur: [N, N, '....K....', '...KKK...', '..KKKKK..', '.KKK.KKK.', 'KKK...KKK', 'KK.....KK', N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Le dernier rameau', idee: 'Le dernier rameau d\'eucalyptus dort au creux du glacier, derrière deux portes : descends chercher les clés sous la glace sans oublier l\'essaim qui te suit.', couleurs: 5, coups: 21, buts: { keys: true, cages: true, flies: true, jelly: true },
    plan: [
      '   ___   ',
      '  _____  ',
      _, _, _, _,
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      'GGG333GGG',
      'GGGKKKGGG'],
    sur: [N, N, 'b.b...b.b', N, 'b.b...b.b', '...KKK...', '...KKK...', '...KKK...', '...KKK...', N, N],
    fond: [N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N] },

  // 18. REPOS
  { nom: 'La toundra en fleurs', idee: 'En une nuit, tout a éclos ! Cueille les pétales roses et les feuilles vertes autour du cœur de la fleur.', couleurs: 5, coups: 20, buts: { collect: { 1: 68, 3: 68 } },
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _,
      '____ ____',
      '___   ___',
      '____ ____',
      _, _,
      ' _______ ',
      '  __ __  '] },

  { nom: 'Le miel décoince tout', idee: 'Le premier miel d\'eucalyptus coule du sommet, mais la glace serre encore les deux berges : dégage un côté, puis laisse le miel filer vers l\'autre.', couleurs: 5, coups: 24, buts: { jam: 72, cages: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      '___   ___'],
    sur: [N, N, N, N, N, N, 'KKK...KKK', 'KKK...KKK', 'KKK...KKK', 'KKK...KKK', N],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Le Mammouth enrhumé', idee: 'Ses deux défenses gardent sa trompe, et son écharpe a gelé autour du cou : réchauffe-lui la gorge pour atteindre ses cœurs. À tes souhaits !', couleurs: 5, coups: 22, buts: { boss: 20, cages: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '__ ___ __',
      _,
      _,
      '_ _____ _',
      '_ _____ _',
      _, _, _],
    sur: [N, N, N, N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', '......KK.'] },
];
