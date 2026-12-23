// Chapitre 36 « Temple Mangue » (701 à 720) : la cloche qui ne sonne plus.
// Chaque matin, la grande cloche du temple appelle les moines au petit déjeuner. Ce matin, silence : plus de battant ! Sans « bong », personne n'ose manger.
// Bao, le plus gourmand des novices, suit des traces collantes et des coquilles de noix. Le temple endormi (701-704), les singes (705), les offrandes et le tambour (706-707),
// le bol vide (708), le pont de corde (709), l'Éléphant de pierre et l'abeille dans sa trompe (710), le figuier (711), la tortue (712), la porte (713), la mangue (714),
// le mortier (715), l'éventail (716), le sanctuaire (717), le battant retrouvé (718), la cloche sonne (719). Et le voleur (720) ? Le Roi des singes adore les noix,
// et le battant était le meilleur casse-noix du monde. Bao lui échange contre son mortier.
// Silhouettes : la pagode à deux toits (1), le lotus (2), le maillet (3), le brûle-parfum (4), le singe pendu, à l'envers (5), les deux tables et leurs pieds (6), le tambour sablier (7), le bol qui fume (8),
// le pont suspendu (9), l'éléphant (10), le figuier et ses racines (11), la tortue (12), la grande porte (13), la mangue et sa feuille (14), le mortier et son pilon (15), l'éventail (16),
// les trois tours (17), le battant (18), la cloche (19), le singe couronné (20).
// Caisses = le bois : manche du maillet (3), pied du bol (8), coffret du figuier (11), socle du mortier (15), caisse de voyage du battant (18). Géants : la cloche (1) et la cloche de rechange (3).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['nuts', 'bubbles'],
  couleurs: { cadre: '#ffe2ab', ombre: '#9c4310', panneau: '#f2a044', ciel: '#fff8e8', ciel2: '#ffe6bd', sol: '#a9cf8a', contour: '#c26a1c', carte: ['#ffd38a', '#e98a35'] },
  // la cloche du temple : anneau, robe de jade, bandeau clair, et le battant doré qui dépasse
  embleme: '<path d="M38 20V12Q38 4 50 4 62 4 62 12V20" fill="none" INK/><circle cx="50" cy="86" r="11" fill="#ffc52e" INK/><path d="M50 15C74 15 78 32 79 50 80 64 84 70 92 80H8C16 70 20 64 21 50 22 32 26 15 50 15Z" fill="#17a08c" INK/><path d="M21 48H79L80 60H20Z" fill="#fff0c9" INK/>',
};
export default [
  // --- Le temple endormi ---
  { nom: 'Pas de bong ce matin', idee: 'Les bulles veulent monter de chaque côté de la cloche, mais le sucre filé leur barre la route : libère un pilier, puis l\'autre.', couleurs: 5, coups: 20, buts: { giants: true, bubbles: true, cages: true },
    en: 'No Bong This Morning', conte: ['La cloche ne sonne plus : tout le temple dort. Sauf Bao, réveillé par son ventre.', 'The bell is silent, the temple sleeps. Except Bao, woken up by his tummy.'],
    plan: [
      '    _    ',
      '  _____  ',
      _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      ' _______ ',
      ' _______ ',
      'UUU___UUU',
      'UUU___UUU'],
    sur: [N, N, N, '.KK...KK.', '.KK...KK.', '.KK...KK.', N, N, N, N, N],
    geants: [[3, 3, 3, 3, 7]] },

  { nom: 'Le lotus aux piquants', idee: 'Les boutons du lotus sont des ballons : leur souffle réveille le nid de hérissons, mais la mousse épaisse du fond demande qu\'on y revienne.', couleurs: 5, coups: 21, buts: { balloons: true, hedgehogs: true, jelly: true },
    en: 'The Prickly Lotus', conte: ['Dans le lotus, une moitié des hérissons ronfle. L\'autre demande où est le thé.', 'In the lotus, half the hedgehogs snore. The other half asks where the tea is.'],
    plan: [
      '    _    ',
      '   ___   ',
      '_  ___  _',
      '__ ___ __',
      _, _,
      _,
      'OO_____OO',
      'OOhhhhhOO',
      ' HHHHHHH ',
      '  hhhhh  '],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', '..JJJJJ..'] },

  { nom: 'La cloche de rechange', idee: 'La cloche de secours se promène dans la tête du maillet : frappe-la quand elle passe au-dessus du manche, le bois se casse en même temps.', couleurs: 5, coups: 23, buts: { giants: true, crates: true },
    en: 'The Spare Bell', conte: ['On essaie la cloche de rechange. Elle a des roulettes. Mauvaise idée.', 'They try the spare bell. It is on wheels. Bad idea.'],
    plan: [
      ' _______ ',
      _, _, _, _,
      _,
      '  _____  ',
      '  _____  ',
      '  22222  ',
      '  33333  ',
      '  33333  '],
    geants: [[0, 3, 3, 2, 8, 'marche']] },

  { nom: 'Les cinq bâtons d\'encens', idee: 'Les mèches brûlent sous les bâtons, et les deux clés sont aux pieds du brûle-parfum : descends vite d\'un côté, sans oublier l\'autre.', couleurs: 5, coups: 23, meche: 12, buts: { timers: true, keys: true, jelly: true },
    en: 'Five Sticks of Incense', conte: ['L\'encens sent la mangue grillée. Le ventre de Bao fait « bong » à sa façon.', 'The incense smells of roast mango. Bao\'s tummy goes "bong" in its own way.'],
    plan: [
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _, _,
      ' _______ ',
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      'K_ GGG _K'],
    sur: [N, N, N, 'tt.....tt', 'tt.....tt', N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '...JJJ...'] },

  // --- La piste des singes ---
  { nom: 'Pendu par la queue', idee: 'Le singe a la tête en bas, tout tombe vers le haut : ses œufs sont collés à la mousse de la branche, et sa queue est le chemin le plus court.', couleurs: 5, coups: 18, envers: true, buts: { eggs: true, jelly: true },
    en: 'Hanging by the Tail', conte: ['« Un battant ? Jamais vu ! » dit le singe, la tête en bas et la bouche pleine.', '"A clapper? Never seen it!" says the monkey, upside down, his mouth full.'],
    plan: [
      'FFFF_FFFF',
      'FFFF_FFFF',
      'FFFF_FFFF',
      '   ___   ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _,
      ' _______ ',
      '  _____  '],
    fond: ['JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', '...JJJ...', N, N, N, N, N, N, N] },

  { nom: 'La tablée qui défile', idee: 'Deux rangées d\'offrandes se croisent avec leurs sirops : attends la bonne couleur sous la bonne fiole, et garde le centre pour les noix.', couleurs: 5, coups: 22, buts: { vases: true, nuts: true, jelly: true },
    en: 'The Parading Feast', conte: ['Les offrandes défilent sans personne pour les manger. Bao se porte volontaire.', 'The offerings parade by with no one to eat them. Bao volunteers.'],
    plan: [
      ' _______ ',
      _, _,
      'aaa___ddd',
      '_  ___  _',
      '_  ___  _',
      _,
      'ccc___bbb',
      '__NNNNN__',
      '__NNNNN__',
      '__NNNNN__'],
    fond: [N, N, N, N, '...JJJ...', '...JJJ...', N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'],
    tapis: [[3, 1], [7, -1]] },

  // 7. DIFFICILE
  { nom: 'Le tambour à deux peaux', idee: 'Les coffres sont en haut, les noix en bas, et tout passe par la taille du tambour : ouvre d\'abord ce qui te donnera des bonbons spéciaux.', couleurs: 5, coups: 21, buts: { chests: true, nuts: true, jelly: true },
    en: 'The Two-Skinned Drum', conte: ['Pour réveiller les moines, Bao tape sur un tambour. Il en tombe des noix.', 'To wake the monks, Bao bangs a drum. Nuts fall out of it.'],
    plan: [
      _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _,
      _,
      'NNN___NNN',
      'NNN___NNN'],
    fond: [N, N, N, '.JJJJJJJ.', '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', N, N, N, N],
    coffres: [[1, 1, [0, 2, 4]], [6, 1, [1, 3, 2]]] },

  // 8. REPOS
  { nom: 'Le bol qui fume', idee: 'Une pause : casse le pied du bol pour gagner de la place, et fais monter la confiture de mangue jusqu\'à la vapeur.', couleurs: 5, coups: 21, buts: { jam: 61, crates: true },
    en: 'The Steaming Bowl', conte: ['Un bol, une cuillère, zéro cloche. La règle est la règle. Bao regarde son bol.', 'One bowl, one spoon, no bell. Rules are rules. Bao stares at his bowl.'],
    plan: [
      ' __  __  ',
      '  __  __ ',
      ' __  __  ',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  22222  ',
      '  33333  '],
    fond: [N, N, N, N, N, N, N, '...ccc...', '...ccc...', N, N] },

  { nom: 'Le pont de corde', idee: 'Le milieu du pont est dans les nuages : cueille du vert pour voir où tu marches, puis fais traverser les cerises.', couleurs: 5, coups: 26, cerises: 5, buts: { cherries: 5, jelly: true },
    en: 'The Rope Bridge', conte: ['Bao traverse sans regarder en bas. De toute façon, en bas, c\'est tout blanc.', 'Bao crosses without looking down. Down there it is all white anyway.'],
    plan: [
      '__     __',
      '__     __',
      '___   ___',
      _, _, _, _, _,
      _,
      '__ ___ __',
      '__     __'],
    fond: [N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N],
    brume: { compte: [[3, 18]], zone: [N, N, N, N, '..11111..', '..11111..', '..11111..', N, N, N, N] } },

  // --- Le grand tableau ---
  // 10. GRAND TABLEAU
  { nom: 'Une abeille dans la trompe', idee: 'Ses grandes oreilles sont bouchées par du sucre filé et les abeilles chatouillent sa trompe : chasse-les avant qu\'il n\'éternue.', couleurs: 5, coups: 26, buts: { cages: true, flies: true },
    en: 'A Bee up the Trunk', conte: ['L\'Éléphant de pierre a tout vu. Mais d\'abord, on lui débouche les oreilles.', 'The Stone Elephant saw it all. But first, someone must unclog his ears.'],
    plan: [
      '  _____  ',
      _, _,
      '__ ___ __',
      _, _,
      _,
      '__ ___ __',
      '   ___   ',
      '   ____  ',
      '    ____ '],
    sur: [N, 'KK.....KK', 'KK.....KK', 'KK.....KK', 'KK.....KK', N, '...bbb...', '...bbb...', '...bbb...', '...bbb...', N] },

  // --- Sur les traces ---
  { nom: 'Le figuier avale le mur', idee: 'Les racines de cacao serrent un coffret de bois et poussent si on les oublie : entre par le milieu, puis taille à gauche et à droite.', couleurs: 5, coups: 22, buts: { choco: true, crates: true },
    en: 'The Fig Tree Eats the Wall', conte: ['Ce figuier a déjà avalé un mur, deux bancs et l\'arrosoir de frère Tan.', 'This fig tree has already eaten a wall, two benches and Brother Tan\'s watering can.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '  _____  ',
      '  _____  ',
      'XXX___XXX',
      'XXX___XXX',
      'XXX333XXX',
      'XX 333 XX'] },

  { nom: 'La tortue fait trempette', idee: 'Deux trésors dorment sous la carapace : gratte la mousse pendant que les bulles remontent et que les hérissons se réveillent aux quatre pattes.', couleurs: 5, coups: 18, buts: { treasures: true, bubbles: true, hedgehogs: true, jelly: true },
    en: 'The Turtle Takes a Dip', conte: ['La tortue a vu passer le voleur mardi. Elle court le dire. On est vendredi.', 'The turtle saw the thief on Tuesday. She rushed over to say so. It is Friday.'],
    plan: [
      '   ___   ',
      '__ ___ __',
      _,
      ' _______ ',
      _, _, _,
      ' _______ ',
      'hhUUUUUHH',
      'HH UUU hh',
      '    _    '],
    fond: [N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '..jjjjj..', '..JJJJJ..', '...JJJ...', N],
    tresors: [[1, 3, 3, 3], [5, 3, 3, 3]] },

  // 13. DIFFICILE
  { nom: 'La porte des mille pas', idee: 'Les ballons gardent les battants de la porte et les clés sont sous eux : une belle chaîne de souffles ouvre tout d\'un coup.', couleurs: 5, coups: 24, buts: { balloons: true, keys: true, jelly: true },
    en: 'The Thousand-Step Gate', conte: ['« Poussez », dit l\'écriteau. Bao pousse. « Non, tirez », dit l\'autre côté.', '"Push," says the sign. Bao pushes. "No, pull," says the other side.'],
    plan: [
      _, _,
      ' _______ ',
      _,
      ' _______ ',
      ' _______ ',
      ' __GGG__ ',
      ' __GGG__ ',
      ' OOGGGOO ',
      ' OOGGGOO ',
      ' KKGGGKK '],
    fond: [N, N, N, N, N, N, '...JJJ...', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.'] },

  // 14. REPOS
  { nom: 'La mangue du goûter', idee: 'Une pause bien mûre : pèle la mangue par les bords, casse son noyau en noix, les œufs dessous feront le reste.', couleurs: 5, coups: 19, buts: { nuts: true, eggs: true },
    en: 'The Snack-Time Mango', conte: ['Bao partage sa mangue : une moitié pour lui, l\'autre moitié pour lui aussi.', 'Bao shares his mango: one half for himself, the other half for himself too.'],
    plan: [
      '     ___ ',
      '    ____ ',
      '  _____  ',
      ' _______ ',
      _, _,
      '___NNN___',
      '___NNN___',
      '___NNN___',
      ' __NNN__ ',
      '  FFFFF  '] },

  { nom: 'Le mortier et son pilon', idee: 'Les noix remplissent le mortier et le bois ferme le fond : frappe la même noix deux fois de suite, le pilon t\'apporte des bonbons.', couleurs: 5, coups: 24, buts: { nuts: true, crates: true },
    en: 'The Mortar and Pestle', conte: ['Des coquilles de noix partout ! Notre voleur est gourmand. Bao le comprend.', 'Nutshells everywhere! Our thief loves his food. Bao understands him.'],
    plan: [
      '      ___',
      '     ____',
      '    ____ ',
      _, _,
      _,
      ' _______ ',
      ' _NNNNN_ ',
      ' _NNNNN_ ',
      '  22222  ',
      ' 2222222 '] },

  { nom: 'L\'éventail du vieux maître', idee: 'Trois plis, trois sirops : le pli jaune barre la plus longue descente des cerises, garde tes étoiles pour lui.', couleurs: 5, coups: 23, cerises: 5, buts: { vases: true, cherries: 5 },
    en: 'The Old Master\'s Fan', conte: ['Le vieux maître s\'évente et sourit : « Suis le bruit : crac, crac, crac. »', 'The old master fans himself and smiles: "Follow the sound: crack, crack, crack."'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      'aa_____ee',
      'aa_ccc_ee',
      ' a_ccc_e ',
      '  _ccc_  ',
      '   ccc   ',
      '   ccc   '] },

  // --- Le sanctuaire ---
  // 17. SUPER DIFFICILE
  { nom: 'Les trois tours du sanctuaire', idee: 'Confiture au pied, mousse dans les tours, abeilles dans la cour : les deux coffres coupent la route, ouvre-les tôt pour étaler partout.', couleurs: 5, coups: 23, buts: { chests: true, jam: 74, flies: true, jelly: true },
    en: 'The Shrine\'s Three Towers', conte: ['Crac, crac… Ça vient de la tour du milieu. Bao avance sur la pointe des pieds.', 'Crack, crack… It comes from the middle tower. Bao tiptoes forward.'],
    plan: [
      '    _    ',
      '_  ___  _',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _, _,
      _,
      '____ ____'],
    fond: ['....J....', 'J..JJJ..J', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', N, N, N, N, N, 'c.......c', 'cc.....cc'],
    sur: [N, N, N, N, N, N, N, '...bbb...', '..bbbbb..', '..bbbbb..', N],
    coffres: [[1, 5, [0, 3, 2]], [6, 5, [4, 1, 2]]] },

  // 18. REPOS
  { nom: 'Le battant retrouvé', idee: 'Une pause : les reflets du métal changent de couleur au milieu de la boule, sers-t\'en pour fendre sa caisse de voyage, à gauche et à droite.', couleurs: 5, coups: 21, buts: { crates: true, collect: { 2: 75 } },
    en: 'The Clapper Is Found', conte: ['Le battant ! Il brille, il pèse un éléphant, et il sent la noisette.', 'The clapper! It shines, it weighs an elephant, and it smells of hazelnut.'],
    plan: [
      '  _____  ',
      '  __ __  ',
      '  _____  ',
      '   ___   ',
      ' _______ ',
      _, _, _,
      '22_____22',
      '22_____22',
      '33_____33'],
    sur: [N, N, N, N, N, N, '..mmmmm..', '..mmmmm..', N, N, N] },

  { nom: 'La cloche retrouve sa voix', idee: 'La cloche est encore dans la brume du matin : lève-la avec du rose, puis décolle le sucre de sa robe pour qu\'elle sonne.', couleurs: 5, coups: 24, buts: { cages: true, jelly: true },
    en: 'The Bell Finds Its Voice', conte: ['Bong ! Cent moines sautent du lit et courent vers la cuisine. Bao est déjà assis.', 'Bong! A hundred monks leap up and run to the kitchen. Bao is already seated.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '   ___   '],
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N, N],
    sur: [N, N, N, N, N, N, N, 'kkkkkkkkk', 'KKKKKKKKK', 'KKK...KKK', N],
    brume: { compte: [[1, 16]], zone: [N, N, N, '..11111..', '..11111..', '..11111..', N, N, N, N, N] } },

  // 20. GARDIEN
  { nom: 'Le Roi des singes casse des noix', idee: 'Sa Majesté a la bouche pleine de cacao, des bulles et des hérissons dans la barbe : ouvre-lui la bouche, puis chatouille-la à coups de bonbons spéciaux.', couleurs: 5, coups: 21, buts: { boss: 21, choco: true, bubbles: true },
    en: 'The Nutcracking Monkey King', conte: ['Le meilleur casse-noix du monde, c\'était le battant ! Bao lui offre son mortier.', 'The clapper was the world\'s best nutcracker! Bao gives him his mortar instead.'],
    plan: [
      '  _ _ _  ',
      '  _____  ',
      ' _______ ',
      _,
      '___ _ ___',
      _,
      _,
      ' XXXXXXX ',
      ' XXXXXXX ',
      ' UUUUUUU ',
      '  hhHhh  '] },
];
