---
title: "ڕێکخستنی پلاتفۆرمەکان"
order: 3
anchor: "platform-setup"
version: "5.2.0"
sourceHash: "044252e1748a"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Android {#android}

پاکێجەکە مۆڵەتەکانی دەنگ (`WAKE_LOCK`، `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) و مۆڵەتی مایکرۆفۆن (`RECORD_AUDIO`) لە جیاتی تۆ زیاد دەکات. پێویست ناکات `AndroidManifest.xml` دەستکاری بکەیت.

بۆ کۆنترۆڵەکانی میدیای سیستەم (ئاگادارکردنەوە و شاشەی قوفڵ)، دەبێت `MainActivity`ـەکەت لە `AudioServiceActivity` میرات بگرێت:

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

> بەبێ ئەم گۆڕانکارییە دەنگ هەر لەناو ئەپەکەدا لێدەدرێت، بەڵام لەوانەیە `AudioService.init()` شکست بهێنێت و کۆنترۆڵەکانی سیستەم دەرنەکەون.

## iOS {#ios}

ئەمەی خوارەوە زیاد بکە بۆ `ios/Runner/Info.plist`:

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

ئەمەی خوارەوە زیاد بکە بۆ **هەردوو** فایلی `macos/Runner/DebugProfile.entitlements` و `macos/Runner/Release.entitlements`:

```xml
<!-- Network access (audio, tafsir, word info, Tasmeeʿ model download) -->
<key>com.apple.security.network.client</key>
<true/>

<!-- Required only if you use Tasmeeʿ -->
<key>com.apple.security.device.audio-input</key>
<true/>
```

ئەگەر تەسمیع بەکاردەهێنیت، `NSMicrophoneUsageDescription` یش زیاد بکە بۆ `macos/Runner/Info.plist`، وەک iOS.

## Web {#web}

هەموو شتێک لە وێبدا کار دەکات جگە لە تەسمیع: مەکینەی بێ ئینتەرنێت پێویستی بە `dart:ffi` هەیە. دوگمەی تەسمیع لە وێبدا بە خۆکاری دەشاردرێتەوە.

## Windows / Linux {#windows--linux}

هیچ ڕێکخستنێکی زیادە پێویست نییە. لە Windows، `QuranLibrary.init()` بەکئێندی `just_audio_media_kit` لە جیاتی تۆ دەستپێدەکات.

---
