---
title: "Mode Tampilan"
order: 6
anchor: "display-modes"
version: "5.2.0"
sourceHash: "87fe0baf1585"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`QuranLibraryScreen` mendukung lima mode tampilan. Pengguna beralih di antaranya dari bilah mode tampilan, dan pilihan terakhir disimpan.

| `QuranDisplayMode` | Deskripsi | Orientasi |
| --- | --- | --- |
| `defaultMode` | Halaman yang digeser (dua halaman di layar lebar). | Apa saja |
| `singleScrollable` | Satu halaman yang digulir vertikal; geser ke samping untuk berganti halaman. | Apa saja |
| `dualPage` | Dua halaman penuh berdampingan. | Lanskap / layar besar |
| `quranWithTafsirSide` | Halaman Al-Qur'an di samping panel tafsir. | Lanskap |
| `ayahWithTafsirInline` | Setiap ayat diikuti tafsirnya. | Apa saja |

Buka layar dalam mode tertentu dengan `initialDisplayMode`. Mode ini lebih diutamakan daripada mode yang tersimpan dan tidak ikut disimpan, sehingga pengguna tetap dapat beralih dari bilah:

```dart
QuranLibraryScreen(
  parentContext: context,
  initialDisplayMode: QuranDisplayMode.singleScrollable,
)
```

Ganti mode dari kode (yang ini disimpan):

```dart
QuranCtrl.instance.setDisplayMode(QuranDisplayMode.ayahWithTafsirInline);
```

Sesuaikan dengan `displayModeBarStyle`, `quranTafsirSideStyle`, dan `ayahTafsirInlineStyle`, atau sembunyikan bilah dengan `isShowDisplayModeBar: false`.

---
