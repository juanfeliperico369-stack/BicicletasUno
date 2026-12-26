#!/usr/bin/env node
/* Pone el mapa 3D en la página del juego (dist/web). Es un solo juego: el 3D es una de las opciones del mapa
   (src/js/99zz9a-mapa.js) y sus archivos se piden solo cuando el jugador la escoge.
     dist/web/index.html   la misma página, con <meta name="valle3d"> (dónde está la capa 3D) y la lista de sus módulos
     dist/web/e3d/         la capa 3D (src/3d/*.js)
     dist/web/motor/       el motor 3D propio (src/3d/motor): three.js, el mundo del valle, el acabado, los modelos y los
                           datos del valle (mundo/valle/ciudad). Su origen está en src/3d/motor/ORIGEN.json
     dist/web/sw.js        el mismo service worker, que además guarda el 3D cuando se escoge y cada sector donde se juega
     dist/web/3d/          la dirección de cuando el 3D era otra página: lleva al juego con el mapa 3D escogido
   Lo llama tools/build.js al final; también se puede correr solo: node tools/build-3d.mjs */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), SRC3 = path.join(ROOT, 'src', '3d');
const DIST = path.join(ROOT, 'dist'), OUT = path.join(DIST, 'web');
const RC = path.join(SRC3, 'motor'), CFG = JSON.parse(fs.readFileSync(path.join(RC, 'ORIGEN.json'), 'utf8'));
const falla = m => { console.error('✗ ' + m); process.exit(1); };

/* 1 · la página del juego, recién construida por tools/build.js */
if (!fs.existsSync(path.join(OUT, 'index.html'))) falla('falta dist/web: corre node tools/build.js');
const version = JSON.parse(fs.readFileSync(path.join(DIST, 'build.json'), 'utf8')).version || '0.0.0';

/* 2 · el motor 3D propio */
if (!fs.existsSync(path.join(RC, 'juego', 'src', 'mundo.js'))) falla('falta el motor 3D en src/3d/motor');

/* 3 · la clausura de los módulos: los de la capa 3D de EnCicla importan de ../motor/…; de ahí, todo lo que esos importen */
const reImp = /(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g;
const propios = fs.readdirSync(SRC3).filter(f => f.endsWith('.js')).sort();
const rcVistos = new Set(), cola = [...CFG.modulos];
for (const f of propios) { const s = fs.readFileSync(path.join(SRC3, f), 'utf8'); let m; while ((m = reImp.exec(s))) { const u = m[1] || m[2] || m[3]; if (u.startsWith('../motor/')) cola.push(u.slice(9)); else if (u.startsWith('./')) { if (!propios.includes(u.slice(2))) falla(f + ' importa ' + u + ', que no está en src/3d'); } else falla(f + ' importa «' + u + '»: solo ./ (src/3d) o ../motor/ (el motor 3D)'); } }
while (cola.length) {
  const r = path.normalize(cola.pop()); if (rcVistos.has(r)) continue;
  const abs = path.join(RC, r); if (!fs.existsSync(abs)) falla('el motor 3D no tiene ' + r); rcVistos.add(r);
  const s = fs.readFileSync(abs, 'utf8'); let m; reImp.lastIndex = 0;
  while ((m = reImp.exec(s))) { const u = m[1] || m[2] || m[3]; if (u.startsWith('.')) cola.push(path.relative(RC, path.resolve(path.dirname(abs), u))); }
}

/* 4 · los archivos, de cero (enlazados si se puede, sin duplicar espacio) */
for (const d of ['e3d', 'motor', '3d']) fs.rmSync(path.join(OUT, d), { recursive: true, force: true });
let bytes = 0, archivos = 0;
const poner = (de, a) => { fs.mkdirSync(path.dirname(a), { recursive: true }); try { fs.linkSync(de, a); } catch { fs.copyFileSync(de, a); } bytes += fs.statSync(a).size; archivos++; };
const SOBRAN = /\/(red-gps|resumen|semaforos|silueta)\.json$/;   // datos del valle que EnCicla no usa: tiene su propio GPS y sus semáforos
const datos = [];   // [ruta en motor/, archivo de origen]
const juntar = r => { const de = path.join(RC, r); if (!fs.existsSync(de)) falla('el motor 3D no tiene ' + r); if (fs.statSync(de).isDirectory()) { for (const n of fs.readdirSync(de).sort()) juntar(r + '/' + n); } else if (r.endsWith('.json') && !SOBRAN.test(r)) datos.push([r, de]); };
for (const d of CFG.datos) juntar(d);
const modulos = [...propios.map(f => ['e3d/' + f, path.join(SRC3, f)]), ...[...rcVistos].sort().map(r => ['motor/' + r, path.join(RC, r)])];
for (const [r, de] of modulos) poner(de, path.join(OUT, r));
const modBytes = bytes;
for (const [r, de] of datos) poner(de, path.join(OUT, 'motor', r));
if (fs.existsSync(path.join(RC, 'AVISO-LEGAL.md'))) poner(path.join(RC, 'AVISO-LEGAL.md'), path.join(OUT, 'motor', 'AVISO-LEGAL.md'));

/* 5 · la página: dónde está la capa y qué módulos pedir en paralelo cuando se escoja. Nada se descarga antes */
const pagina = path.join(OUT, 'index.html'); let html = fs.readFileSync(pagina, 'utf8').replace(/<!--V3D-->[\s\S]*?<!--\/V3D-->\n?/, '');
const cab = html.indexOf('</head>'); if (cab < 0) falla('la página no tiene </head>');
html = html.slice(0, cab) + `<!--V3D--><meta name="valle3d" content="e3d/encicla3d.js"><script type="application/json" id="valle3dModulos">${JSON.stringify(modulos.map(m => m[0]))}</script><!--/V3D-->\n` + html.slice(cab);
fs.writeFileSync(pagina, html);

/* 6 · sin internet: los módulos y los datos comunes se guardan al escoger el 3D; cada sector, la primera vez que se juega en él. Van
   en dos cajones aparte del juego: una versión nueva que no cambie el valle no obliga a bajarlo otra vez */
const huella = L => { const h = crypto.createHash('sha1'); for (const [r, de] of L) h.update(r).update(fs.readFileSync(de)); return h.digest('hex').slice(0, 8); };
const V3D = { capa: 'valle3d-capa-' + huella(modulos), datos: 'valle3d-datos-' + huella(datos), casco: [...modulos.map(m => './' + m[0]), ...datos.map(d => d[0]).filter(r => !/\/ciudad\/[A-Z]\d+_\d+\.json$/.test(r)).map(r => './motor/' + r)] };
const sw = path.join(OUT, 'sw.js'), sw0 = fs.readFileSync(sw, 'utf8'), sw1 = sw0.replace(/^const V3D = .*;$/m, () => 'const V3D = ' + JSON.stringify(V3D) + ';');
if (sw1 === sw0) falla('sw.js ya no tiene su línea de V3D: revisa tools/build.js'); fs.writeFileSync(sw, sw1);

/* 7 · /3d/ era la página de la edición aparte. Los enlaces, los accesos directos y la app web ya instalada siguen sirviendo: llevan al
   juego con el 3D escogido, y su service worker viejo se retira solo */
fs.mkdirSync(path.join(OUT, '3d'), { recursive: true });
fs.writeFileSync(path.join(OUT, '3d', 'index.html'), `<!DOCTYPE html>
<html lang="es-CO"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Juega EnCicla</title>
<meta name="robots" content="noindex"><link rel="canonical" href="../"><link rel="manifest" href="../manifest.webmanifest"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0a2342;color:#fff;font:600 17px system-ui,sans-serif}a{color:#9bd341}</style>
<script>(function(){var q=new URLSearchParams(location.search);q.set('mapa','3d');location.replace('../?'+q+location.hash)})()</script></head>
<body><p>El mapa 3D ahora está dentro del juego. <a href="../?mapa=3d">Abrir Juega EnCicla</a></p></body></html>
`);
fs.writeFileSync(path.join(OUT, '3d', 'sw.js'), `/* El 3D ya es parte de Juega EnCicla: este service worker solo retira al de la página anterior */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('encicla-3d-')).map(k => caches.delete(k)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll({ type: 'window' })).then(cs => Promise.all(cs.map(c => c.navigate(c.url).catch(() => null))))); });
`);
fs.writeFileSync(path.join(OUT, 'e3d', 'valle3d.json'), JSON.stringify({ version, capa: V3D.capa, datos: V3D.datos, motor: { origen: CFG.origen }, modulos: modulos.length, sectores: datos.length, bytes }, null, 1));
console.log(`OK mapa 3D v${version} · ${modulos.length} módulos (${(modBytes / 1024).toFixed(0)} KB) y ${datos.length} archivos del valle · ${(bytes / 1048576).toFixed(1)} MB → dist/web`);
