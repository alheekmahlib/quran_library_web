---
title: "Platform Setup"
order: 3
anchor: "platform-setup"
version: "5.2.0"
sourceHash: "044252e1748a"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

## Android

The package adds the audio permissions (`WAKE_LOCK`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) and the microphone permission (`RECORD_AUDIO`) for you. You don't need to edit `AndroidManifest.xml`.

For system media controls (notification and lock screen), your `MainActivity` must extend `AudioServiceActivity`:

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

> Without this change, audio still plays inside the app, but `AudioService.init()` may fail and the system controls won't appear.

## iOS

Add the following to `ios/Runner/Info.plist`:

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

## macOS

Add the following to **both** `macos/Runner/DebugProfile.entitlements` and `macos/Runner/Release.entitlements`:

```xml
<!-- Network access (audio, tafsir, word info, Tasmeeʿ model download) -->
<key>com.apple.security.network.client</key>
<true/>

<!-- Required only if you use Tasmeeʿ -->
<key>com.apple.security.device.audio-input</key>
<true/>
```

If you use Tasmeeʿ, also add `NSMicrophoneUsageDescription` to `macos/Runner/Info.plist`, as shown for iOS.

## Web

Everything works on the web except Tasmeeʿ: the offline engine needs `dart:ffi`. The Tasmeeʿ button is hidden automatically on the web.

## Windows / Linux

No extra setup is needed. On Windows, `QuranLibrary.init()` initializes the `just_audio_media_kit` backend for you.

---
