#!/usr/bin/env node
/* Trae a src/3d/motor una versión nueva del motor 3D desde Run City (del mismo autor), cuando se quieran sus mejoras.
   El juego no lo necesita para compilar: el motor ya vive en el repositorio. Esto solo lo refresca, a mano y a propósito.
   Uso: node tools/motor-3d-traer.mjs <carpeta-de-run-city>   (la carpeta tiene que estar limpia, en el commit que se quiere)
   Después: node tools/build-3d.mjs y node tests/encicla3d.mjs. Lo propio de EnCicla (src/3d/*.js) no se toca. */
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), SRC3 = path.join(ROOT, 'src', '3d'), DEST = path.join(SRC3, 'motor');
const RC = process.argv[2] && path.resolve(process.argv[2]), falla = m => { console.error('✗ ' + m); process.exit(1); };
if (!RC || !fs.existsSync(path.join(RC, 'juego', 'src', 'mundo.js'))) falla('Uso: node tools/motor-3d-traer.mjs <carpeta-de-run-city>');
const ORIGEN = JSON.parse(fs.readFileSync(path.join(DEST, 'ORIGEN.json'), 'utf8'));
const git = (...a) => execFileSync('git', ['-C', RC, ...a], { encoding: 'utf8' }).trim();
if (git('status', '--porcelain', '--', 'juego', 'comun', 'motor', ...ORIGEN.datos)) falla('Run City tiene cambios sin subir en lo que se copia');
const commit = git('rev-parse', 'HEAD');
/* los módulos que pide la capa 3D de EnCicla y todo lo que esos importen */
const reImp = /(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g;
const vistos = new Set(), cola = [...(ORIGEN.modulos || [])];
for (const f of fs.readdirSync(SRC3).filter(f => f.endsWith('.js'))) { const s = fs.readFileSync(path.join(SRC3, f), 'utf8'); let m; while ((m = reImp.exec(s))) { const u = m[1] || m[2] || m[3]; if (u.startsWith('../motor/')) cola.push(u.slice(9)); } }
while (cola.length) {
  const r = path.normalize(cola.pop()); if (vistos.has(r)) continue; const abs = path.join(RC, r); if (!fs.existsSync(abs)) falla('Run City no tiene ' + r); vistos.add(r);
  const s = fs.readFileSync(abs, 'utf8'); let m; reImp.lastIndex = 0; while ((m = reImp.exec(s))) { const u = m[1] || m[2] || m[3]; if (u.startsWith('.')) cola.push(path.relative(RC, path.resolve(path.dirname(abs), u))); }
}
const guardar = ['ORIGEN.json', 'AVISO-LEGAL.md'].map(f => [f, fs.readFileSync(path.join(DEST, f))]);
fs.rmSync(DEST, { recursive: true, force: true });
for (const r of [...vistos, ...ORIGEN.datos, 'motor/VERSION.json']) { const de = path.join(RC, r); if (fs.existsSync(de)) fs.cpSync(de, path.join(DEST, r), { recursive: true }); }
for (const [f, b] of guardar) fs.writeFileSync(path.join(DEST, f), b);
if (fs.existsSync(path.join(RC, 'AVISO-LEGAL.md'))) fs.copyFileSync(path.join(RC, 'AVISO-LEGAL.md'), path.join(DEST, 'AVISO-LEGAL.md'));
ORIGEN.origen = { ...ORIGEN.origen, commit, fecha: new Date().toISOString().slice(0, 10) };
fs.writeFileSync(path.join(DEST, 'ORIGEN.json'), JSON.stringify(ORIGEN, null, 1) + '\n');
console.log('✓ motor 3D traído de Run City ' + commit.slice(0, 8) + ': ' + vistos.size + ' módulos y ' + ORIGEN.datos.length + ' datos en src/3d/motor');
