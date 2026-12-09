---
title: "Verificación de la recitación con IA (Tasmee)"
order: 19
anchor: "ai-recitation-checking-tasmee"
version: "5.2.0"
sourceHash: "0977c9cfee4b"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Verificación de la memorización con IA. Activa el modo Tasmeeʿ con el botón del micrófono en la barra superior. Las palabras de la página se ocultan (los números de fin de aleya siguen visibles), los controles de audio se apartan y aparece una barra de grabar/detener.

Mientras el usuario recita, las palabras se revelan una a una. La palabra actual se resalta, y cada palabra se vuelve verde (correcta) o roja (incorrecta) cuando se ha pronunciado por completo. Al detener se abre una hoja de resultados con los errores de tajwid, pronunciación y tashkeel, con los fonemas esperados y recitados lado a lado.

## Motores {#engines}

| Motor | Revelado de palabras en directo | Internet |
| --- | --- | --- |
| **Sin conexión (predeterminado)**: Quran-Lab Zipformer v3.1 mediante `sherpa_onnx` | ✅ | Se necesita una vez, para descargar un modelo de 73 MB en el primer uso (nunca va incluido). Después funciona totalmente sin conexión. |
| **Servidor**: [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (resultados tras detener) | Siempre necesario |

La elección del motor, la URL del servidor y la descarga del modelo se gestionan desde la hoja de ajustes (⚙) dentro del modo Tasmeeʿ y se guardan automáticamente.

## Colores de error {#error-colors}

Cada palabra revelada recibe un subrayado de color dibujado por el motor de texto:

- **Verde**: correcta.
- **Morado**: error de tajwid (madd, shadda, qalqalah, ghunnah, ikhfāʾ).
- **Rojo**: error de pronunciación (letra incorrecta, sobrante o ausente).
- **Naranja**: error de tashkeel.

Los colores se clasifican en directo durante la recitación. La evaluación final tras detener tiene prioridad y los afina.

> **Nota:** la corrección automática puede equivocarse y no sustituye a un maestro cualificado. La precisión es menor con niños menores de 12 años. (Este aviso lo exige la licencia del modelo [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio).)

## Inicio rápido {#quick-start}

Tasmeeʿ está integrado en `QuranLibraryScreen`. Solo necesitas los [permisos de la plataforma](../platform-setup/).

```dart
QuranLibraryScreen(parentContext: context);

// Optional: download the offline model ahead of first use
if (!await TasmeeModelService().isModelReady()) {
  await TasmeeModelService().downloadModel(onProgress: (p) => debugPrint('$p'));
}
```

## Control programático (`TasmeeCtrl`) {#programmatic-control-tasmeectrl}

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

### Estado reactivo (funciona dentro de `Obx`) {#reactive-state-works-inside-obx}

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

## Leer el resultado {#reading-the-result}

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

## Superficies de interfaz y temas {#ui-surfaces--theming}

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

Todos los elementos visuales de Tasmeeʿ (la barra de control, las hojas, cada etiqueta, el color de las palabras ocultas y los colores de veredicto como `correctColor`, `tajweedErrorColor`, `normalErrorColor` y `tashkeelErrorColor`) provienen de `TasmeeStyle`. Para proporcionar uno, envuelve la pantalla en un `TasmeeTheme`:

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

Si creas tus propios controles de Tasmeeʿ, pasa `isShowTasmeeControl: false` a `QuranLibraryScreen`.

<details>
<summary><strong>API de bajo nivel del motor</strong> (integraciones personalizadas sin la interfaz)</summary>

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
