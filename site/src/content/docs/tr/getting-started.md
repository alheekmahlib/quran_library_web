---
title: "Başlarken"
order: 1
anchor: "getting-started"
version: "5.0.1"
sourceHash: "2b999a5b8dae"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

### Android {#android}
Ses oynatma için gereken izinler (`WAKE_LOCK` ve `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) paket tarafından otomatik olarak eklenir. AndroidManifest.xml dosyasını elle düzenlemeniz gerekmez.

Ayrıca `audio_service` ile sisteme entegre ses kontrollerini (bildirim/kilit ekranı) etkinleştirmek için uygulamanızın MainActivity sınıfı `AudioServiceActivity` sınıfını genişletmelidir:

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

Bu değişikliği uygulamazsanız ses uygulama içinde yine çalışır, ancak `AudioService.init()` başarısız olabilir ve sistem kontrolleri kullanılamaz.

### iOS {#ios}
Arka planda ses oynatmak için uygulamanızın `Info.plist` dosyasına şunu eklemelisiniz:

```xml
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>
```

Bu, uygulama arka plandayken oynatmanın sürmesini sağlar.

Flutter projenizin `pubspec.yaml` dosyasına şu bağımlılığı ekleyin:

```yaml
dependencies:
  ...
  quran_library: ^5.0.1
```

İçe aktarın:

```dart
import 'package:quran_library/quran_library.dart';
```

Başlatın:

```dart
Future<void> main() async {
  await WidgetsFlutterBinding.ensureInitialized();
  await QuranLibrary.init();
  runApp(
    const MyApp(),
  );
}
```
