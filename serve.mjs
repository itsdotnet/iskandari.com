// A look at the finished site on this computer: node serve.mjs [folder] [port]
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize, resolve } from 'node:path'

const root = resolve(process.argv[2] ?? 'docs')
const port = Number(process.argv[3] ?? 4700)
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json' }

createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname))
  if (/[\\/]$/.test(path)) path += 'index.html'
  const file = join(root, path)
  const send = (code, body, type) => { res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' }); res.end(body) }
  try {
    if (!file.startsWith(root)) throw new Error('outside')
    send(200, await readFile(file), types[extname(file)] ?? 'application/octet-stream')
  } catch {
    send(404, await readFile(join(root, '404.html')).catch(() => 'Not found'), types['.html'])
  }
}).listen(port, 'localhost', () => console.log(`http://localhost:${port}/`))
