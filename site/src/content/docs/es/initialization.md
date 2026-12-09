---
title: "Inicialización"
order: 4
anchor: "initialization"
version: "5.2.0"
sourceHash: "3766d0380659"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Llama a `QuranLibrary.init()` una vez, antes de `runApp`:

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await QuranLibrary.init();

  // Optional: enable word-by-word audio (call after init)
  QuranLibrary.initWordAudio();

  runApp(const MyApp());
}
```

`init` acepta estos parámetros opcionales:

| Parámetro | Tipo | Descripción |
| --- | --- | --- |
| `userBookmarks` | `Map<int, List<BookmarkModel>>?` | Marcadores iniciales, agrupados por código de color (consulta [Marcadores](../bookmarks/)). |
| `overwriteBookmarks` | `bool` (por defecto `false`) | Si es `true`, reemplaza los marcadores guardados por `userBookmarks`. |
| `numberConverter` | `NumberConverterCallback?` | Una función personalizada que convierte los dígitos al mostrarlos (consulta [Conversión de números personalizada](../advanced/#custom-number-conversion)). |

`init` es idempotente: llamarlo otra vez no tiene efecto.

---
