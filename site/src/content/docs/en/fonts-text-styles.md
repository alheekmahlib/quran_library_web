---
title: "Fonts & Text Styles"
order: 18
anchor: "fonts--text-styles"
version: "6.0.3"
sourceHash: "a26467ca6b07"
---
<!-- مولَّد من README quran_library 6.0.3 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

The Hafs Mushaf fonts (QPC v4 with Tajweed) are **bundled with the package**. Nothing needs to be downloaded, and the Mushaf works offline right away. The other riwayat are downloaded on demand (see [Riwayat](../riwayat/)).

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

`getFontsDownloadMethod()` and `getDeleteFontsMethod()` are **deprecated** and do nothing. The font dialog and widget are still available if you want to show the font picker:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

Ready-made text styles that use the bundled fonts:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
