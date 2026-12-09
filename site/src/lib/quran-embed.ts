// جسر بين صفحة الموقع وعرض quran_library الحي (تطبيق Flutter داخل iframe).
// البروتوكول v1 موثّق في embed/lib/main.dart وفي docs/site-plan.md (القسم 8).

export type DisplayMode = 'defaultMode' | 'singleScrollable' | 'dualPage' | 'quranWithTafsirSide' | 'ayahWithTafsirInline'

export interface PageEvent { type: 'page'; page: number; surahs: { n: number; ar: string; en: string }[]; juz: number | null; hizb: number | null }
export interface AyahEvent { type: 'ayah'; surah: number; ayah: number; page: number; text: string }
export interface ReadyEvent { type: 'ready'; v?: number; page: number }
type EmbedEvent = PageEvent | AyahEvent | ReadyEvent
type Handler<T> = (event: T) => void

export interface EmbedOptions {
  src: string
  page?: number
  dark?: boolean
  lang?: string
  chrome?: 'full' | 'page'
  mode?: DisplayMode
  tajweed?: boolean
  title?: string
}

export class QuranEmbed {
  readonly frame: HTMLIFrameElement
  ready = false
  private queue: object[] = []
  private listeners: Record<string, Handler<any>[]> = {}
  private initialPage: number

  constructor(host: HTMLElement, options: EmbedOptions) {
    this.initialPage = options.page ?? 1
    const params = new URLSearchParams({
      page: String(this.initialPage),
      dark: options.dark ? '1' : '0',
      lang: options.lang ?? 'ar',
      chrome: options.chrome ?? 'full',
      mode: options.mode ?? 'defaultMode',
      tajweed: options.tajweed ? '1' : '0'
    })
    const frame = (this.frame = document.createElement('iframe'))
    frame.src = `${options.src}?${params}`
    frame.title = options.title ?? 'quran_library'
    frame.allow = 'autoplay; clipboard-write'
    frame.className = 'quran-embed-frame'
    host.append(frame)
    window.addEventListener('message', event => this.receive(event))
  }

  private receive(event: MessageEvent) {
    if (event.source !== this.frame.contentWindow) return
    let data: EmbedEvent
    try { data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data } catch { return }
    if (!data?.type) return
    if (data.type === 'ready') {
      this.ready = true
      for (const message of this.queue.splice(0)) this.post(message)
      // المكتبة قد تفتح على صفحة محفوظة من زيارة سابقة، فنثبّت الصفحة المطلوبة
      this.post({ type: 'setPage', page: this.initialPage })
    }
    for (const handler of this.listeners[data.type] ?? []) handler(data)
  }

  on(type: 'page', handler: Handler<PageEvent>): this
  on(type: 'ayah', handler: Handler<AyahEvent>): this
  on(type: 'ready', handler: Handler<ReadyEvent>): this
  on(type: string, handler: Handler<any>): this {
    ;(this.listeners[type] ??= []).push(handler)
    return this
  }

  private post(message: object) {
    if (!this.ready) { this.queue.push(message); return }
    this.frame.contentWindow?.postMessage(JSON.stringify(message), '*')
  }

  setPage(page: number) { this.post({ type: 'setPage', page: Math.min(604, Math.max(1, Math.trunc(page))) }) }
  jumpToSurah(surah: number) { this.post({ type: 'jumpToSurah', surah }) }
  setDark(value: boolean) { this.post({ type: 'setDark', value }) }
  setMode(mode: DisplayMode) { this.post({ type: 'setMode', mode }) }
  setTajweed(value: boolean) { this.post({ type: 'setTajweed', value }) }
  setChrome(value: 'full' | 'page') { this.post({ type: 'setChrome', value }) }
  setLang(value: string) { this.post({ type: 'setLang', value }) }
  highlight(ranges: string[]) { this.post({ type: 'highlight', ranges }) }
  playAyah(surah: number, ayah: number) { this.post({ type: 'playAyah', surah, ayah }) }
  stopAudio() { this.post({ type: 'stopAudio' }) }
}
