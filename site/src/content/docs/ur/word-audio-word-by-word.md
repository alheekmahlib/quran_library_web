---
title: "لفظی آڈیو (لفظ بہ لفظ)"
order: 4
anchor: "word-audio-word-by-word"
version: "5.0.1"
sourceHash: "625ab8800e82"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## الگ الگ الفاظ یا کسی آیت کے تمام الفاظ کو ترتیب سے سننے کے لیے لفظی آڈیو فعال کریں۔ {#enable-word-audio-playback-to-hear-individual-words-or-all-words-of-an-ayah-sequentially}

```dart
// Initialize word audio (call once after QuranLibrary.init())
QuranLibrary.initWordAudio();
```

## ایک لفظ چلانا {#play-a-single-word}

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

## آیت کے تمام الفاظ چلانا {#play-all-words-of-an-ayah}

```dart
// Play all words of an ayah sequentially
await QuranLibrary().playAyahWordsAudioByNumbers(
  surahNumber: 1,
  ayahNumber: 1,
);
```

## روکنا اور حالت {#stop--state}

```dart
// Stop playback
await QuranLibrary().stopWordAudio();

// Check state
bool isPlaying = QuranLibrary().isWordAudioPlaying;
bool isLoading = QuranLibrary().isWordAudioLoading;
bool isAyahMode = QuranLibrary().isPlayingAyahWords;
int wordCount = QuranLibrary().getAyahWordCount(surahNumber: 1, ayahNumber: 1);
```

> **نوٹ:** جب لفظی آڈیو initialize ہو تو آڈیو بٹن لفظ کی معلومات والی نچلی شیٹ میں بھی خود بخود ظاہر ہوتے ہیں۔
