---
title: "آغاز"
order: 1
anchor: "getting-started"
version: "5.0.1"
sourceHash: "2b999a5b8dae"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

### Android {#android}
آڈیو چلانے کے لیے درکار اجازتیں (`WAKE_LOCK` اور `FOREGROUND_SERVICE_MEDIA_PLAYBACK`) پیکیج خود شامل کر دیتا ہے۔ آپ کو AndroidManifest.xml دستی طور پر بدلنے کی ضرورت نہیں۔

مزید یہ کہ `audio_service` کے ذریعے سسٹم میں شامل آڈیو کنٹرولز (نوٹیفکیشن/لاک اسکرین) فعال کرنے کے لیے آپ کی ایپ کی MainActivity کو `AudioServiceActivity` سے extend کرنا ہوگا:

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

اگر آپ یہ تبدیلی نہ کریں تو آڈیو ایپ کے اندر پھر بھی چلے گی، لیکن `AudioService.init()` ناکام ہو سکتا ہے اور سسٹم کنٹرولز دستیاب نہیں ہوں گے۔

### iOS {#ios}
پس منظر میں آڈیو چلانے کے لیے اپنی ایپ کی `Info.plist` میں درج ذیل شامل کرنا ضروری ہے:

```xml
<key>UIBackgroundModes</key>
<array>
  <string>audio</string>
</array>
```

اس سے ایپ کے پس منظر میں ہونے پر بھی آڈیو چلتی رہتی ہے۔

اپنے Flutter پروجیکٹ کی `pubspec.yaml` میں درج ذیل dependency شامل کریں:

```yaml
dependencies:
  ...
  quran_library: ^5.0.1
```

اسے import کریں:

```dart
import 'package:quran_library/quran_library.dart';
```

اسے initialize کریں:

```dart
Future<void> main() async {
  await WidgetsFlutterBinding.ensureInitialized();
  await QuranLibrary.init();
  runApp(
    const MyApp(),
  );
}
```
