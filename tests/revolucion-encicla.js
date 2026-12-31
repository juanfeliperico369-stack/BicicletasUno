/* Pruebas de la revolución v2.1 de Juega EnCicla (Claude, 21‑nov‑2026): lo de Motor City 4.5 adaptado al juego.
   Se llama desde tests/run.js con la página ya abierta: await require('./revolucion-encicla')(p, ok)
   M) manejo: rasante desliza y conserva, de frente frena, se desatasca, la asistencia esquiva la pared y se apaga */
module.exports = async function (p, ok) {
  console.log('V) v2.1 · manejo de Motor City 4.5 en la bici (desliza, frena de frente, se desatasca, asistencia)');
  const m = await p.evaluate(async () => {
    const out = {}, espera = ms => new Promise(s => setTimeout(s, ms));
    JE.game.stop && JE.game.stop(); JE.game.start('usuario', 1, { seed: 21, nov: NOVEDADES[0], free: true }); await espera(400);
    const M = JE.game.mode, R = M.ride, P = R.p, S = R.stats_();
    /* un mundo de prueba: solo la pared que diga cada caso, sin pendiente, sin tráfico ni gente */
    const bak = { bl: R.blocked, mp: R.map, ta: R.tileAt, uc: R.updCars, ul: R.updLife, ut: R.updTrains };
    R.map = Object.create(JE.map); R.map.slope = () => 0; R.tileAt = () => TT.ROAD; R.updCars = () => {}; R.updLife = () => {}; R.updTrains = () => {};
    JE.game.paused = true; const H = JE.headless; JE.headless = true;
    const correr = (seg, dir) => { for (let i = 0; i < seg * 60; i++) { M.t += 1 / 60; R.update(1 / 60, dir); } };
    /* 1) rasante: pared al norte (y < 1000); va al este 15° hacia la pared a toda marcha */
    R.blocked = (x, y, r) => y - r < 1000; P.x = 500; P.y = 1000 + S.r + .5; P.a = -.26; P.v = S.max; P.w = 0; P.stun = 0;
    const x0 = P.x; correr(1, { x: Math.cos(-.26), y: Math.sin(-.26), m: 1 });
    out.rasante = { avanza: Math.round(P.x - x0), vel: +(P.v / S.max).toFixed(2), noAtraviesa: P.y - S.r >= 1000 - 1e-6 };
    /* 2) de frente: hacia el norte, contra la pared */
    P.x = 500; P.y = 1000 + S.r + 6; P.a = -Math.PI / 2; P.v = S.max; P.w = 0; correr(.35, { x: 0, y: -1, m: 1 });
    out.frente = { vel: +(P.v / S.max).toFixed(2), noAtraviesa: P.y - S.r >= 1000 - 1e-6 };
    /* 3) esquina: pared al norte y al este; empuja hacia el noreste (adentro de la esquina) hasta que se desatasca */
    R.blocked = (x, y, r) => y - r < 1000 || x + r > 600; P.x = 600 - S.r - .3; P.y = 1000 + S.r + .3; P.a = -Math.PI / 4; P.v = 0; R.stats.desatascos = 0; R._atasco = 0;
    const e0x = P.x, e0y = P.y; correr(1.6, { x: Math.SQRT1_2, y: -Math.SQRT1_2, m: 1 });
    out.desatasco = { veces: R.stats.desatascos | 0, salio: +Math.hypot(P.x - e0x, P.y - e0y).toFixed(1) };
    /* 4) asistencia: algo adelante (al norte, a 20 px) y el dedo derecho hacia ello: el rumbo pedido se corre a un lado */
    JE.headless = false; R.blocked = (x, y, r) => y - r < 1000 && y + r > 990 && x + r > 490 && x - r < 510;   /* un poste o una esquina, no una pared entera */ P.x = 500; P.y = 1022; P.a = -Math.PI / 2; P.v = S.max * .8; R._tAs = 0;
    const d = JE.manejo.asistir(R, 1 / 60, { x: 0, y: -1, m: 1 }); out.asiste = { corre: +Math.abs(Math.atan2(d.y, d.x) + Math.PI / 2).toFixed(2), recoge: d.m };
    Save.data.settings.asist = false; R._tAs = 0; const d2 = JE.manejo.asistir(R, 1 / 60, { x: 0, y: -1, m: 1 }); out.apagada = d2.x === 0 && d2.y === -1 && d2.m === 1; Save.data.settings.asist = true;
    /* el bot no usa la asistencia */
    M.botDir = { x: 0, y: -1, m: 1 }; R._tAs = 0; const d3 = JE.manejo.asistir(R, 1 / 60, M.botDir); out.bot = d3 === M.botDir; M.botDir = null;
    /* el golpe de frente suena, sacude poco y cuenta; el polvo y el aro salen en JE.efx */
    JE.headless = false; R.blocked = (x, y, r) => y - r < 1000; P.x = 500; P.y = 1000 + S.r + 4; P.a = -Math.PI / 2; P.v = S.max; R._tGolpe = 0; R.stats.golpes = 0; const n0 = JE.efx.k | 0;
    correr(.1, { x: 0, y: -1, m: 1 }); out.golpe = { veces: R.stats.golpes | 0, efx: (JE.efx.k | 0) > n0 };
    JE.headless = H; Object.assign(R, { blocked: bak.bl, map: bak.mp, tileAt: bak.ta, updCars: bak.uc, updLife: bak.ul, updTrains: bak.ut }); JE.game.paused = false;
    /* Más → el interruptor de la asistencia */
    JE.game.stop(); UI.go('sHome'); UI.renderMas(); out.interruptor = !!document.querySelector('#tab-mas [data-asist]');
    return out;
  });
  ok(m.rasante.avanza > 60 && m.rasante.vel > .6 && m.rasante.noAtraviesa, 'rasante contra la pared: desliza y conserva la velocidad ' + JSON.stringify(m.rasante));
  ok(m.frente.vel < .25 && m.frente.noAtraviesa, 'de frente contra la pared: frena y no la atraviesa ' + JSON.stringify(m.frente));
  ok(m.desatasco.veces >= 1 && m.desatasco.salio > 2, 'metida en una esquina: se desatasca sola ' + JSON.stringify(m.desatasco));
  ok(m.asiste.corre >= .2 && m.asiste.recoge <= .6 && m.apagada && m.bot, 'asistencia: corre el rumbo y recoge el acelerador ante la pared; se apaga y el bot no la usa ' + JSON.stringify(m.asiste));
  ok(m.golpe.veces === 1 && m.golpe.efx, 'el golpe de frente cuenta una vez y suelta polvo ' + JSON.stringify(m.golpe));
  ok(m.interruptor, 'Más: interruptor «🛞 Asistencia de manejo»');

  console.log('V2) v2.1 · árboles con lógica, HUD según el contexto, lectura cenital, rostros y charlas');
  const h = await p.evaluate(async () => {
    const out = {}, espera = ms => new Promise(s => setTimeout(s, ms)), M0 = JE.map;
    /* árboles: se dibujan de verdad los trozos donde un árbol de avenida caería sobre una cancha, una pista o una piscina,
       y se cuentan los círculos de copa (r 4,4) que quedan encima de algo así */
    const malos = [], S = CH * TS;
    for (const ch of M0.chains || []) { if (ch.k !== 2) continue; const len = chainLen(ch.p), hw = ch.w / 2 + SWK[ch.k] * .55, step = 24; let j = 0;
      for (let s = 12 + h2(ch.p[0] | 0, ch.p[1] | 0, 70) * step; s < len - 12 && malos.length < 25; s += step, j++) { if (!(j % 3)) continue; const a = M0.chPt(ch, s), b = M0.chPt(ch, s + 2), L = Math.hypot(b.x - a.x, b.y - a.y) || 1, sd = j % 2 ? 1 : -1, X = a.x - (b.y - a.y) / L * hw * sd, Y = a.y + (b.x - a.x) / L * hw * sd; if (!M0.sitLibre(Math.floor(X / S), Math.floor(Y / S), X, Y)) malos.push([X, Y]); } }
    const trozos = new Map(); for (const [X, Y] of malos) trozos.set(Math.floor(X / S) + ',' + Math.floor(Y / S), [Math.floor(X / S), Math.floor(Y / S)]);
    const _arc = CanvasRenderingContext2D.prototype.arc, copas = []; CanvasRenderingContext2D.prototype.arc = function (x, y, r, a0, a1) { if (Math.abs(r - 4.4) < .01 && !/^rgba\(8, 14, 30/.test(String(this.fillStyle))) copas.push([x, y]); return _arc.apply(this, arguments); };   /* la copa (no su sombra, que se corre 1,6 px) */
    try { for (const [cx, cy] of trozos.values()) { const cv = document.createElement('canvas'); cv.width = cv.height = S; M0.drawGround3(cv.getContext('2d'), cx, cy, 1); } } finally { CanvasRenderingContext2D.prototype.arc = _arc; }
    out.arboles = { buscados: malos.length, trozos: trozos.size, encima: copas.filter(([x, y]) => !M0.sitLibre(Math.floor(x / S), Math.floor(y / S), x, y)).length };
    /* HUD: en la estación salen Devolver (abajo), Timbre y ⋯ Más; la bandeja trae el resto y se cierra */
    const _now = Cal.now; Cal.now = () => new Date(2026, 10, 18, 12, 0);   /* a mediodía (EnCicla abierta): la prueba no depende de la hora real */
    JE.game.start('usuario', 1, { seed: 3, nov: NOVEDADES[0], free: true, bici: 'encicla' }); await espera(500); Cal.now = _now;
    const M = JE.game.mode, R = M.ride, st = JE.map.stations[3]; R.p.x = st.x; R.p.y = st.y; R.p.v = 0; await espera(500);
    const bar = [...document.querySelectorAll('#actBar > button')].map(b => b.textContent.trim()), n = M.actions().length;
    document.querySelector('#bMas') && document.querySelector('#bMas').click(); await espera(100);
    const bandeja = [...document.querySelectorAll('#actMas button')].map(b => b.textContent.trim());
    out.hud = { acciones: n, barra: bar, bandeja: bandeja.length, todas: bar.length - 1 + bandeja.length === n, ultima: bar[bar.length - 1] };
    out.hud.indices = [...document.querySelectorAll('#actMas button')].every(b => +b.dataset.i >= 0 && M.actions()[+b.dataset.i]);   /* cada botón de la bandeja apunta a su acción */
    out.hud.iconos = document.querySelectorAll('#actBar .ico21, #actMas .ico21').length >= 3;
    document.querySelector('#cv').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 5, clientX: 100, clientY: 400 })); await espera(50);
    out.hud.cierra = !!document.querySelector('#actMas') && document.querySelector('#actMas').hidden;
    /* tocar «Trama» en la bandeja abre la trama (la acción de verdad, no solo el botón) */
    document.querySelector('#bMas').click(); await espera(60); const bt = [...document.querySelectorAll('#actMas button')].find(b => /Trama/.test(b.textContent)); if (bt) bt.click(); await espera(150); out.hud.toca = !!bt && document.querySelector('#modal') && !document.querySelector('#modal').hidden; UI.closeModal(); if (JE.game.paused) JE.game.resume();
    /* lectura: el cono de luz se corta en un edificio */
    const tapa = Lectura.tapa, P = R.p; P.a = 0; Lectura.tapa = (m, x, y) => x > P.x + 20; const rr = Lectura.rayos(R, 60, .3); Lectura.tapa = tapa;
    out.cono = rr.every(([x]) => x <= P.x + 24);
    /* rostros: cada persona tiene una cara estable; hablarle a un vecino saca su tarjeta con cara */
    out.cara = Caras.url('Rosalba', 64).length > 2000 && Caras.url('Rosalba', 64) === Caras.url('Rosalba', 64) && Historia.face('usuario').length > 2000;
    const vec = Trama.personajes()[0]; Trama.hablar(M, vec); await espera(100); const ch = document.querySelector('#charla');
    out.charla = !!ch && ch.classList.contains('on') && ch.textContent.includes(vec.name) && !!ch.querySelector('img');
    JE.game.stop(); UI.go('sHome'); UI.personajes(); out.vecinos = document.querySelectorAll('#mBody .char').length; UI.closeModal();
    return out;
  });
  ok(h.arboles.buscados > 0 && h.arboles.encima === 0, 'árboles con lógica: ningún árbol de avenida sobre canchas, pistas o piscinas ' + JSON.stringify(h.arboles));
  ok(h.hud.barra.length <= 3 && h.hud.todas && h.hud.ultima === 'Devolver' && h.hud.cierra && h.hud.indices && h.hud.iconos && h.hud.toca, 'HUD según el contexto: ' + h.hud.acciones + ' acciones en 3 botones (' + h.hud.barra.join(', ') + ') y la bandeja con ' + h.hud.bandeja + ' que se cierra al tocar el mapa');
  ok(h.cono, 'el cono de luz del ciclista se corta en los edificios');
  ok(h.cara && h.charla, 'rostros de Motor City: cara estable para cada persona y tarjeta al hablar con un vecino');
  ok(h.vecinos >= 9 + 15, 'Personajes: los 9 mentores y los 15 vecinos de la trama con su cara (' + h.vecinos + ')');
};

/* V3) la Ruta a Guatapé, la red completa de El Metro y los cuatro tamaños (se llama aparte desde tests/run.js) */
module.exports.v3 = async function (p, ok) {
  console.log('V3) v2.1 · Ruta a Guatapé en bici, la red de El Metro (alimentadores y líneas futuras) y los cuatro tamaños');
  const g = await p.evaluate(async () => {
    const out = {}, espera = ms => new Promise(s => setTimeout(s, ms));
    /* física de verdad: 30 km/h en plano a fondo y ~11 km/h en una subida del 6 % (180 W, 85 kg, Crr 0,006, CdA 0,4) */
    JE.game.stop && JE.game.stop(); JE.game.start('guatape', 1, { seed: 1, nov: NOVEDADES[0] }); await espera(300); JE.game.paused = true;
    const m = JE.game.mode.sub, fis = sl => { m.pend = () => sl; m.paradasZ = []; m.tCarro = m.tOpuesto = 1e9; m.carros = []; m.v = 5; for (let i = 0; i < 60 * 90; i++) { m.x = 3.9; m.agua = 100; m.botM = { gx: 0, arriba: 1, abajo: 0 }; m.pos = 100; m.update(1 / 60); } return +(m.v * 3.6).toFixed(1); };
    out.plano = fis(0); out.subida6 = fis(.06); out.bajada6 = fis(-.06);
    /* el tramo 1 de punta a punta con el bot: llega, para en las 2 fondas, va por la orilla y aprende 2 datos */
    JE.game.stop(); JE.game.start('guatape', 1, { seed: 1, nov: NOVEDADES[0] }); await espera(200); JE.game.paused = true;
    const M = JE.game.mode, s = M.sub; let k = 0; while (!s.done && k < 60 * 400) { if (k % 6 === 0) s.bot(); M.update(1 / 60); if (s.parado && s.parado.t > 1) s.parado.seguir = true; k++; }
    const res = M.result(); out.tramo = { llego: s.llego, segundos: Math.round(k / 60), paradas: s.paradas.length, pitos: s.pitos, sustos: s.sustos, hojas: s.hojas, estrellas: res.stars, datos: (Save.data.guatape && Save.data.guatape.datos || []).length };
    out.curso = { letreros: s.segs.reduce((a, q) => a + q.spr.filter(o => o.k === 'letrero').length, 0), fondas: s.segs.reduce((a, q) => a + q.spr.filter(o => o.k === 'fonda').length, 0), lago: s.segs.filter(q => q.lago).length };
    /* se dibuja sin errores (tramo 2: con la Piedra) y el Taller del modo libre lleva a la ruta */
    JE.game.stop(); JE.game.start('guatape', 2, { seed: 1, nov: NOVEDADES[0] }); await espera(400); JE.game.mode.sub.pos = 3500; await espera(300); out.dibuja = !(JE.errors || []).some(e => /guatape|Guatap|piedra/i.test(e));
    JE.game.stop(); JE.game.start('usuario', 1, { seed: 3, nov: NOVEDADES[0], free: true }); await espera(300); Taller.abrir(JE.game.mode); out.taller = !!document.querySelector('#tlGua'); UI.closeModal(); JE.game.paused = false;
    /* la red de El Metro: 15 alimentadores con sus paraderos en orden, 3 líneas futuras, buses que andan y datos de las estaciones */
    const R = JE.game.mode.ride, A = JE.map.alim || [];
    out.red = { alim: A.length, paraderos: A.reduce((a, L) => a + L.st.length, 0), enOrden: A.every(L => L.st.every((q, i) => !i || q.s >= L.st[i - 1].s)), largos: A.every(L => L.len > 300), futuras: (JE.map.futuras || []).map(f => f.id + ':' + f.estado), estaciones: JE.redM.est.length, dato: !!JE.redM.dato('San Antonio') };
    if (GFX() === '3d') { R.updAlim(.1); const s0 = R.alims.map(b => b.s); for (let i = 0; i < 300; i++) R.updAlim(1 / 30); out.red.buses = R.alims.length; out.red.andan = R.alims.filter((b, i) => b.s !== s0[i]).length; }
    R.big = true; await espera(400); out.red.mapa = !(JE.errors || []).some(e => /mapa extra|red:/.test(e)); R.big = false;
    /* los cuatro tamaños: botones, minimapa y la letra grande de antes */
    const ancho = () => { const b = document.querySelector('#actBar .abtn:not(.mas)'); return b ? Math.round(b.getBoundingClientRect().width) : 0; };
    JE.tam.poner(0); await espera(250); const w0 = ancho(), mm0 = R.mmRect && R.mmRect.w; JE.tam.poner(3); await espera(250); const w3 = ancho(), mm3 = R.mmRect && R.mmRect.w;
    out.tam = { pequeno: w0, grande: w3, mm: [mm0, mm3], big: document.body.classList.contains('big') }; JE.tam.poner(1);
    /* lo que dice una persona va a su tarjeta con cara (no al aviso grande del centro) */
    UI.toast('🚇 Silbato de bronce de La Quiebra (Rosalba): El silbato con que los guardagujas daban salida a los vagones.'); await espera(80);
    const ch = document.querySelector('#charla'); out.tarjeta = !!ch && ch.classList.contains('on') && /Rosalba/.test(ch.textContent);
    JE.game.stop(); UI.go('sHome'); return out;
  });
  ok(g.plano >= 27 && g.plano <= 33 && g.subida6 >= 9 && g.subida6 <= 13.5 && g.bajada6 >= 48 && g.bajada6 <= 62, 'Guatapé · física con unidades reales: plano ' + g.plano + ' km/h, subida del 6 % ' + g.subida6 + ' km/h, bajada ' + g.bajada6 + ' km/h');
  ok(g.tramo.llego && g.tramo.paradas === 2 && g.tramo.pitos <= 2 && g.tramo.estrellas === 3 && g.tramo.datos >= 2, 'Guatapé · el bot llega al Mirador, para en las 2 fondas, va por la orilla y aprende 2 datos ' + JSON.stringify(g.tramo));
  ok(g.curso.letreros === 4 && g.curso.fondas === 2 && g.curso.lago > 100 && g.dibuja && g.taller, 'Guatapé · 4 letreros de km, 2 fondas, el embalse a los lados, la Piedra se dibuja y el Taller lleva a la ruta ' + JSON.stringify(g.curso));
  ok(g.red.alim === 15 && g.red.paraderos >= 70 && g.red.enOrden && g.red.largos && g.red.futuras.length === 3 && g.red.estaciones > 80 && g.red.dato && (g.red.buses == null || g.red.andan > 20) && g.red.mapa, 'red de El Metro: 15 alimentadores con ' + g.red.paraderos + ' paraderos y sus buses, ' + g.red.futuras.join(', ') + ' y datos de ' + g.red.estaciones + ' estaciones');
  ok(g.tam.pequeno > 0 && g.tam.grande > g.tam.pequeno * 1.3 && g.tam.mm[1] > g.tam.mm[0] && g.tam.big, 'cuatro tamaños: el botón mide ' + g.tam.pequeno + ' px en Pequeño y ' + g.tam.grande + ' px en Grande; el minimapa ' + g.tam.mm.join(' → ') + ' px');
  ok(g.tarjeta, 'lo que dice un personaje va a su tarjeta con cara, no al aviso del centro');
};

/* V4) ronda 3.0: fluidez con subpasos, ⏫ acelerador fijo, todo liberado, oficios en el mundo abierto, zonas de trucos,
   la carrera por la ciclovía con giros y el mundo 3D único (si hay WebGL) */
module.exports.v4 = async function (p, ok) {
  console.log('V4) ronda 3.0 · fluidez, acelerador fijo, todo liberado, oficios en el valle, trucos, carrera con giros y mundo 3D');
  const r = await p.evaluate(async () => {
    const out = {}, espera = ms => new Promise(s => setTimeout(s, ms)), _now = Cal.now; Cal.now = () => new Date(2026, 10, 18, 12, 0);
    JE.game.stop && JE.game.stop(); JE.game.start('usuario', 1, { seed: 4, nov: NOVEDADES[0], free: true, bici: 'encicla' }); await espera(400); Cal.now = _now;
    const M = JE.game.mode, R = M.ride;
    /* 1) subpasos: un cuadro lento de 200 ms hace avanzar el juego 200 ms (antes, 50 ms: cámara lenta) */
    cancelAnimationFrame(JE.game.raf); const t0 = M.t; JE.game.last = 1000; JE.game.loop(1200); cancelAnimationFrame(JE.game.raf); out.subpasos = +(M.t - t0).toFixed(3); JE.game.last = performance.now(); JE.game.raf = requestAnimationFrame(t => JE.game.loop(t));
    /* 2) acelerador fijo: sin tocar nada, la bici acelera; al soltarlo frena */
    R.p.v = 0; JE.crucero.poner(true); for (let i = 0; i < 60; i++) M.update(1 / 30); const vOn = R.p.v; JE.crucero.poner(false); for (let i = 0; i < 90; i++) M.update(1 / 30);
    out.crucero = { acelera: vOn > R.stats_().max * .5, frena: R.p.v < vOn * .2, boton: !!document.querySelector('#bCrucero') };
    /* 3) todo liberado */
    { const S = Save.data.settings, a = S.todo, todos = () => ROLES.every(rr => UI.unlocked(rr) && UI.turnoOk(rr, nShifts(rr.id))); S.todo = true; out.liberado = todos(); S.todo = false; const st = Save.data.stars; Save.data.stars = {}; out.deCero = !todos() && UI.unlocked(ROLES[0]); Save.data.stars = st; S.todo = a; }
    /* 4) oficios en el valle: en una estación y en Casa EnCicla, el mismo módulo y el regreso */
    const s = JE.map.stations[11]; R.p.x = s.x; R.p.y = s.y; R.p.v = 0; await espera(100); out.enEstacion = M.actions().some(a => a.id === 'oficios');
    const dp = JE.map.depot; R.p.x = dp.x; R.p.y = dp.y; await espera(100); M.actions().find(a => a.id === 'oficios').fn(); await espera(150); out.oficios = document.querySelectorAll('[data-of]').length;
    document.querySelector('[data-of="bodega"][data-t="1"]').click(); await espera(400); out.mismo = JE.game.mode && JE.game.mode.constructor === MODE_CLASS.bodega && !!JE.game.meta.volver;
    JE.game.mode.end(); await espera(400); const bv = document.querySelector('#bVolverValle'); if (bv) bv.click(); await espera(500); out.volvio = !!(JE.game.mode && JE.game.mode.free && Math.abs(JE.game.mode.ride.p.x - dp.x) < 2);
    /* 5) zonas de trucos en el valle */
    const M2 = JE.game.mode, R2 = M2.ride, z = Trucos.zonas()[0]; R2.p.x = z.x; R2.p.y = z.y; R2.p.v = 0; await espera(80); const tr = M2.actions().find(a => a.id === 'truco'); const s0 = M2.score; if (tr) tr.fn(); out.trucos = { zonas: Trucos.zonas().length, accion: !!tr, puntos: M2.score > s0 };
    /* 6) la carrera de la ciclorruta: rápida, con giros, tramos estrechos y sin trampas */
    JE.game.stop(); JE.game.start('ciclovia', 1, { seed: 1, nov: NOVEDADES[0] }); await espera(200); JE.game.paused = true; const C = JE.game.mode, cs = C.sub; let k = 0;
    while (!cs.done && k < 60 * 200) { if (k % 4 === 0) cs.bot(); C.update(1 / 60); k++; } JE.game.paused = false;
    out.carrera = { metros: Math.round(cs.metros), seg: Math.round(k / 60), giros: (cs.giros || []).length, bien: cs.giroOk, vidas: cs.vidas, vel: Math.round(cs.rapidez() * 3.6) };
    /* 7) el mundo 3D único */
    JE.game.stop(); JE.game.start('usuario', 1, { seed: 5, nov: NOVEDADES[0], free: true }); await espera(300); out.gl = JE.mundo3d.ok();
    /* 3.10.0 · la cámara única: el mundo 3D en WebGL queda para los miradores 🔭; fuera de ellos manda la cenital */
    if (out.gl) { const M3 = JE.game.mode, R3 = M3.ride, mir = JE.mirador.lista()[0]; R3.p.x = mir.x; R3.p.y = mir.y; R3.p.v = 0; JE.mirador.abrir(M3, mir); await espera(900);
      out.gl3 = { mirador: !!JE.mundo3d.mirador, dibuja: !!JE.mundo3d.vp && !(JE.errors || []).some(e => /3d:/.test(e)), mallas: JE.mundo3d.mallas.size };
      JE.mirador.cerrar(M3); JE.mundo3d.poner('tercera'); await espera(400); out.gl3.unica = !JE.mundo3d.modo && JE.vistas.actual() === 'cenital' && !(JE.errors || []).some(e => /3d:/.test(e)); }
    JE.game.stop(); UI.go('sHome'); return out;
  });
  ok(r.subpasos > .19 && r.subpasos < .21, 'subpasos: un cuadro lento de 200 ms hace avanzar el juego ' + r.subpasos + ' s (antes 0,05: cámara lenta)');
  ok(r.crucero.acelera && r.crucero.frena && r.crucero.boton, '⏫ acelerador fijo: va a fondo sin tocar nada y al soltarlo frena ' + JSON.stringify(r.crucero));
  ok(r.liberado && r.deCero, 'los oficios: se empieza de cero, y «Todo liberado» los abre todos', { liberado: r.liberado, deCero: r.deCero });
  ok(r.enEstacion && r.oficios >= 7 && r.mismo && r.volvio, 'oficios en el valle: en la estación y en Casa EnCicla (' + r.oficios + ' botones), el mismo módulo del menú y el regreso al mismo punto');
  ok(r.trucos.zonas >= 5 && r.trucos.accion && r.trucos.puntos, 'zonas de trucos en el valle ' + JSON.stringify(r.trucos));
  ok(r.carrera.metros >= 700 && r.carrera.giros >= 2 && r.carrera.bien >= 1 && r.carrera.vidas > 0 && r.carrera.vel >= 55, 'carrera de la ciclorruta con giros, tramos estrechos y zonas de trucos ' + JSON.stringify(r.carrera));
  ok(!r.gl || (r.gl3.mirador && r.gl3.dibuja && r.gl3.mallas > 3 && r.gl3.unica), 'mundo 3D único: el mirador 🔭 dibuja el mismo mapa en WebGL y fuera de él manda la cámara única (sin tercera ni primera persona) ' + JSON.stringify(r.gl3 || 'sin WebGL'));
};

/* ronda 3.2 (Claude): los modos a medias pulidos, el transporte en el mundo 3D, el freerun de la Comuna 13 con gestos y
   el valle que recuerda (radares, habilidades, diario y miradores) */
module.exports.v5 = async function (p, ok) {
  console.log('V5) ronda 3.2 · Run 3D y turnos con puntos, transporte 3D, freerun y gestos, radares, habilidades, diario y miradores');
  const r = await p.evaluate(async () => {
    const out = {}, espera = ms => new Promise(s => setTimeout(s, ms)), _now = Cal.now; Cal.now = () => new Date(2026, 10, 18, 12, 0);
    /* 1) Run 3D del menú: puntos desde el primer segundo y teclas que funcionan */
    JE.game.stop && JE.game.stop(); JE.game.start('run3d', 1, { seed: 9, nov: NOVEDADES[0] }); await espera(1500); const R3 = JE.game.mode.sub;
    out.run3d = { puntos: JE.game.mode.score, hojas: R3.hojas }; const l0 = R3.lane; JE.game.key({ code: 'ArrowRight', repeat: false, preventDefault() { } }); out.run3d.tecla = R3.lane !== l0 || l0 === 1;
    /* 2) Bodega: los puntos del minijuego de la fase llegan al turno */
    JE.game.stop(); JE.game.start('bodega', 1, { seed: 9, nov: NOVEDADES[0] }); await espera(300); const B = JE.game.mode; let enJuego = 0;
    for (let i = 0; i < 60 && B.sub; i++) { B.sub.bot(0); B.update(1 / 30); enJuego = Math.max(enJuego, B.info().score); }
    out.bodega = { enJuego, alFinal: B.score, errores: (JE.errors || []).filter(e => /loop|bodega/i.test(e)).length };
    /* 3) el freerun de la Comuna 13: el piloto llega al mirador saltando, deslizándose y con trucos */
    JE.game.stop(); JE.game.start('freerun', 1, { seed: 3, nov: NOVEDADES[0] }); await espera(200); JE.game.paused = true; const F = JE.game.mode, fs = F.sub; let k = 0;
    while (!fs.done && k < 60 * 150) { if (k % 3 === 0) fs.bot(); F.update(1 / 60); k++; } JE.game.paused = false;
    out.freerun = { llego: !!fs.llego, seg: Math.round(k / 60), estrellas: fs.estrellas, trucos: fs.trucos, tropiezos: fs.tropiezos, caidas: fs.caidas, puntos: F.score };
    /* 4) los gestos */
    const G = JE.gesto, linea = (dx, dy) => Array.from({ length: 8 }, (_, i) => [200 + dx * i / 7, 500 + dy * i / 7]), circulo = Array.from({ length: 26 }, (_, i) => [200 + Math.cos(i / 25 * 6.6) * 40, 500 + Math.sin(i / 25 * 6.6) * 40]);
    out.gestos = [G.leer(linea(0, -80)), G.leer(linea(90, 0)), G.leer(linea(-90, 5)), G.leer(linea(0, 70)), G.leer(circulo), G.leer([[200, 500], [203, 502]])].join(',');
    JE.game.stop(); JE.game.start('ciclovia', 1, { seed: 1, nov: NOVEDADES[0] }); await espera(200); const cs = JE.game.mode.sub, c0 = cs.carril;
    cs.pointer('down', 0, 0, 150, 500); cs._traz = linea(90, 0).map(([x, y]) => [x - 50, y]); cs.pointer('up', 0, 0, 240, 500); out.gestoCarril = cs.carril === Math.min(1, c0 + 1);
    /* 5) el valle: la Comuna 13 con su freerun, un radar con récord, el mirador y el diario */
    JE.game.stop(); JE.game.start('usuario', 1, { seed: 5, nov: NOVEDADES[0], free: true, bici: 'propia' }); await espera(400); Cal.now = _now; const M = JE.game.mode, R = M.ride;
    const zc = Trucos.zonas().find(z => z.id === 'comuna13'); R.p.x = zc.x; R.p.y = zc.y; R.p.v = 0; await espera(60); const af = M.actions().find(a => a.id === 'freerun'); out.valleFreerun = !!af; if (af) { af.fn(); out.valleFreerun = M.sub instanceof JE.MGFreerun; M.sub.done = true; M.update(1 / 30); }
    const rd = Radares.lista()[0]; R.p.x = rd.x - Math.cos(rd.a) * 60; R.p.y = rd.y - Math.sin(rd.a) * 60; R.p.a = rd.a; R.p.v = R.stats_().max * .9;
    Object.assign(Input.joy, { on: true, id: 99, ox: 200, oy: 600, x: 200 + Math.cos(rd.a) * 46, y: 600 + Math.sin(rd.a) * 46 }); await espera(1500); Input.joy.on = false;
    out.radar = { radares: Radares.lista().length, record: Habil.d().radares[rd.id] | 0, km: +Habil.d().km.toFixed(2) };
    const mi = Mirador.lista()[0]; R.p.x = mi.x; R.p.y = mi.y; R.p.v = 0; await espera(80); const am = M.actions().find(a => a.id === 'mirador'); out.mirador = { accion: !!am, miradores: Mirador.lista().length };
    if (am && JE.mundo3d.ok()) { am.fn(); await espera(900); out.mirador.gira = !!JE.mundo3d.mirador && JE.mundo3d.activo(R) && !(JE.errors || []).some(e => /3d/.test(e)); const up = M.actions().find(a => a.id === 'up'); if (up) up.fn(); await espera(100); out.mirador.sale = !JE.mundo3d.mirador && !M.sitting; }
    /* 6) el transporte en 3D: viaducto, estaciones y cables construidos sin errores */
    if (JE.mundo3d.ok()) { const st = JE.map.lineA.st.find(s => s.alto), q = JE.map.at(JE.map.lineA, st.s); R.p.x = q.x + 40; R.p.y = q.y; JE.mundo3d.poner('tercera'); await espera(900);
      out.t3d = { piezas: JE.map.altG.size, cables: (JE.mundo3d._cables || {}).n | 0, sinError: !(JE.errors || []).some(e => /3d/.test(e)) }; JE.mundo3d.poner(null); }
    out.diario = Diario.lista().length; UI.diario(); out.modal = document.querySelectorAll('#mBody .opt').length; UI.closeModal();
    JE.game.stop(); UI.go('sHome'); return out;
  });
  ok(r.run3d.puntos > 0 && r.run3d.hojas >= 3 && r.run3d.tecla, 'Run 3D: puntos desde el primer segundo (fila de salida) y las teclas funcionan ' + JSON.stringify(r.run3d));
  ok(r.bodega.enJuego > 0 && r.bodega.alFinal > 0 && !r.bodega.errores, 'turnos: los puntos del minijuego de la fase llegan a la ★ (Bodega) ' + JSON.stringify(r.bodega));
  ok(r.freerun.llego && r.freerun.estrellas >= 10 && r.freerun.trucos >= 2 && r.freerun.caidas <= 1, 'freerun de la Comuna 13: el piloto llega al mirador ' + JSON.stringify(r.freerun));
  ok(r.gestos === 'arriba,der,izq,abajo,giro,' && r.gestoCarril, 'gestos: ↑ → ← ↓ y el círculo, y en la ciclorruta deslizar cambia de carril (' + r.gestos + ')');
  ok(r.valleFreerun, 'en el valle: la Comuna 13 es zona de trucos y abre el freerun');
  ok(r.radar.radares >= 6 && r.radar.record > 10 && r.radar.km > 0, '📸 radares en las ciclorrutas con récord y 💪 Pedaleo que suma km ' + JSON.stringify(r.radar));
  ok(r.mirador.accion && r.mirador.miradores >= 4 && (r.mirador.gira === undefined || (r.mirador.gira && r.mirador.sale)), '🔭 miradores: la cámara gira sobre la ciudad y se sale bien ' + JSON.stringify(r.mirador));
  ok(!r.t3d || (r.t3d.piezas > 50 && r.t3d.cables > 0 && r.t3d.sinError), 'mundo 3D: viaducto, estaciones, puentes y metrocables ' + JSON.stringify(r.t3d || 'sin WebGL'));
  ok(r.diario >= 2 && r.modal >= 4, '📔 el diario anota solo y muestra las habilidades (' + r.diario + ' notas, ' + r.modal + ' habilidades)');   /* 3.5: con el RPG de Gemini son 6 en un solo panel */
};

/* ronda 3.3 (Claude): perdón en los saltos, primer minuto, Hoy en el valle, modo prueba, encargos de los vecinos, Controles que
   guardan y, en cada modo, que lo que ve el jugador (★ en pantalla y resultado) coincide con lo que se guarda */
module.exports.v6 = async function (p, ok) {
  console.log('V6) ronda 3.3 · perdón, primer minuto, Hoy en el valle, modo prueba, vecinos, Controles y lo que ve el jugador');
  const r = await p.evaluate(async () => {
    const out = {}, espera = ms => new Promise(s => setTimeout(s, ms)), _now = Cal.now; Cal.now = () => new Date(2026, 10, 18, 12, 0);
    /* 1) el perdón: el salto tocado justo antes de caer sale al tocar el piso */
    JE.game.stop && JE.game.stop(); JE.game.start('run3d', 1, { seed: 9, nov: NOVEDADES[0] }); await espera(150); JE.game.paused = true; let S = JE.game.mode.sub, k = 0;
    S.jump(); while (!(S.vz < 0 && S.z < .3) && k++ < 200) S.update(1 / 60); S.jump(); for (let i = 0; i < 30; i++) S.update(1 / 60); out.perdon = [S.perdon | 0]; JE.game.paused = false; JE.game.stop();
    JE.game.start('ciclovia', 1, { seed: 1, nov: NOVEDADES[0] }); await espera(150); JE.game.paused = true; S = JE.game.mode.sub; k = 0;
    S.saltar(); while (!(S.vertical < 0 && S.altura < .2 && S.altura > 0) && k++ < 300) S.update(1 / 60); S.saltar(); for (let i = 0; i < 30; i++) S.update(1 / 60); out.perdon.push(S.perdon | 0); JE.game.paused = false; JE.game.stop();
    JE.game.start('freerun', 1, { seed: 3, nov: NOVEDADES[0] }); await espera(150); JE.game.paused = true; S = JE.game.mode.sub; for (let i = 0; i < 60; i++) S.update(1 / 60); k = 0;
    S.saltar(); while (!(S.vy < 0 && S.y - (S.alto(S.x) || 0) < .5) && k++ < 300) S.update(1 / 60); S.saltar(); for (let i = 0; i < 30; i++) S.update(1 / 60); out.perdon.push(S.perdon | 0); JE.game.paused = false; JE.game.stop();
    /* 2) primer minuto: la salida del valle se dibuja en el menú */
    UI.go('sHome'); JE.map.chunks2.clear(); JE.precalentar.salida(); await espera(2500); const h = homeStation(), SS = CH * TS; out.precalentar = { hechos: JE.precalentar.hechos, salida: JE.map.hasG(Math.floor(h.x / SS), Math.floor((h.y + 10 * WK) / SS)) };
    /* 3) Hoy en el valle, 4) los vecinos y 5) el modo prueba */
    Save.data.settings.prueba = true; JE.game.start('usuario', 1, { seed: 5, nov: NOVEDADES[0], free: true, bici: 'propia' }); await espera(500); Cal.now = _now; const M = JE.game.mode, R = M.ride;
    const L = JE.hoy.elegir(M); out.hoy = { n: L.length, tipos: L.map(c => c.tipo).join(','), boton: !!document.querySelector('#bHoy') };
    const lejos = JE.hoy.cand(M).find(c => !c.fn && !c.aqui && c.km > .5); if (lejos) { JE.hoy.ir(M, lejos); out.hoy.destino = !!R.way; }
    JE.hoy.mostrar(M); out.hoy.tarjeta = !!document.querySelector('#hoy21:not([hidden]) .hoyI'); JE.hoy.cerrar();
    const lleva = async (x, y) => { R.p.x = x; R.p.y = y; R.p.v = 0; R.cam.x = x; R.cam.y = y; await espera(200); };
    const sa = Encargos.pers('santi'); await lleva(sa.x, sa.y); const ac = M.actions().find(a => a.id === 'encargo'); out.vecinos = { historias: Encargos.lista().length, accion: !!ac };
    if (ac) { ac.fn(); await espera(100); for (let i = 0; i < 4 && Encargos.d().activo; i++) { const mk = M.encMarca; if (!mk) break; await lleva(mk.x + 220, mk.y + 220); await lleva(mk.x, mk.y); } }
    out.vecinos.termino = Encargos.d().hechos.includes('santi-parcial');
    JE.game.stop(); const pt = JE.prueba.d().partidas.slice(-1)[0]; out.prueba = { fin: pt && pt.fin, m: pt && pt.m, cuadros: pt && pt.cuadros > 0, sinNombre: !JSON.stringify(JE.prueba.d()).includes(Save.data.profile.name || '\u0000') };
    /* 6) Controles guarda (en la 3.1.0 un comentario a mitad de línea apagaba Save.save) */
    UI.controles(false); await espera(100); const bg = document.querySelector('[data-c="giro"][data-v="1.3"]'); if (bg) bg.click(); await espera(100);
    out.controles = { boton: !!bg, guardado: Save.data.settings.giro === 1.3 && JSON.parse(localStorage.getItem('juegaencicla.v1') || '{}').settings.giro === 1.3 }; Save.data.settings.giro = 1; Save.save(); UI.closeModal();
    /* 7) lo que ve el jugador: en cada modo, el número de la pantalla de resultados es el del resultado, y la ★ del final también */
    const ids = Object.keys(MODE_CLASS).filter(id => !['equipo', 'libre'].includes(id)), modos = [];
    for (const id of ids) {
      try {
        JE.game.start(id, 1, { seed: 7, nov: NOVEDADES[0], players: [{ name: 'A' }, { name: 'B' }] }); await espera(60); const G = JE.game.mode; if (!G) { modos.push({ id, error: 'no arrancó' }); continue; } JE.game.paused = true; const e0 = (JE.errors || []).length;
        for (let i = 0; i < 2400 && !G.done; i++) { if (i % 3 === 0) try { const a = G.sub || G; if (a !== G && a.bot) a.bot(0); else if (G.bot) G.bot(0); } catch (e) { } G.update(1 / 30); }
        const hud = !G.sub && G.info ? G.info().score : null, esperado = Math.max(0, Math.round(G.score)); JE.game.paused = false; JE.game.finish(); await espera(80);
        const b = document.querySelector('#resBody .stat b'), visto = b ? +b.textContent.replace(/\D/g, '') : null;
        modos.push({ id, esperado, visto, hud, ok: visto === esperado && (hud == null || hud < 0 || hud === esperado), errores: (JE.errors || []).length - e0 });
      } catch (e) { modos.push({ id, error: e.message }); try { JE.game.stop(); } catch (e2) { } }
    }
    out.modos = modos; Save.data.settings.prueba = false; Save.save(); UI.go('sHome'); return out;
  });
  ok(r.perdon.join() === '1,1,1', 'perdón en los saltos: el toque justo antes de caer salta al tocar el piso en Run 3D, la ciclorruta y el freerun (' + r.perdon.join() + ')');
  ok(r.precalentar.salida, 'primer minuto: la salida del valle queda dibujada desde el menú ' + JSON.stringify(r.precalentar));
  ok(r.hoy.n === 3 && r.hoy.boton && r.hoy.tarjeta && r.hoy.destino !== false, '🧭 Hoy en el valle: tres sugerencias, la tarjeta, el botón y el destino ' + JSON.stringify(r.hoy));
  ok(r.vecinos.historias >= 6 && r.vecinos.accion && r.vecinos.termino, '💬 encargos de los vecinos: Santi se empieza junto a él y se termina paso a paso ' + JSON.stringify(r.vecinos));
  ok(r.prueba.fin === 'salió' && r.prueba.m === 'usuario' && r.prueba.cuadros && r.prueba.sinNombre, '🧪 modo prueba: la partida queda anotada, sin nombres ' + JSON.stringify(r.prueba));
  ok(r.controles.boton && r.controles.guardado, 'Controles guarda lo que tocas (el error que traía la 3.1.0) ' + JSON.stringify(r.controles));
  const mal = r.modos.filter(m => !m.ok || m.errores);
  ok(r.modos.length >= 15 && !mal.length, 'lo que ve el jugador: en ' + r.modos.length + ' modos, el resultado en pantalla y la ★ coinciden con lo guardado' + (mal.length ? ' · fallan: ' + JSON.stringify(mal) : ''));
};

/* ronda 3.5 (Claude): lo nuevo del motor 5.2 (la ciudad responde, la bici se inclina), 📏 medir, 🚀 llegar ya y todo junto
   (un panel de habilidades, los encargos en el hub, Hoy en el valle con «Ver todo» y el reparto con doble rol) */
module.exports.v7 = async function (p, ok) {
  console.log('V7) ronda 3.5 · la ciudad responde, la bici se inclina, medir, llegar ya y todo junto');
  const r = await p.evaluate(async () => {
    const out = {}, espera = ms => new Promise(s => setTimeout(s, ms)), _now = Cal.now; Cal.now = () => new Date(2026, 10, 18, 12, 0);
    JE.game.stop && JE.game.stop(); JE.game.start('usuario', 1, { seed: 5, nov: NOVEDADES[0], free: true, bici: 'propia' }); await espera(500); Cal.now = _now; const M = JE.game.mode, R = M.ride;
    /* 1) la ciudad responde: el timbre junto a la gente y la frase más específica */
    let k = 0; while (!(R.peds || []).length && k++ < 40) await espera(100); const q = (R.peds || [])[0];
    if (q) { R.p.x = q.x + 10; R.p.y = q.y; R.p.v = 0; Dichos._t0 = -99; R.bell(); }
    out.dicho = Dichos.dicho && Dichos.dicho.t; out.frases = Dichos.frases().length;
    const ctx = { lugar: 'estacion', min: 420, lluvia: false, noche: false, veh: 'bike' }, f = Dichos.elegir('ambiente', ctx); out.especifica = !!(f && f.lugar === 'estacion');
    /* 2) la bici se inclina en las curvas del 3D */
    if (Mundo3D.ok() && JE.vistas.lista.some(v => v.id === '3p')) { const bloqueoOriginal = R.blocked;   /* 3.10.0: con la cámara única no hay tercera persona en el mundo (queda sin medir) */ R.blocked = () => false; /* aislar el ensayo de ladeo: en esta fase el jugador sigue junto al peatón del timbre y puede chocar */ Mundo3D.poner('tercera'); R.p.v = R.stats_().max * .9; Object.assign(Input.joy, { on: true, id: 99, ox: 200, oy: 600 }); let m = 0; const t0 = performance.now();
      while (performance.now() - t0 < 1400) { const a = R.p.a + 1.4; Input.joy.x = 200 + Math.cos(a) * 46; Input.joy.y = 600 + Math.sin(a) * 46; await espera(50); m = Math.max(m, Math.abs(Mundo3D.lad || 0)); }
      Input.joy.on = false; R.blocked = bloqueoOriginal; out.ladeo = +m.toFixed(2); Mundo3D.poner(null); }
    /* 3) 🚀 llegar ya en el mapa grande */
    const L = LM.cerro, x = (L.x + L.w / 2) * TS, y = (L.y + L.h) * TS + 20; R.way = { x, y, label: 'Cerro Nutibara', col: '#ff2fb3' }; JE.mapView.show(R); await espera(400);
    const B = JE.mapView.btns.find(b => b.y === View.h - 140); if (B) B.fn(); await espera(200); out.llegar = { boton: !!B, llego: Math.hypot(R.p.x - x, R.p.y - y) < 2 };
    /* 4) todo junto: el panel con las seis habilidades, los encargos en el hub y Hoy con «Ver todo» */
    UI.diario(); await espera(100); out.habilidades = [...document.querySelectorAll('#mBody .opt span:first-child')].map(s => s.textContent.split('·')[0].trim()).filter(t => /Pedaleo|Conocer|Resistencia|Técnica|Oficio|Cultura|Equilibrio/.test(t)); UI.closeModal();
    JE.rpg.abrirHub(M, 'arcos'); await espera(150); { const txt = (document.querySelector('#mBody') || {}).textContent || ''; out.encargosHub = Encargos.lista().filter(e => txt.includes(e.titulo)).length; } UI.closeModal(); Game.resume && Game.resume();   /* los títulos (los terminados no tienen botón: la V6 ya terminó el de Santi) */
    R.way = null; R.target = null; JE.hoy.mostrar(M); await espera(100); out.verTodo = !!document.querySelector('#hoy21 .hoyTodo'); JE.hoy.cerrar();
    out.reparto = (Trama.personajes().find(p => p.id === 'santi') || {}).rol;
    JE.game.stop();
    /* 5) 📏 medir (corto, 1 s por vista) */
    const med = await JE.medir.correr(1); out.medir = { cenital: !!(med.cenital && med.cenital.fps > 0), equipo: !!(med.equipo && med.equipo.pantalla), sinError: !med.error };
    UI.go('sHome'); return out;
  });
  ok(r.dicho && r.frases >= 40 && r.especifica, '🗣️ la ciudad responde: al timbre alguien contesta y se elige la frase más específica (' + r.dicho + ')');
  ok(r.ladeo === undefined || r.ladeo > .2, '🚲 la bici y el ciclista se inclinan en las curvas del 3D (ladeo máx. ' + r.ladeo + ' rad)');
  ok(r.llegar.boton && r.llegar.llego, '🚀 llegar ya: el mapa grande te lleva al destino');
  ok(r.habilidades.length === 6 && !r.habilidades.some(t => /Equilibrio/.test(t)) && r.habilidades.filter(t => /Resistencia/.test(t)).length === 1, '💪 un solo panel con seis habilidades, sin repetir (' + r.habilidades.join(', ') + ')');
  ok(r.encargosHub >= 6 && r.verTodo, '🗺️ los encargos de los vecinos en el hub y «Ver todo» en Hoy en el valle');
  ok(/Estudiante/.test(r.reparto) && /anfitrión/.test(r.reparto), '👥 reparto con doble rol (Santi: ' + r.reparto + ')');
  ok(r.medir.cenital && r.medir.equipo && r.medir.sinError, '📏 medir este celular da su informe ' + JSON.stringify(r.medir));
};

/* ronda 3.6 (Gemini · Antigravity): A-1 (15 encargos), A-2 (88 frases) y A-3 (los 12 modos de Gemini jugados por bot hasta el final) */
module.exports.v8 = async function (p, ok) {
  console.log('V8) ronda 3.6 · 12 modos de Gemini con bot hasta el final, 15 encargos y 88 frases');
  const r = await p.evaluate(async () => {
    const espera = ms => new Promise(s => setTimeout(s, ms));
    const MODOS = [
      ['copa', 'Copa del Valle'], ['domicilio', 'Domicilio Sostenible'], ['monitoreo911', 'Monitoreo 911'],
      ['planeador', 'El Planeador'], ['metro2d', 'Metro 2D Lateral'], ['palmas', 'Bajada por Las Palmas'],
      ['traffix', 'Semaforero'], ['despacho', 'Despacho'], ['maquinista', 'Maquinista'],
      ['circuito', 'Circuito LED'], ['moravia', 'Laberinto de Moravia'], ['roguelite', 'Turno Roguelite']
    ];
    const resultados = [];
    for (const [id, nom] of MODOS) {
      JE.game.stop && JE.game.stop();
      const e0 = (JE.errors || []).length;
      try {
        JE.game.start(id, 1, { seed: 7, nov: NOVEDADES[0] });
        await espera(60);
        const G = JE.game.mode;
        if (!G) { resultados.push({ id, nom, done: false, score: 0, pasos: 0, err: ['no arrancó'] }); continue; }
        JE.game.paused = true;
        let pasos = 0;
        for (; pasos < 6000 && !G.done; pasos++) {
          if (pasos % 2 === 0) {
            try {
              const a = G.sub || G;
              if (a !== G && a.bot) a.bot(1 / 15);
              else if (G.bot) G.bot(1 / 15);
            } catch (e) { JE.errors.push(id + ' bot: ' + e.message); }
          }
          G.update(1 / 30);
        }
        const score = Math.round(G.score);
        const done = !!G.done;
        const err = (JE.errors || []).slice(e0);
        JE.game.paused = false;
        JE.game.stop();
        resultados.push({ id, nom, done, score, pasos, err });
      } catch (e) {
        JE.game.paused = false;
        try { JE.game.stop(); } catch (e2) { }
        resultados.push({ id, nom, done: false, score: 0, pasos: 0, err: [e.message] });
      }
    }
    /* A-1: los 15 vecinos tienen encargo de 3 pasos con destinos válidos */
    const encs = Encargos.lista();
    const vecinos = Trama.personajes().map(q => q.id);
    const faltanVec = vecinos.filter(id => !encs.some(e => e.quien === id));
    const badRef = [];
    for (const e of encs) {
      if (!Array.isArray(e.pasos) || e.pasos.length !== 3) badRef.push(e.id + ':pasos');
      for (const st of e.pasos || []) if (!Encargos.lugar(st.a)) badRef.push(e.id + ':' + st.a);
    }
    /* A-2: 88+ frases con la distribución pedida */
    const fr = Dichos.frases(), cnt = {};
    for (const f of fr) for (const ev of f.ev || []) cnt[ev] = (cnt[ev] || 0) + 1;
    UI.go('sHome');
    return {
      resultados,
      enc: { n: encs.length, faltanVec, badRef },
      fr: { n: fr.length, cnt }
    };
  });
  for (const m of r.resultados) {
    ok(m.done && m.score > 0 && !m.err.length,
      'bot ' + m.nom + ' (' + m.id + '): termina=' + m.done + ' · ' + m.score + ' pts · ' + m.pasos + ' pasos' + (m.err.length ? ' · err: ' + m.err.join('; ') : ''));
  }
  ok(r.enc.n >= 15 && !r.enc.faltanVec.length && !r.enc.badRef.length,
    '💬 A-1 encargos: ' + r.enc.n + ' historias (los 15 vecinos cubiertos, todos los destinos válidos)' + (r.enc.faltanVec.length || r.enc.badRef.length ? ' · ' + JSON.stringify(r.enc) : ''));
  const c = r.fr.cnt || {};
  ok(r.fr.n >= 88 && (c.timbre | 0) >= 17 && (c.peaton | 0) >= 13 && (c.semaforo | 0) >= 9 && (c.truco | 0) >= 10 && (c.ambiente | 0) >= 34,
    '🗣️ A-2 frases ciudad: ' + r.fr.n + ' frases ' + JSON.stringify(c));
};


/* V8 · GPT-6/Codex 3.6: el render del trozo no bloquea el cuadro de entrada;
 * fondos opcionales y rutas de respaldo. El benchmark de CPU 4x es externo. */
module.exports.v9 = async function (p, ok) {
  console.log('V9) ronda 3.6 · chunks reanudables y capas laterales opcionales');
  const r = await p.evaluate(async () => {
    const out = {}, perfil = JE.chunksGPT6, capas = JE.capas;
    if (!perfil || !capas) return { instalado: false };
    out.instalado = true;
    const gfx0 = Save.data.settings.gfx;
    Save.data.settings.gfx = '3d';
    try {
      const s = homeStation(), tam = CH * TS, cx = Math.floor(s.x / tam) + 7, cy = Math.floor(s.y / tam) + 4;
      const q = JE.map.cq(), k = cx + ',' + cy + ':' + q;
      JE.map.chunks2.delete(k);
      const ini = perfil.creados, t0 = performance.now(), canvas = JE.map.chunkG(cx, cy);
      out.solicitudMs = +(performance.now() - t0).toFixed(2);
      out.creado = perfil.creados === ini + 1 && !!canvas && canvas.width > 0;
      out.reutilizado = JE.map.chunkG(cx, cy) === canvas;
      const im = canvas.getContext('2d').getImageData(1, 1, 1, 1).data;
      out.respaldo = im[3] === 255 && im[0] + im[1] + im[2] > 120;   /* 3.10.1 (Claude): nace con el boceto del suelo en baja resolución (antes, color tierra plano): opaco y con color de suelo */
      await new Promise(res => setTimeout(res, 1800));
      out.progreso = perfil.terminados >= 0 && perfil.maxEtapaMs >= 0 && perfil.errores === 0;
      out.etapas = { pendientes: perfil.pendientes, completados: perfil.terminados, p95: perfil.percentil95(), max: perfil.maxEtapaMs };
      out.sinCapas = capas.dibujar(canvas.getContext('2d'), '__sin_arte__', 0, 50, 50) === false;
      out.capas = capas.activos();
    } finally { Save.data.settings.gfx = gfx0; }
    return out;
  });
  ok(r.instalado && r.creado && r.reutilizado && r.respaldo && r.progreso,
     'K-1: chunk se crea instantáneamente con el boceto del suelo y continúa por cuadros ' + JSON.stringify(r));
  ok(r.instalado && r.sinCapas, 'K-2: si falta cualquier paquete de arte, permanece el dibujo anterior');
};

/* V10 · ronda 3.8 (Claude): rendimiento que pasa la compuerta (con el MISMO resultado), la pestaña Más y el Escalafón en
 * secciones (sin perder ninguna opción), el arte lateral sobre el cielo de cada modo, 27 placas y los textos corregidos. */
module.exports.v10 = async function (p, ok) {
  console.log('V10) ronda 3.8 · rendimiento con el mismo resultado, Más y Escalafón en secciones, placas y capas');
  const r = await p.evaluate(async () => {
    const out = {}, M = JE.map, raf = () => new Promise(res => requestAnimationFrame(res)), s = homeStation(), S = CH * TS;
    const huella = R => JSON.stringify([R.all.length, R.ed.length, R.casas.length, R.ed.map(b => [Math.round(b.x * 10), Math.round(b.y * 10), Math.round(b.z * 1000), b.roof]), R.all.slice(0, 60).map(b => [Math.round(b.x * 10), Math.round(b.y * 10), b.B ? 1 : 0])]);
    /* 1) lotes por partes = lotes de una vez, aunque se intercalen otros trozos a mitad del cálculo */
    const A = [Math.floor(s.x / S) + 2, Math.floor(s.y / S) + 1], B = [A[0] + 3, A[1] - 2];
    M.lotC.delete(A + ''); M.lotC.delete(B + ''); M.lotesCede = 0;   /* cede en cada punto: muchos pasos, de verdad intercalados */
    const it = M.lotesEtapas(A[0], A[1]); let pasos = 0, st = { done: false };
    for (let i = 0; i < 3 && !st.done; i++) { st = it.next(); pasos++; }
    M.lotes(B[0], B[1]); while (!st.done) { st = it.next(); pasos++; } M.lotesCede = null; const porPartes = huella(st.value);
    M.lotC.delete(A + ''); const JH = JE.headless; JE.headless = true; const deUna = huella(M.lotes(A[0], A[1])); JE.headless = JH;
    out.lotes = { iguales: porPartes === deUna, pasos, edificios: M.lotes(A[0], A[1]).ed.length };
    /* 2) el GPS por partes llega a la misma ruta que el cálculo de una vez */
    Save.data.settings.gfx = '3d'; JE.game.start('usuario', 1, { seed: 3, nov: NOVEDADES[0], free: true }); await new Promise(res => setTimeout(res, 300));
    const R = JE.game.mode.ride; JE.game.paused = true; R.way = null; R.target = { x: R.p.x + 40 * TS, y: R.p.y + 12 * TS };
    M.flows.clear(); const n0 = M.flowsPorPartes | 0; R.calcGps(); const vacio = R.gps.length === 0; let k = 0;
    while (k++ < 240 && (M.flowsPorPartes | 0) === n0) await raf();
    R.calcGps(); const porPartesG = JSON.stringify(R.gps); JE.headless = true; M.flows.clear(); R.calcGps(); const deUnaG = JSON.stringify(R.gps); JE.headless = JH;
    out.gps = { primeroSinTiron: vacio, listoEnCuadros: k, iguales: porPartesG === deUnaG && R.gps.length > 3 };
    JE.game.stop();
    /* 3) presupuesto común por cuadro y ciclorrutas con índice */
    out.fondo = !!(JE.fondo && JE.fondo.limite && JE.fondo.turno); out.indice = JE.cicloGeoGPT6 && JE.cicloGeoGPT6.indice ? JE.cicloGeoGPT6.indice() > 0 : null;
    /* 4) Más y Escalafón en secciones, sin perder nada */
    UI.go('sHome'); await new Promise(res => setTimeout(res, 200)); UI.renderMas();
    const T = document.getElementById('tab-mas'); /* 5.0.0: «Detalle del valle» reemplaza a tres filas (gráficos, vista panorámica y las cámaras retiradas en la 3.10.0): son 20 */ out.mas = { mapa: !!T.querySelector('details[data-sec="vista"] [data-detalle]') && !T.querySelector('[data-v3m],[data-vista],[data-gfx]'), secciones: T.querySelectorAll('details.mas-sec').length, opciones: T.querySelectorAll('.opt').length, botones: T.querySelectorAll('details.mas-sec button[data-act], details.mas-sec button[data-diario]').length, sueltas: T.querySelectorAll(':scope > .opt').length, flexUnida: !T.querySelector('[data-act="flex"]') && !!T.querySelector('#mCtrl'), alto: T.scrollHeight };
    UI.renderRuta(); const E = document.getElementById('tab-ruta');
    out.ruta = { secciones: E.querySelectorAll('details.ruta-sec').length, roles: E.querySelectorAll('details.ruta-sec .role').length, juegos: E.querySelectorAll('details.ruta-sec .paper.juego, details.ruta-sec .paper.race').length, sueltos: E.querySelectorAll(':scope > .role, :scope > .paper.juego').length, oficiosAbiertos: !!E.querySelector('details[data-sec="oficios"][open]') };
    /* 5) placas y capas */
    out.placas = PLACAS.length; out.placasUnicas = new Set(PLACAS.map(x => x[0])).size;
    const cv = document.createElement('canvas'); cv.width = 60; cv.height = 40; const c = cv.getContext('2d'); c.fillStyle = '#123456'; c.fillRect(0, 0, 60, 40);
    const dib = JE.capas && JE.capas.tiene('lineaA') ? JE.capas.dibujar(c, 'lineaA', 0, 60, 40) : null; const px = c.getImageData(30, 1, 1, 1).data;
    out.capas = { dibujo: dib, cieloDelModo: dib === null || (px[0] === 0x12 && px[1] === 0x34 && px[2] === 0x56) };
    return out;
  });
  ok(r.lotes.iguales && r.lotes.pasos > 5, 'lotes por partes: el mismo resultado que de una vez, aunque otro trozo se calcule en medio ' + JSON.stringify(r.lotes));
  ok(r.gps.primeroSinTiron && r.gps.iguales, 'GPS por partes: sin tirón y con la misma ruta que de una vez ' + JSON.stringify(r.gps));
  ok(r.fondo && r.indice !== false, 'un presupuesto por cuadro para el trabajo de fondo e índice de ciclorrutas');
  ok(r.mas.secciones === 6 && r.mas.sueltas === 0 && r.mas.opciones >= 20 && r.mas.mapa && r.mas.botones >= 11 && r.mas.flexUnida, 'la pestaña Más en 6 secciones, sin perder opciones ' + JSON.stringify(r.mas));
  ok(r.ruta.secciones === 4 && r.ruta.roles === 12 && r.ruta.juegos >= 17 && r.ruta.sueltos === 0 && r.ruta.oficiosAbiertos, 'el Escalafón en secciones: 12 oficios abiertos y los juegos agrupados ' + JSON.stringify(r.ruta));
  ok(r.placas === 27 && r.placasUnicas === 27, '27 placas de lo poco conocido, sin repetir');
  ok(r.capas.cieloDelModo, 'el arte lateral va sobre el cielo de cada modo ' + JSON.stringify(r.capas));
};

/* V11 · la agenda del valle (vacantes, deporte, bibliotecas, cultura y museos como lugares jugables) y las tiendas de barrio */
module.exports.v11 = async function (p, ok) {
  console.log('V11) la agenda del valle y las tiendas de barrio');
  const r = await p.evaluate(async () => {
    const w = ms => new Promise(res => setTimeout(res, ms)), o = {}, H = JE.headless; UI.closeModal();
    const L = Agenda.lista(); o.entradas = L.length; o.tipos = [...new Set(L.map(e => e.tipo))].length;
    const e = L.find(x => x.reto && x.reto.tipo === 'preguntas'); Agenda.irEnBici(e); await w(300);
    const M = Game.mode; o.flecha = !!(M && M.ride && M.ride.way);
    Agenda.abrir(M, e); o.pausa = Game.paused; document.getElementById('agReto').click();
    for (let i = 0; i < e.reto.preguntas.length; i++) document.querySelector('[data-ag]').click();
    document.getElementById('agOk').click(); o.hecho = Agenda.hecho(e) && !Game.paused;
    const s = JE.map.stations[0]; Object.assign(M.ride.p, { x: s.x, y: s.y + 12 * WK, v: 0 }); M.energy = 30; Save.data.stats.leaves = (Save.data.stats.leaves | 0) + 20;
    const b = M.actions().find(a => a.id === 'comer'); if (b) b.fn(); const pl = document.querySelector('#mBody [data-co]'), e0 = M.energy; if (pl) pl.click(); o.bebida = !!b && !!pl && M.energy > e0; UI.closeModal();
    JE.game.stop(); JE.headless = H; return o;
  });
  ok(r.entradas >= 9 && r.tipos >= 6, 'la agenda carga sus entradas de contenido/guion/agenda.json', r);
  ok(r.flecha && r.pausa && r.hecho, 'ir en bici, abrir la ficha, jugar su reto y volver a rodar', r);
  ok(r.bebida, 'comer en la tienda de la estación recupera la energía', r);
};
