---
title: "Información de palabras"
order: 13
anchor: "word-info"
version: "5.2.0"
sourceHash: "1d1a6914506d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Toca cualquier palabra del Mushaf (con `enableWordSelection` activado) para abrir una hoja inferior con cuatro pestañas. Los datos de cada pestaña se descargan la primera vez que se necesitan.

| `WordInfoKind` | Contenido |
| --- | --- |
| `recitations` | Las diez qirāʾāt |
| `tasreef` | Morfología (taṣrīf) |
| `eerab` | Gramática (iʿrāb) |
| `meaning` | Significados de las palabras |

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

Personaliza la hoja con `wordInfoBottomSheetStyle: WordInfoBottomSheetStyle.defaults(isDark: isDark, context: context)`.

---
