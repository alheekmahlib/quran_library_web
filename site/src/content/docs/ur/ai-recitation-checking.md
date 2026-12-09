---
title: "مصنوعی ذہانت سے تلاوت کی جانچ (التسميع)"
order: 8
anchor: "ai-recitation-checking-التسميع"
version: "5.0.1"
sourceHash: "1872493d9a27"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

مصنوعی ذہانت سے حفظ کی جانچ: قرآن کی اوپری بار (مائیکروفون بٹن) سے تسمیع موڈ فعال کریں۔ صفحے کے الفاظ
چھپ جاتے ہیں (آیات کے اختتامی نمبر نظر آتے رہتے ہیں)، آڈیو اور دیگر کنٹرولز ہٹ جاتے ہیں، اور ریکارڈ/اسٹاپ بار
آ جاتی ہے۔ جب آپ تلاوت کرتے ہیں تو الفاظ بتدریج ظاہر ہوتے ہیں: موجودہ لفظ نمایاں ہوتا ہے، اور ہر مکمل لفظ پوری
طرح ادا ہونے کے بعد سبز (درست) یا سرخ (غلط) رنگ میں آتا ہے۔ روکنے پر نتائج کی نچلی شیٹ کھلتی ہے جس میں تجوید /
تلفظ / اعراب کی غلطیاں متوقع اور پڑھی گئی آوازوں کے موازنے کے ساتھ درج ہوتی ہیں۔

دو انجن دستیاب ہیں:

| انجن | الفاظ کا براہِ راست ظاہر ہونا | انٹرنیٹ |
| --- | --- | --- |
| **آف لائن (ڈیفالٹ)** — `sherpa_onnx` کے ذریعے Quran-Lab zipformer v3.1 | ✅ | صرف ایک بار — پہلی بار استعمال پر 73MB کا ماڈل ڈاؤن لوڈ ہوتا ہے (assets میں کبھی شامل نہیں ہوتا)، پھر تسمیع مکمل طور پر آف لائن چلتی ہے |
| **سرور** — [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (نتائج روکنے کے بعد) | ضروری |

انجن کا انتخاب، سرور کا URL اور ماڈل ڈاؤن لوڈ موڈ کے اندر سیٹنگز شیٹ (⚙) سے منظم ہوتے ہیں اور خود بخود محفوظ
ہو جاتے ہیں۔ سرور موڈ فطرتاً یکجا پروسیسنگ کرتا ہے: الفاظ روکنے کے بعد نتائج کے ساتھ ظاہر ہوتے ہیں۔

**غلطی کی قسم کے مطابق زیر لکیر:** ظاہر ہونے والے ہر لفظ کے نیچے ٹیکسٹ انجن رنگین لکیر کھینچتا ہے (COLR مصحف
فونٹس کے ساتھ کام کرتا ہے): درست الفاظ کے لیے سبز، اور تلاوت کے دوران غلطیوں کے لیے فوری درجہ بند رنگ:
**تجوید کے لیے بنفشی** (مد/شدّہ/قلقلہ/غنّہ/اخفاء)، **تلفظ کے لیے سرخ** (غلط/زائد/چھوٹا ہوا حرف)، **اعراب کے
لیے نارنجی**۔ روکنے کے بعد کا حتمی جائزہ ہی معتبر ہے اور درجہ بندی کو بہتر بناتا ہے۔ تمام رنگ
`TasmeeStyle.correctColor`، `tajweedErrorColor`، `normalErrorColor` اور `tashkeelErrorColor` سے
بدلے جا سکتے ہیں۔

> **نوٹ:** خودکار تصحیح غلط ہو سکتی ہے اور کسی مستند استاد کا متبادل نہیں؛ 12 سال سے کم عمر بچوں کے لیے اس
> کی درستی کم ہے۔ ([Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio) ماڈل لائسنس کے تحت لازم۔)

## پروگرام کے ذریعے کنٹرول (TasmeeCtrl) {#programmatic-control-tasmeectrl}

تسمیع انٹرفیس جو کچھ کرتا ہے وہ سب `TasmeeCtrl.instance` کے ذریعے پروگرام سے بھی دستیاب ہے:

## تسمیع موڈ آن/آف کرنا {#toggle-tasmee-mode}

```dart
final tasmee = TasmeeCtrl.instance;

// Enter tasmee mode (hides the current page's words, stops audio/auto-scroll)
await tasmee.enterTasmeeMode();

// Or toggle (enter if idle, exit if active)
tasmee.toggleTasmeeMode();

// Exit and restore the normal view
tasmee.exitTasmeeMode();
```

## ریکارڈ اور جانچ {#record--evaluate}

```dart
// Start recording (prepares the engine — downloads the model on first
// offline use — then streams live word tracking)
await tasmee.startRecording();

// Stop, evaluate, and open the results bottom sheet
await tasmee.stopRecording();

// Re-hide everything and start over on the same page
await tasmee.retryTasmee();
```

## صفحے پر جھانکنا اور حالت {#peek-at-the-page--state}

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

## لفظ کی حالت معلوم کرنا {#word-status-lookup}

ہر لفظ کی تسمیع حالت `'$ayahUq:$wordNumber'` کلید سے محفوظ ہوتی ہے (wordNumber ایک سے شروع ہوتا ہے، جیسے
`WordRef`/`QpcV4WordSegment` میں):

```dart
final status = tasmee.wordStatusOf('$12:3');
// TasmeeWordStatus.hidden | current | correct | incorrect
```

## انجن کی سیٹنگز {#engine-settings}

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

## نچلی سطح کا انجن API {#low-level-engine-api}

اپنی مرضی کے انضمام کے لیے (بغیر انٹرفیس) منتقل شدہ انجن براہِ راست استعمال ہو سکتا ہے:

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

## نتیجہ پڑھنا {#reading-the-result}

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

## ماڈل اور حوالے کی اندرونی تفصیلات {#model--reference-internals}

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

## انٹرفیس کے حصے اور تھیم {#ui-surfaces--theming}

```dart
// Control bar (replaces the ayah audio bar inside tasmee mode)
TasmeeControlWidget(isDark: false);

// Bottom sheets (also open automatically after each evaluation)
await showTasmeeResultSheet(context: context, isDark: false);
await showTasmeeSettingsSheet(context: context, isDark: false);

// Top bar entry point
QuranTopBarStyle(showTasmeeButton: true, tasmeeIconPath: myMicSvg);
```

سب کچھ `TasmeeStyle` سے بدلا جا سکتا ہے (کنٹرول بار، نتائج/سیٹنگز شیٹس، i18n کے لیے ہر لیبل، چھپانے کا رنگ،
فیصلے کے رنگ)، جو `QuranLibraryTheme(tasmeeStyle: ...)` کے ذریعے دیا جاتا ہے یا
`TasmeeTheme.of(context)` سے پڑھا جاتا ہے۔


## میزبان ایپ سے درکار اجازتیں {#permissions-required-from-the-host-app}

پیکیج پہلے ہی `RECORD_AUDIO` کو Android manifest میں شامل کر دیتا ہے۔ iOS/macOS ایپس کو مائیکروفون کے
استعمال کا اعلان خود کرنا ہوگا:

`ios/Runner/Info.plist`:

```xml
<key>NSMicrophoneUsageDescription</key>
<string>يستخدم التطبيق الميكروفون لتسجيل تسميعك والتحقق من قراءتك.</string>
```

`macos/Runner/DebugProfile.entitlements` اور `Release.entitlements`:

```xml
<key>com.apple.security.device.audio-input</key>
<true/>
```

## فوری آغاز {#quick-start}

```dart
// The button lives in the default Quran top bar — nothing else to wire.
QuranLibraryScreen(isDark: false);

// Optional: pre-download the offline model ahead of first use.
final ready = await TasmeeModelService().isModelReady();
if (!ready) {
  await TasmeeModelService().downloadModel();
}
```

> ویب پر تسمیع کا بٹن خود بخود چھپ جاتا ہے — وہاں مائیکروفون اور آف لائن ماڈل کی سہولت نہیں۔
