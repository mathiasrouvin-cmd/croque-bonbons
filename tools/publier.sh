#!/usr/bin/env bash
# Publie le dossier public/ (tel que validé dans git) et l'APK donné sur la branche gh-pages.
set -euo pipefail
cd "$(dirname "$0")/.."
APK="$1"
[ -z "$(git status --porcelain public)" ] || { echo "public/ contient des changements non validés dans git." >&2; exit 1; }
unzip -p "$APK" assets/www/version.json | cmp - public/version.json || { echo "L'APK n'est pas de la version de public/version.json." >&2; exit 1; }
V="$(node -p "const v=require('./public/version.json'); v.code+' '+v.shell")"
LIST="$( { echo "$V"; cd public; git ls-files | grep -v '^\.' | xargs -d '\n' sha256sum; } | git hash-object -w --stdin)"
git fetch -q origin gh-pages
BLOB="$(git hash-object -w "$APK")"
TREE="$( { git ls-tree HEAD:public; printf '100644 blob %s\tcroque-bonbons.apk\n100644 blob %s\tfiles.txt\n' "$BLOB" "$LIST"; } | git mktree)"
COMMIT="$(git commit-tree "$TREE" -p FETCH_HEAD -m "Version $(node -p "require('./public/version.json').name")")"
git push origin "$COMMIT:refs/heads/gh-pages"
