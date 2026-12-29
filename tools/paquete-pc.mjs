/* Paquete para computador (Windows, Mac y Linux): el juego completo, con sus tres mapas, sin internet, sin instalar y sin servidor.
   Se abre con doble clic. Un navegador no deja que una página abierta desde el disco importe módulos ni pida datos, así que aquí la
   capa 3D va en un solo archivo (esbuild) y cada sector del valle va como un guion que se entrega a sí mismo cuando el juego lo pide.
     Juega-EnCicla.html     la misma página del juego
     valle/                 el mapa 3D: valle3d.iife.js y los datos del valle
   Uso: node tools/build.js && node tools/paquete-pc.mjs  →  dist/pc/Juega-EnCicla-<versión>-PC.zip
   Necesita esbuild (npm install --no-save esbuild). Con --carpeta deja además la carpeta sin comprimir en dist/pc/ (para probarla). */
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), WEB = path.join(R, 'dist/web'), v = JSON.parse(fs.readFileSync(path.join(R, 'dist/build.json'), 'utf8')).version, D = 'Juega-EnCicla/', H = 'Juega-EnCicla.html';
if (!fs.existsSync(path.join(WEB, 'e3d/encicla3d.js'))) { console.error('✗ falta el mapa 3D en dist/web: corre node tools/build.js'); process.exit(1); }
const esbuild = createRequire(path.join(process.cwd(), 'x.js'))('esbuild');
const capa = esbuild.buildSync({ entryPoints: [path.join(WEB, 'e3d/encicla3d.js')], bundle: true, format: 'iife', target: 'es2021', minifyWhitespace: true, write: false, logLevel: 'error', logOverride: { 'empty-import-meta': 'silent' } }).outputFiles[0].contents;
/* las peticiones del valle (motor/….json) se atienden con un <script> del disco que llama a V3D_DATO con su contenido */
const PUENTE = "(function(){var E={},f0=window.fetch;window.V3D_DATO=function(r,d){var L=E[r];delete E[r];(L||[]).forEach(function(ok){ok({ok:true,status:200,json:function(){return Promise.resolve(d)}})})};"
  + "window.fetch=function(u){var m=String(u&&u.url||u).match(/(?:^|\\/)(motor\\/.+\\.json)$/);if(!m)return f0.apply(this,arguments);var r=m[1];return new Promise(function(ok){if(E[r])return E[r].push(ok);E[r]=[ok];var s=document.createElement('script');s.src='valle/'+r+'.js';"
  + "s.onload=function(){s.remove()};s.onerror=function(){s.remove();var L=E[r]||[];delete E[r];L.forEach(function(k){k({ok:false,status:404,json:function(){return Promise.reject(Error('404'))}})})};document.head.appendChild(s)})}})();";
let html = fs.readFileSync(path.join(R, 'dist/juega-encicla.html'), 'utf8'); const cab = html.indexOf('</head>');
html = html.slice(0, cab) + '<meta name="valle3d" content="valle/valle3d.iife.js"><script>' + PUENTE + '</script>\n' + html.slice(cab);
const valle = []; (function ver(rel) { for (const e of fs.readdirSync(path.join(WEB, rel), { withFileTypes: true })) { const r = rel + '/' + e.name; if (e.isDirectory()) ver(r); else if (r.endsWith('.json')) valle.push(r); } })('motor'); valle.sort();
const win = ['@echo off', 'cd /d "%~dp0"', 'start "" "' + H + '"', ''].join('\r\n');
const mac = '#!/bin/sh\ncd "$(dirname "$0")"\nopen "' + H + '"\n', lin = '#!/bin/sh\ncd "$(dirname "$0")"\nxdg-open "' + H + '"\n';
const lee = `JUEGA ENCICLA ${v}\r\n\r\nWindows: doble clic en "Jugar en Windows.bat".\r\nMac: doble clic en "Jugar en Mac.command" (la primera vez: clic derecho > Abrir).\r\nLinux: ejecuta "jugar-en-linux.sh".\r\nO abre "${H}" con Chrome, Edge, Firefox o Safari.\r\n\r\nNo necesita internet ni instalar nada. La partida se guarda en el navegador con el que juegas:\r\nusa siempre el mismo y no muevas la carpeta.\r\n\r\nCreado por OneZero. Datos del mapa: ver Creditos dentro del juego.\r\n`;
const A = [[H, Buffer.from(html), 0o644], ['Jugar en Windows.bat', Buffer.from(win), 0o644], ['Jugar en Mac.command', Buffer.from(mac), 0o755], ['jugar-en-linux.sh', Buffer.from(lin), 0o755], ['LEEME.txt', Buffer.from(lee), 0o644],
  ['valle/valle3d.iife.js', Buffer.from(capa), 0o644], ['valle/AVISO-LEGAL.md', fs.readFileSync(path.join(R, 'src/3d/motor/AVISO-LEGAL.md')), 0o644]];
for (const r of valle) A.push(['valle/' + r + '.js', Buffer.from('V3D_DATO(' + JSON.stringify(r) + ',' + fs.readFileSync(path.join(WEB, r), 'utf8').trim() + ')'), 0o644]);
if (process.argv.includes('--carpeta')) for (const [n, b, m] of A) { const f = path.join(R, 'dist/pc', D, n); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, b, { mode: m }); }
const TABLA = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xedb88320 : 0); return c; });
const crc32 = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = c >>> 8 ^ TABLA[(c ^ b[i]) & 255]; return ~c >>> 0; };
const loc = [], cen = []; let off = 0;
for (const [n, b, m] of A) {
  const nb = Buffer.from(D + n), z = zlib.deflateRawSync(b, { level: 6 }), crc = crc32(b), h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x800, 6); h.writeUInt16LE(8, 8); h.writeUInt16LE(0x5a21, 12); h.writeUInt32LE(crc, 14); h.writeUInt32LE(z.length, 18); h.writeUInt32LE(b.length, 22); h.writeUInt16LE(nb.length, 26); loc.push(h, nb, z);
  const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50); c.writeUInt16LE(0x0314, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x800, 8); c.writeUInt16LE(8, 10); c.writeUInt16LE(0x5a21, 14); c.writeUInt32LE(crc, 16); c.writeUInt32LE(z.length, 20); c.writeUInt32LE(b.length, 24); c.writeUInt16LE(nb.length, 28); c.writeUInt32LE(((0o100000 | m) << 16) >>> 0, 38); c.writeUInt32LE(off, 42); cen.push(c, nb); off += 30 + nb.length + z.length;
}
const C = Buffer.concat(cen), e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50); e.writeUInt16LE(A.length, 8); e.writeUInt16LE(A.length, 10); e.writeUInt32LE(C.length, 12); e.writeUInt32LE(off, 16);
const out = path.join(R, 'dist/pc'); fs.mkdirSync(out, { recursive: true }); const f = path.join(out, `Juega-EnCicla-${v}-PC.zip`); fs.writeFileSync(f, Buffer.concat([...loc, C, e])); console.log('OK ' + path.relative(R, f) + ' · ' + Math.round(fs.statSync(f).size / 1024) + ' KB');
