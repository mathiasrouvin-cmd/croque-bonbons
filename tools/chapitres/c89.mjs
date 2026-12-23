// Chapitre 89 « Cap Pamplemousse » (1761 à 1780) : y a-t-il quelqu'un au bout du monde ?
// Au pied du vieux cap, Perrine la cartographe repêche une bouteille (1). Dedans, une écriture d'enfant : « Y a-t-il quelqu'un au bout du monde ? Répondez-moi. »
// Justement, il reste un blanc au bord de sa carte. Elle embarque sur Le Grand Zeste, le plus gros paquebot du port (2 à 4), avec Allô, l'opérateur radio, qui capte tout de travers (5).
// À chaque escale, la même réponse : « Le bout du monde ? Ah non, c'est plus loin, là-bas ! » Au marché flottant (6), après le détroit (7), chez les dauphins (8), d'un fuseau à l'autre (9).
// La carte se remplit (10), l'exercice de chaloupes dérape (11), la purée de pois tombe (12), le courrier se perd dans les conteneurs (13), la boussole aussi (15), on passe d'hier à demain (16), puis c'est la grande houle (17).
// L'eau se calme (18). Perrine roule sa carte pour la ranger… et les deux bords se touchent (19) : le bout du monde, c'est le cap d'où elle est partie !
// Et l'écriture d'enfant, c'était la sienne, à six ans : la bouteille a fait le tour, elle aussi. Au pied du Vieux Cap, elle peut enfin répondre : « Oui. Il y a moi. » (20)
// Trésors = les bouteilles et les morceaux de carte ; pétards = sirènes, fusées, réveils et tout ce qui siffle à bord.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- L'appareillage ---
  { nom: 'Toc, toc, toc contre la jetée', idee: 'Trois bouteilles dansent au pied du cap, et l\'une d\'elles contient une question. Le verre est plus épais au ventre qu\'au goulot : débouche-les une par une.', couleurs: 5, coups: 16, buts: { treasures: true },
    plan: [
      V,
      '__  _  __',
      '___ _ ___',
      _, _, _, _, _, _, _,
      ' _______ '],
    fond: [N, N, '.j.....j.', '.j.....j.', 'JJJ.j.JJJ', 'JJJ.j.JJJ', 'JJJJJJJJJ', '...JJJ...', '...JJJ...', N, N],
    tresors: [[0, 4, 3, 3], [6, 4, 3, 3], [3, 6, 3, 3]] },

  { nom: 'Le Grand Zeste a trois cheminées', idee: 'Tuuut ! Tout l\'équipage a tiré sur la sirène en même temps : éteins les cheminées avant qu\'elles ne sautent, et mets du bleu sous la coque pour partir.', couleurs: 5, coups: 18, meche: 8, buts: { timers: true, collect: { 4: 78 } },
    plan: [
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _, _,
      _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, 't..t.t..t', N, N, 't..t.t..t', N, N, N, '..t...t..', N] },

  { nom: 'Quatre hublots sur la mer', idee: 'La cabine de Perrine a quatre hublots tout embués, et une bouteille flotte derrière chacun. Passe par le couloir du milieu, ou force les montants dorés pour élargir la vue ?', couleurs: 5, coups: 23, buts: { treasures: true, crates: true },
    plan: [
      _, _, _, _,
      _,
      '3__3_3__3',
      '3__3_3__3',
      '3__3_3__3',
      '3__3_3__3',
      '3__3_3__3',
      '3__3_3__3'],
    fond: [N, N, N, N, N, '.JJ...JJ.', '.JJ...JJ.', N, N, '.JJ...JJ.', '.JJ...JJ.'],
    tresors: [[1, 5, 2, 2], [6, 5, 2, 2], [1, 9, 2, 2], [6, 9, 2, 2]] },

  { nom: 'La piscine penche à bâbord', idee: 'Le bateau tangue et la grenadine du bassin glisse d\'un bord à l\'autre : profite de la vague pour l\'étaler partout, et ouvre les cabines de bain pour mouiller les coins.', couleurs: 5, coups: 21, buts: { jam: 78, crates: true },
    plan: [
      '_ _____ _',
      _, _, _, _, _,
      '222___222',
      '222___222',
      '333___333',
      '333___333',
      ' _______ '],
    fond: [N, N, N, N, N, N, N, N, N, '...ccc...', N],
    tapis: [[4, -1]] },

  { nom: 'Allô, allô ? Ici le bout du monde', idee: 'Le gros poste de radio crachote dans la cabine d\'Allô : baisse les quatre boutons qui sifflent, puis démêle les parasites du haut-parleur pour entendre la suite.', couleurs: 5, coups: 23, meche: 11, buts: { timers: true, cages: true },
    plan: [
      '    _    ',
      '    _    ',
      '  _____  ',
      _, _, _, _, _, _, _, _],
    sur: [N, N, N, N, N, 't.......t', '..KKKKK..', '..KKKKK..', 't.KKKKK.t', '..KKKKK..', '..kkkkk..'] },

  // --- « C'est plus loin, là-bas ! » ---
  { nom: 'Trois barques au marché flottant', idee: 'Première escale : « Le bout du monde ? Plus loin ! » Chaque marchande ne vend qu\'une couleur et cache un bout de carte sous son étal : laquelle vas-tu servir d\'abord ?', couleurs: 5, coups: 21, buts: { vases: true, treasures: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _,
      'aa_____dd',
      'aaacccddd',
      'aaacccddd'],
    fond: [N, N, N, N, N, N, N, N, N, 'JJJjjjJJJ', 'JJJjjjJJJ'],
    tresors: [[0, 9, 3, 2], [3, 9, 3, 2], [6, 9, 3, 2]] },

  // 7. DIFFICILE
  { nom: 'Rentrez le ventre, on passe', idee: 'Entre les deux falaises, il y a tout juste la place du paquebot. Racle la pierre pour élargir le détroit, ou file tout droit vers les bouteilles du sud ?', couleurs: 5, coups: 24, buts: { treasures: true, crates: true },
    plan: [
      _, _, _, _, _, _, _, _,
      '222___222',
      '222___222',
      '222___222'],
    fond: [N, N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'],
    geants: [[0, 3, 3, 4, 15], [6, 3, 3, 4, 15]],
    tresors: [[0, 8, 3, 1], [0, 9, 2, 2], [6, 8, 3, 1], [7, 9, 2, 2]] },

  // 8. REPOS
  { nom: 'Les dauphins font la révérence', idee: 'Ils sautent deux par deux devant l\'étrave, juste pour dire bonjour. Du bleu pour les vagues, du rose pour les ventres, et on applaudit.', couleurs: 5, coups: 21, buts: { collect: { 1: 63, 4: 63 } },
    plan: [
      '  __ __  ',
      ' ___ ___ ',
      '____ ____',
      '____ ____',
      '__  _  __',
      '_  ___  _',
      _, _, _, _,
      '__ ___ __'] },

  { nom: 'Quelle heure est-il chez vous ?', idee: 'Un fuseau horaire, une heure de moins, et les réveils des cabines s\'affolent en escalier : couche-les de l\'ouest vers l\'est, les marches dorées s\'ouvriront avec eux.', couleurs: 5, coups: 23, meche: 12, buts: { timers: true, crates: true },
    plan: [
      _, _, _, _, _, 
      _,
      '_______22',
      '_____2222',
      '_____2233',
      '___223333',
      '___223333'],
    sur: [N, N, N, '.......t.', '........t', '.....t...', '...t..t..', '....t....', '.t.......', '..t......', N] },

  // 10. LE GRAND TABLEAU
  { nom: 'La mappemonde de Perrine', idee: 'Un globe sur son pied doré, qui tourne d\'un cran à chaque coup le long de l\'équateur ! Un bout de carte dort sous chaque continent, le dernier sous le pied, et des signaux clignotent aux pôles et sur les côtes : par quel océan commences-tu ?', couleurs: 5, coups: 22, meche: 10, buts: { treasures: true, timers: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   333   ',
      ' 3333333 '],
    sur: [N, '....t....', N, 't.......t', N, 't.......t', N, '....t....', N, N, N],
    fond: [N, '.JJ..JJ..', 'JJJ..JJJJ', '.JJ..JJJJ', N, '.JJ..JJ..', '.JJ..JJJ.', '.J....JJ.', N, '...JJJ...', '...JJJ...'],
    tresors: [[1, 1, 2, 3], [5, 2, 4, 2], [1, 5, 2, 2], [6, 6, 2, 2], [3, 9, 3, 2]],
    tapis: [[4, 1]] },

  { nom: 'Tout le monde en chaloupe !', idee: 'Pas de panique, ce n\'est qu\'un exercice : trois passagères en gilet rouge doivent descendre à l\'eau. La passerelle du milieu est libre, mais les chaloupes, il faut les décrocher.', couleurs: 5, coups: 22, cerises: 3, buts: { cherries: 3, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _,
      '222___222',
      '222___222',
      '222___222',
      ' 2  _  2 '] },

  { nom: 'De la purée de pois, droit devant', idee: 'C\'est comme ça qu\'on appelle le gros brouillard, et celui-ci est vraiment vert ! Seul le vert le dissipe, alors réserve les autres couleurs aux cornes de brume.', couleurs: 5, coups: 19, meche: 9, buts: { vases: true, timers: true },
    plan: [
      '    _    ',
      '  _____  ',
      _, _, _, _, _, _,
      'ddddddddd',
      'ddddddddd',
      'ddddddddd'],
    sur: [N, N, '.t.....t.', N, '...t.t...', N, 't.......t', N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'La réponse est dans un conteneur', idee: 'Au port de commerce, le courrier de Perrine est tout en bas de trois piles, et la grue est en pause. Une pile à la fois, ou les deux allées qui en touchent deux ?', couleurs: 5, coups: 25, buts: { treasures: true, crates: true },
    plan: [
      _, _, _, _,
      '_________',
      _,
      _,
      '22_222_22',
      '22_222_22',
      '22_222_22',
      '33_333_33'],
    fond: [N, N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ'],
    tresors: [[0, 8, 2, 3], [3, 8, 3, 3], [7, 8, 2, 3]] },

  // 14. REPOS
  { nom: 'Bons baisers du grand bleu', idee: 'Une carte postale du milieu de l\'océan : rien à voir, que de l\'eau, et c\'est très beau. Des carrés de quatre pour les hélices, et du jaune pour le timbre.', couleurs: 5, coups: 20, buts: { special: { f: 9 }, collect: { 2: 50 } },
    plan: [
      V,
      '_____ ___',
      '_____ ___',
      '_____ ___',
      '_____    ',
      _, _, _, _, _,
      V] },

  // --- De l'autre côté ---
  { nom: 'La boussole a perdu le nord', idee: 'L\'aiguille tourne comme une toupie, et tout tombe vers le haut ! Une bouteille à chaque point cardinal : cale le gros cadran d\'abord, ou contourne-le ?', couleurs: 5, coups: 22, envers: true, buts: { giants: true, treasures: true },
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      '   ___   ',
      '   ___   '],
    fond: ['...JJJ...', '...JJJ...', N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N, '...JJJ...', '...JJJ...'],
    geants: [[3, 4, 3, 3, 15]],
    tresors: [[3, 0, 3, 2], [0, 4, 2, 3], [7, 4, 2, 3], [3, 9, 3, 2]] },

  { nom: 'Hier à gauche, demain à droite', idee: 'La ligne de changement de date coupe le pont en deux ! Hier est rangé dans des malles, demain est encore dans l\'œuf : les coquilles offrent des surprises, garde-les pour hier.', couleurs: 5, coups: 24, meche: 12, buts: { eggs: true, crates: true, timers: true },
    plan: [
      _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '3333 FFFF',
      '3333 FFFF',
      '3333 FFFF'],
    sur: [N, N, N, '.t.....t.', N, '..t...t..', N, N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Ça roule, ça tangue, ça valse', idee: 'La grande houle ! Deux ponts glissent en sens contraires, les fusées roulent avec eux, et une vague dorée se dresse à droite, trois bouteilles dans l\'écume : les fusées d\'abord, puis la vague par son creux.', couleurs: 5, coups: 22, meche: 11, buts: { timers: true, treasures: true, crates: true },
    plan: [
      _, _, _, _, _, _,
      '_______33',
      '______333',
      '3____3333',
      '33__33333',
      '333333333'],
    sur: [N, N, 't...t...t', N, N, '.t....t..', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, '.......JJ', '.......JJ', 'JJ..JJ...', 'JJ..JJ...'],
    tresors: [[7, 7, 2, 2], [0, 9, 2, 2], [4, 9, 2, 2]],
    tapis: [[2, 1], [5, -1]] },

  // 18. REPOS
  { nom: 'Plus un pli sur l\'eau', idee: 'Ce matin, la mer est un miroir et le soleil y a posé son chemin. Suis-le, de l\'horizon jusqu\'au bateau.', couleurs: 5, coups: 16, buts: { jelly: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _],
    fond: [N, N, '...JJJ...', '...JJJ...', 'JJJJJJJJJ', '...JJJ...', '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', '.JJJJJJJ.', '.jjjjjjj.'] },

  { nom: 'Les deux bords se touchent', idee: 'Perrine roule sa carte pour la ranger… et le bord gauche rejoint le bord droit ! Pousse les deux rouleaux, ouvre les deux marges dorées : le bout du monde, c\'est là d\'où l\'on est parti.', couleurs: 5, coups: 24, buts: { giants: true, treasures: true },
    plan: [
      _, _, _, _, _, _, _,
      '33_____33',
      '33_____33',
      '33_____33',
      '33_____33'],
    fond: [N, N, N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ'],
    geants: [[0, 1, 2, 4, 15], [7, 1, 2, 4, 15]],
    tresors: [[0, 7, 2, 4], [7, 7, 2, 4]],
    tapis: [[6, 1]] },

  // 20. GARDIEN
  { nom: 'Le Vieux Cap attendait la réponse', idee: 'La bouteille avait fait le tour, elle aussi, et l\'écriture d\'enfant, c\'était celle de Perrine ! Réveille le cap à coups de bonbons spéciaux, retrouve le papier et l\'encre au pied de sa falaise, et écris : « Oui. Il y a moi. »', couleurs: 5, coups: 23, buts: { boss: 21, treasures: true },
    plan: [
      '____     ',
      '_____    ',
      '_____    ',
      '______   ',
      '_____    ',
      '______   ',
      '_______  ',
      _, _,
      '___22_222',
      '___22_222'],
    fond: ['JJ.......', 'JJ.......', 'JJ.......', N, N, N, N, N, N, '...JJ.JJJ', '...JJ.JJJ'],
    tresors: [[0, 0, 2, 3], [3, 9, 2, 2], [6, 9, 3, 2]] },
];
