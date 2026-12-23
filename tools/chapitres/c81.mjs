// Chapitre 81 « Glacier Anis » (1601 à 1620) : la note du siècle.
// Le Vieux Glacier est musicien, mais très lent : il joue une seule note tous les cent ans. Ce matin, l'aiguille du sismographe a tremblé : ce sera pour ce soir !
// Ottilie la glaciologue, son apprenti Nils et la chienne Cachou ont une journée pour lui bâtir un orchestre, car une note toute seule, c'est un peu triste.
// Et pour l'enregistrer : la dernière fois, personne n'avait rien noté. L'alerte à la station (1601), on dépoussière le gramophone (1602), les carottes de glace (1603),
// la motoneige pleine de hérissons (1604), la crevasse (1605), Cachou et ses casseroles (1606), le verre d'anis (1607), la pause au poêle (1608), les partitions qui filent (1609),
// les orgues de glace (1610), la contrebasse (1611), le xylophone (1612), la génératrice (1613), les biscuits à l'anis (1614), le patin (1615), le public en bonnet (1616),
// l'essai du son dans la grotte (1617), le triangle (1618), les gradins (1619), et la note (1620). Elle a duré jusqu'au matin. Prochain concert dans cent ans, Nils a réservé.
// Silhouettes = images : la cabane et ses pilotis, le pavillon du gramophone, trois carottes de longueurs différentes, la motoneige, la fissure, la chienne, le verre à pied,
// le poêle, une double croche, le buffet d'orgue, la contrebasse, le xylophone, la machine et ses grilles, l'étoile d'anis, le patin, le bonnet, la grotte, le triangle, les gradins, le Glacier.
// Caisses : le fond de la crevasse (1605), le socle des orgues (1610), les branches du biscuit (1614), la barre du triangle (1618). Géant : le gramophone (1602) seulement.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['flies', 'lamps'],
  couleurs: { cadre: '#d3f5f7', ombre: '#0b4a5e', panneau: '#4fb3c4', ciel: '#f3fdff', ciel2: '#c4ebf3', sol: '#8fc7dc', contour: '#17768f', carte: ['#c9f2f2', '#2f9db5'] },
  // le gramophone d'Ottilie : un grand pavillon orange, son col, une caisse de bois et sa manivelle
  embleme: '<path d="M78 76H92V64" fill="none" INK/><path d="M42 68Q58 62 50 44L62 40Q68 62 56 72Z" fill="#ffd23f" INK/><path d="M62 46Q38 50 10 42L36 4Q56 28 74 36Z" fill="#ff8a2b" INK/><ellipse cx="23" cy="23" rx="11" ry="24" transform="rotate(35 23 23)" fill="#fff0cf" INK/><path d="M18 68H80V94H18Z" fill="#8a4a24" INK/><rect x="34" y="77" width="30" height="8" fill="#ffd23f"/>',
};
export default [
  // --- Le matin, à la station ---
  { nom: 'La station sur pilotis', idee: 'Les lampions sont tout en bas des deux pilotis : descends d\'un côté, puis de l\'autre, en dégivrant la grande fenêtre au passage.', couleurs: 5, coups: 17, buts: { lamps: true, jelly: true },
    en: 'The Station on Stilts', conte: ['L\'aiguille a sursauté ! Le Vieux Glacier va jouer sa note. La dernière date de cent ans.', 'The needle jumped! The Old Glacier will play his note. The last was a century ago.'],
    plan: [
      '     __  ',
      ' _______ ',
      _, _, _, _, _, _,
      ' LL   LL ',
      ' LL   LL ',
      ' LL   LL '],
    fond: [N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', N, N, N, N] },

  { nom: 'Le pavillon prend la poussière', idee: 'Le gramophone est calé dans une boîte de chocolats : gonfle les ballons des coins, leur souffle ouvrira la boîte pour toi.', couleurs: 5, coups: 19, geants: [[3, 7, 3, 2, 8]], buts: { giants: true, balloons: true, choco: true },
    en: 'A Dusty Old Horn', conte: ['Cette fois, on enregistre ! Nils souffle dans le pavillon. Un sandwich en sort.', 'This time, we record it! Nils blows into the horn. A sandwich pops out.'],
    plan: [
      '    _____',
      '  _______',
      _, _,
      '  _______',
      '    _____',
      'OO_____OO',
      'XXX___XXX',
      'XXX___XXX',
      'XXXXXXXXX',
      ' XXXXXXX '] },

  { nom: 'Les carottes dans leurs gouttières', idee: 'Trois carottes de glace, une clé au bout de chacune : la rouge est la plus longue, amène-lui sa couleur avant de courir après les abeilles.', couleurs: 5, coups: 24, buts: { keys: true, vases: true, flies: true },
    en: 'Ice Cores in a Row', conte: ['Dans la plus vieille carotte, des abeilles préhistoriques demandent l\'heure.', 'In the oldest ice core, prehistoric bees are asking for the time.'],
    plan: [
      _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      _,
      '______eee',
      '___ccceKe',
      '___ccc   ',
      'aaacKc   ',
      'aKa      '],
    sur: ['bbb...bbb', 'bbb...bbb', N, N, N, N, N, N, N, N, N] },

  { nom: 'La motoneige tousse', idee: 'Les hérissons dorment dans la chenille, au chaud : dégivre la selle et les skis en attendant que l\'un d\'eux ouvre l\'œil.', couleurs: 5, coups: 20, buts: { hedgehogs: true, jelly: true },
    en: 'The Snowmobile Has a Cough', conte: ['Teuf… teuf… plus rien. Dans le moteur, quinze hérissons réclament le silence.', 'Chug… chug… nothing. Inside the engine, fifteen hedgehogs are asking for quiet.'],
    plan: [
      '    __   ',
      '   ____  ',
      '   _____ ',
      _, _, _, _, _,
      '_HhHhH___',
      ' hHhHh __',
      ' HhHhH __'],
    sur: [N, '...mmmm..', '...mmmmm.', '...mmmmm.', N, N, N, N, N, N, N],
    fond: [N, N, N, 'JJJ......', 'JJJ......', 'JJJ...JJJ', 'JJJ...JJJ', '......JJJ', '.......JJ', '.......JJ', '.......JJ'] },

  // --- La descente ---
  { nom: 'Le bleu tout au fond', idee: 'La crevasse zigzague sous la brume et seul le bleu la lève : récolte-le sur les bords, puis descends casser les cales du fond.', couleurs: 5, coups: 23, buts: { crates: true, jelly: true },
    en: 'Blue All the Way Down', conte: ['Plus on descend, plus c\'est bleu. Même les moustaches de Cachou. Même son ombre.', 'The deeper you go, the bluer it gets. Even Cachou\'s whiskers. Even her shadow.'],
    plan: [
      '__   ____',
      '___  ____',
      _, _, _, _, _,
      ' ________',
      ' ___333__',
      '  __333__',
      '  __333_ '],
    fond: [N, N, N, '..JJJ....', '..JJJ....', '...JJJ...', '...JJJ...', '....JJJ..', '....JJJ..', N, N],
    brume: { compte: [[4, 20]], zone: [N, N, N, '..111....', '..111....', '...111...', '...111...', '....111..', '....111..', '....111..', '....111..'] } },

  { nom: 'Cachou tire les casseroles', idee: 'Les casseroles en fer sont tombées dans la patte arrière : nourris la poule sur le dos, et garde tes bonbons spéciaux pour la ferraille.', couleurs: 5, coups: 22, poules: [[4, 5]], buts: { golden: 12, tins: true },
    en: 'Cachou and the Saucepans', conte: ['Pour les percussions, Cachou apporte toute la cuisine. Et la poule du cuisinier.', 'For percussion, Cachou brings the whole kitchen. And the cook\'s hen.'],
    plan: [
      '     __  ',
      '_    ____',
      '_    ____',
      _, _, _, _, _,
      '_________',
      'TTT______',
      'TTT   ___'] },

  // 7. DIFFICILE
  { nom: 'Un glaçon qui pétille', idee: 'Les bulles partent du pied et doivent passer par la tige du verre : fais-les éclater en bas, et laisse couler le sirop jusqu\'au bord.', couleurs: 5, coups: 22, buts: { bubbles: true, jam: 72 },
    en: 'The Fizzing Ice Cube', conte: ['Un glaçon de dix mille ans dans un verre d\'anis : il raconte sa vie en faisant « pschit ».', 'A ten-thousand-year-old ice cube in a glass of anise: it fizzes out its life story.'],
    plan: [
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      'UUU___UUU',
      'UUU___UUU'],
    sur: [N, N, N, N, '.KKKKKKK.', '..KKKKK..', '...KKK...', '...KKK...', N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, '...ccc...', '...ccc...'] },

  // 8. REPOS
  { nom: 'Le poêle ronfle en do', idee: 'Une pause au chaud : ouvre les deux coffres à bûches, leurs cadeaux feront sauter les rubans de la braise.', couleurs: 5, coups: 23, coffres: [[1, 4, [0, 2]], [6, 4, [1, 3]]], buts: { chests: true, cages: true },
    en: 'The Stove Snores in C', conte: ['Nils colle l\'oreille au tuyau : c\'est un do ! Le poêle est engagé sur-le-champ.', 'Nils puts his ear to the pipe: it is a C! The stove is hired on the spot.'],
    plan: [
      '____     ',
      '____     ',
      '  __     ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      ' __   __ '],
    sur: [N, N, N, N, N, N, N, '.KKKKKKK.', '.KKKKKKK.', '.KKKKKKK.', N] },

  { nom: 'Les partitions s\'envolent', idee: 'Le petit train suit la double croche d\'un bout à l\'autre : joue contre ses rails, puis vide les deux grosses têtes de note.', couleurs: 5, coups: 23, rails: [[[2, 6], [2, 1], [7, 1], [7, 6]]], buts: { rails: true, eggs: true },
    en: 'The Sheet Music Flies Off', conte: ['Un coup de vent, et toute la musique file ! Le train des pentes part à sa poursuite.', 'One gust, and all the music is gone! The mountain train sets off after it.'],
    plan: [
      '  _______',
      '  _______',
      '  _______',
      '  _______',
      '  __   __',
      '  __   __',
      '  __   __',
      '____ ____',
      '____ ____',
      'FFFF FFFF',
      'FFFF FFFF'] },

  // 10. LE GRAND TABLEAU
  { nom: 'Les orgues de glace', idee: 'Deux claviers glissent en sens contraire sous les grands tuyaux : dégivre les tuyaux, et profite du mouvement pour casser le socle.', couleurs: 5, coups: 21, tapis: [[6, 1], [8, -1]], buts: { crates: true, cages: true, jelly: true },
    en: 'The Ice Organ', conte: ['Le vent a mis mille ans à les bâtir. Nils a mis une minute à y coincer son écharpe.', 'The wind took a thousand years to build it. Nils got his scarf stuck in a minute.'],
    plan: [
      '__     __',
      '__  _  __',
      '___ _ ___',
      _, _, _, _, _, _,
      '_3333333_',
      ' 3333333 '],
    sur: ['KK.....KK', 'KK.....KK', 'KKK...KKK', 'KKK...KKK', N, N, N, N, N, N, N],
    fond: ['jj.....jj', 'jj.....jj', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.'] },

  // --- L'après-midi, on s'installe ---
  { nom: 'La contrebasse craint le froid', idee: 'Les cerises glissent par le manche et doivent traverser tout le ventre : ouvre les noix des hanches en deux coups rapprochés.', couleurs: 5, coups: 26, cerises: 4, buts: { nuts: true, jelly: true, cherries: 4 },
    en: 'The Double Bass Has a Chill', conte: ['Elle claque des cordes. On lui met un pull, des noix aux hanches, et une bouillotte.', 'Her strings are chattering. She gets a jumper, walnuts at the hips, a hot-water bottle.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _, _,
      '  _____  ',
      _,
      'NN_____NN',
      'NNN___NNN',
      ' NN___NN '],
    fond: [N, N, N, N, N, N, '..JJJJJ..', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'] },

  { nom: 'Le xylophone de glace', idee: 'Deux lames de lampions, l\'une sous l\'autre : allume celle du haut par le givre, puis faufile-toi dessous avant que les abeilles ne s\'éparpillent.', couleurs: 5, coups: 20, buts: { lamps: true, jelly: true, flies: true },
    en: 'The Ice Xylophone', conte: ['Ding, dong… bzzz ? Cette lame-là est occupée. On la garde, elle est juste.', 'Ding, dong… bzzz? That bar is taken. We are keeping it, it is in tune.'],
    plan: [
      _, _,
      '  _____  ',
      _,
      '_________',
      '  _____  ',
      ' _______ ',
      ' LLLLLLL ',
      '  _____  ',
      ' _______ ',
      ' LLLLLLL '],
    sur: [N, N, N, '..bbbbb..', '..bbbbb..', '..bbbbb..', N, N, N, N, N],
    fond: [N, N, N, N, N, '..JJJJJ..', '.JJJJJJJ.', N, '..JJJJJ..', '.JJJJJJJ.', N] },

  // 13. DIFFICILE
  { nom: 'La génératrice a le trac', idee: 'La glace bloque les grilles et les roues sont des ballons : fais éclater une roue entière, puis remonte vers le milieu.', couleurs: 5, coups: 22, buts: { balloons: true, jelly: true },
    en: 'The Generator Has Stage Fright', conte: ['Plus de courant ! Elle tremble des boulons. Ottilie lui tient la manivelle.', 'The power is out! Her bolts are shaking. Ottilie holds her by the crank.'],
    plan: [
      ' __   __ ',
      _, _,
      '___   ___',
      _,
      '___   ___',
      _, _,
      '_________',
      '_OOO_OOO_',
      ' OOO OOO '],
    sur: [N, N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', N, N, N],
    fond: [N, N, N, N, 'JJJJJJJJJ', N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N] },

  // 14. REPOS
  { nom: 'Huit branches d\'anis', idee: 'Une pause gourmande : deux clés au bout des branches du bas, et la porte du cœur s\'ouvre sur un glaçage à lécher.', couleurs: 5, coups: 21, buts: { keys: true, crates: true, jelly: true },
    en: 'Eight Points of Anise', conte: ['Un biscuit par musicien. Cachou joue de six instruments, elle vient de l\'annoncer.', 'One biscuit per musician. Cachou plays six instruments, as she has just announced.'],
    plan: [
      '   ___   ',
      '__ ___ __',
      _,
      ' _______ ',
      '___GGG___',
      '___GGG___',
      '___GGG___',
      ' _______ ',
      '_________',
      'K2 222 2K',
      '   222   '],
    fond: [N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', N, N, N, N] },

  { nom: 'Un seul patin pour deux', idee: 'Le chocolat colle la semelle et les hérissons dorment au bout du pied : perce jusqu\'à la lame pour atteindre ses flacons.', couleurs: 5, coups: 20, buts: { choco: true, hedgehogs: true, vases: true },
    en: 'One Skate for Two', conte: ['On lisse la scène en patinant. Nils a le pied gauche, Ottilie le droit : ça tourne.', 'They skate the stage smooth. Nils has the left foot, Ottilie the right: round they go.'],
    plan: [
      '_____    ',
      '_____    ',
      '_____    ',
      '______   ',
      '_______  ',
      _,
      '_____hHhH',
      'XXXX_HhHh',
      'XXXXXXXXX',
      '  __  __ ',
      'aaa___eee'] },

  { nom: 'Un bonnet pour trois poules', idee: 'La buée cache le givre du bonnet, les poules chauffent le revers : récolte du rose tout en jouant contre leurs nids.', couleurs: 5, coups: 23, poules: [[0, 8], [7, 8]], buts: { golden: 12, jelly: true },
    en: 'One Hat, Three Hens', conte: ['Le public arrive en avance. La troisième poule est dans le pompon, elle voit mieux.', 'The audience is early. The third hen is up in the pompom, for a better view.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _],
    fond: [N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N],
    brume: { compte: [[1, 20]], zone: [N, N, N, N, '..11111..', '..11111..', '..11111..', N, N, N, N] } },

  // 17. SUPER DIFFICILE
  { nom: 'La grotte qui résonne', idee: 'Une stalagmite de fer pousse au milieu et ne cède qu\'aux bonbons spéciaux : éclate les bulles des coins, puis étale le sirop jusqu\'à la voûte.', couleurs: 5, coups: 22, buts: { tins: true, bubbles: true, jam: 76 },
    en: 'The Cave That Echoes', conte: ['« Un, deux, un, deux ! » L\'écho répond : « Trois, quatre. » Il connaît le morceau.', '"One, two, one, two!" The echo replies: "Three, four." It knows the tune.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '__ ___ __',
      '__ ___ __',
      '__  _  __',
      _,
      '___TTT___',
      'UU_TTT_UU',
      'UUTTTTTUU'],
    fond: [N, N, N, N, N, N, N, 'cc.....cc', 'cc.....cc', N, N] },

  // 18. REPOS
  { nom: 'Ting ! fait le triangle', idee: 'Une pause : sauve les pétards d\'en haut et ceux de la base, puis casse la barre du bas, et ting !', couleurs: 5, coups: 24, meche: 15, buts: { timers: true, crates: true },
    en: 'Ting! Goes the Triangle', conte: ['Nils n\'a qu\'un seul « ting » à jouer. Il le répète depuis midi, avec des nuances.', 'Nils has a single "ting" to play. He has been rehearsing it since noon, with feeling.'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' ___ ___ ',
      '___   ___',
      '___   ___',
      _,
      '_________',
      '_3333333_'],
    sur: [N, N, N, N, '.tt...tt.', N, N, N, '..tt.tt..', N, N] },

  // --- Le soir ---
  { nom: 'Des gradins taillés dans la neige', idee: 'Le public a noué ses écharpes en travers des marches : défais-les d\'un côté, trois places en or dorment sous le givre.', couleurs: 5, coups: 25, tresors: [[0, 8, 3, 2], [3, 8, 3, 2], [6, 8, 3, 2]], buts: { treasures: true, cages: true },
    en: 'Seats Carved in the Snow', conte: ['Complet ! Le premier rang a apporté des coussins, le dernier, des jumelles.', 'Sold out! The front row brought cushions, the back row brought binoculars.'],
    plan: [
      '__     __',
      '__     __',
      '___   ___',
      '___   ___',
      '____ ____',
      '____ ____',
      _, _, _, _, _],
    sur: [N, N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N] },

  // 20. GARDIEN
  { nom: 'Le Vieux Glacier joue sa note', idee: 'Il a la bouche grande ouverte : ouvre ses deux joues, casse les noix de sa barbe, et accompagne-le de tes plus beaux bonbons spéciaux.', couleurs: 5, coups: 28, coffres: [[0, 5, [0, 4]], [7, 5, [2, 3]]], buts: { boss: 14, nuts: true, chests: true },
    en: 'The Old Glacier Plays His Note', conte: ['Chut… Ooooooooh ! Elle a duré jusqu\'au matin. Nils a déjà réservé dans cent ans.', 'Hush… Ooooooooh! It lasted until morning. Nils has booked for the next century.'],
    plan: [
      '  __     ',
      ' ____ __ ',
      _,
      '__ ___ __',
      _,
      '___   ___',
      '___   ___',
      _,
      '__NNNNN__',
      ' __NNN__ ',
      '   NNN   '],
    sur: [N, N, 'bbbbbbbbb', N, N, N, N, N, N, N, N] },
];
