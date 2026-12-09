---
title: "Tajweed (Ayah-Level)"
order: 15
anchor: "tajweed-ayah-level"
version: "5.2.0"
sourceHash: "f4608a9aec0d"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

Tajweed rulings for each ayah appear as an optional tab in the tafsir bottom sheet. The data is downloaded on demand:

```dart
final quran = QuranLibrary();

if (!quran.isTajweedAyahDownloaded) {
  await quran.downloadTajweedAyah();
}

quran.isPreparingDownloadTajweedAyah;
quran.isDownloadingTajweedAyah;
quran.tajweedAyahDownloadProgress; // 0.0 – 1.0
```

The Tajweed colors on the Mushaf page come from the bundled fonts. Users can toggle them from the top bar, and `tajweedMenuStyle` styles the Tajweed rules menu. Toggle them from code too; the choice is saved like the top-bar button:

```dart
QuranLibrary().setTajweedEnabled(true);
QuranLibrary().isTajweedEnabled; // true
```

---
