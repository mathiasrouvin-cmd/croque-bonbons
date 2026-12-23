# Croque-Bonbons

Jeu match-3 en PWA (2000 niveaux, 100 chapitres) avec comptes, guildes, raids coopératifs et duels.

## Lancer

```
npm install
npm start          # http://localhost:3000, base stockée dans data/
```

`PORT` et `DATA_DIR` sont configurables. Pour installer la PWA sur un téléphone, le site doit être en **HTTPS**.

## Mettre en ligne

**Option A : Supabase + hébergement statique** (configuration actuelle)
1. La base est installée sur le projet Supabase `croque-bonbons` avec les fichiers de `supabase/migrations/`, dans l'ordre. Pour un autre projet : les exécuter, puis changer `public/config.js`.
2. Le site est servi par GitHub Pages (https://mathiasrouvin-cmd.github.io/croque-bonbons/) depuis la branche `gh-pages`. Pour le mettre à jour : voir « Publier une version ».

### Activer la connexion Google
Le bouton est toujours visible dans le profil ; il fonctionne une fois ces réglages faits, sans reconstruire l'APK.
1. [Google Cloud Console](https://console.cloud.google.com/auth/clients) : créer un client OAuth « Application Web » avec l'URI de redirection `https://jupdsajqorgqyjhhhlxt.supabase.co/auth/v1/callback`. Publier l'écran de consentement, sinon seuls les comptes de test peuvent se connecter.
2. Supabase, Authentication > Sign In / Providers > Google : activer, coller l'ID client et le secret.
3. Supabase, Authentication > URL Configuration : dans Redirect URLs, ajouter `croquebonbons://auth` (APK) et l'adresse de la PWA ; mettre cette dernière aussi en Site URL.

**Option B : un seul serveur Node** (VPS, conteneur…) : `npm start` derrière un proxy HTTPS, avec un disque persistant pour `DATA_DIR`. Une seule instance à la fois.

## APK

`ANDROID_HOME=… android/build-apk.sh` produit `android/build/<version>-<heure>/croque-bonbons.apk`. Conserver `android/release.keystore`
(non versionné) : sans elle, impossible de publier une mise à jour installable par-dessus. Pour une vraie publication, définir `KEYSTORE_PASS`.

## Publier une version

1. Dans `public/version.json`, augmenter `code`, changer `name` et décrire les nouveautés dans `news`.
2. `android/build-apk.sh`, puis `tools/publier.sh android/build/<version>-<heure>/croque-bonbons.apk` : met le site et l'APK en ligne sur la branche `gh-pages`.

Au lancement, l'appli compare son `version.json` à celui du site. À partir de la 1.4.0, elle télécharge elle-même les nouveaux fichiers
du jeu (`Updates.java`, empreintes SHA-256 dans `files.txt`) : pas d'APK à réinstaller. Une version qui échoue trois fois à démarrer est abandonnée.
Si le code Java ou le manifeste Android change, mettre `shell` égal au nouveau `code` : l'appli proposera alors le nouvel APK.
Tests : `node tests/update.e2e.mjs` et `tests/UpdatesTest.java` (commande dans le fichier `package.json`, script `test:maj`).

## Progression

`public/world.js` décrit l'aventure : 100 chapitres de 20 niveaux, un gardien au dernier, des niveaux difficiles aux 7e, 13e et 17e, un niveau de repos juste après.
**Plateau** : 9 colonnes sur 11 lignes (`W`, `H` dans `engine.js`). Changer cette taille oblige à redessiner les niveaux (`tools/gen-levels.mjs`), à ajouter une migration avec les nouveaux seuils d'étoiles et à régler `ARENA` pour que raids et duels rapportent autant.

**Mini-tutos** (`tuto.js`) : une démo animée par nouveauté, jouée par le vrai moteur. Toute nouveauté ajoutée à `NEWS` doit avoir sa leçon dans `LESSONS` (un test le vérifie) ; `node tools/tuto-graines.mjs` choisit les graines.

**Paramètres** (`settings.js`) : réglages de l'appareil dans `S.opts`. L'interface est écrite en français ; `en.js` contient l'anglais, et `tests/parametres.e2e.mjs` signale les textes oubliés. Vibreur, rappels et partage passent par l'APK (`native.js`, `Reminder.java`), à partir du code 13.

**Boutique et outils** : marteau (300 pièces) et mélange (200) s'achètent à la boutique et sortent du stock en partie. La première réussite du 10e niveau d'un chapitre offre un mélange, celle du gardien un marteau (`toolOf` dans `world.js`, `cb_submit_level` côté serveur).

Chaque nouveauté (`NEWS`) arrive seule sur un niveau facile, puis se mélange aux autres. `tools/gen-levels.mjs` dessine les niveaux et règle les coups
pour qu'un robot atteigne la réussite visée. Pour ajouter des chapitres : compléter `CHAPTERS`, puis `node tools/gen-levels.mjs 2001-2200`, et appliquer `011_obstacles.sql` au serveur.

## Structure

| Fichier | Rôle |
|---|---|
| `public/engine.js` | Règles du jeu, sans affichage, déterministes par graine |
| `public/game.js`, `fx.js`, `sound.js` | Plateau et gestes ; effets sur canvas ; sons synthétisés |
| `public/plateau.js`, `pixi.js` | Android : bonbons dessinés par la carte graphique (PixiJS 8.24.0, MIT ; fabriqué avec `tools/pixi/entree.js`). Ailleurs, ou en cas de panne, `game.js` dessine les bonbons dans la page. Tout nouveau calque posé sur un bonbon se déclare aux deux endroits : feuille de style et `Bonbon.habiller()`. Essai : `node tests/pixi.e2e.mjs` |
| `public/social.js`, `api.js` | Guildes, profil, classement ; synchronisation et mode hors ligne |
| `public/levels.js` | Niveaux générés par `npm run levels` (difficulté mesurée par un robot), format compact décodé par `world.js` |
| `supabase/migrations/` | Tout le backend (fonctions `cb_*`) |

## Tests

`npm test` (moteur + serveur), `node tests/e2e.mjs` (navigateur, deux joueurs ; Playwright requis).

## Limites connues

- Les scores sont calculés sur l'appareil ; le serveur applique des plafonds, des quotas et des délais, mais ne rejoue pas la partie. Un tricheur motivé peut envoyer un score plausible.
- Pas de récupération de mot de passe, sauf si le compte est lié à Google.
