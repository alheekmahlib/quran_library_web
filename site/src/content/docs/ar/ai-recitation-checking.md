---
title: "التسميع بالذكاء الاصطناعي"
order: 8
anchor: "ai-recitation-checking-التسميع"
version: "5.0.1"
sourceHash: "1872493d9a27"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

تسميع الحفظ بالذكاء الاصطناعي: فعّل وضع التسميع من الشريط العلوي للمصحف (زر الميكروفون)،
فتُخفى كلمات الصفحة (وتبقى أرقام نهايات الآيات ظاهرة)، وتتنحى أزرار الصوت وغيرها، ويحل محلها
شريط التسجيل والإيقاف. وأثناء تلاوتك تظهر الكلمات تباعًا: تُميَّز الكلمة الحالية، وتُلوَّن كل
كلمة بعد نطقها كاملة بالأخضر (صحيحة) أو بالأحمر (خاطئة). وعند الإيقاف تُفتح لوحة سفلية بالنتائج
تسرد أخطاء التجويد والنطق والتشكيل، مع الأصوات المتوقعة مقابل الأصوات المتلوّة.

يدعم محرّكين:

| المحرك | إظهار الكلمات مباشرة | الإنترنت |
| --- | --- | --- |
| **دون اتصال (الافتراضي)** — نموذج Quran-Lab zipformer v3.1 عبر `sherpa_onnx` | ✅ | مرة واحدة فقط — يُنزَّل نموذج بحجم 73MB عند أول استخدام (ولا يُضمَّن في الأصول أبدًا)، ثم يعمل التسميع دون اتصال تمامًا |
| **الخادم** — [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (النتائج بعد الإيقاف) | مطلوب |

اختيار المحرك وعنوان الخادم وتنزيل النموذج تُدار كلها من لوحة الإعدادات داخل الوضع (⚙)
وتُحفظ تلقائيًا. وضع الخادم يعالج التسجيل دفعة واحدة بطبيعته: تظهر الكلمات مع النتائج بعد الإيقاف.

**خطوط تحت الكلمات بحسب نوع الخطأ:** يرسم محرك النص تحت كل كلمة تظهر خطًا ملونًا (يعمل مع
خطوط المصحف الملونة COLR): أخضر للكلمات الصحيحة، وأثناء التلاوة لونٌ يُصنَّف فوريًا للأخطاء:
**بنفسجي للتجويد** (المد/الشدة/القلقلة/الغنة/الإخفاء)، و**أحمر للنطق** (حرف خاطئ أو زائد أو
ناقص)، و**برتقالي للتشكيل**. والتقييم النهائي بعد الإيقاف هو المعتمد، ويدقّق التصنيف. وكل الألوان
قابلة للتخصيص عبر `TasmeeStyle.correctColor` و`tajweedErrorColor` و`normalErrorColor`
و`tashkeelErrorColor`.

> **ملاحظة:** التصحيح الآلي قد يخطئ ولا يغني عن معلّم مُجاز، ودقته أقل مع الأطفال دون 12 سنة.
> (يشترط ذلك ترخيص النموذج [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio).)

## التحكم البرمجي (TasmeeCtrl) {#programmatic-control-tasmeectrl}

كل ما تفعله واجهة التسميع متاح برمجيًا عبر `TasmeeCtrl.instance`:

## تبديل وضع التسميع {#toggle-tasmee-mode}

```dart
final tasmee = TasmeeCtrl.instance;

// Enter tasmee mode (hides the current page's words, stops audio/auto-scroll)
await tasmee.enterTasmeeMode();

// Or toggle (enter if idle, exit if active)
tasmee.toggleTasmeeMode();

// Exit and restore the normal view
tasmee.exitTasmeeMode();
```

## التسجيل والتقييم {#record--evaluate}

```dart
// Start recording (prepares the engine — downloads the model on first
// offline use — then streams live word tracking)
await tasmee.startRecording();

// Stop, evaluate, and open the results bottom sheet
await tasmee.stopRecording();

// Re-hide everything and start over on the same page
await tasmee.retryTasmee();
```

## إظهار الصفحة مؤقتًا والحالة {#peek-at-the-page--state}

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

## الاستعلام عن حالة الكلمة {#word-status-lookup}

حالة التسميع لكل كلمة مفهرسة بالمفتاح `'$ayahUq:$wordNumber'` (يبدأ wordNumber من 1، موافقًا
لـ `WordRef` و`QpcV4WordSegment`):

```dart
final status = tasmee.wordStatusOf('$12:3');
// TasmeeWordStatus.hidden | current | correct | incorrect
```

## إعدادات المحرك {#engine-settings}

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

## واجهة المحرك منخفضة المستوى {#low-level-engine-api}

للتكاملات المخصصة (دون واجهة)، يمكن استخدام المحرك المنقول مباشرة:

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

## قراءة النتيجة {#reading-the-result}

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

## تفاصيل النموذج والمرجع الداخلية {#model--reference-internals}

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

## واجهات العرض والتخصيص {#ui-surfaces--theming}

```dart
// Control bar (replaces the ayah audio bar inside tasmee mode)
TasmeeControlWidget(isDark: false);

// Bottom sheets (also open automatically after each evaluation)
await showTasmeeResultSheet(context: context, isDark: false);
await showTasmeeSettingsSheet(context: context, isDark: false);

// Top bar entry point
QuranTopBarStyle(showTasmeeButton: true, tasmeeIconPath: myMicSvg);
```

كل شيء قابل للتخصيص عبر `TasmeeStyle` (شريط التحكم، ولوحتا النتائج والإعدادات، وكل نص قابل
للترجمة، ولون الإخفاء، وألوان الحكم)، ويُمرَّر عبر `QuranLibraryTheme(tasmeeStyle: ...)` أو يُقرأ
من `TasmeeTheme.of(context)`.


## الصلاحيات المطلوبة من التطبيق المضيف {#permissions-required-from-the-host-app}

تضيف المكتبة `RECORD_AUDIO` إلى ملف Android manifest تلقائيًا. أما تطبيقات iOS وmacOS فعليها
أن تعلن استخدام الميكروفون بنفسها:

`ios/Runner/Info.plist`:

```xml
<key>NSMicrophoneUsageDescription</key>
<string>يستخدم التطبيق الميكروفون لتسجيل تسميعك والتحقق من قراءتك.</string>
```

`macos/Runner/DebugProfile.entitlements` و`Release.entitlements`:

```xml
<key>com.apple.security.device.audio-input</key>
<true/>
```

## بداية سريعة {#quick-start}

```dart
// The button lives in the default Quran top bar — nothing else to wire.
QuranLibraryScreen(isDark: false);

// Optional: pre-download the offline model ahead of first use.
final ready = await TasmeeModelService().isModelReady();
if (!ready) {
  await TasmeeModelService().downloadModel();
}
```

> يُخفى زر التسميع تلقائيًا على الويب، فالميكروفون والنموذج دون اتصال غير مدعومين هناك.
