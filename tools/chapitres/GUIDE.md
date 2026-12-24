# Dessiner un chapitre de Croque-Bonbons

Un chapitre = un lieu, deux blocs vedettes et 20 niveaux qui racontent quelque chose. La joueuse visée est une experte de Royal Match, mais elle voit moins bien : **le plateau doit se comprendre d'un coup d'œil, et être difficile par la réflexion, pas par le fouillis.**

## Fichier
`tools/chapitres/cNN.mjs` exporte par défaut un tableau de 20 niveaux (voir `exemple.mjs`). Du code JS (petites fonctions, constantes) est permis, mais les plans doivent rester écrits en clair, car c'est le dessin qui compte.

- `nom` : 2 à 5 mots en français. `idee` : une phrase, ce que la joueuse doit comprendre ou choisir dans CE niveau.
- `couleurs` : 5 en général ; 4 seulement si le plateau est très encombré (moins de 50 bonbons libres), sinon tout explose tout seul.
- `coups` : 14 à 36, le plus souvent 18 à 28.
- `buts` : 1 à 4 buts, 1 ou 2 le plus souvent. `{ collect: { 0: 40 }, special: { r: 4 }, jelly: true, crates: true, choco: true, eggs: true, cages: true, flies: true, vases: true, keys: true, giants: true, treasures: true, timers: true, jam: 50, cherries: 2, boss: 15 }`
  - collect : couleur (0 rouge, 1 rose, 2 jaune, 3 vert, 4 bleu) et nombre (80 au plus). special : r rayé, w explosif, f hélice, b boule magique.
- `conte` : `['français', 'english']`, UNE phrase affichée à la joueuse avant le niveau, 90 caractères au plus. C'est l'histoire qui avance, drôle ou tendre, au présent, avec le héros du chapitre ; pas une consigne. `en` : le nom du niveau en anglais.
- `plan` : 11 lignes de 9 caractères. Espace = trou ; `_` bonbon ; `1` `2` `3` caisse à 1, 2, 3 coups ; `X` chocolat (s'étend) ; `E` `F` œuf à 1, 2 coups ; `K` clé ; `G` case fermée par une porte ; `a` `b` `c` `d` `e` flacon rouge, rose, jaune, vert, bleu ; `O` ballon à gonfler 3 fois, `o` 2 fois (dès 301) ; `U` bulle (dès 401).
- `sur` (facultatif) : 11 x 9, ce qui est posé sur un bonbon. `.` rien ; `k` `K` prison à 1, 2 couches ; `b` abeille ; `m` caméléon ; `t` pétard (donner aussi `meche: 6 à 15`).
- `fond` (facultatif) : 11 x 9. `.` rien ; `j` `J` gelée à 1, 2 couches (dessinée en neige, puis en neige sous la glace) ; `c` confiture de départ.
- `coffres: [[x, y, [couleurs]]]` (2 x 2 cases, 1 à 3 cadenas, dès 501), `rails: [[[x, y], [x, y], …]]` (les coins du trajet ; le train part du premier et doit arriver au dernier, dès 601), `miroir: true` (dès 701). Buts : `balloons`, `bubbles`, `chests`, `rails` à `true` ; le miroir n'est pas un but.
- `geants: [[x, y, largeur, hauteur, coups 1-8, pouvoir]]` (pouvoir facultatif, dès 361 : `'marche'`, `'cadeau'` ou `'double'`), `tresors: [[x, y, largeur, hauteur]]` (entièrement sous la gelée), `tapis: [[ligne, 1 ou -1]]` (rangée entière de 9 cases sans trou), `cerises: n`, `envers: true` (tout tombe vers le haut). x de 0 à 8, y de 0 (haut) à 10.

## Habillage du chapitre
Le fichier exporte aussi `export const habillage = { vedettes: ['balloons', 'jam'], couleurs: { cadre, ombre, panneau, ciel, ciel2, sol, contour, carte: ['#…', '#…'] }, embleme: '…' }`.
- Les caisses et les géants du chapitre sont peints avec : `cadre` (clair), `ombre` (la même teinte, foncée), `panneau` (entre les deux), et l'emblème au centre. `ciel`, `ciel2` (très clairs) et `sol` font le fond d'écran, `contour` le bord du plateau, `carte` le dégradé du chapitre sur la carte.
- `embleme` : l'intérieur d'un SVG de 100 x 100, L'OBJET du chapitre (pas le lieu en général) : un dessin très simple, 2 à 5 formes pleines, vives, reconnaissable à 20 pixels de large, contour avec le mot INK (`<path d="…" fill="#ff7a1f" INK/>`), 1600 caractères au plus. path, circle, ellipse, rect, polygon, g seulement.
- Le tout doit se distinguer du chapitre d'avant et de celui d'après, et des cinq bonbons (cœur rouge, hexagone rose, étoile jaune, carré vert, goutte bleue) : pas de forme ni de couleur qu'on prendrait pour un bonbon.
- Regarde ton emblème en vrai avant de rendre : `node tools/chapitres/apercu.mjs NN fichier.png` puis ouvre l'image. Vérifie avec `node tools/gen-habits.mjs --essai NN`.

## Règles du jeu utiles
- Les bonbons tombent et traversent les trous, les géants et les portes fermées. Caisses, œufs, clés, flacons et chocolat sont des blocs : ils tombent aussi, ne s'échangent pas et se cassent par un alignement juste à côté ou un bonbon spécial. **Ils traversent eux aussi les trous, les géants et les portes : seul le bas de la colonne les retient** (le haut si `envers`). Un bloc avec un bonbon quelque part dessous descendra dès qu'on y joue (permis si c'est voulu). Les prisons tombent avec leur bonbon : un motif de prisons se déforme en jouant.
- **Ballon** : un bloc qui tombe ; chaque alignement voisin le gonfle, au dernier il éclate et souffle 5 x 5 cases (casse, use, gonfle les autres ballons : belles chaînes). **Bulle** : monte d'une case après chaque coup ; éclate par un alignement voisin ; un bloc ou une prison au-dessus l'arrête ; en haut elle s'échappe et repart d'en bas. **Coffre** : fixe ; chaque cadenas demande un alignement voisin de SA couleur (un bonbon spécial en ouvre un au hasard) ; ouvert, il offre 2 bonbons spéciaux et rend ses cases. **Train** : fixe ; avance d'une case par alignement collé à lui, de 2 si un bonbon spécial le touche ; les bonbons lui laissent la place. **Miroir** : l'alignement joué casse aussi les cases symétriques à droite ou à gauche (pas les réactions en chaîne) ; on atteint ainsi un côté où l'on ne peut pas jouer.
- Géant : 1 coup par alignement voisin, 2 par bonbon spécial. Une fois cassé, ses cases rejoignent le plateau. `marche` : un pas de côté après chaque coup, demi-tour contre un mur. `cadeau` : lance un bonbon spécial chaque fois qu'on le touche. `double` : cassé, il laisse deux petits géants de 2 coups.
- **Les géants doivent être rares : 3 niveaux sur 20 au plus dans un chapitre (0 si ce n'est pas une vedette), 5 à 8 coups, 1 ou 2 par niveau, et de préférence vivants.** Un gros bloc qu'on tape encore et encore ennuie : la joueuse nous l'a dit.
- Portes : toutes s'ouvrent quand la DERNIÈRE clé est cassée. Trésor : trouvé quand toute la gelée au-dessus a disparu.
- Flacon : seul un alignement de sa couleur le casse, ou un bonbon spécial. Abeille : saute sur un voisin à chaque coup. Confiture : un alignement qui en touche une case l'étale sur toutes les cases du coup. Tapis : la rangée avance d'une case après chaque coup. Caméléon : alterne entre deux couleurs. Chocolat : s'étend si on n'en casse pas pendant un coup.
- Un tapis emporte tout ce qui est posé dessus (caisses, œufs, prisons), pas la gelée ni la confiture. Une abeille ne saute pas sur une prison ni par-dessus un trou. Gelée, confiture et trésors sont permis sous une porte ; seule la gelée l'est sous un géant.
- Cerise : arrive en haut, doit sortir en bas de sa colonne.

## Ce qui fait un bon niveau
1. **Une seule idée forte** par niveau, visible dans la silhouette ou la disposition (une digue à percer, une île, deux chambres, un couloir…). Utilise le lieu du chapitre.
2. **Lisible** : grands blocs pleins, symétrie gauche-droite le plus souvent, 2 ou 3 sortes de choses différentes au plus (4 au niveau 17). Pas de confettis.
3. **Un vrai choix** : par où commencer, quoi garder pour plus tard, où poser le bonbon spécial.
4. Varier : silhouettes, buts, nombre de coups, position du danger. Jamais la même vedette principale ni la même silhouette deux niveaux de suite. Des caisses dans la moitié des niveaux environ, pas partout.

## Rythme des 20 niveaux (positions)
1 : présentation de la première vedette, seule, très facile. 2-3 : la seconde vedette, puis une variante. 5-6 : croisements. **7 et 13 : difficiles. 17 : super difficile. 20 : gardien** (`buts.boss` de 12 à 24, plus éventuellement un but de vedette). 8, 14, 18 : repos, simples et généreux. 10 : le grand tableau du chapitre, le plus beau. Les deux vedettes apparaissent dans environ 14 niveaux sur 20 ; le reste utilise les blocs déjà connus.

## Ce que les premiers chapitres ont appris
- Le robot est très fort et les plateaux ouverts explosent. Pour durcir, change le DESSIN plutôt que de retirer des coups : gelée double, caisses doubles ou en or, couloirs, moins de cases libres. **Vise 18 à 28 coups ; pas plus de 4 niveaux sous 18, aucun sous 15.**
- `E` se casse presque tout seul et offre des bonbons spéciaux : préfère `F`, avec un second but. Une collecte sous 50 est gratuite. Il faut 7 à 16 abeilles pour que ça compte. La confiture va vite : vise 80 à 90 % des cases. Les tapis facilitent le jeu.
- Beaucoup de gelée double ou de confiture sur un grand plateau ouvert fait trop de points (« TROP D'EXPLOSIONS ») : réduis la surface.
- Regarde les noms déjà pris (`grep -ho "nom: '[^']*'" tools/chapitres/c*.mjs`) : pas de nom en double, et pas le même tableau qu'un autre chapitre du même lieu (sieste dans un hamac, marée noire, vieux moulin, ruche, coffre-fort, Yéti… sont faits). Jeu familial : rien de macabre.

## Mesurer
`nice node tools/atelier.mjs <chapitre> [positions]` vérifie le dessin et fait jouer 72 parties à un robot. Il affiche la réussite obtenue, la réussite visée et le nombre de coups qu'il faudrait. Règle d'abord `coups`, puis le dessin. Le but est « ok » partout (2 petits écarts tolérés). **La difficulté doit suivre la courbe du jeu : lance à la fin l'atelier sur le chapitre entier, la ligne TENDANCE doit dire « ok ».** Si elle dit trop facile ou trop dur, corrige le dessin des niveaux les plus éloignés. Mesure par petits lots (2 à 5 niveaux), l'ordinateur est partagé.

## Consignes de travail (un agent = un chapitre)
- N'écris QUE `tools/chapitres/cNN.mjs` de ton chapitre. Brouillons et scripts : uniquement dans `data/brouillons/cNN/` (à créer), jamais ailleurs. Pas de git, pas d'installation, pas de sous-agent.
- Dix autres agents mesurent en même temps sur 4 cœurs : 2 à 5 niveaux à la fois, avec un délai de commande de 10 minutes ; le chapitre entier (ligne TENDANCE) seulement à la fin, une ou deux fois.
- Le générateur ajustera ensuite `coups` de 3 au plus, avec 200 parties : inutile de chasser le dernier point. Ce qui compte : des dessins forts, variés, lisibles, et une tendance « ok ».
- Les blocs d'avant 241 sont tous permis ; les nouveaux dès le niveau indiqué. À partir de 301 le niveau 1 du chapitre est une entrée en matière facile, pas une leçon. Ose des mélanges et des situations jamais vues dans les chapitres précédents (parcours-en deux ou trois avant de commencer).
- Leçons des chapitres 16 à 65 : un trésor ne se place pas sous un géant ; rien d'autre que la gelée sous un géant. « score max 0 » = le robot a gagné moins de 4 parties d'étoiles sur 18, ce n'est pas une panne. Des œufs, abeilles, flacons ou prisons à découvert, surtout sur un tapis, partent presque tout seuls : enferme-les (caisses 3, prisons doubles, géant). Des couloirs de 2 cases avec prisons ou pétards sont presque ingagnables. Évite les niveaux dont le score max dépasse 260000.
- Personnages et fils déjà pris : `head -5 tools/chapitres/c*.mjs` les montre. Invente un héros au prénom neuf et une intrigue neuve (déjà vus : quelqu'un a volé, caché ou bloqué quelque chose et le gardien était juste timide, seul ou grognon). Les courses et concours sont faits quatre fois (66, 68, 72, 74, 76) : plus aucun. Ose d'autres formes d'histoire : construction, recette, voyage, match, lettre, concours, métamorphose, journée ordinaire qui dérape.
- Rapport final en 8 lignes au plus : le fil du chapitre, 2 niveaux préférés, la ligne TENDANCE, les écarts restants, les bizarreries du moteur s'il y en a.
