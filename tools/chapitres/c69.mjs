// Chapitre 69 « Aquarium Gélatine » (1361 à 1380) : une nuit pour déménager tout le monde.
// Demain à huit heures, l'aquarium inaugure son Grand Bassin tout neuf. Philomène, soigneuse stagiaire, a donc une seule nuit et une liste de trente-deux locataires
// à faire passer d'un bassin à l'autre, pendant que le vieil Isidore dirige les pompes. Les manchots (1), le bassin tactile (2), les méduses (3), les anguilles qui font
// sauter les plombs (4), les oursins (5), les loutres (6), le requin-marteau (7). Le poisson-lune bâille, une poule d'eau s'installe dessus : elle n'est sur aucune liste (8).
// Les anémones (9), la grande raie (10), Ventouse le poulpe (11), l'huître (12), la salle des pompes (13), un sourire (14)… Reste Gélatine, la méduse géante, trop grande
// pour les portes (15). Le poisson rouge et son château (16), le gros tuyau, savonné mais bouché (17), on goûte en réfléchissant (18), le chocolat se renverse dans la
// navette (19), la poule d'eau vole à la rescousse avec ses plumes… et l'on trouve : quand Gélatine rit, elle se dégonfle (20) !
// Une silhouette par locataire : le manchot, la main, les deux ombrelles, l'ampoule, le quai en Z, les loutres patte dans la patte, le requin-marteau, le poisson-lune, l'anémone,
// la raie, le poulpe, la coquille, la vanne et son volant sur le tuyau, l'axolotl, les deux salles et leur petite porte, le château, le tuyau en U, la tasse, le sous-marin, la méduse.
// Caisses : la vanne (13) et la tasse (18) seulement. Un seul géant, vivant : Gélatine (15). Hérissons = oursins ; chocolat = encre (11) et chocolat chaud (19) ; confiture = savon.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['fogs', 'chests'],
  couleurs: { cadre: '#c4f3ea', ombre: '#0d4f63', panneau: '#4fb9bd', ciel: '#eafaf8', ciel2: '#b5e3ec', sol: '#5f8fc0', contour: '#136f87', carte: ['#86ded6', '#2c86a8'] },
  // Gélatine : une grosse ombrelle violette à pois, un volant clair, quatre tentacules
  embleme: '<g fill="none" stroke-linecap="round"><path d="M22 58Q12 72 22 82 28 86 20 91M41 60Q33 74 41 84 46 86 40 91M59 60Q67 74 59 84 54 86 60 91M78 58Q88 72 78 82 72 86 80 91" stroke="#3a1420" stroke-width="13"/><path d="M22 58Q12 72 22 82 28 86 20 91M41 60Q33 74 41 84 46 86 40 91M59 60Q67 74 59 84 54 86 60 91M78 58Q88 72 78 82 72 86 80 91" stroke="#ffb45a" stroke-width="6"/></g><path d="M5 56Q5 5 50 5 95 5 95 56Q84 68 73 57 61 69 50 57 39 69 27 57 16 68 5 56Z" fill="#8a4be0" INK/><path d="M20 38Q26 18 44 15" fill="none" stroke="#e6d2ff" stroke-width="7" stroke-linecap="round"/><g fill="#ffd36b"><circle cx="50" cy="38" r="7"/><circle cx="72" cy="34" r="6"/><circle cx="30" cy="46" r="4"/></g>',
};
export default [
  // --- La liste de Philomène ---
  { nom: 'Papa manchot ne lâche pas son œuf', idee: 'La buée cache le ventre du papa : du bleu pour l\'essuyer, puis les œufs apparaissent, bien au chaud, avec la glace à frotter.', couleurs: 5, coups: 21, buts: { eggs: true, jelly: true },
    en: 'Daddy Penguin Won\'t Let Go of His Egg', conte: ['Numéro un sur la liste : les manchots. Philomène frappe. La vitre se couvre de buée.', 'First on the list: the penguins. Philomène knocks. The glass fogs up.'],
    plan: [
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '___FFF___',
      ' _FFFFF_ ',
      ' _FFFFF_ ',
      '___   ___'],
    fond: [N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, 'JJJ...JJJ'],
    brume: { compte: [[4, 20]], zone: [N, N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', '..11111..', N] } },

  { nom: 'Le bassin qu\'on a le droit de toucher', idee: 'Une grande trace de main sur la vitre : deux coffres dans la paume, à ouvrir avec leurs couleurs, et des traces collantes jusqu\'au bout des doigts.', couleurs: 5, coups: 22, coffres: [[1, 5, [0, 2]], [4, 5, [3, 4]]], buts: { chests: true, jelly: true },
    en: 'The Pool You May Touch', conte: ['Trois cents enfants ont touché la vitre hier. Trois cents enfants à la confiture.', 'Three hundred children touched the glass yesterday. Three hundred sticky children.'],
    plan: [
      '  _ _    ',
      '_ _ _ _  ',
      '_ _ _ _  ',
      '_______  ',
      '_______ _',
      _, _,
      '________ ',
      '_______  ',
      '_______  ',
      ' _____   '],
    fond: ['..J.J....', 'J.J.J.J..', 'J.J.J.J..', N, N, '.......JJ', '.......JJ', N, 'JJJJJJJ..', 'JJJJJJJ..', N] },

  { nom: 'Deux méduses dans l\'ascenseur', idee: 'Les bulles veulent monter, mais les fioles bouchent les deux cages : rouge à gauche, jaune à droite, laquelle ouvrir d\'abord ?', couleurs: 5, coups: 25, buts: { vases: true, bubbles: true },
    en: 'Two Jellyfish in the Lift', conte: ['« Quel étage ? » Les méduses ne savent pas. Elles appuient sur tous les boutons.', '"Which floor?" The jellyfish don\'t know. They press all the buttons.'],
    plan: [
      ' __   __ ',
      '____ ____',
      '____ ____',
      _, _, _,
      'aaaa_cccc',
      'aaaa_cccc',
      'aaa___ccc',
      'UUUU UUUU',
      'U U   U U'] },

  { nom: 'Les anguilles font sauter les plombs', idee: 'Isidore a inversé la pompe : tout remonte dans l\'ampoule, les étincelles aussi. Éteins-les avant qu\'elles ne claquent, puis nettoie le verre noirci.', couleurs: 5, coups: 17, envers: true, meche: 8, buts: { timers: true, jelly: true },
    en: 'The Eels Blow the Fuses', conte: ['Les anguilles disent bonjour, et clac, plus de lumière. Elles sont très polies.', 'The eels say hello and, zap, no more light. They are very polite.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '   ___   ',
      '   ___   '],
    fond: ['..JJJJJ..', '.JJJJJJJ.', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, N, N],
    sur: [N, N, N, N, '.tt...tt.', '.tt...tt.', N, '..tt.tt..', N, N, N] },

  { nom: 'Les oursins sur le tapis roulant', idee: 'Les deux tapis roulent en sens contraire et tous les oursins attendent sur le quai du bas : vise ceux qui sont réveillés, les autres suivront.', couleurs: 5, coups: 20, tapis: [[3, 1], [7, -1]], buts: { hedgehogs: true, jelly: true },
    en: 'Sea Urchins on the Conveyor', conte: ['Porter dix-huit oursins ? Philomène regarde ses mains. Puis le tapis roulant.', 'Carry eighteen sea urchins? Philomène looks at her hands. Then at the conveyor.'],
    plan: [
      '______   ',
      '______   ',
      '______   ',
      _, _, _, _, _,
      '   hHhHhH',
      '   HhHhHh',
      '   hHhHhH'],
    fond: ['JJJJJJ...', 'JJJJJJ...', 'JJJJJJ...', N, N, N, N, N, '...JJJJJJ', '...JJJJJJ', '...JJJJJJ'] },

  { nom: 'Les loutres se tiennent la patte', idee: 'Deux loutres, une patte nouée au milieu : les clés dorment chez celle de gauche, la porte est chez celle de droite.', couleurs: 5, coups: 27, buts: { keys: true, cages: true },
    en: 'The Otters Hold Hands', conte: ['Elles dorment en se tenant la patte. Il faudra donc les porter ensemble.', 'They sleep holding paws. So they will have to be carried together.'],
    plan: [
      ' ___ ___ ',
      '____ ____',
      '____ ____',
      '____ ____',
      _, _,
      '____ GGGG',
      '____ GGGG',
      '____ GGGG',
      '____ GGGG',
      'KK__ ____'],
    sur: [N, N, N, N, '..KKKKK..', '..KKKKK..', N, N, 'KKKK.....', 'KKKK.....', N] },

  // 7. DIFFICILE
  { nom: 'Le requin-marteau dans le couloir', idee: 'Le chariot longe la tête, la confiture doit couler tout le long du corps, et les noix sont coincées dans la queue : ouvre-les en deux coups de suite.', couleurs: 5, coups: 26, rails: [[[1, 1], [7, 1]]], buts: { rails: true, nuts: true, jam: 56 },
    en: 'A Hammerhead in the Hallway', conte: ['Dans le couloir, il ne passe que de profil. Dommage, il adore regarder les deux murs.', 'He only fits down the hallway sideways. A pity, he loves looking at both walls.'],
    plan: [
      _, _, _,
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      '_NN___NN_',
      'NNN   NNN',
      '__     __'],
    fond: [N, N, 'ccc...ccc', N, N, N, N, N, N, N, N] },

  // 8. REPOS
  { nom: 'Le poisson-lune bâille', idee: 'Une pause : gonfle les bâillements et chatouille la poule d\'eau de tous les côtés, elle pondra sans se presser.', couleurs: 5, coups: 17, poules: [[3, 4]], buts: { golden: 12, balloons: true },
    en: 'The Sunfish Yawns', conte: ['Une poule d\'eau dort sur le poisson-lune. Elle n\'est sur aucune liste.', 'A moorhen is asleep on the sunfish. She is not on any list.'],
    plan: [
      '   ___   ',
      ' ______  ',
      '_______ _',
      _, _, _, _, _,
      '_OO_OO_ _',
      ' _OOOO_  ',
      '   ___   '] },

  { nom: 'Les abeilles se trompent de fleur', idee: 'Elles tournent autour de l\'anémone : rattrape-les en haut avant qu\'elles ne descendent, et fais briller les pétales du bas.', couleurs: 5, coups: 23, buts: { flies: true, jelly: true },
    en: 'The Bees Pick the Wrong Flower', conte: ['« Ce n\'est pas une fleur, c\'est une anémone ! » Les abeilles font la sourde oreille.', '"That is not a flower, it is an anemone!" The bees pretend not to hear.'],
    plan: [
      '  __ __  ',
      ' _______ ',
      _, _,
      '___   ___',
      ' __   __ ',
      '___   ___',
      _, _,
      ' _______ ',
      '  __ __  '],
    fond: [N, N, N, N, 'JJJ...JJJ', '.JJ...JJ.', 'JJJ...JJJ', 'JJJJJJJJJ', N, N, N],
    sur: [N, N, 'bbb...bbb', 'bbb...bbb', N, N, N, N, '.bbbbbbb.', N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'La grande raie dit bonsoir', idee: 'Des lampions au bout des ailes et des boîtes en fer à la naissance de la queue : fabrique tes bonbons spéciaux au milieu du dos, puis allume jusqu\'au dernier lampion.', couleurs: 5, coups: 20, buts: { tins: true, lamps: true, jelly: true },
    en: 'The Great Ray Says Good Evening', conte: ['Elle passe au-dessus du tunnel de verre, sans un bruit. Philomène en oublie sa liste.', 'She glides over the glass tunnel without a sound. Philomène forgets her list.'],
    plan: [
      '  _   _  ',
      '  _____  ',
      ' _______ ',
      _,
      'LL_____LL',
      'LL_____LL',
      'LL_____LL',
      '___TTT___',
      '  _TTT_  ',
      '   ___   ',
      '   ___   '],
    fond: [N, N, '.JJJJJJJ.', '.JJJJJJJ.', N, N, N, N, N, N, N] },

  // --- Les coulisses ---
  { nom: 'Ventouse a renversé l\'encrier', idee: 'L\'encre au cacao gagne les huit bras et il en reste une tache dans sa tête, sous la buée : le rose l\'ouvre, choisis bien le moment.', couleurs: 5, coups: 27, buts: { choco: true, collect: { 1: 55 } },
    en: 'Ventouse Knocked Over the Inkwell', conte: ['Le poulpe signe le registre. Huit bras, huit signatures, et plus d\'encrier.', 'The octopus signs the register. Eight arms, eight signatures, no more inkwell.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '___XXX___',
      '___XXX___',
      ' _______ ',
      _, _,
      'XX_____XX',
      'XX XXX XX',
      'XX XXX XX',
      'XX XXX XX'],
    brume: { compte: [[1, 20]], zone: [N, '..11111..', '..11111..', '..11111..', '..11111..', N, N, N, N, N, N] } },

  { nom: 'L\'huître qui parle en dormant', idee: 'Les bulles sont retenues au fond de la coquille par les algues : ouvre les coffres à perles pour gagner de quoi percer.', couleurs: 5, coups: 19, coffres: [[1, 3, [0, 1, 3]], [6, 3, [1, 2, 4]]], buts: { chests: true, bubbles: true, cages: true },
    en: 'The Oyster Who Talks in Her Sleep', conte: ['« Ma perle… sous le… » Blop. Tout le bassin attend la suite depuis l\'été.', '"My pearl… under the…" Blop. The whole tank has waited for the rest since summer.'],
    plan: [
      ' _ ___ _ ',
      _, _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '  UUUUU  ',
      ' UUUUUUU '],
    sur: [N, N, N, N, N, N, '.KKKKKKK.', '.KKKKKKK.', '..KKKKK..', N, N] },

  // 13. DIFFICILE
  { nom: 'La vanne qui change d\'avis', idee: 'Le moyeu du volant change de couleur à chaque coup : profites-en pour nettoyer le volant, puis descends par la tige casser les caisses qui bouchent le tuyau.', couleurs: 5, coups: 28, buts: { crates: true, jelly: true },
    en: 'The Valve That Changes Its Mind', conte: ['Rouge, ça ouvre. Bleu, ça ferme. Et violet ? « Violet, on court », dit Isidore.', 'Red opens it. Blue shuts it. And purple? "Purple, we run," says Isidore.'],
    plan: [
      ' _______ ',
      _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _,
      ' _______ ',
      '   ___   ',
      '222___222',
      '222___222',
      _],
    fond: [N, 'JJJJJJJJJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N, N, N, N, N],
    sur: [N, N, '...mmm...', '...mmm...', '...mmm...', N, N, N, N, N, N] },

  // 14. REPOS
  { nom: 'L\'axolotl sourit toujours', idee: 'Une pause : les cerises roulent autour de son sourire, garde les colonnes ouvertes et fais briller ses joues.', couleurs: 5, coups: 22, cerises: 4, buts: { cherries: 4, jelly: true },
    en: 'The Axolotl Always Smiles', conte: ['Même à trois heures du matin. Même quand on le porte à l\'envers.', 'Even at three in the morning. Even when carried upside down.'],
    plan: [
      '_ _____ _',
      _,
      '_ _____ _',
      _, _,
      '__ ___ __',
      '__     __',
      _, _,
      ' _______ ',
      '  _____  '],
    fond: [N, N, N, N, N, 'jj.....jj', 'jj.....jj', 'jjj...jjj', N, N, N] },

  { nom: 'Trop grande pour la petite porte', idee: 'Gélatine va et vient dans la salle du haut : suis-la, et vide les fioles roses et bleues de la salle du bas.', couleurs: 5, coups: 21, geants: [[3, 2, 3, 2, 8, 'marche']], buts: { giants: true, vases: true },
    en: 'Too Big for the Little Door', conte: ['Dernière de la liste : Gélatine, trois mètres de large. La porte ? Un mètre dix.', 'Last on the list: Gélatine, three metres wide. The door? One metre ten.'],
    plan: [
      _, _, _, _, _,
      '   ___   ',
      '   ___   ',
      'bbb___eee',
      'bbb___eee',
      'bbb___eee',
      'bbb___eee'] },

  { nom: 'Le château du poisson rouge', idee: 'Les oursins montent la garde sur deux rangs : perce d\'un côté, et cherche sa couronne au pied de chaque tour.', couleurs: 5, coups: 22, tresors: [[0, 8, 3, 3], [6, 8, 3, 3]], buts: { hedgehogs: true, treasures: true, jelly: true },
    en: 'The Goldfish\'s Castle', conte: ['Le poisson rouge veut bien partir, mais avec son château, ses gardes et sa couronne.', 'The goldfish will gladly leave, but with his castle, his guards and his crown.'],
    plan: [
      '_ _   _ _',
      '___   ___',
      _, _, _, _,
      'hHhHhHhHh',
      'HhHhHhHhH',
      _,
      '___   ___',
      '___   ___'],
    fond: [N, N, N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'] },

  // 17. SUPER DIFFICILE
  { nom: 'Cinquante mètres de tuyau', idee: 'Le savon part en haut à gauche et doit remonter jusqu\'en haut à droite : décroche les deux clés au fond du coude, la vanne du milieu s\'ouvrira.', couleurs: 5, coups: 26, buts: { jam: 60, keys: true, cages: true, jelly: true },
    en: 'Fifty Metres of Pipe', conte: ['« Et si on la savonnait ? » On savonne. Le tuyau, Isidore, le plafond. Pas Gélatine.', '"What if we soaped her?" They soap the pipe, Isidore, the ceiling. Not Gélatine.'],
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      '_________',
      '___GGG___',
      '___GGG___',
      ' K_____K ',
      '  _____  '],
    fond: ['ccc......', 'ccc......', N, N, N, N, N, '...JJJ...', '...JJJ...', N, N],
    sur: [N, N, N, N, '......KKK', '......KKK', N, 'KKK...KKK', N, N, N] },

  // 18. REPOS
  { nom: 'Le goûter de cinq heures du matin', idee: 'Une pause : les noix du gâteau ont coulé au fond de la tasse, sous une croûte de biscuit, et on peut les prendre par les deux bords.', couleurs: 5, coups: 23, buts: { nuts: true, crates: true },
    en: 'Tea Time at Five in the Morning', conte: ['On réfléchit mieux la bouche pleine. Isidore réfléchit depuis six biscuits.', 'One thinks better with a full mouth. Isidore has been thinking for six biscuits.'],
    plan: [
      '_______  ',
      '_______  ',
      '_________',
      '_______ _',
      '_______ _',
      '_______ _',
      '_________',
      '_33333_  ',
      '_NNNNN_  ',
      '_NNNNN_  ',
      ' _____   '] },

  { nom: 'Chocolat chaud dans le sous-marin', idee: 'La tasse s\'est renversée dans la cale et le chocolat monte vers le nid : pour qui joues-tu d\'abord, la cale ou la poule d\'eau ?', couleurs: 5, coups: 25, poules: [[2, 4], [5, 4]], buts: { golden: 12, choco: true },
    en: 'Hot Chocolate in the Submarine', conte: ['Navette des retardataires, départ immédiat ! Qui a posé sa tasse sur le volant ?', 'Shuttle for latecomers, leaving now! Who put their cup on the wheel?'],
    plan: [
      '    ___  ',
      '    __   ',
      ' _______ ',
      _, _, _, _, _,
      'XXXXXXXXX',
      'XXXXXXXXX',
      ' XXXXXXX '] },

  // 20. GARDIEN
  { nom: 'Gélatine a le fou rire', idee: 'Quand elle rit, elle se dégonfle : ses deux ballons soufflent vers les œufs qui dorment dans la jupe et les tentacules, et chaque bonbon spécial la chatouille.', couleurs: 5, coups: 17, buts: { boss: 24, lamps: true, eggs: true, cages: true },
    en: 'Gélatine Gets the Giggles', conte: ['Une plume de la poule d\'eau, un rire, et pfff… elle passe ! Il est huit heures pile.', 'One moorhen feather, one giggle, and pfff… she fits! It is eight o\'clock sharp.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '___O_O___',
      _,
      'LLLLLLLLL',
      _,
      'FFFFFFFFF',
      'F F F F F',
      'F F F F F'],
    sur: [N, N, N, N, N, 'KKKKKKKKK', N, 'KKKKKKKKK', N, N, N] },
];
