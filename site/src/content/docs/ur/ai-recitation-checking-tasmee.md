---
title: "مصنوعی ذہانت سے تلاوت کی جانچ (تسمیع)"
order: 19
anchor: "ai-recitation-checking-tasmee"
version: "5.2.0"
sourceHash: "0977c9cfee4b"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

مصنوعی ذہانت سے حفظ کی جانچ۔ اوپری بار میں مائیکروفون کے بٹن سے تسمیع موڈ آن کریں۔ صفحے کے الفاظ چھپ جاتے ہیں (آیات کے اختتام کے نمبر نظر آتے رہتے ہیں)، آڈیو کنٹرولز ہٹ جاتے ہیں، اور ریکارڈ/روکنے کی بار ظاہر ہوتی ہے۔

جب صارف تلاوت کرتا ہے تو الفاظ ایک ایک کر کے ظاہر ہوتے ہیں۔ موجودہ لفظ نمایاں ہوتا ہے، اور ہر لفظ مکمل ادا ہونے پر سبز (درست) یا سرخ (غلط) ہو جاتا ہے۔ روکنے پر نتائج کی شیٹ کھلتی ہے جس میں تجوید، تلفظ اور اعراب کی غلطیاں درج ہوتی ہیں، اور متوقع اور پڑھی گئی آوازیں ساتھ ساتھ دکھائی جاتی ہیں۔

## انجن {#engines}

| انجن | الفاظ کا براہِ راست ظاہر ہونا | انٹرنیٹ |
| --- | --- | --- |
| **آف لائن (پہلے سے طے شدہ)**: `sherpa_onnx` کے ذریعے Quran-Lab Zipformer v3.1 | ✅ | صرف ایک بار، پہلے استعمال پر 73 MB کا ماڈل ڈاؤن لوڈ کرنے کے لیے (پیکیج میں کبھی شامل نہیں ہوتا)۔ اس کے بعد مکمل آف لائن کام کرتا ہے۔ |
| **سرور**: [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (نتائج روکنے کے بعد) | ہمیشہ درکار |

انجن کا انتخاب، سرور کا URL اور ماڈل کا ڈاؤن لوڈ تسمیع موڈ کے اندر سیٹنگز شیٹ (⚙) سے سنبھالے جاتے ہیں اور خودکار طور پر محفوظ ہوتے ہیں۔

## غلطیوں کے رنگ {#error-colors}

ہر ظاہر ہونے والے لفظ کے نیچے ٹیکسٹ انجن ایک رنگین لکیر کھینچتا ہے:

- **سبز**: درست۔
- **جامنی**: تجوید کی غلطی (مد، شدہ، قلقلہ، غنہ، اخفاء)۔
- **سرخ**: تلفظ کی غلطی (غلط، زائد یا چھوٹا ہوا حرف)۔
- **نارنجی**: اعراب کی غلطی۔

تلاوت کے دوران رنگ براہِ راست طے ہوتے ہیں۔ روکنے کے بعد حتمی جائزہ ان پر ترجیح رکھتا ہے اور انہیں بہتر کرتا ہے۔

> **نوٹ:** خودکار تصحیح غلط ہو سکتی ہے اور کسی ماہر استاد کا متبادل نہیں۔ 12 سال سے کم عمر بچوں کے لیے درستی کم ہوتی ہے۔ (یہ اطلاع [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio) ماڈل لائسنس کے تحت لازمی ہے۔)

## فوری آغاز {#quick-start}

تسمیع `QuranLibraryScreen` میں شامل ہے۔ آپ کو صرف [پلیٹ فارم کی اجازتیں](../platform-setup/) درکار ہیں۔

```dart
QuranLibraryScreen(parentContext: context);

// Optional: download the offline model ahead of first use
if (!await TasmeeModelService().isModelReady()) {
  await TasmeeModelService().downloadModel(onProgress: (p) => debugPrint('$p'));
}
```

## پروگرام کے ذریعے کنٹرول (`TasmeeCtrl`) {#programmatic-control-tasmeectrl}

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

### ری ایکٹو حالت (`Obx` کے اندر کام کرتی ہے) {#reactive-state-works-inside-obx}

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

## نتیجہ پڑھنا {#reading-the-result}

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

## انٹرفیس کے حصے اور تھیمنگ {#ui-surfaces--theming}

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

تسمیع کے تمام بصری عناصر (کنٹرول بار، شیٹس، ہر لیبل، چھپے ہوئے لفظ کا رنگ، اور فیصلے کے رنگ جیسے `correctColor`، `tajweedErrorColor`، `normalErrorColor` اور `tashkeelErrorColor`) `TasmeeStyle` سے آتے ہیں۔ اپنا اسٹائل فراہم کرنے کے لیے اسکرین کو `TasmeeTheme` میں لپیٹیں:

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

اگر آپ تسمیع کے اپنے کنٹرولز بنائیں تو `QuranLibraryScreen` کو `isShowTasmeeControl: false` دیں۔

<details>
<summary><strong>نچلی سطح کا انجن API</strong> (انٹرفیس کے بغیر حسبِ ضرورت انضمام)</summary>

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
