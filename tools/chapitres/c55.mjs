// Chapitre 55 « Théâtre Sucette » (1081 à 1100) : qui grignote le décor ?
// Ce soir, première de « La Belle au bois fondant », avec un décor entièrement en sucre. Mais Ninon, la souffleuse, trouve le château à moitié croqué (1),
// une grande main sur le mur (2) et la robe de la diva tachée (3). Elle enquête : la loge (4), les jumelles du balcon (5), la scène qui tourne (6), les cintres (7). Entracte (8) :
// l'esquimau aussi est croqué ! La malle aux costumes (9), le grand rideau s'ouvre quand même (10), Ninon souffle le texte (11), le gâteau du deuxième acte est faux (12).
// La marionnette s'emmêle (13), des roses (14), le dragon fume pour de vrai (15), la contrebasse a un creux (16). Des miettes mènent au lac, sous la scène (17). Le masque tombe (18) :
// c'est le Fantôme, qui connaît toute la pièce par cœur et mange quand il a le trac. On lui donne une loge (19), et le voilà enfin sur scène (20).
// Silhouettes = images : château croqué, main, robe à crinoline, miroir de loge, jumelles, plateau tournant, contrepoids, esquimau croqué, malle à poignée, façade à fronton, bulle de parole,
// gâteau à étages, marionnette sur ses fils, bouquet noué, tête de dragon, contrebasse, tuyaux d'orgue, masque, étoile, fantôme en haut-de-forme.
// Miroir = 4, 5, 17, 18. Caisses : 16 seulement. Géant : 18 seulement (c'est le masque).
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export const habillage = {
  vedettes: ['mirror', 'keys'],
  couleurs: { cadre: '#ffe3a6', ombre: '#6d1233', panneau: '#b4405f', ciel: '#fff7ea', ciel2: '#f3cfd2', sol: '#b98a6a', contour: '#8a1f3f', carte: ['#e58a94', '#c4526b'] },
  // le masque du Fantôme, planté sur un bâton de sucette : un loup d'ivoire, deux yeux noirs, un bord d'or
  embleme: '<path d="M71 50H81V97H71Z" fill="#fff" INK/><path d="M4 26Q28 14 50 28 72 14 96 26 98 66 72 70 58 70 50 56 42 70 28 70 2 66 4 26Z" fill="#f2a71b" INK/><path d="M13 33Q31 25 50 38 69 25 87 33 86 59 71 61 60 60 50 46 40 60 29 61 14 59 13 33Z" fill="#fff6dc"/><path d="M20 44Q32 34 42 48 30 58 20 44Z" fill="#2b1a2e"/><path d="M80 44Q68 34 58 48 70 58 80 44Z" fill="#2b1a2e"/><circle cx="50" cy="27" r="8" fill="#17a398" INK/>',
};
export default [
  // --- Avant la première ---
  { nom: 'Le château entre en scène', idee: 'Quatre clés au pied des tours, des mèches juste au-dessus : occupe-toi des mèches en descendant, la grande porte s\'ouvre à la dernière clé.', couleurs: 5, coups: 22, meche: 12, buts: { keys: true, timers: true, jelly: true },
    en: 'The Castle Takes the Stage', conte: ['Tout le décor est en sucre. Ninon, la souffleuse, regarde : qui a croqué la tour ?', 'The whole set is made of sugar. Ninon the prompter stares: who bit the tower?'],
    plan: [
      '__ __    ',
      '__ ___   ',
      '_______  ',
      '________ ',
      _, _, _,
      '___GGG___',
      '___GGG___',
      '___GGG___',
      'KK_GGG_KK'],
    sur: [N, N, N, N, N, N, 'tt.....tt', 'tt.....tt', N, N, N],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  { nom: 'Une main dans le décor', idee: 'La paume est grillagée et les hérissons dorment dans le poignet : ouvre un passage, puis vise ceux qui sont réveillés.', couleurs: 5, coups: 24, buts: { hedgehogs: true, cages: true },
    en: 'A Hand on the Scenery', conte: ['Une trace de main sur le mur ! Les hérissons figurants jurent qu\'ils dormaient.', 'A handprint on the wall! The hedgehog extras swear they were asleep.'],
    plan: [
      '  _ _    ',
      '_ _ _ _  ',
      '_ _ _ _  ',
      '_ _ _ _ _',
      '_______ _',
      '_______ _',
      _, _,
      '________ ',
      ' hHhHhH  ',
      ' HhHhHh  '],
    sur: [N, N, N, N, N, N, 'KKKKKKK..', 'KKKKKKK..', N, N, N] },

  { nom: 'La robe tachée de la diva', idee: 'Les perles de la ceinture changent de couleur : utilise-les pour descendre nettoyer l\'ourlet, taché deux fois.', couleurs: 5, coups: 20, buts: { jelly: true, collect: { 3: 55 } },
    en: 'The Diva\'s Stained Gown', conte: ['« Du caramel sur ma robe ! » La diva l\'a dit en chantant. Trois vitres ont tremblé.', '"Caramel on my gown!" sang the diva. Three windows shook.'],
    plan: [
      '   _ _   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _, _,
      '__ ___ __'],
    sur: [N, N, N, N, '..mmmmm..', '..mmmmm..', N, N, N, N, N],
    fond: [N, N, N, N, N, N, 'JJJ...JJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJ.JJJ.JJ'] },

  // --- L'enquête ---
  { nom: 'La loge de maquillage', idee: 'La poule tient tout le côté gauche : joue à droite à la même hauteur et le miroir la fera pondre quand même.', couleurs: 5, coups: 21, miroir: true, poules: [[1, 7]], buts: { golden: 18, flies: true },
    en: 'The Make-Up Room', conte: ['Madame Plume, la maquilleuse, a tout vu. Mais elle parle en pondant, c\'est long.', 'Madame Plume, the make-up hen, saw it all. She lays eggs as she talks. It takes a while.'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      _, _, _, _,
      ' _______ '],
    sur: [N, '.bb...bb.', '.bb...bb.', '.bb...bb.', N, N, '.......bb', '.......bb', '.......bb', N, N] },

  { nom: 'Les jumelles du balcon', idee: 'Les deux lentilles sont toutes sales : frotte celle qui a le plus de place, les deux deviennent claires, grilles comprises.', couleurs: 5, coups: 22, miroir: true, buts: { jelly: true, special: { r: 11 } },
    en: 'The Opera Glasses', conte: ['Avec les jumelles, Ninon suit les miettes. À l\'envers, elles sont juste plus loin.', 'With the opera glasses, Ninon follows the crumbs. Backwards, they just look farther away.'],
    plan: [
      ' __   __ ',
      ' __   __ ',
      '____ ____',
      '____ ____',
      _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      ' __   __ '],
    fond: [N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', '.JJ...JJ.'],
    sur: [N, N, N, N, N, N, N, N, 'KKKK.KKKK', N, N] },

  { nom: 'La scène tournante', idee: 'La confiture part d\'en bas et le plateau tourne : ouvre les grilles pour lui faire faire le tour du moyeu.', couleurs: 5, coups: 20, buts: { jam: 71, cages: true }, tapis: [[3, 1], [7, -1]],
    en: 'The Revolving Stage', conte: ['Quelqu\'un a mis de la confiture dans le moteur. La scène tourne très, très bien.', 'Someone put jam in the motor. The stage now turns very, very well.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      _, _,
      ' _______ ',
      '  _____  '],
    fond: [N, N, N, N, N, N, N, N, N, N, '..ccccc..'],
    sur: [N, N, N, N, 'KKK...KKK', 'KKK...KKK', 'KKK...KKK', N, N, '.KKKKKKK.', N] },

  // 7. DIFFICILE
  { nom: 'Perchés dans les cintres', idee: 'Ici tout tombe vers le haut : les contrepoids sont des ballons, leur souffle nettoie la poutre si on les gonfle au bon endroit.', couleurs: 5, coups: 25, envers: true, buts: { balloons: true, jelly: true },
    en: 'Up in the Rigging', conte: ['Là-haut, plus de miettes, mais une serviette. Le coupable mange proprement.', 'Up here, no crumbs, just a napkin. The culprit is a tidy eater.'],
    plan: [
      'OO_____OO',
      'OO_____OO',
      _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__  _  __',
      '__  _  __',
      '__     __'],
    fond: ['JJJJJJJJJ', 'JJJJJJJJJ', 'jjjjjjjjj', N, N, N, N, N, 'jj.....jj', 'jj.....jj', 'jj.....jj'] },

  // 8. REPOS
  { nom: 'Esquimaux à l\'entracte !', idee: 'Les noix sont sous le givre : récolte du rose, puis casse chaque noix en deux coups de suite.', couleurs: 5, coups: 23, buts: { nuts: true },
    en: 'Ice Creams at the Interval!', conte: ['Entracte ! Ninon ouvre son esquimau aux noix. Déjà croqué. Là, c\'est personnel.', 'Interval! Ninon unwraps her nutty ice cream. Already bitten. Now it is personal.'],
    plan: [
      '  ____   ',
      ' _____   ',
      '______   ',
      '________ ',
      _,
      _,
      '__NNNNN__',
      '___NNN___',
      ' _______ ',
      '   ___   ',
      '   ___   '],
    brume: { compte: [[1, 15]], zone: [N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N] } },

  { nom: 'La malle aux moustaches', idee: 'Les coffres donnent des bonbons spéciaux, les boîtes en fer ne cèdent qu\'à eux : ouvre-les au bon moment, pas tous à la fois.', couleurs: 5, coups: 24, coffres: [[1, 4, [0, 2, 3]], [6, 4, [1, 2, 4]]], buts: { chests: true, tins: true },
    en: 'The Trunk of Moustaches', conte: ['Dans la malle : douze moustaches, une cape, et la place vide d\'un masque blanc.', 'In the trunk: twelve moustaches, a cape, and an empty spot for a white mask.'],
    plan: [
      '  _____  ',
      '  _   _  ',
      _, _, _, _, _, _,
      'T_______T',
      'III___III',
      'III   III'] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le velours rouge s\'ouvre', idee: 'Seul le rouge écarte les deux pans de velours, et le décor roule autour de la dentelle tachée : un alignement bien placé sert aux deux.', couleurs: 5, coups: 20, rails: [[[2, 5], [2, 10], [6, 10], [6, 5]]], buts: { vases: true, rails: true, jelly: true },
    en: 'The Red Velvet Opens', conte: ['Trois coups, silence… Le rideau s\'ouvre. Le décor est croqué, mais on joue !', 'Three knocks, silence… The curtain opens. The set is nibbled, but the show goes on!'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      'a_______a',
      'aa_____aa',
      'aa_____aa',
      'aa_____aa',
      'aa_____aa',
      'aa_____aa'],
    fond: [N, N, N, N, '.JJJJJJJ.', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'] },

  // --- Deuxième acte ---
  { nom: 'Ninon souffle le texte', idee: 'Les répliques montent en bulles, coincées sous le chocolat : perce, puis va chercher les clés dans la pointe.', couleurs: 5, coups: 20, buts: { keys: true, choco: true, bubbles: true },
    en: 'Ninon Whispers the Lines', conte: ['« Être ou ne pas… » souffle Ninon. Du fond du noir, une voix finit la phrase.', '"To be or not…" whispers Ninon. From deep in the dark, a voice ends the line.'],
    plan: [
      ' _______ ',
      _, _, _,
      'XXXXXGGGG',
      'XXXXXGGGG',
      'XXXXXGGGG',
      'XXXXXUUU ',
      ' UUU     ',
      ' UUU     ',
      ' KKK     '] },

  { nom: 'Le gâteau du deuxième acte', idee: 'Les fruits doivent traverser tout le gâteau : creuse d\'abord deux colonnes dans les œufs, les hérissons de l\'assiette suivront.', couleurs: 5, coups: 18, cerises: 6, buts: { cherries: 6, eggs: true, hedgehogs: true },
    en: 'The Cake in Act Two', conte: ['Le gâteau est faux, en carton. Le coupable a laissé un mot : « Déception. »', 'The cake is a cardboard fake. The culprit left a note: "Disappointing."'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _,
      'FFFFFFFFF',
      'HhHhHhHhH',
      'hHhHhHhHh'] },

  // 13. DIFFICILE
  { nom: 'La marionnette emmêlée', idee: 'Une poule au bout de chaque bras, des nœuds dans les fils et dans les jambes : libère un bras, fais pondre, puis descends.', couleurs: 5, coups: 28, poules: [[0, 4], [7, 4]], buts: { golden: 9, cages: true },
    en: 'The Tangled Puppet', conte: ['La marionnette a deux poules et vingt-trois nœuds. Elle salue déjà. Par terre.', 'The puppet has two hens and 23 knots. It is already bowing. On the floor.'],
    plan: [
      _,
      '_  ___  _',
      '_ _____ _',
      '_ _____ _',
      _, _,
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' __   __ ',
      '___   ___'],
    sur: [N, N, N, N, N, N, '..kkkkk..', '.KKKKKKK.', '.kkkkkkk.', '.kk...kk.', N] },

  // 14. REPOS
  { nom: 'Bravo, des roses !', idee: 'Cueille les rouges, les abeilles les ont suivies : gonfle les ballons du milieu, leur souffle fait place nette tout autour.', couleurs: 5, coups: 18, buts: { flies: true, balloons: true, collect: { 0: 72 } },
    en: 'Bravo! Roses!', conte: ['La salle lance des roses. Les abeilles des roses n\'avaient pas de billet.', 'The crowd throws roses. The bees in the roses did not have tickets.'],
    plan: [
      ' __ _ __ ',
      _, _, _, _, _,
      ' _______ ',
      '  _OOO_  ',
      '   OOO   ',
      '  OOOOO  ',
      ' __ _ __ '],
    sur: [N, N, 'bbbbbbbbb', 'bbbbbbbbb', N, N, N, N, N, N, N] },

  { nom: 'Le dragon fume pour de vrai', idee: 'La fumée du museau cache des flammes en flacons rouges : lève-la tôt, elles tombent dans la mâchoire et la confiture doit y passer.', couleurs: 5, coups: 26, buts: { jam: 66, vases: true },
    en: 'The Dragon Smokes for Real', conte: ['Le dragon a de la confiture plein les dents. « Ce n\'est pas moi ! » fait-il en fumant.', 'The dragon has jam all over his teeth. "It wasn\'t me!" he puffs.'],
    plan: [
      ' __ __   ',
      ' ______  ',
      '________ ',
      '____aaaa_',
      '____aaaa_',
      '_____    ',
      '____     ',
      '_____    ',
      '________ ',
      '________ ',
      ' ______  '],
    fond: [N, N, N, N, N, N, N, N, N, N, '.cc......'],
    brume: { compte: [[2, 24], [4, 24]], zone: [N, N, N, '....1111.', '....1111.', N, N, N, N, '...2222..', '...2222..'] } },

  { nom: 'Un creux dans la contrebasse', idee: 'Le chevalet de caisses cale les noix de chaque côté : entame-le par le milieu pour avoir deux coups de suite sur la même rangée.', couleurs: 5, coups: 26, buts: { nuts: true, crates: true },
    en: 'The Hungry Double Bass', conte: ['La contrebasse gargouille. Dedans : des noix, et l\'empreinte de quelqu\'un d\'assis.', 'The double bass is rumbling. Inside: walnuts, and a dent where someone sat.'],
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      'NNN_2_NNN',
      'NNN222NNN',
      ' __222__ '] },

  // 17. SUPER DIFFICILE
  { nom: 'Le lac sous l\'Opéra', idee: 'Trois trésors sous l\'eau épaisse et des tuyaux d\'orgue en fer : fabrique tes bonbons spéciaux en haut, un seul bien placé sert des deux côtés.', couleurs: 5, coups: 23, miroir: true, tresors: [[0, 6, 3, 2], [6, 6, 3, 2], [3, 9, 3, 2]], buts: { treasures: true, tins: true, jelly: true },
    en: 'The Lake Beneath the Opera', conte: ['Sous la scène, un lac, un orgue, et quelqu\'un qui répète tous les rôles à la fois.', 'Under the stage: a lake, an organ, and someone rehearsing every part at once.'],
    plan: [
      '_       _',
      '__     __',
      '___   ___',
      '____ ____',
      _, _, _, _,
      'III___III',
      'III___III',
      'III___III'],
    fond: [N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJJJJJJJ', '...JJJ...', '...JJJ...'] },

  // --- Le masque tombe ---
  // 18. REPOS
  { nom: 'Le masque tombe', idee: 'Un petit coup d\'un côté, son reflet de l\'autre : fais tomber le masque, puis essuie les deux joues.', couleurs: 5, coups: 20, miroir: true, geants: [[3, 6, 3, 2, 8]], buts: { giants: true, jelly: true },
    en: 'The Mask Comes Off', conte: ['Le masque tombe. Dessous, deux joues pleines : « Je mange quand j\'ai le trac. »', 'The mask comes off. Beneath it, two full cheeks: "I eat when I get stage fright."'],
    plan: [
      '___   ___',
      _, _,
      '_  ___  _',
      '_  ___  _',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    fond: ['JJJ...JJJ', 'JJJ...JJJ', 'JJ.....JJ', N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', '.JJ...JJ.', '..J...J..', N] },

  { nom: 'Une étoile sur la porte', idee: 'Les clés dorment au bout des deux branches du bas, sous la poudre jaune et la poudre rose : les coffres offrent de quoi y descendre.', couleurs: 5, coups: 25, coffres: [[2, 3, [0, 3, 4]], [5, 3, [1, 2, 3]]], buts: { chests: true, vases: true, keys: true },
    en: 'A Star on the Door', conte: ['Une loge à lui, avec son étoile ! Le Fantôme n\'ose pas entrer. Il frappe d\'abord.', 'His own dressing room, with a star! The Phantom is too shy to walk in. He knocks.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      _, _,
      ' _______ ',
      '  _____  ',
      ' __GGG__ ',
      'cccGGGbbb',
      'ccc   bbb',
      'KK     KK'] },

  // 20. GARDIEN
  { nom: 'Le Fantôme du troisième balcon', idee: 'Sa cape est en chocolat et ses répliques restent coincées dessous : perce la cape, et salue à coups de bonbons spéciaux.', couleurs: 5, coups: 22, buts: { boss: 24, choco: true, bubbles: true },
    en: 'The Phantom of the Third Balcony', conte: ['Il connaît la pièce par cœur. Il a mangé le décor, il jouera l\'arbre. Et la tour.', 'He knows the play by heart. He ate the set, so he will play the tree. And the tower.'],
    plan: [
      '  _____  ',
      '  _____  ',
      _,
      '  _____  ',
      ' _______ ',
      ' _______ ',
      'XX_____XX',
      'XXXXXXXXX',
      'XXXXXXXXX',
      'UUUUUUUUU',
      'UU UUU UU'] },
];
