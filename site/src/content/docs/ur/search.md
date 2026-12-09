---
title: "تلاش"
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

دونوں میتھڈز خالی یا صرف خالی جگہوں والے ان پٹ پر خالی فہرست واپس کرتے ہیں، اس لیے آپ کو خالی سوالات خود چیک کرنے کی ضرورت نہیں۔ نتائج کیش ہوتے ہیں۔

```dart
TextField(
  decoration: const InputDecoration(hintText: 'Search'),
  onChanged: (text) => setState(() => results = QuranLibrary().search(text)),
)
```

<img src="https://raw.githubusercontent.com/alheekmahlib/thegarlanded/master/Photos/Packages/quran_library/search_screen.png" width="320"/>

---
