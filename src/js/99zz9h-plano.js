/* =====================================================================
   EL PLANO DEL VALLE · el mapa grande y el radar, nítidos a cualquier distancia
   Antes el mapa grande estiraba una imagen de una casilla por punto y se veía borroso. Ahora el plano se dibuja con los datos:
   - las manchas (ciudad, verde, monte, agua, plazas) salen de las casillas, con el borde redondeado que resulta de mezclar las cuatro
     vecinas y quedarse con la que más pesa: un contorno de vector sin guardar un solo contorno;
   - el relieve va en tres tonos planos, como un afiche impreso a pocas tintas;
   - las calles y las ciclorrutas son las líneas de los datos, con el ancho de su clase.
   Se arma por teselas de 256 puntos y por nivel, y se guarda un número fijo de ellas. Mientras una tesela llega se ve la del nivel
   anterior, así que el plano nunca aparece en blanco. El radar las arma por pedazos (`obra`), para no detener la marcha en un cuadro. JE.map.mini, el plano entero en pequeño, usa las mismas tintas.
   ===================================================================== */
const Plano = JE.plano = {
  T: 256, MAX: 90, C: new Map(), cola: [], hechas: 0,
  TINTAS: ['#16305a', '#24497c', '#3c7f4a', '#1f5a45', '#2f8fd0', '#c9b98a', '#9bd341'],   // andén y calle, construido, verde, monte, agua, plaza, ciclorruta
  /* casilla → tinta (TT: pasto, monte, ladrillo, edificio, calle, avenida, andén, ciclorruta, agua, canal, plaza, puente, estación, tierra, autopista, bodega, escalas) */
  CLASE: [2, 3, 1, 1, 0, 0, 0, 0, 4, 4, 5, 0, 5, 0, 0, 1, 0],
  VIA: { 3: ['#f3cf6b', 15], 2: ['#f1ead6', 12], 4: ['#a9bbd6', 7], 1: ['#8fa6c9', 6], 5: ['#9bd341', 4.6], 6: ['#7f93b3', 3] },   // clase de vía → color y ancho en metros
  rgb: null, idx: null, obra: null,
  tonos() { if (this.rgb) return this.rgb; const f = (h, k) => { const n = parseInt(h.slice(1), 16); return 255 << 24 | Math.min(255, (n & 255) * k) << 16 | Math.min(255, (n >> 8 & 255) * k) << 8 | Math.min(255, (n >> 16) * k); }; return (this.rgb = this.TINTAS.map(h => Int32Array.from([f(h, .84), f(h, 1), f(h, 1.17)]))); },
  /* el tono del relieve de una casilla: 0 en la ladera a la sombra, 1 en lo plano, 2 en la que mira a la luz */
  tono(x, y) { const M = JE.map, d = M.elevT(x - 4, y - 4) - M.elevT(x, y); return d > 9 ? 0 : d < -9 ? 2 : 1; },
  /* las vías por cuadros de 64 casillas, para no recorrer el valle entero en cada tesela */
  *indice() {
    if (this.idx) return this.idx; const I = new Map(), Q = 64 * TS; let cuenta = 0; for (const v of JE.map.vias || []) { if (!(++cuenta % 300)) yield;
      if (!this.VIA[v.k] || !v.p || v.p.length < 4) continue; let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < v.p.length; i += 2) { a = Math.min(a, v.p[i]); c = Math.max(c, v.p[i]); b = Math.min(b, v.p[i + 1]); d = Math.max(d, v.p[i + 1]); }
      for (let y = Math.floor(b / Q); y <= Math.floor(d / Q); y++) for (let x = Math.floor(a / Q); x <= Math.floor(c / Q); x++) { const k = x + ',' + y; let l = I.get(k); if (!l) I.set(k, l = []); l.push(v); }
    }
    return (this.idx = I);
  },
  /* una tesela: nivel n = puntos por casilla (0,5 1 2 4 8 16 32). `trazar` la hace por pedazos; `armar`, de una vez */
  armar(n, i, j) { const g = this.trazar(n, i, j); let q; do q = g.next(); while (!q.done); return q.value; },
  *trazar(n, i, j) {
    const T = this.T, cv = document.createElement('canvas'); cv.width = cv.height = T; const c = cv.getContext('2d'), im = c.createImageData(T, T), D = new Int32Array(im.data.buffer), t = JE.map.t, K = this.CLASE, R = this.tonos();
    const cl = (x, y) => x < 0 || y < 0 || x >= MW || y >= MH ? 3 : K[t[y * MW + x]], w = new Float32Array(8), tn = new Uint8Array(T / 4), x00 = i * T / n, y00 = j * T / n;
    if (n < 2) { const p = Math.round(1 / n) || 1; for (let y = 0; y < T; y++) { if (y && !(y % 16)) yield; if (!(y & 3)) for (let q = 0; q < T / 4; q++) { const X = Math.floor(x00 + q * 4 / n), Y = Math.floor(y00 + y / n); tn[q] = X >= 0 && Y >= 0 && X < MW && Y < MH ? this.tono(X, Y) : 1; } for (let x = 0; x < T; x++) { const X = Math.floor(x00 + x / n), Y = Math.floor(y00 + y / n); let v = cl(X, Y); if (p > 1) { const b = cl(X + 1, Y), d = cl(X, Y + 1), e = cl(X + 1, Y + 1); if (b !== v || d !== v || e !== v) { w.fill(0); w[v]++; w[b]++; w[d]++; w[e]++; let m = 0; for (let q = 1; q < 7; q++) if (w[q] > w[m]) m = q; v = m; } } D[y * T + x] = R[v][tn[x >> 2]]; } } }
    else for (let cy = Math.floor(y00 - .5); cy <= y00 + T / n; cy++) { if (!(cy % Math.max(1, 16 / n | 0))) yield; for (let cx = Math.floor(x00 - .5); cx <= x00 + T / n; cx++) {
      /* el cuadro entre los centros de cuatro casillas */
      const a = cl(cx, cy), b = cl(cx + 1, cy), d = cl(cx, cy + 1), e = cl(cx + 1, cy + 1), px = Math.round((cx + .5 - x00) * n), py = Math.round((cy + .5 - y00) * n), dentro = cx >= 0 && cy >= 0 && cx < MW && cy < MH, tn = dentro ? this.tono(cx, cy) : 1, igual = a === b && a === d && a === e;
      for (let y = Math.max(0, py); y < Math.min(T, py + n); y++) for (let x = Math.max(0, px); x < Math.min(T, px + n); x++) {
        let v = a; if (!igual) { const fx = (x - px + .5) / n, fy = (y - py + .5) / n; w[a] = w[b] = w[d] = w[e] = 0; w[a] += (1 - fx) * (1 - fy); w[b] += fx * (1 - fy); w[d] += (1 - fx) * fy; w[e] += fx * fy; let m = w[a]; if (w[b] > m) { m = w[b]; v = b; } if (w[d] > m) { m = w[d]; v = d; } if (w[e] > m) v = e; }
        D[y * T + x] = R[v][tn];
      }
    } }
    c.putImageData(im, 0, 0);
    if (n >= 1) {
      yield; const I = yield* this.indice(), Q = 64 * TS, k = n / TS, X0 = x00 * TS, Y0 = y00 * TS, L = T / k, visto = new Set(), por = {}; for (let y = Math.floor((Y0 - 60) / Q); y <= Math.floor((Y0 + L + 60) / Q); y++) for (let x = Math.floor((X0 - 60) / Q); x <= Math.floor((X0 + L + 60) / Q); x++) for (const v of I.get(x + ',' + y) || []) if (!visto.has(v)) { visto.add(v); (por[v.k] || (por[v.k] = [])).push(v); }
      c.lineJoin = c.lineCap = 'round'; const min = n < 2 ? { 3: 1.6, 2: 1.1, 5: .8 } : n < 4 ? { 3: 2.4, 2: 1.7, 4: .7, 1: .6, 5: 1.2 } : { 3: 3.4, 2: 2.6, 4: 1.4, 1: 1.2, 5: 1.8, 6: .6 };
      for (const q of [6, 1, 4, 2, 3, 5]) { if (!por[q] || !min[q]) continue; yield; const [col, m] = this.VIA[q]; c.beginPath(); for (const { p } of por[q]) { c.moveTo((p[0] - X0) * k, (p[1] - Y0) * k); for (let a = 2; a < p.length; a += 2) c.lineTo((p[a] - X0) * k, (p[a + 1] - Y0) * k); } const an = Math.max(min[q], m * PXM * k); if (n >= 4 && q !== 6) { c.strokeStyle = '#0a2342'; c.lineWidth = an + 1.6; c.stroke(); } c.strokeStyle = col; c.lineWidth = an; c.stroke(); }
    }
    this.hechas++; return cv;
  },
  tesela(n, i, j, ya) {
    const k = n + '/' + i + '/' + j, v = this.C.get(k); if (v) { this.C.delete(k); this.C.set(k, v); return v; } if (!ya) return null;
    const cv = this.armar(n, i, j); this.C.set(k, cv); if (this.C.size > this.MAX) this.C.delete(this.C.keys().next().value); return cv;
  },
  /* adelanta la tesela que va en obra, hasta ms milisegundos; true cuando queda guardada */
  adelantar(n, i, j, t0, ms) {
    const k = n + '/' + i + '/' + j; if (!this.obra || this.obra.k !== k) this.obra = { k, g: this.trazar(n, i, j) };
    while (performance.now() - t0 < ms) { const q = this.obra.g.next(); if (q.done) { this.C.set(k, q.value); if (this.C.size > this.MAX) this.C.delete(this.C.keys().next().value); this.obra = null; return true; } } return false;
  },
  /* el plano en el lienzo c, en el rectángulo (x, y, w, h): el punto del mundo (X, Y) queda en su esquina, a z puntos por px del mundo. Con `suave`, las teselas se arman por pedazos */
  dib(c, x, y, w, h, X, Y, z, dens = 1, ms = 7, suave = false) {
    const T = this.T, q = z * TS * dens, n = Math.pow(2, clamp(Math.round(Math.log2(q)), -1, 5)), e = T / n * TS, M = JE.map, mk = M.miniK * TS, t0 = performance.now(); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.imageSmoothingEnabled = true;
    c.drawImage(M.mini, x - X * z, y - Y * z, M.mini.width * mk * z, M.mini.height * mk * z); if (n < .5) { c.restore(); return true; }
    let falta = 0; const i0 = Math.floor(Math.max(0, X) / e), j0 = Math.floor(Math.max(0, Y) / e), i1 = Math.floor(Math.min(MW * TS - 1, X + w / z) / e), j1 = Math.floor(Math.min(MH * TS - 1, Y + h / z) / e), L = [];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) L.push([i, j, Math.hypot((i + .5) * e - X - w / z / 2, (j + .5) * e - Y - h / z / 2)]); L.sort((a, b) => a[2] - b[2]); if (suave && this.obra) { const q = L.findIndex(([i, j]) => n + '/' + i + '/' + j === this.obra.k); if (q > 0) L.unshift(L.splice(q, 1)[0]); }
    for (const [i, j] of L) {
      let cv = this.tesela(n, i, j, !suave && performance.now() - t0 < ms); if (!cv && suave && performance.now() - t0 < ms && this.adelantar(n, i, j, t0, ms)) cv = this.tesela(n, i, j); const dx = x + (i * e - X) * z, dy = y + (j * e - Y) * z, l = e * z; if (cv) { c.drawImage(cv, dx, dy, l + .5, l + .5); continue; } falta++;
      const p = this.tesela(n / 2, i >> 1, j >> 1, false); if (p) c.drawImage(p, (i & 1) * T / 2, (j & 1) * T / 2, T / 2, T / 2, dx, dy, l + .5, l + .5);
    }
    c.restore(); return !falta;
  }
};
/* el plano pequeño con las mismas tintas: lo usan el radar mientras carga, las postales y Planea la red */
CityMap.buildMini = function () {
  const K = this.miniK, w = Math.ceil(MW / K), h = Math.ceil(MH / K), t = this.t, C = Plano.CLASE, R = Plano.tonos(), rk = [1, 2, 3, 0, 6, 5, 7];
  this.mini = Art.mk(w, h, c => {
    const im = c.createImageData(w, h), D = new Int32Array(im.data.buffer);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let m = 3, r = -1; for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const X = x * K + i, Y = y * K + j; if (X >= MW || Y >= MH) continue; const v = t[Y * MW + X] === TT.CICLO ? 6 : C[t[Y * MW + X]]; if (rk[v] > r) { r = rk[v]; m = v; } } D[y * w + x] = R[m][Plano.tono.call(Plano, Math.min(MW - 1, x * K), Math.min(MH - 1, y * K))]; }
    c.putImageData(im, 0, 0); c.lineJoin = c.lineCap = 'round';
    const line = (P, col, a) => { c.strokeStyle = col; c.lineWidth = a; c.beginPath(); P.pts.forEach((p, i) => i ? c.lineTo(p.x / TS / K, p.y / TS / K) : c.moveTo(p.x / TS / K, p.y / TS / K)); c.stroke(); };
    line(this.lineA, '#f4f0e2', 1.6); line(this.lineB, '#f4f0e2', 1.6); line(this.tram, PAL.cie, 1.1); for (const L of this.mp) line(L, L.col, 1.1); c.lineWidth = 1;
    for (const cb of this.cables) { c.strokeStyle = cb.col; c.beginPath(); c.moveTo(cb.ax / TS / K, cb.ay / TS / K); c.lineTo(cb.bx / TS / K, cb.by / TS / K); c.stroke(); }
  });
};
