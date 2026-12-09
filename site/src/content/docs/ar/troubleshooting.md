---
title: "حل المشكلات"
order: 21
anchor: "troubleshooting"
version: "5.2.0"
sourceHash: "e7a15a3eaabe"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

| المشكلة | الحل |
| --- | --- |
| التخطيط يبدو مختلًا مع Material 3 | Material 3 مدعوم منذ 3.2.0. إن ظلت مشكلات المسافات في سمتك، فجرّب `ThemeData(useMaterial3: false)` كما في تطبيق المثال. |
| لا إشعار ولا أدوات تحكم في شاشة القفل على Android | اجعل `MainActivity` يرث من `AudioServiceActivity` ([إعداد Android](../platform-setup/#android)). |
| يتوقف الصوت حين ينتقل التطبيق إلى الخلفية على iOS | أضف `UIBackgroundModes → audio` إلى `Info.plist`. |
| تفشل طلبات الشبكة على macOS | أضف `com.apple.security.network.client` إلى ملفي الصلاحيات كليهما. |
| زر التسميع غير موجود | يُخفى على الويب عمدًا. وعلى المنصات الأخرى، تحقق من `QuranTopBarStyle.showTasmeeButton`. |
| الميكروفون لا يسجّل | أضف `NSMicrophoneUsageDescription` (iOS/macOS) و`com.apple.security.device.audio-input` (macOS). |
| `jumpTo…` لا يفعل شيئًا | هذه الدوال تأخذ أرقامًا تبدأ من 1. وحين لا تكون شاشة قرآن مفتوحة، تسري عند فتح الشاشة التالية. |
| `getTafsirOfAyah` يعيد قائمة فارغة | لا يبحث إلا في التفسير المحمَّل. استدعِ `fetchTafsir(pageNumber: …)` لتلك الصفحة أولًا ([التفسير](../tafsir-translation/)). |

---
