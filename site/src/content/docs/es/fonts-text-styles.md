---
title: "Fuentes y estilos de texto"
order: 17
anchor: "fonts--text-styles"
version: "5.2.0"
sourceHash: "a9a5a501d6cd"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Las fuentes del Mushaf (QPC v4 con tajwid) **vienen incluidas en el paquete**. No hay nada que descargar, y el Mushaf funciona sin conexión desde el principio.

```dart
final quran = QuranLibrary();

int selected = quran.currentFontsSelected;   // 0 = Hafs Mushaf (QPC v4 + Tajweed)
await quran.switchFontType(fontIndex: 0);
quran.isFontsDownloaded;                     // fonts are ready to render
```

`getFontsDownloadMethod()` y `getDeleteFontsMethod()` están **obsoletos** y no hacen nada. El diálogo y el widget de fuentes siguen disponibles si quieres mostrar el selector de fuentes:

```dart
Widget dialog = quran.getFontsDownloadDialog(
  DownloadFontsDialogStyle.defaults(false, context), // (isDarkMode, context)
  'ar',
);
Widget picker = quran.getFontsDownloadWidget(context, languageCode: 'ar');
```

Estilos de texto listos que usan las fuentes incluidas:

```dart
QuranLibrary().hafsStyle;   // Uthmanic Hafs: renders all Qur'anic marks correctly
QuranLibrary().naskhStyle;  // Noto Naskh Arabic
QuranLibrary().cairoStyle;  // Cairo
```

<img src="https://raw.githubusercontent.com/alheekmahlib/data/refs/heads/main/packages/quran_library/font_download_screen.png" width="320"/>

---
