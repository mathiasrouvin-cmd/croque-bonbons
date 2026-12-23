// Chapitre 28 « Oasis Datte » (541 à 560) : l'enquête des bijoux volés.
// Cette nuit, tous les bijoux de Safia la marchande ont disparu. Zitoune, la petite gerboise détective, suit les empreintes (541), fouille le brasero,
// les palmiers, les voiles et la tente des fennecs (542-545), interroge la théière et le puits (546-547), goûte les dattes (548), visite la kasbah et le grand palmier (549-550),
// remarque un dromadaire trop chargé (551), boit un thé au plafond (552), traverse la tempête (553), souffle au hammam (554), renifle le souk (555), lit la main au henné (556).
// Le repaire est trouvé (557), on chante (558), une théière se sauve sur huit petites pattes (559). Le Grand Fennec (560) avoue : ils avaient tout emprunté pour l'astiquer, c'est l'anniversaire de Safia.
// Brume = sable ou vapeur ; confiture = sirop de dattes ; prisons = cordes, bracelets et nœuds ; géants = les théières (552, 554, 559, et nulle part ailleurs).
// Silhouettes : l'empreinte (1), le brasero (2), les palmiers (3), le voile drapé (4), la tente (5), la théière (6), le puits (7), le régime de dattes (8), la kasbah (9), le grand palmier (10),
// le dromadaire (11), les verres renversés (12), la tornade (13), le hammam (14), l'étal (15), la main (16), le terrier (17), le luth debout (18), le carrefour (19), la tête du Grand Fennec (20).
// Caisses : les pieds du brasero (2), les ballots de la tente (5), les murs de la kasbah (9), les débris de la tempête (13), le ventre du luth (18).
const N = '.........', _ = '_________'; // ligne vide d'un calque ; rangée pleine de bonbons
export const habillage = {
  vedettes: ['fogs', 'keys'],
  couleurs: { cadre: '#ffe3a1', ombre: '#9a5a10', panneau: '#f3b740', ciel: '#fffbe8', ciel2: '#ffeab8', sol: '#eeca7c', contour: '#a8681a', carte: ['#ffe08a', '#e5a52e'] },
  // une théière bleu nuit : anse, bec, ventre rond, bande crème et couvercle
  embleme: '<path d="M70 42C98 30 100 78 70 76" fill="none" stroke="#3a1024" stroke-width="16" stroke-linecap="round"/><path d="M70 42C98 30 100 78 70 76" fill="none" stroke="#ffd98a" stroke-width="7" stroke-linecap="round"/><path d="M26 72C10 66 14 44 3 34L17 28C28 36 26 48 34 52Z" fill="#3d46b8" INK/><path d="M50 30C74 30 82 50 82 64 82 80 72 92 50 92S18 80 18 64C18 50 26 30 50 30Z" fill="#3d46b8" INK/><path d="M19 56H81Q83 64 81 72H19Q17 64 19 56Z" fill="#fff0cf" INK/><path d="M30 34Q32 16 50 16T70 34Z" fill="#ffd98a" INK/><circle cx="50" cy="11" r="7" fill="#3d46b8" INK/>',
};
export default [
  // --- Le matin : on suit la piste ---
  { nom: 'Des empreintes dans le sable', idee: 'Une grande empreinte de patte : le sirop est enfermé dans le coussinet, les deux clés attendent au bout des griffes du bas.', couleurs: 5, coups: 22, buts: { keys: true, jam: 66 },
    en: 'Footprints in the Sand', conte: ['Les bijoux de Safia ont disparu ! Zitoune, gerboise détective, a déjà une piste. Collante.', 'Safia\'s jewels are gone! Zitoune, jerboa detective, already has a lead. A sticky one.'],
    plan: [
      '   ___   ',
      '__ ___ __',
      '__ ___ __',
      '__ ___ __',
      _, _,
      '__GGGGG__',
      '__GGGGG__',
      '__GGGGG__',
      '____ ____',
      'K__   __K'],
    fond: [N, N, N, N, N, N, '...ccc...', '..ccccc..', '..ccccc..', N, N] },

  { nom: 'Le brasero crépite', idee: 'Des pétards dansent à la place des flammes : éteins d\'abord ceux du bord, puis casse les pieds en bois du brasero.', couleurs: 5, coups: 24, meche: 11, buts: { timers: true, crates: true },
    en: 'The Crackling Brazier', conte: ['Le brasero est encore chaud. Et il fait « pan ». Un brasero ne fait jamais « pan ».', 'The brazier is still warm. And it goes "bang". A brazier never goes "bang".'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      ' _______ ',
      _, _, _,
      ' _______ ',
      ' 22___22 ',
      '222___222',
      '22     22'],
    sur: [N, N, N, '..ttttt..', '..ttttt..', N, N, N, N, N, N] },

  { nom: 'Les deux palmiers', idee: 'Du sable cache chaque couronne de palmes : lève-le pour frotter la mousse, et laisse glisser les fruits le long des troncs.', couleurs: 5, coups: 25, cerises: 5, buts: { cherries: 5, jelly: true },
    en: 'The Two Palm Trees', conte: ['Deux palmiers ont tout vu. Ils laissent tomber un indice. Aïe, sur la tête.', 'Two palm trees saw it all. They drop a clue. Ouch, right on the head.'],
    plan: [
      ' ___ ___ ',
      _, _, _, _,
      ' ___ ___ ',
      ' ___ ___ ',
      ' ___ ___ ',
      _, _, _],
    fond: [N, N, 'JJJJ.JJJJ', 'JJJJ.JJJJ', 'JJJJ.JJJJ', N, N, N, N, N, 'JJJJ.JJJJ'],
    brume: { compte: [[3, 14], [2, 14]], zone: [N, N, '1111.2222', '1111.2222', '1111.2222', N, N, N, N, N, N] } },

  { nom: 'Un voile, puis un autre', idee: 'Le grand voile change de couleur à chaque coup : sers-toi de ses plis pour lever les deux nappes de sable, une en haut, une en bas.', couleurs: 5, coups: 21, buts: { jelly: true, special: { r: 9 } },
    en: 'One Veil, Then Another', conte: ['Rose ? Non, bleu ! Le voile du suspect change de couleur. Deux oreilles dépassent.', 'Pink? No, blue! The suspect\'s veil keeps changing. Two ears are sticking out.'],
    plan: [
      _, _, _, _, _, _,
      '________ ',
      '_______  ',
      '______   ',
      '______   ',
      '_____    '],
    sur: [N, N, N, '..mmm....', '..mmmm...', '..mmmm...', N, N, N, N, N],
    fond: [N, '......JJJ', '......JJJ', '......JJJ', N, N, N, 'JJJJ.....', 'JJJJ.....', 'JJJJ.....', 'JJJJ.....'],
    brume: { compte: [[1, 18], [0, 24]], zone: [N, '......111', '......111', '......111', N, N, N, '2222.....', '2222.....', '2222.....', '2222.....'] } },

  { nom: 'La tente trop bien fermée', idee: 'Deux rangs de cordes ferment la toile et des ballots calent les piquets : ouvre un passage au milieu ou descends par un seul côté ?', couleurs: 5, coups: 26, buts: { cages: true, crates: true },
    en: 'The Tent Shut Tight', conte: ['« Personne ! » répond la tente. Zitoune note : une tente qui parle, c\'est louche.', '"Nobody here!" says the tent. Zitoune takes a note: talking tents are suspicious.'],
    plan: [
      '    _    ',
      '   ___   ',
      '  _____  ',
      ' _______ ',
      _, _, _, _,
      '____ ____',
      '222_ _222',
      '222_ _222'],
    sur: [N, N, N, N, N, N, 'KKKKKKKKK', 'kkkkkkkkk', N, N, N] },

  { nom: 'Le thé à la menthe', idee: 'Le ventre de la théière est rangé en deux : verres verts à gauche, verres roses à droite, et des abeilles gourmandes au-dessus.', couleurs: 5, coups: 19, buts: { vases: true, flies: true },
    en: 'Mint Tea', conte: ['La théière a des choses à dire. Mais d\'abord, trois sucres et quinze abeilles.', 'The teapot has something to say. But first, three sugars and fifteen bees.'],
    plan: [
      '   ___   ',
      '  _____  ',
      ' _______ ',
      '_ _______',
      '_ _____ _',
      '_______ _',
      '_______ _',
      '_ddd_bbb_',
      ' ddd_bbb ',
      ' ddd_bbb ',
      '  dd_bb  '],
    sur: [N, N, N, '..bbbbb..', '..bbbbb..', '..bbbbb..', N, N, N, N, N] },

  // 7. DIFFICILE
  { nom: 'Le puits qui gargouille', idee: 'La boue bouche le puits et gagne du terrain : perce-la au centre, les bulles du fond remonteront par la colonne ouverte.', couleurs: 5, coups: 19, buts: { choco: true, bubbles: true },
    en: 'The Gurgling Well', conte: ['Zitoune crie dans le puits : « Il y a quelqu\'un ? » Le puits répond : « Blop. »', 'Zitoune shouts into the well: "Anyone there?" The well answers: "Blop."'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _,
      '__ ___ __',
      '__ ___ __',
      'XXX___XXX',
      'XXXXXXXXX',
      'XXXXXXXXX',
      'XXUUUUUXX',
      'XXUUUUUXX'] },

  // 8. REPOS
  { nom: 'Le régime de dattes', idee: 'Une pause sucrée : la grappe est faite de ballons, chaque datte qui éclate souffle la mousse et gonfle ses voisines.', couleurs: 5, coups: 17, buts: { balloons: true, jelly: true },
    en: 'A Bunch of Dates', conte: ['Une détective doit manger. Une datte, deux dattes, neuf dattes. C\'est pour l\'enquête.', 'A detective must eat. One date, two dates, nine dates. It\'s for the case.'],
    plan: [
      _, _,
      '_ _____ _',
      '_ _____ _',
      ' _______ ',
      ' _______ ',
      ' _OOOOO_ ',
      ' __OOO__ ',
      '  __O__  ',
      '  _____  ',
      '   ___   '],
    fond: [N, N, N, N, '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '.JJJJJJJ.', '..JJJJJ..', '..JJJJJ..', '...JJJ...'] },

  { nom: 'La vieille kasbah', idee: 'La grande porte du milieu ne s\'ouvre qu\'avec les deux clés, scellées au pied des tours : une tour après l\'autre, ou les deux ensemble ?', couleurs: 5, coups: 26, buts: { keys: true, crates: true, jelly: true },
    en: 'The Old Kasbah', conte: ['Le gardien de la kasbah n\'a rien vu, rien entendu. Il ronflait très fort.', 'The kasbah guard saw nothing and heard nothing. He was snoring very loudly.'],
    plan: [
      '__     __',
      '__ ___ __',
      _, _, _, _, _,
      '33_GGG_33',
      '33_GGG_33',
      '33_GGG_33',
      'K3_GGG_3K'],
    fond: [N, N, N, N, N, N, N, '...JJJ...', '...JJJ...', '...JJJ...', '...JJJ...'] },

  // 10. GRAND TABLEAU
  { nom: 'Le grand palmier de l\'oasis', idee: 'Un tronc d\'œufs entre les palmes et la mare : le sirop part de la couronne, perce le tronc pour le faire couler jusqu\'à l\'eau.', couleurs: 5, coups: 21, buts: { jam: 70, eggs: true },
    en: 'The Great Palm of the Oasis', conte: ['Tout en haut, on voit l\'oasis entière. Et une queue en panache qui file, là-bas.', 'From the very top you see the whole oasis. And a bushy tail running off, over there.'],
    plan: [
      ' ___ ___ ',
      _, _, _,
      '__ ___ __',
      '__ FFF __',
      '_  FFF  _',
      '   FFF   ',
      ' __FFF__ ',
      '__FFFFF__',
      '__FFFFF__'],
    fond: [N, '...ccc...', N, N, N, N, N, N, N, N, N] },

  // --- L'après-midi : on interroge toute l'oasis ---
  { nom: 'Un dromadaire bien chargé', idee: 'Un trésor sous la bosse et deux dans les pattes : les deux files de sable apportent les bonbons, et les fruits doivent descendre jusqu\'aux sabots.', couleurs: 5, coups: 22, cerises: 4, buts: { treasures: true, cherries: 4 },
    en: 'A Well-Loaded Camel', conte: ['« Ma bosse ? Elle a toujours été carrée. » Le dromadaire ment très mal.', '"My hump? It has always been square." The camel is a terrible liar.'],
    plan: [
      '      ___',
      '  ___ ___',
      ' _____ __',
      _, _, _, _, _,
      '___   ___',
      '___   ___',
      '___   ___'],
    fond: [N, '..JJJ....', '.JJJJJ...', N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ'],
    sur: [N, N, N, N, N, N, N, N, N, 'KKK...KKK', N],
    tresors: [[2, 1, 3, 2], [0, 8, 3, 3], [6, 8, 3, 3]], tapis: [[4, 1], [7, -1]] },

  { nom: 'Le thé au plafond', idee: 'Tête en bas, tout remonte vers les deux verres : la théière marche en travers du chemin, pousse-la avant de frotter le fond des verres.', couleurs: 5, coups: 23, envers: true, buts: { giants: true, jelly: true },
    en: 'Tea on the Ceiling', conte: ['L\'acrobate sert le thé la tête en bas. Pas une goutte par terre. Tout au plafond.', 'The acrobat pours tea upside down. Not a drop on the floor. All on the ceiling.'],
    plan: [
      '___   ___',
      '___   ___',
      '___   ___',
      _, _, _, _, _,
      ' _______ ',
      '  _____  ',
      '  _____  '],
    fond: ['JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', 'JJJJJJJJJ', N, N, N, N, N, N, N],
    geants: [[3, 5, 3, 2, 8, 'marche']] },

  // 13. DIFFICILE
  { nom: 'La tempête de sable', idee: 'Le vent tourne à droite, à gauche, à droite : deux tourbillons cachent des caisses, lève d\'abord celui du haut ou elles pleuvront sur la mousse.', couleurs: 5, coups: 27, buts: { crates: true, jelly: true },
    en: 'The Sandstorm', conte: ['Le vent efface toutes les traces. Zitoune avance en reculant, pour l\'embrouiller.', 'The wind wipes out every trace. Zitoune walks backwards, just to confuse it.'],
    plan: [
      _, _, _,
      ' ___33333',
      ' ___33333',
      '________ ',
      '________ ',
      '  33_____',
      '  33_____',
      '_______  ',
      '_______  '],
    fond: [N, N, N, N, N, N, N, '..JJJJJ..', '..JJJJJ..', 'JJJJJJJ..', 'JJJJJJJ..'],
    brume: { compte: [[4, 14], [2, 14]], zone: [N, N, N, '....11111', '....11111', N, N, '..22222..', '..22222..', N, N] } },

  // 14. REPOS
  { nom: 'La vapeur du hammam', idee: 'Une pause bien chaude : cueille du rose pour lever la vapeur, puis occupe-toi de la grosse théière qui la fabrique.', couleurs: 5, coups: 22, buts: { giants: true, jelly: true },
    en: 'Steam at the Hammam', conte: ['On ne voit rien, mais on entend rire. Et tinter des bracelets. Tiens, tiens.', 'You can\'t see a thing, but you hear giggles. And jingling bracelets. Well, well.'],
    plan: [
      '_  ___  _',
      '_ _____ _',
      '_ _____ _',
      _, _, _, _, _, _, _,
      '___   ___'],
    fond: [N, N, N, N, '.jjjjjjj.', '.jjjjjjj.', '.jjjjjjj.', N, N, N, N],
    geants: [[3, 8, 3, 2, 7]],
    brume: { compte: [[1, 20]], zone: [N, N, N, N, '.1111111.', '.1111111.', '.1111111.', N, N, N, N] } },

  { nom: 'Les étals du souk', idee: 'Deux piles de parfums, rouges à gauche, bleus à droite : les tapis du souk les mélangent à chaque coup, ouvre-les tant qu\'elles sont rangées.', couleurs: 5, coups: 19, buts: { vases: true },
    en: 'The Market Stalls', conte: ['Zitoune renifle : jasmin, cannelle… poil de fennec ! Le marchand éternue. Suspect.', 'Zitoune sniffs: jasmine, cinnamon… fennec fur! The seller sneezes. Suspicious.'],
    plan: [
      ' _______ ',
      _, _,
      '__     __',
      '__     __',
      'aa_____ee',
      'aa_____ee',
      'aaa___eee',
      'aaa___eee',
      'aaa___eee',
      'aaa___eee'],
    tapis: [[6, 1], [9, -1]] },

  { nom: 'La main au henné', idee: 'Le henné monte du poignet : arrête-le vite, puis défais les bracelets noués sur la paume pendant que les abeilles chatouillent les doigts.', couleurs: 5, coups: 28, buts: { cages: true, choco: true, flies: true },
    en: 'The Henna Hand', conte: ['La dame au henné lit dans la main : « Je vois… de grandes oreilles. »', 'The henna lady reads the palm: "I see… very big ears."'],
    plan: [
      '  _ _ _  ',
      '  _ _ _  ',
      '_ _____ _',
      '_ _____ _',
      _, _, _,
      ' _______ ',
      '  XXXXX  ',
      '  XXXXX  ',
      ' XXXXXXX '],
    sur: [N, N, '..bbbbb..', '..bbbbb..', N, 'KKKKKKKKK', 'kkkkkkkkk', N, N, N, N] },

  // 17. SUPER DIFFICILE
  { nom: 'Le repaire des fennecs', idee: 'Deux chambres pleines de sirop, deux clés dans les coins et des bulles au fond : les mèches d\'abord, les clés ensuite, le sirop pour finir.', couleurs: 5, coups: 23, meche: 9, buts: { timers: true, keys: true, jam: 78, bubbles: true },
    en: 'The Fennecs\' Hideout', conte: ['Trouvé ! Sur la porte : « Ici, il n\'y a PAS de fennecs. » Signé : les fennecs.', 'Found it! The door reads: "There are NO fennecs here." Signed: the fennecs.'],
    plan: [
      '  _____  ',
      ' _______ ',
      _, _, _,
      '____ ____',
      '_GGG GGG_',
      '_GGG GGG_',
      '_GGG GGG_',
      '__UUUUU__',
      'K_UUUUU_K'],
    fond: [N, N, N, N, N, N, N, '..c...c..', N, N, N],
    sur: [N, N, '.ttt.ttt.', '.ttt.ttt.', N, N, N, N, N, N, N] },

  // 18. REPOS
  { nom: 'Le luth du musicien', idee: 'Une pause en musique : gonfle les notes autour de la rosace, leur souffle casse le ventre en bois du luth.', couleurs: 5, coups: 16, buts: { balloons: true, crates: true },
    en: 'The Musician\'s Lute', conte: ['Le musicien avoue tout, mais en chanson, et il y a quarante couplets.', 'The musician confesses everything, but in song, and there are forty verses.'],
    plan: [
      '  _____  ',
      '   ___   ',
      '   ___   ',
      ' _______ ',
      _, _,
      '_OO___OO_',
      '___OOO___',
      ' _22222_ ',
      ' 3333333 ',
      '  33333  ']  },

  // --- Le soir : la poursuite ---
  { nom: 'La théière prend la fuite', idee: 'La théière court d\'un bord à l\'autre entre des voiles changeants : coince-la, ou va chercher la mousse cachée dans les deux ruelles et derrière les cordes du bas.', couleurs: 5, coups: 22, buts: { giants: true, jelly: true },
    en: 'The Runaway Teapot', conte: ['Une théière à huit pattes se sauve en pouffant. Zitoune compte : ça fait deux fennecs.', 'An eight-legged teapot runs off giggling. Zitoune does the maths: two fennecs.'],
    plan: [
      '  _____  ',
      '  _____  ',
      _, _, _, _, _, _, _,
      '  _____  ',
      '  _____  '],
    sur: [N, N, '...mmm...', '...mmm...', N, N, N, N, N, '..kkkkk..', '..kkkkk..'],
    fond: [N, N, N, N, N, N, 'JJJ...JJJ', 'JJJ...JJJ', 'JJJ...JJJ', '..JJJJJ..', '..JJJJJ..'],
    geants: [[0, 4, 3, 2, 7, 'marche']],
    brume: { compte: [[3, 17], [0, 17]], zone: [N, N, N, N, N, N, '111...222', '111...222', '111...222', N, N] } },

  // 20. GARDIEN
  { nom: 'Le Grand Fennec', idee: 'Ses immenses oreilles cachent deux trésors, ses joues sont pleines de flacons et son museau d\'œufs : les œufs offrent les bonbons spéciaux qui le font rire.', couleurs: 5, coups: 23, buts: { boss: 24, treasures: true, vases: true },
    en: 'The Great Fennec', conte: ['« Volés ? Astiqués ! C\'est l\'anniversaire de Safia ! » Et ça brille, ça brille…', '"Stolen? Polished! It\'s Safia\'s birthday!" And oh, how they shine, how they shine…'],
    plan: [
      '__     __',
      '___   ___',
      '___   ___',
      '____ ____',
      _,
      '__ ___ __',
      _,
      'aa_____ee',
      ' aFFFFFe ',
      '  FFFFF  ',
      '   FFF   '],
    fond: ['JJ.....JJ', 'JJJ...JJJ', 'JJJ...JJJ', N, N, N, N, N, N, N, N],
    tresors: [[0, 1, 3, 2], [6, 1, 3, 2]] },
];
