import { expect, test } from '@playwright/test'
import { embedReady, expectPage, watch } from './helpers.ts'

test.describe('التوثيق الحي', () => {
  test('الهاتف يتبع القراءة ويبقى عند التنقل بين الأقسام', async ({ page }) => {
    const w = await watch(page)
    await page.goto('/en/docs/screens-widgets/')
    await embedReady(page, '#phone')

    // الأمثلة داخل <details> مطوية فتقصر الصفحة؛ القارئ يفتحها
    await page.evaluate(() => {
      document.querySelectorAll('details').forEach(d => (d.open = true))
      document.getElementById('surahdisplayscreen--a-single-surah')!.scrollIntoView()
    })
    await expect(page.locator('#phone-label')).toHaveText('SurahDisplayScreen · 18')
    await expectPage(w, 293)

    // التنقل داخل التوثيق لا يعيد تحميل Flutter
    await page.evaluate(() => ((document.querySelector('#phone iframe') as HTMLIFrameElement & { __mark?: number }).__mark = 1))
    await page.click('.sections a[href$="/tafsir-translation/"]')
    await expect(page).toHaveURL(/\/en\/docs\/tafsir-translation\/$/)
    await expect(page.locator('#phone-label')).toHaveText('ayahWithTafsirInline')
    expect(await page.evaluate(() => (document.querySelector('#phone iframe') as HTMLIFrameElement & { __mark?: number }).__mark)).toBe(1)
    expect(w.errors).toEqual([])
  })

  test('زر «شغّل» يغيّر الهاتف ويوقف المتابعة', async ({ page }) => {
    const w = await watch(page)
    await page.goto('/ar/docs/screens-widgets/')
    await embedReady(page, '#phone')
    // بعض الأمثلة داخل <details> مطوية
    await page.evaluate(() => document.querySelectorAll('details').forEach(d => (d.open = true)))
    const run = page.locator('.run', { hasText: 'surah 1' }).first()
    await run.click()
    await expect(page.locator('#follow')).not.toBeChecked()
    await expect(page.locator('#phone-label')).toHaveText('surah 1')
    await expectPage(w, 1)
    expect(w.errors).toEqual([])
  })

  test('البحث يجد jumpToSurah', async ({ page }) => {
    await page.goto('/ar/docs/')
    await page.keyboard.press('/')
    await page.keyboard.type('jumpToSurah')
    await expect(page.locator('.pagefind-ui__result-link[href*="/ar/docs/navigation/"]').first()).toBeVisible()
  })

  test('على الجوال لا يُحمَّل Flutter حتى يُفتح الهاتف', async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true })
    await page.goto('/en/docs/navigation/')
    await expect(page.locator('#phone iframe')).toHaveCount(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.click('#phone-toggle')
    await expect(page.locator('#phone iframe')).toHaveCount(1)
    await embedReady(page, '#phone')
    await page.close()
  })
})
