---
title: "Word Info"
order: 13
anchor: "word-info"
version: "5.2.0"
sourceHash: "1d1a6914506d"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

Tap any word in the Mushaf (when `enableWordSelection` is on) to open a bottom sheet with four tabs. Each tab's data is downloaded the first time it's needed.

| `WordInfoKind` | Content |
| --- | --- |
| `recitations` | The ten qirāʾāt |
| `tasreef` | Morphology (taṣrīf) |
| `eerab` | Grammar (iʿrāb) |
| `meaning` | Word meanings |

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

Customize the sheet with `wordInfoBottomSheetStyle: WordInfoBottomSheetStyle.defaults(isDark: isDark, context: context)`.

---
