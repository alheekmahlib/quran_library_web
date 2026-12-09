---
title: "تەفسیر و وەرگێڕان"
order: 12
anchor: "tafsir--translation"
version: "5.2.0"
sourceHash: "2ca43be31e5e"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

تەفسیر لە لیستی ئایەت و شێوازەکانی پیشاندانی تەفسیردا هەیە. دەتوانیت لە کۆدیشەوە بەکاری بهێنیت:

```dart
final quran = QuranLibrary();

// Available sources
List<TafsirNameModel> sources = quran.tafsirAndTraslationsCollection;
int selected  = quran.selectedTafsirIndex;
bool isTafsir = quran.isTafsir;        // or quran.isTtranslation

// Download and select a source
if (!quran.getTafsirDownloaded(2)) {
  await quran.tafsirDownload(2);
}
quran.changeTafsirSwitch(2, pageNumber: 1);

// Load data for a page
await quran.fetchTafsir(pageNumber: 1);
List<TafsirTableData> tafsir = quran.tafsirList;
await quran.fetchTranslation();
List<TranslationModel> translations = quran.translationList;

// Query the currently selected source directly
final pageTafsir = await quran.getTafsirOfPage(pageNumber: 1); // loads the page
final ayahTafsir = await quran.getTafsirOfAyah(ayahUniqNumber: 1); // reads loaded data

// Ready-made UI
await quran.showTafsir(
  context: context,
  ayahNum: 1,
  ayahNumber: 1,
  ayahUQNum: 1,
  pageIndex: 0,
  ayahTextN: 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ',
  isDark: false, // optional, defaults to false
);
Widget picker = quran.changeTafsirPopupMenu(
  TafsirStyle.defaults(isDark: false, context: context),
  pageNumber: 1,
  isDark: false, // optional, defaults to false
);
```

> هەردوو مێسۆدی `getTafsirOf*` لە سەرچاوەی **ئێستا هەڵبژێردراو** دەخوێننەوە (بە `changeTafsirSwitch` بیگۆڕە). `getTafsirOfAyah` تەنها لە تەفسیری بارکراودا دەگەڕێت، بۆیە سەرەتا بۆ ئەو لاپەڕەیە `fetchTafsir` یان `getTafsirOfPage` بانگ بکە.

<img src="https://raw.githubusercontent.com/alheekmahlib/thegarlanded/master/Photos/Packages/quran_library/tafsir_screen.png" width="320"/>

---
