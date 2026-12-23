// Chapitre 21, « Canyon Noisette » (401 à 420) : la journée de Fanette, chercheuse d'or, et de Lino le lézard. Le canyon fait des bulles,
// et chaque bulle cache une paillette d'or. Le soir, elle a raté son train : le Grand Aigle la ramène, si elle tient tête à ses étincelles.
// Le matin, les sources (1-5) ; midi au saloon, le sentier, le petit train, le bar à sirops, le Grand Geyser (6-10) ; la ruée vers l'or (11-17) ; le soir (18-20).
// Bulles = la nouveauté, en 1-5, puis 10, 11, 12, 18 et 19. Caisses : seulement les roues du train (8), la sortie du tunnel (13) et les bûches du feu (18).
// Géants vivants = les petits geysers : trois niveaux seulement (3 marche, 4 offre des cadeaux, 13 se dédouble). Pour tenir cette limite, le géant du plan est
// remplacé en 10 par les bulles (c'est le Grand Geyser) et en 14 par les cerises (c'est le dessert du wagon-restaurant).
// Silhouettes : le tamis (2), la gorge (3), le monticule (4), les trois sources (5), les portes battantes (6), l'escalier (7), la locomotive (8), l'étagère (9),
// le geyser (10), la corniche (11), le château d'eau (12), la voie en lacet du tunnel (13), le wagon au toit rond (14), la montgolfière (15), le puits (16), la couronne (17), la flamme (18), le cactus (19), l'aigle (20).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons

export const habillage = {
  vedettes: ['bubbles', 'giants'],
  couleurs: { cadre: '#f6b27a', ombre: '#a3461f', panneau: '#d9743c', ciel: '#e4f6fb', ciel2: '#ffe6cd', sol: '#e9a676', contour: '#8f4323', carte: ['#f3b088', '#d5773f'] },
  // un geyser : le monticule de roche et son panache d'eau
  embleme: '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M50 70V18M50 40C46 22 24 20 18 46M50 40C54 22 76 20 82 46" stroke="#3a1024" stroke-width="21"/><path d="M50 70V18M50 40C46 22 24 20 18 46M50 40C54 22 76 20 82 46" stroke="#7fe0ff" stroke-width="13"/><path d="M50 66V20" stroke="#ffffff" stroke-width="5"/></g><path d="M8 94C14 80 24 80 32 66Q50 74 68 66C76 80 86 80 92 94Z" fill="#a34a26" INK/>',
};
export default [
  // --- Le matin : les premières sources ---
  { nom: 'Le quai du bout du monde', idee: 'Première rencontre avec les bulles : elles montent du bas du quai, une case par coup, et on les éclate d\'un alignement à côté.', couleurs: 5, coups: 17, buts: { bubbles: true, special: { r: 10 } },
    en: 'The Platform at the End of the World', conte: ['Fanette descend du train avec son tamis. Sous le quai, quelque chose fait « blop » !', 'Fanette steps off the train with her pan. Under the platform, something goes "blop"!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _,
      '_UUU_UUU_'] },

  { nom: 'Le tamis de Fanette', idee: 'Le sable mouillé fait le tour du tamis et les bulles remontent au milieu : elles nous attirent au centre, la gelée nous veut au bord.', couleurs: 5, coups: 23, buts: { bubbles: true, jelly: true },
    en: 'Fanette\'s Pan', conte: ['Une paillette d\'or dans chaque bulle ! Butin du jour : une botte, un bouton et ça.', 'A speck of gold in every bubble! Today\'s haul: a boot, a button and that.'],
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '___UUU___',
      ' __UUU__ ',
      '  _____  '],
    fond: [N, N, '.JJ...JJ.', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', '.JJ...JJ.', '..J...J..'] },

  { nom: 'Le geyser promeneur', idee: 'Le geyser se promène en bas, la gelée est tout en haut des deux falaises : monte la nettoyer, et frappe-le seulement quand il passe.', couleurs: 5, coups: 22, buts: { giants: true, bubbles: true, jelly: true },
    en: 'The Wandering Geyser', conte: ['Un petit geyser fait les cent pas : il a oublié où était son trou. Lino le suit.', 'A little geyser is pacing about: it forgot where its hole was. Lino follows.'],
    plan: [
      '___   ___',
      '___   ___',
      '____ ____',
      _, _, _, _, _,
      'UUU___UUU',
      'UUU___UUU',
      'UUU___UUU'],
    fond: ['JJJ...JJJ', 'JJJ...JJJ', 'JJJJ.JJJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, N],
    geants: [[0, 5, 2, 2, 8, 'marche']] },

  { nom: 'Le geyser qui éternue', idee: 'À chaque chatouille, le geyser du milieu lance un bonbon spécial : sers-t\'en pour nettoyer toute la colline mouillée.', couleurs: 5, coups: 19, buts: { giants: true, bubbles: true, jelly: true },
    en: 'The Sneezing Geyser', conte: ['Celui-ci est enrhumé. À chaque atchoum, il offre un bonbon. Santé !', 'This one has a cold. With every achoo, it hands out a candy. Bless you!'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _,
      '__UUUUU__',
      '__UUUUU__',
      '__UUUUU__'],
    fond: [N, N, '..J...J..', '..J...J..', '.JJ...JJ.', '.JJ...JJ.', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'],
    geants: [[3, 5, 3, 2, 8, 'cadeau']] },

  { nom: 'Les trois sources bouchées', idee: 'Trois sources boudent sous un grand grillage : là où tu l\'ouvres, les bulles filent toutes seules vers le haut.', couleurs: 5, coups: 27, buts: { bubbles: true, cages: true },
    en: 'Three Plugged Springs', conte: ['Trois sources boudent sous leur grillage. « Un peu d\'air ! » dit Fanette.', 'Three springs are sulking under their grate. "Give them some air!" says Fanette.'],
    plan: [
      '  _____  ',
      _, _, _, _, _, _,
      '__ ___ __',
      'UU UUU UU',
      'UU UUU UU',
      'UU UUU UU'],
    sur: [N, N, N, N, N, 'kkkkkkkkk', 'KKKKKKKKK', N, N, N, N] },

  // --- Midi dans la ville des chercheurs d'or ---
  { nom: 'Les portes du saloon', idee: 'Le plancher mouillé est derrière les portes battantes : va chercher la clé de chaque côté, puis fais tout briller d\'un coup.', couleurs: 5, coups: 22, buts: { keys: true, jelly: true },
    en: 'The Saloon Doors', conte: ['Midi ! Le saloon est fermé : le cuisinier a perdu ses clés dans la purée.', 'Noon! The saloon is closed: the cook lost his keys in the mashed potatoes.'],
    plan: [
      '__     __',
      _, _, _, _,
      'GGGG GGGG',
      'GGGG GGGG',
      'GGGG GGGG',
      '____ ____',
      '____ ____',
      'K___ ___K'],
    fond: [N, N, N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N, N, N] },

  { nom: 'Le sentier du vertige', idee: 'Les cerises roulent du haut de l\'escalier et chaque marche glisse : nettoie les marches de droite, où il y a peu de place, avant de finir en bas.', couleurs: 5, coups: 22, cerises: 6, buts: { cherries: 6, jelly: true },
    en: 'The Dizzy Trail', conte: ['Fanette grimpe avec son pique-nique. À chaque marche, une cerise redescend.', 'Fanette climbs with her picnic. At every step, a cherry rolls back down.'],
    plan: [
      '____     ',
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      _, _, _, _, _, _],
    fond: [N, '...JJ....', '....JJ...', '.....JJ..', '......JJ.', '.......JJ', N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'] },

  { nom: 'Le petit train des pépites', idee: 'Une pause en gare : la chaudière roule toute seule et apporte les bonbons, il n\'y a que les roues à débloquer.', couleurs: 5, coups: 22, buts: { crates: true, special: { w: 5 } },
    en: 'The Little Nugget Train', conte: ['Les pépites voyagent en première classe. Fanette et Lino, sur la chaudière.', 'The nuggets travel first class. Fanette and Lino ride on the boiler.'],
    plan: [
      '_____  __',
      '____   __',
      '____   __',
      _, _, _, _, _,
      '___   ___',
      '222   222',
      '222   222'],
    tapis: [[4, 1], [6, 1]] },

  { nom: 'Le bar à sirops', idee: 'Rouge à gauche, vert à droite, et le sirop renversé au milieu : les abeilles gourmandes te distraient des deux rangées de fioles.', couleurs: 5, coups: 23, buts: { vases: true, jam: 71, flies: true },
    en: 'The Syrup Bar', conte: ['« Un sirop ! » Le barman en sert un à Fanette, un à Lino et douze aux abeilles.', '"One syrup!" The barman pours one for Fanette, one for Lino and twelve for the bees.'],
    plan: [
      _, _, _,
      '_  ___  _',
      '_  ___  _',
      _, _,
      'aaa___ddd',
      'aaa___ddd',
      'aaa___ddd',
      'aaa___ddd'],
    sur: ['bbb...bbb', 'bbb...bbb', N, N, N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, '...ccc...', '...ccc...', N, N] },

  // --- Le grand tableau ---
  { nom: 'Le Grand Geyser', idee: 'Les bulles du bassin s\'engouffrent dans la colonne où vivent les lézards : éclate-les en bas, puis nettoie le panache qui retombe en gouttes.', couleurs: 5, coups: 28, buts: { bubbles: true, jelly: true },
    en: 'The Great Geyser', conte: ['Le Grand Geyser gronde, gargouille… et arrose tout le monde. Lino vire au bleu.', 'The Great Geyser rumbles, gurgles… and soaks everyone. Lino turns blue.'],
    plan: [
      ' ___ ___ ',
      _, _, _,
      '__ ___ __',
      '__ ___ __',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      ' UU___UU ',
      'UUU___UUU'],
    sur: [N, N, N, N, '...mmm...', '...mmm...', '...mmm...', '...mmm...', N, N, N],
    fond: ['.JJJ.JJJ.', 'JJJJ.JJJJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N, N, N, N] },

  // --- La ruée vers l'or ---
  { nom: 'Les nids sous la corniche', idee: 'Ici tout tombe vers le haut et les bulles descendent : perce le chocolat de la corniche, les nids s\'ouvrent et la pluie de bulles commence.', couleurs: 5, coups: 17, envers: true, buts: { choco: true, eggs: true, bubbles: true },
    en: 'The Nests Under the Ledge', conte: ['Sous la corniche, les bulles pleuvent à l\'envers. Fanette ouvre son parapluie, pour voir.', 'Under the ledge, bubbles rain upside down. Fanette opens her umbrella, just to see.'],
    plan: [
      'UUU   UUU',
      'UUU   UUU',
      'FFF___FFF',
      'FFF___FFF',
      'XXXX_XXXX',
      'XXXX_XXXX',
      'XXXX_XXXX',
      _, _, _,
      '  _____  '] },

  { nom: 'Le château d\'eau percé', idee: 'Les bulles grimpent par les deux pieds du château d\'eau : elles te gênent dans la cuve, qu\'il faut pourtant sécher jusqu\'aux bords.', couleurs: 5, coups: 23, buts: { bubbles: true, jelly: true },
    en: 'The Leaky Water Tower', conte: ['La cuve de la gare fuit : blop, blop. Lino bouche un trou, avec sa queue.', 'The station tank is leaking: blop, blop. Lino plugs a hole, with his tail.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      ' UU   UU ',
      ' UU   UU ',
      ' UU   UU '],
    fond: [N, N, 'JJ.....JJ', 'JJJJJJJJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJJJJJJJ', '.JJJ.JJJ.', N, N, N] },

  { nom: 'Le bouchon du tunnel', idee: 'Un geyser bouche le tunnel, et une fois cassé il y en a deux : faut-il s\'en occuper d\'abord, ou creuser les biscuits de la sortie ?', couleurs: 5, coups: 26, buts: { giants: true, crates: true },
    en: 'The Tunnel Plug', conte: ['Un geyser bouche le tunnel ! On le pousse un peu : pouf, en voilà deux.', 'A geyser is blocking the tunnel! A little push and, poof, now there are two.'],
    plan: [
      '______   ',
      '_______  ',
      '_______  ',
      '_______  ',
      _, _, _,
      '  _______',
      '  333_333',
      '  333_333',
      '   33_33 '],
    geants: [[3, 4, 3, 2, 7, 'double']] },

  { nom: 'Le wagon-restaurant', idee: 'Une pause à table : les cerises descendent entre les fenêtres, dégage le chocolat des deux banquettes pour qu\'elles arrivent dans l\'assiette.', couleurs: 5, coups: 21, cerises: 5, buts: { cherries: 5, choco: true },
    en: 'The Dining Car', conte: ['Au wagon-restaurant, le dessert arrive par le plafond. Fanette tend son chapeau.', 'In the dining car, dessert comes through the ceiling. Fanette holds out her hat.'],
    plan: [
      ' _______ ',
      _,
      '_ __ __ _',
      '_ __ __ _',
      _, _, _,
      'XX_____XX',
      'XX_____XX',
      'XXX___XXX',
      'XXX___XXX'] },

  { nom: 'La montgolfière rapiécée', idee: 'Toute la toile est à nettoyer : les ballons du bord la soufflent par paquets, ceux de la nacelle demandent de descendre.', couleurs: 5, coups: 20, buts: { balloons: true, jelly: true },
    en: 'The Patched-Up Hot-Air Balloon', conte: ['Vu du ciel, le canyon a la forme d\'une noisette. Lino, lui, garde les yeux fermés.', 'From the sky, the canyon looks like a hazelnut. Lino keeps his eyes shut.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '_________',
      'OO_____OO',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   OOO   '],
    fond: ['..JJjJJ..', '.JJJjJJJ.', 'JJJJjJJJJ', 'JJJJjJJJJ', 'JJJJjJJJJ', 'JJJJjJJJJ', '..JjJjJ..', '.jJjJjJj.', '..JjJjJ..', N, N] },

  { nom: 'La mine du vieux Pépin', idee: 'Les deux clés sont tombées au fond du puits, sous les toiles d\'araignée : descends d\'abord, les deux galeries mouillées s\'ouvriront ensuite.', couleurs: 5, coups: 23, buts: { keys: true, jelly: true },
    en: 'Old Pip\'s Mine', conte: ['« Ma mine a un ascenseur ! » dit Pépin. C\'est un seau. Lino prend l\'escalier.', '"My mine has an elevator!" says Old Pip. It is a bucket. Lino takes the stairs.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      _, _, _, _,
      'GGG___GGG',
      'GGG___GGG',
      'GGG___GGG',
      'GGGK_KGGG'],
    sur: [N, N, N, N, N, N, N, '...KKK...', '...KKK...', '...KKK...', N],
    fond: [N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'] },

  { nom: 'La couronne de pépites', idee: 'Trois énormes pépites dorment sous un filet et une boue épaisse : perce le filet, gratte, et garde un œil sur les abeilles qui s\'échappent.', couleurs: 5, coups: 19, buts: { treasures: true, cages: true, flies: true },
    en: 'The Crown of Nuggets', conte: ['Trois pépites grosses comme des melons ! Fanette relit la règle : on partage.', 'Three nuggets as big as melons! Fanette rereads the rule: we share.'],
    plan: [
      '_  ___  _',
      '__ ___ __',
      _, _, _, _, _, _, _,
      ' _______ ',
      ' _______ '],
    sur: [N, '.b.bbb.b.', 'bbbbbbbbb', N, N, 'KKKKKKKKK', 'KKKKKKKKK', N, N, N, N],
    fond: [N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.', '.JJJJJJJ.'],
    tresors: [[0, 6, 3, 2], [3, 7, 3, 3], [6, 6, 3, 2]] },

  // --- Le soir ---
  { nom: 'Feu de camp à la belle étoile', idee: 'Une pause au coin du feu : fends les bûches et souffle les bulles qui montent comme des étincelles.', couleurs: 5, coups: 23, buts: { bubbles: true, crates: true },
    en: 'Campfire Under the Stars', conte: ['Le dernier train est parti sans Fanette. Tant pis : guimauves et étoiles filantes !', 'The last train left without Fanette. Oh well: marshmallows and shooting stars!'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '333UUU333',
      '222UUU222'] },

  { nom: 'La confiture de cactus', idee: 'Tout part du pied du cactus : fais grimper la confiture jusqu\'au bout des deux bras, au milieu des bulles qui montent plus vite qu\'elle.', couleurs: 5, coups: 19, buts: { jam: 66, bubbles: true },
    en: 'Cactus Jam', conte: ['Recette : un cactus, du sucre, et beaucoup de politesse. « Pardon, cactus. »', 'Recipe: one cactus, some sugar and very good manners. "Pardon me, cactus."'],
    plan: [
      '   ___   ',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      ' _______ ',
      '  UUUUU  ',
      '  UUUUU  ',
      '  UUUUU  '],
    fond: [N, N, N, N, N, N, N, '...ccc...', N, N, N] },

  { nom: 'Le Grand Aigle doré', idee: 'Le Grand Aigle a des fioles plein les ailes et des étincelles dans les plumes : éteins ses pétards, vide ses ailes, et garde tes bonbons spéciaux pour lui.', couleurs: 5, coups: 24, meche: 13, buts: { boss: 22, vases: true, timers: true },
    en: 'The Great Golden Eagle', conte: ['Le Grand Aigle veut bien la ramener… si elle éteint toutes ses étincelles !', 'The Great Eagle will fly her home… if she can put out all his sparks!'],
    plan: [
      '__     __',
      '__  _  __',
      _, _, _,
      'ccc___ccc',
      'ccc___ccc',
      ' aa___aa ',
      ' aa___aa ',
      '   ___   ',
      '   ___   '],
    sur: [N, N, N, '.tt...tt.', N, N, N, N, N, N, N] },
];
