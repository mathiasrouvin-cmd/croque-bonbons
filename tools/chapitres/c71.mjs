// Chapitre 71 « Galerie Florentin » (1401 à 1420) : la poule qui ne tenait pas la pose.
// Ce soir à six heures, vernissage ! Maître Florentin a promis vingt tableaux. Il en a peint dix-neuf ; le vingtième est une toile immense, et toute blanche.
// Pour l'aider, Ombeline la restauratrice lui amène un modèle : Gribouille, une poule. Elle pose trois minutes, marche dans la palette… et file dans la galerie.
// On la suit à la trace de salle en salle, une journée de musée qui dérape : l'atelier (1-4), les natures mortes et le retable (5-6), la statue (7),
// la chaise de Baptistin le gardien (8), la mosaïque (9), le grand portrait (10), l'accrochage et le mobile (11-12), les alarmes (13), les pois (14),
// la peinture noire (15), la fresque (16), les photographes (17), les nœuds papillon (18), le ruban (19). Reste la toile blanche (20) : personne n'osait
// y poser la première tache. Gribouille n'a pas hésité, elle l'a traversée les pattes pleines de couleur. C'est le plus beau tableau de l'exposition.
// Œufs = ceux que Gribouille pond partout ; pétards = lampes, bougies, alarmes et flashs ; gelée = vernis et traces de pattes ; prisons = cadres, rayons, ruban.
const N = '.........', _ = '_________', V = '         '; // calque vide ; rangée pleine ; rangée de trous
export default [
  // --- L'atelier ---
  { nom: 'La poule qui ne tient pas la pose', idee: 'Trois minutes sans bouger, c\'était deux de trop : Gribouille a filé et laissé son nid plein, commence par le creux du milieu.', couleurs: 5, coups: 16, buts: { eggs: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '3333_3333',
      'FFF3_3FFF',
      'FFFF_FFFF',
      ' FFFFFFF '] },

  { nom: 'Le vernis sous les lampes', idee: 'Ombeline a verni un cadre et allumé six lampes pour le sécher : éteins-les avant qu\'il craque, en polissant la moulure au passage.', couleurs: 5, coups: 18, meche: 10, buts: { timers: true, jelly: true },
    plan: [_, _, _, _, _, _, _, _, _, _, V],
    sur: [N, 't...t...t', N, N, N, N, 't...t...t', N, N, N, N],
    fond: ['JJJJJJJJJ', 'j.......j', 'j.......j', 'j.......j', 'j.......j', 'J.......J', 'J.......J', 'J.......J', 'J.......J', 'JJJJJJJJJ', N] },

  { nom: 'Fragile, ne pas couver', idee: 'Un tableau attend dans sa caisse de transport, et devine qui s\'est installé dedans : attaque les planches dorées par le flanc ou par le couvercle.', couleurs: 5, coups: 18, buts: { eggs: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _,
      '__33333__',
      '__3FFF3__',
      '__3FFF3__',
      '__3FFF3__',
      '__3FFF3__',
      '__33333__'] },

  { nom: 'Deux pattes sur le parquet', idee: 'Elle a marché dans la palette ! La première empreinte est à découvert, la seconde sous une flaque rouge : garde tes alignements rouges pour la flaque.', couleurs: 5, coups: 19, buts: { jelly: true, vases: true },
    plan: [
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      _, _, _, _,
      ' ___aaaaa',
      '  __aaaaa',
      '   _aaaaa'],
    fond: [N, 'J.J.J....', 'JJJJJ....', '.JJJ.....', '..J......', '..J......', '....J.J.J', '....JJJJJ', '.....JJJ.', '......J..', '......J..'] },

  // --- Les premières salles ---
  { nom: 'Nature morte à la bougie', idee: 'Trois bougies, une nappe, une corbeille, et des œufs que le peintre n\'avait pas mis là : mouche les bougies, elles descendent vers la nappe.', couleurs: 5, coups: 17, meche: 9, buts: { timers: true, eggs: true },
    plan: [
      '_  ___  _',
      '_  ___  _',
      '__ ___ __',
      _, _, _, _, _,
      '333___333',
      'FFF3_3FFF',
      'FFFF3FFFF'],
    sur: ['t...t...t', N, N, N, '..t...t..', N, N, N, N, N, N] },

  { nom: 'Le retable à deux volets', idee: 'Un panneau central et deux volets étroits à revernir : joue sur les charnières, un alignement y sert deux panneaux à la fois.', couleurs: 5, coups: 22, meche: 11, buts: { timers: true, jelly: true, eggs: true },
    plan: [
      _, _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _,
      '__ ___ __',
      '__ ___ __',
      '__ FFF __',
      '__ FFF __'],
    sur: [N, '...t.t...', N, N, N, '.t.....t.', N, N, N, N, N],
    fond: [N, N, 'jj.....jj', 'jj.....jj', 'jj.....jj', N, N, 'jj.....jj', 'jj.....jj', N, N] },

  // 7. DIFFICILE
  { nom: 'La statue a le hoquet', idee: 'Hic ! À chaque hoquet, les lampes de la salle tremblent : sauve les lumières, puis chatouille la statue ou scie son socle doré, mais pas les deux à moitié.', couleurs: 5, coups: 26, meche: 12, buts: { timers: true, giants: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _,
      '__33333__',
      '_3333333_',
      '_3333333_'],
    sur: [N, '.t.....t.', N, N, 't.......t', N, '.t.....t.', N, N, N, N],
    geants: [[3, 3, 3, 5, 10]] },

  // 8. REPOS
  { nom: 'La chaise de Baptistin', idee: 'Le gardien a tout vu passer, même la poule, mais il avait les yeux fermés : du bleu pour l\'uniforme, du jaune pour les boutons.', couleurs: 5, coups: 21, buts: { collect: { 4: 42, 2: 42 } },
    plan: [
      '___      ',
      '___      ',
      '___      ',
      '___      ',
      _, _, _, _,
      '__     __',
      '__     __',
      '__     __'] },

  { nom: 'Dix mille petits carreaux', idee: 'La colle prend et la mosaïque n\'est pas finie : pose le jaune par le sommet, le bleu par les flancs, et garde un œil sur les lampes.', couleurs: 5, coups: 18, meche: 10, buts: { vases: true, timers: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '____c____',
      '__eccce__',
      '_eecacee_',
      'eecaaacee'],
    sur: [N, N, '.t.....t.', N, '...t.t...', N, 't.......t', N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'La Dame au panier d\'œufs', idee: 'Le portrait le plus célèbre de la galerie n\'avait pas de panier, hier : éteins ses boucles d\'oreilles, ravive le visage et la robe, puis vide le panier.', couleurs: 5, coups: 19, meche: 11, buts: { timers: true, jelly: true, eggs: true, crates: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _,
      '_3333333_',
      '_3FFFFF3_',
      '_3FFFFF3_',
      '_33FFF33_'],
    sur: [N, 't.......t', N, '.t.....t.', N, 't.......t', N, N, N, N, N],
    fond: [N, '..JJJJJ..', '..JjjjJ..', '..JjjjJ..', '...jjj...', '.JJJJJJJ.', 'JJJJJJJJJ', N, N, N, N] },

  // --- On accroche ---
  { nom: 'Un peu plus à gauche… non, à droite', idee: 'Deux grands tableaux de travers, et un rail qui tire dans chaque sens : décroche celui du haut pour ouvrir la salle, ou celui du bas pour atteindre les caisses d\'œufs ?', couleurs: 5, coups: 17, buts: { giants: true, eggs: true, crates: true },
    plan: [
      _, _, _, _, _, _, _, _,
      '333333333',
      'FF3FFF3FF',
      'FF3FFF3FF'],
    geants: [[0, 0, 4, 3, 15], [5, 4, 4, 3, 15]],
    tapis: [[3, 1], [7, -1]] },

  { nom: 'Le mobile du plafond', idee: 'Ici tout monte, et Gribouille aussi : ses œufs pendent au bout des fils dorés, les plus longs sont les plus faciles à attraper.', couleurs: 5, coups: 19, envers: true, buts: { eggs: true, crates: true },
    plan: [
      '333333333',
      '3_3_3_3_3',
      '3_F_3_F_3',
      'F_F_3_F_F',
      'F___F___F',
      '____F____',
      _, _, _,
      ' _______ ',
      '   ___   '] },

  // 13. DIFFICILE
  { nom: 'Ne touche pas aux rayons', idee: 'Baptistin s\'est réveillé et il a branché toutes les alarmes : deux rayons barrent la salle, ouvre une brèche au plus court, Gribouille s\'est installée juste derrière.', couleurs: 5, coups: 19, meche: 12, buts: { timers: true, cages: true, eggs: true },
    plan: [
      ' _______ ',
      _, _, _, _, _, _, _,
      '3333_3333',
      'FFF3_3FFF',
      'FFF3_3FFF'],
    sur: [N, '..t...t..', N, 'KKKKKKKKK', N, '.t.....t.', 'KKKKKKKKK', N, N, N, N] },

  // 14. REPOS
  { nom: 'Des pois, et encore des pois', idee: 'Un peintre n\'a jamais fait que des pois, toute sa vie, et il est très content : de gros bonbons explosifs, bien ronds.', couleurs: 5, coups: 19, buts: { special: { w: 5 }, collect: { 1: 50 } },
    plan: [
      _, _,
      '__ ___ __',
      _, _,
      '____ ____',
      _, _,
      '__ ___ __',
      _, _] },

  // --- L'après-midi file ---
  { nom: 'Le pot de noir s\'est renversé', idee: 'Il coule au milieu et il gagne du terrain : contiens-le à chaque coup, ou prends le risque d\'aller sauver les œufs des coins ?', couleurs: 5, coups: 18, buts: { choco: true, eggs: true, crates: true },
    plan: [
      V,
      '___   ___',
      _, _, _, _, _,
      '333XXX333',
      'FF3XXX3FF',
      'FF3XXX3FF',
      'FF3XXX3FF'] },

  { nom: 'La fresque se peint au frais', idee: 'Une fresque, ça n\'attend pas : la couleur part du pied des deux piliers et doit gagner la voûte pendant que les lampes sèchent le plâtre.', couleurs: 5, coups: 19, meche: 10, buts: { jam: 66, timers: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___'],
    sur: [N, '..t...t..', N, 't...t...t', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, N, 'cc.....cc'] },

  // 17. SUPER DIFFICILE
  { nom: 'Les photographes sont en avance', idee: 'Deux gaillards bouchent les côtés et leurs flashs crépitent : protège d\'abord la salle, puis pousse un photographe, car les œufs sont sous leurs pieds.', couleurs: 5, coups: 19, meche: 10, buts: { timers: true, giants: true, eggs: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      'FF33_33FF',
      'FFF333FFF'],
    sur: [N, '..t...t..', N, 't...t...t', N, '...t.t...', N, N, N, N, N],
    geants: [[0, 5, 2, 4, 15], [7, 5, 2, 4, 15]] },

  // 18. REPOS
  { nom: 'Le nœud papillon de Florentin', idee: 'Une boucle, un tour, et il est encore de travers : des hélices pour le faire voler, du rose pour le satin.', couleurs: 5, coups: 18, buts: { special: { f: 5 }, collect: { 1: 48 } },
    plan: [
      V,
      '___   ___',
      '____ ____',
      _, _, _, _,
      '____ ____',
      '___   ___',
      V, V] },

  { nom: 'Le ruban de six heures', idee: 'On l\'a tendu en travers de l\'entrée, et Gribouille couve derrière : coupe-le en un seul endroit pour passer, le reste tombera avec les flashs.', couleurs: 5, coups: 21, meche: 11, buts: { cages: true, timers: true, eggs: true },
    plan: [
      '_______  ',
      '________ ',
      _, _, _, _, _,
      '33_______',
      'FF3______',
      'FFF3_____',
      'FFFF3____'],
    sur: ['K........', 'KK...t...', 'KKK....t.', '.KKK.....', '..KKK..t.', '...KKK...', '....KKK..', '.....KKK.', '......KKK', '.......KK', '........K'] },

  // 20. GARDIEN
  { nom: 'La Grande Toile blanche', idee: 'Six mois que personne n\'ose y poser la première tache ! Gribouille, elle, la traverse sans hésiter : fais briller son empreinte, vide les derniers nids, et couvre la toile de bonbons spéciaux. Le vingtième tableau, le voilà, et c\'est une poule qui l\'a signé.', couleurs: 5, coups: 19, buts: { boss: 24, jelly: true, eggs: true, crates: true },
    plan: [
      _, _, _, _, _, _, _,
      '3333_3333',
      'FF33_33FF',
      'FFF333FFF',
      'FFF333FFF'],
    fond: [N, N, 'J...J...J', '.J..J..J.', '..J.J.J..', '...JJJ...', '....J....', '....J....', '....J....', '....J....', '...J.J...'] },
];
