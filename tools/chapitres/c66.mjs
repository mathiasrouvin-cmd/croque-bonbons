// Chapitre 66 « Delta Mirabelle » (1301 à 1320) : la descente la plus lente du monde.
// Dans le delta, une fois par an, on descend la rivière en barque à fond plat, et c'est le DERNIER arrivé qui gagne. Seule règle : interdit de jeter l'ancre.
// Prunelle, huit ans, la fille la plus pressée du pays, s'est inscrite sans lire le règlement jusqu'au bout ! Face à elle, Échalas le flamant, champion
// de l'immobilité, et les Rondin, une famille de castors qui bâtit une maison à chaque virage. Le départ dans la vase (1301), les mirabelles qui filent (1302), les clés à l'eau (1303),
// Échalas dort debout (1304), les nasses (1305), un œuf à la coque pour perdre trois minutes (1306), et soudain : Échalas a bougé (1307) ! Les bougies du soir (1308),
// une forêt de pattes dans la brume (1309), le delta vu du ciel (1310), la fuite (1311), le marché (1312), la hutte des Rondin par en dessous (1313), les plongeons (1314),
// le barrage (1315), la chaussette (1316), la nuit perdue dans la roselière (1317), la mer en vue et mille politesses (1318), l'arrivée à reculons (1319)…
// et l'arbitre, un vieux castor, qui dort sur la ligne depuis l'an dernier : personne n'était jamais arrivé (1320).
// Une silhouette par étape : la barque et sa voile, le méandre, les cabanes, le flamant et son nid, les nasses, le coquetier, les jumelles, le bateau en papier, les pattes, le delta,
// la barque qui penche, la balance, la hutte et son tunnel, le plongeoir, le pilier de troncs, la chaussette, le labyrinthe, le goulet, le drapeau, la tête du castor et ses deux dents.
// Chocolat = le limon ; cerises = les mirabelles ; confiture = leur jus ; lampions = les bougies ; poules = les canes. Caisses : 1308, 1314 et 1318. Géants : 1307 et 1317.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['chests', 'bubbles'],
  couleurs: { cadre: '#cdeaf6', ombre: '#1d4a70', panneau: '#69afd2', ciel: '#fff9e4', ciel2: '#ffe3a3', sol: '#7fbfb6', contour: '#2d6f9c', carte: ['#ffd987', '#4f9cc4'] },
  // Échalas le flamant : un cou en S, un gros corps corail, un bec noir, une seule patte
  embleme: '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M66 66V95H78M56 66L46 80 60 85" stroke="#3a1420" stroke-width="10"/><path d="M66 66V95H78M56 66L46 80 60 85" stroke="#ffb03a" stroke-width="4"/><path d="M52 58C24 52 54 34 42 18 36 9 26 12 24 18" stroke="#3a1420" stroke-width="20"/></g><path d="M42 58C42 44 58 38 72 42 84 44 92 36 98 38 98 60 84 74 66 74 50 74 42 68 42 58Z" fill="#ff8064" INK/><path d="M52 58C24 52 54 34 42 18 36 9 26 12 24 18" fill="none" stroke="#ff8064" stroke-width="11" stroke-linecap="round"/><path d="M26 10Q4 12 8 38 22 36 28 26Z" fill="#fff3e0" INK/><path d="M8 28Q7 34 8 38 18 37 23 32Z" fill="#3a1420"/><circle cx="34" cy="15" r="3.5" fill="#3a1420"/><path d="M56 60Q72 64 86 54" fill="none" stroke="#ffd2bf" stroke-width="6" stroke-linecap="round"/>',
};
export default [
  // --- Prêts ? Doucement… ---
  { nom: 'Prêts ? Doucement… partez !', idee: 'La voile est pleine de vase et la barque posée sur le limon : ouvre les deux coffres de bord, leurs cadeaux creuseront le fond avant qu\'il ne remonte.', couleurs: 5, coups: 21, coffres: [[1, 5, [0, 1, 3]], [6, 5, [1, 2, 4]]], buts: { chests: true, choco: true, jelly: true },
    en: 'Ready? Slowly… Go!', conte: ['Le dernier arrivé gagne ! Prunelle, la plus pressée du pays, n\'avait pas tout lu.', 'Last one home wins! Prunelle, the hastiest girl around, skipped that line.'],
    plan: [
      '   ___   ',
      '   _____ ',
      '   ______',
      '   _____ ',
      '   ___   ',
      _, _, _,
      'XXXXXXXXX',
      ' XXXXXXX ',
      '  XXXXX  '],
    fond: ['...JJJ...', '...JJJJJ.', '...JJJJJJ', '...JJJJJ.', N, N, N, N, N, N, N] },

  { nom: 'Cinq mirabelles à la dérive', idee: 'La rivière fait un coude : deux nasses de fioles barrent la route des fruits, choisis laquelle vider d\'abord.', couleurs: 5, coups: 25, cerises: 5, buts: { cherries: 5, vases: true, jelly: true },
    en: 'Five Plums Adrift', conte: ['Cinq mirabelles sautent par-dessus bord. Elles non plus n\'ont pas lu le règlement.', 'Five plums jump overboard. They have not read the rules either.'],
    plan: [
      '_______  ',
      '_______  ',
      '_______  ',
      _, _,
      'ddd__aaa_',
      'ddd__aaa_',
      'ddd__aaa_',
      '  _______',
      '  _______',
      '  _______'],
    fond: [N, N, N, N, N, N, N, N, '..JJJJJJJ', '..JJJJJJJ', '..JJJJJJJ'] },

  { nom: 'Les clés tombées à l\'eau', idee: 'Les clés sont au bout des pilotis, sous les bulles : la vase colle aux pilotis, fais monter les bulles d\'un côté, puis de l\'autre, et les cabanes s\'ouvrent.', couleurs: 5, coups: 24, buts: { keys: true, bubbles: true, jelly: true },
    en: 'Keys Overboard', conte: ['Le pêcheur a perdu ses clés. Prunelle l\'aide à chercher. Très, très lentement.', 'The fisherman lost his keys. Prunelle helps him look. Very, very slowly.'],
    plan: [
      ' __   __ ',
      '____ ____',
      '_GG___GG_',
      '_GG___GG_',
      _, _, _,
      'UUU___UUU',
      'UUU___UUU',
      'UU     UU',
      'K_     _K'],
    fond: [N, N, '.JJ...JJ.', '.JJ...JJ.', N, N, N, 'jjj...jjj', 'jjj...jjj', 'jj.....jj', 'JJ.....JJ'] },

  // --- On traîne exprès ---
  { nom: 'Échalas ne bouge plus', idee: 'Le champion dort debout sur son nid : réveille les hérissons blottis dans ses plumes, mais pense aussi à sa tête, tout là-haut, pleine de sommeil.', couleurs: 5, coups: 22, buts: { eggs: true, hedgehogs: true, jelly: true },
    en: 'Stilts Stands Still', conte: ['Échalas, le champion, n\'a pas avancé depuis mardi. Des hérissons ont emménagé.', 'Stilts, the champion, has not moved since Tuesday. Hedgehogs have moved in.'],
    plan: [
      ' ____    ',
      '_____    ',
      '_ ___    ',
      '  ___    ',
      '  _______',
      _, _,
      '_HhHhHhH_',
      ' HhFFFhH ',
      '  FFFFF  ',
      '  FFFFF  '],
    fond: ['.JJJJ....', 'JJJJJ....', 'J.JJJ....', '..JJJ....', N, N, N, N, N, '..JJJJJ..', '..JJJJJ..'] },

  { nom: 'Les deux nasses', idee: 'Deux paniers d\'osier l\'un sur l\'autre : le goulot est noué, défais-le pour atteindre les noix du fond.', couleurs: 5, coups: 25, buts: { cages: true, nuts: true },
    en: 'Two Fish Traps', conte: ['Prunelle entre dans une nasse, pour voir. Sortir prendra bien une heure. Parfait !', 'Prunelle climbs into a trap, just to see. Getting out takes an hour. Perfect!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      '__NNNNN__',
      '__NNNNN__',
      ' _______ ',
      '  _____  '],
    sur: [N, N, N, N, '.KKKKKKK.', '..KKKKK..', '.KKKKKKK.', N, N, N, N] },

  { nom: 'Un œuf à la coque, trois minutes', idee: 'Les canes pondent de chaque côté du coquetier, mais les minuteurs du haut grésillent : lequel des deux presse le plus ?', couleurs: 5, coups: 22, meche: 11, poules: [[1, 4], [6, 4]], buts: { golden: 15, timers: true },
    en: 'A Three-Minute Egg', conte: ['Trois minutes de gagnées ! Enfin, de perdues. Enfin… Prunelle reprend un œuf.', 'Three minutes gained! Well, lost. Well… Prunelle has another egg.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      '   ___   ',
      '  _____  ',
      ' _______ '],
    sur: [N, '..ttttt..', '..ttttt..', N, N, N, N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Échalas a bougé une patte !', idee: 'Les verres sont pleins de buée et il fait les cent pas entre les deux jumelles : dénoue les cordons du bas pour gonfler les ballons, et frappe-le au passage.', couleurs: 5, coups: 24, geants: [[0, 3, 2, 2, 8, 'marche']], buts: { giants: true, balloons: true, cages: true, jelly: true },
    en: 'Stilts Moved a Leg!', conte: ['Scandale ! Douze castors sortent leurs jumelles. « J\'avais une crampe », dit Échalas.', 'Scandal! Twelve beavers grab their binoculars. "I had a cramp," says Stilts.'],
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      _, _, _,
      '____ ____',
      '_OO_ _OO_',
      '_OO_ _OO_',
      '____ ____',
      ' __   __ '],
    fond: ['.JJ...JJ.', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N, N, N, N, N, N, N, '.JJ...JJ.'],
    sur: [N, N, N, N, N, N, 'KKKK.KKKK', 'K..K.K..K', 'K..K.K..K', 'KKKK.KKKK', N] },

  // 8. REPOS
  { nom: 'Mille bougies sur l\'eau', idee: 'Une pause dans un bateau en papier : allume toutes les bougies du pont, elles partiront ensemble et laisseront voir la cale.', couleurs: 5, coups: 20, buts: { lamps: true, crates: true },
    en: 'A Thousand Candles Afloat', conte: ['Le soir, chacun pose une bougie sur la rivière. Même les pressés se taisent.', 'At dusk, everyone sets a candle on the river. Even the hasty fall silent.'],
    plan: [
      '   ___   ',
      '  _____  ',
      '_ _____ _',
      _, _, _, _, _,
      ' LLLLLLL ',
      ' 2222222 ',
      '  33333  '] },

  { nom: 'Une forêt de pattes', idee: 'La brume du matin cache des boîtes entre les pattes : lève un côté, et garde tes bonbons spéciaux pour ce qui est dessous.', couleurs: 5, coups: 26, buts: { tins: true, jelly: true },
    en: 'A Forest of Legs', conte: ['Toute la famille d\'Échalas est venue l\'encourager. Personne ne bouge. Quelle ambiance !', 'All of Stilts\'s family came to cheer. Nobody moves. What an atmosphere!'],
    plan: [
      ' _______ ',
      ' _______ ',
      _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      'TT ___ TT',
      'TT ___ TT'],
    fond: [N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', '...JJJ...', '...JJJ...'],
    brume: { compte: [[1, 11], [4, 11]], zone: [N, N, N, N, N, N, N, '11.....22', '11.....22', '11.....22', '11.....22'] } },

  // 10. LE GRAND TABLEAU
  { nom: 'Le delta vu du ciel', idee: 'La rivière s\'ouvre comme une main autour de ses deux îles : lave ses trois bras, et chasse les abeilles que les vagues promènent au large.', couleurs: 5, coups: 20, buts: { jelly: true, flies: true },
    en: 'The Delta from Above', conte: ['Vu du ciel, le delta ressemble à une main qui dit : « Doucement, doucement. »', 'From the sky, the delta looks like a hand saying: "Slow down, slow down."'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      '___ _ ___',
      '__  _  __',
      '__  _  __',
      _, _, _, _],
    sur: [N, N, N, N, N, N, N, 'bbb...bbb', 'bbb...bbb', N, N],
    fond: ['...JJJ...', '..JJJJJ..', '.JJJJJJJ.', 'JJJJJJJJJ', 'JJJ.J.JJJ', 'JJ..J..JJ', 'JJ..J..JJ', 'JJJJJJJJJ', N, N, N],
    tapis: [[8, 1], [10, -1]] },

  // --- Trop de détours ---
  { nom: 'Ça fuit dans la cale', idee: 'La barque penche et la vase entre par la proue : ouvre les deux coffres pour la repousser, puis fais couler le jus de la poupe jusqu\'en bas.', couleurs: 5, coups: 21, coffres: [[1, 3, [0, 1, 2]], [4, 5, [2, 3, 4]]], buts: { jam: 68, chests: true, choco: true },
    en: 'A Leak in the Hold', conte: ['La barque fuit ! Du jus de mirabelle. Prunelle bouche le trou avec sa bouche.', 'The boat is leaking! Plum juice. Prunelle plugs the hole with her mouth.'],
    plan: [
      '___      ',
      '_____    ',
      '_______  ',
      _, _,
      '______XXX',
      '______XXX',
      ' _____XXX',
      '  __XXXXX',
      '   XXXXXX',
      '     XXXX'],
    fond: ['ccc......', N, N, N, N, N, N, N, N, N, N] },

  { nom: 'Un kilo, mais un par un', idee: 'La balance a un plateau de chaque couleur : vide-les, et laisse filer les bulles du pied par le milieu.', couleurs: 5, coups: 22, buts: { vases: true, bubbles: true },
    en: 'One Kilo, One by One', conte: ['« Un kilo de mirabelles, mais une par une. » La marchande a déjà fermé deux fois.', '"A kilo of plums, one at a time." The stall has already closed twice.'],
    plan: [
      '   ___   ',
      _, _,
      '__ ___ __',
      '__ ___ __',
      'cc_____ee',
      'ccc___eee',
      'ccc___eee',
      'ccc___eee',
      '   UUU   ',
      '  UUUUU  '] },

  // 13. DIFFICILE
  { nom: 'La porte est sous l\'eau', idee: 'Sous l\'eau, tout remonte : dénoue les roseaux autour des deux clés pour ouvrir la hutte, puis nettoie le salon et le tunnel.', couleurs: 5, coups: 21, envers: true, buts: { keys: true, jelly: true },
    en: 'The Door Is Underwater', conte: ['Chez les Rondin, on entre en plongeant. Le paillasson flotte au plafond.', 'You dive to enter the Rondins\' home. The doormat floats on the ceiling.'],
    plan: [
      '   ___   ',
      '  GGGGG  ',
      ' _GGGGG_ ',
      'K_GGGGG_K',
      _, _, _, _,
      '______   ',
      '______   ',
      '____     '],
    sur: [N, N, '.K.....K.', '.K.....K.', 'KKKKKKKKK', N, N, N, N, N, N],
    fond: [N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N, 'JJJJJJ...', 'JJJJJJ...', 'JJJJ.....'] },

  // 14. REPOS
  { nom: 'Plouf ! font les petits Rondin', idee: 'Une pause sous le plongeoir : casse son pied de bois et chatouille les baigneurs quand ils ouvrent un œil.', couleurs: 5, coups: 21, buts: { hedgehogs: true, crates: true },
    en: 'Splash Go the Little Rondins', conte: ['Cinq petits castors plongent, un hérisson fait la bombe. Dix sur dix pour tous.', 'Five little beavers dive, a hedgehog does a cannonball. Ten out of ten for all.'],
    plan: [
      '_____    ',
      '_____    ',
      '______   ',
      _, _, _, _,
      '222______',
      '222_hHhHh',
      '222_HhHhH',
      '222______'] },

  { nom: 'Le barrage baladeur', idee: 'Un pilier de troncs ficelés sépare deux réserves de noix : coupe la ficelle au milieu, ou vide d\'abord un côté ?', couleurs: 5, coups: 26, buts: { nuts: true, cages: true },
    en: 'The Wandering Dam', conte: ['Les Rondin ont oublié d\'attacher leur barrage. Il les suit depuis midi.', 'The Rondins forgot to tie down their dam. It has been following them since noon.'],
    plan: [
      _,
      ' _______ ',
      _,
      ' _______ ',
      _,
      ' _______ ',
      _,
      ' NN___NN ',
      'NN_____NN',
      ' NN___NN ',
      _],
    sur: [N, N, N, N, N, '...KKK...', '...KKK...', '...KKK...', '...KKK...', '...KKK...', N] },

  // --- La nuit dans les roseaux ---
  { nom: 'Une chaussette, trois heures', idee: 'Une cane couve dans la jambe, trois goûters dorment sous les rayures du pied : commence par le talon ou par les orteils ?', couleurs: 5, coups: 22, poules: [[5, 2]], tresors: [[0, 7, 2, 2], [3, 7, 2, 2], [6, 7, 3, 2]], buts: { golden: 12, treasures: true, jelly: true },
    en: 'One Sock, Three Hours to Dry', conte: ['Une chaussette mouillée ? Trois heures d\'arrêt ! Une cane s\'installe dedans.', 'A wet sock? That is a three-hour stop! A duck moves right in.'],
    plan: [
      '   ______',
      '   ______',
      '   ______',
      '   ______',
      '   ______',
      ' ________',
      _, _, _, _,
      ' _______ '],
    fond: ['...JJJJJJ', N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.'] },

  // 17. SUPER DIFFICILE
  { nom: 'Perdus dans la grande roselière', idee: 'Un seul chemin en lacets : les lucioles changent de couleur en haut, un gros dormeur bouche le milieu, et les lanternes attendent sur deux étages.', couleurs: 5, coups: 20, geants: [[4, 5, 2, 2, 8]], buts: { giants: true, balloons: true, lamps: true, jelly: true },
    en: 'Lost in the Great Reeds', conte: ['À force de traîner, ils sont perdus. « Enfin ! » soupire Échalas, ravi.', 'After all that dawdling, they are lost. "At last!" sighs Stilts, delighted.'],
    plan: [
      _, _, _,
      '   ______',
      '   ______',
      _,
      '______LLL',
      '______   ',
      '______   ',
      'OOO___LLL',
      'OOO___LLL'],
    fond: ['JJJ......', 'JJJ......', N, '...JJJJJJ', '...JJJJJJ', 'jj.....jj', 'jj.......', 'JJJJJJ...', 'JJJJJJ...', '......JJJ', 'JJJ...JJJ'],
    sur: [N, N, N, '...mmmmmm', '...mmmmmm', N, N, N, N, N, N] },

  // --- La mer en vue ---
  // 18. REPOS
  { nom: 'Passez donc, j\'insiste !', idee: 'Une pause au goulet : le jus arrive par le haut, pousse-le jusqu\'à la mer et ouvre la petite barrière.', couleurs: 5, coups: 20, buts: { jam: 73, crates: true },
    en: 'After You, I Insist!', conte: ['La mer est là ! Plus personne ne veut passer devant. « Après vous. » « Non, vous. »', 'The sea at last! Now nobody will go first. "After you." "No, after you."'],
    plan: [
      _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _,
      '__33333__',
      '__22222__'],
    fond: ['....c....', N, N, N, N, N, N, N, N, N, N] },

  { nom: 'L\'arrivée en marche arrière', idee: 'Le drapeau d\'arrivée cache ses coffres dans la toile et ses boîtes au pied du mât : ouvre, garde les cadeaux, puis lève la brume.', couleurs: 5, coups: 21, coffres: [[4, 1, [0, 2, 4]], [6, 4, [0, 1, 3]]], buts: { chests: true, tins: true },
    en: 'Finishing in Reverse', conte: ['Ils rament à reculons, coque contre coque. Le drapeau d\'arrivée s\'impatiente.', 'They row backwards, hull against hull. The finish flag is losing patience.'],
    plan: [
      _, _,
      '________ ',
      '________ ',
      _, _,
      '___      ',
      '___      ',
      '___      ',
      'TTTTT_   ',
      'TTTTT_   '],
    brume: { compte: [[1, 18]], zone: [N, N, N, N, N, N, N, N, '111......', '111111...', '111111...'] } },

  // 20. GARDIEN
  { nom: 'Le Grand Castor dort sur la ligne', idee: 'Réveille l\'arbitre à coups de bonbons spéciaux : ses deux dents sont en œufs dorés, et les mirabelles tombent sur son nez.', couleurs: 5, coups: 20, cerises: 3, buts: { boss: 24, eggs: true, cherries: 3, flies: true },
    en: 'The Great Beaver Naps on the Line', conte: ['Il attend depuis l\'an dernier ! La coupe va à Prunelle, dernière d\'une mirabelle.', 'He has waited since last year! The cup goes to Prunelle, last by one plum.'],
    plan: [
      '__     __',
      '___   ___',
      _, _, _, _, _, _,
      ' FFFFFFF ',
      '  FF FF  ',
      '  FF FF  '],
    sur: [N, N, N, N, 'bbb...bbb', 'bbbKKKbbb', 'bbbKKKbbb', 'KKKKKKKKK', N, N, N] },
];
