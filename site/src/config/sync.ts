// ربط أقسام التوثيق بحالة الهاتف الحي: حين يصل القارئ إلى عنوان، يتغير الهاتف ليُريه ما يشرحه.
// هذا هو الملف اليدوي الوحيد في التوثيق. المفاتيح:
//   'صفحة'          ← عند بداية الصفحة (مثل 'tafsir')
//   'صفحة#رابط'     ← عند عنوان داخلها (الروابط في src/generated/docs-meta.json)
// scripts/check-sync-map.mjs يُفشل البناء إن اختفى مفتاح من README بعد تحديث المكتبة.
import type { DisplayMode } from './playground.ts'

export interface PhoneState {
  /** وصف قصير يظهر فوق الهاتف */
  label: string
  page?: number
  surah?: number
  mode?: DisplayMode
  dark?: boolean
  tajweed?: boolean
  highlight?: string[]
}

export const SYNC: Record<string, PhoneState> = {
  'index': { label: 'QuranLibraryScreen', page: 1 },
  'initialization': { label: 'QuranLibrary.init()', page: 1 },

  'screens-widgets': { label: 'QuranLibraryScreen', page: 2 },
  'screens-widgets#fully-customized-example': { label: 'isDark: true', dark: true, page: 2 },
  'screens-widgets#quranpagesscreen--one-page-or-a-range': { label: 'QuranPagesScreen · 42', page: 42 },
  'screens-widgets#programmatic-highlighting': { label: "highlightedRangesText: ['2:255-2:257']", highlight: ['2:255-2:257'], page: 42 },
  'screens-widgets#surahdisplayscreen--a-single-surah': { label: 'SurahDisplayScreen · 18', surah: 18 },
  'screens-widgets#getsingleayah--a-single-ayah': { label: 'Ayat al-Kursi · 2:255', highlight: ['2:255'], page: 42 },

  'display-modes': { label: 'singleScrollable', mode: 'singleScrollable', page: 50 },
  'auto-scroll': { label: 'Auto-scroll', mode: 'singleScrollable', page: 50 },
  'navigation': { label: 'jumpToSurah(18)', surah: 18 },
  'quran-data': { label: 'QuranLibrary()', page: 1 },
  'search': { label: 'search', page: 531 },
  'bookmarks': { label: 'Bookmarks', page: 3 },
  'tafsir-translation': { label: 'ayahWithTafsirInline', mode: 'ayahWithTafsirInline', page: 1 },
  'word-info': { label: 'Word info', page: 2 },
  'word-audio-word-by-word': { label: 'Word audio', page: 2 },
  'tajweed-ayah-level': { label: 'setTajweedEnabled(true)', tajweed: true, page: 50 },

  'audio-playback': { label: 'Audio', page: 1 },
  'audio-playback#surah-playback': { label: 'Al-Kahf', surah: 18 },

  'fonts-text-styles': { label: 'QPC v4 page fonts', page: 50 },
  'theming-styles': { label: 'isDark: true', dark: true, page: 50 },

  // التسميع غير مدعوم على الويب (يحتاج dart:ffi)، فيبقى الهاتف على المصحف العادي
  'ai-recitation-checking-tasmee': { label: 'Tasmee (not on web)', page: 1 }
}

export const BASE_STATE: Required<Omit<PhoneState, 'label' | 'page' | 'surah'>> = {
  mode: 'defaultMode',
  dark: false,
  tajweed: false,
  highlight: []
}

/** أزرار «شغّل» تُضاف تلقائيًا إلى كتل الكود التي تحوي هذه الاستدعاءات */
export const RUNNERS: { re: RegExp; state: (m: RegExpMatchArray) => Partial<PhoneState>; label: (m: RegExpMatchArray) => string }[] = [
  { re: /jumpToPage\((\d+)\)/, state: m => ({ page: +m[1] }), label: m => `jumpToPage(${m[1]})` },
  { re: /jumpToSurah\((\d+)\)/, state: m => ({ surah: +m[1] }), label: m => `jumpToSurah(${m[1]})` },
  { re: /jumpToJoz\((\d+)\)/, state: m => ({ page: JUZ_PAGES[+m[1] - 1] ?? 1 }), label: m => `jumpToJoz(${m[1]})` },
  { re: /setDisplayMode\(QuranDisplayMode\.(\w+)\)/, state: m => ({ mode: m[1] as DisplayMode }), label: m => `setDisplayMode(${m[1]})` },
  { re: /highlightedRangesText:\s*\[\s*'([^']+)'/, state: m => ({ highlight: [m[1]], page: startPageOf(m[1]) }), label: m => `highlight ${m[1]}` },
  { re: /highlightedAyahNumbersBySurah:\s*\{\s*(\d+):\s*\[([\d,\s]+)\]/, state: m => ({ highlight: ayahList(+m[1], m[2]), surah: +m[1] }), label: m => `highlight ${m[1]}:[${m[2].replace(/\s/g, '')}]` },
  { re: /QuranPagesScreen\([^)]*?\b(?:page|startPage):\s*(\d+)/, state: m => ({ page: +m[1] }), label: m => `QuranPagesScreen · page ${m[1]}` },
  { re: /SurahDisplayScreen\([^)]*?surahNumber:\s*(\d+)/, state: m => ({ surah: +m[1] }), label: m => `surah ${m[1]}` },
  { re: /isDark:\s*true/, state: () => ({ dark: true }), label: () => 'isDark: true' }
]

const ayahList = (surah: number, list: string) => list.split(',').map(a => a.trim()).filter(Boolean).map(a => `${surah}:${a}`)

const JUZ_PAGES = [1, 22, 42, 62, 82, 102, 121, 142, 162, 182, 201, 222, 242, 262, 282, 302, 322, 342, 362, 382, 402, 422, 442, 462, 482, 502, 522, 542, 562, 582]
const KNOWN_PAGES: Record<string, number> = { '2:255': 42, '18:1': 293, '36:1': 440, '1:1': 1, '2:1': 2 }
function startPageOf(range: string): number | undefined {
  return KNOWN_PAGES[range.split('-')[0]]
}
