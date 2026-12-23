// Chapitre 69 « Aquarium Gélatine » (1361 à 1380) : une nuit pour déménager tout le monde.
// Demain à huit heures, l'aquarium inaugure son Grand Bassin tout neuf. Philomène, soigneuse stagiaire, a donc une seule nuit, une liste de trente-deux locataires
// et un trousseau gros comme une pastèque pour faire passer chacun d'un bassin à l'autre. Le vieil Isidore dirige les pompes : quand elles soufflent, tout remonte.
// On lance les pompes et on ouvre le bassin tactile (1-2), on déménage les méduses, les manchots, les hippocampes et les loutres (3-6), le requin-marteau (7) ;
// le poisson-lune bâille (8), les anguilles font sauter les plombs (9), et voici le tunnel de verre (10). Les huîtres et le varech (11-12), la salle des pompes (13),
// un sourire (14), Ventouse le poulpe, qui ouvre les portes mieux que tout le monde (15), le dîner (16)… Reste la dernière de la liste : Gélatine, la méduse géante,
// bien trop grande pour les portes (17). On goûte en réfléchissant (18), on fait passer les retardataires (19), et on trouve : quand Gélatine rit, elle se dégonfle (20) !
// Monde à l'envers = les pompes soufflent ; portes = les sas entre les bassins ; géants = les gros locataires ; gelée = les vitres à laver.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export default [
  // --- La liste de Philomène ---
  { nom: 'La grosse pompe se réveille', idee: 'Isidore lance la pompe et tout remonte par le tuyau : la grosse bulle est coincée sous son couvercle, tape dessous.', couleurs: 5, coups: 17, envers: true, buts: { crates: true },
    plan: [
      '  22222  ',
      ' 2233322 ',
      ' 3_____3 ',
      ' _______ ',
      '  _____  ',
      _, _, _, _, _,
      ' _______ '] },

  { nom: 'Le bassin qu\'on a le droit de toucher', idee: 'Le bassin tactile est fermé pour la nuit et ses vitres sont pleines de traces de doigts : une clé dans chaque coin, puis un grand coup de chiffon.', couleurs: 5, coups: 20, buts: { keys: true, jelly: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      'GGGGGGGGG',
      'GGGGGGGGG',
      'GGGGGGGGG',
      _,
      '33_____33',
      'K33___33K'],
    fond: [N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N] },

  { nom: 'Deux méduses dans l\'ascenseur', idee: 'Elles montent côte à côte, l\'ombrelle en haut et les fils qui traînent : joue dans l\'allée du milieu pour démêler les deux à la fois.', couleurs: 5, coups: 23, envers: true, buts: { cages: true },
    plan: [
      ' __   __ ',
      '____ ____',
      _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: ['.KK...KK.', 'KKKK.KKKK', 'KKKK.KKKK', 'K..K.K..K', 'K..K.K..K', 'k..k.k..k', N, N, N, N, N] },

  { nom: 'Papa manchot ne lâche pas son œuf', idee: 'Deux papas debout, leurs œufs au chaud entre les pieds : chatouille les papas par l\'allée du milieu, ou commence par les nids ?', couleurs: 5, coups: 19, buts: { giants: true, eggs: true },
    plan: [
      ' __   __ ',
      _, _, _, _, _, _, _,
      '_33___33_',
      '3FF3_3FF3',
      '3FF3_3FF3'],
    geants: [[1, 2, 2, 5, 15], [6, 2, 2, 5, 15]] },

  { nom: 'Le sas des hippocampes', idee: 'Deux aquariums fermés de chaque côté du couloir, et la seule clé collée au plafond : monte la chercher droit devant toi, puis lave les deux vitrines.', couleurs: 5, coups: 18, envers: true, buts: { keys: true, jelly: true },
    plan: [
      '___3K3___',
      '___333___',
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      _, _, _,
      '___   ___',
      '__     __'],
    fond: [N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N] },

  { nom: 'Les loutres se tiennent la patte', idee: 'Elles dorment sur le dos en se tenant la patte pour ne pas dériver : glisse-toi entre les deux, et le petit d\'en dessous se réveillera aussi.', couleurs: 5, coups: 24, envers: true, buts: { giants: true, crates: true },
    plan: [
      '222222222',
      '22_____22',
      _, _, _, _, _, _, _, _,
      ' _______ '],
    geants: [[0, 3, 4, 2, 15], [5, 3, 4, 2, 15], [3, 7, 3, 1, 10]] },

  // 7. DIFFICILE
  { nom: 'Le requin-marteau dans le couloir', idee: 'Sa tête barre presque tout le couloir et sa queue bouche le sas : descends par la gauche ou par la droite, mais il te faudra les deux clés.', couleurs: 5, coups: 20, buts: { giants: true, keys: true, jelly: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _,
      '222GGG222',
      '222GGG222',
      '2K2GGG2K2'],
    fond: [N, N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...'],
    geants: [[1, 1, 7, 2, 15], [3, 3, 3, 4, 14]] },

  // 8. REPOS
  { nom: 'Le poisson-lune bâille', idee: 'Il est tout rond, il n\'est pas pressé, et c\'est contagieux : du jaune pour la lune, du bleu pour l\'eau.', couleurs: 5, coups: 20, buts: { collect: { 2: 62, 4: 62 } },
    plan: [
      '    __   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      '__ ______',
      _,
      '  _______',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '    __   '] },

  { nom: 'Les anguilles font sauter les plombs', idee: 'Plus de lumière, et les portes se sont bloquées ! Les étincelles montent vers le compteur : éteins-les en chemin décroche les deux clés, et essuie la suie derrière les portes.', couleurs: 5, coups: 23, envers: true, meche: 10, buts: { timers: true, keys: true, jelly: true },
    plan: [
      '3K33_33K3',
      '333___333',
      _, _,
      'GGGG_GGGG',
      'GGGG_GGGG',
      _, _, _, _,
      ' _______ '],
    fond: [N, N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', N, N, N, N, N],
    sur: [N, N, N, N, N, N, 't...t...t', '..t...t..', 't...t...t', N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le tunnel de verre', idee: 'La grande raie plane au-dessus de l\'arche et l\'on passe dessous : ouvre la voûte par les deux pieds, frotte tout le verre, et la raie te dira bonsoir.', couleurs: 5, coups: 21, buts: { keys: true, jelly: true, giants: true },
    plan: [
      ' _______ ',
      _, _, _, _,
      '__GGGGG__',
      '_GGGGGGG_',
      '_GG___GG_',
      '_GG___GG_',
      '_GG___GG_',
      'K22___22K'],
    fond: [N, N, N, N, N, '..JJJJJ..', '.JJJJJJJ.', '.JJ...JJ.', '.JJ...JJ.', '.JJ...JJ.', N],
    geants: [[2, 2, 5, 2, 15]] },

  // --- Les coulisses ---
  { nom: 'Trois huîtres au plafond', idee: 'Les pompes ont collé les huîtres en haut, et chacune serre sa perle : elles bâillent un tout petit peu, vise la fente avant de t\'attaquer à la coquille.', couleurs: 5, coups: 25, envers: true, buts: { treasures: true, crates: true },
    plan: [
      '222222222',
      '3_33_33_3',
      _, _, _, _, _, _, _,
      '__ ___ __',
      '_  _ _  _'],
    fond: ['JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, N, N, N, N, N],
    tresors: [[0, 0, 3, 2], [3, 0, 3, 2], [6, 0, 3, 2]] },

  { nom: 'La forêt de varech', idee: 'De longues algues collantes, et une vase au chocolat qui gagne du terrain : coupe une algue par le bas, tu tiendras la vase en même temps.', couleurs: 5, coups: 18, buts: { choco: true, cages: true },
    plan: [
      ' _ ___ _ ',
      _, _, _, _, _, _, _, _,
      'X__XXX__X',
      'XXXXXXXXX'],
    sur: [N, N, '.K..K..K.', '.K..K..K.', '.K..K..K.', '.K..K..K.', '.K..K..K.', '.K..K..K.', '.K..K..K.', N, N] },

  // 13. DIFFICILE
  { nom: 'La salle des pompes', idee: 'Trois gros tuyaux, une clé en haut des deux petits, et celui du milieu fermé par une vanne : prépare tes rayés dans la cuve, ils monteront tout seuls.', couleurs: 5, coups: 22, envers: true, buts: { keys: true, jelly: true, crates: true },
    plan: [
      '1K 222 K1',
      '11 222 11',
      '__ GGG __',
      '__ GGG __',
      '__ GGG __',
      _, _, _,
      _, _,
      ' _______ '],
    fond: [N, N, '...JJJ...', '...JJJ...', '...JJJ...', N, N, N, N, N, N] },

  // 14. REPOS
  { nom: 'L\'axolotl sourit toujours', idee: 'Même à deux heures du matin ! Du rose pour ses joues et du rouge pour ses plumeaux, prends ton temps.', couleurs: 5, coups: 20, buts: { collect: { 0: 62, 1: 62 } },
    plan: [
      '_ _____ _',
      _,
      _,
      '__ ___ __',
      _,
      _,
      '_ _____ _',
      '__     __',
      _,
      ' _______ ',
      '  _____  '] },

  { nom: 'Ventouse ouvre toutes les portes', idee: 'Le poulpe tient une clé au bout de trois de ses bras : tire sur les bras par les côtés, et sa grosse tête suivra.', couleurs: 5, coups: 25, buts: { keys: true, giants: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      'GG_____GG',
      'GG_____GG',
      _,
      _,
      '3_3_3_3_3',
      '3_3_3_3_3',
      '3_3_3_3_3',
      'K_2_K_2_K'],
    geants: [[2, 2, 5, 4, 15]] },

  { nom: 'Le dîner colle au plafond', idee: 'Isidore a oublié d\'éteindre la pompe avant le repas : les soupes sont en haut, rouge, jaune et verte, sous les torchons emmêlés. Tiens les trois couleurs prêtes.', couleurs: 5, coups: 21, envers: true, buts: { vases: true, cages: true },
    plan: [
      'aaacccddd',
      'aaacccddd',
      '_a__c__d_',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, N, 'KKK.K.KKK', '.K.KKK.K.', N, N, N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Gélatine ne passe pas', idee: 'La dernière de la liste est coincée dans le tuyau ! Décroche les clés au-dessus d\'elle, ouvre les deux sas du bas, et étale sa gelée partout pour que ça glisse.', couleurs: 5, coups: 21, envers: true, buts: { giants: true, keys: true, jam: 72 },
    plan: [
      '3K33333K3',
      '333333333',
      _, _, _, _, _, _,
      'GGG___GGG',
      'GGG___GGG',
      _],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'],
    geants: [[2, 3, 5, 4, 15]] },

  // 18. REPOS
  { nom: 'Le goûter de cinq heures du matin', idee: 'Des biscuits en forme de poisson, et on réfléchit : des rayés pour les arêtes, des explosifs pour les miettes.', couleurs: 5, coups: 21, buts: { special: { r: 9, w: 5 } },
    plan: [
      '         ',
      '  ____  _',
      ' ______ _',
      _,
      '_ _______',
      _,
      _,
      _,
      ' ______ _',
      '  ____  _',
      '         '] },

  { nom: 'La navette des poissons-clowns', idee: 'Quatre retardataires montent en bulle jusqu\'au Grand Bassin : les hublots du haut sont sales et presque tous bouchés, dégage les bonnes colonnes.', couleurs: 5, coups: 25, envers: true, cerises: 4, buts: { cherries: 4, jelly: true },
    plan: [
      '222_2_222',
      '222___222',
      _, _, _, _, _, _, _,
      ' _______ ',
      '   ___   '],
    fond: ['JJJJJJJJJ', 'JJJJJJJJJ', 'JJJ...JJJ', N, N, N, N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Gélatine a le fou rire', idee: 'Quand elle rit, elle se dégonfle ! Ouvre la dernière porte, chatouille-la à coups de bonbons spéciaux, et tout le monde sera à l\'heure pour l\'ouverture.', couleurs: 5, coups: 18, envers: true, buts: { boss: 22, keys: true },
    plan: [
      '  3K3K3  ',
      ' 333_333 ',
      _, _, _,
      'GGG___GGG',
      'GGG___GGG',
      _, _,
      '_ _ _ _ _',
      '_ _ _ _ _'] },
];
