// Chapitre 79 « Éden Ananas » (1561 à 1580) : le pari des vies échangées.
// Anatole le paresseux vit la tête en bas et trouve que tout le monde se dépêche ; Vrille, le colibri, bat des ailes mille fois par gorgée et trouve
// qu'Anatole dort sa vie. Un matin, ils tapent là : jusqu'au bal de ce soir, chacun vivra la journée de l'autre ! Le premier qui abandonne a perdu.
// Quand c'est Anatole qui butine, il court après les abeilles ; quand c'est Vrille qui paresse, elle pend à sa branche et le monde est à l'envers.
// Le pari et les premières leçons (1-3), cent fleurs avant midi (4), la balançoire (5), les fleurs volantes (6), l'ananas à écailles (7), l'ananas du goûter (8),
// la liane (9), le portrait d'Anatole et de ses locataires (10), l'après-midi où chacun prend goût à la vie de l'autre (11-13), une valse au ralenti (14),
// les préparatifs (15-16), l'escalier de la couronne (17), le vestiaire (18), le bal des colibris (19), et l'arbitre (20) : Sa Majesté Tête-Bêche,
// l'ananas qui a une couronne à chaque bout et n'a donc jamais su où était l'endroit. Verdict : égalité, une couronne chacun.
// envers = vu depuis la branche ; caisses = écorce et écailles d'ananas ; géants = fleurs-ballons et dormeurs ; prisons = vrilles de passiflore.
const N = '.........', _ = '_________', V = '         '; // ligne vide d'un calque ; rangée pleine ; rangée de trous
export default [
  // --- Le matin : tope là ! ---
  { nom: 'Tope là, dit le colibri', idee: 'Le pari est lancé et Anatole butine sa première fleur : les abeilles du tube étroit n\'ont nulle part où filer, celles du pavillon ont tout leur temps.', couleurs: 5, coups: 16, buts: { flies: true, collect: { 2: 68 } },
    plan: [
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '   ___   ',
      '   ___   '],
    sur: [N, '.b.....b.', '...b.b...', '.b.....b.', N, '..b...b..', N, '..b...b..', N, '....b....', N] },

  { nom: 'Le ciel est en bas, tu verras', idee: 'Première leçon de paresse : pends-toi à la grosse branche. Tout monte vers elle, alors pousse l\'écorce par en dessous, du côté mince ou du côté épais ?', couleurs: 5, coups: 24, envers: true, buts: { crates: true, collect: { 3: 55 } },
    plan: [
      '222222222',
      '222222222',
      '222222___',
      '222______',
      _, _, _,
      ' ________',
      '  _______',
      '    _____',
      '      ___'] },

  { nom: 'Paresser, ça se travaille', idee: 'Trois branches en zigzag et la rosée au bout de chacune : la tête en bas, c\'est le coude d\'en dessous qui nourrit la branche d\'au-dessus.', couleurs: 5, coups: 20, envers: true, buts: { jelly: true },
    plan: [
      '_______  ',
      _,
      _,
      '     ____',
      '  _______',
      _,
      '_______  ',
      '____     ',
      _,
      _,
      '  _______'],
    fond: ['JJJ......', 'JJJ......', 'JJJ......', N, '......JJJ', '......JJJ', N, N, 'JJJ......', 'JJJ......', '......JJJ'] },

  { nom: 'Cent fleurs avant midi', idee: 'Anatole reprend la tournée de Vrille, et elle n\'attend pas : quatre fleurs, quatre cœurs à polir, et les abeilles qui passent de l\'une à l\'autre par le carrefour.', couleurs: 5, coups: 19, buts: { flies: true, jelly: true },
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      '  _____  ',
      _,
      '____ ____',
      '____ ____',
      '____ ____',
      ' __   __ '],
    sur: [N, 'b..b.b..b', N, 'b..b.b..b', N, '...b.b...', N, 'b..b.b..b', N, 'b..b.b..b', N],
    fond: [N, '.JJ...JJ.', '.JJ...JJ.', '.JJ...JJ.', N, N, N, '.JJ...JJ.', '.JJ...JJ.', '.JJ...JJ.', N] },

  { nom: 'La balançoire a perdu le nord', idee: 'Vue d\'en bas, la planche est au plafond et les cordes pendent dans le vide : les abeilles s\'y accrochent, chasse-les des cordes avant de t\'attaquer au siège.', couleurs: 5, coups: 25, envers: true, buts: { flies: true, crates: true },
    plan: [
      '222222222',
      '333333333',
      _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      _,
      ' _______ '],
    sur: [N, N, '..b...b..', N, '...b.b...', 'b.b...b.b', N, 'b.b...b.b', N, '.b..b..b.', N] },

  { nom: 'Trois fleurs prennent de l\'altitude', idee: 'Gonflées comme des ballons, elles tirent sur leur tige à des hauteurs différentes : laquelle laisser filer d\'abord pour ouvrir le passage au pollen ?', couleurs: 5, coups: 23, envers: true, buts: { giants: true, jam: 78 },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, N, N, N, N, N, N, N, N, 'cc.....cc', N],
    geants: [[3, 1, 3, 3, 14], [0, 4, 3, 3, 14], [6, 4, 3, 3, 14]] },

  // 7. DIFFICILE
  { nom: 'L\'ananas aux mille écailles', idee: 'Il pousse tête en bas et ne se laisse pas cueillir : sous l\'armure d\'or, trois nids d\'œufs. Ouvre une seule écaille et vide l\'ananas de l\'intérieur ?', couleurs: 5, coups: 26, envers: true, buts: { crates: true, eggs: true },
    plan: [
      ' 3FF3FF3 ',
      ' 3FF3FF3 ',
      ' 3322233 ',
      ' 33FFF33 ',
      '_ 33333 _',
      '__ 333 __',
      _, _, _, _,
      '__ ___ __'] },

  // 8. REPOS
  { nom: 'L\'ananas du goûter', idee: 'Même les parieurs ont droit à une pause : du jaune pour la chair, du vert pour la houppe, et le jus qui coule sur le menton.', couleurs: 5, coups: 16, buts: { collect: { 2: 74, 3: 74 } },
    plan: [
      '_  ___  _',
      '__ ___ __',
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  '] },

  { nom: 'La liane pousse plus vite que lui', idee: 'Anatole s\'est posé deux secondes et la liane lui grimpe déjà dessus : coupe-la à chaque coup, sans laisser les abeilles prendre de l\'avance.', couleurs: 5, coups: 21, buts: { choco: true, flies: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      'XX_____XX',
      '3XX___XX3',
      'X33X_X33X',
      'X33X_X33X',
      ' XXX XXX '],
    sur: [N, '.b..b..b.', 'b..b.b..b', '..b...b..', 'b..b.b..b', '..b...b..', N, N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Anatole et ses locataires', idee: 'Pendu par ses quatre pattes à une grosse branche, il loge des abeilles plein son pelage : grimpe par ses bras pour entamer la branche, ou chatouille-lui le ventre ?', couleurs: 5, coups: 25, envers: true, buts: { giants: true, flies: true, crates: true },
    plan: [
      '222222222',
      ' _______ ',
      ' __   __ ',
      ' __   __ ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, '.b.....b.', N, '..b...b..', '.b.....b.', '.b.....b.', '.b.....b.', '..b.b.b..', N, N],
    geants: [[2, 5, 5, 3, 12]] },

  // --- L'après-midi : on y prend goût ---
  { nom: 'Vent de pollen', idee: 'Le pollen descend du ciel, mais deux rangées d\'écorce glissent en sens contraires tout en bas : ouvre une brèche et guette son passage pour y semer le pollen.', couleurs: 5, coups: 22, buts: { flies: true, jam: 76 },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '___333___',
      '333333333',
      '333333333',
      V],
    sur: ['..b...b..', N, '.b..b..b.', 'b...b...b', N, N, N, N, N, N, N],
    fond: ['...ccc...', '...ccc...', N, N, N, N, N, N, N, N, N],
    tapis: [[8, 1], [9, -1]] },

  { nom: 'Quatre-vingts gorgées à l\'heure', idee: 'Anatole a soif rien que d\'y penser : deux longs calices bleus et roses, deux courts en rouge. Quelle couleur mettre de côté pendant que tu chasses les abeilles ?', couleurs: 5, coups: 17, buts: { vases: true, flies: true },
    plan: [
      '  _____  ',
      _, _, _, _,
      'ee_____bb',
      'ee_____bb',
      'ee_____bb',
      'ee_____bb',
      'eeaa_aabb',
      '  aa aa  '],
    sur: ['..b...b..', N, '.b..b..b.', N, 'b..b.b..b', N, '...b.b...', N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'La passiflore a le bras long', idee: 'Ses vrilles ont ligoté tout le plafond pendant que Vrille dormait enfin : dénoue par les bords, ou garde un rayé debout pour chaque nœud ?', couleurs: 5, coups: 26, envers: true, buts: { cages: true, jelly: true },
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: ['KKKK.KKKK', '.KKK.KKK.', N, N, N, N, N, N, N, N, N],
    fond: ['jjjj.jjjj', 'JJJJ.JJJJ', N, N, N, N, N, N, N, N, N] },

  // 14. REPOS
  { nom: 'Une valse au ralenti', idee: 'Un pas, une sieste, un pas : on apprend à danser avec de belles hélices et des rayés, sans regarder le compteur.', couleurs: 5, coups: 19, envers: true, buts: { special: { r: 8, f: 5 } },
    plan: [
      '  _____  ',
      ' _______ ',
      '____ ____',
      '___   ___',
      '____ ____',
      _, _,
      ' _______ ',
      '   ___   ',
      '  _____  ',
      ' _______ '] },

  // --- Le soir : on se prépare ---
  { nom: 'Les graines sauteuses s\'impatientent', idee: 'Les cosses du feu d\'artifice sont mûres et vont sauter avant l\'heure : cueille les plus reculées d\'abord, puis libère la scène de son écorce.', couleurs: 5, coups: 22, envers: true, meche: 10, buts: { timers: true, crates: true },
    plan: [
      '222222222',
      '222222222',
      _,
      _, _, _, _, _,
      '___   ___',
      '___   ___',
      '__     __'],
    sur: [N, N, N, 't...t...t', N, '..t...t..', N, 't...t...t', N, '.t.....t.', N] },

  { nom: 'Les papillons changent de tenue', idee: 'Une couleur, puis l\'autre, puis la première : ils n\'arrivent pas à choisir pour le bal. Attends la bonne teinte et sers-t\'en pour vider les pots de parfum.', couleurs: 5, coups: 25, buts: { vases: true, crates: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _,
      '___   ___',
      '222   222',
      'bb_   _ee',
      'bbb   eee',
      ' bb   ee '],
    sur: [N, N, '.m.m.m.m.', N, '.m.m.m.m.', '..m...m..', N, N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'L\'escalier de la couronne', idee: 'La couronne du bal est enfermée au cœur de la voûte, les clés aux deux bouts des marches : monte d\'un seul côté, ou des deux avant que les abeilles se dispersent ?', couleurs: 5, coups: 26, envers: true, buts: { keys: true, treasures: true, flies: true, crates: true },
    plan: [
      'K33GGG33K',
      '333GGG333',
      '33_GGG_33',
      '3__GGG__3',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, N, N, '.b..b..b.', N, 'b..b.b..b', N, '..b...b..', N, N],
    fond: ['...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', N, N, N, N, N, N, N],
    tresors: [[3, 0, 3, 2]] },

  // 18. REPOS
  { nom: 'Le vestiaire des danseurs', idee: 'Une plume rouge ici, un ruban bleu là, et trois orteils à chausser : on se fait beau tranquillement avant la musique.', couleurs: 5, coups: 17, buts: { collect: { 0: 74, 4: 74 } },
    plan: [
      '_ _ _    ',
      '_____    ',
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      _, _, _,
      ' ________',
      '  ______ '] },

  // --- Le bal ---
  { nom: 'Le bal des colibris', idee: 'Tout le monde danse la valse d\'Anatole, la tête en bas : la ronde tourne autour de la piste, les timides attendent dans les coins qu\'on vienne les inviter.', couleurs: 5, coups: 24, envers: true, buts: { flies: true, cages: true },
    plan: [
      _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _,
      ' _______ ',
      '  _____  '],
    sur: ['KKK...KKK', 'KKKb.bKKK', 'kk.....kk', '.b.....b.', 'b.b...b.b', '.b.....b.', '...b.b...', '.b..b..b.', N, N, N] },

  // 20. GARDIEN
  { nom: 'Sa Majesté Tête-Bêche tranche', idee: 'Une couronne en haut, une couronne en bas : l\'arbitre n\'a jamais su où était l\'endroit. Polis ses deux couronnes, et sers-lui tes plus beaux bonbons : égalité !', couleurs: 5, coups: 24, envers: true, buts: { boss: 20, jelly: true },
    plan: [
      '_ __ __ _',
      '_________',
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      '_________',
      '_ __ __ _'],
    fond: ['J.JJ.JJ.J', 'JJJJJJJJJ', N, N, N, N, N, N, N, 'jjjjjjjjj', 'J.JJ.JJ.J'] },
];
