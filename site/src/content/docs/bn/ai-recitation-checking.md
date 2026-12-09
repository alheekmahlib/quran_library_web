---
title: "এআই দিয়ে তিলাওয়াত যাচাই (التسميع)"
order: 8
anchor: "ai-recitation-checking-التسميع"
version: "5.0.1"
sourceHash: "1872493d9a27"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

এআই-চালিত হিফজ যাচাই: কুরআনের উপরের বার (মাইক্রোফোন বোতাম) থেকে তাসমী' মোড চালু করুন। পৃষ্ঠার শব্দগুলো
লুকিয়ে যায় (আয়াত-শেষের নম্বর দেখা যায়), অডিও ও অন্যান্য কন্ট্রোল সরে যায়, আর রেকর্ড/থামানোর একটি বার চলে
আসে। আপনি তিলাওয়াত করার সময় শব্দগুলো ধাপে ধাপে প্রকাশ পায়: বর্তমান শব্দ হাইলাইট হয়, আর প্রতিটি শব্দ পুরোপুরি
উচ্চারণের পর সবুজ (সঠিক) বা লাল (ভুল) রঙে রাঙানো হয়। থামালে ফলাফলের একটি নিচের শিট খোলে, যেখানে প্রত্যাশিত ও
পড়া ধ্বনির তুলনাসহ তাজবীদ / উচ্চারণ / হরকতের ভুলগুলোর তালিকা থাকে।

দুটি ইঞ্জিন সমর্থিত:

| ইঞ্জিন | শব্দের সরাসরি প্রকাশ | ইন্টারনেট |
| --- | --- | --- |
| **অফলাইন (ডিফল্ট)** — `sherpa_onnx`-এর মাধ্যমে Quran-Lab zipformer v3.1 | ✅ | শুধু একবার — প্রথম ব্যবহারে 73MB-এর একটি মডেল ডাউনলোড হয় (assets-এ কখনো যুক্ত থাকে না), তারপর তাসমী' পুরোপুরি অফলাইনে চলে |
| **সার্ভার** — [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (থামানোর পর ফলাফল) | প্রয়োজন |

ইঞ্জিন বাছাই, সার্ভারের URL ও মডেল ডাউনলোড মোডের ভেতরের সেটিংস শিট (⚙) থেকে নিয়ন্ত্রিত হয় এবং স্বয়ংক্রিয়ভাবে
সংরক্ষিত হয়। সার্ভার মোড স্বভাবতই একসঙ্গে প্রক্রিয়া করে: থামানোর পর ফলাফলের সঙ্গে শব্দগুলো দেখা যায়।

**ভুলের ধরন অনুযায়ী নিচের দাগ:** প্রকাশিত প্রতিটি শব্দের নিচে টেক্সট ইঞ্জিন একটি রঙিন দাগ আঁকে (COLR মুসহাফ
ফন্টের সঙ্গে কাজ করে): সঠিক শব্দের জন্য সবুজ, আর তিলাওয়াতের সময় ভুলের জন্য সরাসরি শ্রেণিবদ্ধ রং:
**তাজবীদের জন্য বেগুনি** (মাদ/শাদ্দা/কালকালা/গুন্নাহ/ইখফা), **উচ্চারণের জন্য লাল** (ভুল/অতিরিক্ত/বাদ পড়া
অক্ষর), **হরকতের জন্য কমলা**। থামানোর পরের চূড়ান্ত মূল্যায়নই গ্রহণযোগ্য এবং শ্রেণিবিভাগকে আরও নিখুঁত করে। সব রং
`TasmeeStyle.correctColor`, `tajweedErrorColor`, `normalErrorColor` ও `tashkeelErrorColor` দিয়ে বদলানো
যায়।

> **নোট:** স্বয়ংক্রিয় সংশোধন ভুল হতে পারে এবং সনদপ্রাপ্ত শিক্ষকের বিকল্প নয়; ১২ বছরের কম বয়সী শিশুদের ক্ষেত্রে
> নির্ভুলতা কম। ([Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio) মডেল লাইসেন্স অনুযায়ী
> আবশ্যক।)

## প্রোগ্রাম দিয়ে নিয়ন্ত্রণ (TasmeeCtrl) {#programmatic-control-tasmeectrl}

তাসমী' ইন্টারফেস যা যা করে, তার সবই `TasmeeCtrl.instance`-এর মাধ্যমে প্রোগ্রাম দিয়েও করা যায়:

## তাসমী' মোড চালু/বন্ধ {#toggle-tasmee-mode}

```dart
final tasmee = TasmeeCtrl.instance;

// Enter tasmee mode (hides the current page's words, stops audio/auto-scroll)
await tasmee.enterTasmeeMode();

// Or toggle (enter if idle, exit if active)
tasmee.toggleTasmeeMode();

// Exit and restore the normal view
tasmee.exitTasmeeMode();
```

## রেকর্ড ও মূল্যায়ন {#record--evaluate}

```dart
// Start recording (prepares the engine — downloads the model on first
// offline use — then streams live word tracking)
await tasmee.startRecording();

// Stop, evaluate, and open the results bottom sheet
await tasmee.stopRecording();

// Re-hide everything and start over on the same page
await tasmee.retryTasmee();
```

## পৃষ্ঠায় এক নজর ও অবস্থা {#peek-at-the-page--state}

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

## শব্দের অবস্থা খোঁজা {#word-status-lookup}

প্রতিটি শব্দের তাসমী' অবস্থা `'$ayahUq:$wordNumber'` কী দিয়ে রাখা হয় (wordNumber ১ থেকে শুরু, যেমন
`WordRef`/`QpcV4WordSegment`-এ):

```dart
final status = tasmee.wordStatusOf('$12:3');
// TasmeeWordStatus.hidden | current | correct | incorrect
```

## ইঞ্জিনের সেটিংস {#engine-settings}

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

## নিম্নস্তরের ইঞ্জিন API {#low-level-engine-api}

নিজস্ব ইন্টিগ্রেশনের জন্য (ইন্টারফেস ছাড়া) পোর্ট করা ইঞ্জিন সরাসরি ব্যবহার করা যায়:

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

## ফলাফল পড়া {#reading-the-result}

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

## মডেল ও রেফারেন্সের ভেতরের বিবরণ {#model--reference-internals}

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

## ইন্টারফেসের অংশ ও থিম {#ui-surfaces--theming}

```dart
// Control bar (replaces the ayah audio bar inside tasmee mode)
TasmeeControlWidget(isDark: false);

// Bottom sheets (also open automatically after each evaluation)
await showTasmeeResultSheet(context: context, isDark: false);
await showTasmeeSettingsSheet(context: context, isDark: false);

// Top bar entry point
QuranTopBarStyle(showTasmeeButton: true, tasmeeIconPath: myMicSvg);
```

সবকিছু `TasmeeStyle` দিয়ে বদলানো যায় (কন্ট্রোল বার, ফলাফল/সেটিংস শিট, i18n-এর জন্য প্রতিটি লেবেল, লুকানোর রং,
রায়ের রং), যা `QuranLibraryTheme(tasmeeStyle: ...)` দিয়ে দেওয়া হয় অথবা `TasmeeTheme.of(context)` থেকে পড়া
হয়।


## হোস্ট অ্যাপের কাছ থেকে প্রয়োজনীয় অনুমতি {#permissions-required-from-the-host-app}

প্যাকেজটি আগে থেকেই `RECORD_AUDIO` Android manifest-এ যুক্ত করে। iOS/macOS অ্যাপকে মাইক্রোফোন ব্যবহারের
ঘোষণা নিজেকেই দিতে হবে:

`ios/Runner/Info.plist`:

```xml
<key>NSMicrophoneUsageDescription</key>
<string>يستخدم التطبيق الميكروفون لتسجيل تسميعك والتحقق من قراءتك.</string>
```

`macos/Runner/DebugProfile.entitlements` এবং `Release.entitlements`:

```xml
<key>com.apple.security.device.audio-input</key>
<true/>
```

## দ্রুত শুরু {#quick-start}

```dart
// The button lives in the default Quran top bar — nothing else to wire.
QuranLibraryScreen(isDark: false);

// Optional: pre-download the offline model ahead of first use.
final ready = await TasmeeModelService().isModelReady();
if (!ready) {
  await TasmeeModelService().downloadModel();
}
```

> ওয়েবে তাসমী' বোতাম স্বয়ংক্রিয়ভাবে লুকানো থাকে — সেখানে মাইক্রোফোন ও অফলাইন মডেল সমর্থিত নয়।
