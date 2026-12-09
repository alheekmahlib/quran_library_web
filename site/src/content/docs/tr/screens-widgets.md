---
title: "Ekranlar ve Widget'lar"
order: 5
anchor: "screens--widgets"
version: "5.2.0"
sourceHash: "94868d6f7319"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## QuranLibraryScreen — tam Mushaf {#quranlibraryscreen--the-full-mushaf}

Ana widget. Mushafı, fihrist, arama ve yer imleri sekmeli üst çubuğu, ses oynatıcıyı, tefsiri, kelime bilgisini, görünüm modlarını, otomatik kaydırmayı ve Tasmeeʿ'yi içerir.

```dart
class MyQuranPage extends StatelessWidget {
  const MyQuranPage({super.key});

  @override
  Widget build(BuildContext context) {
    return QuranLibraryScreen(
      parentContext: context, // required
    );
  }
}
```

### Yaygın parametreler {#common-parameters}

| Parametre | Varsayılan | Açıklama |
| --- | --- | --- |
| `parentContext` | **zorunlu** | Üst `BuildContext`. İçeride `MediaQuery`, `Theme` ve gezinme için kullanılır. |
| `isDark` | `false` | Karanlık mod. |
| `appLanguageCode` | cihaz dili | Rakamlar ve etiketler için kullanılan dil (`'ar'`, `'en'`, …). |
| `withPageView` | `true` | Kaydırılabilir `PageView` gösterir. `false` ise yalnızca `pageIndex` sayfasını gösterir. |
| `pageIndex` | `0` | `withPageView` değeri `false` olduğunda gösterilen sayfa. |
| `initialDisplayMode` | `null` | Ekran açıldığındaki görünüm modu. Kayıtlı moddan önceliklidir ve kaydedilmez (bkz. [Görünüm Modları](../display-modes/)). |
| `useDefaultAppBar` | `true` | Yerleşik üst çubuğu gösterir. |
| `appBar` | `null` | Varsayılanın yerini alan özel uygulama çubuğu. |
| `isShowTabBar` | `true` | Fihrist, arama ve yer imleri sekmelerini gösterir. |
| `isShowAudioSlider` | `true` | Alttaki ses oynatıcıyı gösterir. |
| `isShowDisplayModeBar` | `true` | Görünüm modu seçim çubuğunu gösterir. |
| `isShowTasmeeControl` | `true` | Yerleşik Tasmeeʿ kontrol çubuğunu gösterir. Kendinizinkini yapıyorsanız `false` yapın. |
| `enableWordSelection` | `true` | Bir kelimeye dokunmak onu seçer ve kelime bilgisi sayfasını açar. |
| `showAyahBookmarkedIcon` | `true` | Yer imi eklenmiş ayetlerin yanında yer imi simgesini gösterir. |
| `backgroundColor`, `textColor` | tema | Sayfa arka planı ve Kur'an metni rengi. |
| `ayahSelectedBackgroundColor`, `ayahSelectedFontColor`, `ayahIconColor` | tema | Seçili ayetlerin renkleri. |
| `bookmarksColor` | tema | Yer imi vurgulama rengi. |
| `customBookmarksColor` | `null` | `Color? Function(AyahModel)`: her ayetin yer imi için bir renk. |
| `ayahBookmarked` | `[]` | Yer imli gösterilecek ayetlerin benzersiz numaraları. |
| `isAyahBookmarked` | `null` | `bool Function(AyahModel)`: yer imi durumuna karar verir. `ayahBookmarked` ve dahili yer imlerinin önüne geçer. |
| `appIconPathForPlayAudioInBackground` | kütüphane logosu | Sistem medya bildiriminde gösterilen simge (bkz. [Bildirim simgesi](../audio-playback/#notification-icon)). |
| `circularProgressWidget` | `null` | Özel yükleme göstergesi. |

### Geri çağırmalar {#callbacks}

| Geri çağırma | İmza | Ne zaman tetiklenir |
| --- | --- | --- |
| `onPageChanged` | `Function(int pageIndex)` | Görünen sayfa değiştiğinde. **Sıfır tabanlı** indeksi iletir: 1. sayfa `0` olarak gelir, yani sayfa numarası `pageIndex + 1` olur. |
| `onPagePress` | `VoidCallback` | Kullanıcı sayfaya dokunduğunda. |
| `onAyahLongPress` | `void Function(LongPressStartDetails, AyahModel)` | Kullanıcı bir ayete uzun bastığında. Varsayılan ayet menüsünün yerini alır. |
| `onSurahBannerPress` | `void Function(SurahNamesModel)` | Kullanıcı bir sure başlığına dokunduğunda. |

### Tamamen özelleştirilmiş örnek {#fully-customized-example}

<details>
<summary>Genişlet</summary>

```dart
QuranLibraryScreen(
  parentContext: context,
  isDark: isDark,
  appLanguageCode: 'ar',
  withPageView: true,
  useDefaultAppBar: true,
  isShowAudioSlider: true,
  showAyahBookmarkedIcon: false,
  backgroundColor: Theme.of(context).colorScheme.surface,
  textColor: isDark ? Colors.white : Colors.black,
  ayahSelectedBackgroundColor:
      Theme.of(context).colorScheme.primary.withValues(alpha: .2),
  ayahIconColor: Theme.of(context).colorScheme.primary,
  onPageChanged: (index) => debugPrint('Page: ${index + 1}'), // zero-based index

  basmalaStyle: BasmalaStyle(
    verticalPadding: 0.0,
    basmalaColor: isDark ? Colors.white70 : Colors.black87,
  ),
  surahInfoStyle: SurahInfoStyle.defaults(isDark: isDark, context: context)
      .copyWith(
    ayahCount: 'Ayahs',
    firstTabText: 'Surah names',
    secondTabText: 'About the surah',
    bottomSheetWidth: 500,
  ),
  ayahStyle: AyahAudioStyle.defaults(isDark: isDark, context: context)
      .copyWith(
    dialogWidth: 300,
    readersTabText: 'Reciters',
  ),
  topBarStyle: QuranTopBarStyle.defaults(isDark: isDark, context: context)
      .copyWith(
    showAudioButton: true,
    showFontsButton: false,
    tabIndexLabel: 'Index',
    tabBookmarksLabel: 'Bookmarks',
    tabSearchLabel: 'Search',
  ),
  indexTabStyle: IndexTabStyle.defaults(isDark: isDark, context: context)
      .copyWith(
    tabSurahsLabel: 'Surahs',
    tabJozzLabel: 'Juz',
  ),
  searchTabStyle: SearchTabStyle.defaults(isDark: isDark, context: context)
      .copyWith(searchHintText: 'Search'),
  bookmarksTabStyle:
      BookmarksTabStyle.defaults(isDark: isDark, context: context).copyWith(
    emptyStateText: 'No bookmarks yet',
    greenGroupText: 'Green',
    yellowGroupText: 'Yellow',
    redGroupText: 'Red',
  ),
  ayahMenuStyle: AyahMenuStyle.defaults(isDark: isDark, context: context)
      .copyWith(
    copySuccessMessage: 'Ayah copied',
    showPlayAllButton: false,
  ),
  tafsirStyle: TafsirStyle.defaults(isDark: isDark, context: context).copyWith(
    widthOfBottomSheet: 500,
    heightOfBottomSheet: MediaQuery.sizeOf(context).height * 0.9,
    changeTafsirDialogHeight: MediaQuery.sizeOf(context).height * 0.9,
    changeTafsirDialogWidth: 400,
    tafsirName: 'Tafsir',
    translateName: 'Translation',
    tafsirIsEmptyNote: 'Download the tafsir first',
    footnotesName: 'Footnotes',
  ),
  topBottomQuranStyle:
      TopBottomQuranStyle.defaults(isDark: isDark, context: context).copyWith(
    hizbName: 'Hizb',
    juzName: 'Juz',
    sajdaName: 'Sajda',
  ),
)
```

</details>

---

## QuranPagesScreen — tek sayfa veya bir aralık {#quranpagesscreen--one-page-or-a-range}

Tek bir sayfayı ya da uçları dahil bir sayfa aralığını gösterir. `page` veya `startPage` + `endPage` verin.

```dart
// A single page
QuranPagesScreen(parentContext: context, page: 6)

// A range of pages (inclusive)
QuranPagesScreen(parentContext: context, startPage: 6, endPage: 11)

// A static view, without PageView
QuranPagesScreen(
  parentContext: context,
  startPage: 6,
  endPage: 7,
  withPageView: false,
)
```

### Programatik vurgulama {#programmatic-highlighting}

Bu girdilerin hepsini birlikte kullanabilirsiniz. İçeride birleştirilirler ve kullanıcının elle yaptığı seçimin yerini almazlar.

```dart
QuranPagesScreen(
  parentContext: context,
  startPage: 6,
  endPage: 11,

  // By surah → ayah numbers
  highlightedAyahNumbersBySurah: {
    18: [1, 5, 10], // Al-Kahf: ayahs 1, 5, 10
    36: [3],        // Ya-Sin: ayah 3
  },

  // By page range → ayah numbers within those pages
  highlightedAyahNumbersInPages: [
    (start: 6, end: 11, ayahs: [1, 3, 5]),
  ],

  // By surah:ayah ranges (records)
  highlightedRanges: [
    (startSurah: 2, startAyah: 15, endSurah: 2, endAyah: 25),
  ],

  // By text ranges "surah:ayah-surah:ayah" (Arabic digits are accepted too)
  highlightedRangesText: ['2:30-2:35'],

  // By unique ayah numbers (1–6236)
  highlightedAyahs: [1023, 1024, 1025],
)
```

Uzun basmanın birden fazla ayeti seçili tutması için çoklu seçimi açın:

```dart
QuranPagesScreen(parentContext: context, page: 6, enableMultiSelect: true)
```

`QuranPagesScreen`, `QuranLibraryScreen` ekranının stil ve geri çağırma parametrelerinin çoğunu da kabul eder.

---

## SurahDisplayScreen — tek bir sure {#surahdisplayscreen--a-single-surah}

Tek bir sureyi kendi sayfalamasıyla gösterir.

```dart
SurahDisplayScreen(
  parentContext: context, // required
  surahNumber: 1,         // required: 1–114
  isDark: false,
  onPageChanged: (pageIndex) => debugPrint('Surah page: $pageIndex'), // zero-based, within the surah
  basmalaStyle: BasmalaStyle(
    basmalaColor: Colors.black,
    basmalaFontSize: 24,
  ),
  bannerStyle: BannerStyle.defaults(isDark: false).copyWith(
    isImage: false,
    bannerSvgHeight: 40.0,
    bannerSvgWidth: 150.0,
  ),
)
```

---

## GetSingleAyah — tek bir ayet {#getsingleayah--a-single-ayah}

Tek bir ayeti Mushaf yazı tipiyle çizer. Her yere yerleştirebilirsiniz: kartlar, listeler veya günün ayeti widget'ları.

```dart
GetSingleAyah(
  surahNumber: 2,   // 1–114
  ayahNumber: 255,  // Ayat al-Kursi
  fontSize: 22,
  textColor: Colors.brown,
  isDark: false,
)
```

| Parametre | Varsayılan | Açıklama |
| --- | --- | --- |
| `surahNumber`, `ayahNumber` | **zorunlu** | Çizilecek ayet. |
| `fontSize` | otomatik | Yazı boyutu. |
| `textColor` | tema | Metin rengi. |
| `isDark` | `false` | Karanlık mod. |
| `isBold` | `true` | Kalın metin. |
| `textAlign` | orta | Metin hizalaması. |
| `textHeight` | otomatik | Satır yüksekliği. |
| `showAyahNumber` | `true` | Ayet sonu numara süslemesini gösterir. |
| `enabledTajweed` | geçerli ayar | Tecvid renklerini açık veya kapalı olmaya zorlar. |
| `enableWordSelection` | `false` | Kelimeleri dokunulabilir yapar. |
| `onWordTap` | `null` | `Function(WordRef)`: bir kelimeye dokunulduğunda çağrılır. |
| `selectedWordColor` | tema | Seçili kelimenin vurgulama rengi. |
| `externalSelectedWordRef` | `null` | Widget'ın dışından bir kelime seçer. |
| `selectedWordsRange` | `null` | `({int fromWord, int toWord})`: bir kelime aralığını vurgular. |
| `showAyahBookmarkedIcon` | `false` | Yer imi simgesini gösterir. |
| `onAyahLongPress` | `null` | Uzun basma geri çağırması. |

<details>
<summary>Örnek: bir listede GetSingleAyah</summary>

```dart
class SingleAyahExample extends StatelessWidget {
  const SingleAyahExample({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Selected Ayahs')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: GetSingleAyah(surahNumber: 2, ayahNumber: 255, fontSize: 20),
            ),
          ),
          const SizedBox(height: 16),
          // The whole of Al-Fatihah
          ...List.generate(
            7,
            (i) => GetSingleAyah(surahNumber: 1, ayahNumber: i + 1, fontSize: 18),
          ),
        ],
      ),
    );
  }
}
```

</details>

---

## SurahAudioScreen — sure oynatıcı {#surahaudioscreen--surah-player}

Sure listesi, kâri seçici, indirmeler, tekrar ve son dinlenen konum içeren, bağımsız ve tam ekran bir sure ses oynatıcı.

```dart
Navigator.of(context).push(MaterialPageRoute(
  builder: (_) => SurahAudioScreen(
    isDark: false,
    languageCode: 'ar',
    style: SurahAudioStyle.defaults(isDark: false, context: context),
  ),
));
```

<img src="https://raw.githubusercontent.com/alheekmahlib/thegarlanded/master/Photos/Packages/quran_library/play_surahs_screen.png" width="320"/>

---
