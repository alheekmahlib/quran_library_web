---
title: "Modos de visualización"
order: 6
anchor: "display-modes"
version: "5.2.0"
sourceHash: "87fe0baf1585"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

`QuranLibraryScreen` admite cinco modos de visualización. Los usuarios cambian entre ellos desde la barra de modos, y la última elección se guarda.

| `QuranDisplayMode` | Descripción | Orientación |
| --- | --- | --- |
| `defaultMode` | Páginas deslizables (dos páginas en pantallas anchas). | Cualquiera |
| `singleScrollable` | Una página con desplazamiento vertical; desliza hacia los lados para cambiar de página. | Cualquiera |
| `dualPage` | Dos páginas completas lado a lado. | Horizontal / pantallas grandes |
| `quranWithTafsirSide` | Página del Corán junto a un panel de tafsir. | Horizontal |
| `ayahWithTafsirInline` | Cada aleya seguida de su tafsir. | Cualquiera |

Abre la pantalla en un modo concreto con `initialDisplayMode`. Tiene prioridad sobre el modo guardado y no se guarda, así que los usuarios pueden seguir cambiando desde la barra:

```dart
QuranLibraryScreen(
  parentContext: context,
  initialDisplayMode: QuranDisplayMode.singleScrollable,
)
```

Cambia de modo desde el código (este sí se guarda):

```dart
QuranCtrl.instance.setDisplayMode(QuranDisplayMode.ayahWithTafsirInline);
```

Personalízalos con `displayModeBarStyle`, `quranTafsirSideStyle` y `ayahTafsirInlineStyle`, u oculta la barra con `isShowDisplayModeBar: false`.

---
