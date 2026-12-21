#!/usr/bin/env bash
# Construit android/build/croque-bonbons.apk. Requiert un JDK 17+ et ANDROID_HOME (platforms/android-34, build-tools/34.0.0).
set -euo pipefail
cd "$(dirname "$0")"
BT="$ANDROID_HOME/build-tools/34.0.0"; JAR="$ANDROID_HOME/platforms/android-34/android.jar"
KEY="${KEYSTORE:-$PWD/release.keystore}"; PASS="${KEYSTORE_PASS:-croquebonbons}"
rm -rf build; mkdir -p build/assets build/classes
cp -r ../public build/assets/www
"$BT/aapt2" compile --dir res -o build/res.zip
"$BT/aapt2" link -I "$JAR" --manifest AndroidManifest.xml -A build/assets -o build/app.apk \
  --min-sdk-version 24 --target-sdk-version 34 --version-code "${VERSION_CODE:-1}" --version-name "${VERSION_NAME:-1.0.0}" build/res.zip
javac -source 8 -target 8 -Xlint:-options -bootclasspath "$JAR" -d build/classes $(find src -name '*.java')
"$BT/d8" --release --min-api 24 --lib "$JAR" --output build $(find build/classes -name '*.class')
(cd build && zip -q app.apk classes.dex)
"$BT/zipalign" -f 4 build/app.apk build/aligned.apk
[ -f "$KEY" ] || keytool -genkeypair -keystore "$KEY" -storepass "$PASS" -alias cb -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Croque-Bonbons"
"$BT/apksigner" sign --ks "$KEY" --ks-pass "pass:$PASS" --out build/croque-bonbons.apk build/aligned.apk
"$BT/apksigner" verify --verbose build/croque-bonbons.apk | head -4
