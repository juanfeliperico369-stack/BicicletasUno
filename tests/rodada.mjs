/* La rodada (la franja de la barra de tareas), el manubrio con sus manetas, el control de consola y tu marca en las pistas.
   Uso: node tools/build.js && node tests/rodada.mjs   (tarda menos de un minuto; necesita Playwright) */
import { servir } from './servidor-web.mjs'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'), s = await servir(), b = await chromium.launch(), falla = []; let n = 0;
const ok = (v, t, x) => { n++; console.log((v ? '  ✓ ' : '  ✗ ') + t + (v || x === undefined ? '' : ' ' + JSON.stringify(x))); if (!v) falla.push(t); };
const abrir = async (q, tacto, guardado = {}) => {
  const c = await b.newContext({ viewport: tacto ? { width: 412, height: 860 } : { width: 1280, height: 720 }, hasTouch: tacto, isMobile: tacto }), p = await c.newPage(), err = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(g => { if (!localStorage.getItem('juegaencicla.v1')) localStorage.setItem('juegaencicla.v1', g); }, JSON.stringify(Object.assign({ v: 1, xp: 50, settings: { mapa: '2d', seen: { profile: 1, intro: 1, cam: 1, viaje1: 1 } } }, guardado)));
  await p.goto(s.url + q); await p.waitForFunction(() => window.JE && JE.ready, null, { timeout: 60000 }); if (LENTO) await (await c.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: LENTO }); return { c, p, err };
};
/* se espera a que pase, no a que corra el reloj: el servidor de pruebas puede ir a pocos cuadros por segundo */
const hasta = (p, f, ms = 20000) => p.waitForFunction(f, null, { timeout: ms, polling: 60 }).then(() => true, () => false);
const LENTO = +(process.argv.find(a => a.startsWith('--lento=')) || '').split('=')[1] || 0;   // --lento=6: con el procesador seis veces más lento
const jugar = p => p.evaluate(() => { UI.closeModal(); Game.start('usuario', 1, { free: true, seed: 5, nov: NOVEDADES[0] }); });

const franja = async () => {
  const { c, p, err } = await abrir('?barra=1', false, { stats: { leaves: 100 } });
  const r = await p.evaluate(() => {
    const o = {}, D = Rodada.d(), L = Rodada.ruta(); o.ruta = L.length === ESTACIONES.length && new Set(L.map(e => e.id)).size === L.length && L[0].la < L[L.length - 1].la; o.mapa = !JE.map.t;
    Rodada.franja.vivo = false; const P = new RodadaPartida(); P.obs = [{ k: 'hueco', x: 30, s: 1, ok: 0 }]; P.sig = 1e9; D.sm = 1e9; P.solo = 0; let salto = 0; for (let i = 0; i < 80; i++) { if (!salto && P.obs[0] && P.obs[0].x - P.x < 12) salto = P.tocar(); P.paso(.05); } o.salto = [salto, D.racha];
    P.obs = [{ k: 'gente', x: P.x + 40, s: 1, ok: 0 }]; o.timbre = [P.tocar(), D.racha]; P.obs = [{ k: 'perro', x: P.x + 20, s: 1, ok: 0 }]; for (let i = 0; i < 80; i++) P.paso(.05); o.fallo = D.racha;
    P.obs = [{ k: 'charco', x: P.x + 60, s: 1, ok: 0 }]; P.solo = 99; for (let i = 0; i < 160; i++) P.paso(.05); o.solo = P.obs.length ? P.obs[0].ok : 3;
    const h0 = Save.data.stats.leaves; for (let i = 0; i < 90; i++) Rodada.hojas(1); o.tope = Save.data.stats.leaves - h0 <= Rodada.TOPE_DIA && D.hd === Rodada.TOPE_DIA;
    const v = Rodada.paso(), g = hojas(); o.compra = Rodada.comprar('piernas') && Rodada.paso() > v && hojas() === g - 8;
    D.t = Date.now() - 3600e3; const m0 = D.m, a = Rodada.ausente(); o.ausente = a && a.m > 3000 && D.m > m0 && Rodada.ausente() === null; const q = Rodada.traer({ m: 9e9, bien: -4, racha: 7, h: ['trompo', 'nada', 3] }); o.traer = q.m === 60000 && q.hall.length === 1 && D.h.trompo >= 1;
    o.arte = Rodada.HALL.every(h => { const s = RodadaArte.SPR[h[0]]; return s && s.split('|').length === 9 && s.split('|').every(f => f.length === 9); }); const E = Rodada.estado(); o.estado = E.est.length === L.length && E.tr.length === L.length && E.hall.length === 16 && JSON.stringify(E).length < 2e4; return o;
  });
  ok(r.ruta, 'la ruta pasa una vez por todas las estaciones, de sur a norte'); ok(r.mapa, '?barra=1 no arma el mapa'); ok(r.salto[0] === 'salta' && r.salto[1] === 1, 'un toque a tiempo salta el hueco y suma racha', r.salto); ok(r.timbre[0] === 'timbra' && r.timbre[1] === 2, 'con alguien adelante, el mismo toque timbra', r.timbre); ok(r.fallo === 0, 'fallar corta la racha', r.fallo); ok(r.solo === 3, 'sola, la franja se cuida y no cuenta como acierto', r.solo);
  ok(r.tope, 'las hojas del día tienen tope'); ok(r.compra, 'las mejoras se pagan con las hojas del juego'); ok(r.ausente, 'lo rodado sin ti se cuenta una sola vez'); ok(r.traer, 'lo que llega de las notificaciones se revisa y se limita', r); ok(r.arte, 'los 16 hallazgos tienen su dibujo de 9 × 9'); ok(r.estado, 'el estado para Android va completo'); ok(!err.length, 'sin errores en la franja', err); await c.close();
};
const ventana = async () => {
  const { c, p, err } = await abrir('?mapa=2d&viaje=no', false); await p.evaluate(() => { UI.closeModal(); Rodada.abrir(); }); await p.waitForTimeout(400); ok(await p.evaluate(() => !!Rodada.franja && Rodada.d().m > 0), 'la franja rueda dentro del menú'); await p.click('#mClose'); ok(await p.evaluate(() => !Rodada.franja), 'al cerrar la ventana se detiene');
  await p.evaluate(() => Rodada.abrir()); await p.click('#rdFij'); await p.waitForTimeout(900); const r = await p.evaluate(() => { const w = Rodada.pip; if (!w) return null; const m = Rodada.d().m, t = w.document.querySelector('.rd-i b').textContent; w.close(); return [m > 0, t.length > 2]; });
  if (r) { ok(r[0] && r[1], 'la ventana siempre visible rueda y dice a dónde va', r); await p.waitForTimeout(300); ok(await p.evaluate(() => !Rodada.pip && !Rodada.franja && JSON.parse(localStorage.getItem('juegaencicla.v1')).rodada.m > 0), 'al cerrarla queda guardado'); } else ok(c.pages().length > 1, 'sin ventana siempre visible, se abre la pequeña');
  ok(!err.length, 'sin errores', err); await c.close();
};
const manubrio = async () => {
  const { c, p, err } = await abrir('?mapa=2d&viaje=no', true); await jugar(p); await p.waitForTimeout(1200);
  const caja = s => p.evaluate(s => { const e = document.querySelector(s); if (!e || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, s), choca = (a, b) => a && b && a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  const I = await caja('[data-mn=imp]'), F = await caja('[data-mn=fre]'), O = await caja('#camBar'), A = await caja('#actBar'), G = await p.evaluate(() => { const a = Ctrl.anchor(); return [a.x - 72, a.y - 72, a.x + 72, a.y + 72]; });
  ok(I && F && I[2] - I[0] >= 44 && F[2] - F[0] >= 44 && ![[I, F], [I, O], [F, O], [I, G], [F, G], [A, G], [A, F]].some(([a, b]) => choca(a, b)), 'el manubrio, las manetas y las acciones no se tocan', { I, F, O, A, G });
  ok(await p.evaluate(() => { const v = [...document.querySelectorAll('#camBar button')].filter(b => b.offsetParent).length; document.querySelector('#bVer').click(); const w = [...document.querySelectorAll('#camBar button')].filter(b => b.offsetParent).length; document.querySelector('#bVer').click(); return v <= 3 && w >= 5; }), 'la columna se guarda en un botón y se abre');
  await p.evaluate(() => { const R = Game.mode.ride; R.blocked = () => false; Impulso.c = 100; Input.joy = { on: true, id: 99, ox: 200, oy: 600, x: 246, y: 600 }; }); let v0 = -1; for (let i = 0; i < 40; i++) { const v = await p.evaluate(() => Game.mode.ride.p.v); if (v > 15 && Math.abs(v - v0) < .6) break; v0 = v; await p.waitForTimeout(400); } const v1 = await p.evaluate(() => Game.mode.ride.p.v), cc = [(I[0] + I[2]) / 2, (I[1] + I[3]) / 2], cd = await c.newCDPSession(p), dedo = (type, P) => cd.send('Input.dispatchTouchEvent', { type, touchPoints: P });
  await dedo('touchStart', [{ x: cc[0], y: cc[1], id: 1 }]); await p.evaluate(v => { window.__v1 = v; }, v1); await hasta(p, () => Game.mode.ride.p.v > __v1 * 1.12 && Impulso.c < 95); const v2 = await p.evaluate(() => [Game.mode.ride.p.v, Impulso.c]); await dedo('touchEnd', []); ok(v2[0] > v1 * 1.12 && v2[1] < 95, 'Impulso sostenido corre más y se gasta', [v1, ...v2]);
  await dedo('touchStart', [{ x: (F[0] + F[2]) / 2, y: (F[1] + F[3]) / 2, id: 1 }]); await hasta(p, () => Game.mode.ride.p.v < 6); const v3 = await p.evaluate(() => Game.mode.ride.p.v); await dedo('touchEnd', []); ok(v3 < 6, 'Frenar para la bici', v3); ok(await hasta(p, () => Game.mode.ride.p.v > 10 && !Manetas.freno), 'al soltar, vuelve a andar');
  await p.evaluate(() => { Input.joy.on = false; Save.data.settings.cside = 'izq'; }); await hasta(p, () => document.querySelector('[data-mn=imp]').getBoundingClientRect().left > 206); const D = await caja('[data-mn=imp]'); ok(D && D[0] > 206, 'con el manubrio a la izquierda, las manetas pasan a la derecha', D);
  await p.evaluate(() => Game.pause()); await p.waitForTimeout(200); ok(!(await caja('#manetas')), 'en la pausa se esconden'); ok(!err.length, 'sin errores', err); await c.close();
};
const mando = async () => {
  const { c, p, err } = await abrir('?mapa=2d&viaje=no', false); await p.evaluate(() => { window.G = { connected: true, id: 'prueba', axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) }; navigator.getGamepads = () => [G]; const cuadros = async n => { while (n--) await new Promise(r => requestAnimationFrame(r)); }; window.oprime = async i => { G.buttons[i] = { pressed: true, value: 1 }; await cuadros(4); G.buttons[i] = { pressed: false, value: 0 }; await cuadros(4); }; });
  await jugar(p); await p.evaluate(() => { JE.mando.arrancar(); Game.mode.ride.blocked = () => false; }); const r = await p.evaluate(async () => {
    const o = {}, e = ms => new Promise(r => setTimeout(r, ms)), R = Game.mode.ride; G.axes[0] = 1; for (let i = 0; i < 100 && !(R.p.v > 15 && Math.cos(R.p.a) > .7); i++) await e(150); o.mueve = R.p.v > 15 && Math.cos(R.p.a) > .7; G.axes[0] = 0; const b = R.stats.bells; await oprime(2); o.timbre = R.stats.bells === b + 1; await oprime(9); o.pausa = Game.paused; await oprime(13); await oprime(13); const f = document.activeElement; o.foco = !!f && f.tagName === 'BUTTON' && !!f.closest('#modal'); await oprime(9); o.sigue = !Game.paused; return o;
  }); ok(r.mueve, 'la palanca del control mueve la bici', r); ok(r.timbre, 'el botón X timbra', r); ok(r.pausa && r.foco && r.sigue, 'pausa, menús y vuelta al juego con el control', r); ok(!err.length, 'sin errores', err); await c.close();
};
const marcas = async () => {
  const { c, p, err } = await abrir('?mapa=2d&viaje=no', true); const r = await p.evaluate(async () => {
    const o = {}, T = Marcas.BAJADAS; o.baja = []; for (const t of T) { const a = Pistas.xy(t.p[0]), z = Pistas.xy(t.p[t.p.length - 1]); let km = 0; for (let i = 1; i < t.p.length; i++) { const r = PlanRed.camino(Pistas.xy(t.p[i - 1]), Pistas.xy(t.p[i])); km += r ? r.km : NaN; } o.baja.push([t.n, Math.round(JE.map.elev(a.x, a.y) - JE.map.elev(z.x, z.y)), km > .5]); }
    const g = [[100.4, 200], [130, 190], [90, 260]]; o.ida = JSON.stringify(Marcas.leer(Marcas.guardar(g))) === '[[100,200],[130,190],[90,260]]' && Marcas.leer('x;;1').length === 0;
    const corre = seg => { Pistas.correr(T[4]); const M = Game.mode, R = M.ride; Game.loop = () => { }; M.countdown = 0; o.som = !!M.mk.o; for (const q of M.pts.slice()) { for (let i = 0; i < seg * 20; i++) { M.t += .05; Marcas.paso(M, .05); } R.p.x = q.x; R.p.y = q.y; M.reach(); } const z = [M.myT, M.mk.dif, M.goals.map(g => !!g.ok()).join()]; Game.stop(); return z; }; const lp = Game.loop; o.a = corre(12); o.s1 = o.som; o.b = corre(16); o.s2 = o.som; o.m = Marcas.de(T[4]).t; o.c = corre(10); o.m2 = Marcas.de(T[4]).t; Game.loop = lp; return o;
  });
  ok(r.baja.every(b => b[1] > 100 && b[2]), 'las seis bajadas bajan más de 100 m y tienen camino', r.baja); ok(r.ida, 'el recorrido se guarda y se lee igual'); ok(!r.s1 && r.s2, 'la segunda vez sale tu marca a rodar contigo'); ok(r.b[1] > 7 && r.m < 24.5, 'más lento: dice cuánto debes y conserva la marca', r); ok(r.c[1] < -3 && r.m2 < r.m, 'más rápido: queda la marca nueva', r); ok(r.a[2] === 'true,true,true', 'las medallas salen del tiempo', r.a); ok(!err.length, 'sin errores', err); await c.close();
};
await Promise.all([franja(), ventana(), manubrio()]); await Promise.all([mando(), marcas()]); await b.close(); s.cerrar();
console.log(falla.length ? `\n✗ ${falla.length} de ${n} fallaron` : `\n✓ ${n} comprobaciones en verde`); process.exit(falla.length ? 1 : 0);
