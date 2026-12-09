---
title: "ایڈوانسڈ"
order: 20
anchor: "advanced"
version: "5.2.0"
sourceHash: "9c7cc4c32727"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## ہندسوں کی حسبِ ضرورت تبدیلی {#custom-number-conversion}

پہلے سے ہندسے `appLanguageCode` کے مطابق دکھائے جاتے ہیں۔ اپنی تبدیلی استعمال کرنے کے لیے:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## کیش {#cache}

`QuranLibrary` تلاش کے نتائج اور ناموں کی فہرستیں میموری میں کیش کرتا ہے:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## کنٹرولرز {#controllers}

پیکیج اندرونی طور پر GetX استعمال کرتا ہے۔ یہ سنگل ٹنز ایڈوانسڈ استعمال کے لیے عوامی ہیں:

| کنٹرولر | مقصد |
| --- | --- |
| `QuranCtrl.instance` | مصحف کی حالت، صفحات، ڈسپلے موڈ |
| `AudioCtrl.instance` | آیات اور سورتوں کی آڈیو |
| `AutoScrollCtrl.instance` | خودکار اسکرول |
| `TafsirCtrl.instance` | تفسیر اور تراجم |
| `TasmeeCtrl.instance` | تسمیع |

---
