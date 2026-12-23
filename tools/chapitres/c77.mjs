// Chapitre 77 « Pagode Mochi » (1521 à 1540) : le carnet de tampons de Mamie Fumiko.
// Pour ses 84 ans, Mamie Fumiko ne veut ni châle ni fauteuil : elle veut remplir son carnet. Vingt étages, vingt tampons, jusqu'au toit de la pagode.
// Son petit-fils Isao porte le sac, et c'est lui qui est essoufflé. Le carnet et le vestiaire (1521-1522), la clochette de la poule, le bonsaï, le grand tambour (1523-1525),
// les bains, l'armure du gardien (1526-1527), le chat qui salue (1528), le paravent (1529), la pagode vue du balcon, toute dans les nuages (1530),
// les pâtissiers (1531), le bouquet d'étincelles (1532), les lutteurs qui se font un câlin (1533), les papiers pliés (1534), la boîte de douze mochis (1535),
// les socques qui ronflent (1536), l'étage que l'architecte a dessiné plan à l'envers (1537), la grue en papier (1538), le gâteau (1539).
// Au sommet attend Maître Gorobei : ils ont commencé une partie il y a soixante-dix ans, et c'est à Fumiko de jouer (1540). Personne n'a rien volé ni caché.
// Silhouettes = images : carnet ouvert, kimono, clochette à vent, bonsaï en pot, tambour sur son socle, bain et ses trois fumées, casque à cornes, chat à la patte levée,
// paravent, pagode à trois toits, mortier et maillet, étoile de feu, lutteur, poule en papier, boîte au couvercle qui glisse, socque de bois, maison renversée, grue, gâteau, portrait.
// Caisses : la ceinture du kimono (1522), le socle du tambour (1525), le nid (1534), les ailes de la grue (1538). Géants : le tampon qui se promène (1522), les lutteurs (1533).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['flies', 'hens'],
  couleurs: { cadre: '#d8f7ea', ombre: '#0f5548', panneau: '#58bda2', ciel: '#f0fbf6', ciel2: '#c4ebdd', sol: '#e0a184', contour: '#1d7a68', carte: ['#a9e6d2', '#2a8f7c'] },
  // le tampon de la pagode : une poignée de bois ronde, un col, un gros socle vermillon à bande crème, sa semelle d'encre
  embleme: '<circle cx="50" cy="24" r="19" fill="#e9a35a" INK/><path d="M41 40H59L63 58H37Z" fill="#c97a35" INK/><path d="M22 56H78Q88 56 88 66V82H12V66Q12 56 22 56Z" fill="#f2542d" INK/><rect x="12" y="66" width="76" height="9" fill="#fff0d0"/><rect x="17" y="82" width="66" height="12" rx="4" fill="#5a2a78" INK/><path d="M39 19Q42 12 50 11" fill="none" stroke="#ffe0b0" stroke-width="5" stroke-linecap="round"/>',
};
export default [
  // --- On entre ---
  { nom: 'Vingt cases à tamponner', idee: 'Un petit train fait le tour de chaque page, avec les abeilles au milieu : ne soigne pas une page en oubliant l\'autre.', couleurs: 5, coups: 22, rails: [[[0, 2], [0, 8], [3, 8], [3, 2]], [[8, 2], [8, 8], [5, 8], [5, 2]]], buts: { rails: true, flies: true },
    en: 'Twenty Boxes to Stamp', conte: ['Mamie Fumiko a 84 ans et un carnet vide. Vingt étages, vingt tampons. En route !', 'Granny Fumiko is 84, with an empty booklet. Twenty floors, twenty stamps. Off we go!'],
    plan: [
      ' ___ ___ ',
      '____ ____',
      _, _, _, _, _, _, _,
      '____ ____',
      ' ___ ___ '],
    sur: [N, N, N, '.bb...bb.', '.bb...bb.', '.bb...bb.', '.bb...bb.', '.bb...bb.', N, N, N] },

  { nom: 'Un kimono pour deux', idee: 'Le gros tampon se promène d\'une manche à l\'autre : tape-le au passage, et dénoue la ceinture par le dessus ou par l\'ourlet.', couleurs: 5, coups: 25, buts: { giants: true, crates: true },
    en: 'One Kimono for Two', conte: ['Au vestiaire, il reste un kimono. Mamie prend la manche gauche, Isao la droite.', 'One kimono left in the cloakroom. Granny takes the left sleeve, Isao the right.'],
    plan: [
      '___   ___',
      '____ ____',
      _, _, _, _,
      '  _____  ',
      '  33333  ',
      '  33333  ',
      '  33333  ',
      ' _______ '],
    geants: [[0, 3, 2, 2, 8, 'marche']] },

  { nom: 'Quand la poule sonne', idee: 'Deux poules sous la cloche, des ballons entre elles : leur souffle les fait pondre, et la carte qui pend demande un bon nettoyage.', couleurs: 5, coups: 23, poules: [[1, 3], [6, 3]], buts: { golden: 12, balloons: true, jelly: true },
    en: 'When the Hen Rings', conte: ['Au troisième, la clochette fait « ding ». Celle d\'à côté fait « cot ».', 'On the third floor, one wind chime goes "ding". The next one goes "cluck".'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _,
      '___OOO___',
      '___OOO___',
      _,
      '    _    ',
      ' _______ ',
      ' _______ ',
      ' _______ '],
    fond: [N, N, N, N, N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.'] },

  { nom: 'Le bonsaï fait la tête', idee: 'Le tronc est en noix et bouche le passage : perce-le par le feuillage, puis réveille les hérissons du pot au bon moment.', couleurs: 5, coups: 23, buts: { hedgehogs: true, nuts: true },
    en: 'The Bonsai Is Sulking', conte: ['« Il a trois cents ans, ne le vexez pas. » Isao l\'a appelé « petit ». Trop tard.', '"It is 300 years old, do not upset it." Isao called it "tiny". Too late.'],
    plan: [
      ' _____   ',
      '_______  ',
      '_______  ',
      _,
      ' __NNN___',
      '   NNN___',
      '   NNN   ',
      _, _,
      ' hHhHhHh ',
      ' HhHhHhH '] },

  { nom: 'Doko don, fait le tambour', idee: 'Les cordes tendent la peau tout autour : coupe-les du bas, tout le bois du socle descend avec elles.', couleurs: 5, coups: 24, buts: { cages: true, crates: true },
    en: 'Doko Don Goes the Drum', conte: ['Isao tape un coup poli. Mamie retrousse ses manches. Tout l\'immeuble danse.', 'Isao gives it a polite tap. Granny rolls up her sleeves. The whole tower dances.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      ' _______ ',
      '222___222',
      '22     22'],
    sur: ['..kkkkk..', '.kk...kk.', 'kk.....kk', 'k.......k', 'k.......k', 'k.......k', 'KK.....KK', 'KKK...KKK', '.KKKKKKK.', N, N] },

  // --- L'eau chaude et l'armure ---
  { nom: 'Trois fumées au-dessus du bain', idee: 'Les cerises descendent par les fumées pendant que les bulles remontent : garde les bords du bain pour les moments calmes.', couleurs: 5, coups: 22, cerises: 5, buts: { cherries: 5, bubbles: true, jelly: true },
    en: 'Three Steams Over the Bath', conte: ['L\'étage des bains ! Isao trempe un orteil. Mamie y est déjà, avec une serviette au front.', 'The bath floor! Isao dips a toe. Granny is already in, a towel on her head.'],
    plan: [
      '__  __  _',
      '_  __  __',
      '__  __  _',
      _, _, _, _, _,
      '_________',
      ' UUUUUUU ',
      '  UUUUU  '],
    fond: [N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N] },

  // 7. DIFFICILE
  { nom: 'L\'armure a le rhume', idee: 'Les protège-joues sont en fer : fabrique tes bonbons spéciaux sous le front, et étale la confiture jusqu\'au bout des cornes.', couleurs: 5, coups: 22, buts: { tins: true, jam: 68 },
    en: 'The Armour Has a Cold', conte: ['« Atchoum ! » L\'armure du septième éternue. Mamie lui tend un mouchoir.', '"Achoo!" The suit of armour on the seventh floor sneezes. Granny offers a tissue.'],
    plan: [
      '_       _',
      '__     __',
      '__  _  __',
      _, _, _,
      'TT_____TT',
      'TT_____TT',
      'TT_____TT',
      '___   ___',
      '__     __'],
    fond: [N, N, N, N, '...ccc...', N, N, N, N, N, N] },

  // 8. REPOS
  { nom: 'Le chat qui dit bonjour', idee: 'Une pause : ses deux yeux sont des coffres, donne-leur leurs couleurs et ils t\'offriront de quoi lustrer son ventre.', couleurs: 5, coups: 15, coffres: [[0, 3, [0, 2, 3]], [4, 3, [1, 2, 4]]], buts: { chests: true, jelly: true },
    en: 'The Cat Who Says Hello', conte: ['Il salue sans arrêt. Isao, bien élevé, répond à chaque fois. Ça dure.', 'It keeps waving. Isao, well brought up, waves back every time. It takes a while.'],
    plan: [
      '_    _ __',
      '__  __ __',
      '______ __',
      '______ __',
      '______ __',
      _, _, _, _, _,
      ' _______ '],
    fond: [N, N, N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.'] },

  { nom: 'Le paravent change de saison', idee: 'Les fleurs peintes hésitent entre deux couleurs : sers-t\'en pour libérer les deux clés, le panneau du milieu s\'ouvrira sur sa mousse.', couleurs: 5, coups: 25, buts: { keys: true, jelly: true },
    en: 'The Screen Changes Season', conte: ['Sur le paravent, c\'est le printemps. On cligne des yeux : l\'automne. Atchoum.', 'On the folding screen it is spring. Blink, and it is autumn. Bless you.'],
    plan: [
      '___   ___',
      '___   ___',
      _, _, _, _,
      '___GGG___',
      '___GGG___',
      'K__GGG__K',
      '   GGG   ',
      '   GGG   '],
    sur: [N, N, '...mmm...', '...mmm...', '...mmm...', N, 'KKK...KKK', 'KKK...KKK', '.KK...KK.', N, N],
    fond: [N, N, N, N, N, N, 'jjjJJJjjj', 'jjjJJJjjj', '.jjJJJjj.', '...JJJ...', '...JJJ...'] },

  // 10. LE GRAND TABLEAU
  { nom: 'La pagode a mis son écharpe', idee: 'Une lanterne au bout de chaque toit, et d\'autres dans la brume : quel nuage lever d\'abord pour que toutes brillent ensemble ?', couleurs: 5, coups: 25, buts: { lamps: true, jelly: true },
    en: 'The Pagoda Wears a Scarf', conte: ['À mi-hauteur, on sort au balcon. Oh ! C\'est donc à ça qu\'elle ressemble.', 'Halfway up, they step out on the balcony. Oh! So that is what it looks like.'],
    plan: [
      '    _    ',
      '  _____  ',
      ' L_____L ',
      '  _____  ',
      'L__LLL__L',
      ' _______ ',
      ' _______ ',
      'L_______L',
      _,
      ' _______ ',
      _],
    fond: [N, N, N, N, N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', 'JJJJJJJJJ'],
    brume: { compte: [[2, 17], [0, 19]], zone: [N, N, N, N, '..11111..', '..11111..', N, N, '..22222..', '..22222..', N] } },

  // --- Plus haut, plus drôle ---
  { nom: 'La pâte a pris du ventre', idee: 'La pâte au cacao gonfle entre deux rangs de fioles : grignote-la à chaque coup, et garde le rouge pour la gauche, le bleu pour la droite.', couleurs: 5, coups: 24, buts: { vases: true, choco: true },
    en: 'The Dough Grew a Tummy', conte: ['« Il faut la surveiller », dit le pâtissier. La pâte lui a déjà pris son chapeau.', '"You must keep an eye on it," says the baker. The dough already has his hat.'],
    plan: [
      '  _____  ',
      '  _____  ',
      '   ___   ',
      _, _,
      'aaa___eee',
      'aaaXXXeee',
      'aaaXXXeee',
      'aaaXXXeee',
      '  XXXXX  ',
      ' _______ '] },

  { nom: 'Le bouquet du douzième', idee: 'Les mèches brûlent au cœur de l\'étoile, les abeilles filent vers les pointes : éteins le centre, puis fais briller chaque branche jusqu\'au bout.', couleurs: 5, coups: 25, meche: 12, buts: { timers: true, flies: true, jelly: true },
    en: 'The Twelfth-Floor Bouquet', conte: ['L\'artificière demande du feu. Mamie demande du recul. Isao demande sa mère.', 'The firework lady asks for a light. Granny asks for space. Isao asks for his mum.'],
    plan: [
      '__  _  __',
      '___ _ ___',
      ' _______ ',
      _, _, _, _, _,
      ' _______ ',
      '___ _ ___',
      '__  _  __'],
    sur: [N, N, '.bb...bb.', 'bbb...bbb', '...ttt...', '...ttt...', '...ttt...', 'bbb...bbb', '.bb...bb.', N, N],
    fond: ['JJ.....JJ', 'jjj...jjj', N, N, N, N, N, N, N, 'jjj...jjj', 'JJ.....JJ'] },

  // 13. DIFFICILE
  { nom: 'Le plus long câlin du monde', idee: 'Les deux lutteurs ne se lâchent plus : pose tes bonbons spéciaux entre leurs ventres, ils compteront pour les deux.', couleurs: 5, coups: 21, buts: { giants: true, balloons: true, jelly: true },
    en: 'The World\'s Longest Hug', conte: ['Ils devaient se pousser. L\'un a dit « tu m\'as manqué ». Le match est terminé.', 'They were meant to shove. One said "I missed you". The match is over.'],
    plan: [
      '    _    ',
      '  _____  ',
      '  _____  ',
      _, _, _, _,
      '_OO___OO_',
      '_OO___OO_',
      '____ ____',
      ' __   __ '],
    geants: [[1, 4, 3, 3, 8], [5, 4, 3, 3, 8]],
    fond: [N, N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', '.JJJ.JJJ.', N, N, 'JJJJ.JJJJ', '.JJ...JJ.'] },

  // 14. REPOS
  { nom: 'La poule en papier plié', idee: 'Une pause : une vraie poule s\'est installée dans la poule en papier, joue autour d\'elle et vide son nid de bois.', couleurs: 5, coups: 22, poules: [[4, 5]], buts: { golden: 6, crates: true },
    en: 'The Folded-Paper Hen', conte: ['Isao plie une poule. Elle pond. Il relit le mode d\'emploi.', 'Isao folds a hen. It lays an egg. He reads the instructions again.'],
    plan: [
      ' __      ',
      '____    _',
      '____   __',
      '____  ___',
      _, _, _, _,
      ' _______ ',
      ' 2222222 ',
      '  22222  '] },

  { nom: 'Douze mochis, pas un de moins', idee: 'Le couvercle a glissé : descends par la gauche ou par la droite, et coupe la ficelle du milieu, elle touche les deux demi-douzaines et ouvre le fond de la boîte.', couleurs: 5, coups: 20, buts: { eggs: true, jelly: true },
    en: 'Twelve Mochi, Not One Less', conte: ['Mamie les compte : douze. Isao s\'essuie la bouche. Mamie recompte : onze.', 'Granny counts them: twelve. Isao wipes his mouth. Granny counts again: eleven.'],
    plan: [
      '_______  ',
      '_______  ',
      '_______  ',
      '  _______',
      _, _, _, _,
      'FFF___FFF',
      'FFF___FFF',
      '_________'],
    sur: [N, N, N, N, N, N, N, '...KKK...', '...KKK...', '...KKK...', 'KKKKKKKKK'],
    fond: [N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  { nom: 'Les socques ronflent', idee: 'Les noix bloquent la semelle et les hérissons dorment sous les deux talons : change de côté chaque fois que l\'un d\'eux se rendort.', couleurs: 5, coups: 25, buts: { hedgehogs: true, nuts: true },
    en: 'The Clogs Are Snoring', conte: ['On enlève ses chaussures au seizième. Quelqu\'un y a aussitôt fait son lit.', 'Shoes off on the sixteenth floor. Somebody made a bed in them right away.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' __   __ ',
      '__     __',
      _, _, _,
      'NNN___NNN',
      ' hHh HhH ',
      ' HhH hHh ',
      ' hHh HhH '] },

  // 17. SUPER DIFFICILE
  { nom: 'Le plan tenu à l\'envers', idee: 'Ici tout monte, et deux couloirs roulent en sens contraire : fais voyager tes bonbons spéciaux jusque sous les cordes du plafond.', couleurs: 5, coups: 24, envers: true, tapis: [[5, 1], [7, -1]], buts: { cages: true, jelly: true },
    en: 'The Upside-Down Blueprint', conte: ['L\'architecte tenait son plan à l\'envers. On s\'essuie les pieds au plafond.', 'The architect held his plans upside down. Please wipe your feet on the ceiling.'],
    plan: [
      _, _,
      '__ ___ __',
      '__ ___ __',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   _ _   '],
    sur: ['KKKKKKKKK', 'KKKKKKKKK', 'KK.KKK.KK', 'KK.KKK.KK', N, N, N, N, N, N, N],
    fond: ['JJJJJJJJJ', 'jjjjjjjjj', N, N, N, N, N, N, N, N, N] },

  // --- Presque au toit ---
  // 18. REPOS
  { nom: 'La grue prend son envol', idee: 'Une pause : les bulles montent sous le ventre de la grue, ouvre-leur la voie et allège ses deux ailes.', couleurs: 5, coups: 21, buts: { bubbles: true, crates: true },
    en: 'The Crane Takes Flight', conte: ['Mamie a plié sa mille-et-unième grue. Celle-ci demande où est la sortie.', 'Granny has folded her thousand-and-first crane. This one asks for the way out.'],
    plan: [
      '    _    ',
      '_  ___  _',
      '__ ___ __',
      _, _,
      '33_____33',
      '33_____33',
      ' _UUUUU_ ',
      ' _UUUUU_ ',
      '  UUUUU  ',
      '   UUU   '] },

  { nom: 'Quatre-vingt-quatre bougies', idee: 'Le glaçage part du haut du gâteau, le cacao regonfle à chaque étage : fais couler l\'un sans laisser l\'autre refermer le passage.', couleurs: 5, coups: 18, buts: { jam: 72, choco: true },
    en: 'Eighty-Four Candles', conte: ['Il n\'en tenait que trois sur le gâteau. « Parfait, dit Mamie, j\'ai trois ans. »', 'Only three would fit on the cake. "Perfect," says Granny, "I am three."'],
    plan: [
      '  _ _ _  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _,
      'XXXX_XXXX',
      'XXXX_XXXX',
      _,
      'XXXXXXXXX',
      'XXXXXXXXX'],
    fond: [N, '..ccccc..', N, N, N, N, N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'C\'est à vous de jouer, Fumiko', idee: 'Allume sa moustache, ouvre ses deux oreilles et garde tes plus beaux bonbons spéciaux pour sa barbe de fer.', couleurs: 5, coups: 22, coffres: [[0, 5, [0, 2, 3]], [7, 5, [1, 2, 4]]], buts: { boss: 24, tins: true, chests: true, lamps: true },
    en: 'Your Move, Fumiko', conte: ['Maître Gorobei attend son coup depuis 70 ans. Elle joue. Il sourit : vingtième tampon !', 'Master Gorobei has waited 70 years for her move. She plays. He smiles: stamp twenty!'],
    plan: [
      '   ___   ',
      '    _    ',
      ' _______ ',
      _,
      '__ ___ __',
      _, _,
      'LLL___LLL',
      ' _______ ',
      '  TTTTT  ',
      '   TTT   '] },
];
