# Dessiner un chapitre de Croque-Bonbons

Un chapitre = un lieu, deux blocs vedettes et 20 niveaux qui racontent quelque chose. La joueuse visée est une experte de Royal Match, mais elle voit moins bien : **le plateau doit se comprendre d'un coup d'œil, et être difficile par la réflexion, pas par le fouillis.**

## Fichier
`tools/chapitres/cNN.mjs` exporte par défaut un tableau de 20 niveaux (voir `exemple.mjs`). Du code JS (petites fonctions, constantes) est permis, mais les plans doivent rester écrits en clair, car c'est le dessin qui compte.

- `nom` : 2 à 5 mots en français. `idee` : une phrase, ce que la joueuse doit comprendre ou choisir dans CE niveau.
- `couleurs` : 5 en général ; 4 seulement si le plateau est très encombré (moins de 50 bonbons libres), sinon tout explose tout seul.
- `coups` : 14 à 36, le plus souvent 18 à 28.
- `buts` : 1 à 4 buts, 1 ou 2 le plus souvent. `{ collect: { 0: 40 }, special: { r: 4 }, jelly: true, crates: true, choco: true, eggs: true, cages: true, flies: true, vases: true, keys: true, giants: true, treasures: true, timers: true, jam: 50, cherries: 2, boss: 15 }`
  - collect : couleur (0 rouge, 1 rose, 2 jaune, 3 vert, 4 bleu) et nombre (80 au plus). special : r rayé, w explosif, f hélice, b boule magique.
- `plan` : 11 lignes de 9 caractères. Espace = trou ; `_` bonbon ; `1` `2` `3` caisse à 1, 2, 3 coups ; `X` chocolat (s'étend) ; `E` `F` œuf à 1, 2 coups ; `K` clé ; `G` case fermée par une porte ; `a` `b` `c` `d` `e` flacon rouge, rose, jaune, vert, bleu.
- `sur` (facultatif) : 11 x 9, ce qui est posé sur un bonbon. `.` rien ; `k` `K` prison à 1, 2 couches ; `b` abeille ; `m` caméléon ; `t` pétard (donner aussi `meche: 6 à 15`).
- `fond` (facultatif) : 11 x 9. `.` rien ; `j` `J` gelée à 1, 2 couches ; `c` confiture de départ.
- `geants: [[x, y, largeur, hauteur, coups 1-15]]`, `tresors: [[x, y, largeur, hauteur]]` (entièrement sous la gelée), `tapis: [[ligne, 1 ou -1]]` (rangée entière de 9 cases sans trou), `cerises: n`, `envers: true` (tout tombe vers le haut). x de 0 à 8, y de 0 (haut) à 10.

## Règles du jeu utiles
- Les bonbons tombent et traversent les trous, les géants et les portes fermées. Caisses, œufs, clés, flacons et chocolat sont des blocs : ils tombent aussi, ne s'échangent pas et se cassent par un alignement juste à côté ou un bonbon spécial. **Ils traversent eux aussi les trous, les géants et les portes : seul le bas de la colonne les retient** (le haut si `envers`). Un bloc avec un bonbon quelque part dessous descendra dès qu'on y joue (permis si c'est voulu). Les prisons tombent avec leur bonbon : un motif de prisons se déforme en jouant.
- Géant : fixe ; 1 coup par alignement voisin, 2 par bonbon spécial. Une fois cassé, ses cases rejoignent le plateau.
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
- Le robot est très fort et les plateaux ouverts explosent. Pour durcir, change le DESSIN plutôt que de retirer des coups : gelée double, caisses doubles ou en or, couloirs, moins de cases libres, géants à 10-15 coups. **Vise 18 à 28 coups ; pas plus de 4 niveaux sous 18, aucun sous 15.**
- `E` se casse presque tout seul et offre des bonbons spéciaux : préfère `F`, avec un second but. Une collecte sous 50 est gratuite. Il faut 7 à 16 abeilles pour que ça compte. La confiture va vite : vise 80 à 90 % des cases. Les tapis facilitent le jeu.
- Beaucoup de gelée double ou de confiture sur un grand plateau ouvert fait trop de points (« TROP D'EXPLOSIONS ») : réduis la surface.
- Regarde les noms déjà pris (`grep -ho "nom: '[^']*'" tools/chapitres/c*.mjs`) : pas de nom en double, et pas le même tableau qu'un autre chapitre du même lieu (sieste dans un hamac, marée noire, vieux moulin, ruche, coffre-fort, Yéti… sont faits). Jeu familial : rien de macabre.

## Mesurer
`nice node tools/atelier.mjs <chapitre> [positions]` vérifie le dessin et fait jouer 72 parties à un robot. Il affiche la réussite obtenue, la réussite visée et le nombre de coups qu'il faudrait. Règle d'abord `coups`, puis le dessin. Le but est « ok » partout (2 petits écarts tolérés). **La difficulté doit suivre la courbe du jeu : lance à la fin l'atelier sur le chapitre entier, la ligne TENDANCE doit dire « ok ».** Si elle dit trop facile ou trop dur, corrige le dessin des niveaux les plus éloignés. Mesure par petits lots (2 à 5 niveaux), l'ordinateur est partagé.

## Consignes de travail (un agent = un chapitre)
- N'écris QUE `tools/chapitres/cNN.mjs` de ton chapitre. Brouillons et scripts : uniquement dans `data/brouillons/cNN/` (à créer), jamais ailleurs. Pas de git, pas d'installation, pas de sous-agent.
- Dix autres agents mesurent en même temps sur 4 cœurs : 2 à 5 niveaux à la fois, avec un délai de commande de 10 minutes ; le chapitre entier (ligne TENDANCE) seulement à la fin, une ou deux fois.
- Le générateur ajustera ensuite `coups` de 3 au plus, avec 200 parties : inutile de chasser le dernier point. Ce qui compte : des dessins forts, variés, lisibles, et une tendance « ok ».
- Tous les blocs sont permis à partir du niveau 241. À partir de 301 la joueuse connaît tout : le niveau 1 du chapitre est une entrée en matière facile, pas une leçon. Ose des mélanges et des situations jamais vues dans les chapitres précédents (parcours-en deux ou trois avant de commencer).
- Leçons des chapitres 16 à 65 : un trésor ne se place pas sous un géant ; rien d'autre que la gelée sous un géant. « score max 0 » = le robot a gagné moins de 4 parties d'étoiles sur 18, ce n'est pas une panne. Des œufs, abeilles, flacons ou prisons à découvert, surtout sur un tapis, partent presque tout seuls : enferme-les (caisses 3, prisons doubles, géant). Des couloirs de 2 cases avec prisons ou pétards sont presque ingagnables. Évite les niveaux dont le score max dépasse 260000.
- Personnages et fils déjà pris : `head -5 tools/chapitres/c*.mjs` les montre. Invente un héros au prénom neuf et une intrigue neuve (déjà vus : quelqu'un a volé, caché ou bloqué quelque chose et le gardien était juste timide, seul ou grognon). Les courses et concours sont faits quatre fois (66, 68, 72, 74, 76) : plus aucun. Ose d'autres formes d'histoire : construction, recette, voyage, match, lettre, concours, métamorphose, journée ordinaire qui dérape.
- Rapport final en 8 lignes au plus : le fil du chapitre, 2 niveaux préférés, la ligne TENDANCE, les écarts restants, les bizarreries du moteur s'il y en a.
