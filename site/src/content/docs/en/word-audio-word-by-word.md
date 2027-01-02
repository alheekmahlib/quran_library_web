---
title: "Word Audio (Word-by-Word)"
order: 15
anchor: "word-audio-word-by-word"
version: "6.0.3"
sourceHash: "d3f58ec5d9d5"
---
<!-- مولَّد من README quran_library 6.0.3 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

Call `QuranLibrary.initWordAudio()` once after `init()`. It uses a public CDN and needs no authentication. Once initialized, play buttons also appear in the word-info sheet.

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
