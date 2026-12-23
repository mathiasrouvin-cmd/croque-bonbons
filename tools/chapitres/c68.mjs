// Chapitre 68 « Steppe Halva » (1341 à 1360) : la dernière sera la première.
// C'est le jour de la Grande Chevauchée ! Saïna, neuf ans, a juré d'arriver première sur Galette, le plus petit poney de la steppe. Seulement voilà : elle ne sait pas
// passer devant quelqu'un dans l'embarras sans s'arrêter. Le fer à cheval, la sacoche percée, le ravin (1-3), un chameau têtu (4), une yourte fermée à clé (5),
// les chevaux sauvages qui n'aiment que les noix (6), l'aigle qui sert de taxi (7), le bol de lait (8), la roue de la charrette (9), le cheval du ciel (10),
// l'éternuement dans le paprika (11), les lutteurs trop polis (12), le caravansérail (13), les osselets (14), le feu des bergers (15), l'abricotier (16), la boue (17).
// Au soir, elle est bonne dernière. Mais dans la steppe on n'allume pas la fête sans la dernière : tous ceux qu'elle a aidés l'attendent avec un violon (18),
// un halva géant (19), et la dernière a le droit de défier le Khan... aux chatouilles (20).
// Silhouettes = images : fer pointes en l'air, sacoche à poignée qui fuit, ravin en biais, chameau à deux bosses, yourte, lasso, aigle, bol fumant, roue, cheval debout,
// balance d'épices, cercle de lutte, créneaux, osselet, flamme, abricotier, étrier, violon à tête de cheval, halva entamé, le Khan et sa moustache.
// Caisses : les pierres du ravin (3), le pied du bol (8), la grande porte (13). Géants = de gros poneys comme Galette : les lutteurs sur leur tapis (12) et le promeneur (14).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['choco', 'fogs'],
  couleurs: { cadre: '#ffe6b8', ombre: '#8a3a22', panneau: '#dd8a4c', ciel: '#f8fbe3', ciel2: '#dcefc0', sol: '#b7bf62', contour: '#a34f2b', carte: ['#e9dc8c', '#b98242'] },
  // Galette de profil : une tête crème, une grosse crinière brune, une bride turquoise
  embleme: '<path d="M44 14L54 2 62 16Q88 28 92 94H44Q50 74 44 62L26 70Q8 72 8 56 10 46 24 38 30 20 44 14Z" fill="#fff0cf" INK/><path d="M46 14Q52 -2 66 8 90 14 96 46 100 72 94 95H74Q80 60 62 40 56 30 38 32 38 20 46 14Z" fill="#5b2c20" INK/><path d="M29 35L43 63" fill="none" stroke="#12a19a" stroke-width="8" stroke-linecap="round"/><circle cx="44" cy="40" r="5" fill="#3a1024"/><circle cx="17" cy="57" r="3" fill="#3a1024"/>',
};
export default [
  // --- Le matin : tout le monde part, sauf Saïna ---
  { nom: 'Un fer à cheval pour la chance', idee: 'Pointes en l\'air, sinon la chance coule : lève la brume du matin avec du jaune, puis casse les œufs cachés au creux du fer.', couleurs: 5, coups: 18, buts: { eggs: true, jelly: true },
    en: 'A Horseshoe for Luck', conte: ['Trois, deux, un, partez ! Saïna cherche encore le quatrième fer de Galette.', 'Three, two, one, go! Saïna is still looking for Galette\'s fourth horseshoe.'],
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '____ ____',
      _, _,
      '__FFFFF__',
      '__FFFFF__',
      ' _______ '],
    fond: [N, N, N, N, N, N, '..jjjjj..', '..jjjjj..', N, N, '.jjjjjjj.'],
    brume: { compte: [[2, 18]], zone: [N, N, N, N, N, N, N, '..11111..', '..11111..', '..11111..', N] } },

  { nom: 'La sacoche a une fuite', idee: 'Le chocolat a fondu au fond et coule par le trou : bois-le en descendant par le milieu, et garde le jaune et le rouge pour les pots des deux poches.', couleurs: 5, coups: 24, buts: { vases: true, choco: true },
    en: 'The Saddlebag Has Sprung a Leak', conte: ['Trot, trot, plof. Mamie avait dit : « Surtout, ne mets pas le goûter au soleil. »', 'Trot, trot, plop. Granny did say: "Whatever you do, keep the snack out of the sun."'],
    plan: [
      ' _______ ',
      ' __   __ ',
      ' __   __ ',
      _, _,
      'ccc___aaa',
      'ccc___aaa',
      'ccc___aaa',
      'XXXXXXXXX',
      'XXXXXXXXX',
      'XXXXXX   '] },

  { nom: 'Saute le ravin, Galette !', idee: 'Le ravin coupe la steppe en biais : passe par le haut ou par le bas, et enlève les pierres qui empêchent les bulles de monter.', couleurs: 5, coups: 20, buts: { bubbles: true, crates: true },
    en: 'Jump the Ravine, Galette!', conte: ['Galette regarde le ravin. Le ravin regarde Galette. On fera le tour.', 'Galette looks at the ravine. The ravine looks at Galette. They go around.'],
    plan: [
      _, _,
      '______  _',
      '_____  __',
      '____  ___',
      '___  ____',
      '__  _____',
      '222___222',
      '222___222',
      'UUU___UUU',
      'UUUU_UUUU'] },

  // --- Saïna s'arrête pour tout le monde ---
  { nom: 'Le chameau ne bougera pas', idee: 'La caravane part de la première bosse : joue contre elle pour la faire avancer, et réveille les hérissons blottis entre les pattes.', couleurs: 5, coups: 22, rails: [[[1, 1], [1, 4], [7, 4]]], buts: { rails: true, hedgehogs: true },
    en: 'The Camel Won\'t Budge', conte: ['« Il attend qu\'on lui dise s\'il te plaît », explique le marchand. Depuis mardi.', '"He is waiting for someone to say please," says the merchant. Since Tuesday.'],
    plan: [
      '       __',
      ' __ __ __',
      ' __ __ __',
      _, _, _, _, _,
      '___   ___',
      'hHh   HhH',
      'HhH   hHh'],
    sur: [N, N, N, N, N, N, '..mmmmm..', '..mmmmm..', N, N, N] },

  { nom: 'Qui a claqué la porte ?', idee: 'Les clés sont au pied des deux murs, sous les mèches qui brûlent : choisis ton côté, la porte s\'ouvre à la dernière clé.', couleurs: 5, coups: 26, meche: 10, buts: { keys: true, timers: true, jelly: true },
    en: 'Who Slammed the Door?', conte: ['Le vent a fermé la yourte. Le berger est dehors, la soupe est dedans.', 'The wind shut the yurt. The shepherd is outside, the soup is inside.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '___GGG___',
      '___GGG___',
      '___GGG___',
      'KK_GGG_KK'],
    sur: [N, N, N, N, '.tt...tt.', N, 'kk.....kk', 'KKK...KKK', 'KKK...KKK', 'KKK...KKK', N],
    fond: [N, N, N, N, N, N, N, 'jjjJJJjjj', 'jjjJJJjjj', 'jjjJJJjjj', '...JJJ...'] },

  { nom: 'Un lasso plein de noix', idee: 'La corde est nouée de grilles : défais le nœud pour atteindre les ballons, leur souffle ouvrira les noix du tas.', couleurs: 5, coups: 24, buts: { balloons: true, nuts: true, cages: true },
    en: 'A Lasso Full of Walnuts', conte: ['On n\'attrape pas un cheval sauvage. On lui propose une noix, et on attend.', 'You don\'t catch a wild horse. You offer it a walnut, and you wait.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '___   ___',
      '___   ___',
      '___   ___',
      _,
      ' _______ ',
      '   ______',
      '    _____',
      '__NNN_OOO',
      '__NNN____'],
    sur: [N, N, N, N, N, N, N, '...kkkkkk', '....kkkkk', N, N] },

  // 7. DIFFICILE
  { nom: 'La poule a pris l\'aigle', idee: 'La passagère est assise au milieu du dos : fais-la pondre, pendant que la confiture remonte de la queue jusqu\'au bout des ailes.', couleurs: 5, coups: 25, poules: [[4, 4]], buts: { jam: 62, golden: 12 },
    en: 'The Hen Took the Eagle', conte: ['« Au marché, et vite ! » dit la poule. L\'aigle n\'ose pas dire qu\'il n\'est pas un taxi.', '"To the market, quick!" says the hen. The eagle dares not say he is no taxi.'],
    plan: [
      '__     __',
      '___ _ ___',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ '],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'] },

  // 8. REPOS
  { nom: 'Le grand bol de lait tiède', idee: 'Une pause : les abeilles sont venues pour le miel, attrape-les avant de gratter le pied du bol.', couleurs: 5, coups: 17, buts: { flies: true, crates: true },
    en: 'The Big Bowl of Warm Milk', conte: ['Une bergère t\'invite, ça ne se refuse pas. Galette a déjà la moustache blanche.', 'A shepherdess invites you in, and you can\'t say no. Galette has a milk moustache.'],
    plan: [
      '  _ _ _  ',
      '  _ _ _  ',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  33333  '],
    sur: [N, N, N, N, '.bbbbbbb.', '.bbbbbbb.', N, N, N, N, N] },

  { nom: 'La charrette a perdu sa roue', idee: 'Le moyeu est en fer et la jante porte les lampions : fabrique tes bonbons spéciaux au milieu, et garde un coup pour le dernier lampion.', couleurs: 5, coups: 30, buts: { tins: true, lamps: true },
    en: 'The Cart Lost Its Wheel', conte: ['La roue a continué toute seule. À cette heure-ci, elle est en tête de la course.', 'The wheel kept going on its own. By now, it is leading the race.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '__  _  __',
      '__  _  __',
      _,
      '___TTT___',
      _,
      '__  _  __',
      'L_  _  _L',
      'LL_____LL',
      ' LL___LL '] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le cheval du ciel', idee: 'Sa crinière et sa queue sont en chocolat et poussent sans arrêt : coiffe-le vite, puis fais briller sa tête, son ventre et ses quatre sabots.', couleurs: 5, coups: 19, tapis: [[6, 1]], buts: { choco: true, jelly: true },
    en: 'The Horse of the Sky', conte: ['La légende dit qu\'il court devant l\'orage. Elle ne dit pas qu\'il salue Galette.', 'Legend says he runs before the storm. It doesn\'t say he greets Galette.'],
    plan: [
      '     _ _ ',
      '    X___ ',
      '   XX____',
      '   XX____',
      'X  XX__  ',
      'XXXX_____',
      _, _,
      '________ ',
      '___  ___ ',
      '___  ___ '],
    fond: [N, N, '.....JJJJ', '.....JJJJ', N, N, N, 'JJJJJJJJJ', 'JJJJJJJJ.', 'JJJ..JJJ.', 'JJJ..JJJ.'] },

  // --- L'après-midi : encore un petit arrêt ---
  { nom: 'Atchoum dans le paprika', idee: 'Le miroir joue des deux côtés de la balance : un coffre sur chaque plateau, et du rouge pour dissiper le nuage du milieu.', couleurs: 5, coups: 20, miroir: true, coffres: [[0, 7, [0, 2, 4]], [7, 7, [1, 3, 4]]], buts: { chests: true, jelly: true },
    en: 'Achoo in the Paprika', conte: ['Le marchand pèse ses épices. Il pèse, il pèse, il… ATCHOUM ! Tout est à repeser.', 'The merchant weighs his spices. He weighs, and weighs, and… ACHOO! Start again.'],
    plan: [
      '   ___   ',
      _, _, _,
      '_  ___  _',
      '_  ___  _',
      _, _, _,
      '   ___   ',
      ' _______ '],
    fond: [N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '.JJJJJJJ.'],
    brume: { compte: [[0, 26]], zone: [N, N, N, N, '...111...', '...111...', '...111...', '...111...', '...111...', N, N] } },

  { nom: 'Les lutteurs se disent bonjour', idee: 'Deux gros poneys se saluent au centre du cercle : pousse-les pour libérer la place, ouvre le tapis rouge, puis la doublure bleue dessous.', couleurs: 5, coups: 23, geants: [[2, 4, 2, 2, 8], [5, 4, 2, 2, 8]], buts: { giants: true, vases: true },
    en: 'The Wrestlers Say Hello', conte: ['« Après vous. » « Je n\'en ferai rien. » Le combat devait commencer à midi.', '"After you." "No, I insist." The match was supposed to start at noon.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      'aaaaaaaaa',
      'aaaaaaaaa',
      ' eeeeeee ',
      '  eeeee  '] },

  // 13. DIFFICILE
  { nom: 'Le caravansérail ferme tôt', idee: 'La fontaine de la cour bouillonne derrière la grande porte : casse-la pour laisser monter les bulles, et lave les deux tours.', couleurs: 5, coups: 23, buts: { bubbles: true, crates: true, jelly: true },
    en: 'The Caravanserai Closes Early', conte: ['« Fermé ! » dit le gardien. « Mais je suis dedans », dit Saïna. Il réfléchit.', '"Closed!" says the keeper. "But I am inside," says Saïna. He thinks about it.'],
    plan: [
      '_ _ _ _ _',
      _, _,
      '__ ___ __',
      '__ ___ __',
      _, _,
      '__33333__',
      '__33333__',
      '__UUUUU__',
      '__UUUUU__'],
    fond: [N, N, N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ'] },

  // 14. REPOS
  { nom: 'Une partie d\'osselets', idee: 'Une pause à l\'ombre : le gros poney fait les cent pas dans le jeu, et la moitié du tas d\'osselets ronfle.', couleurs: 5, coups: 18, geants: [[3, 6, 2, 2, 8, 'marche']], buts: { hedgehogs: true, giants: true },
    en: 'A Game of Knucklebones', conte: ['Les anciens cherchent une joueuse. Règle numéro un : ne pas s\'asseoir sur les pions.', 'The elders need a player. Rule number one: do not sit on the pieces.'],
    plan: [
      '___   ___',
      '____ ____',
      _,
      ' _______ ',
      '  _____  ',
      ' _______ ',
      _, _,
      '___hHh___',
      '_hHhHhHh_',
      'HhHh hHhH'] },

  { nom: 'Une flamme pour la nuit', idee: 'Trois grelots d\'argent dorment sous la suie : un au cœur de la flamme, deux sous les bûches. La flamme d\'abord ?', couleurs: 5, coups: 23, tresors: [[3, 6, 3, 2], [0, 9, 3, 2], [6, 9, 3, 2]], buts: { treasures: true, jelly: true },
    en: 'A Flame for the Night', conte: ['Un berger a froid aux pieds. Saïna souffle sur les braises et y laisse sa frange.', 'A shepherd has cold feet. Saïna blows on the embers and loses her fringe.'],
    plan: [
      '    _    ',
      '   ___   ',
      '   ____  ',
      ' _ _____ ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      '___   ___',
      '___   ___'],
    fond: [N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', N, 'JJJ...JJJ', 'JJJ...JJJ'] },

  { nom: 'L\'abricotier sous son filet', idee: 'Les clés sont tombées de chaque côté du tronc : le filet se défait en chemin, et le tronc creux s\'ouvre à la fin.', couleurs: 5, coups: 27, buts: { keys: true, cages: true, jelly: true },
    en: 'The Apricot Tree in Its Net', conte: ['Le filet devait arrêter les oiseaux. Il a attrapé trois oncles et un cousin.', 'The net was meant to stop the birds. It caught three uncles and a cousin.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '   GGG   ',
      '   GGG   ',
      ' __GGG__ ',
      'K__GGG__K'],
    sur: [N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', 'kkk...kkk', N, N, N, N],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'] },

  // 17. SUPER DIFFICILE
  { nom: 'De la boue jusqu\'aux étriers', idee: 'Les cerises descendent par les deux branches de l\'étrier et se coincent sur les noix : ouvre-leur une colonne, et garde les ballons pour le plus gros du tas.', couleurs: 5, coups: 22, cerises: 5, buts: { cherries: 5, nuts: true, balloons: true },
    en: 'Mud up to the Stirrups', conte: ['L\'orage est passé. Galette aussi, mais très lentement, et sans ses chaussettes.', 'The storm has passed. So has Galette, very slowly, and without her socks.'],
    plan: [
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _,
      '___   ___',
      '___   ___',
      '___   ___',
      '_________',
      '__OOOOO__',
      'NNNNNNNNN',
      'NNNNNNNNN'] },

  // --- Le soir : on attendait la dernière ---
  // 18. REPOS
  { nom: 'Le violon à tête de cheval', idee: 'Une pause en musique : le vernis à la confiture part de la tête du cheval, descend le long manche et couvre toute la caisse, les abeilles dansent devant.', couleurs: 5, coups: 22, buts: { jam: 60, flies: true },
    en: 'The Horse-Head Fiddle', conte: ['Dernière ! Tout le monde est couché, sûrement. Alors, qui joue du violon ?', 'Last! Everyone must be in bed by now. So who is playing the fiddle?'],
    plan: [
      '  ___    ',
      '  _____  ',
      '   ___   ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      ' _______ ',
      _, _, _, _],
    sur: [N, N, N, N, N, N, '.bbbbbbb.', 'bbbbbbbbb', 'bbbbbbbbb', N, N],
    fond: ['..cc.....', N, N, N, N, N, N, N, N, N, N] },

  { nom: 'Un halva grand comme une yourte', idee: 'Quelqu\'un a déjà croqué dans le côté : la poule pond sur le gâteau, et la croûte du bas ne cède qu\'aux bonbons spéciaux.', couleurs: 5, coups: 24, poules: [[2, 4]], buts: { golden: 15, tins: true },
    en: 'A Halva as Big as a Yurt', conte: ['Tous ceux que tu as aidés ont apporté leur sucre. On n\'allait pas commencer sans toi !', 'Everyone you helped brought their sugar. We were not going to start without you!'],
    plan: [
      ' _______ ',
      _, _,
      '______   ',
      '______   ',
      '______   ',
      _, _, _,
      '_TTT_TTT_',
      ' _TT_TT_ '] },

  // 20. GARDIEN
  { nom: 'Le Khan craint les chatouilles', idee: 'Sa moustache de chocolat repousse dès qu\'on l\'oublie : taille-la, allume les lampions de sa barbe, et guili-guili !', couleurs: 5, coups: 26, buts: { boss: 24, choco: true, lamps: true },
    en: 'The Khan Is Ticklish', conte: ['La dernière peut défier le Khan. Nul ne l\'a jamais couché. Mais qui a essayé les côtes ?', 'The last one may challenge the Khan. No one has ever won. But who tried the ribs?'],
    plan: [
      '    _    ',
      '   ___   ',
      ' _______ ',
      _,
      '__ ___ __',
      _,
      '_________',
      'XXX___XXX',
      'XXX___XXX',
      'XX LLL XX',
      'XX LLL XX'] },
];
