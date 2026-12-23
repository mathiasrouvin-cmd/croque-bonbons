// Chapitre 47 « Crique Pastèque » (921 à 940) : qui a vidé la glacière ?
// Premier jour des vacances. Lila et son cousin Tom ouvrent la glacière : plus une seule boîte à goûter ! Filou, le chien de la plage, a tout emporté et tout enterré.
// Les boîtes en fer, ce sont les goûters : il faut un bonbon spécial pour les ouvrir. La glacière, la patte, la pastèque, le petit train, Papi sous le sable (921-925),
// la sandale et ses oursins (926), la glace qui fond (927), le tuba (928), le gros ballon (929), Filou lui-même (930), la poule du transat, l'os, les cabines (931-933),
// les lunettes de Papi (934), les mouettes (935), la coupe glacée (936), le poste de secours (937), la poursuite en pédalo (938)… et sous la barque retournée,
// la vraie raison : Filou nourrissait ses trois chiots (939). Mais le Grand Flamant gonflable prend le large avec le pique-nique de réconciliation (940).
// Silhouettes = les images de la plage, une par niveau. Caisses (le sable tassé) : seulement 922, 925 et 934. Géant : seulement le petit parasol de la coupe (936).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['tins', 'flies'],
  couleurs: { cadre: '#ffdcd8', ombre: '#a03350', panneau: '#f7929a', ciel: '#fffaec', ciel2: '#c4eefb', sol: '#f5da98', contour: '#2f8f57', carte: ['#ffb3ad', '#e8637a'] },
  // un parasol : une toile bombée turquoise et crème, une boule au sommet, un pied de bois planté dans le sable
  embleme: '<path d="M50 40V92" fill="none" stroke="#3a1024" stroke-width="13" stroke-linecap="round"/><path d="M50 40V92" fill="none" stroke="#c98242" stroke-width="6" stroke-linecap="round"/><path d="M4 58C6 26 26 12 50 12 74 12 94 26 96 58Q84 48 73 58 62 48 50 58 38 48 27 58 16 48 4 58Z" fill="#0fa3b8" INK/><path d="M50 12C36 20 28 38 27 58 38 48 50 58 50 58 62 48 73 58 73 58 72 38 64 20 50 12Z" fill="#fff4d8" INK/><circle cx="50" cy="11" r="7" fill="#ff9a2e" INK/><path d="M22 96Q50 78 78 96Z" fill="#ffd77a" INK/>',
};
export default [
  // --- Le matin : la glacière est vide ---
  { nom: 'Qui a vidé la glacière ?', idee: 'Une boîte en fer ne s\'ouvre qu\'avec un bonbon spécial : prends toute la place au-dessus pour en fabriquer, puis tire dans le tas.', couleurs: 5, coups: 16, buts: { tins: true },
    en: 'Who Emptied the Cooler?', conte: ['Premier jour de plage ! Lila et Tom ouvrent la glacière… Plus un seul goûter !', 'First day at the beach! Lila and Tom open the cooler… Not one snack left!'],
    plan: [
      ' _______ ',
      ' _     _ ',
      _, _, _, _, _, _, _,
      '__TTTTT__',
      '__TTTTT__'] },

  { nom: 'Une patte dans le sable', idee: 'Le voleur a tassé le sable sur les boîtes : creuse par les côtés du coussinet, et garde les bonbons spéciaux pour le fond.', couleurs: 5, coups: 24, buts: { tins: true, crates: true },
    en: 'A Paw in the Sand', conte: ['Le voleur a laissé une trace. Quatre doigts, pas de chaussures. Bizarre…', 'The thief left a print. Four toes and no shoes. How odd…'],
    plan: [
      '  __ __  ',
      '  __ __  ',
      '_ __ __ _',
      '_ __ __ _',
      '_ _____ _',
      _, _, _,
      '__22222__',
      ' _33333_ ',
      '  IIIII  '] },

  { nom: 'Des guêpes sur la pastèque', idee: 'Les boîtes glissent jusqu\'à la pointe de la tranche : un rayé debout les touche toutes, mais les guêpes tournent autour.', couleurs: 5, coups: 18, buts: { tins: true, flies: true },
    en: 'Wasps on the Watermelon', conte: ['Il reste la pastèque ! Lila en veut. Tom en veut. Les guêpes aussi, hélas.', 'There is still the watermelon! Lila wants some. So does Tom. Alas, so do the wasps.'],
    plan: [
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  IIIII  ',
      '   III   '],
    sur: [N, N, N, 'bbb...bbb', 'bbb...bbb', '.bbb.bbb.', '.bbb.bbb.', N, N, N, N] },

  { nom: 'Le petit train des parasols', idee: 'Le train descend du premier parasol et remonte vers le second : joue contre lui, et vise les boîtes chaque fois qu\'il t\'offre une grande combinaison.', couleurs: 5, coups: 22, buts: { tins: true, rails: true },
    en: 'The Little Parasol Train', conte: ['« Quelqu\'un a vu mes goûters ? » Au petit train, tout le monde a la bouche pleine.', '"Has anyone seen my snacks?" On the little train, every mouth is full.'],
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      ' __   __ ',
      ' __   __ ',
      _, _, _, _,
      '__TITIT__',
      '__TIIIT__'],
    rails: [[[1, 2], [1, 7], [7, 7], [7, 4]]] },

  { nom: 'Papi sous le sable', idee: 'Seuls sa tête et ses pieds dépassent : creuse le sable de son ventre par les deux côtés, les boîtes sont coincées dessous.', couleurs: 5, coups: 24, buts: { tins: true, crates: true },
    en: 'Grandpa Under the Sand', conte: ['Papi s\'est laissé enterrer. « Je sens une boîte sous mon dos ! Et ça chatouille ! »', 'Grandpa let them bury him. "I feel a tin under my back! And it tickles!"'],
    plan: [
      '   ___   ',
      '  _____  ',
      '  _____  ',
      '   ___   ',
      ' _______ ',
      _,
      '__33333__',
      '__33333__',
      '__IIIII__',
      _,
      '  __ __  '] },

  // --- La piste de Filou ---
  { nom: 'La sandale aux oursins', idee: 'Les oursins ne se touchent que réveillés : pendant qu\'ils dorment, occupe-toi des cadenas des deux coffres.', couleurs: 5, coups: 25, buts: { hedgehogs: true, chests: true, jelly: true },
    en: 'The Sandal Full of Urchins', conte: ['Une sandale de Tom a disparu aussi. La voilà ! Déjà louée… par des oursins.', 'One of Tom\'s sandals is gone too. Found it! Already rented out… to sea urchins.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '__  _  __',
      '__ ___ __',
      _, _,
      ' _______ ',
      ' _______ ',
      ' HHhHhHH ',
      ' hHHhHHh ',
      '  HhHhH  '],
    fond: [N, N, N, N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '..JJJJJ..'],
    coffres: [[0, 4, [0, 2, 4]], [7, 4, [1, 3, 4]]] },

  // 7. DIFFICILE
  { nom: 'La glace n\'attend pas', idee: 'La fraise part du sommet : fais-la couler jusqu\'au bout du cornet, en craquant au passage la gaufre épaisse.', couleurs: 5, coups: 20, buts: { jam: 62, jelly: true },
    en: 'Ice Cream Waits for No One', conte: ['Deux boules pour se consoler. Tom lèche à droite, Lila à gauche. Ça coule au milieu !', 'Two scoops to cheer up. Tom licks right, Lila licks left. It drips down the middle!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '_ _____ _',
      '  _____  ',
      '  _____  ',
      '   ___   ',
      '    _    '],
    fond: ['...ccc...', N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJJ...JJJ', 'J.JJJJJ.J', '..JJJJJ..', '..JJJJJ..', '...JJJ...', '....J....'] },

  // 8. REPOS
  { nom: 'Tom parle dans son tuba', idee: 'Une pause sous l\'eau : les bulles remontent toutes seules, les coquilles rouges et jaunes attendent leur couleur.', couleurs: 5, coups: 20, buts: { vases: true, bubbles: true },
    en: 'Tom Talks Through His Snorkel', conte: ['« Blou blou blou ! » dit Tom sous l\'eau. Traduction : il n\'y a pas de goûter ici.', '"Blub blub blub!" says Tom underwater. Translation: no snacks down here.'],
    plan: [
      '       __',
      '______ __',
      '______ __',
      '______ __',
      '______ __',
      _, _,
      'aaa___ccc',
      'aaa___ccc',
      'aaaUUUccc',
      '  UUUUU  '] },

  { nom: 'Un ballon grand comme le soleil', idee: 'Quatre petits ballons au milieu des bandes épaisses : amène-les au bon étage avant de les faire éclater, leur souffle nettoie la toile et desserre les nœuds du bas.', couleurs: 5, coups: 22, buts: { balloons: true, jelly: true },
    en: 'A Ball as Big as the Sun', conte: ['Le ballon de Tom roule, roule… et quelqu\'un aboie derrière. Quelqu\'un à quatre pattes.', 'Tom\'s ball rolls and rolls… and someone barks behind it. Someone with four paws.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, 
      '__OO_OO__',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, N, N, N, N, N, N, '.KK...KK.', '..KKKKK..', '...KKK...'],
    fond: [N, N, '.JJJJJJJ.', 'JJJJJJJJJ', 'JJ.....JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', '.JJJJJJJ.', '..JJJJJ..', '...JJJ...'] },

  // --- Le grand tableau ---
  { nom: 'C\'est Filou, la truffe au vent', idee: 'Les deux oreilles sont nouées, le butin est dans la gueule : dénoue une oreille pour gagner de la place, puis gratte le museau.', couleurs: 5, coups: 26, buts: { cages: true, treasures: true },
    en: 'It Was Filou, Nose in the Wind', conte: ['« Filou ! C\'est toi ? » Le chien de la plage regarde ailleurs, la gueule pleine.', '"Filou! Was it you?" The beach dog looks the other way, his mouth full.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '___ _ ___',
      _, _, _,
      '_ _____ _',
      '_ _____ _',
      '  _____  ',
      '   ___   '],
    sur: [N, N, 'K.......K', 'KK.....KK', 'KK.....KK', 'KK.....KK', 'K.......K', 'K.......K', 'K.......K', N, N],
    fond: [N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '...JJJ...'],
    tresors: [[2, 6, 5, 2], [3, 8, 3, 3]] },

  // --- L'après-midi : à la recherche des boîtes ---
  { nom: 'Une poule dans le transat', idee: 'Les boîtes dorment sous la brume : lève-la avec du bleu, ou joue d\'abord autour de la poule pour gagner ses œufs dorés ?', couleurs: 5, coups: 24, buts: { tins: true, golden: 6 },
    en: 'A Hen in the Deckchair', conte: ['« Cot ! » dit la poule, sous sa crème solaire. Traduction : cherchez sous la brume.', '"Cluck!" says the hen, under her sunscreen. Translation: look beneath the haze.'],
    plan: [
      '__       ',
      '___      ',
      '____     ',
      '_____    ',
      _, _, _, _,
      '___TTT___',
      '___TTT___',
      ' _______ '],
    poules: [[2, 4]],
    brume: { compte: [[4, 16]], zone: [N, N, N, N, N, N, N, '..11111..', '..11111..', '..11111..', N] } },

  { nom: 'Un os long comme une planche', idee: 'Les noix de coco veulent deux coups de suite au milieu de l\'os, les boîtes attendent un bonbon spécial à chaque bout : commence par le milieu.', couleurs: 5, coups: 25, buts: { nuts: true, tins: true },
    en: 'A Bone as Long as a Surfboard', conte: ['Filou a enterré son plus bel os. Et deux boîtes. Et des noix de coco. Quel gourmand !', 'Filou buried his finest bone. And two tins. And some coconuts. What a glutton!'],
    plan: [
      ' __   __ ',
      '___   ___',
      '___   ___',
      _, _, _,
      '___NNN___',
      '___NNN___',
      '___   ___',
      'ITI   ITI',
      ' TT   TT '] },

  // 13. DIFFICILE
  { nom: 'Trois cabines, deux clés', idee: 'Le cacao grimpe entre les cabines et les clés sont dessous : perce-le d\'un côté, puis de l\'autre, avant qu\'il ne rebouche le passage.', couleurs: 5, coups: 22, buts: { keys: true, choco: true, jelly: true },
    en: 'Three Cabins, Two Keys', conte: ['Dans la première cabine, un maillot. Dans la deuxième, une fuite de cacao. Oups.', 'In the first cabin, a swimsuit. In the second, a cocoa leak. Oops.'],
    plan: [
      '_   _   _',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      'XXXGGGXXX',
      'XXXGGGXXX',
      'XXXGGGXXX',
      'KXXGGGXXK'],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'] },

  // 14. REPOS
  { nom: 'Les lunettes de Papi', idee: 'Les reflets changent de couleur à chaque coup : attends la bonne, et le sable collé sous les verres part tout seul.', couleurs: 5, coups: 23, buts: { crates: true, special: { r: 7 } },
    en: 'Grandpa\'s Sunglasses', conte: ['« Où sont mes lunettes ? » Sur ta tête, Papi. « Et mon goûter ? » Ah, ça…', '"Where are my sunglasses?" On your head, Grandpa. "And my snack?" Ah, well…'],
    plan: [
      ' ___ ___ ',
      '____ ____',
      '____ ____',
      _, _, _,
      '____ ____',
      '____ ____',
      '____ ____',
      '2222 2222',
      ' 222 222 '],
    sur: [N, N, N, 'mmm...mmm', 'mmm...mmm', 'mmm...mmm', N, N, N, N, N] },

  { nom: 'Les mouettes veulent des frites', idee: 'Deux vagues promènent les abeilles en sens contraires au-dessus de la barquette : attends-les au passage, et dénoue le fond pour nettoyer sous les frites.', couleurs: 5, coups: 23, buts: { flies: true, jelly: true },
    en: 'The Seagulls Want Chips', conte: ['Une frite tombe. Trente mouettes arrivent. Tom rend la frite, très poliment.', 'One chip falls. Thirty seagulls arrive. Tom hands over the chip, very politely.'],
    plan: [
      '  _   _  ',
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      ' _______ '],
    sur: [N, N, N, 'bbb...bbb', N, 'bbb...bbb', 'bbb...bbb', N, '.KKKKKKK.', '.KKKKKKK.', N],
    fond: [N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.'],
    tapis: [[3, 1], [5, -1]] },

  { nom: 'Une cerise sur la coupe', idee: 'Le petit parasol se promène et barre la route aux cerises : casse-le tôt, ou dénoue d\'abord le pied de la coupe, seule sortie pour celles du milieu ?', couleurs: 5, coups: 22, cerises: 5, buts: { cherries: 5, giants: true },
    en: 'A Cherry on the Sundae', conte: ['Papi commande une coupe. Le petit parasol a le vertige : il veut descendre.', 'Grandpa orders a sundae. The tiny parasol is afraid of heights: it wants to get down.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      ' _______ '],
    sur: [N, N, N, N, N, N, N, '...KKK...', '...KKK...', N, N],
    geants: [[3, 3, 3, 2, 8, 'marche']] },

  // 17. SUPER DIFFICILE
  { nom: 'Sous le poste de secours', idee: 'Les mèches brûlent sur la plateforme, les œufs sont tassés sous les pilotis : éteins d\'abord, et garde les coffres pour percer le fond.', couleurs: 5, coups: 19, meche: 8, buts: { eggs: true, timers: true, chests: true, jelly: true },
    en: 'Under the Lifeguard Tower', conte: ['La maîtresse-nageuse siffle : « Pas de chien ici ! » Et ça, sous l\'escalier, c\'est quoi ?', 'The lifeguard blows her whistle: "No dogs here!" So what is that under the stairs?'],
    plan: [
      '   ___   ',
      ' _______ ',
      _,
      ' _______ ',
      ' _______ ',
      _, _,
      'FF FFF FF',
      'FF FFF FF',
      'FF FFF FF',
      'FF FFF FF'],
    sur: [N, N, N, N, N, 'ttt...ttt', '...ttt...', N, N, N, N],
    fond: [N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ'],
    coffres: [[1, 3, [0, 2, 3]], [6, 3, [1, 3, 4]]] },

  // 18. REPOS
  { nom: 'Filou s\'enfuit en pédalo', idee: 'Les oursins s\'accrochent aux deux flotteurs, un seul coup suffit s\'ils sont réveillés ; les boîtes sont au milieu, garde-leur tes bonbons spéciaux.', couleurs: 5, coups: 24, buts: { tins: true, hedgehogs: true },
    en: 'Filou Flees by Pedal Boat', conte: ['Il rame avec la queue ! Lila et Tom pédalent derrière. Doucement : c\'est les vacances.', 'He paddles with his tail! Lila and Tom pedal after him. No rush: they\'re on holiday.'],
    plan: [
      _, _,
      '__     __',
      '__     __',
      _, _, _,
      '___TTT___',
      '___TTT___',
      'HhH   hHh',
      'hHh   HhH'] },

  // --- Le soir : la vérité ---
  { nom: 'Trois truffes sous la barque', idee: 'Tout monte vers la quille, les boîtes aussi : le miel de leur goûter part d\'en bas, étale-le jusqu\'à elles.', couleurs: 5, coups: 22, envers: true, buts: { tins: true, jam: 70 },
    en: 'Three Noses Under the Boat', conte: ['Sous la barque : un, deux, trois chiots ! Filou ne volait pas. Il était papa.', 'Under the boat: one, two, three puppies! Filou was no thief. He was a dad.'],
    plan: [
      '   TTT   ',
      ' __TTT__ ',
      _, _, _, _, _, _,
      '__ ___ __',
      '__     __',
      '__     __'],
    fond: [N, N, N, N, N, N, N, N, '...ccc...', N, N] },

  // 20. GARDIEN
  { nom: 'Le Grand Flamant prend le large', idee: 'Le flamant gonflable file sur ses bulles : ouvre les fioles rouges et bleues qui bloquent son ventre, puis dénoue l\'amarre de son cou.', couleurs: 5, coups: 25, buts: { boss: 20, vases: true, cages: true },
    en: 'The Great Flamingo Sails Away', conte: ['Goûter pour tous, chiots compris ! Sauf que le flamant part en mer avec la nappe…', 'Snacks for all, puppies too! Except the flamingo is off to sea with the tablecloth…'],
    plan: [
      ' _____   ',
      '______   ',
      '______ __',
      '__ ___ __',
      '   ______',
      _, _,
      'aaa___eee',
      'aaa___eee',
      'aaUUUUUee',
      ' UUUUUUU '],
    sur: [N, N, N, N, '...KKKKKK', '...KKKKKK', N, N, N, N, N] },
];
