---
title: "Arama"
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

İki metot da boş ya da yalnızca boşluktan oluşan girdi için boş liste döndürür; boş sorguları kendiniz kontrol etmeniz gerekmez. Sonuçlar önbelleğe alınır.

```dart
TextField(
  decoration: const InputDecoration(hintText: 'Search'),
  onChanged: (text) => setState(() => results = QuranLibrary().search(text)),
)
```

<img src="https://raw.githubusercontent.com/alheekmahlib/thegarlanded/master/Photos/Packages/quran_library/search_screen.png" width="320"/>

---
