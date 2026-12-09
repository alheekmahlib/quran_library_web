---
title: "زانیاریی وشە"
order: 13
anchor: "word-info"
version: "5.2.0"
sourceHash: "1d1a6914506d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

کرتە لە هەر وشەیەکی موسحەف بکە (کاتێک `enableWordSelection` چالاکە) بۆ کردنەوەی پەڕەیەکی خوارەوە بە چوار تاب. داتای هەر تابێک یەکەم جار کە پێویست بێت دادەگیرێت.

| `WordInfoKind` | ناوەڕۆک |
| --- | --- |
| `recitations` | قیرائاتە دەگانەکە |
| `tasreef` | سەرف (taṣrīf) |
| `eerab` | ئیعراب (iʿrāb) |
| `meaning` | واتای وشەکان |

```dart
final quran = QuranLibrary();

// Open the sheet
await quran.showWordInfoByNumbers(
  context: context,
  surahNumber: 1,
  ayahNumber: 1,
  wordNumber: 1,
  initialKind: WordInfoKind.recitations,
  isDark: true,
);
// or with a WordRef
await quran.showWordInfo(
  context: context,
  ref: const WordRef(surahNumber: 1, ayahNumber: 1, wordNumber: 1),
);

// Download ahead of time
if (!quran.isWordInfoKindDownloaded(WordInfoKind.eerab)) {
  await quran.downloadWordInfoKind(kind: WordInfoKind.eerab);
}

// Download state
quran.isPreparingDownloadWordInfo;
quran.isDownloadingWordInfo;
quran.downloadingWordInfoKind;   // WordInfoKind?
quran.wordInfoDownloadProgress;  // 0.0 – 1.0
```

پەڕەکە بە `wordInfoBottomSheetStyle: WordInfoBottomSheetStyle.defaults(isDark: isDark, context: context)` تایبەت بکە.

---
