---
title: "শব্দের অডিও (শব্দে শব্দে)"
order: 14
anchor: "word-audio-word-by-word"
version: "5.2.0"
sourceHash: "d3f58ec5d9d5"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`init()`-এর পরে একবার `QuranLibrary.initWordAudio()` কল করুন। এটি একটি পাবলিক CDN ব্যবহার করে এবং কোনো প্রমাণীকরণ লাগে না। চালু হওয়ার পরে শব্দের তথ্যের শিটেও প্লে বোতাম দেখা যায়।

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
