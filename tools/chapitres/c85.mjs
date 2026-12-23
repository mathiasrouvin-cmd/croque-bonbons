// Chapitre 85 « Parc Pop-Corn » (1681 à 1700) : la plus longue file d'attente du monde.
// Dix heures, le parc ouvre. Devant la grille, une file immense, et personne ne sait ce qu'il y a au bout. « Si elle est si longue, c'est que c'est formidable ! »
// dit Papi Octave, et Zélie se met derrière lui. Toute la journée, la file passe PARTOUT : la grille (1), les cordons (2), le seau de pop-corn (3), les autos tamponneuses (4),
// les moineaux (5), le cinéma en plein air (6), la grande montée (7), les oreilles de lapin (8), la grande roue (9), le Grand Huit (10), la pince aux peluches (11), l'ours coincé (12),
// le looping (13), un banc (14). Même Mado, la dame du pop-corn, a quitté sa machine pour faire la queue : le caramel déborde (15). Le soir, dans la fumée, Zélie reconnaît
// un dos : c'est celui de Papi (16). La file fait une boucle, chacun attendait derrière tout le monde (17) ! Fou rire général (18). Puisqu'on est déjà en rang, voilà la parade (19),
// jusqu'à la machine de Mado, pleine à craquer (20) : au bout de la file, il y avait du pop-corn pour tous.
// Silhouettes = images, jamais deux fois la même : tout ce qui est cité ci-dessus (la pince est dessinée par les trous et tient vraiment le géant).
// Caisses : la montée (7), le quai du looping (13), le manteau de Papi (16), rien d'autre. Géant : la boîte de pop-corn dans la pince (11), un seul.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['balloons', 'keys'],
  couleurs: { cadre: '#d9e3ff', ombre: '#1b2c80', panneau: '#5f7de0', ciel: '#fffae3', ciel2: '#ffe9ad', sol: '#e3b45a', contour: '#3346a6', carte: ['#ffe08a', '#6f8cf0'] },
  // un seau de pop-corn : quatre gros grains éclatés, un seau évasé à rayures orange et crème
  embleme: '<g fill="#fff3b0" INK><circle cx="24" cy="36" r="15"/><circle cx="76" cy="36" r="15"/><circle cx="50" cy="22" r="17"/><circle cx="50" cy="40" r="15"/></g><path d="M12 46H88L77 95H23Z" fill="#fffdf4" INK/><path d="M12 46H29L35 95H23ZM43 46H57L55 95H45ZM71 46H88L77 95H65Z" fill="#ff7a1f"/><path d="M12 46H88L77 95H23Z" fill="none" INK/><g fill="#f0b429"><circle cx="46" cy="20" r="5"/><circle cx="22" cy="33" r="4"/><circle cx="78" cy="33" r="4"/></g>',
};
export default [
  // --- On prend la file ---
  { nom: 'C\'est ici qu\'on fait la queue ?', idee: 'La grille du parc est fermée : gonfle les ballons de l\'entrée, leur souffle ira chercher les clés au pied des tourelles.', couleurs: 5, coups: 19, buts: { balloons: true, keys: true, jelly: true },
    en: 'Is This Where We Queue?', conte: ['« Une file pareille, c\'est forcément formidable ! » dit Papi Octave. Zélie le suit.', '"A queue this long must be for something great!" says Grandpa Octave. Zélie follows.'],
    plan: [
      '__  _  __',
      '__ ___ __',
      _, _, _,
      '_OO___OO_',
      '_OO___OO_',
      '___GGG___',
      '___GGG___',
      'K__GGG__K',
      'K__GGG__K'],
    fond: ['jj.....jj', N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', '...JJJ...', '...JJJ...'] },

  { nom: 'Zigzag entre les cordons', idee: 'Deux équipes de hérissons dorment à tour de rôle, à gauche puis à droite : joue toujours du côté réveillé, les tapis t\'amènent des bonbons.', couleurs: 5, coups: 19, tapis: [[1, 1], [6, -1]], buts: { hedgehogs: true, jelly: true },
    en: 'Zigzag Between the Ropes', conte: ['Trois pas à droite, trois pas à gauche. « On avance ! » Pas vraiment, Papi.', 'Three steps right, three steps left. "We\'re moving!" Not really, Grandpa.'],
    plan: [
      _, _, _,
      '     ____',
      '     ____',
      _, _,
      '____     ',
      '____     ',
      'hhhhhHHHH',
      'hhhhHHHHH'],
    fond: [N, N, N, '.....JJJJ', '.....JJJJ', N, N, 'JJJJ.....', 'JJJJ.....', N, N] },

  { nom: 'Un seau pour patienter', idee: 'Le seau a ses rayures de flacons, rouge, jaune et bleu : vide-les par les deux fentes, les bulles du fond remonteront.', couleurs: 5, coups: 23, buts: { vases: true, bubbles: true },
    en: 'A Bucket While We Wait', conte: ['Mado sert un seau, puis demande : « Au fait, la file, c\'est pour quoi ? »', 'Mado serves one bucket, then asks: "By the way, what is the queue for?"'],
    plan: [
      ' __ _ __ ',
      _, _, _,
      'aa_ccc_ee',
      'aa_ccc_ee',
      'aa_ccc_ee',
      ' a_ccc_e ',
      ' a_ccc_e ',
      ' UUUUUUU ',
      ' UUUUUUU '] },

  { nom: 'Quatre autos, une seule flaque', idee: 'Quatre autos fermées à clé autour d\'une flaque de soda : ouvre-les avec leurs couleurs, elles t\'aideront à l\'étaler partout.', couleurs: 5, coups: 18, coffres: [[1, 1, [0, 2]], [6, 1, [3, 4]], [1, 8, [1, 4]], [6, 8, [0, 3]]], buts: { chests: true, jam: 79, cages: true },
    en: 'Four Cars, One Puddle', conte: ['Quatre autos tamponneuses se disent pardon. Personne ne veut passer devant.', 'Four bumper cars keep saying sorry. Nobody wants to go first.'],
    plan: [
      ' _______ ',
      _, _, _,
      '____ ____',
      '___   ___',
      '____ ____',
      _, _, _,
      ' _______ '],
    sur: [N, N, N, N, 'KKK...KKK', 'KKK...KKK', 'KKK...KKK', N, N, N, N],
    fond: [N, N, N, '...ccc...', N, N, N, N, N, N, N] },

  { nom: 'Les moineaux font aussi la queue', idee: 'La poule couve dans le ventre du moineau et le petit train passe dessous : joue entre les deux, chaque coup comptera double.', couleurs: 5, coups: 21, poules: [[5, 4]], rails: [[[0, 5], [3, 5], [3, 7], [6, 7]]], buts: { golden: 15, rails: true, flies: true },
    en: 'Even the Sparrows Queue Up', conte: ['Les moineaux attendent en rang. La poule, elle, prétend qu\'elle était là avant.', 'The sparrows wait in line. The hen claims she was there first.'],
    plan: [
      '    ____ ',
      '   ______',
      '_  _____ ',
      '__ _____ ',
      _, _, _,
      '________ ',
      ' _______ ',
      '  _____  ',
      '  __ __  '],
    sur: ['....bbbb.', '....bbbb.', '...bbbbb.', '...bbbbb.', N, N, N, N, N, N, N] },

  // --- La file passe partout ---
  { nom: 'Silence, le film commence', idee: 'Les bobines en fer sont derrière l\'écran blanc : du bleu pour lancer le film, et des bonbons spéciaux tout prêts pour les ouvrir.', couleurs: 5, coups: 25, buts: { tins: true, jelly: true },
    en: 'Hush, the Film Is Starting', conte: ['La file traverse l\'écran. Le public applaudit : « Quel suspense ! »', 'The queue walks across the screen. The audience claps: "What suspense!"'],
    plan: [
      _, _, _,
      '__TTTTT__',
      '__TTTTT__',
      _, _, _,
      '   ___   ',
      '  _____  ',
      ' _______ '],
    fond: [N, N, N, N, N, N, N, N, N, '..jjjjj..', '.JJJJJJJ.'],
    brume: { compte: [[4, 18]], zone: [N, '..11111..', '..11111..', '..11111..', '..11111..', '..11111..', N, N, N, N, N] } },

  // 7. DIFFICILE
  { nom: 'Clac, clac, la grande montée', idee: 'Sous les rails en caisses violettes, une pente entière de noix caramélisées : perce la croûte en un point, puis frappe chaque noix deux fois de suite.', couleurs: 5, coups: 27, buts: { nuts: true, crates: true },
    en: 'Click, Clack, the Big Climb', conte: ['Le wagon monte, monte… et se range poliment derrière le wagon de devant.', 'The car climbs and climbs… then politely queues behind the car in front.'],
    plan: [
      '      ___',
      '      ___',
      '    _____',
      '    _____',
      '  _______',
      '  _______',
      _, _,
      '33333____',
      'NNNNN33__',
      'NNNNNNN33'] },

  // 8. REPOS
  { nom: 'Des oreilles pour tout le monde', idee: 'Une pause déguisée : les oreilles changent de couleur à chaque coup, le museau est barbouillé de chocolat.', couleurs: 5, coups: 21, buts: { choco: true, collect: { 1: 68 } },
    en: 'Ears for Everybody', conte: ['Zélie porte des oreilles de lapin. Papi aussi, mais à l\'envers. Ça lui va bien.', 'Zélie wears bunny ears. So does Grandpa, upside down. It suits him.'],
    plan: [
      ' __   __ ',
      ' __   __ ',
      ' __   __ ',
      ' __   __ ',
      ' _______ ',
      _, _,
      '___XXX___',
      '__XXXXX__',
      ' XXXXXXX ',
      '  XXXXX  '],
    sur: ['.mm...mm.', '.mm...mm.', '.mm...mm.', '.mm...mm.', N, N, N, N, N, N, N] },

  { nom: 'Un tour de roue pour Papi', idee: 'Les nacelles s\'allument une à une, de chaque côté de la roue : les ballons du bas peuvent en éclairer plusieurs d\'un souffle.', couleurs: 5, coups: 23, buts: { lamps: true, balloons: true },
    en: 'One Turn of the Wheel for Grandpa', conte: ['De là-haut, on voit toute la file. « Et le bout ? » « Il y a un nuage devant. »', 'From up here you can see the whole queue. "And the end?" "There\'s a cloud."'],
    plan: [
      '  _____  ',
      ' _______ ',
      '__  _  __',
      '__  _  __',
      _, _,
      'LL  _  LL',
      'LL  _  LL',
      ' L_____L ',
      '  OOOOO  ',
      '  OOOOO  '] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le Grand Huit', idee: 'Il s\'appelle ainsi parce que c\'est un huit ! Les deux clés sont gardées par les hérissons, tout en bas, la gare du milieu s\'ouvre après.', couleurs: 5, coups: 28, buts: { keys: true, hedgehogs: true, jelly: true },
    en: 'The Big Figure Eight', conte: ['Un huit, ça n\'a ni début ni fin. Zélie fronce les sourcils : tiens, tiens…', 'A figure eight has no start and no end. Zélie frowns: well, well…'],
    plan: [
      '  _____  ',
      ' _______ ',
      '___   ___',
      '___   ___',
      ' _GGGGG_ ',
      ' _GGGGG_ ',
      _,
      '___   ___',
      '___   ___',
      '__hHhHh__',
      ' K_HhH_K '],
    fond: [N, N, 'JJJ...JJJ', 'JJJ...JJJ', '..jjjjj..', '..jjjjj..', N, N, N, N, N] },

  // --- La file continue ---
  { nom: 'La pince aux peluches', idee: 'La pince tient une grosse boîte de pop-corn : frappe-la par en dessous, puis trie les peluches rouges, vertes et bleues.', couleurs: 5, coups: 26, geants: [[3, 3, 3, 2, 7]], buts: { giants: true, vases: true, bubbles: true },
    en: 'The Plush Claw', conte: ['La pince attrape une peluche, réfléchit, et la remet bien à sa place dans le rang.', 'The claw grabs a plush toy, thinks it over, and puts it back in line.'],
    plan: [
      '____ ____',
      '____ ____',
      '__     __',
      '__ ___ __',
      '__ ___ __',
      _, _,
      'aaa___eee',
      'aaadddeee',
      'aaadddeee',
      ' UUUUUUU '] },

  { nom: 'La fermeture de Poupou l\'ours', idee: 'La fermeture éclair est coincée du museau au ventre : ouvre-la cran par cran, son goûter est rangé dans les deux pattes.', couleurs: 5, coups: 21, coffres: [[0, 4, [0, 1, 4]], [7, 4, [1, 2, 3]]], tresors: [[1, 9, 3, 2], [5, 9, 3, 2]], buts: { cages: true, treasures: true, chests: true },
    en: 'Poupou the Bear\'s Zip', conte: ['Poupou fait la queue depuis ce matin. Sa fermeture est coincée, son goûter aussi.', 'Poupou has queued since morning. His zip is stuck, and so is his snack.'],
    plan: [
      '__     __',
      _, _,
      ' _______ ',
      _, _, _, _, _,
      ' ___ ___ ',
      ' ___ ___ '],
    sur: [N, N, N, '...KKK...', '...KKK...', '...KKK...', '...KKK...', '...KKK...', '...KKK...', N, N],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', '.JJJ.JJJ.', '.JJJ.JJJ.'] },

  // 13. DIFFICILE
  { nom: 'La tête en bas dans le looping', idee: 'Tout ce qu\'on avait dans les poches tombe de la boucle : ouvre le quai de caisses sous les cerises, un côté après l\'autre.', couleurs: 5, coups: 28, cerises: 5, buts: { cherries: 5, crates: true },
    en: 'Upside Down in the Loop', conte: ['En haut du looping, les poches se vident. Papi salue ses cerises au passage.', 'At the top of the loop, pockets empty out. Grandpa waves at his cherries.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      ' _______ ',
      _, _,
      '2222_2222',
      '3333_3333'] },

  // 14. REPOS
  { nom: 'Un banc ! Garde ma place', idee: 'Cinq minutes assis : les abeilles tournent autour du goûter, les pieds du banc ont bien besoin d\'un coup d\'éponge.', couleurs: 5, coups: 20, buts: { flies: true, jelly: true },
    en: 'A Bench! Save My Spot', conte: ['Papi s\'assoit cinq minutes. Derrière lui, tout le monde s\'assoit cinq minutes.', 'Grandpa sits down for five minutes. Behind him, everyone sits for five minutes.'],
    plan: [
      ' _______ ',
      _,
      '__     __',
      _, _,
      '__     __',
      _, _, _,
      '__     __',
      '__     __'],
    sur: [N, N, N, '.bbbbbbb.', '.bbbbbbb.', N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'jj.....jj', N] },

  // --- Plus personne à la machine ---
  { nom: 'La rivière de caramel', idee: 'Le caramel part d\'en haut à gauche et doit couler jusqu\'au dernier coin, à droite, où il a durci : contourne la poule assise en plein courant, puis délivre les bonbons du bout.', couleurs: 5, coups: 21, poules: [[4, 5]], buts: { jam: 72, golden: 9 },
    en: 'The Caramel River', conte: ['Mado a quitté sa machine pour faire la queue ! Le caramel, lui, n\'attend personne.', 'Mado left her machine to join the queue! The caramel waits for no one.'],
    plan: [
      '______   ',
      '______   ',
      '_______  ',
      '________ ',
      _, _, _,
      ' ________',
      '  _______',
      '   ______',
      '   ______'],
    sur: [N, N, N, N, N, N, N, N, N, '...kkkkkk', '...kkkkkk'],
    fond: ['cc.......', 'cc.......', N, N, N, N, N, N, N, N, N] },

  { nom: 'Ce dos, c\'est Papi !', idee: 'Un chapeau, deux épaules, un manteau de fumée : lève-la avec du jaune, puis défais les gros boutons du manteau.', couleurs: 5, coups: 28, buts: { crates: true, jelly: true },
    en: 'That Back Is Grandpa\'s!', conte: ['Dans la fumée, Zélie voit un dos. Un chapeau. Mais Papi était DERRIÈRE elle !', 'Through the smoke, Zélie sees a back. A hat. But Grandpa was BEHIND her!'],
    plan: [
      '   ___   ',
      '  _____  ',
      _,
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _,
      '__22222__',
      '__33333__',
      '__33333__'],
    fond: [N, N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'jj.....jj', 'jj.....jj'],
    brume: { compte: [[2, 17]], zone: [N, N, N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', '..11111..'] } },

  // 17. SUPER DIFFICILE
  { nom: 'La file se mord la queue', idee: 'La file s\'enroule sur elle-même : coupe le chocolat d\'abord, ouvre les noix au milieu, garde tes bonbons spéciaux pour les deux coins de fer.', couleurs: 5, coups: 26, buts: { choco: true, nuts: true, tins: true },
    en: 'The Queue Bites Its Own Tail', conte: ['On tourne en rond depuis ce matin ! Chacun attendait derrière tout le monde.', 'We have been going in circles all day! Everyone was waiting behind everyone.'],
    plan: [
      '________ ',
      _,
      '__    ___',
      '__ __ ___',
      '__ __ ___',
      '__ ______',
      _,
      'XXX___XXX',
      'XXXNNNXXX',
      'IIXNNNXII',
      'IIINNNIII'] },

  // --- Tous ensemble ---
  // 18. REPOS
  { nom: 'Le fou rire de la file', idee: 'Une pause pour rire : ce que tu joues à gauche se rejoue à droite, et toutes les dents du sourire sont des œufs.', couleurs: 5, coups: 15, miroir: true, buts: { eggs: true, jelly: true, collect: { 2: 80 } },
    en: 'The Queue Gets the Giggles', conte: ['Ha ! Un rire part de Zélie, fait tout le tour du parc et lui revient dans le dos.', 'Ha! A laugh leaves Zélie, runs all round the park and comes back behind her.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '__ ___ __',
      '__ ___ __',
      _, _,
      'FF_____FF',
      'FFFFFFFFF',
      'FFFFFFFFF',
      ' FFFFFFF ',
      '  _____  '],
    fond: ['..JJJJJ..', '.JJJJJJJ.', 'JJ.jjj.JJ', 'JJ.jjj.JJ', N, N, N, N, N, N, N] },

  { nom: 'Puisqu\'on est déjà en rang', idee: 'Le saxophone est bouché : vide les flacons du coude pour atteindre les deux clés, et le pavillon s\'ouvrira.', couleurs: 5, coups: 25, buts: { keys: true, vases: true, jelly: true },
    en: 'Since We\'re Already in Line', conte: ['Il ne manquait que la musique. Un saxophone, et la file devient une parade !', 'All it lacked was music. One saxophone, and the queue becomes a parade!'],
    plan: [
      '_____  __',
      '_____  __',
      '_____  __',
      ' GGGG  __',
      ' GGGG  __',
      ' ____ ___',
      ' ________',
      ' ________',
      ' aaa__ccc',
      ' aaaddccc',
      '  KaddcK '],
    fond: [N, N, N, '.JJJJ....', '.JJJJ....', '.JJJJ....', N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'La machine prête à craquer', idee: 'La machine de Mado est pleine jusqu\'au toit : essuie le toit, gonfle les grains au-dessus des hérissons, allume les roues, et finis à coups de bonbons spéciaux.', couleurs: 5, coups: 18, buts: { boss: 24, jelly: true, hedgehogs: true, lamps: true },
    en: 'The Machine About to Burst', conte: ['Pop ! Au bout de la file, il y avait donc ça : du pop-corn pour tout le monde.', 'Pop! So that is what waited at the end of the queue: popcorn for everyone.'],
    plan: [
      ' _______ ',
      _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _,
      '__OOOOO__',
      'LLhHhHhLL',
      'LL HhH LL',
      'LL     LL'],
    fond: ['.JJJJJJJ.', 'JJJJJJJJJ', N, N, N, N, N, N, N, N, N] },
];
