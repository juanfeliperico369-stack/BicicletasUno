#!/usr/bin/env node
/* Construye Juega EnCicla:
   dist/juega-encicla.html  -> un solo archivo, offline (también es el www de Capacitor)
   dist/web/                -> PWA para GitHub Pages (index.html, manifest, sw.js, íconos, OG)
   Al final pone el mapa 3D en dist/web (tools/build-3d.mjs); con --sin-3d, no.
   Uso: node tools/build.js   (luego node tools/assets.js para íconos e imagen OG) */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'src'), DIST = path.join(ROOT, 'dist'), WEB = path.join(DIST, 'web');
const URL = 'https://juanfeliperico369-stack.github.io/BicicletasUno/';
const rd = f => fs.readFileSync(path.join(SRC, f), 'utf8');
const jsFiles = fs.readdirSync(path.join(SRC, 'js')).filter(f => f.endsWith('.js')).sort();
const mvJs = path.join(ROOT, 'motor-valle', 'js', 'valle.js');
let js = jsFiles.map(f => `/* ---- ${f} ---- */\n` + rd('js/' + f)).join('\n') + (fs.existsSync(mvJs) ? `\n/* ---- motor-valle/js/valle.js ---- */\n` + fs.readFileSync(mvJs, 'utf8') : '');
// mapa real del Valle de Aburrá (motor-valle/geo/build.py): casillas y relieve comprimidos (deflate) + líneas en JSON
const VALLE = `const VALLE_META = ${rd('data/valle.json')};\nconst VALLE_BIN = '${fs.readFileSync(path.join(SRC, 'data', 'valle.bin')).toString('base64')}';\nconst VIAS_BIN = '${fs.existsSync(path.join(SRC, 'data', 'vias.bin')) ? fs.readFileSync(path.join(SRC, 'data', 'vias.bin')).toString('base64') : ''}';\nconst SITIOS_META = ${fs.existsSync(path.join(SRC, 'data', 'sitios.json')) ? rd('data/sitios.json') : 'null'};\nconst SITIOS_BIN = '${fs.existsSync(path.join(SRC, 'data', 'sitios.bin')) ? fs.readFileSync(path.join(SRC, 'data', 'sitios.bin')).toString('base64') : ''}';\n`;
// guion del juego (contenido/guion/*.json): historia "Un día del valle", frases de la ciudad, tutor, fiestas y Metro
const GDIR = path.join(ROOT, 'contenido', 'guion');
const GUION = fs.existsSync(GDIR) ? Object.fromEntries(fs.readdirSync(GDIR).filter(f => f.endsWith('.json')).sort().map(f => [f.slice(0, -5), JSON.parse(fs.readFileSync(path.join(GDIR, f), 'utf8'))])) : {};
// los idiomas (contenido/idiomas/*.txt): una fila por texto, columnas separadas por |
const IDIR = path.join(ROOT, 'contenido', 'idiomas');
const IDIOMAS = fs.existsSync(IDIR) ? Object.fromEntries(fs.readdirSync(IDIR).filter(f => f.endsWith('.txt')).sort().map(f => { const t = fs.readFileSync(path.join(IDIR, f), 'utf8').trim(), n = t.split('\n')[0].split('|').length; t.split('\n').forEach((l, i) => { if (l.split('|').length !== n) throw new Error(`${f}:${i + 1} tiene ${l.split('|').length} columnas y debe tener ${n}`); }); return [f.slice(0, -4), t]; })) : {};
// Las capas opcionales se incrustan y el juego conserva su funcionamiento sin ellas.
const CAPAS = require('./capas').obtener();
// lo que va en alto (motor-valle/geo/alturas.py): tramos del metro en viaducto y puentes de las vías
const ALT = fs.existsSync(path.join(SRC, 'data', 'alturas.json')) ? rd('data/alturas.json') : 'null';
// Metroplús como en El Metro (motor-valle/geo/metroplus_elmetro.py): corredores de OSM de las Líneas 1 y 2 y andenes reales
const MPR = fs.existsSync(path.join(SRC, 'data', 'metroplus.json')) ? rd('data/metroplus.json') : 'null';
// la red completa de El Metro (tools/red_metro.js): alimentadores, líneas futuras, escaleras de la Comuna 13 y datos de las estaciones
const REDM = fs.existsSync(path.join(SRC, 'data', 'red_metro.json')) ? rd('data/red_metro.json') : 'null';
// 3.9 · las huellas reales saneadas del Motor del Valle 1.3.1 en su versión ligera (motor-valle/geo/huellas.py → src/data/edificios-ligero.bin):
// un rectángulo por huella, el más grande que cabe adentro en las de polígono, sin el zócalo (el piso 3D es plano), con la marca y el
// bioma. Reemplazan los lotes inventados del modo libre con la bandera del cenital (src/js/99z-huellas.js). Se meten tal cual (ya
// vienen comprimidos); si no están o no son de este edificios.bin, el juego sigue con los lotes de siempre (nunca con huellas viejas).
const EDIF = (() => {
  const d = path.join(SRC, 'data'), fb = path.join(d, 'edificios-ligero.bin'), fj = path.join(d, 'edificios-ligero.json'), nada = "const EDIF_META = null, EDIF_BIN = '';\n";
  if (!fs.existsSync(fb) || !fs.existsSync(fj)) { console.warn('⚠ sin src/data/edificios-ligero.bin: el modo libre sigue con los lotes (python3 motor-valle/geo/huellas.py --ligero src/data)'); return nada; }
  const M = JSON.parse(fs.readFileSync(fj, 'utf8')), comp = fs.readFileSync(fb), raw = zlib.inflateRawSync(comp), full = path.join(d, 'edificios.bin');
  if (raw.length !== M.raw || M.len.length !== 7 || M.len.reduce((a, b) => a + b, 0) !== raw.length) throw new Error('edificios-ligero.bin no coincide con edificios-ligero.json');
  if (fs.existsSync(full) && M.de && M.de['edificios.bin'] !== crypto.createHash('sha1').update(fs.readFileSync(full)).digest('hex').slice(0, 16)) throw new Error('edificios-ligero.bin es de otro edificios.bin: corre python3 motor-valle/geo/huellas.py --ligero src/data');
  const meta = { v: M.v, ligero: true, motor: M.motor, R: M.R, nx: M.nx, ny: M.ny, n: M.n, Q: M.Q, kinds: M.kinds, biomas: M.biomas, len: M.len, raw: M.raw, src: M.src };
  return `const EDIF_META = ${JSON.stringify(meta)};\nconst EDIF_BIN = '${comp.toString('base64')}';\n`;
})();
js = VALLE + EDIF + `const GUION = ${JSON.stringify(GUION)};\nconst IDIOMAS = ${JSON.stringify(IDIOMAS)};\nconst CAPAS_EMBEBIDAS = ${JSON.stringify(CAPAS.data)};\nconst ALTURAS = ${ALT};\nconst MP_REAL = ${MPR};\nconst RED_M = ${REDM};\n` + js;
const version = (js.match(/version: '([^']+)'/) || [])[1] || '0.0.0';
const b64 = f => fs.readFileSync(path.join(SRC, 'assets', f)).toString('base64');
/* las letras (tools/letras.py) y los íconos propios (tools/iconos.py). Los íconos van dentro de cada familia, solo en sus códigos
   (unicode-range): así salen en cualquier texto, de la pantalla o del lienzo, sin tocarlo */
const cara = (fam, f, peso, extra = '') => `@font-face{font-family:"${fam}";font-weight:${peso};font-display:swap;src:url(data:font/woff2;base64,${b64(f + '.woff2')}) format("woff2")${extra}}`;
const ICONOS = fs.readFileSync(path.join(SRC, 'assets', 'iconos.txt'), 'utf8').trim();
const fonts = cara('Titulos', 'titulos', '100 900') + cara('Rotulo', 'rotulo', '100 900') + cara('Cuerpo', 'cuerpo', '100 900') + cara('Libreta', 'libreta', '400 700') + ['Titulos', 'Cuerpo'].map(f => cara(f, 'iconos', '100 900', ';unicode-range:' + ICONOS)).join('');
const css = rd('style.css');
const tpl = rd('index.html');
const svgIcon = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges"><rect width="32" height="32" fill="#0a2342"/><circle cx="16" cy="16" r="13" fill="#9bd341"/><g fill="none" stroke="#fff" stroke-width="2"><circle cx="10" cy="19" r="4"/><circle cx="22" cy="19" r="4"/></g><path d="M10 19 15 13 22 19M15 13h5M15 19 20 13M13 12h4" stroke="#0a2342" stroke-width="1.6" fill="none"/></svg>`);
const page = (head, standalone) => tpl.replace('<!--HEAD-->', head).replace('/*FONTS*/', fonts).replace('/*CSS*/', css)
  .replace('/*JS*/', () => js.replace('/*STANDALONE*/false', standalone ? 'true' : 'false'));

fs.mkdirSync(path.join(WEB, 'icons'), { recursive: true });
// 1) archivo único offline
const single = page(`<link rel="icon" href="${svgIcon}">`, true);
fs.writeFileSync(path.join(DIST, 'juega-encicla.html'), single);
// 2) PWA
const head = [
  '<link rel="manifest" href="manifest.webmanifest">',
  '<link rel="icon" type="image/png" sizes="32x32" href="icons/favicon-32.png">',
  `<link rel="icon" type="image/svg+xml" href="${svgIcon}">`,
  '<link rel="apple-touch-icon" href="apple-touch-icon.png">',
  '<meta property="og:type" content="website">', '<meta property="og:locale" content="es_CO">',
  '<meta property="og:title" content="Juega EnCicla">',
  '<meta property="og:description" content="El videojuego arcade del sistema de bicicletas públicas del Valle de Aburrá. 12 oficios, modo libre y multijugador, sin internet.">',
  `<meta property="og:url" content="${URL}">`, `<meta property="og:image" content="${URL}compartir.png">`,
  '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', '<meta property="og:image:alt" content="Portada de Juega EnCicla">',
  '<meta name="twitter:card" content="summary_large_image">', `<link rel="canonical" href="${URL}">`
].join('\n');
const web = page(head, false);
fs.writeFileSync(path.join(WEB, 'index.html'), web);
const hash = crypto.createHash('sha1').update(web).digest('hex').slice(0, 8);
fs.writeFileSync(path.join(WEB, 'manifest.webmanifest'), JSON.stringify({
  name: 'Juega EnCicla', short_name: 'EnCicla', description: 'Videojuego arcade del sistema de bicicletas públicas EnCicla (Valle de Aburrá). Funciona sin internet.',
  lang: 'es-CO', id: './', start_url: './', scope: './', display: 'standalone', orientation: 'any', background_color: '#0a2342', theme_color: '#0a2342', categories: ['games', 'education'],
  shortcuts: [{ name: 'La rodada', short_name: 'La rodada', description: 'Tu ciclista recorre el valle sobre la barra de tareas', url: './?barra=1', icons: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }] }],
  icons: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }, { src: 'icons/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' }]
}, null, 1));
const CACHE = `juega-encicla-v${version}-${hash}`;
fs.writeFileSync(path.join(WEB, 'sw.js'), `/* Service worker de Juega EnCicla: guarda el juego para jugar sin internet */
const CACHE = '${CACHE}';
/* el mapa 3D (tools/build-3d.mjs): se guarda cuando el jugador lo escoge; sus sectores, donde juega */
const V3D = null;
const FILES = ['./', './index.html', './manifest.webmanifest', './apple-touch-icon.png', './compartir.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-192.png', './icons/icon-maskable-512.png', './icons/favicon-32.png'];
self.addEventListener('install', e => { /* el juego es lo que no puede faltar; un ícono que no llegue no impide jugar sin internet */
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.slice(0, 2)).then(() => Promise.all(FILES.slice(2).map(f => c.add(f).catch(() => null))))).then(() => self.skipWaiting())); });
const vieja = k => (k.startsWith('juega-encicla-') && k !== CACHE) || k.startsWith('encicla-3d-') || (V3D && k.startsWith('valle3d-') && k !== V3D.capa && k !== V3D.datos);
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(vieja).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const cajon = u => !V3D ? CACHE : /\\/e3d\\/|\\/motor\\/.*\\.js$/.test(u) ? V3D.capa : /\\/motor\\//.test(u) ? V3D.datos : CACHE;
self.addEventListener('message', e => {
  if (!V3D || !e.data || e.data.guardar !== 'valle3d') return;
  e.waitUntil(Promise.all(V3D.casco.map(u => caches.open(cajon(u.slice(1))).then(c => c.match(u).then(ya => ya || c.add(u))).catch(() => null))));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const p = new URL(r.url).pathname, base = new URL('./', location).pathname;
  if (p.startsWith(base + 'metro/') || p.startsWith(base + '3d/')) return;   // El Metro (/metro/) tiene su propio service worker; /3d/ solo trae para acá
  // el juego (./ o index.html) sale de la caché; las demás páginas (pagina.html, privacidad.html) van a la red primero
  if (r.mode === 'navigate' && (p === base || p === base + 'index.html')) { e.respondWith(caches.match('./index.html').then(c => c || fetch(r)).catch(() => caches.match('./index.html'))); return; }
  if (r.mode === 'navigate' || /\\.apk$/.test(p)) { e.respondWith(fetch(r).catch(() => caches.match(r, { ignoreSearch: true }))); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(c => c || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(cajon(p)).then(ca => ca.put(r, cp)); } return res; })));
});
`);
fs.writeFileSync(path.join(WEB, '.nojekyll'), '');
// página oficial y privacidad (landing/) + APK de descarga si existe
const LAND = path.join(ROOT, 'landing');
if (fs.existsSync(LAND)) fs.cpSync(LAND, WEB, { recursive: true, filter: s => !/descargas/.test(s) });
const apk = fs.readdirSync(DIST).filter(f => f.endsWith('.apk')).sort().pop();
if (apk) { fs.mkdirSync(path.join(WEB, 'descargas'), { recursive: true }); fs.copyFileSync(path.join(DIST, apk), path.join(WEB, 'descargas', 'JuegaEnCicla.apk')); }
fs.writeFileSync(path.join(DIST, 'build.json'), JSON.stringify({ version, hash, cache: CACHE, files: jsFiles, bytes: { single: single.length, web: web.length, js: js.length } }, null, 1));
console.log('OK v' + version, 'cache', CACHE, '| único', (single.length / 1024).toFixed(0) + ' KB | js', (js.length / 1024).toFixed(0) + ' KB | arte lateral opcional', (CAPAS.bytes / 1024).toFixed(0) + ' KB');
// documento único para las IA de arte e historia (docs/archivo/IA-ENCICLA.md + anexos)
try { const r = require('./todo-ia.js')(); console.log('Documento para IA: dist/ENCICLA-TODO.md ·', (r.bytes / 1024).toFixed(0), 'KB'); } catch (e) { console.warn('Documento para IA:', e.message); }
// el mapa 3D, una de las opciones del mapa del mismo juego
if (!process.argv.includes('--sin-3d')) require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'build-3d.mjs')], { stdio: 'inherit' });
