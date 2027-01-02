---
title: "Troubleshooting"
order: 22
anchor: "troubleshooting"
version: "6.0.3"
sourceHash: "a3c821c22447"
---
<!-- مولَّد من README quran_library 6.0.3 بـ scripts/sync-package.mjs — لا تعدّله هنا -->

| Problem | Solution |
| --- | --- |
| Layout looks off with Material 3 | Material 3 is supported since 3.2.0. If you still see spacing issues in your theme, try `ThemeData(useMaterial3: false)`, which the example app uses. |
| No notification or lock-screen controls on Android | Make `MainActivity` extend `AudioServiceActivity` ([Android setup](../platform-setup/#android)). |
| Audio stops in the background on Android, in release builds only | The resource shrinker removed the notification icons. The package keeps them since the version after 5.3.1; before it, add `res/raw/keep.xml` with `tools:keep="@drawable/audio_service_*"` to your app. |
| Audio stops when the app goes to the background on iOS | Add `UIBackgroundModes → audio` to `Info.plist`. |
| Network requests fail on macOS | Add `com.apple.security.network.client` to both entitlements files. |
| The Tasmeeʿ button is missing | It is hidden on the web by design. On other platforms, check `QuranTopBarStyle.showTasmeeButton`. |
| The microphone doesn't record | Add `NSMicrophoneUsageDescription` (iOS/macOS) and `com.apple.security.device.audio-input` (macOS). |
| `jumpTo…` does nothing | These methods take numbers starting at 1. When no Qur'an screen is open, they take effect the next time one opens. |
| `getTafsirOfAyah` returns an empty list | It only searches loaded tafsir. Call `fetchTafsir(pageNumber: …)` for that page first ([Tafsir](../tafsir-translation/)). |

---
