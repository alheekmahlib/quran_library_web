import { expect, test } from '@playwright/test'
import { embedReady, expectPage, watch } from './helpers.ts'

test.describe('المختبر', () => {
  test('غلاف التحميل يظهر بالصورة الثابتة ثم يختفي حين يجهز العرض', async ({ page }) => {
    const w = await watch(page)
    await page.goto('/ar/')
    const cover = page.locator('#screen .qe-cover')
    await expect(cover).toHaveAttribute('data-state', 'loading')
    await expect(cover.locator('img')).toHaveAttribute('src', /posters\/playground-p50\.jpg$/)
    await embedReady(page, '#screen')
    await expectPage(w, 50)
    await expect(page.locator('#stPage')).toHaveText('صفحة ٥٠')
    expect(w.errors).toEqual([])
  })

  test('كل خيار يغيّر العرض والكود دون أخطاء', async ({ page }) => {
    const w = await watch(page)
    await page.goto('/ar/')
    await embedReady(page, '#screen')
    const code = page.locator('#code')

    await page.click('[data-dark="1"]')
    await expect(code).toContainText('isDark: true')

    await page.click('[data-device="desktop"]')
    await page.click('[data-mode="dualPage"]')
    await expect(code).toContainText('QuranDisplayMode.dualPage')

    await page.locator('#tajweed').check({ force: true })
    await expect(code).toContainText('isTajweedEnabled.value = true')

    await page.locator('#chrome').uncheck({ force: true })
    await expect(code).toContainText('useDefaultAppBar: false')

    await page.click('[data-liblang="en"]')
    await expect(code).toContainText("appLanguageCode: 'en'")

    await page.click('[data-mode="defaultMode"]')
    await page.click('[data-device="phone"]')
    await page.fill('#page', '100')
    await page.click('#goPage')
    await expectPage(w, 100)
    await expect(code).toContainText('jumpToPage(100)')

    await page.selectOption('#surah', '36')
    await expectPage(w, 440)
    await expect(code).toContainText('jumpToSurah(36)')

    await page.click('[data-hl="2:255-2:257"]')
    await expectPage(w, 42)
    await expect(code).toContainText("highlightedRangesText: ['2:255-2:257']")
    await expect(code).toContainText('QuranPagesScreen(')

    await page.fill('#ayahRef', '2:255')
    await page.click('#play')
    await expect(code).toContainText('getAyahUQBySurahAndAyah(2, 255)')
    // كانت هذه الخطوة تجمّد الصفحة مع playSingleAyah: false؛ نتأكد أن الصفحة ما زالت تستجيب
    await expect.poll(() => page.evaluate(() => 1 + 1), { timeout: 10_000 }).toBe(2)
    await page.click('#stop')

    // الإعداد كله محفوظ في الرابط
    await expect(page).toHaveURL(/dark=1/)
    await expect(page).toHaveURL(/hl=2%3A255-2%3A257/)
    expect(w.errors).toEqual([])
  })

  test('رابط الإعداد يعيد فتح الإعداد نفسه', async ({ page }) => {
    const w = await watch(page)
    await page.goto('/en/?dark=1&mode=singleScrollable&page=77')
    await embedReady(page, '#screen')
    await expect(page.locator('[data-dark="1"]')).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('[data-mode="singleScrollable"]')).toHaveAttribute('aria-pressed', 'true')
    // لا صورة ثابتة لإعداد غير افتراضي
    await expect(page.locator('#screen .qe-cover img')).toHaveCount(0)
    await expectPage(w, 77)
    expect(w.errors).toEqual([])
  })

  test('رسالة خطأ وزر إعادة المحاولة إن لم يُحمَّل العرض', async ({ page }) => {
    await page.clock.install()
    await page.route('**/main.dart.js', route => route.abort())
    await page.goto('/ar/')
    await page.clock.runFor(30_000)
    const cover = page.locator('#screen .qe-cover')
    await expect(cover).toHaveAttribute('data-state', 'error')
    const retry = cover.getByRole('button', { name: 'أعد المحاولة' })
    await expect(retry).toBeVisible()
    await retry.click()
    await expect(cover).toHaveAttribute('data-state', 'loading')
  })
})
