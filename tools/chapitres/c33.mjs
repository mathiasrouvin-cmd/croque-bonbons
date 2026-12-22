// Chapitre 33 « Mine Cristal » (641 à 660) : réveiller la lumière.
// Le Grand Cristal, qui éclaire toute la région, s'est éteint. Lucie, la petite lampiste, descend le rallumer :
// l'ascenseur, la lampisterie et les premières géodes (641-645), les canaris, la foreuse et le charbon de cacao (646-649),
// le Grand Cristal enfin (650). Mais il lui manque des éclats : on relance la machine à vapeur (652), on fouille les galeries (653-657),
// puis on remonte à la lumière (659)... où la Grande Taupe, qui trouvait qu'on dormait mieux dans le noir, attend de pied ferme (660).
// Trésors = les éclats du cristal. Clés = les grilles de la mine. Abeilles = canaris. Chocolat = charbon de cacao. Flacons jaunes = lampes.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export default [
  // --- La descente ---
  { nom: 'La cage de l\'ascenseur', idee: 'La cabine est bloquée au bout de son câble : casse les deux clés sous la roche, puis nettoie l\'intérieur pour descendre.', couleurs: 5, coups: 16, buts: { keys: true, jelly: true },
    plan: [
      '   ___   ',
      '   ___   ',
      '___GGG___',
      '___GGG___',
      '___GGG___',
      '___GGG___',
      _, _, _,
      '222___222',
      'K22___22K'],
    fond: [
      N, N,
      '...JJJ...',
      '...JJJ...',
      '...JJJ...',
      '...JJJ...',
      N, N, N, N, N] },

  { nom: 'Cric, crac, géode !', idee: 'Trois géodes côte à côte, un éclat de lumière au cœur de chacune : fends la croûte par le haut, une géode à la fois.', couleurs: 5, coups: 24, buts: { treasures: true },
    plan: [
      '         ',
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      _,
      '_2__2__2_',
      '111111111',
      '222222222'],
    fond: [
      N, N, N, N, N, N, N, N,
      N,
      'jjjjjjjjj',
      'JJJJJJJJJ'],
    tresors: [[0, 9, 3, 2], [3, 9, 3, 2], [6, 9, 3, 2]] },

  { nom: 'L\'armoire aux lampes', idee: 'Les lampes jaunes dorment dans deux armoires fermées : pendant que tu cherches les clés, garde du jaune pour les allumer.', couleurs: 5, coups: 18, buts: { keys: true, vases: true },
    plan: [
      _, _, _, _, _, _, _,
      'K_K___K_K',
      'GGG   GGG',
      'ccc   ccc',
      'ccc   ccc'] },

  { nom: 'La trémie et le tapis de tri', idee: 'Le minerai tombe par l\'entonnoir et file des deux côtés, mais les éclats cachés dessous ne bougent pas : vise la place, pas le bonbon.', couleurs: 5, coups: 20, buts: { treasures: true },
    plan: [
      _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      _, _, _,
      '___   ___',
      '___   ___',
      '111   111',
      '         '],
    fond: [
      N, N, N, N,
      'JJ.JJJ.JJ',
      'JJ.JJJ.JJ',
      N, N,
      'JJJ...JJJ',
      'JJJ...JJJ',
      N],
    tresors: [[0, 4, 2, 2], [3, 4, 3, 2], [7, 4, 2, 2], [0, 8, 3, 2], [6, 8, 3, 2]],
    tapis: [[4, 1], [5, -1]] },

  { nom: 'La herse du premier sous-sol', idee: 'Une herse coupe la galerie en deux et trois éclats sont pris dans ses barreaux : tout se joue d\'abord en bas, à l\'étroit.', couleurs: 5, coups: 21, buts: { keys: true, treasures: true },
    plan: [
      _, _, _, _,
      'GGGGGGGGG',
      'GGGGGGGGG',
      'G_G_G_G_G',
      _, _,
      '222222222',
      '2K2K2K2K2'],
    fond: [
      N, N, N, N,
      'JJJJJJJJJ',
      'JJJJJJJJJ',
      N, N, N, N, N],
    tresors: [[0, 4, 3, 2], [3, 4, 3, 2], [6, 4, 3, 2]] },

  { nom: 'Les canaris en vadrouille', idee: 'La volière est restée ouverte ! Les canaris sautent de barreau en barreau : rabats-les vers le bas, là où il y a de la place.', couleurs: 5, coups: 23, buts: { flies: true, collect: { 2: 60 } },
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      '_ _ _ _ _',
      '_ _ _ _ _',
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _,
      ' _______ '],
    sur: [
      N, N,
      '..b.b.b..',
      N,
      'b.b.b.b.b',
      N,
      'b.b.b.b.b',
      N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'La foreuse coincée', idee: 'La grande foreuse s\'est plantée entre deux blocs de roche qui cachent chacun un éclat : la débloquer d\'abord, ou creuser à côté ?', couleurs: 5, coups: 25, buts: { giants: true, treasures: true },
    plan: [
      _, _, _, _, _, _, _, _,
      '111___111',
      '222___222',
      '222___222'],
    fond: [
      N, N, N, N, N, N, N, N,
      'jjj...jjj',
      'JJJ...JJJ',
      'jjj...jjj'],
    geants: [[3, 3, 3, 4, 10], [4, 7, 1, 3, 6]],
    tresors: [[0, 8, 3, 3], [6, 8, 3, 3]] },

  // 8. REPOS
  { nom: 'Le casque de Lucie', idee: 'Une pause pour recharger la lampe du casque : du jaune pour la flamme, du bleu pour le reflet.', couleurs: 5, coups: 21, buts: { collect: { 2: 70, 4: 70 } },
    plan: [
      '         ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '__     __',
      '         '] },

  { nom: 'La veine de charbon', idee: 'Le charbon de cacao grimpe la pente et ensevelit les clés : ronge-le à chaque coup, sinon la niche du haut ne s\'ouvrira jamais.', couleurs: 5, coups: 17, buts: { choco: true, treasures: true },
    plan: [
      '  ___GGGG',
      ' ____GGGG',
      '_____GGGG',
      _, _, _,
      'XX_______',
      'XXXX_____',
      'XXXXXX___',
      'XXXXXXXX_',
      'KXXKXXKX_'],
    fond: [
      '.....jjjj',
      '.....JJJJ',
      '.....JJJJ',
      N, N, N, N, N, N, N, N],
    tresors: [[5, 0, 2, 3], [7, 0, 2, 3]] },

  // 10. GRAND TABLEAU
  { nom: 'Le Grand Cristal endormi', idee: 'Une haute aiguille, deux petites et un cœur fermé : les trois clés sont au pied du cristal, un éclat dort dans chacune de ses pointes.', couleurs: 5, coups: 24, buts: { keys: true, treasures: true },
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      '_  ___  _',
      '__ ___ __',
      '___GGG___',
      '___GGG___',
      _, _,
      'K_______K',
      ' ___K___ '],
    fond: [
      N,
      '...JJJ...',
      '...JJJ...',
      N,
      'JJ.....JJ',
      'JJ.JJJ.JJ',
      '...JJJ...',
      N,
      N,
      '.JJ...JJ.',
      '.JJ...JJ.'],
    tresors: [[3, 1, 3, 2], [0, 4, 2, 2], [7, 4, 2, 2], [3, 5, 3, 2], [1, 9, 2, 2], [6, 9, 2, 2]] },

  // --- À la recherche des éclats ---
  { nom: 'La voûte aux améthystes', idee: 'Tout flotte vers la voûte ! Les clés sont accrochées là-haut dans la roche, et elles ouvrent la trappe qui est sous tes pieds.', couleurs: 5, coups: 22, envers: true, buts: { crates: true, treasures: true },
    plan: [
      '2K2___2K2',
      '222___222',
      '222___222',
      '_2_____2_',
      _, _,
      ' _______ ',
      ' _______ ',
      '  GGGGG  ',
      '  GGGGG  ',
      '  GGGGG  '],
    fond: [
      N, N, N, N, N, N, N, N,
      '..jjjjj..',
      '..jjjjj..',
      '..jjjjj..'],
    tresors: [[2, 8, 2, 3], [4, 8, 3, 2]] },

  { nom: 'La machine à vapeur', idee: 'Teuf, teuf ! La chaudière est grippée et ses deux roues aussi : nourris le foyer en rouge pendant que le tapis t\'apporte de quoi cogner.', couleurs: 5, coups: 17, buts: { giants: true, collect: { 0: 80 } },
    plan: [
      '__ ______',
      '__ ______',
      _, _, _, _, _, _, _, _,
      '  _____  '],
    geants: [[2, 2, 5, 4, 15], [0, 8, 2, 2, 15], [7, 8, 2, 2, 15]],
    tapis: [[7, 1]] },

  // 13. DIFFICILE
  { nom: 'Les quatre galeries', idee: 'Quatre galeries basses reliées par de petits puits : à chaque étage deux rangées seulement, alors un rayé couché vaut de l\'or.', couleurs: 5, coups: 23, buts: { keys: true, treasures: true },
    plan: [
      _, _,
      '      ___',
      _, _,
      '___      ',
      '______GGG',
      '______GGG',
      '      ___',
      _,
      '_K__K____'],
    fond: [
      N, N, N,
      'jjj......',
      'jjj......',
      N,
      '......JJJ',
      '......JJJ',
      N,
      'JJJ......',
      'JJJ......'],
    tresors: [[0, 3, 3, 2], [6, 6, 3, 2], [0, 9, 3, 2]] },

  // 14. REPOS
  { nom: 'La médaille de la Sainte-Barbe', idee: 'C\'est la fête des mineurs : forme des L et des T pour faire sauter les pétards de fête.', couleurs: 5, coups: 18, buts: { special: { w: 5 } },
    plan: [
      '__     __',
      '___   ___',
      ' __   __ ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  '] },

  { nom: 'L\'établi du lapidaire', idee: 'Cinq piles de pierres, une par couleur, autour de l\'éclat à polir : regarde quelle couleur abonde avant de choisir ta pile.', couleurs: 5, coups: 20, buts: { vases: true, treasures: true },
    plan: [
      _, _, _, _, _, _, _, _,
      'a b c d e',
      'a b c d e',
      'a b c d e'],
    fond: [
      N, N,
      '..JJJJJ..',
      '..JJJJJ..',
      '..JJJJJ..',
      N, N, N, N, N, N],
    tresors: [[2, 2, 2, 3], [4, 2, 3, 2]] },

  { nom: 'Reculez, ça va sauter !', idee: 'Les mèches brûlent et deux grilles te privent de place en haut : éteindre tout de suite, ou ouvrir d\'abord pour respirer ?', couleurs: 5, coups: 19, meche: 9, buts: { timers: true, keys: true, crates: true },
    plan: [
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      _, _, _, _, _,
      '222___222',
      '222___222',
      'K22_K_22K'],
    sur: [
      N, N, N, N,
      't.t...t.t',
      N,
      '...t.t...',
      N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'La chambre des cristaux noirs', idee: 'Deux alcôves fermées, une fosse enchaînée et les clés sous l\'or : perce un seul côté à fond, et garde la fosse pour les bonbons spéciaux.', couleurs: 5, coups: 23, buts: { keys: true, treasures: true, cages: true },
    plan: [
      ' _______ ',
      _, _,
      'GG_____GG',
      'GG_____GG',
      'GG_____GG',
      'GG_____GG',
      _,
      '33_____33',
      '33_____33',
      'K3_____3K'],
    sur: [
      N, N, N, N, N, N, N,
      '...KKK...',
      '...KKK...',
      '...KKK...',
      '...KKK...'],
    fond: [
      N, N, N,
      'JJ.....JJ',
      'JJ.....JJ',
      'JJ.....JJ',
      'JJ.....JJ',
      N,
      '...JJJ...',
      '...JJJ...',
      '...JJJ...'],
    tresors: [[0, 3, 2, 4], [7, 3, 2, 4], [3, 8, 3, 3]] },

  // 18. REPOS
  { nom: 'Les cristaux changeants', idee: 'Les cristaux clignotent d\'une couleur à l\'autre : une grotte toute douce où l\'on prend le vert et le rose quand ils passent.', couleurs: 5, coups: 19, buts: { collect: { 1: 70, 3: 70 } },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      _, _,
      ' _______ ',
      '   ___   '],
    sur: [
      N,
      '..m...m..',
      N,
      'm.......m',
      N,
      '..m...m..',
      N,
      'm.......m',
      N,
      '..m...m..',
      N] },

  // --- La remontée ---
  { nom: 'La grande remontée', idee: 'On remonte ! Les paniers de cerises grimpent vers le jour, mais une grille ferme le haut du puits : les deux clés avant tout.', couleurs: 5, coups: 22, envers: true, cerises: 4, buts: { cherries: 4, keys: true },
    plan: [
      '   GGG   ',
      '   GGG   ',
      '   ___   ',
      '   ___   ',
      '   ___   ',
      'K22___22K',
      '222___222',
      _, _, _, _] },

  // 20. GARDIEN
  { nom: 'La Grande Taupe', idee: 'La Grande Taupe veut dormir dans le noir et serre les deux derniers éclats sous ses pattes : ouvre-lui les griffes, ou chatouille-la d\'abord ?', couleurs: 5, coups: 22, buts: { boss: 18, treasures: true },
    plan: [
      '         ',
      '   ___   ',
      ' _______ ',
      ' _______ ',
      _, _, _, _,
      _,
      '222___222',
      '222___222'],
    fond: [
      N, N, N, N, N, N, N, N, N,
      'jjj...jjj',
      'JJJ...JJJ'],
    tresors: [[0, 9, 3, 2], [6, 9, 3, 2]] },
];
