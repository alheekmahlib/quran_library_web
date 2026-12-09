---
title: "Tajwid (Tingkat Ayat)"
order: 15
anchor: "tajweed-ayah-level"
version: "5.2.0"
sourceHash: "f4608a9aec0d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Hukum tajwid untuk setiap ayat muncul sebagai tab opsional di bottom sheet tafsir. Datanya diunduh saat dibutuhkan:

```dart
final quran = QuranLibrary();

if (!quran.isTajweedAyahDownloaded) {
  await quran.downloadTajweedAyah();
}

quran.isPreparingDownloadTajweedAyah;
quran.isDownloadingTajweedAyah;
quran.tajweedAyahDownloadProgress; // 0.0 – 1.0
```

Warna tajwid pada halaman Mushaf berasal dari font bawaan. Pengguna dapat mengaktifkan atau menonaktifkannya dari bilah atas, dan `tajweedMenuStyle` mengatur gaya menu hukum tajwid. Anda juga dapat mengubahnya dari kode; pilihannya disimpan seperti tombol di bilah atas:

```dart
QuranLibrary().setTajweedEnabled(true);
QuranLibrary().isTajweedEnabled; // true
```

---
