---
title: "Getting started"
order: 1
anchor: "getting-started"
version: "5.0.1"
sourceHash: "2b999a5b8dae"
---
<!-- مولَّد من README quran_library 5.0.1 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

### Android
The required permissions for audio playback (`WAKE_LOCK`, and `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) are automatically added by the package. You don't need to manually edit your AndroidManifest.xml.

Additionally, to enable system-integrated audio controls (notification/lockscreen) using `audio_service`, your app's MainActivity must extend `AudioServiceActivity`:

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

If you don't apply this change, the audio will still work locally, but `AudioService.init()` may fail and system controls won't be available.

### iOS
For background audio playback, you must add the following to your app's `Info.plist`:

```xml
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>
```

This allows audio playback to continue when the app is in the background.

In the `pubspec.yaml` of your flutter project, add the following dependency:

```yaml
dependencies:
  ...
  quran_library: ^5.0.1
```

Import it:

```dart
import 'package:quran_library/quran_library.dart';
```

Initialize it:

```dart
Future<void> main() async {
  await WidgetsFlutterBinding.ensureInitialized();
  await QuranLibrary.init();
  runApp(
    const MyApp(),
  );
}
```
