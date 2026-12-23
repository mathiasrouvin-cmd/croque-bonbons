// Chapitre 53 « Récif Papaye » (1041 à 1060) : le colis sans adresse.
// Odile, la tortue facteur, n'a jamais perdu un paquet. Au récif, tout s'emballe dans une demi-papaye bien ficelée. Mais ce matin sa sacoche craque (1) et l'eau efface l'adresse
// du plus gros colis, tout rond, qui fait « toc toc ». À qui est-il ? Tournée porte à porte : l'école (2-4), le papa hippocampe, qui a trop d'œufs pour les compter (5),
// les jumeaux (6), l'anémone et le poisson-lune (7-8), la seiche et ses encriers (9), l'épave habitée, de la cale à la cabine penchée (10-12), les grandes algues (13).
// Une pause (14), une fusée pour demander aux mouettes (15), les sardines montrent la route (16) du bureau des colis perdus (17). Le timbre retrouvé dit tout (18) :
// c'est un œuf d'hippocampe, et il éclot (19) ! Papa avait mal compté. Et les timbres ? Le Homard les collait sur son dos pour qu'on l'envoie en vacances (20).
// Silhouettes = images : sacoche à anse, poisson, locomotive, appareil photo, hippocampe, deux museaux nez à nez, anémone, poisson-lune à piquants, seiche, trois-mâts, hublot,
// cabine qui penche, grande algue qui ondule, coquille Saint-Jacques en éventail, mouette, flèche, étagères, timbre dentelé, coquille d'œuf fendue, homard.
// Miroir = 6 (deux matières pour un geste), 7 (deux confitures), 14 (repos), 15 (mèches par paires). Caisses : 8, 14, 18. Géants : 2 et 4 seulement.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['mirror', 'bubbles'],
  couleurs: { cadre: '#fff3d2', ombre: '#1d6a63', panneau: '#8fd6c4', ciel: '#eefbf6', ciel2: '#bfe8e6', sol: '#ffcf9a', contour: '#1b7f86', carte: ['#ffc07a', '#f0803c'] },
  // une demi-papaye : la peau verte, la chair orange, le creux et ses grosses graines noires
  embleme: '<path d="M50 4Q66 6 70 30 90 52 82 76 72 97 50 97 28 97 18 76 10 52 30 30 34 6 50 4Z" fill="#4f9a2f" INK/><path d="M50 13Q60 16 62 34 80 54 74 73 66 88 50 88 34 88 26 73 20 54 38 34 40 16 50 13Z" fill="#ff8a1f"/><path d="M50 36Q66 52 62 68 58 78 50 78 42 78 38 68 34 52 50 36Z" fill="#ffd25e"/><g fill="#33201c"><circle cx="50" cy="50" r="6"/><circle cx="44" cy="61" r="6"/><circle cx="56" cy="61" r="6"/><circle cx="50" cy="71" r="6"/></g>',
};
export default [
  // --- La tournée commence ---
  { nom: 'Odile perd ses paquets', idee: 'Le rabat de la sacoche est en chocolat : perce-le d\'un côté, et fouille la mousse des trois poches avant qu\'il ne repousse.', couleurs: 5, coups: 18, buts: { treasures: true, choco: true },
    en: 'Odile Drops Her Parcels', conte: ['Crac ! La sacoche d\'Odile, la tortue facteur, vient de lâcher. Tout s\'éparpille.', 'Crack! The bag of Odile, the postal turtle, has split. Parcels everywhere.'],
    plan: [
      '  _____  ',
      ' __   __ ',
      ' __   __ ',
      _, _,
      'XXXX_XXXX',
      'XXXXXXXXX',
      _, _, _,
      ' _______ '],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', '...JJJ...'],
    tresors: [[0, 7, 3, 3], [6, 7, 3, 3], [3, 8, 3, 3]] },

  { nom: 'Silence dans le banc !', idee: 'La maîtresse prend toute la place et la grille cache les hérissons de mer : prends les clés au bout de la queue pour les atteindre tous.', couleurs: 5, coups: 24, buts: { hedgehogs: true, giants: true },
    en: 'Quiet in the School!', conte: ['L\'école des poissons. « Ce colis est à vous ? » Vingt nageoires se lèvent.', 'The fish school. "Is this parcel yours?" Twenty fins go up at once.'],
    plan: [
      '  ___    ',
      ' _____  _',
      '______ __',
      _, _, _,
      'GGGGG____',
      'GGGGG____',
      'hHhHh_ __',
      ' HhHh_  K',
      '  hHh   K'],
    geants: [[2, 3, 2, 2, 7]] },

  { nom: 'Le petit train de la récré', idee: 'Une vraie locomotive, cheminée à gauche et cabine à droite : joue collé au petit train, et rattrape les bulles qui montent des roues.', couleurs: 5, coups: 20, rails: [[[1, 2], [1, 6], [7, 6], [7, 2]]], buts: { rails: true, bubbles: true, jelly: true },
    en: 'The Little Playtime Train', conte: ['Ramassage scolaire ! Le train démarre, un élève en moins, trois bulles en plus.', 'School run! The train pulls out, one pupil short and three bubbles over.'],
    plan: [
      ' __  ____',
      ' __  ____',
      '____ ____',
      _, _, _, _, _,
      'UU_____UU',
      'UUU___UUU',
      'UUU   UUU'],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJJ.JJJJ', 'JJJ...JJJ'] },

  { nom: 'La photo de classe', idee: 'La maîtresse passe et repasse devant l\'objectif : ouvre l\'anneau de grilles pendant qu\'elle est de l\'autre côté.', couleurs: 5, coups: 21, geants: [[0, 8, 2, 2, 8, 'marche']], buts: { cages: true, giants: true },
    en: 'The Class Photo', conte: ['« Ne bougeons plus ! » La maîtresse, elle, passe devant. À chaque photo.', '"Nobody move!" The teacher does, of course. Right in front. Every time.'],
    plan: [
      '     ___ ',
      ' __  ___ ',
      _, _, _, _, _, _, _, _,
      ' _______ '],
    sur: [N, N, '..KKKKK..', '.KKKKKKK.', '.KK...KK.', '.KKKKKKK.', '.KKKKKKK.', '..KKKKK..', N, N, N] },

  // --- Chez les hippocampes ---
  { nom: 'La poche de papa hippocampe', idee: 'La poule de mer pond dans la poche : tape autour d\'elle, puis ramasse les œufs dorés sans laisser les abeilles filer vers la queue.', couleurs: 5, coups: 25, poules: [[3, 6]], buts: { golden: 15, flies: true },
    en: 'Papa Seahorse\'s Pouch', conte: ['Chez les hippocampes, papa porte les œufs. Il les compte : un, deux, beaucoup.', 'With seahorses, dad carries the eggs. He counts them: one, two, lots.'],
    plan: [
      '  ____   ',
      ' ______  ',
      ' ________',
      ' ________',
      ' ______  ',
      '_______  ',
      '________ ',
      '________ ',
      ' ______  ',
      '  ____ __',
      '   ______'],
    sur: [N, N, N, N, '..bbbb...', '.bbbbb...', 'bb...bb..', 'bb...bb..', '.bbbbb...', N, N] },

  { nom: 'Les jumeaux font tout pareil', idee: 'Des noix d\'un côté, des boîtes en fer de l\'autre : un bonbon spécial posé à la bonne hauteur ouvre les deux.', couleurs: 5, coups: 26, miroir: true, buts: { nuts: true, tins: true, jelly: true },
    en: 'The Twins Do Everything Alike', conte: ['« Pas à moi ! » « Pas à moi ! » Les jumeaux répondent en même temps.', '"Not mine." "Not mine." The twins always answer at the same time.'],
    plan: [
      ' __   __ ',
      '____ ____',
      _,
      '____ ____',
      '___   ___',
      '____ ____',
      'NNN___III',
      'NNN___III',
      'NNN___III',
      ' NN___II ',
      ' _______ '],
    fond: [N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', '.JJ...JJ.', N] },

  // 7. DIFFICILE
  { nom: 'L\'anémone a les bras collants', idee: 'La confiture part de deux coins du pied et doit gagner tous les tentacules : ouvre les grilles, un bras à gauche vaut un bras à droite.', couleurs: 5, coups: 19, miroir: true, buts: { jam: 72, cages: true },
    en: 'The Anemone Has Sticky Arms', conte: ['L\'anémone déjeune. Elle a cent bras, et de la confiture au bout de chacun.', 'The anemone is having breakfast. A hundred arms, jam on every one.'],
    plan: [
      '_ _ _ _ _',
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      ' _______ '],
    fond: [N, N, N, N, N, N, N, N, '.cc...cc.', N, N],
    sur: [N, N, N, N, 'KKK...KKK', 'KKK...KKK', 'KKKK.KKKK', 'KKKK.KKKK', N, N, N] },

  // 8. REPOS
  { nom: 'Ne chatouillez pas le poisson-lune', idee: 'Une pause toute ronde : gonfle les ballons de ses joues, leur souffle ouvrira sa bouche en caisses.', couleurs: 5, coups: 20, buts: { balloons: true, crates: true },
    en: 'Do Not Tickle the Pufferfish', conte: ['Odile le chatouille quand même. Pouf ! Il ne passe plus par sa porte.', 'Odile tickles him anyway. Poof! He no longer fits through his door.'],
    plan: [
      '_  ___  _',
      _, _,
      ' _______ ',
      _,
      'OO_____OO',
      'OO_333_OO',
      ' _33333_ ',
      '__33333__',
      '___333___',
      '_  ___  _'] },

  { nom: 'Les encriers de la seiche', idee: 'Une encre par tentacule, deux coffres pour les yeux : ouvre les coffres d\'abord, leurs bonbons spéciaux percent les flacons du bas.', couleurs: 5, coups: 22, coffres: [[1, 6, [0, 2, 4]], [6, 6, [1, 2, 3]]], buts: { vases: true, chests: true },
    en: 'The Cuttlefish\'s Inkwells', conte: ['La seiche réécrirait bien l\'adresse. Avec huit bras, ça fait huit adresses.', 'The cuttlefish offers to rewrite the address. Eight arms, eight addresses.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _,
      '  _____  ',
      _,
      '___ccc___',
      'aa ccc ee',
      'aa ccc ee',
      'aa ccc ee'] },

  // --- L'épave habitée --- 10. LE GRAND TABLEAU
  { nom: 'L\'épave aux trois locataires', idee: 'Trois cabines, trois brumes : chaque couleur en ouvre une et libère ses bulles, qui montent vers les mâts. Laquelle d\'abord ?', couleurs: 5, coups: 24, buts: { bubbles: true, jelly: true },
    en: 'Three Lodgers in a Shipwreck', conte: ['Trois sonnettes sur la vieille épave. Odile sonne. Trois fois, ça fait « blub ».', 'Three doorbells on the old wreck. Odile rings. Three times, it goes "blub".'],
    plan: [
      '   _  _  ',
      '  __ __  ',
      ' ___ ___ ',
      ' ___ ____',
      _, _, _, _,
      'UU_UUU_UU',
      ' U_UUU_U ',
      '  _____  '],
    fond: [N, N, N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', '.J.JJJ.J.', N],
    brume: { compte: [[0, 13], [2, 15], [3, 13]], zone: [N, N, N, N, N, N, '11.222.33', '11.222.33', '11.222.33', '.1.222.3.', N] } },

  { nom: 'Goûter derrière le hublot', idee: 'Le chocolat a coulé tout autour du hublot et tient les œufs au fond : descends par la gauche ou par la droite, mais pas les deux.', couleurs: 5, coups: 22, buts: { eggs: true, choco: true },
    en: 'Teatime Behind the Porthole', conte: ['La dame du hublot n\'attend pas de colis. Elle attend quelqu\'un pour goûter.', 'The porthole lady expects no parcel. She expects someone for tea.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '___   ___',
      '___   ___',
      '___   ___',
      'XXX___XXX',
      'XXXXXXXXX',
      'XFFFXFFFX',
      ' FFFXFFF ',
      '  XXXXX  '] },

  { nom: 'La cabine du capitaine Crevette', idee: 'L\'épave penche : les clés ont glissé à droite sous les hérissons, la chambre fermée est à gauche. Ne vise que les réveillés.', couleurs: 5, coups: 20, buts: { hedgehogs: true, keys: true, jelly: true },
    en: 'Captain Shrimp\'s Cabin', conte: ['« Rien ne penche ! » dit le capitaine Crevette, assis sur son armoire.', '"Nothing is tilting!" says Captain Shrimp, sitting on his wardrobe.'],
    plan: [
      '     ____',
      '   ______',
      ' ________',
      _, _,
      'GGGGG____',
      'GGGGG____',
      'GGGGGhHhH',
      '_____HhHh',
      '_____hHhH',
      '_____KhHK'],
    fond: [N, N, N, N, N, 'JJJJJ....', 'JJJJJ....', 'JJJJJ....', N, N, N] },

  // 13. DIFFICILE
  { nom: 'La voisine des grandes algues', idee: 'L\'algue ondule et la poule est nouée dans son creux : dénoue un seul côté pour la faire pondre plus vite.', couleurs: 5, coups: 27, poules: [[4, 5]], buts: { golden: 9, cages: true },
    en: 'The Lady in the Tall Kelp', conte: ['« Tout droit ! » dit la voisine. Dans les algues, rien ne va tout droit.', '"Straight ahead!" says the neighbour. In the kelp, nothing goes straight.'],
    plan: [
      '______   ',
      '_______  ',
      ' _______ ',
      '  _______',
      '  _______',
      ' _______ ',
      '_______  ',
      '_______  ',
      ' _______ ',
      '  _______',
      '   ______'],
    sur: [N, N, N, N, '..KKKKKKK', '.KKK..KK.', '..KK..K..', '..kkkkk..', N, N, N] },

  // 14. REPOS
  { nom: 'La mer dans un coquillage', idee: 'Repose-toi au creux de la coquille : casse les festons d\'un seul côté, le miroir s\'occupe de l\'autre.', couleurs: 5, coups: 20, miroir: true, buts: { crates: true, collect: { 4: 45 } },
    en: 'The Sea in a Seashell', conte: ['Odile écoute la mer dans un coquillage. Elle est au fond de la mer. Et alors ?', 'Odile listens to the sea in a shell. She is under the sea. So what?'],
    plan: [
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '222___222',
      '333___333',
      ' 3 ___ 3 '] },

  // --- La piste du colis ---
  { nom: 'Une fusée pour les mouettes', idee: 'Les mèches vont par paires, une sur chaque aile : éteins les plus serrées d\'abord et nettoie la mousse au passage.', couleurs: 5, coups: 22, miroir: true, meche: 10, buts: { timers: true, jelly: true },
    en: 'A Rocket for the Seagulls', conte: ['Une fusée pour demander aux mouettes. Réponse : « C\'est à moi ! » Toutes.', 'A rocket to ask the seagulls. They answer: "Mine!" All of them.'],
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ '],
    fond: ['JJ.....JJ', 'JJJ...JJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJ...JJJ', N, N, N, N, '..JJJJJ..', '.JJJJJJJ.'],
    sur: [N, N, 't.......t', 'tt.....tt', 'tt.....tt', '.tt...tt.', N, N, N, N, N] },

  { nom: 'Les sardines font la flèche', idee: 'Les cerises sortent par la pointe grillagée : ouvre leur colonne, tartine la hampe et attrape les abeilles en chemin.', couleurs: 5, coups: 23, cerises: 6, buts: { cherries: 6, flies: true, jam: 60 },
    en: 'The Sardines Make an Arrow', conte: ['« Par là ! » Les sardines forment une flèche. Elle vise surtout le goûter.', '"That way!" The sardines form an arrow. Mostly, it points at lunch.'],
    plan: [
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '   ___   '],
    fond: ['..ccccc..', N, N, N, N, N, N, N, N, N, N],
    sur: [N, N, N, N, 'bbb...bbb', 'bbb...bbb', 'bbb...bbb', N, N, '..KKKKK..', '...kkk...'] },

  // 17. SUPER DIFFICILE
  { nom: 'Le bureau des colis perdus', idee: 'Fabrique tes bonbons spéciaux au guichet : les ballons ouvrent les noix, et le fer ne cède qu\'aux bonbons spéciaux.', couleurs: 5, coups: 28, buts: { nuts: true, tins: true, balloons: true },
    en: 'The Lost Parcel Office', conte: ['Au bureau des colis perdus, on a perdu l\'employé. Il faut remplir une fiche.', 'At the Lost Parcel Office, the clerk is lost. Please fill in a form.'],
    plan: [
      ' _______ ',
      _, _, _,
      '__     __',
      '_________',
      '___OOO___',
      '__     __',
      'NNN___NNN',
      'NNNTTTNNN',
      '___TTT___'] },

  // 18. REPOS
  { nom: 'Le timbre retrouvé', idee: 'Le dessin du timbre change de couleur au milieu : choisis le bon moment, puis décolle ses quatre coins.', couleurs: 5, coups: 19, buts: { collect: { 0: 60, 2: 60 }, crates: true },
    en: 'The Stamp Turns Up', conte: ['Le timbre du colis ! Dessus, un hippocampe. Tout petit. Et il fait coucou.', 'The stamp from the parcel! A seahorse on it. A tiny one. And it is waving.'],
    plan: [
      '_ _ _ _ _',
      _,
      ' _______ ',
      _,
      ' _______ ',
      _,
      ' _______ ',
      _,
      ' 22___22 ',
      '222___222',
      '_ _ _ _ _'],
    sur: [N, N, N, '...mmm...', '...mmm...', '...mmm...', '...mmm...', N, N, N, N] },

  { nom: 'Ça bouge là-dedans !', idee: 'La coquille se fend et le berceau roule : écarte les algues, puis fais passer la bonne couleur devant chaque rangée de flacons.', couleurs: 5, coups: 22, tapis: [[3, 1], [6, -1]], buts: { vases: true, jelly: true },
    en: 'Something Is Moving in There!', conte: ['Le colis était un œuf ! Papa recompte : un, deux, beaucoup… et un.', 'The parcel was an egg! Dad counts again: one, two, lots… and one.'],
    plan: [
      '_   _   _',
      '__ ___ __',
      _, _, _, _, _,
      'bbbcccddd',
      ' bbcccdd ',
      '  ccccc  ',
      '   ccc   '],
    fond: [N, N, N, N, N, N, N, 'JJJ...JJJ', '.JJJJJJJ.', '..JJJJJ..', '...JJJ...'],
    sur: [N, N, N, N, 'KKKK.KKKK', 'KKKK.KKKK', N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Le Homard bien timbré', idee: 'Un coffre dans chaque pince, des bulles sous la brume du ventre : ouvre les pinces, leurs bonbons spéciaux le font rire.', couleurs: 5, coups: 23, coffres: [[0, 1, [0, 1, 2]], [7, 1, [2, 3, 4]]], buts: { boss: 22, chests: true, bubbles: true },
    en: 'The Well-Stamped Lobster', conte: ['Il s\'est collé tous les timbres sur le dos : il voulait partir en vacances !', 'He stuck every stamp on his own back: he wanted to be posted on holiday!'],
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      '____ ____',
      _, _,
      ' _______ ',
      ' __UUU__ ',
      '  _UUU_  ',
      ' __UUU__ ',
      '__ ___ __'],
    brume: { compte: [[1, 18]], zone: [N, N, N, N, N, N, '...111...', '...111...', '...111...', '...111...', '...111...'] } },
];
