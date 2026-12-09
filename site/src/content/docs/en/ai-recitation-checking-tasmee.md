---
title: "AI Recitation Checking (Tasmee)"
order: 19
anchor: "ai-recitation-checking-tasmee"
version: "5.2.0"
sourceHash: "0977c9cfee4b"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

AI-powered memorization checking. Toggle Tasmeeʿ mode from the microphone button in the top bar. The page's words are hidden (the ayah-end numbers stay visible), the audio controls step aside, and a record/stop bar appears.

While the user recites, the words are revealed one by one. The current word is highlighted, and each word turns green (correct) or red (incorrect) once it has been fully pronounced. Stopping opens a results sheet that lists tajweed, pronunciation, and tashkeel errors, with the expected and recited phonemes side by side.

## Engines

| Engine | Live word reveal | Internet |
| --- | --- | --- |
| **Offline (default)**: Quran-Lab Zipformer v3.1 via `sherpa_onnx` | ✅ | Needed once, to download a 73 MB model on first use (never bundled). After that it works fully offline. |
| **Server**: [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (results after stopping) | Always required |

The engine choice, server URL, and model download are managed from the settings sheet (⚙) inside Tasmeeʿ mode and saved automatically.

## Error colors

Each revealed word gets a colored underline drawn by the text engine:

- **Green**: correct.
- **Purple**: tajweed error (madd, shadda, qalqalah, ghunnah, ikhfāʾ).
- **Red**: pronunciation error (wrong, extra, or missing letter).
- **Orange**: tashkeel error.

The colors are classified live during recitation. The final evaluation after stopping takes precedence and refines them.

> **Note:** automatic correction can be wrong and does not replace a qualified teacher. Accuracy is lower for children under 12. (This notice is required by the [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio) model license.)

## Quick start

Tasmeeʿ is built into `QuranLibraryScreen`. You only need the [platform permissions](https://github.com/alheekmahlib/quran_library/blob/main/../platform-setup/).

```dart
QuranLibraryScreen(parentContext: context);

// Optional: download the offline model ahead of first use
if (!await TasmeeModelService().isModelReady()) {
  await TasmeeModelService().downloadModel(onProgress: (p) => debugPrint('$p'));
}
```

## Programmatic control (`TasmeeCtrl`)

```dart
final tasmee = TasmeeCtrl.instance;

// Mode
await tasmee.enterTasmeeMode();   // hides the words, stops audio and auto-scroll
tasmee.toggleTasmeeMode();
tasmee.exitTasmeeMode();

// Recording
await tasmee.startRecording();    // prepares the engine, then starts live tracking
await tasmee.stopRecording();     // evaluates and opens the results sheet
await tasmee.retryTasmee();       // hides everything again and restarts on the same page

// Show all words temporarily without leaving the mode (the eye button)
tasmee.toggleShowAllWords();

// Engine settings (saved)
tasmee.setEngineMode(TasmeeEngineMode.offline); // default
tasmee.setEngineMode(TasmeeEngineMode.online);
tasmee.setServerUrl('http://localhost:8001');
final ok = await tasmee.testServerConnection();
await tasmee.downloadModelIfNeeded(); // progress in state.modelDownloadProgress
```

### Reactive state (works inside `Obx`)

```dart
final s = tasmee.state;
s.isTasmeeMode.value;          // bool
tasmee.isRecording;            // bool
tasmee.isProcessing;           // bool: evaluating after stop
s.completedWords.value;        // int
s.totalWords.value;            // int
s.lastResult.value;            // RecitationResult?
s.lastError.value;             // String
s.isModelReady.value;          // bool
s.modelDownloadProgress.value; // 0.0 – 1.0

// The status of each word, keyed by '$ayahUq:$wordNumber' (wordNumber starts at 1)
final status = tasmee.wordStatusOf('12:3'); // hidden | current | correct | incorrect
```

## Reading the result

```dart
final RecitationResult? result = tasmee.state.lastResult.value;

result?.hasMatch;          // was a match found in the Qur'an?
result?.isFullyCorrect;    // no errors at all?
result?.start;             // SurahAyahPosition (suraIdx / ayaIdx)
result?.errors;            // List<RecitationError>
result?.tajweedErrors;
result?.normalErrors;      // wrong-letter pronunciation
result?.tashkeelErrors;
result?.predictedPhonemes; // what was actually recited

for (final e in result?.errors ?? const <RecitationError>[]) {
  e.description;  // a ready-to-show Arabic description
  e.wordText;     // the affected word (or null)
  e.expectedPh;   // expected phoneme
  e.predictedPh;  // recited phoneme
  e.suraIdx; e.ayaIdx;
  e.wordIdx;      // index of the word within the ayah, starting at 0
}
```

## UI surfaces & theming

```dart
// Control bar (replaces the ayah audio bar in Tasmeeʿ mode)
TasmeeControlWidget(isDark: false);

// Sheets (they also open automatically)
await showTasmeeResultSheet(context: context, isDark: false);
await showTasmeeSettingsSheet(context: context, isDark: false);

// Top-bar entry point
QuranTopBarStyle.defaults(isDark: false, context: context)
    .copyWith(showTasmeeButton: true, tasmeeIconPath: 'assets/svg/mic.svg');
```

All Tasmeeʿ visuals (the control bar, the sheets, every label, the hidden-word color, and the verdict colors such as `correctColor`, `tajweedErrorColor`, `normalErrorColor`, and `tashkeelErrorColor`) come from `TasmeeStyle`. To provide one, wrap the screen in a `TasmeeTheme`:

```dart
TasmeeTheme(
  // Start from TasmeeStyle.defaults(isDark: isDark, context: context),
  // or build your own; any color left null falls back to the defaults.
  style: const TasmeeStyle(
    correctColor: Colors.teal,
    tajweedErrorColor: Colors.purple,
    normalErrorColor: Colors.red,
    tashkeelErrorColor: Colors.orange,
  ),
  child: QuranLibraryScreen(parentContext: context),
)
```

If you build your own Tasmeeʿ controls, pass `isShowTasmeeControl: false` to `QuranLibraryScreen`.

<details>
<summary><strong>Low-level engine API</strong> (custom integrations without the UI)</summary>

```dart
// ── Offline (default) ───────────────────────────
await Recitation.initZipformer(); // the model is downloaded separately

// ── Or online ───────────────────────────────────
Recitation.init(serverUrl: 'http://localhost:8001');

final healthy = await Recitation.isEngineHealthy();
final offline = Recitation.isOffline;
final url = Recitation.serverUrl;

// ── Page session (live; offline engine only) ────
final range = TasmeeReferenceStore.instance.buildRange([
  (suraIdx: 1, ayaIdx: 1),
  (suraIdx: 1, ayaIdx: 2),
]);
final session = Recitation.createSession(range: range);
session.onWordDone = (verseIdx, wordIdx, kind, mistake) {
  // kind: TasmeeErrorKind verdict, mistake: TasmeeWordMistake? detail
};
session.onRangeComplete = () => debugPrint('Range completed');
await session.startLive();
final result = await session.stopLive();

// ── Single-ayah session (batch; both engines) ───
final s2 = Recitation.createSession(suraIdx: 1, ayaIdx: 1);
await s2.start();
final r2 = await s2.stop();

// ── Model & reference ───────────────────────────
final model = TasmeeModelService();
await model.isModelReady();   // exists and is valid (> 60 MB)
await model.downloadModel(onProgress: (p) {});
await model.deleteModel();
debugPrint(kZipformerModelUrl);

final store = TasmeeReferenceStore.instance;
await store.load();
final text = store.reference?.getReference(suraIdx: 1, ayaIdx: 1)?.uthmani;

// The pure tracker behind the live word reveal (testable on its own)
final tracker = RangeLiveTracker(
  range: store.buildRange([(suraIdx: 1, ayaIdx: 1)])!,
  onWordDone: (v, w, kind, mistake) {},
  onRangeComplete: () {},
);
```

</details>

---
