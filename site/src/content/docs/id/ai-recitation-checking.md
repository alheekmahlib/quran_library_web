---
title: "Pemeriksaan bacaan dengan AI (التسميع)"
order: 8
anchor: "ai-recitation-checking-التسميع"
version: "5.0.1"
sourceHash: "1872493d9a27"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Pemeriksaan hafalan berbasis AI: aktifkan mode tasmi' dari bilah atas Al-Qur'an (tombol mikrofon). Kata-kata
di halaman disembunyikan (nomor akhir ayat tetap terlihat), audio dan kontrol lain menyingkir, lalu muncul
bilah rekam/berhenti. Saat Anda membaca, kata-kata terbuka secara bertahap: kata saat ini disorot, dan setiap
kata yang selesai diwarnai hijau (benar) atau merah (salah) setelah diucapkan sepenuhnya. Saat dihentikan,
terbuka lembar bawah hasil yang mencantumkan kesalahan tajwid / pelafalan / harakat beserta fonem yang
diharapkan dibandingkan fonem yang dibaca.

Dua mesin didukung:

| Mesin | Kata terbuka secara langsung | Internet |
| --- | --- | --- |
| **Offline (bawaan)** — Quran-Lab zipformer v3.1 melalui `sherpa_onnx` | ✅ | Hanya sekali — model 73MB diunduh saat pertama kali digunakan (tidak pernah disertakan dalam aset), setelah itu tasmi' berjalan sepenuhnya offline |
| **Server** — [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (hasil setelah berhenti) | Diperlukan |

Pilihan mesin, URL server, dan unduhan model dikelola dari lembar pengaturan di dalam mode (⚙) dan disimpan
otomatis. Mode server pada dasarnya memproses sekaligus: kata-kata muncul bersama hasil setelah berhenti.

**Garis bawah sesuai jenis kesalahan:** setiap kata yang terbuka diberi garis bawah berwarna yang digambar oleh
mesin teks (berfungsi dengan font mushaf COLR): hijau untuk kata yang benar, dan — selama membaca — warna yang
diklasifikasikan langsung untuk kesalahan: **ungu untuk tajwid** (mad/syaddah/qalqalah/ghunnah/ikhfa),
**merah untuk pelafalan** (huruf salah/berlebih/hilang), **oranye untuk harakat**. Evaluasi akhir setelah
berhenti adalah yang berlaku dan memperhalus klasifikasi. Semua warna dapat diatur melalui
`TasmeeStyle.correctColor`, `tajweedErrorColor`, `normalErrorColor`, dan `tashkeelErrorColor`.

> **Catatan:** koreksi otomatis bisa keliru dan tidak menggantikan guru bersanad; akurasinya lebih rendah
> untuk anak di bawah 12 tahun. (Diwajibkan oleh lisensi model
> [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio).)

## Kontrol terprogram (TasmeeCtrl) {#programmatic-control-tasmeectrl}

Semua yang dilakukan antarmuka tasmi' tersedia secara terprogram melalui `TasmeeCtrl.instance`:

## Mengaktifkan/menonaktifkan mode tasmi' {#toggle-tasmee-mode}

```dart
final tasmee = TasmeeCtrl.instance;

// Enter tasmee mode (hides the current page's words, stops audio/auto-scroll)
await tasmee.enterTasmeeMode();

// Or toggle (enter if idle, exit if active)
tasmee.toggleTasmeeMode();

// Exit and restore the normal view
tasmee.exitTasmeeMode();
```

## Merekam dan mengevaluasi {#record--evaluate}

```dart
// Start recording (prepares the engine — downloads the model on first
// offline use — then streams live word tracking)
await tasmee.startRecording();

// Stop, evaluate, and open the results bottom sheet
await tasmee.stopRecording();

// Re-hide everything and start over on the same page
await tasmee.retryTasmee();
```

## Mengintip halaman dan status {#peek-at-the-page--state}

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

## Mencari status kata {#word-status-lookup}

Status tasmi' setiap kata diberi kunci `'$ayahUq:$wordNumber'` (wordNumber dimulai dari 1, sesuai dengan
`WordRef`/`QpcV4WordSegment`):

```dart
final status = tasmee.wordStatusOf('$12:3');
// TasmeeWordStatus.hidden | current | correct | incorrect
```

## Pengaturan mesin {#engine-settings}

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

## API mesin tingkat rendah {#low-level-engine-api}

Untuk integrasi kustom (tanpa antarmuka), mesin yang di-porting dapat digunakan langsung:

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

## Membaca hasil {#reading-the-result}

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

## Detail internal model dan referensi {#model--reference-internals}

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

## Permukaan antarmuka dan tema {#ui-surfaces--theming}

```dart
// Control bar (replaces the ayah audio bar inside tasmee mode)
TasmeeControlWidget(isDark: false);

// Bottom sheets (also open automatically after each evaluation)
await showTasmeeResultSheet(context: context, isDark: false);
await showTasmeeSettingsSheet(context: context, isDark: false);

// Top bar entry point
QuranTopBarStyle(showTasmeeButton: true, tasmeeIconPath: myMicSvg);
```

Semuanya dapat diatur melalui `TasmeeStyle` (bilah kontrol, lembar hasil/pengaturan, setiap label untuk i18n,
warna penyembunyian, warna penilaian) yang disuntikkan lewat `QuranLibraryTheme(tasmeeStyle: ...)` atau dibaca
dari `TasmeeTheme.of(context)`.


## Izin yang diperlukan dari aplikasi host {#permissions-required-from-the-host-app}

Paket ini sudah menambahkan `RECORD_AUDIO` ke manifest Android. Aplikasi iOS/macOS harus mendeklarasikan
penggunaan mikrofon sendiri:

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

## Mulai cepat {#quick-start}

```dart
// The button lives in the default Quran top bar — nothing else to wire.
QuranLibraryScreen(isDark: false);

// Optional: pre-download the offline model ahead of first use.
final ready = await TasmeeModelService().isModelReady();
if (!ready) {
  await TasmeeModelService().downloadModel();
}
```

> Tombol tasmi' otomatis disembunyikan di web — mikrofon dan model offline tidak didukung di sana.
