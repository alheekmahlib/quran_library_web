---
title: "شێوازەکانی پیشاندان"
order: 6
anchor: "display-modes"
version: "5.2.0"
sourceHash: "87fe0baf1585"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`QuranLibraryScreen` پشتگیریی پێنج شێوازی پیشاندان دەکات. بەکارهێنەران لە شریتی شێوازی پیشاندانەوە لە نێوانیاندا دەگۆڕن، و دوایین هەڵبژاردن پاشەکەوت دەکرێت.

| `QuranDisplayMode` | وەسف | ئاراستە |
| --- | --- | --- |
| `defaultMode` | لاپەڕەی خلیسکێنەر (دوو لاپەڕە لە شاشەی پان). | هەر ئاراستەیەک |
| `singleScrollable` | یەک لاپەڕەی ستوونی؛ بۆ گۆڕینی لاپەڕە بە لادا بیخلیسکێنە. | هەر ئاراستەیەک |
| `dualPage` | دوو لاپەڕەی تەواو لە تەنیشت یەک. | ئاسۆیی / شاشەی گەورە |
| `quranWithTafsirSide` | لاپەڕەی قورئان لە تەنیشت پانێڵی تەفسیر. | ئاسۆیی |
| `ayahWithTafsirInline` | هەر ئایەتێک و تەفسیرەکەی بە دوایدا. | هەر ئاراستەیەک |

بە `initialDisplayMode` شاشەکە بە شێوازێکی دیاریکراو بکەرەوە. پێش شێوازی پاشەکەوتکراو دەکەوێت و خۆی پاشەکەوت ناکرێت، بۆیە بەکارهێنەران هێشتا دەتوانن لە شریتەکەوە بیگۆڕن:

```dart
QuranLibraryScreen(
  parentContext: context,
  initialDisplayMode: QuranDisplayMode.singleScrollable,
)
```

شێواز لە کۆدەوە بگۆڕە (ئەمەیان پاشەکەوت دەکرێت):

```dart
QuranCtrl.instance.setDisplayMode(QuranDisplayMode.ayahWithTafsirInline);
```

بە `displayModeBarStyle`، `quranTafsirSideStyle` و `ayahTafsirInlineStyle` تایبەتیان بکە، یان بە `isShowDisplayModeBar: false` شریتەکە بشارەوە.

---
