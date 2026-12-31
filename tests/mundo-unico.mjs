#!/usr/bin/env node
/* El valle único y sus cinco técnicas (docs/BIBLIA-VISUAL.md). Comprueba:
   1) las conversaciones (contenido/guion/charlas.json) sin navegador: referencias, finales, huellas y que nadie quede sin salida;
   2) un solo mapa: los guardados viejos pasan al valle único, no hay selector y el detalle se cambia en Más;
   3) en la misma partida conviven 3D, dibujo, vector, pixel y texto, y ninguno se apaga por otro;
   4) una decisión se toma con el teclado, deja su huella, se guarda y no se cobra ni se premia dos veces;
   5) el plano se ve nítido y completa sus teselas.
   Uso: node tests/mundo-unico.mjs [--capturas] (antes: node tools/build.js) */
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url), { chromium } = require('playwright'), ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), DIR = path.join(ROOT, 'dist', 'web'), OUT = path.join(ROOT, 'tests', 'out'), CAPTURAS = process.argv.includes('--capturas');
let fallas = 0; const ok = (c, m, e) => { console.log((c ? '  ✓ ' : '  ✗ ') + m + (e !== undefined ? ' ' + JSON.stringify(e) : '')); if (!c) fallas++; };

console.log('1) Las conversaciones');
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'contenido/guion/charlas.json'), 'utf8')), HUELLAS = ['jardin', 'banca', 'bebedero', 'taller', 'farol', 'libros', 'mural'], malo = [];
ok(new Set(C.map(c => c.id)).size === C.length && new Set(C.map(c => c.quien)).size === C.length, C.length + ' charlas, cada una con su identificador y su vecino');
for (const c of C) {
  const N = c.nodos, vistos = new Set(); if (!N.inicio) malo.push(c.id + ': sin inicio');
  const ir = (k, ef, ruta) => {
    const n = N[k]; vistos.add(k); if (!n) return malo.push(c.id + ': falta el nodo ' + k); if (n.dice.length > 230) malo.push(c.id + '/' + k + ': muy largo'); if (n.fin) { if (!ef || !HUELLAS.includes(ef.huella)) malo.push(c.id + '/' + k + ': termina sin huella'); if (!c.luego[k]) malo.push(c.id + '/' + k + ': el vecino no lo recuerda'); return; }
    if (!n.op || !n.op.length || n.op.length > 4) return malo.push(c.id + '/' + k + ': opciones'); if (n.op.every(o => o.si)) malo.push(c.id + '/' + k + ': sin salida para quien no tiene hojas');
    for (const o of n.op) { if (o.ef && o.ef.hojas < 0 && !(o.si && o.si.hojas >= -o.ef.hojas)) malo.push(c.id + '/' + k + ': cobra sin preguntar'); if (!ruta.includes(o.a)) ir(o.a, o.ef || ef, [...ruta, o.a]); }
  };
  ir('inicio', null, ['inicio']); for (const k in N) if (!vistos.has(k)) malo.push(c.id + ': nadie llega a ' + k);
}
ok(!malo.length, 'toda ruta llega a un final con huella, y el vecino la recuerda', malo.length ? malo : undefined);

const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.css': 'text/css' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIR, path.normalize(p)); fs.stat(f, (e, s) => { if (e || !s.isFile() || !f.startsWith(DIR)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const URL0 = 'http://127.0.0.1:' + srv.address().port + '/';
const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] }), errores = [];
const pagina = async (guardado, cola = '') => { const c = await b.newContext({ viewport: { width: 412, height: 860 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await c.newPage(); p.on('pageerror', e => errores.push(e.message)); await p.addInitScript(g => { try { if (!localStorage.getItem('juegaencicla.v1')) localStorage.setItem('juegaencicla.v1', JSON.stringify(g)); } catch { } }, guardado); await p.goto(URL0 + cola); await p.waitForFunction(() => window.JE && JE.ready, null, { timeout: 60000 }); return p; };
const espera = (p, f, a, ms = 90000) => p.waitForFunction(f, a, { timeout: ms, polling: 120 }).then(() => true, () => false);
try {
  console.log('2) Un solo mapa');
  const jugo = { profile: 1, viaje1: 1 }, viejo = await pagina({ v: 1, settings: { mapa: 'pixel', gfx: 'pixel', seen: jugo } }), v = await viejo.evaluate(() => { UI.go('sHome'); UI.renderMas(); return { gfx: Save.data.settings.gfx, modo: Mapa.modo(), sel: document.querySelectorAll('[data-mapa],#mapaPortada').length, niveles: [...document.querySelectorAll('[data-nivel]')].map(x => x.textContent + (x.classList.contains('on') ? '*' : '')).join(' ') }; });
  ok(v.gfx === '3d' && v.modo === '3d' && !v.sel, 'un guardado en pixel pasa al valle único y ya no hay que escoger mapa', v); ok(v.niveles === 'Automático* Ahorro Bajo Medio Alto', 'Más › Detalle del valle'); await viejo.context().close();
  const ahorro = await pagina({ v: 1, settings: { mapa: '2d', seen: jugo } }); ok(await ahorro.evaluate(() => Mapa.modo() === '2d' && Mapa.nivel() === 'ahorro'), 'quien jugaba en el dibujado sigue en ahorro'); await ahorro.context().close();

  console.log('3) Cinco técnicas, un cuadro');
  const p = await pagina({ v: 1, settings: { seen: jugo } }, '?mapa=3d'); await p.click('#bPlay'); ok(await espera(p, () => window.ENCICLA3D && ENCICLA3D.estado.capa === 'ciudad' && ENCICLA3D.cuadros > 5 && !Game.paused), 'el valle entra');
  await p.evaluate(() => { const M = Game.mode, v = Trama.personajes().find(q => q.id === 'luz'), R = M.ride; R.p.x = v.x + 6; R.p.y = v.y + 14; R.p.v = 0; R.cam.x = R.p.x; R.cam.y = R.p.y; window.__pon = setInterval(() => { JE.efx.polvo(R.p.x, R.p.y, 3); JE.efx.timbre(R.p.x, R.p.y); }, 60); });
  ok(await espera(p, () => { const H = ENCICLA3D.hibrido; return ENCICLA3D.estado.capa === 'ciudad' && !Game.paused && H.fuerzas.g.instanceCount > 0 && H.signos.quiere.m.count > 0 && H.luces.m.count > 0 && ENCICLA3D.actores.gente.m.count > 0; }), 'a la vez: vecinos y ciudad en 3D, fuerzas dibujadas, señales de vector y tableros de pixel');
  const tec = await p.evaluate(() => { const H = ENCICLA3D.hibrido, q = H.luces.m; return { fuerzas: H.fuerzas.g.instanceCount, senales: Object.entries(H.signos).filter(([, g]) => g.m.visible).map(e => e[0]), tableros: q.count, texturaDuros: q.material.uniforms.tL.value.magFilter === 1003, err: [...ENCICLA3D.actores.errores] }; }); ok(tec.texturaDuros && !tec.err.length, 'el pixel se muestra sin suavizar y nada falla', tec);
  const cuenta = await p.evaluate(() => { const H = ENCICLA3D.hibrido, L = JE.map.stations, s = Game.mode.ride.sim, cerca = ENCICLA3D.actores.tableros.map(t => t[3]); return { dato: Array.from(H.dato.array.slice(0, H.luces.m.count * 4)).filter((_, i) => i % 4 === 0), cerca, sim: !!s, n: L.length }; }); ok(cuenta.dato.length && cuenta.dato.every(v => cuenta.cerca.includes(v)), 'el tablero dice las bicis que hay de verdad en la simulación', cuenta.dato);
  if (CAPTURAS) await p.screenshot({ path: path.join(OUT, 'mundo-unico-1.png') }); await p.evaluate(() => clearInterval(__pon));

  console.log('4) Una decisión que queda');
  await p.evaluate(() => { Save.data.stats.leaves = 20; Charlas.abrir(Game.mode, Charlas.de('luz')); }); const t1 = await p.evaluate(() => Game.mode.t); await p.waitForTimeout(400);
  ok(await p.evaluate(t => Game.paused && Game.mode.t === t && document.activeElement.dataset.op === '0' && !!document.getElementById('chV').offsetParent, t1), 'al conversar el juego espera y la primera opción tiene el foco');
  const cajas = await p.evaluate(() => [...document.querySelectorAll('#chV button')].map(x => Math.round(x.getBoundingClientRect().height))); ok(Math.min(...cajas) >= 44 && await p.evaluate(() => { const r = document.getElementById('chV').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && r.top > 0; }), 'todo cabe en el celular, con botones de 44 px o más', cajas);
  await p.keyboard.press('Escape'); ok(await p.evaluate(() => !Charlas.act && !Game.paused && !Charlas.d().hechas['luz-anden']), 'salir no gasta la decisión');
  await p.evaluate(() => Charlas.abrir(Game.mode, Charlas.de('luz'))); const pts = await p.evaluate(() => Game.mode.score); await p.keyboard.press('1'); await p.keyboard.press('2');
  const fin = await p.evaluate(() => ({ h: Charlas.d().hechas['luz-anden'], pts: Game.mode.score, saludo: Trama.personajes().find(q => q.id === 'luz').saludo })); ok(fin.h && fin.h.huella === 'banca' && fin.pts === pts + 40 && /banca/i.test(fin.saludo), 'con el teclado: preguntar, decidir, y Doña Luz lo recuerda', fin);
  await p.keyboard.press('1'); ok(await espera(p, () => ENCICLA3D.hibrido.huellas.banca.m.count === 1 && !Game.paused, null, 20000), 'la banca queda puesta en el valle');
  ok(await p.evaluate(s => !Charlas.de('luz') && Charlas.aplicar(Game.mode, Charlas.lista()[0], { hojas: 50, huella: 'jardin' }, 'jardin') === false && Game.mode.score === s && Save.data.stats.leaves === 20, fin.pts), 'no se premia dos veces');
  const cobro = await p.evaluate(() => { const h = hojas(), c = Charlas.de('jhon'); Charlas.abrir(Game.mode, c); Charlas.escoger(2); Charlas.cerrar(); return [h, hojas(), Charlas.d().hechas[c.id].huella]; }); ok(cobro[0] - cobro[1] === 5 && cobro[2] === 'taller', 'lo que cuesta hojas las cobra una vez', cobro);
  const mando = await p.evaluate(async () => { const f = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))), G = { connected: true, id: 'x', axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) }; navigator.getGamepads = () => [G]; const c = Charlas.de('santi'); JE.mando.arrancar(); await f(); await f(); Charlas.abrir(Game.mode, c); await f(); const oprime = async b => { const de = document.activeElement, k = Charlas.act && Charlas.act.k; G.buttons[b] = { pressed: true, value: 1 }; for (let i = 0; i < 60 && document.activeElement === de && (Charlas.act && Charlas.act.k) === k; i++) await new Promise(requestAnimationFrame); G.buttons[b] = { pressed: false, value: 0 }; await f(); await f(); }; await oprime(13); const op = document.activeElement.dataset.op; await oprime(0); const k = Charlas.act && Charlas.act.k; await oprime(1); const libre = !Charlas.act && !Game.paused; navigator.getGamepads = () => []; return { op, k, libre }; }); ok(mando.op === '1' && mando.k === 'mural' && mando.libre, 'con control de consola: la cruceta escoge, A decide y B sale', mando);
  const pocas = await p.evaluate(() => { Save.data.spent = Save.data.stats.leaves; Charlas.abrir(Game.mode, Charlas.de('marleny')); const d = [...document.querySelectorAll('#chV [data-op]')].map(x => x.disabled); Charlas.escoger(2); const k = Charlas.act.k; Charlas.cerrar(); return { d, k }; }); ok(pocas.d.join() === 'false,false,true' && pocas.k === 'inicio', 'sin hojas, esa opción se ve pero no se puede escoger', pocas);

  console.log('5) El plano');
  const pl = await p.evaluate(async () => { const c = document.createElement('canvas'); c.width = 400; c.height = 400; const g = c.getContext('2d'), M = JE.map, X = M.stations[40].x - 1500, Y = M.stations[40].y - 1500; let n = 0; while (!Plano.dib(g, 0, 0, 400, 400, X, Y, 400 / 3000, 2) && n < 60) n++; const d = g.getImageData(0, 0, 400, 400).data, C = new Set(); for (let i = 0; i < d.length; i += 4) C.add(d[i] >> 3 << 10 | d[i + 1] >> 3 << 5 | d[i + 2] >> 3); const t = performance.now(); for (let i = 0; i < 20; i++) Plano.dib(g, 0, 0, 400, 400, X, Y, 400 / 3000, 2); return { pasadas: n, colores: C.size, msRepetido: +((performance.now() - t) / 20).toFixed(2), teselas: Plano.C.size, max: Plano.MAX }; });
  ok(pl.pasadas < 60 && pl.colores > 8 && pl.teselas <= pl.max, 'el plano completa sus teselas y no guarda más de las que debe', pl);
  await p.evaluate(() => { Game.mode.ride.big = true; }); await p.waitForTimeout(700); if (CAPTURAS) await p.screenshot({ path: path.join(OUT, 'mundo-unico-2.png') }); await p.evaluate(() => { Game.mode.ride.big = false; });
  const g0 = await p.evaluate(() => Save.data.charlas && JSON.parse(localStorage.getItem('juegaencicla.v1')).charlas); await p.reload(); await p.waitForFunction(() => window.JE && JE.ready); ok(g0 && await p.evaluate(() => Charlas.d().hechas['luz-anden'].huella === 'banca' && Charlas.huellas().length === 3), 'al volver a abrir, las decisiones siguen');
  ok(!errores.length && !(await p.evaluate(() => JE.errors.length)), 'sin errores', errores);
} catch (e) { ok(false, 'la prueba se cayó: ' + e.message.slice(0, 300)); } finally { await b.close(); srv.close(); }
console.log(fallas ? '✗ ' + fallas + ' fallas' : 'OK el mundo único'); process.exit(fallas ? 1 : 0);
