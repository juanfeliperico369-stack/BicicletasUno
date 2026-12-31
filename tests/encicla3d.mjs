#!/usr/bin/env node
/* Prueba del mapa 3D de Juega EnCicla (dist/web, de node tools/build.js). Es honesta: entra por los botones del juego (▶ Jugar,
   🏆 Escalafón, el nivel y ▶ Jugar), maneja con el teclado, espera por estado (nunca por tiempo) y no mueve al jugador a mano.
   Comprueba:
   - que es un solo juego: una página, un nombre, un ícono, y el 3D como opción del mapa, que se cambia en plena partida; sin
     escogerlo no se descarga nada suyo, y si no llega se sigue con el mapa dibujado;
   - el mapa jugable es el valle 3D, y nada del 2D queda encima del jugador (el lienzo del juego es transparente donde estás);
   - las dos carreras de las ciclorrutas corren en el valle 3D, con la cámara detrás;
   - (13‑dic, B2) la Carrera 3D es el sin fin de Run Scooter: sus 4 carriles, sus obstáculos y su bot, en la calle de verdad;
   - sin «Orbe» ni «Run City» a la vista, sin errores y con el guardado de siempre (juegaencicla.v1).
   - (12‑dic, B1) en la ciudad se choca con el valle: las calles angostas y las laderas se recorren con el dedo sin quedar
     atrapado, y una reja de colegio no se atraviesa (tests/fisica3d.mjs).
   Uso: node tests/encicla3d.mjs [--capturas] [--solo-mapa | --solo-fisica | --solo-bici | --solo-carreras]   (antes: node tools/build.js) */
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { probarFisica } from './fisica3d.mjs';
import { probarBici } from './bici3d.mjs';

const require = createRequire(import.meta.url), { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), DIR = path.join(ROOT, 'dist', 'web');
const OUT = path.join(ROOT, 'tests', 'out'), CAPTURAS = process.argv.includes('--capturas'), SOLO_FISICA = process.argv.includes('--solo-fisica'), SOLO_CARRERAS = process.argv.includes('--solo-carreras'), SOLO_BICI = process.argv.includes('--solo-bici'), SOLO_MAPA = process.argv.includes('--solo-mapa'); fs.mkdirSync(OUT, { recursive: true });
let fallas = 0; const ok = (c, m, extra) => { console.log((c ? '  ✓ ' : '  ✗ ') + m + (extra !== undefined ? ' ' + JSON.stringify(extra) : '')); if (!c) fallas++; };
const t0 = Date.now(), seg = () => ((Date.now() - t0) / 1000).toFixed(0) + ' s';
if (!fs.existsSync(path.join(DIR, 'e3d', 'encicla3d.js'))) { console.error('✗ falta el mapa 3D en dist/web: node tools/build.js'); process.exit(1); }

console.log('1) Un solo juego: una página, un nombre y el 3D como opción');
const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
ok(/<title>Juega EnCicla<\/title>/.test(html) && !/EnCicla 3D<\/(title|h1)>|e3d-marca/.test(html), 'la página se llama «Juega EnCicla», sin edición aparte');
ok(/<meta name="valle3d" content="e3d\/encicla3d\.js">/.test(html) && !/<script[^>]*\bsrc=/.test(html), 'la página sabe dónde está el mapa 3D y no carga nada suyo por su cuenta');
const man = JSON.parse(fs.readFileSync(path.join(DIR, 'manifest.webmanifest'), 'utf8'));
ok(man.name === 'Juega EnCicla' && !fs.existsSync(path.join(DIR, '3d', 'manifest.webmanifest')), 'una sola app instalable', { manifiesto: man.name });
const capa = fs.readdirSync(path.join(DIR, 'e3d')).map(f => fs.readFileSync(path.join(DIR, 'e3d', f), 'utf8')).join('\n');
const textos = [...capa.matchAll(/(['"`])((?:(?!\1)[^\\\n]|\\.){3,})\1/g)].map(m => m[2]).filter(t => /\s/.test(t) && !/^[.#\w-]+[{:\s]/.test(t));
ok(!textos.some(t => /Orbe|Run City/i.test(t)), 'la capa 3D no le muestra «Orbe» ni «Run City» al jugador', textos.filter(t => /Orbe|Run City/i.test(t)).slice(0, 3));

/* un servidor de la carpeta, como GitHub Pages */
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.css': 'text/css', '.woff2': 'font/woff2' };
const pedidos = []; let sin3D = false;
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  if (/\/(e3d|motor)\//.test(p)) { pedidos.push(p); if (sin3D) { r.writeHead(404); r.end(); return; } }
  const f = path.join(DIR, path.normalize(p).replace(/^(\.\.[/\\])+/, ''));
  if (!f.startsWith(DIR)) { r.writeHead(403); r.end(); return; }
  fs.stat(f, (e, st) => { if (e || !st.isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream', 'content-length': st.size }); fs.createReadStream(f).pipe(r); });
});
await new Promise(res => srv.listen(0, '127.0.0.1', res));
const URL0 = 'http://127.0.0.1:' + srv.address().port + '/';

const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const p = await ctx.newPage(), errores = [];
p.on('pageerror', e => errores.push('pageerror: ' + e.message)); p.on('console', m => { if (m.type() === 'error') errores.push('console: ' + m.text().slice(0, 300)); });
const foto = async n => { if (CAPTURAS) await p.screenshot({ path: path.join(OUT, 'encicla3d-' + n + '.png') }); };
const espera = (fn, arg, ms = 240000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 250 }).then(() => true, () => false);
const aLaVista = () => p.evaluate(() => /Orbe|Run City/i.test(document.body.innerText));
const tam = sel => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), visible: !!e.offsetParent }; }, sel);
/* salir por la pausa (⏸ → Terminar): vuelves a los menús de siempre y el valle se esconde */
const salir = async () => {
  /* si la carrera se acaba sola justo al ir a pausar, ya no hay pausa que oprimir: vale solo si de verdad está el resultado en pantalla */
  const acabada = () => p.evaluate(() => !Game.mode && !!document.getElementById('sResult').offsetParent);
  if (!(await acabada())) try { await p.click('#bPause', { timeout: 10000 }); await p.click('#pEnd', { timeout: 10000 }); } catch (e) { if (!(await acabada())) throw e; }
  return espera(() => !ENCICLA3D.activo && !document.getElementById('sGame').offsetParent && !!(document.getElementById('sResult').offsetParent || document.getElementById('sHome').offsetParent), null, 20000);
};
/* esquivar como una persona: mira lo que viene por su carril en la Carrera de la ciclorruta (lo malo: todo salvo hojas, regalos y
   rampas) y, si algo viene a menos de 18 m, se pasa con ⬅ o ➡ a un carril libre. Solo oprime teclas */
let esquivando = false;
const esquivar = async () => {
  esquivando = true;
  while (esquivando) {
    const k = await p.evaluate(() => {
      const s = Game.mode && Game.mode.sub; if (!s || s.done || !Array.isArray(s.objetos) || Game.paused) return null;
      const yo = s.carril, m = s.metros, malo = o => !o.resuelto && !['hoja', 'regalo', 'rampa'].includes(o.k);
      const viene = c => s.objetos.some(o => malo(o) && Math.abs(o.c - c) < 0.5 && o.z > m && o.z < m + 18);
      if (!viene(yo)) return null;
      for (const c of [yo - 1, yo + 1]) if (c >= -1 && c <= 1 && !viene(c)) return c < yo ? 'ArrowLeft' : 'ArrowRight';
      return null;
    }).catch(() => null);
    if (k) await p.keyboard.press(k);
    await p.waitForTimeout(80);
  }
};
/* (13‑dic) la Carrera 3D es el sin fin de Run Scooter: un choque te tumba y la carrera se acaba. Se juega como una persona que mira la
   calle: lo que haría el bot de Run Scooter (ENCICLA3D.sinFin.pensar) se oprime con las teclas de siempre (⬅ ➡ ⬆ ⬇ y Shift, el ⚡) */
const esquivarRS = async () => {
  esquivando = true;
  const TECLA = { L: 'ArrowLeft', R: 'ArrowRight', U: 'ArrowUp', D: 'ArrowDown', K: 'ArrowDown', B: 'ShiftLeft' };
  while (esquivando) {
    const k = await p.evaluate(() => { const s = Game.mode && Game.mode.sub; return !s || s.done || Game.paused || !ENCICLA3D.sinFin ? null : ENCICLA3D.sinFin.pensar(); }).catch(() => null);
    if (TECLA[k]) await p.keyboard.press(TECLA[k]);
    await p.waitForTimeout(60);
  }
};
const alEscalafon = async () => {
  if (await p.evaluate(() => !!document.getElementById('sResult').offsetParent)) await p.click('#bEsc');
  if (await p.evaluate(() => !!document.getElementById('sCover').offsetParent)) await p.click('#bOficios');   // desde la portada (--solo-carreras)
  await p.waitForSelector('#sHome', { state: 'visible', timeout: 10000 });
  /* la primera vez que se entra al Escalafón, el juego pide crear el personaje: se acepta como lo haría una persona */
  if (await p.evaluate(() => !(Save.data.settings.seen && Save.data.settings.seen.profile))) { await p.click('#avOk'); await p.waitForSelector('#modal', { state: 'hidden', timeout: 10000 }); }
  await p.click('#tabs button[data-tab="ruta"]');
};
const Z_NORTE = (6.46 - 6.015) * 110574;   // el norte del valle (src/3d/mundo3d.js): la escena va en metros desde ahí

/* el mapa se cambia en la pausa y la partida sigue: el mismo modo, el mismo puntaje y el mismo sitio */
async function probarMapas() {
  console.log('3b) Cambiar de mapa en plena partida');
  const donde = () => p.evaluate(() => { const M = Game.mode, P = M.ride.p; M._marca = M._marca || Math.random(); return { marca: M._marca, x: P.x / PXM, y: P.y / PXM, choca: M.ride.blocked(P.x, P.y, M.ride.stats_().r), capa: ENCICLA3D.estado.capa, valle: getComputedStyle(document.getElementById('e3d')).display, gfx: GFX() }; });
  const cambiar = async k => { await p.click('#bPause'); await p.click('#pMapa [data-mapa="' + k + '"]'); await p.click('#pGo'); await espera(m => !Game.paused && Mapa.modo() === m && (m === '3d') === (ENCICLA3D.estado.capa === 'ciudad'), k, 60000); return donde(); };
  const a = await donde(), d = await cambiar('2d'), x = await cambiar('pixel'), t = await cambiar('3d'), cerca = (q, w) => Math.hypot(q.x - w.x, q.y - w.y) < 110;
  ok(d.marca === a.marca && d.capa === null && d.valle === 'none' && d.gfx === '3d' && !d.choca && cerca(a, d), 'de 3D a dibujado: la misma partida, sin quedar metido en una pared', d);
  ok(x.marca === a.marca && x.gfx === 'pixel' && x.valle === 'none', 'a pixel', { gfx: x.gfx });
  ok(t.marca === a.marca && t.capa === 'ciudad' && t.valle === 'block' && cerca(d, t), 'y de vuelta al 3D', { capa: t.capa });
  /* otra persona, con el mapa dibujado: no se pide ni un archivo del 3D; y si el 3D no llega, se sigue jugando en el dibujado */
  const c2 = await b.newContext({ viewport: { width: 412, height: 860 }, serviceWorkers: 'block' }), q = await c2.newPage(), n0 = pedidos.length;
  await q.goto(URL0 + '?mapa=2d'); await q.waitForFunction(() => window.JE && JE.ready); await q.click('#bPlay'); await q.waitForFunction(() => Game.mode && Game.mode.t > 0.5);
  ok(pedidos.length === n0 && await q.evaluate(() => !window.ENCICLA3D), 'con el mapa dibujado no se descarga nada del 3D');
  sin3D = true; await q.evaluate(() => Mapa.poner('3d')); const t1 = await q.evaluate(() => Game.mode.t);
  const sigue = await q.waitForFunction(t => Mapa.estado === 'falla' && Mapa.modo() === '2d' && !Game.paused && Game.mode.t > t + 0.3, t1, { timeout: 20000 }).then(() => true, () => false);
  ok(sigue, 'si los archivos del 3D no llegan, la partida sigue en el mapa dibujado'); sin3D = false;
  await q.evaluate(() => Mapa.poner('3d')); ok(await q.waitForFunction(() => window.ENCICLA3D && ENCICLA3D.estado.capa === 'ciudad' && !Game.paused, null, { timeout: 120000 }).then(() => true, () => false), 'y al escogerlo otra vez, entra');
  await c2.close();
}

try {
  console.log('2) La portada de siempre, con el Escalafón');
  /* la física y la bici se manejan como quien ya jugó: sin el primer viaje (que empieza a pie; lo cubre tests/auditoria.mjs) y saliendo de
     su municipio, donde hay rejas de colegio cerca */
  if (!SOLO_MAPA && !SOLO_CARRERAS) await p.addInitScript(() => { try { if (!localStorage.getItem('juegaencicla.v1')) localStorage.setItem('juegaencicla.v1', JSON.stringify({ v: 1, settings: { seen: { profile: 1, viaje1: 1 } } })); } catch { } });
  await p.goto(URL0 + '3d/'); ok(await espera(() => window.JE && JE.ready, null, 90000), 'la dirección de antes (/3d/) abre el juego con el 3D escogido (' + seg() + ')', p.url().replace(URL0, '/'));
  const portada = await p.evaluate(() => ({ titulo: document.title, h1: [...document.querySelectorAll('#sCover h1')].map(h => h.textContent).join(' '), visible: !!document.getElementById('sCover').offsetParent, mapas: [...document.querySelectorAll('#mapaPortada [data-mapa]')].map(b => b.textContent + (b.classList.contains('on') ? '*' : '')).join(' ') }));
  ok(portada.visible && portada.titulo === 'Juega EnCicla' && portada.mapas === '3D* Dibujado Pixel', 'la portada deja escoger el mapa: 3D, dibujado o pixel', portada);
  const play = await tam('#bPlay'), esc = await tam('#bOficios');
  ok(play && play.visible && esc && esc.visible && Math.min(play.h, esc.h) >= 44, '▶ Jugar y 🏆 Escalafón en la portada, de 44 px o más', { play, esc });
  ok(!(await aLaVista()), 'sin «Orbe» ni «Run City» en la portada');
  await foto('1-portada');

  if (!SOLO_CARRERAS) {
  console.log('3) ▶ Jugar: el modo libre en el valle 3D');
  await p.click('#bPlay');
  const enValle = await espera(() => window.ENCICLA3D && (ENCICLA3D.error || (ENCICLA3D.estado && ENCICLA3D.estado.capa === 'ciudad' && ENCICLA3D.cuadros > 40 && !Game.paused)));
  const e3 = await p.evaluate(() => ({ error: ENCICLA3D.error, capa: ENCICLA3D.estado && ENCICLA3D.estado.capa, cuadros: ENCICLA3D.cuadros, libre: !!(Game.meta && Game.meta.free) }));
  ok(enValle && !e3.error && e3.capa === 'ciudad' && e3.libre, 'el modo libre se juega en el valle 3D (' + seg() + ')', e3);
  ok(!(await aLaVista()), 'sin «Orbe» ni «Run City» mientras carga ni al jugar');
  /* nada del 2D encima: donde estás, el lienzo del juego está vacío (el ciclista es el de 3D) */
  const encima = await p.evaluate(Z_NORTE => {
    const R = Game.mode.ride, q = R.w2s(R.p.x, R.p.y), cv = document.getElementById('cv'), k = cv.width / cv.clientWidth, r = Math.round(8 * k);
    const d = cv.getContext('2d').getImageData(Math.round(q.x * k) - r, Math.round(q.y * k) - r, 2 * r, 2 * r).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 8) n++;
    const J = ENCICLA3D.actores.jug, pos = J && J.modelo.raiz.position, kk = typeof PXM !== 'undefined' ? PXM : 1.6;
    return { px: n, x: Math.round(q.x), y: Math.round(q.y), jugador3D: !!(J && J.modelo.raiz.visible && J.modelo.raiz.parent), pos: pos && [pos.x, pos.z].map(Math.round), esperado: [R.p.x / kk, R.p.y / kk - Z_NORTE].map(Math.round), llamadas: ENCICLA3D.mundo.render.info.render.calls };
  }, Z_NORTE);
  ok(encima.px === 0 && encima.x > 0 && encima.x < 412 && encima.y > 0 && encima.y < 860, 'nada del 2D pintado encima de ti: el lienzo del juego está vacío donde estás', encima);
  ok(encima.jugador3D && Math.hypot(encima.pos[0] - encima.esperado[0], encima.pos[1] - encima.esperado[1]) <= 2 && encima.llamadas > 15, 'tú eres el ciclista 3D, donde dice el juego', { pos: encima.pos, esperado: encima.esperado, llamadas: encima.llamadas });
  await foto('2-libre');
  /* manejar con el teclado: el juego te mueve, y el ciclista 3D va contigo */
  const antes = await p.evaluate(() => ({ x: Game.mode.ride.p.x, y: Game.mode.ride.p.y }));
  await p.keyboard.down('ArrowUp');
  const anduvo = await espera(a => { const P = Game.mode.ride.p; return Math.hypot(P.x - a.x, P.y - a.y) > 24; }, antes, 30000);
  await p.keyboard.up('ArrowUp');
  const sigue = await p.evaluate(Z_NORTE => { const R = Game.mode.ride, J = ENCICLA3D.actores.jug.modelo.raiz.position, k = typeof PXM !== 'undefined' ? PXM : 1.6; return { m: +Math.hypot(J.x - R.p.x / k, J.z - (R.p.y / k - Z_NORTE)).toFixed(2) }; }, Z_NORTE);
  ok(anduvo && sigue.m < 2, 'con ⬆ el ciclista avanza por el valle y el 3D lo sigue (menos de 2 m de diferencia)', sigue);
  await foto('3-manejando');
  if (!SOLO_FISICA && !SOLO_BICI) await probarMapas();
  if (!SOLO_BICI && !SOLO_MAPA) await probarFisica({ p, ctx, ok, espera, foto, Z_NORTE });
  if (!SOLO_FISICA && !SOLO_MAPA) await probarBici({ p, ctx, ok, espera, foto, Z_NORTE });
  ok(await salir(), 'al terminar vuelves a los menús de siempre y el valle se esconde');
  }

  for (const [rol, nombre, tipo] of SOLO_FISICA || SOLO_BICI || SOLO_MAPA ? [] : [['run3d', 'Run EnCicla 3D', 'Carrera 3D'], ['ciclovia', 'Carrera de la ciclorruta', 'Carrera de la ciclorruta']]) {
    console.log('4) ' + nombre + ', desde el Escalafón');
    await alEscalafon();
    const boton = `button[data-juego="${rol}"][data-lv="1"]`, seccion = '#tab-ruta details.ruta-sec[data-sec="accion"]';
    if (!(await p.isVisible(boton)) && (await p.$(seccion)) && !(await p.$eval(seccion, d => d.open))) await p.click(seccion + ' > summary');   // «🏁 Carreras y acción», plegada
    /* un choque acaba la partida (o tres, en la ciclorruta), y en una máquina lenta el que esquiva alcanza tarde: perder así es del
       juego, no una falla, y se vuelve a empezar, máximo tres veces. Todo lo demás sigue siendo falla */
    let c, corre, cambia, avanza, esquiva;
    for (let vez = 1; ; vez++) {
      if (vez > 1) { await alEscalafon(); if (!(await p.isVisible(boton))) await p.click(seccion + ' > summary'); }
      await p.click(boton); await p.click('#bGo');
      corre = await espera(t => window.ENCICLA3D && ENCICLA3D.estado.capa === 'carrera' && ENCICLA3D.carrera && ENCICLA3D.carrera.tipo === t && ENCICLA3D.carrera.d > 25 && !Game.paused, tipo);
      c = await p.evaluate(() => Object.assign({ jugador3D: !!(ENCICLA3D.actores.jug && ENCICLA3D.actores.jug.modelo.raiz.visible) }, ENCICLA3D.carrera));
      esquiva = rol === 'run3d' ? esquivarRS() : null;
      const carrilDe = () => p.evaluate(() => { const s = Game.mode && Game.mode.sub; return s ? (s.lane != null ? s.lane : s.carril) : null; });
      const carril0 = await carrilDe();
      await p.keyboard.press(carril0 > -1 ? 'ArrowLeft' : 'ArrowRight');
      cambia = carril0 != null && await espera(c0 => { const s = Game.mode.sub, c = s.lane != null ? s.lane : s.carril; return c !== c0; }, carril0, 10000);
      if (!esquiva) esquiva = esquivar();
      const lejos = await p.evaluate(() => ENCICLA3D.carrera ? ENCICLA3D.carrera.d : null);
      avanza = lejos != null && await espera(d => ENCICLA3D.carrera.d > d + 20, lejos, 60000);
      if ((cambia && avanza) || vez === 3 || !(await espera(() => !Game.mode && !!document.getElementById('sResult').offsetParent, null, 4000))) break;
      esquivando = false; await esquiva; console.log('     se chocó y la carrera se acabó: va otra vez (' + vez + ')');
    }
    ok(corre && c.ruta >= 2 && c.largo > 100 && c.jugador3D, nombre + ': corre en el valle 3D por su ruta, contigo en 3D (' + seg() + ')', c);
    ok(cambia, nombre + ': con ⬅ ➡ cambias de carril');
    ok(avanza, nombre + ': la carrera avanza por la ciclorruta');
    await foto('4-' + rol);
    if (rol === 'ciclovia') {
      /* (10‑dic) si el valle falla mientras la carrera espera su tramo, la carrera sigue en 2D y no queda en pausa para siempre: se
         simula que el tramo no ha llegado (la carrera se pausa y espera) y que después el valle falla */
      await p.evaluate(() => { const M3 = ENCICLA3D.mundo; M3._armado0 = M3.armado; M3._asegurar0 = M3.asegurar; M3.armado = () => false; M3.asegurar = () => new Promise(r => { window.__soltarValle = r; }); });
      const pausada = await espera(() => Game.paused, null, 10000);
      await p.evaluate(() => { ENCICLA3D.mundo.error = new Error('prueba: el valle falló'); });
      const suelta = await espera(() => { const c = document.getElementById('e3dCarga'); return !Game.paused && (!c || c.style.display === 'none'); }, null, 10000);
      await p.evaluate(() => { const M3 = ENCICLA3D.mundo; M3.armado = M3._armado0; M3.asegurar = M3._asegurar0; M3.error = null; if (window.__soltarValle) window.__soltarValle(); });
      ok(pausada && suelta, nombre + ': si el valle falla mientras espera su tramo, la carrera sigue (sin quedar en pausa)', { pausada, suelta });
    }
    if (esquiva) { esquivando = false; await esquiva; ok(await p.evaluate(() => !Game.mode.sub || !Game.mode.sub.done), nombre + ': esquivando, la carrera sigue hasta salir'); }
    ok(await salir(), nombre + ': al salir, el valle se esconde');
  }

  console.log('5) Sin errores y con el guardado de siempre');
  const fin = await p.evaluate(() => ({ je: (JE.errors || []).slice(0, 6), claves: Object.keys(localStorage), guardado: (() => { try { return !!JSON.parse(localStorage.getItem('juegaencicla.v1')); } catch { return false; } })(), ms: +ENCICLA3D.ms.toFixed(1) }));
  ok(!errores.length && !fin.je.length, 'sin errores en la consola ni en el juego', errores.slice(0, 6).concat(fin.je));
  ok(fin.guardado && fin.claves.every(k => k.startsWith('juegaencicla')), 'el guardado es juegaencicla.v1, el de EnCicla (nada nuevo en el almacenamiento)', fin.claves);
  console.log('     cuadro 3D de la ciudad: ' + fin.ms + ' ms en promedio (WebGL por software)');
} catch (e) { ok(false, 'la prueba se detuvo: ' + e.message.split('\n')[0]); await foto('error').catch(() => {}); }
await b.close(); srv.close();
console.log(fallas ? '\n✗ ' + fallas + ' FALLAS (' + seg() + ')' : '\n✓ Mapa 3D: todo en verde (' + seg() + ')');
process.exit(fallas ? 1 : 0);
