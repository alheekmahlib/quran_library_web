---
title: "Platform Kurulumu"
order: 3
anchor: "platform-setup"
version: "5.2.0"
sourceHash: "044252e1748a"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Android {#android}

Paket, ses izinlerini (`WAKE_LOCK`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) ve mikrofon iznini (`RECORD_AUDIO`) sizin yerinize ekler. `AndroidManifest.xml` dosyasını düzenlemeniz gerekmez.

Sistem medya kontrolleri (bildirim ve kilit ekranı) için `MainActivity` sınıfınız `AudioServiceActivity` sınıfından türemelidir:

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

> Bu değişiklik olmadan ses uygulama içinde yine çalar, ancak `AudioService.init()` başarısız olabilir ve sistem kontrolleri görünmez.

## iOS {#ios}

Aşağıdakileri `ios/Runner/Info.plist` dosyasına ekleyin:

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

Aşağıdakileri **hem** `macos/Runner/DebugProfile.entitlements` **hem de** `macos/Runner/Release.entitlements` dosyasına ekleyin:

```xml
<!-- Network access (audio, tafsir, word info, Tasmeeʿ model download) -->
<key>com.apple.security.network.client</key>
<true/>

<!-- Required only if you use Tasmeeʿ -->
<key>com.apple.security.device.audio-input</key>
<true/>
```

Tasmeeʿ kullanıyorsanız, iOS'ta gösterildiği gibi `macos/Runner/Info.plist` dosyasına `NSMicrophoneUsageDescription` da ekleyin.

## Web {#web}

Tasmeeʿ dışında her şey web'de çalışır: çevrimdışı motor `dart:ffi` gerektirir. Tasmeeʿ düğmesi web'de otomatik olarak gizlenir.

## Windows / Linux {#windows--linux}

Ek kurulum gerekmez. Windows'ta `QuranLibrary.init()`, `just_audio_media_kit` arka ucunu sizin için başlatır.

---
