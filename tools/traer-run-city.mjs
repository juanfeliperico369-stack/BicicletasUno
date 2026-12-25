#!/usr/bin/env node
/* Trae a EnCicla el mundo 3D del valle (src/3d/rc/): los módulos que lista src/3d/run-city.json, todo lo que esos importan,
   y los datos del valle. Desde aquí EnCicla 3D se construye sola, sin otra copia de Run City.
   Uso: node tools/traer-run-city.mjs <carpeta de Run City>
   Deja src/3d/rc/ORIGEN.json con el commit de origen y la huella sha256 de cada archivo; tools/build-3d.mjs la comprueba. */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), SRC3 = path.join(ROOT, 'src', '3d'), DEST = path.join(SRC3, 'rc');
const CFG_P = path.join(SRC3, 'run-city.json'), CFG = JSON.parse(fs.readFileSync(CFG_P, 'utf8'));
const RC = path.resolve(process.argv[2] || process.env.RUN_CITY || path.join(ROOT, '..', 'run-city'));
const falla = m => { console.error('✗ ' + m); process.exit(1); };
if (!fs.existsSync(path.join(RC, 'juego', 'src', 'mundo.js'))) falla('no encuentro Run City en ' + RC);
const git = (...a) => execFileSync('git', ['-C', RC, ...a], { encoding: 'utf8' }).trim();
const commit = git('rev-parse', 'HEAD');
if (git('status', '--porcelain', '--', 'juego', 'comun', 'motor', ...CFG.datos)) falla('Run City tiene cambios sin subir en lo que se trae');
let version = ''; try { version = JSON.parse(fs.readFileSync(path.join(RC, 'VERSION.json'), 'utf8')).version || ''; } catch { }

/* la clausura: los módulos de la lista, los que importa la capa 3D de EnCicla (../rc/…) y todo lo que esos importan */
const reImp = /(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g;
const cola = [...CFG.modulos], vistos = new Set();
for (const f of fs.readdirSync(SRC3).filter(f => f.endsWith('.js'))) { const s = fs.readFileSync(path.join(SRC3, f), 'utf8'); let m; reImp.lastIndex = 0; while ((m = reImp.exec(s))) { const u = m[1] || m[2] || m[3]; if (u.startsWith('../rc/')) cola.push(u.slice(6)); } }
while (cola.length) {
  const r = path.normalize(cola.pop()); if (vistos.has(r)) continue;
  const abs = path.join(RC, r); if (!fs.existsSync(abs)) falla('Run City no tiene ' + r); vistos.add(r);
  const s = fs.readFileSync(abs, 'utf8'); let m; reImp.lastIndex = 0;
  while ((m = reImp.exec(s))) { const u = m[1] || m[2] || m[3]; if (u.startsWith('.')) cola.push(path.relative(RC, path.resolve(path.dirname(abs), u))); }
}

/* la copia, de cero, con su huella */
fs.rmSync(DEST, { recursive: true, force: true });
const huellas = {}; let bytes = 0;
const poner = r => { const de = path.join(RC, r), a = path.join(DEST, r); fs.mkdirSync(path.dirname(a), { recursive: true }); fs.copyFileSync(de, a); const b = fs.readFileSync(a); huellas[r.split(path.sep).join('/')] = crypto.createHash('sha256').update(b).digest('hex'); bytes += b.length; };
const recorrer = r => { const abs = path.join(RC, r); if (fs.statSync(abs).isDirectory()) { for (const e of fs.readdirSync(abs).sort()) recorrer(path.join(r, e)); } else poner(r); };
for (const r of [...vistos].sort()) poner(r);
for (const d of CFG.datos) { if (!fs.existsSync(path.join(RC, d))) falla('Run City no tiene ' + d); recorrer(d); }
fs.writeFileSync(path.join(DEST, 'ORIGEN.json'), JSON.stringify({ repo: CFG.repo, commit, version, traido: new Date().toISOString().slice(0, 10), modulos: [...vistos].sort().map(r => r.split(path.sep).join('/')), datos: CFG.datos, archivos: Object.keys(huellas).length, bytes, huellas }, null, 1) + '\n');
CFG.commit = commit; fs.writeFileSync(CFG_P, JSON.stringify(CFG, null, 1) + '\n');
console.log(`OK Run City ${version} (${commit.slice(0, 8)}) → src/3d/rc: ${vistos.size} módulos y ${Object.keys(huellas).length} archivos, ${(bytes / 1048576).toFixed(1)} MB`);
