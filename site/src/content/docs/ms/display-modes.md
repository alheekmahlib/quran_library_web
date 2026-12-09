---
title: "Mod Paparan"
order: 6
anchor: "display-modes"
version: "5.2.0"
sourceHash: "87fe0baf1585"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`QuranLibraryScreen` menyokong lima mod paparan. Pengguna bertukar antaranya dari bar mod paparan, dan pilihan terakhir disimpan.

| `QuranDisplayMode` | Keterangan | Orientasi |
| --- | --- | --- |
| `defaultMode` | Halaman yang boleh dileret (dua halaman pada skrin lebar). | Mana-mana |
| `singleScrollable` | Satu halaman yang ditatal menegak; leret ke sisi untuk menukar halaman. | Mana-mana |
| `dualPage` | Dua halaman penuh bersebelahan. | Landskap / skrin besar |
| `quranWithTafsirSide` | Halaman al-Quran di sebelah panel tafsir. | Landskap |
| `ayahWithTafsirInline` | Setiap ayat diikuti tafsirnya. | Mana-mana |

Buka skrin dalam mod tertentu dengan `initialDisplayMode`. Ia diutamakan berbanding mod yang disimpan dan tidak disimpan sendiri, jadi pengguna masih boleh bertukar dari bar:

```dart
QuranLibraryScreen(
  parentContext: context,
  initialDisplayMode: QuranDisplayMode.singleScrollable,
)
```

Tukar mod dari kod (yang ini disimpan):

```dart
QuranCtrl.instance.setDisplayMode(QuranDisplayMode.ayahWithTafsirInline);
```

Suaikannya dengan `displayModeBarStyle`, `quranTafsirSideStyle` dan `ayahTafsirInlineStyle`, atau sembunyikan bar dengan `isShowDisplayModeBar: false`.

---
