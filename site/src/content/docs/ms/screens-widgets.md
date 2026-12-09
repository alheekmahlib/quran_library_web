---
title: "Skrin & Widget"
order: 5
anchor: "screens--widgets"
version: "5.2.0"
sourceHash: "94868d6f7319"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## QuranLibraryScreen — Mushaf penuh {#quranlibraryscreen--the-full-mushaf}

Widget utama. Ia merangkumi Mushaf, bar atas dengan tab indeks, carian dan penanda buku, pemain audio, tafsir, maklumat perkataan, mod paparan, tatal automatik dan Tasmeeʿ.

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

### Parameter biasa {#common-parameters}

| Parameter | Lalai | Keterangan |
| --- | --- | --- |
| `parentContext` | **wajib** | `BuildContext` induk. Digunakan secara dalaman untuk `MediaQuery`, `Theme` dan navigasi. |
| `isDark` | `false` | Mod gelap. |
| `appLanguageCode` | bahasa peranti | Bahasa untuk digit dan label (`'ar'`, `'en'`, …). |
| `withPageView` | `true` | Paparkan `PageView` yang boleh dileret. Jika `false`, hanya halaman pada `pageIndex` dipaparkan. |
| `pageIndex` | `0` | Halaman yang dipaparkan apabila `withPageView` ialah `false`. |
| `initialDisplayMode` | `null` | Mod paparan semasa skrin dibuka. Diutamakan berbanding mod yang disimpan dan tidak disimpan (lihat [Mod Paparan](../display-modes/)). |
| `useDefaultAppBar` | `true` | Paparkan bar atas terbina dalam. |
| `appBar` | `null` | Bar aplikasi tersuai yang menggantikan bar lalai. |
| `isShowTabBar` | `true` | Paparkan tab indeks, carian dan penanda buku. |
| `isShowAudioSlider` | `true` | Paparkan pemain audio di bawah. |
| `isShowDisplayModeBar` | `true` | Paparkan bar pemilih mod paparan. |
| `isShowTasmeeControl` | `true` | Paparkan bar kawalan Tasmeeʿ terbina dalam. Tetapkan kepada `false` jika anda membina sendiri. |
| `enableWordSelection` | `true` | Mengetik perkataan akan memilihnya dan membuka helaian maklumat perkataan. |
| `showAyahBookmarkedIcon` | `true` | Paparkan ikon penanda buku di sebelah ayat yang ditanda. |
| `backgroundColor`, `textColor` | tema | Latar halaman dan warna teks al-Quran. |
| `ayahSelectedBackgroundColor`, `ayahSelectedFontColor`, `ayahIconColor` | tema | Warna untuk ayat yang dipilih. |
| `bookmarksColor` | tema | Warna serlahan penanda buku. |
| `customBookmarksColor` | `null` | `Color? Function(AyahModel)`: warna penanda buku untuk setiap ayat. |
| `ayahBookmarked` | `[]` | Nombor unik ayat yang dipaparkan sebagai ditanda. |
| `isAyahBookmarked` | `null` | `bool Function(AyahModel)`: menentukan keadaan penanda buku. Mengatasi `ayahBookmarked` dan penanda buku dalaman. |
| `appIconPathForPlayAudioInBackground` | logo pustaka | Ikon yang dipaparkan dalam pemberitahuan media sistem (lihat [Ikon pemberitahuan](../audio-playback/#notification-icon)). |
| `circularProgressWidget` | `null` | Penunjuk pemuatan tersuai. |

### Callback {#callbacks}

| Callback | Tandatangan | Dicetuskan apabila |
| --- | --- | --- |
| `onPageChanged` | `Function(int pageIndex)` | Halaman yang kelihatan berubah. Menghantar indeks **berasaskan sifar**: halaman 1 tiba sebagai `0`, jadi nombor halaman ialah `pageIndex + 1`. |
| `onPagePress` | `VoidCallback` | Pengguna mengetik halaman. |
| `onAyahLongPress` | `void Function(LongPressStartDetails, AyahModel)` | Pengguna menekan lama sesuatu ayat. Menggantikan menu ayat lalai. |
| `onSurahBannerPress` | `void Function(SurahNamesModel)` | Pengguna mengetik sepanduk surah. |

### Contoh tersuai sepenuhnya {#fully-customized-example}

<details>
<summary>Kembangkan</summary>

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

## QuranPagesScreen — satu halaman atau julat {#quranpagesscreen--one-page-or-a-range}

Memaparkan satu halaman atau julat halaman yang inklusif. Hantar sama ada `page`, atau `startPage` + `endPage`.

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

### Serlahan secara program {#programmatic-highlighting}

Anda boleh menggabungkan semua input ini. Ia digabungkan secara dalaman dan tidak menggantikan pilihan manual pengguna.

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

Hidupkan pilihan berbilang supaya tekan lama mengekalkan beberapa ayat terpilih:

```dart
QuranPagesScreen(parentContext: context, page: 6, enableMultiSelect: true)
```

`QuranPagesScreen` juga menerima kebanyakan parameter gaya dan callback `QuranLibraryScreen`.

---

## SurahDisplayScreen — satu surah {#surahdisplayscreen--a-single-surah}

Memaparkan satu surah dengan penomboran halamannya sendiri.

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

## GetSingleAyah — satu ayat {#getsingleayah--a-single-ayah}

Memaparkan satu ayat dengan fon Mushaf. Anda boleh membenamkannya di mana-mana: kad, senarai atau widget ayat harian.

```dart
GetSingleAyah(
  surahNumber: 2,   // 1–114
  ayahNumber: 255,  // Ayat al-Kursi
  fontSize: 22,
  textColor: Colors.brown,
  isDark: false,
)
```

| Parameter | Lalai | Keterangan |
| --- | --- | --- |
| `surahNumber`, `ayahNumber` | **wajib** | Ayat yang dipaparkan. |
| `fontSize` | automatik | Saiz fon. |
| `textColor` | tema | Warna teks. |
| `isDark` | `false` | Mod gelap. |
| `isBold` | `true` | Teks tebal. |
| `textAlign` | tengah | Penjajaran teks. |
| `textHeight` | automatik | Ketinggian baris. |
| `showAyahNumber` | `true` | Paparkan hiasan nombor akhir ayat. |
| `enabledTajweed` | tetapan semasa | Paksa warna tajwid hidup atau mati. |
| `enableWordSelection` | `false` | Jadikan perkataan boleh diketik. |
| `onWordTap` | `null` | `Function(WordRef)`: dipanggil apabila perkataan diketik. |
| `selectedWordColor` | tema | Warna serlahan untuk perkataan yang dipilih. |
| `externalSelectedWordRef` | `null` | Memilih perkataan dari luar widget. |
| `selectedWordsRange` | `null` | `({int fromWord, int toWord})`: menyerlahkan julat perkataan. |
| `showAyahBookmarkedIcon` | `false` | Paparkan ikon penanda buku. |
| `onAyahLongPress` | `null` | Callback tekan lama. |

<details>
<summary>Contoh: GetSingleAyah dalam senarai</summary>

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

## SurahAudioScreen — pemain surah {#surahaudioscreen--surah-player}

Pemain audio surah skrin penuh yang berdiri sendiri, dengan senarai surah, pemilih qari, muat turun, ulangan dan kedudukan terakhir didengar.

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
