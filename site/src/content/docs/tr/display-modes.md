---
title: "Görünüm Modları"
order: 6
anchor: "display-modes"
version: "5.2.0"
sourceHash: "87fe0baf1585"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`QuranLibraryScreen` beş görünüm modunu destekler. Kullanıcılar bunlar arasında görünüm modu çubuğundan geçiş yapar ve son seçim kaydedilir.

| `QuranDisplayMode` | Açıklama | Yön |
| --- | --- | --- |
| `defaultMode` | Kaydırılarak çevrilen sayfalar (geniş ekranlarda iki sayfa). | Her yön |
| `singleScrollable` | Dikey kaydırılan tek sayfa; sayfa değiştirmek için yana kaydırın. | Her yön |
| `dualPage` | Yan yana iki tam sayfa. | Yatay / büyük ekranlar |
| `quranWithTafsirSide` | Kur'an sayfasının yanında tefsir paneli. | Yatay |
| `ayahWithTafsirInline` | Her ayetin ardından tefsiri. | Her yön |

Ekranı `initialDisplayMode` ile belirli bir modda açın. Kayıtlı moddan önceliklidir ve kendisi kaydedilmez; böylece kullanıcılar çubuktan yine geçiş yapabilir:

```dart
QuranLibraryScreen(
  parentContext: context,
  initialDisplayMode: QuranDisplayMode.singleScrollable,
)
```

Modu koddan değiştirin (bu kaydedilir):

```dart
QuranCtrl.instance.setDisplayMode(QuranDisplayMode.ayahWithTafsirInline);
```

`displayModeBarStyle`, `quranTafsirSideStyle` ve `ayahTafsirInlineStyle` ile özelleştirin ya da çubuğu `isShowDisplayModeBar: false` ile gizleyin.

---
