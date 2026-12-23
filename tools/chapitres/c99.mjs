// Chapitre 99 « Porte des Étoiles » (1961 à 1980) : la nuit où toutes les étiquettes se sont décollées.
// Tout au bord de l'univers, il y a une gare, et au bout de la gare une porte immense. Honorin, le portier, y porte les valises de tous les mondes depuis si longtemps
// qu'il ne compte plus. Ce soir, un essaim en vacances a goûté la colle des étiquettes, qui était au miel (1) : plus un seul nom sur les bagages !
// Et la Porte a sa règle : elle ne s'ouvre pas tant qu'il reste une valise sans voyageur. Alors Honorin ouvre, regarde, et devine à qui c'est : un chariot qui penche (2),
// un manteau (3), des bottes (4), un pique-nique (5), des pas perdus (6), une pile immense (7), une gorgée de tisane (8), des cerises à peser (9). Tout le monde lève le nez vers la Porte (10).
// Puis la couronne (11), le scaphandre (12), la valise fondue (13), l'avion en papier (14), le brouillard en bouteille (15), la poule et son billet (16), la bousculade au dernier guichet (17).
// Minuit : la salle est vide, la Porte reste fermée. Il y a encore une valise, sous le banc (18). Dedans, un bonnet d'enfant et un billet jamais tamponné (19).
// Les abeilles, un peu gênées, recollent l'étiquette. On y lit : « Honorin ». Il était venu en voyageur, et avait juste posé sa valise pour aider quelqu'un à porter la sienne.
// La Porte n'attendait plus que lui (20). De l'autre côté, on ne voit rien encore, mais ça sent le sucre.
// Silhouettes = ce qu'on trouve dans les bagages : l'étiquette, le chariot, le manteau à quatre manches, les bottes, la nappe, le pied nu, la pile de travers, la tasse qui fume, la balance, la Porte,
// la couronne, le scaphandre, la valise qui coule, l'avion en papier, les deux bouteilles tête-bêche, le billet poinçonné, le guichet, le banc, le bonnet à pompon, l'étoile.
// Caisses : les poignets du manteau (3), le bas de la pile (7), les bottes du scaphandre (12), la petite valise sous le banc (18). Aucun géant.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['cage', 'chests'],
  couleurs: { cadre: '#c3ece6', ombre: '#14566a', panneau: '#69b9bf', ciel: '#eefaf9', ciel2: '#c9e9ec', sol: '#8d86c4', contour: '#1f7486', carte: ['#8fd6d4', '#2f8499'] },
  // une valise orange : sa poignée, deux sangles brunes, et une grande étiquette crème, sans aucun nom
  embleme: '<path d="M34 32V14H66V32" fill="none" stroke="#33122f" stroke-width="16" stroke-linejoin="round"/><path d="M34 32V14H66V32" fill="none" stroke="#a5552a" stroke-width="6" stroke-linejoin="round"/><rect x="6" y="28" width="88" height="62" rx="11" fill="#f5822a" INK/><rect x="17" y="28" width="12" height="62" fill="#8a4223" INK/><rect x="71" y="28" width="12" height="62" fill="#8a4223" INK/><rect x="36" y="45" width="28" height="28" rx="5" fill="#fff6dc" INK/>',
};
export default [
  // --- Plus une seule étiquette ---
  { nom: 'La colle était au miel', idee: 'Une grande étiquette illisible : ouvre la ligne de prisons du milieu, puis croque le chocolat qui a coulé en bas.', couleurs: 5, coups: 20, buts: { cages: true, choco: true },
    en: 'The Glue Was Made of Honey', conte: ['Un essaim en vacances a léché toutes les étiquettes. À qui sont ces valises ?', 'A swarm on vacation licked off all the labels. Whose suitcases are these?'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' ___ ___ ',
      _, _, _, _, _, _,
      'XXXX_XXXX',
      'XXXX_XXXX'],
    sur: [N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', N, N, N, N] },

  { nom: 'Le chariot penche un peu', idee: 'Tout est empilé du même côté : les coffres s\'ouvrent en chemin, les deux clés coincées dans les roues libèrent la soute.', couleurs: 5, coups: 24, coffres: [[1, 3, [0, 2, 4]], [6, 5, [1, 2, 3]]], buts: { chests: true, keys: true, jelly: true },
    en: 'The Cart Leans a Little', conte: ['Honorin, le portier, promet de tout rendre. Son chariot, lui, ne promet rien.', 'Honorin the porter vows to return it all. His cart makes no such promise.'],
    plan: [
      '___      ',
      '____     ',
      '_____    ',
      '______   ',
      _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      ' K_   _K '],
    sur: [N, N, N, N, N, N, N, 'KK.....KK', 'KK.....KK', 'KK.....KK', N],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', 'jjJJJJJjj', 'jjJJJJJjj', '..j...j..'] },

  { nom: 'Un manteau à quatre manches', idee: 'Les deux manches du bas sont dans la brume : choisis laquelle retrousser d\'abord, des boutons en bois sont cachés au fond.', couleurs: 5, coups: 23, buts: { crates: true, jelly: true },
    en: 'A Coat with Four Sleeves', conte: ['Quatre manches ? « Pratique pour porter les valises ! » soupire Honorin.', 'Four sleeves? "Handy for carrying suitcases!" sighs Honorin.'],
    plan: [
      ' ___ ___ ',
      _, _, _,
      '  _____  ',
      '222___222',
      '222___222',
      '222___222',
      '  _____  ',
      ' _______ ',
      ' _______ '],
    fond: [N, N, N, N, N, N, N, N, '..JJJJJ..', '.JJJJJJJ.', '.JJJJJJJ.'],
    brume: { compte: [[1, 12], [3, 12]], zone: [N, N, N, N, N, '111...222', '111...222', '111...222', N, N, N] } },

  { nom: 'Des bottes pour enjamber les villes', idee: 'Deux surprises dorment au bout des orteils : fabrique des bonbons spéciaux aux genoux, eux seuls percent les semelles en fer.', couleurs: 5, coups: 23, buts: { treasures: true, tins: true },
    en: 'Boots for Stepping over Cities', conte: ['Leur propriétaire est un tout petit monsieur, qui déteste marcher longtemps.', 'Their owner is a very small gentleman who hates long walks.'],
    plan: [
      ' ___ ___ ',
      ' ___ ___ ',
      ' ___ ___ ',
      _, _, _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      'IIII IIII'],
    fond: [N, N, N, N, N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N],
    tresors: [[0, 7, 4, 3], [5, 7, 4, 3]] },

  { nom: 'Pique-nique pour trente cousins', idee: 'La nappe est pliée en pointe : du rouge à gauche, du jaune à droite, du rose au milieu pour ouvrir le panier d\'œufs surprise.', couleurs: 5, coups: 22, buts: { vases: true, eggs: true, jelly: true },
    en: 'Picnic for Thirty Cousins', conte: ['Trente œufs durs, trente cousins, une seule salière. Honorin se fait tout petit.', 'Thirty boiled eggs, thirty cousins, one salt shaker. Honorin keeps out of it.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      'aa_____cc',
      'aaabbbccc',
      ' aabbbcc ',
      '  FFFFF  ',
      '   FFF   '],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..', '...JJJ...'] },

  { nom: 'Les pas perdus, enfin retrouvés', idee: 'La confiture part du talon : étale-la jusqu\'aux orteils, en passant près de la poule pour qu\'elle ponde.', couleurs: 5, coups: 22, poules: [[3, 4]], buts: { golden: 12, jam: 66 },
    en: 'The Lost Footsteps, Found at Last', conte: ['Quelqu\'un a marché dans la confiture, pieds nus. Une poule suit la piste.', 'Someone walked through the jam, barefoot. A hen is on the trail.'],
    plan: [
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _,
      '________ ',
      ' _______ ',
      ' ______  ',
      ' _______ ',
      ' _______ ',
      '  _____  '],
    fond: [N, N, N, N, N, N, N, N, N, '..ccccc..', '..ccccc..'] },

  // 7. DIFFICILE
  { nom: 'La pile qui touche le plafond', idee: 'La pile est de travers : casse les malles des deux bouts pour atteindre les hérissons par le côté, au moment où ils sont réveillés.', couleurs: 5, coups: 24, buts: { hedgehogs: true, crates: true },
    en: 'The Pile That Touches the Ceiling', conte: ['Une famille de seize, et pas un sac de moins. Le dernier sac a des piquants.', 'A family of sixteen, and not one bag fewer. The last bag has prickles.'],
    plan: [
      '  _____  ',
      '  _____  ',
      '_______  ',
      '_______  ',
      '_______  ',
      '  _______',
      '  _______',
      _,
      '33_hHh_33',
      '33hHhHh33',
      '33HhHhH33'] },

  // 8. REPOS
  { nom: 'Le thermos du portier', idee: 'Une pause bien chaude : laisse monter les bulles du fond de la tasse et essuie le bord en chemin.', couleurs: 5, coups: 18, buts: { bubbles: true, jelly: true },
    en: 'The Porter\'s Thermos', conte: ['Une gorgée de tisane, et on regarde passer les mondes. Celui-ci a deux lunes.', 'A sip of herbal tea, and we watch the worlds go by. This one has two moons.'],
    plan: [
      ' _ _ _   ',
      ' _ _ _   ',
      '_______  ',
      _,
      '_______ _',
      '_______ _',
      '_______ _',
      _,
      '_UUUUU_  ',
      '_UUUUU_  ',
      ' UUUUU   '],
    fond: [N, N, 'JJJJJJJ..', 'JJJJJJJ..', 'JJJJJJJ..', 'JJJJJJJ..', 'JJJJJJJ..', 'JJJJJJJ..', N, N, N] },

  { nom: 'Deux kilos de cerises en trop', idee: 'Une grande balance : les noix pèsent sur les deux plateaux, les cerises descendent. De quel côté faire pencher ?', couleurs: 5, coups: 24, cerises: 4, buts: { cherries: 4, nuts: true },
    en: 'Four Pounds of Extra Cherries', conte: ['« Deux kilos de trop. » La voyageuse mange deux kilos. « Et maintenant ? »', '"Four pounds too heavy." The traveler eats four pounds. "How about now?"'],
    plan: [
      '   ___   ',
      _, _,
      '_  ___  _',
      '_  ___  _',
      _, _,
      'NNN___NNN',
      'NNN___NNN',
      '  _____  ',
      ' _______ '] },

  // 10. LE GRAND TABLEAU
  { nom: 'Tous les nez en l\'air', idee: 'La Porte est fermée : deux grands piliers de lampions à allumer, et des abeilles qui montent la garde sur ses battants, autour de la fente de lumière.', couleurs: 5, coups: 21, buts: { lamps: true, flies: true, jelly: true },
    en: 'All Noses in the Air', conte: ['La voilà, la Porte ! Elle attendra que chaque valise ait retrouvé son voyageur.', 'There it is, the Gate! It will wait until every suitcase has its traveler.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '____ ____',
      'LL__ __LL',
      'LL__ __LL',
      'LL_____LL',
      'LL_____LL',
      'LL_____LL'],
    fond: [N, N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'],
    sur: [N, N, N, '..bbbbb..', '..bbbbb..', '..bb.bb..', '..bb.bb..', '..bb.bb..', N, N, N] },

  // --- À qui le tour ? ---
  { nom: 'À qui cette couronne ?', idee: 'Un bandeau de gros joyaux à gonfler : ouvre les prisons du milieu, puis laisse le souffle de l\'un gonfler ses voisins.', couleurs: 5, coups: 18, buts: { balloons: true, jelly: true },
    en: 'Whose Crown Is This?', conte: ['La reine des abeilles rougit : elle aussi a goûté la colle. Juste un peu.', 'The queen bee blushes: she tasted the glue too. Only a little.'],
    plan: [
      '_   _   _',
      '_   _   _',
      '__ ___ __',
      _, _, _,
      _,
      'OOO___OOO',
      'OOO___OOO',
      _,
      ' _______ '],
    sur: [N, N, N, N, N, N, N, '...KKK...', '...KKK...', 'KKKKKKKKK', N],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.'] },

  { nom: 'Un scaphandre fermé à trois clés', idee: 'Le plastron est verrouillé : creuse entre les bottes du bas pour trouver les trois clés, la mousse du milieu viendra après.', couleurs: 5, coups: 22, buts: { keys: true, jelly: true, crates: true },
    en: 'A Spacesuit with Three Locks', conte: ['Il a perdu ses clés… à l\'intérieur. « Ça chatouille », avoue le voyageur.', 'He lost his keys… on the inside. "It tickles," the traveler admits.'],
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      '__GGGGG__',
      '__GGGGG__',
      ' _GGGGG_ ',
      '  _____  ',
      _, _,
      '_3333333_',
      '_3K3K3K3_'],
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'Rangée trop près du radiateur', idee: 'La valise fond par le bas : défais les deux sangles pour jouer large, sans laisser le chocolat remonter.', couleurs: 5, coups: 22, buts: { choco: true, cages: true },
    en: 'Stored Too Close to the Radiator', conte: ['Elle venait du monde des neiges, pleine de chocolat. Elle coule sur la moquette.', 'It came from the snow world, full of chocolate. It is dripping on the carpet.'],
    plan: [
      '  _____  ',
      '  _   _  ',
      _, _, _, _, _,
      'XXX___XXX',
      'XXXXXXXXX',
      'XX XXX XX',
      'XX  X  XX'],
    sur: [N, N, N, '..KK.KK..', '..KK.KK..', '..KK.KK..', '..KK.KK..', N, N, N, N] },

  // 14. REPOS
  { nom: 'Le formulaire B fait un bel avion', idee: 'Une pause en vol : ouvre les deux coffres du milieu, leurs cadeaux nettoieront les ailes.', couleurs: 5, coups: 20, coffres: [[2, 6, [0, 2, 3]], [5, 6, [1, 2, 4]]], buts: { chests: true, jelly: true },
    en: 'Form B Makes a Lovely Plane', conte: ['Personne ne sait à quoi sert le formulaire B. Mais il plane très bien !', 'Nobody knows what Form B is for. But it glides beautifully!'],
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _,
      '____ ____',
      '___   ___'],
    fond: [N, N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJJ.JJJJ', 'JJJ...JJJ'] },

  { nom: 'Deux bouteilles de brouillard', idee: 'L\'une est debout, l\'autre a la tête en bas : le rouge débouche la première, le bleu la seconde, et les boîtes en fer demandent des bonbons spéciaux.', couleurs: 5, coups: 25, buts: { tins: true },
    en: 'Two Bottles of Fog', conte: ['Du brouillard de son village, en bouteille. « C\'est pour quand j\'ai le cafard. »', 'Fog from his home village, in bottles. "It is for when I feel homesick."'],
    plan: [
      ' __  TTTT',
      ' __  TTTT',
      '____ ____',
      _, _, _, _,
      '____ ____',
      '____ ____',
      'TTTT  __ ',
      'TTTT  __ '],
    brume: { compte: [[0, 13], [4, 13]], zone: ['.....2222', '.....2222', '.....2222', N, N, N, N, '1111.....', '1111.....', '1111.....', '1111.....'] } },

  { nom: 'Un aller simple pour la poule', idee: 'Deux poules de part et d\'autre du billet, la confiture en haut, la mousse en bas : par quel bout le composter ?', couleurs: 5, coups: 22, poules: [[1, 2], [6, 7]], buts: { golden: 15, jam: 62, jelly: true },
    en: 'One-Way Ticket for the Hen', conte: ['« Un billet pour moi, un pour chaque œuf. » Combien d\'œufs ? « Ça dépend. »', '"One ticket for me, one per egg." How many eggs? "That depends."'],
    plan: [
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _, _, _, _],
    fond: ['...ccc...', '...ccc...', N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 17. SUPER DIFFICILE
  { nom: 'Tout l\'univers au dernier guichet', idee: 'Tout monte vers le comptoir : le rouge à gauche, le bleu à droite, et au milieu des hérissons qui ne se laissent prendre que réveillés.', couleurs: 5, coups: 23, envers: true, buts: { vases: true, hedgehogs: true, cages: true },
    en: 'The Whole Universe at the Last Counter', conte: ['Chacun a reconnu sa valise ! Tout le monde passe en même temps, même au plafond.', 'Everyone knows their suitcase now! They all go at once, even on the ceiling.'],
    plan: [
      'aaahHheee',
      'aaaHhHeee',
      'aa_____ee',
      _,
      '__     __',
      '__     __',
      _, _, _, _,
      ' _______ '],
    sur: [N, N, N, N, 'KK.....KK', 'KK.....KK', N, N, N, N, N] },

  // --- La dernière valise ---
  // 18. REPOS
  { nom: 'Il en reste une, sous le banc', idee: 'Une pause : fais rouler le petit train le long du banc, et ouvre doucement la valise oubliée entre les pieds.', couleurs: 5, coups: 21, rails: [[[0, 5], [8, 5]]], buts: { rails: true, crates: true },
    en: 'There Is One Left, Under the Bench', conte: ['Minuit. Salle vide, Porte fermée. Et cette petite valise que personne ne réclame…', 'Midnight. Empty hall, closed Gate. And one small suitcase nobody has claimed…'],
    plan: [
      _, _,
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _,
      '__ ___ __',
      '__ 222 __',
      '__ 222 __',
      '__ 222 __'] },

  { nom: 'Le bonnet au fond de la valise', idee: 'Un bonnet à pompon : allume tout le ruban de lampions pour ouvrir la route aux bulles serrées dessous.', couleurs: 5, coups: 25, buts: { lamps: true, bubbles: true },
    en: 'The Woolly Hat in the Suitcase', conte: ['Un bonnet d\'enfant, un billet jamais tamponné… Honorin connaît ce pompon.', 'A child\'s woolly hat, a ticket never stamped… Honorin knows that pompom.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '    _    ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      'LLL___LLL',
      'LLLL_LLLL',
      'UUUUUUUUU',
      'UUUUUUUUU'] },

  // 20. GARDIEN
  { nom: 'La Porte n\'attendait plus que lui', idee: 'L\'étoile de la Porte s\'allume : les noix bloquent ses deux pointes du bas, les abeilles courent dans ses bras, garde tes bonbons spéciaux pour la serrure.', couleurs: 5, coups: 27, buts: { boss: 15, nuts: true, flies: true },
    en: 'The Gate Was Waiting Just for Him', conte: ['L\'étiquette dit « Honorin ». C\'était sa valise ! La Porte s\'ouvre. Ça sent le sucre…', 'The label says "Honorin". It was his! The Gate opens. It smells of sugar…'],
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      _, _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      'NN_____NN',
      'NNN   NNN'],
    sur: [N, N, N, 'bbb...bbb', 'bbb...bbb', N, N, N, N, N, N] },
];
