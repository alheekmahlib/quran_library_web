---
title: "Bermula"
order: 1
anchor: "getting-started"
version: "5.0.1"
sourceHash: "2b999a5b8dae"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

### Android {#android}
Kebenaran yang diperlukan untuk main balik audio (`WAKE_LOCK` dan `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) ditambah secara automatik oleh pakej. Anda tidak perlu menyunting AndroidManifest.xml secara manual.

Selain itu, untuk mendayakan kawalan audio bersepadu sistem (pemberitahuan/skrin kunci) menggunakan `audio_service`, MainActivity aplikasi anda mesti melanjutkan `AudioServiceActivity`:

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

Jika perubahan ini tidak dibuat, audio masih berfungsi dalam aplikasi, tetapi `AudioService.init()` mungkin gagal dan kawalan sistem tidak tersedia.

### iOS {#ios}
Untuk main balik audio di latar belakang, anda mesti menambah yang berikut ke dalam `Info.plist` aplikasi anda:

```xml
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>
```

Ini membolehkan main balik audio diteruskan semasa aplikasi berada di latar belakang.

Dalam `pubspec.yaml` projek Flutter anda, tambahkan kebergantungan berikut:

```yaml
dependencies:
  ...
  quran_library: ^5.0.1
```

Import:

```dart
import 'package:quran_library/quran_library.dart';
```

Mulakan (initialize):

```dart
Future<void> main() async {
  await WidgetsFlutterBinding.ensureInitialized();
  await QuranLibrary.init();
  runApp(
    const MyApp(),
  );
}
```
