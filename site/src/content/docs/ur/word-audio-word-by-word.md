---
title: "لفظ کی آڈیو (لفظ بہ لفظ)"
order: 14
anchor: "word-audio-word-by-word"
version: "5.2.0"
sourceHash: "d3f58ec5d9d5"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`init()` کے بعد ایک بار `QuranLibrary.initWordAudio()` کال کریں۔ یہ ایک عوامی CDN استعمال کرتا ہے اور کسی تصدیق کی ضرورت نہیں۔ شروع ہونے کے بعد پلے بٹن لفظ کی معلومات کی شیٹ میں بھی نظر آتے ہیں۔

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
