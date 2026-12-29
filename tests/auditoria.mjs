#!/usr/bin/env node
/* Lo que encontró la auditoría de la 5.0.1 y ya se arregló, para que no vuelva; y la luz del mapa 3D (la ciudad proyecta sombra, los sombreadores
   compilan en las tres calidades y el acabado suelta sus pasos en un equipo lento).
   Uso: node tests/auditoria.mjs [--solo-juego | --solo-luz]   (antes: node tools/build.js) */
import { createRequire } from 'node:module'; import { servir } from './servidor-web.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'); let fallas = 0; const ok = (c, m, x) => { console.log((c ? '  ✓ ' : '  ✗ ') + m + (x !== undefined && !c ? ' ' + JSON.stringify(x) : '')); if (!c) fallas++; };
const solo = k => process.argv.includes('--solo-' + k), s = await servir(), b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
async function abrir(q, tacto = true) { const c = await b.newContext({ viewport: { width: 412, height: 860 }, isMobile: tacto, hasTouch: tacto }), p = await c.newPage(), err = []; p.on('pageerror', e => err.push(e.message)); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning' && /THREE|INVALID_|shader error/i.test(m.text())) err.push(m.text().slice(0, 400)); }); await p.goto(s.url + q); await p.waitForFunction(() => window.JE && JE.ready, null, { timeout: 60000 }); return { p, c, err }; }

async function juego() {
  console.log('1) Lo que arregló la auditoría');
  const { p, c, err } = await abrir('?fecha=2026-12-25T10:00&mapa=2d&viaje=no');
  const fest = await p.evaluate(() => [Cal.resumen().txt || String(Cal.resumen()), Cal.open(Cal.now())]); ok(fest[1] === false && /festivo/i.test(fest[0]), 'el 25 de diciembre EnCicla está cerrada y la portada lo dice', fest);
  const reto = await p.evaluate(() => { const f = [], b0 = UI.brief; UI.brief = (a, t, o) => f.push([a, t, o.nov.id, o.seed]); UI.reto(); const e = Save.data.stars, x = Save.data.xp; Save.data.stars = { usuario: [3, 3, 3], anfitrion: [3, 3, 3] }; Save.data.xp = 9999; UI.reto(); Save.data.stars = e; Save.data.xp = x; UI.brief = b0; return f.map(q => JSON.stringify(q)); });
  ok(reto.length === 2 && reto[0] === reto[1], 'el reto del día es el mismo para quien empieza y para quien va adelante', reto);
  const imp = await p.evaluate(() => { const q = JSON.parse(JSON.stringify(Save.data)); q.settings = null; q.stats.km = '12.5'; q.history = [{ d: 1, m: 'usuario', t: '<img src=x onerror=window.PWN=1>', s: 5, st: 1 }]; Save.importText(JSON.stringify(q)); UI.go('sHome'); UI.setTab('parts'); UI.renderParts(); return { pwn: !!window.PWN, s: typeof Save.data.settings, km: Save.data.stats.km, t: Save.data.history[0].t }; }); await p.waitForTimeout(150);
  ok(!imp.pwn && !(await p.evaluate(() => window.PWN)) && imp.s === 'object' && imp.km === 12.5 && !/[<>]/.test(imp.t), 'importar una partida no mete código en la página y repara lo que venía mal', imp);
  const el = await p.evaluate(() => { Game.start('usuario', 0, {}); const M = Game.mode; M.ride.ebike = false; const n = M.plazo(); M.ride.ebike = true; const e = M.plazo(); Game.stop(); return [n, e]; }); ok(el[0] === 60 && el[1] === 30, 'el plazo es de 60 minutos y de 30 en la eléctrica', el);
  await p.evaluate(() => { localStorage.setItem('juegaencicla.v1', '{roto'); Save.save = () => {}; }); await p.reload(); await p.waitForFunction(() => window.JE && JE.ready); ok(await p.evaluate(() => localStorage.getItem('juegaencicla.v1.roto')) === '{roto', 'una partida dañada se aparta en vez de perderse, y el juego abre');
  ok(!err.length, 'sin errores', err.slice(0, 3)); await c.close();

  console.log('2) El primer viaje: prestar, rodar y devolver sin salir del mundo');
  const v = await abrir('?fecha=2026-12-26T02:51&mapa=2d'); await v.p.click('#bPlay'); await v.p.waitForFunction(() => Game.mode && Game.mode.t > 0.3);
  const ini = await v.p.evaluate(() => ({ h: Game.mode.clock, v: Game.mode.ride.p.veh, a: Game.mode.actions().map(a => a.id) })); ok(ini.h >= 540 && ini.h < 560 && ini.v === 'walk' && ini.a.includes('prestar'), 'la primera vez se empieza a pie en una estación abierta, con «Prestar» a la mano', ini);
  const pre = await v.p.evaluate(() => { const M = Game.mode; M.actions().find(a => a.id === 'prestar').fn(); return { v: M.ride.p.veh, w: M.ride.way && M.ride.way.label, b: JE.viaje1.b.name }; }); ok(pre.v === 'bike' && pre.w === pre.b.slice(0, 44), '«Prestar» da la bici y la guía lleva a la estación vecina', pre);
  const dev = await v.p.evaluate(() => { const M = Game.mode, w = JE.viaje1.way; M.ride.p.x = w.x; M.ride.p.y = w.y; M.tick(.1); const d = M.actions().find(a => a.id === 'dock'); if (d) d.fn(); return { d: !!d, v: M.ride.p.veh, sigue: M === Game.mode, visto: Save.data.settings.seen.viaje1, a: M.actions().map(a => a.id) }; }); ok(dev.d && dev.v === 'walk' && dev.sigue && dev.visto && dev.a.includes('mibici'), '«Devolver» deja la bici y se sigue a pie en el mismo mundo', dev);
  await v.p.goBack().catch(() => {}); await v.p.waitForTimeout(300); ok(await v.p.evaluate(() => Game.paused && !document.getElementById('modal').hidden && !!Game.mode), 'el botón atrás pausa, no saca del juego'); ok(!v.err.length, 'sin errores', v.err.slice(0, 3)); await v.c.close();
}

async function luz(cal) {
  const { p, c, err } = await abrir('?viaje=no&fecha=2026-12-28T10:00&mapa=3d&calidad=' + cal); await p.click('#bPlay'); await p.waitForFunction(() => window.ENCICLA3D && ENCICLA3D.activo && ENCICLA3D.cuadros > 6 && !Game.paused, null, { timeout: 120000 });
  /* las cuatro horas y la lluvia: cada una prende sombreadores distintos */
  const r = await p.evaluate(async () => {
    const M = ENCICLA3D.mundo, A = M.acabado, r = M.render, esp = n => new Promise(f => { const c0 = ENCICLA3D.cuadros, i = setInterval(() => { if (ENCICLA3D.cuadros >= c0 + n) { clearInterval(i); f(); } }, 30); }), o = { sol: [] }; A._medir = () => {};
    for (const [h, l] of [[600, 0], [1000, 0], [1250, 1]]) { Game.mode.clock = h; Game.mode.mods.rain = l; M.lluvia = l; await esp(3); o.sol.push([Math.sign(M.sol.position.x - M.sol.target.position.x), +M.sol.intensity.toFixed(2)]); }
    Game.mode.mods.rain = 0; M.lluvia = 0; Game.mode.clock = 600; await esp(3);
    /* la sombra: lo más alto de los edificios cercanos tiene que estar en el mapa del sol, donde la luz dice que está */
    if (M.sol.castShadow) { const S = M.sol.shadow, N = S.map.width, px = new Uint8Array(N * N * 4), v = M.camara.position.clone(), t = M.sol.target.position; r.readRenderTargetPixels(S.map, 0, 0, N, N, px); let n = 0, si = 0;
      M.escena.traverse(q => { if (q.name !== 'edificios' || !q.visible) return; const a = q.geometry.attributes.position; for (let i = 0; i < a.count; i += 7) { v.fromBufferAttribute(a, i).applyMatrix4(q.matrixWorld); if (Math.hypot(v.x - t.x, v.z - t.z) > 35 || v.y - t.y < 5) continue; v.applyMatrix4(S.matrix); if (v.x < 0 || v.y < 0 || v.x >= 1 || v.y >= 1) continue; const k = (Math.floor(v.y * N) * N + Math.floor(v.x * N)) * 4; n++; if (px[k] / 255 + px[k + 1] / 65025 < v.z + 0.02) si++; } }); o.sombra = [n, si]; }
    o.fx = A.fx; o.cielo = M.cielo3.veces; if (A.fx) { delete A._medir; A._t0 = performance.now() - 9000; A._t = performance.now() - 80; A._v = Array(30).fill(80); A._medir(); o.suelta = [A.paso, A.fx]; await esp(3); } return o;
  });
  ok(r.sol[0][0] === 1 && r.sol[1][0] === -1 && r.sol[2][1] < 1, cal + ': el sol sale por el oriente, se va por el occidente y de noche queda la luna', r.sol);
  if (cal !== 'baja') { ok(r.sombra[0] > 20 && r.sombra[1] > r.sombra[0] * 0.8, cal + ': los edificios proyectan su sombra donde es', r.sombra); ok(r.fx > 0 && r.suelta[1] === 0, cal + ': en un equipo lento, lo primero que suelta son los pasos de la luz', r); }
  ok(r.cielo > 0, cal + ': la panorámica del cielo se pinta'); ok(!err.length, cal + ': todos los sombreadores compilan, sin errores', err.slice(0, 2)); await c.close();
}
if (!solo('luz')) await juego();
if (!solo('juego')) { console.log('3) La luz del valle'); for (const c of ['baja', 'media', 'alta']) await luz(c); }
await b.close(); s.cerrar(); console.log(fallas ? `\n✗ ${fallas} falla(s)` : '\n✓ AUDITORÍA Y LUZ: TODO BIEN'); process.exit(fallas ? 1 : 0);
