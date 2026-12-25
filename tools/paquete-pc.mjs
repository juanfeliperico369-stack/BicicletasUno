/* Paquete para computador (Windows, Mac y Linux): el juego en un solo HTML, sin internet, con un lanzador para cada sistema.
   Uso: node tools/build.js && node tools/paquete-pc.mjs  →  dist/pc/Juega-EnCicla-<versión>-PC.zip */
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), v = JSON.parse(fs.readFileSync(path.join(R, 'dist/build.json'), 'utf8')).version || fs.readFileSync(path.join(R, 'src/js/00-core.js'), 'utf8').match(/version: '([^']+)'/)[1], D = 'Juega-EnCicla/', H = 'Juega-EnCicla.html';
const win = ['@echo off', 'cd /d "%~dp0"', 'start "" "' + H + '"', ''].join('\r\n');
const mac = '#!/bin/sh\ncd "$(dirname "$0")"\nopen "' + H + '"\n', lin = '#!/bin/sh\ncd "$(dirname "$0")"\nxdg-open "' + H + '"\n';
const lee = `JUEGA ENCICLA ${v}\r\n\r\nWindows: doble clic en "Jugar en Windows.bat".\r\nMac: doble clic en "Jugar en Mac.command" (la primera vez: clic derecho > Abrir).\r\nLinux: ejecuta "jugar-en-linux.sh".\r\nO abre "${H}" con Chrome, Edge, Firefox o Safari.\r\n\r\nNo necesita internet ni instalar nada. La partida se guarda en el navegador con el que juegas:\r\nusa siempre el mismo y no muevas la carpeta.\r\n\r\nCreado por OneZero. Datos del mapa: ver Creditos dentro del juego.\r\n`;
const A = [[H, fs.readFileSync(path.join(R, 'dist/juega-encicla.html')), 0o644], ['Jugar en Windows.bat', Buffer.from(win), 0o644], ['Jugar en Mac.command', Buffer.from(mac), 0o755], ['jugar-en-linux.sh', Buffer.from(lin), 0o755], ['LEEME.txt', Buffer.from(lee), 0o644]];
const crc32 = b => { let c = ~0; for (let i = 0; i < b.length; i++) { c ^= b[i]; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xedb88320 : 0); } return ~c >>> 0; };
const loc = [], cen = []; let off = 0;
for (const [n, b, m] of A) {
  const nb = Buffer.from(D + n), z = zlib.deflateRawSync(b, { level: 9 }), crc = crc32(b), h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x800, 6); h.writeUInt16LE(8, 8); h.writeUInt16LE(0x5a21, 12); h.writeUInt32LE(crc, 14); h.writeUInt32LE(z.length, 18); h.writeUInt32LE(b.length, 22); h.writeUInt16LE(nb.length, 26); loc.push(h, nb, z);
  const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50); c.writeUInt16LE(0x0314, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x800, 8); c.writeUInt16LE(8, 10); c.writeUInt16LE(0x5a21, 14); c.writeUInt32LE(crc, 16); c.writeUInt32LE(z.length, 20); c.writeUInt32LE(b.length, 24); c.writeUInt16LE(nb.length, 28); c.writeUInt32LE(((0o100000 | m) << 16) >>> 0, 38); c.writeUInt32LE(off, 42); cen.push(c, nb); off += 30 + nb.length + z.length;
}
const C = Buffer.concat(cen), e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50); e.writeUInt16LE(A.length, 8); e.writeUInt16LE(A.length, 10); e.writeUInt32LE(C.length, 12); e.writeUInt32LE(off, 16);
const out = path.join(R, 'dist/pc'); fs.mkdirSync(out, { recursive: true }); const f = path.join(out, `Juega-EnCicla-${v}-PC.zip`); fs.writeFileSync(f, Buffer.concat([...loc, C, e])); console.log('OK ' + path.relative(R, f) + ' · ' + Math.round(fs.statSync(f).size / 1024) + ' KB');
