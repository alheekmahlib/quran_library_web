import { expect, test } from '@playwright/test'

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
const SECTIONS = ['', 'getting-started/', 'usage-example/', 'utils/', 'word-audio-word-by-word/', 'fonts-download/', 'tafsir/', 'audio-playback/', 'ai-recitation-checking/', 'license/', 'sources/']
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
        // الترجمة معروضة فعلًا، لا الأصل الإنجليزي
        expect(html, `${l.code}/docs/${section}`).toContain(`class="prose" lang="${l.tag}"`)
      }
    }
  })

  test('قائمة اللغات تنقل إلى القسم نفسه بالإعداد نفسه', async ({ page }) => {
    await page.goto('/bn/docs/utils/#searching-for-any-ayah')
    await page.locator('details.langs summary').click()
    await page.getByRole('link', { name: 'Türkçe' }).click()
    await expect(page).toHaveURL(/\/tr\/docs\/utils\/#searching-for-any-ayah$/)
    await expect(page.locator('#searching-for-any-ayah')).toHaveText('Herhangi bir ayeti arama')
    await expect(page.locator('.notice')).toContainText('otomatik')

    await page.goto('/ar/?dark=1&page=77')
    await page.locator('details.langs summary').click()
    await page.getByRole('link', { name: 'کوردی' }).click()
    await expect(page).toHaveURL(/\/ku\/\?dark=1&page=77$/)
  })

  test('البحث بالعربية يجد قسم التسميع', async ({ page }) => {
    await page.goto('/ar/docs/')
    await page.keyboard.press('/')
    await page.keyboard.type('التسميع')
    await expect(page.locator('.pagefind-ui__result-link').first()).toHaveAttribute('href', /\/ar\/docs\/ai-recitation-checking\//)
  })
})
