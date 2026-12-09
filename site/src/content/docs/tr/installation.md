---
title: "Kurulum"
order: 2
anchor: "installation"
version: "5.2.0"
sourceHash: "11c5fd53a6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Bağımlılığı `pubspec.yaml` dosyanıza ekleyin:

```yaml
dependencies:
  quran_library: ^5.2.0
```

Ardından içe aktarın:

```dart
import 'package:quran_library/quran_library.dart';
```

> `quran_library`, `just_audio`, `audio_service` ve `just_audio_media_kit` paketlerini de yeniden dışa aktarır; bunları ayrıca eklemeniz gerekmez.

---
