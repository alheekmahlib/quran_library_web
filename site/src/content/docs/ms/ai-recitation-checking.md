---
title: "Semakan bacaan dengan AI (التسميع)"
order: 8
anchor: "ai-recitation-checking-التسميع"
version: "5.0.1"
sourceHash: "1872493d9a27"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Semakan hafazan berkuasa AI: hidupkan mod tasmi' dari bar atas al-Quran (butang mikrofon). Perkataan pada
halaman disembunyikan (nombor hujung ayat kekal kelihatan), audio dan kawalan lain berundur, dan bar
rakam/henti mengambil alih. Semasa anda membaca, perkataan didedahkan secara beransur-ansur: perkataan semasa
diserlahkan, dan setiap perkataan yang selesai diwarnakan hijau (betul) atau merah (salah) selepas disebut
sepenuhnya. Apabila dihentikan, helaian bawah keputusan dibuka dan menyenaraikan kesilapan tajwid / sebutan /
baris berserta fonem yang dijangka berbanding fonem yang dibaca.

Dua enjin disokong:

| Enjin | Pendedahan perkataan secara langsung | Internet |
| --- | --- | --- |
| **Luar talian (lalai)** — Quran-Lab zipformer v3.1 melalui `sherpa_onnx` | ✅ | Sekali sahaja — model 73MB dimuat turun pada penggunaan pertama (tidak sekali-kali dibundel dalam aset), kemudian tasmi' berfungsi sepenuhnya di luar talian |
| **Pelayan** — [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (keputusan selepas henti) | Diperlukan |

Pilihan enjin, URL pelayan dan muat turun model diurus dari helaian tetapan dalam mod (⚙) dan disimpan secara
automatik. Mod pelayan memproses secara kelompok: perkataan muncul bersama keputusan selepas dihentikan.

**Garis bawah mengikut jenis kesilapan:** setiap perkataan yang didedahkan diberi garis bawah berwarna yang
dilukis oleh enjin teks (berfungsi dengan fon mushaf COLR): hijau untuk perkataan yang betul, dan — semasa
membaca — warna yang dikelaskan secara langsung untuk kesilapan: **ungu untuk tajwid**
(mad/syaddah/qalqalah/ghunnah/ikhfa'), **merah untuk sebutan** (huruf salah/lebih/tertinggal), **jingga untuk
baris**. Penilaian akhir selepas henti adalah yang muktamad dan memperhalus pengelasan. Semua warna boleh
disesuaikan melalui `TasmeeStyle.correctColor`, `tajweedErrorColor`, `normalErrorColor` dan
`tashkeelErrorColor`.

> **Nota:** pembetulan automatik boleh tersilap dan tidak menggantikan guru bertauliah; ketepatannya lebih
> rendah bagi kanak-kanak bawah 12 tahun. (Dikehendaki oleh lesen model
> [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio).)

## Kawalan pengaturcaraan (TasmeeCtrl) {#programmatic-control-tasmeectrl}

Semua yang dilakukan oleh antara muka tasmi' tersedia secara pengaturcaraan melalui `TasmeeCtrl.instance`:

## Hidupkan/matikan mod tasmi' {#toggle-tasmee-mode}

```dart
final tasmee = TasmeeCtrl.instance;

// Enter tasmee mode (hides the current page's words, stops audio/auto-scroll)
await tasmee.enterTasmeeMode();

// Or toggle (enter if idle, exit if active)
tasmee.toggleTasmeeMode();

// Exit and restore the normal view
tasmee.exitTasmeeMode();
```

## Rakam dan nilai {#record--evaluate}

```dart
// Start recording (prepares the engine — downloads the model on first
// offline use — then streams live word tracking)
await tasmee.startRecording();

// Stop, evaluate, and open the results bottom sheet
await tasmee.stopRecording();

// Re-hide everything and start over on the same page
await tasmee.retryTasmee();
```

## Intai halaman dan keadaan {#peek-at-the-page--state}

```dart
// Temporarily show all words while staying in tasmee mode (the eye button)
tasmee.toggleShowAllWords();

// Read the reactive state (usable inside Obx)
final s = tasmee.state;
bool active = s.isTasmeeMode.value;          // tasmee mode on?
bool recording = tasmee.isRecording;         // recording now?
bool processing = tasmee.isProcessing;       // evaluating after stop?
int done = s.completedWords.value;           // completed words so far
int total = s.totalWords.value;              // words on the page
RecitationResult? result = s.lastResult.value; // last evaluation
String error = s.lastError.value;            // last error message
bool modelReady = s.isModelReady.value;      // offline model on disk?
double progress = s.modelDownloadProgress.value; // 0.0 – 1.0
```

## Semak status perkataan {#word-status-lookup}

Status tasmi' setiap perkataan dikunci dengan `'$ayahUq:$wordNumber'` (wordNumber bermula dari 1, sepadan
dengan `WordRef`/`QpcV4WordSegment`):

```dart
final status = tasmee.wordStatusOf('$12:3');
// TasmeeWordStatus.hidden | current | correct | incorrect
```

## Tetapan enjin {#engine-settings}

```dart
// Choose the engine (persisted via GetStorage)
tasmee.setEngineMode(TasmeeEngineMode.offline); // zipformer (default)
tasmee.setEngineMode(TasmeeEngineMode.online);  // quran-muaalem server

// Server mode: set and verify the server URL
tasmee.setServerUrl('http://localhost:8001');
final ok = await tasmee.testServerConnection();

// Pre-download the offline model ahead of first use
final ready = await TasmeeModelService().isModelReady();
if (!ready) {
  await tasmee.downloadModelIfNeeded(); // progress in state.modelDownloadProgress
  // or directly:
  // await TasmeeModelService().downloadModel(onProgress: (p) => print(p));
}
```

## API enjin aras rendah {#low-level-engine-api}

Untuk integrasi tersuai (tanpa antara muka), enjin yang dialihkan boleh digunakan secara terus:

```dart
// ── Offline (default) ─────────────────────────────────────────
await Recitation.initZipformer(); // model auto-resolved/downloaded separately

// ── Or online (quran-muaalem server) ──────────────────────────
Recitation.init(serverUrl: 'http://localhost:8001');

// Health & readiness
final healthy = await Recitation.isEngineHealthy();
final offline = Recitation.isOffline; // true for zipformer
final url = Recitation.serverUrl;

// ── Session: whole current page (what the UI uses) ────────────
final range = TasmeeReferenceStore.instance.buildRange([
  (suraIdx: 1, ayaIdx: 1),
  (suraIdx: 1, ayaIdx: 2),
]);
final session = Recitation.createSession(range: range);

// Live streaming (offline engine only): word-by-word callbacks
session.onWordDone = (verseIdx, wordIdx, correct) {
  // fired when a word is fully pronounced, with its verdict
};
session.onRangeComplete = () => print('page completed');
await session.startLive();
// ... user recites; session.currentVerseIdx / currentWordIdx update live
final result = await session.stopLive();

// ── Session: single ayah (batch — works on both engines) ──────
final s2 = Recitation.createSession(suraIdx: 1, ayaIdx: 1);
await s2.start();            // records WAV then evaluates on stop
final r2 = await s2.stop();
print(r2?.errors);           // List<RecitationError>
```

## Membaca keputusan {#reading-the-result}

```dart
final result = session.result.value; // RecitationResult?

result?.hasMatch;        // was a match found in the Quran?
result?.isFullyCorrect;  // no errors at all?
result?.start;           // SurahAyahPosition (suraIdx/ayaIdx)
result?.errors;          // all RecitationError items
result?.tajweedErrors;   // tajweed-only
result?.normalErrors;    // wrong-letter pronunciation
result?.tashkeelErrors;  // haraka mistakes
result?.predictedPhonemes; // what the user actually recited

// Each error:
for (final e in result?.errors ?? <RecitationError>[]) {
  e.description;   // ready-to-show Arabic description
  e.wordText;      // the affected Quranic word (or null)
  e.expectedPh;    // expected phoneme
  e.predictedPh;   // recited phoneme
  e.suraIdx;       // position (offline range mode)
  e.ayaIdx;
  e.wordIdx;       // 0-based word index within the ayah
}
```

## Butiran dalaman model dan rujukan {#model--reference-internals}

```dart
// Model file management (73MB ONNX — runtime download, never bundled)
final model = TasmeeModelService();
await model.isModelReady();     // exists & valid (> 60MB)
await model.downloadModel(onProgress: (p) {});
await model.deleteModel();
print(kZipformerModelUrl);      // the GitHub release URL

// Shared phoneme reference (used to build page ranges)
final store = TasmeeReferenceStore.instance;
await store.load();             // loads tokens + full-Quran reference once
final verseText = store.reference?.getReference(suraIdx: 1, ayaIdx: 1)?.uthmani;
final pageRange = store.buildRange([(suraIdx: 1, ayaIdx: 1)]);

// Pure tracker (what powers the live word reveal) — testable standalone
final tracker = RangeLiveTracker(
  range: pageRange!,
  onWordDone: (v, w, correct) {},
  onRangeComplete: () {},
);
```

## Permukaan antara muka dan tema {#ui-surfaces--theming}

```dart
// Control bar (replaces the ayah audio bar inside tasmee mode)
TasmeeControlWidget(isDark: false);

// Bottom sheets (also open automatically after each evaluation)
await showTasmeeResultSheet(context: context, isDark: false);
await showTasmeeSettingsSheet(context: context, isDark: false);

// Top bar entry point
QuranTopBarStyle(showTasmeeButton: true, tasmeeIconPath: myMicSvg);
```

Semuanya boleh disesuaikan melalui `TasmeeStyle` (bar kawalan, helaian keputusan/tetapan, setiap label untuk
i18n, warna sembunyi, warna keputusan) yang disuntik melalui `QuranLibraryTheme(tasmeeStyle: ...)` atau dibaca
daripada `TasmeeTheme.of(context)`.


## Kebenaran yang diperlukan daripada aplikasi hos {#permissions-required-from-the-host-app}

Pakej ini sudah menggabungkan `RECORD_AUDIO` ke dalam manifest Android. Aplikasi iOS/macOS mesti
mengisytiharkan penggunaan mikrofon sendiri:

`ios/Runner/Info.plist`:

```xml
<key>NSMicrophoneUsageDescription</key>
<string>يستخدم التطبيق الميكروفون لتسجيل تسميعك والتحقق من قراءتك.</string>
```

`macos/Runner/DebugProfile.entitlements` dan `Release.entitlements`:

```xml
<key>com.apple.security.device.audio-input</key>
<true/>
```

## Mula pantas {#quick-start}

```dart
// The button lives in the default Quran top bar — nothing else to wire.
QuranLibraryScreen(isDark: false);

// Optional: pre-download the offline model ahead of first use.
final ready = await TasmeeModelService().isModelReady();
if (!ready) {
  await TasmeeModelService().downloadModel();
}
```

> Butang tasmi' disembunyikan secara automatik di web — mikrofon dan model luar talian tidak disokong di sana.
