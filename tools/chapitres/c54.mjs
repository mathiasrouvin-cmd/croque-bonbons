// Chapitre 54 « Chalet Fondue » (1061 à 1080) : le chien qui enterrait les clés.
// Ce soir, tante Reblochonne fait la plus grande fondue du monde et toute la vallée est invitée. Mais plus une porte ne s'ouvre à la station :
// Barnabé, le saint-bernard, a pris toutes les clés pour des os et les a enterrées dans la neige ! On sort du chalet (1-2), on remet en marche les cabines (3-4),
// on suit la piste de Barnabé (5-6), on découpe la grande meule (7), petit bonnet et petite cave (8-9), la fondue commence à fondre (10),
// il manque encore du monde là-haut (11-13), on se réchauffe (14-15), on redescend en luge (16), on dégage le refuge (17), la vallée rosit (18),
// tout le monde à table (19)… sauf Barnabé, assis sur la dernière clé : personne ne l'avait invité (20).
// Géants = Barnabé, tas de neige et grosses meules ; clés = les « os » de Barnabé ; portes = tout ce qui est resté fermé.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- Plus rien ne s'ouvre ---
  { nom: 'Qui a neigé devant la porte ?', idee: 'Un gros tas de neige bouche la porte du chalet : pousse-le par les deux côtés ou par le dessus, il finira par céder.', couleurs: 5, coups: 16, buts: { giants: true },
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ '],
    geants: [[3, 7, 3, 4, 14]] },

  { nom: 'Des clés prises pour des os', idee: 'Barnabé a enterré ses trois « os » sous trois petits tas de neige : creuse, puis récolte du bleu dans le local à skis enfin ouvert.', couleurs: 5, coups: 18, buts: { keys: true, crates: true, collect: { 4: 50 } },
    plan: [
      '  GGGGG  ',
      ' GGGGGGG ',
      _, _, _, _, _,
      '_________',
      '22__2__22',
      '222_2_222',
      'K22_K_22K'] },

  { nom: 'Trois cabines sur un câble', idee: 'Trois cabines montent vers le sommet, portes bloquées et passagers dedans : les clés sont restées en bas à la gare, sous l\'escalier de caisses.', couleurs: 5, coups: 20, buts: { keys: true, treasures: true },
    plan: [
      '______GGG',
      '______GGG',
      '______GGG',
      '___GGG___',
      '___GGG___',
      '___GGG___',
      'GGG______',
      'GGG______',
      'GGG____22',
      '______222',
      '_____2KKK'],
    fond: ['......JJJ', '......JJJ', '......jjj', '...JJJ...', '...JJJ...', '...jjj...', 'JJJ......', 'JJJ......', 'jjj......', N, N],
    tresors: [[6, 0, 3, 2], [3, 3, 3, 2], [0, 6, 3, 2]] },

  { nom: 'La boule de neige a trop roulé', idee: 'Partie petite du sommet, elle est énorme en bas et s\'est plantée dans les barrières : pousse la boule, ou casse d\'abord les barrières pour lui faire de la place.', couleurs: 5, coups: 23, buts: { giants: true, crates: true },
    plan: [
      '__       ',
      '___      ',
      '____     ',
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      _,
      _,
      '222_____2',
      '222_____2'],
    geants: [[4, 7, 4, 4, 15]] },

  // --- Sur la piste de Barnabé ---
  { nom: 'Barnabé fait la sourde oreille', idee: 'Il s\'est couché sur les clés et regarde ailleurs : glisse-toi par les côtés pour les prendre, ou chatouille-le jusqu\'à ce qu\'il se lève.', couleurs: 5, coups: 25, buts: { giants: true, keys: true, jelly: true },
    plan: [
      'GG_____GG',
      'GG_____GG',
      'GG_____GG',
      _, _, _, _, _, _,
      '__22222__',
      '__KKKKK__'],
    fond: ['JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N, N, N, N, N, N, N],
    geants: [[2, 6, 5, 3, 15]] },

  { nom: 'Les marmottes jouent à coucou', idee: 'Coucou ici, coucou là ! Elles changent de trou à chaque coup : attends qu\'elles se regroupent au milieu, et déblaie les deux terriers du bas entre deux passages.', couleurs: 5, coups: 22, buts: { flies: true, crates: true },
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '___ _ ___',
      '__ ___ __',
      '22_____22',
      '222___222'],
    sur: [N, N, '.b.b.b.b.', 'b.b...b.b', N, N, '.b.b.b.b.', N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'La meule en quatre quartiers', idee: 'Une meule grande comme une maison, déjà coupée en croix : tu n\'as que les deux entailles pour jouer, alors ouvre un quartier avant de t\'attaquer aux autres.', couleurs: 5, coups: 24, buts: { giants: true, jelly: true },
    plan: [_, _, _, _, _, _, _, _, _, _, _],
    fond: [N, 'j.......j', 'j.......j', 'j.......j', 'j.......j', N, 'j.......j', 'j.......j', 'j.......j', 'j.......j', N],
    geants: [[0, 1, 3, 4, 14], [6, 1, 3, 4, 14], [0, 6, 3, 4, 14], [6, 6, 3, 4, 14]] },

  // 8. REPOS
  { nom: 'Le bonnet à pompon', idee: 'Tante Reblochonne tricote pour patienter : de la laine rose, de la laine verte, et surtout pas d\'urgence.', couleurs: 5, coups: 22, buts: { collect: { 1: 51, 3: 51 } },
    plan: [
      '   ___   ',
      '   ___   ',
      V,
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      V,
      _,
      _] },

  { nom: 'Les cloisons de la cave', idee: 'Deux cloisons coupent la cave en trois et une clé dort au fond de chaque allée : dans les allées étroites, seuls les alignements debout passent.', couleurs: 5, coups: 25, buts: { keys: true, jelly: true },
    plan: [
      _,
      _,
      '__G___G__',
      '__G___G__',
      '__G___G__',
      '__G___G__',
      '__G___G__',
      '__G___G__',
      '__G___G__',
      '22G_2_G22',
      'KKG_K_GKK'],
    fond: [N, N, '..J...J..', '..J...J..', '..J...J..', '..J...J..', '..J...J..', '..J...J..', '..J...J..', '..J...J..', '..J...J..'] },

  // 10. LE GRAND TABLEAU
  { nom: 'La plus grande fondue du monde', idee: 'Deux longues fourchettes sont plantées dans le caquelon : étale le fromage jusqu\'aux anses, et trouve les clés du réchaud pour qu\'il fonde jusqu\'en bas.', couleurs: 5, coups: 23, buts: { jam: 57, giants: true, keys: true },
    plan: [
      '  _   _  ',
      '  _   _  ',
      '  _   _  ',
      _, _, _, _,
      ' _______ ',
      ' KK___KK ',
      '  GGGGG  ',
      ' GGGGGGG '],
    fond: [N, N, N, '....c....', '...ccc...', N, N, N, N, N, N],
    geants: [[2, 0, 1, 6, 12], [6, 0, 1, 6, 12]] },

  // --- Il manque du monde là-haut ---
  { nom: 'Deux bonshommes se font face', idee: 'Chapeau contre chapeau, ils ne se quittent pas des yeux : la tête d\'abord et le chapeau dégringole, ou le ventre d\'abord ?', couleurs: 5, coups: 25, buts: { giants: true, crates: true },
    plan: [
      '   ___   ',
      '   ___   ',
      '333___333',
      '_3_____3_',
      _, _, _, _, _, _, _],
    geants: [[1, 4, 1, 3, 9], [7, 4, 1, 3, 9], [0, 7, 3, 4, 14], [6, 7, 3, 4, 14]] },

  { nom: 'Les télésièges à l\'arrêt', idee: 'Tout monte, sauf les sièges : les clés sont coincées au sommet du pylône, dégage-les pour débloquer les quatre sièges et essuyer leur givre.', couleurs: 5, coups: 23, envers: true, buts: { keys: true, jelly: true },
    plan: [
      '__3KKK3__',
      '__33333__',
      '___333___',
      'GG_____GG',
      'GG_____GG',
      _,
      _,
      'GG_____GG',
      'GG_____GG',
      '   ___   ',
      '   ___   '],
    fond: [N, N, N, 'JJ.....JJ', 'JJ.....JJ', N, N, 'JJ.....JJ', 'JJ.....JJ', N, N] },

  // 13. DIFFICILE
  { nom: 'Le chasse-neige en panne', idee: 'Il est tombé en panne juste devant la neige à déblayer : passe par les deux bas-côtés, ou répare-le d\'abord pour ouvrir toute la route ?', couleurs: 5, coups: 27, buts: { giants: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '_________',
      '222222222',
      '222222222',
      '222333222'],
    geants: [[2, 4, 5, 3, 12]] },

  // 14. REPOS
  { nom: 'L\'edelweiss du balcon', idee: 'Une fleur de montagne à admirer au soleil : du jaune pour son cœur, et des rayés pour ses pétales.', couleurs: 5, coups: 19, buts: { collect: { 2: 60 }, special: { r: 8 } },
    plan: [
      '   ___   ',
      '   ___   ',
      '__ ___ __',
      _,
      _,
      ' _______ ',
      _,
      _,
      '__ ___ __',
      '   ___   ',
      '   ___   '] },

  { nom: 'Raclette pour six', idee: 'Six grosses pommes de terre attendent dans leur robe, au fond des poêlons : ouvre-les, et leurs bonbons feront couler le fromage dans les coins.', couleurs: 5, coups: 24, buts: { eggs: true, jelly: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _,
      '__ ___ __',
      '__ ___ __',
      'FF _F_ FF',
      '__ _F_ __'],
    fond: [N, N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ'] },

  { nom: 'Quatre sur la luge', idee: 'La luge file vers la vallée avec les cerises du dessert, mais deux congères barrent l\'arrivée : ouvre-en une, ou fais tout passer par le milieu.', couleurs: 5, coups: 24, cerises: 4, buts: { cherries: 4, giants: true },
    plan: [
      '____     ',
      '______   ',
      '________ ',
      _, _, _, _, _, _,
      '___222___',
      _],
    geants: [[0, 8, 3, 3, 12], [6, 8, 3, 3, 12]] },

  // 17. SUPER DIFFICILE
  { nom: 'Le refuge sous la neige', idee: 'On ne voit plus que la cheminée ! Deux congères couvrent les clés, et les couchettes du milieu sont fermées : une congère, ses clés, l\'autre, puis fouille.', couleurs: 5, coups: 22, buts: { giants: true, keys: true, treasures: true },
    plan: [
      '   ___   ',
      '  _____  ',
      _, _, _,
      '___GGG___',
      '___GGG___',
      '___GGG___',
      '___GGG___',
      '333___333',
      'KK3___3KK'],
    fond: [N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', N, N],
    geants: [[0, 5, 3, 4, 15], [6, 5, 3, 4, 15]],
    tresors: [[3, 5, 3, 2], [3, 7, 3, 2]] },

  // 18. REPOS
  { nom: 'Les aiguilles deviennent roses', idee: 'Le soleil se couche derrière les deux aiguilles : ramasse tout le rose et tout le rouge avant l\'heure du dîner.', couleurs: 5, coups: 19, buts: { collect: { 0: 62, 1: 62 } },
    plan: [
      '  _      ',
      ' ___     ',
      ' ___  _  ',
      '____ ___ ',
      _, _, _, _, _, _,
      V] },

  // --- À table ! ---
  { nom: 'Une table pour toute la vallée', idee: 'La table est si longue qu\'elle coupe la salle en deux : sers les verres de chaque bout avec leur couleur, et tire la table quand tu veux de la place.', couleurs: 5, coups: 18, buts: { giants: true, vases: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      'aa_____ee',
      'aac___bee',
      'aac___bee'],
    geants: [[0, 5, 9, 2, 15]] },

  // 20. GARDIEN
  { nom: 'Barnabé garde la dernière clé', idee: 'Personne ne l\'a invité, alors il boude, assis sur son collier de clés : gratte-lui les deux oreilles, ouvre son tonnelet, et garde-lui une place à table.', couleurs: 5, coups: 21, buts: { boss: 24, giants: true, keys: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _,
      ' _______ ',
      ' KK222KK ',
      '  _GGG_  ',
      '   GGG   '],
    geants: [[0, 1, 2, 5, 15], [7, 1, 2, 5, 15]] },
];
