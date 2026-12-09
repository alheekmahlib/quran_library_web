---
title: "Solución de problemas"
order: 21
anchor: "troubleshooting"
version: "5.2.0"
sourceHash: "e7a15a3eaabe"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

| Problema | Solución |
| --- | --- |
| El diseño se ve mal con Material 3 | Material 3 es compatible desde la 3.2.0. Si aún ves problemas de espaciado en tu tema, prueba `ThemeData(useMaterial3: false)`, que es lo que usa la app de ejemplo. |
| No hay notificación ni controles en la pantalla de bloqueo en Android | Haz que `MainActivity` extienda `AudioServiceActivity` ([configuración de Android](../platform-setup/#android)). |
| El audio se detiene cuando la app pasa a segundo plano en iOS | Añade `UIBackgroundModes → audio` a `Info.plist`. |
| Las solicitudes de red fallan en macOS | Añade `com.apple.security.network.client` a ambos archivos de entitlements. |
| Falta el botón de Tasmeeʿ | Se oculta en la web a propósito. En otras plataformas, revisa `QuranTopBarStyle.showTasmeeButton`. |
| El micrófono no graba | Añade `NSMicrophoneUsageDescription` (iOS/macOS) y `com.apple.security.device.audio-input` (macOS). |
| `jumpTo…` no hace nada | Estos métodos reciben números que empiezan en 1. Si no hay ninguna pantalla del Corán abierta, surten efecto la próxima vez que se abra una. |
| `getTafsirOfAyah` devuelve una lista vacía | Solo busca en el tafsir cargado. Llama primero a `fetchTafsir(pageNumber: …)` para esa página ([Tafsir](../tafsir-translation/)). |

---
