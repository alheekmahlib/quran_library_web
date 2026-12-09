---
title: "Memulai"
order: 1
anchor: "getting-started"
version: "5.0.1"
sourceHash: "2b999a5b8dae"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

### Android {#android}
Izin yang diperlukan untuk pemutaran audio (`WAKE_LOCK` dan `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) ditambahkan otomatis oleh paket. Anda tidak perlu mengedit AndroidManifest.xml secara manual.

Selain itu, untuk mengaktifkan kontrol audio yang terintegrasi dengan sistem (notifikasi/layar kunci) menggunakan `audio_service`, MainActivity aplikasi Anda harus mewarisi `AudioServiceActivity`:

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

Jika perubahan ini tidak diterapkan, audio tetap berjalan di dalam aplikasi, tetapi `AudioService.init()` bisa gagal dan kontrol sistem tidak tersedia.

### iOS {#ios}
Untuk pemutaran audio di latar belakang, Anda harus menambahkan berikut ini ke `Info.plist` aplikasi Anda:

```xml
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>
```

Ini memungkinkan audio tetap diputar saat aplikasi berada di latar belakang.

Di `pubspec.yaml` proyek Flutter Anda, tambahkan dependensi berikut:

```yaml
dependencies:
  ...
  quran_library: ^5.0.1
```

Impor:

```dart
import 'package:quran_library/quran_library.dart';
```

Inisialisasi:

```dart
Future<void> main() async {
  await WidgetsFlutterBinding.ensureInitialized();
  await QuranLibrary.init();
  runApp(
    const MyApp(),
  );
}
```
