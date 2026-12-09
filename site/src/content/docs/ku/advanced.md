---
title: "پێشکەوتوو"
order: 20
anchor: "advanced"
version: "5.2.0"
sourceHash: "9c7cc4c32727"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## گۆڕینی تایبەتی ژمارەکان {#custom-number-conversion}

بە بنەڕەت ژمارەکان بە پێی `appLanguageCode` پیشان دەدرێن. بۆ بەکارهێنانی گۆڕینی خۆت:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## کاش {#cache}

`QuranLibrary` ئەنجامەکانی گەڕان و لیستی ناوەکان لە بیرگەدا کاش دەکات:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## کۆنترۆڵەرەکان {#controllers}

پاکێجەکە لە ناوەوە GetX بەکاردەهێنێت. ئەم نموونە تاکانە بۆ بەکارهێنانی پێشکەوتوو گشتین:

| کۆنترۆڵەر | مەبەست |
| --- | --- |
| `QuranCtrl.instance` | باری موسحەف، لاپەڕەکان، شێوازی پیشاندان |
| `AudioCtrl.instance` | دەنگی ئایەت و سوورەت |
| `AutoScrollCtrl.instance` | خشاندنی خۆکار |
| `TafsirCtrl.instance` | تەفسیر و وەرگێڕانەکان |
| `TasmeeCtrl.instance` | تەسمیع |

---
