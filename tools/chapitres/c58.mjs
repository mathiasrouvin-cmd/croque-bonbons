// Chapitre 58 « Jungle Kiwi » (1141 à 1160) : qui chante la nuit ?
// Les œufs de Tico le toucan refusent d'éclore : ils attendent la berceuse qu'on entend chaque nuit dans la jungle, et qui s'arrête dès qu'on approche.
// Tico essaie d'abord tout ce qu'il a : la radio, une harpe de lianes (1-2). Puis il interroge les témoins, tous très lents ou très endormis : le tapir, les maracas pleines
// d'abeilles, la rainette, les lucioles (3-6). Une longue queue noire dépasse des feuilles (7) ! Le kiwi, une banane pour la route (8-9), Tico chante lui-même : catastrophe (10).
// Le capybara fait traverser (11), le paresseux répond enfin (12), on prépare un orchestre : la flûte, la guitare (13-14). Dans la vieille pyramide, l'écho garde l'air (15-16),
// le boa barre la sortie (17). Petit matin sous le grand arbre (18), répétition (19), et la chanteuse, une panthère affreusement timide, ose enfin (20).
// Silhouettes = images : radio à antenne, harpe, tapir de profil, maraca, rainette, feuille trouée, feuillage et queue, oiseau kiwi, banane, toucan, capybara et ses bagages,
// paresseux sous sa branche, flûte de Pan, guitare, masque à plumes, pyramide, boa en lacets, arbre parasol, trompette, tête de panthère.
// Boîtes en fer = les piles, le bec, le museau ; lampions = les lucioles ; prisons = les lianes, qui nouent aussi la feuille (6), la porte (16) et le boa (17) ; chocolat = la gadoue. Caisses : le pied de la harpe (2). Géants : 3 et 5.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export const habillage = {
  vedettes: ['lamps', 'tins'],
  couleurs: { cadre: '#e6f2b8', ombre: '#1d4a3a', panneau: '#4f9a78', ciel: '#f3fbe9', ciel2: '#c4e8cf', sol: '#7fb884', contour: '#2b6650', carte: ['#a9dc7a', '#2f8a68'] },
  // un demi-kiwi : la peau brune, la chair verte, le cœur crème et ses pépins
  embleme: '<ellipse cx="50" cy="50" rx="45" ry="42" fill="#8a5a2c" INK/><ellipse cx="50" cy="50" rx="35" ry="32" fill="#9bdc3c"/><ellipse cx="50" cy="50" rx="13" ry="11" fill="#fdf6cf"/><g fill="#2b1a10"><ellipse cx="50" cy="29" rx="3.5" ry="6"/><ellipse cx="50" cy="71" rx="3.5" ry="6"/><ellipse cx="27" cy="50" rx="6" ry="3.5"/><ellipse cx="73" cy="50" rx="6" ry="3.5"/><circle cx="34" cy="35" r="4.5"/><circle cx="66" cy="35" r="4.5"/><circle cx="34" cy="65" r="4.5"/><circle cx="66" cy="65" r="4.5"/></g>',
};
export default [
  // --- La nuit, les œufs boudent ---
  { nom: 'La radio de Tico', idee: 'Les piles sont en fer, seuls les bonbons spéciaux les entament : ouvre les deux gros boutons, ils t\'en offrent.', couleurs: 5, coups: 19, coffres: [[0, 7, [0, 2, 4]], [7, 7, [1, 2, 3]]], buts: { chests: true, tins: true },
    en: 'Tico\'s Radio', conte: ['Les œufs de Tico le toucan refusent d\'éclore. Même la radio ne leur plaît pas.', 'Tico the toucan\'s eggs refuse to hatch. Even the radio does not please them.'],
    plan: [
      '       __',
      '      __ ',
      '     __  ',
      _, _, _, _, _, _,
      '__IIIII__',
      '__IIIII__'] },

  { nom: 'Quatre lianes pour une harpe', idee: 'Un alignement couché n\'ouvre qu\'un brin de chaque liane, un rayé debout en coupe une entière ; le pied en caisses attend dessous.', couleurs: 5, coups: 22, buts: { cages: true, crates: true },
    en: 'Four Vines Make a Harp', conte: ['Une harpe, alors ? « Non », font les œufs. Ils veulent LA berceuse, celle de la nuit.', 'A harp, then? "No," say the eggs. They want THE lullaby, the one from the night.'],
    plan: [
      '___    __',
      '____  ___',
      _, _, _, _,
      '________ ',
      '_______  ',
      '______   ',
      '22222    ',
      '2222     '],
    sur: [N, N, '.K.K.K.K.', '.K.K.K.K.', '.K.K.K.K.', '.K.K.K.K.', N, N, N, N, N] },

  // --- Les témoins ---
  { nom: 'Le tapir prend un bain de boue', idee: 'La gadoue remonte vers son ventre : grignote-la à chaque coup, et profites-en pour pousser le gros kiwi qu\'il a sur le dos.', couleurs: 5, coups: 21, geants: [[4, 4, 3, 3, 8]], buts: { choco: true, giants: true },
    en: 'The Tapir\'s Mud Bath', conte: ['Qui chante la nuit ? Le tapir réfléchit. Il réfléchit encore. Il s\'est endormi.', 'Who sings at night? The tapir thinks. He thinks some more. He has fallen asleep.'],
    plan: [
      '  _ _    ',
      ' _____   ',
      _, _, _, _,
      '_ _______',
      '_ XXXXXXX',
      '_ XXXXXXX',
      ' XXXXXXXX',
      'XXXXXXXXX'] },

  { nom: 'Une maraca pleine d\'abeilles', idee: 'La boule bourdonne et le manche est tout collant : éteins les pétards avant zéro, puis descends frotter le manche jusqu\'au bout.', couleurs: 5, coups: 21, meche: 12, buts: { flies: true, timers: true, jelly: true },
    en: 'A Maraca Full of Bees', conte: ['Tico secoue une maraca. Elle répond « bzzz ». Il la repose très, très doucement.', 'Tico shakes a maraca. It answers "bzzz". He puts it down very, very gently.'],
    plan: [
      ' _____   ',
      '_______  ',
      '________ ',
      '________ ',
      '________ ',
      '________ ',
      '________ ',
      ' _______ ',
      '     ____',
      '     ____',
      '      ___'],
    sur: [N, '.bbbbb...', 'bbbbbbbb.', 'bbbbbbbb.', 'bbbbbbbb.', N, N, '....ttt..', '.....ttt.', N, N],
    fond: [N, N, N, N, N, N, 'JJJJJJJJ.', '.JJJJJJJ.', '.....JJJJ', '.....JJJJ', '......JJJ'] },

  { nom: 'La rainette a avalé la clé', idee: 'Les bulles sont coincées sous son ventre fermé à clé : casse les clés cachées dans ses orteils, puis frotte tout le ventre sans perdre de vue le kiwi qui se promène.', couleurs: 5, coups: 20, geants: [[0, 3, 2, 2, 8, 'marche']], buts: { bubbles: true, jelly: true, giants: true },
    en: 'The Frog Swallowed the Key', conte: ['« La voix ? Blop. Elle vient de blop. » Merci, la rainette. C\'est très clair.', '"The voice? Blop. It comes from blop." Thank you, frog. Very clear.'],
    plan: [
      ' __   __ ',
      '____ ____',
      _, _, _, _,
      '___GGG___',
      ' __GGG__ ',
      ' __GGG__ ',
      '___UUU___',
      'KK UUU KK'],
    fond: [N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'] },

  { nom: 'Les lucioles aiment le nectar', idee: 'Les lucioles dorment au cœur de la feuille, le nectar attend à la pointe : délie le bas, puis fais remonter le nectar des deux côtés.', couleurs: 5, coups: 22, buts: { lamps: true, jam: 63 },
    en: 'Fireflies Love Nectar', conte: ['Une luciole a vu deux yeux d\'or. « Très hauts. Très gênés. » Tico prend des notes.', 'A firefly saw two golden eyes. "Very high up. Very embarrassed." Tico takes notes.'],
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _,
      '  _LLL_  ',
      '___LLL___',
      '___LLL___',
      '  _____  ',
      _,
      ' _______ ',
      '   ___   '],
    sur: [N, N, N, N, N, N, N, N, 'kkkkkkkkk', '.KKKKKKK.', '...KKK...'],
    fond: [N, N, N, N, N, N, N, N, N, '...ccc...', '...ccc...'] },

  // 7. DIFFICILE
  { nom: 'Une queue dépasse des feuilles', idee: 'La brume cache des ballons dans le feuillage : lève-la, puis suis la longue queue jusqu\'à la pointe, où dorment les dernières lucioles.', couleurs: 5, coups: 24, buts: { lamps: true, balloons: true, jelly: true },
    en: 'A Tail Sticks Out of the Leaves', conte: ['Tiens, une longue queue noire dans l\'arbre. Tico tire dessus. L\'arbre dit « aïe ».', 'Look, a long black tail in the tree. Tico pulls it. The tree says "ouch".'],
    plan: [
      ' _______ ',
      _,
      '__OOOOO__',
      '__OOOOO__',
      _,
      '     ____',
      '     ___ ',
      'LL   ___ ',
      'LLL_____ ',
      'LLL_____ ',
      ' LL____  '],
    fond: [N, N, N, N, N, '.....JJJJ', '.....JJJ.', '.....JJJ.', '...JJJJJ.', '...JJJJJ.', '...JJJJ..'],
    brume: { compte: [[3, 20]], zone: [N, '..11111..', '..11111..', '..11111..', N, N, N, N, N, N, N] } },

  // 8. REPOS
  { nom: 'Un kiwi avec des pattes', idee: 'Ses poussins piquent et dorment à tour de rôle : tape les réveillés, et fais pondre leur maman au passage.', couleurs: 5, coups: 20, poules: [[4, 3]], buts: { hedgehogs: true, golden: 6 },
    en: 'A Kiwi with Legs', conte: ['« Non, je ne suis PAS un fruit », dit le kiwi. On sent qu\'il le dit souvent.', '"No, I am NOT a fruit," says the kiwi. You can tell he says it a lot.'],
    plan: [
      ' ____    ',
      '______   ',
      '________ ',
      _,
      '_ _______',
      '_ _______',
      '_ hHhHhHh',
      '_ _HhHhH_',
      '   _____ ',
      '   __ __ ',
      '   __ __ '] },

  { nom: 'Une banane pour la route', idee: 'La peau est rangée par couleurs, du jaune puis du vert : ouvre les flacons sous chaque cerise pour la laisser descendre.', couleurs: 5, coups: 23, cerises: 5, buts: { vases: true, cherries: 5 },
    en: 'A Banana for the Road', conte: ['La piste est longue. Tico emporte une banane. Au premier virage, plus de banane.', 'The trail is long. Tico packs a banana. By the first bend, no more banana.'],
    plan: [
      '     ___ ',
      '      ___',
      '     ____',
      '    _____',
      '   ______',
      ' ________',
      ' ________',
      '_________',
      'cccc_____',
      'ccccdddd ',
      ' cccddd  '] },

  // 10. LE GRAND TABLEAU
  { nom: 'Tico chante à pleins poumons', idee: 'Son bec est cerclé de fer et ses œufs sont calés sous sa queue : fabrique de beaux bonbons spéciaux dans sa grosse tête, puis lance-les vers le bec.', couleurs: 5, coups: 20, buts: { tins: true, eggs: true },
    en: 'Tico Sings His Heart Out', conte: ['Tico chante lui-même. Un cocotier tombe. Dans la coquille, on se bouche les oreilles.', 'Tico sings it himself. A palm tree falls. Inside the shells, ears are covered.'],
    plan: [
      '  ____   ',
      ' ______  ',
      _, _,
      '______III',
      '______III',
      '______III',
      '_____  II',
      '_____   I',
      'FFFFFF   ',
      'FFFFFF   '] },

  // --- La piste ---
  { nom: 'Taxi capybara', idee: 'Deux malles sur son dos, des noix sous son ventre : cherche l\'alignement qui ouvre un cadenas, et ne touche une noix que si tu peux y revenir.', couleurs: 5, coups: 24, coffres: [[1, 1, [0, 2, 4]], [4, 1, [1, 2, 3]]], buts: { chests: true, nuts: true },
    en: 'Capybara Taxi', conte: ['Le capybara fait taxi sur la rivière. Il ne dépasse jamais. Personne. Rien.', 'The capybara runs a taxi on the river. He never overtakes. Anyone. Anything.'],
    plan: [
      ' _____   ',
      ' _____ __',
      ' ________',
      _, _, _, _, _,
      'NNNNNNNN ',
      'NNNNNNNN ',
      '__    __ '] },

  { nom: 'Le paresseux va répondre', idee: 'Les abeilles tournent autour de sa tête et des lianes lui tiennent le ventre : ouvre par le milieu, sans laisser l\'essaim se cacher dans les bras.', couleurs: 5, coups: 24, buts: { cages: true, flies: true },
    en: 'The Sloth Is About to Answer', conte: ['« C\'est… » dit le paresseux. On attend. Le soleil se couche. « …une dame. »', '"It is…" says the sloth. We wait. The sun goes down. "…a lady."'],
    plan: [
      _, _,
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '   ___   '],
    sur: [N, N, '...bbb...', '...bbb...', '..bbbbb..', '..bbbbb..', N, '.KKKKKKK.', '.KKKKKKK.', '..KKKKK..', '...KKK...'] },

  // --- L'orchestre ---
  // 13. DIFFICILE
  { nom: 'La flûte bouchée', idee: 'Trois tuyaux pleins de gadoue, et des bulles tout au fond : débouche le plus court pour respirer, puis attaque le plus long.', couleurs: 5, coups: 26, buts: { choco: true, bubbles: true },
    en: 'The Blocked Pipes', conte: ['Une dame toute seule ? Il lui faut un orchestre ! Premier essai de flûte : « ploc ».', 'A lady, all alone? She needs a band! First try on the flute: "plop".'],
    plan: [
      _, _, _, _, _,
      '__ ___ __',
      'XX XXX XX',
      'XX XXX UU',
      'XX UUU   ',
      'UU UUU   ',
      'UU       '] },

  // 14. REPOS
  { nom: 'La guitare aux lucioles', idee: 'Rien ne presse : frotte autour de la rosace, et allume les lucioles des hanches en passant.', couleurs: 5, coups: 18, buts: { lamps: true, jelly: true },
    en: 'The Firefly Guitar', conte: ['Les lucioles s\'assoient sur la guitare. On joue mieux quand on voit ses doigts.', 'The fireflies settle on the guitar. You play better when you can see your fingers.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      ' _______ ',
      '  _____  ',
      _,
      '____ ____',
      'LL_____LL',
      'LL_____LL',
      ' LL___LL '],
    fond: [N, N, N, N, N, N, '..JJJJJ..', '..JJ.JJ..', '..JJJJJ..', '..JJJJJ..', N] },

  // --- La vieille pyramide ---
  { nom: 'Le masque connaît la chanson', idee: 'Il est pareil des deux côtés : ce que tu joues à gauche se joue aussi à droite, choisis la joue où tu as le plus de place.', couleurs: 5, coups: 24, miroir: true, buts: { lamps: true, jelly: true },
    en: 'The Mask Knows the Tune', conte: ['À l\'entrée de la pyramide, un masque fredonne. Quand on le regarde, il sifflote.', 'At the pyramid gate, a mask is humming. When you look at him, he just whistles.'],
    plan: [
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _,
      '__  _  __',
      '___ _ ___',
      'LLL___LLL',
      'LLL___LLL',
      _,
      ' __   __ ',
      ' _______ '],
    fond: [N, N, 'JJJJJJJJJ', N, N, N, N, N, 'JJJJJJJJJ', '.JJ...JJ.', '.JJJJJJJ.'] },

  { nom: 'L\'écho est enfermé', idee: 'Les ballons sont posés contre la grande porte et les clés dans les coins : garde un souffle pour l\'intérieur, la mousse y est épaisse.', couleurs: 5, coups: 21, buts: { keys: true, balloons: true, jelly: true },
    en: 'The Echo Is Locked In', conte: ['« Il y a quelqu\'un ? » crie Tico. « Non », répond l\'écho. Un peu trop vite.', '"Is anyone there?" shouts Tico. "No," says the echo. A little too fast.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _,
      '___GGG___',
      '_OOGGGOO_',
      '_OOGGGOO_',
      'KK_GGG_KK'],
    sur: [N, N, N, N, N, '..KKKKK..', '.KKKKKKK.', N, N, N, N],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'] },

  // 17. SUPER DIFFICILE
  { nom: 'Cette liane a des yeux', idee: 'Le boa avance à chaque coup, un anneau dans chaque sens : fais couler le nectar de la queue vers la tête, et guette la bonne couleur devant chaque anneau de flacons.', couleurs: 5, coups: 21, tapis: [[1, 1], [4, -1], [8, 1]], buts: { vases: true, jam: 74 },
    en: 'This Vine Has Eyes', conte: ['Tico s\'assoit sur une liane. La liane demande : « On est bien installé ? »', 'Tico sits down on a vine. The vine asks: "Are we comfortable up there?"'],
    plan: [
      _, _,
      '   bbbbbb',
      '   bbbbbb',
      _,
      _,
      'aaaaaa   ',
      'aaaaaa   ',
      _,
      '______ddd',
      '    __ddd'],
    sur: [N, N, N, N, N, 'KKKKKKKKK', N, N, N, 'KKKKKK...', '....KK...'],
    fond: ['ccc......', N, N, N, N, N, N, N, N, N, N] },

  // --- Le concert ---
  // 18. REPOS
  { nom: 'Le grand arbre bâille', idee: 'Un nuage est resté accroché dans les branches : lève-le avec du jaune, et chatouille les hérissons blottis entre les racines.', couleurs: 5, coups: 23, buts: { hedgehogs: true, jelly: true },
    en: 'The Big Tree Yawns', conte: ['Petit matin. L\'arbre bâille un nuage. Là-haut, quelqu\'un range vite sa partition.', 'Early morning. The tree yawns a cloud. Up there, someone hides her sheet music.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '  _____  ',
      '   ___   ',
      '   ___   ',
      _,
      'hHh___HhH',
      'Hh ___ hH'],
    fond: [N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N, N, N],
    brume: { compte: [[2, 18]], zone: [N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N, N, N, N] } },

  { nom: 'La trompette du tatou', idee: 'Le petit train passe dans le tuyau et la poule s\'est installée dans le pavillon : joue entre les deux, tout avance ensemble.', couleurs: 5, coups: 26, poules: [[7, 4]], rails: [[[0, 5], [5, 5], [5, 8]]], buts: { rails: true, golden: 9, jelly: true },
    en: 'The Armadillo\'s Trumpet', conte: ['Le tatou souffle très fort. Une poule sort de la trompette. Les œufs applaudissent.', 'The armadillo blows hard. A hen pops out of the trumpet. The eggs applaud.'],
    plan: [
      '       __',
      ' _ _  ___',
      ' _ _  ___',
      '_________',
      _, _, _,
      _,
      ' ________',
      ' _____ __',
      '       __'],
    fond: [N, N, N, N, N, N, N, '.JJJJ....', '.JJJJ..JJ', '.JJJJ..JJ', '.......JJ'] },

  // 20. GARDIENNE
  { nom: 'La Panthère Timide ose enfin', idee: 'Ses yeux d\'or sont cachés sous la mousse, ses joues de noix gardent un museau de fer : ouvre les noix en deux coups, puis lance tes bonbons spéciaux.', couleurs: 5, coups: 24, tresors: [[1, 3, 2, 2], [6, 3, 2, 2]], buts: { boss: 20, treasures: true, tins: true },
    en: 'The Shy Panther Dares at Last', conte: ['C\'était elle ! Elle ferme les yeux, elle chante… Crac, crac, crac : bonjour, les petits.', 'It was her! She shuts her eyes, she sings… Crack, crack, crack: hello, little ones.'],
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _,
      'NNN___NNN',
      ' NNIIINN ',
      '  _III_  ',
      '   ___   '],
    fond: [N, N, N, '.JJ...JJ.', '.JJ...JJ.', N, N, N, N, N, N] },
];
