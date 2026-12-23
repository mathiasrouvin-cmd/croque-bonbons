// Chapitre 70 « Belvédère Figue » (1381 à 1400) : surtout, que Nonna ne monte pas !
// Ce soir, toute la famille offre à Nonna Ottavia un dîner-surprise aux chandelles, tout en haut du belvédère, pour ses quatre-vingts ans.
// Philémon, son petit-fils, a une seule mission : la retenir en bas jusqu'au coucher du soleil. Mais Nonna grimpe comme une chèvre, et là-haut
// la marmite de ganache du gâteau vient de se renverser dans l'escalier… Chaque terrasse devient donc un prétexte pour traîner :
// le portail, l'escalier, une coiffure à refaire, un figuier, la vasque, le lion de pierre (1-6). Là-haut on essaie le chandelier (7), en bas on goûte une figue (8).
// La poule prend le funiculaire du dîner (9), la villa s'allume (10), le gâteau penche (11), les cousins se cachent derrière les cyprès (12), la citerne (13),
// une partie de cartes (14), le sac à main (15), les cerises (16), la cuisine (17), le coucher du soleil (18), le belvédère (19)… et Nonna, qui avait tout vu (20).
// Silhouettes = images : portail à deux battants, escalier, miroir à main, feuille de figuier, vasque à deux étages, tête de lion, chandelier à trois branches, figue,
// pente du funiculaire, villa et sa tour, gâteau de guingois, trois cyprès, citerne et son goulot, as de pique, sac à main, brouette, marmite dont le couvercle se soulève,
// soleil et ses rayons, belvédère à colonnes, Nonna, son chignon et ses lunettes.
// Caisses : le socle de la figue (8) et les atouts de l'as de pique (14). Un seul géant : la figue du figuier (4).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['tins', 'lamps'],
  couleurs: { cadre: '#eef0c9', ombre: '#48551f', panneau: '#a3b45c', ciel: '#fff3e2', ciel2: '#ffd2bd', sol: '#b7b46a', contour: '#75852f', carte: ['#dfe09a', '#8d9d45'] },
  // une figue ouverte : la peau violette en forme de poire, le bord crème, la chair corail et ses graines d'or
  embleme: '<path d="M44 6H57L58 24Q92 42 92 66 92 95 50 95 8 95 8 66 8 42 42 24Z" fill="#6b2a86" INK/><path d="M50 32Q80 46 80 66 80 85 50 85 20 85 20 66 20 46 50 32Z" fill="#fff0d2"/><path d="M50 44Q71 54 71 66 71 78 50 78 29 78 29 66 29 54 50 44Z" fill="#ff6f52"/><g fill="#ffd95a"><circle cx="50" cy="55" r="4"/><circle cx="39" cy="64" r="4"/><circle cx="61" cy="64" r="4"/><circle cx="50" cy="71" r="4"/></g>',
};
export default [
  // --- En bas : on traîne ---
  { nom: 'Admire donc la grille !', idee: 'Le cadenas du portail est en fer : prépare des bonbons spéciaux en haut, et chasse les abeilles des rosiers en attendant.', couleurs: 5, coups: 18, buts: { tins: true, flies: true },
    en: 'Just Look at That Gate!', conte: ['Philémon doit retenir Nonna en bas. « Quelle belle grille ! » C\'est un début.', 'Philémon must keep Nonna downstairs. "What a lovely gate!" It\'s a start.'],
    plan: [
      '  _   _  ',
      ' ___ ___ ',
      '____ ____',
      _, _,
      '____ ____',
      '____ ____',
      '__TTTTT__',
      '__TTTTT__',
      _,
      '____ ____'],
    sur: [N, N, N, N, N, 'bbb...bbb', 'bbb...bbb', N, N, N, N] },

  { nom: 'La ganache prend l\'escalier', idee: 'La ganache dévale les marches et la vapeur en cache la moitié : contiens la coulée, et ouvre le coffre pour avoir de quoi la percer.', couleurs: 5, coups: 20, coffres: [[6, 4, [0, 3, 4]]], buts: { choco: true, chests: true },
    en: 'The Ganache Takes the Stairs', conte: ['Là-haut, plouf ! La ganache du gâteau descend, marche après marche. Bien élevée.', 'Up there, splosh! The cake\'s ganache comes down step by step. Such manners.'],
    plan: [
      '      ___',
      '      ___',
      '    _____',
      '    _____',
      '  _______',
      '  _______',
      _,
      'XXXX_XXXX',
      'XXXX_XXXX',
      'XXXX_XXXX',
      'XXXXXXXXX'],
    brume: { compte: [[2, 22]], zone: [N, N, N, N, N, N, N, '1111.....', '1111.....', '1111.....', '1111.....'] } },

  { nom: 'Nonna se recoiffe', idee: 'Les bulles sont à droite, sous les pinces à cheveux : joue à gauche, le miroir frappe aussi en face.', couleurs: 5, coups: 19, miroir: true, buts: { bubbles: true, cages: true, jelly: true },
    en: 'Nonna Fixes Her Hair', conte: ['« Une mèche dépasse, Nonna. » Elle sort son miroir. Dix minutes de gagnées !', '"One hair is out of place, Nonna." Out comes her mirror. Ten minutes won!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '_____UUUU',
      '_____UUUU',
      ' ____UUU ',
      '   ___   ',
      '   ___   ',
      '  _____  '],
    sur: [N, N, N, '.....KKKK', '.....KKKK', N, N, N, N, N, N],
    fond: [N, N, N, 'JJ...JJJJ', 'JJ...JJJJ', 'JJ...JJJJ', 'JJ...JJJJ', '.....JJJ.', '...JJJ...', '...JJJ...', '..JJJJJ..'] },

  { nom: 'Une feuille en guise de chapeau', idee: 'La plus grosse figue du jardin pend au milieu de la feuille : fais-lui de la place en vidant les fioles, chacune dans son coin et sa couleur.', couleurs: 5, coups: 23, geants: [[3, 4, 3, 2, 7]], buts: { vases: true, giants: true },
    en: 'A Leaf for a Hat', conte: ['Le soleil tape. Philémon offre un chapeau : une feuille de figuier, figue comprise.', 'The sun is hot. Philémon offers a hat: one fig leaf, fig included.'],
    plan: [
      '   ___   ',
      '_  ___  _',
      '__ ___ __',
      _, _,
      ' _______ ',
      'bb_____dd',
      'bb_____dd',
      'bb ___ dd',
      '   ccc   ',
      '   ccc   '] },

  { nom: 'La vasque du jardin', idee: 'Le sirop part du petit bassin et doit déborder jusqu\'en bas, où les hérissons font trempette : réveille-les au bon moment.', couleurs: 5, coups: 21, buts: { jam: 67, hedgehogs: true },
    en: 'The Garden Fountain', conte: ['Dans la vasque, les hérissons font la planche. Nonna veut leur apprendre la brasse.', 'In the fountain, hedgehogs are floating. Nonna wants to teach them to swim.'],
    plan: [
      '   ___   ',
      ' _______ ',
      ' _______ ',
      '   ___   ',
      _, _, _,
      ' _______ ',
      '   ___   ',
      'hHh___HhH',
      'HhH___hHh'],
    fond: [N, '...ccc...', '...ccc...', N, N, N, N, N, N, N, N] },

  { nom: 'Le lion de pierre bâille', idee: 'Sa gueule est fermée à clé et les clés sont dans sa barbe : passe le lierre des joues, puis brosse-lui la langue.', couleurs: 5, coups: 26, buts: { keys: true, jelly: true, cages: true },
    en: 'The Stone Lion Yawns', conte: ['Deux cents ans qu\'il garde l\'escalier. Nonna lui gratte le menton. Il bâille.', 'He has guarded the stairs for two hundred years. Nonna scratches his chin. He yawns.'],
    plan: [
      '__     __',
      _, _,
      '__ ___ __',
      _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      _,
      ' _______ ',
      '  K_K_K  '],
    fond: [N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N],
    sur: [N, N, N, N, N, 'KK.....KK', 'KK.....KK', 'KK.....KK', 'KKKKKKKKK', N, N] },

  // 7. DIFFICILE
  { nom: 'Le chandelier à trois branches', idee: 'Les mèches brûlent dans les branches étroites pendant que la cire coule sur le pied : éteins d\'abord, gratte ensuite.', couleurs: 5, coups: 24, meche: 12, buts: { timers: true, jelly: true },
    en: 'The Three-Armed Candlestick', conte: ['Là-haut, tante Pia essaie les bougies. Toutes. En même temps. En plein jour.', 'Up there, Aunt Pia is testing the candles. All of them. At once. In daylight.'],
    plan: [
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _,
      _,
      ' _______ ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _],
    sur: [N, N, 'tt.ttt.tt', N, N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, 'JJJJJJJJJ', '.JJJJJJJ.', '...JJJ...', '...JJJ...', '.JJJJJJJ.', 'JJJJJJJJJ'] },

  // 8. REPOS
  { nom: 'Une figue bien mûre', idee: 'Une pause gourmande : la figue est farcie de noix. Deux coups de suite sur chacune, et le cageot part en miettes.', couleurs: 5, coups: 21, buts: { nuts: true, crates: true },
    en: 'One Nice Ripe Fig', conte: ['On s\'assoit sur le muret. Une figue, deux figues… Nonna compte, l\'heure tourne.', 'They sit on the low wall. One fig, two figs… Nonna counts, the clock ticks.'],
    plan: [
      '   __    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      '__NNNNN__',
      '__NNNNN__',
      ' 2222222 ',
      '  22222  '] },

  // --- Là-haut : ça se complique ---
  { nom: 'Le dîner prend le funiculaire', idee: 'Fais monter le wagon marche après marche ; la poule s\'est assise en plein virage, et chaque coup près d\'elle peut servir aux deux.', couleurs: 5, coups: 24, rails: [[[1, 9], [1, 6], [4, 6], [4, 3], [7, 3], [7, 0]]], poules: [[6, 5]], buts: { rails: true, golden: 12 },
    en: 'Dinner Rides the Funicular', conte: ['Les lasagnes montent en wagon. La poule aussi. Elle n\'a pas de billet.', 'The lasagne goes up by rail. So does the hen. She has no ticket.'],
    plan: [
      '    _____',
      '    _____',
      '   ______',
      ' ________',
      _, _, _,
      '________ ',
      '______   ',
      '_____    ',
      '_____    '] },

  // 10. LE GRAND TABLEAU
  { nom: 'La villa sur sa colline', idee: 'Ouvre les volets, allume toutes les fenêtres : le chemin du bas emporte celles qui descendent trop, et la dernière est toujours la plus loin.', couleurs: 5, coups: 18, tapis: [[7, 1], [10, -1]], buts: { lamps: true, jelly: true },
    en: 'The Villa on Its Hill', conte: ['« Tiens, qui a allumé chez nous ? » Philémon tousse : « Le soleil, Nonna. »', '"Now who left our lights on?" Philémon coughs: "That\'s the sun, Nonna."'],
    plan: [
      '    _    ',
      '   ___   ',
      '_  ___  _',
      '_  ___  _',
      _,
      '_LL___LL_',
      '_LL___LL_',
      _,
      '___LLL___',
      _, _],
    sur: [N, N, N, N, 'KKK...KKK', N, N, N, N, N, N],
    fond: [N, N, 'J..JJJ..J', 'J..JJJ..J', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N] },

  { nom: 'Le gâteau penche un peu', idee: 'Le glaçage repart du plat et gagne les étages : gonfle les ballons au milieu, leur souffle creuse jusqu\'au plat. Les moules de fer des coins attendent tes bonbons spéciaux.', couleurs: 5, coups: 21, buts: { tins: true, choco: true, jelly: true },
    en: 'The Cake Leans a Little', conte: ['Le gâteau est recollé. Il penche à gauche. Tout le monde penche la tête : parfait !', 'The cake is stuck back together. It leans left. Everyone tilts their head: perfect!'],
    plan: [
      '  ___    ',
      ' _____   ',
      ' _____   ',
      ' _____   ',
      '  _______',
      '  _______',
      '  _______',
      'XXX___XXX',
      'XXXOOOXXX',
      'TTXXXXXTT',
      'IIXXXXXII'],
    fond: [N, '.JJJJJ...', '.JJJJJ...', '.JJJJJ...', N, N, N, N, N, N, N] },

  { nom: 'Trois cyprès très chatouilleux', idee: 'Deux cyprès sont dans la brume, chacun a sa couleur ; les abeilles tournent autour de celui du milieu et n\'attendent personne.', couleurs: 5, coups: 23, buts: { flies: true, jelly: true },
    en: 'Three Very Ticklish Cypresses', conte: ['Trois cyprès avancent avec des chaises. « Le vent », dit Philémon. Il n\'y a pas de vent.', 'Three cypresses walk by with chairs. "The wind," says Philémon. There is no wind.'],
    plan: [
      '    _    ',
      '_  ___  _',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _],
    fond: [N, N, N, 'jj.....jj', 'jj.....jj', 'JJ.....JJ', 'JJ.....JJ', N, N, 'jjjjjjjjj', N],
    sur: [N, N, N, '...bbb...', '...bbb...', '...bbb...', '...bbb...', N, N, N, N],
    brume: { compte: [[1, 12], [3, 12]], zone: [N, N, N, '11.....22', '11.....22', '11.....22', '11.....22', N, N, N, N] } },

  // 13. DIFFICILE
  { nom: 'Au fond de la citerne', idee: 'On ne descend que par le goulot : envoie des rayés tout droit, puis gagne les deux coffres, un de chaque côté dans le noir.', couleurs: 5, coups: 22, coffres: [[0, 8, [0, 2, 4]], [7, 8, [1, 3, 4]]], buts: { chests: true, jelly: true },
    en: 'At the Bottom of the Cistern', conte: ['« J\'ai fait tomber mes lunettes, Nonna. » Au fond, l\'écho répond : « Menteur ! »', '"I dropped my glasses, Nonna." From the bottom, the echo replies: "Fibber!"'],
    plan: [
      ' _______ ',
      _, _, _,
      '  _____  ',
      '   ___   ',
      '  _____  ',
      _, _, _,
      ' _______ '],
    fond: [N, N, N, N, N, '...JJJ...', '..JJJJJ..', 'JJJJJJJJJ', '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.'],
    sur: [N, N, N, N, N, N, '..KKKKK..', 'KKKKKKKKK', N, N, '.KKKKKKK.'] },

  // 14. REPOS
  { nom: 'Nonna a un as dans sa manche', idee: 'Une pause à l\'ombre : écarte les atouts des deux côtés, et les bulles de limonade montent toutes seules.', couleurs: 5, coups: 20, buts: { bubbles: true, crates: true },
    en: 'Nonna Has an Ace Up Her Sleeve', conte: ['As de pique ! Encore ! C\'est le sixième du paquet, et personne n\'ose le dire.', 'Ace of spades! Again! That makes six in the deck, and nobody dares mention it.'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      '22_____22',
      '22UUUUU22',
      'UU UUU UU',
      '   ___   ',
      '  _____  ',
      ' _______ '] },

  // --- Les derniers préparatifs ---
  { nom: 'Tout un monde dans le sac à main', idee: 'Deux trésors dorment dans la doublure, un troisième entre les flacons du fond : gratte les poches et garde le rouge et le vert pour la fin.', couleurs: 5, coups: 21, tresors: [[1, 5, 3, 3], [5, 5, 3, 3], [3, 8, 3, 2]], buts: { treasures: true, vases: true, jam: 71 },
    en: 'A Whole World in One Handbag', conte: ['Un tournevis, trois mouchoirs, une confiture entamée… Nonna cherche un bonbon.', 'A screwdriver, three hankies, half a jar of jam… Nonna is looking for a sweet.'],
    plan: [
      ' _______ ',
      ' __   __ ',
      ' __   __ ',
      _, _, _, _, _,
      'aaa___ddd',
      'aaa___ddd',
      ' aa___dd '],
    sur: [N, N, N, N, N, N, 'KKKKKKKKK', N, N, N, N],
    fond: [N, N, N, '...ccc...', '...ccc...', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', '...JJJ...', '...JJJ...', N] },

  { nom: 'La brouette de cerises', idee: 'Les cerises traversent la brouette et sortent par la roue ou par le pied : trouve les clés, puis libère les hérissons qui bouchent la sortie.', couleurs: 5, coups: 28, cerises: 5, buts: { cherries: 5, keys: true, hedgehogs: true },
    en: 'The Cherry Barrow', conte: ['Il manque les cerises du gâteau. Nonna pousse, Philémon freine. Ils font du sur-place.', 'The cake needs cherries. Nonna pushes, Philémon brakes. They go nowhere.'],
    plan: [
      '  ____   ',
      ' ______  ',
      _, _, _,
      '__GGGG__ ',
      '__GGGG_  ',
      '____ __  ',
      '____ __  ',
      'hHhH hH  ',
      'KHh_ _K  '] },

  // 17. SUPER DIFFICILE
  { nom: 'N\'entre pas dans la cuisine !', idee: 'Deux poules tiennent la marmite au chaud derrière des torchons noués : choisis la couleur des bonbons du milieu pour jouer contre les deux à la fois.', couleurs: 5, coups: 28, poules: [[1, 7], [6, 7]], buts: { golden: 12, cages: true, jelly: true },
    en: 'Do Not Enter the Kitchen!', conte: ['Le couvercle danse, les poules couvent la sauce, l\'oncle Aldo dit que tout va bien.', 'The lid is dancing, the hens are minding the sauce, Uncle Aldo says all is well.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _,
      '__  _  __',
      _, _, _, _, _, _,
      ' _______ '],
    sur: [N, N, N, N, N, 'KKKKKKKKK', N, '...mmm...', '...mmm...', '...mmm...', N],
    fond: [N, N, N, N, N, N, N, N, N, N, '.JJJJJJJ.'] },

  // 18. REPOS
  { nom: 'Le soleil touche la colline', idee: 'Une pause dorée : le cœur du soleil est plein d\'œufs, ouvre sa coque de noix par un côté ou par l\'autre.', couleurs: 5, coups: 20, buts: { nuts: true, eggs: true },
    en: 'The Sun Touches the Hill', conte: ['Plus que cinq minutes. Même Nonna s\'arrête. « C\'est moi qui l\'ai commandé », dit-elle.', 'Five more minutes. Even Nonna stops. "I ordered that one myself," she says.'],
    plan: [
      '_   _   _',
      '__ ___ __',
      ' _______ ',
      _, _, _,
      '_NNNNNNN_',
      '__NFFFN__',
      '__NFFFN__',
      ' _NNNNN_ ',
      '  _____  '] },

  { nom: 'Le belvédère s\'allume', idee: 'Les lampions pendent entre les colonnes et la mousse grimpe sur les marches : garde un bonbon spécial pour le lampion le plus loin.', couleurs: 5, coups: 25, buts: { lamps: true, jelly: true },
    en: 'The Belvedere Lights Up', conte: ['« Nonna, monte vite ! » Elle est déjà dans l\'escalier. Elle a même doublé la poule.', '"Nonna, come up, quick!" She is already on the stairs. She even overtook the hen.'],
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      _, _,
      'LL _L_ LL',
      'LL _L_ LL',
      '__ ___ __',
      '__ ___ __',
      _, _],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', 'JJJJJJJJJ', 'jjjjjjjjj'] },

  // 20. LA GARDIENNE
  { nom: 'Nonna savait tout depuis midi', idee: 'Gonfle ses deux joues pour la faire rire, et garde les bonbons spéciaux pour ses bigoudis de fer et pour elle.', couleurs: 5, coups: 19, buts: { boss: 24, balloons: true, tins: true },
    en: 'Nonna Had Known Since Noon', conte: ['« Surprise ! » crie Nonna la première. Elle avait tout vu, et repassé sa robe.', '"Surprise!" shouts Nonna, before anyone. She saw it all, and ironed her dress.'],
    plan: [
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _,
      '_  ___  _',
      '_  ___  _',
      '__OO_OO__',
      '__OO_OO__',
      'II_____II',
      'II_____II',
      'II ___ II'],
    sur: [N, N, '.bbbbbbb.', 'bbb...bbb', N, N, N, N, N, N, N] },
];
