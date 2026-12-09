// يلتقط صورًا ثابتة للعرض الحي تظهر للزائر فورًا حتى يجهز Flutter.
// يُشغَّل بعد بناء العرض الحي (scripts/build-embed.sh يستدعيه)، ويحتاج Chromium من Playwright:
//   npx --prefix site playwright install chromium
// الناتج: site/public/embed/v<الإصدار>/posters/<الاسم>.jpg
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createStaticServer } from './static-server.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'site', 'public')
const { chromium } = createRequire(join(root, 'site', 'package.json'))('@playwright/test')
const version = readFileSync(join(root, 'embed', 'pubspec.yaml'), 'utf8').match(/^\s+quran_library:\s*\^?([\w.+-]+)/m)[1]
const embedPath = `/embed/v${version}/`
const outDir = join(publicDir, embedPath, 'posters')

// المقاسات = شاشة الهاتف في كل صفحة (انظر DEVICE_SIZES في playground.ts و.phone في DocsPhone.astro)
const POSTERS = [
  { name: 'playground-p50', width: 370, height: 780, query: 'page=50' },
  { name: 'docs-p1', width: 300, height: 630, query: 'page=1' }
]

const server = createStaticServer(publicDir)
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const origin = `http://127.0.0.1:${server.address().port}`

if (!existsSync(join(publicDir, embedPath, 'index.html'))) {
  console.error(`لا يوجد عرض حي مبني في ${embedPath}؛ شغّل scripts/build-embed.sh أولًا`)
  process.exit(1)
}
mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch()
try {
  for (const poster of POSTERS) {
    const page = await browser.newPage({ viewport: { width: poster.width, height: poster.height }, deviceScaleFactor: 1.5, colorScheme: 'light' })
    // العرض الحي يرسل أحداثه إلى window.parent، وهي النافذة نفسها حين يُفتح مباشرة.
    // بعد `ready` نطلب الصفحة كما يفعل الموقع، فيرسل العرض حدث الصفحة حين تظهر.
    await page.addInitScript(() => {
      const wait = type => new Promise(resolve => addEventListener('message', e => {
        try { if (JSON.parse(e.data).type === type) resolve(true) } catch {}
      }))
      window.__ready = wait('ready')
      window.__pageShown = wait('page')
    })
    const pageNumber = Number(new URLSearchParams(poster.query).get('page'))
    await page.goto(`${origin}${embedPath}?${poster.query}&dark=0&lang=ar&chrome=full&mode=defaultMode&tajweed=0`)
    const ready = await page.evaluate(ms => Promise.race([window.__ready, new Promise(r => setTimeout(() => r(false), ms))]), 45000)
    if (!ready) throw new Error(`لم يجهز العرض الحي لالتقاط ${poster.name}`)
    await page.evaluate(n => postMessage(JSON.stringify({ type: 'setPage', page: n }), '*'), pageNumber)
    const shown = await page.evaluate(ms => Promise.race([window.__pageShown, new Promise(r => setTimeout(() => r(false), ms))]), 15000)
    if (!shown) throw new Error(`لم تظهر الصفحة ${pageNumber} لالتقاط ${poster.name}`)
    // يُرسل حدث الصفحة قبل أن تكتمل خطوطها؛ ننتظر قليلًا حتى ترتسم
    await page.waitForTimeout(2500)
    await page.screenshot({ path: join(outDir, `${poster.name}.jpg`), type: 'jpeg', quality: 60 })
    console.log(`✓ ${poster.name}.jpg (${Math.round(statSync(join(outDir, `${poster.name}.jpg`)).size / 1024)}KB)`)
    await page.close()
  }
} finally {
  await browser.close()
  server.close()
}
