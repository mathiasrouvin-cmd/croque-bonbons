# Passation — état au 23/12/2026

En ligne : **3.1.0** (code 37, shell 5). `lisible`, `main` et `blocs` sont au même point ; travailler sur `lisible`. Lire aussi `README.md` et `tools/chapitres/GUIDE.md` (format des chapitres, à lire en entier avant d'en écrire un).

## Règles de conception retenues
- Interface en français simple ; toute phrase nouvelle a sa ligne `Français|English` dans `public/en.js` (`tests/parametres.e2e.mjs` signale les oublis).
- Lisibilité d'abord : bonbons grands, simples, bien distincts (rose et non violet, trop proche du bleu) ; fond de page clair ; fond de plateau uni avec des cases visibles, pas de damier.
- Seuls les indices bougent tout seuls. Sons doux, jamais stridents, mais explosions avec de l'impact et des animations un peu lentes.
- Toucher l'écran passe les animations de fin. La mise à jour s'installe toute seule à l'ouverture, derrière l'écran de démarrage ; si le jeu est déjà ouvert, elle est proposée sur la carte et avant chaque niveau.
- Chaque nouveauté a son mini-tuto animé (`tuto.js`) et arrive seule, sur un niveau facile.
- Difficulté : exigeante, réglée avec le robot moyen existant (`tools/calibre.mjs`). Un robot très fort a été essayé puis écarté : il ne représente pas un vrai joueur.
- Pas de chapitres répétitifs, pas de gros blocs à taper dix fois : géants rares, 5 à 8 coups, vivants.
- Pas de règles RLS supplémentaires : décision du propriétaire.

## Où en sont les niveaux
| Niveaux | État |
|---|---|
| 1-100 | générés par `gen-levels.mjs` |
| 101-300 | chapitres 6 à 15 dessinés, anciens blocs seulement |
| 301-500 | chapitres 16 à 25 refaits en 2.11.0 : ballons, bulles, géants vivants, habillage, phrase d'histoire par niveau |
| 501-2000 | chapitres 26 à 100 refaits en 3.1.0 : neuf nouveaux blocs, habillage, phrase d'histoire par niveau |

Blocs du moteur : ballon (`O`, `o` ; intro 301), géants vivants (`marche`, `cadeau`, `double` ; 361), bulle (`U` ; 401). Depuis la 3.1.0 : brume (501), hérissons (561), coffres (621), noix (681), poules (761), rails (841), boîtes (921), miroir (1021), lampes (1121). Un bloc codé mais pas encore placé se déclare dans `SOON`, dans `tests/engine.test.mjs`.

## Refaire un chapitre
1. Consigne type : `tools/releve/consigne-retouche.md`. Méthode qui a bien marché : un agent par chapitre, dix à la fois, chacun ne touche que `tools/chapitres/cNN.mjs`.
2. Atelier et aperçu : voir GUIDE ; `node tools/chapitres/apercu.mjs NN image.png`, et regarder l'image.
3. `node tools/releve/noms-verif.mjs` (noms en double), `node tools/gen-habits.mjs` (écrit `public/habits.js`), `node tools/releve/inserer-en.mjs` (noms anglais).
4. **Changer dans `tools/gen-levels.mjs` le nom de la migration (`016_….sql`)** : les 001 à 015 sont déjà appliquées, ne jamais les modifier. Puis `node tools/gen-levels.mjs 501-520`. Un passage sur 200 niveaux prend plusieurs minutes, à lancer en arrière-plan. Rapport : `data/rapport-niveaux.json`.
5. Plafonds : seuil 3 étoiles < 200 000 (test), score > 400 000 refusé par le serveur. Trop de points = trop de réactions en chaîne : alléger le plan.

Indices : `placeOf`, `sceneOf`, `duoOf`, `CHAPTERS` comptent depuis 0, `HABITS` depuis 1. Tout fichier ajouté dans `public/` doit figurer dans `FILES` de `sw.js`.

## Publier
1. `public/version.json` : `code` + 1, `name`, `news` (traduites). Garder `shell: 5` tant que le code Android ne change pas. `sw.js` : cache + 1.
2. `MIGRER=1 tools/releve/publie.sh "x"` : les dix suites, sans publier. Il faut Bash (Linux ou WSL), JDK 17+, Android `build-tools/34.0.0` et `platforms/android-34`, Playwright.
3. Valider et pousser, puis appliquer la nouvelle migration au projet Supabase `croque-bonbons` (réf. `jupdsajqorgqyjhhhlxt`). Contrôle : comparer le md5 de `string_agg(id||':'||star2||':'||star3, ',' order by id)` avec celui du fichier.
4. `tools/releve/publie.sh "2.12.0 : …"` : reteste, publie le site et l'APK, vérifie l'APK et la mise à jour automatique.

`android/release.keystore` n'est pas dans le dépôt et **ne doit jamais y être** : le propriétaire la garde. Empreinte attendue : `4978b7d0ef5c7ced`. Sans elle, `build-apk.sh` en crée une nouvelle et l'APK ne s'installe plus par-dessus l'ancien ; `publie.sh` refuse ce cas.

## Suite proposée, PAS ENCORE VALIDÉE
Commencer par un seul chapitre test, le 26 (niveaux 501-520), avec : 4 couleurs au lieu de 5 ; 3 objectifs en général, parfois 4, et environ 24 coups ; des blocs qui alternent d'un niveau à l'autre ; un bloc « rideau » (une couleur, un compteur, une surprise derrière) ; une nouveauté tous les 50 niveaux environ ; un niveau cadeau tous les 20 niveaux. Même taux de réussite visé.

Mesures actuelles sur nos 2000 niveaux (`node tools/releve/compare.mjs`) : 5 couleurs dans 99 %, 20,1 coups, 2,0 objectifs, 2,5 sortes de blocs, 17 % de blocs communs entre deux niveaux voisins. Décider à part : garder les coffres au 501 dans le chapitre test ou y mettre le rideau.

## Limites connues
- Android : la fluidité a été améliorée en 3.0.3 (« c'est mieux ») ; les chapitres 26 à 100 n'ont pas encore été joués sur un vrai téléphone.
- Un ballon qui éclate n'étale pas la confiture.
- 1-100 et 101-300 n'ont ni habillage ni phrases d'histoire.
