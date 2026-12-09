---
title: "Yapay Zekâ ile Tilavet Kontrolü (Tasmee)"
order: 19
anchor: "ai-recitation-checking-tasmee"
version: "5.2.0"
sourceHash: "0977c9cfee4b"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Yapay zekâ destekli hafızlık kontrolü. Tasmeeʿ modunu üst çubuktaki mikrofon düğmesinden açın. Sayfadaki kelimeler gizlenir (ayet sonu numaraları görünür kalır), ses kontrolleri kenara çekilir ve bir kaydet/durdur çubuğu belirir.

Kullanıcı okudukça kelimeler tek tek açılır. Geçerli kelime vurgulanır ve her kelime tamamen telaffuz edildiğinde yeşile (doğru) veya kırmızıya (yanlış) döner. Durdurmak, beklenen ve okunan sesbirimleri yan yana gösteren, tecvid, telaffuz ve hareke hatalarını listeleyen bir sonuç sayfası açar.

## Motorlar {#engines}

| Motor | Kelimelerin canlı açılması | İnternet |
| --- | --- | --- |
| **Çevrimdışı (varsayılan)**: `sherpa_onnx` üzerinden Quran-Lab Zipformer v3.1 | ✅ | İlk kullanımda 73 MB'lık bir modeli indirmek için bir kez gerekir (pakete asla dahil edilmez). Sonrasında tamamen çevrimdışı çalışır. |
| **Sunucu**: [quran-muaalem](https://github.com/obadx/quran-muaalem) | ❌ (sonuçlar durdurduktan sonra) | Her zaman gerekir |

Motor seçimi, sunucu URL'si ve model indirme, Tasmeeʿ modundaki ayarlar sayfasından (⚙) yönetilir ve otomatik olarak kaydedilir.

## Hata renkleri {#error-colors}

Açılan her kelimenin altına metin motoru tarafından renkli bir çizgi çizilir:

- **Yeşil**: doğru.
- **Mor**: tecvid hatası (med, şedde, kalkale, gunne, ihfa).
- **Kırmızı**: telaffuz hatası (yanlış, fazla veya eksik harf).
- **Turuncu**: hareke hatası.

Renkler tilavet sırasında canlı olarak sınıflandırılır. Durdurduktan sonraki nihai değerlendirme önceliklidir ve onları netleştirir.

> **Not:** otomatik düzeltme yanılabilir ve yetkin bir hocanın yerini tutmaz. 12 yaşından küçük çocuklarda doğruluk daha düşüktür. (Bu uyarı [Quran-Lab NPL-1.2](https://github.com/alheekmahlib/quran_audio) model lisansının gereğidir.)

## Hızlı başlangıç {#quick-start}

Tasmeeʿ, `QuranLibraryScreen` içinde yerleşiktir. Yalnızca [platform izinlerine](../platform-setup/) ihtiyacınız vardır.

```dart
QuranLibraryScreen(parentContext: context);

// Optional: download the offline model ahead of first use
if (!await TasmeeModelService().isModelReady()) {
  await TasmeeModelService().downloadModel(onProgress: (p) => debugPrint('$p'));
}
```

## Programatik kontrol (`TasmeeCtrl`) {#programmatic-control-tasmeectrl}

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

### Reaktif durum (`Obx` içinde çalışır) {#reactive-state-works-inside-obx}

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

## Sonucu okuma {#reading-the-result}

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

## Arayüz yüzeyleri ve temalar {#ui-surfaces--theming}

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

Tasmeeʿ'nin tüm görselleri (kontrol çubuğu, sayfalar, her etiket, gizli kelime rengi ve `correctColor`, `tajweedErrorColor`, `normalErrorColor` ve `tashkeelErrorColor` gibi değerlendirme renkleri) `TasmeeStyle` kaynaklıdır. Kendi stilinizi sağlamak için ekranı bir `TasmeeTheme` ile sarın:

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

Kendi Tasmeeʿ kontrollerinizi yapıyorsanız `QuranLibraryScreen` ekranına `isShowTasmeeControl: false` verin.

<details>
<summary><strong>Düşük seviyeli motor API'si</strong> (arayüz olmadan özel entegrasyonlar)</summary>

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
