---
title: "Kelime sesi (kelime kelime)"
order: 4
anchor: "word-audio-word-by-word"
version: "5.0.1"
sourceHash: "625ab8800e82"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Tek tek kelimeleri ya da bir ayetin tüm kelimelerini sırayla dinlemek için kelime sesini etkinleştirin. {#enable-word-audio-playback-to-hear-individual-words-or-all-words-of-an-ayah-sequentially}

```dart
// Initialize word audio (call once after QuranLibrary.init())
QuranLibrary.initWordAudio();
```

## Tek bir kelimeyi oynatma {#play-a-single-word}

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

## Bir ayetin tüm kelimelerini oynatma {#play-all-words-of-an-ayah}

```dart
// Play all words of an ayah sequentially
await QuranLibrary().playAyahWordsAudioByNumbers(
  surahNumber: 1,
  ayahNumber: 1,
);
```

## Durdurma ve durum {#stop--state}

```dart
// Stop playback
await QuranLibrary().stopWordAudio();

// Check state
bool isPlaying = QuranLibrary().isWordAudioPlaying;
bool isLoading = QuranLibrary().isWordAudioLoading;
bool isAyahMode = QuranLibrary().isPlayingAyahWords;
int wordCount = QuranLibrary().getAyahWordCount(surahNumber: 1, ayahNumber: 1);
```

> **Not:** Kelime sesi başlatıldığında ses düğmeleri, kelime bilgisi alt sayfasında da otomatik olarak görünür.
