---
title: "دەنگی وشەکان (وشە بە وشە)"
order: 4
anchor: "word-audio-word-by-word"
version: "5.0.1"
sourceHash: "625ab8800e82"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## لێدانی دەنگی وشەکان چالاک بکە بۆ بیستنی وشەی جیاجیا یان هەموو وشەکانی ئایەتێک بە ڕیز. {#enable-word-audio-playback-to-hear-individual-words-or-all-words-of-an-ayah-sequentially}

```dart
// Initialize word audio (call once after QuranLibrary.init())
QuranLibrary.initWordAudio();
```

## لێدانی یەک وشە {#play-a-single-word}

```dart
// Play word audio using WordRef
await QuranLibrary().playWordAudio(
  ref: const WordRef(surahNumber: 1, ayahNumber: 1, wordNumber: 1),
);

// Or using numbers directly
await QuranLibrary().playWordAudioByNumbers(
  surahNumber: 1,
  ayahNumber: 1,
  wordNumber: 1,
);
```

## لێدانی هەموو وشەکانی ئایەتێک {#play-all-words-of-an-ayah}

```dart
// Play all words of an ayah sequentially
await QuranLibrary().playAyahWordsAudioByNumbers(
  surahNumber: 1,
  ayahNumber: 1,
);
```

## وەستاندن و دۆخ {#stop--state}

```dart
// Stop playback
await QuranLibrary().stopWordAudio();

// Check state
bool isPlaying = QuranLibrary().isWordAudioPlaying;
bool isLoading = QuranLibrary().isWordAudioLoading;
bool isAyahMode = QuranLibrary().isPlayingAyahWords;
int wordCount = QuranLibrary().getAyahWordCount(surahNumber: 1, ayahNumber: 1);
```

> **تێبینی:** کاتێک دەنگی وشەکان ئامادە کرابێت، دوگمەکانی دەنگ خۆکارانە لە پەڕەی خوارەوەی زانیاریی وشەشدا دەردەکەون.
