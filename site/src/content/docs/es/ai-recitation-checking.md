---
title: "Revisión de la recitación con IA (التسميع)"
order: 8
anchor: "ai-recitation-checking-التسميع"
version: "5.0.1"
sourceHash: "1872493d9a27"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Revisión de la memorización con IA: activa el modo tasmee desde la barra superior del Corán (botón
del micrófono). Las palabras de la página se ocultan (los números de fin de aleya siguen visibles), el
audio y los demás controles se apartan y aparece una barra de grabar/detener. Mientras recitas, las
palabras se revelan poco a poco: la palabra actual se resalta y cada palabra terminada se colorea de
verde (correcta) o rojo (incorrecta) cuando se ha pronunciado por completo. Al detener se abre una hoja
inferior con los resultados, que enumera los errores de tajwid, pronunciación y tashkil, con los fonemas
esperados frente a los recitados.

Admite dos motores:

| Motor | Revelado de palabras en vivo | Internet |
| --- | --- | --- |
| **Sin conexión (predeterminado)** — Quran-Lab zipformer v3.1 mediante `sherpa_onnx` | ✅ | Solo una vez: se descarga un modelo de 73MB en el primer uso (nunca se incluye en los assets) y después tasmee funciona totalmente sin conexión |
| **Servidor** — [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (resultados tras detener) | Necesario |

La elección del motor, la URL del servidor y la descarga del modelo se gestionan desde la hoja de
ajustes del modo (⚙) y se guardan automáticamente. El modo servidor procesa por lotes por naturaleza:
las palabras aparecen con los resultados después de detener.

**Subrayados según el tipo de error:** cada palabra revelada recibe un subrayado de color dibujado por el
motor de texto (funciona con las fuentes COLR del mushaf): verde para las palabras correctas y, mientras
recitas, un color clasificado en vivo para los errores: **morado para tajwid**
(madd/shadda/qalqala/ghunna/ikhfa), **rojo para pronunciación** (letra incorrecta, sobrante o que falta)
y **naranja para tashkil**. La evaluación final tras detener es la que cuenta y afina la clasificación.
Todos los colores se pueden personalizar con `TasmeeStyle.correctColor`, `tajweedErrorColor`,
`normalErrorColor` y `tashkeelErrorColor`.

> **Nota:** la corrección automática puede equivocarse y no sustituye a un maestro acreditado; la
> precisión es menor en niños menores de 12 años. (Lo exige la licencia del modelo
> [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio).)

## Control programático (TasmeeCtrl) {#programmatic-control-tasmeectrl}

Todo lo que hace la interfaz de tasmee está disponible por código a través de `TasmeeCtrl.instance`:

## Activar o desactivar el modo tasmee {#toggle-tasmee-mode}

```dart
final tasmee = TasmeeCtrl.instance;

// Enter tasmee mode (hides the current page's words, stops audio/auto-scroll)
await tasmee.enterTasmeeMode();

// Or toggle (enter if idle, exit if active)
tasmee.toggleTasmeeMode();

// Exit and restore the normal view
tasmee.exitTasmeeMode();
```

## Grabar y evaluar {#record--evaluate}

```dart
// Start recording (prepares the engine — downloads the model on first
// offline use — then streams live word tracking)
await tasmee.startRecording();

// Stop, evaluate, and open the results bottom sheet
await tasmee.stopRecording();

// Re-hide everything and start over on the same page
await tasmee.retryTasmee();
```

## Ver la página un momento y estado {#peek-at-the-page--state}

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

## Consultar el estado de una palabra {#word-status-lookup}

El estado de tasmee de cada palabra se indexa con `'$ayahUq:$wordNumber'` (wordNumber empieza en 1,
igual que en `WordRef`/`QpcV4WordSegment`):

```dart
final status = tasmee.wordStatusOf('$12:3');
// TasmeeWordStatus.hidden | current | correct | incorrect
```

## Ajustes del motor {#engine-settings}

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

## API del motor de bajo nivel {#low-level-engine-api}

Para integraciones propias (sin interfaz), el motor portado se puede usar directamente:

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

## Leer el resultado {#reading-the-result}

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

## Detalles internos del modelo y la referencia {#model--reference-internals}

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

## Superficies de interfaz y temas {#ui-surfaces--theming}

```dart
// Control bar (replaces the ayah audio bar inside tasmee mode)
TasmeeControlWidget(isDark: false);

// Bottom sheets (also open automatically after each evaluation)
await showTasmeeResultSheet(context: context, isDark: false);
await showTasmeeSettingsSheet(context: context, isDark: false);

// Top bar entry point
QuranTopBarStyle(showTasmeeButton: true, tasmeeIconPath: myMicSvg);
```

Todo se puede personalizar con `TasmeeStyle` (barra de control, hojas de resultados y ajustes, cada
texto para i18n, color de ocultación, colores del veredicto), inyectado mediante
`QuranLibraryTheme(tasmeeStyle: ...)` o leído desde `TasmeeTheme.of(context)`.


## Permisos que debe declarar la app anfitriona {#permissions-required-from-the-host-app}

El paquete ya añade `RECORD_AUDIO` al manifiesto de Android. Las apps de iOS/macOS deben declarar el uso
del micrófono por su cuenta:

`ios/Runner/Info.plist`:

```xml
<key>NSMicrophoneUsageDescription</key>
<string>يستخدم التطبيق الميكروفون لتسجيل تسميعك والتحقق من قراءتك.</string>
```

`macos/Runner/DebugProfile.entitlements` y `Release.entitlements`:

```xml
<key>com.apple.security.device.audio-input</key>
<true/>
```

## Inicio rápido {#quick-start}

```dart
// The button lives in the default Quran top bar — nothing else to wire.
QuranLibraryScreen(isDark: false);

// Optional: pre-download the offline model ahead of first use.
final ready = await TasmeeModelService().isModelReady();
if (!ready) {
  await TasmeeModelService().downloadModel();
}
```

> El botón de tasmee se oculta automáticamente en la web: allí no se admiten el micrófono ni el modelo
> sin conexión.
