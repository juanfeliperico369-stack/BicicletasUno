/* =====================================================================
   BAJADAS DE BARRIO, Y TU MARCA EN CADA PISTA
   1) Seis descensos por las calles de las laderas hasta el fondo del valle, contra el reloj, con tiempos de bronce, plata y oro. La
      pendiente es la real: en la bajada la bici corre más y hay que frenar para las curvas.
   2) TU MARCA: en cualquier pista (las bajadas, las del valle y las que crean los jugadores) queda tu mejor recorrido. La siguiente
      vez ruedas al lado de él, y en cada punto se dice cuánto le ganas o le debes.
   Guarda en Save.data.marcas, por pista: t (segundos), c (tiempos en cada punto) y g (el recorrido, 3 puntos por segundo, en deltas).
   ===================================================================== */
Save.registrar('marcas', 'objeto', 'tu mejor recorrido en cada pista (99zz9e-bajadas.js)');
const Marcas = JE.marcas = {
  HZ: 3, MAX: 14,
  BAJADAS: [
    { n: 'Santo Domingo a Acevedo', m: [103, 82, 70], p: [[6.2935, -75.5415], [6.2975, -75.5500], [6.3000, -75.5585]] },
    { n: 'La Aurora a Robledo', m: [73, 58, 49], p: [[6.2830, -75.6140], [6.2810, -75.6030], [6.2760, -75.5930]] },
    { n: 'Manrique a Prado', m: [72, 57, 48], p: [[6.2760, -75.5440], [6.2700, -75.5520], [6.2640, -75.5620]] },
    { n: 'El Escobero a Envigado', m: [72, 57, 48], p: [[6.1560, -75.5700], [6.1640, -75.5760], [6.1720, -75.5880]] },
    { n: 'Enciso a Buenos Aires', m: [43, 34, 29], p: [[6.2450, -75.5450], [6.2470, -75.5530], [6.2480, -75.5620]] },
    { n: 'San Javier a la 80', m: [58, 46, 39], p: [[6.2480, -75.6235], [6.2520, -75.6190], [6.2568, -75.6130], [6.2570, -75.6050]] }
  ].map(b => Object.assign(b, { v: 1, veh: 'bike', r: 0, h: 600, c: 'sincarro', b: 1 })),
  d() { const S = Save.data; if (!S.marcas || typeof S.marcas !== 'object' || Array.isArray(S.marcas)) S.marcas = {}; return S.marcas; },
  clave(t) { let h = 2166136261; for (const c of JSON.stringify([t.p, t.v, t.veh])) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return 'p' + (h >>> 0).toString(36); },
  de(t) { const m = this.d()[this.clave(t)]; return m && m.t > 0 && Array.isArray(m.c) ? m : null; },
  /* el recorrido en texto: x e y en px enteros; el primero completo y los demás como diferencia, en base 36 */
  guardar(P) { let x = 0, y = 0; return P.map(([a, b]) => { const u = Math.round(a), v = Math.round(b), s = (u - x).toString(36) + ',' + (v - y).toString(36); x = u; y = v; return s; }).join(';'); },
  leer(s) { let x = 0, y = 0; const o = []; for (const q of String(s || '').split(';').slice(0, 4000)) { const [a, b] = q.split(',').map(z => parseInt(z, 36)); if (!isFinite(a) || !isFinite(b)) return []; x += a; y += b; o.push([x, y]); } return o; },
  seg(t) { const m = Math.floor(t / 60), s = (t - m * 60).toFixed(1).replace('.', ','); return m ? m + ':' + (t - m * 60 < 10 ? '0' : '') + s : s + ' s'; },
  humana(M) { return !JE.headless && !M.net; },
  /* al armar la pista: los tiempos de medalla de las bajadas y el recorrido de tu marca */
  preparar(M) {
    const t = M.pista, R = M.ride; M.mk = { c: [], p: [], n: 0, prev: null, sig: 0 };
    if (t.b) {
      /* los tiempos salen de rodar cada bajada con un conductor automático: plata es su tiempo. Si se juega más rápido, se ajustan */
      const F = this.BAJADAS.find(b => b.n === t.n) || this.BAJADAS[0], f = M.pts[M.pts.length - 1]; M.medalla = F.m.map(s => Math.ceil(s / velMul(M))); M.baja = Math.round(JE.map.elev(R.p.x, R.p.y) - JE.map.elev(f.x, f.y)); M.limit = Math.max(M.limit, F.m[0] * 3); M.goals = []; const me = () => M.myT != null ? this.seg(M.myT) : ''; M.goal('Bronce: menos de ' + this.seg(M.medalla[0]), true, () => M.myT != null && M.myT <= M.medalla[0], me); M.goal('Plata: menos de ' + this.seg(M.medalla[1]), false, () => M.myT != null && M.myT <= M.medalla[1], me); M.goal('Oro: menos de ' + this.seg(M.medalla[2]), false, () => M.myT != null && M.myT <= M.medalla[2], me); M.coach = M.avisoB = 'Baja ' + M.baja + ' metros hasta la meta. Frena antes de las curvas.';
    }
    if (!this.humana(M)) return; const q = this.de(t); if (!q) return; const g = this.leer(q.g); if (g.length < 6) return; M.mk.prev = q; M.mk.g = g; M.mk.o = { id: -9, x: g[0][0], y: g[0][1], a: R.p.a, name: 'Tu marca', shirt: '#ffc93c', v: 0, idx: 0, sombra: 1 }; R.opps = (M.opps || []).concat([M.mk.o]);
  },
  paso(M, dt) {
    const K = M.mk, R = M.ride; if (!K || !this.humana(M) || M.countdown > 0 || M.myT != null) return; const n = Math.floor(M.t * this.HZ); while (K.n <= n && K.p.length < 4000) { K.p.push([R.p.x, R.p.y]); K.n++; }
    if (K.o) { const f = M.t * this.HZ, i = Math.min(K.g.length - 1, Math.floor(f)), a = K.g[i], b = K.g[Math.min(K.g.length - 1, i + 1)], u = clamp(f - i, 0, 1), o = K.o; o.x = a[0] + (b[0] - a[0]) * u; o.y = a[1] + (b[1] - a[1]) * u; const w = dist(a[0], a[1], b[0], b[1]); o.v = w * this.HZ; if (w > 1.5) { const q = Math.atan2(b[1] - a[1], b[0] - a[0]); o.a += angDiff(o.a, q) * Math.min(1, dt * 8); } }
  },
  /* en cada punto: cuánto le ganas o le debes a tu marca */
  corte(M) {
    const K = M.mk; if (!K || !this.humana(M)) return; const t = M.myT != null ? M.myT : M.t, i = K.c.length; K.c.push(+t.toFixed(2));
    if (K.prev && K.prev.c[i] != null) { const d = t - K.prev.c[i], g = d <= 0; M.ride.float((g ? '−' : '+') + Math.abs(d).toFixed(1).replace('.', ',') + ' s', g ? '#c4ec7c' : '#ffb3a8'); K.dif = d; }
    if (M.myT == null) return; const D = this.d(), k = this.clave(M.pista), a = D[k]; if (a && a.t <= M.myT) return; K.p.push([M.ride.p.x, M.ride.p.y]); delete D[k]; D[k] = { t: +M.myT.toFixed(2), c: K.c.slice(0, 80), g: this.guardar(K.p) }; const L = Object.keys(D); while (L.length > this.MAX) delete D[L.shift()]; K.nueva = 1; Save.save();
    if (JE.ui) JE.ui.toast(a ? '⏱️ Nueva marca: ' + this.seg(M.myT) + ', ' + (a.t - M.myT).toFixed(1).replace('.', ',') + ' s menos' : '⏱️ Tu primera marca: ' + this.seg(M.myT)); if (typeof Diario !== 'undefined') Diario.anotar('Marca en ' + M.pista.n + ': ' + this.seg(M.myT), '⏱️');
  },
  fila(t) { const m = this.de(t); return m ? ' · tu marca ' + this.seg(m.t) : ''; }
};
LOGROS.push({ id: 'bajadas', name: 'De la loma al río', desc: 'Termina las seis bajadas de barrio', icon: 'estrella', test: () => Marcas.BAJADAS.every(t => Marcas.de(t)) });
