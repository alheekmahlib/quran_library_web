---
title: "Instalasi"
order: 2
anchor: "installation"
version: "5.2.0"
sourceHash: "11c5fd53a6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Tambahkan dependensi ke `pubspec.yaml` Anda:

```yaml
dependencies:
  quran_library: ^5.2.0
```

Lalu impor:

```dart
import 'package:quran_library/quran_library.dart';
```

> `quran_library` juga mengekspor ulang `just_audio`, `audio_service`, dan `just_audio_media_kit`, jadi Anda tidak perlu menambahkannya sendiri.

---
