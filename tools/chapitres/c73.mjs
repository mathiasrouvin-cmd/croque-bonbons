// Chapitre 73 « Cloître Cannelé » (1441 à 1460) : l'élève qui se transformait en cannelé.
// Le vieux cloître est devenu une école de magie pâtissière. Ce soir, à la dernière cloche, c'est l'examen. Sidoine s'entraîne une dernière fois
// à changer un caillou en cannelé… et il éternue au milieu de la formule. Le sort rebondit : c'est LUI qui devient un cannelé, un petit bout à chaque heure !
// Il n'ose le dire qu'à Postillon, le hibou postier, qui livre toujours chez le voisin. À eux deux, ils profitent de chaque cours pour réunir l'antidote.
// Le caillou, l'éternuement, la lettre (1-3), le trou de la serrure, la fiole, la directrice en poule (4-6), la baguette qui n'en fait qu'à sa tête (7), marelle (8),
// lévitation (9), le cloître vu du ciel (10), le nœud papillon, l'échelle de la bibliothèque (11-12), la torsade de caramel lui monte au cou (13), la cantine (14),
// la porte aux devinettes, le soufflé (15-16), l'armoire de l'antidote (17), le ruban de vanille (18), l'horloge (19) et l'examen (20) :
// « Changez un élève en cannelé, puis faites-le revenir. » Il a déjà fait la moitié du devoir !
// Silhouettes = images : cannelé, profil au grand nez, enveloppe, trou de serrure, fiole, toque de diplômé et son pompon, baguette en biais, marelle, pupitre les pieds en l'air,
// cloître et son puits, nœud papillon, échelle, torsade, pomme croquée et son trognon, point d'interrogation, soufflé qui gonfle de travers, armoire, ruban de parfum, horloge et ses aiguilles, chaudron.
// Caisses : le moule du cannelé (1), les bouchons de la fiole (5), deux palets de marelle (8). Géants : le cannelé vivant (7) et celui de l'armoire (17).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['bubbles', 'chests'],
  couleurs: { cadre: '#e6e0ff', ombre: '#372a78', panneau: '#8f83d8', ciel: '#fdf6e8', ciel2: '#ddd6f7', sol: '#a99bc9', contour: '#5546a6', carte: ['#d6cefc', '#8d80d6'] },
  // un cannelé apprenti magicien : le gâteau brun à cannelures, son nappage de vanille, un chapeau pointu turquoise à bande d'or
  embleme: '<path d="M20 52H80L90 92Q82 98 74 92 66 98 58 92 50 98 42 92 34 98 26 92 18 98 10 92Z" fill="#a8521f" INK/><path d="M36 64L30 86M50 64V86M64 64L70 86" fill="none" stroke="#6b2d12" stroke-width="6" stroke-linecap="round"/><path d="M16 50Q50 38 84 50 88 64 76 64 70 74 62 63 50 72 40 63 30 74 24 64 12 64 16 50Z" fill="#fff0c4" INK/><path d="M22 48L56 4 78 48Q50 58 22 48Z" fill="#17a9a6" INK/><path d="M30 38Q52 46 73 38L78 48Q50 58 22 48Z" fill="#ffc93d" INK/>',
};
export default [
  // --- Le matin : un tout petit atchoum ---
  { nom: 'Un caillou presque réussi', idee: 'Le cannelé colle à son moule : décolle le caramel du milieu, et les coins de bois sauteront avec.', couleurs: 5, coups: 27, buts: { cages: true, crates: true },
    en: 'An Almost Perfect Pebble', conte: ['Sidoine change un caillou en cannelé. Enfin, presque : celui-ci fait encore « toc ».', 'Sidoine turns a pebble into a cannelé. Almost: this one still goes "clunk".'],
    plan: [
      '  _ _ _  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '22_____22',
      '22_____22',
      '22_____22',
      '_ _ _ _ _'],
    sur: [N, N, N, N, N, N, '..kkkkk..', '..KKKKK..', '..KKKKK..', '..kkkkk..', N] },

  { nom: 'Atchoum au milieu de la formule', idee: 'Le nez coule sur deux rangées qui défilent : éteins les pétards qui piquent, puis décolle la moustache de caramel pour libérer les bulles.', couleurs: 5, coups: 17, meche: 10, tapis: [[4, 1], [5, 1]], buts: { timers: true, bubbles: true, cages: true },
    en: 'Achoo, Mid-Spell', conte: ['« Abraca… atchoum ! » Le sort rebondit sur le caillou, et revient chez Sidoine.', '"Abraca… achoo!" The spell bounces off the pebble, and comes back to Sidoine.'],
    plan: [
      '  _____  ',
      ' ______  ',
      '_______  ',
      '________ ',
      _, _,
      '_______  ',
      '______   ',
      '_______  ',
      'UUUUUU   ',
      ' UUUUU   '],
    sur: [N, '..ttt....', '..ttt....', '..ttt....', N, N, 'KKKKKKK..', 'KKKKKK...', 'KKKKKKK..', N, N] },

  { nom: 'Postillon livre chez le voisin', idee: 'La cire du cachet doit couvrir toute l\'enveloppe : ouvre les deux coffres pour l\'aider à couler jusque dans les coins, et gratte la poussière en haut comme en bas.', couleurs: 5, coups: 22, coffres: [[1, 6, [0, 2, 4]], [6, 6, [1, 3, 4]]], buts: { jam: 78, chests: true, jelly: true },
    en: 'Postillon Delivers Next Door', conte: ['Un appel au secours, vite ! Postillon le hibou le porte… à la mauvaise fenêtre.', 'A cry for help, quick! Postillon the owl delivers it… to the wrong window.'],
    plan: [
      '_       _',
      '___   ___',
      '____ ____',
      _, _, _, _, _, _, _, _],
    fond: ['J.......J', 'JJ.....JJ', 'JJ.....JJ', N, '...ccc...', '...ccc...', N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // --- Les cours du matin ---
  { nom: 'L\'œil au trou de la serrure', idee: 'Les clés trempent dans le caramel des deux coins : la grille s\'ouvre, et les lampions du couloir s\'allument un par un.', couleurs: 5, coups: 18, buts: { keys: true, lamps: true },
    en: 'An Eye at the Keyhole', conte: ['L\'antidote est écrit quelque part là-dedans. Le trou de la serrure dit « bonjour ».', 'The antidote is written down somewhere in there. The keyhole says "good morning".'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      '  GGGGG  ',
      '  GGGGG  ',
      ' _______ ',
      '__LLLLL__',
      'KLLLLLLLK'],
    sur: [N, N, N, N, 'KK.....KK', '.K.....K.', N, N, '.KK...KK.', 'KK.....KK', N] },

  { nom: 'La fiole à trois étages', idee: 'Trois sirops l\'un sur l\'autre sous deux gros bouchons : le rose d\'abord, le jaune ensuite, et garde du bleu pour la fin.', couleurs: 5, coups: 25, buts: { vases: true, crates: true },
    en: 'The Three-Storey Flask', conte: ['Premier ingrédient : une larme de sirop. Le flacon en contient mille deux cents.', 'First ingredient: one teardrop of syrup. The flask holds twelve hundred.'],
    plan: [
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _,
      '333___333',
      'bbbbbbbbb',
      'ccccccccc',
      ' eeeeeee '] },

  { nom: 'Madame la directrice a pondu', idee: 'La poule tient tout le milieu de la toque : joue autour d\'elle, mais surveille le chocolat qui remonte vers son nid.', couleurs: 5, coups: 25, poules: [[3, 5]], buts: { golden: 9, choco: true },
    en: 'The Headmistress Has Laid an Egg', conte: ['Un sort raté de 1912 : la directrice est une poule. Elle note toujours très sévèrement.', 'A botched spell from 1912: the headmistress is a hen. She still marks very harshly.'],
    plan: [
      '    _    ',
      '  _____  ',
      _, _,
      ' _____ __',
      ' _____ __',
      ' _____ __',
      ' _____ __',
      ' _____ __',
      ' XXXXX __',
      ' XXXXX __'] },

  // 7. DIFFICILE
  { nom: 'La baguette n\'écoute plus', idee: 'Un cannelé se promène en travers de la baguette : coince-le près du bord, puis réveille les hérissons de la pointe.', couleurs: 5, coups: 18, geants: [[2, 3, 2, 2, 8, 'marche']], buts: { giants: true, hedgehogs: true, jelly: true },
    en: 'The Wand Has Stopped Listening', conte: ['Aïe : son petit doigt est en caramel ! Et le caillou, lui, a maintenant des jambes.', 'Ouch: his little finger is caramel! And the pebble, meanwhile, has grown legs.'],
    plan: [
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      _, _, _,
      ' ________',
      '  ____hHh',
      '   hHhHhH',
      '    HhHhH'],
    fond: ['JJJJJ....', 'JJJJJ....', 'JJJJJ....', 'JJJ......', N, N, N, N, N, N, N] },

  // 8. REPOS
  { nom: 'Marelle à cloche-pied', idee: 'Récréation : deux palets de bois tiennent les bras de la marelle, et les abeilles attendent leur tour sur la terre.', couleurs: 5, coups: 18, buts: { flies: true, crates: true },
    en: 'Hopscotch on One Foot', conte: ['À la marelle, Sidoine gagne : un pied en caramel, ça ne glisse pas du tout.', 'Sidoine wins at hopscotch: a caramel foot does not slip one bit.'],
    plan: [
      '  _____  ',
      '  _____  ',
      _, _,
      '  _____  ',
      '  _____  ',
      '22_____22',
      '22_____22',
      '  _____  ',
      _, _],
    sur: [N, N, N, N, N, N, N, N, '..bbbbb..', 'bbbbbbbbb', N] },

  // --- Midi ---
  { nom: 'Les pupitres au plafond', idee: 'Tout monte, même les trousses en fer coincées entre les pieds : fabrique tes bonbons spéciaux au milieu, où les couleurs hésitent.', couleurs: 5, coups: 23, envers: true, buts: { tins: true, jelly: true },
    en: 'Desks on the Ceiling', conte: ['Cours de lévitation. Tout le monde flotte, sauf le professeur, qui est vexé.', 'Levitation class. Everyone is floating except the teacher, who is rather cross.'],
    plan: [
      'TT     TT',
      'TT     TT',
      '__     __',
      '__TTTTT__',
      _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, N, N, N, '..mmmmm..', '..mmmmm..', N, N, N],
    fond: [N, N, 'JJ.....JJ', 'JJJJJJJJJ', 'JJ.....JJ', N, N, N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le cloître vu du ciel', idee: 'Les cerises tournent par les galeries, mais la brume tient le puits et le chemin du bas : lève-la avant qu\'elles n\'arrivent.', couleurs: 5, coups: 28, cerises: 5, buts: { cherries: 5, jelly: true },
    en: 'The Cloister from Above', conte: ['De là-haut, Postillon voit tout. Surtout le cerisier. Il a oublié pourquoi il volait.', 'From up here Postillon sees everything. Mostly the cherry tree. Why was he flying again?'],
    plan: [
      _, _,
      '__  _  __',
      '__ ___ __',
      _, _,
      '__ ___ __',
      '__  _  __',
      _, _, _],
    fond: [N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ'],
    brume: { compte: [[1, 10], [0, 11], [4, 11]], zone: [N, N, N, '...111...', '...111...', '...111...', '...111...', N, N, '2222.3333', '2222.3333'] } },

  // --- Les cours de l'après-midi ---
  { nom: 'Des noix dans le nœud papillon', idee: 'Une aile pleine de noix, l\'autre pleine de ballons : travaille depuis le nœud, et finis chaque noix ouverte avant de changer de côté.', couleurs: 5, coups: 24, buts: { nuts: true, balloons: true },
    en: 'Nuts in the Bow Tie', conte: ['Un élève chic cache mieux son cou en caramel. Le nœud est farci de noix : quel chic.', 'A smart pupil hides a caramel neck better. The bow is stuffed with nuts: how smart.'],
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      _, _, _,
      '_________',
      'NN_____OO',
      'NN__ __OO',
      'NN_   _OO',
      'NN     OO'] },

  { nom: 'L\'échelle de la bibliothèque', idee: 'Fais grimper le chariot de barreau en barreau ; en bas, le caramel et la brume gardent le rayon interdit.', couleurs: 5, coups: 30, rails: [[[1, 4], [7, 4], [7, 1]]], buts: { rails: true, cages: true, jelly: true },
    en: 'The Library Ladder', conte: ['Le livre des antidotes est tout en haut. Bien sûr. Et il ronfle.', 'The book of antidotes is right at the top. Of course it is. And it is snoring.'],
    plan: [
      _, _,
      '___   ___',
      _, _,
      '___   ___',
      _, _,
      '___   ___',
      _, _],
    sur: [N, N, N, N, N, N, 'KKKKKKKKK', N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'jjjjjjjjj'],
    brume: { compte: [[3, 17]], zone: [N, N, N, N, N, N, N, N, N, '111111111', '111111111'] } },

  // 13. DIFFICILE
  { nom: 'La torsade monte jusqu\'au cou', idee: 'Le caramel part du haut et doit suivre toute la torsade ; les bulles du fond n\'ont qu\'un chemin en biais pour sortir.', couleurs: 5, coups: 23, buts: { jam: 78, bubbles: true },
    en: 'The Twist Is Up to His Neck', conte: ['Le voilà en sucre d\'orge jusqu\'au menton. « Ne me lèche pas », dit-il au chat.', 'He is barley sugar up to his chin. "Do not lick me," he tells the cat.'],
    plan: [
      _, _,
      '___  ____',
      '____  ___',
      '_____  __',
      _,
      '__  _____',
      '___  ____',
      '____  ___',
      'UUUUUUUUU',
      'UUUUUUUUU'],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N] },

  // 14. REPOS
  { nom: 'Qui a croqué la pomme ?', idee: 'Une pause à la cantine : les deux coffres à pépins sont empilés dans le trognon, gratte la peau tout autour.', couleurs: 5, coups: 20, coffres: [[3, 3, [0, 2]], [3, 7, [1, 3, 4]]], buts: { chests: true, jelly: true },
    en: 'Who Took a Bite of the Apple?', conte: ['Menu du jour : pomme ou cannelé. Toute la table regarde Sidoine. Il choisit la pomme.', 'On the menu: apple or cannelé. The whole table looks at Sidoine. He picks the apple.'],
    plan: [
      '    __   ',
      ' ___ ___ ',
      _, _,
      '_______  ',
      '______   ',
      '_______  ',
      _, _,
      ' _______ ',
      '  __ __  '],
    fond: [N, N, 'JJ.......', 'JJ.......', 'JJ.......', 'JJ.......', 'JJ.......', 'JJ.....JJ', 'JJ.....JJ', '.JJJJJJJ.', '..JJ.JJ..'] },

  { nom: 'La porte aux devinettes', idee: 'Trois clés dans la courbe, et tous les œufs sur le trait : casse les clés en premier, le point s\'ouvre et les œufs y tombent.', couleurs: 5, coups: 23, buts: { keys: true, eggs: true, jelly: true },
    en: 'The Riddling Door', conte: ['« Je suis brun, je colle et j\'ai un examen. Qui suis-je ? » Elle est vexante, cette porte.', '"I am brown, sticky, and have an exam. What am I?" This door is quite rude.'],
    plan: [
      ' _______ ',
      _, _,
      '___  ____',
      'KK_ _____',
      '   _____K',
      '  ______ ',
      '  FFFFF  ',
      '         ',
      '  GGGGG  ',
      '  GGGGG  '],
    fond: [N, N, N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..'] },

  { nom: 'Le soufflé se prend pour un nuage', idee: 'Les lampions cuisent la croûte, le cacao pousse par-dessous : descends par un bord, chaque sirop attend sa couleur.', couleurs: 5, coups: 18, buts: { lamps: true, choco: true, vases: true },
    en: 'The Soufflé Thinks It\'s a Cloud', conte: ['Cours de soufflé : interdit de respirer. Sidoine retient surtout un atchoum.', 'Soufflé class: no breathing allowed. Sidoine is mostly holding back an achoo.'],
    plan: [
      '     ___ ',
      '  _______',
      ' ________',
      _, _,
      ' _______ ',
      ' LLLLLLL ',
      ' aaXXXdd ',
      ' aaXXXdd ',
      ' aaXXXdd ',
      '  XXXXX  '] },

  // 17. SUPER DIFFICILE
  { nom: 'L\'armoire de l\'antidote', idee: 'Quatre tiroirs secrets dans deux battants étroits, un gros cannelé devant : décide quel côté fouiller à fond avant l\'autre.', couleurs: 5, coups: 28, geants: [[3, 1, 3, 2, 6]], tresors: [[0, 5, 3, 2], [6, 5, 3, 2], [1, 7, 3, 2], [5, 7, 3, 2]], buts: { treasures: true, giants: true, flies: true, jelly: true },
    en: 'The Antidote Cupboard', conte: ['Tiroir A comme antidote : vide. Tiroir Z comme « zut » : il est là !', 'Drawer A for antidote: empty. Drawer O for "oh bother": there it is!'],
    plan: [
      ' _______ ',
      _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      '__     __'],
    sur: [N, N, N, 'bbbb.bbbb', 'bbbb.bbbb', 'KKKK.KKKK', 'KKKK.KKKK', N, N, N, N],
    fond: [N, N, N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJ.....JJ', N] },

  // --- Le soir ---
  // 18. REPOS
  { nom: 'Un ruban de vanille au nez', idee: 'Une pause parfumée : la poule est posée au milieu du ruban : joue autour d\'elle, et gratte la boucle du bas pendant qu\'elle pond.', couleurs: 5, coups: 25, poules: [[4, 5]], buts: { golden: 9, jelly: true },
    en: 'Following a Ribbon of Vanilla', conte: ['Il sent si bon que toute l\'école le suit. La directrice marche en tête, bec ouvert.', 'He smells so good the whole school follows. The headmistress leads, beak open.'],
    plan: [
      ' ________',
      _, _,
      '____     ',
      '_______  ',
      _,
      '  _______',
      '     ____',
      _, _,
      '________ '],
    fond: [N, N, N, N, N, N, N, N, 'jjjjjjjjj', 'JJJJJJJJJ', 'jjjjjjjj.'] },

  { nom: 'Moins cinq à la grande horloge', idee: 'Les ressorts en fer dorment sous une rangée de hérissons : réveille-les au bon coup, et garde tes bonbons spéciaux pour dessous.', couleurs: 5, coups: 20, buts: { hedgehogs: true, tins: true, jelly: true },
    en: 'Five to by the Great Clock', conte: ['L\'examen est dans cinq minutes, et Sidoine a les deux genoux en caramel.', 'The exam is in five minutes, and both of Sidoine\'s knees are caramel.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '____ ____',
      '____ ____',
      '____ ____',
      '____   __',
      _, _,
      'hHhHhHhHh',
      ' _TTTTT_ ',
      '  TTTTT  '],
    fond: [N, N, 'JJJJ.....', 'JJJJ.....', 'JJJJ.....', 'JJJJ.....', N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Le Chaudron examinateur', idee: 'Tout ce que tu fais d\'un côté se répète de l\'autre : gonfle les ballons de ses anses, puis épate-le à coups de bonbons spéciaux.', couleurs: 5, coups: 17, miroir: true, buts: { boss: 24, balloons: true, cages: true, jelly: true },
    en: 'The Examining Cauldron', conte: ['Sujet : « Changez un élève en cannelé, puis faites-le revenir. » Moitié faite !', 'The question: "Turn a pupil into a cannelé, then bring him back." Half done already!'],
    plan: [
      '  _____  ',
      _,
      ' _______ ',
      _, _,
      'OO_____OO',
      'OO_____OO',
      'OO_____OO',
      ' _______ ',
      '__ ___ __',
      '__ ___ __'],
    fond: [N, N, N, N, N, N, N, N, '.JJJJJJJ.', 'JJ.JJJ.JJ', 'JJ.jjj.JJ'],
    sur: [N, N, N, N, N, N, N, N, '.KKKKKKK.', 'KK.kkk.KK', N] },
];
