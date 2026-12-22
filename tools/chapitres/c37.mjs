// Chapitre 37 « Bocage Cassis » (721 à 740) : la confiture qui fait tomber vers le haut.
// Une sorcière confiturière a renversé une bassine de cassis enchanté : dans le bocage, les œufs s'envolent des nids et vont
// se coincer sous les branches. Groseille la hérissonne remonte le chemin creux, pré après pré, pour les faire éclore.
// 1-3 la haie et la bassine, 4-6 le chemin creux, 7 les ronces, 8 pause, 9 la chouette, 10 le vieux chêne, 11-12 les prés,
// 13 la cave aux bocaux, 14 pause, 15-16 la nuit chez la sorcière, 17 le laboratoire, 18 pause, 19 le balai, 20 la sorcière.
// envers = l'enchantement (tout monte) ; œufs à deux coups = les nids ; caisses = bois et talus ; géants = ceux qui dorment.
const V = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export default [
  // --- Le soir : la bassine se renverse ---
  { nom: 'Le nid du rouge-gorge', idee: 'Un seul grand nid au creux de la haie : cueille du rouge tout contre lui, les œufs éclosent en même temps.', couleurs: 5, coups: 15, buts: { eggs: true, collect: { 0: 80 } },
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _, _, _,
      '__F___F__',
      '__FFFFF__',
      '  _____  ',
      '   ___   '] },

  { nom: 'La bassine renversée', idee: 'Le cassis enchanté coule vers le ciel : pars des deux anses de la bassine, fais-le grimper et soulève le couvercle de bois qui l\'arrête.', couleurs: 5, coups: 20, envers: true, buts: { jam: 75, crates: true },
    plan: [
      '         ',
      ' 2222222 ',
      '222222222',
      _, _, _, _, _,
      _,
      ' _______ ',
      '  _____  '],
    fond: [V, V, V, V, V, V, V, V, V, '..c...c..', V] },

  { nom: 'Les nids sous la branche', idee: 'Trois nids pendent à la branche comme des lampions, le plus long au milieu : fais tomber l\'écorce autour, puis essuie la rosée.', couleurs: 5, coups: 17, envers: true, buts: { eggs: true, jelly: true },
    plan: [
      'FF2FFF2FF',
      'FF2FFF2FF',
      '222FFF222',
      _, _, _, _, _, _,
      ' _______ ',
      '         '],
    fond: ['JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', '..JJJJJ..', V, V, V, V, V, V, V] },

  // --- La nuit tombe : le chemin creux ---
  { nom: 'Le chemin creux', idee: 'Un sentier étroit entre deux talus, et des œufs tombés tout au bout : descends droit au but, ou élargis d\'abord le passage ?', couleurs: 5, coups: 18, buts: { eggs: true, crates: true },
    plan: [
      '         ',
      _, _, _, _, _,
      '222___222',
      '222___222',
      '222FFF222',
      '222FFF222',
      '   FFF   '] },

  { nom: 'Quatre boules de piquants', idee: 'Quatre hérissons roulés en boule sur leur tas de feuilles : un alignement dans l\'allée du milieu en chatouille deux à la fois.', couleurs: 5, coups: 22, envers: true, buts: { giants: true, jelly: true },
    plan: [
      '         ',
      _, _, _, _, _, _, _, _, _,
      '         '],
    fond: [V, V, '.jjj.jjj.', '.jjj.jjj.', '.jjj.jjj.', V, '.jjj.jjj.', '.jjj.jjj.', '.jjj.jjj.', V, V],
    geants: [[1, 2, 3, 3, 9], [5, 2, 3, 3, 9], [1, 6, 3, 3, 9], [5, 6, 3, 3, 9]] },

  { nom: 'L\'échelle de la cabane perchée', idee: 'La cabane est là-haut, l\'échelle est en bas : fabrique tes rayés verticaux au pied de l\'arbre, ils perceront le toit.', couleurs: 5, coups: 18, envers: true, buts: { crates: true, treasures: true },
    plan: [
      '   222   ',
      '  22222  ',
      ' 2222222 ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      _],
    fond: [V, V, V, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', V, V, V, V, V],
    tresors: [[1, 3, 2, 3], [3, 4, 3, 2], [6, 3, 2, 3]] },

  // 7. DIFFICILE
  { nom: 'La haie qui repousse', idee: 'La haie de ronces repousse dès qu\'on l\'oublie, et les œufs sont derrière le talus : creuse vers eux, ou arrache d\'abord toutes les ronces ?', couleurs: 5, coups: 18, buts: { choco: true, eggs: true },
    plan: [
      '         ',
      ' _______ ',
      _, _, _, _,
      'XXXXXXXXX',
      '333333333',
      '333333333',
      'FFFFFFFFF',
      'FFFF FFFF'] },

  // 8. REPOS
  { nom: 'Une tartine au clair de lune', idee: 'Pause sur le talus : une large tartine, du cassis bleu et de la framboise rose à volonté.', couleurs: 5, coups: 18, buts: { collect: { 1: 78, 4: 78 } },
    plan: [
      ' ___ ___ ',
      _, _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '         '] },

  { nom: 'Maman chouette couve', idee: 'Elle ne bougera pas de son nid sans raison : attrape les œufs qui dépassent sur les côtés, ou réveille-la pour atteindre les autres.', couleurs: 5, coups: 21, buts: { giants: true, eggs: true },
    plan: [
      '         ',
      _, _, _, _, _, _, _, _,
      '_FFFFFFF_',
      '_FFFFFFF_'],
    geants: [[2, 4, 5, 5, 15]] },

  // 10. GRAND TABLEAU
  { nom: 'Le vieux chêne têtard', idee: 'Tous les œufs envolés du bocage sont coincés dans sa ramure : la sève monte par le tronc, choisis la branche à secouer d\'abord.', couleurs: 5, coups: 21, envers: true, buts: { eggs: true, crates: true },
    plan: [
      '  33333  ',
      ' 3FF3FF3 ',
      '3FF333FF3',
      '3F3___3F3',
      _,
      _,
      ' _______ ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '___ _ ___'] },

  // --- Le cœur de la nuit : de pré en pré ---
  { nom: 'Le bal des vers luisants', idee: 'Les vers luisants dansent au-dessus du fossé ; en bas, les bogues de châtaignes tiennent leurs bonbons prisonniers.', couleurs: 5, coups: 20, buts: { flies: true, cages: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _,
      '___   ___'],
    sur: [V, '..b.b.b..', '.b.b.b.b.', '..b.b.b..', '.b.....b.', V, V, V, 'KKK...KKK', 'KKKK.KKKK', 'KKK...KKK'] },

  { nom: 'Les quatre prés', idee: 'Quatre prés, quatre haies, quatre passages : les bonbons spéciaux fabriqués dans un pré servent à nettoyer celui d\'à côté.', couleurs: 5, coups: 24, envers: true, buts: { jelly: true },
    plan: [
      '____ ____',
      '____ ____',
      '_________',
      '____ ____',
      '____ ____',
      '  _   _  ',
      '____ ____',
      '____ ____',
      '_________',
      '____ ____',
      '____ ____'],
    fond: ['JJJ...JJJ', 'JJJ...JJJ', V, V, V, V, V, V, V, 'JJJ...JJJ', 'JJJ...JJJ'] },

  // 13. DIFFICILE
  { nom: 'La cave aux bocaux', idee: 'Les bocaux flottent au plafond, chaque couleur dans son casier, derrière des volets cloués : les œufs calés dessous t\'aideront à les ouvrir.', couleurs: 5, coups: 17, envers: true, buts: { vases: true, eggs: true },
    plan: [
      'bFb3e3dFd',
      'bbb3e3ddd',
      '333333333',
      'FF22222FF',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '         '] },

  // 14. REPOS
  { nom: 'Les ornières du tracteur', idee: 'Deux longues traces de roues dans la terre molle : des lignes de quatre, encore et encore, pour des rayés à la pelle.', couleurs: 5, coups: 18, buts: { special: { r: 10 } },
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      '____ ____',
      '____ ____',
      '____ ____'] },

  // --- Chez la sorcière ---
  { nom: 'Les œufs à la minute', idee: 'La sorcière a mis ses sabliers à chauffer sous ses deux fours à œufs : par lequel commencer, et quel sablier te presse le plus ?', couleurs: 5, coups: 18, envers: true, meche: 10, buts: { timers: true, eggs: true },
    plan: [
      '3FF3_3FF3',
      '3FF3_3FF3',
      '3333_3333',
      '2222_2222', _, _, _, _, _,
      '  _____  ',
      '  _____  '],
    sur: [V, V, V, V, '.t..t..t.', V, 't.......t', V, V, '..t...t..', V] },

  { nom: 'La marmite indécise', idee: 'Le bouillon change de couleur à chaque coup : lis la prochaine teinte pour vider les étagères de fioles.', couleurs: 5, coups: 19, buts: { vases: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      'aad___dcc',
      'aaddeddcc',
      'aaddeddcc',
      'aaddeddcc'],
    sur: [V, V, V, '..mmmmm..', '..mmmmm..', V, V, V, V, V, V] },

  // 17. SUPER DIFFICILE
  { nom: 'Le laboratoire de cassis', idee: 'Le cacao brûlé colle au plafond, les œufs sont pris dedans et le bois bouche les coins : que faire tomber avant que tout déborde ?', couleurs: 5, coups: 22, envers: true, buts: { choco: true, eggs: true, crates: true },
    plan: [
      '3FFFFFFF3',
      '33FXXXF33',
      '33XXXXX33',
      '3333_3333', _, _, _, _,
      ' _______ ',
      '  _____  ',
      '         '] },

  // 18. REPOS
  { nom: 'Les cassis s\'envolent', idee: 'Pause rêveuse : les fruits montent comme des bulles, ouvre-leur simplement le ciel.', couleurs: 5, coups: 18, envers: true, cerises: 7, buts: { cherries: 7 },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   '] },

  // --- L'aube : le sortilège se défait ---
  { nom: 'Le balai s\'emballe', idee: 'Le balai file au plafond en emportant les œufs : déchire les toiles d\'araignée du grenier, puis guette ceux qui passent.', couleurs: 5, coups: 19, envers: true, buts: { eggs: true, cages: true },
    plan: [
      'FF_FFF_FF',
      _, _, _, _, _, _,
      ' _______ ',
      '   ___   ',
      '  _____  ',
      '  _____  '],
    sur: [V, 'KKKKKKKKK', 'KKKKKKKKK', 'KKKKKKKKK', V, V, V, V, V, V, V],
    tapis: [[0, 1]] },

  // 20. GARDIEN
  { nom: 'La Sorcière confiturière', idee: 'Elle touille à l\'envers et cache les derniers œufs sous son chapeau pointu : fouille-le pour t\'armer, ou chatouille-la tout de suite ?', couleurs: 5, coups: 18, envers: true, buts: { boss: 24, eggs: true },
    plan: [
      '   3F3   ',
      '  33F33  ',
      ' 333F333 ',
      '333FFF333',
      '333333333', _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  '] },
];
