/* La física del valle en EnCicla 3D (B1, 12‑dic‑2026), para tests/encicla3d.mjs. Es honesta:
   - nada mueve al jugador a mano: se maneja con el dedo, con el joystick del juego (toques reales por el protocolo del navegador:
     poner el dedo, arrastrarlo hacia donde se quiere ir y soltarlo), como lo haría una persona;
   - la ruta sale de las calles del valle (rejVia de Run City): se busca, cerca de donde se está (el valle cargado), un recorrido que
     pase por las calles angostas (de 8 m o menos, andenes incluidos) y otro que suba por una ladera (tramos de más del 8 %);
   - se espera por estado: se mide el avance a lo largo de la ruta, y la prueba falla si en 8 s no avanza un metro (atascado);
   - la reja de un colegio, una universidad o una unidad deportiva (la primera que haya cerca, al arrancar o al final de un
     recorrido): se llega frente a ella y se empuja contra ella; nunca se pasa.
   Además, sin manejar: en las calles angostas, ¿cuántos puntos del eje de la calle tapa el choque 2D del original (sus casillas de
   10 m) y cuántos el del valle? */

/* lo que corre en la página: arma el grafo de las calles cargadas y busca la ruta (lo de la prueba, nunca lo del juego) */
function planear({ Z, objetivo, maxD }) {
  /* cada punto se mira a la altura de su propia calle: blocked() usa la del jugador y, arrancando en lo alto, la ruta atravesaba los
     edificios más bajos que él */
  const E = ENCICLA3D, M3 = E.mundo, m = M3.mundo, R = Game.mode.ride, k = PXM, S = R.stats_(), rm = E.fisica.radio(R.p.veh);
  const X0 = R.p.x / k, Z0 = Z - R.p.y / k, ocupa = (x, z) => { if (!M3.armado(x, z)) return true; const y = [R._fisYx, R._fisYy, R._fisY]; R._fisYx = R.p.x; R._fisYy = R.p.y; R._fisY = M3.suelo(x, z); const o = R.blocked(x * k, (Z - z) * k, S.r); [R._fisYx, R._fisYy, R._fisY] = y; return o; };
  const libre = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 0.7); let px = a[0], pz = a[1];
    for (let i = 1; i <= n; i++) {
      const t = i / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; if (ocupa(x, z)) return false;
      if (Math.abs(M3.suelo(x, z) - M3.suelo(px, pz)) > 0.35 && !E.fisica.subible(px, pz, x, z, R.p.veh)) return false;   // ni un talud
      px = x; pz = z;
    }
    return true;
  };
  const segs = [], vistos = new Set();
  for (const lv of m.rejVia.values()) for (const v of lv) {
    if (v.ha == null || vistos.has(v)) continue; vistos.add(v);
    if (Math.hypot(v.a[0] - X0, v.a[1] - Z0) > maxD + 250 || !M3.armado(v.a[0], v.a[1]) || !M3.armado(v.b[0], v.b[1])) continue; segs.push(v);
  }
  const id = new Map(), P = [], adj = [], kk = (x, z) => Math.round(x * 2) + ',' + Math.round(z * 2);
  const nodo = (x, z) => { const c = kk(x, z); let n = id.get(c); if (n === undefined) { n = P.length; id.set(c, n); P.push([x, z]); adj.push([]); } return n; };
  const unir = (i, j, L, v) => { const angosto = v && v.rs <= 4 ? L : 0, pend = v ? Math.abs(v.hb - v.ha) / Math.max(1, L) : 0, emp = pend > 0.08 ? L : 0; adj[i].push([j, L, angosto, emp]); adj[j].push([i, L, angosto, emp]); };
  for (const v of segs) unir(nodo(v.a[0], v.a[1]), nodo(v.b[0], v.b[1]), Math.hypot(v.b[0] - v.a[0], v.b[1] - v.a[1]), v);
  /* el arranque: de donde estás a la vía más cercana por lo libre (una rejilla de 1,5 m, por anchura: el modo libre puede empezar en
     medio de una plaza o de un parque), y ese camino estirado (de cada punto, al más lejano que se ve derecho) */
  const viaEn = (x, z) => { const lv = m.rejVia.get(Math.floor(x / 40) * 100000 + Math.floor(z / 40)); if (lv) for (const v of lv) { if (v.ha == null) continue; const dx = v.b[0] - v.a[0], dz = v.b[1] - v.a[1], l2 = dx * dx + dz * dz; let t = l2 ? ((x - v.a[0]) * dx + (z - v.a[1]) * dz) / l2 : 0; t = Math.max(0, Math.min(1, t)); if (Math.hypot(x - v.a[0] - t * dx, z - v.a[1] - t * dz) <= v.rs) return { v, q: [v.a[0] + dx * t, v.a[1] + dz * t] }; } return null; };
  const H = 1.5, padre = new Map([['0,0', null]]), rej = [[0, 0]], enSegs = new Set(segs); let llegada = null, ci = 0;
  while (ci < rej.length && ci < 60000) {
    const [i, j] = rej[ci++], x = X0 + i * H, z = Z0 + j * H, w = viaEn(x, z); if (w && enSegs.has(w.v)) { llegada = [i, j, w]; break; }
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di, b = j + dj, c = a + ',' + b; if (padre.has(c) || Math.hypot(a, b) * H > 320) continue;
      const bx = X0 + a * H, bz = Z0 + b * H; if (ocupa(bx, bz)) { padre.set(c, null); continue; }
      /* un talud (más del 70 %) tampoco se pasa: se mira solo si el desnivel entre las dos celdas lo sugiere */
      if (Math.abs(M3.suelo(bx, bz) - M3.suelo(x, z)) > 0.5 * H && !E.fisica.subible(x, z, bx, bz, R.p.veh)) continue;
      padre.set(c, i + ',' + j); rej.push([a, b]);
    }
  }
  if (!llegada) return { error: 'no hay una vía a la que se llegue desde el arranque' };
  const tramo0 = []; for (let c = llegada[0] + ',' + llegada[1]; c; c = padre.get(c)) { const [i, j] = c.split(',').map(Number); tramo0.push([X0 + i * H, Z0 + j * H]); }
  tramo0.reverse(); const estirado = [tramo0[0]];
  for (let i = 0; i < tramo0.length - 1;) { let j = tramo0.length - 1; while (j > i + 1 && !libre(tramo0[i], tramo0[j])) j--; estirado.push(tramo0[j]); i = j; }
  const { v: v0, q: q0 } = llegada[2], s0 = nodo(q0[0], q0[1]);
  unir(s0, nodo(v0.a[0], v0.a[1]), Math.hypot(q0[0] - v0.a[0], q0[1] - v0.a[1]), v0); unir(s0, nodo(v0.b[0], v0.b[1]), Math.hypot(q0[0] - v0.b[0], q0[1] - v0.b[1]), v0);
  let largo0 = 0; for (let i = 1; i < estirado.length; i++) largo0 += Math.hypot(estirado[i][0] - estirado[i - 1][0], estirado[i][1] - estirado[i - 1][1]);
  /* Dijkstra (el camino más corto), con lo angosto y lo empinado que lleva cada camino */
  const N = P.length, dist = new Float64Array(N).fill(Infinity), ang = new Float64Array(N), emp = new Float64Array(N), prev = new Int32Array(N).fill(-1); dist[s0] = 0;
  const cola = [[0, s0]];
  while (cola.length) {
    let bi = 0; for (let i = 1; i < cola.length; i++) if (cola[i][0] < cola[bi][0]) bi = i;
    const [d, i] = cola[bi]; cola[bi] = cola[cola.length - 1]; cola.pop(); if (d > dist[i]) continue;
    for (const [j, L, a, e] of adj[i]) { const nd = d + L; if (nd < dist[j]) { dist[j] = nd; ang[j] = ang[i] + a; emp[j] = emp[i] + e; prev[j] = i; cola.push([nd, j]); } }
  }
  const camino = j => { const out = []; for (let i = j; i >= 0; i = prev[i]) out.push(P[i]); return out.reverse(); };
  let fin = -1, extra = null, mv = -Infinity;
  if (objetivo === 'reja') {
    /* una reja (de un colegio, una universidad, una unidad deportiva o un cementerio): un tramo de 1,5 m o más, con su frente libre a
       3,5 m, a la altura de la calle, y una vía a la vista desde ese frente. Su n (mundo.js, _cerramiento) es la del perímetro del lote
       antes de correr la reja detrás del andén: puede apartarse mucho del tramo. El frente es la perpendicular del tramo, del lado de n */
    const vb = new Set(), cuenta = { rejas: 0, cerca: 0, frente: 0, aNivel: 0 };
    for (const l of m.rejBaranda.values()) for (const b of l) {
      if (vb.has(b) || !((b.alto || 0) >= 2)) continue; vb.add(b);
      const L = Math.hypot(b.b[0] - b.a[0], b.b[1] - b.a[1]); if (L < 1.5) continue;   // la reja va de poste a poste: 3 m o menos
      const tx = (b.b[0] - b.a[0]) / L, tz = (b.b[1] - b.a[1]) / L; let pn = [-tz, tx]; const cn = pn[0] * b.n[0] + pn[1] * b.n[1]; if (Math.abs(cn) < 0.3) continue; if (cn < 0) pn = [tz, -tx];
      cuenta.rejas++;
      const mx = (b.a[0] + b.b[0]) / 2, mz = (b.a[1] + b.b[1]) / 2, o = [mx + pn[0] * 3.5, mz + pn[1] * 3.5]; if (Math.hypot(o[0] - X0, o[1] - Z0) > maxD) continue; cuenta.cerca++;
      if (ocupa(o[0], o[1])) continue; cuenta.frente++;
      const hb = (b.ha + b.hb) / 2, yo2 = M3.suelo(o[0], o[1]); if (!(Math.abs(yo2 - hb) < 1)) continue; cuenta.aNivel++;
      let mejor = -1, dm = 30; for (let i = 0; i < N; i++) { if (!(dist[i] < Infinity)) continue; const d = Math.hypot(P[i][0] - o[0], P[i][1] - o[1]); if (d < dm && libre(P[i], o)) { dm = d; mejor = i; } }
      if (mejor < 0) continue; const v = -(dist[mejor] + dm); if (v > mv) { mv = v; fin = mejor; extra = { o, a: b.a, b: b.b, n: pn, t: [tx, tz], alto: b.alto, hb, largo: +L.toFixed(1) }; }
    }
    if (fin < 0) return { error: 'sin destino para reja', ...cuenta, desde: [Math.round(X0), Math.round(Z0)] };
  } else {
    for (let i = 0; i < N; i++) { if (!(dist[i] < maxD)) continue; const v = objetivo === 'ladera' ? Math.min(160, emp[i]) - 0.04 * dist[i] : Math.min(160, ang[i]) - 0.04 * dist[i]; if (v > mv) { mv = v; fin = i; } }
  }
  if (fin < 0) return { error: 'sin destino para ' + objetivo };
  const ruta = estirado.slice(0, -1).concat(camino(fin)); if (extra) ruta.push(extra.o);
  const h0 = M3.suelo(...ruta[0]), h1 = M3.suelo(...ruta[ruta.length - 1]);
  return { ruta: ruta.map(q => [+q[0].toFixed(2), +q[1].toFixed(2)]), largo: Math.round(largo0 + dist[fin] + (extra ? Math.hypot(extra.o[0] - P[fin][0], extra.o[1] - P[fin][1]) : 0)), hastaLaVia: Math.round(largo0), angosto: Math.round(ang[fin]), empinado: Math.round(emp[fin]), sube: +(h1 - h0).toFixed(1), reja: extra, rm };
}

/* perdido (lejos de la ruta o contra una pared): como quien mira el mapa, el camino libre más corto de donde estás a la ruta que falta
   (una rejilla de 1 m, sin pasar por paredes ni taludes), estirado. Devuelve los puntos y el índice de la ruta donde se vuelve a ella */
function volverALaRuta({ Z, ruta, desde }) {
  const E = ENCICLA3D, M3 = E.mundo, R = Game.mode.ride, k = PXM, S = R.stats_(), X0 = R.p.x / k, Z0 = Z - R.p.y / k, H = 1;
  const ocupa = (x, z) => { if (!M3.armado(x, z)) return true; const y = [R._fisYx, R._fisYy, R._fisY]; R._fisYx = R.p.x; R._fisYy = R.p.y; R._fisY = M3.suelo(x, z); const o = R.blocked(x * k, (Z - z) * k, S.r); [R._fisYx, R._fisYy, R._fisY] = y; return o; };
  const segs = []; for (let i = Math.max(1, desde); i < ruta.length; i++) { const a = ruta[i - 1], b = ruta[i]; if (Math.min(Math.hypot(a[0] - X0, a[1] - Z0), Math.hypot(b[0] - X0, b[1] - Z0)) < 160) segs.push([a, b, i]); }
  const enRuta = (x, z) => { for (const [a, b, i] of segs) { const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz; let t = l2 ? ((x - a[0]) * dx + (z - a[1]) * dz) / l2 : 0; t = Math.max(0, Math.min(1, t)); if (Math.hypot(a[0] + dx * t - x, a[1] + dz * t - z) <= 2) return i; } return -1; };
  const padre = new Map([['0,0', null]]), cola = [[0, 0]]; let ci = 0, fin = null;
  while (ci < cola.length && ci < 40000) {
    const [i, j] = cola[ci++], x = X0 + i * H, z = Z0 + j * H; if (ci > 1) { const r = enRuta(x, z); if (r >= 0) { fin = [i, j, r]; break; } }
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di, b = j + dj, c = a + ',' + b; if (padre.has(c) || Math.hypot(a, b) * H > 140) continue;
      const bx = X0 + a * H, bz = Z0 + b * H; if (ocupa(bx, bz)) { padre.set(c, null); continue; }
      if (Math.abs(M3.suelo(bx, bz) - M3.suelo(x, z)) > 0.5 * H && !E.fisica.subible(x, z, bx, bz, R.p.veh)) continue;
      padre.set(c, i + ',' + j); cola.push([a, b]);
    }
  }
  if (!fin) return null;
  const pts = []; for (let c = fin[0] + ',' + fin[1]; c; c = padre.get(c)) { const [i, j] = c.split(',').map(Number); pts.push([X0 + i * H, Z0 + j * H]); }
  pts.reverse();
  const libre = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 0.5); for (let i = 1; i <= n; i++) { const t = i / n; if (ocupa(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)) return false; } return true; };
  const out = [pts[0]]; for (let i = 0; i < pts.length - 1;) { let j = pts.length - 1; while (j > i + 1 && !libre(pts[i], pts[j])) j--; out.push(pts[j]); i = j; }
  return { camino: out.map(q => [+q[0].toFixed(2), +q[1].toFixed(2)]), vuelve: fin[2] };
}

/* el camino recorrido contra las rejas de los cerramientos (de 2 m o más): cuántas veces cruza alguna (cada tramo del camino con cada
   reja), lo más cerca que pasa el centro de la bici de alguna y cuántas muestras quedan a menos de rm + 1 m (pegada a la reja) */
function contraRejas({ camino, rm }) {
  const m = ENCICLA3D.mundo.mundo, lado = (u, v, w) => (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]); let cruces = 0, menor = Infinity, pegada = 0;
  const dSeg = (q, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz; let t = l2 ? ((q[0] - a[0]) * dx + (q[1] - a[1]) * dz) / l2 : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(a[0] + dx * t - q[0], a[1] + dz * t - q[1]); };
  for (let i = 0; i < camino.length; i++) {
    const q = camino[i]; let d = Infinity;
    for (const b of m._cerca(m.rejBaranda, q[0], q[1], 4)) if ((b.alto || 0) >= 2) d = Math.min(d, dSeg(q, b.a, b.b));
    menor = Math.min(menor, d); if (d < rm + 1) pegada++;
    if (!i) continue; const p = camino[i - 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < 1e-4) continue;
    for (const b of m._cerca(m.rejBaranda, p[0], p[1], L + 2)) { if ((b.alto || 0) < 2) continue; if (lado(b.a, b.b, p) * lado(b.a, b.b, q) < 0 && lado(p, q, b.a) * lado(p, q, b.b) < 0) cruces++; }
  }
  return { cruces, menor: Number.isFinite(menor) ? +menor.toFixed(2) : null, pegada };
}

/* sin manejar: los puntos del eje de las calles angostas (8 m o menos), cada 2 m, que tapa cada choque */
function contarAngostas({ Z }) {
  const E = ENCICLA3D, M3 = E.mundo, m = M3.mundo, R = Game.mode.ride, k = PXM, S = R.stats_(), X0 = R.p.x / k, Z0 = Z - R.p.y / k, pts = [], vistos = new Set();
  for (const lv of m.rejVia.values()) for (const v of lv) {
    if (v.ha == null || vistos.has(v) || v.rs > 4) continue; vistos.add(v); if (Math.hypot(v.a[0] - X0, v.a[1] - Z0) > 700) continue;
    const L = Math.hypot(v.b[0] - v.a[0], v.b[1] - v.a[1]);
    for (let s = 1.5; s < L - 1.5; s += 2) { const t = s / L, x = v.a[0] + (v.b[0] - v.a[0]) * t, z = v.a[1] + (v.b[1] - v.a[1]) * t; if (M3.armado(x, z)) pts.push([x * k, (Z - z) * k]); }
  }
  /* cada punto, a la altura de su propia calle (blocked() usa la altura a la que va el jugador: sin esto, la cuenta dependía de dónde
     estuviera parado al medir y una calle en pendiente salía tapada entera) */
  const P = R.p, y0 = [R._fisYx, R._fisYy, R._fisY, R._yAnda];
  const tapa = () => pts.filter(([x, y]) => { R._fisYx = P.x; R._fisYy = P.y; R._fisY = M3.suelo(x / k, Z - y / k); return R.blocked(x, y, S.r); }).length, en3D = tapa();
  const capa = E.estado.capa; E.estado.capa = null; const en2D = tapa(); E.estado.capa = capa;   // el choque del original: con la capa 3D apagada por un momento (sin dibujar)
  [R._fisYx, R._fisYy, R._fisY, R._yAnda] = y0;
  return { puntos: pts.length, en2D, en3D };
}

/* los puentes, paso a paso y sin dedo (Ride.update directo, siempre igual en cualquier máquina), en los que hay cargados:
   - el mapa dibujado tiene puentes en otro sitio y con otro ancho: entrar despacio por la punta de cada uno y voltear a un lado no
     puede dejar la bici presa entre barandas que aquí no se ven (no avanza y no la para ninguna pared ni talud);
   - en los del valle se sube por la rampa, su baranda sujeta por los dos lados y por debajo se pasa sin subirse */
function mirarPuentes({ Z }) {
  const E = ENCICLA3D, M3 = E.mundo, m = M3.mundo, R = Game.mode.ride, P = R.p, C = R.map, k = PXM, dt = 0.05, dir = (a, f) => ({ x: Math.cos(a), y: Math.sin(a), m: f });
  const s0 = Object.assign({}, P), cam = [R.cam.x, R.cam.y], pausa = Game.paused; Game.paused = true;
  const poner = (x, y, a, alto) => { P.x = x; P.y = y; P.a = a; P.v = 2 * k; P.w = 0; P.stun = 0; P.deck = null; P.lvl = 0; R.golpe = null; R._empujon = null; R._fisY = null; R._yAnda = alto == null ? null : alto; R._yx = x; R._yy = y; R._tablero = alto != null; R.cars = []; };
  const paso = (a, f) => { R.cars = []; P.stun = 0; R.update(dt, dir(a, f)); P.v = Math.min(P.v, 6 * k); }, val = (x, y) => [x / k, Z - y / k], libre = (x, y) => M3.armado(...val(x, y)) && !R.blocked(x, y, R.stats_().r);
  /* 1 · los del mapa dibujado */
  const X0 = P.x, Y0 = P.y, D = new Set(), dibujados = { probados: 0, presa: [] };
  for (let i = -700; i <= 700; i += 25) for (let j = -700; j <= 700; j += 25) for (const d of C.decksNear(X0 + i * k, Y0 + j * k)) if (d.len > 20 * k) D.add(d);
  for (const d of D) for (const lado of [1, -1]) {
    const a = C.at(d.P, 2 * k); poner(a.x, a.y, a.a); if (!libre(a.x, a.y)) continue;
    for (let i = 0; i < 80 && C.deckProj(d, P.x, P.y).s < d.r + 3 * k; i++) paso(a.a, 0.12);
    const b = [P.x, P.y], r = a.a + lado * Math.PI / 2; let limpio = true;   // el lado, sin nada que se vea a 6 m
    for (let q = 1; q <= 6 && limpio; q++) limpio = libre(b[0] + Math.cos(r) * q * k, b[1] + Math.sin(r) * q * k) && !m.agua(...val(b[0] + Math.cos(r) * q * k, b[1] + Math.sin(r) * q * k)) && Math.abs(M3.suelo(...val(b[0] + Math.cos(r) * q * k, b[1] + Math.sin(r) * q * k)) - M3.suelo(...val(...b))) < 0.5 * q;
    if (!limpio || R._tablero) continue; dibujados.probados++; const c0 = E.fisica.choques + E.fisica.muros; for (let i = 0; i < 120; i++) paso(r, 0.12);
    const sale = Math.hypot(P.x - b[0], P.y - b[1]) / k; if (sale < 4 && E.fisica.choques + E.fisica.muros === c0) dibujados.presa.push([...val(...b).map(v => +v.toFixed(1)), +sale.toFixed(2)]);
  }
  /* 2 · los del valle: cadenas de tramos desde una punta a ras del suelo hasta lo más alto */
  const segs = new Set(); for (const l of m.rejPuente.values()) for (const p of l) if (M3.armado(...p.a) && M3.armado(...p.b)) segs.add(p);
  const alto = (q, h) => h + 0.12 - m.altura(q[0], q[1]), clave = q => Math.round(q[0] * 5) + ',' + Math.round(q[1] * 5), por = new Map();
  for (const p of segs) for (const [q, h, o, ho] of [[p.a, p.ha, p.b, p.hb], [p.b, p.hb, p.a, p.ha]]) { const c = clave(q); if (!por.has(c)) por.set(c, []); por.get(c).push({ p, q, h, o, ho }); }
  const valle = { rampas: 0, suben: 0, noSuben: [], barandas: 0, seSale: [], debajo: 0, seSube: [] };
  for (const l of por.values()) for (const s of l) {
    if (valle.rampas >= 12 || l.length > 1 || alto(s.q, s.h) > 0.6) continue;
    const via = [[...s.q, s.h]], ya = new Set(); let c = s;
    while (c && !ya.has(c.p) && via.length < 60) { ya.add(c.p); via.push([...c.o, c.ho]); const n = (por.get(clave(c.o)) || []).filter(t => !ya.has(t.p)); c = n.length === 1 ? n[0] : null; }
    let cima = 0; for (let i = 0; i < via.length; i++) if (alto(via[i], via[i][2]) > alto(via[cima], via[cima][2])) cima = i;
    if (alto(via[cima], via[cima][2]) < 2.5 || s.p.r < 1.2) continue;
    const px = via.map(q => [q[0] * k, (Z - q[1]) * k]), a0 = Math.atan2(px[1][1] - px[0][1], px[1][0] - px[0][0]); if (!libre(...px[0])) continue;
    valle.rampas++; poner(px[0][0], px[0][1], a0, null);
    let i = 1; for (let n = 0; n < 3000 && i <= cima; n++) { if (Math.hypot(px[i][0] - P.x, px[i][1] - P.y) < 1.5 * k) { i++; continue; } paso(Math.atan2(px[i][1] - P.y, px[i][0] - P.x), 0.15); }
    const enPie = R.alturaValle(), llega = i > cima && R._tablero && P.lvl === 1 && Math.abs(enPie - via[cima][2] - 0.12) < 1; if (llega) valle.suben++; else valle.noSuben.push([...via[0].slice(0, 2), i, cima].map(v => +v.toFixed(1)));
    /* en lo más alto: empujar 4 s contra cada baranda */
    const j = Math.max(1, cima), rumbo = Math.atan2(px[j][1] - px[j - 1][1], px[j][0] - px[j - 1][0]), h = via[cima][2] + 0.12;
    for (const lado of [1, -1]) { poner(...px[cima], rumbo, h); valle.barandas++; for (let n = 0; n < 80; n++) paso(rumbo + lado * Math.PI / 2, n % 2 ? 1 : 0.2); if (!R._tablero && h - R.alturaValle() > 2) valle.seSale.push([...val(P.x, P.y).map(v => +v.toFixed(1)), +(h - R.alturaValle()).toFixed(1)]); }
    /* por debajo: desde la calle, bajo lo más alto, no se sube */
    if (alto(via[cima], via[cima][2]) > 3 && libre(...px[cima]) && !m.agua(via[cima][0], via[cima][1])) { poner(...px[cima], rumbo, m.altura(...via[cima])); valle.debajo++; for (let n = 0; n < 30; n++) paso(rumbo + Math.PI / 2, 0.15); if (P.lvl) valle.seSube.push(val(P.x, P.y).map(v => +v.toFixed(1))); }
  }
  Object.assign(P, s0); P.deck = null; R._yAnda = R._fisY = null; R.golpe = null; R._empujon = null; [R.cam.x, R.cam.y] = cam; Game.paused = pausa;
  return { dibujados, valle };
}

export async function probarFisica({ p, ctx, ok, espera, foto, Z_NORTE, log = console.log }) {
  const cdp = await ctx.newCDPSession(p);
  const dedo = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1, radiusX: 6, radiusY: 6, force: 1 }] });
  const estado = () => p.evaluate(Z => {
    const R = Game.mode && Game.mode.ride, F = ENCICLA3D.fisica; if (!R) return null; const k = PXM, M = document.getElementById('modal');
    return { x: R.p.x / k, z: Z - R.p.y / k, v: R.p.v / k, a: R.p.a, rot: View.giro ? View.rot : 0, pausa: !!Game.paused, modal: !!(M && M.offsetParent), joy: Input.joy.on, activa: F.activa, choques: F.choques, muros: F.muros, liberados: F.liberados, empujes: F.empujes, desatascos: F.desatascos, saltos: F.saltos.slice(-4), golpe: R.golpe ? { imp: R.golpe.imp, t: R.golpe.t } : null, t: Game.mode.t };
  }, Z_NORTE);

  log('3b) La física del valle: chocar con lo que se ve, a la escala real');
  const s0 = await estado();
  ok(s0 && s0.activa, 'en la ciudad 3D se choca con el valle (la física 3D está puesta)', s0 && { activa: s0.activa });
  const ang = await p.evaluate(contarAngostas, { Z: Z_NORTE });
  ok(ang.puntos >= 60 && ang.en3D <= ang.puntos * 0.02, 'calles angostas: el valle deja libre el eje de la calle (el choque 2D del original tapaba ' + ang.en2D + ' de ' + ang.puntos + ' puntos)', ang);

  /* aquí y en un sitio con puentes de verdad en el valle; después vuelve a donde estaba */
  const pu = await p.evaluate(mirarPuentes, { Z: Z_NORTE }), ir = q => p.evaluate(([x, y]) => { const R = Game.mode.ride, a = [R.p.x, R.p.y]; R.p.x = x; R.p.y = y; R.p.v = 0; R.cam.x = x; R.cam.y = y; return a; }, q);
  const llego = async q => { await espera(([x, y, Z]) => ENCICLA3D.mundo.armado(x / PXM, Z - y / PXM) && !Game.paused && ENCICLA3D.fisica.activa, [...q, Z_NORTE], 60000);
    /* y que terminen de llegar los sectores de alrededor: las calles y los puentes cargados dejan de cambiar por 2 s */
    let antes = -1, igual = 0; for (let i = 0; i < 80 && igual < 4; i++) { const n = await p.evaluate(() => { const m = ENCICLA3D.mundo.mundo; return m.rejPuente.size * 1e5 + m.rejVia.size; }); igual = n === antes ? igual + 1 : 0; antes = n; await p.waitForTimeout(500); }
  }, sitio = [22755, 34474], aqui = await ir(sitio); await llego(sitio);
  const pv = await p.evaluate(mirarPuentes, { Z: Z_NORTE }); pu.dibujados.probados += pv.dibujados.probados; pu.dibujados.presa.push(...pv.dibujados.presa); pu.valle = pv.valle; await ir(aqui); await llego(aqui);
  ok(pu.dibujados.probados >= 10 && !pu.dibujados.presa.length, 'los puentes del mapa dibujado no dejan presa la bici en el valle, ni despacio (' + pu.dibujados.probados + ' probados)', pu.dibujados);
  ok(pu.valle.rampas >= 3 && pu.valle.suben === pu.valle.rampas, 'a los puentes del valle se sube por su rampa (' + pu.valle.suben + ' de ' + pu.valle.rampas + ')', pu.valle);
  ok(pu.valle.barandas >= 6 && pu.valle.debajo >= 1 && !pu.valle.seSale.length && !pu.valle.seSube.length, 'su baranda sujeta por los dos lados y por debajo se pasa sin subirse', { barandas: pu.valle.barandas, seSale: pu.valle.seSale, debajo: pu.valle.debajo, seSube: pu.valle.seSube });

  /* manejar una ruta con el dedo: el joystick del juego, hacia un punto unos metros adelante en la ruta, como una persona:
     - mira la curva que viene (más lejos cuanto más rápido va) y suelta dedo antes: frena para tomarla;
     - si no avanza en 1 s, empuja a fondo (así actúa el desatasque del juego, que pide más del 30 % del joystick);
     - si se perdió (a más de 9 m de la ruta) o lleva 2,5 s sin avanzar, mira el mapa: busca el camino libre de vuelta a la ruta y lo
       maneja (volverALaRuta); si por ese camino lleva 3 s sin avanzar, lo mira otra vez (12 veces a lo sumo). Nada lo mueve a mano.
     Devuelve si llegó, cuánto tardó, los choques y el peor rato sin avanzar */
  async function manejar(plan, nombre, { maxS = 150, llegar = 4, tope = 20 } = {}) {
    const R = plan.ruta, acum = [0]; for (let i = 1; i < R.length; i++) acum.push(acum[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]));
    const total = acum[acum.length - 1];
    const sobre = (P, A) => s => { s = Math.max(0, Math.min(A[A.length - 1], s)); let i = 1; while (i < P.length - 1 && A[i] < s) i++; const t = (s - A[i - 1]) / Math.max(1e-6, A[i] - A[i - 1]); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t]; };
    const proyectarEn = (P, A, x, z, s0, atras = 15, adelante = 60) => { let mejor = s0, dm = Infinity; for (let i = 1; i < P.length; i++) { if (A[i] < s0 - atras || A[i - 1] > s0 + adelante) continue; const a = P[i - 1], b = P[i], dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz; let t = l2 ? ((x - a[0]) * dx + (z - a[1]) * dz) / l2 : 0; t = Math.max(0, Math.min(1, t)); const d = Math.hypot(a[0] + dx * t - x, a[1] + dz * t - z); if (d < dm) { dm = d; mejor = A[i - 1] + t * Math.sqrt(l2); } } return { s: mejor, d: dm }; };
    const punto = sobre(R, acum), rumboEn = s => { const [ax, az] = punto(s), [bx, bz] = punto(s + 3); return Math.atan2(bx - ax, bz - az); };
    const difA = (a, b) => { let d = Math.abs(a - b) % (2 * Math.PI); return d > Math.PI ? 2 * Math.PI - d : d; };
    const O = { x: 150, y: 560 }, t0 = Date.now(), c0 = await estado();
    let s = 0, mejorS = 0, tMejor = Date.now(), peor = 0, llego = false, lejos = 0, soltar = false, tRastro = 0, desvio = null, vueltas = 0; const rastro = [];
    await dedo('touchStart', O.x, O.y);
    const toma = await espera(() => Input.joy.on, null, 3000);
    /* el tiempo para llegar es del reloj del juego, no del de pared: un servidor sin tarjeta gráfica corre la partida a un tercio y se quedaba
       a mitad de camino sin haberse atascado. Quedar quieto se sigue midiendo aparte (peorSinAvanzar) */
    while (Date.now() - t0 < 360000) {
      const e = await estado(); if (!e || e.t - c0.t > maxS) break;
      if (e.modal) { await dedo('touchEnd'); soltar = true; const b = await p.$('#modal button'); if (b) await b.click().catch(() => {}); await espera(() => !document.getElementById('modal').offsetParent, null, 5000); continue; }
      if (e.pausa) { tMejor = Date.now(); await espera(() => !Game.paused, null, 30000); continue; }
      if (soltar || !e.joy) { soltar = false; await dedo('touchStart', O.x, O.y); }
      let tx, tz, L, perdido = false;
      if (desvio) {
        /* de vuelta a la ruta por el camino que encontró en el mapa, despacio */
        const q = proyectarEn(desvio.P, desvio.A, e.x, e.z, desvio.s, 10, 40); if (q.s > desvio.mejor + 1) { desvio.mejor = q.s; tMejor = Date.now(); } desvio.s = q.s;
        /* de nuevo sobre la ruta (a menos de 4 m, donde se vuelve a ella o más adelante): sigue la ruta */
        const sv = acum[desvio.vuelve - 1] || 0, qr = proyectarEn(R, acum, e.x, e.z, sv, 5, 60);
        if (qr.d < desvio.dMin - 1) { desvio.dMin = qr.d; tMejor = Date.now(); }
        if (qr.d < 4 && qr.s >= sv - 3) { s = qr.s; desvio = null; tMejor = Date.now(); continue; }
        const h0 = Math.atan2(...(([a, b], [c, d]) => [c - a, d - b])(desvio.punto(q.s), desvio.punto(q.s + 2))); let curva = 0;
        for (let d = 2; d <= 8; d += 2) { const [a, b] = desvio.punto(q.s + d), [c, f] = desvio.punto(q.s + d + 2); curva = Math.max(curva, difA(h0, Math.atan2(c - a, f - b))); }
        [tx, tz] = desvio.punto(q.s + 3); L = curva > 0.6 ? 10.5 : 12.5;
        perdido = (Date.now() - tMejor) / 1000 > 3;   // tampoco avanza por el camino de vuelta: a mirar el mapa otra vez
      } else {
        const q = proyectarEn(R, acum, e.x, e.z, s); s = q.s; lejos = Math.max(lejos, q.d);
        if (s > mejorS + 1) { mejorS = s; tMejor = Date.now(); }
        const fin = R[R.length - 1]; if (Math.hypot(e.x - fin[0], e.z - fin[1]) < llegar && s > total - 12) { llego = true; break; }
        /* hacia dónde: un punto adelante (más lejos cuanto más rápido); y cuánto dedo: menos si en lo que alcanza a ver viene una curva */
        const la = Math.max(4, Math.min(12, 3 + e.v * 0.25)), D = Math.max(20, e.v * 1.2), h0 = rumboEn(s); let curva = 0, cerca = 0;
        for (let d = 3; d <= D; d += 3) { const g = difA(h0, rumboEn(s + d)); curva = Math.max(curva, g); if (d <= 12) cerca = Math.max(cerca, g); }
        [tx, tz] = punto(s + la); L = Math.min(tope, cerca > 0.8 || total - s < 12 ? 11 : curva > 0.8 ? 13 : curva > 0.35 ? 16 : 20);
        perdido = q.d > 9 || (Date.now() - tMejor) / 1000 > 2.5;
      }
      /* perdido: a mirar el mapa */
      if (perdido && vueltas < 12) {
        vueltas++; let i0 = 1; while (i0 < acum.length - 1 && acum[i0] < s - 10) i0++;
        const v = await p.evaluate(volverALaRuta, { Z: Z_NORTE, ruta: R, desde: i0 });
        if (v && v.camino.length >= 2) {
          log('     (se perdió en ' + e.x.toFixed(1) + ', ' + e.z.toFixed(1) + ': vuelve por ' + JSON.stringify(v.camino) + ')');
          /* el camino de vuelta sigue unos metros por la ruta: el blanco queda siempre adelante (perseguir un punto quieto a esa
             velocidad es darle vueltas) */
          const P = v.camino.concat(R.slice(v.vuelve, v.vuelve + 6)), A = [0]; for (let i = 1; i < P.length; i++) A.push(A[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
          desvio = { P, A, punto: sobre(P, A), s: 0, mejor: 0, dMin: Infinity, vuelve: v.vuelve }; tMejor = Date.now(); continue;
        }
      }
      const sin = (Date.now() - tMejor) / 1000; peor = Math.max(peor, sin); if (peor > 8) break;
      if (sin > 1 && e.v < 3) L = 40;   // atascado (quieto contra algo): a fondo, para que actúe el desatasque
      if (Date.now() - tRastro > 400) { tRastro = Date.now(); rastro.push([+e.x.toFixed(1), +e.z.toFixed(1), +e.v.toFixed(0), desvio ? 'v' : '']); if (rastro.length > 40) rastro.shift(); }
      /* del valle (x al este, z al norte) a la pantalla (x a la derecha, y hacia abajo), con el giro de la cámara si lo hay */
      let dx = tx - e.x, dy = -(tz - e.z); const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      if (e.rot) { const c = Math.cos(-e.rot), n = Math.sin(-e.rot); [dx, dy] = [dx * c - dy * n, dx * n + dy * c]; }
      await dedo('touchMove', O.x + dx * L, O.y + dy * L);
      await p.waitForTimeout(35);   // el pulgar corrige sin parar (con la ida y vuelta al navegador, unas 8 a 12 veces por segundo)
    }
    await dedo('touchEnd');
    const c1 = await estado();
    const r = { llego, s: Math.round(mejorS), total: Math.round(total), seg: +((Date.now() - t0) / 1000).toFixed(1), segJuego: +(c1.t - c0.t).toFixed(1), peorSinAvanzar: +peor.toFixed(1), lejosDeLaRuta: +lejos.toFixed(1), vueltas, choques: c1.choques - c0.choques, muros: c1.muros - c0.muros, liberados: c1.liberados - c0.liberados, empujes: c1.empujes - c0.empujes, desatascos: c1.desatascos - c0.desatascos, toma, ...(llego && vueltas < 6 ? {} : { rastro: rastro.slice(-25) }) };
    log('     ' + nombre + ': ' + JSON.stringify(r));
    return r;
  }

  /* la reja: llegar frente a ella y empujar contra ella; nunca se pasa. El mapa solo tiene cargado el valle alrededor de donde vas: se
     busca una al arrancar y, si no hay ninguna a 1.000 m, otra vez al final de cada recorrido */
  let reja = null; const buscadas = [];
  async function probarReja() {
    if (reja) return;
    let plan3 = await p.evaluate(planear, { Z: Z_NORTE, objetivo: 'reja', maxD: 600 });
    if (plan3.error) plan3 = await p.evaluate(planear, { Z: Z_NORTE, objetivo: 'reja', maxD: 1000 });
    if (plan3.error) { buscadas.push(plan3); return; }
    reja = plan3;
    const r3 = await manejar(plan3, 'hasta la reja', { llegar: 2.5, tope: 16 });
    ok(r3.llego, 'llega frente a la reja de un cerramiento (colegio, universidad, unidad deportiva o cementerio)', { reja: plan3.reja, ...r3 });
    /* primero se detiene: si llega con impulso, con la máquina lenta (4 cuadros por segundo) daba la vuelta y solo rozaba la reja */
    await espera(() => Game.mode.ride.p.v / PXM < 0.4, null, 15000);
    const B = plan3.reja, rm = plan3.rm, c0 = await estado();
    /* el dedo empuja de frente contra la reja (hacia adentro del lote) mientras el juego corre 6 s de su reloj. Se mide lo más cerca
       que pasa la bici de la reja (de cualquiera de sus tramos), cuánto rato queda pegada a ella y si el camino cruza alguna reja (el
       desatasque del original buscaba un hueco hacia donde se empuja, y del otro lado de la reja lo hay) */
    /* apunta al centro del tramo desde donde vaya la bici (llega a 2,5 m del frente, no siempre al mismo punto): con el rumbo fijo, si
       quedaba corrida a un lado, empujaba contra el muro vecino y nunca tocaba la reja */
    const mx = (B.a[0] + B.b[0]) / 2 - B.n[0] * 0.5, mz = (B.a[1] + B.b[1]) / 2 - B.n[1] * 0.5;
    const hacia = async e => { let dx = mx - e.x, dy = -(mz - e.z); const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L; if (e.rot) { const c = Math.cos(-e.rot), n = Math.sin(-e.rot); [dx, dy] = [dx * c - dy * n, dx * n + dy * c]; } await dedo('touchMove', 150 + dx * 30, 560 + dy * 30); };
    await dedo('touchStart', 150, 560); await hacia(c0);
    /* el recorrido lo anota la página en cada cuadro: leído desde afuera, con la máquina lenta quedaban dos o tres puntos */
    await p.evaluate(Z => { const w = window.__camino = { vivo: true, c: [] }, f = () => { if (!w.vivo) return; const P = Game.mode.ride.p; if (!Game.paused) w.c.push([P.x / PXM, Z - P.y / PXM]); requestAnimationFrame(f); }; f(); }, Z_NORTE);
    const tFin = c0.t + 6;
    for (let i = 0; i < 400; i++) { const e = await estado(); if (!e) break; if (e.t >= tFin && !e.pausa) break; await hacia(e); await p.waitForTimeout(50); }
    const camino = await p.evaluate(() => { window.__camino.vivo = false; return window.__camino.c; });
    await dedo('touchEnd');
    const c1 = await estado(), golpe = c1.golpe && c1.golpe.t > c0.t, { cruces, menor, pegada } = await p.evaluate(contraRejas, { camino, rm });
    ok(golpe && cruces === 0 && pegada >= 3 && menor >= rm - 0.15, 'contra la reja la bici choca y no la atraviesa (lo más cerca: ' + menor + ' m de ella, radio ' + rm + ' m; cruces: ' + cruces + ')', { menor, pegada, cruces, golpe: c1.golpe, alto: B.alto, desatascos: c1.desatascos - c0.desatascos });
    await foto('7-reja');
  }
  await probarReja();

  /* 1 · las calles angostas cerca de donde estás: con calma (el dedo, a lo sumo a 16 px del centro, unos 20 m/s), como quien
     maneja por el Centro */
  const plan1 = await p.evaluate(planear, { Z: Z_NORTE, objetivo: 'angosto', maxD: 700 });
  ok(!plan1.error && plan1.angosto >= 40, 'una ruta que pasa por calles angostas (' + (plan1.angosto || 0) + ' m de ' + (plan1.largo || 0) + ' m)', plan1.error || { largo: plan1.largo, angosto: plan1.angosto, puntos: plan1.ruta.length });
  if (!plan1.error) {
    const r1 = await manejar(plan1, 'calles angostas', { tope: 16 });
    ok(r1.toma && r1.llego && r1.peorSinAvanzar < 8, 'con el dedo, la bici recorre las calles angostas hasta el final sin quedar atrapada (' + r1.seg + ' s)', r1);
    await foto('5-angostas');
  }
  await probarReja();

  /* 2 · una ladera: la ruta con más tramos de más del 8 % */
  const plan2 = await p.evaluate(planear, { Z: Z_NORTE, objetivo: 'ladera', maxD: 900 });
  ok(!plan2.error && plan2.empinado >= 30, 'una ruta que sube o baja por una ladera (' + (plan2.empinado || 0) + ' m de más del 8 %, ' + (plan2.sube || 0) + ' m de desnivel)', plan2.error || { largo: plan2.largo, empinado: plan2.empinado, sube: plan2.sube });
  if (!plan2.error) {
    const r2 = await manejar(plan2, 'la ladera', { maxS: 180 });
    ok(r2.toma && r2.llego && r2.peorSinAvanzar < 8, 'por la ladera también llega, con la pendiente del relieve 3D (' + r2.seg + ' s)', r2);
    await foto('6-ladera');
  }
  await probarReja();
  ok(!!reja, 'hay una reja de un cerramiento cerca de alguno de los recorridos, con su frente en la calle', reja ? reja.reja : buscadas);
  const fin = await estado();
  ok(fin.liberados <= 1, 'nadie tuvo que sacar al jugador de una fachada mientras manejaba (a lo sumo al llegar a la ciudad)', { liberados: fin.liberados, empujes: fin.empujes, desatascos: fin.desatascos, choques: fin.choques, muros: fin.muros, saltos: fin.saltos });
  await cdp.detach().catch(() => {});
}
