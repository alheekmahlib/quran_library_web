---
title: "تەجوید (لە ئاستی ئایەتدا)"
order: 15
anchor: "tajweed-ayah-level"
version: "5.2.0"
sourceHash: "f4608a9aec0d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

حوکمەکانی تەجویدی هەر ئایەتێک وەک تابێکی ئارەزوومەندانە لە پەڕەی خوارەوەی تەفسیردا دەردەکەون. داتاکە کاتی پێویست دادەگیرێت:

```dart
final quran = QuranLibrary();

if (!quran.isTajweedAyahDownloaded) {
  await quran.downloadTajweedAyah();
}

quran.isPreparingDownloadTajweedAyah;
quran.isDownloadingTajweedAyah;
quran.tajweedAyahDownloadProgress; // 0.0 – 1.0
```

ڕەنگەکانی تەجوید لە لاپەڕەی موسحەفدا لە فۆنتەکانی ناو پاکێجەوە دێن. بەکارهێنەران دەتوانن لە شریتی سەرەوە هەڵیانبکەن یان بیانکوژێننەوە، و `tajweedMenuStyle` ستایلی لیستی حوکمەکانی تەجوید دیاری دەکات. لە کۆدیشەوە دەتوانیت بیانگۆڕیت؛ هەڵبژاردنەکە وەک دوگمەی شریتی سەرەوە پاشەکەوت دەکرێت:

```dart
QuranLibrary().setTajweedEnabled(true);
QuranLibrary().isTajweedEnabled; // true
```

---
