import { expect, type Page } from '@playwright/test'

/**
 * أخطاء معروفة في quran_library 5.0.1 لا يملك الموقع إصلاحها (docs/site-plan.md، القسم 11):
 * عند الانتقال من QuranLibraryScreen إلى QuranPagesScreen تُطلب عقدة تركيز مشتركة ما زالت
 * مرتبطة بالشاشة المحذوفة، فيُرمى Null check مرة واحدة.
 */
const KNOWN_LIBRARY_ERRORS = [
  /^Null check operator used on a null value/,
  /^Another exception was thrown: Instance of 'minified:/,
  /^\s+at /
]

export interface Watch {
  errors: string[]
  pages: number[]
}

/** يجمع أخطاء وحدة التحكم (من الصفحة والعرض الحي) وأحداث الصفحة القادمة من المكتبة */
export async function watch(page: Page): Promise<Watch> {
  const result: Watch = { errors: [], pages: [] }
  page.on('console', msg => {
    if (msg.type() !== 'error') return
    const text = msg.text()
    if (!KNOWN_LIBRARY_ERRORS.some(re => re.test(text))) result.errors.push(text)
  })
  page.on('pageerror', err => {
    if (!KNOWN_LIBRARY_ERRORS.some(re => re.test(err.message))) result.errors.push(`pageerror: ${err.message}`)
  })
  await page.exposeFunction('__qePage', (n: number) => result.pages.push(n))
  await page.addInitScript(() => {
    addEventListener('message', e => {
      try {
        const data = JSON.parse(e.data)
        if (data.type === 'page') (window as unknown as { __qePage: (n: number) => void }).__qePage(data.page)
      } catch {}
    })
  })
  return result
}

/** ينتظر حتى يجهز العرض الحي ويُزال غلاف التحميل */
export async function embedReady(page: Page, host = '.qe-host') {
  await expect(page.locator(`${host} .qe-cover`)).toHaveAttribute('data-state', 'ready', { timeout: 60_000 })
}

/** ينتظر وصول حدث صفحة بعينها من المكتبة */
export async function expectPage(w: Watch, n: number) {
  await expect.poll(() => w.pages.includes(n), { message: `حدث الصفحة ${n}` }).toBe(true)
}
