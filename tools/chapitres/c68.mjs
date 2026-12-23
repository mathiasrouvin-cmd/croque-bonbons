// Chapitre 68 « Steppe Halva » (1341 à 1360) : la dernière sera la première.
// C'est le jour de la Grande Chevauchée ! Chaque cavalier doit rapporter les grelots d'argent semés le long de la piste, et un pot de confiture d'abricots pour
// le halva du festin. Saïna, neuf ans, a juré de gagner sur Galette, le plus petit poney de la steppe. Seulement voilà : elle ne sait pas passer devant quelqu'un
// dans l'embarras sans s'arrêter. Le départ, la sacoche percée et le ravin (1-3), le marchand d'épices (4), la colline (5), les chevaux sauvages (6), l'aigle (7),
// le bol de lait (8), le cerf-volant (9), le cheval du ciel (10), l'éternuement (11), les lutteurs (12), le caravansérail (13), les osselets (14), les feux de camp (15),
// les abricots (16), la boue (17). Au soir, elle est bonne dernière et son pot est vide… mais dans la steppe on n'allume pas la fête sans la dernière : tous ceux
// qu'elle a aidés l'attendent avec un violon (18) et un halva géant (19), et la dernière a le droit de défier le Khan à la lutte… aux chatouilles (20).
// Trésors = les grelots d'argent ; confiture = les abricots de Mamie ; flacons = les épices ; tapis = les galops ; géants = grosses bêtes et lutteurs.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export default [
  // --- Le matin : la course est lancée ---
  { nom: 'Un fer à cheval pour la chance', idee: 'La Grande Chevauchée part dans une minute ! Deux grelots d\'argent brillent aux deux bouts du fer : descends une branche, puis l\'autre.', couleurs: 5, coups: 19, buts: { treasures: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '____ ____',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___'],
    fond: [N, N, N, N, N, N, N, N, 'jjj...jjj', 'jjj...jjj', 'JJj...jJJ'],
    tresors: [[0, 8, 3, 2], [6, 9, 3, 2]] },

  { nom: 'La sacoche a une fuite', idee: 'Trot, trot, plof : la confiture d\'abricots de Mamie coule au fond de la sacoche ! Fais-la remonter jusqu\'aux deux sangles, les coins du haut sont les plus longs à atteindre.', couleurs: 5, coups: 18, buts: { jam: 75 },
    plan: [
      '__     __',
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      '_________',
      ' _______ '],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'] },

  { nom: 'Saute le ravin, Galette !', idee: 'Le ravin coupe la steppe en biais et la confiture est du mauvais côté : passe par le gué du haut ou par celui du bas, puis repeins toute l\'autre rive.', couleurs: 5, coups: 22, buts: { jam: 72, crates: true },
    plan: [
      _,
      _,
      '______ __',
      '_____  __',
      '____  ___',
      '___  ____',
      '__  _____',
      '__ ______',
      '_________',
      '22_____22',
      '222___222'],
    fond: [N, N, N, N, 'c........', 'cc.......', 'c........', N, N, N, N] },

  { nom: 'Safran, paprika et menthe', idee: 'Premier arrêt : la caravane a renversé ses trois sacs, et un grelot a glissé sous chacun. Une couleur par sac : commence par celui que le plateau te sert le mieux.', couleurs: 5, coups: 18, buts: { treasures: true, vases: true },
    plan: [
      '   ___   ',
      ' _______ ',
      ' _______ ',
      _, _, _, _,
      '_________',
      'aa_ccc_dd',
      'aa_ccc_dd',
      'aa_ccc_dd'],
    fond: [N, N, N, N, N, N, N, N, 'jj.jjj.jj', 'jj.jjj.jj', 'jj.jjj.jj'],
    tresors: [[0, 8, 2, 3], [3, 9, 3, 2], [7, 8, 2, 3]] },

  { nom: 'La colline aux deux versants', idee: 'Un grelot tinte sous chaque versant et le pot goutte au sommet : la confiture dévale toute seule si tu creuses au bon endroit.', couleurs: 5, coups: 26, buts: { treasures: true, jam: 62 },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      '____2____',
      '___222___',
      '__22222__',
      '_2222222_',
      '222222222'],
    fond: [N, '...ccc...', N, N, N, N, N, N, '..jj.jj..', '.jjj.jjj.', 'JJJJ.JJJJ'],
    tresors: [[1, 9, 3, 2], [5, 9, 3, 2]] },

  { nom: 'Les chevaux sauvages passent', idee: 'Deux files d\'or galopent en sens contraire tout en bas : frappe là où les chevaux seront après ton coup, et profite de leur passage pour étaler la confiture.', couleurs: 5, coups: 21, buts: { crates: true, jam: 77 },
    plan: [
      '         ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '33_____33',
      '33_333_33',
      '3_333_333'],
    fond: [N, '...ccc...', N, N, N, N, N, N, N, N, N],
    tapis: [[9, 1], [10, -1]] },

  // 7. DIFFICILE
  { nom: 'L\'ombre de l\'aigle', idee: 'Un aigle immense plane, et trois grelots dorment dans son ombre : chatouille une aile pour faire de la place, ou file droit dans les buissons, sous sa queue ?', couleurs: 5, coups: 23, buts: { giants: true, treasures: true },
    plan: [
      _, _, _, _, _, _, _, _,
      '__22222__',
      '__22222__',
      '  22222  '],
    fond: [N, N, N, N, N, N, 'JJ.....JJ', 'JJJJJJJJJ', '.JJJJJJJ.', '...JJJ...', '...JJJ...'],
    geants: [[0, 2, 3, 2, 13], [3, 1, 3, 4, 15], [6, 2, 3, 2, 13]],
    tresors: [[0, 6, 2, 2], [7, 6, 2, 2], [3, 9, 3, 2]] },

  // 8. REPOS
  { nom: 'Le grand bol de lait tiède', idee: 'Une bergère t\'invite, ça ne se refuse pas : du rose, du jaune, et Galette aura les miettes.', couleurs: 5, coups: 20, buts: { collect: { 1: 58, 2: 58 } },
    plan: [
      '         ',
      '  _ _ _  ',
      '  _ _ _  ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  '] },

  { nom: 'Au bout de la ficelle', idee: 'Le cerf-volant d\'un petit frère s\'est envolé avec un grelot ! Tout monte avec le vent : fais grimper la confiture le long de la queue jusqu\'à la toile.', couleurs: 5, coups: 23, envers: true, buts: { treasures: true, jam: 48 },
    plan: [
      '    ___  ',
      '   _____ ',
      '  _______',
      '  _______',
      '  _______',
      '   _____ ',
      '    ___  ',
      '   ___   ',
      '_____    ',
      '______   ',
      '   _____ '],
    fond: ['....JJJ..', '...JJJJJ.', '..JJJJJJJ', '..JJJJJJJ', N, N, N, N, N, N, '.....ccc.'],
    tresors: [[4, 0, 3, 2], [2, 2, 3, 2], [6, 2, 3, 2]] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le cheval du ciel', idee: 'La légende dit qu\'il court devant l\'orage : il est là, debout sur la crête ! Dore-le de la crinière à la queue, et cherche les grelots pendus à sa queue et à ses sabots.', couleurs: 5, coups: 24, buts: { jam: 50, treasures: true },
    plan: [
      '     _ _ ',
      '    ____ ',
      '   ______',
      '   ______',
      '_  ____  ',
      '________ ',
      '________ ',
      '________ ',
      '________ ',
      '__    __ ',
      '__    __ '],
    fond: [N, '....cc...', N, N, N, N, N, 'JJ....JJ.', 'JJ....JJ.', 'JJ....JJ.', 'JJ....JJ.'],
    tresors: [[0, 9, 2, 2], [6, 9, 2, 2], [0, 7, 2, 2]] },

  // --- L'après-midi : Saïna s'arrête encore ---
  { nom: 'Atchoum dans le paprika', idee: 'Le marchand a éternué et toutes ses épices se sont collées au plafond de la tente ! Tout monte : apporte à chaque étagère sa couleur.', couleurs: 5, coups: 20, envers: true, buts: { vases: true, jam: 78 },
    plan: [
      'aaaccceee',
      'aaaccceee',
      '_aa_c_ee_',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'] },

  { nom: 'Les lutteurs se disent bonjour', idee: 'Front contre front, ils se saluent depuis ce matin et personne n\'ose passer : pousse-les un peu, et la confiture atteindra enfin l\'autre bout du pré.', couleurs: 5, coups: 23, buts: { giants: true, jam: 80 },
    plan: [
      _, _, _, _, _, _, _, _, _, _,
      '         '],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N],
    geants: [[1, 3, 3, 5, 15], [5, 3, 3, 5, 15]] },

  // 13. DIFFICILE
  { nom: 'Le caravansérail ferme tôt', idee: 'La cour est bouclée et trois grelots sont restés dedans. Les clés ont roulé sous les ballots des deux ailes : choisis bien l\'aile par où commencer.', couleurs: 5, coups: 19, buts: { keys: true, treasures: true },
    plan: [
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      _, _, _,
      '3_______3',
      '333 _ 333',
      '333 _ 333',
      'K33   33K'],
    fond: ['..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N, N, N, N],
    tresors: [[2, 0, 2, 2], [5, 0, 2, 2], [3, 2, 3, 2]] },

  // 14. REPOS
  { nom: 'Une partie d\'osselets', idee: 'Les anciens jouent à l\'ombre et il manque un joueur : lance des rayés, tente une hélice, personne ne compte les points.', couleurs: 5, coups: 20, buts: { special: { r: 9, f: 3 } },
    plan: [
      '___   ___',
      '____ ____',
      _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _,
      '____ ____',
      '___   ___'] },

  { nom: 'Neuf feux dans la nuit', idee: 'Chaque famille allume son feu, et le vent se lève : couvre d\'abord les feux du bord, puis fouille le grand foyer du milieu, trois grelots ont roulé sous les bûches.', couleurs: 5, coups: 22, meche: 9, buts: { timers: true, treasures: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _, _,
      ' 3222223 ',
      '  22222  '],
    sur: [N, '..t...t..', N, 't...t...t', N, N, 't.......t', N, '..t...t..', N, N],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'],
    tresors: [[2, 7, 2, 2], [5, 7, 2, 2], [3, 9, 3, 2]] },

  { nom: 'Les abricots dévalent la pente', idee: 'Une charrette a perdu sa roue et ses abricots roulent partout : la pente est encombrée d\'un seul côté, alors pousse-les vers la gauche, ou ouvre-leur un passage.', couleurs: 5, coups: 25, cerises: 5, buts: { cherries: 5, crates: true },
    plan: [
      _, _, _, _, _,
      '_______11',
      '_____1111',
      '____11222',
      '___222222',
      '__2222222',
      '_22222222'] },

  // 17. SUPER DIFFICILE
  { nom: 'La boue jusqu\'aux étriers', idee: 'L\'orage a noyé la piste et la boue remonte ! Garde-la à l\'œil, déterre les deux clés, ouvre l\'abri des voyageurs et sauve leurs grelots.', couleurs: 5, coups: 25, buts: { choco: true, keys: true, treasures: true },
    plan: [
      '  GGGGG  ',
      ' GGGGGGG ',
      ' GGGGGGG ',
      _, _, _, _,
      '___   ___',
      'X3XX_XX3X',
      'X33X_X33X',
      'XK3X X3KX'],
    fond: ['..JJJJJ..', '.JJJJJJJ.', '.JJJJJJJ.', N, N, N, N, N, N, N, N],
    tresors: [[1, 1, 2, 2], [6, 1, 2, 2], [3, 0, 3, 2]] },

  // --- Le soir : on attendait la dernière ---
  // 18. REPOS
  { nom: 'Le violon à tête de cheval', idee: 'Au loin, un violon joue l\'air du dernier cheval. C\'est pour toi ! Des bonbons bleus pour la nuit, des explosifs pour la grosse caisse.', couleurs: 5, coups: 18, buts: { collect: { 4: 56 }, special: { w: 4 } },
    plan: [
      '  ___    ',
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      ' _______ '] },

  { nom: 'Un halva grand comme une yourte', idee: 'Tous ceux que tu as aidés ont apporté leur pot ! Fends la croûte dorée, retrouve les derniers grelots dans la pâte et nappe le tout.', couleurs: 5, coups: 26, buts: { jam: 74, treasures: true, crates: true },
    plan: [
      '__ ___ __',
      _, _, _, _, _,
      '_________',
      '_3222223_',
      '_3222223_',
      '_3222223_',
      '_2222222_'],
    fond: ['cc.....cc', N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N],
    tresors: [[2, 7, 2, 2], [5, 7, 2, 2], [4, 7, 1, 3]] },

  // 20. GARDIEN
  { nom: 'Le Khan craint les chatouilles', idee: 'Dans la steppe, la dernière arrivée peut défier le Khan à la lutte, et nul ne l\'a jamais couché. Mais Saïna a vu qu\'il rit dès qu\'on lui touche les côtes : barbouille tout le pré, et guili-guili !', couleurs: 5, coups: 19, buts: { boss: 24, jam: 72 },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '___   ___',
      '___   ___',
      '__     __'],
    fond: [N, N, N, N, '...ccc...', N, N, N, N, N, N] },
];
