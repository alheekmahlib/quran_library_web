---
title: "Fon & Gaya Teks {#}"
order: 18
anchor: "fonts--text-styles"
version: "6.0.0"
sourceHash: "a26467ca6b07"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Fon Hafs Mushaf (QPC v4 dengan tajwid) adalah **disertakan bersama pakej**. Tiada apa yang perlu dimuat turun, dan Mushaf boleh berfungsi secara luar talian dengan serta-merta. Riwayat lain akan dimuat turun mengikut keperluan (rujuk [Riwayat](../riwayat/)).

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

`getFontsDownloadMethod()` dan `getDeleteFontsMethod()` adalah **deprecated** dan tidak melakukan apa-apa. Dialog dan widget fon masih tersedia jika anda ingin memaparkan pemilih fon:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

Gaya teks sedia ada yang menggunakan fon yang disertakan:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
