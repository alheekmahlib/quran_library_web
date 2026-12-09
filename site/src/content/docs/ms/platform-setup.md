---
title: "Persediaan Platform"
order: 3
anchor: "platform-setup"
version: "5.2.0"
sourceHash: "044252e1748a"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Android {#android}

Pakej ini menambah kebenaran audio (`WAKE_LOCK`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) dan kebenaran mikrofon (`RECORD_AUDIO`) untuk anda. Anda tidak perlu menyunting `AndroidManifest.xml`.

Untuk kawalan media sistem (pemberitahuan dan skrin kunci), `MainActivity` anda mesti mewarisi `AudioServiceActivity`:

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

> Tanpa perubahan ini, audio masih dimainkan di dalam aplikasi, tetapi `AudioService.init()` mungkin gagal dan kawalan sistem tidak akan muncul.

## iOS {#ios}

Tambah yang berikut ke dalam `ios/Runner/Info.plist`:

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

Tambah yang berikut ke dalam **kedua-dua** fail `macos/Runner/DebugProfile.entitlements` dan `macos/Runner/Release.entitlements`:

```xml
<!-- Network access (audio, tafsir, word info, Tasmeeʿ model download) -->
<key>com.apple.security.network.client</key>
<true/>

<!-- Required only if you use Tasmeeʿ -->
<key>com.apple.security.device.audio-input</key>
<true/>
```

Jika anda menggunakan Tasmeeʿ, tambah juga `NSMicrophoneUsageDescription` ke dalam `macos/Runner/Info.plist`, seperti untuk iOS.

## Web {#web}

Semuanya berfungsi di web kecuali Tasmeeʿ: enjin luar talian memerlukan `dart:ffi`. Butang Tasmeeʿ disembunyikan secara automatik di web.

## Windows / Linux {#windows--linux}

Tiada persediaan tambahan diperlukan. Pada Windows, `QuranLibrary.init()` memulakan backend `just_audio_media_kit` untuk anda.

---
