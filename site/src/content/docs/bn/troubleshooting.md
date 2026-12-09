---
title: "সমস্যা সমাধান"
order: 21
anchor: "troubleshooting"
version: "5.2.0"
sourceHash: "e7a15a3eaabe"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

| সমস্যা | সমাধান |
| --- | --- |
| Material 3-এর সাথে লেআউট ঠিক দেখায় না | Material 3 সংস্করণ 3.2.0 থেকে সমর্থিত। আপনার থিমে এখনও ফাঁকা জায়গার সমস্যা দেখলে `ThemeData(useMaterial3: false)` চেষ্টা করুন, যা উদাহরণ অ্যাপে ব্যবহৃত হয়। |
| Android-এ নোটিফিকেশন বা লক-স্ক্রিন নিয়ন্ত্রণ নেই | `MainActivity`-কে `AudioServiceActivity` থেকে উত্তরাধিকার দিন ([Android সেটআপ](../platform-setup/#android))। |
| iOS-এ অ্যাপ ব্যাকগ্রাউন্ডে গেলে অডিও থেমে যায় | `Info.plist`-এ `UIBackgroundModes → audio` যোগ করুন। |
| macOS-এ নেটওয়ার্ক অনুরোধ ব্যর্থ হয় | দুটি entitlements ফাইলেই `com.apple.security.network.client` যোগ করুন। |
| তাসমী বোতাম নেই | ওয়েবে এটি ইচ্ছাকৃতভাবে লুকানো। অন্য প্ল্যাটফর্মে `QuranTopBarStyle.showTasmeeButton` দেখুন। |
| মাইক্রোফোন রেকর্ড করে না | `NSMicrophoneUsageDescription` (iOS/macOS) ও `com.apple.security.device.audio-input` (macOS) যোগ করুন। |
| `jumpTo…` কিছুই করে না | এই মেথডগুলো 1 থেকে শুরু হওয়া নম্বর নেয়। কোনো কুরআন স্ক্রিন খোলা না থাকলে পরের বার স্ক্রিন খোলার সময় কার্যকর হয়। |
| `getTafsirOfAyah` খালি তালিকা ফেরত দেয় | এটি শুধু লোড হওয়া তাফসীরে খোঁজে। আগে সেই পৃষ্ঠার জন্য `fetchTafsir(pageNumber: …)` কল করুন ([তাফসীর](../tafsir-translation/))। |

---
