#!/usr/bin/env bash
# Construit croque-bonbons.apk dans un dossier neuf. Requiert un JDK 17+ et ANDROID_HOME (platforms/android-34, build-tools/34.0.0).
set -euo pipefail
cd "$(dirname "$0")"
VERSION_CODE="$(node -p "require('../public/version.json').code")"
VERSION_NAME="$(node -p "require('../public/version.json').name")"
BT="$ANDROID_HOME/build-tools/34.0.0"
JAR="$ANDROID_HOME/platforms/android-34/android.jar"
KEY="${KEYSTORE:-$PWD/release.keystore}"
PASS="${KEYSTORE_PASS:-croquebonbons}"
OUT="build/$VERSION_NAME-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$OUT/assets" "$OUT/classes"
cp -r ../public "$OUT/assets/www"
"$BT/aapt2" compile --dir res -o "$OUT/res.zip"
"$BT/aapt2" link -I "$JAR" --manifest AndroidManifest.xml -A "$OUT/assets" -o "$OUT/app.apk" \
  --min-sdk-version 24 --target-sdk-version 34 --version-code "$VERSION_CODE" --version-name "$VERSION_NAME" "$OUT/res.zip"
javac -source 8 -target 8 -Xlint:-options -bootclasspath "$JAR" -d "$OUT/classes" src/fr/croquebonbons/app/*.java
"$BT/d8" --release --min-api 24 --lib "$JAR" --output "$OUT" "$OUT"/classes/fr/croquebonbons/app/*.class
zip -q -j "$OUT/app.apk" "$OUT/classes.dex"
"$BT/zipalign" 4 "$OUT/app.apk" "$OUT/aligned.apk"
[ -f "$KEY" ] || keytool -genkeypair -keystore "$KEY" -storepass "$PASS" -alias cb -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Croque-Bonbons"
"$BT/apksigner" sign --ks "$KEY" --ks-pass "pass:$PASS" --out "$OUT/croque-bonbons.apk" "$OUT/aligned.apk"
"$BT/apksigner" verify --verbose "$OUT/croque-bonbons.apk"
echo "APK : android/$OUT/croque-bonbons.apk"
