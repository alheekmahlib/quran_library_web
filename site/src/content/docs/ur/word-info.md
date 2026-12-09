---
title: "لفظ کی معلومات"
order: 13
anchor: "word-info"
version: "5.2.0"
sourceHash: "1d1a6914506d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

مصحف میں کسی بھی لفظ پر ٹیپ کریں (جب `enableWordSelection` آن ہو) تاکہ چار ٹیبز والی نیچے کی شیٹ کھلے۔ ہر ٹیب کا ڈیٹا پہلی بار ضرورت پڑنے پر ڈاؤن لوڈ ہوتا ہے۔

| `WordInfoKind` | مواد |
| --- | --- |
| `recitations` | قراءاتِ عشرہ |
| `tasreef` | صرف (taṣrīf) |
| `eerab` | اعراب (iʿrāb) |
| `meaning` | الفاظ کے معانی |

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

شیٹ کو `wordInfoBottomSheetStyle: WordInfoBottomSheetStyle.defaults(isDark: isDark, context: context)` سے حسبِ ضرورت بنائیں۔

---
