// Chapitre 67 « Forge Nougatine » (1321 à 1340) : la commande sans signature.
// Au pied du volcan, dame Rivette et son apprentie Escarbille forgent la plus belle nougatine du pays. Ce matin, une lettre : « Une armure pour ce soir.
// La plus brillante, la plus bruyante. Qu'on ne voie que moi ! » Pas de nom, et l'encre coule encore. On chauffe l'enclume, on lit, on souffle (1-3), puis on suit
// les mesures, et chacune est un indice : des gants à deux doigts (4), des grelots (5), du caramel (6), une plaque coincée (7), un goûter (8), un client qui change
// d'avis de couleur (9), l'armure entière (10), un étui en colimaçon (11), une visière pour deux yeux qui ne regardent pas ensemble (12), la cloche (13), la meule (14),
// un drôle de paiement (15), des bottes (16), le fourneau (17). On essaie le grelot (18). Mais où est le client ? Sur le mur, depuis le début (19) !
// C'est le Grand Caméléon, champion de cache-cache : personne ne l'a jamais trouvé, et pour une fois il voudrait bien perdre (20).
// Pendant ce temps, la poule de la forge essaie toutes les pièces comme nid (6, 16).
// Silhouettes = images : enclume à corne, lettre cornée, soufflet, gants, escalier de notes, louche, tenailles, brochette, fanion, armure, colimaçon, visière de travers,
// cloche, meule dans son bac, bourse, bottes, fourneau, grelot fendu, mur de briques, caméléon à la queue enroulée (l'étui du 11 était pour elle).
// Caisses : les manchettes des gants (4) et le nez de la visière (12). Gelée retirée des niveaux 2, 9 et 19 pour laisser voir le chocolat, les lampions et la peinture. Un seul géant, vivant : le client qui se promène sur le mur (19).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['vases', 'keys'],
  couleurs: { cadre: '#d5e8ee', ombre: '#23485a', panneau: '#6b9db0', ciel: '#fff2e6', ciel2: '#ffd6bd', sol: '#a98579', contour: '#2f6276', carte: ['#a9d0dc', '#5e95ab'] },
  // une enclume chauffée à l'orange : la table et sa corne, la taille étroite, le socle sombre
  embleme: '<path d="M40 52H70Q66 66 78 76H30Q44 66 40 52Z" fill="#d9541a" INK/><path d="M2 26H30V18H96V44Q84 56 66 56H42Q14 54 2 26Z" fill="#ff8a2b" INK/><path d="M20 74H88V92H20Z" fill="#46325a" INK/><path d="M38 28H86" fill="none" stroke="#fff0c4" stroke-width="7" stroke-linecap="round"/>',
};
export default [
  // --- La lettre du matin ---
  { nom: 'Bonjour, vieille enclume', idee: 'La taille de l\'enclume est couverte de suie : frotte-la, puis vide les deux bacs de trempe, rouge à gauche, vert à droite.', couleurs: 5, coups: 18, buts: { vases: true, jelly: true },
    en: 'Good Morning, Old Anvil', conte: ['Escarbille allume la forge. L\'enclume est froide, grognon, et veut son café.', 'Escarbille lights the forge. The anvil is cold, grumpy, and wants its coffee.'],
    plan: [
      _, _, _, _,
      ' ________',
      '  ______ ',
      '   ____  ',
      '   ____  ',
      '  ______ ',
      'aaa___ddd',
      'aaa___ddd'],
    fond: [N, N, N, N, '...JJJJ..', '...JJJJ..', '...JJJJ..', '...JJJJ..', '...JJJJ..', '...JJJ...', '...JJJ...'] },

  { nom: 'L\'encre coule encore', idee: 'Une grosse tache grimpe sur la page : grignote-la vite, puis fais rouler le wagon du courrier le long de la marge.', couleurs: 5, coups: 17, rails: [[[1, 1], [1, 5], [7, 5], [7, 3], [4, 3]]], buts: { choco: true, rails: true },
    en: 'The Ink Is Still Running', conte: ['« Une armure, pour ce soir ! » Et la signature ? Une énorme tache au cacao.', '"A suit of armour, by tonight!" And the signature? One huge cocoa blot.'],
    plan: [
      '______   ',
      '_______  ',
      '________ ',
      _, _, _, _,
      '__XXXXXXX',
      'XXXXXXXXX',
      'XXXXXXXXX',
      'XXXXXXXX '] },

  { nom: 'Le grand soufflet s\'essouffle', idee: 'L\'air est enfermé dans le ventre du soufflet : attrape une clé de chaque côté, et les bulles fileront vers le bec.', couleurs: 5, coups: 22, buts: { keys: true, bubbles: true, jelly: true },
    en: 'The Big Bellows Is Out of Breath', conte: ['Pfff… Le soufflet a avalé ses clés. Il dit que c\'est pour le fer.', 'Pfff… The bellows has swallowed its keys. It says it needed the iron.'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      'KUUUUUUUK',
      ' _______ '],
    fond: [N, N, N, N, N, 'JJJJJJJJJ', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N],
    sur: [N, N, N, N, N, N, 'KK.....KK', 'KK.....KK', 'KK.....KK', N, N] },

  // --- Des mesures bizarres ---
  { nom: 'Des gants fourrés au hérisson', idee: 'Les hérissons dorment au fond des manchettes : ouvre une manchette, vise ceux qui sont réveillés, puis passe à l\'autre main.', couleurs: 5, coups: 26, buts: { hedgehogs: true, crates: true },
    en: 'Hedgehog-Lined Gloves', conte: ['Premier indice : deux doigts par main. Et la doublure ronfle.', 'First clue: two fingers on each hand. And the lining is snoring.'],
    plan: [
      '_ _   _ _',
      '_ _   _ _',
      '___   ___',
      _, _, _, _,
      '333___333',
      '333___333',
      'hHh___HhH',
      'HhH___hHh'] },

  { nom: 'Do, mi, sol en escalier', idee: 'Les grelots durs comme des noix sont tous à droite, sous les grilles : joue sur la marche de gauche, le miroir frappe aussi en face.', couleurs: 5, coups: 17, miroir: true, buts: { cages: true, nuts: true },
    en: 'Do, Mi, Sol Up the Stairs', conte: ['Il veut des grelots partout. « Qu\'on m\'entende arriver de très loin ! »', 'He wants jingle bells everywhere. "Let them hear me from miles away!"'],
    plan: [
      '___      ',
      '___      ',
      '______   ',
      _, _, _, _, _,
      '_____NNNN',
      '_____NNNN',
      '_____NNNN'],
    sur: [N, N, N, N, N, N, '.....KKKK', 'KKKK.KKKK', N, N, N] },

  { nom: 'La louche est déjà prise', idee: 'La poule trône au milieu du caramel : choisis la couleur des bonbons changeants pour jouer tout contre son nid.', couleurs: 5, coups: 23, poules: [[3, 5]], buts: { golden: 15, collect: { 2: 60 } },
    en: 'The Ladle Is Taken', conte: ['Le caramel est prêt, mais une poule y couve. « Cot », confirme-t-elle.', 'The caramel is ready, but a hen is nesting in it. "Cluck," she confirms.'],
    plan: [
      '      ___',
      '      ___',
      '      ___',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, N, N, '.mm..mm..', '.mm..mm..', '.mmmmmm..', N, N, N] },

  // 7. DIFFICILE
  { nom: 'Lâchez cette plaque, les tenailles !', idee: 'Le caramel part des mâchoires, passe par la vis toute mince du milieu et doit couler jusqu\'au bout des deux manches encrassés.', couleurs: 5, coups: 24, buts: { jam: 62, jelly: true },
    en: 'Let Go of That Plate, Tongs!', conte: ['Les tenailles serrent la plaque et boudent. On tire. Elles tirent aussi.', 'The tongs grip the plate and sulk. We pull. They pull back.'],
    plan: [
      ' __   __ ',
      '___   ___',
      '___   ___',
      '____ ____',
      ' _______ ',
      '  _____  ',
      ' _______ ',
      '____ ____',
      '___   ___',
      '___   ___',
      '___   ___'],
    fond: ['.cc...cc.', '.cc...cc.', N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'] },

  // 8. REPOS
  { nom: 'Trois chamallows en brochette', idee: 'Une pause : gonfle les ballons au cœur de chaque chamallow, leur souffle nettoie le sucre brûlé tout autour.', couleurs: 5, coups: 20, buts: { balloons: true, jelly: true },
    en: 'Three Marshmallows on a Stick', conte: ['On ne forge pas le ventre vide. Le premier est doré, le deuxième est parti.', 'No forging on an empty tummy. The first is golden, the second is gone.'],
    plan: [
      ' _______ ',
      _,
      ' _______ ',
      '   ___   ',
      ' _______ ',
      '___OOO___',
      ' _______ ',
      '   ___   ',
      ' _______ ',
      '___OOO___',
      ' _______ '],
    fond: [N, N, N, N, '.jjjjjjj.', 'jjj...jjj', '.jjjjjjj.', N, '.JJJJJJJ.', 'JJJ...JJJ', '.JJJJJJJ.'] },

  { nom: 'En vert ! Non, en rose !', idee: 'Un grand fanion pour essayer la couleur : va allumer les lampions jusque dans sa pointe et tout en bas du mât, derrière les grilles, et les abeilles gardent le passage.', couleurs: 5, coups: 20, buts: { lamps: true, flies: true, collect: { 3: 80, 1: 80 } },
    en: 'Make It Green! No, Pink!', conte: ['Deuxième lettre : en vert. Troisième : en rose. La quatrième est à pois.', 'Second letter: in green. Third: in pink. The fourth one has polka dots.'],
    plan: [
      '___      ',
      '_____    ',
      '_______  ',
      _,
      '______LLL',
      '______LLL',
      _,
      '_______  ',
      '_______  ',
      'LLLL_    ',
      '_____    '],
    sur: [N, N, N, '......KKK', N, N, 'bbbbbbKKK', 'bbbbbb...', 'KKKK.....', N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'L\'armure debout sur son pied', idee: 'Le plastron est dans la vapeur : lève-la avec du bleu, et garde des bonbons spéciaux pour les boulons du ventre et du socle.', couleurs: 5, coups: 26, buts: { tins: true, jelly: true },
    en: 'The Armour Stands Tall', conte: ['Elle tient debout ! Elle brille ! Elle fume un peu. Qui peut bien porter ça ?', 'It stands! It shines! It smokes a little. Who on earth could wear this?'],
    plan: [
      '   ___   ',
      '   ___   ',
      _, _, _,
      '_ _____ _',
      '_ _TTT_ _',
      '_ _____ _',
      '   ___   ',
      ' _______ ',
      ' TT___TT '],
    fond: [N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N, N, N, N, N],
    brume: { compte: [[4, 17]], zone: [N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N] } },

  { nom: 'Un étui en colimaçon', idee: 'Un coffre à l\'entrée, un à la sortie, des fioles roses en bas et des bleues tout au cœur : fais le tour, ou envoie un bonbon spécial droit au centre ?', couleurs: 5, coups: 30, coffres: [[4, 0, [0, 2]], [6, 9, [1, 3]]], buts: { chests: true, vases: true },
    en: 'A Case Shaped Like a Snail', conte: ['« Et un étui bien enroulé, pour ma queue. » Pardon ? Pour sa QUEUE ?', '"And a nice curly case, for my tail." Pardon? For his TAIL?'],
    plan: [
      _, _,
      '__     __',
      '__ eee __',
      '__ eee __',
      '__ ___ __',
      '__ ______',
      '__ ______',
      '__       ',
      _,
      'bbbb_____'] },

  { nom: 'Un œil en haut, un œil en bas', idee: 'La suie gagne les deux joues de la visière : passe par le haut, ou casse le nez de caisses pour l\'attaquer de l\'intérieur.', couleurs: 5, coups: 23, buts: { choco: true, crates: true },
    en: 'One Eye Up, One Eye Down', conte: ['La visière est de travers ? Non, c\'est la mesure. Deux fois vérifiée.', 'Is the visor crooked? No, those are the measurements. Checked twice.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '__  _____',
      '__  _____',
      '_____  __',
      '_____  __',
      _,
      'XXX___XXX',
      'XXX333XXX',
      'XXX333XXX',
      ' XX333XX '] },

  // 13. DIFFICILE
  { nom: 'Chut, on ne la réveille pas !', idee: 'Les clés sont dans le battant, tout en bas : éteins les mèches des épaules avant de descendre par les bords.', couleurs: 5, coups: 19, meche: 9, buts: { keys: true, timers: true, jelly: true },
    en: 'Shh, Don\'t Wake Her!', conte: ['La grosse cloche dort. Tout le monde marche sur la pointe des sabots.', 'The big bell is asleep. Everyone walks on the tips of their clogs.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _GGGGG_ ',
      '__GGGGG__',
      '__GGGGG__',
      _,
      '   KKK   '],
    sur: [N, N, N, '.tt...tt.', '.tt...tt.', N, N, 'KK.....KK', 'KK.....KK', '..KKKKK..', N],
    fond: [N, N, N, N, N, '.JJJJJJJ.', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N] },

  // 14. REPOS
  { nom: 'La meule se rafraîchit', idee: 'Une pause au frais : les hérissons polisseurs bouchent le bac, réveille le passage et les bulles feront le tour de la meule.', couleurs: 5, coups: 22, buts: { bubbles: true, hedgehogs: true },
    en: 'The Grindstone Cools Off', conte: ['Pour bien polir, il faut des piquants. Les hérissons sont payés à l\'heure.', 'Good polishing takes prickles. The hedgehogs are paid by the hour.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '___   ___',
      '___   ___',
      '___   ___',
      _,
      ' hHhHhHh ',
      '_HhHhHhH_',
      '_UUUUUUU_',
      ' UUUUUUU '] },

  // --- Le client se précise ---
  { nom: 'Il paie en vieilles noix', idee: 'Deux médailles dorment au fond de la bourse, sous les noix : casse les noix deux coups de suite, puis gratte jusqu\'à l\'or.', couleurs: 5, coups: 23, tresors: [[1, 8, 3, 2], [5, 8, 3, 2]], buts: { nuts: true, treasures: true, jelly: true },
    en: 'He Pays in Old Walnuts', conte: ['Le paiement arrive : quatorze noix et deux médailles. « Champion de… » C\'est effacé.', 'Payment arrives: fourteen nuts and two medals. "Champion of…" The rest is faded.'],
    plan: [
      '__ ___ __',
      ' _______ ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      '_NNNNNNN_',
      '_NNNNNNN_',
      _, _,
      ' _______ '],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N] },

  { nom: 'La botte gauche est habitée', idee: 'La poule a déménagé dans la botte gauche, et la droite est cousue de grilles : partage tes coups, une botte n\'aide pas l\'autre.', couleurs: 5, coups: 30, poules: [[1, 6]], buts: { golden: 6, cages: true, jelly: true },
    en: 'The Left Boot Is Occupied', conte: ['Les bottes sont prêtes. La poule en a pris une. Elle a signé le bail.', 'The boots are ready. The hen has taken one. She has signed the lease.'],
    plan: [
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' ___ ___ ',
      ' ___ ___ ',
      ' ___ ___ ',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____'],
    sur: [N, N, N, N, N, N, N, '.....kkkk', '.....KKKK', N, N],
    fond: [N, N, N, N, N, N, N, N, N, 'jjjj.jjjj', 'jjjj.jjjj'] },

  // 17. SUPER DIFFICILE
  { nom: 'Le heaume passe au fourneau', idee: 'Le caramel descend de la cheminée, le tapis l\'éparpille, et les ballons rougeoient sous la bouche du four : va les gonfler sans perdre de vue les abeilles des deux piliers.', couleurs: 5, coups: 20, tapis: [[4, 1]], buts: { jam: 69, balloons: true, flies: true },
    en: 'The Helmet Goes in the Furnace', conte: ['Dernière pièce au four ! Thermostat : volcan. Durée : le temps d\'une chanson.', 'Last piece in the oven! Heat setting: volcano. Time: one whole song.'],
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      '__     __',
      '__     __',
      '__OOOOO__',
      '__OOOOO__'],
    fond: ['...ccc...', '...ccc...', N, N, N, N, N, N, N, N, N],
    sur: [N, N, N, N, N, 'bbb...bbb', 'bbb...bbb', 'bb.....bb', 'bb.....bb', N, N] },

  // 18. REPOS
  { nom: 'Ding, dong, grelin !', idee: 'Une pause en musique : les cerises roulent dans le grelot, évite de les laisser au-dessus de la fente et fais briller la ceinture.', couleurs: 5, coups: 21, cerises: 6, buts: { cherries: 6, jelly: true },
    en: 'Ding, Dong, Jingle!', conte: ['On secoue le grelot. Il manque la bille ? Une cerise fera l\'affaire.', 'We shake the jingle bell. No bead inside? A cherry will do nicely.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '____ ____',
      '____ ____',
      ' ___ ___ ',
      '  __ __  '],
    fond: [N, N, N, N, 'JJJJJJJJJ', 'jjjjjjjjj', N, N, N, N, N] },

  { nom: 'Mais où est le client ?', idee: 'Cette enclume sur le mur… elle a bougé ! Suis-la d\'un côté à l\'autre, fais remonter sa traînée de peinture jusqu\'en haut et allume les lampions pour ne plus la perdre.', couleurs: 5, coups: 23, geants: [[2, 4, 2, 2, 8, 'marche']], buts: { giants: true, lamps: true, jam: 70 },
    en: 'But Where Is the Client?', conte: ['Personne ne vient. Tiens, depuis quand y a-t-il une enclume sur le mur ?', 'Nobody comes. Wait, since when has there been an anvil on the wall?'],
    plan: [
      '_______  ',
      '_______  ',
      '  _______',
      '  _______',
      '_______  ',
      '_______  ',
      '  LLLLL__',
      '  LLLLL__',
      '_______  ',
      '_______  ',
      '  _______'],
    fond: [N, N, N, N, N, N, N, N, N, N, '......ccc'] },

  // 20. GARDIEN
  { nom: 'Le Grand Caméléon veut perdre', idee: 'Ses deux yeux sont des coffres, sa queue est pleine de boulons et sa patte de peinture : ouvre les yeux pour gagner des bonbons spéciaux, et sers-t\'en en bas.', couleurs: 5, coups: 22, coffres: [[2, 3, [0, 2, 4]], [6, 3, [1, 3, 4]]], buts: { boss: 24, chests: true, tins: true, jelly: true },
    en: 'The Great Chameleon Wants to Lose', conte: ['Trente ans de cache-cache, jamais trouvé ! « Trouvé », dit Escarbille. Il pleure de joie.', 'Thirty years of hide-and-seek, never found! "Found you," says Escarbille. He beams.'],
    plan: [
      '   ____  ',
      '  ______ ',
      ' ________',
      _, _, _, _, _,
      '__     TT',
      '__ TTT TT',
      '__ __TTTT'],
    fond: [N, N, N, N, N, N, N, 'JJ.......', 'JJ.......', 'JJ.......', 'JJ.......'] },
];
