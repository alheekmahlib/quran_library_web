# embed — عرض quran_library الحي

تطبيق Flutter ويب صغير يعرض `quran_library` داخل الموقع (في iframe)، ويتحكم به الموقع عبر `postMessage`.

- البناء: `../scripts/build-embed.sh` (يقرأ الإصدار من `pubspec.yaml` ويضع الناتج في `site/public/embed/v<الإصدار>/`).
- البروتوكول: موثّق في رأس `lib/main.dart` وفي `docs/site-plan.md` (القسم 8).
- إصدار المكتبة المثبّت هنا هو الإصدار الذي يصفه التوثيق؛ لا تغيّره يدويًا، فسكربت المزامنة يحدّثه.
