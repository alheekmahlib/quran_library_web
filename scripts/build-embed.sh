#!/usr/bin/env bash
# يبني عرض quran_library الحي ويضعه في site/public/embed/v<الإصدار>/
# الإصدار يُقرأ من embed/pubspec.yaml (سطر quran_library)، فمسار كل إصدار مستقل ويُخزَّن مؤقتًا بلا انتهاء.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
EMBED="$ROOT/embed"
VERSION="$(grep -E '^\s+quran_library:' "$EMBED/pubspec.yaml" | sed -E 's/.*quran_library:[^0-9]*([0-9][0-9.+a-z-]*).*/\1/')"
if [[ -z "$VERSION" ]]; then
  echo "تعذّر قراءة إصدار quran_library من embed/pubspec.yaml" >&2
  exit 1
fi

OUT="$ROOT/site/public/embed/v$VERSION"
echo "بناء العرض الحي لـ quran_library $VERSION ← $OUT"

# إصدار Flutter المختبَر مثبّت في embed/.flutter-version (وسير عمل CI يقرؤه)
WANT_FLUTTER="$(tr -d '[:space:]' < "$EMBED/.flutter-version")"
HAVE_FLUTTER="$(flutter --version --machine 2>/dev/null | sed -n 's/.*"frameworkVersion": *"\([^"]*\)".*/\1/p')"
if [[ "$HAVE_FLUTTER" != "$WANT_FLUTTER" ]]; then
  echo "تنبيه: Flutter المثبّت $HAVE_FLUTTER والمختبَر $WANT_FLUTTER (embed/.flutter-version)" >&2
fi

cd "$EMBED"
flutter pub get
flutter build web --release --no-tree-shake-icons --base-href "/embed/v$VERSION/"

rm -rf "$OUT"
mkdir -p "$(dirname "$OUT")"
cp -R build/web "$OUT"
# ملف يقرؤه الموقع ليعرف الإصدار المبني فعلًا
printf '{ "version": "%s" }\n' "$VERSION" > "$OUT/embed.json"
echo "تم: $(find "$OUT" -type f | wc -l | tr -d ' ') ملفًا"

# صور ثابتة تظهر حتى يجهز العرض الحي (تحتاج Chromium من Playwright)
node "$ROOT/scripts/capture-posters.mjs"
