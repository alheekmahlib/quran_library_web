---
title: "Pantallas y widgets"
order: 5
anchor: "screens--widgets"
version: "5.2.0"
sourceHash: "94868d6f7319"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## QuranLibraryScreen — el Mushaf completo {#quranlibraryscreen--the-full-mushaf}

El widget principal. Incluye el Mushaf, la barra superior con las pestañas de índice, búsqueda y marcadores, el reproductor de audio, el tafsir, la información de palabras, los modos de visualización, el desplazamiento automático y Tasmeeʿ.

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

### Parámetros comunes {#common-parameters}

| Parámetro | Por defecto | Descripción |
| --- | --- | --- |
| `parentContext` | **obligatorio** | El `BuildContext` padre. Se usa internamente para `MediaQuery`, `Theme` y la navegación. |
| `isDark` | `false` | Modo oscuro. |
| `appLanguageCode` | idioma del dispositivo | Idioma de los dígitos y las etiquetas (`'ar'`, `'en'`, …). |
| `withPageView` | `true` | Muestra el `PageView` deslizable. Si es `false`, muestra solo la página de `pageIndex`. |
| `pageIndex` | `0` | Página mostrada cuando `withPageView` es `false`. |
| `initialDisplayMode` | `null` | Modo de visualización al abrir la pantalla. Tiene prioridad sobre el modo guardado y no se guarda (consulta [Modos de visualización](../display-modes/)). |
| `useDefaultAppBar` | `true` | Muestra la barra superior integrada. |
| `appBar` | `null` | Barra de app personalizada que sustituye a la predeterminada. |
| `isShowTabBar` | `true` | Muestra las pestañas de índice, búsqueda y marcadores. |
| `isShowAudioSlider` | `true` | Muestra el reproductor de audio inferior. |
| `isShowDisplayModeBar` | `true` | Muestra la barra de selección del modo de visualización. |
| `isShowTasmeeControl` | `true` | Muestra la barra de control de Tasmeeʿ integrada. Ponlo en `false` si creas la tuya. |
| `enableWordSelection` | `true` | Tocar una palabra la selecciona y abre la hoja de información de la palabra. |
| `showAyahBookmarkedIcon` | `true` | Muestra el icono de marcador junto a las aleyas marcadas. |
| `backgroundColor`, `textColor` | tema | Fondo de la página y color del texto del Corán. |
| `ayahSelectedBackgroundColor`, `ayahSelectedFontColor`, `ayahIconColor` | tema | Colores de las aleyas seleccionadas. |
| `bookmarksColor` | tema | Color de resaltado de los marcadores. |
| `customBookmarksColor` | `null` | `Color? Function(AyahModel)`: un color para el marcador de cada aleya. |
| `ayahBookmarked` | `[]` | Números únicos de las aleyas que se muestran como marcadas. |
| `isAyahBookmarked` | `null` | `bool Function(AyahModel)`: decide el estado del marcador. Tiene prioridad sobre `ayahBookmarked` y los marcadores internos. |
| `appIconPathForPlayAudioInBackground` | logo de la biblioteca | Icono mostrado en la notificación multimedia del sistema (consulta [Icono de notificación](../audio-playback/#notification-icon)). |
| `circularProgressWidget` | `null` | Indicador de carga personalizado. |

### Callbacks {#callbacks}

| Callback | Firma | Se activa cuando |
| --- | --- | --- |
| `onPageChanged` | `Function(int pageIndex)` | Cambia la página visible. Pasa el índice **basado en cero**: la página 1 llega como `0`, así que el número de página es `pageIndex + 1`. |
| `onPagePress` | `VoidCallback` | El usuario toca la página. |
| `onAyahLongPress` | `void Function(LongPressStartDetails, AyahModel)` | El usuario mantiene pulsada una aleya. Sustituye al menú de aleya predeterminado. |
| `onSurahBannerPress` | `void Function(SurahNamesModel)` | El usuario toca el banner de una sura. |

### Ejemplo totalmente personalizado {#fully-customized-example}

<details>
<summary>Mostrar</summary>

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

## QuranPagesScreen — una página o un rango {#quranpagesscreen--one-page-or-a-range}

Muestra una sola página o un rango inclusivo de páginas. Pasa `page`, o bien `startPage` + `endPage`.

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

### Resaltado programático {#programmatic-highlighting}

Puedes combinar todas estas entradas. Se fusionan internamente y no sustituyen la selección manual del usuario.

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

Activa la selección múltiple para que una pulsación larga mantenga varias aleyas seleccionadas:

```dart
QuranPagesScreen(parentContext: context, page: 6, enableMultiSelect: true)
```

`QuranPagesScreen` también acepta la mayoría de los parámetros de estilo y callbacks de `QuranLibraryScreen`.

---

## SurahDisplayScreen — una sola sura {#surahdisplayscreen--a-single-surah}

Muestra una sura con su propia paginación.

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

## GetSingleAyah — una sola aleya {#getsingleayah--a-single-ayah}

Renderiza una aleya con la fuente del Mushaf. Puedes incrustarla en cualquier lugar: tarjetas, listas o widgets de la aleya del día.

```dart
GetSingleAyah(
  surahNumber: 2,   // 1–114
  ayahNumber: 255,  // Ayat al-Kursi
  fontSize: 22,
  textColor: Colors.brown,
  isDark: false,
)
```

| Parámetro | Por defecto | Descripción |
| --- | --- | --- |
| `surahNumber`, `ayahNumber` | **obligatorio** | La aleya que se renderiza. |
| `fontSize` | automático | Tamaño de fuente. |
| `textColor` | tema | Color del texto. |
| `isDark` | `false` | Modo oscuro. |
| `isBold` | `true` | Texto en negrita. |
| `textAlign` | centro | Alineación del texto. |
| `textHeight` | automático | Altura de línea. |
| `showAyahNumber` | `true` | Muestra el ornamento con el número de fin de aleya. |
| `enabledTajweed` | ajuste actual | Fuerza los colores de tajwid activados o desactivados. |
| `enableWordSelection` | `false` | Hace que las palabras se puedan tocar. |
| `onWordTap` | `null` | `Function(WordRef)`: se llama al tocar una palabra. |
| `selectedWordColor` | tema | Color de resaltado de la palabra seleccionada. |
| `externalSelectedWordRef` | `null` | Selecciona una palabra desde fuera del widget. |
| `selectedWordsRange` | `null` | `({int fromWord, int toWord})`: resalta un rango de palabras. |
| `showAyahBookmarkedIcon` | `false` | Muestra el icono de marcador. |
| `onAyahLongPress` | `null` | Callback de pulsación larga. |

<details>
<summary>Ejemplo: GetSingleAyah en una lista</summary>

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

## SurahAudioScreen — reproductor de suras {#surahaudioscreen--surah-player}

Un reproductor de audio de suras independiente y a pantalla completa, con lista de suras, selector de recitador, descargas, repetición y última posición escuchada.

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
