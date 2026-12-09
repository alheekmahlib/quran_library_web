---
title: "البدء"
order: 1
anchor: "getting-started"
version: "5.0.1"
sourceHash: "2b999a5b8dae"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

### Android {#android}
تضيف المكتبة صلاحيات تشغيل الصوت (`WAKE_LOCK` و`FOREGROUND_SERVICE_MEDIA_PLAYBACK`) تلقائيًا، فلا حاجة إلى تعديل AndroidManifest.xml يدويًا.

ولتفعيل أزرار التحكم في الصوت المدمجة في النظام (الإشعارات وشاشة القفل) عبر `audio_service`، يجب أن يرث `MainActivity` في تطبيقك من `AudioServiceActivity`:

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

إن لم تطبّق هذا التغيير فسيعمل الصوت داخل التطبيق، لكن `AudioService.init()` قد يفشل ولن تتوفر أزرار التحكم في النظام.

### iOS {#ios}
لتشغيل الصوت في الخلفية، أضف ما يلي إلى ملف `Info.plist` في تطبيقك:

```xml
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>
```

يتيح هذا استمرار التشغيل حين يكون التطبيق في الخلفية.

في ملف `pubspec.yaml` بمشروع Flutter، أضف الاعتمادية التالية:

```yaml
dependencies:
  ...
  quran_library: ^5.0.1
```

استوردها:

```dart
import 'package:quran_library/quran_library.dart';
```

هيّئها:

```dart
Future<void> main() async {
  await WidgetsFlutterBinding.ensureInitialized();
  await QuranLibrary.init();
  runApp(
    const MyApp(),
  );
}
```
