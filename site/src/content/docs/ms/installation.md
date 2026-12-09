---
title: "Pemasangan"
order: 2
anchor: "installation"
version: "5.2.0"
sourceHash: "11c5fd53a6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Tambah kebergantungan ke dalam `pubspec.yaml` anda:

```yaml
dependencies:
  quran_library: ^5.2.0
```

Kemudian importnya:

```dart
import 'package:quran_library/quran_library.dart';
```

> `quran_library` juga mengeksport semula `just_audio`, `audio_service` dan `just_audio_media_kit`, jadi anda tidak perlu menambahkannya sendiri.

---
