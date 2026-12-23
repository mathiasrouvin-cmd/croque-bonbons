// Chapitre 40 « Manège Barbe à Papa » (781 à 800) : qui a décroché le pompon ?
// Sur le vieux manège, celui qui attrape le pompon jaune gagne un tour gratuit. Ce soir la ficelle pend toute seule : plus de pompon !
// Zoé et Pépé Marcel suivent des traces de chocolat de stand en stand. En chemin ils croisent Gertrude, la poule du manège, qui cherche son petit dernier.
// L'entrée, les pralines, les cadeaux, les canards, les bulles (781-785), la roulotte de Gertrude, les montagnes russes, la barbe à papa (786-788), le magicien (789),
// la grande roue, d'où l'on voit tout (790), le fantôme, le cheval de bois, le manoir (791-793), la tasse, l'orchestre, les autos tamponneuses (794-796), l'orgue (797),
// la toupie (798). Des traces à trois doigts, tout jaune, tout doux… le pompon était un poussin ! Il s'était endormi au bout du fil (799), et maintenant
// il ronfle dans les bras du gros ours de la tombola, que personne n'a jamais gagné. Ce soir, Gertrude l'adopte (800).
// Silhouettes : le chapiteau (1), le cornet (2), la pile en sablier (3), le canard (4), deux bulles (5), la roulotte (6), la descente et le looping (7), la barbe à papa (8),
// le chapeau (9), la grande roue (10), le fantôme (11), le cheval (12), le manoir et sa tour (13), la tasse (14), la note de musique (15), l'auto (16), les tuyaux d'orgue (17),
// la toupie (18), le poussin debout (19), l'ours assis (20). Géants : 1 et 4. Caisses : 3, 8, 13 et 16.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['hens', 'choco'],
  couleurs: { cadre: '#f8d3f4', ombre: '#7d2583', panneau: '#cf79d3', ciel: '#fdf1fc', ciel2: '#d9f1fa', sol: '#e3b0dd', contour: '#a441ab', carte: ['#f3b6ee', '#bd62c6'] },
  // une barbe à papa bleu ciel : un gros nuage en boucles sur un cornet rayé
  embleme: '<path d="M36 58H64L53 97H47Z" fill="#fff6dc" INK/><path d="M39 68L61 62 59 71 42 77Z" fill="#ff8a3c"/><path d="M50 6C62 2 74 9 74 20 88 20 95 32 89 42 95 54 85 66 72 63 64 71 54 70 50 66 46 70 36 71 28 63 15 66 5 54 11 42 5 32 12 20 26 20 26 9 38 2 50 6Z" fill="#8fe3fb" INK/><path d="M31 34Q50 16 67 32 74 48 56 52 42 52 45 41" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
};
export default [
  // --- La fête s'allume ---
  { nom: 'Le chapiteau s\'allume', idee: 'Une barbe à papa vivante se promène sous la toile : laisse-la venir à toi et croque les deux flaques de cacao de l\'entrée pendant ce temps.', couleurs: 5, coups: 19, buts: { giants: true, choco: true },
    en: 'The Big Top Lights Up', conte: ['Zoé prend la main de Pépé Marcel. Ce soir, elle attrape le pompon, c\'est juré !', 'Zoé takes Grandpa Marcel\'s hand. Tonight she will catch the pompom, she swears!'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      'XXX___XXX',
      'XXX   XXX',
      'XXX   XXX'],
    geants: [[3, 5, 3, 2, 7, 'marche']] },

  { nom: 'Le cornet de pralines', idee: 'La fumée de sucre cache les noix : lève-la avec du jaune, puis frappe chaque noix deux fois de suite avant qu\'elle ne se referme.', couleurs: 5, coups: 22, buts: { nuts: true, collect: { 2: 45 } },
    en: 'The Praline Cone', conte: ['Ça sent la praline ! Pépé en achète pour Zoé. Il en achète surtout pour Pépé.', 'It smells of pralines! Grandpa buys some for Zoé. Mostly for Grandpa.'],
    plan: [
      _, _, _, _,
      '_________',
      ' _______ ',
      ' _NNNNN_ ',
      '  NNNNN  ',
      '  _____  ',
      '   ___   ',
      '   ___   '],
    brume: { compte: [[2, 18]], zone: [N, N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N] } },

  { nom: 'La pile de cadeaux', idee: 'Deux tapis roulants apportent les bonbons, la pile de paquets attend en bas : entame-la par la pointe, puis gratte la mousse sous le ruban.', couleurs: 5, coups: 22, buts: { crates: true, jelly: true },
    en: 'The Pile of Presents', conte: ['Qui attrape le pompon choisit un cadeau. Zoé a déjà choisi. Tous.', 'Catch the pompom and pick a present. Zoé has already picked. All of them.'],
    plan: [
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _222_  ',
      ' _22222_ ',
      '_2233322_'],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', 'JJJJJJJJJ'],
    tapis: [[1, 1], [3, -1]] },

  { nom: 'Le canard qui ne flotte plus', idee: 'Les hérissons nageurs dorment un sur deux et la grosse aile coupe le bassin : casse-la d\'abord pour les atteindre par le milieu.', couleurs: 5, coups: 20, buts: { hedgehogs: true, giants: true },
    en: 'The Duck That Won\'t Float', conte: ['À la pêche aux canards, il y a des hérissons. Ils disent qu\'ils sont des canards.', 'At the duck pond, there are hedgehogs. They insist that they are ducks.'],
    plan: [
      ' ____    ',
      '_____    ',
      '_____   _',
      ' ____ ___',
      _, _, _, _,
      'hHhHhHhHh',
      ' HhHhHhH ',
      '  hHhHh  '],
    geants: [[3, 5, 3, 2, 8]] },

  { nom: 'Deux bulles qui se font la bise', idee: 'Les bulles montent de la grosse vers la petite : ouvre les grilles qui les arrêtent, et lave la mousse du haut en passant.', couleurs: 5, coups: 21, buts: { bubbles: true, jelly: true },
    en: 'Two Bubbles Share a Kiss', conte: ['Le pompon a disparu ! Zoé n\'y croit pas : elle avait déjà levé le bras.', 'The pompom has vanished! Zoé can\'t believe it: her arm was already up.'],
    plan: [
      ' ____    ',
      '______   ',
      '______   ',
      '______   ',
      ' ________',
      _, _, _,
      'UUUUUUUUU',
      ' UUUUUUU ',
      '  UUUUU  '],
    sur: [N, 'KKKKKK...', 'KKKKKK...', 'KKKKKK...', N, N, N, N, N, N, N],
    fond: ['.JJJJ....', 'JJJJJJ...', 'JJJJJJ...', 'JJJJJJ...', N, N, N, N, N, N, N] },

  // --- La piste de chocolat ---
  { nom: 'La roulotte de Gertrude', idee: 'La poule pond près des fenêtres, les clés sont sous les roues : ouvre la porte pour trouver la place de casser tous les œufs dorés.', couleurs: 5, coups: 26, buts: { golden: 9, keys: true, jelly: true },
    en: 'Gertrude\'s Caravan', conte: ['Gertrude, la poule du manège, compte ses petits. Il en manque un. Elle recompte.', 'Gertrude, the carousel hen, counts her chicks. One is missing. She recounts.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '_________',
      '__GGGGG__',
      '__GGGGG__',
      ' __   __ ',
      ' KK   KK '],
    fond: [N, N, N, N, N, N, N, '..jjjjj..', '..jjjjj..', N, N],
    poules: [[1, 3], [6, 3]] },

  // 7. DIFFICILE
  { nom: 'Les montagnes russes', idee: 'Gertrude crie dans la descente, les ballons attendent dans le creux : leur souffle nettoie la mousse du bas, le grand looping est pour toi.', couleurs: 5, coups: 24, buts: { golden: 12, balloons: true, jelly: true },
    en: 'The Roller Coaster', conte: ['« Mon petit est peut-être dans le wagon ! » Trois loopings plus tard : non.', '"Maybe my little one is on this ride!" Three loops later: no.'],
    plan: [
      '___      ',
      '___  ___ ',
      _,
      '____   __',
      '____   __',
      _, _, _,
      '__OOOOO__',
      ' _OOOOO_ ',
      '  _____  '],
    fond: [N, '.....jjj.', '....jjjjj', '.......jj', '.......jj', N, N, N, 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..'],
    poules: [[1, 4]] },

  // 8. REPOS
  { nom: 'Un nuage sur un bâton', idee: 'Une pause toute douce : sirop rose à gauche, sirop bleu à droite, et le bâton se croque quand tu veux.', couleurs: 5, coups: 23, buts: { vases: true, crates: true },
    en: 'A Cloud on a Stick', conte: ['Une barbe à papa pour deux. Zoé mange le nuage, Pépé garde le bâton.', 'One candy floss for two. Zoé eats the cloud, Grandpa keeps the stick.'],
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _, _,
      'bb_____ee',
      'bbb___eee',
      ' bb___ee ',
      '   222   ',
      '   222   ',
      '   222   '] },

  { nom: 'Le chapeau du magicien', idee: 'Deux coffres au fond du chapeau, un ruban de cacao sur le bord : les coffres t\'offrent de quoi trancher le ruban, encore faut-il leurs couleurs.', couleurs: 5, coups: 21, buts: { chests: true, choco: true, jelly: true },
    en: 'The Magician\'s Hat', conte: ['Du chapeau sortent un lapin, un autre lapin, un parapluie. Pas de pompon.', 'Out of the hat come a rabbit, another rabbit, an umbrella. No pompom.'],
    plan: [
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      'XXXXXXXXX',
      'XXXXXXXXX',
      ' XXXXXXX '],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.'],
    coffres: [[2, 3, [0, 3, 2]], [5, 3, [1, 4, 0]]] },

  // 10. GRAND TABLEAU
  { nom: 'La grande roue', idee: 'Le sirop part du moyeu et doit gagner toutes les nacelles, les abeilles font le tour avec toi : quel rayon suivre en premier ?', couleurs: 5, coups: 23, buts: { jam: 56, flies: true },
    en: 'The Ferris Wheel', conte: ['De là-haut, on voit tout : les stands, le manège, et une petite piste en chocolat.', 'From up there you can see it all: the stalls, the ride, a little chocolate trail.'],
    plan: [
      '   ___   ',
      ' _______ ',
      '__  _  __',
      '__  _  __',
      _, _, _,
      '__  _  __',
      '__  _  __',
      ' _______ ',
      '   ___   '],
    fond: [N, N, N, N, '...ccc...', '...ccc...', '...ccc...', N, N, N, N],
    sur: [N, '..b...b..', 'bb.....bb', 'bb.....bb', N, N, N, 'bb.....bb', 'bb.....bb', '..b...b..', N] },

  // --- Les grands frissons ---
  { nom: 'Le fantôme chatouilleux', idee: 'Son drap est noué à double tour et l\'ourlet cache de la mousse : ouvre un pli, puis descends jusqu\'aux pieds.', couleurs: 5, coups: 26, buts: { cages: true, jelly: true },
    en: 'The Ticklish Ghost', conte: ['« Bouh ! » fait le fantôme. « Bouh ! » fait Zoé. Le fantôme demande sa maman.', '"Boo!" says the ghost. "Boo!" says Zoé. The ghost asks for his mummy.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _, _,
      '___ _ ___',
      '_   _   _'],
    sur: [N, N, N, N, N, N, 'kkkkkkkkk', 'KKKKKKKKK', N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'jjjjjjjjj', 'JJJ.J.JJJ', 'J...J...J'] },

  { nom: 'Au galop, cheval de bois !', idee: 'Un trésor sous la crinière, un sous la selle, un dans chaque sabot : la selle est facile, garde un bonbon spécial pour les jambes.', couleurs: 5, coups: 20, buts: { treasures: true, jelly: true },
    en: 'Gallop, Wooden Horse!', conte: ['Au galop ! Sous la selle, une plume jaune et trois petites traces de doigts.', 'Gallop! Under the saddle: one yellow feather and three tiny toe prints.'],
    plan: [
      '     ___ ',
      '    _____',
      '    _____',
      '_   ____ ',
      '________ ',
      '________ ',
      '________ ',
      '________ ',
      '___  ___ ',
      '___  ___ ',
      _],
    fond: [N, '.....JJJ.', '.....JJJ.', N, '.JJJJ....', '.JJJJ....', '.JJJJ....', '.JJJJ....', 'JJJ..JJJ.', 'JJJ..JJJ.', N],
    tresors: [[5, 1, 3, 2], [1, 5, 4, 2], [0, 8, 3, 2], [5, 8, 3, 2]] },

  // 13. DIFFICILE
  { nom: 'Le manoir plein de courants d\'air', idee: 'Deux brumes, deux caves de malles : récolte le vert et le bleu en même temps, ou ouvre une seule cave pour y poser tes bonbons spéciaux ?', couleurs: 5, coups: 25, buts: { crates: true, special: { r: 4 } },
    en: 'The Draughty Manor', conte: ['La porte grince, l\'escalier grince. Ah non, ça, c\'est le genou de Pépé.', 'The door creaks, the stairs creak. Oh wait, that one is Grandpa\'s knee.'],
    plan: [
      '___      ',
      '___   _  ',
      '___  ___ ',
      '___ _____',
      _, _, _, _,
      '222___222',
      '222___222',
      '323___323'],
    brume: { compte: [[3, 12], [4, 12]], zone: [N, N, N, N, N, N, N, '111...222', '111...222', '111...222', '111...222'] } },

  // 14. REPOS
  { nom: 'La tasse qui donne le tournis', idee: 'Une pause qui tourne : Gertrude pond dans la tasse, la soucoupe est fermée par des grilles légères, ouvre-la pour ramasser les œufs.', couleurs: 5, coups: 26, buts: { golden: 6, cages: true },
    en: 'The Dizzy Teacup', conte: ['Dix tours de tasse. Gertrude marche de travers et salue un lampadaire.', 'Ten spins in the teacup. Gertrude walks sideways and greets a lamp post.'],
    plan: [
      '  _______',
      '_________',
      '_ _______',
      '_ _______',
      '_________',
      '  _______',
      '   _____ ',
      '    ___  ',
      _, _,
      ' _______ '],
    sur: [N, N, N, N, N, N, N, N, 'kkkkkkkkk', 'kkkkkkkkk', '.kkkkkkk.'],
    poules: [[5, 2]] },

  // --- La foule du soir ---
  { nom: 'La note qui fait cot cot', idee: 'La poule bat la mesure sur la barre, les noix sont dans les deux notes du bas : remplis une tige de bonbons spéciaux et frappe deux fois.', couleurs: 4, coups: 22, buts: { golden: 12, nuts: true },
    en: 'The Clucking Note', conte: ['L\'orchestre joue une valse. Gertrude chante aussi. L\'orchestre fait une pause.', 'The band plays a waltz. Gertrude sings too. The band takes a break.'],
    plan: [
      '  _______',
      '  _______',
      '  _______',
      '  _______',
      '  _______',
      '  __  ___',
      '  __  ___',
      '____ ____',
      '____ ____',
      'NNN_ _NNN',
      '_NN_ _NN_'],
    poules: [[4, 2]] },

  { nom: 'Les hérissons au volant', idee: 'Les conducteurs piquent du nez à tour de rôle derrière les pare-chocs : casse un côté pour les surprendre dès qu\'ils ouvrent un œil.', couleurs: 5, coups: 21, buts: { hedgehogs: true, crates: true },
    en: 'Hedgehogs at the Wheel', conte: ['Aux autos tamponneuses, les hérissons ont la priorité. Personne ne discute.', 'On the bumper cars, hedgehogs have right of way. Nobody argues.'],
    plan: [
      '      ___',
      '      ___',
      '__    ___',
      '___   ___',
      _, _, _,
      '11_____11',
      '22hHhHh22',
      '22HhHhH22',
      ' hH   Hh '] },

  // 17. SUPER DIFFICILE
  { nom: 'L\'orgue du manège s\'emballe', idee: 'Les bulles filent par les tuyaux, les mèches brûlent sur le clavier et les grilles gardent le buffet : éteins d\'abord, ouvre ensuite.', couleurs: 5, coups: 22, meche: 11, buts: { bubbles: true, eggs: true, timers: true, jelly: true },
    en: 'The Runaway Organ', conte: ['Pépé a tourné la manivelle. Un peu fort. L\'orgue joue trois airs à la fois.', 'Grandpa turned the crank. A bit hard. The organ plays three tunes at once.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _,
      '_UUUUUUU_',
      'FFUUUUUFF',
      'FFF___FFF'],
    sur: [N, N, N, N, N, 'ttt...ttt', '..KKKKK..', 'KKKKKKKKK', N, N, N],
    fond: [N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, '...JJJ...'] },

  // 18. REPOS
  { nom: 'La toupie arc-en-ciel', idee: 'Une pause qui tourne : le ventre de la toupie change de couleur à chaque coup, attends le bon moment pour nettoyer sa pointe.', couleurs: 5, coups: 18, buts: { jelly: true, collect: { 1: 55 } },
    en: 'The Rainbow Spinning Top', conte: ['Zoé gagne une toupie au stand de tir. Elle visait le canard d\'à côté.', 'Zoé wins a spinning top at the shooting stall. She was aiming at the duck.'],
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '    _    '],
    sur: [N, N, N, N, '..mmmmm..', '..mmmmm..', N, N, N, N, N],
    fond: [N, N, '.JJJJJJJ.', N, N, N, N, '.JJJJJJJ.', '..JJJJJ..', '...JJJ...', '....J....'] },

  // --- Le pompon retrouvé ---
  { nom: 'Le pompon avait des pattes', idee: 'Les clés sont dans les pattes, sous le cacao, et les ballons du ventre peuvent les libérer : souffle avant que le poussin ne soit tout chocolat.', couleurs: 5, coups: 21, buts: { keys: true, jelly: true, choco: true },
    en: 'The Pompom Had Feet', conte: ['Jaune, rond, tout doux… Le pompon était un poussin endormi au bout du fil !', 'Yellow, round, so soft… The pompom was a chick, asleep at the end of the string!'],
    plan: [
      '   ____  ',
      '  _____  ',
      '  _______',
      '  _____  ',
      _, _, _,
      'XX_GGG_XX',
      'XX_GGG_XX',
      ' XOOOOOX ',
      'XKX   XKX'],
    fond: [N, N, N, N, N, N, N, '...jjj...', '...jjj...', '.jjjjjjj.', 'jjj...jjj'] },

  // 20. GARDIEN
  { nom: 'L\'ours que personne n\'a gagné', idee: 'Il serre deux coffres contre son ventre : chatouille-le à coups de bonbons spéciaux, vide ses pattes de sirop et fais descendre les cerises.', couleurs: 5, coups: 22, cerises: 3, buts: { boss: 24, vases: true, cherries: 3 },
    en: 'The Bear Nobody Ever Won', conte: ['Le poussin ronfle contre le gros ours de la tombola. Gertrude les adopte tous deux.', 'The chick snores on the big raffle bear. Gertrude adopts them both.'],
    plan: [
      '__     __',
      '_________',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      _, _, _,
      ' _______ ',
      'aaa   ccc',
      'aaa   ccc'],
    coffres: [[2, 5, [0, 3]], [5, 5, [2, 1]]] },
];
