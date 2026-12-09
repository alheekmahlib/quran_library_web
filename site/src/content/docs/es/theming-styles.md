---
title: "Temas y estilos"
order: 18
anchor: "theming--styles"
version: "5.2.0"
sourceHash: "235bd132cbad"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Cada superficie visual tiene su propia clase de estilo. Cada una ofrece `.defaults(isDark:, context:)`, que deriva el estilo de tu `Theme`, y `.copyWith(...)` para cambios selectivos:

```dart
topBarStyle: QuranTopBarStyle.defaults(isDark: isDark, context: context)
    .copyWith(showTasmeeButton: true),
```

| Clase de estilo | Parámetro de `QuranLibraryScreen` | Personaliza |
| --- | --- | --- |
| `QuranTopBarStyle` | `topBarStyle` | Barra superior, sus botones y las etiquetas de pestañas |
| `IndexTabStyle` | `indexTabStyle` | Índice de suras / yuz |
| `SearchTabStyle` | `searchTabStyle` | Pestaña de búsqueda |
| `BookmarksTabStyle` | `bookmarksTabStyle` | Pestaña de marcadores |
| `TopBottomQuranStyle` | `topBottomQuranStyle` | Encabezado y pie de página (yuz, hizb, sajda, número de página) |
| `BasmalaStyle` | `basmalaStyle` | Basmala |
| `BannerStyle` | `bannerStyle` | Banner de la sura (SVG o imagen) |
| `SurahNameStyle` | `surahNameStyle` | Nombre de la sura en el banner |
| `SurahInfoStyle` | `surahInfoStyle` | Hoja inferior de información de la sura |
| `AyahMenuStyle` | `ayahMenuStyle` | Menú de aleya con pulsación larga (con `customMenuItems`) |
| `TafsirStyle` | `tafsirStyle` | Hoja de tafsir y selector de fuente |
| `TajweedMenuStyle` | `tajweedMenuStyle` | Menú de reglas de tajwid |
| `WordInfoBottomSheetStyle` | `wordInfoBottomSheetStyle` | Hoja de información de la palabra |
| `AyahAudioStyle` | `ayahStyle` | Reproductor de audio de aleyas |
| `SurahAudioStyle` | `surahStyle` | Reproductor de audio de suras |
| `AyahDownloadManagerStyle` | `ayahDownloadManagerStyle` | Gestor de descargas de aleyas |
| `DisplayModeBarStyle` | `displayModeBarStyle` | Barra de modos de visualización |
| `QuranTafsirSideStyle` | `quranTafsirSideStyle` | Corán con panel lateral de tafsir |
| `AyahTafsirInlineStyle` | `ayahTafsirInlineStyle` | Modo de tafsir en línea |
| `AutoScrollStyle` | `autoScrollStyle` | Controles del desplazamiento automático |
| `SnackBarStyle` | `snackBarStyle` | Snack bars |
| `DownloadFontsDialogStyle` | `downloadFontsDialogStyle` | Diálogo de fuentes |
| `TasmeeStyle` | mediante `TasmeeTheme` | Interfaz de Tasmeeʿ (ver abajo) |

> **Encabezado de página dinámico:** `TopBottomQuranStyle.customChildBuilder(BuildContext, int pageIndex)` te permite crear tu propio widget superior para cada página.

---
