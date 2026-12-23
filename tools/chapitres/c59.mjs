// Chapitre 59 « Abbaye Madeleine » (1161 à 1180) : la bosse a disparu.
// Depuis huit cents ans, les madeleines de l'abbaye ont une jolie bosse. Ce matin, elles sortent du four plates comme des soucoupes ! Et la règle impose
// le silence jusqu'au goûter : Colin, le novice, mène l'enquête par gestes, et tout le monde comprend de travers. La plaque (1), le trèfle du jardin (2), le cloître (3),
// le grand livre (4), le sablier (5), la rosace (6), les lits du dortoir (7), une tasse de tilleul (8), la lettrine (9), puis le vitrail où Mère Madeleine borde un saladier
// comme un bébé : drôle d'indice (10) ! Deux frères coincés (11), la louche (12), et la glacière oubliée (13) livrent le secret : la pâte doit dormir au frais.
// On la veille (14), on ouvre le coffre (15), on trouve la clé (16) et le premier moule (17). La bosse revient (18), les cloches sonnent (19), on remercie le vieux four (20).
// Lampions = les veilleuses des frères (3, 4, 13, 14). Prisons = ce qui colle ou coince (1, 6, 11, 13, 20). Caisses : 4, 8, 11, 18. Un seul géant, vivant (17).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['lamps', 'cage'],
  couleurs: { cadre: '#dfe6ff', ombre: '#2a3a82', panneau: '#6f86d6', ciel: '#fffaf0', ciel2: '#f7e4bd', sol: '#d2ad78', contour: '#3c4f9e', carte: ['#f3cf8a', '#7a8fdb'] },
  // une madeleine : la coquille dorée, ses cannelures et son petit pied
  embleme: '<path d="M36 78H64L70 95H30Z" fill="#b8651b" INK/><path d="M50 5C78 5 96 30 90 54 86 72 70 84 50 84 30 84 14 72 10 54 4 30 22 5 50 5Z" fill="#e39a3b" INK/><path d="M50 18V76M31 22Q26 52 43 76M69 22Q74 52 57 76M16 40Q20 64 37 77M84 40Q80 64 63 77" fill="none" stroke="#9c4f12" stroke-width="6" stroke-linecap="round"/>',
};
export default [
  // --- L'enquête commence ---
  { nom: 'Six moules qui collent', idee: 'Six madeleines plates refusent de quitter leur plaque : décolle-les par les allées, les bulles du bas remonteront entre elles.', couleurs: 5, coups: 21, buts: { cages: true, bubbles: true },
    en: 'Six Sticky Moulds', conte: ['Plates ! Huit cents ans de bosses, et ce matin, des soucoupes. Colin ouvre l\'enquête.', 'Flat! Eight hundred years of humps, and today, saucers. Colin opens an inquiry.'],
    plan: [
      ' _______ ',
      ' _______ ',
      _, _, _, _, _, _,
      ' _______ ',
      ' UUUUUUU ',
      ' UUUUUUU '],
    sur: [N, N, N, 'KK.KKK.KK', 'KK.KKK.KK', N, 'KK.KKK.KK', 'KK.KKK.KK', N, N, N] },

  { nom: 'Un trèfle plein de témoins', idee: 'Un coffre à cadenas dans chaque feuille : ses bonbons spéciaux servent à rattraper les abeilles qui filent, et à nettoyer la tige.', couleurs: 5, coups: 23, coffres: [[0, 5, [0, 2, 4]], [7, 5, [1, 2, 3]]], buts: { flies: true, chests: true, jelly: true },
    en: 'A Clover Full of Witnesses', conte: ['Silence obligatoire jusqu\'au goûter ! Colin interroge par gestes. Les abeilles dansent.', 'Silence until teatime! Colin questions by gestures. The bees answer by dancing.'],
    plan: [
      '   ___   ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      '___ _ ___',
      _, _,
      _,
      '___ _ ___',
      '   ___   ',
      '    ____ '],
    sur: [N, '..bbbbb..', '..bbbbb..', '..bbbbb..', N, N, N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, 'JJJ...JJJ', '...JJJ...', '....JJJJ.'] },

  { nom: 'Les arcades du cloître', idee: 'Le chocolat grimpe dans les deux galeries, les veilleuses attendent le long des piliers du milieu : retiens l\'un pendant que tu allumes les autres.', couleurs: 5, coups: 24, buts: { lamps: true, choco: true },
    en: 'The Cloister Arches', conte: ['Les frères tournent en rond, sans un mot. Colin les suit. Il a le tournis.', 'The brothers walk in circles, not a word. Colin follows. He is getting dizzy.'],
    plan: [
      ' _______ ',
      _, _, _, _, _,
            '__ ___ __',
      '__ ___ __',
      'XX L_L XX',
      'XX L_L XX',
      'XX L_L XX'] },

  { nom: 'Le grand livre s\'éclaire', idee: 'Sur chaque page, des veilleuses dorment sous une grosse reliure en bois : passe par le pli du milieu pour les allumer sans tout casser.', couleurs: 5, coups: 22, buts: { lamps: true, crates: true, jelly: true },
    en: 'The Great Book Lights Up', conte: ['Page 412 : « Pour la bosse, voir page 9. » Page 9 : « Voir page 412. »', 'Page 412: "For the hump, see page 9." Page 9: "See page 412."'],
    plan: [
      '___   ___',
      '____ ____',
      _, _, _, _,
      '333___333',
      'LLL___LLL',
      'LLL___LLL',
      _,
      '____ ____'],
    fond: [N, N, N, N, N, N, N, N, 'jjj...jjj', 'jjjjjjjjj', 'jjjj.jjjj'] },

  { nom: 'Le sablier du cuisinier', idee: 'Les mèches brûlent en haut et la cuisson attend en bas : éteins, passe le goulot, puis décroche les deux clés pour gonfler les ballons.', couleurs: 5, coups: 22, meche: 11, buts: { timers: true, keys: true, balloons: true },
    en: 'The Cook\'s Hourglass', conte: ['Cuites trop longtemps ? Colin retourne le sablier. Encore. Il a oublié de compter.', 'Baked too long? Colin turns the hourglass. And again. He forgot to count.'],
    plan: [
      _, _,
      ' _______ ',
      '  _____  ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _,
      '_OGGGGGO_',
      '_OGGGGGO_',
      'KOGGGGGOK'],
    sur: ['t.t...t.t', N, '..t...t..', N, N, N, N, N, N, N, N] },

  { nom: 'La rosace change d\'avis', idee: 'Un nuage passe et les verres changent de couleur : choisis la bonne teinte pour pousser la confiture du cœur jusqu\'aux pétales, cerises comprises.', couleurs: 5, coups: 23, cerises: 4, buts: { jam: 70, cherries: 4 },
    en: 'The Fickle Rose Window', conte: ['Rouge, puis rose, puis bleu : dans cette lumière, même Colin a l\'air coupable.', 'Red, then pink, then blue: in this light, even Colin looks guilty.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _,
      '__ ___ __',
      _, _, _,
      '__ ___ __',
      _,
      ' _______ ',
      '   ___   '],
    sur: [N, N, N, N, 'mmm...mmm', 'mmm...mmm', 'mmm...mmm', N, 'kkkkkkkkk', '.KKKKKKK.', N],
    fond: [N, N, N, N, N, '...ccc...', N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Un hérisson dans chaque lit', idee: 'Les dormeurs barrent le matelas et les tisanes sont sous le lit : réveillé, un hérisson part d\'un coup, alors garde le rouge et le vert pour après.', couleurs: 5, coups: 22, buts: { hedgehogs: true, vases: true },
    en: 'A Hedgehog in Every Bed', conte: ['Colin fouille le dortoir sur la pointe des pieds. Les matelas, eux, piquent un somme.', 'Colin tiptoes through the dormitory. The mattresses are having a prickly nap.'],
    plan: [
      '__       ',
      '__       ',
      '___    __',
      _, _, _,
      '__hHhHh__',
      '__HhHhH__',
      'aaahHhddd',
      'aaa___ddd',
      'aa     dd'] },

  // 8. REPOS
  { nom: 'Trempée dans le tilleul', idee: 'Une pause : la vapeur cache des morceaux de sucre, cueille du vert pour la lever et laisse-les fondre.', couleurs: 5, coups: 20, buts: { crates: true, collect: { 2: 50 } },
    en: 'Dipped in Linden Tea', conte: ['Une gorgée de tilleul et Colin se souvient de tout, sauf de ce qu\'il cherchait.', 'One sip of linden tea and Colin remembers everything, except what he was after.'],
    plan: [
      '  ___    ',
      ' _____   ',
      '_______  ',
      '_________',
      '_11111_ _',
      '_11111_ _',
      '_11111___',
      '_______  ',
      ' _____   ',
      _, _],
    brume: { compte: [[3, 20]], zone: [N, N, N, '.11111...', '.11111...', '.11111...', '.11111...', N, N, N, N] } },

  { nom: 'La lettrine dorée', idee: 'Un grand M ouvre le livre : casse les noix de sa pointe en deux coups de suite, et descends par une jambe à la fois chercher les œufs.', couleurs: 5, coups: 24, buts: { nuts: true, eggs: true },
    en: 'The Golden Initial', conte: ['M comme Madeleine ! Ou comme miam. Frère Ignace a mis trois ans à le dorer.', 'M for Madeleine! Or for mmm. Brother Ignace took three years to gild it.'],
    plan: [
      '__     __',
      '___   ___',
      '____ ____',
      _,
      '___NNN___',
      '___NNN___',
      '__ ___ __',
      '___ _ ___',
      'FFF   FFF',
      'FFF   FFF',
      'FFF   FFF'] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le vitrail de Mère Madeleine', idee: 'La fondatrice borde un saladier en fer, une poule sous chaque bras : prépare tes bonbons spéciaux dans la pointe du vitrail et fais-les tomber au bon endroit.', couleurs: 5, coups: 24, poules: [[0, 8], [7, 8]], buts: { golden: 6, tins: true },
    en: 'Mother Madeleine\'s Window', conte: ['Sur le vitrail, elle berce un saladier, un doigt sur les lèvres. Un saladier qui DORT ?', 'In the window she rocks a mixing bowl, finger to her lips. A bowl that SLEEPS?'],
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      _,
      '___ _ ___',
      _, _, _, _,
      '__IIIII__',
      '__ III __'] },

  // --- La pâte doit dormir ---
  { nom: 'Coincés dans la porte', idee: 'Deux frères sont entrés en même temps : décoince leurs ventres à deux tours, puis fais sauter les montants de la porte.', couleurs: 5, coups: 26, buts: { cages: true, crates: true },
    en: 'Stuck in the Doorway', conte: ['« Après vous », fait l\'un d\'un geste. « Non, après vous », fait l\'autre. Et voilà.', '"After you", gestures one. "No, after you", gestures the other. And now look.'],
    plan: [
      ' ___ ___ ',
      ' ___ ___ ',
      ' ___ ___ ',
      _, _, _, _,
      '22_____22',
      '22_____22',
      '22__ __22',
      '22__ __22'],
    sur: [N, N, N, N, '.KKKKKKK.', '.KKKKKKK.', '.kkkkkkk.', N, N, N, N] },

  { nom: 'La louche fait des bulles', idee: 'Les bulles veulent remonter le long du manche, les abeilles tournent au-dessus : sers-toi des deux pour faire couler la confiture jusqu\'en bas.', couleurs: 5, coups: 27, buts: { bubbles: true, flies: true, jam: 60 },
    en: 'The Ladle Blows Bubbles', conte: ['Colin mime « une pâte qui dort ». On lui apporte un oreiller, une louche et du savon.', 'Colin mimes "sleeping batter". They bring him a pillow, a ladle and some soap.'],
    plan: [
      '     ___ ',
      '     ____',
      '       __',
      '       __',
      _, _, _, _,
      'UUUUUUUUU',
      ' UUUUUUU ',
      '  UUUUU  '],
    sur: [N, N, N, N, N, 'bbbbbbbbb', 'bbbbbbbbb', N, N, N, N],
    fond: ['.....ccc.', '.....cccc', N, N, N, N, N, N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'La glacière oubliée', idee: 'Un escalier descend sous la colline : gratte le givre marche par marche, les veilleuses attendent tout au fond, du côté où l\'on joue le moins.', couleurs: 5, coups: 23, buts: { lamps: true, jelly: true },
    en: 'The Forgotten Ice House', conte: ['En bas, il fait délicieusement froid. Sur le mur : « Ici, la pâte fait dodo. » AH !', 'It is deliciously cold down here. On the wall: "The batter naps here." AHA!'],
    plan: [
      '____     ',
      '_____    ',
      '______   ',
      '_______  ',
      '________ ',
      _, _, _,
      '______LLL',
      ' _____LLL',
      '   ___LLL'],
    sur: [N, N, N, N, N, N, '...KKKKKK', '...KKKKKK', '...KKK...', '...KKK...', N],
    fond: [N, N, N, N, '....JJJJ.', '....JJJJJ', '...JJJJJJ', '...JJJJJJ', '...JJJ...', '...JJJ...', '...JJJ...'] },

  // 14. REPOS
  { nom: 'Une veilleuse pour la pâte', idee: 'Une pause à la chandelle : la cire a coulé dans la coupelle, frotte-la et allume les deux côtés, sans te presser.', couleurs: 5, coups: 21, buts: { lamps: true, jelly: true },
    en: 'A Night Light for the Batter', conte: ['On borde le saladier. Colin mime une berceuse. C\'est la plus silencieuse du monde.', 'They tuck in the bowl. Colin mimes a lullaby. It is the quietest in the world.'],
    plan: [
      '    _    ',
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      _, _,
      'LL_____LL',
      'LL_____LL',
      ' _______ '],
    fond: [N, N, N, N, '..JJJJJ..', '..JJJJJ..', 'JJJJJJJJJ', 'JJJJJJJJJ', '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.'] },

  // --- Le premier moule ---
  { nom: 'Le coffre aux trois serrures', idee: 'Chaque ferrure veut trois couleurs, et le chocolat gagne pendant que tu cherches la bonne : ouvre un côté, ses cadeaux perceront le fond.', couleurs: 5, coups: 17, coffres: [[1, 5, [0, 1, 2]], [6, 5, [2, 3, 4]]], buts: { chests: true, choco: true },
    en: 'The Chest with Three Locks', conte: ['Trois frères, trois clés, pour que personne n\'ouvre seul. Et personne ne se parle.', 'Three brothers, three keys, so no one opens it alone. And no one is talking.'],
    plan: [
      ' _______ ',
      _, _, _,
      ' _______ ',
      _, _,
      'XXX_ _XXX',
      'XXXX XXXX',
      'XXXXXXXXX',
      ' XXXXXXX '] },

  { nom: 'La clé de la crypte', idee: 'La confiture tourne dans l\'anneau, le panneton est verrouillé : décroche les deux clés avant de l\'étaler jusqu\'au bout des dents.', couleurs: 5, coups: 21, buts: { keys: true, jam: 60, balloons: true },
    en: 'The Key to the Crypt', conte: ['La clé de la crypte ? Au fond du pot de confiture. Frère Ignace rougit. Il avait faim.', 'The crypt key? At the bottom of the jam jar. Brother Ignace blushes. He was hungry.'],
    plan: [
      ' _______ ',
      _, _,
      '___   ___',
      '_OO   OO_',
      'KOO___OOK',
      ' _______ ',
      '   GGGG  ',
      '   GGGGGG',
      '   GGGG  ',
      '   GGGGGG'],
    fond: [N, '...ccc...', N, N, N, N, N, N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Le tout premier moule', idee: 'Une madeleine géante se promène sur la coquille : lève la brume du cœur au bon moment, puis donne à chaque flacon sa couleur.', couleurs: 5, coups: 24, geants: [[0, 2, 2, 2, 7, 'marche']], buts: { giants: true, vases: true, jelly: true },
    en: 'The Very First Mould', conte: ['Le moule de Mère Madeleine ! Et la première madeleine. Elle a huit cents ans et marche.', 'Mother Madeleine\'s mould! And the first madeleine, aged 800 and still walking.'],
    plan: [
      ' __ _ __ ',
      _, _, _, _,
      '__eeeee__',
      '__ccccc__',
      ' _______ ',
      '  _____  ',
      ' aa___dd ',
      ' aaa_ddd '],
    fond: [N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', '.JJJ.JJJ.'],
    brume: { compte: [[1, 18]], zone: [N, N, N, N, N, '..11111..', '..11111..', '..11111..', N, N, N] } },

  // --- La bosse revient ---
  // 18. REPOS
  { nom: 'Oh, la belle bosse !', idee: 'Une pause toute ronde : les hérissons barrent la route sous la croûte, touche ceux qui sont réveillés pour atteindre la caissette en papier.', couleurs: 5, coups: 20, buts: { hedgehogs: true, crates: true },
    en: 'Oh, What a Lovely Hump!', conte: ['Elle gonfle, elle gonfle… LA BOSSE ! Quarante frères crient de joie. En silence.', 'It rises, it rises… THE HUMP! Forty brothers shout for joy. Silently.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '__hHhHh__',
      'hHhHhHhHh',
      ' 2222222 ',
      '  22222  '] },

  { nom: 'Les cloches ont la parole', idee: 'Un trésor en haut de chaque tour, deux autres sous les murs, et un portail en noix au milieu : monte ou descends, mais finis ce que tu ouvres.', couleurs: 5, coups: 24, tresors: [[0, 1, 3, 2], [6, 1, 3, 2], [0, 9, 3, 2], [6, 9, 3, 2]], buts: { treasures: true, nuts: true },
    en: 'The Bells Have Their Say', conte: ['DONG ! C\'est le goûter, on peut parler. Tout le monde parle en même temps.', 'DONG! Teatime, talking allowed. Everybody talks at once.'],
    plan: [
      ' _     _ ',
      '___   ___',
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _,
      _,
      '___NNN___',
      '___N N___'],
    fond: [N, 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ'] },

  // 20. GARDIEN
  { nom: 'Le vieux Four boude', idee: 'Sa gueule est cerclée de prisons et la ferraille est au fond : ouvre la voûte d\'abord, chaque bonbon spécial le réchauffe et vide sa bouche.', couleurs: 5, coups: 24, buts: { boss: 18, cages: true, tins: true },
    en: 'The Old Oven Sulks', conte: ['Huit cents ans de bosses, et personne ne lui a jamais dit merci. Colin l\'embrasse.', 'Eight hundred years of humps, and not one thank you. Colin gives him a kiss.'],
    plan: [
      ' __      ',
      ' __      ',
      _, _, _, _, _, _, _,
      '__IIIII__',
      '__     __'],
    sur: [N, N, N, N, N, '..KKKKK..', '.KKKKKKK.', '.KK...KK.', '.KK...KK.', '.K.....K.', N] },
];
