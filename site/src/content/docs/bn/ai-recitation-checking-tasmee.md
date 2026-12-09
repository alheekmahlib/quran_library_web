---
title: "এআই দিয়ে তিলাওয়াত যাচাই (তাসমী)"
order: 19
anchor: "ai-recitation-checking-tasmee"
version: "5.2.0"
sourceHash: "0977c9cfee4b"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

এআই-চালিত হিফজ যাচাই। উপরের বারের মাইক্রোফোন বোতাম থেকে তাসমী মোড চালু করুন। পৃষ্ঠার শব্দগুলো লুকিয়ে যায় (আয়াত শেষের নম্বর দেখা যায়), অডিও নিয়ন্ত্রণ সরে যায়, এবং একটি রেকর্ড/থামানোর বার দেখা যায়।

ব্যবহারকারী তিলাওয়াত করার সাথে সাথে শব্দগুলো একে একে প্রকাশিত হয়। বর্তমান শব্দটি হাইলাইট হয়, এবং প্রতিটি শব্দ পুরোপুরি উচ্চারিত হলে সবুজ (সঠিক) বা লাল (ভুল) হয়ে যায়। থামালে একটি ফলাফল শিট খোলে, যেখানে তাজবীদ, উচ্চারণ ও হরকতের ভুল তালিকাভুক্ত থাকে এবং প্রত্যাশিত ও পঠিত ধ্বনি পাশাপাশি দেখায়।

## ইঞ্জিন {#engines}

| ইঞ্জিন | শব্দের সরাসরি প্রকাশ | ইন্টারনেট |
| --- | --- | --- |
| **অফলাইন (ডিফল্ট)**: `sherpa_onnx`-এর মাধ্যমে Quran-Lab Zipformer v3.1 | ✅ | প্রথম ব্যবহারে 73 MB মডেল ডাউনলোডের জন্য একবার প্রয়োজন (কখনো প্যাকেজে থাকে না)। এরপর সম্পূর্ণ অফলাইনে কাজ করে। |
| **সার্ভার**: [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (থামানোর পরে ফলাফল) | সবসময় প্রয়োজন |

ইঞ্জিন নির্বাচন, সার্ভারের URL ও মডেল ডাউনলোড তাসমী মোডের ভেতরের সেটিংস শিট (⚙) থেকে পরিচালিত হয় এবং স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়।

## ভুলের রঙ {#error-colors}

প্রকাশিত প্রতিটি শব্দের নিচে টেক্সট ইঞ্জিন একটি রঙিন রেখা আঁকে:

- **সবুজ**: সঠিক।
- **বেগুনি**: তাজবীদের ভুল (মাদ, শাদ্দা, কলকলা, গুন্নাহ, ইখফা)।
- **লাল**: উচ্চারণের ভুল (ভুল, অতিরিক্ত বা বাদ পড়া অক্ষর)।
- **কমলা**: হরকতের ভুল।

তিলাওয়াতের সময় রঙগুলো সরাসরি শ্রেণিবদ্ধ হয়। থামানোর পরের চূড়ান্ত মূল্যায়ন অগ্রাধিকার পায় এবং সেগুলো পরিমার্জন করে।

> **দ্রষ্টব্য:** স্বয়ংক্রিয় সংশোধন ভুল হতে পারে এবং যোগ্য শিক্ষকের বিকল্প নয়। 12 বছরের কম বয়সী শিশুদের ক্ষেত্রে নির্ভুলতা কম। (এই বিজ্ঞপ্তিটি [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio) মডেল লাইসেন্স অনুযায়ী বাধ্যতামূলক।)

## দ্রুত শুরু {#quick-start}

তাসমী `QuranLibraryScreen`-এ অন্তর্নির্মিত। আপনার শুধু [প্ল্যাটফর্মের অনুমতি](../platform-setup/) প্রয়োজন।

```dart
QuranLibraryScreen(parentContext: context);

// Optional: download the offline model ahead of first use
if (!await TasmeeModelService().isModelReady()) {
  await TasmeeModelService().downloadModel(onProgress: (p) => debugPrint('$p'));
}
```

## প্রোগ্রামের মাধ্যমে নিয়ন্ত্রণ (`TasmeeCtrl`) {#programmatic-control-tasmeectrl}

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

### রিঅ্যাক্টিভ অবস্থা (`Obx`-এর ভেতরে কাজ করে) {#reactive-state-works-inside-obx}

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

## ফলাফল পড়া {#reading-the-result}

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

## ইন্টারফেসের অংশ ও থিমিং {#ui-surfaces--theming}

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

তাসমীর সব দৃশ্যমান উপাদান (নিয়ন্ত্রণ বার, শিট, প্রতিটি লেবেল, লুকানো শব্দের রঙ এবং `correctColor`, `tajweedErrorColor`, `normalErrorColor` ও `tashkeelErrorColor`-এর মতো রায়ের রঙ) আসে `TasmeeStyle` থেকে। নিজের স্টাইল দিতে স্ক্রিনটি একটি `TasmeeTheme`-এ মুড়ে দিন:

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

নিজের তাসমী নিয়ন্ত্রণ বানালে `QuranLibraryScreen`-এ `isShowTasmeeControl: false` দিন।

<details>
<summary><strong>নিম্ন-স্তরের ইঞ্জিন API</strong> (ইন্টারফেস ছাড়া কাস্টম ইন্টিগ্রেশন)</summary>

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
