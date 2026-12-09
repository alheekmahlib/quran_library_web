---
title: "Lanjutan"
order: 20
anchor: "advanced"
version: "5.2.0"
sourceHash: "9c7cc4c32727"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Penukaran nombor tersuai {#custom-number-conversion}

Secara lalai, digit dipaparkan mengikut `appLanguageCode`. Untuk menggunakan penukaran anda sendiri:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## Cache {#cache}

`QuranLibrary` menyimpan hasil carian dan senarai nama dalam memori:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## Pengawal {#controllers}

Pakej ini menggunakan GetX secara dalaman. Singleton berikut adalah awam untuk kes penggunaan lanjutan:

| Pengawal | Tujuan |
| --- | --- |
| `QuranCtrl.instance` | Keadaan Mushaf, halaman, mod paparan |
| `AudioCtrl.instance` | Audio ayat dan surah |
| `AutoScrollCtrl.instance` | Tatal automatik |
| `TafsirCtrl.instance` | Tafsir dan terjemahan |
| `TasmeeCtrl.instance` | Tasmeeʿ |

---
