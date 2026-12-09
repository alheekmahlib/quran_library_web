---
title: "Sorun Giderme"
order: 21
anchor: "troubleshooting"
version: "5.2.0"
sourceHash: "e7a15a3eaabe"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

| Sorun | Çözüm |
| --- | --- |
| Material 3 ile düzen bozuk görünüyor | Material 3, 3.2.0'dan beri desteklenir. Temanızda hâlâ boşluk sorunları görüyorsanız örnek uygulamanın kullandığı `ThemeData(useMaterial3: false)` ayarını deneyin. |
| Android'de bildirim veya kilit ekranı kontrolleri yok | `MainActivity` sınıfını `AudioServiceActivity` sınıfından türetin ([Android kurulumu](../platform-setup/#android)). |
| iOS'ta uygulama arka plana geçince ses duruyor | `Info.plist` dosyasına `UIBackgroundModes → audio` ekleyin. |
| macOS'ta ağ istekleri başarısız oluyor | Her iki entitlements dosyasına da `com.apple.security.network.client` ekleyin. |
| Tasmeeʿ düğmesi yok | Web'de bilerek gizlenir. Diğer platformlarda `QuranTopBarStyle.showTasmeeButton` ayarını kontrol edin. |
| Mikrofon kayıt yapmıyor | `NSMicrophoneUsageDescription` (iOS/macOS) ve `com.apple.security.device.audio-input` (macOS) ekleyin. |
| `jumpTo…` hiçbir şey yapmıyor | Bu metotlar 1'den başlayan numaralar alır. Açık bir Kur'an ekranı yokken, bir sonraki ekran açıldığında etkili olurlar. |
| `getTafsirOfAyah` boş liste döndürüyor | Yalnızca yüklenmiş tefsirde arar. Önce o sayfa için `fetchTafsir(pageNumber: …)` çağırın ([Tefsir](../tafsir-translation/)). |

---
