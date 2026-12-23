// Chapitre 84 « Rempart Croquant » (1661 à 1680) : le message qui se déformait de tour en tour.
// À la tour une, le cuisinier Bolo a mis à cuire une énorme marmite, et il fait crier vers l'autre bout du rempart : « CE SOIR, DES ŒUFS POUR TOUS ! »
// Le message file de tour en tour, et chaque sentinelle l'entend un peu de travers : « des BŒUFS PARTOUT ! » (1664), puis « C'est NOIR… » (1666), puis « des YEUX partout ! » (1671).
// Suyin, dix ans, la plus jeune des messagères, l'a entendu partir juste : elle court derrière pour le rattraper, avec Pompon, un mouton qui s'arrête à chaque touffe d'herbe.
// La tour une (1661), l'escalier du rempart (1662), la marmite (1663), le bœuf (1664), le pigeonnier (1665), la fumée (1666), le porte-voix (1667), Pompon (1668), le drapeau (1669),
// la muraille (1670), les yeux (1671), les jumeaux (1672), la jarre (1673), le grand feu (1674). La nuit, une chose noire avance (1675) : on envoie le cerf-volant (1676),
// on barricade la Porte aux Mille Clous (1677), on se cache sous un casque (1678)… Tiens, ça sent bon (1679). Le monstre noir plein d'yeux, c'est la marmite de Bolo, pleine d'œufs (1680).
// En anglais, le message se déforme autrement : eggs and rice, ox and rice, ox and mice, ox with eyes.
// Géants = la marmite, et elle seule (1663, 1675). Caisses : le porte-voix (1667), le parapet (1670), le brasero (1674).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['balloons', 'hedgehogs'],
  couleurs: { cadre: '#eaf0d6', ombre: '#37492f', panneau: '#93ad7c', ciel: '#fff8ea', ciel2: '#f6dfc0', sol: '#a9b98a', contour: '#56704a', carte: ['#dfe6bd', '#7f9a68'] },
  // la marmite de Bolo : un gros ventre noir, deux anses, trois œufs qui dépassent comme des yeux
  embleme: '<path d="M14 50Q0 50 3 64 5 74 16 72M86 50Q100 50 97 64 95 74 84 72" fill="none" stroke="#2c2a3a" stroke-width="8"/><g fill="#fff3d6" INK><ellipse cx="28" cy="32" rx="15" ry="20"/><ellipse cx="72" cy="32" rx="15" ry="20"/><ellipse cx="50" cy="26" rx="17" ry="23"/></g><g fill="#2c2a3a"><circle cx="28" cy="27" r="5"/><circle cx="50" cy="20" r="6"/><circle cx="72" cy="27" r="5"/></g><path d="M12 50H88Q92 96 50 96 8 96 12 50Z" fill="#4a4660" INK/><path d="M6 38H94V53H6Z" fill="#e2463f" INK/>',
};
export default [
  // --- Le message part ---
  { nom: 'La tour une crie très fort', idee: 'Les tambours de la tour gonflent à chaque coup voisin : leur souffle ouvre les étagères du bas, rouges à gauche, jaunes à droite.', couleurs: 5, coups: 17, buts: { balloons: true, vases: true },
    en: 'Tower One Shouts Very Loud', conte: ['« CE SOIR, DES ŒUFS POUR TOUS ! » Le message est parti. Suyin l\'a bien entendu, elle.', '"TONIGHT, EGGS AND RICE!" The message is off. Suyin heard it right.'],
    plan: [
      '__ ___ __',
      '__ ___ __',
      _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' aaOOOcc ',
      'aaa___ccc',
      'aaa___ccc',
      'aaa___ccc',
      'aaa___ccc'] },

  { nom: 'Suyin monte quatre à quatre', idee: 'Le petit train grimpe l\'escalier du rempart : colle tes coups à ses rails, fais briller le palier du haut, et réveille les hérissons couchés en bas.', couleurs: 5, coups: 20, rails: [[[0, 6], [3, 6], [3, 4], [5, 4], [5, 2], [8, 2]]], buts: { rails: true, hedgehogs: true, jelly: true },
    en: 'Suyin Runs Up Four Steps at a Time', conte: ['Suyin court derrière le message. Pompon, son mouton, court derrière l\'herbe.', 'Suyin runs after the message. Pompon, her sheep, runs after the grass.'],
    plan: [
      '     ____',
      '     ____',
      '   ______',
      '   ______',
      ' ________',
      _, _, _, _,
      'hHhHhHhHh',
      'HhHhHhHhH'],
    fond: ['.....JJJJ', '.....JJJJ', N, N, N, N, N, N, N, N, N] },

  { nom: 'Bolo a vu trop grand', idee: 'La marmite tient tout le milieu : tape-la par les côtés, les bulles du feu remontent et te gênent si tu les oublies.', couleurs: 5, coups: 21, buts: { giants: true, bubbles: true, jelly: true },
    en: 'Bolo\'s Pot Is Far Too Big', conte: ['Huit cents œufs dans une marmite. Bolo compte encore : sept cent quatre-vingt-dix…', 'Eight hundred eggs in one pot. Bolo is still counting: seven hundred and ninety…'],
    plan: [
      '   ___   ',
      '  _____  ',
      _,
      ' _______ ',
      _, _, _,
      ' _______ ',
      ' UUUUUUU ',
      ' UUUUUUU ',
      ' UU   UU '],
    fond: [N, N, 'JJJJJJJJJ', N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N],
    geants: [[3, 4, 3, 3, 8]] },

  // --- Le message change ---
  { nom: 'Des bœufs partout, vraiment ?', idee: 'Un gros bœuf te regarde avec deux coffres à la place des yeux : ouvre-les avec leurs couleurs, puis étale la confiture du mufle jusqu\'aux cornes.', couleurs: 5, coups: 21, coffres: [[2, 4, [0, 2, 3]], [5, 4, [1, 3, 4]]], buts: { chests: true, jam: 62, jelly: true },
    en: 'Oxen? Are You Sure?', conte: ['Tour deux : « DES BŒUFS PARTOUT ! » On rentre vite la salade.', 'Tower two: "TONIGHT, OX AND RICE!" Somebody hides the salad.'],
    plan: [
      '_       _',
      '__     __',
      _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      '  _____  '],
    fond: ['J.......J', 'JJ.....JJ', N, N, N, N, N, N, N, '...ccc...', '...ccc...'] },

  { nom: 'Un mot par pigeon', idee: 'Deux poules squattent le pigeonnier : joue autour d\'elles pour les œufs dorés, sans laisser filer les abeilles du toit.', couleurs: 5, coups: 26, poules: [[1, 7], [6, 7]], buts: { golden: 12, flies: true },
    en: 'One Word per Pigeon', conte: ['Un mot par pigeon, c\'est malin. Sauf s\'ils arrivent dans le désordre.', 'One word per pigeon is clever. Unless they land in the wrong order.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      '__ ___ __',
      '__ ___ __',
      _,
      ' _______ ',
      ' _______ ',
      _, _],
    sur: [N, '..bbbbb..', '.bbbbbbb.', N, 'bb.....bb', N, N, N, N, N, N] },

  { nom: 'La fumée fait des fautes', idee: 'Ici tout monte avec la fumée : dénoue le gros nuage par en dessous, le conduit étroit t\'apporte les bonbons.', couleurs: 5, coups: 27, envers: true, buts: { cages: true, collect: { 3: 50 } },
    en: 'Smoke Can\'t Spell', conte: ['Le vent souffle sur les signaux : « CE SOIR » devient « C\'EST NOIR ». Oh là là.', 'The wind bends the signals: "OX AND RICE" is now "OX AND MICE". Oh dear.'],
    plan: [
      ' ________',
      _,
      '________ ',
      '  _______',
      '   ______',
      '  _____  ',
      ' _____   ',
      ' ______  ',
      '  ______ ',
      _,
      ' _______ '],
    sur: ['.KKKKKKKK', 'KKKKKKKKK', 'KKKKKKKK.', N, N, N, N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Le porte-voix est bouché', idee: 'La brume bouche le porte-voix et cache un gros bouchon de bois : lève-la avec du rose, attaque le bouchon, et fais briller le pavillon en haut et en bas.', couleurs: 5, coups: 28, buts: { crates: true, jelly: true },
    en: 'The Megaphone Is Blocked', conte: ['« ALLÔ ? » « MMMF ! » Quelqu\'un a rangé son goûter dans le porte-voix.', '"HELLO?" "MMMF!" Somebody has been keeping snacks in the megaphone.'],
    plan: [
      '      ___',
      '    _____',
      '  _______',
      '_________',
      '___3333__',
      '___2222__',
      '___2222__',
      '_________',
      '  _______',
      '    _____',
      '      ___'],
    fond: ['.......JJ', '.......JJ', N, '...JJJJ..', '...JJJJ..', '...JJJJ..', '...JJJJ..', '...JJJJ..', N, '.......JJ', '.......JJ'],
    brume: { compte: [[1, 18]], zone: [N, N, N, '...1111..', '...1111..', '...1111..', '...1111..', '...1111..', N, N, N] } },

  // 8. REPOS
  { nom: 'Pompon a vu de l\'herbe', idee: 'Une pause : les oreilles de Pompon tournent toutes seules, et son museau est plein de gamelles en fer. Vive les bonbons spéciaux.', couleurs: 5, coups: 18, tapis: [[3, 1]], buts: { tins: true, collect: { 3: 55 } },
    en: 'Pompon Has Spotted Grass', conte: ['Pompon a tout brouté. Même la gamelle du sergent. Surtout la gamelle du sergent.', 'Pompon has eaten it all. Even the sergeant\'s bowl. Especially the sergeant\'s bowl.'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' TT___TT ',
      '  IIIII  ',
      '   III   '] },

  // --- Les signaux ---
  { nom: 'Le drapeau dit autre chose', idee: 'Le chocolat grimpe le long de la hampe, les noix alourdissent le bas du drapeau : arrête l\'un avant de t\'occuper des autres.', couleurs: 5, coups: 26, buts: { choco: true, nuts: true },
    en: 'The Flag Says Something Else', conte: ['Drapeau levé : « danger ». Drapeau baissé : « à table ». Ou alors c\'est le contraire ?', 'Flag up means "danger". Flag down means "dinner". Or is it the other way round?'],
    plan: [
      _,
      '________ ',
      '_______  ',
      '_______  ',
      '________ ',
      '____NNNNN',
      '____NNNNN',
      '____     ',
      'XXXX     ',
      'XXXXXX   ',
      'XXXXXX   '] },

  // 10. LE GRAND TABLEAU
  { nom: 'La muraille saute les vallées', idee: 'La grande tour, deux vallées, douze lampions : le parapet de bois sépare ceux du haut de ceux du fond, et le dernier allumé libère tout.', couleurs: 5, coups: 28, buts: { lamps: true, crates: true },
    en: 'The Wall Leaps the Valleys', conte: ['De colline en colline, le message court. Suyin aussi. Pompon, lui, visite.', 'From hill to hill the message runs. So does Suyin. Pompon is sightseeing.'],
    plan: [
      '   ___   ',
      '  _____  ',
      'LL ___ LL',
      'LL_____LL',
      _, _,
      '333___333',
      '222___222',
      _,
      '__  _  __',
      'LL  _  LL'] },

  { nom: 'Des yeux dans la brume', idee: 'Deux grands yeux fermés à clé : les ballons du sourire soufflent jusqu\'aux clés des joues, puis fais briller les yeux et les joues.', couleurs: 5, coups: 18, buts: { keys: true, balloons: true, jelly: true },
    en: 'Eyes in the Mist', conte: ['« C\'EST NOIR, DES YEUX PARTOUT ! » La tour onze ferme les siens. Tous les deux.', '"BLACK NIGHT, OX WITH EYES!" Tower eleven shuts its own. Both of them.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '_GGG_GGG_',
      '_GGG_GGG_',
      '_GGG_GGG_',
      _, _,
      'K_OOOOO_K',
      ' __OOO__ ',
      '  _____  '],
    fond: [N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', 'jj.....jj', 'jj.....jj', N, N, N],
    sur: [N, N, N, N, N, N, 'KK.....KK', 'KK.....KK', N, N, N] },

  { nom: 'Les jumeaux répètent tout', idee: 'Chaque coup joué dans une tour se répète dans l\'autre : joue à gauche, où il y a de la place, pour vider les étagères de droite.', couleurs: 5, coups: 22, miroir: true, buts: { vases: true, jelly: true },
    en: 'The Twins Repeat Everything', conte: ['« Des yeux ? » « Des yeux ! » « Partout ? » « Partout ! » On n\'avance pas beaucoup.', '"Eyes?" "Eyes!" "Really?" "Really!" We are not getting very far.'],
    plan: [
      ' ___ ___ ',
      '____ ____',
      '____ ____',
      _, _,
      '_____bbbb',
      '____ bbbb',
      '____ bbbb',
      '____ dddd',
      'cccc dddd',
      ' cc   dd '],
    fond: [N, N, N, N, N, '.....JJJJ', '.....JJJJ', '.....JJJJ', '.....JJJJ', 'JJJJ.JJJJ', '.JJ...JJ.'] },

  // 13. DIFFICILE
  { nom: 'La jarre de la tour treize', idee: 'Les bulles poussent sous un couvercle de hérissons qui dorment à tour de rôle : ouvre une cheminée, puis élargis-la.', couleurs: 5, coups: 20, buts: { hedgehogs: true, bubbles: true },
    en: 'The Jar in Tower Thirteen', conte: ['On cache la limonade avant l\'arrivée du monstre. Des hérissons s\'y étaient déjà cachés.', 'Quick, hide the lemonade from the monster! Some hedgehogs hid there first.'],
    plan: [
      '  _____  ',
      '   ___   ',
      ' _______ ',
      _, _, _,
      'hHhHhHhHh',
      'HhHhHhHhH',
      'UUUUUUUUU',
      ' UUUUUUU ',
      '  UUUUU  '],
    sur: [N, N, N, N, N, 'KKKKKKKKK', N, N, N, N, N] },

  // 14. REPOS
  { nom: 'Un feu sur chaque tour', idee: 'Une pause au chaud : ouvre les deux coffres dans la flamme, leurs bonbons spéciaux brûleront les bûches.', couleurs: 5, coups: 19, coffres: [[2, 5, [0, 2]], [5, 5, [1, 3]]], buts: { chests: true, crates: true },
    en: 'A Fire on Every Tower', conte: ['On allume le feu d\'alerte. Pompon apporte des guimauves. On ne perd pas le nord.', 'They light the warning fire. Pompon brings marshmallows. Priorities.'],
    plan: [
      '   _     ',
      '   __    ',
      '  ____ _ ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '333333333',
      ' 2222222 ',
      '  _____  '] },

  // --- La nuit, au bout du rempart ---
  { nom: 'Une chose noire avance', idee: 'La chose noire fait un pas après chacun de tes coups : tape-la au passage, et fais remonter le riz gluant du pied du mur jusqu\'à la brèche.', couleurs: 5, coups: 22, geants: [[0, 4, 3, 2, 8, 'marche']], buts: { giants: true, jam: 80, jelly: true },
    en: 'Something Black Is Coming', conte: ['Tout noir, tout rond, et ça fait « blop ». Vite, bouchons les trous au riz gluant !', 'All black, all round, and it goes "blop". Quick, plug the gaps with sticky rice!'],
    plan: [
      '_ _   _ _',
      '___   ___',
      '____ ____',
      _, _, _, _, _, _, _,
      ' _______ '],
    fond: ['J.J...J.J', 'JJJ...JJJ', 'JJJJ.JJJJ', N, N, N, N, N, N, '..ccccc..', '..ccccc..'] },

  { nom: 'Le cerf-volant de secours', idee: 'Quatre trésors sont cousus dans la toile : dénoue les ficelles du bas, gratte la gelée, et rattrape les abeilles avant qu\'elles ne se dispersent.', couleurs: 5, coups: 24, tresors: [[1, 3, 3, 2], [5, 3, 3, 2], [2, 6, 2, 2], [5, 6, 2, 2]], buts: { treasures: true, flies: true, cages: true },
    en: 'The Emergency Kite', conte: ['Suyin écrit le VRAI message sur un cerf-volant. Le vent part de l\'autre côté.', 'Suyin writes the REAL message on a kite. The wind goes the other way.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '    _    ',
      ' ___ ___ '],
    fond: [N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', N, '..JJ.JJ..', '..JJ.JJ..', N, N, N],
    sur: [N, '..bbbbb..', '.bbbbbbb.', N, N, N, '.KKKKKKK.', '..KKKKK..', '...KKK...', N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'La Porte aux Mille Clous', idee: 'Les clous de fer barrent la sortie des cerises : les poules et les pétards te pressent, garde tes bonbons spéciaux pour les colonnes utiles.', couleurs: 5, coups: 20, cerises: 4, meche: 14, poules: [[1, 4], [6, 4]], buts: { cherries: 4, tins: true, golden: 6, timers: true },
    en: 'The Gate of a Thousand Nails', conte: ['Neuf cent quatre-vingt-dix-neuf clous, et deux poules qui voudraient sortir.', 'Nine hundred and ninety-nine nails, and two hens who would like to go out.'],
    plan: [
      _,
      ' _______ ',
      ' _______ ',
      _, _, _, _, _,
      '_TT___TT_',
      'TTT___TTT',
      '____ ____'],
    sur: [N, N, N, N, '...ttt...', N, N, N, N, N, N] },

  // 18. REPOS
  { nom: 'Tous cachés sous un casque', idee: 'Une pause bien à l\'abri : lève la visière de brume avec du bleu, puis fais briller tout le métal.', couleurs: 5, coups: 25, buts: { jelly: true },
    en: 'Everyone Under One Helmet', conte: ['Neuf gardes sous le même casque. Plus personne ne bouge. Sauf Pompon, qui mâche.', 'Nine guards under one helmet. Nobody moves. Except Pompon, who is chewing.'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '___   ___',
      '___   ___',
      '__     __'],
    fond: [N, N, N, N, '..jjjjj..', '..jjjjj..', '..JJJJJ..', '..JJJJJ..', 'jjj...jjj', 'jjj...jjj', 'jj.....jj'],
    brume: { compte: [[4, 14]], zone: [N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N] } },

  { nom: 'Tiens, ça sent drôlement bon', idee: 'Une bonne odeur monte du bol : les noix font le bord, les œufs sont au fond. Fais briller la faïence, et casse chaque noix en deux coups rapprochés.', couleurs: 5, coups: 22, buts: { eggs: true, nuts: true, jelly: true },
    en: 'Hang On, That Smells Good', conte: ['Ça sent le thé, la cannelle… Depuis quand les monstres sentent-ils le goûter ?', 'It smells of tea and cinnamon… Since when do monsters smell like supper?'],
    plan: [
      ' __  __  ',
      '  __  __ ',
      ' __  __  ',
      _, _, _,
      'NN_____NN',
      'NNNNNNNNN',
      ' FFFFFFF ',
      '  FFFFF  ',
      ' FFFFFFF '],
    fond: [N, N, N, N, N, N, N, N, '.JJJJJJJ.', '..JJJJJ..', '.JJJJJJJ.'] },

  // 20. GARDIEN
  { nom: 'Tout noir, avec des yeux partout', idee: 'Les yeux changent de couleur, le fond a accroché, les braises s\'allument une à une : gratte le chocolat, allume tout, et garde tes bonbons spéciaux.', couleurs: 5, coups: 18, buts: { boss: 24, choco: true, lamps: true },
    en: 'All Black, with Eyes All Over', conte: ['Le monstre, c\'est la marmite de Bolo ! « Ben oui. Ce soir, des ŒUFS POUR TOUS ! »', 'The monster is Bolo\'s pot! "Well, yes. Tonight, EGGS AND RICE!"'],
    plan: [
      '  __ __  ',
      ' _______ ',
      _,
      '_ _____ _',
      '_ _____ _',
      _, _,
      'XXXX_XXXX',
      'XXXXXXXXX',
      ' XXXXXXX ',
      ' LLL LLL '],
    sur: [N, N, '.mm.m.mm.', N, '..mm.mm..', N, N, N, N, N, N] },
];
