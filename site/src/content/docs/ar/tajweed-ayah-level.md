---
title: "التجويد (على مستوى الآية)"
order: 15
anchor: "tajweed-ayah-level"
version: "5.2.0"
sourceHash: "f4608a9aec0d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

أحكام التجويد لكل آية تظهر في تبويب اختياري داخل لوحة التفسير السفلية. وتُنزَّل البيانات عند الحاجة:

```dart
final quran = QuranLibrary();

if (!quran.isTajweedAyahDownloaded) {
  await quran.downloadTajweedAyah();
}

quran.isPreparingDownloadTajweedAyah;
quran.isDownloadingTajweedAyah;
quran.tajweedAyahDownloadProgress; // 0.0 – 1.0
```

ألوان التجويد في صفحة المصحف مصدرها الخطوط المضمّنة. يبدّلها المستخدمون من الشريط العلوي، و`tajweedMenuStyle` ينسّق قائمة أحكام التجويد. ويمكنك تبديلها من الكود أيضًا، ويُحفظ الاختيار كما يُحفظ من زر الشريط العلوي:

```dart
QuranLibrary().setTajweedEnabled(true);
QuranLibrary().isTajweedEnabled; // true
```

---
