---
title: "Kelime Bilgisi"
order: 13
anchor: "word-info"
version: "5.2.0"
sourceHash: "1d1a6914506d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Mushaftaki herhangi bir kelimeye dokunarak (`enableWordSelection` açıkken) dört sekmeli bir alt sayfa açın. Her sekmenin verisi ilk ihtiyaç duyulduğunda indirilir.

| `WordInfoKind` | İçerik |
| --- | --- |
| `recitations` | On kıraat |
| `tasreef` | Sarf (taṣrīf) |
| `eerab` | İ'rab (iʿrāb) |
| `meaning` | Kelime anlamları |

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

Sayfayı `wordInfoBottomSheetStyle: WordInfoBottomSheetStyle.defaults(isDark: isDark, context: context)` ile özelleştirin.

---
