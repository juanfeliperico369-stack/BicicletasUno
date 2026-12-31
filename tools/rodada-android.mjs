/* Las imágenes de La rodada para la notificación de Android, con el mismo dibujo del juego (src/js/99zz9b-rodada.js):
   fondos de día, tarde y noche, el ciclista (la camiseta en magenta: la app le pone el color de cada quien), lo que aparece en la vía
   y los hallazgos. Uso: node tools/build.js && node tools/rodada-android.mjs   (necesita Playwright) */
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), OUT = path.join(R, 'app/android/app/src/main/res/drawable-nodpi'), { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), p = await b.newPage(); await p.goto('file://' + path.join(R, 'dist/juega-encicla.html') + '?barra=1'); await p.waitForFunction(() => window.JE && JE.ready);
const L = await p.evaluate(() => {
  const o = {}, A = RodadaArte, W = 240, H = 60, img = (n, w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; f(x); o[n] = c.toDataURL().split(',')[1]; };
  [['dia', 10], ['tarde', 18.2], ['noche', 21]].forEach(([k, h]) => { for (let i = 0; i < 3; i++) img(`rodada_fondo_${k}_${i}`, W, H, c => A.fondo(c, W, H, 300 + i * 1370, h, i === 1 ? 120 : null)); });
  const yo = Object.assign(A.yo(), { shirt: '#ff00ff', pants: '#22304f', casco: '#ffffff', vest: false, bag: null });
  for (let i = 0; i < 4; i++) img('rodada_bici_' + i, 32, 32, c => A.ciclista(c, 14, 31, i * Math.PI / 2 + .4, yo, { luz: true }));
  for (const k of ['hueco', 'charco', 'perro']) img('rodada_' + k, 32, 32, c => A.objeto(c, k, 14, 27, 1, 0, 0)); for (let i = 0; i < 3; i++) img('rodada_gente_' + i, 32, 32, c => A.objeto(c, 'gente', 14, 28, i + 1, 0, .2));
  img('rodada_loma', 32, 32, c => { prect(c, 13, 12, 2, 19, '#8a93a1'); for (let i = 0; i < 9; i++) prect(c, 14 - i, 2 + i, i * 2 + 1, 1, '#ffc93c'); for (let i = 0; i < 9; i++) prect(c, 14 - (8 - i), 11 + i, (8 - i) * 2 + 1, 1, '#ffc93c'); for (let i = 0; i < 9; i++) prect(c, 9 + i, 14 - Math.round(i * .7), 1, Math.round(i * .7) + 1, '#0a2342'); });
  img('rodada_estacion', 64, 32, c => A.estacion(c, 24, 30, q => q)); for (const h of Rodada.HALL) img('rodada_h_' + h[0], 9, 9, c => c.drawImage(A.hallazgo(h[0]), 0, 0));
  img('rodada_icono', 24, 24, c => { c.scale(1, 1); pring(c, 6, 16, 4, '#fff'); pring(c, 18, 16, 4, '#fff'); pline(c, 6, 16, 9, 9, '#fff'); pline(c, 9, 9, 13, 16, '#fff'); pline(c, 6, 16, 13, 16, '#fff'); pline(c, 9, 9, 16, 9, '#fff'); pline(c, 13, 16, 16, 9, '#fff'); pline(c, 16, 6, 18, 16, '#fff'); prect(c, 7, 7, 4, 1, '#fff'); prect(c, 15, 5, 4, 1, '#fff'); });
  return o;
});
fs.mkdirSync(OUT, { recursive: true }); for (const n in L) fs.writeFileSync(path.join(OUT, n + '.png'), Buffer.from(L[n], 'base64')); await b.close(); console.log('OK ' + Object.keys(L).length + ' imágenes → ' + path.relative(R, OUT));
