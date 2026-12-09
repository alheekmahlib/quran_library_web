import { createReadStream, existsSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'astro/config'
import { satteri } from '@astrojs/markdown-satteri'

/**
 * خادم Vite المحلي يرسل ملفات .gz مع Content-Encoding: gzip، فيفكّها المتصفح،
 * ثم تحاول quran_library فكّها مرة ثانية فتتعطل. هنا نرسل ملفات العرض الحي المضغوطة كما هي.
 * (للتطوير المحلي فقط؛ Cloudflare Pages يرسلها كما هي.)
 */
function serveRawGzip(dir) {
  return (req, res, next) => {
    const path = decodeURIComponent((req.url ?? '').split('?')[0])
    if (!path.startsWith('/embed/') || !path.endsWith('.gz')) return next()
    const file = join(dir, path)
    if (!file.startsWith(dir) || !existsSync(file)) return next()
    res.setHeader('Content-Type', 'application/octet-stream')
    createReadStream(file).pipe(res)
  }
}
const rawEmbedGzip = {
  name: 'raw-embed-gzip',
  configureServer: server => { server.middlewares.use(serveRawGzip(server.config.publicDir)) }
  // astro preview يتجاهل إضافات Vite، فمعاينة الموقع المبني بـ npm run preview (scripts/static-server.mjs)
}

export default defineConfig({
  site: 'https://quran-library.vexaltech.dev',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed', wrap: false },
    // «## نص {#id}»: الترجمات تحمل معرّفات العناوين الإنجليزية (scripts/translate.mjs)،
    // فتبقى الروابط وجدول المحتويات ومزامنة الهاتف واحدة في كل اللغات
    processor: satteri({ features: { attributes: true } })
  },
  vite: { plugins: [rawEmbedGzip] }
})
