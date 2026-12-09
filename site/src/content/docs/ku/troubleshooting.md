---
title: "چارەسەری کێشەکان"
order: 21
anchor: "troubleshooting"
version: "5.2.0"
sourceHash: "e7a15a3eaabe"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

| کێشە | چارەسەر |
| --- | --- |
| دیزاین لەگەڵ Material 3 ناڕێک دەردەکەوێت | Material 3 لە وەشانی 3.2.0ـەوە پشتگیری دەکرێت. ئەگەر هێشتا کێشەی بۆشایی لە ڕووکارەکەتدا دەبینیت، `ThemeData(useMaterial3: false)` تاقی بکەرەوە کە ئەپی نموونە بەکاری دەهێنێت. |
| لە Android ئاگادارکردنەوە یان کۆنترۆڵی شاشەی قوفڵ نییە | با `MainActivity` لە `AudioServiceActivity` میرات بگرێت ([ڕێکخستنی Android](../platform-setup/#android)). |
| لە iOS کاتێک ئەپ دەچێتە پاشبنەما دەنگ ڕادەوەستێت | `UIBackgroundModes → audio` زیاد بکە بۆ `Info.plist`. |
| داواکارییەکانی تۆڕ لە macOS شکست دەهێنن | `com.apple.security.network.client` زیاد بکە بۆ هەردوو فایلی entitlements. |
| دوگمەی تەسمیع نییە | بە مەبەست لە وێبدا شاردراوەتەوە. لە پلاتفۆرمەکانی تر، `QuranTopBarStyle.showTasmeeButton` بپشکنە. |
| مایکرۆفۆن تۆمار ناکات | `NSMicrophoneUsageDescription` (iOS/macOS) و `com.apple.security.device.audio-input` (macOS) زیاد بکە. |
| `jumpTo…` هیچ ناکات | ئەم مێسۆدانە ژمارەی لە 1ـەوە دەستپێکردوو وەردەگرن. کاتێک هیچ شاشەیەکی قورئان کراوە نییە، جاری داهاتوو کە شاشەیەک کرایەوە کاریگەرییان دەبێت. |
| `getTafsirOfAyah` لیستێکی بەتاڵ دەگەڕێنێتەوە | تەنها لە تەفسیری بارکراودا دەگەڕێت. سەرەتا بۆ ئەو لاپەڕەیە `fetchTafsir(pageNumber: …)` بانگ بکە ([تەفسیر](../tafsir-translation/)). |

---
