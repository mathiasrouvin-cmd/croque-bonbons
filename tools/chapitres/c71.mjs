// Chapitre 71 « Galerie Florentin » (1401 à 1420) : la poule qui ne tenait pas la pose.
// Ce soir à six heures, vernissage ! Maître Florentin a promis vingt tableaux. Il en a peint dix-neuf ; le vingtième est une toile immense, et toute blanche.
// Pour l'aider, Ombeline la restauratrice lui amène un modèle : Gribouille, une poule. Elle pose trois minutes, marche dans la palette… et file dans la galerie.
// On la suit à la trace, une journée de musée qui dérape : l'atelier (1-3), le tableau à l'envers (4), la cruche (5), la tache pliée (6), la statue (7),
// la chaise de Baptistin le gardien (8), le pot de noir (9), le grand portrait (10), l'accrochage au niveau à bulle (11), l'alarme (12), la fresque (13),
// le rouleau (14), le vieux vernis (15), les photographes (16), la pièce montée (17), l'autoportrait (18), le ruban (19). Reste la toile blanche (20) : personne
// n'osait y poser la première tache. Gribouille n'a pas hésité, elle l'a traversée les pattes pleines de couleur. C'est le plus beau tableau de l'exposition.
// Silhouettes = images : chevalet, palette et son trou, patte de poule, cadre pendu à l'envers, cruche et son anse, papillon d'encre, buste, chaise, coulures,
// dame au chapeau, cadre de travers, cadenas, échafaudage, rouleau, tube de peinture, appareil photo, pièce montée, béret et moustache, ciseaux, poule de profil.
// Brume = la toile blanche (1, 20) et la voilette (10) ; chocolat = la peinture noire ; confiture = la couleur fraîche ; boîtes en fer = les pots ; hérissons = les brosses.
// Caisses : les pieds de la chaise (8) et la barbiche (18). Géants : la palette en vadrouille (9) et le pivot des ciseaux (19).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['fogs', 'choco'],
  couleurs: { cadre: '#ffdcd2', ombre: '#8a2b40', panneau: '#dd7f86', ciel: '#fdf3ea', ciel2: '#f3d3cf', sol: '#c99a72', contour: '#a63f52', carte: ['#f4b9ae', '#d07a86'] },
  // une palette de peintre : le bois clair, le trou du pouce, quatre noisettes de couleur, un pinceau en travers
  embleme: '<path d="M46 16C76 10 96 30 95 54 94 72 80 76 70 72 60 68 54 76 58 86 60 95 44 96 32 90 14 82 4 66 6 48 8 30 24 20 46 16Z" fill="#f2c27a" INK/><circle cx="74" cy="56" r="8" fill="#6b1f33" INK/><circle cx="27" cy="48" r="10" fill="#2a9d9a"/><circle cx="48" cy="32" r="10" fill="#fff6e2"/><circle cx="32" cy="72" r="10" fill="#7a3fb0"/><circle cx="73" cy="33" r="9" fill="#ff7a1f"/>',
};
export default [
  // --- L'atelier ---
  { nom: 'Trois minutes sans bouger', idee: 'La toile du chevalet est toute blanche : cueille du jaune pour la dévoiler, puis efface le gros pâté noir avant qu\'il ne s\'étale.', couleurs: 5, coups: 22, buts: { choco: true, special: { r: 5 } },
    en: 'Three Minutes Without Moving', conte: ['Gribouille la poule doit poser trois minutes. Elle a tenu jusqu\'à deux.', 'Gribouille the hen must pose for three minutes. She made it to two.'],
    plan: [
      '    _    ',
      ' _______ ',
      _, _, _,
      '__XXXXX__',
      '__XXXXX__',
      '__XXXXX__',
      _,
      '__  _  __',
      '__  _  __'],
    brume: { compte: [[2, 20]], zone: [N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N] } },

  { nom: 'Les pattes dans la palette', idee: 'Deux boîtes à couleurs, chacune ses cadenas : ouvre-les pour gagner de quoi crever les bulles qui remontent, et essuie les taches.', couleurs: 5, coups: 19, coffres: [[1, 3, [0, 2, 3]], [6, 3, [1, 3, 4]]], buts: { chests: true, bubbles: true, jelly: true },
    en: 'Feet in the Palette', conte: ['Plaf ! Un pas dans le bleu, un pas dans le jaune. Gribouille repart en couleurs.', 'Splat! One step in the blue, one in the yellow. Gribouille leaves in colour.'],
    plan: [
      '   ____  ',
      ' ______  ',
      '________ ',
      _, _, _,
      '____  ___',
      '____  ___',
      '_UUUUU__ ',
      ' UUUUUU  ',
      '  UUUU   '],
    fond: ['...JJJJ..', '...JJJJ..', N, N, N, N, '......JJJ', '......JJJ', '.JJJJJ...', '.JJJJJJ..', '..JJJJ...'] },

  { nom: 'Suivez la patte', idee: 'La couleur part du milieu de l\'empreinte et doit gagner chaque doigt ; les deux clés ouvrent le talon.', couleurs: 5, coups: 26, buts: { jam: 50, keys: true, jelly: true },
    en: 'Follow That Foot', conte: ['Trois doigts devant, un derrière : « C\'est elle ! » dit Ombeline, à quatre pattes.', 'Three toes in front, one behind: "It\'s her!" says Ombeline, on all fours.'],
    plan: [
      '    _    ',
      '_  ___  _',
      '__ ___ __',
      '__ ___ __',
      _,
      'K_______K',
      ' _______ ',
      ' _______ ',
      '  _GGG_  ',
      '   GGG   ',
      '   GGG   '],
    fond: [N, N, 'JJ.....JJ', 'JJ.....JJ', '...ccc...', '...ccc...', N, N, '...JJJ...', '...JJJ...', '...JJJ...'] },

  // --- Les premières salles ---
  { nom: 'Le tableau pendu par les pieds', idee: 'Tout tombe vers le haut : les brosses qui piquent se serrent au plafond, le vernis attend sur les bords et le long de la ficelle.', couleurs: 5, coups: 22, envers: true, buts: { hedgehogs: true, jelly: true },
    en: 'The Picture Hung by Its Feet', conte: ['Gribouille l\'a frôlé, il s\'est retourné. Trois visiteurs le trouvent bien mieux.', 'Gribouille brushed past and it flipped. Three visitors like it much better.'],
    plan: [
      '__hHhHh__',
      '__HhHhH__',
      '__hHhHh__',
      _, _, _, _, _,
      ' __   __ ',
      '  __ __  ',
      '   ___   '],
    fond: ['JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N, N, N, N, '.JJ...JJ.', '..JJ.JJ..', '...JJJ...'] },

  { nom: 'La cruche a un nouveau modèle', idee: 'Dénoue les cadres du col avant tout : le rouge et le vert dorment au fond de la cruche, chacun de son côté.', couleurs: 5, coups: 26, buts: { vases: true, cages: true },
    en: 'The Jug Has a New Model', conte: ['Nature morte : une cruche, une poire, une poule. « Morte ? » s\'indigne Gribouille.', 'Still life: a jug, a pear, a hen. "Still?" says Gribouille, who never is.'],
    plan: [
      '______   ',
      ' _____   ',
      ' _______ ',
      ' ____  __',
      '______ __',
      '______ __',
      _,
      'aaa_ddd_ ',
      'aaa_ddd  ',
      'aaa_ddd  ',
      ' aa_dd   '],
    sur: [N, N, N, N, N, 'KKKKKK...', 'KKKKKKK..', N, N, N, N] },

  { nom: 'La tache pliée en deux', idee: 'Gribouille s\'est assise sur l\'aile droite, derrière des ficelles : joue à gauche, le miroir frappe aussi en face.', couleurs: 5, coups: 21, miroir: true, poules: [[6, 6]], buts: { golden: 12, cages: true },
    en: 'The Folded Blot', conte: ['Une tache, on plie, on ouvre : un papillon ! Et une poule, qui dormait dedans.', 'A blot, fold it, open it: a butterfly! And a hen, who was napping inside.'],
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      _, _, _, _, _,
      ' _______ ',
      '____ ____',
      '___   ___'],
    sur: [N, N, N, '.....KKKK', '.....KKKK', '.....KKKK', '.....K..K', '.....K..K', N, N, N] },

  // 7. DIFFICILE
  { nom: 'La statue a le hoquet', idee: 'Les abeilles tournent dans sa tête, les noix sont dans son ventre : casse-les vite, deux coups de suite, pour atteindre les lampes du socle.', couleurs: 5, coups: 24, buts: { flies: true, nuts: true, lamps: true },
    en: 'The Statue Has Hiccups', conte: ['Hic ! Deux mille ans de silence, et voilà qu\'elle a avalé une noix de travers.', 'Hic! Two thousand years of silence, and now a nut has gone down the wrong way.'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      ' _______ ',
      '__NNNNN__',
      '__NNNNN__',
      '__NNNNN__',
      ' LLLLLLL '],
    sur: [N, '.bbbbbbb.', '.bbbbbbb.', N, N, N, N, N, N, N, N] },

  // 8. REPOS
  { nom: 'La chaise à roulettes de Baptistin', idee: 'Une pause : pousse le petit train du dossier jusqu\'au pied, et débarrasse ce que le gardien a rangé sous sa chaise.', couleurs: 5, coups: 25, rails: [[[1, 3], [1, 5], [7, 5], [7, 7]]], buts: { rails: true, crates: true },
    en: 'Baptistin\'s Rolling Chair', conte: ['Le gardien poursuit la poule sans se lever : sa chaise a des roulettes. Et un klaxon.', 'The guard chases the hen without getting up: his chair has wheels. And a horn.'],
    plan: [
      '____     ',
      '____     ',
      '____     ',
      '____     ',
      _, _, _, _,
      '___   ___',
      '111   111',
      '222   222'] },

  { nom: 'Oh, le noir a coulé', idee: 'Les pots de fer sont pris dans la coulure : fabrique des bonbons spéciaux là-haut pendant que la palette se promène, et contiens le noir.', couleurs: 5, coups: 22, geants: [[3, 1, 2, 2, 7, 'marche']], buts: { tins: true, giants: true, choco: true },
    en: 'Oh, the Black Has Dripped', conte: ['La palette s\'est sauvée aussi. Elle dit que ce n\'est pas elle. Elle goutte.', 'The palette has run off too. It swears it is innocent. It is dripping.'],
    plan: [
      _, _, _, _, _, _,
      '__XXXXX__',
      'XX TTTXXX',
      'XX TTT XX',
      ' X TTT XX',
      '   XXX XX'] },

  // 10. LE GRAND TABLEAU
  { nom: 'La Dame au collier de ballons', idee: 'Lève sa voilette pour nettoyer son visage, puis gonfle le collier : ses perles éclatent en chaîne sur la robe.', couleurs: 5, coups: 22, buts: { balloons: true, jelly: true },
    en: 'The Lady with the Balloon Necklace', conte: ['Le plus célèbre portrait de la galerie. Hier encore, il n\'avait pas ri.', 'The most famous portrait in the gallery. Until yesterday, it had never laughed.'],
    plan: [
      '   ___   ',
      '  _____  ',
      _, _,
      '_ _____ _',
      '_ _____ _',
      '   ___   ',
      ' _______ ',
      '__OOOOO__',
      '___OOO___',
      _],
    fond: [N, N, N, N, '..JJJJJ..', '..JJJJJ..', '...JJJ...', N, 'JJ.....JJ', 'JJJ...JJJ', 'JJJJJJJJJ'],
    brume: { compte: [[1, 20]], zone: [N, N, N, '..11111..', '..11111..', '..11111..', '...111...', N, N, N, N] } },

  // --- On accroche ---
  { nom: 'Un peu plus à gauche… non !', idee: 'Le niveau à bulles est au fond : ouvre la barre de ficelles qui retient les bulles, et polis les deux coins qui dépassent.', couleurs: 5, coups: 22, buts: { bubbles: true, jelly: true },
    en: 'A Little to the Left… No!', conte: ['Florentin penche la tête, Ombeline aussi. Du coup, le tableau a l\'air droit.', 'Florentin tilts his head, so does Ombeline. Now the picture looks straight.'],
    plan: [
      '_____    ',
      '_______  ',
      _,
      '___  ____',
      '___   ___',
      '___   ___',
      '____  ___',
      _,
      '_UUUUUUU_',
      '  _UUUU__',
      '    _____'],
    sur: [N, N, N, N, N, N, N, '.KKKKKKK.', N, N, N],
    fond: ['JJJJJ....', 'JJJJJJJ..', N, N, N, N, N, N, N, N, '....jjjjj'] },

  { nom: 'Toutes les alarmes à la fois', idee: 'Fais taire les alarmes de l\'anse d\'abord ; les clés sont en bas, et la serrure cache deux coffres.', couleurs: 5, coups: 20, meche: 13, coffres: [[0, 6, [0, 2, 4]], [7, 6, [1, 2, 3]]], buts: { timers: true, keys: true, chests: true, jelly: true },
    en: 'Every Alarm at Once', conte: ['Baptistin a branché les alarmes. Il a aussi perdu le bouton pour les éteindre.', 'Baptistin switched on the alarms. He has also lost the button to turn them off.'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' __   __ ',
      ' __   __ ',
      _, _, _, _,
      '___GGG___',
      '___GGG___',
      ' KKGGGKK '],
    sur: [N, N, '.tt...tt.', N, N, '...ttt...', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.'] },

  // 13. DIFFICILE
  { nom: 'La fresque se peint au frais', idee: 'La couleur part de la planche du haut et doit traverser les cordes de l\'échafaudage ; choisis par quelle échelle descendre les cerises.', couleurs: 5, coups: 26, cerises: 4, buts: { jam: 68, cages: true, cherries: 4 },
    en: 'Paint It While It\'s Wet', conte: ['Florentin peint des cerises au plafond. Si bien peintes qu\'elles tombent.', 'Florentin paints cherries on the ceiling. So well painted that they fall.'],
    plan: [
      _, _, _,
      '___   ___',
      '___   ___',
      _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __'],
    fond: [N, '...ccc...', N, N, N, N, N, N, N, N, N],
    sur: [N, N, N, N, N, 'kkkkkkkkk', 'kkkkkkkkk', N, N, N, N] },

  // 14. REPOS
  { nom: 'Le rouleau de trois mètres', idee: 'Une pause : deux rangées tournent comme un rouleau et t\'apportent les couleurs, le manche est à repeindre entièrement.', couleurs: 5, coups: 16, tapis: [[1, 1], [3, -1]], buts: { jelly: true, special: { w: 3 } },
    en: 'The Nine-Foot Roller', conte: ['Un mur à repeindre, vite ! Baptistin roule, Gribouille marche derrière. Hélas.', 'A wall to repaint, quick! Baptistin rolls, Gribouille walks behind. Alas.'],
    plan: [
      _, _, _, _, _,
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  '],
    fond: [N, N, '..JJJJJ..', N, '..JJJJJ..', '...JJJ...', '...JJJ...', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'] },

  // --- L'après-midi file ---
  { nom: 'Sous le vieux vernis', idee: 'Trois merveilles dorment sous le vernis, deux aux épaules et une sous les brosses : presse le tube, rouge d\'un côté, bleu de l\'autre.', couleurs: 5, coups: 17, tresors: [[1, 4, 3, 3], [5, 4, 3, 3], [3, 8, 3, 3]], buts: { treasures: true, vases: true, hedgehogs: true },
    en: 'Beneath the Old Varnish', conte: ['Ombeline gratte un paysage tout gris. Dessous : le même, avec une poule.', 'Ombeline scrapes at a dull grey landscape. Underneath: the same, with a hen.'],
    plan: [
      '  _____  ',
      '  _____  ',
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      'aa_hHh_ee',
      'aa_HhH_ee',
      'aa_hHh_ee'],
    fond: [N, N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', N, '...JJJ...', '...JJJ...', '...JJJ...'] },

  { nom: 'Les photographes sont en avance', idee: 'La poule est en plein dans l\'objectif : les flashs font un arc à ses pieds. Joue tout autour, et garde un bonbon spécial pour le dernier flash.', couleurs: 5, coups: 24, poules: [[4, 5]], buts: { golden: 12, lamps: true },
    en: 'The Photographers Are Early', conte: ['Clic ! Clic ! Enfin, elle ne bouge plus. Elle a trouvé son meilleur profil.', 'Click! Click! At last she stays still. She has found her best side.'],
    plan: [
      '   ___   ',
      '__ ___ __',
      _, _, _, _, _, _,
      'L_______L',
      'LL_____LL',
      ' LLLLLLL '] },

  // 17. SUPER DIFFICILE
  { nom: 'La pièce montée du vernissage', idee: 'Les œufs sont sous une croûte de noix, et le glaçage colle partout : ouvre la croûte par un côté, sans laisser les abeilles vider le sommet.', couleurs: 5, coups: 19, buts: { nuts: true, eggs: true, flies: true, jelly: true },
    en: 'The Grand Opening Croquembouche', conte: ['Cent choux, un sucre d\'orge, et personne n\'y touche avant six heures. Sauf une.', 'A hundred cream puffs, and nobody touches them before six. Except one.'],
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      '_NNNNNNN_',
      '_NFFFFFN_',
      '_NFFFFFN_',
      '_NFFFFFN_'],
    sur: [N, N, N, '..bbbbb..', '..bbbbb..', N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, '.JJJJJJJ.', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 18. REPOS
  { nom: 'Autoportrait à la moustache', idee: 'Une pause devant la glace : la moustache repousse si on l\'oublie, commence par une pointe et finis par la barbiche.', couleurs: 5, coups: 18, buts: { choco: true, crates: true },
    en: 'Self-Portrait with Moustache', conte: ['Florentin se fait beau. Ce n\'est pas de la cire à moustache, c\'est du chocolat.', 'Florentin smartens up. That isn\'t moustache wax, it\'s chocolate.'],
    plan: [
      '     _   ',
      '  ______ ',
      _, _,
      ' _______ ',
      ' _______ ',
      'XXXX_XXXX',
      'XXXX_XXXX',
      ' _______ ',
      '  33333  ',
      '   333   '] },

  { nom: 'Le ruban de six heures', idee: 'Le pivot des ciseaux est grippé : gonfle les ballons au-dessus des anneaux, leur souffle le touche et décolle le vernis d\'en bas.', couleurs: 5, coups: 24, geants: [[3, 4, 3, 2, 6]], buts: { giants: true, balloons: true, jelly: true },
    en: 'The Six O\'Clock Ribbon', conte: ['Six heures ! On coupe ! Florentin pâlit : derrière le ruban, la toile est blanche.', 'Six o\'clock! Cut it! Florentin turns pale: behind the ribbon, a blank canvas.'],
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      'OOO___OOO',
      '__ ___ __',
      '__ ___ __',
      '____ ____'],
    fond: [N, N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJJJ.JJJJ'] },

  // 20. LA GARDIENNE
  { nom: 'La Grande Toile blanche', idee: 'Lève la dernière toile avec du rouge, garde tes bonbons spéciaux pour les pots de peinture, et fais signer le tableau par Gribouille.', couleurs: 5, coups: 26, buts: { boss: 18, tins: true },
    en: 'The Great White Canvas', conte: ['Gribouille traverse la toile, pattes pleines de couleur. Le vingtième tableau, c\'est elle.', 'Gribouille walks across the canvas, feet all colours. Painting number twenty: her.'],
    plan: [
      '  ___    ',
      ' ____    ',
      '______  _',
      ' ____  __',
      ' ____ ___',
      ' ________',
      _,
      '___TTT___',
      ' _TTTTT_ ',
      '  _____  ',
      '  __ __  '],
    brume: { compte: [[0, 14]], zone: [N, N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N] } },
];
