// Chapitre 62 « Geyser Limonade » (1221 à 1240) : le jet de dix heures.
// Depuis cent ans, le Vieux Ponctuel jaillit à dix heures pile : les visiteurs applaudissent et l'usine remplit ses bouteilles. Ce matin, dix heures sonnent… et rien.
// Fernande, la garde du parc, et Pschitt, un bébé bison très curieux, cherchent la panne : les parapluies ouverts pour rien, le chapeau de Fernande, le car des visiteurs (1221-1223),
// la source où l'on cuit les œufs (1224), le verre vide, la boue, les évents (1225-1227), les bottes à sécher (1228), l'usine et sa bouteille à l'envers (1229), le grand bassin (1230),
// la vanne, les guêpes, le siphon (1231-1233), une pause citron (1234), Papa bison dans son bain de boue, la clé à molette, l'échelle du conduit (1235-1237), le t-shirt souvenir (1238).
// Il n'y a pas de panne ! Le Vieux Ponctuel se retient : cent ans de limonade, et il n'ose pas faire son rot devant tout le monde (1239-1240).
// Une silhouette par étape : parapluie, chapeau de garde, car, coquetier, verre à deux pailles, marmite de boue, trois évents, botte, bouteille à l'envers, bassin arc-en-ciel,
// vanne à quatre rayons, guêpe, siphon, citron, tête de bison à deux cornes, clé à molette, échelle, t-shirt, deux joues gonflées, geyser en panache.
// Envers = la bouteille retournée (1229). Bulles = le gaz ; confiture = la limonade ; chocolat = la boue. Caisses : 1227, 1234 et 1238 seulement. Aucun géant.
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['flies', 'bubbles'],
  couleurs: { cadre: '#ffe3cf', ombre: '#7c2418', panneau: '#dd6b52', ciel: '#fffde3', ciel2: '#cdeee6', sol: '#ecd06a', contour: '#b0452e', carte: ['#ffe27a', '#e27a5c'] },
  // une bouteille de limonade : long goulot, verre turquoise, capsule orange, étiquette crème avec un quartier de citron
  embleme: '<path d="M38 14H62V34Q62 42 72 50 78 55 78 64V90Q78 97 71 97H29Q22 97 22 90V64Q22 55 28 50 38 42 38 34Z" fill="#25b7b0" INK/><path d="M34 3H66V18H34Z" fill="#ff8a1f" INK/><path d="M22 60H78V86H22Z" fill="#fff6d8" INK/><path d="M34 65H66Q64 82 50 82 36 82 34 65Z" fill="#ffd91f" INK/><path d="M44 26V38Q44 44 36 51" fill="none" stroke="#d4fffb" stroke-width="5" stroke-linecap="round"/>',
};
export default [
  // --- Dix heures, et rien ---
  { nom: 'Quarante parapluies pour rien', idee: 'Le parapluie est ouvert, mais rien ne tombe : les noix se cassent en deux coups de suite, les hérissons des bords quand ils ouvrent l\'œil.', couleurs: 5, coups: 19, buts: { hedgehogs: true, nuts: true },
    en: 'Forty Umbrellas for Nothing', conte: ['Dix heures pile ! Tout le monde s\'abrite… et le Vieux Ponctuel ne jaillit pas.', 'Ten o\'clock sharp! Everyone takes cover… and Old Punctual does not erupt.'],
    plan: [
      '    _    ',
      '  _____  ',
      ' _______ ',
      _, _,
      '_NNNNNNN_',
      'hH_____Hh',
      'HhH___HhH',
      '   ___   ',
      '   ___   ',
      ' _____   '] },

  { nom: 'Fernande perd son chapeau', idee: 'Les abeilles tournent sous le large bord et les bulles poussent d\'en bas : nettoie le ruban et dégage le visage pour que les bulles aient un chemin.', couleurs: 5, coups: 18, buts: { flies: true, bubbles: true, jelly: true },
    en: 'Fernande Loses Her Hat', conte: ['« Pas de panique ! » dit Fernande, la garde du parc. Pschitt, le bébé bison, panique.', '"Don\'t panic!" says Fernande, the park keeper. Pschitt, the baby bison, panics.'],
    plan: [
      '  __ __  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      '  _____  ',
      '  UUUUU  ',
      '  UUUUU  ',
      '  UUUUU  '],
    fond: [N, '..JJJJJ..', '.JJJJJJJ.', N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', N, N, N, N],
    sur: [N, N, N, N, 'bbbb.bbbb', 'bbbb.bbbb', N, N, N, N, N] },

  { nom: 'Priorité aux bisons', idee: 'Le petit train longe tout le car, puis revient : joue contre les rails, et casse au passage les œufs du pique-nique rangés dans les roues.', couleurs: 5, coups: 21, buts: { rails: true, eggs: true, jelly: true },
    en: 'Bison Have Right of Way', conte: ['Le car des visiteurs attend. Un bison traverse. Il a oublié pourquoi.', 'The tour bus is waiting. A bison is crossing. He has forgotten why.'],
    plan: [
      ' _______ ',
      _,
      '_  _ _  _',
      '_  _ _  _',
      _, _, _, _,
      'FFFF_FFFF',
      'FFFF_FFFF',
      ' FF   FF '],
    fond: [N, 'JJJJJJJJJ', 'J..J.J..J', 'J..J.J..J', N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ', '.JJ...JJ.'],
    rails: [[[0, 5], [8, 5], [8, 6], [2, 6]]] },

  { nom: 'Des œufs cuits par la source', idee: 'Deux poules couvent au-dessus de l\'eau chaude : fais-les pondre avant que les mèches ne brûlent, tout le bas du coquetier est à nettoyer.', couleurs: 5, coups: 23, meche: 14, poules: [[1, 4], [6, 4]], buts: { golden: 6, timers: true, jelly: true },
    en: 'Eggs Boiled by the Spring', conte: ['La source est chaude, pas en panne. Les poules confirment : trois minutes, à la coque.', 'The spring is hot, so it isn\'t broken. The hens agree: three minutes, soft-boiled.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      ' _______ ',
      '   ___   ',
      '  _____  ',
      ' _______ '],
    sur: [N, N, '.t.....t.', 't.......t', N, N, N, '.t.....t.', N, N, N],
    fond: [N, N, N, N, N, N, 'JJJJJJJJJ', '.JJJJJJJ.', '...jjj...', '..jjjjj..', '.jjjjjjj.'] },

  // --- La route des évents ---
  { nom: 'Deux pailles, un seul verre', idee: 'Les glaçons en fer ne craignent que les bonbons spéciaux : fabrique-les dans le large du verre, et fais couler la limonade des deux pailles.', couleurs: 5, coups: 24, buts: { tins: true, jam: 58 },
    en: 'Two Straws, One Glass', conte: ['Le verre est vide. Pschitt aspire quand même. Des deux côtés à la fois.', 'The glass is empty. Pschitt slurps anyway. From both straws at once.'],
    plan: [
      '__     __',
      '__     __',
      ' __   __ ',
      ' ___ ___ ',
      _, _, _,
      '_TT___TT_',
      ' TT___TT ',
      ' _______ ',
      '  _____  '],
    fond: ['cc.....cc', N, N, N, N, N, N, N, N, N, N] },

  { nom: 'La boue fait blop', idee: 'Les ballons sont pris dans la boue : ouvre une brèche, gonfle le premier, et son souffle fera sauter toute la croûte voisine.', couleurs: 5, coups: 21, buts: { balloons: true, choco: true, jelly: true },
    en: 'The Mud Goes Blop', conte: ['« Blop », dit la boue. « Blop », répond Pschitt. Ils ont parlé une heure.', '"Blop," says the mud. "Blop," answers Pschitt. They chatted for an hour.'],
    plan: [
      '  __ __  ',
      '  _____  ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _,
      'XXXX_XXXX',
      'XXOXXXOXX',
      'XXOXXXOXX',
      'XXXXXXXXX'],
    fond: [N, N, N, N, N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', 'JJJJJJJJJ'] },

  // 7. DIFFICILE
  { nom: 'Trois évents bouchés', idee: 'Deux coffres au pied des évents, un gros bouchon entre eux : ouvre d\'abord celui dont tu as les couleurs, ses cadeaux perceront le reste.', couleurs: 5, coups: 26, coffres: [[0, 6, [0, 2, 3]], [7, 6, [1, 2, 4]]], buts: { chests: true, crates: true, jelly: true },
    en: 'Three Plugged Vents', conte: ['Une chaussette, un sandwich, un trombone à coulisse : on trouve de tout, sauf la panne.', 'A sock, a sandwich, a trombone: they find everything except the fault.'],
    plan: [
      '   ___   ',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _, _, _,
      '__22222__',
      '__22222__',
      '__33333__'],
    fond: [N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', N, N, N, N, 'jj.....jj', 'jj.....jj', 'jj.....jj'] },

  // 8. REPOS
  { nom: 'Les orteils au chaud', idee: 'Une pause : du rose pour chasser la buée sur la botte, puis allume les lampions du talon jusqu\'à la pointe.', couleurs: 5, coups: 22, buts: { lamps: true, collect: { 4: 45 } },
    en: 'Warm Little Toes', conte: ['Fernande enlève ses bottes et trempe les pieds. L\'enquête peut attendre dix minutes.', 'Fernande takes off her boots and soaks her feet. The case can wait ten minutes.'],
    plan: [
      ' ______  ',
      ' ______  ',
      ' ______  ',
      ' _____   ',
      ' _____   ',
      ' ______  ',
      _, _,
      'L____LLL_',
      'LL__LLLL_',
      'LL  _____'],
    brume: { compte: [[1, 17]], zone: [N, N, N, N, N, '.111111..', '.1111111.', '.1111111.', N, N, N] } },

  // --- L'usine et le grand bassin ---
  { nom: 'L\'usine a la tête en bas', idee: 'Tout remonte vers le fond de la bouteille : les clés sont collées là-haut sous les prisons, et la grille s\'ouvre sur l\'étiquette.', couleurs: 5, coups: 24, envers: true, buts: { keys: true, jelly: true, cages: true },
    en: 'The Upside-Down Factory', conte: ['Sans jet, l\'usine ne remplit plus rien. Le chef essaie les bouteilles à l\'envers.', 'No geyser, no lemonade. The foreman tries filling the bottles upside down.'],
    plan: [
      ' K__K__K ',
      _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      _, _,
      ' _______ ',
      '   ___   ',
      '   ___   '],
    fond: [N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', N, N, N, N, N],
    sur: [N, 'KKKKKKKKK', 'kkkkkkkkk', N, N, N, N, N, N, N, N] },

  // 10. LE GRAND TABLEAU
  { nom: 'Le grand bassin arc-en-ciel', idee: 'Un arc de fioles rouges, un arc jaune, un arc vert, et les bulles au cœur du bassin : pars du milieu et ouvre un anneau après l\'autre.', couleurs: 5, coups: 23, buts: { vases: true, bubbles: true, cages: true },
    en: 'The Great Rainbow Pool', conte: ['Rouge, jaune, vert, et tout au fond, bleu. Pschitt goûte chaque couleur. Deux fois.', 'Red, yellow, green, and blue deep down. Pschitt tastes every color. Twice.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      'aa_____aa',
      'aac___caa',
      'aacdddcaa',
      'aacUUUcaa',
      ' aaUUUaa ',
      '  aaaaa  '],
    sur: [N, N, N, 'kkkk.kkkk', N, N, N, N, N, N, N] },

  { nom: 'Quatre bras sur la grande vanne', idee: 'Quatre fenêtres coupent la roue : les hérissons dorment en bas de la jante, les noix tiennent le moyeu, travaille un quartier à la fois.', couleurs: 5, coups: 30, buts: { nuts: true, hedgehogs: true, jelly: true },
    en: 'Four Arms on the Big Valve', conte: ['On tourne à gauche : rien. À droite : rien. Pschitt pousse avec la tête : aïe.', 'Turn it left: nothing. Turn it right: nothing. Pschitt pushes with his head: ouch.'],
    plan: [
      '  _____  ',
      ' _______ ',
      '__  _  __',
      '__  _  __',
      _,
      '___NNN___',
      '___NNN___',
      '__  _  __',
      '__  _  __',
      ' HhH_HhH ',
      '  _____  '],
    fond: [N, N, N, N, N, N, N, 'jj.....jj', 'jj.....jj', N, N] },

  { nom: 'Les guêpes veulent leur goûter', idee: 'Ses rayures sont deux tapis qui tournent en sens contraire : ils promènent les cerises et les abeilles, ouvre les prisons du ventre pour laisser passer les fruits.', couleurs: 5, coups: 20, cerises: 3, buts: { cherries: 3, flies: true, jelly: true },
    en: 'The Wasps Want Their Snack', conte: ['Plus de limonade, plus de goûter : les guêpes portent plainte. En trois exemplaires.', 'No lemonade, no snack: the wasps file a complaint. In triplicate.'],
    plan: [
      '  _   _  ',
      '  _____  ',
      '  _____  ',
      _, _, _, _,
      ' _______ ',
      ' _______ ',
      '  _____  ',
      '   ___   '],
    tapis: [[3, 1], [6, -1]],
    fond: [N, N, N, N, 'JJJJJJJJJ', 'JJJJJJJJJ', N, '.JJJJJJJ.', '.JJJJJJJ.', '..JJJJJ..', '...JJJ...'],
    sur: [N, N, N, N, '.bbb.bbb.', '.bbb.bbb.', N, '.KKKKKKK.', '.KKKKKKK.', N, N] },

  // 13. DIFFICILE
  { nom: 'Le siphon éternue', idee: 'La limonade part du bec, tout en haut : fais-la passer par le col étroit, gonfle les ballons et n\'oublie pas les deux pondeuses du ventre.', couleurs: 5, coups: 22, poules: [[0, 6], [7, 6]], buts: { golden: 12, balloons: true, jam: 64 },
    en: 'The Siphon Sneezes', conte: ['Le vieux siphon éternue deux gouttes et une plume. Une plume ? Qui habite là-dedans ?', 'The old siphon sneezes two drops and a feather. A feather? Who lives in there?'],
    plan: [
      '   ____  ',
      '______   ',
      '______   ',
      '_  ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      '__OOOOO__',
      ' _______ '],
    fond: [N, 'cc.......', 'cc.......', N, N, N, N, N, N, N, N] },

  // 14. REPOS
  { nom: 'Citron ou menthe ?', idee: 'Une pause bien fraîche : les pépins sont en fer, un bonbon spécial et ils sautent ; casse l\'écorce au passage.', couleurs: 5, coups: 20, buts: { tins: true, crates: true },
    en: 'Lemon or Mint?', conte: ['Pschitt a goûté les deux et n\'arrive pas à choisir. Il regoûte, par honnêteté.', 'Pschitt tried both and cannot choose. He tries them again, just to be fair.'],
    plan: [
      '    ___  ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _,
      '__TT_TT__',
      ' 2TT_TT2 ',
      '  22222  ',
      '   222   '] },

  // --- Sous le parc ---
  { nom: 'Papa bison ne veut plus sortir', idee: 'Papa bison trempe jusqu\'au cou : la boue le serre des deux côtés, creuse les bords avant qu\'elle ne recouvre sa laine qui change de couleur.', couleurs: 5, coups: 20, buts: { choco: true, jelly: true },
    en: 'Papa Bison Won\'t Get Out', conte: ['Il barbote là depuis mardi. « Le geyser ? Il a le hoquet, le pauvre. »', 'He has been soaking since Tuesday. "The geyser? Poor thing has the hiccups."'],
    plan: [
      '_       _',
      '__ ___ __',
      _, _, _,
      'XX_____XX',
      'XX_____XX',
      'XX_____XX',
      'XX_____XX',
      'XXXXXXXXX',
      ' XXXXXXX '],
    sur: [N, N, N, '...mmm...', '...mmm...', '...mmm...', N, N, N, N, N],
    fond: [N, N, N, N, N, 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJ.....JJ', 'JJJJJJJJJ', '.JJJJJJJ.'] },
  { nom: 'La clé à molette de Fernande', idee: 'Deux coffres coincés dans la mâchoire, trois trésors dans le manche : les coffres d\'abord, leurs cadeaux gratteront la mousse épaisse.', couleurs: 5, coups: 19, coffres: [[0, 2, [0, 2, 3]], [7, 2, [1, 3, 4]]], buts: { chests: true, treasures: true, jelly: true },
    en: 'Fernande\'s Big Wrench', conte: ['On descend sous le parc. Trois tuyaux, une montre perdue, et quelqu\'un qui soupire.', 'Down below the park. Three pipes, a lost watch, and someone sighing.'],
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _,
      '  _____  ',
      '  _____  ',
      ' _______ ',
      _,
      _],
    fond: [N, N, N, N, '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '..JJJJJ..', '.JJJJJJJ.', 'JJJJJJJJJ', 'JJJJJJJJJ'],
    tresors: [[2, 6, 5, 2], [0, 9, 3, 2], [6, 9, 3, 2]] },

  // 17. SUPER DIFFICILE
  { nom: 'Trente barreaux vers le fond', idee: 'La brume cache un palier d\'œufs, les lampions attendent sur le dernier barreau : garde un lampion facile pour la fin, ils partent tous ensemble.', couleurs: 5, coups: 26, buts: { lamps: true, eggs: true, jelly: true },
    en: 'Thirty Rungs to the Bottom', conte: ['L\'échelle descend, descend. En bas, un petit bruit : « mpf ». Puis plus rien.', 'The ladder goes down and down. At the bottom, a tiny noise: "mpf". Then silence.'],
    plan: [
      '__     __',
      _, _,
      '___   ___',
      '___   ___',
      _,
      'FFFFFFFFF',
      '___   ___',
      '___   ___',
      'LLL___LLL',
      'LLL___LLL'],
    fond: [N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', N, N, 'JJJ...JJJ', 'JJJ...JJJ', N, N],
    brume: { compte: [[3, 20]], zone: [N, N, N, N, N, '111111111', '111111111', N, N, N, N] } },

  // 18. REPOS
  { nom: 'Le t-shirt « J\'y étais »', idee: 'Une pause à la boutique : une clé dans chaque coin, et le dessin du t-shirt se découvre d\'un seul coup.', couleurs: 5, coups: 23, buts: { keys: true, crates: true },
    en: 'The "I Was There" T-Shirt', conte: ['Au dos : « J\'ai vu le Vieux Ponctuel ». Fernande ajoute au feutre : « presque ».', 'It says "I saw Old Punctual". Fernande grabs a marker and adds "almost".'],
    plan: [
      ' __   __ ',
      _, _, _,
      '__ ___ __',
      '  _____  ',
      '  GGGGG  ',
      '  GGGGG  ',
      '  _____  ',
      '  22222  ',
      '  K222K  '] },

  // --- Dans la gorge du geyser ---
  { nom: 'Il gonfle les deux joues', idee: 'Le miroir recopie chaque coup sur l\'autre joue : ouvre les fioles des deux côtés à la fois et laisse sortir les bulles.', couleurs: 5, coups: 22, miroir: true, buts: { vases: true, bubbles: true, jelly: true },
    en: 'He Puffs Out Both Cheeks', conte: ['Pas de panne ! Il se retient. « Si je m\'ouvre, ça va faire du bruit », souffle-t-il.', 'No fault at all! He is holding it in. "If I open up, it will be loud," he whispers.'],
    plan: [
      '   ___   ',
      ' _______ ',
      _, _, _,
      'aaa_ _eee',
      'aaa_ _eee',
      'aaa_ _eee',
      'aaa_ _eee',
      'UUU_ _UUU',
      ' UU   UU '],
    fond: [N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N] },

  // 20. GARDIEN
  { nom: 'Le Vieux Ponctuel se retient', idee: 'Le panache retombe des deux côtés, plein d\'abeilles ; tout en bas, le cône est verrouillé : fais descendre tes bonbons spéciaux par la gorge étroite.', couleurs: 5, coups: 25, buts: { boss: 18, cages: true, flies: true },
    en: 'Old Punctual Holds It In', conte: ['Cent ans de bulles… « BUUURP ! » Tout le parc applaudit. Il est dix heures et quart.', 'A hundred years of bubbles… "BUUURP!" The whole park claps. It is a quarter past ten.'],
    plan: [
      '  _____  ',
      _, _, _,
      '__ ___ __',
      '__ ___ __',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _],
    sur: [N, N, N, 'bb.....bb', 'bb.....bb', 'bb.....bb', N, N, '.kkkkkkk.', 'KKKKKKKKK', 'kkkkkkkkk'] },
];
