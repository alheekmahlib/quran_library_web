import { expect, test, type Page } from '@playwright/test'

// شرط المرحلة 3: أول محتوى مرئي خلال ثانيتين على 4G.
// شبكة 4G كما في أدوات مطوري Chrome ("Fast 4G")، وبلا ذاكرة مؤقتة (سياق جديد لكل اختبار).
const FOUR_G = { offline: false, latency: 150, downloadThroughput: (9 * 1024 * 1024) / 8, uploadThroughput: (1.5 * 1024 * 1024) / 8 }

async function measure(page: Page, path: string, coverHost: string) {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.emulateNetworkConditions', FOUR_G)
  await page.addInitScript(() => {
    const w = window as unknown as { __lcp: number }
    w.__lcp = 0
    new PerformanceObserver(list => { for (const e of list.getEntries()) w.__lcp = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true })
  })
  await page.goto(path)
  await page.locator(`${coverHost} .qe-cover img`).evaluate((img: HTMLImageElement) => img.complete || new Promise(r => (img.onload = r)))
  await page.waitForTimeout(500)
  return page.evaluate(() => {
    const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? -1
    const poster = performance.getEntriesByType('resource').find(r => r.name.includes('/posters/')) as PerformanceResourceTiming | undefined
    return { fcp: Math.round(fcp), lcp: Math.round((window as unknown as { __lcp: number }).__lcp), poster: Math.round(poster?.responseEnd ?? -1) }
  })
}

test.describe('الأداء على 4G', () => {
  test('المختبر: أول محتوى مرئي خلال ثانيتين', async ({ page }, info) => {
    const m = await measure(page, '/ar/', '#screen')
    info.annotations.push({ type: 'metrics', description: JSON.stringify(m) })
    console.log('المختبر', m)
    expect(m.fcp).toBeGreaterThan(0)
    expect(m.fcp).toBeLessThan(2000)
    expect(m.poster).toBeLessThan(2500)
  })

  test('التوثيق: أول محتوى مرئي خلال ثانيتين', async ({ page }, info) => {
    const m = await measure(page, '/ar/docs/', '#phone')
    info.annotations.push({ type: 'metrics', description: JSON.stringify(m) })
    console.log('التوثيق', m)
    expect(m.fcp).toBeGreaterThan(0)
    expect(m.fcp).toBeLessThan(2000)
  })
})
