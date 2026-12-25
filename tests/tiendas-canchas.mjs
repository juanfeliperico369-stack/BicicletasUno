/* Las ventas y las canchas del valle (3.18.0), jugadas en el juego de verdad: node tests/tiendas-canchas.mjs [--capturas carpeta] */
import { createRequire } from 'node:module'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright'), ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), ic = process.argv.indexOf('--capturas'), DIR = ic > 0 ? process.argv[ic + 1] : null;
let fallas = 0; const ok = (v, t, x) => { if (!v) fallas++; console.log((v ? '  ✓ ' : '  ✗ ') + t + (x === undefined ? '' : ' ' + JSON.stringify(x))); };
const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 412, height: 860 }, hasTouch: true, isMobile: true }), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
const foto = n => DIR ? p.screenshot({ path: path.join(DIR, n + '.png') }) : null;
await p.goto('file://' + path.join(ROOT, 'dist', 'juega-encicla.html')); await p.waitForFunction(() => window.JE && JE.ready, null, { timeout: 90000 });
const accion = id => p.evaluate(i => { const a = JE.game.mode.actions().find(x => x.id === i); if (a) a.fn(); return !!a; }, id);
await p.evaluate(() => { Save.data.settings.seen = Object.assign(Save.data.settings.seen || {}, { profile: 1 }); JE.game.start('usuario', 1, { free: true, seed: 5, nov: NOVEDADES[0], bici: 'propia' }); }); await p.waitForTimeout(700);

console.log('1) Las ventas');
const V = await p.evaluate(() => { const T = Tiendas.lista(), M = Game.mode, R = M.ride; return { n: T.length, clases: new Set(T.map(t => t.clase)).size, nombres: new Set(T.map(t => t.name)).size, tapadas: T.filter(t => R.blocked(t.x, t.y, 3)).length }; });
ok(V.n >= 25 && V.clases === 3 && V.nombres === V.n && !V.tapadas, 'ventas en los lugares del valle, con nombre propio y en suelo libre', V);
await p.evaluate(() => { const M = Game.mode, t = Tiendas.lista()[3]; M.ride.p.x = t.x + 14; M.ride.p.y = t.y + 10; M.ride.p.v = 0; M.ride.cam.x = t.x; M.ride.cam.y = t.y; M.energy = 20; Save.data.spent = 0; Save.data.stats.leaves = 5; }); await p.waitForTimeout(700); await foto('venta-mapa');
ok(await accion('venta'), 'junto a la venta sale «Tomar algo»'); await p.waitForTimeout(200); await foto('venta-carta');
const alto = await p.$$eval('[data-tomar], #tdSeguir', L => Math.min(...L.map(e => e.getBoundingClientRect().height))); ok(alto >= 44, 'botones de 44 px o más', alto);
await p.click('[data-tomar="mango"]'); const c1 = await p.evaluate(() => ({ e: Math.round(Game.mode.energy), h: hojas(), v: Tiendas.d().vistas.length })); ok(c1.e >= 72 && c1.h === 2 && c1.v === 1, 'el jugo cuesta 3 hojas y devuelve la energía', c1);
ok(await p.isDisabled('[data-tomar="arepa"]'), 'lo que no alcanza no se puede comprar'); await p.click('#tdSeguir'); ok(await p.evaluate(() => !Game.paused && $('#modal').hidden), 'y se sigue pedaleando');
const ag = await p.evaluate(() => { const M = Game.mode, t = Tiendas.lista()[3]; Save.data.spent = Save.data.stats.leaves; M.energy = 10; const a = Tiendas.comprar(M, t, 'agua'), g = Tiendas.agua(M, t), g2 = (M.energy = 60, Tiendas.agua(M, t)); return { a, g, g2 }; }); ok(!ag.a && ag.g && !ag.g2, 'sin hojas y cansado, el agua la invita la casa', ag);

console.log('2) Las canchas en el valle');
const n = await p.evaluate(() => { const L = Canchas.lista(), M = Game.mode, R = M.ride, c = L.find(q => q.t === 1); R.p.x = c.x; R.p.y = c.y; R.p.v = 0; R.cam.x = c.x; R.cam.y = c.y; M.energy = 5; return { n: L.length, ids: new Set(L.map(c => c.id)).size, donde: c.donde }; }); await p.waitForTimeout(900); await foto('cancha-mapa');
ok(n.n > 100 && n.ids === n.n, 'las canchas del mapa se juegan', n); await accion('cancha'); ok(await p.evaluate(() => !Game.mode.sub), 'sin energía no se juega'); await p.evaluate(() => { Game.mode.energy = 90; }); ok(await accion('cancha'), 'junto a la cancha sale «Jugar»');
await p.waitForFunction(() => Game.mode.sub && Game.mode.sub.C, null, { timeout: 8000 }); await foto('cancha-cobra');
/* con el dedo: un trazo en curva desde el balón */
const B = await p.evaluate(() => { const s = Game.mode.sub, q = s.P(0, .1, s.C.B), r = $('#cv').getBoundingClientRect(); return { x: q.x + r.left, y: q.y + r.top }; });
await p.mouse.move(B.x, B.y); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(B.x + 9 * i + Math.sin(i / 8 * Math.PI) * 34, B.y - 24 * i); await p.mouse.up();
const t = await p.evaluate(() => { const s = Game.mode.sub, b = s.bal; return b && { x: +b.x.toFixed(2), y: +b.y.toFixed(2), ef: +b.ef.toFixed(2), f: +b.f.toFixed(2) }; }); ok(t && t.x > .3 && t.x < 3 && t.ef > .2, 'el trazo manda dirección, altura, fuerza y efecto', t); await p.waitForTimeout(330); await foto('cancha-vuelo');
await p.waitForFunction(() => Game.mode.sub.q === 'ataja' && Game.mode.sub.fase === 'vuelo', null, { timeout: 15000 });
const g = await p.evaluate(() => { const s = Game.mode.sub, q = s.P(s.bal.x, s.bal.y, s.C.D), r = $('#cv').getBoundingClientRect(); return { x: q.x + r.left, y: q.y + r.top }; }); await p.mouse.click(g.x, g.y); await p.waitForTimeout(260); await foto('cancha-ataja');
ok(await p.evaluate(() => Game.mode.sub.arq.va), 'tocar el arco lanza al arquero');
const f = await p.evaluate(async () => { const M = Game.mode; Game.paused = true; let k = 0; while (M.sub && k++ < 9000) { if (k % 6 === 0) M.sub.bot(0); M.update(1 / 60); } Game.paused = false; return { cerro: !M.sub, D: Canchas.d(), e: Math.round(M.energy) }; }); ok(f.cerro && f.D.jugadas === 1 && f.e <= 81, 'la tanda termina, queda guardada y gastó energía', f); await p.waitForTimeout(300); await foto('cancha-fin');

console.log('3) El equilibrio de los tres niveles');
const eq = await p.evaluate(() => { const o = {}; for (const nv of [1, 2, 3]) for (const [q, err, tarde] of [['bueno', .12, .32], ['novato', .4, .5]]) { let g = 0, gol = 0, cob = 0, at = 0, su = 0, seg = 0, malos = 0; for (let s = 0; s < 120; s++) { const R = new RNG(s * 7 + nv), P = { rng: R, has: () => false, clock: 600 }, m = new MGCancha(P, { nivel: nv }); let k = 0; while (!m.done && k++ < 20000) { m.update(1 / 60); if (m.q === 'cobra' || (m.fase === 'vuelo' && m.ft > tarde)) if (!m.arq.va) m.bot(err); } if (!m.done) malos++; g += m.gano; gol += m.goles; cob += m.mios.length; at += m.atajadas; su += m.suyos.length; seg += m.t; } o[nv + q] = { gana: Math.round(g / 1.2), gol: Math.round(gol / cob * 100), ataja: Math.round(at / su * 100), seg: Math.round(seg / 120), malos }; } return o; }).catch(e => ({ error: e.message }));
console.log('     ' + JSON.stringify(eq)); ok(!eq.error && Object.values(eq).every(q => !q.malos), 'todas las tandas terminan'); if (!eq.error) ok(eq['1bueno'].gana >= 65 && eq['3bueno'].gana <= eq['1bueno'].gana && eq['3bueno'].gana >= 25 && eq['1novato'].gana >= 25, 'el nivel 1 se gana y el 3 cuesta');
console.log('4) En el menú');
await p.evaluate(() => { Game.stop(); Game.start('cancha', 3, { seed: 3, nov: NOVEDADES[0] }); }); await p.waitForTimeout(900); await foto('cancha-menu'); const m = await p.evaluate(() => { const M = Game.mode; Game.paused = true; let k = 0; while (!M.sub.done && k++ < 9000) { if (k % 8 === 0) M.sub.bot(0); M.update(1 / 60); } Game.paused = false; return { done: M.sub.done, metas: M.goals.length }; }); ok(m.done && m.metas === 3, 'La Tanda del Barrio, con sus tres metas', m); await p.waitForTimeout(500);
const je = await p.evaluate(() => JE.errors.slice(0, 5)); ok(!errs.length && !je.length, 'sin errores', errs.concat(je).slice(0, 5));
await b.close(); console.log(fallas ? '\n✗ ' + fallas + ' FALLAS' : '\n✓ Ventas y canchas: todo en verde'); process.exit(fallas ? 1 : 0);
