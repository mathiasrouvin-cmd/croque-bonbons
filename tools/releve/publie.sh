#!/usr/bin/env bash
# usage : [MIGRER=1] tools/releve/publie.sh "message" — teste (dix suites en parallèle), construit l'APK, valide, publie, vérifie. Bash (Linux ou WSL).
# MIGRER=1 : s'arrête après les tests, pour appliquer la migration des seuils avant de publier.
cd "$(dirname "$0")/../.." || exit 1; L=$PWD/data/releve; mkdir -p "$L"; rm -f "$L"/*.log "$L"/*.code
: "${ANDROID_HOME:=/opt/android-sdk}"; export ANDROID_HOME
[ -f android/release.keystore ] || { echo "android/release.keystore manque : l'APK ne serait plus installable par-dessus."; exit 1; }
r(){ n=$1; shift; (timeout 280 "$@" > "$L/$n.log" 2>&1; echo $? > "$L/$n.code") & }
r unit npm test; r e2e node tests/e2e.mjs; r google node tests/google.e2e.mjs; r boutique node tests/boutique.e2e.mjs; r passer node tests/passer.e2e.mjs; r param node tests/parametres.e2e.mjs "$L"; r retour node tests/retour.e2e.mjs; r maj npm run test:maj; r chap node tests/chapitres.e2e.mjs; r apk android/build-apk.sh
wait; grep -H . "$L"/*.code | sed 's#.*/##'; grep -qhv '^0$' "$L"/*.code && { echo ECHEC; exit 1; }
V=$(node -p "require('./public/version.json').name"); C=$(node -p "require('./public/version.json').code+' '+require('./public/version.json').shell"); APK=$(ls -t "$PWD"/android/build/$V-*/croque-bonbons.apk | head -1)
"$ANDROID_HOME/build-tools/34.0.0/apksigner" verify --print-certs "$APK" 2>/dev/null | grep -q 4978b7d0ef5c7ced || { echo SIGNATURE; exit 1; }
[ "$MIGRER" = 1 ] && { echo "tests ok, rien publié"; exit 3; }
git add public tests tools supabase README.md; git diff --cached --quiet || git commit -qm "$1"
git push -q origin HEAD:lisible HEAD:main && bash tools/publier.sh "$APK" 2>&1 | tail -1 || exit 1
U=https://mathiasrouvin-cmd.github.io/croque-bonbons; for k in $(seq 30); do [ "$(curl -s "$U/files.txt?t=$RANDOM" | head -1)" = "$C" ] && break; sleep 4; done; curl -s "$U/files.txt?t=1$RANDOM" | head -1
curl -s "$U/croque-bonbons.apk?t=$RANDOM" | cmp - "$APK" && echo "APK identique"
O=$(mktemp -d); javac -d "$O/out" android/src/fr/croquebonbons/app/Updates.java tools/releve/Reel.java && java -cp "$O/out" fr.croquebonbons.app.Reel "$O" >/dev/null 2>&1; diff -rq "$(dirname "$(find "$O" -name fx.js | head -1)")" public; echo "OTA comparée"
