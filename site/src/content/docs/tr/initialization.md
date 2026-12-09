---
title: "Başlatma"
order: 4
anchor: "initialization"
version: "5.2.0"
sourceHash: "3766d0380659"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`runApp` öncesinde `QuranLibrary.init()` metodunu bir kez çağırın:

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await QuranLibrary.init();

  // Optional: enable word-by-word audio (call after init)
  QuranLibrary.initWordAudio();

  runApp(const MyApp());
}
```

`init` şu isteğe bağlı parametreleri kabul eder:

| Parametre | Tür | Açıklama |
| --- | --- | --- |
| `userBookmarks` | `Map<int, List<BookmarkModel>>?` | Renk koduna göre gruplanmış başlangıç yer imleri (bkz. [Yer İmleri](../bookmarks/)). |
| `overwriteBookmarks` | `bool` (varsayılan `false`) | `true` ise kayıtlı yer imlerini `userBookmarks` ile değiştirir. |
| `numberConverter` | `NumberConverterCallback?` | Rakamları gösterim için dönüştüren özel bir fonksiyon (bkz. [Özel sayı dönüştürme](../advanced/#custom-number-conversion)). |

`init` idempotenttir; yeniden çağırmanın hiçbir etkisi yoktur.

---
