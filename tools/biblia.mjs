#!/usr/bin/env node
/* EnCicla · la biblia con todo: la biblia escrita, los documentos vigentes, el inventario de archivos y el código del juego,
   en dos archivos de dist/biblia/ (o la carpeta que se pase):
   - BIBLIA-ENCICLA-TODO.md;
   - index.html: lo mismo en una página, sin internet ni librerías, con su índice y el código plegado.
   Uso: node tools/biblia.mjs [carpeta] [--sin-codigo] */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const SALIDA = path.resolve(args.find(a => !a.startsWith('--')) || path.join(RAIZ, 'dist/biblia'));
const SIN_CODIGO = args.includes('--sin-codigo');
const leer = r => { try { return fs.readFileSync(path.join(RAIZ, r), 'utf8'); } catch { return null; } };
const gradle = leer('app/android/app/build.gradle') || '';
const version = (gradle.match(/versionName "([^"]+)"/) || [, '?'])[1];

const DOCUMENTOS = [
  ['docs/BIBLIA-ENCICLA.md', 'La biblia'],
  ['docs/RELEVO-SECCION-ENCICLA.md', 'El relevo de la sección'],
  ['CLAUDE.md', 'Lo vigente para las IA'],
  ['docs/FICHA-TECNICA-ENCICLA.md', 'La ficha técnica'],
  ['docs/HISTORIA-LA-LIBRETA-DE-AMPARO.md', 'La historia'],
  ['docs/SIMULADOR-DE-RED.md', 'El simulador de red'],
  ['docs/LANZAMIENTO-Y-COMUNIDAD.md', 'El lanzamiento'],
  ['docs/GUIA.md', 'La guía del código'],
  ['SECURITY.md', 'La seguridad'],
  ['AVISO-LEGAL.md', 'El aviso legal'],
  ['docs/PLAY_STORE.md', 'Google Play'],
  ['docs/BITACORA.md', 'La bitácora'],
];
const CARPETAS = ['src/js', 'src/3d', 'tools', 'tests'];
const listar = d => { const a = path.join(RAIZ, d); return fs.existsSync(a)
  ? fs.readdirSync(a).filter(n => /\.(m?js|py|json)$/.test(n)).sort().map(n => path.join(d, n)) : []; };
const primerComentario = t => { const m = t.match(/^\s*(?:#!.*\n)?\s*(?:\/\*([\s\S]*?)\*\/|((?:\s*(?:\/\/|#)[^\n]*\n)+))/);
  return (m ? m[1] || m[2] || '' : '').replace(/^\s*(\/\/|#)\s?/gm, '').replace(/\s+/g, ' ').trim().slice(0, 400); };
const valla = t => { let v = '```'; while (t.includes(v)) v += '`'; return v; };

const partes = [`# EnCicla · la biblia con todo\n\n> Versión ${version}. Armada por \`node tools/biblia.mjs\` a partir del repositorio: la biblia, los documentos vigentes, el inventario de archivos${SIN_CODIGO ? '' : ' y el código del juego'}. La fuente es el repositorio; esto es una foto.\n`];
const avisos = [];
for (const [r, titulo] of DOCUMENTOS) { const t = leer(r); if (t == null) { avisos.push('falta ' + r); continue; }
  partes.push(`\n---\n\n# ${titulo} · \`${r}\`\n\n` + t.replace(/^(#{1,5}) /gm, '#$1 ')); }

partes.push('\n---\n\n# El inventario de archivos\n');
const archivos = CARPETAS.flatMap(listar);
for (const d of CARPETAS) { const de = archivos.filter(f => path.dirname(f) === d); if (!de.length) continue;
  partes.push(`\n## \`${d}/\`\n\n| Archivo | Líneas | Qué hace |\n|---|---|---|`);
  for (const f of de) { const t = leer(f); partes.push(`| \`${path.basename(f)}\` | ${t.split('\n').length} | ${primerComentario(t).replace(/\|/g, '\\|') || '—'} |`); } }

if (!SIN_CODIGO) { partes.push('\n---\n\n# El código del juego\n');
  for (const f of archivos.filter(f => /^src\//.test(f) && /\.m?js$/.test(f))) { const t = leer(f), v = valla(t);
    partes.push(`\n## \`${f}\`\n\n${v}js\n${t}\n${v}\n`); } }

const md = partes.join('\n');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/* el HTML: el markdown en bloques legibles; el código va plegado */
let html = '', enCodigo = null, buf = [], indice = [], n = 0;
const enLinea = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/(https?:\/\/[^\s)|<]+)/g, '<a href="$1">$1</a>');
for (const linea of md.split('\n')) {
  const v = linea.match(/^(`{3,})(\w*)$/);
  if (enCodigo) { if (v && v[1] === enCodigo.v && !v[2]) { html += `<details><summary>${enCodigo.titulo}</summary><pre>${esc(buf.join('\n'))}</pre></details>`; enCodigo = null; buf = []; } else buf.push(linea); continue; }
  if (v) { enCodigo = { v: v[1], titulo: v[2] === 'js' ? 'Ver el código' : 'Ver' }; continue; }
  const h = linea.match(/^(#{1,6}) (.*)$/);
  if (h) { const id = 's' + (++n); if (h[1].length <= 2) indice.push(`<li class="n${h[1].length}"><a href="#${id}">${enLinea(h[2])}</a></li>`);
    html += `<h${h[1].length} id="${id}">${enLinea(h[2])}</h${h[1].length}>`; continue; }
  if (/^---$/.test(linea)) { html += '<hr>'; continue; }
  if (linea.trim()) html += `<p>${enLinea(linea)}</p>`;
}
const pagina = `<!doctype html><html lang="es-CO"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>EnCicla · la biblia con todo (${esc(version)})</title><style>
body{font:16px/1.5 system-ui,sans-serif;margin:0 auto;max-width:60rem;padding:1rem;color:#0a2342;background:#fbfaf4}
h1,h2{border-bottom:3px solid #9bd341}code,pre{font:13px ui-monospace,monospace;background:#eef3e6}pre{padding:.6rem;overflow:auto}
p{margin:.25rem 0}details{margin:.4rem 0}summary{cursor:pointer;color:#2c6e00}nav li.n2{margin-left:1rem}a{color:#1a5fa8}
</style></head><body><nav><h1>Índice</h1><ul>${indice.join('')}</ul></nav>${html}</body></html>`;

fs.mkdirSync(SALIDA, { recursive: true });
fs.writeFileSync(path.join(SALIDA, 'BIBLIA-ENCICLA-TODO.md'), md);
fs.writeFileSync(path.join(SALIDA, 'index.html'), pagina);
for (const a of avisos) console.warn('aviso: ' + a);
console.log(`biblia ${version}: ${path.relative(RAIZ, SALIDA)}/ (${(md.length / 1e6).toFixed(1)} MB de markdown, ${archivos.length} archivos)`);
