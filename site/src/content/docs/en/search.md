---
title: "Search"
order: 10
anchor: "search"
version: "5.2.0"
sourceHash: "2d97711dff4b"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

```dart
List<AyahModel>  ayahs  = QuranLibrary().search('الرحمن');   // by ayah text or page number
List<SurahModel> surahs = QuranLibrary().surahSearch('الكهف'); // by surah name, number, or page
```

Both methods return an empty list for empty or whitespace-only input, so you don't need to check for blank queries yourself. Results are cached.

```dart
TextField(
  decoration: const InputDecoration(hintText: 'Search'),
  onChanged: (text) => setState(() => results = QuranLibrary().search(text)),
)
```

<img src="https://raw.githubusercontent.com/alheekmahlib/thegarlanded/master/Photos/Packages/quran_library/search_screen.png" width="320"/>

---
