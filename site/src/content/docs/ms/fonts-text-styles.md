---
title: "Fon & Gaya Teks"
order: 17
anchor: "fonts--text-styles"
version: "5.2.0"
sourceHash: "a9a5a501d6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Fon Mushaf (QPC v4 dengan tajwid) **disertakan bersama pakej**. Tiada apa-apa yang perlu dimuat turun, dan Mushaf terus berfungsi di luar talian.

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

`getFontsDownloadMethod()` dan `getDeleteFontsMethod()` sudah **lapuk** dan tidak melakukan apa-apa. Dialog dan widget fon masih tersedia jika anda mahu memaparkan pemilih fon:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

Gaya teks sedia guna yang menggunakan fon yang disertakan:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
