---
title: "Advanced"
order: 20
anchor: "advanced"
version: "5.2.0"
sourceHash: "9c7cc4c32727"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

## Custom number conversion

By default, digits are shown according to `appLanguageCode`. To use your own conversion:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## Cache

`QuranLibrary` caches search results and name lists in memory:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## Controllers

The package uses GetX internally. These singletons are public for advanced use cases:

| Controller | Purpose |
| --- | --- |
| `QuranCtrl.instance` | Mushaf state, pages, display mode |
| `AudioCtrl.instance` | Ayah and surah audio |
| `AutoScrollCtrl.instance` | Auto-scroll |
| `TafsirCtrl.instance` | Tafsir and translations |
| `TasmeeCtrl.instance` | Tasmeeʿ |

---
