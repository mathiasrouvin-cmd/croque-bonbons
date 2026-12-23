// Chapitre 94 « Anneaux Gomme » (1861 à 1880) : la boule de gomme qui devait bien finir par revenir.
// Autour de la planète, tout est élastique : ce qu'on lance revient toujours, on ne sait juste jamais quand. Modestine tient la dernière station-service avant le grand vide (1),
// et personne ne s'y arrête. Un soir d'ennui, elle fait tomber sa seule boule de gomme rose. Boing ! Une flaque de cacao, et la voilà partie (2). Le chapitre suit ce rebond, d'un seul trait :
// le pneu de la dépanneuse (3), le manège d'astéroïdes (4), un dessous de banquette (5), le trampoline (6), la boutique d'Opaline, bijoutière d'anneaux (7), les bulles (8),
// le doigt trop dodu d'une petite lune (9). De là-haut on voit toute la planète (10). Puis un élastique tendu (11), le bar à cerises (12), l'anneau cassé (13), une pause (14), le lave-fusée (15), la vitrine (16).
// La boule colle un peu : à chaque bond elle emporte un petit quelque chose, et chacun court derrière, pas pour se plaindre, mais pour la rendre à qui l'a perdue (17).
// Alors, quand elle fait demi-tour (18), toute la planète arrive avec elle : Modestine n'a jamais vu autant de clients (19) ! Et la boule, devenue énorme, éclate en gomme pour tout le monde (20).
// Flacons = sirop des pompes, émaux et perles de la bijoutière ; chocolat = cacao qui colle ; géants = astéroïdes et lunes ; monde à l'envers = quand la boule rebondit au plafond.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export default [
  // --- La boule s'échappe ---
  { nom: 'Le plein, et personne au volant', idee: 'Cinq pompes, cinq sirops, et pas un client depuis des mois : chaque pompe ne répond qu\'à sa couleur, commence par celle que tes bonbons te proposent.', couleurs: 5, coups: 18, buts: { vases: true },
    plan: [
      _, _,
      ' _______ ',
      ' _______ ',
      _, _, _,
      'a_b_c_d_e',
      'a_b_c_d_e',
      'a_b_c_d_e',
      'a_b_c_d_e'] },

  { nom: 'Plouf, dans la flaque de cacao', idee: 'La boule rose tombe en plein dans le cacao, qui déborde de son trottoir doré : mange la flaque avant qu\'elle grimpe, le trottoir peut attendre.', couleurs: 5, coups: 24, buts: { choco: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '__XXXXX__',
      '33XXXXX33',
      '333XXX333',
      '222222222'] },

  { nom: 'Boing sur le gros pneu', idee: 'Le pneu de la dépanneuse est rempli de sirop : perce sa gomme dorée du côté de la couleur que tu as déjà sous la main.', couleurs: 5, coups: 25, buts: { vases: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '__33333__',
      '_33bce33_',
      '_3bbcee3_',
      ' 33bce33 ',
      '  33333  '] },

  { nom: 'Le manège d\'astéroïdes', idee: 'Trois gros cailloux montent et descendent, et le plancher tourne avec ses gobelets de sirop : use un caillou en guettant la couleur qui passe dessous.', couleurs: 5, coups: 20, buts: { giants: true, vases: true },
    plan: [
      '    _    ',
      '  _____  ',
      _, _, _, _, _, _, _,
      'aa_bcd_ee',
      'aab_c_dee'],
    geants: [[0, 3, 2, 3, 15], [4, 5, 1, 3, 12], [7, 3, 2, 3, 15]], tapis: [[10, 1]] },

  { nom: 'Collé sous la banquette', idee: 'Au plafond, un vieux chewing-gum au cacao retient des fioles de sirop rose : décolle-le par un bout, sinon il s\'étire jusqu\'à l\'autre.', couleurs: 5, coups: 18, envers: true, buts: { choco: true, vases: true },
    plan: [
      'bbbbbbbbb',
      'bbb333bbb',
      '33XXXXX33',
      'XXX___XXX',
      _, _, _, _,
      '___   ___',
      '___   ___',
      '__     __'] },

  { nom: 'Le trampoline du terrain vague', idee: 'La toile s\'est creusée sous mille rebonds et ses deux pieds sont en or : lisse la toile d\'abord, ou dégage les pieds pour avoir de la place ?', couleurs: 5, coups: 27, buts: { jelly: true, crates: true },
    plan: [
      ' _     _ ',
      '___   ___',
      _, _, _, _,
      '_________',
      '3_______3',
      '33_____33',
      '33_____33',
      '33     33'],
    fond: [N, N, N, N, N, 'jj.....jj', '.JJ...JJ.', '..JJJJJ..', '...JJJ...', N, N] },

  // 7. DIFFICILE
  { nom: 'Opaline et ses tiroirs à bagues', idee: 'La bijoutière a perdu ses trois clés au fond des émaux : vide un pot de couleur, puis l\'autre, et garde des coups pour épousseter les tiroirs.', couleurs: 5, coups: 18, buts: { keys: true, vases: true, jelly: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      'GG3___3GG',
      'GG33333GG',
      'GGbbceeGG',
      'GGbbceeGG',
      'GGK3K3KGG'],
    fond: [N, N, N, N, N, N, 'jj.....jj', 'jj.....jj', 'jj.....jj', 'jj.....jj', 'jj.....jj'] },

  // 8. REPOS
  { nom: 'Une bulle qui fait une bulle', idee: 'La petite gonfle, la grosse suit, et la boule roule de l\'une à l\'autre : du rose et du bleu, sans se presser.', couleurs: 5, coups: 18, envers: true, buts: { collect: { 1: 62, 4: 62 } },
    plan: [
      ' ___     ',
      '_____    ',
      '_____    ',
      '_____ __ ',
      ' ________',
      '  _______',
      '  _______',
      '  _______',
      '  _______',
      '  _______',
      '   _____ '] },

  { nom: 'Une bague pour la petite lune', idee: 'Elle a voulu l\'essayer, et maintenant la bague au cacao ne passe plus dans un sens ni dans l\'autre : mange l\'anneau, ou fais maigrir la lune ?', couleurs: 5, coups: 20, buts: { giants: true, choco: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '__X___X__',
      '_XX___XX_',
      '_XX___XX_',
      '_3XXXXX3_',
      '_33XXX33_'],
    geants: [[3, 5, 3, 4, 15]] },

  // 10. LE GRAND TABLEAU
  { nom: 'Vu d\'en haut, tout est rond', idee: 'Au sommet du bond, voilà la planète entière, son grand anneau penché, ses deux lunes et les lumières de la ville : polis l\'anneau d\'un bout à l\'autre, ou libère un astre pour y passer ?', couleurs: 5, coups: 21, buts: { giants: true, jelly: true, vases: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _, _, _, _,
      'edcbabcde'],
    fond: [N, '.......JJ', '......JJJ', '.....JJJ.', '......J..', '......J..', '..J......', '.JJJ.....', 'JJJ......', 'JJ.......', N],
    geants: [[3, 4, 3, 3, 15], [1, 2, 2, 2, 10], [6, 7, 2, 2, 10]] },

  // --- Tout le monde court derrière ---
  { nom: 'L\'élastique tendu aux quatre coins', idee: 'Il tient par ses quatre bouts et son nœud est au milieu : tranche le nœud, ou lâche un coin après l\'autre ?', couleurs: 5, coups: 20, buts: { cages: true },
    plan: [
      _, _, _, _, _, _, _, _, _, _,
      '         '],
    sur: [N, 'KK.....KK', '.KK...KK.', '..KK.KK..', '..KKKKK..', '..KKKKK..', '..KK.KK..', '.KK...KK.', 'KK.....KK', N, N] },

  { nom: 'Le bar des cerises qui rebondissent', idee: 'On les lance par terre, elles sortent par le toit ! Mais le toit est tout collé de cacao : ouvre une cheminée à la fois, et n\'en laisse aucune se reboucher.', couleurs: 5, coups: 24, envers: true, cerises: 4, buts: { cherries: 4, choco: true },
    plan: [
      '33XX3XX33',
      '33XX3XX33',
      '_3XX_XX3_',
      _, _, _, _, _,
      ' _______ ',
      ' ___ ___ ',
      '  _   _  '] },

  // 13. DIFFICILE
  { nom: 'L\'anneau s\'est cassé net', idee: 'D\'un côté la soudure rouge attend dans ses flacons, de l\'autre le cacao fuit par la fente : colmate la fuite tout de suite, le rouge ne bougera pas.', couleurs: 5, coups: 23, buts: { vases: true, choco: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '____ ____',
      '____ ____',
      _, _,
      '____ ____',
      'aa__ __XX',
      'aa33 33XX',
      'aa33 33XX'] },

  // 14. REPOS
  { nom: 'Trois minutes assise sur l\'anneau', idee: 'La boule s\'est arrêtée pour admirer la vue, alors toi aussi : des rayés pour les étoiles filantes, des gros paquets pour les faire claquer.', couleurs: 5, coups: 21, buts: { special: { r: 8, w: 4 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      _, _,
      ' _______ ',
      '  _____  '] },

  { nom: 'Le lave-fusée à gros rouleaux', idee: 'La mousse part du plafond, au-dessus de trois gros rouleaux, et la crasse dorée s\'est tassée en bas : pousse les rouleaux pour savonner aussi ce qu\'ils cachent.', couleurs: 5, coups: 21, buts: { jam: 82, giants: true, crates: true },
    plan: [
      '   ___   ',
      _, _, _, _, _, _, _, _,
      '33_____33',
      '333333333'],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N],
    geants: [[3, 2, 3, 1, 12], [1, 4, 2, 4, 15], [6, 4, 2, 4, 15]], tapis: [[8, 1]] },

  { nom: 'Le collier de la vitrine', idee: 'La boule traverse la boutique et tout tombe derrière le collier : ôte ses perles pour retrouver les deux boucles d\'oreilles et le pendentif.', couleurs: 5, coups: 23, buts: { vases: true, treasures: true },
    plan: [
      ' __   __ ',
      '___   ___',
      _, _, _, _,
      'c_______c',
      'cc_____cc',
      'ccb___bcc',
      '3bbb_bbb3',
      '333beb333'],
    fond: [N, N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', '...JJJ...', '...JJJ...', '...JJJ...'],
    tresors: [[0, 6, 2, 2], [7, 6, 2, 2], [3, 8, 3, 3]] },

  // 17. SUPER DIFFICILE
  { nom: 'Rendez-lui sa boule !', idee: 'Opaline, la petite lune et la dépanneuse courent derrière, et tout ce monde se coince au plafond : contiens le cacao, il cache la clé qui ouvre les deux voies de secours.', couleurs: 5, coups: 19, envers: true, buts: { keys: true, choco: true, vases: true, giants: true },
    plan: [
      'bb33K33ee',
      'bb3XXX3ee',
      'bbXXXXXee',
      _,
      'GG_____GG',
      'GG_____GG',
      'GG_____GG',
      _, _,
      ' _______ ',
      '  _____  '],
    geants: [[3, 4, 3, 3, 15]] },

  // --- Ce qu'on lance revient toujours ---
  // 18. REPOS
  { nom: 'Et là, elle fait demi-tour', idee: 'L\'élastique du ciel est tendu au maximum, il ne peut plus que la ramener : du rose et du jaune pour le voyage du retour.', couleurs: 5, coups: 21, buts: { collect: { 1: 66, 2: 66 } },
    plan: [
      '_______  ',
      '________ ',
      _,
      '     ____',
      '     ____',
      '     ____',
      '     ____',
      _,
      _,
      '________ ',
      '_______  '] },

  { nom: 'Quatre fusées devant la pompe', idee: 'Des clients, enfin, et tous en même temps ! Fais avancer une fusée pour atteindre les sirops, ou sers d\'abord ceux du passage ?', couleurs: 5, coups: 23, buts: { giants: true, vases: true, crates: true },
    plan: [
      '  _   _  ',
      ' ___ ___ ', _, _, _, _, _, _,
      '2222_2222',
      'aabb_ddee',
      'aabb_ddee'],
    geants: [[1, 4, 1, 3, 9], [3, 2, 1, 3, 9], [5, 2, 1, 3, 9], [7, 4, 1, 3, 9]] },

  // 20. GARDIEN
  { nom: 'La Boule grosse comme une lune', idee: 'La revoilà ! Elle a tant collé en route qu\'elle bouche tout le ciel de la station : fais-la éclater à coups de bonbons spéciaux, il y aura de la gomme pour tout le monde.', couleurs: 5, coups: 20, envers: true, buts: { boss: 24, vases: true, choco: true, crates: true },
    plan: [
      '  bbbbb  ',
      ' bXXXXXb ',
      '33XXXXX33',
      '33_____33', _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '] },
];
