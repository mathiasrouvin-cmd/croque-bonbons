// Chapitre 63 « Bambouseraie Yuzu » (1241 à 1260) : la vallée où l'on a rangé les bruits.
// Le Maître du Silence cherche depuis trente ans le silence parfait. Alors, un par un, il a rangé tous les bruits de la bambouseraie dans des boîtes, des coffres et des lanternes.
// Mais Mochi, un bébé panda, ne s'endort pas sans le « crounch » de sa maman : elle part les délivrer. Un niveau, un bruit.
// La maison de thé, le petit train, la poule de l'escalier, les pousses qui craquent, les lanternes (1-5), papa panda somnambule (6), la flûte, l'éventail, les grillons (7-9),
// maman panda qui mâche enfin (10), le pont, le gong, la boîte à secrets, la soupe (11-14), la carpe et la fontaine (15-16), la chambre du silence (17).
// Le vent revient, tout le monde se remet à table (18-19). Il ne manque qu'un bruit, le plus ancien, que le Maître retient depuis trente ans : son propre rire (20).
// Silhouettes = images : maison de thé, locomotive, escalier, tiges, deux lanternes pendues, la lettre Z, flûte de pan, éventail, cage, tête de panda,
// pont, gong pendu à sa poutre, boîte à secrets, bol et baguettes, carpe vue d'en haut, fontaine à deux bassins, pièce au pilier, feuille de bambou, boulette de riz, le Maître.
// Chocolat = pousses (4) et vase (15) ; bulles = notes et sons ; abeilles = grillons et bourdons ; tapis = la moustache du Maître. Caisses : 8, 11, 16, 19. Géants (le panda) : 6 et 12.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export const habillage = {
  vedettes: ['hedgehogs', 'balloons'],
  couleurs: { cadre: '#e2f4d0', ombre: '#28603f', panneau: '#86c596', ciel: '#f1fae6', ciel2: '#cdeacb', sol: '#8dbb74', contour: '#3f8a5a', carte: ['#bfe79c', '#4b9e6a'] },
  // la tête de Mochi : deux oreilles noires, une face blanche, deux taches autour des yeux, une tige de bambou dans la bouche
  embleme: '<circle cx="20" cy="24" r="16" fill="#2b2536" INK/><circle cx="80" cy="24" r="16" fill="#2b2536" INK/><ellipse cx="50" cy="52" rx="42" ry="38" fill="#fffdf6" INK/><ellipse cx="31" cy="48" rx="12" ry="15" fill="#2b2536"/><ellipse cx="69" cy="48" rx="12" ry="15" fill="#2b2536"/><circle cx="33" cy="46" r="5" fill="#fff"/><circle cx="67" cy="46" r="5" fill="#fff"/><ellipse cx="50" cy="62" rx="8" ry="6" fill="#2b2536"/><path d="M22 72L80 82 78 93 20 83Z" fill="#a5d63a" INK/><path d="M78 84Q84 64 98 66 98 82 78 84Z" fill="#5fae2e" INK/>',
};
export default [
  // --- Où sont passés les bruits ? ---
  { nom: 'Scritch, qui gratte là ?', idee: 'Les hérissons grattent sous le plancher de noix : ouvre une noix, finis-la vite, et sers-toi des caméléons quand leur couleur tombe juste.', couleurs: 5, coups: 21, buts: { nuts: true, hedgehogs: true },
    en: 'Scritch, Who Is Scratching?', conte: ['Plus un bruit dans la bambouseraie. Mochi, bébé panda, ne trouve pas le sommeil.', 'Not a sound in the bamboo grove. Mochi, a baby panda, cannot fall asleep.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '__NNNNN__',
      '_NNNNNNN_',
      'hHhHhHhHh'],
    sur: [N, N, N, N, N, '..mmmmm..', '..mmmmm..', N, N, N, N] },

  { nom: 'Tchou ! Le thé est servi', idee: 'La voie passe devant la réserve de vapeur : joue entre les deux, chaque ballon qui éclate pousse aussi le train.', couleurs: 5, coups: 22, rails: [[[0, 4], [8, 4], [8, 8]]], buts: { rails: true, balloons: true, cages: true },
    en: 'Toot! Tea Is Served', conte: ['Le train du thé roule sur la pointe des roues. Son « tchou » a disparu !', 'The tea train rolls by on tiptoe. Its "toot" has vanished!'],
    plan: [
      ' __  ____',
      ' __  ____',
      _, _, _, _, _,
      _,
      '_OOOOOO__',
      '_OOOOOO__',
      ' __   __ '],
    sur: [N, N, N, N, N, 'KKKKKKK..', 'KKKKKKK..', 'KKKKKKK..', N, N, N] },

  { nom: 'Cot cot dans l\'escalier', idee: 'La poule est perchée tout en haut, les boîtes en fer attendent en bas : fais dégringoler la confiture marche après marche.', couleurs: 5, coups: 26, poules: [[1, 2]], buts: { golden: 6, jam: 54, tins: true },
    en: 'Cluck Cluck on the Stairs', conte: ['Qui range les bruits dans des boîtes ? « Lui, là-haut », dit la poule, sans un son.', 'Who puts sounds away in tins? "Him, up there," says the hen, without a sound.'],
    plan: [
      '____     ',
      '____     ',
      '____     ',
      '______   ',
      '______   ',
      '______   ',
      _, _, _,
      '_____II__',
      '_____II__'],
    fond: ['cccc.....', N, N, N, N, N, N, N, N, N, N] },

  { nom: 'Crounch, ça pousse !', idee: 'Trois pousses au chocolat, et elles grandissent si tu les oublies : coupe une bouchée à chaque coup, puis ratisse la terre dessous.', couleurs: 5, coups: 23, buts: { choco: true, jelly: true },
    en: 'Crunch, It Is Growing!', conte: ['Les pousses de bambou craquent en grandissant. Mochi en goûte une. Puis trois.', 'Bamboo shoots crackle as they grow. Mochi tastes one. Then three.'],
    plan: [
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _,
      '____X____',
      'X__XXX__X',
      'XX_XXX_XX',
      'XX_XXX_XX',
      'XX_XXX_XX',
      'XX_XXX_XX'],
    fond: [N, N, N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ'] },

  { nom: 'Pfff, les lanternes de papier', idee: 'Deux lanternes, un coffre dans chacune et les petites flammes derrière la brume : laquelle ouvrir d\'abord ?', couleurs: 5, coups: 24, coffres: [[1, 3, [0, 2, 4]], [6, 3, [1, 3, 4]]], buts: { chests: true, lamps: true },
    en: 'Whoosh, the Paper Lanterns', conte: ['Un souffle est enfermé dans chaque lanterne. Mochi écoute : « pfff », dit la gauche.', 'A puff is shut inside each lantern. Mochi listens: "whoosh," says the left one.'],
    plan: [
      _, _,
      ' __   __ ',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      'LLLL LLLL',
      '_LL_ _LL_',
      ' __   __ '],
    brume: { compte: [[2, 15], [0, 15]], zone: [N, N, N, N, N, N, N, '1111.2222', '1111.2222', '1111.2222', N] } },

  { nom: 'Zzz, papa est somnambule', idee: 'Papa panda se promène en dormant sur la barre du haut, les clés sont aux deux bouts de celle du bas : choisis ton étage.', couleurs: 5, coups: 20, geants: [[0, 1, 2, 2, 8, 'marche']], buts: { giants: true, keys: true, jelly: true },
    en: 'Zzz, Daddy Sleepwalks', conte: ['Papa panda dort en marchant. Il ronfle tout bas, par politesse.', 'Daddy panda walks in his sleep. He snores very softly, to be polite.'],
    plan: [
      _, _, _,
      '    _____',
      '   _____ ',
      '  _____  ',
      ' _____   ',
      '_____    ',
      _,
      '__GGGGG__',
      'K_GGGGG_K'],
    fond: [N, N, N, '....JJJJJ', '...JJJJJ.', '..JJJJJ..', '.JJJJJ...', 'JJJJJ....', N, '..JJJJJ..', '..JJJJJ..'] },

  // --- Flûte, éventail et grillons ---
  // 7. DIFFICILE
  { nom: 'Touuu, la flûte de bambou', idee: 'Les notes sont coincées sous les ligatures : dénoue un tuyau à la fois, et garde-lui le chemin libre jusqu\'en haut.', couleurs: 5, coups: 25, buts: { bubbles: true, cages: true },
    en: 'Toooot, the Bamboo Flute', conte: ['Mochi souffle dans la flûte : rien. Elle secoue. Un « touuu » éternue au fond.', 'Mochi blows into the flute: nothing. She shakes it. A "toooot" sneezes inside.'],
    plan: [
      _, _, _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      'UU ___ UU',
      '   UUU   ',
      '   UUU   '],
    sur: [N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', N, N, '...KKK...', N, N] },

  // 8. REPOS
  { nom: 'Flap flap, le grand éventail', idee: 'Chaque pli de l\'éventail a sa couleur : déplie-le bande par bande jusqu\'au manche en bois, tout en bas.', couleurs: 5, coups: 26, buts: { vases: true, crates: true },
    en: 'Flap Flap, the Great Fan', conte: ['Une dame grue prête son éventail. Flap, flap : ça décoiffe, mais ça sonne !', 'A lady crane lends her fan. Flap, flap: messy for the hair, lovely for the ears!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      'aabbcddee',
      'aabbcddee',
      ' abbcdde ',
      '  bbcdd  ',
      '   222   ',
      '   222   '] },

  { nom: 'Cri-cri, la cage aux grillons', idee: 'Les grillons sautent entre les barreaux pendant que leurs cerises descendent : dégage les colonnes sans les perdre de vue.', couleurs: 5, coups: 23, cerises: 7, buts: { flies: true, cherries: 7 },
    en: 'Chirp Chirp, the Cricket Cage', conte: ['Les grillons acceptent de chanter, mais après le dessert. Ils ont demandé des cerises.', 'The crickets agree to sing, but after dessert. They have ordered cherries.'],
    plan: [
      '    _    ',
      '  _____  ',
      _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      ' _______ '],
    sur: [N, N, N, 'bb.bbb.bb', 'bb.bbb.bb', 'bb.bbb.bb', 'bb.bbb.bb', N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Miam, maman panda', idee: 'Ses yeux sont des ballons cernés de noir et sa bouche pétille : souffle les yeux pour nettoyer, mais surveille les mèches.', couleurs: 5, coups: 20, meche: 13, buts: { balloons: true, timers: true, jelly: true },
    en: 'Yum, Mummy Panda', conte: ['Maman panda mâche… sans un bruit ! « Mmf », dit-elle. Ça ne compte pas.', 'Mummy panda is munching… in silence! "Mmf," she says. That does not count.'],
    plan: [
      '___   ___',
      '___   ___',
      _, _,
      '_OO___OO_',
      '_OO___OO_',
      _, _,
      ' _______ ',
      ' _______ ',
      '  _____  '],
    fond: ['JJJ...JJJ', 'JJJ...JJJ', N, 'JJJJ.JJJJ', 'J..J.J..J', 'J..J.J..J', 'JJJJ.JJJJ', N, N, '.JJJJJJJ.', N],
    sur: [N, N, N, N, N, N, N, N, '.ttttttt.', N, N] },

  // --- De l'autre côté du pont ---
  { nom: 'Criiic, le pont en bois', idee: 'Le tablier tient par le milieu et les hérissons campent sous les piles : casse les planches quand ils dorment, vise-les quand ils se réveillent.', couleurs: 5, coups: 25, buts: { hedgehogs: true, crates: true },
    en: 'Creeeak, the Wooden Bridge', conte: ['Le pont grince ! Ouf, un bruit oublié. Dessous, douze hérissons font « chut ».', 'The bridge creaks! Phew, one sound they forgot. Below, twelve hedgehogs say "shh".'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '___333___',
      '___333___',
      '22_   _22',
      'hHh   HhH',
      'HhH   hHh'] },

  { nom: 'Bong ! Le gong fait dodo', idee: 'Le gong a une tête de panda et des bourdons tout autour : frappe-le par en haut, ou nettoie d\'abord le bord qui brille ?', couleurs: 5, coups: 18, geants: [[3, 5, 3, 3, 8]], buts: { giants: true, flies: true, jelly: true },
    en: 'Bong! The Gong Is Napping', conte: ['Le gong porte un bonnet de nuit. Mochi frappe poliment. « Bong ? » fait le gong.', 'The gong is wearing a nightcap. Mochi knocks politely. "Bong?" says the gong.'],
    plan: [
      _, _,
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '   ___   ',
      '   ___   '],
    sur: [N, N, N, N, N, 'bbb...bbb', 'bbb...bbb', 'bbb...bbb', '.bbbbbbb.', N, N],
    fond: [N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', '.JJJJJJJ.', '...JJJ...', '...JJJ...'] },

  // 13. DIFFICILE
  { nom: 'Cric crac, la boîte à secrets', idee: 'Un côté coulisse vers le haut, l\'autre vers le bas : des noix à gauche, des serrures en fer à droite, et tes bonbons spéciaux à partager.', couleurs: 5, coups: 21, buts: { nuts: true, tins: true },
    en: 'Click Clack, the Secret Box', conte: ['Une boîte sans couvercle, avec écrit dessus : « Ne pas écouter ». Mochi écoute.', 'A box with no lid, and a label: "Do not listen." Mochi listens.'],
    plan: [
      '______   ',
      '______   ',
      '______   ',
      _, _,
      'NNN______',
      'NNN______',
      'NNN______',
      '   ______',
      '   _IIII_',
      '   _IIII_'] },

  // 14. REPOS
  { nom: 'Slurp, la soupe de nouilles', idee: 'Une pause bien chaude : la poule surveille le bol, et le bouillon doit monter jusqu\'aux bords.', couleurs: 5, coups: 22, poules: [[6, 5]], buts: { golden: 9, jam: 62 },
    en: 'Slurp, the Noodle Soup', conte: ['Manger des nouilles sans faire « slurp » ? Même la poule trouve ça impoli.', 'Eating noodles without a slurp? Even the hen finds that rude.'],
    plan: [
      '__  __   ',
      ' __  __  ',
      '  __  __ ',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  '],
    fond: [N, N, N, N, N, N, N, N, N, '..ccccc..', N] },

  // --- Au fil de l'eau ---
  { nom: 'Plouf, la carpe avale tout', idee: 'Un coffre sous chaque nageoire et de la vase jusqu\'à la queue : nettoie un peu à chaque coup, les cadenas attendront leur couleur.', couleurs: 5, coups: 20, coffres: [[1, 3, [0, 1, 2]], [6, 3, [2, 3, 4]]], buts: { choco: true, chests: true },
    en: 'Splash, the Carp Swallowed It All', conte: ['La vieille carpe a gobé deux coffres de ploufs. Elle a le hoquet, en silence.', 'The old carp gulped down two chests of splashes. She has silent hiccups.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      ' XXXXXXX ',
      ' XXXXXXX ',
      '  XXXXX  ',
      'XXXXXXXXX',
      'XXX   XXX'] },

  { nom: 'Toc ! fait la fontaine', idee: 'Le bec est fermé entre les deux bassins, et les clés sont calées sous le bois du bassin d\'en bas : un coin, puis l\'autre.', couleurs: 5, coups: 21, buts: { keys: true, crates: true, jelly: true },
    en: 'Tock! Goes the Fountain', conte: ['Le bambou se remplit, bascule, et… rien. Le « toc » est resté derrière la porte.', 'The bamboo fills, tips over, and… nothing. The "tock" is stuck behind the door.'],
    plan: [
      _, _, _,
      ' _______ ',
      '  GGGGG  ',
      '  GGGGG  ',
      ' _______ ',
      _, _,
      '333___333',
      'K33___33K'],
    fond: [N, N, N, N, '..JJJJJ..', '..JJJJJ..', N, N, N, '...JJJ...', '...JJJ...'] },

  // 17. SUPER DIFFICILE
  { nom: '… la chambre du silence', idee: 'Tous les sons dorment ici : deux nappes à lever, des œufs dessous, des bulles au milieu et des lampions au ras du sol. Que réveiller d\'abord ?', couleurs: 5, coups: 20, buts: { eggs: true, bubbles: true, lamps: true, jelly: true },
    en: '… the Room of Silence', conte: ['Voilà la chambre du silence. Mochi retient son souffle. Son ventre, lui, gargouille.', 'Here is the room of silence. Mochi holds her breath. Her tummy rumbles.'],
    plan: [
      ' _______ ',
      _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _,
      'FFFUUUFFF',
      'FFFUUUFFF',
      'FFFUUUFFF',
      'LLLLLLLLL'],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N],
    brume: { compte: [[1, 24], [3, 24]], zone: [N, N, N, N, N, N, N, '111...222', '111...222', '111...222', '111...222'] } },

  // --- Tout le monde à table ---
  // 18. REPOS
  { nom: 'Frou-frou dans les feuilles', idee: 'Le vent est revenu dans les bambous : dénoue la grande nervure et laisse tomber les fruits.', couleurs: 5, coups: 25, cerises: 4, buts: { cherries: 4, cages: true },
    en: 'Rustle Rustle in the Leaves', conte: ['Le vent est de retour ! Il a tant de choses à raconter qu\'il en perd ses cerises.', 'The wind is back! It has so much to tell that it is dropping its cherries.'],
    plan: [
      '      ___',
      '   ______',
      '  _______',
      ' ________',
      _, _, _,
      '________ ',
      '_______  ',
      '______   ',
      '__       '],
    sur: [N, N, '......kk.', '.....kkk.', '....kkk..', '...kkk...', '..kkk....', '.kkk.....', '.kk......', N, N] },

  { nom: 'Crounch, crounch, crounch', idee: 'Une boulette de riz pour toute la famille : une garniture à chaque coin, et la feuille d\'algue, bien épaisse, au milieu.', couleurs: 5, coups: 21, buts: { vases: true, crates: true },
    en: 'Crunch, Crunch, Crunch', conte: ['À table ! Papa, maman et Mochi croquent en rythme. Crounch ! Le voilà, son bruit.', 'Dinner time! Daddy, Mummy and Mochi munch in time. Crunch! There is her sound.'],
    plan: [
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      'aaa333ddd',
      'bbb333eee',
      ' bb333ee '] },

  // 20. GARDIEN
  { nom: 'Hi hi ! Le Maître du Silence', idee: 'Sa moustache se tortille, sa barbe est nouée : ouvre-lui les deux yeux et chatouille-le avec tes bonbons spéciaux.', couleurs: 5, coups: 18, tresors: [[1, 4, 2, 2], [6, 4, 2, 2]], tapis: [[7, 1], [8, -1]], buts: { boss: 24, treasures: true, cages: true, jelly: true },
    en: 'Hee Hee! The Master of Silence', conte: ['Il devient rouge, sa moustache tremble… Trente ans qu\'il retient ce rire !', 'He turns red, his moustache trembles… He has held that laugh in for thirty years!'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _,
      ' _______ ',
      _, _,
      '  _____  ',
      '   ___   '],
    sur: [N, N, N, '.KKK.KKK.', '.KKK.KKK.', '.KKK.KKK.', '.KKKKKKK.', N, N, '..KKKKK..', '...KKK...'],
    fond: [N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', 'JJJJJJJJJ', 'JJJJJJJJJ', '..JJJJJ..', '...JJJ...'] },
];
