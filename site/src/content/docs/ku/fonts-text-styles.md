---
title: "فۆنتەکان و ستایلەکانی دەق"
order: 17
anchor: "fonts--text-styles"
version: "5.2.0"
sourceHash: "a9a5a501d6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

فۆنتەکانی موسحەف (QPC v4 لەگەڵ تەجوید) **لەناو پاکێجدان**. هیچ شتێک پێویستی بە داگرتن نییە، و موسحەف یەکسەر بێ ئینتەرنێت کار دەکات.

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

`getFontsDownloadMethod()` و `getDeleteFontsMethod()` **بەکارنەماون** و هیچ ناکەن. ئەگەر دەتەوێت هەڵبژێری فۆنت پیشان بدەیت، پەنجەرە و ویجێتی فۆنت هێشتا بەردەستن:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

ستایلی دەقی ئامادە کە فۆنتەکانی ناو پاکێج بەکاردەهێنن:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
