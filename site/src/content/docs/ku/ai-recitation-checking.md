---
title: "پشکنینی خوێندنەوە بە زیرەکیی دەستکرد (التسميع)"
order: 8
anchor: "ai-recitation-checking-التسميع"
version: "5.0.1"
sourceHash: "1872493d9a27"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

پشکنینی لەبەرکردن بە زیرەکیی دەستکرد: دۆخی تەسمیع لە شریتی سەرەوەی قورئانەوە چالاک بکە (دوگمەی مایک).
وشەکانی پەڕەکە دەشاردرێنەوە (ژمارەی کۆتایی ئایەتەکان دیار دەمێننەوە)، دەنگ و کۆنترۆڵەکانی تر لادەچن، و شریتێکی
تۆمارکردن/وەستاندن دێتە جێیان. لە کاتی خوێندنەوەدا وشەکان وردە وردە دەردەکەون: وشەی ئێستا دیار دەکرێت، و هەر
وشەیەک دوای تەواو گوتنی بە سەوز (دروست) یان سوور (هەڵە) ڕەنگ دەکرێت. بە وەستاندن پەڕەیەکی خوارەوەی ئەنجامەکان
دەکرێتەوە کە هەڵەکانی تەجوید / گۆکردن / بزوێن لەگەڵ دەنگە چاوەڕوانکراو و خوێندراوەکان لیست دەکات.

دوو بزوێنەر پشتگیری دەکرێن:

| بزوێنەر | دەرکەوتنی ڕاستەوخۆی وشەکان | ئینتەرنێت |
| --- | --- | --- |
| **بێ هێڵ (بنەڕەتی)** — Quran-Lab zipformer v3.1 لە ڕێگەی `sherpa_onnx` | ✅ | تەنها یەک جار — مۆدێلێکی 73MB لە یەکەم بەکارهێناندا دادەگیرێت (هەرگیز لەناو assets دا نییە)، پاشان تەسمیع بە تەواوی بێ هێڵ کار دەکات |
| **سێرڤەر** — [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (ئەنجام دوای وەستاندن) | پێویستە |

هەڵبژاردنی بزوێنەر، URL ـی سێرڤەر و داگرتنی مۆدێل لە پەڕەی ڕێکخستنەکانی ناو دۆخەکەوە (⚙) بەڕێوە دەبرێن و
خۆکارانە پاشەکەوت دەکرێن. دۆخی سێرڤەر بە سروشتی خۆی بە کۆمەڵ کار دەکات: وشەکان دوای وەستاندن لەگەڵ ئەنجامەکاندا
دەردەکەون.

**هێڵی ژێرەوە بەپێی جۆری هەڵە:** بزوێنەری دەق هێڵێکی ڕەنگاوڕەنگ لە ژێر هەر وشەیەکی دەرکەوتوو دەکێشێت (لەگەڵ
فۆنتە ڕەنگاوڕەنگەکانی COLR ـی موسحەف کار دەکات): سەوز بۆ وشە دروستەکان، و لە کاتی خوێندنەوەدا ڕەنگێکی
ڕاستەوخۆ پۆلێنکراو بۆ هەڵەکان: **مۆر بۆ تەجوید** (مەد/شەددە/قەلقەلە/غوننە/ئیخفا)، **سوور بۆ گۆکردن** (پیتی
هەڵە/زیادە/کەم)، **پرتەقاڵی بۆ بزوێن**. هەڵسەنگاندنی کۆتایی دوای وەستاندن پشتی پێ دەبەسترێت و پۆلێنەکە ورد
دەکاتەوە. هەموو ڕەنگەکان دەگۆڕدرێن بە `TasmeeStyle.correctColor` و `tajweedErrorColor` و
`normalErrorColor` و `tashkeelErrorColor`.

> **تێبینی:** ڕاستکردنەوەی خۆکار لەوانەیە هەڵە بێت و جێگەی مامۆستایەکی بڕوانامەدار ناگرێتەوە؛ وردییەکەی بۆ
> منداڵانی خوار 12 ساڵ کەمترە. (مۆڵەتی مۆدێلی [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio)
> ئەمەی پێویست کردووە.)

## کۆنترۆڵی پرۆگرامی (TasmeeCtrl) {#programmatic-control-tasmeectrl}

هەموو ئەوەی ڕووکاری تەسمیع دەیکات بە پرۆگرامیش لە ڕێگەی `TasmeeCtrl.instance` بەردەستە:

## چالاک/ناچالاککردنی دۆخی تەسمیع {#toggle-tasmee-mode}

```dart
final tasmee = TasmeeCtrl.instance;

// Enter tasmee mode (hides the current page's words, stops audio/auto-scroll)
await tasmee.enterTasmeeMode();

// Or toggle (enter if idle, exit if active)
tasmee.toggleTasmeeMode();

// Exit and restore the normal view
tasmee.exitTasmeeMode();
```

## تۆمارکردن و هەڵسەنگاندن {#record--evaluate}

```dart
// Start recording (prepares the engine — downloads the model on first
// offline use — then streams live word tracking)
await tasmee.startRecording();

// Stop, evaluate, and open the results bottom sheet
await tasmee.stopRecording();

// Re-hide everything and start over on the same page
await tasmee.retryTasmee();
```

## سەیرکردنی کورتی پەڕە و دۆخ {#peek-at-the-page--state}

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

## پرسینی دۆخی وشە {#word-status-lookup}

دۆخی تەسمیعی هەر وشەیەک بە کلیلی `'$ayahUq:$wordNumber'` هەڵدەگیرێت (wordNumber لە 1 ەوە دەست پێدەکات،
وەک `WordRef`/`QpcV4WordSegment`):

```dart
final status = tasmee.wordStatusOf('$12:3');
// TasmeeWordStatus.hidden | current | correct | incorrect
```

## ڕێکخستنەکانی بزوێنەر {#engine-settings}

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

## API ـی ئاستی نزمی بزوێنەر {#low-level-engine-api}

بۆ یەکخستنی تایبەت (بێ ڕووکار)، دەتوانرێت بزوێنەری گوازراوە ڕاستەوخۆ بەکاربهێنرێت:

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

## خوێندنەوەی ئەنجام {#reading-the-result}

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

## وردەکاریی ناوەوەی مۆدێل و سەرچاوە {#model--reference-internals}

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

## ڕووکارەکانی پیشاندان و ڕووکار (theme) {#ui-surfaces--theming}

```dart
// Control bar (replaces the ayah audio bar inside tasmee mode)
TasmeeControlWidget(isDark: false);

// Bottom sheets (also open automatically after each evaluation)
await showTasmeeResultSheet(context: context, isDark: false);
await showTasmeeSettingsSheet(context: context, isDark: false);

// Top bar entry point
QuranTopBarStyle(showTasmeeButton: true, tasmeeIconPath: myMicSvg);
```

هەموو شتێک دەگۆڕدرێت بە `TasmeeStyle` (شریتی کۆنترۆڵ، پەڕەکانی ئەنجام/ڕێکخستن، هەموو نووسینێک بۆ
وەرگێڕان، ڕەنگی شاردنەوە، ڕەنگەکانی بڕیار)، کە بە `QuranLibraryTheme(tasmeeStyle: ...)` دەدرێت یان لە
`TasmeeTheme.of(context)` دەخوێنرێتەوە.


## مۆڵەتە پێویستەکان لە ئەپی خانەخوێ {#permissions-required-from-the-host-app}

پاکێجەکە `RECORD_AUDIO` پێشتر دەخاتە ناو manifest ـی Android. ئەپەکانی iOS/macOS دەبێت خۆیان بەکارهێنانی
مایک ڕابگەیەنن:

`ios/Runner/Info.plist`:

```xml
<key>NSMicrophoneUsageDescription</key>
<string>يستخدم التطبيق الميكروفون لتسجيل تسميعك والتحقق من قراءتك.</string>
```

`macos/Runner/DebugProfile.entitlements` و `Release.entitlements`:

```xml
<key>com.apple.security.device.audio-input</key>
<true/>
```

## دەستپێکی خێرا {#quick-start}

```dart
// The button lives in the default Quran top bar — nothing else to wire.
QuranLibraryScreen(isDark: false);

// Optional: pre-download the offline model ahead of first use.
final ready = await TasmeeModelService().isModelReady();
if (!ready) {
  await TasmeeModelService().downloadModel();
}
```

> دوگمەی تەسمیع لە وێبدا خۆکارانە دەشاردرێتەوە — مایک و مۆدێلی بێ هێڵ لەوێ پشتگیری ناکرێن.
