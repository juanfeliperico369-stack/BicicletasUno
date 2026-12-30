/* =====================================================================
   PLANEACIÓN DE LA RED Y «PROPÓN TU ESTACIÓN»
   1) El simulador: la red de EnCicla sobre el mapa real del valle. Cada celda de 250 m tiene su demanda, calculada con el propio
      mapa (manzanas construidas, universidades y lugares, metro, tranvía y Metroplús, ciclorrutas y pendiente). Cada estación
      recoge la de su entorno a pie, y el resto depende de anclajes, bicis disponibles, mantenimiento y de cuántas estaciones
      vecinas haya a dónde llegar. Se construye, se amplía, se remodela, se trazan ciclorrutas y se decide mes a mes con un
      presupuesto público: el resultado son viajes y cobertura, nunca ganancias.
   2) Propón tu estación: hasta tres esquinas por persona, con su motivo y su frecuencia. Salen como un código sin nombre ni
      datos personales (coordenadas de la esquina, motivo y frecuencia).
   3) La consulta: quien organiza pega o abre los códigos, y ve el mapa de calor y la lista de sectores más pedidos, cruzados con
      la demanda del modelo. Se exporta en CSV. Todo ocurre en el dispositivo.
   Las cifras son de juego. BASE_VIAJES y las constantes de K son supuestos y están explicadas en docs/SIMULADOR-DE-RED.md.
   Guarda en Save.data.planRed (la partida), propuestas (las propias) y consulta (los códigos cargados).
   ===================================================================== */
const PlanRed = JE.planRed = {
  C: 25, BASE_VIAJES: 2000, MES: 14,
  COSTO: { auto: 120, manual: 90, anclajes: 25, elec: 45, remodelar: 40, camion: 60, equipo: 25, ciclo: 150, mover: 55 },
  MOTIVOS: [['📚', 'Estudio'], ['💼', 'Trabajo'], ['🚇', 'Conectar con el metro o el bus'], ['🏘️', 'Mi barrio no tiene'], ['🌳', 'Parque o deporte'], ['🛒', 'Compras y vueltas']],
  FREC: [['A diario', 3], ['Algunos días', 2], ['De vez en cuando', 1]],
  g: null,

  /* ---------- la demanda del mapa ---------- */
  armar() {
    if (this.g) return this.g;
    const M = JE.map, C = this.C, W = Math.ceil(MW / C), H = Math.ceil(MH / C), pot = new Float32Array(W * H), urb = new Float32Array(W * H), ciclo = new Uint8Array(W * H), pend = new Float32Array(W * H);
    const calor = new Float32Array(W * H), suma = (x, y, v, r) => {   // un foco de demanda repartido en un radio (en celdas)
      const cx = x / TS / C - .5, cy = y / TS / C - .5; for (let j = Math.floor(cy - r); j <= cy + r; j++) for (let i = Math.floor(cx - r); i <= cx + r; i++) { if (i < 0 || j < 0 || i >= W || j >= H) continue; const d = Math.hypot(i - cx, j - cy); if (d <= r) calor[j * W + i] += v * (1 - d / (r + .5)); }
    };
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      let u = 0, n = 0; const k = j * W + i;
      for (let y = j * C + 2; y < (j + 1) * C && y < MH; y += 4) for (let x = i * C + 2; x < (i + 1) * C && x < MW; x += 4) { const v = M.t[y * MW + x]; n++; if (v === TT.BLDG || v === TT.BRICK || v === TT.LAND) u++; else if (v === TT.CICLO) ciclo[k] = 1; }
      urb[k] = n ? u / n : 0;
      const cx = (i + .5) * C, cy = (j + .5) * C, q = C * .8; pend[k] = Math.hypot(M.elevT(cx + q, cy) - M.elevT(cx - q, cy), M.elevT(cx, cy + q) - M.elevT(cx, cy - q)) / (2 * q * TS * M_PER_PX);
    }
    const UNI = /campus/, FUERTE = { estadio: 1.1, terminal: 1.2, explora: 1, botanico: .8, pies: .8, botero: .9 };
    for (const L of PUBLIC_LM()) suma((L.x + L.w / 2) * TS, (L.y + L.h / 2) * TS, UNI.test(L.k) ? 1.7 : FUERTE[L.k] || .5, 2.6);
    for (const L of [M.lineA, M.lineB]) for (const s of L.st) { const p = M.at(L, s.s); suma(p.x, p.y, 1.5, 2.4); }
    for (const L of M.mp || []) for (const s of L.st) suma(s.px, s.py, .5, 1.6);
    let total = 0;
    for (let k = 0; k < pot.length; k++) {
      if (urb[k] < .04 && calor[k] < .3) continue; const cu = clamp(1.12 - pend[k] * 5.2, .12, 1);   // la loma pesa: con 20 % de pendiente casi nadie llega pedaleando sin ayuda
      pot[k] = (urb[k] * 1.5 + calor[k]) * cu * (ciclo[k] ? 1.25 : 1); total += pot[k];
    }
    return this.g = { W, H, pot, urb, pend, ciclo, total };
  },
  celda(x, y) { const g = this.armar(); return clamp(Math.floor(y / TS / this.C), 0, g.H - 1) * g.W + clamp(Math.floor(x / TS / this.C), 0, g.W - 1); },

  /* ---------- la partida ---------- */
  d() {
    const D = Save.data; if (!D.planRed || typeof D.planRed !== 'object') D.planRed = {}; const P = D.planRed;
    P.mes = P.mes | 0; P.caja = P.caja == null ? 700 : +P.caja || 0; for (const k of ['est', 'cr', 'hist']) if (!Array.isArray(P[k])) P[k] = []; if (!P.mod || typeof P.mod !== 'object') P.mod = {};
    P.cam = clamp(P.cam == null ? 5 : P.cam | 0, 1, 60); P.eq = clamp(P.eq == null ? 5 : P.eq | 0, 1, 60); P.meta = P.meta | 0; P.animo = P.animo == null ? 62 : clamp(+P.animo || 0, 0, 100); if (!Array.isArray(P.dec)) P.dec = []; return P;
  },
  /* todas las estaciones: las 133 del juego con sus mejoras y las nuevas */
  red() {
    const P = this.d(), L = JE.map.stations.map((s, i) => { const m = P.mod[i] || {}; return { i, base: 1, x: s.x, y: s.y, name: s.name, doc: (s.type === 'm' ? 24 : 16) + (m.doc | 0), e: s.e || m.e ? 1 : 0, rem: m.rem ? 1 : 0, auto: s.type !== 'm' }; });
    P.est.forEach((e, j) => L.push({ i: 'n' + j, j, x: e.x, y: e.y, name: e.n, doc: e.doc, e: e.e ? 1 : 0, rem: e.rem ? 1 : 0, auto: e.k !== 'manual', nueva: 1 })); return L;
  },
  cubos(L) { const G = new Map(), S = this.C * TS * 4; for (const s of L) { const k = Math.floor(s.x / S) + ',' + Math.floor(s.y / S); (G.get(k) || G.set(k, []).get(k)).push(s); } return (x, y) => { const a = [], cx = Math.floor(x / S), cy = Math.floor(y / S); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const q = G.get((cx + i) + ',' + (cy + j)); if (q) a.push(...q); } return a; }; },
  crudo(L) {   // viajes sin calibrar por estación, y cobertura
    const g = this.armar(), C = this.C, W = g.W, cerca = this.cubos(L), S = C * TS, extra = this._crc || new Set(); let cub = 0, cerca300 = 0; for (const s of L) { s.dem = 0; }
    for (let k = 0; k < g.pot.length; k++) {
      const p = g.pot[k]; if (!p) continue; const x = (k % W + .5) * S, y = ((k / W | 0) + .5) * S, N = cerca(x, y); let sw = 0, dm = 1e9; const wv = [];
      for (const s of N) { const d = Math.hypot(s.x - x, s.y - y) * M_PER_PX; if (d < dm) dm = d; if (d > 900) continue; const w = (s.rem ? 1.12 : 1) * (s.auto ? 1 : 1.06) * Math.exp(-(d / 340) * (d / 340)); if (w > .004) { wv.push(s, w); sw += w; } }
      if (dm <= 400) cerca300 += p; if (!sw) continue; const cap = 1 - Math.exp(-1.7 * sw), fac = extra.has(k) && !g.ciclo[k] ? 1.25 : 1; cub += p * cap;
      for (let q = 0; q < wv.length; q += 2) { const s = wv[q]; s.dem += p * fac * cap * wv[q + 1] / sw * (s.e ? 1 + Math.min(.6, g.pend[k] * 4) : 1); }
    }
    let t = 0; for (const s of L) {   // a cuántas estaciones se puede llegar desde esta (entre 400 m y 5 km)
      let n = 0; for (const q of L) { if (q === s) continue; const d = Math.hypot(q.x - s.x, q.y - s.y) * M_PER_PX; if (d > 400 && d < 5000) n += d < 3000 ? 1 : .5; }
      s.red = .35 + .65 * (1 - Math.exp(-n / 12)); s.crudo = s.dem * s.red; t += s.crudo;
    }
    return { t, cobertura: cerca300 / g.total, captada: cub / g.total };
  },
  K() { if (this._k) return this._k; const c = this._crc; this._crc = new Set(); const L = JE.map.stations.map((s, i) => ({ i, x: s.x, y: s.y, doc: 20, e: s.e ? 1 : 0, rem: 0, auto: s.type !== 'm' })); this._k = this.BASE_VIAJES / (this.crudo(L).t * 1.03); this._crc = c; return this._k; },
  calcular(L) {
    const P = this.d(), k = this.K(); this.ciclos(); L = L || this.red(); const r = this.crudo(L), anim = .88 + P.animo / 100 * .24;
    const pide = r.t * k * anim, disp = clamp(.5 + .5 * (P.cam * 330) / Math.max(1, pide), .5, 1), buenas = clamp(.55 + .45 * (P.eq * 22) / Math.max(1, L.length), .55, 1); let v = 0;
    for (const s of L) { const q = s.crudo * k * anim; s.pide = q; s.viajes = Math.min(q, s.doc * 2.8) * disp * buenas; s.lleno = q > s.doc * 2.8; v += s.viajes; }
    const op = L.length * 1.9 + L.filter(s => !s.auto).length * 1.1 + L.filter(s => s.e).length * .8 + P.cam * 9 + P.eq * 5 + P.cr.length * 1.2;
    const asig = 215 + v * .115 + r.cobertura * 260 + P.animo * 1.1;   // la asignación pública crece con los viajes, la cobertura y la opinión de la gente
    return { L, viajes: v, pide, cobertura: r.cobertura, captada: r.captada, disp, buenas, op, asig, neto: asig - op, co2: v * 2.6 * .13 };
  },
  ciclos() { const P = this.d(), n = P.cr.length; if (this._crc && this._crn === n) return; const S = new Set(); for (const c of P.cr) for (let i = 0; i + 1 < c.p.length; i += 2) S.add(this.celda(c.p[i], c.p[i + 1])); this._crc = S; this._crn = n; },
  foto() { return this._f || (this._f = this.calcular()); },
  tocar() { this._f = null; this._sin = null; this.sucio = true; Save.save(); if (this.on) this.barra(); },

  /* ---------- qué tan buena es una esquina ---------- */
  mirar(x, y) {
    const M = JE.map, o = M.nearestOpen(Math.floor(x / TS), Math.floor(y / TS), false); if (o) { x = o.x * TS + TS / 2; y = o.y * TS + TS / 2; }
    const g = this.armar(), F = this.foto(), k = this.celda(x, y), near = (A, f) => { let b = null, bd = 1e9; for (const a of A) { const d = f(a); if (d < bd) { bd = d; b = a; } } return [b, bd * M_PER_PX]; };
    const [est, dE] = near(F.L, s => dist(s.x, s.y, x, y)), rieles = [M.lineA, M.lineB].flatMap(L => L.st.map(s => { const p = M.at(L, s.s); return { x: p.x, y: p.y, name: s.name }; })), [met, dM] = near(rieles, s => dist(s.x, s.y, x, y)), [lug, dL] = near(PUBLIC_LM(), l => dist((l.x + l.w / 2) * TS, (l.y + l.h / 2) * TS, x, y));
    const L = this.red(); L.push({ i: 'x', x, y, name: '', doc: 16, e: 0, rem: 0, auto: true, nueva: 1 }); const h = this.calcular(L), mia = L[L.length - 1], gana = Math.max(0, h.viajes - F.viajes);
    let ciclo = false; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const q = k + j * g.W + i; if (g.ciclo[q] || this._crc.has(q)) ciclo = true; }
    const p = { dem: clamp(mia.pide / 34, 0, 1), sep: dE < 150 ? .1 : dE < 250 ? .55 : dE < 700 ? 1 : dE < 1400 ? .8 : .45, loma: clamp(1.15 - g.pend[k] * 6, 0, 1), metro: clamp(1.25 - dM / 800, 0, 1), ciclo: ciclo ? 1 : .35 };
    const nota = Math.round(100 * (p.dem * .42 + p.sep * .2 + p.loma * .14 + p.metro * .12 + p.ciclo * .12));
    return { x, y, zona: M.zonaAt ? M.zonaAt(x, y) : null, barrio: M.barrioAt(x, y) || M.muniAt(x, y) || 'El valle', muni: M.muniAt(x, y), est, dE, met, dM, lug, dL, pend: g.pend[k], ciclo, gana, viajes: mia.viajes, nota, p };
  },
  porque(q) {
    const a = []; if (q.p.dem > .6) a.push('mucha gente vive, estudia o pasa por aquí'); else if (q.p.dem < .2) a.push('poca demanda alrededor');
    if (q.dE < 250) a.push('hay otra estación a ' + this.m(q.dE)); else if (q.dE > 1400) a.push('queda lejos del resto de la red'); else if (q.dE > 300) a.push('llena un vacío de la red');
    if (q.dM < 400) a.push('conecta con el metro en ' + q.met.name); if (q.ciclo) a.push('tiene ciclorruta al lado'); if (q.pend > .1) a.push('la loma es fuerte: necesita bicis eléctricas'); return a;
  },
  m(d) { return d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(d / 10) * 10 + ' m'; },
  mill(v) { return '$' + fmtInt(Math.round(v)) + ' M'; },

  /* ---------- construir ---------- */
  paga(c) { const P = this.d(); if (P.caja < c) { Snd.sfx('bad'); UI.toast('Faltan ' + this.mill(c - P.caja) + ' de presupuesto'); return false; } P.caja -= c; Snd.sfx('ok'); return true; },
  nombre(q) { const b = q.barrio, U = new Set(this.red().map(s => s.name)); if (!U.has(b)) return b; const l = q.dL < 350 && q.lug ? q.lug.name.split(' · ')[0] : ''; if (l && !U.has(l)) return l; for (let i = 2; i < 99; i++) if (!U.has(b + ' ' + i)) return b + ' ' + i; return b; },
  construir(q, k) {
    const P = this.d(); if (P.est.length >= 150) return UI.toast('La red ya tiene 150 estaciones nuevas'); if (q.dE < 120) { Snd.sfx('bad'); return UI.toast('Muy cerca de ' + q.est.name + ': amplía esa estación'); }
    if (!this.paga(this.COSTO[k])) return; P.est.push({ x: Math.round(q.x), y: Math.round(q.y), n: this.nombre(q), k, doc: k === 'manual' ? 24 : 16, e: 0, rem: 0 }); const antes = this.foto().viajes; this.tocar(); const v = this.foto().viajes - antes; Snd.sfx('win');
    this.pulso = { x: q.x, y: q.y, t: 1 }; UI.toast('Nueva estación ' + P.est[P.est.length - 1].n + ': ' + (v >= 0 ? '+' : '') + Math.round(v) + ' viajes al día'); this.revisar();
  },
  mejora(s, k) {
    const P = this.d(), c = this.COSTO[k === 'doc' ? 'anclajes' : k === 'e' ? 'elec' : 'remodelar']; if (k === 'doc' && s.doc >= 48) return UI.toast('Ya tiene el máximo de anclajes'); if (!this.paga(c)) return;
    const o = s.nueva ? P.est[s.j] : (P.mod[s.i] || (P.mod[s.i] = {})); if (k === 'doc') o.doc = (o.doc | 0) + 6; else o[k] = 1; if (k === 'rem') P.animo = clamp(P.animo + 1.5, 0, 100); this.tocar(); this.revisar(); return true;
  },
  /* ciclorruta entre dos estaciones, por las calles de verdad (A* en celdas de 40 m) */
  camino(a, b) {
    const M = JE.map, Q = 4, ax = Math.floor(a.x / TS / Q), ay = Math.floor(a.y / TS / Q), bx = Math.floor(b.x / TS / Q), by = Math.floor(b.y / TS / Q), m = 24, x0 = Math.max(0, Math.min(ax, bx) - m), y0 = Math.max(0, Math.min(ay, by) - m), w = Math.abs(ax - bx) + m * 2, h = Math.abs(ay - by) + m * 2;
    const costo = (i, j) => { let v = 0; for (let y = 0; y < Q; y++) for (let x = 0; x < Q; x++) { const t = M.get((x0 + i) * Q + x, (y0 + j) * Q + y); if (t === TT.CICLO) v = Math.max(v, 3); else if (t === TT.AVE || t === TT.ROAD || t === TT.BRIDGE) v = Math.max(v, 2); else if (t === TT.WALK || t === TT.PLAZA) v = Math.max(v, 1); } return [0, 3.2, 1.25, 1][v]; };
    const D = new Float32Array(w * h).fill(1e9), V = new Int32Array(w * h).fill(-1), K = new Float32Array(w * h).fill(-1), s = (ay - y0) * w + ax - x0, e = (by - y0) * w + bx - x0, H = [[0, s]]; D[s] = 0; let n = 0;
    const up = (f, k) => { H.push([f, k]); let i = H.length - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } }, pop = () => { const r = H[0], l = H.pop(); if (H.length) { H[0] = l; let i = 0; for (;;) { let c = i * 2 + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[i][0] <= H[c][0]) break; [H[c], H[i]] = [H[i], H[c]]; i = c; } } return r; };
    while (H.length && n++ < 60000) { const k = pop()[1]; if (k === e) break; const i = k % w, j = k / w | 0; for (const [dx, dy, l] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [-1, 1, 1.42], [1, -1, 1.42], [-1, -1, 1.42]]) { const u = i + dx, v = j + dy; if (u < 0 || v < 0 || u >= w || v >= h) continue; const q = v * w + u; if (K[q] < 0) K[q] = q === e ? 1 : costo(u, v); if (!K[q]) continue; const d = D[k] + l * K[q]; if (d < D[q]) { D[q] = d; V[q] = k; up(d + Math.hypot(u - (bx - x0), v - (by - y0)), q); } } }
    if (V[e] < 0) return null; const p = []; let largo = 0; for (let k = e; k >= 0; k = V[k]) p.unshift([(x0 + k % w) * Q * TS + 32, (y0 + (k / w | 0)) * Q * TS + 32]); p[0] = [a.x, a.y]; p[p.length - 1] = [b.x, b.y];
    for (let i = 1; i < p.length; i++) largo += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); const R = p.filter((q, i) => i % 3 === 0 || i === p.length - 1); return { p: R.flat().map(Math.round), km: largo * M_PER_PX / 1000 };
  },
  trazar(a, b) {
    if (a.i === b.i) return; const d = dist(a.x, a.y, b.x, b.y) * M_PER_PX; if (d > 3500) { Snd.sfx('bad'); return UI.toast('Muy lejos: une estaciones a menos de 3,5 km'); }
    const r = this.camino(a, b); if (!r) { Snd.sfx('bad'); return UI.toast('No hay calles por donde llevarla'); } const c = Math.round(this.COSTO.ciclo * r.km);
    UI.modal(`<h2>🛣️ Ciclorruta</h2><p>De <b>${esc(a.name)}</b> a <b>${esc(b.name)}</b>: ${r.km.toFixed(1).replace('.', ',')} km por las calles del valle.</p><div class="col"><button class="btn pri" id="prSi">Trazarla · ${this.mill(c)}</button><button class="btn gh" id="prNo">Cancelar</button></div>`, () => {
      $('#prNo').onclick = () => UI.closeModal(); $('#prSi').onclick = () => { UI.closeModal(); if (!this.paga(c)) return; const P = this.d(); P.cr.push({ p: r.p, km: +r.km.toFixed(2) }); P.animo = clamp(P.animo + 2, 0, 100); this.tocar(); this.revisar(); UI.toast('🛣️ Ciclorruta lista'); };
    });
  },

  /* ---------- metas: el hilo de la partida ---------- */
  METAS: [
    ['Abre tu primera estación', P => P.est.length, 1, 100], ['Llega a 1.850 viajes al día', (P, F) => F.viajes, 1850, 120], ['Remodela 3 estaciones', P => Plan3(P, 'rem'), 3, 120], ['Traza tu primera ciclorruta', P => P.cr.length, 1, 160],
    ['Consigue 95 % de bicis disponibles', (P, F) => F.disp * 100, 95, 160], ['Abre 8 estaciones nuevas', P => P.est.length, 8, 220], ['Llega a 2.150 viajes al día', (P, F) => F.viajes, 2150, 240], ['Lleva bicis eléctricas a 5 estaciones', P => Plan3(P, 'e'), 5, 240],
    ['Sube la opinión de la gente a 75', P => P.animo, 75, 260], ['Suma 10 km de ciclorruta', P => P.cr.reduce((a, c) => a + (+c.km || 0), 0), 10, 320], ['Llega a 2.500 viajes al día', (P, F) => F.viajes, 2500, 360], ['Abre 25 estaciones nuevas', P => P.est.length, 25, 420],
    ['Cubre el 37 % de la demanda a menos de 400 m', (P, F) => F.cobertura * 100, 37, 480], ['Llega a 3.000 viajes al día', (P, F) => F.viajes, 3000, 600], ['Abre 60 estaciones nuevas', P => P.est.length, 60, 800], ['Cubre el 42 % de la demanda', (P, F) => F.cobertura * 100, 42, 1000]
  ],
  revisar() {
    const P = this.d(); let n = 0; while (P.meta < this.METAS.length && n++ < 4) { const [t, f, meta, pago] = this.METAS[P.meta]; if (f(P, this.foto()) < meta) break; P.meta++; P.caja += pago; Save.data.xp += 40; Save.data.stats.leaves += 8; Snd.sfx('star'); UI.toast('🎯 ' + t + ' · +' + this.mill(pago) + ' de presupuesto'); }
    if (n) { Save.save(); if (this.on) this.barra(); }
  },

  /* ---------- el mes a mes, con decisiones ---------- */
  DECIDE: [
    ['🌧️', 'Temporada de lluvias', 'El agua llega con fuerza y varias estaciones no tienen techo.', [['Poner techos ya', 90, 5, 'La gente agradece esperar bajo techo.'], ['Repartir información y esperar', 0, -4, 'Menos viajes bajo el agua, y algunas quejas.']]],
    ['🎓', 'Vuelven a clases', 'Las universidades piden más bicis en la mañana.', [['Reforzar el Balance dos semanas', 60, 6, 'Nadie llegó tarde al parcial.'], ['Mantener la operación normal', 0, -3, 'Hubo filas antes de las ocho.']]],
    ['🌸', 'Feria de las Flores', 'Miles de visitantes quieren conocer el valle en bici.', [['Montar rutas guiadas', 70, 7, 'La ciudad se vio más bonita sobre dos ruedas.'], ['Cuidar la operación diaria', 0, 1, 'Todo funcionó como un día cualquiera.']]],
    ['🔧', 'Llega un lote de repuestos', 'Hay buen precio en llantas y guayas, si se decide hoy.', [['Comprar para seis meses', 80, 4, 'El taller trabaja sin afanes.'], ['Comprar solo lo urgente', 20, 0, 'Alcanza justo para el mes.']]],
    ['🗣️', 'Reunión de barrio', 'Los vecinos quieren opinar sobre dónde va la próxima estación.', [['Ir y escuchar toda la tarde', 15, 8, 'Marcaron en el mapa las esquinas que de verdad usan.'], ['Enviar una encuesta', 5, 2, 'Respondieron pocos, pero respondieron.']]],
    ['🚲', 'Aparecen bicis dañadas', 'En un sector han maltratado las bicis esta semana.', [['Iluminar y acompañar la estación', 45, 5, 'Con luz y vecinos pendientes, se acabó el problema.'], ['Reparar y seguir', 25, -2, 'Volvió a pasar una vez más.']]],
    ['🏃', 'Domingo de ciclovía', 'Piden una estación móvil junto a la ciclovía.', [['Llevarla', 35, 6, 'Fue la fila más feliz del mes.'], ['Este mes no', 0, -2, 'Lo volverán a pedir.']]],
    ['♿', 'Bicis para todos', 'Una fundación propone triciclos adaptados.', [['Comprar los primeros', 75, 8, 'Hay usuarios que montan por primera vez en años.'], ['Estudiarlo el próximo año', 0, -3, 'La fundación esperará respuesta.']]],
    ['📱', 'La app se cae en la mañana', 'Por una hora no se pudo prestar en las automáticas.', [['Reforzar el sistema', 65, 4, 'No volvió a fallar.'], ['Reiniciar y vigilar', 10, -3, 'Aguantó, con sustos.']]],
    ['🌳', 'Semana sin carro', 'Las empresas quieren que su gente llegue en bici.', [['Hacer convenio y talleres', 40, 7, 'Muchos siguieron pedaleando después.'], ['Publicar un afiche', 5, 1, 'Quedó bonito el afiche.']]]
  ],
  finDeMes() {
    const P = this.d(), F = this.foto(); P.mes++; P.caja = Math.round((P.caja + F.neto) * 10) / 10; P.hist.push(Math.round(F.viajes)); if (P.hist.length > 120) P.hist.shift(); P.animo = clamp(P.animo + (F.disp > .9 ? .5 : -.8) + (F.buenas > .9 ? .4 : -.7), 0, 100);
    if (P.caja < -200) P.caja = -200; this.tocar(); this.revisar(); if (P.mes % 3 === 0) this.decidir();
  },
  decidir() {
    const P = this.d(); let L = this.DECIDE.map((_, i) => i).filter(i => !P.dec.includes(i)); if (!L.length) { P.dec = []; L = this.DECIDE.map((_, i) => i); } const i = L[Math.floor(Math.random() * L.length)], [ic, t, d, op] = this.DECIDE[i]; P.dec.push(i);
    UI.modal(`<h2>${ic} ${esc(t)}</h2><p>${esc(d)}</p><div class="col">${op.map((o, k) => `<button class="btn ${k ? '' : 'pri'}" data-dec="${k}">${esc(o[0])}${o[1] ? ' · ' + this.mill(o[1]) : ''}</button>`).join('')}${op.every(o => o[1]) ? '<button class="btn gh" id="deNo">Aplazarlo: hoy no hay plata</button>' : ''}</div>`, () => {
      const no = $('#deNo'); if (no) no.onclick = () => { P.animo = clamp(P.animo - 3, 0, 100); UI.closeModal(); this.tocar(); UI.toast('Queda pendiente. La gente esperaba más.'); };
      $$('[data-dec]').forEach(b => b.onclick = () => { const o = op[+b.dataset.dec]; if (o[1] && !this.paga(o[1])) return; P.animo = clamp(P.animo + o[2], 0, 100); UI.closeModal(); this.tocar(); UI.toast(o[3]); });
    });
  },

  /* ---------- propuestas de la gente ---------- */
  latlon(x, y) { return [+(VM.latN - y / TS / VM.ky).toFixed(4), +(VM.lon0 + x / TS / VM.kx).toFixed(4)]; },
  mias() { const D = Save.data; if (!D.propuestas || !Array.isArray(D.propuestas.L)) D.propuestas = { id: '', L: [] }; if (!/^[a-z0-9]{8,14}$/.test(D.propuestas.id || '')) { const b = new Uint8Array(12); crypto.getRandomValues(b); D.propuestas.id = [...b].map(v => (v % 36).toString(36)).join(''); } return D.propuestas; },
  codigo() { const Q = this.mias(); return 'EST1.' + b64u.enc(new TextEncoder().encode(JSON.stringify({ i: Q.id, p: Q.L.map(p => [p.la, p.lo, p.m, p.f]) }))); },
  leer(txt) {
    const out = [], v = String(txt || '').slice(0, 4e6).match(/EST1\.[A-Za-z0-9_-]{8,900}/g) || [];
    for (const c of v) { try { const o = JSON.parse(new TextDecoder().decode(b64u.dec(c.slice(5)))); if (!o || !/^[a-z0-9]{8,14}$/.test(o.i) || !Array.isArray(o.p)) continue; const p = o.p.slice(0, 3).filter(q => Array.isArray(q) && isFinite(q[0]) && isFinite(q[1])).map(q => { const g = geoP(+q[0], +q[1]); return { x: g.x, y: g.y, la: +q[0], lo: +q[1], m: clamp(q[2] | 0, 0, 5), f: clamp(q[3] | 0, 0, 2) }; }).filter(q => q.x > 0 && q.y > 0 && q.x < MW * TS && q.y < MH * TS); if (p.length) out.push({ i: o.i, p }); } catch (e) { } } return out;
  },
  consulta() { const D = Save.data; if (!D.consulta || typeof D.consulta !== 'object' || !D.consulta.P || typeof D.consulta.P !== 'object') D.consulta = { P: {} }; return D.consulta; },
  cargar(txt) {
    const N = this.leer(txt), Q = this.consulta(); if (Q.ej) { Q.P = {}; Q.ej = 0; } let n = 0; for (const r of N) { if (!Q.P[r.i] && Object.keys(Q.P).length >= 6000) break; if (!Q.P[r.i]) n++; Q.P[r.i] = r.p.map(p => [p.la, p.lo, p.m, p.f]); }
    Save.save(); this._sec = null; this.sucio = true; return [n, N.length - n];
  },
  puntos() { const Q = this.consulta(), out = []; for (const i in Q.P) for (const p of Q.P[i] || []) { const g = geoP(+p[0], +p[1]); if (isFinite(g.x)) out.push({ x: g.x, y: g.y, m: clamp(p[2] | 0, 0, 5), f: clamp(p[3] | 0, 0, 2), i }); } return out; },
  /* sectores: se toma el punto con más peso en 300 m, se junta y se repite */
  sectores() {
    if (this._sec) return this._sec; const A = this.puntos(), R = 300 / M_PER_PX, G = new Map(), kk = (x, y) => Math.floor(x / R) + ',' + Math.floor(y / R); for (const p of A) { const k = kk(p.x, p.y); (G.get(k) || G.set(k, []).get(k)).push(p); }
    const vec = p => { const a = [], cx = Math.floor(p.x / R), cy = Math.floor(p.y / R); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) for (const q of G.get((cx + i) + ',' + (cy + j)) || []) if (!q.u && dist(p.x, p.y, q.x, q.y) <= R) a.push(q); return a; }, peso = p => this.FREC[p.f][1];
    for (const p of A) p.w = vec(p).reduce((a, q) => a + peso(q), 0); const S = [...A].sort((a, b) => b.w - a.w), out = [];
    for (const p of S) { if (p.u) continue; const v = vec(p); let sx = 0, sy = 0, sw = 0; const mo = [0, 0, 0, 0, 0, 0], ids = new Set(); for (const q of v) { q.u = 1; const w = peso(q); sx += q.x * w; sy += q.y * w; sw += w; mo[q.m]++; ids.add(q.i); } out.push({ x: sx / sw, y: sy / sw, votos: ids.size, peso: sw, mot: mo.indexOf(Math.max(...mo)) }); if (out.length >= 400) break; }
    out.sort((a, b) => b.peso - a.peso); const top = out.slice(0, 25), mx = top.length ? top[0].peso : 1; for (const s of top) { s.q = this.mirar(s.x, s.y); s.idx = Math.round(100 * (.6 * s.peso / mx + .4 * s.q.nota / 100)); } top.sort((a, b) => b.idx - a.idx); return this._sec = top;
  },
  csv() { return 'puesto,sector,municipio,latitud,longitud,personas,peso,motivo_principal,estacion_mas_cercana,metros,nota_del_modelo,indice\n' + this.sectores().map((s, i) => { const [la, lo] = this.latlon(s.q.x, s.q.y), t = v => '"' + String(v).replace(/"/g, '""') + '"'; return [i + 1, t(s.q.barrio), t(s.q.muni), la, lo, s.votos, s.peso, t(this.MOTIVOS[s.mot][1]), t(s.q.est ? s.q.est.name : ''), Math.round(s.q.dE), s.q.nota, s.idx].join(','); }).join('\n') + '\n'; },
  baja(txt, nom, tipo) { const b = new Blob([txt], { type: tipo || 'text/plain' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nom; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); UI.toast('Guardado: ' + nom); },
  proponer(q) {
    const Q = this.mias(); let m = 0, f = 1; const pinta = () => UI.modal(`<h2>🗳️ Aquí quiero una estación</h2><p><b>${esc(q.barrio)}</b>${q.muni && q.muni !== q.barrio ? ' · ' + esc(q.muni) : ''}<br><small class="m">La estación más cercana queda a ${this.m(q.dE)}. Marca una esquina, no la puerta de tu casa.</small></p>
      <p class="pag">¿Para qué la usarías?</p><div class="seg wrap">${this.MOTIVOS.map((t, i) => `<button data-pm="${i}" class="${m === i ? 'on' : ''}">${t[0]} ${esc(t[1])}</button>`).join('')}</div><p class="pag">¿Cada cuánto?</p><div class="seg wrap">${this.FREC.map((t, i) => `<button data-pf="${i}" class="${f === i ? 'on' : ''}">${esc(t[0])}</button>`).join('')}</div>
      <div class="col" style="margin-top:12px"><button class="btn pri" id="ppSi">${Q.L.length >= 3 ? 'Cambiar por la más antigua' : 'Proponerla'}</button><button class="btn gh" id="ppNo">Cancelar</button></div>`, () => {
      $$('[data-pm]').forEach(b => b.onclick = () => { m = +b.dataset.pm; pinta(); }); $$('[data-pf]').forEach(b => b.onclick = () => { f = +b.dataset.pf; pinta(); }); $('#ppNo').onclick = () => { UI.closeModal(); if (Game.mode && Game.paused) Game.resume(); };
      $('#ppSi').onclick = () => { const [la, lo] = this.latlon(q.x, q.y); if (Q.L.length >= 3) Q.L.shift(); const nueva = !Save.data.flags.propuso; Q.L.push({ la, lo, m, f, b: q.barrio }); Save.data.flags.propuso = 1; if (nueva) { Save.data.stats.leaves += 15; Save.data.xp += 60; } Save.save(); Snd.sfx('star'); this.sucio = true; this.enviar(); };
    }); pinta();
  },
  enviar() {
    const Q = this.mias(), c = Q.L.length ? this.codigo() : ''; UI.modal(`<h2>🗳️ Mis propuestas</h2>${Q.L.length ? '<div class="col" style="gap:6px">' + Q.L.map((p, i) => `<div class="row" style="align-items:center;gap:8px"><span style="flex:1">${this.MOTIVOS[p.m][0]} <b>${esc(p.b || 'El valle')}</b> · ${esc(this.FREC[p.f][0])}</span><button class="btn sm gh" data-pq="${i}" aria-label="Quitar">✕</button></div>`).join('') + '</div>' : '<p>Toca el mapa donde te gustaría una estación. Puedes proponer tres.</p>'}
      ${c ? `<p class="m" style="margin:10px 0 4px">Tu código lleva solo las esquinas, el motivo y la frecuencia. No lleva tu nombre. Envíaselo a quien organiza la consulta.</p><textarea class="txtin" id="ppC" readonly rows="3" style="font-size:12px;width:100%">${c}</textarea>` : ''}
      <div class="col" style="margin-top:10px">${c ? '<button class="btn pri" id="ppS">Compartir mi código</button>' : ''}<button class="btn gh" id="ppX">Cerrar</button></div>`, () => {
      $$('[data-pq]').forEach(b => b.onclick = () => { Q.L.splice(+b.dataset.pq, 1); Save.save(); this.sucio = true; this.enviar(); }); $('#ppX').onclick = () => { UI.closeModal(); if (Game.mode && Game.paused) Game.resume(); }; if (c) $('#ppS').onclick = () => UI.share('🚲 Estas son las estaciones de EnCicla que propongo: ' + c);
    });
  },
  /* respuestas inventadas a partir de la demanda, para enseñar cómo se ve la consulta (siempre con su aviso) */
  ejemplo() {
    const g = this.armar(), R = new RNG(20261225), Q = this.consulta(); Q.P = {}; Q.ej = 1; const K = []; let s = 0; for (let k = 0; k < g.pot.length; k++) if (g.pot[k] > .3) { s += g.pot[k] * g.pot[k]; K.push([s, k]); }
    const uno = () => { const v = R.f() * s; let a = 0, b = K.length - 1; while (a < b) { const m = a + b >> 1; if (K[m][0] < v) a = m + 1; else b = m; } return K[a][1]; }, focos = Array.from({ length: 26 }, uno);
    for (let i = 0; i < 420; i++) { const k = R.f() < .75 ? focos[Math.floor(R.f() * R.f() * focos.length)] : uno(), x = (k % g.W + R.f()) * this.C * TS, y = ((k / g.W | 0) + R.f()) * this.C * TS, [la, lo] = this.latlon(x, y); Q.P['ejemplo' + String(i).padStart(4, '0')] = [[la, lo, Math.floor(R.f() * 6), Math.floor(R.f() * 3)]]; } this._sec = null; this.sucio = true; Save.save();
  },
  resultados() {
    const Q = this.consulta(), n = Object.keys(Q.P).length, S = n ? this.sectores() : []; this.capa = n ? 'votos' : this.capa; this.sucio = true;
    UI.modal(`<h2>📊 La consulta</h2>${Q.ej ? '<p class="boxed">Estás viendo un ejemplo con respuestas inventadas. Se borra al cargar códigos de verdad.</p>' : ''}<p>${n ? '<b>' + fmtInt(n) + '</b> ' + (n === 1 ? 'persona' : 'personas') + ' han propuesto. El índice junta lo que pide la gente (60 %) con la demanda del modelo (40 %).' : 'Pega aquí los códigos que te envíen, uno o miles, o abre los archivos de texto donde los guardaste.'}</p>
      <textarea class="txtin" id="cqT" rows="2" placeholder="EST1…" style="font-size:12px;width:100%"></textarea><div class="row" style="gap:8px;margin:8px 0;flex-wrap:wrap"><button class="btn sm pri" id="cqA">Cargar</button><button class="btn sm" id="cqF">Abrir archivos</button><button class="btn sm gh" id="cqE">Ver un ejemplo</button>${n ? '<button class="btn sm gh" id="cqB">Vaciar</button>' : ''}</div><input type="file" id="cqI" accept=".txt,.csv,.json,text/*" multiple hidden>
      ${S.length ? `<div class="prtab"><table><thead><tr><th>#</th><th>Sector</th><th>Personas</th><th>Para</th><th>Estación más cerca</th><th>Índice</th></tr></thead><tbody>${S.slice(0, 15).map((s, i) => `<tr data-cs="${i}"><td>${i + 1}</td><td><b>${esc(s.q.barrio)}</b></td><td>${s.votos}</td><td>${this.MOTIVOS[s.mot][0]}</td><td>${this.m(s.q.dE)}</td><td><b>${s.idx}</b></td></tr>`).join('')}</tbody></table></div>` : ''}
      <div class="col" style="margin-top:10px">${S.length ? '<button class="btn" id="cqC">Guardar en CSV</button>' : ''}<button class="btn gh" id="cqX">Ver el mapa</button></div>`, () => {
      const mete = t => { const [a, b] = this.cargar(t); if (!a && !b) { Snd.sfx('bad'); return UI.toast('No encontré códigos ahí'); } Snd.sfx('ok'); UI.toast(a + ' nuevas' + (b ? ' · ' + b + ' actualizadas' : '')); this.resultados(); };
      $('#cqA').onclick = () => mete($('#cqT').value); $('#cqF').onclick = () => $('#cqI').click(); $('#cqI').onchange = async e => { let t = ''; for (const f of [...e.target.files].slice(0, 40)) if (f.size < 4e6) t += '\n' + await f.text(); mete(t); };
      $('#cqE').onclick = () => { const ya = !Q.ej && n; if (ya) return UI.toast('Vacía primero la consulta'); this.ejemplo(); this.resultados(); }; if (n) $('#cqB').onclick = () => UI.confirm('¿Vaciar la consulta cargada?', () => { Save.data.consulta = { P: {} }; this._sec = null; Save.save(); this.sucio = true; this.resultados(); });
      if (S.length) { $('#cqC').onclick = () => this.baja(this.csv(), 'consulta-estaciones' + (Q.ej ? '-EJEMPLO' : '') + '.csv', 'text/csv'); $$('[data-cs]').forEach(r => r.onclick = () => { const s = S[+r.dataset.cs]; UI.closeModal(); this.cx = s.q.x; this.cy = s.q.y; this.z = .16; this.sucio = true; this.ficha(s.q); }); } $('#cqX').onclick = () => UI.closeModal();
    });
  }
};
const Plan3 = (P, k) => Object.values(P.mod).filter(m => m && m[k]).length + P.est.filter(e => e[k]).length;

/* ---------- la pantalla ---------- */
Object.assign(PlanRed, {
  on: false, modo: 'red', z: .03, cx: 0, cy: 0, vel: 1, capa: 'demanda', sucio: true, t: 0,
  abrir(modo) {
    if (Game.mode) Game.stop(); this.modo = modo || 'red'; let el = $('#planR');
    if (!el) {
      el = document.createElement('div'); el.id = 'planR'; el.innerHTML = `<canvas id="prCv" aria-label="Mapa de la red"></canvas><header id="prTop"></header><div id="prCapas"></div><div id="prFicha" hidden></div><nav id="prNav"></nav>`; $('#app').appendChild(el); this.gestos($('#prCv'));
      window.addEventListener('resize', () => { if (this.on) this.medir(); });
      document.addEventListener('keydown', e => { if (!this.on || !$('#modal').hidden) return; const d = 90 / this.z; if (e.code === 'Escape') this.cerrar(); else if (e.code === 'ArrowLeft') this.cx -= d; else if (e.code === 'ArrowRight') this.cx += d; else if (e.code === 'ArrowUp') this.cy -= d; else if (e.code === 'ArrowDown') this.cy += d; else if (e.key === '+') this.zoom(1.3); else if (e.key === '-') this.zoom(1 / 1.3); else return; e.preventDefault(); this.sucio = true; });
    }
    el.hidden = false; this.on = true; this.herr = null; this.capa = this.modo === 'propon' ? 'cobertura' : 'demanda'; const p = geoP(6.2476, -75.5745); this.cx = p.x; this.cy = p.y; this.medir(); this.z = clamp(this.w / (640 * TS), .012, .2); this.mt = 0; this.last = performance.now(); this._f = null; this.K(); this.barra(); Snd.sfx('tap');
    if (!this.bicis) { const LN = JE.map.lanes.filter(l => l.len > 1500), R = Math.random; this.bicis = Array.from({ length: 90 }, () => { const l = LN[Math.floor(R() * LN.length)]; return { l, s: R() * l.len, v: 260 + R() * 240 }; }); }
    const S = Save.data.settings.seen; if (this.modo === 'red' && !S.planRed) { S.planRed = 1; Save.save(); this.ayuda(); } else if (this.modo === 'propon') UI.toast('Toca el mapa donde quieres una estación');
    cancelAnimationFrame(this.raf); const paso = n => { if (!this.on) return; this.raf = requestAnimationFrame(paso); const dt = Math.min(.1, (n - this.last) / 1000); this.last = n; this.tick(dt); }; this.raf = requestAnimationFrame(paso);
  },
  cerrar() { this.on = false; cancelAnimationFrame(this.raf); $('#planR').hidden = true; Save.save(); UI.renderHome(); Snd.sfx('tap'); if (this.alCerrar) { const f = this.alCerrar; this.alCerrar = null; f(); } },
  ayuda() {
    UI.modal(`<h2>Planea la red</h2><p>La mancha de puntos muestra dónde la gente quiere pedalear y todavía no tiene cómo. Toca una esquina para ver qué tan buena es y abrir ahí una estación.</p><p>Cada mes llega presupuesto público según los viajes, la cobertura y la opinión de la gente.</p><div class="col"><button class="btn pri" id="prOk">Empezar</button></div>`, () => { $('#prOk').onclick = () => UI.closeModal(); });
  },
  medir() { const cv = $('#prCv'), r = Math.min(2, window.devicePixelRatio || 1); this.w = innerWidth; this.h = innerHeight; cv.width = this.w * r; cv.height = this.h * r; cv.style.width = this.w + 'px'; cv.style.height = this.h + 'px'; this.r = r; this.sucio = true; },
  zoom(f, x, y) { const a = x == null ? this.w / 2 : x, b = y == null ? this.h / 2 : y, wx = this.cx + (a - this.w / 2) / this.z, wy = this.cy + (b - this.h / 2) / this.z; this.z = clamp(this.z * f, Math.min(this.w / (MW * TS), this.h / (MH * TS)), .6); this.cx = clamp(wx - (a - this.w / 2) / this.z, 0, MW * TS); this.cy = clamp(wy - (b - this.h / 2) / this.z, 0, MH * TS); this.sucio = true; },
  gestos(cv) {
    const P = new Map(), span = () => { const a = [...P.values()]; return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1; }; let s0 = 0;
    cv.addEventListener('pointerdown', e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (er) { } P.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, mv: 0 }); if (P.size === 2) s0 = span(); });
    cv.addEventListener('pointermove', e => { const q = P.get(e.pointerId); if (!q) return; if (P.size === 1) { this.cx = clamp(this.cx - (e.clientX - q.x) / this.z, 0, MW * TS); this.cy = clamp(this.cy - (e.clientY - q.y) / this.z, 0, MH * TS); } q.x = e.clientX; q.y = e.clientY; if (Math.hypot(q.x - q.x0, q.y - q.y0) > 8) q.mv = 1; if (P.size === 2) { const a = [...P.values()], s = span(); for (const v of a) v.mv = 1; this.zoom(s / s0, (a[0].x + a[1].x) / 2, (a[0].y + a[1].y) / 2); s0 = s; } this.sucio = true; });
    const fin = e => { const q = P.get(e.pointerId); P.delete(e.pointerId); if (q && !q.mv && e.type === 'pointerup') this.toque(q.x, q.y); }; cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin); cv.addEventListener('wheel', e => { e.preventDefault(); this.zoom(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.clientX, e.clientY); }, { passive: false });
  },
  toque(sx, sy) {
    const x = this.cx + (sx - this.w / 2) / this.z, y = this.cy + (sy - this.h / 2) / this.z, r = 18 / this.z; let s = null, bd = r; for (const q of this.foto().L) { const d = dist(q.x, q.y, x, y); if (d < bd) { bd = d; s = q; } }
    if (this.herr === 'ciclo') { if (!s) return UI.toast('Toca una estación'); if (!this.desde) { this.desde = s; this.sucio = true; Snd.sfx('tap'); return UI.toast('Ahora toca la estación de llegada'); } const a = this.desde; this.desde = null; this.herr = null; this.barra(); return this.trazar(a, s); }
    Snd.sfx('tap'); if (s && this.modo === 'red') return this.fichaEst(s); this.ficha(this.mirar(x, y));
  },
  panel(h, f) { const el = $('#prFicha'); el.innerHTML = '<button class="x" id="pfX" aria-label="Cerrar">✕</button>' + h; el.hidden = false; $('#pfX').onclick = () => { el.hidden = true; this.sel = null; this.sucio = true; }; if (f) f(); this.sucio = true; },
  ficha(q) {
    this.sel = q; const est = Math.round(q.nota / 20), A = this.porque(q), C = this.COSTO;
    this.panel(`<div class="t">${esc(q.barrio)}</div><div class="nota"><b>${q.nota}</b><span>${'★'.repeat(est)}${'☆'.repeat(5 - est)}<br>${this.modo === 'red' ? '+' + Math.round(q.gana) + ' viajes al día' : 'puntaje del sitio'}</span></div><p>${A.length ? esc(A[0][0].toUpperCase() + A[0].slice(1) + (A.length > 1 ? '; ' + A.slice(1).join('; ') : '') + '.') : 'Un sitio normal: ni sobra ni falta estación.'}</p><div class="row">${this.modo === 'red' ? `<button class="btn sm pri" id="pfA">Automática · ${this.mill(C.auto)}</button><button class="btn sm" id="pfM">Con anfitrión · ${this.mill(C.manual)}</button>` : '<button class="btn pri" id="pfP">Quiero una estación aquí</button>'}</div>`, () => {
      const cierra = () => { $('#prFicha').hidden = true; this.sel = null; }; if (this.modo === 'red') { $('#pfA').onclick = () => { cierra(); this.construir(q, 'auto'); }; $('#pfM').onclick = () => { cierra(); this.construir(q, 'manual'); }; } else $('#pfP').onclick = () => { cierra(); this.proponer(q); };
    });
  },
  fichaEst(s) {
    this.sel = s; const C = this.COSTO; this.panel(`<div class="t">${esc(s.name)}</div><p><b>${Math.round(s.viajes)}</b> viajes al día · ${s.doc} anclajes${s.e ? ' · ⚡' : ''}${s.lleno ? '<br>⚠️ Se queda corta: hay más gente que anclajes.' : ''}</p><div class="row"><button class="btn sm pri" data-pm="doc">+6 anclajes · ${this.mill(C.anclajes)}</button>${s.e ? '' : `<button class="btn sm" data-pm="e">⚡ Eléctricas · ${this.mill(C.elec)}</button>`}${s.rem ? '' : `<button class="btn sm" data-pm="rem">Techo y luz · ${this.mill(C.remodelar)}</button>`}${s.nueva ? '<button class="btn sm gh" id="pfQ">Cerrar estación</button>' : ''}</div>`, () => {
      $$('#prFicha [data-pm]').forEach(b => b.onclick = () => { if (this.mejora(s, b.dataset.pm)) { const n = this.foto().L.find(q => q.i === s.i); if (n) this.fichaEst(n); } });
      const q = $('#pfQ'); if (q) q.onclick = () => UI.confirm('¿Cerrar la estación ' + s.name + '? Recuperas una parte de lo invertido.', () => { const P = this.d(); P.est.splice(s.j, 1); P.caja += 40; P.animo = clamp(P.animo - 3, 0, 100); $('#prFicha').hidden = true; this.sel = null; this.tocar(); });
    });
  },
  barra() {
    const P = this.d(), F = this.foto(), red = this.modo === 'red', M = this.METAS[P.meta], ME = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    $('#prTop').innerHTML = red ? `<button class="x" id="prX" aria-label="Salir">✕</button><div class="st"><b>${this.mill(P.caja)}</b><small>${F.neto >= 0 ? '+' : '−'}${this.mill(Math.abs(F.neto))} al mes</small></div><div class="st"><b>${fmtInt(Math.round(F.viajes))}</b><small>viajes al día</small></div><div class="st"><b>${Math.round(F.cobertura * 100)} %</b><small>cobertura</small></div><div class="st"><b>${P.animo >= 75 ? '😀' : P.animo >= 45 ? '🙂' : '😟'} ${Math.round(P.animo)}</b><small>opinión</small></div><button class="ve" id="prV" aria-label="Velocidad">${['⏸', '▶', '▶▶▶'][this.vel === 3 ? 2 : this.vel]}<small>${ME[P.mes % 12]} · año ${1 + (P.mes / 12 | 0)}</small></button>${M ? `<div class="meta">🎯 ${esc(M[0])} <i style="--p:${clamp(Math.round(100 * M[1](P, F) / M[2]), 0, 100)}%"></i></div>` : ''}`
      : `<button class="x" id="prX" aria-label="Salir">✕</button><div class="st gr"><b>Propón tu estación</b><small>Toca la esquina donde la usarías</small></div>`;
    $('#prX').onclick = () => this.cerrar(); if (red) $('#prV').onclick = () => { this.vel = this.vel === 0 ? 1 : this.vel === 1 ? 3 : 0; Snd.sfx('tap'); this.barra(); };
    const CP = [['demanda', 'Demanda'], ['cobertura', 'Cobertura'], ['votos', 'Consulta'], ['', 'Limpio']]; $('#prCapas').innerHTML = CP.map(([k, n]) => `<button data-cp="${k}" class="${this.capa === k ? 'on' : ''}">${n}</button>`).join(''); $$('[data-cp]').forEach(b => b.onclick = () => { this.capa = b.dataset.cp; Snd.sfx('tap'); this.sucio = true; this.barra(); });
    const N = red ? [['ciclo', '🛣️', 'Ciclorruta'], ['eq', '🚚', 'Equipo'], ['metas', '🎯', 'Metas'], ['prop', '🗳️', 'Proponer'], ['res', '📊', 'Consulta']] : [['mis', '🗳️', 'Mis propuestas'], ['res', '📊', 'La consulta'], ['red', '🏗️', 'Planear la red']];
    $('#prNav').innerHTML = N.map(([k, i, n]) => `<button data-pn="${k}" class="${this.herr === k ? 'on' : ''}"><b>${i}</b>${n}</button>`).join('');
    $$('[data-pn]').forEach(b => b.onclick = () => { const k = b.dataset.pn; Snd.sfx('tap'); if (k === 'ciclo') { this.herr = this.herr === 'ciclo' ? null : 'ciclo'; this.desde = null; this.barra(); if (this.herr) UI.toast('Toca la estación de salida'); } else if (k === 'eq') this.equipo(); else if (k === 'metas') this.metas(); else if (k === 'prop' || k === 'red') { this.modo = k === 'prop' ? 'propon' : 'red'; this.capa = k === 'prop' ? 'cobertura' : 'demanda'; this.herr = null; $('#prFicha').hidden = true; this.sel = null; this.sucio = true; this.barra(); } else if (k === 'res') { this.resultados(); this.barra(); } else this.enviar(); });
  },
  equipo() {
    const P = this.d(), F = this.foto(), C = this.COSTO, fila = (t, n, v, k, c) => `<div class="paper" style="margin:8px 0"><div class="t">${t}: ${n}</div><p style="margin:4px 0 8px">${v}</p><div class="row"><button class="btn sm pri" data-eq="${k}" data-d="1">+1 · ${this.mill(c)}</button><button class="btn sm" data-eq="${k}" data-d="-1" ${n <= 1 ? 'disabled' : ''}>−1</button></div></div>`;
    UI.modal(`<h2>🚚 Equipo</h2>${fila('Camiones de Balance', P.cam, Math.round(F.disp * 100) + ' % de las veces hay bici y anclaje donde se necesitan.', 'cam', C.camion)}${fila('Equipos del taller', P.eq, Math.round(F.buenas * 100) + ' % de las bicis están en buen estado.', 'eq', C.equipo)}<p class="m">La operación completa cuesta ${this.mill(F.op)} al mes. La asignación pública es de ${this.mill(F.asig)}.</p><div class="col"><button class="btn gh" id="eqX">Listo</button></div>`, () => { $('#eqX').onclick = () => UI.closeModal(); $$('[data-eq]').forEach(b => b.onclick = () => { const k = b.dataset.eq, d = +b.dataset.d; if (d > 0 && !this.paga(k === 'cam' ? C.camion : C.equipo)) return; P[k] = clamp(P[k] + d, 1, 60); this.tocar(); this.revisar(); this.equipo(); }); });
  },
  metas() {
    const P = this.d(), F = this.foto(), H = P.hist, mx = Math.max(1, ...H); UI.modal(`<h2>🎯 Metas de la red</h2><div class="col" style="gap:5px">${this.METAS.map((m, i) => `<div style="opacity:${i > P.meta ? .55 : 1}">${i < P.meta ? '✅' : i === P.meta ? '👉' : '▫️'} ${esc(m[0])}${i === P.meta ? ` · <b>${fmtInt(Math.floor(m[1](P, F)))} de ${fmtInt(m[2])}</b>` : ''}</div>`).join('')}</div>${H.length > 1 ? `<p class="pag" style="margin-top:12px">Viajes al día, mes a mes</p><svg viewBox="0 0 300 70" width="100%" role="img" aria-label="Viajes al día por mes"><polyline fill="none" stroke="#9bd341" stroke-width="3" points="${H.map((v, i) => (i / (H.length - 1) * 296 + 2).toFixed(1) + ',' + (66 - v / mx * 60).toFixed(1)).join(' ')}"/></svg>` : ''}<p class="m">Se dejan de emitir unas ${(F.co2 / 1000).toFixed(2).replace('.', ',')} toneladas de CO₂ al día.</p><div class="col"><button class="btn gh" id="mtX">Seguir</button><button class="btn gh" id="mtR">Empezar de cero</button></div>`, () => { $('#mtX').onclick = () => UI.closeModal(); $('#mtR').onclick = () => UI.confirm('¿Empezar la red de cero? Se borran tus estaciones y ciclorrutas de esta partida.', () => { Save.data.planRed = {}; this.tocar(); }); });
  },
  tick(dt) {
    const quieto = !$('#modal').hidden || !$('#prFicha').hidden || document.hidden; if (this.modo === 'red' && !quieto && this.vel) { this.mt += dt * this.vel; if (this.mt >= this.MES) { this.mt = 0; this.finDeMes(); } }
    this.t += dt; for (const b of this.bicis) { b.s += b.v * dt * (this.vel || .3); if (b.s > b.l.len) b.s = 0; } if (this.pulso && (this.pulso.t -= dt * .8) <= 0) this.pulso = null; this._d = (this._d || 0) + dt; if (this.sucio || this._d > .05) { this._d = 0; this.sucio = false; this.dibuja(); }
  },
  dibuja() {
    const cv = $('#prCv'), c = cv.getContext('2d'), M = JE.map, z = this.z, w = this.w, h = this.h, X = x => (x - this.cx) * z + w / 2, Y = y => (y - this.cy) * z + h / 2, g = this.armar(), F = this.foto(), x0 = this.cx - w / 2 / z, y0 = this.cy - h / 2 / z, x1 = this.cx + w / 2 / z, y1 = this.cy + h / 2 / z, INK = '#0a2342';
    c.setTransform(this.r, 0, 0, this.r, 0, 0); c.fillStyle = '#12305a'; c.fillRect(0, 0, w, h); const mk = M.miniK * TS; c.imageSmoothingEnabled = true; c.globalAlpha = .5; c.drawImage(M.mini, X(0), Y(0), M.mini.width * mk * z, M.mini.height * mk * z); c.globalAlpha = 1;
    const linea = (pts, an, col) => { c.strokeStyle = col; c.lineWidth = an; c.lineJoin = c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < pts.length; i++) i ? c.lineTo(X(pts[i].x), Y(pts[i].y)) : c.moveTo(X(pts[i].x), Y(pts[i].y)); c.stroke(); };
    linea(M.river.pts, Math.max(3, 30 * z) + 2.5, INK); linea(M.river.pts, Math.max(3, 30 * z), '#4aa3dd');
    if (z > .018) { if (!this._ln) { const v = new Set(); this._ln = M.lanes.filter(l => { if (v.has(l.pts)) return false; v.add(l.pts); return true; }).map(l => { let a = 1e9, b = 1e9, e = -1e9, f = -1e9; for (const p of l.pts) { a = Math.min(a, p.x); b = Math.min(b, p.y); e = Math.max(e, p.x); f = Math.max(f, p.y); } return { l, a, b, e, f }; }); } for (const q of this._ln) if (q.e > x0 && q.a < x1 && q.f > y0 && q.b < y1) linea(q.l.pts, Math.max(1, (q.l.cls === 't' ? 16 : 9) * z), q.l.cls === 't' ? '#f4efd8cc' : '#f4efd866'); }
    /* la demanda sin atender, en trama de puntos: mientras más grande el punto, más gente sin estación cerca */
    if (this.capa === 'demanda' || this.capa === 'cobertura') {
      if (!this._sin) { const cer = this.cubos(F.L), S = this.C * TS; this._sin = new Float32Array(g.pot.length); this._cub = new Uint8Array(g.pot.length); for (let k = 0; k < g.pot.length; k++) if (g.pot[k]) { const x = (k % g.W + .5) * S, y = ((k / g.W | 0) + .5) * S; let d = 1e9; for (const s of cer(x, y)) d = Math.min(d, Math.hypot(s.x - x, s.y - y) * M_PER_PX); this._sin[k] = g.pot[k] * clamp((d - 180) / 420, 0, 1); this._cub[k] = d <= 400 ? 2 : d <= 800 ? 1 : 0; } }
      const S = this.C * TS, i0 = Math.max(0, Math.floor(x0 / S)), i1 = Math.min(g.W - 1, Math.floor(x1 / S)), j0 = Math.max(0, Math.floor(y0 / S)), j1 = Math.min(g.H - 1, Math.floor(y1 / S)), R = S * z * .5, dem = this.capa === 'demanda'; c.globalAlpha = dem ? .82 : .5;
      for (const f of dem ? ['#ffc93c', '#ff6b5a'] : ['#ff6b5a', '#ffc93c', '#9bd341']) { c.fillStyle = f; c.beginPath(); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const k = j * g.W + i, p = g.pot[k]; if (!p) continue; let r; if (dem) { const v = this._sin[k]; if (v < .12 || (v > 1) !== (f === '#ff6b5a')) continue; r = R * clamp(Math.sqrt(v) * .72, .16, .98); } else { if (this._cub[k] !== ['#ff6b5a', '#ffc93c', '#9bd341'].indexOf(f) || p < .2) continue; r = R * .62; } const x = X((i + .5) * S), y = Y((j + .5) * S); c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } c.fill(); } c.globalAlpha = 1;
    }
    for (const L of [M.lineA, M.lineB]) { linea(L.pts, Math.max(3, 14 * z) + 3, INK); linea(L.pts, Math.max(3, 14 * z), L === M.lineA ? '#1C5C9C' : '#E38835'); for (const s of L.st) { const p = M.at(L, s.s); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.arc(X(p.x), Y(p.y), 3, 0, TAU); c.fill(); c.stroke(); } }
    for (const k of this.d().cr) { const pts = []; for (let i = 0; i + 1 < k.p.length; i += 2) pts.push({ x: k.p[i], y: k.p[i + 1] }); linea(pts, 7, INK); linea(pts, 4, '#9bd341'); }
    if (this.capa === 'votos') { const A = this.puntos(), r = Math.max(5, 300 / M_PER_PX * z); c.fillStyle = '#ff2fb3'; c.globalAlpha = clamp(14 / Math.sqrt(A.length + 1) * .1, .05, .5); for (const p of A) { if (p.x < x0 || p.x > x1 || p.y < y0 || p.y > y1) continue; c.beginPath(); c.arc(X(p.x), Y(p.y), r, 0, TAU); c.fill(); } c.globalAlpha = 1; if (A.length) this.sectores().slice(0, 15).forEach((s, i) => { const x = X(s.q.x), y = Y(s.q.y); c.fillStyle = '#ffc93c'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 12, 0, TAU); c.fill(); c.stroke(); this.txt(c, String(i + 1), x, y + 5, 13, INK); }); }
    if (z > .02) { c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 1.5; for (const b of this.bicis) { const p = M.at(b.l, b.s), x = X(p.x), y = Y(p.y); if (x < 0 || y < 0 || x > w || y > h) continue; c.beginPath(); c.arc(x, y, 2.6, 0, TAU); c.fill(); c.stroke(); } }
    const lab = []; for (const s of F.L) { const x = X(s.x), y = Y(s.y); if (x < -20 || y < -20 || x > w + 20 || y > h + 20) continue; const r = clamp(3 + Math.sqrt(s.viajes) * .62 * clamp(z * 14, .45, 1.5), 3.5, 17); c.fillStyle = INK; c.beginPath(); c.arc(x + 1.5, y + 2, r + 1.5, 0, TAU); c.fill(); c.fillStyle = s.lleno ? '#ff6b5a' : s.nueva ? '#ffc93c' : '#9bd341'; c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); if (s.rem) { c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r - 2.5, 0, TAU); c.stroke(); } if (s.e && r > 6) this.txt(c, '⚡', x, y + 4, 10, INK); if (z > .06) lab.push([s.name, x, y + r + 14]); }
    const puestos = []; for (const [t, x, y] of lab) { const an = t.length * 6.4; if (puestos.some(p => Math.abs(p[0] - x) < (p[2] + an) / 2 && Math.abs(p[1] - y) < 15)) continue; puestos.push([x, y, an]); this.txt(c, t, x, y, 12, '#fff', 1); }
    for (const p of this.modo === 'propon' ? this.mias().L : []) { const q = geoP(p.la, p.lo), x = X(q.x), y = Y(q.y); c.fillStyle = '#ff2fb3'; c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y - 16, 10, Math.PI * .85, Math.PI * .15); c.lineTo(x, y); c.closePath(); c.fill(); c.stroke(); this.txt(c, '🚲', x, y - 12, 10, '#fff'); }
    for (const s of [this.sel, this.desde]) if (s) { c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(X(s.x), Y(s.y), 20 + Math.sin(this.t * 5) * 3, 0, TAU); c.stroke(); } if (this.pulso) { c.strokeStyle = '#ffc93c'; c.globalAlpha = this.pulso.t; c.lineWidth = 6; c.beginPath(); c.arc(X(this.pulso.x), Y(this.pulso.y), (1 - this.pulso.t) * 120, 0, TAU); c.stroke(); c.globalAlpha = 1; }
  },
  txt(c, t, x, y, s, col, borde) { if (typeof Idioma !== 'undefined') t = Idioma.t(t); c.font = '700 ' + s + 'px "Cuerpo",system-ui,sans-serif'; c.textAlign = 'center'; if (borde) { c.strokeStyle = '#0a2342'; c.lineWidth = 4; c.lineJoin = 'round'; c.strokeText(t, x, y); } c.fillStyle = col; c.fillText(t, x, y); }
});

(function () {
  Save.registrar('planRed', 'objeto', '99zz4-planeacion.js'); Save.registrar('propuestas', 'objeto', '99zz4-planeacion.js'); Save.registrar('consulta', 'objeto', '99zz4-planeacion.js');
  LOGROS.push(
    { id: 'miesquina', name: 'Mi esquina cuenta', desc: 'Propón una estación para tu barrio', icon: 'pin', test: S => !!(S.flags && S.flags.propuso) },
    { id: 'planeadora', name: 'Red con futuro', desc: 'Cumple 8 metas en Planea la red', icon: 'monitoreo', test: S => !!(S.planRed && (S.planRed.meta | 0) >= 8) }
  );
  /* en el modo libre: parado lejos de toda estación, «Pedir estación» propone esa esquina */
  if (typeof HUD21 !== 'undefined' && !HUD21.CTX.includes('pedir')) HUD21.CTX.push('pedir');
  const _act = ModeUsuarioR.prototype.actions;
  ModeUsuarioR.prototype.actions = function () {
    const a = _act.apply(this, arguments); if (!this.free || this.sub || this.sitting || this.net) return a; const P = this.ride.p; if (P.v > 4) return a;
    if (!this._pdT || this.t - this._pdT > 1) { this._pdT = this.t || .01; let d = 1e9; for (const s of JE.map.stations) d = Math.min(d, dist(s.x, s.y, P.x, P.y)); this._pd = d * M_PER_PX > 350; }
    if (this._pd) a.push({ id: 'pedir', icon: 'pin', label: 'Pedir estación', fn: () => { Game.paused = true; PlanRed.proponer(PlanRed.mirar(P.x, P.y)); } }); return a;
  };
})();
