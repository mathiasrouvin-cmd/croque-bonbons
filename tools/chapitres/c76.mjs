// Chapitre 76 « Combe Rhubarbe » (1501 à 1520) : la citrouille qui grossit quand on lui dit qu'elle est belle.
// Firmin, petit jardinier de la combe, trébuche avec son pot de confiture de rhubarbe… en plein sur une graine de citrouille (1501). Elle adore ça.
// Il l'appelle Paulette, et elle ne s'arrête plus : première pousse (1503), clôture bousculée (1504), cloche en verre trop petite (1506), serre trop basse (1507).
// Autour d'elle le potager continue : wagonnet, compost, poule, hérissons, maïs. On tente les rondins (1510), le tracteur (1515), un bon bain (1516). Rien à faire !
// Paulette avale la cabane (1517) et Firmin comprend enfin : elle enfle à chaque compliment, et tout le monde lui en fait. Elle ne passera jamais le portail,
// alors c'est la fête du village qui vient à elle (1518, 1519), avec la grande balance (1520). « Tu peux t'arrêter, tu sais. » « Demain », dit Paulette.
// Silhouettes = images : pot couché, clôture à piquets, pousse à deux feuilles, citrouille contre sa palissade, terrasses en escalier, cloche en verre, serre à quatre carreaux,
// pied de rhubarbe, compost à grande bouche, Paulette sur ses rondins, croisée des allées, râteau, rangs de maïs, averse en biais, tracteur, baignoire, cabane, cocarde, chapiteau, balance.
// Caisses : le bouchon du pot (1501), la palissade (1504), les dents du compost (1509), le talus du maïs (1513), le rebord de la baignoire (1516), les coins de la cabane (1517). Aucun géant : Paulette est dans les silhouettes.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['balloons', 'nuts'],
  couleurs: { cadre: '#eef7c9', ombre: '#4a6414', panneau: '#a9c957', ciel: '#fff3ee', ciel2: '#f7d3d3', sol: '#cf9a80', contour: '#a33a58', carte: ['#ffd0cf', '#c2566f'] },
  // Paulette : trois grosses côtes orange, une queue verte tordue, une feuille
  embleme: '<path d="M46 32Q48 18 36 10L48 4Q62 12 58 32Z" fill="#4f8f1f" INK/><path d="M58 26Q66 6 92 12 88 32 58 28Z" fill="#7ccb35" INK/><ellipse cx="26" cy="61" rx="22" ry="29" fill="#f0701a" INK/><ellipse cx="74" cy="61" rx="22" ry="29" fill="#f0701a" INK/><ellipse cx="50" cy="62" rx="21" ry="33" fill="#ff9430" INK/><path d="M41 44Q36 58 40 74" fill="none" stroke="#ffd08a" stroke-width="6" stroke-linecap="round"/>',
};
export default [
  // --- Une graine et un faux pas ---
  { nom: 'Firmin renverse le pot', idee: 'Le pot est couché et son bouchon coincé dans le goulot : gonfle les gros morceaux de rhubarbe, leur souffle fera sauter le bois.', couleurs: 5, coups: 21, buts: { balloons: true, crates: true, jelly: true },
    en: 'Firmin Spills the Jar', conte: ['Firmin trébuche. Son pot de confiture tombe pile sur une graine de citrouille.', 'Firmin trips. His jar of jam lands right on top of a pumpkin seed.'],
    plan: [
      '______   ',
      '_______  ',
      '_______  ',
      '_______33',
      '_OO_OO_33',
      '_OO_OO_33',
      '_______33',
      '_______33',
      '_______  ',
      '_______  ',
      '______   '],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJ..', 'JJJJJJJ..', 'JJJJJJ...'] },

  { nom: 'Le portillon à cinq piquets', idee: 'Les gonds sont en fer et des pétards brûlent au milieu : garde tes bonbons spéciaux pour les gonds, et n\'oublie pas la rosée au pied des piquets.', couleurs: 5, coups: 25, meche: 12, buts: { tins: true, timers: true, jelly: true },
    en: 'The Five-Picket Gate', conte: ['Les pétards à corneilles sont allumés. Les corneilles, elles, sont venues regarder.', 'The crow scarers are lit. The crows, meanwhile, have come to watch.'],
    plan: [
      '_ _ _ _ _',
      '_ _ _ _ _',
      _, _, _, _,
      'II_____II',
      'II_____II',
      _,
      '_ _ _ _ _',
      '_ _ _ _ _'],
    sur: [N, N, N, N, '...ttt...', '...ttt...', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, 'j.j.j.j.j', 'J.J.J.J.J'] },

  { nom: 'Bonjour, petite pousse', idee: 'Les bulles d\'eau montent par la tige et les noix serrent les racines : ouvre une noix et finis-la tout de suite, puis laisse passer l\'eau.', couleurs: 5, coups: 23, buts: { nuts: true, bubbles: true },
    en: 'Hello, Little Sprout', conte: ['Deux feuilles, une tige et un tout petit rot à la rhubarbe. Bienvenue, Paulette !', 'Two leaves, one stem and a tiny rhubarb burp. Welcome, Paulette!'],
    plan: [
      '___   ___',
      '____ ____',
      _, _,
      ' _______ ',
      '   ___   ',
      '   ___   ',
      'NNN___NNN',
      'NN_____NN',
      '___UUU___',
      'UUUUUUUUU'] },

  { nom: 'Paulette pousse la clôture', idee: 'La palissade ne touche la citrouille que par le bas : défais ses vrilles de ce côté, et le bois descendra jusqu\'à toi.', couleurs: 5, coups: 24, buts: { crates: true, cages: true },
    en: 'Paulette Pushes the Fence', conte: ['« Qu\'elle est belle ! » dit le facteur. Crac, fait la clôture.', '"What a beauty!" says the postman. "Crack!" says the fence.'],
    plan: [
      '   __    ',
      '  ____   ',
      ' ______  ',
      '_______ 2',
      '_______ 2',
      '_______ 2',
      '_______22',
      '_______22',
      '_______22',
      '_______22',
      ' ______22'],
    sur: [N, N, N, N, N, N, N, 'KK...KK..', 'KK...KK..', 'KK...KK..', '.KKKKKK..'] },

  { nom: 'Le wagonnet des terrasses', idee: 'Le wagonnet descend les trois marches et les cerises aussi : joue contre les rails, et gratte la mousse du bas en faisant tomber les fruits.', couleurs: 5, coups: 22, cerises: 6, rails: [[[1, 2], [1, 5], [4, 5], [4, 7], [7, 7], [7, 9]]], buts: { rails: true, cherries: 6, jelly: true },
    en: 'The Terrace Wagon', conte: ['Le wagonnet livre du fumier et rapporte des cerises. On l\'a bien lavé. Presque.', 'The wagon delivers manure and brings back cherries. It was washed. Mostly.'],
    plan: [
      '___      ',
      '___      ',
      '___      ',
      '______   ',
      '______   ',
      '______   ',
      _, _, _, _, _],
    fond: [N, N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  { nom: 'De la buée sous la cloche', idee: 'La buée cache la mousse, un coffre monte la garde de chaque côté : ouvre-les pour gagner de quoi nettoyer d\'un coup ce qu\'il y a dessous.', couleurs: 5, coups: 21, coffres: [[0, 7, [0, 2, 3]], [7, 7, [0, 1, 4]]], buts: { chests: true, jelly: true },
    en: 'Steam Under the Glass Bell', conte: ['Sous sa cloche en verre, Paulette a chaud. Elle souffle, et on ne voit plus rien.', 'Under her glass bell, Paulette is hot. She puffs, and nobody can see a thing.'],
    plan: [
      '   ___   ',
      '    _    ',
      '  _____  ',
      ' _______ ',
      _, _, _, _, _, _, _],
    fond: [N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..'],
    brume: { compte: [[2, 22]], zone: [N, N, N, N, N, N, '..11111..', '..11111..', '..11111..', '..11111..', '..11111..'] } },

  // 7. DIFFICILE
  { nom: 'La serre à quatre carreaux', idee: 'Les carreaux restent fermés tant que les deux clés sont prises dans les vrilles : étale déjà la confiture dans les montants, puis entre partout à la fois.', couleurs: 5, coups: 23, buts: { keys: true, jam: 79 },
    en: 'The Four-Pane Greenhouse', conte: ['On la met dans la serre. Le soir, on se demande qui a mis la serre sur Paulette.', 'They put her in the greenhouse. By evening, it is more of a greenhouse hat.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _,
      '_GGG_GGG_',
      '_GGG_GGG_',
      _,
      '_GGG_GGG_',
      '_GGG_GGG_',
      _,
      _,
      'K_______K'],
    sur: [N, N, N, N, N, N, N, N, 'KKK...KKK', 'KKKKKKKKK', '.KKKKKKK.'],
    fond: ['...ccc...', N, N, N, N, N, N, N, N, N, N] },

  // 8. REPOS
  { nom: 'À l\'ombre d\'une rhubarbe', idee: 'Une pause sous la grande feuille : allume les lampions quand tu veux, et garde tes alignements roses pour les tiges.', couleurs: 5, coups: 20, buts: { lamps: true, vases: true },
    en: 'In the Shade of a Rhubarb', conte: ['Sieste sous la rhubarbe. Paulette a promis de ne pas grossir pendant ce temps.', 'A nap under the rhubarb. Paulette promised not to grow in the meantime.'],
    plan: [
      '  __ ___ ',
      ' _______ ',
      _,
      '_LLL_LLL_',
      _,
      '_LLL_LLL_',
      _,
      ' _______ ',
      ' bb___bb ',
      ' bb_b_bb ',
      ' bb bbb  '] },

  // --- Le potager a de la suite dans les idées ---
  { nom: 'Le compost a bon appétit', idee: 'Il ouvre une grande bouche de cacao aux dents de bois : grignote sa langue à chaque coup, sinon c\'est lui qui mange le plateau.', couleurs: 5, coups: 23, buts: { choco: true, crates: true },
    en: 'The Compost Is Hungry', conte: ['Le compost a mangé les épluchures, le seau et un gant. Il réclame l\'autre gant.', 'The compost ate the peelings, the bucket and a glove. It wants the other glove.'],
    plan: [
      ' _______ ',
      _,
      '__  _  __',
      '__  _  __',
      _,
      _,
      '_33___33_',
      '_XXXXXXX_',
      '_XXXXXXX_',
      '_XXXXXXX_',
      ' _33333_ '] },

  // 10. LE GRAND TABLEAU
  { nom: 'Ho hisse, sur les rondins', idee: 'Paulette ne bouge pas, seuls les rondins filent sous elle : défais ses vrilles côte par côte, et attrape les abeilles avant qu\'elles ne s\'éparpillent.', couleurs: 5, coups: 23, tapis: [[10, 1]], buts: { flies: true, jelly: true },
    en: 'Heave-Ho on the Logs', conte: ['Tout le village pousse. Les rondins avancent, Paulette aussi, mais de l\'autre côté.', 'The whole village pushes. The logs move, and so does Paulette: the other way.'],
    plan: [
      '    ___  ',
      '    __   ',
      ' _______ ',
      _, _, _, _,
      _,
      ' _______ ',
      '  _____  ',
      _],
    sur: [N, N, '..bb.bb..', '.bbb.bbb.', '.bbb.bbb.', N, 'KK.KKK.KK', 'KK.KKK.KK', '.K.KKK.K.', N, N],
    fond: [N, N, N, N, 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', 'JJ.JJJ.JJ', '.J.JJJ.J.', N, N] },

  { nom: 'Une poule au carrefour', idee: 'La poule couve là où les quatre allées se croisent : gonfle les gros paquets de ballons au bout des allées, leur souffle la fait pondre et casse les œufs.', couleurs: 5, coups: 22, poules: [[4, 5]], buts: { golden: 15, balloons: true },
    en: 'A Hen at the Crossroads', conte: ['La poule refuse la priorité à droite. Elle a la priorité partout, dit-elle.', 'The hen does not give way to the right. She has right of way everywhere, she says.'],
    plan: [
      '  _____  ',
      '  _____  ',
      '  _____  ',
      _, _, _,
      'OO_____OO',
      'OO_____OO',
      '  _____  ',
      '  _____  ',
      '  OOOOO  '] },

  { nom: 'Qui pique sous le râteau ?', idee: 'Les hérissons dorment entre les dents du râteau : guette ceux qui ouvrent l\'œil, et ramasse la mousse épaisse pendant qu\'ils ronflent.', couleurs: 5, coups: 24, buts: { hedgehogs: true, jelly: true },
    en: 'Who\'s Prickly Under the Rake?', conte: ['Firmin ratisse les feuilles. Les feuilles éternuent et réclament la couverture.', 'Firmin rakes the leaves. The leaves sneeze and ask for their blanket back.'],
    plan: [
      '   ___   ',
      '   ___   ',
      '   ___   ',
      _, _, _, _, _,
      '__ ___ __',
      'Hh HhH hH',
      'hH hHh Hh'],
    fond: [N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N, N] },

  // 13. DIFFICILE
  { nom: 'Perdus dans le maïs', idee: 'Trois rangs serrés, et les grains tout au fond derrière un talus : choisis un rang et descends-le jusqu\'au bout, un seul coup ne sert pas aux trois.', couleurs: 5, coups: 22, buts: { eggs: true, crates: true },
    en: 'Lost in the Corn', conte: ['« On a déjà vu cet épi. » « Non, celui-là a une moustache. »', '"We have seen this cob before." "No, this one has a moustache."'],
    plan: [
      ' _______ ',
      _,
      _,
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      '333333333',
      'FFFFFFFFF',
      'FFFFFFFFF',
      ' FFFFFFF '] },

  // 14. REPOS
  { nom: 'Averse en biais', idee: 'Une pause sous la pluie : le vent a couché les noix en biais, ouvre-les puis casse-les aussitôt, et fais briller la flaque.', couleurs: 5, coups: 20, buts: { nuts: true, jelly: true },
    en: 'Slanting Shower', conte: ['Il pleut de travers. Firmin penche la tête, et tout redevient droit.', 'It is raining sideways. Firmin tilts his head, and everything is straight again.'],
    plan: [
      ' ____    ',
      '_______  ',
      _, _, _,
      '_________',
      ' _NN_NN  ',
      '  _NN_NN ',
      '   ______',
      '   ______',
      '   ______'],
    fond: [N, N, N, N, N, N, N, N, '...JJJJJJ', '...JJJJJJ', '...JJJJJJ'] },

  // --- Et ça grossit encore ---
  { nom: 'Le tracteur tire la langue', idee: 'Les roues sont en fer et la corde s\'est prise dedans : libère d\'abord une seule roue, puis garde tes bonbons spéciaux pour elle.', couleurs: 5, coups: 24, buts: { tins: true, cages: true },
    en: 'The Tractor Is Out of Puff', conte: ['Le tracteur tire, la corde tire, Paulette bâille. Le tracteur est rentré à pied.', 'The tractor pulls, the rope pulls, Paulette yawns. The tractor walked home.'],
    plan: [
      '_____    ',
      '_____  _ ',
      '_____  _ ',
      _, _, _, _,
      '_________',
      '_TT_ _TT_',
      '_TT_ _TT_',
      ' __   __ '],
    sur: [N, N, N, N, N, N, N, 'KKKK.KKKK', 'K..K.K..K', 'K..K.K..K', '.KK...KK.'] },

  { nom: 'Un bain pour la demoiselle', idee: 'Les bulles sont coincées sous le rebord de bois : ouvre un côté de la baignoire, elles fileront toutes par là.', couleurs: 5, coups: 22, buts: { bubbles: true, crates: true },
    en: 'A Bath for the Lady', conte: ['« Quelle peau superbe ! » dit la laitière. L\'eau déborde. La baignoire aussi.', '"What gorgeous skin!" says the milkmaid. The water overflows. So does the tub.'],
    plan: [
      '  ___    ',
      ' ______  ',
      ' _______ ',
      _,
      _,
      '333___333',
      '333___333',
      'UUU___UUU',
      ' UUUUUUU ',
      ' _______ ',
      ' __   __ '] },

  // 17. SUPER DIFFICILE
  { nom: 'Paulette a avalé la cabane', idee: 'Ce que tu joues à gauche se joue aussi à droite : un seul côté suffit pour les coffres et les clés, et la confiture attend derrière la porte.', couleurs: 5, coups: 21, miroir: true, coffres: [[0, 6, [0, 2, 3]], [7, 6, [1, 2, 4]]], buts: { chests: true, keys: true, jam: 74 },
    en: 'Paulette Swallowed the Shed', conte: ['Plus de cabane. Paulette a l\'air innocent, avec un râteau au coin de la bouche.', 'The shed is gone. Paulette looks innocent, with a rake in the corner of her mouth.'],
    plan: [
      '    _  _ ',
      '   ___ _ ',
      '  ______ ',
      _, _, _,
      '__GGGGG__',
      '__GGGGG__',
      '33GGGGG33',
      '33GGGGG33',
      'K3GGGGG3K'],
    sur: [N, N, N, N, '..KKKKK..', '..KKKKK..', N, N, N, N, N],
    fond: [N, N, N, N, N, N, N, N, N, N, '...ccc...'] },

  // --- La fête vient à elle ---
  // 18. REPOS
  { nom: 'Une cocarde, mais laquelle ?', idee: 'Une pause : les rubans hésitent entre deux couleurs, choisis le bleu pour lever le voile qui cache le cœur de la cocarde.', couleurs: 5, coups: 22, buts: { jelly: true, collect: { 4: 55 } },
    en: 'A Rosette, but Which One?', conte: ['Firmin a compris : chaque compliment la fait gonfler. Alors, chut, on applaudit tout bas.', 'Firmin has got it: every compliment makes her swell. So hush, clap quietly.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '  _____  ',
      ' ___ ___ ',
      '___   ___',
      '___   ___'],
    sur: [N, N, N, N, N, N, N, N, '.mmm.mmm.', 'mmm...mmm', 'mmm...mmm'],
    fond: [N, '...JJJ...', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '...JJJ...', N, N, N, N, N],
    brume: { compte: [[4, 20]], zone: [N, '...111...', '..11111..', '..11111..', '..11111..', '...111...', N, N, N, N, N] } },

  { nom: 'La fête déménage au potager', idee: 'Deux mâts, une guirlande et trois buvettes : sers chaque sirop avec sa couleur, le dernier lampion sera le plus difficile à atteindre.', couleurs: 5, coups: 20, buts: { lamps: true, vases: true },
    en: 'The Fête Moves to the Garden', conte: ['Elle ne passe plus le portail ? Alors on démonte la fête, et on la remonte ici.', 'She no longer fits through the gate? Then pack up the fête and bring it here.'],
    plan: [
      ' _     _ ',
      '___   ___',
      _,
      _,
      _,
      _,
      'L_LL_LL_L',
      'aaa___ccc',
      'aaabbbccc',
      'aaabbbccc',
      'aaa b ccc'] },

  // 20. GARDIEN
  { nom: 'Paulette sur la balance', idee: 'L\'aiguille est coincée dans le cacao et deux médailles dorment sous la mousse : dégage le socle, et garde tes plus beaux bonbons spéciaux pour elle.', couleurs: 5, coups: 22, tresors: [[1, 3, 3, 2], [5, 3, 3, 2]], buts: { boss: 24, treasures: true, choco: true },
    en: 'Paulette on the Scales', conte: ['« Tu peux t\'arrêter, je t\'aime comme ça. » Paulette rougit. « Demain », dit-elle.', '"You can stop now, I love you as you are." Paulette blushes. "Tomorrow," she says.'],
    plan: [
      '    __   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      '   ___   ',
      '  _____  ',
      'XXX___XXX',
      'XXXX_XXXX'],
    fond: [N, N, N, '.JJJ.JJJ.', '.JJJ.JJJ.', N, N, N, N, 'jjj...jjj', 'jjjj.jjjj'] },
];
