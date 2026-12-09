---
title: "শুরু করা"
order: 1
anchor: "getting-started"
version: "5.0.1"
sourceHash: "2b999a5b8dae"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

### Android {#android}
অডিও চালানোর জন্য প্রয়োজনীয় অনুমতিগুলো (`WAKE_LOCK` এবং `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) প্যাকেজ নিজেই যোগ করে। AndroidManifest.xml হাতে সম্পাদনা করার দরকার নেই।

এ ছাড়া `audio_service` দিয়ে সিস্টেমের সঙ্গে যুক্ত অডিও কন্ট্রোল (নোটিফিকেশন/লক স্ক্রিন) চালু করতে আপনার অ্যাপের MainActivity-কে `AudioServiceActivity` extend করতে হবে:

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

এই পরিবর্তন না করলেও অ্যাপের ভেতরে অডিও চলবে, তবে `AudioService.init()` ব্যর্থ হতে পারে এবং সিস্টেম কন্ট্রোল পাওয়া যাবে না।

### iOS {#ios}
ব্যাকগ্রাউন্ডে অডিও চালাতে আপনার অ্যাপের `Info.plist`-এ নিচের অংশটি যোগ করতে হবে:

```xml
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>
```

এতে অ্যাপ ব্যাকগ্রাউন্ডে থাকলেও অডিও চলতে থাকে।

আপনার Flutter প্রজেক্টের `pubspec.yaml`-এ নিচের dependency যোগ করুন:

```yaml
dependencies:
  ...
  quran_library: ^5.0.1
```

import করুন:

```dart
import 'package:quran_library/quran_library.dart';
```

initialize করুন:

```dart
Future<void> main() async {
  await WidgetsFlutterBinding.ensureInitialized();
  await QuranLibrary.init();
  runApp(
    const MyApp(),
  );
}
```
