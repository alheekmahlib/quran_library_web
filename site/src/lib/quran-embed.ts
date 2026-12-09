// جسر بين صفحة الموقع وعرض quran_library الحي (تطبيق Flutter داخل iframe).
// البروتوكول v1 موثّق في embed/lib/main.dart وفي docs/site-plan.md (القسم 8).
//
// أثناء التحميل يغطي العرضَ غلافٌ فيه صورة ثابتة للصفحة (إن وُجدت) ومؤشر تحميل،
// ويبدأ تنزيل Flutter بعد اكتمال تحميل الصفحة نفسها، فلا ينافس نصها وخطوطها.
// إن لم يصل `ready` خلال المهلة يتحول الغلاف إلى رسالة خطأ مع زر إعادة المحاولة.

export type DisplayMode = 'defaultMode' | 'singleScrollable' | 'dualPage' | 'quranWithTafsirSide' | 'ayahWithTafsirInline'

export interface PageEvent { type: 'page'; page: number; surahs: { n: number; ar: string; en: string }[]; juz: number | null; hizb: number | null }
export interface AyahEvent { type: 'ayah'; surah: number; ayah: number; page: number; text: string }
export interface ReadyEvent { type: 'ready'; v?: number; page: number }
export interface StatusEvent { type: 'status'; state: 'loading' | 'ready' | 'error' }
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
  /** صورة ثابتة تظهر حتى يجهز العرض */
  poster?: string
  /** نصوص الغلاف */
  text?: { loading: string; error: string; retry: string }
  /** مهلة وصول `ready` بالملّي ثانية */
  timeout?: number
  /** ابدأ التحميل فورًا بدل انتظار اكتمال الصفحة */
  eager?: boolean
}

const DEFAULT_TEXT = { loading: 'Loading the Mushaf…', error: 'The live view did not load.', retry: 'Try again' }

export class QuranEmbed {
  readonly frame: HTMLIFrameElement
  readonly cover: HTMLElement
  ready = false
  private queue: object[] = []
  private listeners: Record<string, Handler<any>[]> = {}
  private initialPage: number
  private url: string
  private timer = 0
  private timeout: number
  private text: Required<EmbedOptions>['text']

  constructor(host: HTMLElement, options: EmbedOptions) {
    this.initialPage = options.page ?? 1
    this.timeout = options.timeout ?? 25000
    this.text = options.text ?? DEFAULT_TEXT
    const params = new URLSearchParams({
      page: String(this.initialPage),
      dark: options.dark ? '1' : '0',
      lang: options.lang ?? 'ar',
      chrome: options.chrome ?? 'full',
      mode: options.mode ?? 'defaultMode',
      tajweed: options.tajweed ? '1' : '0'
    })
    this.url = `${options.src}?${params}`

    host.classList.add('qe-host')
    this.cover = this.buildCover(options.poster, options.dark)
    const frame = (this.frame = document.createElement('iframe'))
    frame.title = options.title ?? 'quran_library'
    frame.allow = 'autoplay; clipboard-write'
    frame.className = 'quran-embed-frame'
    frame.dataset.state = 'loading'
    host.append(frame, this.cover)
    window.addEventListener('message', event => this.receive(event))

    if (options.eager || document.readyState === 'complete') this.start()
    else window.addEventListener('load', () => idle(() => this.start()), { once: true })
  }

  private buildCover(poster: string | undefined, dark: boolean | undefined): HTMLElement {
    const cover = document.createElement('div')
    cover.className = 'qe-cover'
    cover.dataset.state = 'loading'
    if (dark) cover.dataset.dark = ''
    if (poster) {
      const img = document.createElement('img')
      img.src = poster
      img.alt = ''
      img.decoding = 'async'
      img.onerror = () => img.remove()
      cover.append(img)
    }
    const status = document.createElement('div')
    status.className = 'qe-status'
    status.setAttribute('role', 'status')
    cover.append(status)
    this.renderStatus(status, 'loading')
    return cover
  }

  private renderStatus(status: HTMLElement, state: 'loading' | 'error') {
    status.replaceChildren()
    if (state === 'loading') {
      const spin = document.createElement('span')
      spin.className = 'qe-spin'
      status.append(spin, this.text.loading)
    } else {
      const p = document.createElement('p')
      p.textContent = this.text.error
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.textContent = this.text.retry
      btn.addEventListener('click', () => this.retry())
      status.append(p, btn)
    }
  }

  private setState(state: 'loading' | 'ready' | 'error') {
    this.cover.dataset.state = state
    this.frame.dataset.state = state
    if (state !== 'ready') this.renderStatus(this.cover.querySelector('.qe-status')!, state)
    for (const handler of this.listeners.status ?? []) handler({ type: 'status', state })
  }

  private start() {
    if (this.frame.src) return
    this.frame.src = this.url
    this.armTimer()
  }

  private armTimer() {
    clearTimeout(this.timer)
    this.timer = window.setTimeout(() => { if (!this.ready) this.setState('error') }, this.timeout)
  }

  /** يعيد تحميل العرض الحي (زر «أعد المحاولة») */
  retry() {
    this.ready = false
    this.setState('loading')
    this.frame.src = 'about:blank'
    requestAnimationFrame(() => { this.frame.src = this.url })
    this.armTimer()
  }

  private receive(event: MessageEvent) {
    if (event.source !== this.frame.contentWindow) return
    let data: EmbedEvent
    try { data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data } catch { return }
    if (!data?.type) return
    if (data.type === 'ready') {
      this.ready = true
      clearTimeout(this.timer)
      for (const message of this.queue.splice(0)) this.post(message)
      // المكتبة قد تفتح على صفحة محفوظة من زيارة سابقة، فنثبّت الصفحة المطلوبة
      this.post({ type: 'setPage', page: this.initialPage })
      // `ready` يُرسل بعد أول إطار؛ مهلة قصيرة حتى تستقر الصفحة قبل إزالة الغلاف
      setTimeout(() => this.setState('ready'), 250)
    }
    for (const handler of this.listeners[data.type] ?? []) handler(data)
  }

  on(type: 'page', handler: Handler<PageEvent>): this
  on(type: 'ayah', handler: Handler<AyahEvent>): this
  on(type: 'ready', handler: Handler<ReadyEvent>): this
  on(type: 'status', handler: Handler<StatusEvent>): this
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

const idle = (fn: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 600 }) : setTimeout(fn, 1)

/** مسار الصورة الثابتة لعرض بعينه (يولّدها scripts/capture-posters.mjs) */
export const posterPath = (embedPath: string, name: string) => `${embedPath}posters/${name}.jpg`
