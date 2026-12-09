---
title: "Tajwid (Peringkat Ayat)"
order: 15
anchor: "tajweed-ayah-level"
version: "5.2.0"
sourceHash: "f4608a9aec0d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Hukum tajwid bagi setiap ayat muncul sebagai tab pilihan dalam helaian bawah tafsir. Data dimuat turun apabila diperlukan:

```dart
final quran = QuranLibrary();

if (!quran.isTajweedAyahDownloaded) {
  await quran.downloadTajweedAyah();
}

quran.isPreparingDownloadTajweedAyah;
quran.isDownloadingTajweedAyah;
quran.tajweedAyahDownloadProgress; // 0.0 – 1.0
```

Warna tajwid pada halaman Mushaf datang daripada fon yang disertakan. Pengguna boleh menghidupkan atau mematikannya dari bar atas, dan `tajweedMenuStyle` menggayakan menu hukum tajwid. Anda juga boleh menukarnya dari kod; pilihan itu disimpan sama seperti butang bar atas:

```dart
QuranLibrary().setTajweedEnabled(true);
QuranLibrary().isTajweedEnabled; // true
```

---
