---
title: "دەستپێکردن"
order: 1
anchor: "getting-started"
version: "5.0.1"
sourceHash: "2b999a5b8dae"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

### Android {#android}
مۆڵەتە پێویستەکانی لێدانی دەنگ (`WAKE_LOCK` و `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) پاکێجەکە خۆکارانە زیادیان دەکات. پێویست ناکات AndroidManifest.xml بە دەست دەستکاری بکەیت.

هەروەها، بۆ چالاککردنی کۆنترۆڵە دەنگییەکانی ناو سیستەم (ئاگادارکردنەوە/شاشەی داخستن) بە `audio_service`، دەبێت MainActivity ـی ئەپەکەت لە `AudioServiceActivity` بماکێشێت (extend):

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

ئەگەر ئەم گۆڕانکارییە نەکەیت، دەنگ هێشتا لەناو ئەپەکەدا کار دەکات، بەڵام لەوانەیە `AudioService.init()` شکست بهێنێت و کۆنترۆڵەکانی سیستەم بەردەست نەبن.

### iOS {#ios}
بۆ لێدانی دەنگ لە پاشبنەمادا، دەبێت ئەمەی خوارەوە زیاد بکەیت بۆ `Info.plist` ـی ئەپەکەت:

```xml
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>
```

ئەمە ڕێگە دەدات لێدانی دەنگ بەردەوام بێت کاتێک ئەپەکە لە پاشبنەمادایە.

لە `pubspec.yaml` ـی پرۆژەی Flutter ـەکەتدا، ئەم پشتبەستنە (dependency) زیاد بکە:

```yaml
dependencies:
  ...
  quran_library: ^5.0.1
```

هاوردەی بکە (import):

```dart
import 'package:quran_library/quran_library.dart';
```

ئامادەی بکە (initialize):

```dart
Future<void> main() async {
  await WidgetsFlutterBinding.ensureInitialized();
  await QuranLibrary.init();
  runApp(
    const MyApp(),
  );
}
```
