---
title: "Tecvid (Ayet Düzeyinde)"
order: 15
anchor: "tajweed-ayah-level"
version: "5.2.0"
sourceHash: "f4608a9aec0d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Her ayetin tecvid kuralları, tefsir alt sayfasında isteğe bağlı bir sekme olarak görünür. Veriler gerektiğinde indirilir:

```dart
final quran = QuranLibrary();

if (!quran.isTajweedAyahDownloaded) {
  await quran.downloadTajweedAyah();
}

quran.isPreparingDownloadTajweedAyah;
quran.isDownloadingTajweedAyah;
quran.tajweedAyahDownloadProgress; // 0.0 – 1.0
```

Mushaf sayfasındaki tecvid renkleri pakete dahil yazı tiplerinden gelir. Kullanıcılar bunları üst çubuktan açıp kapatabilir; `tajweedMenuStyle` tecvid kuralları menüsünün stilini belirler. Koddan da açıp kapatabilirsiniz; seçim, üst çubuk düğmesinde olduğu gibi kaydedilir:

```dart
QuranLibrary().setTajweedEnabled(true);
QuranLibrary().isTajweedEnabled; // true
```

---
