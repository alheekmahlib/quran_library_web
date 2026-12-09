---
title: "إعداد المنصات"
order: 3
anchor: "platform-setup"
version: "5.2.0"
sourceHash: "044252e1748a"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Android {#android}

تضيف المكتبة أذونات الصوت (`WAKE_LOCK` و`FOREGROUND_SERVICE_MEDIA_PLAYBACK`) وإذن الميكروفون (`RECORD_AUDIO`) نيابةً عنك. لا تحتاج إلى تعديل `AndroidManifest.xml`.

لعرض أدوات التحكم في الوسائط من النظام (الإشعار وشاشة القفل)، يجب أن يرث `MainActivity` من `AudioServiceActivity`:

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

> دون هذا التعديل يعمل الصوت داخل التطبيق، لكن قد يفشل `AudioService.init()` ولا تظهر أدوات التحكم من النظام.

## iOS {#ios}

أضف ما يلي إلى `ios/Runner/Info.plist`:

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

أضف ما يلي إلى **كلا** الملفين `macos/Runner/DebugProfile.entitlements` و`macos/Runner/Release.entitlements`:

```xml
<!-- Network access (audio, tafsir, word info, Tasmeeʿ model download) -->
<key>com.apple.security.network.client</key>
<true/>

<!-- Required only if you use Tasmeeʿ -->
<key>com.apple.security.device.audio-input</key>
<true/>
```

إن كنت تستخدم التسميع، فأضف أيضًا `NSMicrophoneUsageDescription` إلى `macos/Runner/Info.plist` كما في iOS.

## Web {#web}

كل شيء يعمل على الويب ما عدا التسميع: المحرك الذي يعمل دون اتصال يحتاج `dart:ffi`. ويُخفى زر التسميع تلقائيًا على الويب.

## Windows / Linux {#windows--linux}

لا يلزم إعداد إضافي. على Windows يهيّئ `QuranLibrary.init()` واجهة `just_audio_media_kit` نيابةً عنك.

---
