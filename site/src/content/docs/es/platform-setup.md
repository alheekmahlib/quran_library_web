---
title: "Configuración por plataforma"
order: 3
anchor: "platform-setup"
version: "5.2.0"
sourceHash: "044252e1748a"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Android {#android}

El paquete añade por ti los permisos de audio (`WAKE_LOCK`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) y el permiso de micrófono (`RECORD_AUDIO`). No necesitas editar `AndroidManifest.xml`.

Para los controles multimedia del sistema (notificación y pantalla de bloqueo), tu `MainActivity` debe extender `AudioServiceActivity`:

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

> Sin este cambio, el audio se sigue reproduciendo dentro de la app, pero `AudioService.init()` puede fallar y los controles del sistema no aparecerán.

## iOS {#ios}

Añade lo siguiente a `ios/Runner/Info.plist`:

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

Añade lo siguiente a **ambos** archivos, `macos/Runner/DebugProfile.entitlements` y `macos/Runner/Release.entitlements`:

```xml
<!-- Network access (audio, tafsir, word info, Tasmeeʿ model download) -->
<key>com.apple.security.network.client</key>
<true/>

<!-- Required only if you use Tasmeeʿ -->
<key>com.apple.security.device.audio-input</key>
<true/>
```

Si usas Tasmeeʿ, añade también `NSMicrophoneUsageDescription` a `macos/Runner/Info.plist`, como en iOS.

## Web {#web}

Todo funciona en la web excepto Tasmeeʿ: el motor sin conexión necesita `dart:ffi`. El botón de Tasmeeʿ se oculta automáticamente en la web.

## Windows / Linux {#windows--linux}

No hace falta configuración adicional. En Windows, `QuranLibrary.init()` inicializa por ti el backend `just_audio_media_kit`.

---
