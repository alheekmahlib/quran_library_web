---
title: "پلیٹ فارم سیٹ اپ"
order: 3
anchor: "platform-setup"
version: "5.2.0"
sourceHash: "044252e1748a"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Android {#android}

پیکیج آپ کی طرف سے آڈیو کی اجازتیں (`WAKE_LOCK`، `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) اور مائیکروفون کی اجازت (`RECORD_AUDIO`) شامل کر دیتا ہے۔ آپ کو `AndroidManifest.xml` میں تبدیلی کی ضرورت نہیں۔

سسٹم میڈیا کنٹرولز (نوٹیفکیشن اور لاک اسکرین) کے لیے آپ کی `MainActivity` کو `AudioServiceActivity` سے وراثت لینی ہوگی:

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

> اس تبدیلی کے بغیر بھی آڈیو ایپ کے اندر چلتی ہے، لیکن `AudioService.init()` ناکام ہو سکتا ہے اور سسٹم کنٹرولز ظاہر نہیں ہوں گے۔

## iOS {#ios}

درج ذیل کو `ios/Runner/Info.plist` میں شامل کریں:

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

درج ذیل کو `macos/Runner/DebugProfile.entitlements` اور `macos/Runner/Release.entitlements` **دونوں** میں شامل کریں:

```xml
<!-- Network access (audio, tafsir, word info, Tasmeeʿ model download) -->
<key>com.apple.security.network.client</key>
<true/>

<!-- Required only if you use Tasmeeʿ -->
<key>com.apple.security.device.audio-input</key>
<true/>
```

اگر آپ تسمیع استعمال کرتے ہیں تو iOS کی طرح `macos/Runner/Info.plist` میں `NSMicrophoneUsageDescription` بھی شامل کریں۔

## Web {#web}

ویب پر تسمیع کے سوا سب کچھ کام کرتا ہے: آف لائن انجن کو `dart:ffi` درکار ہے۔ ویب پر تسمیع کا بٹن خودکار طور پر چھپ جاتا ہے۔

## Windows / Linux {#windows--linux}

کسی اضافی سیٹ اپ کی ضرورت نہیں۔ Windows پر `QuranLibrary.init()` آپ کے لیے `just_audio_media_kit` بیک اینڈ کو شروع کر دیتا ہے۔

---
