# Reprise d'un chapitre (un agent = un chapitre)

Travaille dans le dépôt, sur le seul fichier de ton chapitre.
Lis d'abord `tools/chapitres/GUIDE.md` EN ENTIER, puis ton chapitre actuel `tools/chapitres/cNN.mjs`, puis l'aperçu en images : `node tools/chapitres/apercu.mjs NN data/brouillons/cNN/avant.png` (dès que l'habillage est écrit).

Pourquoi : la joueuse trouve les chapitres répétitifs (« même gros bloc à taper plusieurs fois »). On garde le lieu, le fil et les bons noms du chapitre, mais on le refait autour de blocs INÉDITS qui font autre chose que se casser.

À livrer dans `tools/chapitres/cNN.mjs` :
1. **Au moins 12 niveaux sur 20 refaits** autour des deux vedettes données dans ta mission (8 à 12 niveaux avec la vedette neuve). Garde les meilleurs niveaux actuels, sans géant à 9 coups ou plus.
2. **Géants : 3 niveaux au plus, 5 à 8 coups** (vivants si le niveau est après 361), sauf mission contraire.
3. Au moins 5 idées de JEU différentes avec la vedette neuve (pas seulement 5 silhouettes) : ordre à trouver, réaction en chaîne, course contre la montée, bloc utile et pas seulement gênant, piège à éviter, deux chemins au choix…
4. `habillage` (vedettes, couleurs, emblème) et, pour les 20 niveaux, `conte` et `en`.
5. Rythme et difficulté du guide, ligne TENDANCE « ok ». Aucun score max au-dessus de 260000.

Avant de rendre : `node tools/gen-habits.mjs --essai NN` dit « habillage ok », l'atelier sur le chapitre entier est bon, et tu as REGARDÉ l'aperçu (outil Read sur l'image) : emblème net en petit, plateaux lisibles et différents entre eux.
