---
title: "ইনস্টলেশন"
order: 2
anchor: "installation"
version: "5.2.0"
sourceHash: "11c5fd53a6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

আপনার `pubspec.yaml`-এ ডিপেন্ডেন্সি যোগ করুন:

```yaml
dependencies:
  quran_library: ^5.2.0
```

তারপর ইমপোর্ট করুন:

```dart
import 'package:quran_library/quran_library.dart';
```

> `quran_library` নিজেই `just_audio`, `audio_service` ও `just_audio_media_kit` পুনরায় এক্সপোর্ট করে, তাই এগুলো আলাদাভাবে যোগ করার দরকার নেই।

---
