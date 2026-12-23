// Chapitre 74 « Rade Clémentine » (1461 à 1480) : quinzième sur quinze.
// C'est le jour de la Coupe d'Or. Maïwenn a tout juste fini son bateau, « La Pelure », taillé dans une écorce de clémentine géante. Son équipage : Bâbord,
// un crabe qui ne sait barrer que de côté. Une seule journée, une seule course, et le classement en fil rouge : on met à l'eau (1), départ raté, dernière (2-3) !
// Puis on remonte la flotte, bouée après bouée, en s'arrêtant chaque fois pour aider un concurrent : le slalom et le vernis (4-5), les mouettes arbitres (6),
// la bouée du large (7), le pique-nique (8), l'escale au chantier naval (9), toutes les voiles de la rade (10), le chenal (11), le chavirage (12), l'écluse (13),
// le grand spi (14), les algues (15), l'étape de nuit (16), les récifs (17), le courant ami (18), la photo-finish (19)... et le Commodore Pamplemousse,
// douze fois champion, qui n'avait jamais eu d'adversaire à sa taille (20). Ils finissent ex æquo, et la Coupe d'Or est un presse-agrumes : tournée de jus !
// Tapis = les courants ; pétards = chronos, fusées et lanternes ; géants = bouées, coques et récifs ; prisons = amarres et cordages ; abeilles = mouettes.
const N = '.........', _ = '_________', V = '         '; // ligne vide d'un calque ; rangée pleine ; rangée de trous
export default [
  // --- Le départ ---
  { nom: 'La Pelure prend l\'eau', idee: 'Quinze coques se bousculent au ponton et le courant les fait défiler : joue juste au-dessus des trous qui passent pour toucher deux coques à la fois.', couleurs: 5, coups: 17, buts: { crates: true },
    plan: [
      '__       ',
      '____     ',
      '______   ',
      _, _, _, _, _,
      '33_33_33_',
      '33_33_33_',
      '222222222'],
    tapis: [[8, 1], [9, 1]] },

  { nom: 'Cinq, quatre, trois, deux', idee: 'Cinq chronos tournent au fond des casiers des arbitres : casse les caisses là où tu ouvres deux casiers d\'un coup, et ne laisse aucun bord pour la fin.', couleurs: 5, coups: 21, meche: 15, buts: { timers: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '333333333',
      '2_2_2_2_2',
      '2_2_2_2_2'],
    sur: [N, N, N, N, N, N, N, N, N, N, '.t.t.t.t.'] },

  { nom: 'Faux départ, tout le monde recule', idee: 'Le courant ramène la ligne de départ en arrière, cordages et fusées compris : attends chaque fusée à la bonne couleur, puis pousse les deux barques du jury par le couloir.', couleurs: 5, coups: 20, meche: 12, buts: { timers: true, giants: true, cages: true },
    plan: [
      '___   ___',
      '___   ___',
      _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, N, N, 'KKtKKtKKt', N, N, N, N, 'KKKKKKKKK', N, N],
    geants: [[0, 5, 3, 3, 15], [6, 5, 3, 3, 15]], tapis: [[3, -1]] },

  // --- La remontée ---
  { nom: 'Slalom entre deux bouées', idee: 'Le jus part de l\'étrave de La Pelure, en haut à droite, et doit suivre tout le S du parcours : une bouée pousse contre chaque virage, dégage celle qui te gêne.', couleurs: 5, coups: 21, buts: { giants: true, jam: 78 },
    plan: [
      '  _______',
      ' ________',
      _,
      _,
      '______   ',
      _,
      '   ______',
      _,
      _,
      '________ ',
      '_______  '],
    fond: ['.......cc', N, N, N, N, N, N, N, N, N, N],
    geants: [[4, 2, 3, 2, 14], [2, 7, 3, 2, 14]], tapis: [[5, 1]] },

  { nom: 'Vernis frais, pas touche', idee: 'Le voisin repeint sa coque en pleine course et ça sèche vite : du rose à gauche, du bleu à droite, et les deux minuteurs coincés entre les pots.', couleurs: 5, coups: 18, meche: 15, buts: { timers: true, vases: true },
    plan: [
      '    ___  ',
      '   _____ ',
      _, _, _, _, _,
      '222___222',
      '333222333',
      'bbb222eee',
      'b_b222e_e'],
    sur: [N, N, N, N, N, N, N, N, N, N, '.t.....t.'] },

  { nom: 'Les mouettes arbitres délibèrent', idee: 'Elles jugent, elles crient, elles changent de perchoir à chaque coup : vide les gradins d\'abord, ou renverse la tour du jury et sa barque pour ouvrir le milieu ?', couleurs: 5, coups: 18, buts: { flies: true, giants: true },
    plan: [
      ' _     _ ',
      '___   ___',
      _, _, _, _, _, _, _, _,
      '  _____  '],
    sur: [N, 'b.b...b.b', '.b.....b.', 'b.b...b.b', '.b.....b.', 'b.b...b.b', N, 'b.......b', N, 'b.b...b.b', N],
    geants: [[3, 2, 3, 2, 15], [2, 7, 5, 2, 15]] },

  // 7. DIFFICILE
  { nom: 'La bouée du large', idee: 'Le courant tourne autour de la grosse bouée, à gauche en haut, à droite en bas : sers-t\'en pour la frapper, puis démêle le tas de chaînes qui la retient au fond.', couleurs: 5, coups: 18, buts: { giants: true, cages: true },
    plan: [
      V,
      '  _____  ',
      _, _, _, _, _, _, _, _,
      '___   ___'],
    sur: [N, N, N, N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', 'KKK...KKK'],
    geants: [[2, 3, 5, 4, 15]], tapis: [[2, -1], [7, 1]] },

  // 8. REPOS
  { nom: 'Pique-nique sur le pont', idee: 'Onzième, et l\'estomac dans les bottes ! Du jaune pour le citron, du rose pour les crevettes, et Bâbord coupe le pain en travers.', couleurs: 5, coups: 17, buts: { collect: { 1: 67, 2: 67 } },
    plan: [
      '    _    ',
      '    __   ',
      '   ____  ',
      '   _____ ',
      '  ______ ',
      '  _______',
      _,
      _,
      _,
      ' _______ ',
      ' _______ '] },

  { nom: 'Escale au chantier naval', idee: 'La Pelure est posée sur sa cale, percée au fond : ouvre la coque par le milieu, les deux minuteurs de la marée n\'attendront pas que les flancs soient finis.', couleurs: 5, coups: 22, meche: 15, buts: { timers: true, crates: true },
    plan: [
      _, _, _, _, _, _,
      '3_______3',
      '33_____33',
      ' 33___33 ',
      ' 3333333 ',
      '  _333_  '],
    sur: [N, N, N, N, N, N, N, N, N, N, '..t...t..'] },

  // 10. LE GRAND TABLEAU
  { nom: 'Toutes voiles dehors', idee: 'Un grand mât, deux voiles gonflées, une coque sur la vague : couche le mât pour ouvrir les deux voiles à la fois, ou nettoie-les d\'abord chacune de son côté ?', couleurs: 5, coups: 21, buts: { giants: true, jelly: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _],
    fond: [N, '...J.J...', '..JJ.JJ..', '..JJ.JJ..', '.JJJ.JJJ.', '.JJJ.JJJ.', 'JJJJ.JJJJ', N, N, N, N],
    geants: [[4, 1, 1, 6, 15], [1, 7, 7, 2, 15]], tapis: [[10, 1]] },

  { nom: 'Rouge à bâbord, vert à tribord', idee: 'Les balises du chenal sont rouges à gauche et vertes à droite : le courant t\'apporte les couleurs, à toi de les arrêter au bon bord.', couleurs: 5, coups: 21, buts: { vases: true, crates: true },
    plan: [
      '___   ___',
      '___   ___',
      _, _, _, _, _,
      '33_____33',
      '333333333',
      'aaa333ddd',
      'aaa333ddd'],
    tapis: [[6, 1]] },

  { nom: 'La Pelure fait le bouchon', idee: 'Cul par-dessus tête ! Les clémentines du goûter remontent toutes seules : perce les caisses du haut pour les laisser sortir, et la coque retournée pour faire de la place.', couleurs: 5, coups: 22, envers: true, cerises: 4, buts: { cherries: 4, giants: true },
    plan: [
      '222222222',
      '22_____22',
      _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    geants: [[2, 3, 5, 2, 12]] },

  // 13. DIFFICILE
  { nom: 'L\'écluse de la mère Tournevanne', idee: 'Trois bateaux attendent dans le sas fermé : les deux clés sont dans les coins, sous les caisses, et les chronos du dessus ne feront pas la queue.', couleurs: 5, coups: 20, meche: 13, buts: { keys: true, timers: true, jelly: true },
    plan: [
      ' _______ ',
      _, _, _,
      '_GGGGGGG_',
      '_GGGGGGG_',
      '_GGGGGGG_',
      _,
      '_2222222_',
      '333333333',
      'K3333333K'],
    sur: [N, 't...t...t', N, N, N, N, N, N, 't.......t', N, N],
    fond: [N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', N, N, N, N],
    tapis: [[7, 1]] },

  // 14. REPOS
  { nom: 'Le grand spi se gonfle', idee: 'Le vent arrive enfin par-derrière et la voile ballon s\'ouvre : aligne quatre bonbons pour chaque rayure, et on double trois bateaux.', couleurs: 5, coups: 19, buts: { special: { r: 13 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   '] },

  // --- Loin de la côte ---
  { nom: 'Des algues plein la quille', idee: 'Le champ d\'algues au cacao repousse dès qu\'on l\'oublie : grignote-le d\'un côté à la fois, puis appuie sur la quille par l\'espace libéré.', couleurs: 5, coups: 21, buts: { choco: true, giants: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      'XXX___XXX',
      'XXX___XXX',
      'XXX___XXX',
      'XXX___XXX'],
    geants: [[3, 5, 3, 5, 15]] },

  { nom: 'La nuit, la mer s\'allume', idee: 'La vague brille tout au fond, et trois lanternes y brûlent sous les coques : ouvre leurs cachettes par le creux du milieu, le courant t\'y apportera les couleurs.', couleurs: 5, coups: 18, meche: 14, buts: { timers: true, jelly: true },
    plan: [
      V,
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '333___333',
      '3_33_33_3'],
    sur: [N, N, N, N, N, N, N, N, N, N, '.t..t..t.'],
    fond: [N, N, N, N, N, N, N, N, 'JJ.....JJ', 'JJJ...JJJ', 'jjjjjjjjj'],
    tapis: [[5, 1], [8, -1]] },

  // 17. SUPER DIFFICILE
  { nom: 'Les récifs du Casse-Quille', idee: 'Deux récifs en chicane, un seul passage entre eux, et trois fusées au fond : ouvre la passe d\'un seul côté et fais descendre tes bonbons spéciaux à temps.', couleurs: 5, coups: 22, meche: 15, buts: { giants: true, timers: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _, _,
      '333333333',
      '3_33_33_3'],
    sur: [N, N, N, N, N, N, N, N, N, N, '.t..t..t.'],
    geants: [[0, 2, 5, 2, 15], [4, 6, 5, 2, 15]], tapis: [[4, 1]] },

  // 18. REPOS
  { nom: 'Le courant de Bâbord', idee: 'Un courant part de côté, exactement comme le crabe ! Laisse-toi porter : du bleu pour la mer, du rouge pour sa carapace.', couleurs: 5, coups: 17, buts: { collect: { 0: 70, 4: 70 } },
    plan: [
      ' __   __ ',
      '___   ___',
      '___   ___',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '_ _ _ _ _',
      V],
    tapis: [[5, -1]] },

  // --- L'arrivée ---
  { nom: 'Photo-finish', idee: 'Trois étraves lancées vers la ligne d\'arrivée : pousse la plus en retard, celle du milieu, ou démaille d\'abord le filet de la ligne ?', couleurs: 5, coups: 20, buts: { giants: true, cages: true },
    plan: [
      _, _, _, _, _, _, _, _, _, _, _],
    sur: [N, '.......KK', '.......KK', '.......KK', '.......KK', '.......KK', '.......KK', '.......KK', '.......KK', '.......KK', N],
    geants: [[0, 1, 4, 2, 15], [0, 4, 3, 2, 15], [0, 7, 5, 2, 15]], tapis: [[10, 1]] },

  // 20. GARDIEN
  { nom: 'Le Commodore Pamplemousse', idee: 'Douze fois champion, et il a une longueur d\'avance ! Éteins ses deux fusées cachées dans la cale, bouscule sa grosse coque, puis remonte-le à coups de bonbons spéciaux.', couleurs: 5, coups: 20, meche: 15, buts: { boss: 24, timers: true, giants: true },
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      _,
      '33_____33',
      '333___333',
      '3_3___3_3'],
    sur: [N, N, N, N, N, N, N, N, N, N, '.t.....t.'],
    geants: [[2, 4, 5, 2, 15]] },
];
