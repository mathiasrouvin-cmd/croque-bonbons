// Chapitre 47, « Crique Pastèque » (921 à 940) : qui a volé les goûters ?
// Premier jour des vacances. Lila et son cousin Tom ouvrent la glacière : vide ! Filou, le chien de la plage, a tout pris et tout enterré.
// On déterre les goûters un par un : les serviettes et les bouées du matin (1-3), les parasols, le glacier et les cabines (4-6), le bouchon de bouées (7),
// la pause pastèque (8), le volley, la plage à midi, la marée, le concours de châteaux et le crocodile gonflable (9-13), les raquettes (14),
// les mouettes et Papi dans le sable (15-16), la cachette du poste de secours (17), le pédalo (18)… et sous la barque retournée, la vraie raison :
// Filou nourrissait ses trois chiots (19). Mais le Grand Flamant gonflable s'envole avec le pique-nique de réconciliation (20).
// Trésors = goûters enterrés ; géants = tout ce qui est gonflé, planté ou endormi ; caisses = sable tassé ; portes = cabines ; tapis = marée.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Le matin : la glacière est vide ---
  { nom: 'Des miettes sur la serviette', idee: 'Deux goûters sont enterrés sous la grande serviette, un à chaque bout, tenus par des pinces : balaie d\'abord un côté, les miettes du milieu ne servent à rien.', couleurs: 5, coups: 17, buts: { treasures: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, N, N, N, N, N, N, N, '.K.....K.', '.K.....K.', '.K.....K.'],
    fond: [N, N, N, N, N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.'],
    tresors: [[1, 8, 2, 3], [6, 8, 2, 3]] },

  { nom: 'La bouée canard se dandine', idee: 'Un gros corps et une petite tête : dégonfle la tête pour gagner de la place en haut, ou attaque le ventre par en dessous ?', couleurs: 5, coups: 18, buts: { giants: true, collect: { 2: 72 } },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      '  _____  '],
    geants: [[1, 2, 3, 2, 15], [2, 4, 6, 3, 15]] },

  { nom: 'Un trou jusqu\'à l\'autre bout du monde', idee: 'Tom creuse un puits de trois cases de large : prépare tes bonbons spéciaux sur la plage, puis laisse-les descendre au fond.', couleurs: 5, coups: 24, buts: { treasures: true, crates: true },
    plan: [
      _, _, _, _,
      ' _______ ',
      '   ___   ',
      '   ___   ',
      '   111   ',
      '   111   ',
      '   222   ',
      '   222   '],
    fond: [N, N, N, N, N, N, N, N, '...jjj...', '...jjj...', '...jjj...'],
    tresors: [[3, 8, 3, 3]] },

  // --- La promenade ---
  { nom: 'À l\'ombre du grand parasol', idee: 'Un goûter de chaque côté du pied : la toile se plie par-dessus, le pied se tape des deux côtés pendant que tu creuses.', couleurs: 5, coups: 22, buts: { giants: true, treasures: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _,
      '222___222'],
    fond: [N, N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'],
    geants: [[1, 3, 7, 1, 15], [4, 4, 1, 6, 15]], tresors: [[0, 8, 2, 3], [7, 8, 2, 3]] },

  { nom: 'Vite, les glaces fondent !', idee: 'Un cornet géant, des boules qui coulent : sauve d\'abord celles du bord, puis croque la gaufre avec les roses du parfum fraise.', couleurs: 5, coups: 23, meche: 11, buts: { timers: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      ' 2222222 ',
      '  22222  ',
      '  22222  ',
      '   222   '],
    sur: [N, N, 't...t...t', N, '..t...t..', N, 't...t...t', N, N, N, N] },

  { nom: 'Trois cabines à rayures', idee: 'Filou a laissé tomber les deux clés dans les ruelles étroites, et il faut les deux pour tout ouvrir : vide les ruelles, puis fouille les trois cabines sans t\'attarder dans la plus grande.', couleurs: 5, coups: 22, buts: { keys: true, treasures: true },
    plan: [
      ' _  _  _ ',
      _, _, _, _, _,
      'GG_GGG_GG',
      'GG_GGG_GG',
      'GG2GGG2GG',
      'GG2GGG2GG',
      'GGKGGGKGG'],
    fond: [N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N],
    tresors: [[0, 8, 2, 2], [3, 7, 3, 2], [7, 7, 2, 2]] },

  // 7. DIFFICILE
  { nom: 'Embouteillage de bouées', idee: 'Quatre grosses bouées se coincent en quinconce, un beignet entre elles : dégonfler laquelle ouvre le plus de place ?', couleurs: 5, coups: 24, buts: { giants: true, treasures: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _, _, _,
      '___   ___'],
    fond: [N, N, N, N, N, '...JJJ...', '...JJJ...', N, N, N, N],
    sur: [N, N, N, N, N, '..KKKKK..', '..KKKKK..', N, N, N, N],
    geants: [[0, 2, 3, 2, 13], [4, 2, 4, 2, 13], [1, 8, 4, 2, 13], [6, 8, 3, 2, 13]], tresors: [[3, 5, 3, 2]] },

  // 8. REPOS
  { nom: 'Une tranche bien fraîche', idee: 'Pause à l\'ombre, le menton qui dégouline : du rouge pour la pastèque, du vert pour l\'écorce, et on souffle les pépins.', couleurs: 5, coups: 18, buts: { collect: { 0: 58, 3: 58 } },
    plan: [
      V,
      '    _    ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _,
      ' _______ '] },

  // --- L'après-midi ---
  { nom: 'Le ballon dans le filet', idee: 'Le ballon de volley appuie contre le filet : défais les mailles par le bas pour tout faire descendre, ou frappe le ballon pour libérer son camp ?', couleurs: 5, coups: 21, buts: { giants: true, cages: true },
    plan: [
      _, _, _, _, _, _, _, _, _, _,
      '____ ____'],
    sur: [N, N, '...KKK...', '...KKK...', '...KKK...', '...KKK...', '...KKK...', '...KKK...', '...KKK...', '...KKK...', N],
    geants: [[0, 3, 3, 3, 15]] },

  // 10. LE GRAND TABLEAU
  { nom: 'Midi pile, plage bondée', idee: 'Quatre parasols, trois serviettes et un goûter sous chacune : celle du milieu se fouille tout de suite, les autres se gagnent parasol par parasol.', couleurs: 5, coups: 22, buts: { giants: true, treasures: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' __   __ '],
    fond: [N, N, '...JJJ...', '...JJJ...', N, 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N],
    geants: [[0, 2, 2, 2, 14], [7, 2, 2, 2, 14], [3, 7, 3, 2, 15], [4, 5, 1, 2, 9]], tresors: [[3, 2, 3, 2], [0, 5, 3, 2], [6, 5, 3, 2]] },

  { nom: 'La marée emporte les seaux', idee: 'Les seaux glissent sur les goûters à chaque vague : gratte la gelée dans les trous qui passent, pas besoin de casser toute la flottille.', couleurs: 5, coups: 19, buts: { treasures: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      '33_33_33_',
      '3_33_33_3',
      '333333333'],
    fond: [N, N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', N],
    tresors: [[0, 8, 3, 2], [6, 8, 3, 2]], tapis: [[8, 1], [9, -1]] },

  { nom: 'Château contre château', idee: 'Le concours commence : à gauche des tours fines et dures, à droite un gros donjon mou, un goûter dans chaque cave. Lequel d\'abord ?', couleurs: 5, coups: 24, buts: { treasures: true, crates: true },
    plan: [
      '  _____  ',
      _, _, _, _, _,
      '2_2______',
      '2_2__1111',
      '222_11111',
      '222_11111',
      '222_11111'],
    fond: [N, N, N, N, N, N, N, N, N, 'JJJ..jjjj', 'JJJ..jjjj'],
    tresors: [[0, 9, 3, 2], [5, 9, 4, 2]] },

  // 13. DIFFICILE
  { nom: 'Le crocodile gonflable', idee: 'Il barre toute la crique, sauf un passage au bout de la queue : le dégonfler, ou se glisser derrière lui pour fouiller le sable ?', couleurs: 5, coups: 24, buts: { giants: true, treasures: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _,
      '   222222'],
    sur: [N, N, N, N, N, N, N, N, '...KKKKKK', N, N],
    fond: [N, N, N, N, N, N, N, N, '...JJJJJJ', '...JJJJJJ', '...JJJJJJ'],
    geants: [[0, 4, 5, 2, 15], [5, 5, 3, 1, 15]], tresors: [[3, 8, 2, 3], [7, 8, 2, 3]] },

  // 14. REPOS
  { nom: 'Poc, poc, les raquettes', idee: 'Deux raquettes de bois et une balle qui va et vient : aligne quatre bonbons pour chaque échange, le premier qui rit a perdu.', couleurs: 5, coups: 19, buts: { special: { r: 9 } },
    plan: [
      V,
      ' __   __ ',
      '____ ____',
      _, _, _,
      '____ ____',
      '____ ____',
      ' __   __ ',
      ' __   __ ',
      ' __   __ '] },

  // --- La fin de journée ---
  { nom: 'Alerte aux mouettes', idee: 'Une boule de fraise s\'écrase sur la digue et les mouettes rappliquent : étale la glace vers les coins, où elles finissent par se poser.', couleurs: 5, coups: 18, buts: { jam: 78, flies: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, 'b.......b', '.b.....b.', N, 'b...b...b', '..b...b..', '..b...b..', N, 'b...b...b', N, N],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'] },

  { nom: 'Papi enterré jusqu\'au cou', idee: 'Seuls sa tête et ses deux pieds dépassent : chatouille ce qui est à l\'air libre, puis creuse le sable jusqu\'aux orteils.', couleurs: 5, coups: 25, buts: { giants: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _,
      '2_22222_2',
      '222222222',
      '  11111  '],
    geants: [[3, 2, 3, 3, 13], [1, 6, 1, 3, 11], [7, 6, 1, 3, 11]] },

  // 17. SUPER DIFFICILE
  { nom: 'La cachette sous le poste de secours', idee: 'Le butin de Filou dort derrière la grille, entre les deux gros pilotis : les clés d\'abord, mais garde de quoi fouiller toute la réserve.', couleurs: 5, coups: 22, buts: { keys: true, giants: true, treasures: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      '33GGGGG33',
      '33GGGGG33',
      'KKGGGGGKK'],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N],
    geants: [[0, 3, 2, 3, 15], [7, 3, 2, 3, 15]], tresors: [[2, 7, 2, 3], [4, 7, 1, 3], [5, 7, 2, 3]] },

  // 18. REPOS
  { nom: 'Un tour de pédalo', idee: 'On pédale tout doucement, les pieds dans l\'eau : le courant apporte le bleu des vagues et le jaune du soleil.', couleurs: 5, coups: 17, buts: { collect: { 2: 58, 4: 58 } },
    plan: [
      V,
      ' __      ',
      ' ___     ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '___   ___',
      '___   ___',
      V],
    tapis: [[7, 1]] },

  // --- Le soir : la vérité ---
  { nom: 'Trois truffes sous la barque', idee: 'Sous la barque retournée, trois chiots et leurs goûters ! Tout monte vers la coque : fouille les trois niches par en dessous, puis soulève-la.', couleurs: 5, coups: 20, envers: true, buts: { giants: true, treasures: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      '___   ___',
      '__     __'],
    fond: [N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N, N, N, N],
    sur: [N, N, N, N, N, N, '.K.K.K.K.', N, N, N, N],
    geants: [[1, 2, 7, 2, 15]], tresors: [[0, 4, 2, 3], [3, 4, 3, 3], [7, 4, 2, 3]] },

  // 20. GARDIEN
  { nom: 'Le Grand Flamant prend le large', idee: 'Le flamant gonflable s\'envole avec le pique-nique ! Son long cou te serre contre les bords : dégonfle-le pour respirer, puis lance tes bonbons spéciaux.', couleurs: 5, coups: 20, buts: { boss: 20, giants: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _,
      ' _______ ',
      '  __ __  '],
    geants: [[1, 1, 3, 2, 10], [4, 2, 1, 4, 10], [4, 6, 4, 2, 12]] },
];
