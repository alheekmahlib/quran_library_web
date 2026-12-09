---
title: "فحص التلاوة بالذكاء الاصطناعي (التسميع)"
order: 19
anchor: "ai-recitation-checking-tasmee"
version: "5.2.0"
sourceHash: "0977c9cfee4b"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

فحص الحفظ بالذكاء الاصطناعي. فعّل وضع التسميع من زر الميكروفون في الشريط العلوي. تُخفى كلمات الصفحة (وتبقى أرقام نهايات الآيات ظاهرة)، وتتنحى أدوات التحكم في الصوت، ويظهر شريط للتسجيل والإيقاف.

أثناء تلاوة المستخدم تظهر الكلمات واحدةً تلو الأخرى. تُميَّز الكلمة الحالية، وتتلون كل كلمة بالأخضر (صحيحة) أو الأحمر (خاطئة) بعد اكتمال نطقها. والإيقاف يفتح لوحة نتائج تسرد أخطاء التجويد والنطق والتشكيل، مع الأصوات المتوقعة والمتلوّة جنبًا إلى جنب.

## المحركات {#engines}

| المحرك | إظهار الكلمات مباشرةً | الاتصال بالإنترنت |
| --- | --- | --- |
| **دون اتصال (الافتراضي)**: Quran-Lab Zipformer v3.1 عبر `sherpa_onnx` | ✅ | يلزم مرة واحدة لتنزيل نموذج حجمه 73 ميغابايت عند أول استخدام (لا يُضمَّن أبدًا). وبعدها يعمل دون اتصال تمامًا. |
| **خادم**: [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (النتائج بعد الإيقاف) | مطلوب دائمًا |

اختيار المحرك ورابط الخادم وتنزيل النموذج تُدار من لوحة الإعدادات (⚙) داخل وضع التسميع، وتُحفظ تلقائيًا.

## ألوان الأخطاء {#error-colors}

كل كلمة تظهر يُرسم تحتها خط ملوّن بمحرك النص:

- **الأخضر**: صحيحة.
- **البنفسجي**: خطأ في التجويد (المد، الشدة، القلقلة، الغنة، الإخفاء).
- **الأحمر**: خطأ في النطق (حرف خاطئ أو زائد أو ناقص).
- **البرتقالي**: خطأ في التشكيل.

تُصنَّف الألوان مباشرةً أثناء التلاوة، والتقييم النهائي بعد الإيقاف يتقدّم عليها ويدقّقها.

> **ملاحظة:** التصحيح الآلي قد يخطئ، ولا يغني عن معلّم متقن. والدقة أقل مع الأطفال دون 12 سنة. (هذا التنبيه تشترطه رخصة نموذج [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio).)

## البدء السريع {#quick-start}

التسميع مدمج في `QuranLibraryScreen`. لا تحتاج إلا إلى [أذونات المنصات](../platform-setup/).

```dart
QuranLibraryScreen(parentContext: context);

// Optional: download the offline model ahead of first use
if (!await TasmeeModelService().isModelReady()) {
  await TasmeeModelService().downloadModel(onProgress: (p) => debugPrint('$p'));
}
```

## التحكم البرمجي (`TasmeeCtrl`) {#programmatic-control-tasmeectrl}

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

### الحالة التفاعلية (تعمل داخل `Obx`) {#reactive-state-works-inside-obx}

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

## قراءة النتيجة {#reading-the-result}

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

## الواجهات والسمات {#ui-surfaces--theming}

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

كل مرئيات التسميع (شريط التحكم، واللوحات، وكل التسميات، ولون الكلمة المخفية، وألوان الحكم مثل `correctColor` و`tajweedErrorColor` و`normalErrorColor` و`tashkeelErrorColor`) مصدرها `TasmeeStyle`. ولتوفير تنسيقك، غلّف الشاشة بـ `TasmeeTheme`:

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

إن بنيت أدوات التحكم في التسميع بنفسك، فمرّر `isShowTasmeeControl: false` إلى `QuranLibraryScreen`.

<details>
<summary><strong>واجهة المحرك منخفضة المستوى</strong> (تكاملات مخصصة دون الواجهة)</summary>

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
