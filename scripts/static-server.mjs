// خادم ملفات ثابتة يحاكي Cloudflare Pages فيما يهم الموقع:
// index.html للمجلدات، وتحويل /ar ← /ar/، وملفات ‎.gz تُرسل كما هي (quran_library تفكّها بنفسها؛
// خادما Vite وastro preview يرسلانها مع Content-Encoding فيفكّها المتصفح وتتعطل المكتبة).
//
//   node scripts/static-server.mjs site/dist 4323     ← لمعاينة الموقع المبني واختباراته
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml', '.pf_meta': 'application/octet-stream'
}

export function createStaticServer(dir) {
  const root = resolve(dir)
  return createServer((req, res) => {
    const url = new URL(req.url, 'http://x')
    let path = normalize(decodeURIComponent(url.pathname))
    let file = join(root, path)
    if (!file.startsWith(root)) { res.writeHead(403).end(); return }
    if (existsSync(file) && statSync(file).isDirectory()) {
      if (!path.endsWith('/')) { res.writeHead(301, { Location: `${path}/${url.search}` }).end(); return }
      file = join(file, 'index.html')
    }
    if (!existsSync(file) || !statSync(file).isFile()) {
      const notFound = join(root, '404.html')
      res.writeHead(404, { 'Content-Type': TYPES['.html'] })
      if (existsSync(notFound)) createReadStream(notFound).pipe(res)
      else res.end('Not found')
      return
    }
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' })
    createReadStream(file).pipe(res)
  })
}

// تشغيل مباشر
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [dir = 'site/dist', port = '4323'] = process.argv.slice(2)
  createStaticServer(dir).listen(Number(port), '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/ ← ${resolve(dir)}`))
}
