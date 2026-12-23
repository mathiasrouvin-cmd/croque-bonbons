// Chapitre 86 « Mangrove Tamarin » (1701 à 1720) : la remplaçante et l'élève en trop.
// Dans la mangrove, l'école est une pirogue. Ce matin la maîtresse, une vieille loutre, n'a plus de voix, et c'est Filoména qui la remplace : un tamarin haut comme
// un crayon, de grandes moustaches blanches et un trac terrible. Sa classe : les lucioles, qui bavardent en clignotant, et Arpège, un crabe qui lève toujours la pince
// et n'a jamais la réponse. L'appel (1701), la pince (1702), la lanterne bavarde (1703), les cartables à la dérive (1704), l'encrier (1705), la marée monte sans prévenir (1706),
// la pirogue s'envase (1707), la marelle (1708), la géographie (1709), le portrait de la maîtresse (1710), l'équerre (1711), le poisson (1712), le ballon prisonnier (1713),
// la sieste (1714), le manguier du goûter (1715), un lamantin passe (1716), quelqu'un lit par-dessus l'épaule (1717), le boulier compte un élève de trop (1718).
// C'est la Lune ! Elle se penchait pour lire, et la mer montait avec elle. On lui apprend sa première lettre (1719), et ce n'est pas Arpège qui lève la main (1720).
// Silhouettes = images : la cloche de l'appel (1701) et tout ce qui est cité ci-dessus, jamais deux fois la même. Abeilles = lucioles, chocolat = la vase, flacons = la peinture, train = la pirogue.
// Caisses : la marelle (1708), l'équerre (1711), les petits lits (1714), le boulier (1718). Géant : le nez du portrait (1710), un seul.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['bubbles', 'chests'],
  couleurs: { cadre: '#d5f2dc', ombre: '#0d4a3a', panneau: '#48a882', ciel: '#fff4e2', ciel2: '#cdeedd', sol: '#5f9d86', contour: '#1b7158', carte: ['#ffdca8', '#3f9d7c'] },
  // la tête de Filoména : un tamarin roux, deux oreilles, une face sombre et deux immenses moustaches blanches qui tombent
  embleme: '<circle cx="19" cy="34" r="12" fill="#e2762a" INK/><circle cx="81" cy="34" r="12" fill="#e2762a" INK/><path d="M50 6C76 6 84 26 80 46 77 68 64 82 50 82 36 82 23 68 20 46 16 26 24 6 50 6Z" fill="#e2762a" INK/><path d="M50 28C62 18 74 28 70 42 67 56 60 62 50 62 40 62 33 56 30 42 26 28 38 18 50 28Z" fill="#4a2333"/><circle cx="40" cy="38" r="7" fill="#fff"/><circle cx="60" cy="38" r="7" fill="#fff"/><circle cx="41" cy="39" r="3.5" fill="#22101c"/><circle cx="59" cy="39" r="3.5" fill="#22101c"/><path d="M50 54C34 48 14 56 6 94 20 80 40 78 50 62 60 78 80 80 94 94 86 56 66 48 50 54Z" fill="#fffdf2" INK/><ellipse cx="50" cy="54" rx="7" ry="5" fill="#22101c"/>',
};
export default [
  // --- Le matin : premier jour de classe ---
  { nom: 'Qui n\'est pas là lève la main', idee: 'La cloche sonne l\'appel : ouvre ses deux coffres avec leurs couleurs, rattrape les réponses qui montent en bulles, et fais briller le sommet et le battant.', couleurs: 5, coups: 18, coffres: [[1, 3, [0, 2, 3]], [6, 3, [1, 2, 4]]], buts: { bubbles: true, chests: true, jelly: true },
    en: 'If You\'re Away, Raise Your Hand', conte: ['La maîtresse n\'a plus de voix. La remplaçante, Filoména, est haute comme un crayon.', 'The teacher has lost her voice. The substitute, Filoména, is as tall as a pencil.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      'UUU___UUU',
      'UUU___UUU',
      '   ___   ',
      '   UUU   '],
    fond: ['...JJJ...', '..JJJJJ..', '.JJJJJJJ.', N, N, N, N, N, N, '...JJJ...', '...JJJ...'] },

  { nom: 'Arpège lève toujours la pince', idee: 'La grande pince change d\'avis à chaque coup : choisis le bon moment pour ses couleurs, et défais les liens du poignet.', couleurs: 5, coups: 23, buts: { cages: true, jelly: true },
    en: 'Arpège Always Raises a Claw', conte: ['« Moi ! Moi ! » Arpège le crabe lève la pince. Il n\'a jamais la réponse.', '"Me! Me!" Arpège the crab raises his claw. He never has the answer.'],
    plan: [
      '____   __',
      '____   __',
      '____  ___',
      '____  ___',
      '_____ ___',
      _, _,
      ' ________',
      ' _______ ',
      '  _____  ',
      '  _____  '],
    sur: [N, N, 'mmm......', 'mmm......', 'mmm......', N, '..KKKKK..', '..KKKKK..', '..KKKKK..', N, N],
    fond: [N, N, N, N, N, N, N, N, '.JJJJJJJ.', '..JJJJJ..', '..JJJJJ..'] },

  { nom: 'Les lucioles bavardent', idee: 'La lanterne est pleine de lucioles, et deux mèches brûlent dans son pied : éteins-les vite, les bavardes ne tiennent pas en place.', couleurs: 5, coups: 17, meche: 12, buts: { flies: true, timers: true, jelly: true },
    en: 'Chatty Fireflies', conte: ['Une luciole qui chuchote, ça clignote. Quinze lucioles, on voit tout de très loin.', 'When a firefly whispers, it blinks. Fifteen of them can be seen from miles away.'],
    plan: [
      '  _____  ',
      '  _   _  ',
      ' _______ ',
      _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _],
    sur: [N, N, N, N, '..bbbbb..', '..bbbbb..', '..bbbbb..', N, N, 'tt.....tt', 'tt.....tt'],
    fond: ['..JJJJJ..', '..J...J..', N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'] },

  { nom: 'Les cartables prennent le large', idee: 'Deux courants contraires, et les cartables en fer échoués à droite : fabrique tes bonbons spéciaux en haut, le courant te les apporte ; la mousse se frotte entre les deux.', couleurs: 5, coups: 16, tapis: [[3, 1], [6, -1]], buts: { tins: true, jelly: true },
    en: 'The Schoolbags Set Sail', conte: ['Le cartable d\'Arpège part à droite, celui des lucioles à gauche. Les devoirs, au fond.', 'Arpège\'s bag drifts right, the fireflies\' drifts left. The homework sinks.'],
    plan: [
      '_______  ',
      '_______  ',
      '_______  ',
      _, _, _, _,
      '  _______',
      '  ___IIII',
      '  ___IIII',
      '  ___IIII'],
    fond: ['JJJJJJJ..', 'JJJJJJJ..', 'JJJ......', N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, '..JJJ....', '..JJJ....', '..JJJ....', '..JJJ....'] },

  { nom: 'La plume plonge, la poule aussi', idee: 'La plume est trempée d\'encre : fais-la couler jusqu\'au fond de l\'encrier, en faisant pondre la poule au passage.', couleurs: 5, coups: 25, poules: [[4, 6]], buts: { jam: 68, golden: 9 },
    en: 'The Quill Dips, So Does the Hen', conte: ['Leçon d\'écriture. La poule réclame sa plume. L\'encrier réclame la poule.', 'Writing lesson. The hen wants her quill back. The inkwell wants the hen.'],
    plan: [
      '      ___',
      '     ____',
      '    ____ ',
      '   ____  ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ '],
    fond: ['......ccc', '.....cccc', '....cccc.', '...cccc..', N, N, N, N, N, N, N] },

  { nom: 'Cache-cache entre les racines', idee: 'La marée monte et tout flotte vers le haut ! Les noix sont sous la brume du feuillage : prépare tes coups en bas, entre les racines.', couleurs: 5, coups: 28, envers: true, buts: { nuts: true, jelly: true },
    en: 'Hide-and-Seek Among the Roots', conte: ['Tiens, la marée monte déjà ? Ce n\'est pas l\'heure. Les noix flottent au plafond.', 'The tide is rising already? It is not time yet. Walnuts bob against the ceiling.'],
    plan: [
      '__NNNNN__',
      '__NNNNN__',
      _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__  _  __',
      '__  _  __',
      '_   _   _'],
    fond: [N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N],
    brume: { compte: [[3, 15]], zone: ['..11111..', '..11111..', '..11111..', N, N, N, N, N, N, N, N] } },

  // 7. DIFFICILE
  { nom: 'La pirogue s\'est envasée', idee: 'La coque est prise dans la vase : joue contre la pirogue pour qu\'elle avance, sans laisser la vase remonter jusqu\'au pont.', couleurs: 5, coups: 21, rails: [[[0, 5], [0, 6], [8, 6], [8, 5]]], buts: { rails: true, choco: true, jelly: true },
    en: 'The Canoe Is Stuck in the Mud', conte: ['La mer est repartie d\'un coup, et l\'école est posée dans la vase. Tous à la pagaie !', 'The sea left all at once, and the school sits in the mud. Paddles, everyone!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      'XXXX_XXXX',
      ' XXXXXXX ',
      '  XXXXX  '],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..'] },

  // 8. REPOS
  { nom: 'Un, deux, trois, ciel !', idee: 'Une pause à cloche-pied : les deux clés sont dans les coins de la terre, la case du milieu s\'ouvrira pour monter au ciel.', couleurs: 5, coups: 22, buts: { keys: true, crates: true, jelly: true },
    en: 'One, Two, Three, Sky!', conte: ['La récré ! Arpège joue à la marelle de côté : il arrive au ciel par la fenêtre.', 'Break time! Arpège plays hopscotch sideways: he reaches the sky through the window.'],
    plan: [
      '  _____  ',
      '  _____  ',
      _, _, _,
      '  _GGG_  ',
      '  _GGG_  ',
      _,
      '22_____22',
      '22_____22',
      'K22___22K'],
    fond: ['..JJJJJ..', '..JJJJJ..', N, N, N, '...JJJ...', '...JJJ...', N, N, N, N] },

  { nom: 'Où est-ce qu\'on est, au juste ?', idee: 'Trois îles sont cachées sous la mousse du globe : trouve-les, et guette les hérissons qui dorment dans son pied.', couleurs: 5, coups: 24, tresors: [[1, 3, 3, 2], [5, 3, 3, 2], [3, 6, 3, 2]], buts: { treasures: true, hedgehogs: true, jelly: true },
    en: 'Where Are We, Exactly?', conte: ['Sur le globe, la mangrove est un point vert. Ah non, c\'est une miette. Elle a bougé.', 'On the globe, the mangrove is a green dot. No, wait, that is a crumb. It moved.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   hHh   ',
      '  hHhHh  ',
      ' HhHhHhH '],
    fond: [N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', N, '...JJJ...', '...JJJ...', '...JJJ...', '..JJJJJ..', '.JJJJJJJ.'] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le portrait de la maîtresse', idee: 'Les moustaches débordent de peinture, rouge d\'un côté, bleue de l\'autre : chatouille le gros nez, il éternue des bonbons spéciaux.', couleurs: 5, coups: 21, geants: [[3, 5, 3, 2, 8, 'cadeau']], buts: { vases: true, giants: true, jelly: true },
    en: 'The Teacher\'s Portrait', conte: ['Toute la classe dessine Filoména. Il a fallu ajouter deux feuilles pour les moustaches.', 'The whole class draws Filoména. The moustache needed two extra sheets of paper.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _ ___ _ ',
      _, _, _,
      'aaa___eee',
      'aaa___eee',
      'aa  _  ee',
      'aa     ee'],
    fond: [N, '..JJJJJ..', '.JJJJJJJ.', '.J.JJJ.J.', N, N, N, N, N, N, N] },

  // --- L'après-midi : la marée n'a plus d'heure ---
  { nom: 'L\'équerre a perdu un angle', idee: 'Un carré de bois marque l\'angle droit : casse-le pour ouvrir la gauche, puis allume les lampions jusqu\'au bout de la pointe.', couleurs: 5, coups: 25, buts: { lamps: true, crates: true },
    en: 'The Set Square Lost a Corner', conte: ['Trois angles, dit la leçon. On en compte deux. Arpège est assis sur le troisième.', 'Three corners, says the lesson. We count two. Arpège is sitting on the third.'],
    plan: [
      '___      ',
      '___      ',
      '____     ',
      '_____    ',
      '______   ',
      '_______  ',
      '___ ____ ',
      '___  ____',
      '222___LLL',
      '222___LLL',
      '222__LLLL'] },

  { nom: 'Dessine-moi un poisson', idee: 'Le poisson a avalé deux coffres et des bulles : ouvre le ventre avec les bonnes couleurs, puis polis la tête et la queue.', couleurs: 5, coups: 22, coffres: [[2, 6, [0, 1, 3]], [5, 3, [0, 2, 4]]], buts: { bubbles: true, chests: true, jelly: true },
    en: 'Draw Me a Fish', conte: ['Le poisson pose pour la classe. Il retient ses bulles : il veut avoir l\'air sérieux.', 'The fish poses for the class. He holds in his bubbles: he wants to look serious.'],
    plan: [
      '  ____   ',
      ' ______ _',
      _,
      '_ _______',
      _, _, _, _,
      ' ______ _',
      ' UUUUU __',
      '  UUUU  _'],
    fond: [N, '........J', 'JJ.....JJ', 'J......JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', '........J', '.......JJ', '........J'] },

  // 13. DIFFICILE
  { nom: 'Ballon prisonnier', idee: 'Les prisonniers attendent dans les deux camps : gonfle les ballons du fond, un seul souffle bien placé en délivre toute une rangée.', couleurs: 5, coups: 19, buts: { balloons: true, cages: true },
    en: 'Dodgeball Prisoners', conte: ['Lucioles contre crabe. Arpège attrape tout, il ne peut plus rien relancer.', 'Fireflies versus crab. Arpège catches everything and cannot throw any of it back.'],
    plan: [
      ' _______ ',
      _, _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _,
      '_OOO_OOO_',
      _,
      ' _______ '],
    sur: [N, N, 'KKKKKKKKK', 'KKKKKKKKK', N, '..KKKKK..', '.KKKKKKK.', 'KKKKKKKKK', N, 'KKK...KKK', '.KK...KK.'] },

  // 14. REPOS
  { nom: 'La sieste sous la moustiquaire', idee: 'Une pause à l\'ombre : les lucioles clignotent sous la toile, borde les petits lits de bois et elles finiront par s\'endormir.', couleurs: 5, coups: 22, buts: { flies: true, crates: true },
    en: 'Nap Time Under the Net', conte: ['« Fermez les yeux… et le reste aussi. » Une luciole, ça ronfle en lumière.', '"Close your eyes… and your lights too." A firefly snores in bright flashes.'],
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      '222___222',
      '333___333'],
    sur: [N, N, N, N, '..bbbbb..', '..bbbbb..', '..bbbbb..', N, N, N, N] },

  { nom: 'Une mangue chacun', idee: 'Les fruits doivent traverser le manguier jusqu\'à l\'herbe : garde des bonbons spéciaux pour les gamelles en fer au pied du tronc.', couleurs: 5, coups: 21, cerises: 4, buts: { cherries: 4, tins: true, jelly: true },
    en: 'One Mango Each', conte: ['Une mangue par élève, le compte est bon. Alors pourquoi en manque-t-il une ?', 'One mango per pupil, all counted. So why is there one missing?'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '  _____  ',
      '  _____  ',
      ' _______ ',
      'II_____II',
      'II_____II'],
    fond: [N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..jjjjj..', N, N] },

  { nom: 'Un lamantin passe dans la classe', idee: 'Il a le ventre plein de vase : attaque par le dos, creuse vers les nageoires, et frotte tout ce que la vase a sali.', couleurs: 5, coups: 20, buts: { choco: true, jelly: true },
    en: 'A Manatee Swims Through Class', conte: ['L\'eau est si haute qu\'un lamantin traverse l\'école. Il s\'excuse, il s\'essuie les pieds.', 'The water is so high a manatee swims through. He says sorry and wipes his feet.'],
    plan: [
      '  ____  _',
      ' ______ _',
      _,
      '_ _______',
      _, _,
      'XXXXX____',
      'XXXXXXX__',
      ' XXXXXXX_',
      '  XXXXXX ',
      ' XX  XX  '],
    fond: [N, N, N, N, N, N, 'JJJJJ....', 'JJJJJJJ..', '.JJJJJJJ.', '..JJJJJJ.', N] },

  // 17. SUPER DIFFICILE
  { nom: 'Quelqu\'un lit par-dessus l\'épaule', idee: 'Le milieu du livre est dans la brume : lève-la avec du jaune pour atteindre les noix, tout en étalant l\'encre jusqu\'aux quatre coins.', couleurs: 5, coups: 28, poules: [[1, 3]], buts: { jam: 74, golden: 9, nuts: true },
    en: 'Someone Is Reading Over Our Shoulders', conte: ['Une grande lueur se penche sur la page. Et la mer monte, monte. Qui est là ?', 'A big glow leans over the page. And the sea rises and rises. Who is there?'],
    plan: [
      ' ___ ___ ',
      '____ ____',
      '____ ____',
      _, _, _,
      '__NNNNN__',
      '__NNNNN__',
      '____ ____',
      '____ ____',
      ' ___ ___ '],
    fond: [N, '......cc.', '......cc.', N, N, N, N, N, N, N, N],
    brume: { compte: [[2, 20]], zone: [N, N, N, N, N, '..11111..', '..11111..', '..11111..', N, N, N] } },

  // --- Le soir : une élève de trop ---
  // 18. REPOS
  { nom: 'Le boulier en compte un de trop', idee: 'Une pause en trois tringles : fais descendre les perles d\'œuf d\'un étage à l\'autre, et débloque le coin du bas.', couleurs: 5, coups: 26, buts: { eggs: true, crates: true },
    en: 'The Abacus Counts One Extra', conte: ['Filoména recompte ses élèves. Il y en a toujours un de trop, et il brille.', 'Filoména counts her pupils again. There is always one extra, and it glows.'],
    plan: [
      _, _,
      '__     __',
      _, _,
      '__     __',
      'FFFF_____',
      'FFFF_____',
      '__     __',
      '111_FFFFF',
      '222_FFFFF'] },

  { nom: 'L comme Lune', idee: 'La première lettre est une chambre fermée : réveille les hérissons pour dégager les clés, une dans chaque bout du L.', couleurs: 5, coups: 22, buts: { keys: true, hedgehogs: true, jelly: true },
    en: 'L Is for Luna', conte: ['La Lune ! Elle se penchait pour apprendre à lire, et la mer la suivait partout.', 'The Moon! She was leaning in to learn to read, and the sea followed her around.'],
    plan: [
      '_____    ',
      '_____    ',
      '_____    ',
      '_____    ',
      '_____    ',
      _, _, _,
      'hHhH_GGG_',
      'HhHh_GGG_',
      'KhHh_GGGK'],
    fond: ['JJJJJ....', 'JJJJJ....', N, N, N, N, N, N, '.....JJJ.', '.....JJJ.', '.....JJJ.'] },

  // 20. GARDIENNE
  { nom: 'La Lune lève la main', idee: 'Ses joues sont pleines de peinture et son sourire s\'allume lampion par lampion : souffle-lui le mot à coups de bonbons spéciaux.', couleurs: 5, coups: 21, buts: { boss: 20, vases: true, lamps: true },
    en: 'The Moon Raises Her Hand', conte: ['Elle lit son nom tout haut, toute seule ! Puis elle remonte, et la mer redescend.', 'She reads her name out loud, all by herself! Then up she goes, and down goes the sea.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '__ ___ __',
      '__ ___ __',
      _, _,
      'aaa___eee',
      'aaa___eee',
      ' LL___LL ',
      '  LLLLL  ',
      '   ___   '] },
];
