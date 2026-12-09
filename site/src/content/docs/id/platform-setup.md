---
title: "Pengaturan Platform"
order: 3
anchor: "platform-setup"
version: "5.2.0"
sourceHash: "044252e1748a"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Android {#android}

Paket ini menambahkan izin audio (`WAKE_LOCK`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) dan izin mikrofon (`RECORD_AUDIO`) untuk Anda. Anda tidak perlu mengedit `AndroidManifest.xml`.

Untuk kontrol media sistem (notifikasi dan layar kunci), `MainActivity` Anda harus mewarisi `AudioServiceActivity`:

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

> Tanpa perubahan ini, audio tetap diputar di dalam aplikasi, tetapi `AudioService.init()` bisa gagal dan kontrol sistem tidak akan muncul.

## iOS {#ios}

Tambahkan berikut ini ke `ios/Runner/Info.plist`:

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

Tambahkan berikut ini ke **kedua** file `macos/Runner/DebugProfile.entitlements` dan `macos/Runner/Release.entitlements`:

```xml
<!-- Network access (audio, tafsir, word info, Tasmeeʿ model download) -->
<key>com.apple.security.network.client</key>
<true/>

<!-- Required only if you use Tasmeeʿ -->
<key>com.apple.security.device.audio-input</key>
<true/>
```

Jika Anda menggunakan Tasmeeʿ, tambahkan juga `NSMicrophoneUsageDescription` ke `macos/Runner/Info.plist`, seperti pada iOS.

## Web {#web}

Semuanya berfungsi di web kecuali Tasmeeʿ: mesin offline membutuhkan `dart:ffi`. Tombol Tasmeeʿ disembunyikan otomatis di web.

## Windows / Linux {#windows--linux}

Tidak perlu pengaturan tambahan. Di Windows, `QuranLibrary.init()` menginisialisasi backend `just_audio_media_kit` untuk Anda.

---
