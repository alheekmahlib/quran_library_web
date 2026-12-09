---
title: "Display Modes"
order: 6
anchor: "display-modes"
version: "5.2.0"
sourceHash: "87fe0baf1585"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

`QuranLibraryScreen` supports five display modes. Users switch between them from the display-mode bar, and the last choice is saved.

| `QuranDisplayMode` | Description | Orientation |
| --- | --- | --- |
| `defaultMode` | Swipeable pages (two pages on wide screens). | Any |
| `singleScrollable` | One page that scrolls vertically; swipe sideways to change page. | Any |
| `dualPage` | Two full pages side by side. | Landscape / large screens |
| `quranWithTafsirSide` | Qur'an page next to a tafsir panel. | Landscape |
| `ayahWithTafsirInline` | Each ayah followed by its tafsir. | Any |

Open the screen in a specific mode with `initialDisplayMode`. It takes precedence over the saved mode and is not saved itself, so users can still switch from the bar:

```dart
QuranLibraryScreen(
  parentContext: context,
  initialDisplayMode: QuranDisplayMode.singleScrollable,
)
```

Switch modes from code (this one is saved):

```dart
QuranCtrl.instance.setDisplayMode(QuranDisplayMode.ayahWithTafsirInline);
```

Customize them with `displayModeBarStyle`, `quranTafsirSideStyle`, and `ayahTafsirInlineStyle`, or hide the bar with `isShowDisplayModeBar: false`.

---
