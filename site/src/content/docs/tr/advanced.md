---
title: "İleri Düzey"
order: 20
anchor: "advanced"
version: "5.2.0"
sourceHash: "9c7cc4c32727"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Özel sayı dönüştürme {#custom-number-conversion}

Varsayılan olarak rakamlar `appLanguageCode` değerine göre gösterilir. Kendi dönüştürmenizi kullanmak için:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## Önbellek {#cache}

`QuranLibrary`, arama sonuçlarını ve ad listelerini bellekte önbelleğe alır:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## Denetleyiciler {#controllers}

Paket içeride GetX kullanır. Şu tekil nesneler ileri düzey kullanımlar için herkese açıktır:

| Denetleyici | Amaç |
| --- | --- |
| `QuranCtrl.instance` | Mushaf durumu, sayfalar, görünüm modu |
| `AudioCtrl.instance` | Ayet ve sure sesi |
| `AutoScrollCtrl.instance` | Otomatik kaydırma |
| `TafsirCtrl.instance` | Tefsir ve mealler |
| `TasmeeCtrl.instance` | Tasmeeʿ |

---
