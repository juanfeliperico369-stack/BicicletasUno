/* un servidor de dist/web, como GitHub Pages, para las pruebas que necesitan la página de verdad (service worker, módulos del mapa 3D) */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'web');
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.css': 'text/css', '.woff2': 'font/woff2' };
export const servir = () => new Promise(listo => {
  const s = http.createServer((q, r) => {
    let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.normalize(path.join(DIR, p)); if (!f.startsWith(DIR)) { r.writeHead(403); return r.end(); }
    fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
  }); s.listen(0, '127.0.0.1', () => listo({ url: `http://127.0.0.1:${s.address().port}/`, cerrar: () => { s.closeAllConnections?.(); s.close(); } }));
});
