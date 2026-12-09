---
title: "উন্নত"
order: 20
anchor: "advanced"
version: "5.2.0"
sourceHash: "9c7cc4c32727"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## কাস্টম সংখ্যা রূপান্তর {#custom-number-conversion}

ডিফল্টভাবে অঙ্কগুলো `appLanguageCode` অনুযায়ী দেখানো হয়। নিজের রূপান্তর ব্যবহার করতে:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## ক্যাশ {#cache}

`QuranLibrary` অনুসন্ধানের ফলাফল ও নামের তালিকা মেমরিতে ক্যাশ করে:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## কন্ট্রোলার {#controllers}

প্যাকেজটি অভ্যন্তরীণভাবে GetX ব্যবহার করে। উন্নত ব্যবহারের জন্য এই সিঙ্গেলটনগুলো পাবলিক:

| কন্ট্রোলার | উদ্দেশ্য |
| --- | --- |
| `QuranCtrl.instance` | মুসহাফের অবস্থা, পৃষ্ঠা, প্রদর্শন মোড |
| `AudioCtrl.instance` | আয়াত ও সূরার অডিও |
| `AutoScrollCtrl.instance` | স্বয়ংক্রিয় স্ক্রল |
| `TafsirCtrl.instance` | তাফসীর ও অনুবাদ |
| `TasmeeCtrl.instance` | তাসমী |

---
