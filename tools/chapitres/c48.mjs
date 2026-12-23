// Chapitre 48 « Plateau Amande » (941 à 960) : il manque un agneau à l'appel.
// Le jour de la transhumance, la bergère Aubépine compte et recompte : quatre-vingt-dix-neuf moutons. Cacao, l'agneau brun, est monté tout seul !
// Elle suit ses indices : des traces de chocolat, un ballon, un sablé croqué, du miel… Drôles d'affaires pour un agneau perdu.
// Le portail, les traces, la table du dolmen, l'amandier, le chapeau (941-945), le sablé, le sac à dos, la tartine (946-948), l'ombre du planeur (949),
// Cacao lui-même, aperçu dans la source (950), le pichet, la tonte, l'aven (951-953), la tomme, la clochette, la cabane (954-956), le brouillard (957), l'arc-en-ciel (958),
// et le gâteau (959) : Cacao n'était pas perdu, il préparait en secret l'anniversaire d'Aubépine, et Papi Bélier montait la garde (960).
// Relecture : tartine à croûte dorée (948), oreilles plus longues (950), croûte sur le côté (954), nuages de mousse (958).
// Silhouettes = images : portail, sabot fendu, coteau, arbre, chapeau, sablé croqué, sac, tranche de pain, planeur, tête d'agneau, pichet, brebis de profil, gouffre,
// part de fromage, sonnaille, cabane, boussole, arc-en-ciel, gâteau à bougies, cornes du bélier. Caisses : 943, 946, 950, 954, 958 seulement. Géants : 943 et 948.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['tins', 'balloons'],
  couleurs: { cadre: '#fbf0d9', ombre: '#7a5a34', panneau: '#d9bf92', ciel: '#f7fbef', ciel2: '#d3e6f5', sol: '#b3cb8a', contour: '#8a6a3f', carte: ['#ecd9b0', '#b8945c'] },
  // Cacao : une tête brune, deux oreilles tombantes, un toupet de laine crème et sa clochette d'or
  embleme: '<path d="M28 42Q2 34 4 54 10 68 32 58ZM72 42Q98 34 96 54 90 68 68 58Z" fill="#6b3a1e" INK/><path d="M26 40Q24 84 50 86 76 84 74 40Z" fill="#8f5230" INK/><g fill="#fff6e0" INK><circle cx="28" cy="30" r="14"/><circle cx="72" cy="30" r="14"/><circle cx="50" cy="22" r="19"/></g><path d="M30 32Q50 50 70 32Z" fill="#fff6e0"/><g fill="#2b1a2e"><circle cx="38" cy="55" r="5"/><circle cx="62" cy="55" r="5"/><ellipse cx="50" cy="69" rx="7" ry="5"/></g><path d="M31 80H69" fill="none" stroke="#2f7fc4" stroke-width="9" stroke-linecap="round"/><path d="M38 95Q40 80 50 80 60 80 62 95Z" fill="#ffc52e" INK/><circle cx="50" cy="96" r="3" fill="#2b1a2e"/>',
};
export default [
  // --- La montée ---
  { nom: 'Quatre-vingt-dix-neuf moutons', idee: 'Le portail est ouvert : fais passer le petit train entre les poteaux, les deux poules pondent au-dessus et les ballons soufflent en dessous.', couleurs: 5, coups: 22, poules: [[0, 1], [7, 1]], buts: { rails: true, balloons: true, golden: 9 },
    en: 'Ninety-Nine Sheep', conte: ['Aubépine recompte son troupeau : quatre-vingt-dix-neuf. Où est passé Cacao ?', 'Aubépine counts her flock again: ninety-nine. Where did Cacao go?'],
    plan: [
      '__     __',
      _, _,
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      '__OOOOO__',
      '___   ___',
      '___   ___'],
    rails: [[[0, 6], [8, 6], [8, 9]]] },

  { nom: 'Des traces au chocolat', idee: 'Un sabot géant imprimé dans le cacao : deux tapis contraires apportent les bonbons, attaque les deux pointes avant qu\'elles ne remontent, la mousse est dessous.', couleurs: 5, coups: 18, tapis: [[4, 1], [6, -1]], buts: { choco: true, jelly: true },
    en: 'Chocolate Tracks', conte: ['Des traces de sabots ! Aubépine goûte. Du chocolat. C\'est bien lui.', 'Hoofprints! Aubépine has a taste. Chocolate. That is him, all right.'],
    plan: [
      ' ___ ___ ',
      '____ ____',
      '____ ____',
      '____ ____',
      _, _, _,
      'XXXX_XXXX',
      'XXXX XXXX',
      ' XXX XXX ',
      '  XX XX  '],
    fond: [N, N, N, N, N, N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', '.JJJ.JJJ.', '..JJ.JJ..'] },

  { nom: 'Sous la table du dolmen', idee: 'Une grande dalle sur deux piliers : use-la par le dessus, ou glisse-toi dans la chambre pour attaquer les piliers et la mousse à la fois.', couleurs: 5, coups: 22, buts: { giants: true, crates: true, jelly: true },
    en: 'Under the Dolmen Table', conte: ['Une table de pierre, et des miettes dessous. Quelqu\'un a goûté ici.', 'A stone table, with crumbs underneath. Someone had a snack here.'],
    plan: [
      '___      ',
      '_____    ',
      '_______  ',
      _, _, _, _,
      '_22___22_',
      '_22___22_',
      '_33___33_',
      '_33___33_'],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'],
    geants: [[1, 5, 7, 2, 8]] },

  { nom: 'L\'amandier fait le poirier', idee: 'Tout tombe vers le haut : ouvre les amandes du feuillage en deux coups de suite, les deux clés rouvriront le tronc.', couleurs: 5, coups: 25, envers: true, buts: { nuts: true, keys: true, jelly: true },
    en: 'The Almond Tree Does a Headstand', conte: ['Le vent souffle si fort que les amandes tombent vers le haut. Pratique, sans échelle.', 'The wind blows so hard that the almonds fall up. No ladder needed.'],
    plan: [
      '  NNNNN  ',
      ' NNNNNNN ',
      'K_______K',
      _, _, _,
      ' __GGG__ ',
      '   GGG   ',
      '   GGG   ',
      '  _____  ',
      _],
    fond: [N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '..JJJJJ..', 'JJJJJJJJJ'] },

  { nom: 'Des abeilles dans le chapeau', idee: 'La brume cache la mousse épaisse du chapeau, les abeilles tournent sur le bord : cueille le vert en les attrapant.', couleurs: 5, coups: 26, buts: { flies: true, jelly: true },
    en: 'Bees in the Hat', conte: ['Aubépine a mis des fleurs à son chapeau. Les abeilles ont dit : « Merci, on emménage. »', 'Aubépine put flowers on her hat. The bees said: "Thanks, we\'re moving in."'],
    plan: [
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _, _,
      '__     __',
      '__     __'],
    sur: [N, N, N, N, N, N, 'bbb...bbb', 'bbbb.bbbb', N, N, N],
    fond: [N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, 'JJ.....JJ', 'JJ.....JJ'],
    brume: { compte: [[3, 17]], zone: [N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N, N, N] } },

  // --- Drôles d'indices ---
  { nom: 'Qui a croqué le sablé ?', idee: 'Les pépites sont des boîtes en fer, seuls les bonbons spéciaux les ouvrent : fabrique-les au large, puis finis la croûte.', couleurs: 5, coups: 23, buts: { tins: true, crates: true },
    en: 'Who Bit the Shortbread?', conte: ['Un sablé posé sur une pierre, avec une bouchée en moins. Une toute petite bouchée.', 'A shortbread on a stone, with one bite missing. A very small bite.'],
    plan: [
      '  ___    ',
      ' _____   ',
      '______   ',
      '______   ',
      '_______  ',
      _, _,
      '__TTTTT__',
      '__TTTTT__',
      ' 2222222 ',
      '  33333  '] },

  // 7. DIFFICILE
  { nom: 'Le sac à dos pèse lourd', idee: 'Les deux poches offrent les bonbons spéciaux qu\'il faut aux boîtes du fond, mais des hérissons dorment par-dessus : ouvre les poches au bon moment.', couleurs: 5, coups: 19, buts: { tins: true, chests: true, hedgehogs: true },
    en: 'A Heavy Backpack', conte: ['Aubépine trouve son sac bien lourd. Le sac ronfle. Ah, d\'accord.', 'Aubépine finds her backpack rather heavy. The backpack is snoring. Oh, I see.'],
    plan: [
      '  _____  ',
      '  _   _  ',
      ' _______ ',
      _, _, _, _, _,
      '_HhHhHhH_',
      '_IIIIIII_',
      ' _IIIII_ '],
    coffres: [[0, 5, [0, 2, 4]], [7, 5, [1, 2, 3]]] },

  // 8. REPOS
  { nom: 'Une tartine pour un mouton', idee: 'Une pause : ouvre la croûte dorée pour étaler le miel jusqu\'aux bords, et chatouille le petit mouton qui se promène dessus.', couleurs: 5, coups: 16, buts: { jam: 74, giants: true },
    en: 'Toast for a Sheep', conte: ['Qui a tartiné du miel jusqu\'aux bords ? Un mouton passe. Il nie tout.', 'Who spread honey right to the edges? A sheep strolls by. It denies everything.'],
    plan: [
      ' ___ ___ ',
      _, _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ '],
    sur: [N, N, N, N, '.k.....k.', '.k.....k.', '.k.....k.', '.k.....k.', '.k.....k.', '.k.....k.', '.kk...kk.'],
    fond: [N, N, N, N, N, N, N, N, '...ccc...', '...ccc...', '...ccc...'],
    geants: [[2, 5, 2, 2, 8, 'marche']] },

  { nom: 'L\'ombre du planeur', idee: 'Un trésor sous chaque aile et un dans la queue : les ballons du fuselage soufflent loin, choisis quelle aile ils nettoient.', couleurs: 5, coups: 22, buts: { treasures: true, balloons: true, jelly: true },
    en: 'The Glider\'s Shadow', conte: ['Un planeur passe sans bruit. Un ballon pend à son aile. De plus en plus louche.', 'A glider passes without a sound, a balloon on its wing. Curiouser and curiouser.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      _, _, _,
      '___OOO___',
      '  _____  ',
      '   ___   ',
      ' _______ ',
      ' __OOO__ '],
    fond: [N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, '.JJJJJJJ.', '.JJJJJJJ.'],
    tresors: [[0, 3, 3, 2], [6, 5, 3, 2], [3, 9, 3, 2]] },

  // --- 10. Le grand tableau ---
  { nom: 'Cacao dans le reflet', idee: 'Son museau est caché sous les planches : casse-les pour que les bulles remontent, sans oublier la mousse de ses deux longues oreilles.', couleurs: 5, coups: 21, buts: { bubbles: true, crates: true, jelly: true },
    en: 'Cacao in the Reflection', conte: ['Dans la source, une petite tête brune ! Aubépine se retourne : personne. Et un « plouf ».', 'A little brown face in the spring! Aubépine turns around: no one. And a splash.'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _,
      '__ ___ __',
      _,
      _,
      _,
      ' _22222_ ',
      '  UUUUU  ',
      '  UUUUU  '],
    fond: [N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N, N] },

  // --- Autour de la bergerie ---
  { nom: 'Le pichet des poules', idee: 'Une poule trône dans le pichet, les fioles sont serrées au fond par couleur : prépare la bonne couleur juste au-dessus de sa colonne.', couleurs: 5, coups: 25, poules: [[2, 4]], buts: { golden: 9, vases: true },
    en: 'The Hens\' Pitcher', conte: ['La poule jure que personne n\'a pris d\'œufs pour un gâteau. Quel gâteau ?', 'The hen swears nobody took any eggs for a cake. Wait, what cake?'],
    plan: [
      '______   ',
      _, _,
      '______ __',
      '______ __',
      '______ __',
      _, _,
      '______   ',
      'aaccee   ',
      'aaccee   '] },

  { nom: 'La tonte des brebis', idee: 'Un gros manteau de laine double : tonds par le dos ou par le ventre, la mousse des pattes attend dessous.', couleurs: 5, coups: 25, buts: { cages: true, jelly: true },
    en: 'Shearing Day', conte: ['« Un peu plus court derrière les oreilles », demande la brebis. Et une frange.', '"A bit shorter behind the ears," asks the ewe. And a fringe.'],
    plan: [
      '    ____ ',
      ' ________',
      _, _, _,
      ' ________',
      ' ________',
      ' ________',
      ' ________',
      '  __  __ ',
      '  __  __ '],
    sur: [N, N, N, '...KKKKKK', '...KKKKKK', '...KKKKKK', '...KKKKKK', N, N, N, N],
    fond: [N, N, N, N, N, N, '...JJJJJJ', '..JJJJJJ.', '..JJJJJJ.', '..JJ..JJ.', '..JJ..JJ.'] },

  // 13. DIFFICILE
  { nom: 'Au fond de l\'aven', idee: 'Les cerises roulent dans le gouffre, une croûte de cacao les arrête : perce sous le goulot, les œufs cachés ouvriront le reste.', couleurs: 5, coups: 21, cerises: 6, buts: { cherries: 6, eggs: true, jelly: true },
    en: 'Down the Sinkhole', conte: ['« Cacao-o-o ? » crie Aubépine. « O-o-o », répond le trou, très poli.', '"Cacao-o-o?" calls Aubépine. "O-o-o," answers the hole, very politely.'],
    plan: [
      _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _,
      'XXXXXXXXX',
      'XXFFFFFXX',
      'XXFFFFFXX'],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 14. REPOS
  { nom: 'La tomme a des courants d\'air', idee: 'Une pause gourmande, la croûte à droite et les boîtes à gauche : fabrique des bonbons spéciaux entre les trous, ils servent des deux côtés.', couleurs: 5, coups: 24, buts: { tins: true, crates: true },
    en: 'A Drafty Cheese', conte: ['Le fromager cherche ses trous. Cacao les a tous mangés, il ne reste que le fromage.', 'The cheesemaker is missing his holes. Cacao ate them, and left only the cheese.'],
    plan: [
      '       __',
      '     ____',
      '   ______',
      ' ________',
      _,
      '__  _____',
      '__  _____',
      '_____  11',
      '_____  11',
      '_TTT___11',
      '_TTT___11'] },

  // --- On approche ---
  { nom: 'La clochette de Cacao', idee: 'Une ceinture de laine serre la clochette : desserre-la, puis garde tes bonbons spéciaux pour le battant en fer.', couleurs: 5, coups: 22, buts: { tins: true, cages: true },
    en: 'Cacao\'s Little Bell', conte: ['Sa clochette, bourrée de laine pour ne pas sonner ! Cacao se cache exprès.', 'His bell, stuffed with wool to keep it quiet! Cacao is hiding on purpose.'],
    plan: [
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      _,
      '__TTTTT__',
      '   III   '],
    sur: [N, N, N, N, N, '.KKKKKKK.', '.KKKKKKK.', 'kkkkkkkkk', N, N, N] },

  { nom: 'La cabane sent la noisette', idee: 'Les clés sont sous les noix, de chaque côté de la porte : ouvre un coin en deux coups de suite, puis l\'autre, pendant que les abeilles rôdent.', couleurs: 5, coups: 25, buts: { nuts: true, keys: true, flies: true },
    en: 'The Hut Smells of Hazelnut', conte: ['Porte fermée, cheminée qui fume, et quelqu\'un qui chuchote : « Vite, elle arrive ! »', 'Door locked, chimney smoking, and someone whispers: "Quick, she is coming!"'],
    plan: [
      '      __ ',
      '  ___ __ ',
      ' _______ ',
      _, _, _, _, _,
      'NN_GGG_NN',
      'NN_GGG_NN',
      'KN_GGG_NK'],
    sur: [N, N, N, N, '.bbb.bbb.', '.bbb.bbb.', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...'] },

  // 17. SUPER DIFFICILE
  { nom: 'Le brouillard perd le nord', idee: 'Le miel part du nord, un coffre garde l\'est et l\'autre l\'ouest, les hérissons dorment sur la mousse, sous deux nappes : laquelle lever en premier ?', couleurs: 5, coups: 22, buts: { hedgehogs: true, chests: true, jam: 62, jelly: true },
    en: 'The Fog Loses Its Bearings', conte: ['Le nord est à gauche. Non, à droite. La boussole demande à s\'asseoir.', 'North is to the left. No, to the right. The compass would like to sit down.'],
    plan: [
      '  _____  ',
      '  _____  ',
      _, _, _, _, _,
      'hHh___hHh',
      'HhH___HhH',
      '  _____  ',
      '  _____  '],
    fond: ['..ccccc..', N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', '..JJJJJ..', '..JJJJJ..'],
    coffres: [[0, 3, [0, 2, 4]], [7, 3, [1, 2, 3]]],
    brume: { compte: [[3, 24], [0, 24]], zone: [N, N, N, N, N, N, N, '111...222', '111...222', N, N] } },

  // 18. REPOS
  { nom: 'Un arc-en-ciel qui hésite', idee: 'Une pause en couleurs : les caméléons de l\'arche changent à chaque coup, sers-t\'en pour descendre nettoyer les deux nuages où il pose les pieds.', couleurs: 5, coups: 26, buts: { crates: true, jelly: true },
    en: 'An Undecided Rainbow', conte: ['Le brouillard se lève. L\'arc-en-ciel ne sait pas quoi mettre : il essaie tout.', 'The fog lifts. The rainbow cannot decide what to wear, so it tries everything.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '222   222'],
    sur: [N, N, '..mmmmm..', '.mmmmmmm.', '.mm...mm.', N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, 'jjj...jjj', 'JJJ...JJJ', 'jjj...jjj', 'jjj...jjj'] },

  // --- La surprise ---
  { nom: 'Cent moutons, un gâteau', idee: 'Trois étages et trois bougies : les poules sont sur le rebord, les ballons au cœur du bas ; leur souffle nettoie la crème épaisse.', couleurs: 5, coups: 21, poules: [[1, 5], [6, 5]], buts: { balloons: true, golden: 9, jelly: true },
    en: 'A Hundred Sheep, One Cake', conte: ['Le chocolat, les œufs, les ballons… Un gâteau ! Avec « Joyeux anniversêêêtre ».', 'The chocolate, the eggs, the balloons… A cake! It says "Happy Baa-rthday".'],
    plan: [
      '  _ _ _  ',
      '  _ _ _  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      '__OOOOO__',
      _],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 20. GARDIEN
  { nom: 'Papi Bélier monte la garde', idee: 'Un petit train tourne dans chaque corne : garde les bonbons spéciaux pour Papi, et libère les bulles de sa barbe avant les pétards.', couleurs: 5, coups: 20, meche: 13, buts: { boss: 24, rails: true, bubbles: true },
    en: 'Grandpa Ram Stands Guard', conte: ['« On ne passe pas ! » dit Papi en pouffant. Et derrière lui, cent voix : « SURPRISE ! »', '"No entry!" says Grandpa, giggling. Behind him, a hundred voices: "SURPRISE!"'],
    plan: [
      ' _______ ',
      _, _,
      '_ _____ _',
      '_ _____ _',
      _,
      ' _______ ',
      ' _______ ',
      '  UUUUU  ',
      '  UUUUU  ',
      '   UUU   '],
    sur: [N, N, N, '...ttt...', N, N, '..tt.tt..', N, N, N, N],
    rails: [[[2, 5], [0, 5], [0, 2], [2, 2]], [[6, 5], [8, 5], [8, 2], [6, 2]]] },
];
