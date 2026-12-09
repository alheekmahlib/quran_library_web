---
title: "প্ল্যাটফর্ম সেটআপ"
order: 3
anchor: "platform-setup"
version: "5.2.0"
sourceHash: "044252e1748a"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Android {#android}

প্যাকেজটি আপনার হয়ে অডিও অনুমতি (`WAKE_LOCK`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) ও মাইক্রোফোন অনুমতি (`RECORD_AUDIO`) যোগ করে। `AndroidManifest.xml` সম্পাদনার প্রয়োজন নেই।

সিস্টেম মিডিয়া নিয়ন্ত্রণের (নোটিফিকেশন ও লক স্ক্রিন) জন্য আপনার `MainActivity`-কে অবশ্যই `AudioServiceActivity` থেকে উত্তরাধিকার নিতে হবে:

```kotlin
// Kotlin
import com.ryanheise.audioservice.AudioServiceActivity

class MainActivity : AudioServiceActivity()
```

```java
// Java
import com.ryanheise.audioservice.AudioServiceActivity;

public class MainActivity extends AudioServiceActivity {}
```

> এই পরিবর্তন ছাড়াও অ্যাপের ভেতরে অডিও বাজবে, কিন্তু `AudioService.init()` ব্যর্থ হতে পারে এবং সিস্টেম নিয়ন্ত্রণ দেখা যাবে না।

## iOS {#ios}

নিচের অংশটি `ios/Runner/Info.plist`-এ যোগ করুন:

```xml
<!-- Background audio playback -->
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>

<!-- Required only if you use Tasmeeʿ (recitation checking) -->
<key>NSMicrophoneUsageDescription</key>
<string>The app uses the microphone to record and check your recitation.</string>
```

## macOS {#macos}

নিচের অংশটি `macos/Runner/DebugProfile.entitlements` ও `macos/Runner/Release.entitlements` **দুটিতেই** যোগ করুন:

```xml
<!-- Network access (audio, tafsir, word info, Tasmeeʿ model download) -->
<key>com.apple.security.network.client</key>
<true/>

<!-- Required only if you use Tasmeeʿ -->
<key>com.apple.security.device.audio-input</key>
<true/>
```

তাসমী ব্যবহার করলে, iOS-এর মতো `macos/Runner/Info.plist`-এ `NSMicrophoneUsageDescription`-ও যোগ করুন।

## Web {#web}

ওয়েবে তাসমী ছাড়া সবকিছু কাজ করে: অফলাইন ইঞ্জিনের জন্য `dart:ffi` প্রয়োজন। ওয়েবে তাসমী বোতাম স্বয়ংক্রিয়ভাবে লুকানো থাকে।

## Windows / Linux {#windows--linux}

অতিরিক্ত কোনো সেটআপ লাগে না। Windows-এ `QuranLibrary.init()` আপনার হয়ে `just_audio_media_kit` ব্যাকএন্ড চালু করে।

---
