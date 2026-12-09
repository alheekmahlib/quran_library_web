---
title: "متقدم"
order: 20
anchor: "advanced"
version: "5.2.0"
sourceHash: "9c7cc4c32727"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## تحويل الأرقام المخصص {#custom-number-conversion}

تُعرض الأرقام افتراضيًا حسب `appLanguageCode`. ولاستخدام تحويلك الخاص:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## التخزين المؤقت {#cache}

يخزّن `QuranLibrary` نتائج البحث وقوائم الأسماء في الذاكرة:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## المتحكمات {#controllers}

تستخدم المكتبة GetX داخليًا. وهذه الكائنات الوحيدة متاحة للاستخدامات المتقدمة:

| المتحكم | الغرض |
| --- | --- |
| `QuranCtrl.instance` | حالة المصحف والصفحات ونمط العرض |
| `AudioCtrl.instance` | صوت الآيات والسور |
| `AutoScrollCtrl.instance` | التمرير التلقائي |
| `TafsirCtrl.instance` | التفسير والترجمات |
| `TasmeeCtrl.instance` | التسميع |

---
