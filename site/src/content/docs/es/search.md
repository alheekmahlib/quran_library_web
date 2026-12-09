---
title: "Búsqueda"
order: 10
anchor: "search"
version: "5.2.0"
sourceHash: "2d97711dff4b"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

```dart
List<AyahModel>  ayahs  = QuranLibrary().search('الرحمن');   // by ayah text or page number
List<SurahModel> surahs = QuranLibrary().surahSearch('الكهف'); // by surah name, number, or page
```

Ambos métodos devuelven una lista vacía si la entrada está vacía o solo contiene espacios, así que no necesitas comprobar tú las consultas en blanco. Los resultados se guardan en caché.

```dart
TextField(
  decoration: const InputDecoration(hintText: 'Search'),
  onChanged: (text) => setState(() => results = QuranLibrary().search(text)),
)
```

<img src="https://raw.githubusercontent.com/alheekmahlib/thegarlanded/master/Photos/Packages/quran_library/search_screen.png" width="320"/>

---
