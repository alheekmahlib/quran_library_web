---
title: "Yapay zekâ ile tilavet kontrolü (التسميع)"
order: 8
anchor: "ai-recitation-checking-التسميع"
version: "5.0.1"
sourceHash: "1872493d9a27"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Yapay zekâ destekli ezber kontrolü: tesmî modunu Kur'an üst çubuğundan (mikrofon düğmesi) açın. Sayfadaki
kelimeler gizlenir (ayet sonu numaraları görünür kalır), ses ve diğer kontroller geri çekilir ve yerine bir
kaydet/durdur çubuğu gelir. Siz okurken kelimeler adım adım açılır: geçerli kelime vurgulanır ve tamamlanan
her kelime tam olarak telaffuz edildikten sonra yeşil (doğru) veya kırmızı (yanlış) renklendirilir.
Durdurduğunuzda, beklenen ve okunan fonemlerle birlikte tecvid / telaffuz / harekeleme hatalarını listeleyen
bir sonuç alt sayfası açılır.

İki motor desteklenir:

| Motor | Kelimelerin canlı açılması | İnternet |
| --- | --- | --- |
| **Çevrimdışı (varsayılan)** — `sherpa_onnx` üzerinden Quran-Lab zipformer v3.1 | ✅ | Yalnızca bir kez — ilk kullanımda 73MB'lık bir model indirilir (asset'lere asla gömülmez), sonra tesmî tamamen çevrimdışı çalışır |
| **Sunucu** — [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (sonuçlar durdurduktan sonra) | Gerekli |

Motor seçimi, sunucu URL'si ve model indirme, mod içindeki ayarlar sayfasından (⚙) yönetilir ve otomatik
olarak kaydedilir. Sunucu modu doğası gereği toplu çalışır: kelimeler durdurduktan sonra sonuçlarla birlikte
görünür.

**Hata türüne göre alt çizgiler:** açılan her kelimenin altına metin motoru renkli bir çizgi çizer (COLR mushaf
yazı tipleriyle çalışır): doğru kelimeler için yeşil; okurken de hatalar için canlı sınıflandırılan bir renk:
**tecvid için mor** (med/şedde/kalkale/gunne/ihfa), **telaffuz için kırmızı** (yanlış/fazla/eksik harf),
**harekeleme için turuncu**. Durdurduktan sonraki nihai değerlendirme esas alınır ve sınıflandırmayı
iyileştirir. Tüm renkler `TasmeeStyle.correctColor`, `tajweedErrorColor`, `normalErrorColor` ve
`tashkeelErrorColor` ile özelleştirilebilir.

> **Not:** otomatik düzeltme hatalı olabilir ve icazetli bir hocanın yerini tutmaz; 12 yaşından küçük
> çocuklarda doğruluk daha düşüktür. ([Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio)
> model lisansı bunu gerektirir.)

## Programla kontrol (TasmeeCtrl) {#programmatic-control-tasmeectrl}

Tesmî arayüzünün yaptığı her şey `TasmeeCtrl.instance` üzerinden programla da yapılabilir:

## Tesmî modunu açıp kapatma {#toggle-tasmee-mode}

```dart
final tasmee = TasmeeCtrl.instance;

// Enter tasmee mode (hides the current page's words, stops audio/auto-scroll)
await tasmee.enterTasmeeMode();

// Or toggle (enter if idle, exit if active)
tasmee.toggleTasmeeMode();

// Exit and restore the normal view
tasmee.exitTasmeeMode();
```

## Kaydetme ve değerlendirme {#record--evaluate}

```dart
// Start recording (prepares the engine — downloads the model on first
// offline use — then streams live word tracking)
await tasmee.startRecording();

// Stop, evaluate, and open the results bottom sheet
await tasmee.stopRecording();

// Re-hide everything and start over on the same page
await tasmee.retryTasmee();
```

## Sayfaya göz atma ve durum {#peek-at-the-page--state}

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

## Kelime durumunu sorgulama {#word-status-lookup}

Her kelimenin tesmî durumu `'$ayahUq:$wordNumber'` anahtarıyla tutulur (wordNumber 1'den başlar,
`WordRef`/`QpcV4WordSegment` ile aynı):

```dart
final status = tasmee.wordStatusOf('$12:3');
// TasmeeWordStatus.hidden | current | correct | incorrect
```

## Motor ayarları {#engine-settings}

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

## Düşük seviyeli motor API'si {#low-level-engine-api}

Özel entegrasyonlar için (arayüz olmadan) taşınan motor doğrudan kullanılabilir:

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

## Sonucu okuma {#reading-the-result}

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

## Model ve referansın iç yapısı {#model--reference-internals}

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

## Arayüz yüzeyleri ve temalar {#ui-surfaces--theming}

```dart
// Control bar (replaces the ayah audio bar inside tasmee mode)
TasmeeControlWidget(isDark: false);

// Bottom sheets (also open automatically after each evaluation)
await showTasmeeResultSheet(context: context, isDark: false);
await showTasmeeSettingsSheet(context: context, isDark: false);

// Top bar entry point
QuranTopBarStyle(showTasmeeButton: true, tasmeeIconPath: myMicSvg);
```

Her şey `TasmeeStyle` ile özelleştirilebilir (kontrol çubuğu, sonuç/ayar sayfaları, i18n için her etiket,
gizleme rengi, değerlendirme renkleri); `QuranLibraryTheme(tasmeeStyle: ...)` ile verilir veya
`TasmeeTheme.of(context)` ile okunur.


## Ana uygulamanın vermesi gereken izinler {#permissions-required-from-the-host-app}

Paket, `RECORD_AUDIO` iznini Android manifest'ine zaten ekler. iOS/macOS uygulamaları mikrofon kullanımını
kendileri bildirmelidir:

`ios/Runner/Info.plist`:

```xml
<key>NSMicrophoneUsageDescription</key>
<string>يستخدم التطبيق الميكروفون لتسجيل تسميعك والتحقق من قراءتك.</string>
```

`macos/Runner/DebugProfile.entitlements` ve `Release.entitlements`:

```xml
<key>com.apple.security.device.audio-input</key>
<true/>
```

## Hızlı başlangıç {#quick-start}

```dart
// The button lives in the default Quran top bar — nothing else to wire.
QuranLibraryScreen(isDark: false);

// Optional: pre-download the offline model ahead of first use.
final ready = await TasmeeModelService().isModelReady();
if (!ready) {
  await TasmeeModelService().downloadModel();
}
```

> Tesmî düğmesi web'de otomatik olarak gizlenir; mikrofon ve çevrimdışı model orada desteklenmez.
