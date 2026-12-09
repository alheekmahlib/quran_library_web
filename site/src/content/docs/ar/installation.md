---
title: "التثبيت"
order: 2
anchor: "installation"
version: "5.2.0"
sourceHash: "11c5fd53a6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

أضف الاعتمادية إلى `pubspec.yaml`:

```yaml
dependencies:
  quran_library: ^5.2.0
```

ثم استوردها:

```dart
import 'package:quran_library/quran_library.dart';
```

> تعيد `quran_library` تصدير `just_audio` و`audio_service` و`just_audio_media_kit`، فلا تحتاج إلى إضافتها بنفسك.

---
