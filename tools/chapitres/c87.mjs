// Chapitre 87 « Opéra Moka » (1721 à 1740) : l'air qui ne voulait pas finir.
// À l'Opéra Moka, la chaudière à café sert aussi d'orgue : on l'appelle le Grand Percolateur. Ce matin, en chauffant, il fredonne un petit air de rien du tout (1).
// L'air colle à l'oreille comme du chocolat (2) : le piano l'attrape (3), la harpe (4), la chorale (5), et plus personne ne sait jouer autre chose !
// La cheffe Eudoxie et Gédéon, le garçon de café, essaient tout : le coton (6), la note la plus haute de la Chantillini (7), une demi-pause (8), changer de partition (9).
// Rien à faire, l'orchestre entier le joue (10), les gâteaux aussi (11), le trombone (12), en canon (13), le disque (14), le violon (15), les cafetières (16), et tout le monde à la fois (17).
// Alors Eudoxie lève un doigt et écoute (18). L'air ne finit jamais… parce que deux gouttes de chocolat, tombées du Percolateur devant la dernière barre, ont fabriqué un signe de reprise (19) !
// On les essuie, le Percolateur joue enfin l'accord final (20). Un beau silence. Et au fond de la salle, quelqu'un crie : « Bis ! »
// Flacons = les notes, une couleur chacune, et les sirops du café-concert ; chocolat = l'air qui s'étale de tête en tête.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- L'air s'échappe ---
  { nom: 'Le premier café fredonne', idee: 'Neuf heures : le Grand Percolateur remplit la première tasse en sifflotant trois notes. Du jaune pour vider le café, et l\'anse te donne un peu de place à droite.', couleurs: 5, coups: 16, buts: { vases: true },
    plan: [
      '  _ _ _  ',
      '_______  ',
      '_________',
      '_______ _',
      '_______ _',
      '_________',
      '_______  ',
      '_______  ',
      'ccccccc  ',
      'ccccccc  ',
      ' ccccc   '] },

  { nom: 'Deux croches bien collantes', idee: 'La, la-la… le petit air colle déjà ! Les deux notes ont la tête en chocolat : passe de l\'une à l\'autre, sinon celle que tu oublies grimpe le long de sa queue.', couleurs: 5, coups: 22, buts: { choco: true, collect: { 4: 55 } },
    plan: [
      ' ________',
      ' ________',
      ' ________',
      ' ___  ___',
      ' ___  ___',
      ' ___  ___',
      '____ ____',
      '____ ____',
      '____ ____',
      'XXXX XXXX',
      ' XX   XX '] },

  { nom: 'Les touches noires sont en chocolat', idee: 'Le piano est tombé à la renverse, et tout tombe vers le haut ! Croque les touches noires entre deux blanches, puis force le couvercle doré.', couleurs: 5, coups: 18, envers: true, buts: { choco: true, crates: true },
    plan: [
      '333333333',
      '_X_X_X_X_',
      '_X_X_X_X_',
      '_X_X_X_X_',
      _, _, _, _,
      _,
      ' _______ ',
      ' _     _ '] },

  { nom: 'La harpe rouge et bleue', idee: 'Sur une harpe, les cordes rouges et bleues servent de repères : elles raccourcissent de gauche à droite, alors commence par les courtes ou par les longues ?', couleurs: 5, coups: 19, buts: { vases: true },
    plan: [
      _, _, _, _,
      '________a',
      '______eea',
      '____aaeea',
      '__eeaaee ',
      'aaeeaa   ',
      'aaee     ',
      'aa       '] },

  // --- On essaie tout ---
  { nom: 'La chorale attrape l\'air', idee: 'Il est entré par la droite et passe de bouche en bouche : arrête le chocolat au bout du rang, ou fais vite chanter les roses et les verts ?', couleurs: 5, coups: 17, buts: { vases: true, choco: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '_b____d_X',
      'bbb_dddXX',
      'bbbbddXXX',
      'bbbbddXXX'] },

  { nom: 'Du coton dans les oreilles', idee: 'Deux gros tampons de coton, et le petit air tourne toujours, coincé dans la tête : débouche une oreille, ou nettoie d\'abord la bouche qui fredonne ?', couleurs: 5, coups: 19, buts: { giants: true, choco: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      ' _______ ',
      ' 3XXXXX3 ',
      '  33X33  '],
    geants: [[0, 3, 2, 4, 14], [7, 3, 2, 4, 14]] },

  // 7. DIFFICILE
  { nom: 'Le contre-ut de la Chantillini', idee: 'La cantatrice va couvrir l\'air avec sa note la plus haute, et tout le cristal du buffet y passera : ouvre une porte dorée, puis casse le service de la bonne couleur.', couleurs: 5, coups: 23, buts: { vases: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '333___333',
      'bb3___3ee',
      'bb33333ee',
      'bb3ccc3ee'] },

  // 8. REPOS
  { nom: 'Une demi-pause a l\'air d\'un chapeau', idee: 'Sur la partition, c\'est un petit chapeau posé sur une ligne, et ça veut dire : chut. Du vert, du jaune, et on se tait deux temps.', couleurs: 5, coups: 22, buts: { collect: { 2: 62, 3: 62 } },
    plan: [
      '         ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      _, _, _,
      V] },

  { nom: 'Quatre pages dans le courant d\'air', idee: 'Eudoxie voulait changer de morceau, Gédéon a ouvert la porte : les pages sont collées au plafond, derrière les moulures. Perce au milieu, ou par les coins ?', couleurs: 5, coups: 22, envers: true, buts: { treasures: true, crates: true },
    plan: [
      '222222222',
      '222222222',
      '22_222_22',
      _, _, _, _,
      '____ ____',
      '___   ___',
      '___   ___',
      '__     __'],
    fond: ['JJJJJJJJJ', 'JJJJJJJJJ', 'JJ.JJJ.JJ', N, N, N, N, N, N, N, N],
    tresors: [[0, 0, 2, 3], [2, 0, 2, 2], [5, 0, 2, 2], [7, 0, 2, 3]],
    tapis: [[4, 1]] },

  // 10. LE GRAND TABLEAU
  { nom: 'Soixante musiciens, un seul air', idee: 'Vu du balcon, l\'orchestre s\'ouvre en éventail : les archets sur les bords, les cuivres au milieu, et l\'air qui se faufile entre les pupitres dorés. Coupe-lui la route, puis fais jouer un pupitre après l\'autre.', couleurs: 5, coups: 20, buts: { vases: true, choco: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      'a_______e',
      'aa33_33ee',
      'abb3X3dde',
      'b3XcccX3d'] },

  // --- Même les gâteaux ---
  { nom: 'L\'opéra, c\'est aussi un gâteau', idee: 'Au café-concert, on le sert en tranches : chocolat, café, chocolat, café. Chaque couche cache la suivante, alors creuse un puits ou enlève tout l\'étage ?', couleurs: 5, coups: 20, buts: { choco: true, vases: true },
    plan: [
      '    _    ',
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      'XXXXXXXXX',
      'ccccccccc',
      'XXXXXXXXX',
      'ccccccccc'] },

  { nom: 'La coulisse du trombone', idee: 'Elle est grippée, et le bouchon d\'huile est tout en haut à gauche : fais descendre la confiture, prends le virage, et remonte de l\'autre côté en décoinçant les bagues.', couleurs: 5, coups: 26, buts: { jam: 57, cages: true },
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _,
      ' _______ '],
    sur: [N, N, N, '......kkk', N, 'kkk......', N, N, '..KKKKK..', N, N],
    fond: ['ccc......', N, N, N, N, N, N, N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'En canon, à trois voix', idee: 'La même phrase, trois fois, chacun part quand l\'autre est déjà loin : les rangs glissent en sens contraires, guette le coup où les trois roses se retrouvent.', couleurs: 5, coups: 18, buts: { vases: true, choco: true, crates: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '3_33333_3',
      'bbb333XXX',
      'XXXbbb333',
      '333XXXbbb'],
    tapis: [[8, 1], [9, -1], [10, 1]] },

  // 14. REPOS
  { nom: 'Ce disque est rayé', idee: 'Il saute, il saute, il saute, et toujours au même endroit ! Puisqu\'il lui faut des rayures, offre-lui des rayés, et deux explosifs pour l\'aiguille.', couleurs: 5, coups: 20, buts: { special: { r: 9, w: 2 } },
    plan: [
      '   ___   ',
      ' _______ ',
      ' _______ ',
      _, 
      '____ ____',
      '___   ___',
      '____ ____',
      _,
      ' _______ ',
      ' _______ ',
      '   ___   '] },

  { nom: 'Le violon s\'est noué les cordes', idee: 'À force de jouer la même chose ! Trois cordes de sucre à détendre, et la taille est étroite : libère-les par le haut, les chevilles rouges et bleues attendent en bas.', couleurs: 5, coups: 20, buts: { cages: true, vases: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _,
      _,
      'aaa___eee',
      ' aa___ee '],
    sur: [N, '..K.K.K..', '..K.K.K..', '..K.K.K..', '..K.K.K..', '..K.K.K..', '..K.K.K..', '..K.K.K..', '..K.K.K..', N, N] },

  { nom: 'Six cafetières sifflent en chœur', idee: 'Tuuut ! Elles aussi connaissent l\'air, et le chocolat bout sur la plaque : retire les cafetières du feu deux par deux, puis récure la plaque.', couleurs: 5, coups: 23, meche: 9, buts: { timers: true, choco: true, crates: true },
    plan: [
      '_ _ _ _ _',
      '___ _ ___',
      _, _, _, _, _, _,
      '33_____33',
      '3XX333XX3',
      'XX33X33XX'],
    sur: [N, N, '.t.....t.', N, '...t.t...', N, 't.......t', N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Tutti ! Et plus personne ne s\'arrête', idee: 'Tout l\'opéra joue à la fois et la grosse caisse mène la danse : contiens le chocolat des deux coins, crève la caisse, et garde du rouge et du bleu pour les derniers pupitres.', couleurs: 5, coups: 24, buts: { choco: true, giants: true, vases: true, crates: true },
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      'aa3___3ee',
      'a3X333X3e',
      '3XX333XX3'],
    geants: [[3, 3, 3, 3, 15]] },

  // --- On écoute ---
  // 18. REPOS
  { nom: 'Le doigt levé d\'Eudoxie', idee: 'Un arc, un point dessous : c\'est un point d\'orgue, et tout le monde retient son souffle. Du rose et du bleu, sans bruit ; mais écoute, l\'air ne finit jamais…', couleurs: 5, coups: 23, buts: { collect: { 1: 40, 4: 40 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '___   ___',
      '___   ___',
      '__  _  __',
      '__ ___ __',
      '   ___   ',
      '    _    ',
      V] },

  { nom: 'Deux petits points de trop', idee: 'Couche la partition et regarde : deux gouttes de chocolat devant la dernière barre, et la fin est devenue une reprise ! Essuie les points, puis passe la barre dorée et la grosse barre bleue.', couleurs: 5, coups: 21, buts: { choco: true, crates: true, vases: true },
    plan: [
      ' _______ ',
      _, _, _, _, _,
      '_XX___XX_',
      '_XX___XX_',
      '333333333',
      'eeeeeeeee',
      'eeeeeeeee'] },

  // 20. GARDIEN
  { nom: 'L\'accord final du Percolateur', idee: 'C\'était lui qui gouttait ! Resserre ses joints en chocolat, ouvre ses robinets rouges et bleus, et souffle dans ses tuyaux à coups de bonbons spéciaux : pom, pom, POM. Un beau silence… et au fond de la salle : « Bis ! »', couleurs: 5, coups: 19, buts: { boss: 24, choco: true, vases: true },
    plan: [
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _, _, _, _,
      'X_______X',
      'Xaa3_3eeX',
      'XaaX3XeeX'] },
];
