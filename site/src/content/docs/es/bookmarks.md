---
title: "Marcadores"
order: 11
anchor: "bookmarks"
version: "5.2.0"
sourceHash: "685708bf9c32"
machine: true
---
<!-- ترجمة آلية للأصل الإنجليزي بـ scripts/translate.mjs. بعد مراجعتها غيّر machine إلى false. -->

Los marcadores se **agrupan por código de color**. Los predeterminados son amarillo (`0xAAFFD354`), rojo (`0xAAF36077`) y verde (`0xAA00CD00`). Se guardan automáticamente.

```dart
final quran = QuranLibrary();

// Add a bookmark to a color group
quran.setBookmark(
  surahName: 'الفاتحة',
  ayahNumber: 5,
  ayahId: 5,          // unique ayah number
  page: 1,            // 1–604
  bookmarkId: 0xAAFFD354, // the color code of the group
);

// Read bookmarks
List<BookmarkModel> used = quran.usedBookmarks; // bookmarks placed on ayahs
List<BookmarkModel> all  = quran.allBookmarks;

// Remove one by its id (BookmarkModel.id)
quran.removeBookmark(bookmarkId: used.first.id);

// Navigate to it
quran.jumpToBookmark(used.first);
```

Para proporcionar tus propios marcadores iniciales, pásalos a `init`:

```dart
await QuranLibrary.init(
  userBookmarks: {
    0xAAFFD354: [], // yellow group, empty
    0xFF2196F3: [   // a custom blue group
      BookmarkModel(id: 1, colorCode: 0xFF2196F3, name: 'البقرة', ayahId: 262, ayahNumber: 255, page: 42),
    ],
  },
  overwriteBookmarks: true,
);
```

<img src="https://raw.githubusercontent.com/alheekmahlib/thegarlanded/master/Photos/Packages/quran_library/bookmark_screen2.png" width="320"/> <img src="https://raw.githubusercontent.com/alheekmahlib/thegarlanded/master/Photos/Packages/quran_library/bookmark_screen.png" width="320"/>

---
