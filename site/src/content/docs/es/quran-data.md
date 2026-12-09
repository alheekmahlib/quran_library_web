---
title: "Datos del Corán"
order: 9
anchor: "quran-data"
version: "5.2.0"
sourceHash: "dd8b1ee8999b"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

```dart
final quran = QuranLibrary();

// Lists of names
final List<String> joz    = QuranLibrary.allJoz;   // "الجزء 1" … "الجزء 30"
final List<String> hizbs  = QuranLibrary.allHizb;  // "الحزب 1" … "الحزب 60"
final List<String> surahs = QuranLibrary.getAllSurahs();               // Arabic
final List<String> surahsEn = QuranLibrary.getAllSurahs(isArabic: false); // English

// Pages & ayahs
List<AyahModel>  ayahs   = quran.getPageAyahsByPageNumber(pageNumber: 1);
List<SurahModel> inPage  = quran.getAllSurahInPageByPageNumber(pageNumber: 2);
SurahModel bySurahPage   = quran.getCurrentSurahDataByPageNumber(pageNumber: 2);
SurahModel byAyah        = quran.getCurrentSurahDataByAyah(ayah: ayahs.first);
SurahModel byUnique      = quran.getCurrentSurahDataByAyahUniqueNumber(ayahUniqueNumber: 8);
AyahModel  juz           = quran.getJuzByPageNumber(pageNumber: 22);

// Surah info (revelation type, ayah count, description …)
SurahNamesModel info = quran.getSurahInfo(surahNumber: 1); // 1–114, RangeError otherwise
quran.getSurahInfoBottomSheet(context: context, surahNumber: 1, isDark: false);

// Calligraphic surah names (surah-name-v4 font)
Widget name        = quran.getSurahArtPath(index: 0, fontSize: 38); // 0-based index
List<Widget> names = quran.getAllSurahsArtPath(color: Colors.black);
```

---
