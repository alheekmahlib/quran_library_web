---
title: "Semakan Bacaan dengan AI (Tasmee)"
order: 19
anchor: "ai-recitation-checking-tasmee"
version: "5.2.0"
sourceHash: "0977c9cfee4b"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Semakan hafazan berkuasa AI. Hidupkan mod Tasmeeʿ dari butang mikrofon di bar atas. Perkataan pada halaman disembunyikan (nombor akhir ayat kekal kelihatan), kawalan audio diketepikan, dan bar rakam/henti muncul.

Semasa pengguna membaca, perkataan didedahkan satu demi satu. Perkataan semasa diserlahkan, dan setiap perkataan bertukar hijau (betul) atau merah (salah) setelah disebut sepenuhnya. Berhenti akan membuka helaian keputusan yang menyenaraikan kesalahan tajwid, sebutan dan baris, dengan fonem yang dijangka dan yang dibaca bersebelahan.

## Enjin {#engines}

| Enjin | Pendedahan perkataan secara langsung | Internet |
| --- | --- | --- |
| **Luar talian (lalai)**: Quran-Lab Zipformer v3.1 melalui `sherpa_onnx` | ✅ | Diperlukan sekali, untuk memuat turun model 73 MB pada penggunaan pertama (tidak pernah disertakan). Selepas itu ia berfungsi sepenuhnya di luar talian. |
| **Pelayan**: [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (keputusan selepas berhenti) | Sentiasa diperlukan |

Pilihan enjin, URL pelayan dan muat turun model diurus dari helaian tetapan (⚙) di dalam mod Tasmeeʿ dan disimpan secara automatik.

## Warna kesalahan {#error-colors}

Setiap perkataan yang didedahkan mendapat garis bawah berwarna yang dilukis oleh enjin teks:

- **Hijau**: betul.
- **Ungu**: kesalahan tajwid (mad, syaddah, qalqalah, ghunnah, ikhfa').
- **Merah**: kesalahan sebutan (huruf salah, berlebihan atau tertinggal).
- **Oren**: kesalahan baris.

Warna dikelaskan secara langsung semasa bacaan. Penilaian akhir selepas berhenti diutamakan dan memperhalusinya.

> **Nota:** pembetulan automatik boleh tersilap dan tidak menggantikan guru yang bertauliah. Ketepatannya lebih rendah bagi kanak-kanak di bawah 12 tahun. (Notis ini diwajibkan oleh lesen model [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio).)

## Mula pantas {#quick-start}

Tasmeeʿ terbina dalam `QuranLibraryScreen`. Anda hanya memerlukan [kebenaran platform](../platform-setup/).

```dart
QuranLibraryScreen(parentContext: context);

// Optional: download the offline model ahead of first use
if (!await TasmeeModelService().isModelReady()) {
  await TasmeeModelService().downloadModel(onProgress: (p) => debugPrint('$p'));
}
```

## Kawalan secara program (`TasmeeCtrl`) {#programmatic-control-tasmeectrl}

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

### Keadaan reaktif (berfungsi di dalam `Obx`) {#reactive-state-works-inside-obx}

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

## Membaca keputusan {#reading-the-result}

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

## Permukaan antara muka & tema {#ui-surfaces--theming}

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

Semua visual Tasmeeʿ (bar kawalan, helaian, setiap label, warna perkataan tersembunyi dan warna keputusan seperti `correctColor`, `tajweedErrorColor`, `normalErrorColor` dan `tashkeelErrorColor`) datang daripada `TasmeeStyle`. Untuk menyediakannya, balut skrin dengan `TasmeeTheme`:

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

Jika anda membina kawalan Tasmeeʿ sendiri, hantar `isShowTasmeeControl: false` kepada `QuranLibraryScreen`.

<details>
<summary><strong>API enjin peringkat rendah</strong> (integrasi tersuai tanpa antara muka)</summary>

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
