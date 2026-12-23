// Chapitre 93 « Comète Caramel » (1841 à 1860) : la devinette dont elle attend la réponse depuis soixante-seize ans.
// La dernière fois qu'elle est passée, un petit garçon a crié du haut d'une colline : « Eh, la comète ! Tu sais pourquoi tu as une queue ? » Et elle… était déjà loin.
// Une comète ne s'arrête jamais (1). Elle y pense donc depuis soixante-seize ans. Zéphyrine, qui fait de l'auto-stop avec son sac à dos (2), promet de l'aider : on va demander aux passagers !
// Seulement ce sont tous des clandestins (3), et ils se cachent d'Eusèbe, le contrôleur (4). On va voir le noyau, un gros glaçon qui n'a jamais ri (5). Puis chacun donne sa réponse :
// pour retrouver son chemin (6) ? Des cailloux (7), un coup de peigne (8), des nœuds (9), et la voilà en entier (10). Pour la remuer (11) ? On descend en marche (12), on tourne autour du
// soleil et la queue passe devant (13), on découvre qu'il y en a deux (14). Pour s'en faire une écharpe (15) ? Même Eusèbe voyageait sans billet (16) ! Enfin la colline :
// on freine (17), on plane (18). Odilon est là, quatre-vingt-quatre ans… et il a oublié la fin (19) ! Il regarde la queue passer, longue, longue, et ça lui revient :
// « Pour dire au revoir plus longtemps. » Alors, pour la première fois, le gros glaçon éclate de rire (20).
// Silhouettes : la comète en biais (1), un pouce (2), un lit (3), un ticket (4), un iceberg (5), deux flèches (6), un choc en X (7), un peigne (8), une tresse (9), la comète de profil (10),
// un chien content (11), un escalier (12), une orbite (13), deux queues (14), un bonhomme à écharpe (15), une valise (16), un sabot (17), un parachute (18), Odilon tire la langue (19), un éclat de rire (20).
// Caisses : le bout des dents du peigne (8) et la nacelle (18) seulement. Géant : la valise d'Eusèbe qui se promène (16), seul du chapitre.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export const habillage = {
  vedettes: ['keys', 'nuts'],
  couleurs: { cadre: '#ffe3b5', ombre: '#7b3c0f', panneau: '#dd9449', ciel: '#eef3ff', ciel2: '#cbd8f7', sol: '#d8a468', contour: '#a35a1c', carte: ['#ffcf8f', '#5f78c4'] },
  // la comète : une grosse tête de glace turquoise, trois mèches de caramel qui filent derrière elle
  embleme: '<path d="M22 44L94 6L70 36L97 34L76 56L95 66L56 84Z" fill="#f08a1d" INK/><path d="M46 46L78 25L62 47L80 47L60 60Z" fill="#ffd27a"/><circle cx="35" cy="64" r="28" fill="#5fd3d6" INK/><path d="M18 60Q21 47 33 44" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/><circle cx="44" cy="74" r="6" fill="#23899b"/><circle cx="27" cy="76" r="4" fill="#23899b"/>',
};
export default [
  // --- On monte à bord ---
  { nom: 'Une comète ne s\'arrête jamais', idee: 'La tête de la comète est sous clé, et les clés filent dans la queue collante : décolle le caramel d\'en haut, tout descendra vers la tête.', couleurs: 5, coups: 21, buts: { keys: true, cages: true, jelly: true },
    en: 'A Comet Never Stops', conte: ['« Pourquoi as-tu une queue ? » a crié un enfant. Trop tard, elle était déjà loin !', '"Why do you have a tail?" a child once shouted. Too late, she was already far away!'],
    plan: [
      '      __K',
      '    _____',
      '  _____K_',
      _, _, _,
      '_GGGG___ ',
      '_GGGG__K ',
      '_GGGG__  ',
      '______   ',
      '_____    '],
    sur: ['......KK.', '....KKKKK', '....KKK.K', '.....KKKK', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, '.JJJJ....', '.JJJJ....', '.JJJJ....', N, N] },

  { nom: 'Le pouce levé', idee: 'Un gros poing fermé sur trois rangs de noix : elles s\'ouvrent en deux coups de suite, et les bulles remontent jusqu\'au bout du pouce.', couleurs: 5, coups: 22, buts: { nuts: true, jam: 67 },
    en: 'Thumbs Up', conte: ['Zéphyrine fait de l\'auto-stop. La comète ne freine pas : il faut sauter !', 'Zéphyrine is hitchhiking. The comet will not brake: she has to jump!'],
    plan: [
      '  ___    ',
      '  ___    ',
      '  ___    ',
      '  ____   ',
      _, _,
      '_____NNNN',
      '_____NNNN',
      '_UUU_NNNN',
      '_UUU_____',
      ' UUU____ '],
    fond: [N, N, N, N, '.......cc', N, N, N, N, N, N] },

  { nom: 'Ça ronfle dans le caramel', idee: 'Une couverture de chocolat bien bordée, et de la mousse sous les dormeurs : ouvre un trou au milieu avant qu\'elle ne remonte jusqu\'à l\'oreiller.', couleurs: 5, coups: 22, buts: { choco: true, jelly: true },
    en: 'Snoring in the Caramel', conte: ['Trois bosses sous la couverture. La troisième éternue. Des clandestins !', 'Three lumps under the blanket. The third one sneezes. Stowaways!'],
    plan: [
      '__       ',
      '__       ',
      '__ ____  ',
      _, _, _,
      'XXXXXXXXX',
      'XXXXXXXXX',
      'XXXXXXXXX',
      _,
      '__     __'],
    fond: [N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N] },

  { nom: 'Billets, s\'il vous plaît !', idee: 'Le bas du billet est dans la brume : cueille du vert pour le lire, pendant que les abeilles se sauvent dans la moitié du haut.', couleurs: 5, coups: 20, buts: { flies: true, jelly: true },
    en: 'Tickets, Please!', conte: ['Voilà Eusèbe, le contrôleur ! Tout le monde se cache. Même les abeilles.', 'Here comes Eusèbe, the ticket inspector! Everybody hides. Even the bees.'],
    plan: [
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _, _, _, _],
    sur: [N, 'bbb...bbb', 'bbb...bbb', 'bbb...bbb', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'],
    brume: { compte: [[3, 26]], zone: [N, N, N, N, N, N, N, '111111111', '111111111', '111111111', '111111111'] } },

  { nom: 'Un glaçon qui n\'a jamais ri', idee: 'La glace bleue tient les deux flancs, le rose est coincé au cœur : garde ces couleurs pour le fond, mais désamorce les pétards d\'abord.', couleurs: 5, coups: 21, meche: 13, buts: { vases: true, timers: true },
    en: 'An Ice Cube That Never Laughed', conte: ['Le noyau est un gros glaçon très sérieux. « Une devinette ? Je ne ris pas. »', 'The core is a very serious block of ice. "A riddle? I do not laugh."'],
    plan: [
      '    __   ',
      '   ____  ',
      '  _____  ',
      '  ______ ',
      _, _, _,
      'eebb_bbee',
      ' eebbbee ',
      ' eebbbee ',
      '  ebbbe  '],
    sur: [N, N, N, N, 'tt.....tt', N, '..ttttt..', N, N, N, N] },

  { nom: 'Pour retrouver son chemin ?', idee: 'Deux flèches, deux avis : le train traverse celle du haut, les boîtes en fer calent celle du bas sous une rangée de hérissons.', couleurs: 5, coups: 19, buts: { rails: true, hedgehogs: true, tins: true },
    en: 'To Find Her Way Back?', conte: ['Première réponse : « Pour retrouver ton chemin ! » Oui, mais dans quel sens ?', 'First answer: "To find your way back!" Yes, but which way is back?'],
    plan: [
      '  _____  ',
      '_______  ',
      '________ ',
      _,
      '________ ',
      '_______  ',
      '  _______',
      ' ________',
      'HHhHhHhHH',
      ' hHhHhHh_',
      '  _IIII__'],
    rails: [[[0, 3], [7, 3]]] },

  // 7. DIFFICILE
  { nom: 'Cailloux droit devant', idee: 'Le choc est au milieu et tout se répète en miroir : joue d\'un côté pour nettoyer l\'autre, là où une poule prend toute la place.', couleurs: 5, coups: 23, miroir: true, buts: { golden: 15, jelly: true }, poules: [[0, 1], [7, 8]],
    en: 'Rocks Dead Ahead', conte: ['Des cailloux partout ! Deux poules traversent sans regarder. Cot, évidemment.', 'Rocks everywhere! Two hens cross without looking. Cluck, of course.'],
    plan: [
      '___   ___',
      '____ ____',
      _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _,
      '____ ____',
      '____ ____',
      '___   ___'],
    fond: ['......JJJ', '......JJJ', '......JJJ', N, N, N, N, N, 'JJJ......', 'JJJ......', 'JJJ......'] },

  // 8. REPOS
  { nom: 'Cent coups de peigne', idee: 'Une pause coiffure : les ballons s\'enfoncent entre les dents du peigne, fais-les éclater tout en bas pour casser les pointes.', couleurs: 5, coups: 25, buts: { balloons: true, crates: true },
    en: 'A Hundred Brush Strokes', conte: ['On ne va pas revoir la Terre décoiffée. Quatre-vingt-dix-huit, quatre-vingt-dix-neuf…', 'No visiting Earth with messy hair. Ninety-eight, ninety-nine…'],
    plan: [
      _, _, _, _,
      '_OOO_OOO_',
      _, _,
      '_ _ _ _ _',
      '_ _ _ _ _',
      '1 1 1 1 1',
      '2 2 2 2 2'] },

  { nom: 'Des nœuds plein la chevelure', idee: 'La tresse se tord dans les deux sens et emporte six lampions : allume-les au passage, puis défais les nœuds pour atteindre le ruban du bout.', couleurs: 5, coups: 20, buts: { lamps: true, cages: true },
    en: 'Knots All Through Her Hair', conte: ['Un nœud. Encore un nœud. « Aïe ! » Personne n\'avait jamais tressé une comète.', 'A knot. Another knot. "Ouch!" Nobody had ever braided a comet before.'],
    plan: [
      _,
      _,
      ' _______ ',
      'LLL___LLL',
      _,
      ' _______ ',
      _,
      _,
      '  _____  ',
      '   LLL   ',
      '  LLLLL  '],
    sur: [N, N, N, N, N, '.KKKKKKK.', 'KKKKKKKKK', '..KKKKK..', '..KKKKK..', N, N],
    tapis: [[3, 1], [7, -1]] },

  // 10. LE GRAND TABLEAU
  { nom: 'La voilà tout entière', idee: 'La tête à droite, trois mèches qui filent à gauche : les deux malles de la tête offrent de quoi souffler toute la mousse de la queue.', couleurs: 5, coups: 25, cerises: 4, buts: { chests: true, cherries: 4, jelly: true },
    en: 'There She Is, All of Her', conte: ['Zéphyrine se retourne enfin. La queue fait mille lieues, et sent le caramel.', 'Zéphyrine finally looks back. The tail is a thousand leagues long and smells of caramel.'],
    plan: [
      '_____    ',
      '_______  ',
      '__ _____ ',
      '   ______',
      _, _, _,
      '   ______',
      '__ _____ ',
      '_______  ',
      '_____    '],
    fond: ['JJJ......', 'JJJ......', 'JJ.......', N, 'JJJ......', 'JJJ......', 'JJJ......', N, 'JJ.......', 'JJJ......', 'JJJ......'],
    coffres: [[5, 3, [0, 2, 4]], [5, 6, [1, 2, 3]]] },

  // --- La grande boucle ---
  { nom: 'Pour la remuer quand on est content ?', idee: 'Un bon chien a enterré trois os : un dans le ventre, un dans chaque patte. Creuse par le milieu, ou pattes d\'abord ?', couleurs: 5, coups: 18, buts: { treasures: true, jelly: true },
    en: 'To Wag It When You Are Happy?', conte: ['« Pour la remuer ! » dit un chien. La comète essaie. Tout le monde tombe.', '"To wag it!" says a dog. The comet gives it a try. Everybody falls over.'],
    plan: [
      '__   ___ ',
      '__  _____',
      '__  __ __',
      '__  _____',
      _, _, _, _, _,
      '___   ___',
      '___   ___'],
    fond: [N, N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'],
    tresors: [[3, 5, 3, 3], [0, 8, 3, 3], [6, 8, 3, 3]] },

  { nom: 'Attention, on descend en marche', idee: 'Un grand escalier dont les clés ont roulé jusqu\'en bas : descends par la droite, à travers le caramel, pour ouvrir le placard de gauche.', couleurs: 5, coups: 24, buts: { keys: true, cages: true, jelly: true },
    en: 'Mind the Step, We Are Moving', conte: ['Un clandestin veut descendre ici. « Ici ? » Il n\'y a rien. « Justement. »', 'One stowaway wants to get off here. "Here?" There is nothing. "Exactly."'],
    plan: [
      '___      ',
      '___      ',
      '_____    ',
      '_____    ',
      '_______  ',
      '_______  ',
      _, _,
      'GGG______',
      'GGG____KK',
      'GGG____KK'],
    sur: [N, N, N, N, N, N, '.......KK', '.....KKKK', '.....KKKK', '.....KK..', '.....KK..'],
    fond: [N, N, N, N, N, N, N, N, 'JJJ......', 'JJJ......', 'JJJ......'] },

  // 13. DIFFICILE
  { nom: 'La queue passe devant', idee: 'On tourne autour du soleil : les noix attendent à gauche, les bulles montent à droite, et aucun raccourci par le milieu.', couleurs: 5, coups: 25, buts: { nuts: true, bubbles: true },
    en: 'The Tail Goes First', conte: ['Près du soleil, le vent souffle si fort que la queue double la comète. Pardon !', 'Near the sun, the wind blows so hard the tail overtakes the comet. Excuse me!'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      'NNN   ___',
      'NNN___UUU',
      ' NN___UU ',
      '   ___   '] },

  // 14. REPOS
  { nom: 'Deux queues pour le prix d\'une', idee: 'Une queue de mousse, une queue de sirop : fais couler l\'une, frotte l\'autre, elles se rejoignent en bas.', couleurs: 5, coups: 26, buts: { jam: 47, jelly: true },
    en: 'Two Tails for the Price of One', conte: ['C\'est vrai pour toutes les comètes : elles ont deux queues. Elle rougit un peu.', 'It is true of every comet: they have two tails. She blushes a little.'],
    plan: [
      '__     __',
      '___   ___',
      '___   ___',
      '____ ____',
      _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '   ___   '],
    fond: ['JJ.....cc', 'JJJ......', 'JJJ......', 'JJJ......', N, N, N, N, N, N, N] },

  { nom: 'Pour s\'en faire une écharpe ?', idee: 'Une écharpe de chocolat, deux tours et un long pan qui pend : coupe le pan avant qu\'elle ne tricote plus loin, des abeilles sont au chaud dessous.', couleurs: 5, coups: 20, buts: { choco: true, flies: true, jelly: true },
    en: 'To Wear It as a Scarf?', conte: ['« Pour en faire une écharpe ! » Trois tours de cou, et il en reste mille lieues.', '"To wear it as a scarf!" Three times round the neck, a thousand leagues to spare.'],
    plan: [
      '   ___   ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      'XXXXXXXXX',
      'XXXXXXXXX',
      '_____XXX_',
      '_____XXX_',
      '_____XXX_',
      ' ____XXX '],
    sur: [N, N, N, N, N, N, N, 'bbbbb....', 'bbbbb....', 'bbbbb....', N],
    fond: [N, N, N, N, N, N, N, '.....JJJ.', '.....JJJ.', '.....JJJ.', '.....JJJ.'] },

  { nom: 'Eusèbe n\'a pas de billet non plus', idee: 'La grosse malle fait les cent pas devant deux poches de brume : chacune cache ses fioles, choisis laquelle vider d\'abord.', couleurs: 5, coups: 21, buts: { vases: true, giants: true },
    en: 'Eusèbe Has No Ticket Either', conte: ['Eusèbe fouille ses poches. Il devient rouge. Très rouge. Il n\'a pas de billet !', 'Eusèbe checks his pockets. He turns red. Very red. He has no ticket!'],
    plan: [
      '  _____  ',
      '  _   _  ',
      _, _, _, _, _,
      'aaaa_cccc',
      'aaaa_cccc',
      'aaaa_cccc',
      '__     __'],
    geants: [[3, 4, 3, 2, 8, 'marche']],
    brume: { compte: [[4, 14], [3, 14]], zone: [N, N, N, N, N, N, N, '1111.2222', '1111.2222', '1111.2222', N] } },

  // --- La colline ---
  // 17. SUPER DIFFICILE
  { nom: 'Comment ça se freine, une comète ?', idee: 'Avec un gros sabot ! Le talon est plein de hérissons, la pointe est en fer : gonfle les ballons du dessus pour souffler sur les deux.', couleurs: 5, coups: 19, buts: { hedgehogs: true, tins: true, balloons: true },
    en: 'How Do You Brake a Comet?', conte: ['La Terre ! La colline ! Elle n\'a jamais freiné de sa vie. Qui a un gros sabot ?', 'Earth! The hill! She has never braked in her life. Anyone got a big clog?'],
    plan: [
      '____     ',
      '____     ',
      '____    _',
      '_____  __',
      _, _,
      '____OOOO_',
      'HhH___III',
      'hHh___III',
      'HhH _IIII',
      'hHh _IIII'] },

  // 18. REPOS
  { nom: 'On déplie le grand parachute', idee: 'Une descente tranquille : la nacelle est pleine d\'œufs sous un couvercle de planches, ouvre-la par les deux bords.', couleurs: 5, coups: 22, buts: { eggs: true, crates: true },
    en: 'Out Comes the Big Parachute', conte: ['Il était dans le sac de Zéphyrine depuis le début. Sous le pique-nique.', 'It was in Zéphyrine\'s backpack all along. Under the picnic.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '__ ___ __',
      '__ ___ __',
      ' _ ___ _ ',
      ' 3333333 ',
      '  FFFFF  ',
      '  FFFFF  '] },

  { nom: 'Sur le bout de la langue', idee: 'La réponse est au bout de la langue, six lampions à allumer : traverse d\'abord les moustaches collées, les poules gonflent les joues.', couleurs: 5, coups: 29, buts: { lamps: true, golden: 9, cages: true }, poules: [[0, 5], [7, 5]],
    en: 'On the Tip of His Tongue', conte: ['Odilon est là ! Il a quatre-vingt-quatre ans, et… il a oublié la réponse.', 'Odilon is here! He is eighty-four, and… he has forgotten the answer.'],
    plan: [
      '  _____  ',
      '  _____  ',
      ' _______ ',
      '__ ___ __',
      '__ ___ __',
      _, _,
      ' _______ ',
      ' __LLL__ ',
      '   LLL   ',
      '   ___   '],
    sur: [N, N, N, N, N, N, '..KKKKK..', '.kkkkkkk.', N, N, N] },

  // 20. GARDIEN
  { nom: 'Pour dire au revoir plus longtemps', idee: 'Le gros glaçon ouvre la bouche en grand : chatouille-le à coups de bonbons spéciaux, ses yeux en offrent, et les clés sont au coin des lèvres.', couleurs: 5, coups: 20, buts: { boss: 24, chests: true, keys: true, jelly: true },
    en: 'To Say Goodbye a Little Longer', conte: ['« Pour dire au revoir plus longtemps. » Et là, le gros glaçon éclate de rire.', '"To say goodbye a little longer." And at that, the big ice cube bursts out laughing.'],
    plan: [
      '__ ___ __',
      _, _, _, _, _,
      '__     __',
      '___   ___',
      '__GGGGG__',
      'K_GGGGG_K',
      'K_GGGGG_K'],
    sur: [N, N, N, '...mmm...', '...mmm...', '...mmm...', N, N, 'KK.....KK', N, N],
    fond: [N, N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'],
    coffres: [[1, 2, [0, 2, 3]], [6, 2, [1, 2, 4]]] },
];
