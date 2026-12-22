#!/usr/bin/env node
/* El mundo 3D de EnCicla vive en este repositorio: src/3d/rc/ trae los módulos del valle, tal cual, y sus datos comprimidos
   (src/3d/rc/valle/valle-NN.br). Con eso tools/build-3d.mjs construye la edición 3D sin pedirle nada a otro repositorio.
   Esta herramienta lo trae de una copia de Run City, en el commit que se le diga, y lo comprueba.

   Uso: node tools/traer-mundo.mjs --de <carpeta de Run City> [--commit <sha>]   lo trae (sin --commit: el de run-city.json)
        node tools/traer-mundo.mjs --comprobar                                   ¿cada archivo es el que dice el manifiesto?

   Cada paquete .br es: 4 bytes con el largo de la lista (uint32), la lista en JSON [[ruta, bytes], …] y los archivos seguidos. */
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
import { promisify } from 'node:util'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), SRC3 = path.join(ROOT, 'src', '3d');
export const RC = path.join(SRC3, 'rc'), CONFIG = path.join(SRC3, 'run-city.json');
const VALLE = path.join(RC, 'valle'), MANIFIESTO = path.join(RC, 'manifiesto.json'), BLOQUE = 12 * 1048576;   // sin comprimir, por paquete
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const br = promisify(zlib.brotliCompress), unbr = promisify(zlib.brotliDecompress);
const lista = (d, r = '') => fs.readdirSync(path.join(d, r), { withFileTypes: true }).flatMap(e => { const q = r ? r + '/' + e.name : e.name; return e.isDirectory() ? lista(d, q) : [q]; }).sort();

/* los módulos que se usan: los que importa la capa 3D (../rc/…), los de run-city.json y todo lo que esos importen */
export function clausura(raiz, extra = []) {
  const re = /(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g;
  const importa = s => [...s.matchAll(re)].map(m => m[1] || m[2] || m[3]);
  const propios = fs.readdirSync(SRC3).filter(f => f.endsWith('.js')).sort(), vistos = new Set(), cola = [...extra];
  for (const f of propios) for (const u of importa(fs.readFileSync(path.join(SRC3, f), 'utf8'))) {
    if (u.startsWith('../rc/')) cola.push(u.slice(6));
    else if (!u.startsWith('./')) throw new Error(f + ' importa «' + u + '»: solo ./ (src/3d) o ../rc/ (el mundo)');
    else if (!propios.includes(u.slice(2))) throw new Error(f + ' importa ' + u + ', que no está en src/3d');
  }
  while (cola.length) {
    const r = path.posix.normalize(cola.pop()); if (vistos.has(r)) continue;
    const abs = path.join(raiz, r); if (!fs.existsSync(abs)) throw new Error('falta el módulo ' + r); vistos.add(r);
    for (const u of importa(fs.readFileSync(abs, 'utf8'))) if (u.startsWith('.')) cola.push(path.posix.join(path.posix.dirname(r), u));
  }
  return { propios, modulos: [...vistos].sort() };
}

/* abre los paquetes del valle en una carpeta */
export async function abrirValle(destino) {
  let n = 0, bytes = 0; const hechas = new Set();
  await Promise.all(leerManifiesto().paquetes.map(async p => {
    const cru = fs.readFileSync(path.join(RC, p.archivo)); if (sha(cru) !== p.sha256) throw new Error(p.archivo + ' no es el del manifiesto');
    const b = await unbr(cru), k = b.readUInt32LE(0); let o = 4 + k;
    for (const [r, t] of JSON.parse(b.toString('utf8', 4, o))) {
      const a = path.join(destino, r), d = path.dirname(a); if (!a.startsWith(destino + path.sep)) throw new Error('ruta fuera de la carpeta: ' + r);
      if (!hechas.has(d)) { fs.mkdirSync(d, { recursive: true }); hechas.add(d); }
      fs.writeFileSync(a, b.subarray(o, o + t)); o += t; n++; bytes += t;
    }
  }));
  return { n, bytes };
}
export const leerManifiesto = () => JSON.parse(fs.readFileSync(MANIFIESTO, 'utf8'));

/* cada módulo y cada paquete, contra el manifiesto; nada de más ni de menos */
export function comprobar() {
  const M = leerManifiesto(), C = JSON.parse(fs.readFileSync(CONFIG, 'utf8')), mal = [];
  if (M.commit !== C.commit) mal.push('el manifiesto es de ' + M.commit.slice(0, 8) + ' y run-city.json pide ' + C.commit.slice(0, 8));
  const debe = new Map([...Object.entries(M.modulos), ...M.paquetes.map(p => [p.archivo, p.sha256])]);
  for (const [r, h] of debe) { const f = path.join(RC, r); if (!fs.existsSync(f)) mal.push('falta ' + r); else if (sha(fs.readFileSync(f)) !== h) mal.push(r + ' cambió'); }
  for (const r of lista(RC)) if (r !== 'manifiesto.json' && !debe.has(r)) mal.push('sobra ' + r);
  try { for (const m of clausura(RC, C.modulos).modulos) if (!debe.has(m)) mal.push('el manifiesto no tiene ' + m); } catch (e) { mal.push(e.message); }
  return mal;
}

async function traer(de, commit) {
  const git = (...a) => execFileSync('git', ['-C', de, ...a], { encoding: 'utf8' }).trim();
  const C = JSON.parse(fs.readFileSync(CONFIG, 'utf8')), id = git('rev-parse', (commit || C.commit) + '^{commit}');
  if (git('rev-parse', 'HEAD') !== id) throw new Error('Run City (' + de + ') no está en ' + id.slice(0, 8));
  if (git('status', '--porcelain', '--', 'juego', 'comun', 'motor', ...C.datos)) throw new Error('Run City tiene cambios sin subir en lo que se copia');
  const { modulos } = clausura(de, C.modulos);
  fs.rmSync(RC, { recursive: true, force: true }); fs.mkdirSync(VALLE, { recursive: true });
  const M = { nota: 'Lo genera tools/traer-mundo.mjs: no se edita a mano.', commit: id, modulos: {}, paquetes: [] };
  for (const r of modulos) { const b = fs.readFileSync(path.join(de, r)), a = path.join(RC, r); fs.mkdirSync(path.dirname(a), { recursive: true }); fs.writeFileSync(a, b); M.modulos[r] = sha(b); }
  const datos = C.datos.flatMap(d => fs.statSync(path.join(de, d)).isDirectory() ? lista(path.join(de, d)).map(f => d + '/' + f) : [d]);
  const bloques = [[]]; let t = 0;
  for (const r of datos) { const n = fs.statSync(path.join(de, r)).size; if (t && t + n > BLOQUE) { bloques.push([]); t = 0; } bloques.at(-1).push([r, n]); t += n; }
  M.paquetes = await Promise.all(bloques.map(async (L, i) => {
    const cab = Buffer.from(JSON.stringify(L)), k = Buffer.alloc(4); k.writeUInt32LE(cab.length);
    const cru = Buffer.concat([k, cab, ...L.map(([r]) => fs.readFileSync(path.join(de, r)))]);
    const b = await br(cru, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 10, [zlib.constants.BROTLI_PARAM_LGWIN]: 24, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: cru.length } });
    const archivo = 'valle/valle-' + String(i).padStart(2, '0') + '.br'; fs.writeFileSync(path.join(RC, archivo), b);
    return { archivo, archivos: L.length, bytes: b.length, sha256: sha(b) };
  }));
  fs.writeFileSync(MANIFIESTO, JSON.stringify(M, null, 1) + '\n');
  C.commit = id; fs.writeFileSync(CONFIG, JSON.stringify(C, null, 1) + '\n');
  console.log(`OK el mundo de ${id.slice(0, 8)}: ${modulos.length} módulos y ${datos.length} archivos del valle en ${M.paquetes.length} paquetes (${(M.paquetes.reduce((a, p) => a + p.bytes, 0) / 1048576).toFixed(1)} MB) → src/3d/rc/`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
  try {
    if (arg('--de')) await traer(path.resolve(arg('--de')), arg('--commit'));
    else if (!process.argv.includes('--comprobar')) { console.error('Uso: --de <carpeta de Run City> [--commit <sha>] | --comprobar'); process.exit(1); }
    const mal = comprobar(); if (mal.length) { console.error('✗ src/3d/rc:\n  ' + mal.slice(0, 12).join('\n  ')); process.exit(1); }
    console.log('✓ src/3d/rc es el mundo del manifiesto');
  } catch (e) { console.error('✗ ' + e.message); process.exit(1); }
}
