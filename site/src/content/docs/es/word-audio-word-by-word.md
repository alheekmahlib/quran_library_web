---
title: "Audio de palabras (palabra por palabra)"
order: 14
anchor: "word-audio-word-by-word"
version: "5.2.0"
sourceHash: "d3f58ec5d9d5"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Llama a `QuranLibrary.initWordAudio()` una vez después de `init()`. Usa una CDN pública y no necesita autenticación. Una vez inicializado, los botones de reproducción también aparecen en la hoja de información de la palabra.

```dart
final quran = QuranLibrary();

// A single word (calling it again on the same word stops it)
await quran.playWordAudioByNumbers(surahNumber: 1, ayahNumber: 1, wordNumber: 1);
await quran.playWordAudio(ref: const WordRef(surahNumber: 1, ayahNumber: 1, wordNumber: 1));

// Every word of an ayah, in order
await quran.playAyahWordsAudioByNumbers(surahNumber: 1, ayahNumber: 1);

// Stop
await quran.stopWordAudio();

// State
quran.isWordAudioInitialized;
quran.isWordAudioPlaying;
quran.isWordAudioLoading;
quran.isPlayingAyahWords;
quran.currentPlayingWordRef;  // WordRef?
quran.getAyahWordCount(surahNumber: 1, ayahNumber: 1);
```

---
