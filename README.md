# Croque-Bonbons

Jeu match-3 en PWA (60 niveaux, 5 mondes) avec comptes, guildes, raids coopératifs et duels.

## Lancer

```
npm install
npm start          # http://localhost:3000, base stockée dans data/
```

`PORT` et `DATA_DIR` sont configurables. Pour installer la PWA sur un téléphone, le site doit être en **HTTPS**.

## Mettre en ligne

**Option A : Supabase + hébergement statique**
1. Exécuter `supabase/migrations/001_init.sql` puis `002_levels.sql` sur un projet Supabase.
2. Renseigner `API_URL` et `API_KEY` (clé publique) dans `public/config.js`.
3. Déposer le dossier `public/` sur un hébergeur statique HTTPS (Netlify, Cloudflare Pages, GitHub Pages…).

**Option B : un seul serveur Node** (VPS, conteneur…) : `npm start` derrière un proxy HTTPS, avec un disque persistant pour `DATA_DIR`. Une seule instance à la fois.

## APK

`ANDROID_HOME=… android/build.sh` produit `android/build/croque-bonbons.apk`. Conserver `android/release.keystore`
(non versionné) : sans elle, impossible de publier une mise à jour installable par-dessus. Pour une vraie publication, définir `KEYSTORE_PASS`.

## Structure

| Fichier | Rôle |
|---|---|
| `public/engine.js` | Règles du jeu, sans affichage, déterministes par graine |
| `public/game.js` | Plateau : animations, gestes, sons, bonus |
| `public/social.js`, `api.js` | Guildes, profil, classement ; synchronisation et mode hors ligne |
| `public/levels.js` | Niveaux générés par `npm run levels` (difficulté mesurée par un robot) |
| `supabase/migrations/` | Tout le backend (fonctions `cb_*`) |

## Tests

`npm test` (moteur + serveur), `node tests/e2e.mjs` (navigateur, deux joueurs ; Playwright requis).

## Limites connues

- Les scores sont calculés sur l'appareil ; le serveur applique des plafonds, des quotas et des délais, mais ne rejoue pas la partie. Un tricheur motivé peut envoyer un score plausible.
- Pas d'e-mail, donc pas de récupération de mot de passe.
