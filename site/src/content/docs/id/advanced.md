---
title: "Lanjutan"
order: 20
anchor: "advanced"
version: "5.2.0"
sourceHash: "9c7cc4c32727"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Konversi angka kustom {#custom-number-conversion}

Secara bawaan, angka ditampilkan sesuai `appLanguageCode`. Untuk menggunakan konversi Anda sendiri:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## Cache {#cache}

`QuranLibrary` menyimpan hasil pencarian dan daftar nama di memori:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## Controller {#controllers}

Paket ini menggunakan GetX secara internal. Singleton berikut bersifat publik untuk kasus penggunaan lanjutan:

| Controller | Kegunaan |
| --- | --- |
| `QuranCtrl.instance` | Status Mushaf, halaman, mode tampilan |
| `AudioCtrl.instance` | Audio ayat dan surah |
| `AutoScrollCtrl.instance` | Gulir otomatis |
| `TafsirCtrl.instance` | Tafsir dan terjemahan |
| `TasmeeCtrl.instance` | Tasmeeʿ |

---
