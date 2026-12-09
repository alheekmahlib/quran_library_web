---
title: "Avanzado"
order: 20
anchor: "advanced"
version: "5.2.0"
sourceHash: "9c7cc4c32727"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

## Conversión de números personalizada {#custom-number-conversion}

Por defecto, los dígitos se muestran según `appLanguageCode`. Para usar tu propia conversión:

```dart
await QuranLibrary.init(
  numberConverter: (text, {languageCode}) => myConvert(text, languageCode),
);
```

## Caché {#cache}

`QuranLibrary` guarda en memoria los resultados de búsqueda y las listas de nombres:

```dart
QuranLibrary().clearCache();          // clear everything
QuranLibrary().clearCache('allJoz');  // clear one key
```

## Controladores {#controllers}

El paquete usa GetX internamente. Estos singletons son públicos para casos de uso avanzados:

| Controlador | Propósito |
| --- | --- |
| `QuranCtrl.instance` | Estado del Mushaf, páginas, modo de visualización |
| `AudioCtrl.instance` | Audio de aleyas y suras |
| `AutoScrollCtrl.instance` | Desplazamiento automático |
| `TafsirCtrl.instance` | Tafsir y traducciones |
| `TasmeeCtrl.instance` | Tasmeeʿ |

---
