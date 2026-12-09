---
title: "پشکنینی خوێندنەوە بە زیرەکیی دەستکرد (تەسمیع)"
order: 19
anchor: "ai-recitation-checking-tasmee"
version: "5.2.0"
sourceHash: "0977c9cfee4b"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

پشکنینی لەبەرکردن بە زیرەکیی دەستکرد. شێوازی تەسمیع لە دوگمەی مایکرۆفۆنی شریتی سەرەوە چالاک بکە. وشەکانی لاپەڕە دەشاردرێنەوە (ژمارەکانی کۆتایی ئایەت دیار دەمێننەوە)، کۆنترۆڵەکانی دەنگ لادەچن، و شریتێکی تۆمارکردن/ڕاگرتن دەردەکەوێت.

کاتێک بەکارهێنەر دەخوێنێتەوە، وشەکان یەک لە دوای یەک دەردەکەون. وشەی ئێستا دیار دەکرێت، و هەر وشەیەک دوای ئەوەی بە تەواوی دەربڕدرا سەوز (ڕاست) یان سوور (هەڵە) دەبێت. ڕاگرتن پەڕەیەکی ئەنجام دەکاتەوە کە هەڵەکانی تەجوید، دەربڕین و بزوێن ڕیز دەکات، لەگەڵ دەنگە چاوەڕوانکراو و خوێندراوەکان لە تەنیشت یەک.

## مەکینەکان {#engines}

| مەکینە | دەرکەوتنی ڕاستەوخۆی وشەکان | ئینتەرنێت |
| --- | --- | --- |
| **بێ ئینتەرنێت (بنەڕەت)**: Quran-Lab Zipformer v3.1 لە ڕێگەی `sherpa_onnx` | ✅ | تەنها یەک جار پێویستە، بۆ داگرتنی مۆدێلێکی 73 مێگابایتی لە یەکەم بەکارهێناندا (هەرگیز لەناو پاکێجدا نییە). دوای ئەوە بە تەواوی بێ ئینتەرنێت کار دەکات. |
| **ڕاژەکار**: [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (ئەنجامەکان دوای ڕاگرتن) | هەمیشە پێویستە |

هەڵبژاردنی مەکینە، بەستەری ڕاژەکار و داگرتنی مۆدێل لە پەڕەی ڕێکخستنەکان (⚙) لەناو شێوازی تەسمیعدا بەڕێوەدەبرێن و بە خۆکاری پاشەکەوت دەکرێن.

## ڕەنگەکانی هەڵە {#error-colors}

مەکینەی دەق هێڵێکی ڕەنگاوڕەنگ لە ژێر هەر وشەیەکی دەرکەوتوو دەکێشێت:

- **سەوز**: ڕاست.
- **مۆر**: هەڵەی تەجوید (مەد، شەددە، قەلقەلە، غوننە، ئیخفا).
- **سوور**: هەڵەی دەربڕین (پیتی هەڵە، زیادە یان لەبیرچوو).
- **پرتەقاڵی**: هەڵەی بزوێن.

ڕەنگەکان لە کاتی خوێندنەوەدا ڕاستەوخۆ پۆلێن دەکرێن. هەڵسەنگاندنی کۆتایی دوای ڕاگرتن پێشیان دەکەوێت و وردتریان دەکات.

> **تێبینی:** ڕاستکردنەوەی خۆکار لەوانەیە هەڵە بکات و جێگەی مامۆستایەکی شارەزا ناگرێتەوە. وردی بۆ منداڵانی خوار 12 ساڵ کەمترە. (ئەم ئاگادارییە مۆڵەتی مۆدێلی [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio) داوای دەکات.)

## دەستپێکی خێرا {#quick-start}

تەسمیع لەناو `QuranLibraryScreen`ـدایە. تەنها پێویستت بە [مۆڵەتەکانی پلاتفۆرم](../platform-setup/) هەیە.

```dart
QuranLibraryScreen(parentContext: context);

// Optional: download the offline model ahead of first use
if (!await TasmeeModelService().isModelReady()) {
  await TasmeeModelService().downloadModel(onProgress: (p) => debugPrint('$p'));
}
```

## کۆنترۆڵ بە پرۆگرام (`TasmeeCtrl`) {#programmatic-control-tasmeectrl}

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

### باری کارلێککەر (لەناو `Obx` کار دەکات) {#reactive-state-works-inside-obx}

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

## خوێندنەوەی ئەنجام {#reading-the-result}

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

## بەشەکانی ڕووکار و ستایل {#ui-surfaces--theming}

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

هەموو بینراوەکانی تەسمیع (شریتی کۆنترۆڵ، پەڕەکان، هەموو ناونیشانەکان، ڕەنگی وشەی شاراوە، و ڕەنگەکانی بڕیار وەک `correctColor`، `tajweedErrorColor`، `normalErrorColor` و `tashkeelErrorColor`) لە `TasmeeStyle`ـەوە دێن. بۆ دابینکردنی ستایلی خۆت، شاشەکە لە `TasmeeTheme`ـێکدا بپێچە:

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

ئەگەر کۆنترۆڵەکانی تەسمیع خۆت دروست دەکەیت، `isShowTasmeeControl: false` بنێرە بۆ `QuranLibraryScreen`.

<details>
<summary><strong>APIـی مەکینەی ئاست نزم</strong> (یەکخستنی تایبەت بەبێ ڕووکار)</summary>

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
