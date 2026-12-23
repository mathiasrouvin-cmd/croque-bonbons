// Chapitre 84 « Rempart Croquant » (1661 à 1680) : le message qui se déformait de tour en tour.
// Ce matin, à la tour une, le cuisinier Bolo a mis à cuire une énorme marmite, et il a fait crier vers l'autre bout du rempart : « CE SOIR, DES ŒUFS POUR TOUS ! »
// Le message file de tour en tour, par tambour, fumée, drapeaux et pigeons… et chaque sentinelle l'entend un peu de travers. « Des BŒUFS PARTOUT ! », puis « C'est NOIR,
// des bœufs partout ! », puis « C'est noir, des YEUX partout ! » Suyin, dix ans, la plus jeune des messagères, l'a entendu partir juste : elle court derrière pour le rattraper,
// avec Pompon, un mouton qui s'arrête à chaque touffe d'herbe. La tour une, la marmite, les tambours (1-3), le troupeau, la fumée, les créneaux (4-6), le mur de séparation (7),
// Pompon broute (8), les drapeaux (9), la muraille entière (10), des yeux dans la brume (11), le tambour géant (12), les greniers (13), les feux (14), les pigeons (15).
// Au bout, on colmate au riz gluant et on barricade la Porte aux Mille Clous (16-17), on se cache sous les casques (18)… Tiens, ça sent bon (19).
// Et le monstre arrive : tout noir, avec des yeux partout. C'est la marmite de Bolo, pleine d'œufs. Le dernier message était presque juste (20) !
// Œufs = les œufs de Bolo ; prisons = laine, couvercles et clous ; géants = tambours ; abeilles = pigeons voyageurs.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Le message part ---
  { nom: 'La tour une crie très fort', idee: '« CE SOIR, DES ŒUFS POUR TOUS ! » Le message est parti, et Suyin aussi : prends la clé au pied de la tour, elle ouvre les deux guérites à balayer.', couleurs: 5, coups: 17, buts: { keys: true, jelly: true },
    plan: [
      '_ _ _ _ _',
      _, _, _, _,
      'GG_____GG',
      'GG_____GG',
      'GG_____GG',
      'GG_____GG',
      ' _33333_ ',
      ' _33K33_ '],
    fond: [N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N] },

  { nom: 'La marmite de Bolo', idee: 'Bolo a vu grand : il y a des œufs pour tout le rempart. Le dessus est à portée de main, mais le fond ne se touche qu\'en ébréchant la marmite.', couleurs: 5, coups: 17, buts: { eggs: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _,
      '33_____33',
      '3FFFFFFF3',
      '33FFFFF33',
      '33FFFFF33',
      '333FFF333',
      ' 3333333 '] },

  { nom: 'Des bœufs partout, vraiment ?', idee: 'Boum, boum ! Les tambours couvrent la voix : « œufs pour tous » devient « bœufs partout ». Fais-les taire, celui du haut gêne les deux autres.', couleurs: 5, coups: 18, buts: { giants: true, eggs: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _, _,
      '333___333',
      'FFF___FFF',
      'FFF___FFF'],
    geants: [[3, 2, 3, 2, 15], [0, 5, 3, 2, 15], [6, 5, 3, 2, 15]] },

  // --- Le chemin de ronde ---
  { nom: 'Un troupeau sur le chemin de ronde', idee: 'Tout le troupeau s\'est couché au pied de la pente, et la clé de l\'enclos est dessous : réveille les moutons du bord, ou vise la clé d\'abord ?', couleurs: 5, coups: 20, buts: { cages: true, keys: true },
    plan: [
      '___      ',
      '_____    ',
      '_______  ',
      _, _, _,
      '______GGG',
      '______GGG',
      '______GGG',
      '3_____GGG',
      'K3____GGG'],
    sur: [N, N, N, N, N, 'KKKKK....', 'KKKKKK...', 'KKKKKK...', N, '..KKKK...', '..KKKK...'] },

  { nom: 'La fumée fait des fautes', idee: 'Deux colonnes de fumée, et tout monte avec elles. On devait lire « ce soir », on lit « c\'est noir » : ouvre un conduit à la fois.', couleurs: 5, coups: 18, envers: true, buts: { eggs: true, cages: true },
    plan: [
      'FFF   FFF',
      'FFF   FFF',
      '___   ___',
      '___   ___',
      '____ ____',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, 'KKK...KKK', 'KKK...KKK', N, N, N, N, N, N, N] },

  { nom: 'Tombées entre les créneaux', idee: 'Les clés du poste ont roulé au fond de deux créneaux, sous le goûter des gardes : élargis un créneau, ou descends tout droit ?', couleurs: 5, coups: 20, buts: { keys: true, eggs: true },
    plan: [
      '  _____  ',
      '___GGG___',
      '___GGG___',
      '___GGG___',
      _, _, _,
      '333333333',
      '33F333F33',
      '33F333F33',
      '33K333K33'] },

  // 7. DIFFICILE
  { nom: 'Deux postes qui ne se parlent pas', idee: 'Un mur du sol au plafond, un poste de chaque côté, et chacun jure qu\'il a bien entendu : il faut la clé de gauche ET celle de droite.', couleurs: 5, coups: 20, buts: { keys: true, jelly: true },
    plan: [
      '___GGG___',
      '___GGG___',
      '___GGG___',
      '___GGG___',
      '___GGG___',
      '___GGG___',
      '33_GGG_33',
      '333GGG333',
      '333GGG333',
      '333GGG333',
      'K33GGG33K'],
    fond: [N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'] },

  // 8. REPOS
  { nom: 'Pompon a vu de l\'herbe', idee: 'Le mouton de Suyin ne passe jamais devant une touffe sans s\'arrêter. Du vert pour lui, du rose pour son nez : autant souffler aussi.', couleurs: 5, coups: 20, buts: { collect: { 1: 70, 3: 70 } },
    plan: [
      V,
      '     ___ ',
      ' ________',
      _, _, _, _,
      '_______  ',
      ' ______  ',
      ' __  __  ',
      ' __  __  '] },

  // --- Les signaux ---
  { nom: 'Les drapeaux disent autre chose', idee: 'Un drapeau par couleur, et le vent les a tous emmêlés : prépare la bonne couleur juste au-dessus de sa hampe avant de tirer.', couleurs: 5, coups: 20, buts: { vases: true, crates: true },
    plan: [
      '  _____  ',
      _, _, _, _, _,
      '333___333',
      'aaa___eee',
      'aaa___eee',
      'aaaccceee',
      '   ccc   '] },

  // 10. LE GRAND TABLEAU
  { nom: 'La muraille sur ses collines', idee: 'La voilà qui ondule de colline en colline, avec ses deux tours de guet : trois clés dorment dans les vallées. Par quelle vallée descends-tu ?', couleurs: 5, coups: 24, buts: { keys: true, eggs: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      '__G___G__',
      '__G___G__',
      '__G___G__',
      _,
      '__3___3__',
      '_3F3_3F3_',
      '3FF3F3FF3',
      '3F  F  F3',
      'K   K   K'] },

  { nom: 'Des yeux dans la brume', idee: '« C\'est noir, des YEUX partout ! » Et voilà qu\'on en voit deux pour de bon : ouvre les paupières avec les clés cachées aux coins du sourire.', couleurs: 5, coups: 17, buts: { eggs: true, keys: true, jelly: true },
    plan: [
      ' _______ ',
      _,
      '_GGG_GGG_',
      '_GGG_GGG_',
      '_GGG_GGG_',
      _, _,
      '33_____33',
      '333___333',
      'FF3___3FF',
      'K3FFFFF3K'],
    fond: [N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', N, N, N, N, N, N] },

  { nom: 'Plus gros que la tour', idee: 'Pour être sûre d\'être entendue, la tour douze a construit CE tambour. Décroche les deux baguettes, ou tape dessus tout de suite ?', couleurs: 5, coups: 24, buts: { giants: true, cages: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _, _,
      '___   ___'],
    sur: [N, N, N, 'KK.....KK', 'KK.....KK', 'KK.....KK', 'KK.....KK', 'KK.....KK', N, N, N],
    geants: [[2, 4, 5, 4, 15]] },

  // 13. DIFFICILE
  { nom: 'Les greniers de la tour treize', idee: 'On cache le goûter avant l\'arrivée du monstre ! Deux greniers bien fermés, un escalier d\'une seule case entre les deux : ouvre par le toit ou par le côté.', couleurs: 5, coups: 21, buts: { eggs: true, cages: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '3333_3333',
      '3FF3_3FF3',
      '3FF3_3FF3',
      '3FF3_3FF3'],
    sur: [N, N, N, N, 'KKK...KKK', 'KKKK.KKKK', 'KKKK.KKKK', N, N, N, N] },

  // 14. REPOS
  { nom: 'Un feu sur chaque tour', idee: 'On allume les grands feux pour prévenir tout le monde : regroupe cinq bonbons pareils, il faut des boules magiques et quelques beaux rayés.', couleurs: 5, coups: 20, buts: { special: { b: 3, r: 6 } },
    plan: [
      '__  _  __',
      '__ ___ __',
      _, _, _, _, _, _, _, _,
      V] },

  { nom: 'Les pigeons ont tout mélangé', idee: 'Un mot par pigeon, et ils sont arrivés dans le désordre : attrape ceux d\'en haut pendant que les nids te retiennent les autres.', couleurs: 5, coups: 19, buts: { flies: true, eggs: true },
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '3333_3333',
      'FF33_33FF',
      'FFF3_3FFF'],
    sur: [N, N, '.b.b.b.b.', N, 'b.b.b.b.b', N, '.b.....b.', N, N, N, N] },

  // --- Au bout du rempart ---
  { nom: 'On colmate au riz gluant', idee: 'Le monstre arrive ! Vite, on bouche tout avec le meilleur mortier du monde : étale-le depuis le seau jusqu\'à l\'autre bout, brèches comprises.', couleurs: 5, coups: 22, buts: { jam: 76, crates: true },
    plan: [
      '_ _ _ _ _',
      _, _, _, _, _, _, _,
      '____33333',
      '____33333',
      '____33333'],
    fond: [N, N, N, N, N, N, N, N, N, 'cc.......', 'cc.......'] },

  // 17. SUPER DIFFICILE
  { nom: 'La Porte aux Mille Clous', idee: 'Barricadée, et les clés jetées de l\'autre côté ! Fais sauter les clous, sors les œufs du passage, et garde des coups pour astiquer la grande porte.', couleurs: 5, coups: 20, buts: { keys: true, cages: true, eggs: true, jelly: true },
    plan: [
      _, _, _,
      'GGGGGGGGG',
      'GGGGGGGGG',
      _, _, _,
      '_________',
      '33FF3FF33',
      'K33FFF33K'],
    sur: [N, N, N, N, N, N, '.K.K.K.K.', 'K.K.K.K.K', '.K.K.K.K.', N, N],
    fond: [N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, N, N] },

  // 18. REPOS
  { nom: 'Tous cachés sous un casque', idee: 'Plus personne ne bouge, sauf Pompon, qui mâche. Du rouge pour le plumet, du bleu pour la nuit qui tombe.', couleurs: 5, coups: 21, buts: { collect: { 0: 62, 4: 62 } },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '__ ___ __',
      '__     __',
      V] },

  { nom: 'Tiens, ça sent drôlement bon', idee: 'Une odeur de thé et de cannelle se faufile sous la porte. Suis-la du bout du nez jusqu\'aux œufs, en nettoyant tout son chemin.', couleurs: 5, coups: 17, buts: { jelly: true, eggs: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '333333___',
      '333333___',
      'FFFF33___',
      'FFFFF3___'],
    fond: [N, N, '..JJJJJJ.', '..JJ.....', '..JJJJJJ.', '......JJ.', '......JJ.', '......JJ.', '......JJ.', '......JJ.', '......JJ.'] },

  // 20. GARDIEN
  { nom: 'Tout noir, avec des yeux partout', idee: 'Le voilà, le monstre… c\'est la marmite de Bolo ! Fais sauter le couvercle à coups de bonbons spéciaux et sers tout le monde : ce soir, des œufs pour tous.', couleurs: 5, coups: 18, buts: { boss: 24, eggs: true, cages: true },
    plan: [
      '    _    ',
      '  _____  ',
      _, _, _, _, _,
      '33FFFFF33',
      '33FFFFF33',
      '333FFF333',
      ' 3333333 '],
    sur: [N, N, N, N, '..KKKKK..', '.KKKKKKK.', '.KKKKKKK.', N, N, N, N] },
];
