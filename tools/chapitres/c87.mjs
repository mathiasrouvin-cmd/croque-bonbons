// Chapitre 87 « Opéra Moka » (1721 à 1740) : l'air qui ne voulait pas finir.
// À l'Opéra Moka, la chaudière à café sert aussi d'orgue : on l'appelle le Grand Percolateur. Ce matin, en chauffant, il fredonne un petit air de rien du tout (1721).
// L'air colle à l'oreille (1722) : le piano l'attrape (1723), la harpe (1724), le trombone (1725), la chorale (1726), et plus personne ne sait jouer autre chose !
// La cheffe Eudoxie et Gédéon, le garçon de café, essaient tout : la note la plus haute de la Chantillini (1727), une demi-pause (1728), le coton (1729).
// Rien à faire, l'orchestre entier le joue (1730), le gâteau aussi (1731), la contrebasse dans son étui (1732), en canon (1733), le disque (1734), le public du poulailler (1735),
// les cafetières (1736), et tout le monde à la fois (1737). Alors Eudoxie lève un doigt et écoute (1738). L'air ne finit jamais… parce que deux gouttes de café,
// tombées devant la dernière barre, ont fabriqué un signe de reprise (1739) ! On les essuie, et le Percolateur joue enfin l'accord final (1740). Un beau silence. « Bis ! »
// Silhouettes = images : tout ce qui est cité ci-dessus, jamais deux fois la même. Bulles = la vapeur, prisons = les notes collées, chocolat = l'air qui colle, brume = le coton et le silence.
// Caisses : le buffet de cristal (1727), les trois voix du canon (1733), la dernière barre (1739). Géant : le couvercle du piano (1723), un seul.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['balloons', 'cage'],
  couleurs: { cadre: '#ffdfae', ombre: '#5e1526', panneau: '#b3405a', ciel: '#fff5e4', ciel2: '#f7d2c6', sol: '#d29a7c', contour: '#8a2a40', carte: ['#ffd39a', '#dc7f86'] },
  // une cafetière italienne : couvercle à bouton, haut évasé et son bec, taille de laiton, bas évasé, une anse noire
  embleme: '<path d="M70 24H92V58H80V36H70Z" fill="#33202b" INK/><path d="M22 18H74L66 52H34L28 34 10 26Z" fill="#eef4fa" INK/><path d="M34 60H66L78 94H22Z" fill="#eef4fa" INK/><rect x="29" y="49" width="42" height="13" rx="4" fill="#ff9d2e" INK/><path d="M26 18Q50 2 74 18Z" fill="#a9bccd" INK/><circle cx="50" cy="8" r="6" fill="#33202b" INK/><path d="M52 24V41M52 24L62 29" fill="none" INK/><circle cx="47" cy="42" r="5" fill="#3a1024"/><path d="M40 68L33 87" fill="none" stroke="#a9bccd" stroke-width="6" stroke-linecap="round"/>',
};
export default [
  // --- L'air s'échappe ---
  { nom: 'Le premier café fredonne', idee: 'Deux réservoirs à cadenas et de la vapeur au fond : le miroir joue des deux côtés à la fois, ouvre l\'un en travaillant sur l\'autre.', couleurs: 5, coups: 17, miroir: true, coffres: [[1, 3, [0, 1, 3]], [6, 3, [1, 2, 4]]], buts: { bubbles: true, chests: true, jelly: true },
    en: 'The First Coffee Hums', conte: ['Neuf heures à l\'Opéra. Le Grand Percolateur chauffe, et il fredonne : la, la-la…', 'Nine o\'clock at the Opera. The Great Percolator warms up, humming: la, la-la…'],
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      ' UUUUUUU ',
      'UUUUUUUUU',
      'UUUUUUUUU'],
    fond: [N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.', '.JJJJJJJ.', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  { nom: 'Deux croches bien collantes', idee: 'Les deux notes sont collées par la tête : gonfle les ballons au bout des queues, leur souffle décroche tout autour.', couleurs: 5, coups: 20, buts: { cages: true, balloons: true },
    en: 'Two Very Sticky Quavers', conte: ['Deux notes seulement, mais elles collent à l\'oreille. Gédéon les a déjà sur la langue.', 'Only two notes, but they stick in your ear. Gédéon already has them on his tongue.'],
    plan: [
      ' ________',
      ' ________',
      ' ________',
      ' ___  ___',
      ' ___  ___',
      ' ___  ___',
      '____ ____',
      '_OO_ _OO_',
      '____ ____',
      '____ ____',
      ' __   __ '],
    sur: [N, N, N, N, N, N, 'KKKK.KKKK', 'K..K.K..K', 'KKKK.KKKK', 'KKKK.KKKK', N] },

  { nom: 'Le piano à queue remue la queue', idee: 'Le gros coussin bloque la caisse du piano : chasse les notes qui sautillent sur les touches, puis tape dessus par le clavier.', couleurs: 5, coups: 22, geants: [[2, 4, 3, 2, 8]], buts: { flies: true, giants: true, jelly: true },
    en: 'The Grand Piano Wags Its Tail', conte: ['On a mis un coussin dans le piano pour l\'étouffer. Il joue quand même, en éternuant.', 'We stuffed a cushion in the piano to hush it. It plays on, sneezing.'],
    plan: [
      ' ___     ',
      '_____    ',
      '______   ',
      '______   ',
      '_______  ',
      '________ ',
      _, _, _,
      '__ ___ __',
      '__ ___ __'],
    sur: [N, N, N, N, N, N, 'bbbbbbbbb', 'bbbbbbbbb', N, N, N],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ'] },

  { nom: 'La harpe a la chair de poule', idee: 'Trois trésors dorment sous la mousse des cordes : suis la courbe du haut pour descendre jusqu\'à la pointe.', couleurs: 5, coups: 21, tresors: [[3, 3, 2, 3], [5, 3, 2, 3], [3, 7, 3, 2]], buts: { treasures: true, jelly: true },
    en: 'The Harp Has Goosebumps', conte: ['Une corde, puis deux, puis quarante-sept. La harpe a attrapé l\'air, et le frisson.', 'One string, then two, then forty-seven. The harp caught the tune, and the shivers.'],
    plan: [
      '__     __',
      '____ ____',
      _,
      '_ _______',
      '_ _______',
      '_ ______ ',
      '_ ______ ',
      '_ _____  ',
      '_______  ',
      '______   ',
      '_____    '],
    fond: [N, N, N, '..JJJJJJJ', '..JJJJJJJ', '..JJJJJJ.', '..JJJJJJ.', '..JJJJJ..', '..JJJJJ..', 'JJJJJJ...', 'JJJJJ....'] },

  { nom: 'La coulisse du trombone', idee: 'Le petit train descend la coulisse, prend le virage et remonte : joue contre ses rails, et garde des bonbons spéciaux pour les bagues en fer.', couleurs: 5, coups: 21, rails: [[[2, 3], [2, 8], [6, 8], [6, 3]]], buts: { rails: true, tins: true, jelly: true },
    en: 'The Trombone\'s Slide', conte: ['Le trombone pousse la coulisse si loin qu\'on lui apporte son café par le train.', 'The trombone slides out so far that his coffee has to be sent over by train.'],
    plan: [
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      '____ ____',
      _, _, _,
      '_TT___TT_',
      ' _______ '],
    fond: [N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.....JJ', N, N] },

  { nom: 'La chorale ouvre grand la bouche', idee: 'Les choristes changent de voix à chaque coup : profite d\'eux pour racler la langue de chocolat avant qu\'elle ne déborde.', couleurs: 5, coups: 24, buts: { choco: true, special: { r: 6 } },
    en: 'The Choir Opens Wide', conte: ['« Ne chantez surtout pas ! » Toute la chorale répond : « La, la-la… »', '"Whatever you do, don\'t sing!" The whole choir replies: "La, la-la…"'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '__     __',
      '__     __',
      '___   ___',
      '_XXXXXXX_',
      'XXXXXXXXX',
      ' XXXXXXX ',
      '  XXXXX  '],
    sur: [N, N, '..mmmmm..', '..mmmmm..', N, N, N, N, N, N, N] },

  // --- On essaie tout ---
  // 7. DIFFICILE
  { nom: 'Le contre-ut de la Chantillini', idee: 'Le cristal est rangé en deux piles dorées : ouvre le milieu de la robe pour frapper les noix deux fois de suite.', couleurs: 5, coups: 25, buts: { nuts: true, crates: true, jelly: true },
    en: 'La Chantillini\'s High C', conte: ['La diva veut couvrir l\'air avec sa plus haute note. Le buffet compte ses verres.', 'The diva will drown the tune with her highest note. The buffet counts its glasses.'],
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _, _,
      ' _______ ',
      ' _______ ',
      '_________',
      '33NNNNN33',
      '33NNNNN33',
      '33_____33'],
    fond: [N, N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'] },

  // 8. REPOS
  { nom: 'Une demi-pause a l\'air d\'un chapeau', idee: 'Une pause : le sirop part du ruban et descend jusqu\'au bord, la poule de Gédéon couve dans la coiffe.', couleurs: 5, coups: 19, poules: [[4, 2]], buts: { jam: 60, golden: 12 },
    en: 'A Half Rest Looks Like a Hat', conte: ['Sur la partition, ce petit chapeau veut dire : chut. La poule s\'installe dedans.', 'On the score, this little hat means: hush. The hen makes herself at home in it.'],
    plan: [
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      _, _, _, _],
    fond: [N, N, N, N, N, '..ccccc..', N, N, N, N, N] },

  { nom: 'Du coton dans les oreilles', idee: 'Un gros tampon de coton dans chaque oreille, chacun sa couleur : lequel retirer d\'abord pour frotter ce qu\'il cache ?', couleurs: 5, coups: 25, buts: { jelly: true, special: { w: 3 } },
    en: 'Cotton in Our Ears', conte: ['Du coton dans les oreilles ! Hélas, l\'air était déjà entré. Il est enfermé avec nous.', 'Cotton in our ears! Alas, the tune was already in. Now it is locked in with us.'],
    plan: [
      '  _____  ',
      _, _,
      '___ _ ___',
      _, _, _, _,
      ' __   __ ',
      '  _____  ',
      '   ___   '],
    fond: [N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N, '..JJJJJ..', '...JJJ...'],
    brume: { compte: [[1, 13], [3, 13]], zone: [N, N, N, '11.....22', '11.....22', '11.....22', '11.....22', N, N, N, N] } },

  // 10. LE GRAND TABLEAU
  { nom: 'Soixante musiciens, un seul air', idee: 'Vu du balcon, l\'orchestre s\'ouvre en éventail : archets rouges à gauche, bleus à droite, et les hérissons aux timbales dorment entre deux coups.', couleurs: 5, coups: 22, buts: { vases: true, hedgehogs: true },
    en: 'Sixty Players, One Tune', conte: ['Eudoxie lève sa baguette. Soixante musiciens promettent d\'être sages. La, la-la !', 'Eudoxie raises her baton. Sixty players promise to behave. La, la-la!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      'aa_____ee',
      'aaa___eee',
      'aaa___eee',
      'aaa___eee',
      ' aahHhee ',
      '  HhHhH  ',
      '   hHh   '] },

  // --- Même les gâteaux ---
  { nom: 'L\'opéra, c\'est aussi un gâteau', idee: 'La couche de crème glisse d\'un cran à chaque coup : étale la confiture sur toute la part, et rallume les bougies pendant que la mousse monte en bulles.', couleurs: 5, coups: 21, tapis: [[4, 1]], buts: { lamps: true, bubbles: true, jam: 78 },
    en: 'Opera Is Also a Cake', conte: ['On pose le gâteau opéra sur la table. Ses bougies clignotent en mesure. Oh non.', 'The opera cake is brought to the table. Its candles are blinking in time. Oh no.'],
    plan: [
      '_   _   _',
      '_   _   _',
      '__ ___ __',
      _, _,
      'LLL___LLL',
      '_________',
      _,
      'UUUUUUUUU',
      'UUULLLUUU',
      'UUULLLUUU'],
    fond: [N, N, N, N, N, N, 'ccccccccc', 'ccccccccc', N, N, N] },

  { nom: 'La contrebasse boude dans son étui', idee: 'L\'étui est fermé à clé par le ventre : gonfle les ballons de la taille pour atteindre les clés, ficelées dans les hanches.', couleurs: 5, coups: 26, buts: { keys: true, balloons: true, jelly: true },
    en: 'The Double Bass Sulks in Its Case', conte: ['La contrebasse s\'est enfermée pour ne plus jouer. On l\'entend ronronner : la, la-la…', 'The double bass locked itself in so as not to play. We can hear it purr: la, la-la…'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      ' _O___O_ ',
      _,
      '_O_GGG_O_',
      '___GGG___',
      'K__GGG__K',
      ' _______ '],
    sur: [N, N, N, N, N, N, N, N, 'KKK...KKK', '.KK...KK.', '.KK...KK.'],
    fond: [N, N, '.JJ...JJ.', '.JJ...JJ.', N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJJJJJJJJ', '.JJJJJJJ.'] },

  // 13. DIFFICILE
  { nom: 'En canon, à trois voix', idee: 'La même phrase trois fois, chacun part une marche plus bas : libère la première voix, elle nourrit la suivante.', couleurs: 5, coups: 24, buts: { cages: true, crates: true },
    en: 'A Round in Three Voices', conte: ['En canon ! Le premier part, le deuxième le rattrape, le troisième cherche la sortie.', 'In a round! The first one starts, the second catches up, the third looks for the door.'],
    plan: [
      '____     ',
      '____     ',
      '______   ',
      '______   ',
      _, _, _,
      _, 
      '222______',
      '   222___',
      '      222'],
    sur: [N, N, N, 'KKK......', 'KKK......', '...KKK...', '...KKK...', '...KKK...', '......KKK', '......KKK', N] },

  // 14. REPOS
  { nom: 'Ce disque est rayé', idee: 'Une pause ronde : deux coffres de part et d\'autre du trou, un peu de mousse dans le sillon, on tourne et on ouvre.', couleurs: 5, coups: 19, coffres: [[1, 4, [0, 1]], [6, 4, [2, 3]]], buts: { chests: true, jelly: true },
    en: 'This Record Is Scratched', conte: ['Un disque, pour changer d\'air ! Il saute. Il saute. Il saute. Il saute. Il saute.', 'A record, for a change of tune! It skips. It skips. It skips. It skips. It skips.'],
    plan: [
      '   ___   ',
      ' _______ ',
      ' _______ ',
      _,
      '____ ____',
      '___   ___',
      '____ ____',
      _,
      ' _______ ',
      ' _______ ',
      '   ___   '],
    fond: [N, '.JJJJJJJ.', '.JJJJJJJ.', N, N, N, N, 'JJ.....JJ', '.JJJJJJJ.', '.JJJJJJJ.', '...JJJ...'] },

  { nom: 'Le poulailler jette des cerises', idee: 'Les cerises tombent des balcons et ne passent pas par les bords : guide-les vers le parterre, entre les notes qui bourdonnent.', couleurs: 5, coups: 22, cerises: 6, buts: { cherries: 6, flies: true, jelly: true },
    en: 'The Gallery Throws Cherries', conte: ['Tout en haut, au poulailler, le public chante aussi. Et il jette des cerises. Merci.', 'Up in the gallery, the audience sings along. And it throws cherries. Thank you.'],
    plan: [
      _, _,
      ' _______ ',
      _, _,
      ' _______ ',
      _, _,
      '  _____  ',
      '  _____  ',
      '  _____  '],
    sur: [N, N, N, 'bbbbbbbbb', 'bbbbbbbbb', '..bbbbb..', N, N, N, N, N],
    fond: [N, N, N, 'JJ.....JJ', 'JJ.....JJ', '.JJJJJJJ.', 'JJJJJJJJJ', 'JJJJJJJJJ', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'] },

  { nom: 'Six cafetières sifflent en chœur', idee: 'La vapeur monte dans le ventre de la cafetière : refroidis les six mèches, puis frappe la plaque en fer à coups de bonbons spéciaux.', couleurs: 5, coups: 22, meche: 9, buts: { timers: true, tins: true },
    en: 'Six Coffee Pots Whistle Along', conte: ['Tuuut ! En cuisine, les cafetières font les chœurs. Gédéon coupe le gaz et le son.', 'Toot! In the kitchen, the coffee pots sing backup. Gédéon turns off the gas and the noise.'],
    plan: [
      '   __    ',
      '_______  ',
      ' ________',
      ' ______ _',
      ' ______ _',
      '  _____ _',
      '  _______',
      ' _______ ',
      ' _______ ',
      'II_____II',
      'II_____II'],
    sur: [N, N, '..t..t...', N, '..t..t...', N, N, '..t...t..', N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Tutti ! Et plus personne ne s\'arrête', idee: 'La grosse caisse mène la danse : contiens le chocolat du cadre, étale le sirop de la peau, et garde deux coups de suite pour les noix du fond.', couleurs: 5, coups: 23, buts: { choco: true, nuts: true, jam: 78 },
    en: 'Tutti! And Nobody Can Stop', conte: ['Le piano, la diva, les cafetières, la grosse caisse : tous ensemble ! Et l\'ouvreuse.', 'The piano, the diva, the coffee pots, the bass drum: all together! And the usher.'],
    plan: [
      '  _____  ',
      _, _, _,
      'XX_____XX',
      'XX_____XX',
      'XX_____XX',
      'XXNNNNNXX',
      ' XNNNNNX ',
      ' XNNNNNX ',
      'XX     XX'],
    fond: [N, N, N, N, '..ccccc..', '..ccccc..', '..ccccc..', N, N, N, N] },

  // --- On écoute ---
  // 18. REPOS
  { nom: 'Le doigt levé d\'Eudoxie', idee: 'Une pause : un arc, un point dessous, c\'est un point d\'orgue. Lève le silence avec du bleu, les œufs d\'or sont pour toi.', couleurs: 5, coups: 25, poules: [[0, 3], [7, 3]], buts: { golden: 6, jelly: true },
    en: 'Eudoxie Raises One Finger', conte: ['Eudoxie lève un doigt. Tout se tait. Elle écoute : mais… cet air ne finit jamais !', 'Eudoxie raises one finger. Silence. She listens: why… this tune never ends!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '_________',
      '__     __',
      '__ ___ __',
      '__ ___ __',
      '   ___   ',
      '   ___   '],
    fond: [N, N, N, '..jjjjj..', '..jjjjj..', N, N, '...jjj...', '...jjj...', N, N],
    brume: { compte: [[4, 13]], zone: [N, N, '..11111..', '..11111..', '..11111..', N, N, N, N, N, N] } },

  { nom: 'Deux petits points de trop', idee: 'Deux gouttes devant la dernière barre, et la fin devient une reprise : essuie les points, puis perce la barre dorée et la grosse barre du bas.', couleurs: 5, coups: 18, buts: { eggs: true, crates: true, jelly: true },
    en: 'Two Little Dots Too Many', conte: ['Deux gouttes de café devant la dernière barre ! C\'est un signe de reprise. On essuie.', 'Two drops of coffee by the final bar! They make a repeat sign. Quick, wipe them.'],
    plan: [
      _, _, _,
      '  _____  ',
      '  _____  ',
      'FFF___FFF',
      'FFF___FFF',
      'FFF___FFF',
      '333333333',
      'FFFFFFFFF',
      'FFFFFFFFF'],
    fond: [N, N, 'JJJJJJJJJ', '..JJJJJ..', '..JJJJJ..', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 20. GARDIEN
  { nom: 'L\'accord final du Percolateur', idee: 'Souffle dans ses tuyaux à coups de bonbons spéciaux, vide ses robinets rouges et jaunes, et allume tous ses voyants.', couleurs: 5, coups: 24, buts: { boss: 20, vases: true, lamps: true, hedgehogs: true },
    en: 'The Percolator\'s Final Chord', conte: ['Pom, pom, POM ! Quel beau silence. Et au fond de la salle, quelqu\'un crie : « Bis ! »', 'Pom, pom, POM! What a lovely silence. Then, from the back row, a voice: "Encore!"'],
    plan: [
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _,
      'aa_____cc',
      'aa_____cc',
      'aaLLLLLcc',
      ' _LLLLL_ ',
      ' hHh_hHh ',
      ' HhH_HhH '] },
];
