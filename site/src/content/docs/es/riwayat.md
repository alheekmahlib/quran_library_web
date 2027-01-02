---
title: "Riwayat"
order: 7
anchor: "riwayat"
version: "6.0.0"
sourceHash: "ae58b7dc50df"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

| Riwayah | `QuranRecitation` | Aleyas | Descarga | Color del banner |
| --- | --- | --- | --- | --- |
| Hafs ʿan ʿĀṣim (por defecto) | `hafsMushafTajweed` | 6236 | Incluido | Color primario del tema |
| Warsh ʿan Nāfiʿ | `warsh` | 6214 | Unos 60 MB | Azul |
| Qālūn ʿan Nāfiʿ | `qalun` | 6214 | Unos 77 MB | Rojo |
| Shuʿbah ʿan ʿĀṣim | `shubah` | 6236 | Unos 72 MB | Púrpura |
| Al-Dūrī ʿan Abī ʿAmr | `douri` | 6218 | Unos 70 MB | Ocre |

Cada una es un Mushaf impreso completo de 604 páginas. Los usuarios descargan una riwayah una sola vez mediante su botón en el selector de fuente, o puedes hacerlo desde el código:

```dart
final ctrl = QuranCtrl.instance;
await ctrl.downloadRecitation(QuranRecitation.warsh);  // resumes if interrupted
await ctrl.selectRecitation(QuranRecitation.warsh);    // needs the download
ctrl.cancelRecitationDownload();
await ctrl.deleteRecitation(QuranRecitation.warsh);    // back to Hafs if shown

ctrl.state.recitationDownloadProgress;                 // RxDouble, 0.0-1.0
RiwayahFilesService.baseUrl = 'https://…/riwayat';     // your own server
```

Elegir una riwayah cambia todo el Mushaf: el texto, las líneas de la página, los números de las aleyas y los recitadores. Cosas que debes saber:

- **Los números de las aleyas siguen la riwayah.** Los conteos difieren, por lo que `ayahUQNumber` no siempre es el número de Hafs. `AyahModel.hafsFirstUQ`/`hafsLastUQ` proporcionan las aleyas de Hafs correspondientes y `QuranCtrl.getAyahByHafsUq` funciona en la dirección opuesta. El tafsir, las traducciones y los marcadores guardados se ajustan automáticamente para ti.
- **Los recitadores son por riwayah.** Se enumeran en [Reciters](../audio-playback/#reciters).
- **Cada riwayah tiene su propio color de banner de sura,** para que los usuarios puedan identificar cuál está abierta. `BannerStyle.svgBannerColor` los reemplaza a todos, y `QuranCtrl.instance.currentRecitation.bannerColor` devuelve el actual.
- **Las páginas de Qālūn, Shuʿbah y al-Dūrī son dibujos,** debido a que el King Fahd Complex no dispone de fuentes de página para ellas. La selección, los marcadores, los colores y el modo oscuro funcionan igual que en las otras páginas. Las páginas con zoom, las aleyas individuales y el tafsir muestran el texto real con la fuente del Complex para esa riwayah.
- **Solo para Hafs:** Los colores y reglas de tajwid, la pestaña de las diez qirāʾāt, la información de palabras y Tasmeeʿ están ocultos para otras riwayat.

---
