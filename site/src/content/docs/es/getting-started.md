---
title: "Primeros pasos"
order: 1
anchor: "getting-started"
version: "5.0.1"
sourceHash: "2b999a5b8dae"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

### Android {#android}
El paquete añade automáticamente los permisos necesarios para reproducir audio (`WAKE_LOCK` y `FOREGROUND_SERVICE_MEDIA_PLAYBACK`). No necesitas editar AndroidManifest.xml a mano.

Además, para activar los controles de audio integrados en el sistema (notificación y pantalla de bloqueo) con `audio_service`, la MainActivity de tu app debe extender `AudioServiceActivity`:

Kotlin:

```kotlin
import com.ryanheise.audioservice.AudioServiceActivity

class MainActivity: AudioServiceActivity()
```

Java:

```java
import com.ryanheise.audioservice.AudioServiceActivity;

public class MainActivity extends AudioServiceActivity {}
```

Si no aplicas este cambio, el audio seguirá funcionando dentro de la app, pero `AudioService.init()` puede fallar y los controles del sistema no estarán disponibles.

### iOS {#ios}
Para reproducir audio en segundo plano, añade lo siguiente al `Info.plist` de tu app:

```xml
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>
```

Así la reproducción continúa cuando la app está en segundo plano.

En el `pubspec.yaml` de tu proyecto Flutter, añade la siguiente dependencia:

```yaml
dependencies:
  ...
  quran_library: ^5.0.1
```

Impórtalo:

```dart
import 'package:quran_library/quran_library.dart';
```

Inicialízalo:

```dart
Future<void> main() async {
  await WidgetsFlutterBinding.ensureInitialized();
  await QuranLibrary.init();
  runApp(
    const MyApp(),
  );
}
```
