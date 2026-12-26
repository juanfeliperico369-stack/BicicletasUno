#!/usr/bin/env node
/* El juego que va dentro de la app de Android (app/www): la misma página de dist/web con sus tres mapas, sin lo que solo sirve en la
   web (el service worker, la página de descarga y las imágenes para compartir). Los archivos del valle van enlazados si se puede.
   Uso: node tools/build.js && node tools/app.mjs   y luego, en app/: npx cap sync android */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), WEB = path.join(ROOT, 'dist', 'web'), OUT = path.join(ROOT, 'app', 'www');
if (!fs.existsSync(path.join(WEB, 'e3d', 'encicla3d.js'))) { console.error('✗ falta dist/web con el mapa 3D: corre node tools/build.js'); process.exit(1); }
const VAN = ['index.html', 'privacidad.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icons', 'e3d', 'motor'];
fs.rmSync(OUT, { recursive: true, force: true }); let n = 0, bytes = 0;
const copiar = r => {
  const de = path.join(WEB, r), a = path.join(OUT, r); if (!fs.existsSync(de)) return;
  if (fs.statSync(de).isDirectory()) { fs.mkdirSync(a, { recursive: true }); for (const e of fs.readdirSync(de)) copiar(r + '/' + e); return; }
  fs.mkdirSync(path.dirname(a), { recursive: true }); try { fs.linkSync(de, a); } catch { fs.copyFileSync(de, a); } n++; bytes += fs.statSync(a).size;
};
VAN.forEach(copiar);
console.log(`OK app v${JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'build.json'), 'utf8')).version} · app/www con ${n} archivos (${(bytes / 1048576).toFixed(1)} MB)`);
