// خيارات المختبر ومولّد كود Dart المقابل لها.
// لإضافة خيار جديد: أضفه إلى PlaygroundState وDEFAULT_STATE، ثم إلى generateCode، ثم إلى واجهة الصفحة.
// هذا الملف لا يستورد شيئًا من Astro، فيشغّله أيضًا scripts/check-playground-code.mjs ليتأكد أن الكود المولَّد يُبنى فعلًا.

export type DisplayMode = 'defaultMode' | 'singleScrollable' | 'dualPage' | 'quranWithTafsirSide' | 'ayahWithTafsirInline'
export type Device = 'phone' | 'tablet' | 'desktop'

export interface PlaygroundState {
  dark: boolean
  mode: DisplayMode
  tajweed: boolean
  chrome: boolean
  libLang: 'ar' | 'en'
  page: number
  surah: number | null // آخر انتقال إلى سورة (يظهر في الكود بدل jumpToPage)
  highlight: string // نطاقات مفصولة بفواصل: "2:255-2:257, 18:1-18:10"
  play: [number, number] | null
  device: Device
}

export const DEFAULT_STATE: PlaygroundState = {
  dark: false,
  mode: 'defaultMode',
  tajweed: false,
  chrome: true,
  libLang: 'ar',
  page: 50,
  surah: null,
  highlight: '',
  play: null,
  device: 'phone'
}

export const MODES: { id: DisplayMode; icon: string }[] = [
  { id: 'defaultMode', icon: '<rect x="9" y="3" width="16" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 8h10M12 12h10M12 16h7" stroke="currentColor" stroke-width="1.4"/>' },
  { id: 'singleScrollable', icon: '<rect x="9" y="1" width="16" height="24" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 6h10M12 10h10M12 14h10M12 18h10" stroke="currentColor" stroke-width="1.4"/><path d="M30 9v8m-2-2 2 2 2-2" stroke="currentColor" stroke-width="1.4" fill="none"/>' },
  { id: 'dualPage', icon: '<rect x="2" y="3" width="14" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="18" y="3" width="14" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/>' },
  { id: 'quranWithTafsirSide', icon: '<rect x="2" y="3" width="16" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M21 6h11M21 10h11M21 14h8M21 18h11" stroke="currentColor" stroke-width="1.4"/>' },
  { id: 'ayahWithTafsirInline', icon: '<path d="M4 5h26M4 9h26" stroke="currentColor" stroke-width="1.8"/><path d="M6 13h22M6 16h18" stroke="currentColor" stroke-width="1.1" opacity=".7"/><path d="M4 21h26" stroke="currentColor" stroke-width="1.8"/>' }
]

/** أمثلة التمييز الجاهزة، مع الصفحة التي تبدأ فيها النطاقات (مصحف المدينة) */
export const HIGHLIGHT_PRESETS = [
  { key: 'opts.highlight.kursi', ranges: '2:255-2:257', page: 42 },
  { key: 'opts.highlight.kahf', ranges: '18:1-18:10', page: 293 },
  { key: 'opts.highlight.yasin', ranges: '36:1-36:12', page: 440 }
] as const

export const DEVICE_SIZES: Record<Device, [number, number]> = {
  phone: [390, 800],
  tablet: [820, 1080],
  desktop: [1280, 800]
}

export const parseRanges = (text: string): string[] =>
  text.split(/[,،\s]+/).map(r => r.trim()).filter(r => /^\d{1,3}:\d{1,3}(-\d{1,3}:\d{1,3})?$/.test(r))

// ── حالة ↔ رابط (لمشاركة إعداد بعينه) ─────────────────────────────

export function stateToQuery(state: PlaygroundState): string {
  const q = new URLSearchParams()
  const d = DEFAULT_STATE
  if (state.dark !== d.dark) q.set('dark', '1')
  if (state.mode !== d.mode) q.set('mode', state.mode)
  if (state.tajweed !== d.tajweed) q.set('tajweed', '1')
  if (state.chrome !== d.chrome) q.set('chrome', 'page')
  if (state.libLang !== d.libLang) q.set('libLang', state.libLang)
  if (state.page !== d.page) q.set('page', String(state.page))
  if (state.highlight) q.set('hl', state.highlight)
  if (state.device !== d.device) q.set('device', state.device)
  const s = q.toString()
  return s ? `?${s}` : ''
}

export function stateFromQuery(search: string): PlaygroundState {
  const q = new URLSearchParams(search)
  const mode = q.get('mode') as DisplayMode | null
  const device = q.get('device') as Device | null
  const page = Number(q.get('page'))
  return {
    ...DEFAULT_STATE,
    dark: q.get('dark') === '1',
    mode: mode && MODES.some(m => m.id === mode) ? mode : DEFAULT_STATE.mode,
    tajweed: q.get('tajweed') === '1',
    chrome: q.get('chrome') !== 'page',
    libLang: q.get('libLang') === 'en' ? 'en' : 'ar',
    page: page >= 1 && page <= 604 ? Math.trunc(page) : DEFAULT_STATE.page,
    highlight: parseRanges(q.get('hl') ?? '').join(', '),
    device: device && device in DEVICE_SIZES ? device : DEFAULT_STATE.device
  }
}

// ── مولّد الكود ─────────────────────────────────────────────────

/** مفتاح الخيار الذي تغيّر آخر مرة، ليُبرَز سطره في لوحة الكود */
export type ChangeKey = 'dark' | 'mode' | 'tajweed' | 'chrome' | 'libLang' | 'page' | 'surah' | 'highlight' | 'play'

export interface CodeLine { html: string; key?: ChangeKey }
export interface GeneratedCode {
  /** أسطر تُكتب قبل بناء الشاشة (داخل build أو initState) */
  setup: CodeLine[]
  /** تعبير الويدجت نفسه */
  widget: CodeLine[]
  /** أوامر تُستدعى من أي مكان بعد فتح الشاشة (async، تحتاج context) */
  after: CodeLine[]
}

export interface CodeComments { tajweed: string; navigate: string; audio: string }

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const k = (t: string) => `<span class="tk-k">${t}</span>`
const s = (t: string) => `<span class="tk-s">${esc(t)}</span>`
const n = (t: string | number) => `<span class="tk-n">${t}</span>`
const c = (t: string) => `<span class="tk-c">// ${esc(t)}</span>`

export function generateCode(state: PlaygroundState, comments: CodeComments): GeneratedCode {
  const ranges = parseRanges(state.highlight)
  const pages = ranges.length > 0
  const setup: CodeLine[] = []
  const widget: CodeLine[] = []
  const after: CodeLine[] = []

  if (state.mode !== 'defaultMode') {
    setup.push({ key: 'mode', html: `QuranCtrl.instance.setDisplayMode(QuranDisplayMode.${n(state.mode)});` })
  }
  if (state.tajweed) {
    setup.push({ key: 'tajweed', html: c(comments.tajweed) })
    setup.push({ key: 'tajweed', html: `QuranCtrl.instance.state.isTajweedEnabled.value = ${k('true')};` })
  }

  widget.push({ html: `${pages ? 'QuranPagesScreen' : 'QuranLibraryScreen'}(` })
  widget.push({ html: '  parentContext: context,' })
  if (state.dark) widget.push({ key: 'dark', html: `  isDark: ${k('true')},` })
  widget.push({ key: 'libLang', html: `  appLanguageCode: ${s(`'${state.libLang}'`)},` })
  if (pages) {
    widget.push({ key: 'highlight', html: `  startPage: ${n(1)},` })
    widget.push({ key: 'highlight', html: `  endPage: ${n(604)},` })
    widget.push({ key: 'highlight', html: `  highlightedRangesText: [${ranges.map(r => s(`'${r}'`)).join(', ')}],` })
  }
  if (!state.chrome) {
    widget.push({ key: 'chrome', html: `  useDefaultAppBar: ${k('false')},` })
    if (!pages) {
      widget.push({ key: 'chrome', html: `  isShowTabBar: ${k('false')},` })
      widget.push({ key: 'chrome', html: `  isShowDisplayModeBar: ${k('false')},` })
    }
    widget.push({ key: 'chrome', html: `  isShowAudioSlider: ${k('false')},` })
  }
  // المكتبة تمرّر فهرسًا يبدأ من صفر
  widget.push({ html: `  onPageChanged: (index) => debugPrint(${s("'page ${index + 1}'")}),` })
  widget.push({ html: ')' })

  after.push({ html: c(comments.navigate) })
  if (state.surah) after.push({ key: 'surah', html: `QuranLibrary().jumpToSurah(${n(state.surah)});` })
  else after.push({ key: 'page', html: `QuranLibrary().jumpToPage(${n(state.page)});` })

  if (state.play) {
    const [surah, ayah] = state.play
    after.push({ key: 'play', html: '' })
    after.push({ key: 'play', html: c(comments.audio) })
    after.push({ key: 'play', html: `${k('final')} ayahId = QuranCtrl.instance.getAyahUQBySurahAndAyah(${n(surah)}, ${n(ayah)});` })
    after.push({ key: 'play', html: `${k('if')} (ayahId != ${k('null')}) {` })
    after.push({ key: 'play', html: `  ${k('await')} QuranLibrary().playAyah(` })
    after.push({ key: 'play', html: '    context: context,' })
    after.push({ key: 'play', html: '    currentAyahUniqueNumber: ayahId,' })
    after.push({ key: 'play', html: `    playSingleAyah: ${k('true')},` })
    after.push({ key: 'play', html: '  );' })
    after.push({ key: 'play', html: '}' })
  }
  return { setup, widget, after }
}

/** الكود كما يظهر في لوحة widget.dart */
export function renderWidgetTab(code: GeneratedCode, changed?: ChangeKey): string {
  const line = (l: CodeLine) => (changed && l.key === changed ? `<span class="flash">${l.html}</span>` : l.html)
  const parts = [code.setup.map(line).join('\n'), code.widget.map(line).join('\n'), code.after.map(line).join('\n')]
  return parts.filter(Boolean).join('\n\n')
}

export function renderMainTab(version: string): string {
  return [
    `${k('import')} ${s("'package:flutter/material.dart'")};`,
    `${k('import')} ${s("'package:quran_library/quran_library.dart'")};`,
    '',
    `Future&lt;${k('void')}&gt; main() ${k('async')} {`,
    '  WidgetsFlutterBinding.ensureInitialized();',
    `  ${k('await')} QuranLibrary.init();`,
    `  runApp(${k('const')} MyApp());`,
    '}',
    '',
    c('pubspec.yaml'),
    c('dependencies:'),
    c(`  quran_library: ^${version}`)
  ].join('\n')
}

/** نص Dart خام من HTML (للنسخ وللتحقق الآلي) */
export const toPlain = (html: string): string =>
  html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
