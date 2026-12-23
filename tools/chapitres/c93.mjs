// Chapitre 93 « Comète Caramel » (1841 à 1860) : la devinette dont elle attend la réponse depuis soixante-seize ans.
// La dernière fois qu'elle est passée, un petit garçon a crié du haut d'une colline : « Eh, la comète ! Tu sais pourquoi tu as une queue ? » Et elle… était déjà loin.
// Une comète ne s'arrête jamais (1). Elle y pense donc depuis soixante-seize ans. Zéphyrine, qui fait de l'auto-stop avec son sac à dos (2), promet de l'aider : on va demander aux passagers !
// Seulement ce sont tous des clandestins (3), et ils se cachent d'Eusèbe, le contrôleur (4). On va voir le noyau, un gros glaçon qui n'a jamais ri (5). Puis chacun donne sa réponse :
// pour retrouver son chemin (6) ? Des cailloux (7), un coup de peigne (8), des nœuds (9), et la voilà en entier (10). Pour la remuer (11) ? On descend en marche (12), on tourne autour du
// soleil et la queue passe devant (13), on découvre qu'il y en a deux (14). Pour s'en faire une écharpe (15) ? Même Eusèbe voyageait sans billet (16) ! Enfin la colline :
// on freine (17), on plane (18). Odilon est là, quatre-vingt-quatre ans… et il a oublié la fin (19) ! Il regarde la queue passer, longue, longue, et ça lui revient :
// « Pour dire au revoir plus longtemps. » Alors, pour la première fois, le gros glaçon éclate de rire (20).
// Tapis = la queue de caramel qui file ; géants = passagers, cailloux et glaçon ; prisons = le caramel qui colle ; gelée = les traces de sucre.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export default [
  // --- On monte à bord ---
  { nom: 'Une comète ne s\'arrête jamais', idee: '« Pourquoi as-tu une queue ? » lui a crié un enfant, et elle était déjà loin ! Les trois mèches filent, le sucre dessous reste en place : attends la bonne couleur.', couleurs: 5, coups: 15, buts: { jelly: true },
    plan: [
      '      ___',
      '    _____',
      '  _______',
      _, _, _, _, _, _, _, '333333333'],
    fond: [N, N, N, N, N, N, 'JJJJJJJJ.', N, 'JJJJJJJJJ', N, 'JJJJJJJJJ'],
    tapis: [[6, -1], [8, -1], [10, -1]] },

  { nom: 'Le pouce levé', idee: 'Pour arrêter une comète, il faut un pouce qui se voit de loin ! Gratte d\'abord le pouce, tout fin, ou attaque le gros poing par ses deux flancs ?', couleurs: 5, coups: 18, buts: { giants: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _,
      _],
    geants: [[2, 3, 2, 4, 15], [2, 7, 5, 4, 15]] },

  { nom: 'Ça ronfle dans le caramel', idee: 'Trois bosses sous la croûte, et la troisième a éternué : des clandestins ! Le tapis passe entre eux, sers-t\'en pour en réveiller deux à la fois.', couleurs: 5, coups: 23, buts: { giants: true, crates: true },
    plan: [
      _, _, _, _, _, _, _, _, _,
      '333___333',
      '333333333'],
    geants: [[0, 1, 3, 3, 11], [6, 1, 3, 3, 11], [3, 5, 3, 3, 11]], tapis: [[4, 1]] },

  { nom: 'Billets, s\'il vous plaît !', idee: 'Eusèbe a égaré les deux clés de sa cabine, et elles défilent tout au fond : ouvre un puits au milieu et attends qu\'elles passent dessous.', couleurs: 5, coups: 17, buts: { keys: true, jelly: true },
    plan: [
      ' _______ ',
      _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      _, _, _,
      '333333333',
      '333333333',
      'K3333333K'],
    fond: [N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N, N, N],
    tapis: [[10, 1]] },

  { nom: 'Un glaçon qui n\'a jamais ri', idee: 'Le noyau est gelé jusqu\'au cœur : fends-le par les flancs, puis essuie le givre qu\'il laissera derrière lui.', couleurs: 5, coups: 25, buts: { giants: true, jelly: true },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _, _, _, _,
      ' 2222222 ',
      '   222   '],
    fond: [N, N, '...JJJ...', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '...JJJ...', '.jjjjjjj.', '...jjj...'],
    geants: [[3, 3, 3, 5, 15]] },

  { nom: 'Pour retrouver son chemin ?', idee: 'Première réponse : la queue sert de petit chemin de miettes. Étale le caramel tout autour du ciel, par la gauche, par la droite, ou des deux côtés ?', couleurs: 5, coups: 24, buts: { jam: 62, crates: true },
    plan: [
      ' _______ ',
      _, _,
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      _, _,
      ' 3333333 '],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Cailloux droit devant', idee: 'Cinq cailloux en quinconce et aucun volant ! Celui du milieu touche les quatre couloirs : commence par lui, ou dégage un bord pour descendre ?', couleurs: 5, coups: 24, buts: { giants: true, crates: true },
    plan: [
      '  _____  ',
      _, _, _, _, _, _, _, _,
      _,
      '333   333'],
    geants: [[1, 2, 2, 2, 9], [6, 2, 2, 2, 9], [3, 4, 3, 2, 12], [1, 6, 2, 2, 9], [6, 6, 2, 2, 9]] },

  // 8. REPOS
  { nom: 'Cent coups de peigne', idee: 'Quand on a une si longue chevelure, on se coiffe avant d\'arriver : du rouge et du jaune, et on tire doucement.', couleurs: 5, coups: 20, buts: { collect: { 0: 68, 2: 68 } },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _,
      '_ _ _ _ _',
      '_ _ _ _ _',
      '_ _ _ _ _',
      '_   _   _'] },

  { nom: 'Des nœuds plein la chevelure', idee: 'Trois grosses mèches toutes collées, et le peigne passe au-dessus et au-dessous : démêle par les pointes, ou ouvre d\'abord la boîte d\'épingles pour faire de la place.', couleurs: 5, coups: 22, buts: { cages: true, crates: true },
    plan: [
      '         ',
      _, _, _, _, _, _, _,
      '333333333',
      '333333333',
      '         '],
    sur: [N, N, N, 'KK.KKK.KK', 'KK.KKK.KK', 'KK.KKK.KK', 'KK.KKK.KK', N, N, N, N],
    tapis: [[2, 1], [7, -1]] },

  // 10. LE GRAND TABLEAU
  { nom: 'La voilà tout entière', idee: 'La tête à droite, trois longs voiles de caramel qui s\'ouvrent derrière elle : pousse la grosse tête, ou défais les voiles un par un ?', couleurs: 5, coups: 18, buts: { giants: true, jelly: true },
    plan: [
      '______   ',
      _, _, _, _, _, _, _, _, _,
      '______   '],
    fond: ['JJ.......', 'JJ.......', 'JJ.......', 'JJJJ.....', '....JJ...', '.JJJJJ...', '....JJ...', 'JJJJ.....', 'JJ.......', 'JJ.......', 'JJ.......'],
    geants: [[6, 3, 3, 5, 15], [0, 3, 4, 1, 14], [1, 5, 4, 1, 14], [0, 7, 4, 1, 14]], tapis: [[1, -1], [9, -1]] },

  // --- La grande boucle ---
  { nom: 'Pour la remuer quand on est content ?', idee: 'Deuxième réponse, et la comète essaie aussitôt : voilà les sirops qui valsent à gauche, à droite ! Vise un flacon quand il passe sous sa couleur.', couleurs: 5, coups: 19, buts: { vases: true, crates: true },
    plan: [
      ' _     _ ',
      '___   ___',
      _, _, _, _, _, _,
      '333___333',
      'bbb333eee',
      'bbb333eee'],
    tapis: [[9, 1], [10, -1]] },

  { nom: 'Attention, on descend en marche', idee: 'Quatre cerises sont arrivées chez elles, mais le tapis les décale à chaque coup : perce le plancher d\'or là où elles vont tomber, pas là où elles sont.', couleurs: 5, coups: 25, cerises: 4, buts: { cherries: 4, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '333333333',
      '333333333',
      '33     33'],
    tapis: [[4, 1], [7, -1]] },

  // 13. DIFFICILE
  { nom: 'La queue passe devant', idee: 'Autour du soleil, le vent souffle si fort que tout se retourne ! Le caramel fume dans quatre cachettes du plafond : ouvre-les avant que ça siffle.', couleurs: 5, coups: 19, envers: true, meche: 15, buts: { timers: true, crates: true, cages: true },
    plan: [
      '3_3_3_3_3',
      '333333333',
      '333___333',
      _, _, _, _, _, _,
      '  _____  ',
      '         '],
    sur: ['.t.t.t.t.', N, N, N, N, 'KKK...KKK', N, N, N, N, N],
    tapis: [[4, 1], [7, -1]] },

  // 14. REPOS
  { nom: 'Deux queues pour le prix d\'une', idee: 'C\'est vrai pour toutes les comètes : une queue bleue, une queue dorée ! Ramasse du bleu et du jaune, et ne dis à personne laquelle tu préfères.', couleurs: 5, coups: 21, buts: { collect: { 2: 63, 4: 63 } },
    plan: [
      '__     __',
      '___   ___',
      '___   ___',
      '____ ____',
      _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '   ___   '] },

  { nom: 'Pour s\'en faire une écharpe ?', idee: 'Troisième réponse : c\'est qu\'il fait froid, là-haut ! Déroule l\'écharpe par le bout qui pend, ou pousse la grosse tête pour desserrer le tour de cou ?', couleurs: 5, coups: 21, buts: { giants: true, cages: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, N, N, N, N, 'KKKKKKKKK', 'KKKKKKKKK', '.....KKK.', '.....KKK.', '.....KKK.', N],
    geants: [[2, 1, 5, 4, 15]] },

  { nom: 'Eusèbe n\'a pas de billet non plus', idee: 'Il a fouillé toutes ses poches, il est rouge comme une fraise. Trois billets ont glissé sous le caramel : suis le premier coin qui dépasse.', couleurs: 5, coups: 19, buts: { treasures: true, crates: true },
    plan: [
      '    _    ',
      '  _____  ',
      _, _, _, _, _, _,
      '33_____33',
      '333333333',
      '333333333'],
    fond: [N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N],
    tresors: [[0, 4, 3, 2], [5, 4, 3, 2], [3, 8, 3, 2]],
    tapis: [[3, 1], [7, -1]] },

  // --- La colline ---
  // 17. SUPER DIFFICILE
  { nom: 'Comment ça se freine, une comète ?', idee: 'La Terre approche, et personne n\'a jamais essayé ! Entre les deux gros sabots, un seul passage : use-les, décolle la courroie, et va chercher les deux clés des freins tout au fond.', couleurs: 5, coups: 19, buts: { giants: true, keys: true, cages: true, jelly: true },
    plan: [
      '         ',
      ' _______ ',
      _, _, _, _,
      'GG_____GG',
      'GG_____GG',
      '333333333',
      '333333333',
      'K3333333K'],
    sur: [N, N, N, N, N, N, '..KKKKK..', '..KKKKK..', N, N, N],
    fond: [N, N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', N, N, N],
    geants: [[0, 3, 4, 2, 15], [5, 3, 4, 2, 15]], tapis: [[2, 1], [5, -1]] },

  // 18. REPOS
  { nom: 'On déplie le grand parachute', idee: 'Zéphyrine l\'avait dans son sac depuis le début. On descend sans se presser : du rose et du vert pour la toile.', couleurs: 5, coups: 20, buts: { collect: { 1: 70, 3: 70 } },
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _, _,
      '__ ___ __',
      ' _ ___ _ ',
      '  _____  ',
      '  _____  ',
      '   ___   '] },

  { nom: 'Sur le bout de la langue', idee: 'Odilon, l\'enfant de la devinette, a quatre-vingt-quatre ans et il a oublié la fin ! Elle est là, tout au bout : dégage ses deux joues, puis descends la langue jusqu\'à la pointe.', couleurs: 5, coups: 22, buts: { giants: true, treasures: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      '  22_22  ',
      '  22222  ',
      '   222   '],
    fond: [N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...', '..JJJJJ..', '..JJJJJ..', '...JJJ...'],
    tresors: [[3, 4, 3, 2], [3, 8, 3, 3]],
    geants: [[0, 4, 3, 3, 12], [6, 4, 3, 3, 12]], tapis: [[2, 1]] },

  // 20. GARDIEN
  { nom: 'Pour dire au revoir plus longtemps', idee: 'La voilà, la réponse, et le gros glaçon éclate de rire pour la première fois ! Chatouille-le à coups de bonbons spéciaux, décoince ses deux flancs gelés… et à dans soixante-seize ans.', couleurs: 5, coups: 22, buts: { boss: 22, giants: true, crates: true },
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _,
      _,
      '333333333',
      ' 3333333 '],
    geants: [[0, 4, 2, 3, 12], [7, 4, 2, 3, 12]], tapis: [[3, 1]] },
];
