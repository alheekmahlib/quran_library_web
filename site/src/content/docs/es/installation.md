---
title: "Instalación"
order: 2
anchor: "installation"
version: "5.2.0"
sourceHash: "11c5fd53a6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Añade la dependencia a tu `pubspec.yaml`:

```yaml
dependencies:
  quran_library: ^5.2.0
```

Después impórtalo:

```dart
import 'package:quran_library/quran_library.dart';
```

> `quran_library` también reexporta `just_audio`, `audio_service` y `just_audio_media_kit`, así que no necesitas añadirlos tú.

---
