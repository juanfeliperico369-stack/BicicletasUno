#!/usr/bin/env node
/* Construye EnCicla 3D (pedido del autor del 9‑dic‑2026): el mismo Juega EnCicla, entero (la portada, el Escalafón, los
   oficios, los modos, los minijuegos, los textos, los sonidos y el guardado juegaencicla.v1), con el mapa jugable en el
   mundo 3D del valle. Lo que se mueve en el mapa (el ciclista, los carros, la gente, las estaciones con sus bicis, los
   semáforos, los trenes, las metas) es 3D; nada del 2D queda encima ni pintado en el suelo.
     dist/3d/index.html     el juego (la página web de siempre, con «EnCicla 3D» de título) y su capa 3D (e3d/)
     dist/3d/e3d/           la capa 3D de EnCicla (src/3d/*.js)
     dist/3d/rc/            lo que se toma de Run City, del commit fijo de src/3d/run-city.json: el motor three.js, el
                            mundo del valle, el acabado, los modelos y los datos del valle (mundo/valle/ciudad)
     dist/3d/sw.js, manifest.webmanifest, icons/   la página instalable, con el ícono de EnCicla
   Uso: node tools/build-3d.mjs   (antes: node tools/build.js). Run City se busca en $RUN_CITY, ../run-city o .run-city,
   y tiene que estar en el commit anotado (sin cambios en lo que se copia): así cada EnCicla 3D sale de un mundo conocido. */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), SRC3 = path.join(ROOT, 'src', '3d');
const DIST = path.join(ROOT, 'dist'), WEB = path.join(DIST, 'web'), OUT = path.join(DIST, '3d');
const URL_3D = 'https://juanfeliperico369-stack.github.io/BicicletasUno/3d/';
const CFG = JSON.parse(fs.readFileSync(path.join(SRC3, 'run-city.json'), 'utf8'));
const falla = m => { console.error('✗ ' + m); process.exit(1); };

/* 1 · el juego original, construido */
if (!fs.existsSync(path.join(WEB, 'index.html')) || process.argv.includes('--construir')) execFileSync(process.execPath, [path.join(ROOT, 'tools', 'build.js')], { stdio: 'inherit' });
const original = fs.readFileSync(path.join(WEB, 'index.html'), 'utf8');
const version = (JSON.parse(fs.readFileSync(path.join(DIST, 'build.json'), 'utf8')).version) || '0.0.0';

/* 2 · Run City en su commit fijo */
const RC = [process.env.RUN_CITY, path.join(ROOT, '..', 'run-city'), path.join(ROOT, '.run-city')].filter(Boolean).find(d => fs.existsSync(path.join(d, 'juego', 'src', 'mundo.js')));
if (!RC) falla('no encuentro Run City: clónalo junto a BicicletasUno (../run-city) o pon su carpeta en RUN_CITY');
const git = (...a) => execFileSync('git', ['-C', RC, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
let arbol;
try { arbol = git('rev-parse', CFG.commit + '^{tree}'); } catch { falla('Run City no tiene el commit ' + CFG.commit + ' (git -C ' + RC + ' fetch origin ' + CFG.commit + ')'); }
if (git('rev-parse', 'HEAD^{tree}') !== arbol) falla('Run City (' + RC + ') no está en el commit ' + CFG.commit.slice(0, 8) + ' de src/3d/run-city.json');
const sucio = git('status', '--porcelain', '--', 'juego', 'comun', 'motor', ...CFG.datos);
if (sucio) falla('Run City tiene cambios sin subir en lo que se copia:\n' + sucio.split('\n').slice(0, 8).join('\n'));

/* 3 · la clausura de los módulos: los de la capa 3D de EnCicla importan de ../rc/…; de ahí, todo lo que esos importen */
const reImp = /(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g;
const propios = fs.readdirSync(SRC3).filter(f => f.endsWith('.js')).sort();
const rcVistos = new Set(), cola = [...CFG.modulos];
for (const f of propios) { const s = fs.readFileSync(path.join(SRC3, f), 'utf8'); let m; while ((m = reImp.exec(s))) { const u = m[1] || m[2] || m[3]; if (u.startsWith('../rc/')) cola.push(u.slice(6)); else if (u.startsWith('./')) { if (!propios.includes(u.slice(2))) falla(f + ' importa ' + u + ', que no está en src/3d'); } else falla(f + ' importa «' + u + '»: solo ./ (src/3d) o ../rc/ (Run City)'); } }
while (cola.length) {
  const r = path.normalize(cola.pop()); if (rcVistos.has(r)) continue;
  const abs = path.join(RC, r); if (!fs.existsSync(abs)) falla('Run City no tiene ' + r); rcVistos.add(r);
  const s = fs.readFileSync(abs, 'utf8'); let m; reImp.lastIndex = 0;
  while ((m = reImp.exec(s))) { const u = m[1] || m[2] || m[3]; if (u.startsWith('.')) cola.push(path.relative(RC, path.resolve(path.dirname(abs), u))); }
}

/* 4 · la salida, de cero */
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(path.join(OUT, 'e3d'), { recursive: true });
let bytes = 0, archivos = 0;
const poner = (de, a) => { fs.mkdirSync(path.dirname(a), { recursive: true }); try { fs.linkSync(de, a); } catch { fs.copyFileSync(de, a); } bytes += fs.statSync(a).size; archivos++; };
for (const f of propios) poner(path.join(SRC3, f), path.join(OUT, 'e3d', f));
for (const r of [...rcVistos].sort()) poner(path.join(RC, r), path.join(OUT, 'rc', r));
const modBytes = bytes;
const copiarDir = (de, a) => { for (const e of fs.readdirSync(de, { withFileTypes: true })) { if (e.isDirectory()) copiarDir(path.join(de, e.name), path.join(a, e.name)); else poner(path.join(de, e.name), path.join(a, e.name)); } };
for (const d of CFG.datos) { const de = path.join(RC, d); if (!fs.existsSync(de)) falla('Run City no tiene ' + d); if (fs.statSync(de).isDirectory()) copiarDir(de, path.join(OUT, 'rc', d)); else poner(de, path.join(OUT, 'rc', d)); }

/* 5 · la página: la misma de Juega EnCicla, con su título y su capa 3D. Nada más cambia */
let html = original;
const cambiar = (de, a, que) => { if (!html.includes(de)) falla('la página de EnCicla ya no tiene ' + que + ': revisa tools/build-3d.mjs'); html = html.split(de).join(a); };
cambiar('<title>Juega EnCicla</title>', '<title>EnCicla 3D</title>', 'su <title>');
cambiar('<meta name="application-name" content="Juega EnCicla">', '<meta name="application-name" content="EnCicla 3D">', 'application-name');
cambiar('<meta name="apple-mobile-web-app-title" content="EnCicla">', '<meta name="apple-mobile-web-app-title" content="EnCicla 3D">', 'apple-mobile-web-app-title');
cambiar('<h1 class="mega g b2">EnCicla</h1>', '<h1 class="mega g b2">EnCicla <span class="e3d-marca">3D</span></h1>', 'el título de la portada');
cambiar('<meta property="og:title" content="Juega EnCicla">', '<meta property="og:title" content="EnCicla 3D">', 'og:title');
html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${URL_3D}">`).replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${URL_3D}">`);
/* la capa 3D: un módulo después de los scripts del juego (sus objetos ya existen cuando corre); el lienzo 3D va debajo del
   lienzo del juego, que queda para la interfaz. Mientras el valle no está listo, la portada y los menús siguen como siempre */
const fin = html.lastIndexOf('</body>'); if (fin < 0) falla('la página no tiene </body>');
html = html.slice(0, fin) + `<script type="module" src="e3d/encicla3d.js" onerror="document.documentElement.setAttribute('data-e3d','no')"></script>\n` + html.slice(fin);
/* (14‑dic; el autor: «al entrar en EnCicla, inicialmente aparece el 2D, y luego carga el 3D») la puerta. La capa 3D es un módulo con
   decenas de importaciones que el navegador pedía solo al terminar de leer la página (10 MB): en un celular ▶ Jugar ya abría la
   ciudad 2D y el 3D llegaba después. Ahora (1) los módulos se piden desde el <head>, en paralelo con la página (modulepreload), y
   (2) mientras la capa no se instala, una capa transparente no deja tocar nada y un aviso dice que se prepara el valle. La capa marca
   <html data-e3d> al instalarse (o al no poder: sin WebGL, o si el módulo no llega); si nunca la marca, la puerta se abre sola a los
   30 s y el juego sigue como siempre. Sin scripts nuevos: es solo CSS */
const cab = html.indexOf('</head>'); if (cab < 0) falla('la página no tiene </head>');
const precarga = [...propios.map(f => 'e3d/' + f), ...[...rcVistos].sort().map(r => 'rc/' + r)].map(u => `<link rel="modulepreload" href="${u}">`).join('\n');
const puerta = '<style id="e3dPuerta">'
  + 'html:not([data-e3d]) body::after{content:"";position:fixed;inset:0;z-index:2147483000;background:transparent;animation:e3dAbre 0s linear 30s forwards}'
  + 'html:not([data-e3d]) body::before{content:"Preparando el valle 3D…";position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483001;padding:10px 18px;border-radius:999px;background:#0e2d55;border:2px solid #7ab800;color:#fff;font:600 14px/1.2 Cuerpo,system-ui,sans-serif;white-space:nowrap;pointer-events:none;box-shadow:0 4px 14px #0006;animation:e3dLate 1.1s ease-in-out infinite alternate,e3dAbre 0s linear 30s forwards}'
  + '@keyframes e3dAbre{to{visibility:hidden}}@keyframes e3dLate{from{opacity:1}to{opacity:.62}}'
  + '@media (prefers-reduced-motion:reduce){html:not([data-e3d]) body::before{animation:e3dAbre 0s linear 30s forwards}}'
  + '</style>';
html = html.slice(0, cab) + precarga + '\n' + puerta + '\n' + html.slice(cab);
fs.writeFileSync(path.join(OUT, 'index.html'), html); bytes += html.length; archivos++;

/* 6 · instalable: el manifiesto con el ícono de EnCicla (el de su APK) y un service worker propio de /3d/ */
const RES = path.join(ROOT, 'app', 'android', 'app', 'src', 'main', 'res');
fs.mkdirSync(path.join(OUT, 'icons'), { recursive: true });
poner(path.join(RES, 'mipmap-xxxhdpi', 'ic_launcher.png'), path.join(OUT, 'icons', 'icon-192.png'));
poner(path.join(RES, 'mipmap-xxxhdpi', 'ic_launcher_foreground.png'), path.join(OUT, 'icons', 'icon-maskable-432.png'));
fs.writeFileSync(path.join(OUT, 'manifest.webmanifest'), JSON.stringify({
  name: 'EnCicla 3D', short_name: 'EnCicla 3D', description: 'Juega EnCicla con el mapa jugable en el mundo 3D del Valle de Aburrá.',
  lang: 'es-CO', id: './', start_url: './', scope: './', display: 'standalone', orientation: 'any', background_color: '#0a2342', theme_color: '#0a2342', categories: ['games', 'education'],
  icons: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: 'icons/icon-maskable-432.png', sizes: '432x432', type: 'image/png', purpose: 'maskable' }]
}, null, 1));
html = html.replace(/<link rel="manifest" href="[^"]*">/, '<link rel="manifest" href="manifest.webmanifest">').replace(/<link rel="icon" type="image\/png" sizes="32x32" href="[^"]*">/, '<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">').replace(/<link rel="apple-touch-icon" href="[^"]*">/, '<link rel="apple-touch-icon" href="icons/icon-192.png">');
fs.writeFileSync(path.join(OUT, 'index.html'), html);
const huella = crypto.createHash('sha1').update(html).update(propios.map(f => fs.readFileSync(path.join(SRC3, f))).join('\n')).update(CFG.commit).digest('hex').slice(0, 8);
const CACHE = `encicla-3d-v${version}-${huella}`;
const casco = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-maskable-432.png', ...propios.map(f => './e3d/' + f), ...[...rcVistos].sort().map(r => './rc/' + r), ...CFG.datos.filter(d => d.endsWith('.json')).map(d => './rc/' + d), './rc/mundo/valle/ciudad/indice.json'];
fs.writeFileSync(path.join(OUT, 'sw.js'), `/* Service worker de EnCicla 3D (/3d/): guarda el juego y su capa 3D al instalar, y cada sector del valle la primera vez
   que se pide (así se vuelve a jugar sin internet donde ya se jugó). Los guardados son los de siempre (juegaencicla.v1). */
const CACHE = '${CACHE}';
const FILES = ${JSON.stringify(casco)};
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('encicla-3d-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(caches.match('./index.html').then(c => c || fetch(r)).catch(() => caches.match('./index.html'))); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(c => c || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(ca => ca.put(r, cp)); } return res; })));
});
`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'build-3d.json'), JSON.stringify({ version, edicion: 'EnCicla 3D', cache: CACHE, runCity: { repo: CFG.repo, commit: CFG.commit }, capa3d: propios, modulosRunCity: rcVistos.size, archivos, bytes }, null, 1));
console.log(`OK EnCicla 3D v${version} · Run City ${CFG.commit.slice(0, 8)} · capa 3D ${propios.length} módulos · Run City ${rcVistos.size} módulos (${(modBytes / 1024).toFixed(0)} KB) · ${archivos} archivos, ${(bytes / 1048576).toFixed(1)} MB → dist/3d/`);
