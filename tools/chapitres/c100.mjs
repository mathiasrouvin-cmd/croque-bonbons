// Chapitre 100 « Royaume Sucré » (1981 à 2000) : la part qu'on garde.
// Derrière la Porte des Étoiles, au bout du voyage, il y a un palais, et dans ce palais vivent des géants : le roi Baba, qui danse, et la reine Pavlova, qui a toujours trop chaud.
// Miette, elle, n'est pas plus haute qu'un sucre. C'est elle qui tient la maison, et qui fait respecter la seule loi du royaume : à chaque fête, on garde la dernière part
// pour quelqu'un qui est encore en route. Voilà cent ans qu'elle la garde. Ce matin, on frappe enfin à la grande porte (1). Vite, la plus belle fête du monde !
// Barnabé, le saint-bernard, a enterré les clés du buffet (2) ; le roi a goûté le cacao, sa moustache le dénonce (3) ; on met le couvert, taille géant (4), et Pouf, génie débutant, monte la table… au plafond (5).
// On étale la pâte (6), la brioche s'enroule (7), la reine s'évente (8), Cacahuète, le perroquet, lit la recette à l'envers (9), et le palais allume toutes ses fenêtres (10).
// Les amis du voyage arrivent : Paulette la citrouille (11), Rivet le robot (14), Zig l'éclair (15), la Nuit et sa robe (16). Entre-temps la part attend sous sa cloche (12), la pâte déborde (13).
// On dresse le Grand Gâteau (17), on fait passer le plat (18). Le trône, trop large pour une seule personne, était une banquette (19).
// Et celle qui était encore en route depuis le premier niveau, celle à qui on gardait la dernière part… c'est la joueuse (20).
// Silhouettes = images : l'anneau du heurtoir, l'os, la moustache, la fourchette, la table pattes en l'air, le rouleau à pâtisserie, la brioche en escargot, l'éventail, le verre renversé et son anse, le palais,
// la citrouille, la cloche sur son présentoir, la pâte qui coule du moule, la tête de Rivet, l'éclair, la robe, la pièce montée, la table et ses chaises, la banquette, la part de gâteau.
// Caisses : le fond du verre (9) et les dents de Rivet (14), nulle part ailleurs. Géants : le buffet qui marche (5) et la part sous cloche (12).
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export const habillage = {
  vedettes: ['treasures', 'keys'],
  couleurs: { cadre: '#ffdcec', ombre: '#7a1650', panneau: '#d9709f', ciel: '#fff3f8', ciel2: '#ffd3e4', sol: '#d9b0e2', contour: '#a92f6b', carte: ['#ffc2da', '#d0568c'] },
  // la dernière part : une pointe de gâteau, génoise dorée, une bande de crème, un glaçage turquoise qui coule, une bougie
  embleme: '<path d="M6 54H94V90H6Z" fill="#f7a531" INK/><rect x="9" y="68" width="82" height="9" fill="#fff6df"/><path d="M6 54L62 24Q94 28 94 54V66Q88 74 82 64 76 58 70 66 62 76 54 64 48 58 42 64 36 70 30 62 20 58 6 60Z" fill="#17a7a5" INK/><path d="M60 42V18H72V42Z" fill="#fff6df" INK/><path d="M66 2Q76 12 66 19 56 12 66 2Z" fill="#ff7a1f" INK/>',
};
export default [
  // --- On frappe à la porte ---
  { nom: 'Toc, toc, chez les géants', idee: 'Le gros heurtoir de la porte : le miroir frappe des deux côtés à la fois, un seul coup gonfle deux ballons, leur souffle éteint les étincelles et lustre tout le bas de l\'anneau.', couleurs: 5, coups: 18, miroir: true, meche: 9, buts: { balloons: true, timers: true, jelly: true },
    en: 'Knock, Knock, Giants', conte: ['Cent ans que Miette attend. Et ce matin, enfin, toc, toc : on frappe à la porte !', 'Miette has waited a hundred years. This morning, at last: knock, knock, at the door!'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _,
      '___   ___',
      '_OO   OO_',
      '_OO   OO_',
      '_OO___OO_',
      ' _______ ',
      '  _____  '],
    fond: [N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJJJJJJJ', '.JJJJJJJ.', '..JJJJJ..'],
    sur: [N, N, N, '.tt...tt.', N, N, N, N, '...ttt...', N, N] },

  { nom: 'Barnabé a encore enterré les clés', idee: 'Un os géant : une clé dort dans chaque bosse du bas, sous la mousse. Le buffet du milieu cache un trésor, la bosse du haut un autre.', couleurs: 5, coups: 23, buts: { keys: true, treasures: true },
    en: 'Barnabé Has Buried the Keys Again', conte: ['Vite, la vaisselle ! Mais Barnabé, le vieux chien, prend toujours les clés pour des os.', 'Quick, the dishes! But Barnabé, the old dog, always mistakes keys for bones.'],
    plan: [
      '____ ____',
      _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  GGGGG  ',
      ' _GGGGG_ ',
      '__GGGGG__',
      '__GGGGG__',
      'K___ ___K'],
    fond: ['JJJJ.JJJJ', 'JJJJ.JJJJ', N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N],
    sur: [N, N, N, N, N, N, N, N, 'KK.....KK', 'KK.....KK', '.KKK.KKK.'],
    tresors: [[0, 0, 4, 2], [5, 0, 4, 2], [2, 7, 5, 3]] },

  { nom: 'Du cacao plein la moustache', idee: 'La moustache du roi s\'étend si on la laisse faire ! Taille-la par le milieu pour atteindre sa bouche pleine d\'œufs, puis défais les tresses de sa barbe.', couleurs: 5, coups: 20, buts: { choco: true, eggs: true, cages: true },
    en: 'Cocoa All Over the Moustache', conte: ['« Moi, goûter le cacao ? » dit le roi Baba. Sa moustache dit exactement le contraire.', '"Me, taste the cocoa?" says King Baba. His moustache says the exact opposite.'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _,
      'XXX___XXX',
      'XXXXXXXXX',
      'XX FFF XX',
      '   FFF   ',
      '   ___   '],
    sur: [N, N, N, N, '.KKK.KKK.', '.KKK.KKK.', N, N, N, N, '...KKK...'] },

  { nom: 'Une fourchette de deux étages', idee: 'Trois dents à astiquer, et un manche en fer que seuls les bonbons spéciaux entament : les deux coffres t\'en offrent, garde-les pour lui.', couleurs: 5, coups: 26, buts: { chests: true, tins: true, jelly: true },
    en: 'A Fork Two Storeys High', conte: ['On met le couvert, taille géant. Miette porte une fourchette. Enfin, une dent.', 'Time to set the giant table. Miette carries a fork. Well, one prong of it.'],
    plan: [
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '  _III_  ',
      '  _III_  '],
    fond: ['jj.jjj.jj', 'jj.jjj.jj', 'JJ.JJJ.JJ', N, N, N, N, N, N, N, N],
    coffres: [[1, 5, [0, 2, 4]], [6, 5, [1, 3, 4]]] },

  { nom: 'Pouf monte la table au plafond', idee: 'Tout tombe vers le haut ! Le buffet se promène sous la table : frappe-le au passage, et lève la nappe de brume avec du jaune pour repasser ses plis.', couleurs: 5, coups: 25, envers: true, buts: { giants: true, jelly: true },
    en: 'Pouf Puts the Table Up', conte: ['« Monte la table, Pouf ! » Le petit génie obéit. Elle est très bien, là, au plafond.', '"Put the table up, Pouf!" The little genie obeys. It looks lovely on the ceiling.'],
    plan: [
      '__     __',
      '__     __',
      '__     __',
      _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    fond: ['JJ.....JJ', 'JJ.....JJ', 'jj.....jj', N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N],
    geants: [[0, 3, 3, 2, 8, 'marche']],
    brume: { compte: [[2, 18]], zone: [N, N, N, N, N, N, '..11111..', '..11111..', '..11111..', N, N] } },

  // --- En cuisine ---
  { nom: 'Le rouleau roule tout seul', idee: 'Un grand rouleau à pâtisserie : ses deux tapis emportent les cerises, l\'un à gauche, l\'autre à droite. Libère d\'abord les colonnes où elles vont tomber.', couleurs: 5, coups: 18, cerises: 6, buts: { cherries: 6, cages: true },
    en: 'The Rolling Pin Rolls by Itself', conte: ['Il faut trois géants pour tenir le rouleau. Miette court dessus, c\'est plus rapide.', 'It takes three giants to hold the rolling pin. Miette just runs on top of it.'],
    plan: [
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ '],
    sur: [N, N, N, N, N, N, N, N, '.KKKKKKK.', '.KKKKKKK.', '.KKKKKKK.'],
    tapis: [[4, 1], [6, -1]] },

  // 7. DIFFICILE
  { nom: 'La brioche s\'enroule', idee: 'La confiture part du cœur de l\'escargot et doit faire tout le tour : pousse-la d\'un virage à l\'autre, les bonbons changeants du grand côté choisiront avec toi.', couleurs: 5, coups: 21, buts: { jam: 76 },
    en: 'The Brioche Curls Up', conte: ['Miette étale la confiture à cloche-pied. Dans une brioche géante, ça fait une trotte.', 'Miette spreads the jam, hopping along. In a giant brioche, that is quite a trek.'],
    plan: [
      _, _, _,
      '___      ',
      '___  ____',
      '___  ____',
      '___   ___',
      '___   ___',
      _, _, _],
    fond: [N, N, N, N, '.....cc..', '.....cc..', N, N, N, N, N],
    sur: [N, N, N, 'mmm......', 'mmm......', 'mmm......', 'mmm......', 'mmm......', N, N, N] },

  // 8. REPOS
  { nom: 'La reine Pavlova a trop chaud', idee: 'Un grand éventail et deux poules pour faire du vent : joue autour d\'elles, et surprends les hérissons du manche quand ils ouvrent l\'œil.', couleurs: 5, coups: 22, buts: { golden: 12, hedgehogs: true }, poules: [[1, 3], [6, 3]],
    en: 'Queen Pavlova Is Far Too Hot', conte: ['La reine fond un peu sur les bords. Deux poules battent des ailes, c\'est un métier.', 'The queen is melting at the edges. Two hens flap their wings. It is a real job.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  hHhHh  ',
      '   HhH   ',
      '   hHh   '] },

  { nom: 'La recette commence par la fin', idee: 'Le verre est renversé, tout remonte : cueille les sirops étage par étage, le bleu, puis le rose, puis le jaune, pour arriver au fond.', couleurs: 5, coups: 25, envers: true, buts: { vases: true, crates: true },
    en: 'The Recipe Starts at the End', conte: ['« Servez bien frais ! Mélangez ! Achetez des œufs ! » lit Cacahuète, le perroquet.', '"Serve chilled! Stir well! Buy some eggs!" reads Cacahuète the parrot.'],
    plan: [
      '3333333  ',
      'ccccccc__',
      'ccccccc _',
      'bbb_bbb _',
      'eee_eee _',
      '_______ _',
      '_________',
      '_______  ',
      '_______  ',
      '_______  ',
      '_______  '] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le palais allume ses fenêtres', idee: 'Une fenêtre par pays traversé : elles ne brillent que toutes ensemble. Les bulles des douves poussent dessous : dégage-leur un passage, et finis par les tours.', couleurs: 5, coups: 28, buts: { lamps: true, bubbles: true, jelly: true },
    en: 'The Palace Lights Its Windows', conte: ['Une fenêtre pour chaque pays du voyage. Miette les allume toutes. On voit loin !', 'One window for every land of the journey. Miette lights them all. You can see so far!'],
    plan: [
      '    _    ',
      '   ___   ',
      '_  ___  _',
      '_ _____ _',
      '_ _____ _',
      _, _,
      _,
      'LL__L__LL',
      'LL__L__LL',
      'UUUUUUUUU'],
    fond: ['....J....', '...JJJ...', 'J..JJJ..J', 'J.......J', 'J.......J', N, N, N, '...J.J...', '...J.J...', N] },

  // --- Les amis arrivent ---
  { nom: 'Paulette est venue en roulant', idee: 'La citrouille a ramassé tout ce qui traînait : des noix plein le ventre, à ouvrir en deux coups de suite, et un essaim qui saute d\'une côte à l\'autre.', couleurs: 5, coups: 23, buts: { nuts: true, flies: true },
    en: 'Paulette Came Rolling In', conte: ['Paulette la citrouille arrive en roulant. Elle a pris des noix. Et un essaim. Oups.', 'Paulette the pumpkin rolls in. She has picked up some nuts. And a swarm. Oops.'],
    plan: [
      '    ___  ',
      '   __    ',
      ' _______ ',
      _, _, _, _,
      'NN_____NN',
      'NNN___NNN',
      ' NNN_NNN ',
      ' __ _ __ '],
    sur: [N, N, N, '.bb...bb.', '.bb...bb.', '.bb...bb.', N, N, N, N, N] },

  { nom: 'La part qu\'on garde', idee: 'La dernière part trône sous sa cloche : défais le verre barreau par barreau, joue collé à elle, puis fais briller le plateau et le pied du présentoir.', couleurs: 5, coups: 23, buts: { giants: true, jelly: true },
    en: 'The Slice We Always Save', conte: ['La loi du palais : la dernière part est pour quelqu\'un qui est encore en route.', 'The law of the palace: the last slice is for someone who is still on the way.'],
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _,
      '   ___   ',
      ' _______ ',
      ' _______ '],
    fond: [N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', '...JJJ...', '.JJJJJJJ.', '.JJJJJJJ.'],
    sur: [N, N, '..kkkkk..', '..k...k..', '..k...k..', '..k...k..', N, N, N, N, N],
    geants: [[3, 3, 3, 3, 8]] },

  // 13. DIFFICILE
  { nom: 'La pâte lève un peu trop', idee: 'Tout monte et déborde du moule ! Les ballons gonflent la pâte et leur souffle frappe les clés coincées sur les bords : après, la croûte s\'ouvre.', couleurs: 5, coups: 20, envers: true, buts: { balloons: true, keys: true, jelly: true },
    en: 'The Dough Rises a Bit Too Much', conte: ['Une pincée de levure, disait la recette. Une pincée de géant, a compris le roi.', 'A pinch of yeast, said the recipe. A giant\'s pinch, the king understood.'],
    plan: [
      '  GGGGG  ',
      'K_GGGGG_K',
      '__GGGGG__',
      'OO_____OO',
      '_ _____ _',
      '_ _____ _',
      '  _____  ',
      '  OOOOO  ',
      '  _____  ',
      '  _____  ',
      '  _____  '],
    sur: [N, N, N, '..KKKKK..', '..KKKKK..', N, N, N, N, N, N],
    fond: ['..JJJJJ..', '..JJJJJ..', 'JJJJJJJJJ', N, 'J.......J', 'J.......J', N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'] },

  // 14. REPOS
  { nom: 'Rivet goûte avec les oreilles', idee: 'Le petit robot a la bouche pleine de ganache : nettoie-la vite, elle s\'étale, puis brosse ses dents en caisses.', couleurs: 5, coups: 20, buts: { choco: true, crates: true },
    en: 'Rivet Tastes with His Ears', conte: ['Rivet n\'a pas de langue. Il écoute la ganache, très sérieux, et dit : « Encore. »', 'Rivet has no tongue. He listens to the ganache, very gravely, and says: "More."'],
    plan: [
      '    _    ',
      ' _______ ',
      ' _______ ',
      ' _ ___ _ ',
      '__ ___ __',
      _, _,
      ' _______ ',
      ' XXXXXXX ',
      ' XX333XX ',
      ' XX333XX '] },

  { nom: 'Zig arrive avant son bruit', idee: 'Un éclair en deux morceaux : fabrique tes bonbons spéciaux en haut, fais-les descendre par le coude noué, et vise le fer de la pointe.', couleurs: 5, coups: 27, buts: { tins: true, cages: true },
    en: 'Zig Gets Here Before His Thunder', conte: ['Zig l\'éclair est déjà à table. Baoum, le tonnerre, arrive dans trois secondes. Deux…', 'Zig the lightning bolt is already seated. Baoum the thunder is three seconds away. Two…'],
    plan: [
      '   ______',
      '  ______ ',
      ' ______  ',
      '______   ',
      _, _,
      '   ______',
      '  ______ ',
      ' ______  ',
      'III___   ',
      'II___    '],
    sur: [N, N, N, N, 'KKKK.....', '...KKKKKK', '...KKKKKK', '......KK.', N, N, N] },

  { nom: 'La Nuit a mis sa robe', idee: 'Deux coffres dans les poches, et une brume bleue sur la jupe : lequel ouvrir d\'abord ? L\'ourlet froissé est dessous.', couleurs: 5, coups: 21, buts: { chests: true, jelly: true },
    en: 'The Night Has Put On Her Dress', conte: ['La Nuit entre, en robe de couleur. Le roi oublie de danser. C\'est la première fois.', 'The Night walks in, dressed in colour. The king forgets to dance. That is a first.'],
    plan: [
      ' __   __ ',
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _],
    fond: [N, N, N, N, N, N, N, N, '..JJJJJ..', 'JJJJJJJJJ', 'JJJJJJJJJ'],
    coffres: [[1, 5, [0, 3, 4]], [6, 5, [1, 2, 4]]],
    brume: { compte: [[4, 21]], zone: [N, N, N, N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..'] } },

  // 17. SUPER DIFFICILE
  { nom: 'Un gâteau de cent étages', idee: 'La crème part d\'en haut et coule d\'étage en étage : presse les deux poules, surprends les hérissons du pied, les médailles sont sous la mousse des coins.', couleurs: 5, coups: 23, buts: { golden: 12, hedgehogs: true, jam: 64, treasures: true }, poules: [[1, 5], [6, 5]],
    en: 'A Cake One Hundred Tiers High', conte: ['Cent étages, un par pays. Miette pose la dernière cerise. Il lui faut trois échelles.', 'One hundred tiers, one per land. Miette places the last cherry. It takes three ladders.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      _,
      '___HhH___',
      '___hHh___'],
    fond: ['...ccc...', '...ccc...', N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'],
    tresors: [[0, 8, 3, 3], [6, 8, 3, 3]] },

  // --- La fête ---
  // 18. REPOS
  { nom: 'Faites passer le plat', idee: 'Une longue table et ses chaises : le petit train fait le service, joue collé à lui, vide les carafes des derniers convives, et repasse la nappe au milieu.', couleurs: 5, coups: 17, buts: { rails: true, vases: true, jelly: true },
    en: 'Pass the Dish Around', conte: ['À table ! Le plat part du roi et finit chez Miette. Il reste toujours une olive.', 'Dinner is served! The dish leaves the king and ends with Miette. One olive is left.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _,
      ' _______ ',
      _, _,
      ' _______ ',
      'aa_____dd',
      'aaacccddd',
      '   ccc   '],
    fond: [N, N, N, '..JJJJ...', '..JJJJ...', '..JJJJ...', '..JJJJ...', '..JJJJ...', N, N, N],
    rails: [[[2, 2], [6, 2], [6, 8], [2, 8]]] },

  { nom: 'Un trône pour tout le monde', idee: 'La banquette royale : les abeilles chahutent sur le dossier, et les deux gros coussins ne s\'éclairent qu\'ensemble. Garde un passage entre eux pour les accoudoirs.', couleurs: 5, coups: 22, buts: { lamps: true, flies: true, jelly: true },
    en: 'A Throne for Everyone', conte: ['Le trône était trop large pour un seul roi. Normal : c\'est une banquette. Serrez-vous !', 'The throne was too wide for one king. Of course: it is a bench. Budge up, everyone!'],
    plan: [
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '_LLL_LLL_',
      '_LLL_LLL_',
      '__     __'],
    fond: [N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'J.......J', 'J.......J', 'JJ.....JJ'],
    sur: [N, '.bbbbbbb.', '.bbbbbbb.', N, N, N, N, N, N, N, N] },

  // 20. GARDIEN, et dernier niveau du voyage
  { nom: 'La dernière part est pour toi', idee: 'La part entière, couche par couche : des noix croquantes, des œufs, et des bulles qui remontent. Garde tes bonbons spéciaux pour la dernière bouchée.', couleurs: 5, coups: 20, buts: { boss: 24, nuts: true, eggs: true, bubbles: true },
    en: 'The Last Slice Is for You', conte: ['Celle qui était encore en route depuis le tout début, c\'était toi. Assieds-toi. Goûte.', 'The one still on her way, since the very beginning, was you. Sit down. Have a taste.'],
    plan: [
      '      __ ',
      '      __ ',
      '     ____',
      '   ______',
      ' ________',
      _, _,
      'NNN___NNN',
      'NNNN_NNNN',
      'FFFFFFFFF',
      'UUUUUUUUU'] },
];
