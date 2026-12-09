---
title: "Troubleshooting"
order: 21
anchor: "troubleshooting"
version: "5.2.0"
sourceHash: "e7a15a3eaabe"
---
<!-- مولَّد من README quran_library 5.2.0 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

| Problem | Solution |
| --- | --- |
| Layout looks off with Material 3 | Material 3 is supported since 3.2.0. If you still see spacing issues in your theme, try `ThemeData(useMaterial3: false)`, which the example app uses. |
| No notification or lock-screen controls on Android | Make `MainActivity` extend `AudioServiceActivity` ([Android setup](https://github.com/alheekmahlib/quran_library/blob/main/../platform-setup/#android)). |
| Audio stops when the app goes to the background on iOS | Add `UIBackgroundModes → audio` to `Info.plist`. |
| Network requests fail on macOS | Add `com.apple.security.network.client` to both entitlements files. |
| The Tasmeeʿ button is missing | It is hidden on the web by design. On other platforms, check `QuranTopBarStyle.showTasmeeButton`. |
| The microphone doesn't record | Add `NSMicrophoneUsageDescription` (iOS/macOS) and `com.apple.security.device.audio-input` (macOS). |
| `jumpTo…` does nothing | These methods take numbers starting at 1. When no Qur'an screen is open, they take effect the next time one opens. |
| `getTafsirOfAyah` returns an empty list | It only searches loaded tafsir. Call `fetchTafsir(pageNumber: …)` for that page first ([Tafsir](https://github.com/alheekmahlib/quran_library/blob/main/../tafsir-translation/)). |

---
