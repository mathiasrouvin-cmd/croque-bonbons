// Chapitre 61 « Horloge Sablé » (1201 à 1220) : quatre heures moins une.
// Dans la grande horloge, il est quatre heures moins une depuis trois jours, et l'heure du goûter n'arrive jamais !
// Pistache, un automate haut comme trois pralines, prend sa burette de confiture et part chercher la panne. La grande aiguille est coincée, un petit wagon tourne,
// les poids ne descendent plus (1-3), des poules remplacent le coucou disparu (4), on huile, on interroge le soldat et la rouille (5-7), le métronome souffle (8).
// Dans l'atelier : la loupe embuée (9), puis Pistache découvre une porte dans son propre ventre, avec un mot de l'horloger (10). Il faut remonter le grand ressort (11),
// une souris a tout vu (12), les billes, le bain de la montre, le minuteur (13-15), des lunettes oubliées (16), le grand balancier arrêté par une ficelle (17)…
// et derrière, un petit lit : l'horloger dort (18) ! Le coucou avait arrêté le temps pour qu'il se repose enfin (19). On le réveille tout doucement, pour le goûter (20).
// Silhouettes = images : cadran, roue à quatre dents, deux pommes de pin au bout de leur chaîne, chalet, burette, soldat au grand chapeau, deux roues qui se touchent, métronome,
// loupe, Pistache, clé de remontoir, tête de souris, circuit de billes, montre à gousset, œuf minuteur, lunettes, balancier, lit, fenêtre, l'horloger et son bonnet.
// Prisons = aiguilles, ressort et barbe ; noix = l'écrou de la roue, les provisions ; boîtes en fer = serrures. Caisses : 3, 10 et 13. Géants (la pendule à coucou) : 12 et 17.
const N = '.........', _ = '_________'; // calque vide ; rangée pleine
export const habillage = {
  vedettes: ['nuts', 'cage'],
  couleurs: { cadre: '#fbe6b4', ombre: '#7a4312', panneau: '#dba650', ciel: '#fef7e8', ciel2: '#f6dfb6', sol: '#c79a6a', contour: '#a0662a', carte: ['#f3cf7f', '#c07a34'] },
  // une pendule à coucou : le toit orange en pointe, la caisse brune, le grand cadran crème et ses deux poids d'or
  embleme: '<path d="M34 74V92M66 74V92" fill="none" INK/><ellipse cx="34" cy="89" rx="7" ry="9" fill="#ffc93c" INK/><ellipse cx="66" cy="89" rx="7" ry="9" fill="#ffc93c" INK/><rect x="18" y="34" width="64" height="44" rx="5" fill="#8a4a22" INK/><path d="M50 4L96 40 86 50 50 23 14 50 4 40Z" fill="#f0642f" INK/><circle cx="50" cy="54" r="20" fill="#fff6dc" INK/><path d="M50 40V54L60 60" fill="none" INK/>',
};
export default [
  // --- L'horloge s'est arrêtée ---
  { nom: 'Quatre heures moins une', idee: 'Les deux aiguilles sont prises dans le sucre : dégage-les par la pointe ou par le centre, et fais briller le bord du cadran.', couleurs: 5, coups: 23, buts: { cages: true, jelly: true },
    en: 'One Minute to Four', conte: ['Il est quatre heures moins une. Depuis trois jours. Le goûter n\'arrive jamais !', 'It is one minute to four. It has been for three days. Snack time never comes!'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _,
      ' _______ ',
      '  _____  '],
    sur: [N, '...KK....', '...KK....', '...KK....', '...KK....', '...KKKK..', '...KKKKK.', '.....KKK.', N, N, N],
    fond: [N, N, 'JJ.....JJ', 'J.......J', 'J.......J', 'J.......J', 'J.......J', 'J.......J', 'JJ.....JJ', N, N] },

  { nom: 'Un wagon dans les rouages', idee: 'La voie fait le tour de la roue et les noix bloquent la dent du bas : joue entre les deux pour servir le wagon et rouvrir la même noix.', couleurs: 5, coups: 22, rails: [[[1, 6], [1, 2], [7, 2], [7, 6]]], buts: { rails: true, nuts: true, jelly: true },
    en: 'A Wagon in the Works', conte: ['Pistache, petit automate, entre dans l\'horloge. Un wagon y tourne en rond, très pressé.', 'Pistache, a tiny automaton, steps inside. A wagon is going in circles. It looks busy.'],
    plan: [
      '   ___   ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      ' _______ ',
      ' NNNNNNN ',
      '   NNN   '],
    fond: [N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', N, N, '.JJJJJJJ.', '.JJJJJJJ.', '...JJJ...'] },

  { nom: 'Les deux pommes de pin', idee: 'Deux poids de bois pendent au bout de leur chaîne, l\'un haut, l\'autre bas : celui de gauche est loin, commence à descendre tôt.', couleurs: 5, coups: 28, buts: { flies: true, crates: true },
    en: 'The Two Pine Cones', conte: ['Les poids ne descendent plus. Pistache tire. Rien. Il s\'y suspend. Rien. Il est léger.', 'The weights are stuck. Pistache pulls. Nothing. He hangs on. Nothing. He is very light.'],
    plan: [
      _, _, _, _, _,
      '____ ____',
      '___   222',
      '___   222',
      '222    2 ',
      '222      ',
      ' 2       '],
    sur: [N, 'bbb...bbb', 'bbb...bbb', N, N, N, N, N, N, N, N] },

  { nom: 'Deux poules pour un coucou', idee: 'Une poule à chaque fenêtre et une serrure en fer à la porte : fais-les pondre avec des bonbons spéciaux, ils entament aussi le fer.', couleurs: 5, coups: 23, poules: [[1, 4], [6, 4]], buts: { golden: 12, tins: true },
    en: 'Two Hens for One Cuckoo', conte: ['Le coucou a disparu ! Deux poules le remplacent. Elles font « cot » quand ça leur chante.', 'The cuckoo is missing! Two hens are filling in. They go "cluck" whenever they like.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      ' __III__ ',
      ' __III__ '] },

  // --- La tournée d'huile ---
  { nom: 'La burette de Pistache', idee: 'La goutte est au bout du bec : fais-la descendre jusqu\'au ventre, où les bulles remontent dans l\'autre sens.', couleurs: 5, coups: 24, buts: { jam: 69, bubbles: true },
    en: 'Pistache\'s Oil Can', conte: ['Ici, on huile à la confiture. Une goutte pour la roue, une goutte pour Pistache.', 'Around here, we oil with jam. One drop for the wheel, one drop for Pistache.'],
    plan: [
      '      ___',
      '  ___ ___',
      '   __ __ ',
      '________ ',
      '_ ______ ',
      '_ ______ ',
      _, _, _,
      '__UUUUU__',
      '_UUUUUUU_'],
    fond: ['......ccc', '......ccc', N, N, N, N, N, N, N, N, N] },

  { nom: 'Le soldat grippé', idee: 'Ses épaulettes sont des coffres et ses bottes sont pleines d\'œufs : ouvre une épaulette, ses bonbons spéciaux aideront à passer la ceinture.', couleurs: 5, coups: 20, coffres: [[0, 4, [0, 2, 4]], [7, 4, [1, 3, 4]]], buts: { chests: true, eggs: true, jelly: true },
    en: 'The Seized-Up Soldier', conte: ['« Halte ! Qui va là ? » dit le soldat. Il le dit depuis trois jours.', '"Halt! Who goes there?" says the soldier. He has been saying it for three days.'],
    plan: [
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      ' _______ ',
      'FFFF FFFF',
      'FFFF FFFF'],
    sur: [N, N, N, N, N, N, N, '..KKKKK..', '..KKKKK..', N, N],
    fond: [N, N, N, N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', 'JJJJ.JJJJ', 'JJJJ.JJJJ'] },

  // 7. DIFFICILE
  { nom: 'De la rouille au cacao', idee: 'La petite roue est rouillée jusqu\'au moyeu : entre par la dent qui touche la grande, puis fais éclater les ballons de l\'intérieur.', couleurs: 5, coups: 19, buts: { choco: true, balloons: true, jelly: true },
    en: 'Cocoa Rust', conte: ['La petite roue est toute rouillée. Pistache goûte. C\'est du cacao. Il regoûte.', 'The little wheel is all rusty. Pistache has a taste. It is cocoa. He tastes again.'],
    plan: [
      ' _____   ',
      '_______  ',
      '_______  ',
      '_______  ',
      '_______  ',
      ' ________',
      '   XXXXXX',
      '   XXOOXX',
      '   XXOOXX',
      '   XXXXXX',
      '    XXXX '],
    fond: [N, N, N, N, N, N, '...JJJJJJ', '...JJJJJJ', '...JJJJJJ', '...JJJJJJ', '....JJJJ.'] },

  // 8. REPOS
  { nom: 'Le métronome prend son temps', idee: 'Un pas à droite, un pas à gauche : les lampions du socle défilent, allume ceux qui passent sous tes alignements.', couleurs: 5, coups: 18, tapis: [[9, 1], [10, -1]], buts: { lamps: true, collect: { 1: 80 } },
    en: 'The Metronome Takes Its Time', conte: ['« Tic », dit le métronome. On attend la suite. « Tac. » Ah ! Tout le monde respire.', '"Tick," says the metronome. We wait. "Tock." Ah! Everyone breathes again.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      ' _______ ',
      _,
      'LLL___LLL',
      'LLL___LLL'] },

  // --- L'atelier ---
  { nom: 'De la buée sur la loupe', idee: 'Le verre est embué : essuie-le avec du jaune, puis sers chaque côté des fioles avec sa couleur, le manche garde les bonbons de réserve.', couleurs: 5, coups: 22, buts: { vases: true },
    en: 'Mist on the Magnifier', conte: ['L\'atelier est vide. Sur la loupe, de la buée : quelqu\'un a soufflé là. Un petit bec.', 'The workshop is empty. The lens is misted: someone breathed here. A small beak.'],
    plan: [
      ' ______  ',
      '________ ',
      '________ ',
      '__bbee__ ',
      '__bbee__ ',
      '__bbee__ ',
      '________ ',
      ' ______  ',
      '     ____',
      '      ___',
      '      ___'],
    brume: { compte: [[2, 16]], zone: [N, '..1111...', '..1111...', '..1111...', '..1111...', '..1111...', N, N, N, N, N] } },

  // 10. LE GRAND TABLEAU
  { nom: 'Une porte dans le ventre', idee: 'Pistache tient ses deux clés à bout de bras, sous ses manches de bois : ouvre un bras, puis l\'autre, et lis ce qui brille dans son ventre.', couleurs: 5, coups: 24, buts: { keys: true, crates: true, jelly: true },
    en: 'A Door in His Tummy', conte: ['Tiens, Pistache a une porte dans le ventre ! Dedans, un mot : « Je suis si fatigué. »', 'Look, Pistache has a door in his tummy! Inside, a note: "I am so very tired."'],
    plan: [
      '   ___   ',
      ' _______ ',
      ' _ ___ _ ',
      ' _______ ',
      '  _____  ',
      _, _,
      '2__GGG__2',
      '2__GGG__2',
      'K __G__ K',
      ' 222 222 '],
    fond: [N, N, N, N, N, N, 'JJ.....JJ', '...JJJ...', '...JJJ...', '....J....', N] },

  { nom: 'La clé du grand ressort', idee: 'Le ressort est enroulé autour de la tige et les hérissons dorment sur le panneton : dénoue-le pour pouvoir viser ceux qui ouvrent l\'œil.', couleurs: 5, coups: 28, buts: { hedgehogs: true, cages: true, jelly: true },
    en: 'The Mainspring Key', conte: ['Et si on remontait l\'horloge ? La clé pique un peu : des hérissons dorment dessus.', 'What if we wound the clock? The key is a bit prickly: hedgehogs are asleep on it.'],
    plan: [
      ' ___ ___ ',
      _,
      '__ ___ __',
      '__ ___ __',
      _,
      ' _______ ',
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' HhHhHhH ',
      ' hHhHhHh '],
    sur: [N, N, N, N, N, '.KKKKKKK.', '..kkkkk..', '..kkkkk..', N, N, N],
    fond: [N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..jjjjj..', N, N] },

  { nom: 'La souris déménage une pendule', idee: 'La pendule marche devant l\'essaim, les noix sont sous le menton : pousse-la quand elle passe, sans laisser une noix se refermer.', couleurs: 5, coups: 18, geants: [[0, 3, 2, 2, 8, 'marche']], buts: { nuts: true, flies: true, giants: true },
    en: 'The Mouse Is Moving a Clock', conte: ['« Moi, je n\'ai rien vu », dit la souris. Puis : « Il ronflait. » Puis : « Oups. »', '"I saw nothing," says the mouse. Then: "He was snoring." Then: "Oops."'],
    plan: [
      '___   ___',
      '___   ___',
      _, _, _, _, _, _,
      ' _______ ',
      ' NNNNNNN ',
      '  NNNNN  '],
    sur: [N, N, N, N, N, 'bbb...bbb', 'bbb...bbb', 'bbb...bbb', N, N, N] },

  // --- Tout ce qui roule ---
  // 13. DIFFICILE
  { nom: 'La machine à billes', idee: 'Les cerises roulent d\'étage en étage : la gouttière du milieu est libre, celles des bords sont bouchées par du bois épais.', couleurs: 5, coups: 24, cerises: 6, buts: { cherries: 6, crates: true },
    en: 'The Marble Machine', conte: ['Qui ronflait ? La machine à billes répond : « cling, clang, plouf ». On n\'est pas avancés.', 'Who was snoring? The marble machine says "cling, clang, plop". That does not help.'],
    plan: [
      _, _,
      '   ______',
      '   ______',
      _, _,
      '______   ',
      '______   ',
      '222___222',
      '222___222',
      '222___222'] },

  // 14. REPOS
  { nom: 'La montre prend son bain', idee: 'Une montre à gousset dans l\'eau savonneuse : laisse monter les bulles, et frotte le verre au passage.', couleurs: 5, coups: 16, buts: { bubbles: true, jelly: true },
    en: 'The Watch Takes a Bath', conte: ['La montre prend son bain. Elle est étanche, dit-elle. Elle éternue une bulle.', 'The pocket watch is having a bath. She is waterproof, she says. She sneezes a bubble.'],
    plan: [
      '   ___   ',
      '   _ _   ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' UUUUUUU ',
      '  UUUUU  '],
    fond: [N, N, N, '..JJJJJ..', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', N, N] },

  { nom: 'Le minuteur va pondre', idee: 'La confiture coule de la ceinture de l\'œuf, autour de la poule, et le fer est en bas : tes bonbons spéciaux servent à tout, choisis où les poser.', couleurs: 5, coups: 24, poules: [[3, 4]], buts: { golden: 9, jam: 62, tins: true },
    en: 'The Timer Is About to Lay', conte: ['Un minuteur en forme d\'œuf, avec une poule dedans. Ou l\'inverse. Ça sonne « cot ».', 'An egg-shaped timer with a hen inside. Or the other way round. It rings "cluck".'],
    plan: [
      '  ____   ',
      ' ______  ',
      '________ ',
      '________ ',
      '________ ',
      '________ ',
      '________ ',
      '________ ',
      '________ ',
      ' _IIII_  ',
      '  _II_   '],
    fond: [N, N, N, N, N, 'ccc..ccc.', 'cccccccc.', N, N, N, N] },

  { nom: 'Les lunettes de l\'horloger', idee: 'Un verre à gauche, le même à droite : ce que tu joues d\'un côté se joue de l\'autre, cherche la couleur qui ouvre les deux coffres.', couleurs: 5, coups: 23, miroir: true, coffres: [[1, 4, [0, 1, 2]], [6, 4, [0, 3, 4]]], buts: { chests: true, jelly: true, cages: true },
    en: 'The Clockmaker\'s Glasses', conte: ['Des lunettes, bien pliées sur un mouchoir. L\'horloger n\'est donc pas loin…', 'A pair of glasses, neatly folded on a hanky. So the clockmaker cannot be far…'],
    plan: [
      '__     __',
      '__     __',
      '____ ____',
      _, _, _, _,
      '____ ____',
      '____ ____',
      ' __   __ ',
      '         '],
    sur: [N, N, N, N, N, N, N, 'KKKK.KKKK', 'KKKK.KKKK', N, N],
    fond: [N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'J..J.J..J', 'J..J.J..J', 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', '.JJ...JJ.', N] },

  // 17. SUPER DIFFICILE
  { nom: 'Le grand balancier', idee: 'Le disque pèse lourd et le cacao l\'enferme par en dessous : descends par la tige, et garde les ballons des côtés pour souffler les deux à la fois.', couleurs: 5, coups: 24, geants: [[3, 6, 3, 3, 8]], buts: { giants: true, balloons: true, choco: true, jelly: true },
    en: 'The Great Pendulum', conte: ['Le grand balancier est arrêté… par un ruban, avec un joli nœud. Et une plume.', 'The great pendulum has been stopped… with a ribbon, in a neat bow. And a feather.'],
    plan: [
      _, _,
      '  _____  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      'XO_____OX',
      'XO_____OX',
      'XO_____OX',
      'XXXXXXXXX',
      ' XXXXXXX '],
    fond: [N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJJJJJJ.'] },

  // --- Chut… ---
  // 18. REPOS
  { nom: 'Tiens, un petit lit', idee: 'Une veilleuse à chaque pied du lit et des rêves qui changent de couleur sur l\'édredon : tout s\'allume en douceur.', couleurs: 5, coups: 21, buts: { lamps: true, jelly: true },
    en: 'Oh Look, a Little Bed', conte: ['Derrière la dernière roue, un petit lit. L\'horloger y dort, bordé jusqu\'au menton.', 'Behind the last wheel, a little bed. The clockmaker is asleep, tucked up to his chin.'],
    plan: [
      '__       ',
      '__       ',
      '____     ',
      '____   __',
      _, _, _, _, _,
      _,
      'LLL   LLL'],
    sur: [N, N, N, N, N, '...mmmmm.', '...mmmmm.', N, N, N, N],
    fond: [N, N, N, '.......JJ', '..JJJJJJJ', '..JJJJJJJ', '..JJJJJJJ', '..JJJJJJJ', '..JJJJJJJ', 'JJJJJJJJJ', N] },

  { nom: 'Qui a tiré les rideaux ?', idee: 'Deux rideaux de brume, une couleur chacun, et des fioles derrière : ouvre d\'abord celui dont tu sauras servir les fioles.', couleurs: 5, coups: 19, buts: { vases: true },
    en: 'Who Drew the Curtains?', conte: ['C\'était le coucou ! « Quarante ans sans une sieste. Alors j\'ai arrêté le temps. »', 'It was the cuckoo! "Forty years without a nap. So I stopped time."'],
    plan: [
      _,
      ' _______ ',
      _,
      'aaa___ddd',
      'aaa___ddd',
      'aaa___ddd',
      'aaa___ddd',
      _,
      ' _______ ',
      ' _______ ',
      _],
    brume: { compte: [[4, 14], [1, 14]], zone: [N, N, '111...222', '111...222', '111...222', '111...222', '111...222', N, N, N, N] } },

  // 20. GARDIEN
  { nom: 'L\'Horloger ouvre un œil', idee: 'Ses clés sont dans sa barbe, ses yeux derrière ses paupières : démêle la barbe, soulève les paupières, et chatouille-le à coups de bonbons spéciaux.', couleurs: 5, coups: 22, tresors: [[1, 4, 2, 2], [6, 4, 2, 2]], buts: { boss: 18, treasures: true, keys: true, cages: true },
    en: 'The Clockmaker Opens One Eye', conte: ['« Bien dormi ? » Il bâille, il sourit, il pousse l\'aiguille. Quatre heures : à table !', '"Sleep well?" He yawns, he smiles, he nudges the hand. Four o\'clock: snack time!'],
    plan: [
      '   ____  ',
      '  ______ ',
      ' _______ ',
      ' ________',
      '_GG___GG_',
      '_GG___GG_',
      _, _,
      ' _______ ',
      ' K_____K ',
      '  K___K  '],
    sur: [N, N, N, N, N, N, N, '.KKKKKKK.', '.KKKKKKK.', '..KKKKK..', N],
    fond: [N, N, N, N, '.JJ...JJ.', '.JJ...JJ.', N, N, N, N, N] },
];
