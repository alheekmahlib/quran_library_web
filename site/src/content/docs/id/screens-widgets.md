---
title: "Layar & Widget"
order: 5
anchor: "screens--widgets"
version: "5.2.0"
sourceHash: "94868d6f7319"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## QuranLibraryScreen — Mushaf lengkap {#quranlibraryscreen--the-full-mushaf}

Widget utama. Berisi Mushaf, bilah atas dengan tab indeks, pencarian, dan penanda, pemutar audio, tafsir, info kata, mode tampilan, gulir otomatis, dan Tasmeeʿ.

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

### Parameter umum {#common-parameters}

| Parameter | Bawaan | Deskripsi |
| --- | --- | --- |
| `parentContext` | **wajib** | `BuildContext` induk. Digunakan secara internal untuk `MediaQuery`, `Theme`, dan navigasi. |
| `isDark` | `false` | Mode gelap. |
| `appLanguageCode` | bahasa perangkat | Bahasa untuk angka dan label (`'ar'`, `'en'`, …). |
| `withPageView` | `true` | Menampilkan `PageView` yang dapat digeser. Jika `false`, hanya menampilkan halaman pada `pageIndex`. |
| `pageIndex` | `0` | Halaman yang ditampilkan saat `withPageView` bernilai `false`. |
| `initialDisplayMode` | `null` | Mode tampilan saat layar dibuka. Lebih diutamakan daripada mode yang tersimpan dan tidak disimpan (lihat [Mode Tampilan](../display-modes/)). |
| `useDefaultAppBar` | `true` | Menampilkan bilah atas bawaan. |
| `appBar` | `null` | App bar kustom yang menggantikan bawaan. |
| `isShowTabBar` | `true` | Menampilkan tab indeks, pencarian, dan penanda. |
| `isShowAudioSlider` | `true` | Menampilkan pemutar audio di bawah. |
| `isShowDisplayModeBar` | `true` | Menampilkan bilah pemilih mode tampilan. |
| `isShowTasmeeControl` | `true` | Menampilkan bilah kontrol Tasmeeʿ bawaan. Setel ke `false` jika Anda membuat sendiri. |
| `enableWordSelection` | `true` | Mengetuk kata akan memilihnya dan membuka lembar info kata. |
| `showAyahBookmarkedIcon` | `true` | Menampilkan ikon penanda di samping ayat yang ditandai. |
| `backgroundColor`, `textColor` | tema | Latar halaman dan warna teks Al-Qur'an. |
| `ayahSelectedBackgroundColor`, `ayahSelectedFontColor`, `ayahIconColor` | tema | Warna untuk ayat yang dipilih. |
| `bookmarksColor` | tema | Warna sorot penanda. |
| `customBookmarksColor` | `null` | `Color? Function(AyahModel)`: warna penanda untuk setiap ayat. |
| `ayahBookmarked` | `[]` | Nomor unik ayat yang ditampilkan sebagai ditandai. |
| `isAyahBookmarked` | `null` | `bool Function(AyahModel)`: menentukan status penanda. Mengesampingkan `ayahBookmarked` dan penanda internal. |
| `appIconPathForPlayAudioInBackground` | logo pustaka | Ikon yang ditampilkan di notifikasi media sistem (lihat [Ikon notifikasi](../audio-playback/#notification-icon)). |
| `circularProgressWidget` | `null` | Indikator pemuatan kustom. |

### Callback {#callbacks}

| Callback | Signature | Dipicu saat |
| --- | --- | --- |
| `onPageChanged` | `Function(int pageIndex)` | Halaman yang terlihat berubah. Mengirim indeks **berbasis nol**: halaman 1 datang sebagai `0`, jadi nomor halaman adalah `pageIndex + 1`. |
| `onPagePress` | `VoidCallback` | Pengguna mengetuk halaman. |
| `onAyahLongPress` | `void Function(LongPressStartDetails, AyahModel)` | Pengguna menekan lama sebuah ayat. Menggantikan menu ayat bawaan. |
| `onSurahBannerPress` | `void Function(SurahNamesModel)` | Pengguna mengetuk banner surah. |

### Contoh kustom penuh {#fully-customized-example}

<details>
<summary>Tampilkan</summary>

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

## QuranPagesScreen — satu halaman atau rentang {#quranpagesscreen--one-page-or-a-range}

Menampilkan satu halaman atau rentang halaman inklusif. Berikan `page`, atau `startPage` + `endPage`.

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

### Sorotan terprogram {#programmatic-highlighting}

Anda dapat menggabungkan semua masukan ini. Semuanya digabung secara internal dan tidak menggantikan pilihan manual pengguna.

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

Aktifkan pilihan ganda agar tekan lama mempertahankan beberapa ayat terpilih:

```dart
QuranPagesScreen(parentContext: context, page: 6, enableMultiSelect: true)
```

`QuranPagesScreen` juga menerima sebagian besar parameter gaya dan callback dari `QuranLibraryScreen`.

---

## SurahDisplayScreen — satu surah {#surahdisplayscreen--a-single-surah}

Menampilkan satu surah dengan penomoran halamannya sendiri.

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

Merender satu ayat dengan font Mushaf. Anda dapat menyematkannya di mana saja: kartu, daftar, atau widget ayat harian.

```dart
GetSingleAyah(
  surahNumber: 2,   // 1–114
  ayahNumber: 255,  // Ayat al-Kursi
  fontSize: 22,
  textColor: Colors.brown,
  isDark: false,
)
```

| Parameter | Bawaan | Deskripsi |
| --- | --- | --- |
| `surahNumber`, `ayahNumber` | **wajib** | Ayat yang dirender. |
| `fontSize` | otomatis | Ukuran font. |
| `textColor` | tema | Warna teks. |
| `isDark` | `false` | Mode gelap. |
| `isBold` | `true` | Teks tebal. |
| `textAlign` | tengah | Perataan teks. |
| `textHeight` | otomatis | Tinggi baris. |
| `showAyahNumber` | `true` | Menampilkan ornamen nomor akhir ayat. |
| `enabledTajweed` | setelan saat ini | Memaksa warna tajwid aktif atau nonaktif. |
| `enableWordSelection` | `false` | Membuat kata dapat diketuk. |
| `onWordTap` | `null` | `Function(WordRef)`: dipanggil saat kata diketuk. |
| `selectedWordColor` | tema | Warna sorot untuk kata yang dipilih. |
| `externalSelectedWordRef` | `null` | Memilih kata dari luar widget. |
| `selectedWordsRange` | `null` | `({int fromWord, int toWord})`: menyorot rentang kata. |
| `showAyahBookmarkedIcon` | `false` | Menampilkan ikon penanda. |
| `onAyahLongPress` | `null` | Callback tekan lama. |

<details>
<summary>Contoh: GetSingleAyah dalam daftar</summary>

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

## SurahAudioScreen — pemutar surah {#surahaudioscreen--surah-player}

Pemutar audio surah layar penuh yang berdiri sendiri, dengan daftar surah, pemilih qari, unduhan, pengulangan, dan posisi terakhir didengar.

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
