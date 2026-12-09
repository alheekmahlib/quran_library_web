import { expect, test } from '@playwright/test'
import { existsSync, readFileSync } from 'node:fs'

const LANGS = [
  { code: 'ar', tag: 'ar', dir: 'rtl' },
  { code: 'en', tag: 'en', dir: 'ltr' },
  { code: 'bn', tag: 'bn', dir: 'ltr' },
  { code: 'id', tag: 'id', dir: 'ltr' },
  { code: 'ur', tag: 'ur', dir: 'rtl' },
  { code: 'tr', tag: 'tr', dir: 'ltr' },
  { code: 'ku', tag: 'ckb', dir: 'rtl' },
  { code: 'ms', tag: 'ms', dir: 'ltr' },
  { code: 'es', tag: 'es', dir: 'ltr' }
]
// الأقسام من README المنشور؛ الترجمة الآلية تُضاف بعد النشر، فيُختبر ما تُرجم منها فقط
const META = JSON.parse(readFileSync(new URL('../src/generated/docs-meta.json', import.meta.url), 'utf8')) as { sections: { slug: string }[] }
const SECTIONS = ['', ...META.sections.map(s => `${s.slug}/`)]
const docFile = (lang: string, section: string) => new URL(`../src/content/docs/${lang}/${section.replace(/\/$/, '') || 'overview'}.md`, import.meta.url)
const hashOf = (file: URL) => existsSync(file) ? readFileSync(file, 'utf8').match(/^sourceHash: "?([^"\n]+)"?$/m)?.[1] : undefined
/** ترجمة حديثة: موجودة وبصمة أصلها تطابق الإنجليزية (الأقدم يعود إلى الإنجليزية) */
const translated = (lang: string, section: string) => {
  const h = hashOf(docFile(lang, section))
  return h !== undefined && h === hashOf(docFile('en', section))
}
const headingIds = (html: string) => [...html.matchAll(/<h[2-4] id="([^"]+)"/g)].map(m => m[1])

test.describe('اللغات', () => {
  test('كل لغة: المختبر والتوثيق وسجل التغييرات بوسم اللغة واتجاهها', async ({ request }) => {
    for (const l of LANGS) {
      for (const path of ['', 'docs/', 'changelog/']) {
        const res = await request.get(`/${l.code}/${path}`)
        expect(res.status(), `/${l.code}/${path}`).toBe(200)
        expect(await res.text()).toContain(`<html lang="${l.tag}" dir="${l.dir}"`)
      }
    }
  })

  test('العناوين المترجمة تحمل معرّفات الإنجليزية نفسها', async ({ request }) => {
    for (const section of SECTIONS) {
      const en = headingIds(await (await request.get(`/en/docs/${section}`)).text())
      for (const l of LANGS.filter(l => l.code !== 'en')) {
        const html = await (await request.get(`/${l.code}/docs/${section}`)).text()
        expect(headingIds(html), `${l.code}/docs/${section}`).toEqual(en)
        // الترجمة معروضة فعلًا إن وُجدت، وإلا فالأصل الإنجليزي مع تنبيه
        if (translated(l.code, section)) expect(html, `${l.code}/docs/${section}`).toContain(`class="prose" lang="${l.tag}"`)
        else expect(html, `${l.code}/docs/${section}`).toContain('class="notice"')
      }
    }
  })

  test('قائمة اللغات تنقل إلى القسم نفسه بالإعداد نفسه', async ({ page }) => {
    await page.goto('/bn/docs/screens-widgets/#callbacks')
    await page.locator('details.langs summary').click()
    await page.getByRole('link', { name: 'Türkçe' }).click()
    await expect(page).toHaveURL(/\/tr\/docs\/screens-widgets\/#callbacks$/)
    await expect(page.locator('#callbacks')).toBeVisible()
    if (translated('tr', 'screens-widgets/')) await expect(page.locator('.notice')).toContainText('otomatik')

    await page.goto('/ar/?dark=1&page=77')
    await page.locator('details.langs summary').click()
    await page.getByRole('link', { name: 'کوردی' }).click()
    await expect(page).toHaveURL(/\/ku\/\?dark=1&page=77$/)
  })

  test('البحث في التوثيق العربي يجد قسم التسميع', async ({ page }) => {
    await page.goto('/ar/docs/')
    await page.keyboard.press('/')
    await page.keyboard.type(translated('ar', 'ai-recitation-checking-tasmee/') ? 'التسميع' : 'Tasmee')
    await expect(page.locator('.pagefind-ui__result-link[href*="/ar/docs/ai-recitation-checking-tasmee/"]').first()).toBeVisible()
  })
})
