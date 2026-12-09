---
title: "مسائل کا حل"
order: 21
anchor: "troubleshooting"
version: "5.2.0"
sourceHash: "e7a15a3eaabe"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

| مسئلہ | حل |
| --- | --- |
| Material 3 کے ساتھ لے آؤٹ ٹھیک نہیں لگتا | Material 3 ورژن 3.2.0 سے سپورٹ ہے۔ اگر آپ کی تھیم میں اب بھی فاصلے کے مسائل ہوں تو `ThemeData(useMaterial3: false)` آزمائیں، جو مثال والی ایپ استعمال کرتی ہے۔ |
| Android پر نوٹیفکیشن یا لاک اسکرین کنٹرولز نہیں | `MainActivity` کو `AudioServiceActivity` سے وراثت دیں ([Android سیٹ اپ](../platform-setup/#android))۔ |
| iOS پر ایپ بیک گراؤنڈ میں جانے پر آڈیو رک جاتی ہے | `Info.plist` میں `UIBackgroundModes → audio` شامل کریں۔ |
| macOS پر نیٹ ورک کی درخواستیں ناکام ہوتی ہیں | دونوں entitlements فائلوں میں `com.apple.security.network.client` شامل کریں۔ |
| تسمیع کا بٹن موجود نہیں | یہ ویب پر جان بوجھ کر چھپایا گیا ہے۔ دوسرے پلیٹ فارمز پر `QuranTopBarStyle.showTasmeeButton` چیک کریں۔ |
| مائیکروفون ریکارڈ نہیں کرتا | `NSMicrophoneUsageDescription` (iOS/macOS) اور `com.apple.security.device.audio-input` (macOS) شامل کریں۔ |
| `jumpTo…` کچھ نہیں کرتا | یہ میتھڈز 1 سے شروع ہونے والے نمبر لیتے ہیں۔ جب کوئی قرآن اسکرین کھلی نہ ہو تو یہ اگلی بار اسکرین کھلنے پر اثر کرتے ہیں۔ |
| `getTafsirOfAyah` خالی فہرست واپس کرتا ہے | یہ صرف لوڈ شدہ تفسیر میں تلاش کرتا ہے۔ پہلے اس صفحے کے لیے `fetchTafsir(pageNumber: …)` کال کریں ([تفسیر](../tafsir-translation/))۔ |

---
