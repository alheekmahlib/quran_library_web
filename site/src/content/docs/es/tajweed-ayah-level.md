---
title: "Tajwid (por aleya)"
order: 15
anchor: "tajweed-ayah-level"
version: "5.2.0"
sourceHash: "f4608a9aec0d"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Las reglas de tajwid de cada aleya aparecen como una pestaña opcional en la hoja inferior de tafsir. Los datos se descargan bajo demanda:

```dart
final quran = QuranLibrary();

if (!quran.isTajweedAyahDownloaded) {
  await quran.downloadTajweedAyah();
}

quran.isPreparingDownloadTajweedAyah;
quran.isDownloadingTajweedAyah;
quran.tajweedAyahDownloadProgress; // 0.0 – 1.0
```

Los colores de tajwid de la página del Mushaf provienen de las fuentes incluidas. Los usuarios pueden activarlos o desactivarlos desde la barra superior, y `tajweedMenuStyle` da estilo al menú de reglas de tajwid. También puedes cambiarlos desde el código; la elección se guarda igual que con el botón de la barra superior:

```dart
QuranLibrary().setTajweedEnabled(true);
QuranLibrary().isTajweedEnabled; // true
```

---
