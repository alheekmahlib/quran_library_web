---
title: "Audio por palabra (palabra a palabra)"
order: 4
anchor: "word-audio-word-by-word"
version: "5.0.1"
sourceHash: "625ab8800e82"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Activa el audio de palabras para escuchar palabras sueltas o todas las palabras de una aleya seguidas. {#enable-word-audio-playback-to-hear-individual-words-or-all-words-of-an-ayah-sequentially}

```dart
// Initialize word audio (call once after QuranLibrary.init())
QuranLibrary.initWordAudio();
```

## Reproducir una sola palabra {#play-a-single-word}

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

## Reproducir todas las palabras de una aleya {#play-all-words-of-an-ayah}

```dart
// Play all words of an ayah sequentially
await QuranLibrary().playAyahWordsAudioByNumbers(
  surahNumber: 1,
  ayahNumber: 1,
);
```

## Detener y estado {#stop--state}

```dart
// Stop playback
await QuranLibrary().stopWordAudio();

// Check state
bool isPlaying = QuranLibrary().isWordAudioPlaying;
bool isLoading = QuranLibrary().isWordAudioLoading;
bool isAyahMode = QuranLibrary().isPlayingAyahWords;
int wordCount = QuranLibrary().getAyahWordCount(surahNumber: 1, ayahNumber: 1);
```

> **Nota:** los botones de audio también aparecen automáticamente en la hoja inferior de información de la palabra cuando el audio de palabras está inicializado.
