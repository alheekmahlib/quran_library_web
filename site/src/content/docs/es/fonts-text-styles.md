---
title: "Fuentes y estilos de texto {#}"
order: 18
anchor: "fonts--text-styles"
version: "6.0.1"
sourceHash: "a26467ca6b07"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Las fuentes del Mushaf Hafs (QPC v4 con tajwid) están **incluidas en el paquete**. No es necesario descargar nada y el Mushaf funciona sin conexión de inmediato. Las otras riwayat se descargan bajo demanda (ver [Riwayat](../riwayat/)).

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

`getFontsDownloadMethod()` y `getDeleteFontsMethod()` están **deprecated** y no realizan ninguna acción. El diálogo y el widget de fuentes siguen estando disponibles si deseas mostrar el selector de fuentes:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

Estilos de texto predefinidos que utilizan las fuentes incluidas:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
