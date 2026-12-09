---
title: "অডিও প্লেব্যাক"
order: 16
anchor: "audio-playback"
version: "5.2.0"
sourceHash: "db94006fab25"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

প্লেব্যাক সিস্টেম মিডিয়া নিয়ন্ত্রণসহ ব্যাকগ্রাউন্ডে চলে (দেখুন [প্ল্যাটফর্ম সেটআপ](../platform-setup/))।

## আয়াত প্লেব্যাক {#ayah-playback}

```dart
final quran = QuranLibrary();

await quran.playAyah(
  context: context,
  currentAyahUniqueNumber: 1,
  playSingleAyah: true,   // false = keep playing the following ayahs
);

await quran.seekNextAyah(context: context, currentAyahUniqueNumber: 5);
await quran.seekPreviousAyah(context: context, currentAyahUniqueNumber: 10);
```

## সূরা প্লেব্যাক {#surah-playback}

```dart
await quran.playSurah(context: context, surahNumber: 18);
await quran.seekToNextSurah();      // after An-Nas, wraps around to Al-Fatihah
await quran.seekToPreviousSurah();  // before Al-Fatihah, wraps around to An-Nas
```

## অফলাইন ডাউনলোড {#offline-downloads}

```dart
await quran.startDownloadSurah(surahNumber: 2); // plays it instead if already downloaded
quran.cancelDownloadSurah();                    // deletes the partial files
```

## আবার শুরু {#resume}

শেষ অবস্থান স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়।

```dart
int surah        = quran.currentAndLastSurahNumber;
String asText    = quran.formatLastPositionToTime;      // "05:23"
Duration asTime  = quran.formatLastPositionToDuration;
await quran.playLastPosition();
```

## ক্বারী {#reciters}

| আয়াত-ভিত্তিক (12) | পূর্ণ সূরা (22) |
| --- | --- |
| Abdul Basit, Al-Minshawi, Al-Husary, Ahmed Al-Ajmi, Maher Al-Muaiqly, Saud Al-Shuraim, Abdullah Al-Juhany, Fares Abbad, Muhammad Ayyub, Maher Al-Muaiqly (Mujawwad), Yasser Al-Dosari (Mujawwad), Ali Jaber | আয়াতের সব ক্বারী, সাথে Saad Al-Ghamdi, Mustafa Al-Azzawi, Nasser Al-Qatami, Qader Al-Kurdi, Shirzad Taher, Abdulrahman Al-Ousi, Wadee Al-Yamani, Yasser Al-Dosari, Ahmed Al-Nufais (Mujawwad), Badr Al-Turki |

ব্যবহারকারীরা অডিও প্লেয়ার থেকে ক্বারী বেছে নেন। নিজের তালিকা ব্যবহার করতে চাইলে কোনো কুরআন স্ক্রিন খোলার **আগে** সেটি নির্ধারণ করুন:

```dart
ReadersConstants.customAyahReaders = [
  const ReaderInfo(
    index: 0,
    name: 'My Reciter',
    readerNamePath: 'Reciter_Folder_128kbps', // path segment appended to url
    url: 'https://everyayah.com/data/',
  ),
];
ReadersConstants.customSurahReaders = [ /* … */ ];
```

## নোটিফিকেশন আইকন {#notification-icon}

ব্যাকগ্রাউন্ড প্লেব্যাকের নোটিফিকেশন (Android, iOS, macOS) ডিফল্টভাবে প্যাকেজের লোগো দেখায়। এটি প্যাকেজে অন্তর্ভুক্ত, তাই অফলাইনে কাজ করে। নিজের আইকন দেখাতে সেটি স্ক্রিনে দিন: `QuranLibraryScreen`-এ `appIconPathForPlayAudioInBackground`, অথবা `QuranPagesScreen` ও `SurahDisplayScreen`-এ `appIconUrlForPlayAudioInBackground`। কোড থেকেও নির্ধারণ করতে পারেন:

```dart
await AudioCtrl.instance.updateAppIconUrl('assets/images/app_icon.png');
await AudioCtrl.instance.resetAppIconToDefault();
```

গ্রহণযোগ্য মান:

| রূপ | উদাহরণ |
| --- | --- |
| আপনার `pubspec.yaml`-এ ঘোষিত যেকোনো অ্যাসেট | `assets/images/app_icon.png`, `images/logo.png`, `packages/my_pkg/icon.png` |
| `http(s)` URL (ইন্টারনেট প্রয়োজন) | `https://example.com/icon.png` |
| `file://` URI বা ফাইলের পূর্ণ পাথ | `/data/user/0/…/icon.png` |

আইকন লোড করা না গেলে প্যাকেজের লোগো ব্যবহৃত হয়। একই মান দিয়ে আবার `updateAppIconUrl` কল করলে কিছুই হয় না।

## অডিও স্টাইল {#audio-styles}

- `ayahStyle: AyahAudioStyle.defaults(...)`: আয়াত প্লেয়ারের বার ও ক্বারী নির্বাচনের ডায়ালগ।
- `surahStyle: SurahAudioStyle.defaults(...)`: সূরা প্লেয়ার।
- `ayahDownloadManagerStyle: AyahDownloadManagerStyle.defaults(...)`: আয়াত ডাউনলোড ম্যানেজারের শিট।

## সম্পূর্ণ উদাহরণ {#complete-example}

<details>
<summary>প্রসারিত করুন</summary>

```dart
class AudioControlExample extends StatelessWidget {
  const AudioControlExample({super.key});

  @override
  Widget build(BuildContext context) {
    final quran = QuranLibrary();
    return Scaffold(
      appBar: AppBar(title: const Text('Qur\'an Audio')),
      body: Column(
        children: [
          Text('Last surah: ${quran.currentAndLastSurahNumber}'),
          Text('Last position: ${quran.formatLastPositionToTime}'),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceEvenly,
            children: [
              IconButton(
                icon: const Icon(Icons.skip_previous),
                onPressed: quran.seekToPreviousSurah,
              ),
              ElevatedButton(
                onPressed: quran.playLastPosition,
                child: const Text('Resume'),
              ),
              ElevatedButton(
                onPressed: () => quran.playSurah(context: context, surahNumber: 1),
                child: const Text('Al-Fatihah'),
              ),
              IconButton(
                icon: const Icon(Icons.skip_next),
                onPressed: quran.seekToNextSurah,
              ),
            ],
          ),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceEvenly,
            children: [
              ElevatedButton(
                onPressed: () => quran.startDownloadSurah(surahNumber: 2),
                child: const Text('Download Al-Baqarah'),
              ),
              ElevatedButton(
                onPressed: quran.cancelDownloadSurah,
                child: const Text('Cancel'),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
```

</details>

---
