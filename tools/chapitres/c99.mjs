// Chapitre 99 « Porte des Étoiles » (1961 à 1980) : la nuit où toutes les étiquettes se sont décollées.
// Tout au bord de l'univers, il y a une gare, et au bout de la gare une porte immense. Honorin, le portier, y porte les valises de tous les mondes depuis si longtemps
// qu'il ne compte plus. Ce soir, un essaim en vacances s'est arrêté pour goûter. Or la colle des étiquettes était au miel (1) : plus un seul nom sur les bagages !
// Et la Porte a sa règle : elle ne s'ouvre pas tant qu'il reste une valise sans voyageur. Alors Honorin ouvre, regarde, et devine à qui c'est. Un chariot qui penche (2),
// un manteau à quatre manches (3), des bottes immenses (4), un pique-nique (5), les pas perdus, enfin retrouvés (6), une pile qui touche le plafond (7), un banc (8), une valise fondue (9).
// Tout le monde lève le nez vers la Porte (10). Puis la reine (11), le peintre (12), les objets trouvés (13), une pause (14), des cerises qui voyagent la tête en bas (15), dix réveils (16),
// et la bousculade au dernier guichet (17). Minuit : la salle est vide, la Porte reste fermée. Il y a encore une valise, sous le banc (18). Dedans, un bonnet d'enfant et un billet jamais tamponné.
// Les abeilles, un peu gênées, recollent l'étiquette au miel (19). On y lit : « Honorin ». Il était venu en voyageur, il y a longtemps. Il avait juste posé sa valise pour aider quelqu'un
// à porter la sienne. La Porte n'attendait plus que lui (20). De l'autre côté, on ne voit rien encore, mais ça sent le sucre.
// Œufs = les surprises rapportées de voyage ; caisses = valises et malles ; abeilles = l'essaim en vacances ; géants = piliers, ruche et guichet ; confiture = le miel de la colle.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Plus une seule étiquette ---
  { nom: 'La colle était au miel', idee: 'Un essaim en vacances a léché toutes les étiquettes de la gare ! Attrape les gourmandes autour de l\'œillet : dans la pointe, elles n\'ont presque plus de place pour fuir.', couleurs: 5, coups: 16, buts: { flies: true, collect: { 2: 74 } },
    plan: [
      '   ___   ',
      '  _____  ',
      ' ___ ___ ',
      ' _______ ', ' _______ ', ' _______ ', ' _______ ', ' _______ ', ' _______ ', ' _______ ', ' _______ '],
    sur: [N, '..b...b..', N, '....b....', '.b.....b.', N, '..b.b.b..', N, '.b.....b.', '....b....', N] },

  { nom: 'Le chariot penche un peu', idee: 'Honorin a tout empilé du même côté : descends l\'escalier de malles marche par marche, ou attaque le grand mur par le flanc ?', couleurs: 5, coups: 22, buts: { eggs: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '_______33',
      '_____33FF',
      '___33FFFF',
      '_33FFFF33',
      '33FF33333',
      ' 33   33 '] },

  { nom: 'Un manteau à quatre manches', idee: 'À qui peut-il bien être ? Déboutonne les quatre poignets, un rayé couché en ouvre deux d\'un coup, et chasse les abeilles qui essaient les poches.', couleurs: 5, coups: 21, buts: { cages: true, flies: true },
    plan: [
      '   ___   ',
      _, _, _,
      '  _____  ',
      _, _, _,
      '  _____  ',
      ' _______ ',
      ' _______ '],
    sur: [N, 'KK.....KK', 'KK.b.b.KK', 'KK.....KK', '...b.b...', 'KK.....KK', 'KK.b.b.KK', 'KK.....KK', N, '..b...b..', N] },

  { nom: 'Des bottes pour enjamber les villes', idee: 'Leur propriétaire est un tout petit monsieur qui déteste marcher ! Descends par les deux tiges, les surprises sont tassées au bout des orteils.', couleurs: 5, coups: 25, buts: { eggs: true, jelly: true },
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '____ ____',
      _, _,
      '__33333__',
      '__3FFF3__',
      '3_FFFFF_3',
      '333333333'],
    fond: ['JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, N, N, N, N] },

  { nom: 'Pique-nique pour trente cousins', idee: 'Trois paniers bien fermés, et l\'essaim a flairé le dessert : ouvre un couvercle à la fois, ou nettoie d\'abord les allées entre les paniers ?', couleurs: 5, coups: 19, buts: { eggs: true, flies: true },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      '33_333_33',
      '33_333_33',
      'FF3FFF3FF',
      'FF3FFF3FF',
      'FF3FFF3FF'],
    sur: [N, 'b..b.b..b', N, '.b..b..b.', N, 'b..b.b..b', N, N, N, N, N] },

  { nom: 'Les pas perdus, enfin retrouvés', idee: 'Tous les pas qu\'on perd en attendant un train finissent dans cette salle : deux grandes semelles sur le carrelage, la pointe se frotte vite, mais le talon est sous les malles.', couleurs: 5, coups: 23, buts: { treasures: true },
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      _,
      _,
      '222___222',
      '222___222',
      '222___222'],
    fond: [N, '.JJ...JJ.', '.JJ...JJ.', '.JJ...JJ.', N, N, N, N, 'jjj...jjj', 'jjj...jjj', N],
    tresors: [[1, 1, 2, 2], [6, 2, 2, 2], [0, 8, 3, 2], [6, 8, 3, 2]] },

  // 7. DIFFICILE
  { nom: 'La pile qui touche le plafond', idee: 'Une famille de seize, et pas un sac de moins ! La pile bouche toute la gauche : attaque-la par le flanc à mesure qu\'elle descend, sans laisser l\'essaim s\'installer.', couleurs: 5, coups: 25, buts: { eggs: true, crates: true, flies: true },
    plan: [
      ' _______ ',
      _,
      '333______',
      '3F3______',
      '3F3______',
      '3333_____',
      '3FF3_____',
      '3FF3_____',
      '33333____',
      '3FFF3____',
      '33333____'],
    sur: [N, '......b.b', N, '.....b.b.', N, '......b.b', '.....b...', '.......b.', N, '......b.b', N] },

  // 8. REPOS
  { nom: 'Le banc du milieu, un thermos', idee: 'Il n\'y a qu\'un seul banc, et il grince. Une gorgée de rouge, une gorgée de vert, et on regarde passer les mondes.', couleurs: 5, coups: 24, buts: { collect: { 0: 58, 3: 58 } },
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _, _,
      '___   ___',
      '___   ___',
      '__     __',
      '__     __'] },

  { nom: 'Rangée trop près du radiateur', idee: 'Un voyageur du monde des neiges y gardait son chocolat : la valise a fondu ! Croque la coulée à chaque coup, les coins dorés tiennent encore.', couleurs: 5, coups: 26, buts: { choco: true, crates: true, flies: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      _,
      '3XXX_XXX3',
      '3XXXXXXX3',
      '33XXXXX33',
      '333   333'],
    sur: [N, '..b...b..', N, 'b...b...b', N, '...b.b...', N, N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Tous les nez en l\'air', idee: 'La voilà, la Porte, et elle ne s\'ouvrira qu\'une fois la dernière valise rendue. Ici tout monte vers elle : ronge les deux piliers, ou perce l\'arc doré par le milieu ?', couleurs: 5, coups: 24, envers: true, buts: { giants: true, eggs: true, crates: true },
    plan: [
      '333FFF333',
      '33FFFFF33',
      '333___333',
      _, _, _, _, _, _, _, _],
    geants: [[0, 3, 2, 6, 15], [7, 3, 2, 6, 15]] },

  // --- À qui le tour ? ---
  { nom: 'La reine voyage avec son palais', idee: 'Une valise ronde, dorée, qui ronronne : c\'est la ruche ! Elle trône sur ses malles, et la cour bourdonne dans les deux couloirs : toque dessus en passant, puis ouvre le socle.', couleurs: 5, coups: 24, buts: { giants: true, flies: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _, _,
      '33_____33',
      '333333333'],
    sur: [N, '..b...b..', N, 'b.......b', '.b.....b.', 'b.......b', '.b.....b.', N, '..b...b..', N, N],
    geants: [[2, 3, 5, 4, 15]] },

  { nom: 'Vingt et un tubes, pas un pinceau', idee: 'Trois couleurs bien rangées, des surprises coincées dessous : le peintre peint avec les doigts ! Garde le rouge, le jaune et le bleu pour ses tubes.', couleurs: 5, coups: 20, buts: { vases: true, eggs: true },
    plan: [
      ' _______ ',
      _, _, _, _,
      '33_333_33',
      'aa_ccc_ee',
      'aa_ccc_ee',
      'aa3ccc3ee',
      'FF3FFF3FF',
      'FF3FFF3FF'] },

  // 13. DIFFICILE
  { nom: 'Au fond des objets trouvés', idee: 'Un parapluie, un dentier et une moitié de moustache attendent sur l\'étagère fermée. Les clés sont sous les malles du bas : choisis ton côté, et surveille l\'essaim.', couleurs: 5, coups: 21, buts: { keys: true, treasures: true, flies: true },
    plan: [
      '  _____  ',
      _, _,
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      _, _,
      '333___333',
      '333_3_333',
      'K333K333K'],
    sur: [N, '.b..b..b.', '...b.b...', N, N, N, '.b.....b.', '...b.b...', N, N, N],
    fond: [N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N],
    tresors: [[0, 3, 1, 3], [6, 3, 3, 1], [6, 4, 2, 2]] },

  // 14. REPOS
  { nom: 'Le formulaire B fait un bel avion', idee: 'Personne ne sait à quoi il sert, mais il plane très bien ! Des carrés de quatre pour les hélices, des rayés pour les longs vols.', couleurs: 5, coups: 20, buts: { special: { f: 8, r: 7 } },
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      _, _, _, _,
      '   ___   ',
      '  _____  ',
      ' _______ '] },

  { nom: 'Des cerises la tête en bas', idee: 'Le voyageur jure qu\'elles voyagent mieux ainsi : elles montent vers le quai du dessus. Ouvre leur colonne avant qu\'elles n\'arrivent, les boîtes bouchent les côtés.', couleurs: 5, coups: 24, envers: true, cerises: 5, buts: { cherries: 5, eggs: true },
    plan: [
      '3FF333FF3',
      '3FF3_3FF3',
      '333___333',
      _, _, _, _, _,
      ' _______ ',
      '__ ___ __',
      '__ ___ __'] },

  { nom: 'Dix réveils dans la même malle', idee: 'Leur propriétaire arrive toujours en retard. Éteins d\'abord les plus isolés, puis creuse le fond de la malle pendant qu\'elle se tait.', couleurs: 5, coups: 24, meche: 11, buts: { timers: true, crates: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _, _,
      '33_333_33',
      '333333333'],
    sur: ['t.......t', N, '...t.t...', N, 't.......t', N, '..t...t..', N, '.t.....t.', N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Tout l\'univers au dernier guichet', idee: 'Chacun a reconnu sa valise, et tout le monde passe en même temps ! Le guichet bouche le milieu et la file s\'accroche aux cordons : libère un côté, puis glisse-toi jusqu\'aux boîtes.', couleurs: 5, coups: 21, buts: { giants: true, cages: true, eggs: true, flies: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '333___333',
      'FF33_33FF',
      'FF33333FF'],
    sur: [N, '..b...b..', N, 'KK.....KK', 'KK.....KK', 'KK.....KK', N, '.b.b.b.b.', N, N, N],
    geants: [[3, 2, 3, 4, 15]] },

  // --- La dernière valise ---
  // 18. REPOS
  { nom: 'Il en reste une, sous le banc', idee: 'Minuit. La salle est vide, la Porte ne bouge pas, et voilà une petite valise que personne n\'a réclamée. Du rose et du bleu, tout doucement.', couleurs: 5, coups: 19, buts: { collect: { 1: 72, 4: 72 } },
    plan: [
      V,
      '  _____  ',
      '  _   _  ',
      '  _   _  ',
      _, _, _, _, _, _,
      ' _______ '] },

  { nom: 'Les abeilles recollent un nom', idee: 'Un bonnet d\'enfant, un vieux billet… mais à qui ? Étale le miel sur toute l\'étiquette, jusque sous les coins dorés : le nom va apparaître.', couleurs: 5, coups: 24, buts: { jam: 68, flies: true, crates: true },
    plan: [
      V,
      '  _______',
      ' ________',
      '__ ______',
      '__ ______',
      ' ________',
      '  _______',
      _,
      _,
      '333___333',
      '333333333'],
    sur: [N, '....b..b.', N, '....b..b.', N, '.....b..b', N, '.b..b..b.', N, N, N],
    fond: [N, '.......cc', '.......cc', N, N, N, N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'La Porte n\'attendait plus que lui', idee: '« Honorin », dit l\'étiquette. C\'était sa valise ! Offre à la Porte tes plus beaux bonbons spéciaux et vide les dernières boîtes. Elle s\'entrouvre… Hmm, ça sent le sucre !', couleurs: 5, coups: 24, buts: { boss: 20, eggs: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '____ ____',
      '33__ __33',
      'FF__ __FF',
      'FF33 33FF',
      '3333 3333'] },
];
