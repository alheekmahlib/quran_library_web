---
title: "انسٹالیشن"
order: 2
anchor: "installation"
version: "5.2.0"
sourceHash: "11c5fd53a6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

اپنی `pubspec.yaml` میں ڈیپنڈنسی شامل کریں:

```yaml
dependencies:
  quran_library: ^5.2.0
```

پھر اسے امپورٹ کریں:

```dart
import 'package:quran_library/quran_library.dart';
```

> `quran_library` خود ہی `just_audio`، `audio_service` اور `just_audio_media_kit` کو بھی ایکسپورٹ کرتا ہے، اس لیے آپ کو انہیں الگ سے شامل کرنے کی ضرورت نہیں۔

---
