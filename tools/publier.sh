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
NAME="$(node -p "require('./public/version.json').name")"
SITE="$(node --input-type=module -e "import { SITE } from './public/config.js'; console.log(SITE)")"
OLD="$(git rev-parse FETCH_HEAD)"
files() { git ls-tree HEAD:public; printf '100644 blob %s\tcroque-bonbons.apk\n' "$BLOB"; }
# 1. Les fichiers, sans annoncer la version : le site met un moment à les servir partout, et un téléphone
#    qui téléchargerait un mélange d'ancien et de nouveau refuserait la mise à jour.
TREE="$( { files | grep -vP '\tversion\.json$'; git ls-tree "$OLD" version.json files.txt; } | git mktree)"
COMMIT="$(git commit-tree "$TREE" -p "$OLD" -m "Version $NAME : fichiers")"
git push -q origin "$COMMIT:refs/heads/gh-pages"
# Trois passages de suite sans aucun fichier périmé
ok=0
for try in $(seq 40); do
  bad="$(git cat-file -p "$LIST" | tail -n +2 | grep -v ' version\.json$' | xargs -P 8 -L 1 sh -c 'h=$(curl -sS -m 15 "$0$2?t=$(date +%s%N)" | sha256sum | cut -c1-64); [ "$h" = "$1" ] || echo "$2"' "$SITE" 2>/dev/null || true)"
  if [ -z "$bad" ]; then ok=$((ok + 1)); [ "$ok" = 3 ] && break; else ok=0; fi
  sleep 3
done
[ "$ok" = 3 ] || { echo "Le site ne sert pas encore les nouveaux fichiers ; version non annoncée. Relancer la commande." >&2; exit 1; }
# 2. L'annonce : version.json et files.txt
TREE="$( { files; printf '100644 blob %s\tfiles.txt\n' "$LIST"; } | git mktree)"
COMMIT="$(git commit-tree "$TREE" -p "$COMMIT" -m "Version $NAME")"
git push origin "$COMMIT:refs/heads/gh-pages"
