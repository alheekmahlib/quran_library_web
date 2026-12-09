---
title: "Pemeriksaan Tilawah dengan AI (Tasmee)"
order: 19
anchor: "ai-recitation-checking-tasmee"
version: "5.2.0"
sourceHash: "0977c9cfee4b"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Pemeriksaan hafalan berbasis AI. Aktifkan mode Tasmeeʿ dari tombol mikrofon di bilah atas. Kata-kata di halaman disembunyikan (nomor akhir ayat tetap terlihat), kontrol audio menyingkir, dan muncul bilah rekam/berhenti.

Saat pengguna membaca, kata-kata ditampilkan satu per satu. Kata saat ini disorot, dan setiap kata berubah hijau (benar) atau merah (salah) setelah diucapkan sepenuhnya. Berhenti akan membuka lembar hasil yang mencantumkan kesalahan tajwid, pelafalan, dan harakat, dengan fonem yang diharapkan dan yang dibaca berdampingan.

## Mesin {#engines}

| Mesin | Kata tampil langsung | Internet |
| --- | --- | --- |
| **Offline (bawaan)**: Quran-Lab Zipformer v3.1 melalui `sherpa_onnx` | ✅ | Diperlukan sekali, untuk mengunduh model 73 MB saat pertama digunakan (tidak pernah disertakan). Setelah itu berfungsi sepenuhnya offline. |
| **Server**: [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (hasil setelah berhenti) | Selalu diperlukan |

Pilihan mesin, URL server, dan unduhan model dikelola dari lembar pengaturan (⚙) di dalam mode Tasmeeʿ dan disimpan otomatis.

## Warna kesalahan {#error-colors}

Setiap kata yang ditampilkan mendapat garis bawah berwarna yang digambar oleh mesin teks:

- **Hijau**: benar.
- **Ungu**: kesalahan tajwid (mad, syaddah, qalqalah, ghunnah, ikhfa').
- **Merah**: kesalahan pelafalan (huruf salah, berlebih, atau hilang).
- **Oranye**: kesalahan harakat.

Warna diklasifikasikan secara langsung selama tilawah. Evaluasi akhir setelah berhenti lebih diutamakan dan memperhalusnya.

> **Catatan:** koreksi otomatis bisa salah dan tidak menggantikan guru yang mumpuni. Akurasinya lebih rendah untuk anak di bawah 12 tahun. (Pemberitahuan ini diwajibkan oleh lisensi model [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio).)

## Mulai cepat {#quick-start}

Tasmeeʿ sudah terpasang di `QuranLibraryScreen`. Anda hanya perlu [izin platform](../platform-setup/).

```dart
QuranLibraryScreen(parentContext: context);

// Optional: download the offline model ahead of first use
if (!await TasmeeModelService().isModelReady()) {
  await TasmeeModelService().downloadModel(onProgress: (p) => debugPrint('$p'));
}
```

## Kontrol terprogram (`TasmeeCtrl`) {#programmatic-control-tasmeectrl}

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

### Status reaktif (berfungsi di dalam `Obx`) {#reactive-state-works-inside-obx}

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

## Membaca hasil {#reading-the-result}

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

## Permukaan antarmuka & tema {#ui-surfaces--theming}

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

Semua visual Tasmeeʿ (bilah kontrol, lembar-lembar, setiap label, warna kata tersembunyi, dan warna penilaian seperti `correctColor`, `tajweedErrorColor`, `normalErrorColor`, dan `tashkeelErrorColor`) berasal dari `TasmeeStyle`. Untuk menyediakannya, bungkus layar dengan `TasmeeTheme`:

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

Jika Anda membuat kontrol Tasmeeʿ sendiri, berikan `isShowTasmeeControl: false` ke `QuranLibraryScreen`.

<details>
<summary><strong>API mesin tingkat rendah</strong> (integrasi kustom tanpa antarmuka)</summary>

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
