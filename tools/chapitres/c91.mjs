// Chapitre 91 « Station Lunaire » (1801 à 1820) : la lettre à l'habitant de la Lune.
// Apolline, factrice, fait sa dernière tournée avant la retraite, et c'est la plus longue : la Lune ! Dans sa sacoche, des hérissons jardiniers pour la serre de là-haut (1)
// et une très vieille enveloppe, « À l'habitant de la Lune », retrouvée derrière une armoire du bureau de poste. On pèse, on timbre (2), décollage (3), pagaille en apesanteur (4),
// alunissage avec une ruche (5), sas (6), jeep au fond du trou (7), un train qui siffle sans bruit (8). On sonne partout (9), la Terre se lève (10), les hérissons découvrent la serre (11),
// le robot Tamponneur tamponne (12), la nuit tombe pour quatorze jours (13), on saute pour se réchauffer (14)… et toujours personne pour la lettre ! Des traces (15) mènent au plus vieux
// robot de la station (16), une pluie de cailloux enferme tout le monde dans la serre (17), et là, on l'ouvre : « Il y a quelqu'un, là-haut ? Si oui, allumez la lumière. »
// Apolline reconnaît l'écriture : c'est la sienne, à sept ans (18). Alors on allume tout, fenêtre après fenêtre (19), jusqu'au Grand Projecteur (20).
// Caisses : la croûte sous le module (5) et les collines de l'horizon (10) seulement. Géant : le gros colis qui se promène (15), seul du chapitre.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['chests', 'hedgehogs'],
  couleurs: { cadre: '#ecebf0', ombre: '#3a3b4d', panneau: '#9a9bad', ciel: '#f5f5f8', ciel2: '#d5d6e0', sol: '#a9a8b4', contour: '#5d5e75', carte: ['#dcdce6', '#7c7d95'] },
  // la vieille lettre : une enveloppe orange, son rabat crème, un gros cachet bleu nuit marqué d'un croissant de lune
  embleme: '<rect x="5" y="20" width="90" height="64" rx="8" fill="#ff9a3c" INK/><path d="M8 80L40 50M92 80L60 50" fill="none" INK/><path d="M8 22H92L56 58Q50 63 44 58Z" fill="#fff1d2" INK/><circle cx="50" cy="55" r="19" fill="#26345e" INK/><path d="M55 43A13 13 0 1 0 62 60A11 11 0 0 1 55 43Z" fill="#fff1d2"/>',
};
export default [
  // --- Le voyage ---
  { nom: 'La dernière sacoche', idee: 'Deux boîtes aux lettres gardent les flancs de la sacoche : leurs cadenas disent la couleur à jouer, et leurs cadeaux réveillent les passagers du fond.', couleurs: 5, coups: 20, buts: { chests: true, hedgehogs: true },
    en: 'The Last Mailbag', conte: ['Dernière tournée pour Apolline, factrice. Une seule adresse : la Lune !', 'Last round for Apolline the mail carrier. Just one address: the Moon!'],
    plan: [
      ' _______ ',
      ' __   __ ',
      ' __   __ ',
      _, _, _, _,
      '__HhHhH__',
      '_HhHhHhH_',
      '_hHhHhHh_',
      ' HhHhHhH '],
    coffres: [[0, 5, [0, 1, 2]], [7, 5, [2, 3, 4]]] },

  { nom: 'Un timbre pour la Lune, combien ?', idee: 'Le bord du timbre est bien collé, deux couches sur les côtés : gonfle les ballons de la balance, leur souffle décolle les coins.', couleurs: 5, coups: 19, buts: { cages: true, balloons: true },
    en: 'How Much Is a Stamp to the Moon?', conte: ['« Pour la Lune ? Attendez, je pèse. » La balance s\'envole. Bon, ça ira.', '"To the Moon? Let me weigh it." The scale floats away. Good enough.'],
    plan: [
      _, ' _______ ', _, ' _______ ', _, ' _______ ', _,
      ' __OOO__ ',
      '___OOO___',
      ' _______ ',
      _],
    sur: [N, N, N, '.K.....K.', 'KK.....KK', '.KK...KK.', 'KKK...KKK', '.KK...KK.', 'KKK...KKK', '.KKKKKKK.', 'kkkkkkkkk'] },

  { nom: 'Trois, deux, un, timbrez !', idee: 'La fumée de cacao s\'étale sous la fusée : perce-la au milieu, les bulles remontent alors le long de la coque à faire briller.', couleurs: 5, coups: 23, buts: { bubbles: true, choco: true, jelly: true },
    en: 'Three, Two, One, Stamp!', conte: ['« J\'ai fait du vélo quarante ans, dit Apolline. C\'est pareil, en plus haut. »', '"I rode a bike for forty years," says Apolline. "Same thing, just higher."'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      'XXXXXXXXX',
      'XXUUUUUXX',
      'XXUUUUUXX'],
    fond: [N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  { nom: 'Les colis nagent au plafond', idee: 'Plus de haut, plus de bas : tout s\'envole vers le filet du toit. Neuf clés flottent juste dessous, la dernière ouvre tout le courrier.', couleurs: 5, coups: 17, envers: true, buts: { keys: true, eggs: true, jelly: true },
    en: 'Parcels Swimming on the Ceiling', conte: ['Plus de haut, plus de bas. Un colis salue Apolline. Elle le salue aussi.', 'No more up, no more down. A parcel nods at Apolline. She nods back.'],
    plan: [
      'FFFFFFFFF',
      'FFFFFFFFF',
      'GGGGGGGGG',
      'KKKKKKKKK',
      _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _],
    fond: ['JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, N, N, N, N] },

  { nom: 'Quatre pattes et pas un accroc', idee: 'Une ruche s\'est glissée sous le module : perce la croûte de lune pour atteindre les abeilles cachées entre les quatre pieds.', couleurs: 5, coups: 24, buts: { crates: true, flies: true },
    en: 'Four Legs and Not a Scratch', conte: ['Alunissage parfait. Enfin, sur une ruche. Qui a posté une ruche ?', 'A perfect landing. Well, on a beehive. Who mailed a beehive?'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '222222222',
      '222222222',
      '_ __ __ _',
      '_ __ __ _'],
    sur: [N, N, N, N, 'bb.....bb', 'bb.....bb', N, N, N, 'b.bb.bb.b', 'b.bb.bb.b'] },

  { nom: 'Une porte à la fois, dit le sas', idee: 'Les deux tapis se croisent devant la porte : un casque se dévisse en deux tours de suite, attends que les bonnes couleurs passent.', couleurs: 5, coups: 23, buts: { nuts: true },
    en: 'One Door at a Time, Says the Airlock', conte: ['« Fermez la première avant d\'ouvrir la seconde ! » Le sas est très à cheval là-dessus.', '"Close the first before opening the second!" The airlock is strict about it.'],
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      _, _, _, _,
      '____ ____',
      'NNN_ _NNN',
      'NNN_ _NNN',
      'NNNN NNNN'],
    tapis: [[4, 1], [6, -1]] },

  // 7. DIFFICILE
  { nom: 'La jeep au fond du trou', idee: 'La jeep est en morceaux de fer au fond du cratère : fabrique tes bonbons spéciaux là-haut, et mène l\'huile jusqu\'aux deux bords.', couleurs: 5, coups: 25, buts: { tins: true, jam: 72 },
    en: 'The Jeep at the Bottom of the Pit', conte: ['Le chemin tournait. La jeep, non. « Je livrerai à pied », dit Apolline.', 'The road turned. The jeep did not. "I\'ll deliver on foot," says Apolline.'],
    plan: [
      _, _, _, _, _,
      ' _______ ',
      ' __III__ ',
      ' __III__ ',
      '  _III_  ',
      '  IIIII  ',
      '   III   '],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N] },

  // 8. REPOS
  { nom: 'Le train siffle en silence', idee: 'Une pause en gare : joue contre le petit train pour le faire avancer, et cueille du jaune pour chasser la poussière du quai.', couleurs: 5, coups: 18, buts: { rails: true, jelly: true },
    en: 'The Train Whistles Silently', conte: ['Sur la Lune, pas d\'air, pas de bruit. Le train siffle quand même, par politesse.', 'No air on the Moon, so no sound. The train whistles anyway, to be polite.'],
    plan: [
      '  _____  ',
      '  _____  ',
      _, _, _, _, _, _, _,
      '  _____  ',
      '  _____  '],
    fond: [N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', N],
    rails: [[[1, 7], [1, 3], [7, 3], [7, 7]]],
    brume: { compte: [[2, 21]], zone: [N, N, N, N, N, '...111...', '...111...', '...111...', '...111...', '...111...', N] } },

  // --- La tournée ---
  { nom: 'Trois dômes, trois sonnettes', idee: 'Les sonnettes des deux premiers dômes doivent briller ensemble, et une poule tient le troisième : qui servir d\'abord ?', couleurs: 5, coups: 24, buts: { lamps: true, golden: 9 }, poules: [[6, 5]],
    en: 'Three Domes, Three Doorbells', conte: ['Dring ! « Ce n\'est pas pour moi. » Dring ! « Moi non plus. » Dring ! « Cot ? »', 'Ding! "Not for me." Ding! "Not for me either." Ding! "Cluck?"'],
    plan: [
      '    _    ',
      '   ___   ',
      '_  ___  _',
      '__ ___ __',
      _, _, _, _,
      '_LL_LL___',
      '_LL_LL___',
      '_LL_LL___'] },

  // 10. LE GRAND TABLEAU
  { nom: 'La Terre se lève, tout s\'arrête', idee: 'Une bille bleue tachée de vert monte entre deux collines : bleu pour les océans, vert pour les terres, et des rayés pour les deux à la fois.', couleurs: 5, coups: 24, buts: { vases: true, crates: true },
    en: 'The Earth Rises, Everything Stops', conte: ['Toute la station s\'assoit et regarde. « J\'habite là, dit Apolline. À gauche. »', 'The whole station sits down to watch. "I live there," says Apolline. "On the left."'],
    plan: [
      '_ _____ _',
      '_ _____ _',
      _, _, _,
      '___eee___',
      '__edded__',
      '__eddee__',
      '2_eeedd_2',
      '22eeede22',
      '222eee222'] },

  { nom: 'Premier jour de travail à la serre', idee: 'Les hérissons jardiniers dorment un coup sur deux dans leurs deux bacs : les malles du milieu offrent de quoi réveiller tout le monde.', couleurs: 5, coups: 22, buts: { hedgehogs: true, chests: true },
    en: 'First Day at the Greenhouse', conte: ['Les hérissons découvrent la serre. Au travail ! Après la sieste. Et le goûter.', 'The hedgehogs discover the greenhouse. To work! After a nap. And a snack.'],
    plan: [
      '   ___   ',
      '  _____  ',
      _, _,
      '__ ___ __',
      '__ ___ __',
      _,
      'Hh_____hH',
      'hHh___hHh',
      'HhH___HhH',
      'hHh___hHh'],
    coffres: [[2, 6, [1, 2, 4]], [5, 6, [0, 2, 3]]] },

  { nom: 'Le robot tamponne plus vite', idee: 'Deux coups de tampon de suite pour ouvrir une noix : gonfle les ballons encreurs juste au-dessus, leur souffle frappe toute la rangée.', couleurs: 5, coups: 21, buts: { nuts: true, balloons: true },
    en: 'The Robot Stamps Faster', conte: ['Tamponneur tamponne les colis. Et la table. Et la casquette d\'Apolline.', 'Tamponneur stamps the parcels. And the table. And Apolline\'s cap.'],
    plan: [
      '  _____  ',
      '  _____  ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _, _,
      'OOO___OOO',
      '_NNNNNNN_',
      'NNNNNNNNN',
      'NNNNNNNNN'] },

  // 13. DIFFICILE
  { nom: 'La nuit dure quatorze jours', idee: 'La Lune n\'est plus qu\'un croissant : le givre bloque sa pointe du bas, les bulles attendent dessous, et les reflets du milieu changent de couleur.', couleurs: 5, coups: 22, buts: { cages: true, bubbles: true },
    en: 'The Night Lasts Fourteen Days', conte: ['La nuit tombe. « On finit demain ? » Demain, c\'est dans quatorze jours.', 'Night falls. "Shall we finish tomorrow?" Tomorrow is in fourteen days.'],
    plan: [
      '  ______ ',
      ' ________',
      _,
      '_______  ',
      '______   ',
      '______   ',
      '______   ',
      '_______  ',
      _,
      ' UUUUUU__',
      '  UUUUUU '],
    sur: [N, N, '..mmm....', '..mmm....', '..mmm....', 'KKKKKK...', 'KKKKKK...', 'KKKKKKK..', 'KKKKKKKKK', N, N] },

  // 14. REPOS
  { nom: 'Un petit saut, dix mètres', idee: 'Une pause en l\'air : les cerises retombent tout doucement, mais celles du milieu veulent la trappe ouverte, alors vise les quatre clés.', couleurs: 5, coups: 20, cerises: 5, buts: { cherries: 5, keys: true },
    en: 'One Small Hop, Ten Yards', conte: ['Pour se réchauffer, on saute. On redescendra mardi, à l\'heure du goûter.', 'To keep warm, they jump. They will come back down on Tuesday, at snack time.'],
    plan: [
      _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      _, _,
      '___GGG___',
      'K__GGG__K',
      'K__GGG__K'] },

  // --- Mais à qui est cette lettre ? ---
  { nom: 'Ici, une trace ne s\'efface jamais', idee: 'Le gros colis se promène, et ses cinq traces carrées descendent en biais : nettoie-les avant que le cacao ne les recouvre.', couleurs: 5, coups: 19, buts: { giants: true, choco: true, jelly: true },
    en: 'Here, a Footprint Never Fades', conte: ['Pas de vent, pas de pluie : les traces restent. Celles-ci sont toutes carrées.', 'No wind, no rain: footprints stay forever. These ones are perfectly square.'],
    plan: [
      '_______  ',
      '_______  ',
      '_______  ',
      '_______  ',
      _, _, _,
      '  _______',
      '  XXXXXXX',
      '  XXXXXXX',
      '  XXXXXXX'],
    fond: ['JJ.......', 'JJ.......', '..JJ.....', '..JJ.....', '....JJ...', '....JJ...', '......JJ.', '......JJ.', '.......JJ', '.......JJ', N],
    geants: [[7, 4, 2, 2, 8, 'marche']] },

  { nom: 'Le doyen rouille debout', idee: 'Le plus vieux robot de la Lune garde trois souvenirs : un dans le ventre, un dans chaque botte. Frotte la rouille, elle a deux couches.', couleurs: 5, coups: 25, buts: { treasures: true, jelly: true },
    en: 'The Elder Rusts Standing Up', conte: ['Le doyen a cent ans de souvenirs. Il cherche « lettre ». Il trouve « laitue ».', 'The elder has a century of memories. He looks up "letter". He finds "lettuce".'],
    plan: [
      '  _____  ',
      '  _____  ',
      '  _____  ',
      _, _,
      '_ _____ _',
      '_ _____ _',
      _,
      ' ___ ___ ',
      ' ___ ___ ',
      ' ___ ___ '],
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', 'J.JJJJJ.J', 'J.JJJJJ.J', '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.'],
    tresors: [[2, 4, 5, 3], [1, 8, 3, 3], [5, 8, 3, 3]] },

  // 17. SUPER DIFFICILE
  { nom: 'Pluie de cailloux sur la serre', idee: 'La poussière cache les cailloux de fer dans les deux coins : lève un côté à la fois, garde les abeilles pour le milieu et fais entrer la lumière partout.', couleurs: 5, coups: 26, buts: { tins: true, flies: true, jam: 73 },
    en: 'Pebble Rain on the Greenhouse', conte: ['Tous à l\'abri dans la serre ! Ça tape, ça tremble. Et si on lisait la lettre ?', 'Everyone inside the greenhouse! Bang, rattle. How about we read that letter?'],
    plan: [
      '___   ___',
      '___   ___',
      _, _, _, _, _, _,
      '___   ___',
      'TTT   TTT',
      'III   III'],
    sur: [N, N, N, N, '.bbb.bbb.', '.bbb.bbb.', N, N, N, N, N],
    fond: [N, N, '...ccc...', N, N, N, N, N, N, N, N],
    brume: { compte: [[1, 13], [4, 13]], zone: [N, N, N, N, N, N, N, N, '111...222', '111...222', '111...222'] } },

  // 18. REPOS
  { nom: '« Allumez la lumière »', idee: 'L\'enveloppe est ouverte ! Éteins les pétards de la fête à temps, puis réveille les hérissons endormis sur le papier.', couleurs: 5, coups: 20, meche: 12, buts: { hedgehogs: true, timers: true },
    en: '"Turn On the Light"', conte: ['« Il y a quelqu\'un, là-haut ? » Cette écriture… c\'est Apolline, à sept ans !', '"Is anybody up there?" That handwriting… it is Apolline\'s, at age seven!'],
    plan: [
      '_       _',
      '___   ___',
      '____ ____',
      _, _, _,
      '_hHhHhHh_',
      '_HhHhHhH_',
      '_hHhHhHh_',
      _,
      _],
    sur: [N, N, N, N, 'ttt...ttt', 'ttt...ttt', N, N, N, N, N] },

  { nom: 'Une fenêtre, puis deux, puis toutes', idee: 'Une fenêtre de chaque côté de la porte, deux poules à l\'étage : les lampions ne partent que quand le dernier s\'allume.', couleurs: 5, coups: 29, buts: { lamps: true, golden: 9 }, poules: [[1, 4], [6, 4]],
    en: 'One Window, Then Two, Then All', conte: ['Alors on répond ! Une lampe ici, une lampe là. Même la poule a trouvé un bouton.', 'So they answer! A lamp here, a lamp there. Even the hen found a switch.'],
    plan: [
      ' __  _   ',
      ' __ ___  ',
      ' _______ ',
      _, _, _, _, _,
      '_LL_ _LL_',
      '_LL_ _LL_',
      '_LL_ _LL_'] },

  // 20. GARDIEN
  { nom: 'Le Grand Projecteur ouvre l\'œil', idee: 'Réveille-le à coups de bonbons spéciaux : ses deux malles en offrent, ses ballons soufflent la poussière, ses fioles tiennent les pieds.', couleurs: 5, coups: 20, buts: { boss: 24, chests: true, vases: true, balloons: true },
    en: 'The Great Spotlight Opens Its Eye', conte: ['Le Grand Projecteur s\'allume. Sur la Terre, une petite fille lève le nez.', 'The Great Spotlight blinks on. Down on Earth, a little girl looks up.'],
    plan: [
      '  _____  ',
      '  _____  ',
      _, _, _,
      '___OOO___',
      'aa_____cc',
      'aa_bbb_cc',
      'aa bbb cc',
      'aa bbb cc',
      'aa bbb cc'],
    coffres: [[1, 3, [0, 1, 3]], [6, 3, [1, 2, 4]]] },
];
