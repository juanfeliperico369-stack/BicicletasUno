/* El juego completo (4.0): niveles, campaña, cinemáticas, carreras propias, historias con amigos, red, comida e idiomas */
'use strict';
module.exports = async function (page, ok) {
  const r = await page.evaluate(async () => {
    const w = ms => new Promise(r => setTimeout(r, ms)), o = {}, S = Save.data, copia = JSON.stringify(S), H = JE.headless; JE.headless = false; UI.mute = false;
    try {
      const P = Viaje.PREMIOS; o.premios = P.length === 100 && new Set(P.map(p => p[0] + p[1])).size === 100 && P.every(p => p[2]);
      S.settings.todo = false; S.viaje = {}; const T = Array.from({ length: 100 }, (_, i) => Viaje.nivel(i + 1)); o.niveles = T.every(L => MODE_CLASS[L.id] && L.turno >= 1 && L.turno <= nShifts(L.id) && L.est && L.nov);
      Viaje._cur = T[0]; const v = Viaje.cerrar({ pass: true, stars: 3 }); o.avanza = v.nuevo && S.viaje.n === 1 && Viaje.tiene(...P[0]) && !Viaje.tiene(...P[5]); o.nivel100 = UI.level(Viaje.xp(100)) === 100 && UI.level(0) === 1;
      const G = GUION.campana; o.guion = G.caps.length === 12 && G.caps.every(c => LM[c.lugar] && c.op.every(x => G.finales[x[1]]) && (c.jugar[0] !== 'modo' || MODE_CLASS[c.jugar[1]]));
      const c = document.createElement('canvas'); c.width = 90; c.height = 180; const x = c.getContext('2d'); o.tomas = 0; for (const e of Object.values(Cinema.E)) for (const s of e.L) { s.d(Cinema, x, 360, 720, s.s / 2); o.tomas++; }
      S.campana = { o: 'local' }; Campana.leer(0); o.cine = !!Cinema.el; document.querySelector('#ciS').click(); o.comic = !document.querySelector('#comic').hidden; for (let i = 0; i < 9 && !document.querySelector('[data-ck]'); i++) document.querySelector('#ccS').click(); document.querySelector('[data-ck]').click(); document.querySelector('#ccS').click(); await w(60); o.ruta = !!Game.mode && Game.mode.id === 'pista'; Game.stop(); Campana._cap = null;
      const t = Pistas.limpia(Pistas.FIJAS[1]); o.pista = JSON.stringify(Pistas.leer(Pistas.codigo(t))) === JSON.stringify(t) && Pistas.leer('PISTA1.zzzzzzzzzzzzzz') === null && Pistas.limpia({ n: '<b>x', p: [[6.24, -75.57], [6.25, -75.57]], v: 99, veh: 'x', r: 9 }).v === 5;
      o.caminos = Pistas.FIJAS.every(f => { Pistas.E = f; return Pistas.trazo() === 0; });
      JE.headless = true; Game.start('libre', 1, { seed: 3, nov: NOVEDADES[0], comp: { k: 'historia', h: 'serenata' } }); const M = Game.mode; cancelAnimationFrame(Game.raf); M.irA(0); for (let i = 0; i < 4; i++) M.coger(i, 0); const p1 = M.paso; M.countdown = 0; M.tick(.1); const p2 = M.paso; M.ride.p.x = M.mk[0].x; M.ride.p.y = M.mk[0].y; M.tick(.1); o.historia = p1 === 1 && p2 === 2 && M.ganada && !!M.val; Game.stop(); JE.headless = false;
      Game.start('libre', 1, { seed: 4, nov: NOVEDADES[0] }); const Q = Game.mode; cancelAnimationFrame(Game.raf); S.stats.leaves = (S.stats.leaves | 0) + 60; Q.agua = 20; Q.energy = 100; const f0 = Fisico.d().f; o.venta = Tiendas.comprar(Q, Tiendas.lista()[0], 'salpicon') && Q.agua === 58 && Fisico.d().f > f0; Q.agua = 100; o.venta = o.venta && !Tiendas.comprar(Q, Tiendas.lista()[0], 'agua'); Game.stop();
      const F = PlanRed.foto(); o.red = F.viajes > 1000 && F.cobertura > .2 && F.cobertura < .6; S.propuestas = null; PlanRed.mias().L.push({ la: 6.24, lo: -75.57, m: 1, f: 0 }); const cod = PlanRed.codigo(); o.propuesta = PlanRed.leer(cod).length === 1 && !cod.includes(S.profile.name);
      JE.headless = true; S.guia = {}; Game.start('usuario', 1, { seed: 6, nov: NOVEDADES[0], free: true }); const A = Game.mode; cancelAnimationFrame(Game.raf); const tiene = A.actions().some(a => a.id === 'guia'); Guia.empezar(A, ''); const s1 = Guia.st, w1 = A.ride.way; A.ride.p.x = s1.x; A.ride.p.y = s1.y; for (let i = 0; i < 40; i++) Guia.tick(A, .3); const s2 = Guia.st;
      o.guia = tiene && !!w1.guia && S.guia.v[0] === s1.id && !!s2 && s2 !== s1 && !!Guia.pos && Guia.relato(s1).includes(s1.name); const mio = A.ride.way = { x: 1, y: 1, label: 'mío' }; Guia.tick(A, 9); o.guia = o.guia && A.ride.way === mio; A.ride.way = null; Guia.empezar(A, 'Bello'); o.guia = o.guia && Guia.st.muni === 'Bello'; Guia.parar(A); o.guia = o.guia && !A.ride.way && !Guia.pos; Game.stop(); JE.headless = false;
      Idioma.cargar('en'); o.en = Idioma.t('▶ Jugar') === '▶ Play' && Idioma.t('1. Algo en la canasta') === '1. Something in the basket' && Idioma.t('12 de 100 niveles') === '12 of 100 levels' && G.caps.every(c => c.dice.every(d => Idioma.t(d[1]) !== d[1])); Idioma.cargar('ja'); o.ja = Idioma.t('Cerrar') === '閉じる'; Idioma.cargar('es'); o.es = Idioma.t('Jugar') === 'Jugar';
    } catch (e) { o.error = e.message + ' ' + (e.stack || '').split('\n')[1]; }
    if (Game.mode) Game.stop(); UI.closeModal(); Cinema.fuera(); const q = document.querySelector('#comic'); if (q) q.hidden = true; Save.data = JSON.parse(copia); Save.save(); JE.headless = H; UI.go('sHome'); return o;
  });
  ok(!r.error, 'el juego completo corre sin errores', r.error);
  ok(r.premios && r.niveles && r.avanza && r.nivel100, 'El gran viaje: 100 niveles jugables, 100 premios distintos y nivel 100 alcanzable', r);
  ok(r.guion && r.cine && r.tomas === 22 && r.comic && r.ruta, 'la campaña: guion completo, cinemáticas que se saltan, viñetas, decisión y ruta', r);
  ok(r.pista && r.caminos, 'tus carreras: el código va y vuelve, se limpia lo que llega y las pistas tienen camino', r);
  ok(r.historia, 'una historia con amigos se termina: repartir, votar y reunirse', r);
  ok(r.venta, 'las ventas del valle cuentan para el agua y el estado físico', r);
  ok(r.red && r.propuesta, 'la red calcula y la propuesta de estación no lleva el nombre', r);
  ok(r.guia, 'la guía de estaciones: acompaña, presenta la estación, sigue a otra, respeta tu destino y se apaga', r);
  ok(r.en && r.ja && r.es, 'los idiomas: inglés con la campaña completa, japonés, y el español intacto', r);
};
