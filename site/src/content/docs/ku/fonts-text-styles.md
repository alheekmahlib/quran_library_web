---
title: "فۆنتەکان و ستایلەکانی دەق {#}"
order: 18
anchor: "fonts--text-styles"
version: "6.0.0"
sourceHash: "a26467ca6b07"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

فۆنتەکانی Hafs Mushaf (QPC v4 لەگەڵ تەجوید) **لەگەڵ پاکێجەکەدا پێکەوە بەستراونەتەوە**. پێویست بە هیچ دابەزاندنێک نییە، و موسحەفەکە ڕاستەوخۆ بەبێ ئینتەرنێت کار دەکات. ڕیواەتەکانی تر بەپێی پێویست دابەزێنرێن (سەیری [Riwayat](../riwayat/) بکە).

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

`getFontsDownloadMethod()` و `getDeleteFontsMethod()` **deprecated** کراونەتەوە و هیچ کارێکیان نییە. دیالۆگ و ویجێتەکانی فۆنت هێشتا بەردەستن ئەگەر بتەوێت هەڵبژاردنی فۆنت پیشان بدەیت:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

ستایلەکانی دەقی ئامادەکراو کە فۆنتە بەستراوەکانی بەکاردێنن:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
