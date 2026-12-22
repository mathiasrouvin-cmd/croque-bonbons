// Chapitre 32 « Collines Brioche » (621 à 640) : le grand réveil des géants.
// Tous les cent ans, les géants couchés sur les collines se réveillent affamés. Au village, on livre les sirops et on
// cherche la clé du fournil (621-626), on cuit et on réveille les dormeurs un par un (627-633), puis on prépare le
// banquet (634-638) et on sert l'Ogresse (639-640). Géants = les dormeurs ; flacons = les sirops de leur petit déjeuner.
// Un géant posé au fond d'une colonne sert de sol : les flacons tiennent sur son ventre et descendent quand il se lève.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export default [
  // --- L'aube : le village se prépare ---
  { nom: 'Livraison au village', idee: 'Trois maisons, trois commandes de sirop : aligne la bonne couleur juste devant la bonne porte.', couleurs: 5, coups: 16, buts: { vases: true },
    plan: [
      ' _  _  _ ',
      _, _, _, _, _, _, _,
      '_d__c__a_',
      'ddcccccaa',
      'ddcccccaa'] },

  { nom: 'Le berger couché dans les blés', idee: 'Il dort de tout son long, son chien contre lui : ramasse le jaune des blés le plus près possible de ses côtes.', couleurs: 5, coups: 22, buts: { giants: true, collect: { 2: 60 } },
    plan: [
      '         ',
      '_  _ _  _',
      _, _, _, _, _, _, _, _,
      '         '],
    geants: [[1, 5, 5, 3, 14], [6, 6, 2, 2, 8]] },

  { nom: 'Petit déjeuner au lit', idee: 'Les sirops tiennent en équilibre sur son ventre : sers-les là-haut, ou réveille-le pour qu\'ils glissent à portée de main.', couleurs: 5, coups: 19, buts: { vases: true, giants: true },
    plan: [
      '     ___ ',
      '   ______',
      _, _, _,
      'dd_______',
      'dddaa____',
      _, _, _,
      '         '],
    geants: [[0, 7, 5, 3, 14]] },

  { nom: 'La clé sous les sacs de farine', idee: 'Le fournil est fermé et les clés ont roulé sous les sacs : le tas de gauche cache deux clés mais il est plus dur, choisis par où commencer.', couleurs: 5, coups: 18, buts: { keys: true, jelly: true },
    plan: [
      _,
      _,
      '_____GGGG',
      '_____GGGG',
      '_____GGGG',
      '_____GGGG',
      _,
      _,
      '333___222',
      '333___222',
      'K3K___K2K'],
    fond: [N, N, '.....JJJJ', '.....JJJJ', '.....JJJJ', '.....JJJJ', N, N, N, N, N] },

  { nom: 'La pâte monte, monte…', idee: 'Tout gonfle vers la voûte du four : la croûte bouche le milieu, les sirops collent aux bords, choisis ton côté.', couleurs: 5, coups: 22, envers: true, buts: { vases: true, crates: true },
    plan: [
      '  33333  ',
      ' b33333e ',
      'bb_333_ee',
      'bb_____ee',
      'b_______e',
      _, _, _, _,
      ' _______ ',
      '         '] },

  { nom: 'Le troupeau traverse la route', idee: 'Deux files de moutons emmitouflés passent en sens contraires devant la grosse barrière du pré : tonds en haut, mais ouvre-la avant la fin.', couleurs: 5, coups: 21, buts: { cages: true, crates: true },
    plan: [
      '         ',
      ' _______ ',
      _,
      _,
      ' _______ ',
      ' _______ ',
      _,
      _,
      _,
      '333333333',
      '33 333 33'],
    sur: [N, N, N, 'KKKK.KKKK', N, N, 'KKKK.KKKK', N, N, N, N],
    tapis: [[3, 1], [6, -1]] },

  // 7. DIFFICILE
  { nom: 'Le géant qui faisait le pont', idee: 'Il s\'est endormi en travers de la vallée : les sirops sont dessous, à l\'étroit, mais les meilleurs bonbons se fabriquent dessus.', couleurs: 5, coups: 24, buts: { giants: true, vases: true },
    plan: [
      _, _, _, _, _, _, _, _,
      '_       _',
      'aaabbbeee',
      'aaabbbeee'],
    geants: [[0, 4, 9, 2, 15]] },

  // 8. REPOS
  { nom: 'La brioche à tête', idee: 'La première est pour toi : dore-la en jaune et en rouge, sans te presser.', couleurs: 5, coups: 17, buts: { collect: { 0: 68, 2: 68 } },
    plan: [
      '   ___   ',
      '  _____  ',
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  '] },

  // --- Le matin : on réveille les dormeurs ---
  { nom: 'Les trois frères ronfleurs', idee: 'Petit, moyen et grand, chacun sur son matelas : lève-les en passant par les ruelles, puis secoue les draps.', couleurs: 5, coups: 25, buts: { giants: true, jelly: true },
    plan: [_, _, _, _, _, _, _, _, _, _, _],
    geants: [[0, 8, 2, 3, 7], [3, 6, 2, 5, 11], [6, 4, 3, 7, 15]],
    fond: [N, N, N, N, '......jjj', '......jjj', '...jj.jjj', '...jj.jjj', 'jj.jj.jjj', 'jj.jj.jjj', 'jj.jj.jjj'] },

  // 10. GRAND TABLEAU
  { nom: 'La colline qui respire', idee: 'Tête, ventre et pieds : la colline est un géant, et le village est bâti dessus ! Fais descendre les maisons en douceur.', couleurs: 5, coups: 26, buts: { giants: true, vases: true },
    plan: [
      '_  ___  _',
      _, _, _,
      '____b____',
      '__c_b_d__',
      '__ccbdd__',
      _, _, _, _],
    geants: [[0, 8, 2, 3, 8], [2, 7, 5, 4, 14], [7, 6, 2, 5, 10]] },

  { nom: 'Une abeille sur le nez', idee: 'L\'essaim agace le dormeur, qui serre les poings : les alignements coincés entre sa tête et ses mains chatouillent les deux.', couleurs: 5, coups: 19, buts: { flies: true, giants: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, '..b...b..', N, '.b.....b.', N, 'b.......b', N, N, '...b.b...', '..b...b..', N],
    geants: [[3, 2, 3, 4, 15], [0, 6, 2, 2, 11], [7, 6, 2, 2, 11]] },

  { nom: 'Le clafoutis du centenaire', idee: 'Les cerises se posent sur les sirops et n\'iront pas plus loin : vide d\'abord les colonnes où elles sont tombées.', couleurs: 5, coups: 21, cerises: 4, buts: { cherries: 4, vases: true },
    plan: [
      '         ',
      ' _______ ',
      _, _, _, _, _, _,
      'bb_____ee',
      'bbbccceee',
      'bbbccceee'] },

  // 13. DIFFICILE
  { nom: 'Coincé dans la porte du four', idee: 'Rien ne t\'oblige à le réveiller : faufile-toi dans les deux passages étroits, ou dépense des coups pour le lever et élargir les deux.', couleurs: 5, coups: 20, buts: { vases: true },
    plan: [
      _, _, _, _, _, _, _,
      'a_______e',
      'aa_____ee',
      'aa_____ee',
      'aa_____ee'],
    geants: [[2, 4, 5, 7, 12]] },

  // --- L'après-midi : tout le monde au fournil ---
  // 14. REPOS
  { nom: 'Pétrir à deux mains', idee: 'Un grand saladier rien que pour toi : croise les alignements en L ou en T pour faire lever la pâte.', couleurs: 5, coups: 20, buts: { special: { w: 5 }, collect: { 1: 50 } },
    plan: [
      '         ',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  '] },

  { nom: 'Le boulanger s\'est endormi', idee: 'Les pains vont brûler ! Sauve les plus pressés, et profite de chacun pour donner un coup de coude au dormeur.', couleurs: 5, coups: 22, meche: 9, buts: { timers: true, giants: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _, _, _,
      '__     __'],
    sur: [N, N, '.t..t..t.', N, N, N, 't.......t', N, 't.......t', N, N],
    geants: [[2, 5, 5, 3, 15]] },

  { nom: 'Un ronflement soulève la grange', idee: 'Deux compères soufflent si fort que les nids se coincent derrière les poutres : casse-les pour les œufs, leurs surprises aident à réveiller les dormeurs.', couleurs: 5, coups: 20, envers: true, buts: { eggs: true, giants: true },
    plan: [
      '3F3F3F3F3',
      '333333333',
      '3_______3',
      _, _, _, _, _, _, _,
      '__     __'],
    geants: [[0, 6, 4, 3, 14], [5, 6, 4, 3, 14]] },

  // 17. SUPER DIFFICILE
  { nom: 'Le banquet des cent ans', idee: 'Deux invités ronflent déjà à table : la nappe de bois couvre trois sirops, elle est plus épaisse au milieu, perce-la là où tu tiens la bonne couleur.', couleurs: 5, coups: 22, buts: { giants: true, vases: true, crates: true },
    plan: [
      _, _, _, _, _, _, _,
      '222333222',
      'dddcccaaa',
      'dddcccaaa',
      '         '],
    geants: [[0, 3, 2, 4, 15], [7, 3, 2, 4, 15]] },

  // 18. REPOS
  { nom: 'Le mouton dans les nuages', idee: 'Allonge-toi dans l\'herbe et regarde : ce nuage a une tête et quatre pattes. Souffle dessus.', couleurs: 5, coups: 16, buts: { jelly: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _, _, _,
      _,
      '         '],
    fond: [
      N,
      '..JJJJ...',
      '.JJJJJJ..',
      'JJJJJJJJJ',
      'JJJJJJJJJ',
      'JJJJJJJ..',
      '.JJJJJJ..',
      '.J.JJ.J..',
      '.J.JJ.J..',
      N, N] },

  // --- Le soir : à table ! ---
  { nom: 'Le chariot de sirops', idee: 'Le chariot passe sous le nez de deux gourmands assoupis : attends chaque sirop à une place libre, ou lève un géant pour en gagner.', couleurs: 5, coups: 20, buts: { vases: true, giants: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _, _,
      'c_d___d_c',
      'adcaeacda'],
    geants: [[1, 5, 2, 4, 12], [6, 5, 2, 4, 12]],
    tapis: [[10, 1]] },

  // 20. GARDIEN
  { nom: 'L\'Ogresse au petit creux', idee: 'Enfin debout, et elle a cent ans de faim ! Débouche ses deux carafes de sirop et gave-la de bonbons spéciaux.', couleurs: 5, coups: 19, buts: { boss: 24, vases: true },
    plan: [
      '   ___   ',
      '_ _____ _',
      _, _, _, _, _, _,
      'cc_____bb',
      'ccc___bbb',
      'ccc   bbb'] },
];
