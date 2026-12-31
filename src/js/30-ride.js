/* =====================================================================
   SIMULACIÓN DE ESTACIONES + MOTOR DE RECORRIDO (vista cenital)
   ===================================================================== */
const gauss = (x, m, s) => Math.exp(-((x - m) * (x - m)) / (2 * s * s));

class StationSim {
  constructor(rng, o = {}) {
    this.rng = rng; this.demand = o.demand != null ? o.demand : 1; this.extra = o.extra || null;
    this.st = JE.map.stations.map(s => ({ ...s, bikes: Math.round(s.cap * (o.fill != null ? o.fill : rng.range(.35, .7))), broken: false, open: true, emptyT: 0, fullT: 0, noBike: 0, noDock: 0 }));
    this.trips = []; this.depot = o.depot != null ? o.depot : 40; this.trucks = []; this.held = 0; this.shop = 0; this.elapsed = 0; this.trips_done = 0;
    const n = this.st.length; this.D = new Float32Array(n * n);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) this.D[i * n + j] = Math.hypot(this.st[i].x - this.st[j].x, this.st[i].y - this.st[j].y) / TS;
    this.total = this.count();
  }
  count() { let c = this.depot + this.held + this.shop + this.trips.length; for (const s of this.st) c += s.bikes; for (const t of this.trucks) c += t.load; return c; }
  out(k, m) { const a = gauss(m, 450, 60), e = gauss(m, 1080, 70); return k === 'res' ? .25 + 1.6 * a + .5 * e : k === 'work' ? .25 + .4 * a + 1.6 * e : k === 'uni' ? .3 + .6 * a + 1.0 * e + .5 * gauss(m, 780, 90) : .5 + .7 * a + .7 * e; }
  att(k, m) { const a = gauss(m, 450, 60), e = gauss(m, 1080, 70); return k === 'res' ? .3 + .3 * a + 1.5 * e : k === 'work' ? .3 + 1.6 * a + .3 * e : k === 'uni' ? .3 + 1.4 * a + .5 * e : .7; }
  choose(s, m) {
    const n = this.st.length; let tot = 0; const w = this._w || (this._w = new Float32Array(n));
    for (let j = 0; j < n; j++) { const d = this.D[s.i * n + j], t = this.st[j]; let x = 0; if (j !== s.i && t.open && !t.broken && d > 12) x = this.att(t.kind, m) * (d < 110 ? 1 : .25) * (this.extra && this.extra.id === t.id ? this.extra.mult : 1); w[j] = x; tot += x; }
    let r = this.rng.f() * tot; for (let j = 0; j < n; j++) { r -= w[j]; if (r <= 0) return this.st[j]; }
    return this.st[(s.i + 1) % n];
  }
  near(s, need) { const n = this.st.length; let best = null, bd = 1e9; for (let j = 0; j < n; j++) { const t = this.st[j]; if (j === s.i || !t.open || t.broken) continue; if (need === 'dock' && t.bikes >= t.cap) continue; const d = this.D[s.i * n + j]; if (d < bd) { bd = d; best = t; } } return best; }
  step(dm, m) {
    this.elapsed += dm; const open = m >= 330 && m <= 1320;
    for (const s of this.st) {
      if (s.bikes <= 0) s.emptyT += dm; else if (s.bikes >= s.cap) s.fullT += dm;
      if (!open || !s.open || s.broken) continue;
      const lam = .045 * this.demand * this.out(s.kind, m) * dm * (this.extra && this.extra.id === s.id ? this.extra.mult : 1);
      let k = Math.floor(lam) + (this.rng.f() < lam % 1 ? 1 : 0);
      while (k-- > 0) {
        if (s.bikes > 0) { s.bikes--; const d = this.choose(s, m); this.trips.push({ o: s.i, d: d.i, t: m + Math.max(4, this.D[s.i * this.st.length + d.i] * .09) }); }
        else s.noBike++;
      }
    }
    for (let i = this.trips.length - 1; i >= 0; i--) {
      const tr = this.trips[i]; if (tr.t > m) continue;
      const d = this.st[tr.d];
      if (d.open && !d.broken && d.bikes < d.cap) { d.bikes++; this.trips.splice(i, 1); this.trips_done++; }
      else { d.noDock++; const alt = this.near(d, 'dock'); if (alt) { tr.d = alt.i; tr.t = m + 3; } else tr.t = m + 5; }
    }
  }
  service() { const T = Math.max(1, this.elapsed) * this.st.length; let bad = 0; for (const s of this.st) bad += s.emptyT + s.fullT; return clamp(1 - bad / T, 0, 1); }
  ratioCol(s) { const r = s.bikes / s.cap; return s.broken ? '#ff6b5a' : r <= 0 ? '#ff6b5a' : r < .2 ? '#ffc93c' : r >= 1 ? '#56c7ff' : PAL.vd; }
}

class Ride {
  constructor(mode, o) {
    this.mode = mode; this.map = JE.map; this.sim = o.sim || null; this.rng = mode.rng;
    const s = o.start; this.p = { x: s.x, y: s.y, a: o.ang != null ? o.ang : -Math.PI / 2, v: 0, w: 0, veh: o.veh || 'bike', stun: 0, load: o.load || 0, cap: o.cap || 20, lvl: 0 };
    this.cam = { x: s.x, y: s.y }; this.cars = []; this.markers = []; this.target = null; this.fx = []; this.leaves = []; this.drops = [];
    this.traffic = o.traffic != null ? o.traffic : 1; this.zone = o.zone || null;
    this.stats = { dist: 0, ciclo: 0, crashes: 0, bells: 0, reds: 0 }; this.cicT = 0; this.offC = 0; this.cicLv = 0; this.lastLight = -1; this.stamp = null; this.opps = []; this.shake = 0; this.gps = []; this.gpsT = 0; this.big = false; this.spawnT = 0; this.honkT = 0;
    const LA = this.map.lineA, LB = this.map.lineB;
    this.trains = [0, .25, .5, .75].map((f, i) => ({ L: LA, s: f * LA.len, dir: i % 2 ? 1 : -1, wait: 0 })).concat([{ L: LB, s: 0, dir: 1, wait: 0 }, { L: LB, s: LB.len, dir: -1, wait: 0 }]);
    if (this.blocked(this.p.x, this.p.y, this.stats_().r)) { const n = this.map.nearestOpen(Math.floor(this.p.x / TS), Math.floor(this.p.y / TS), this.p.veh === 'truck'); this.p.x = n.x * TS + TS / 2; this.p.y = n.y * TS + TS / 2; }
    this.initLife();
    this.mmRect = null; this.sl = 0; this.over = 0; this.cxf = s.x; this.cyf = s.y; this.joyDraw = null; this.ox = 0; this.oy = 0;
  }
  /* conducción con peso (v1.7): velocidad punta VEL (el reloj de los oficios corre MS/VEL más lento, así cada viaje cuesta los mismos minutos de juego),
     arranque gradual (acc), frenada (brk) y rodada libre al soltar (coast), en px/s²; giro limitado por la velocidad: w0 rad/s parado y w1 a toda marcha, con inercia tw s */
  stats_() { return vehStats(this.p.veh, VEL * velMul(this.mode)); }   // las cifras de cada vehículo están en 25-vehiculos.js
  solidAt(x, y) { const v = this.map.get(Math.floor(x / TS), Math.floor(y / TS)), D = vehDef(this.p.veh); return D.solido ? D.solido(v) : SOLID[v] === 1; }
  blocked(x, y, r) { return this.solidAt(x - r, y - r) || this.solidAt(x + r, y - r) || this.solidAt(x - r, y + r) || this.solidAt(x + r, y + r); }
  tileAt() { return this.map.get(Math.floor(this.p.x / TS), Math.floor(this.p.y / TS)); }
  setVeh(v) {
    this.p.veh = v; if (this.blocked(this.p.x, this.p.y, this.stats_().r)) { const n = this.map.nearestOpen(Math.floor(this.p.x / TS), Math.floor(this.p.y / TS), vehVia(v)); this.p.x = n.x * TS + TS / 2; this.p.y = n.y * TS + TS / 2; }
  }
  /* radios fijos (≤ 30 px, del diseño de 8 px) se escalan; los calculados con el tamaño del lugar ya vienen en la escala */
  marker(m) { m.inside = false; m.r = (m.r || 14) <= 30 ? (m.r || 14) * WK : m.r; this.markers.push(m); return m; }
  removeMarker(m) { const i = this.markers.indexOf(m); if (i >= 0) this.markers.splice(i, 1); if (this.target === m) this.target = null; }
  bell() {
    if (this.belT > 0) return; this.belT = .6; this.stats.bells++; Snd.sfx('bell'); Snd.note(5 + (this.stats.bells % 3) * 2, { type: 'sine', v: .05 }); this.bellPeds(); for (const c of this.cars) if (dist(c.x, c.y, this.p.x, this.p.y) < 50) c.yield = 1.2;
    // Easter eggs: tres timbrazos seguidos bajo una estación del Metro o en Moravia
    const now = this.mode.t; this.bellLog = (this.bellLog || []).filter(t => now - t < 3); this.bellLog.push(now);
    if (this.bellLog.length >= 3 && this.mode.easter) {
      const P = this.p, nearMetro = this.map.metroA.concat(this.map.metroB).some(s => dist(s.px, s.py, P.x, P.y) < 28), mv = LM.moravia;
      if (nearMetro) { this.bellLog = []; this.mode.easter('metro'); }
      else if (mv && dist((mv.x + mv.w / 2) * TS, (mv.y + mv.h / 2) * TS, P.x, P.y) < 70) { this.bellLog = []; this.mode.easter('laberinto'); }
    }
  }
  float(txt, col) { this.fx.push({ k: 't', x: this.p.x, y: this.p.y - 10, t: 1.1, txt, col: col || '#fff' }); }
  burst(x, y, col, n = 10) { for (let i = 0; i < n; i++) { const a = this.rng.f() * TAU, s = 20 + this.rng.f() * 40; this.fx.push({ k: 'p', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: .5 + this.rng.f() * .3, col }); } }

  update(dt, dir) {
    const P = this.p, S = this.stats_(), M = this.mode, rain = M.mods.rain;
    this.belT = Math.max(0, (this.belT || 0) - dt); this.inv = Math.max(0, (this.inv || 0) - dt);
    if (P.stun > 0) { P.stun -= dt; dir = { x: 0, y: 0, m: 0 }; }
    const VD = vehDef(P.veh); let mult = VD.suelo(this.tileAt());
    mult *= (M.has('llantas') && P.veh === 'bike' ? 1.12 : 1) * (M.has('camion') && P.veh === 'truck' ? 1.15 : 1) * (rain ? .93 : 1) * (M.mods.ciclovia && P.veh === 'bike' ? 1.06 : 1);
    // relieve real: en subida se pedalea más lento y en bajada se va más rápido (el camión lo siente menos; la bici eléctrica no sufre en subida)
    const sl = this.sl = this.map.slope(P.x, P.y, P.a), eb = P.veh === 'bike' && !!(M.ebike || this.ebike);
    if (M.speedMul) mult *= M.speedMul(this);
    const FX = Save.data && Save.data.settings, yo = typeof Manejo === 'undefined' || Manejo.humano(this);   // 3.1 · ⚙️ Flexibilidad: velocidad y giro de quien juega (el bot y las pruebas no cambian)
    if (FX && yo) mult *= FX.velo || 1;
    mult *= (eb || VD.asist) && sl > 0 ? 1 : clamp(1 - VD.loma[0] * sl, VD.loma[1], VD.loma[2]);
    const kw = 1 - Math.exp(-dt / S.tw);
    if (dir.m > 0) {
      // giro con peso: la velocidad de giro deseada sigue al joystick, limitada por la velocidad (a toda marcha se abre la curva) y con inercia
      const ta = Math.atan2(dir.y, dir.x), da = angDiff(P.a, ta), wm = (S.w1 + (S.w0 - S.w1) * clamp(1 - P.v / S.max, 0, 1)) * (rain ? .85 : 1) * (FX && yo ? FX.giro || 1 : 1);
      P.w += (clamp(da * 6.5 - P.w * .25, -wm, wm) - P.w) * kw;   // v2.1: con amortiguación (Motor City 4.5): a toda marcha no zigzaguea
      // arranque gradual hasta la velocidad pedida; si el joystick apunta lejos del rumbo, se frena para girar
      const tv = S.max * mult * dir.m * (.3 + .7 * Math.max(0, Math.cos(da)));
      if (tv > P.v) P.v = Math.min(tv, P.v + Math.min(S.acc, (tv - P.v) * 2) * dt);
      else P.v = Math.max(tv, P.v - Math.min(S.brk * (rain ? .7 : 1), (P.v - tv) * 3.5 + 6) * dt);
    } else { P.w *= 1 - kw; P.v = Math.max(0, P.v - (S.coast * (rain ? .6 : 1) + P.v * .35) * dt); }   // al soltar: rueda y se detiene sola
    P.a += P.w * dt;
    const st = P.v * dt;
    this.mover(Math.cos(P.a) * st, Math.sin(P.a) * st, S, dt);   // v2.1 · choque que desliza (Motor City 4.5): ver mover()
    P.x = clamp(P.x, 4, MW * TS - 4); P.y = clamp(P.y, 4, MH * TS - 4);
    // bajada fuerte a toda velocidad: hay que soltar un poco o la bici se desboca
    if (P.veh === 'bike' && sl < -.07 && P.v > S.max * 1.12 && P.stun <= 0) {
      this.over += dt; if (this.over > 1.2 && !this.overTold) { this.overTold = 1; this.float('¡Frena en la bajada!', PAL.amb); JE.ui && JE.ui.toast('⛰️ En las bajadas fuertes suelta un poco el dedo para frenar.'); }
      if (this.over > 3.2) { this.over = 0; P.stun = .5; P.v *= .3; this.stats.wobbles = (this.stats.wobbles || 0) + 1; this.float('¡Uy, casi!', PAL.cor); Snd.sfx('bad'); vib(40); }
    } else this.over = Math.max(0, this.over - dt * 1.5);
    this.stats.dist += st; const onC = this.tileAt() === TT.CICLO; if (onC) this.stats.ciclo += st;
    const ti = Math.floor(P.y / TS) * MW + Math.floor(P.x / TS), li = this.map.lightIdx(ti);
    if (li >= 0 && li !== this.lastLight && P.v > 6 * WK && this.mode.t > 2 && P.veh !== 'walk') {
      const ew = Math.abs(Math.cos(P.a)) > Math.abs(Math.sin(P.a)), LT = this.map.lights[li], s = this.map.lightState(LT, this.mode.t)[ew ? 0 : 1] === 'r' && this.map.lightState(LT, this.mode.t - .7)[ew ? 0 : 1] === 'r' ? 'r' : 'ok';
      if (s === 'r') { this.stats.reds++; this.float('¡En rojo!', PAL.cor); Snd.sfx('bad'); vib(40); if (this.mode.onRed) this.mode.onRed(); if (!this.redTold) { this.redTold = 1; JE.ui && JE.ui.toast('🚦 En rojo se espera: ¡respeta el semáforo!'); } }
    }
    this.lastLight = li;
    if (P.veh === 'bike') {
      if (onC && P.v > 20 * WK) { this.cicT += dt; this.offC = 0; } else if ((this.offC += dt) > .7) this.cicT = 0;
      const lv = this.cicT >= 15 ? 3 : this.cicT >= 8 ? 2 : this.cicT >= 4 ? 1 : 0;
      if (lv === 3 && !JE.headless) Save.data.flags.cic4 = 1;
      if (lv > this.cicLv) { this.float('¡Racha ciclorruta x' + (lv + 1) + '!', PAL.vd1); Snd.sfx('coin'); if (this.mode.onStreak) this.mode.onStreak(lv); }
      this.cicLv = lv;
      if (lv && P.v > 35 * WK && !JE.headless && this.rng.f() < .5) this.fx.push({ k: 'p', x: P.x - Math.cos(P.a) * 6 + (this.rng.f() - .5) * 4, y: P.y - Math.sin(P.a) * 6 + (this.rng.f() - .5) * 4, vx: -Math.cos(P.a) * 30, vy: -Math.sin(P.a) * 30, t: .3, col: lv > 1 ? '#ffffff' : PAL.vd1 });
    }
    this.updCars(dt); this.updTrains(dt); this.updLife(dt);
    // marcadores
    for (const m of this.markers.slice()) {
      const r = m.r + (P.veh === 'truck' ? 44 : 0), d = dist(P.x, P.y, m.x, m.y);
      if (d < r && !m.inside) { m.inside = true; if (m.enter) m.enter(m); }
      else if (d > r + 6 && m.inside) { m.inside = false; if (m.leave) m.leave(m); }
    }
    // hojas
    for (const l of this.leaves) if (!l.got && Math.abs(l.x - P.x) < 9 && Math.abs(l.y - P.y) < 9) { l.got = true; Snd.sfx('leaf'); this.leafK = this.mode.t - (this.leafT || -9) < 4 ? (this.leafK || 0) + 1 : 0; this.leafT = this.mode.t; Snd.note(this.leafK); this.float('+5', PAL.vd1); if (M.onLeaf) M.onLeaf(l); }
    // efectos
    if (this.stamp && !this.stamp.fan) { this.stamp.fan = 1; Snd.fanfare(); }
    if (this.stamp && (this.stamp.t -= dt) <= 0) this.stamp = null;
    for (const f of this.fx) { f.t -= dt; if (f.k === 'p') { f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= .9; f.vy *= .9; } else f.y -= 14 * dt; }
    this.fx = this.fx.filter(f => f.t > 0);
    if (rain && !JE.headless) { while (this.drops.length < 70) this.drops.push({ x: this.rng.f() * 400, y: this.rng.f() * 400, s: 160 + this.rng.f() * 80 }); for (const d of this.drops) { d.y += d.s * dt; d.x -= d.s * .2 * dt; if (d.y > 400) { d.y -= 400; d.x = this.rng.f() * 400; } if (d.x < 0) d.x += 400; } }
    // cámara centrada: poca anticipación (a lo sumo 1/6 de la vista) y suave
    this.camara(dt); this.shake = Math.max(0, this.shake - dt);
    // GPS
    this.gpsT -= dt; if (this.gpsT <= 0) { this.gpsT = .35; this.calcGps(); }
  }
  /* v2.1 · CHOQUE QUE DESLIZA (portado de Motor City 4.5, js/32-fisica.js `_mover`, a las casillas de 16 px de este mapa).
     Antes la bici se trababa contra los ejes del mapa: si el paso estaba bloqueado probaba ángulos fijos y luego solo X o solo Y.
     Ahora la normal de la pared se estima tanteando 8 puntos alrededor del punto bloqueado; la bici DESLIZA a lo largo de la pared,
     pierde velocidad según el ángulo del golpe (impacto²: rasante casi nada, de frente casi toda) y el rumbo se alinea con la pared.
     Deja en this.golpe el último contacto { imp, nx, ny, x, y, v, t } para los efectos y el sonido (98p-manejo.js). */
  mover(dx, dy, S, dt) {
    const P = this.p, L = Math.hypot(dx, dy); if (L < 1e-6) return 0;
    const px = P.x + dx, py = P.y + dy; if (!this.blocked(px, py, S.r)) { P.x = px; P.y = py; return 0; }
    const rr = S.r + 1.2, ux = dx / L, uy = dy / L; let bx = 0, by = 0;
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, cx = Math.cos(a), cy = Math.sin(a); if (this.blocked(px + cx * rr, py + cy * rr, .6)) { bx += cx; by += cy; } }
    const bl = Math.hypot(bx, by), nx = bl > .01 ? -bx / bl : -ux, ny = bl > .01 ? -by / bl : -uy, dot = ux * nx + uy * ny, imp = clamp(-dot, 0, 1);
    let tx = ux - dot * nx, ty = uy - dot * ny; const tl = Math.hypot(tx, ty); let movio = false, alinea = false;
    if (tl > .05) { tx /= tl; ty /= tl; const s = L * tl; if (!this.blocked(P.x + tx * s, P.y + ty * s, S.r)) { P.x += tx * s; P.y += ty * s; movio = alinea = true; } }
    if (!movio) for (const da of [.35, -.35, .7, -.7]) {   // esquinas: un ángulo cercano libre (lo de antes, como respaldo)
      const ax = P.x + Math.cos(P.a + da) * L, ay = P.y + Math.sin(P.a + da) * L; if (!this.blocked(ax, ay, S.r)) { P.x = ax; P.y = ay; tx = Math.cos(P.a + da); ty = Math.sin(P.a + da); movio = alinea = true; break; }
    }
    if (!movio) { if (Math.abs(dx) > L * .25 && !this.blocked(px, P.y, S.r)) { P.x = px; movio = true; } else if (Math.abs(dy) > L * .25 && !this.blocked(P.x, py, S.r)) { P.y = py; movio = true; } }   // por un eje, solo si de verdad avanza
    /* el golpe (primer cuadro del contacto) quita según impacto²; mientras sigue pegada, solo un roce suave por segundo
       (todo público: rozar la pared no castiga, pero tampoco rinde más que tomar bien la curva) */
    const t = this.mode.t || 0, nuevo = !(this.golpe && t - this.golpe.t < .1);
    this.golpe = { imp, nx, ny, x: P.x - nx * (S.r + 1), y: P.y - ny * (S.r + 1), v: P.v, t, movio, nuevo };
    if (movio) { if (nuevo) P.v *= 1 - Math.min(.9, imp * imp * .6); P.v *= Math.exp(-dt * (.4 + 3 * imp * imp)); if (alinea) P.a += angDiff(P.a, Math.atan2(ty, tx)) * Math.min(1, dt * 7) * (1 - imp * .6); P.w *= .6; }
    else { P.v *= Math.exp(-40 * dt); P.w = 0; if (!this.blocked(P.x + nx * .3, P.y + ny * .3, S.r)) { P.x += nx * .3; P.y += ny * .3; } }
    return imp;
  }
  /* el próximo giro de la ruta GPS: {k: -1 izquierda, 1 derecha, 'llega' cerca del destino, m: metros}, o null si sigue derecho */
  giro() {
    const G = [{ x: this.p.x, y: this.p.y }].concat(this.gps), T = this.way || this.target; if (G.length < 4) return null;
    const dT = T ? dist(this.p.x, this.p.y, T.x, T.y) * M_PER_PX : 1e9; if (dT < 60) return { k: 'llega', m: Math.max(5, Math.round(dT / 5) * 5) };
    const a0 = Math.atan2(G[2].y - G[0].y, G[2].x - G[0].x); let acc = dist(G[0].x, G[0].y, G[1].x, G[1].y);
    for (let i = 2; i + 1 < G.length; i++) { const a = Math.atan2(G[i + 1].y - G[i - 1].y, G[i + 1].x - G[i - 1].x), da = angDiff(a0, a); acc += dist(G[i - 1].x, G[i - 1].y, G[i].x, G[i].y); const mm = acc * M_PER_PX; if (mm > 200) return null; if (Math.abs(da) > .7) return { k: da > 0 ? 1 : -1, m: Math.max(5, Math.round(mm / 5) * 5) }; }
    return null;
  }
  /* la cámara sigue al jugador casi centrada (anticipa a lo sumo 1/6 de la vista); en modo cámara libre se queda donde la dejaste */
  camara(dt) {
    const P = this.p, C = this.cam, L = this.libre; if (L && L.on) return;
    const la = P.veh === 'truck' ? .3 : .22, cap = Math.min(View.vw, View.vh) / 6, ax = Math.cos(P.a) * P.v * la, ay = Math.sin(P.a) * P.v * la, l = Math.hypot(ax, ay), q = l > cap ? cap / l : 1, k = 1 - Math.exp(-4.2 * dt);
    C.x += (P.x + ax * q - C.x) * k; C.y += (P.y + ay * q - C.y) * k;
  }
  calcGps() {
    this.gps = []; const T = this.way || this.target; if (!T) return;
    let c = { x: Math.floor(this.p.x / TS), y: Math.floor(this.p.y / TS) };
    const D = this.map.flow(Math.floor(T.x / TS), Math.floor(T.y / TS), vehVia(this.p.veh), c.x, c.y);
    if (this.map.fv(D, c.x, c.y) >= 1e9) { const n = this.map.nearestOpen(c.x, c.y, vehVia(this.p.veh)); c = n; }
    for (let i = 0; i < 90; i++) { const n = this.map.nextStep(D, c.x, c.y, i < 10 ? (this.p.lvl || 0) : 0); if (!n) break; c = n; if (i % 2 === 1) this.gps.push({ x: c.x * TS + TS / 2, y: c.y * TS + TS / 2 }); }
    this.flowD = D;
    /* al empezar, quieto en la calle, se mira hacia donde sale la ruta y no hacia atrás */
    if (!this._mira && this.gps.length > 4) { this._mira = 1; const g = this.gps[4]; if (this.stats.dist < 6 && this.p.v < 4 && Math.abs(angDiff(this.p.a, Math.atan2(g.y - this.p.y, g.x - this.p.x))) > Math.PI / 2) this.p.a += this.p.a > 0 ? -Math.PI : Math.PI; }
  }
  /* ---- tráfico: carros por las vías principales reales ---- */
  updCars(dt) {
    const P = this.p, R = 210 * WK, want = Math.round(20 * this.traffic * (this.mode.mods.pico ? 1.4 : 1)), M = this.map;
    this.spawnT -= dt;
    if (this.spawnT <= 0 && this.cars.length < want) {
      this.spawnT = .12; const near = M.lanesNear(this.cam.x, this.cam.y), L = near.length ? near[Math.floor(this.rng.f() * near.length)] : null;
      if (L && !(this.mode.mods.ciclovia && L.cv)) for (let k = 0; k < 4; k++) {
        const p = this.rng.f() * L.len, q = M.at(L, p, L.off);
        if (Math.abs(q.x - this.cam.x) > R || Math.abs(q.y - this.cam.y) > R || dist(q.x, q.y, P.x, P.y) < 70 * WK) continue;
        const c = { L, p, v: 0, spd: L.spd * this.rng.range(.8, 1.15), yield: 0, stop: 0, si: q.i }, r = this.rng.f();
        c.kind = L.spd > 30 && r < .1 ? 'bus' : r < .32 ? 'taxi' : 'car';
        c.col = c.kind === 'taxi' ? '#f5c400' : c.kind === 'bus' ? '#3f8f5a' : this.rng.pick(['#e9eef3', '#c43a26', '#2a5a92', '#1d1f24', '#9aa7b8', '#7a3b3b', '#3d6b3a', '#d98a3a']);
        this.carPos(c); this.cars.push(c); break;
      }
    }
    const pLvl = Math.sign(P.lvl || 0);
    for (const c of this.cars) {
      let v = c.spd * (this.mode.mods.rain ? .85 : 1); if (c.stop > 0) { c.stop -= dt; v = 0; } if (c.yield > 0) { c.yield -= dt; v *= .35; }
      const len = c.kind === 'bus' ? 30 : 14;
      for (const o of this.cars) { if (o === c || o.L !== c.L) continue; const ahead = (o.p - c.p) * c.L.dir; if (ahead > 0 && ahead < len + 4) v = Math.min(v, o.v * .9); }
      const LL = c.L.lights; if (LL.length) {
        const front = c.p + len / 2 * c.L.dir; let s = null;
        if (c.L.dir > 0) { for (const q of LL) if (q.p0 >= front - 1) { s = q; break; } } else { for (let k = LL.length - 1; k >= 0; k--) if (LL[k].p1 <= front + 1) { s = LL[k]; break; } }
        if (s) { const d = c.L.dir > 0 ? s.p0 - front : front - s.p1, st = M.lightState(s.g, this.mode.t)[s.ax]; if (d < 24 * WK && (st === 'r' || (st === 'a' && d > 6 * WK))) v = Math.min(v, Math.max(0, (d - 2) * 3)); }
      }
      const fx = Math.cos(c.ang), fy = Math.sin(c.ang), dx = P.x - c.x, dy = P.y - c.y, along = dx * fx + dy * fy, lat = Math.abs(-dx * fy + dy * fx);
      const pr = this.stats_().r, sameLvl = (c.nivel != null ? c.nivel : (c.arriba ? 1 : 0)) === pLvl;
      if (sameLvl && along > 0 && along < 28 + pr * 2 && lat < 5 + pr) { v = along < 16 + pr * 2 ? 0 : Math.min(v, 6 * WK); if (this.honkT <= 0 && P.v > 2 && dist(P.x, P.y, c.x, c.y) < 60 * WK) { this.honkT = 2.5; Snd.sfx('honk'); } }
      c.v = v; c.p += v * c.L.dir * dt; this.carPos(c);
      // choque con el jugador (solo si van en el mismo nivel vertical: suelo, puente o deprimido)
      if (c.ghost > 0) c.ghost -= dt; else if (sameLvl && Math.abs(along) < ({ bus: 13, camion: 11, moto: 3 }[c.kind] || 6) + pr && lat < (c.kind === 'moto' ? 1.5 : 3) + pr && P.stun <= 0 && !(this.inv > 0)) this.crash(c);
    }
    this.honkT -= dt;
    this.cars = this.cars.filter(c => c.p > -12 && c.p < c.L.len + 12 && dist(c.x, c.y, this.cam.x, this.cam.y) < R * 1.5);
  }
  carPos(c) { const q = this.map.at(c.L, c.p, c.L.off, c.si); c.si = q.i; c.x = q.x; c.y = q.y; c.ang = c.L.dir > 0 ? q.a : q.a + Math.PI; }
  crash(c) {
    const P = this.p;
    c.ghost = 2.5; this.inv = 1.4;
    if (this.mode.has('chaleco') && !this.vestUsed) { this.vestUsed = true; this.float('¡Chaleco!', PAL.amb); return; }
    const a = Math.atan2(P.y - c.y, P.x - c.x); let nx = P.x + Math.cos(a) * 9 * WK, ny = P.y + Math.sin(a) * 9 * WK;
    if (!this.blocked(nx, ny, this.stats_().r)) { P.x = nx; P.y = ny; }
    P.v = 0; P.stun = .6; c.stop = .5; this.stats.crashes++; this.shake = .35; Snd.sfx('bad'); vib(60);
    this.float('¡Cuidado!', PAL.cor); this.burst(P.x, P.y, '#ffffff', 6);
    if (this.mode.onCrash) this.mode.onCrash();
  }
  metroOn() { const M = this.mode; if (M.clock == null) return true; const m = ((M.clock | 0) % 1440 + 1440) % 1440, h = Cal.metro(M.fecha || Cal.now()); return m >= h.abre && m < h.cierra; }   // fuera de horario los trenes duermen
  updTrains(dt) {
    if (!this.metroOn()) return;
    for (const t of this.trains) {
      if (t.wait > 0) { t.wait -= dt; continue; }
      const prev = t.s, half = typeof SIS !== 'undefined' ? SIS.metro.n * (SIS.metro.carL + 1) * PXM / 2 : 0; t.s += 70 * WK * t.dir * dt;   // el tren (3 vagones de El Metro) para centrado en el andén
      for (const st of t.L.st) { const sp = st.s + t.dir * half; if ((prev - sp) * (t.s - sp) < 0) { t.wait = 1.4; t.s = sp; } }
      if (t.s > t.L.len) { t.s = Math.max(0, t.L.len - half * 2); t.dir = -1; t.wait = 2; } if (t.s < 0) { t.s = Math.min(t.L.len, half * 2); t.dir = 1; t.wait = 2; }   // al dar la vuelta, el frente pasa a la otra punta sin saltar
    }
  }

  /* ---- dibujo en el búfer pixelado: suelo y cosas quietas. La cámara es continua: el búfer se corre por fracciones de pixel ---- */
  render(V, min) {
    const b = V.b, P = this.p, sk = this.shake > 0; b.setTransform(V.q || 1, 0, 0, V.q || 1, 0, 0);
    // centro de la vista y origen del dibujo; con la cámara girada el suelo se dibuja en un cuadrado de lado G que la cubre en cualquier ángulo
    const G = V.giro ? V.gw : 0, hw = G ? G / 2 : V.vw / 2, hh = G ? G / 2 : V.vh / 2;
    const ccx = clamp(this.cam.x, V.vw / 2 - 40, MW * TS - V.vw / 2 + 40) + (sk ? (this.rng.f() - .5) * 4 : 0), ccy = clamp(this.cam.y, V.vh / 2 - 40, MH * TS - V.vh / 2 + 40) + (sk ? (this.rng.f() - .5) * 4 : 0);
    const cxf = ccx - hw, cyf = ccy - hh; this.ccx = ccx; this.ccy = ccy; this.piv = { x: V.vw / 2, y: V.vh / 2, G };
    const ox = Math.floor(cxf), oy = Math.floor(cyf); this.ox = ox; this.oy = oy; this.cxf = cxf; this.cyf = cyf; V.subX = cxf - ox; V.subY = cyf - oy; this.min = min;
    const S = CH * TS, BW = (G || V.vw) + 1, BH = (G || V.vh) + 1;
    b.fillStyle = '#2f6b3a'; b.fillRect(0, 0, BW, BH);
    let made = 0;
    for (let cy = Math.floor(oy / S); cy <= Math.floor((oy + BH) / S); cy++) for (let cx = Math.floor(ox / S); cx <= Math.floor((ox + BW) / S); cx++) {
      if (cx < 0 || cy < 0 || cx * CH >= MW || cy * CH >= MH) continue;
      if (!this.map.hasG(cx, cy)) { if (made && this.dibujado) { if (JE.chunks && JE.chunks.boceto) JE.chunks.boceto(this.map, b, cx, cy, cx * S - ox, cy * S - oy, S, S); else { b.fillStyle = '#cfc9bc'; b.fillRect(cx * S - ox, cy * S - oy, S, S); } made++; continue; } made++; }   // 3.10.1: lo que aún no se pide se ve en baja resolución, con los colores del suelo   // a lo sumo un trozo nuevo por cuadro (sin tirones); el resto llega en los cuadros siguientes
      b.drawImage(this.map.chunkG(cx, cy), cx * S - ox, cy * S - oy, S, S);
    }
    this.dibujado = true;
    if (!made) { // precalienta un bloque vecino en la dirección de avance
      const cx = Math.floor(P.x / S) + Math.round(Math.cos(P.a) * 1.4), cy = Math.floor(P.y / S) + Math.round(Math.sin(P.a) * 1.4);
      if (cx >= 0 && cy >= 0 && cx * CH < MW && cy * CH < MH && !this.map.hasG(cx, cy)) this.map.chunkG(cx, cy);
    }
    const inV = (x, y, m = 20) => x > ox - m && x < ox + BW + m && y > oy - m && y < oy + BH + m;
    // estaciones con sus bicis
    const t = performance.now() / 1000;
    for (const s of this.map.stations) {
      if (!inV(s.x, s.y, 30)) continue;
      const ss = this.sim ? this.sim.st[s.i] : null, bikes = ss ? ss.bikes : Math.round(s.cap * .55), x0 = s.v ? -2 * TS : s.tx * TS - ox, y0 = s.v ? -TS : s.ty * TS - oy;
      if (s.v) { b.save(); b.translate(s.x - ox, s.y - oy); b.rotate(Math.PI / 2); }   // estación de pie: el mismo dibujo, girado
      if (GFX() === '3d') { estacion3(b, s, x0, y0, bikes, t, ss, !stOk(s), s.e ? [(this.mode.clock | 0) < E_HASTA, s.e === 'solo' && (this.mode.clock | 0) >= E_CIERRE] : null); if (s.v) b.restore(); continue; }   // dibujo suave en la ciudad 3D
      const W = 4 * TS, H = 2 * TS;
      prect(b, x0 + 3, y0 + 14, W - 16, 3, PAL.vd2); prect(b, x0 + 3, y0 + 14, W - 16, 1, PAL.vd1);
      const per = Math.ceil(s.cap / 2), sp = Math.min(5, (W - 18) / per);
      for (let k = 0; k < s.cap; k++) { const row = k < per ? 0 : 1, bx = x0 + 4 + (k % per) * sp, by = y0 + (row ? 19 : 4); prect(b, Math.round(bx) + 1, row ? y0 + 17 : y0 + 12, 1, 2, '#59606c'); if (k < bikes) b.drawImage(Art.bikeTop(), Math.round(bx), by); else prect(b, Math.round(bx) + 1, by + 4, 1, 2, '#9aa7b8'); }
      if (s.type === 'm') { prect(b, x0 + W - 12, y0 + 5, 9, 14, '#1d2c44'); prect(b, x0 + W - 12, y0 + 4, 9, 2, '#e9eef3'); prect(b, x0 + W - 10, y0 + 9, 5, 3, '#9fb8cf'); prect(b, x0 + W - 12, y0 + 19, 9, 2, PAL.vd); }
      else { prect(b, x0 + W - 10, y0 + 6, 5, 13, '#2b2f38'); prect(b, x0 + W - 9, y0 + 8, 3, 3, (t * 2 | 0) % 2 ? PAL.vd : PAL.vd1); prect(b, x0 + W - 9, y0 + 13, 3, 1, '#9aa7b8'); }
      if (!stOk(s)) { b.fillStyle = '#0a234299'; b.fillRect(x0, y0, W, H); }
      if (s.e) { const on = (this.mode.clock | 0) < E_HASTA; prect(b, x0 + W - 14, y0 + 1, 3, 4, on ? '#ffd84a' : '#8a8a8a'); prect(b, x0 + W - 13, y0 + 3, 1, 3, on ? '#ffd84a' : '#8a8a8a'); if (s.e === 'solo' && (this.mode.clock | 0) >= E_CIERRE) { b.fillStyle = '#0a234299'; b.fillRect(x0, y0, W, 8); } }
      if (ss && ss.broken) { if ((t * 3 | 0) % 2) { pline(b, x0 + 12, y0 + 4, x0 + 30, y0 + 28, PAL.cor); pline(b, x0 + 30, y0 + 4, x0 + 12, y0 + 28, PAL.cor); } }
      if (ss && !ss.open) { b.fillStyle = '#0a234299'; b.fillRect(x0, y0, W, H); }
      if (s.v) b.restore();
    }
    if (this.mode.free && JE.placas) JE.placas.dibujar(b, ox, oy, inV);   // placas de lo poco conocido
    // ruta GPS
    const ph = (t * 4) | 0;
    const gc = (this.way || this.target || {}).col || PAL.amb;
    if (GFX() === '3d' && this.gps.length > 1) {   // en 3D: flechitas suaves en el piso que señalan hacia dónde seguir; se desvanecen con la distancia (v1.7.1)
      const G = chaikin([{ x: this.p.x, y: this.p.y }].concat(this.gps), 3), step = 13, maxD = 230, fl = (t * 14) % step; let acc = 0, d = 10 + step - fl;
      b.lineCap = 'round'; b.lineJoin = 'round';
      const flecha = (x, y, a, al) => { const ca = Math.cos(a), sa = Math.sin(a), P = (u, v) => [x - ox + u * ca - v * sa, y - oy + u * sa + v * ca], A = P(-2.2, -2.6), B = P(1.6, 0), C = P(-2.2, 2.6);
        b.globalAlpha = al * .5; b.strokeStyle = '#0a2342'; b.lineWidth = 2.6; b.beginPath(); b.moveTo(A[0], A[1]); b.lineTo(B[0], B[1]); b.lineTo(C[0], C[1]); b.stroke();
        b.globalAlpha = al; b.strokeStyle = '#ffffff'; b.lineWidth = 1.25; b.stroke(); };
      for (let k = 1; k < G.length && d < maxD; k++) {
        const a0 = G[k - 1], a1 = G[k], L = Math.hypot(a1.x - a0.x, a1.y - a0.y); if (L < .01) continue; const an = Math.atan2(a1.y - a0.y, a1.x - a0.x);
        while (d < acc + L && d < maxD) { const u = (d - acc) / L, x = a0.x + (a1.x - a0.x) * u, y = a0.y + (a1.y - a0.y) * u; if (inV(x, y, 6)) flecha(x, y, an, clamp(1 - d / maxD, 0, 1) * clamp((d - 6) / 18, 0, 1) * .85); d += step; }
        acc += L;
      }
      b.globalAlpha = 1;
    } else this.gps.forEach((g, i) => { if (!inV(g.x, g.y)) return; const c = (i + ph) % 3 === 0 ? '#ffffff' : gc; b.globalAlpha = .75; prect(b, g.x - ox - 2, g.y - oy - 2, 4, 4, '#0a2342'); prect(b, g.x - ox - 1, g.y - oy - 1, 2, 2, c); b.globalAlpha = 1; });   // pixel: puntos pequeños
    // marcadores (aros que laten)
    for (const m of this.markers) {
      if (!inV(m.x, m.y, 40)) continue; const pr = m.r * .7 + Math.sin(t * 5) * 2, col = m.col || PAL.amb;
      if (GFX() === '3d') {   // baliza tenue: zona apenas sombreada, un aro fino y, en el destino, un punto con una onda que se abre
        const x = m.x - ox, y = m.y - oy, r0 = m.r * .62; b.globalAlpha = .13; b.fillStyle = col; b.beginPath(); b.arc(x, y, r0, 0, TAU); b.fill();
        b.globalAlpha = .55; b.strokeStyle = col; b.lineWidth = .8; b.beginPath(); b.arc(x, y, r0 + Math.sin(t * 2.4) * .8, 0, TAU); b.stroke();
        if (m === this.target) { const w = (t * .8) % 1; b.globalAlpha = .5 * (1 - w); b.lineWidth = .9; b.beginPath(); b.arc(x, y, 2 + w * r0 * .8, 0, TAU); b.stroke(); b.globalAlpha = .9; b.fillStyle = '#ffffff'; b.beginPath(); b.arc(x, y, 1.9, 0, TAU); b.fill(); b.strokeStyle = col; b.lineWidth = .9; b.stroke(); }
        b.globalAlpha = 1; continue;
      }
      pring(b, m.x - ox, m.y - oy, Math.round(pr), col); pring(b, m.x - ox, m.y - oy, Math.round(pr) + 1, '#0a234288'); if (m === this.target) pring(b, m.x - ox, m.y - oy, Math.round(pr * .6), '#fff');
    }
    // hojas
    for (const l of this.leaves) if (!l.got && inV(l.x, l.y)) { const bob = Math.sin(t * 4 + l.x) * 1; b.drawImage(Art.icon('hoja'), 0, 0, 16, 16, Math.round(l.x - ox - 5), Math.round(l.y - oy - 5 + bob), 10, 10); }
    // ciclovía: conos en las avenidas cerradas a los carros
    if (this.mode.mods.ciclovia) for (const ln of this.map.lanesNear(this.cam.x, this.cam.y)) { if (!ln.cv || ln.dir < 0) continue; for (let s = 0; s < ln.len; s += 40 * WK) { const q = this.map.at(ln, s); if (!inV(q.x, q.y)) continue; if (GFX() === '3d') { b.fillStyle = '#ff8a3d'; b.beginPath(); b.moveTo(q.x - ox - 1.8, q.y - oy + 1.6); b.lineTo(q.x - ox + 1.8, q.y - oy + 1.6); b.lineTo(q.x - ox, q.y - oy - 2.2); b.closePath(); b.fill(); b.fillStyle = '#ffffff'; b.fillRect(q.x - ox - .9, q.y - oy - .3, 1.8, .7); continue; } prect(b, q.x - ox - 1, q.y - oy, 3, 3, '#ff8a3d'); prect(b, q.x - ox, q.y - oy - 1, 1, 1, '#ffffff'); } }
    // semáforos
    const LC = CB() ? { g: '#35b8ff', a: '#ffc93c', r: '#ff3fa4' } : { g: '#4cff6a', a: '#ffc93c', r: '#ff4b3a' };
    for (const L of this.map.lights) {
      if (!inV(L.x, L.y, 30)) continue; const s = this.map.lightState(L, this.mode.t);
      const lamp = GFX() === '3d' ? (x, y, k) => { b.fillStyle = '#11151d'; b.beginPath(); b.roundRect(x - ox - .2, y - oy - .2, 4.4, 4.4, 1.4); b.fill(); b.fillStyle = LC[k]; b.beginPath(); b.arc(x - ox + 2, y - oy + 2, 1.25, 0, TAU); b.fill(); } : (x, y, k) => { prect(b, x - ox, y - oy, 4, 4, '#11151d'); prect(b, x - ox + 1, y - oy + 1, 2, 2, LC[k]); };   /* en 3D: caja redondeada y luz redonda */
      lamp(L.x0 - 3, L.y0 - 3, s[0]); lamp(L.x1, L.y1, s[0]); lamp(L.x1, L.y0 - 3, s[1]); lamp(L.x0 - 3, L.y1, s[1]);
    }
  }
  /* ---- capa de objetos que se mueven: se dibujan a resolución de pantalla (giran suave, sin temblar) ---- */
  renderTop(V) {
    const G = V.giro ? V.gw : 0, sw = V.vw, sh = V.vh; if (G) { V.vw = V.vh = G; }   // girada: las capas recortan contra el cuadrado que cubre la vista
    try { this.renderTop0(V, sw, sh); } finally { V.vw = sw; V.vh = sh; }
  }
  renderTop0(V, sw, sh) {
    const c = V.ctx, k = V.s * V.dpr, ox = this.cxf, oy = this.cyf, P = this.p, vw = V.vw + 2, vh = V.vh + 2, d3 = GFX() === '3d';
    const inV = (x, y, m = 20) => x > ox - m && x < ox + vw + m && y > oy - m && y < oy + vh + m;
    const spr = (img, x, y, a, sh) => { c.save(); c.translate(x - ox, y - oy); c.rotate(a + Math.PI / 2); blit(c, img, sh); c.restore(); };
    c.save(); this.mundo(c); c.imageSmoothingEnabled = false;
    this.drawGround(c, ox, oy, inV);
    for (const cr of this.cars) if (!cr.arriba && inV(cr.x, cr.y)) spr(Art.carTop(cr.col, cr.kind), cr.x, cr.y, cr.ang, '#0004');
    for (const o of this.opps) if (inV(o.x, o.y)) { c.globalAlpha = .9; spr(Art.riderTop(o.shirt || PAL.cor, '#ffffff', o.skin || SKINS[2]), o.x, o.y, o.a); c.globalAlpha = 1; }
    const sp = vehDef(P.veh).spr(this), abajo = !d3 || !(P.lvl > 0);
    // en la ciudad 3D el jugador va debajo de lo que está en alto (viaducto, estaciones, puentes); en un puente va encima
    if (d3) this.drawTrenesSuelo(c, ox, oy, inV, spr);   // trenes a nivel del suelo (los del viaducto van con su pieza en draw3D)
    if (abajo) spr(sp, P.x, P.y, P.a, '#0005');
    this.draw3D(c, ox, oy, vw, vh);
    if (d3) this.drawArriba(c, ox, oy, inV, spr, sp);
    else { const tc = Art.trainCar(); if (this.metroOn()) for (const tr of this.trains) for (let j = -1; j <= 1; j++) { const s = tr.s + j * 17; if (s < 0 || s > tr.L.len) continue; const q = this.map.at(tr.L, s); if (inV(q.x, q.y)) spr(tc, q.x, q.y, q.a); } }   // pixel: trenes sobre el viaducto plano
    if (d3 && abajo) { c.globalAlpha = .42; spr(sp, P.x, P.y, P.a); c.globalAlpha = 1; }   // si algo lo tapa (viaducto, puente, edificio con la cámara inclinada), se ve su silueta
    this.drawSky(c, ox, oy);
    for (const f of this.fx) if (f.k === 'p') { c.fillStyle = f.col; c.fillRect(f.x - ox, f.y - oy, 1, 1); }
    c.restore();
    // pantalla completa: lluvia, noche y luces
    c.save(); c.setTransform(k, 0, 0, k, 0, 0); const fw = sw + 2, fh = sh + 2;
    if (this.mode.mods.rain) { c.fillStyle = '#cfe8ff88'; for (const d of this.drops) c.fillRect(d.x * fw / 400, d.y * fh / 400, .6, 3); c.fillStyle = '#0a234222'; c.fillRect(0, 0, fw, fh); }
    const n = Art.night(this.min); if (n > 0) { c.fillStyle = 'rgba(8,18,52,' + (n * .5).toFixed(3) + ')'; c.fillRect(0, 0, fw, fh); }
    this.mundo(c); this.drawGlow(c, ox, oy, inV, n);
    c.restore();
  }
  /* aviso del próximo giro: la flecha va dibujada, no como letra (hay celulares sin ↰ ↱ ◎ en sus fuentes y se veía un cuadro vacío) */
  chipGiro(c, x, y, k, t) {
    const fs = Math.round(13 * (Save.data.settings.big ? 1.15 : 1)); c.font = '700 ' + fs + 'px Cuerpo,system-ui,sans-serif';
    const tw = c.measureText(t).width, W = Math.round(tw + fs + 22), H = fs + 12;
    if (typeof Ctrl !== 'undefined' && Ctrl.pad && Ctrl.pad()) { const A = Ctrl.anchor(), RJ = 40 + 46 * Ctrl.size(); if (Math.abs(y - A.y) < RJ + H) x = Ctrl.side() === 'der' ? Math.min(x, A.x - RJ - 10 - W / 2) : Math.max(x, A.x + RJ + 10 + W / 2); }   // nunca encima del joystick
    x = Math.max(W / 2 + 6, Math.min(View.w - W / 2 - 6, x)); const x0 = Math.round(x - W / 2), y0 = Math.round(y - H / 2), ax = x0 + 9 + fs / 2, ay = y0 + H / 2, r = fs * .45;
    c.fillStyle = '#0a2342'; c.beginPath(); c.roundRect(x0, y0, W, H, H / 2); c.fill();
    c.strokeStyle = c.fillStyle = '#fff'; c.lineWidth = 2; c.lineCap = c.lineJoin = 'round';
    if (k === 'recto') { c.beginPath(); c.moveTo(ax, ay + r); c.lineTo(ax, ay - r * .2); c.stroke(); c.beginPath(); c.moveTo(ax, ay - r * 1.1); c.lineTo(ax - r * .6, ay - r * .2); c.lineTo(ax + r * .6, ay - r * .2); c.closePath(); c.fill(); }
    else if (k === 'llega') { c.beginPath(); c.arc(ax, ay, r, 0, TAU); c.stroke(); c.beginPath(); c.arc(ax, ay, r * .38, 0, TAU); c.fill(); }
    else { const s = k < 0 ? -1 : 1; c.beginPath(); c.moveTo(ax - s * r * .45, ay + r); c.lineTo(ax - s * r * .45, ay - r * .05); c.quadraticCurveTo(ax - s * r * .45, ay - r * .55, ax + s * r * .1, ay - r * .55); c.stroke();
      c.beginPath(); c.moveTo(ax + s * r * .95, ay - r * .55); c.lineTo(ax + s * r * .1, ay - r * 1.12); c.lineTo(ax + s * r * .1, ay + r * .02); c.closePath(); c.fill(); }
    c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(t, ax + fs / 2 + 7, ay + 1);
  }
  /* transformación del mundo en la capa nítida: escala y, si la cámara está girada, giro alrededor del centro de la vista */
  mundo(c) {
    const V = View, k = V.s * V.dpr, q = this.piv; c.setTransform(k, 0, 0, k, 0, 0);
    if (V.giro && q && q.G) { c.translate(q.x, q.y); c.rotate(-V.rot); c.translate(-q.G / 2, -q.G / 2); }
  }
  /* de un punto del mundo a la pantalla (px CSS), con el giro de la cámara */
  w2s(x, y) {
    const V = View, s = V.s, q = this.piv;
    if (!(V.giro && q && q.G)) return { x: (x - this.cxf) * s, y: (y - this.cyf) * s };
    const dx = x - this.cxf - q.G / 2, dy = y - this.cyf - q.G / 2, c = Math.cos(V.rot), n = Math.sin(V.rot);
    return { x: (q.x + dx * c + dy * n) * s, y: (q.y - dx * n + dy * c) * s };
  }
  /* de la pantalla al mundo (px CSS → px del mundo) */
  s2w(X, Y) {
    const V = View, s = V.s, q = this.piv; if (!(V.giro && q && q.G)) return { x: X / s + this.cxf, y: Y / s + this.cyf };
    const ex = X / s - q.x, ey = Y / s - q.y, c = Math.cos(V.rot), n = Math.sin(V.rot);
    return { x: this.cxf + q.G / 2 + ex * c - ey * n, y: this.cyf + q.G / 2 + ex * n + ey * c };
  }
  /* el joystick y las flechas van según la pantalla: con la cámara girada se giran al mundo */
  girarDir(d) { const r = View.giro ? View.rot : 0; if (!r || !d || !d.m) return d; const c = Math.cos(r), n = Math.sin(r); return { x: d.x * c - d.y * n, y: d.x * n + d.y * c, m: d.m }; }
  /* punto de vista de la perspectiva (el "nadir" de la cámara): sobre el jugador, o sobre el centro en la cámara libre; con la cámara inclinada se corre hacia abajo de la pantalla */
  ojo() {
    const L = this.libre, b = L && L.on ? this.cam : this.p, t = panoOn(this) ? 0 : (this.til || 0);
    if (t < .005) return { x: b.x, y: b.y, K: .36 };
    const K = .36 * (1 - .3 * t), D = 43.2 * Math.tan(t * .96) / K, r = View.giro ? View.rot : 0;   // t = 1: unos 55° desde la vertical
    return { x: b.x - Math.sin(r) * D, y: b.y + Math.cos(r) * D, K };
  }
  /* ---- capa nítida: etiquetas, flecha, minimapa, joystick ---- */
  hud(V, opts = {}) {
    const c = V.ctx, s = V.s, ox = this.cxf, oy = this.cyf, P = this.p;
    { const w = Math.round(Math.min(84, V.w * .21) * (JE.tam ? JE.tam.k() : 1)); this.mmRect = opts.noMini ? null : { x: V.w - w - 10, y: (View.hudB || 50) + 8, w, h: Math.round(w * 1.55) }; }
    const sx = x => (x - ox) * s, sy = y => (y - oy) * s, W = (x, y) => this.w2s(x, y);   // W: con el giro de la cámara (sx/sy solo valen sin giro)
    const used = this.lblR = [], top = View.top || 60, mm = this.mmRect, bot = V.h - 70 - (this.mode.coachB || 0);
    const room = (x, y, w, h) => { if (y - h < top || y > bot || x - w / 2 < 4 || x + w / 2 > V.w - 4) return false; if (mm && x + w / 2 > mm.x - 8 && y - h < mm.y + mm.h + 20) return false; for (const r of used) if (Math.abs(r.x - x) < (r.w + w) / 2 + 3 && Math.abs(r.y - y) < (r.h + h) / 2 + 2) return false; used.push({ x, y, w, h }); return true; };
    this.lblRoom = room;
    const lab = [];
    for (const st of this.map.stations) { const q = W(st.x, st.y), x = q.x, y = q.y - 16 * WK * s / 2; if (x > -60 && x < V.w + 60 && y > 40 && y < V.h) lab.push({ t: st.name, x, y, d: dist(st.x, st.y, P.x, P.y), st: 1 }); }
    for (const L of LANDMARKS) { if (L.secret) continue; const q = W((L.x + L.w / 2) * TS, (L.y + L.h / 2) * TS), x = q.x, y = q.y; if (x > -80 && x < V.w + 80 && y > 40 && y < V.h) lab.push({ t: L.name, x, y, d: dist((L.x + L.w / 2) * TS, (L.y + L.h / 2) * TS, P.x, P.y) }); }
    lab.sort((a, b) => a.d - b.d);
    for (const l of lab.slice(0, 10)) { const sz = l.st ? 11 : 12, w = l.t.length * sz * .52 + 8; if (!room(l.x, l.y, w, sz + 6)) continue; V.text(l.t, l.x, l.y, l.st ? { size: sz, align: 'center', bg: '#0a2342dd', color: '#c4ec7c', pad: 3 } : { size: sz, align: 'center', stroke: '#0a2342', sw: 4, color: '#fff' }); }
    for (const o of this.opps) { const q = W(o.x, o.y), x = q.x, y = q.y - 14; if (x > 0 && x < V.w && y > 0 && y < V.h && room(x, y, o.name.length * 6 + 6, 16)) V.text(o.name, x, y, { size: 11, align: 'center', color: '#fff', bg: o.shirt || PAL.cor, pad: 2 }); }
    if (this.stamp) { const k = this.stamp, a = Math.min(1, k.t * 3, (1.8 - k.t) * 8 + .2); c.save(); c.globalAlpha = clamp(a, 0, 1); c.translate(V.w / 2, V.h * .3); c.rotate(-.08); { const sk = .82 * (JE.tam ? JE.tam.k() : 1); c.scale(sk, sk); }   /* v2.1: el sello, más pequeño y más arriba (no tapa el juego) */ const w = Math.min(V.w - 40, 330); c.fillStyle = '#0008'; c.fillRect(-w / 2 + 6, -38, w, 82); c.fillStyle = k.bg || PAL.amb; c.fillRect(-w / 2, -44, w, 82); c.strokeStyle = PAL.az; c.lineWidth = 4; c.strokeRect(-w / 2 + 2, -42, w - 4, 78); V.text(k.title, 0, -8, { size: 30, align: 'center', color: PAL.az }); V.text(k.sub || '', 0, 20, { size: 15, align: 'center', color: PAL.az, body: true }); c.restore(); }
    this.hudLife(V, sx, sy, W);
    // subida / bajada: aviso sobre el ciclista
    const pct = Math.round(this.sl * 100); if (Math.abs(pct) >= 3 && !this.big) { const up = pct > 0, eb = up && this.ebike && P.veh === 'bike'; V.text((up ? '▲ SUBIDA ' : '▼ BAJADA ') + Math.abs(pct) + ' %' + (eb ? ' ⚡' : ''), W(P.x, P.y).x, W(P.x, P.y).y - 34, { size: 12, align: 'center', color: up ? '#0a2342' : '#fff', bg: up ? '#f4efe1' : (this.over > 1 ? '#c0392b' : '#e0533f'), pad: 3, border: '#0a2342' }); }
    for (const f of this.fx) if (f.k === 't') { const q = W(f.x, f.y); V.text(f.txt, q.x, q.y, { size: 16, align: 'center', stroke: '#0a2342', sw: 4, color: f.col }); }
    for (const m of this.markers) if (m.label && m.num) { const q = W(m.x, m.y), x = q.x, y = q.y; if (x > 0 && x < V.w && y > 0 && y < V.h) V.text(String(m.num), x, y + 5, { size: 14, align: 'center', stroke: '#0a2342', sw: 4, color: m.col || PAL.amb }); }
    // flecha al objetivo
    const T = this.way || this.target;
    if (T) {
      const tq = W(T.x, T.y), tx = tq.x, ty = tq.y, d = dist(P.x, P.y, T.x, T.y) * M_PER_PX, L = 30, Rr = V.w - 30 - (V.w > 600 ? 0 : 0), Tt = Math.min(160, V.h * .3), B = V.h - 110;
      if (tx < L || tx > Rr || ty < 60 || ty > V.h - 70) {
        const cx = (L + Rr) / 2, cy = (Tt + B) / 2, dx = tx - cx, dy = ty - cy, a = Math.atan2(dy, dx);
        const k = Math.min(dx > 0 ? (Rr - cx) / dx : dx < 0 ? (L - cx) / dx : 1e9, dy > 0 ? (B - cy) / dy : dy < 0 ? (Tt - cy) / dy : 1e9);
        const ax = cx + dx * k, ay = cy + dy * k;
        c.save(); c.globalAlpha = .82; c.translate(ax, ay); c.rotate(a); c.scale(.85, .85); c.fillStyle = T.col || PAL.amb; c.strokeStyle = '#0a2342'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(14, 0); c.lineTo(-7, -9); c.lineTo(-2.5, 0); c.lineTo(-7, 9); c.closePath(); c.stroke(); c.fill(); c.restore();
        if (this.big || this.gps.length <= 3) V.text(d >= 1000 ? (d / 1000).toFixed(1) + ' km' : Math.round(d / 10) * 10 + ' m', ax - Math.cos(a) * 21, ay - Math.sin(a) * 21 + 4, { size: 11, align: 'center', color: '#fff', stroke: '#0a2342', sw: 3 });
      }
    }
    // próximo giro (la flecha de arriba solo lleva la distancia cuando este aviso no está): un aviso pequeño y translúcido, abajo al centro (solo si hay un giro cerca)
    // y si no hay giro cerca, la meta y cuánto falta, con la flecha de seguir derecho: la guía siempre a la vista
    if (T && !this.big && this.gps.length > 3) { const g = this.giro(); c.save(); c.globalAlpha = .82;
      if (g) this.chipGiro(c, V.w / 2, V.h - 122, g.k, g.m + ' m');
      else { const dT = dist(this.p.x, this.p.y, T.x, T.y) * M_PER_PX, nm = String(T.label || '').replace(/^\S+\s(?=\S)/u, m => /\p{Extended_Pictographic}/u.test(m) ? '' : m).slice(0, 20); this.chipGiro(c, V.w / 2, V.h - 122, 'recto', (nm ? nm + ' · ' : '') + (dT >= 1000 ? (dT / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(10, Math.round(dT / 10) * 10) + ' m')); }
      c.restore(); }
    // minimapa
    if (!opts.noMini) {
      // radar: ventana del mapa alrededor del jugador (el valle completo se ve tocándolo)
      const w = Math.round(Math.min(84, V.w * .21) * (JE.tam ? JE.tam.k() : 1)), h = Math.round(w * 1.55), x = V.w - w - 10, y = (View.hudB || 50) + 8, WT = 160 * MS, HT = Math.round(WT * h / w), MK = this.map.miniK;
      const t0x = clamp(P.x / TS - WT / 2, 0, MW - WT), t0y = clamp(P.y / TS - HT / 2, 0, MH - HT), k = w / (WT * TS), ox0 = t0x * TS, oy0 = t0y * TS;
      this.mmRect = { x, y, w, h };
      c.fillStyle = '#0a2342'; c.fillRect(x - 3, y - 3, w + 6, h + 6); c.imageSmoothingEnabled = false; c.drawImage(this.map.mini, t0x / MK, t0y / MK, WT / MK, HT / MK, x, y, w, h);
      c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(x - 1, y - 1, w + 2, h + 2);
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
      const MX = px => x + (px - ox0) * k, MY = py => y + (py - oy0) * k;
      if (this.sim) for (const st of this.sim.st) { c.fillStyle = this.sim.ratioCol(st); c.fillRect(MX(st.x) - 1.5, MY(st.y) - 1.5, 3, 3); }
      else { c.fillStyle = '#fff'; for (const st of this.map.stations) c.fillRect(MX(st.x) - 1, MY(st.y) - 1, 2, 2); }
      const blink = (performance.now() / 300 | 0) % 2;
      for (const o of this.opps) { c.fillStyle = o.shirt || PAL.cor; c.fillRect(MX(o.x) - 2.5, MY(o.y) - 2.5, 5, 5); }
      for (const m of this.markers) { c.fillStyle = m.col || PAL.amb; const r = m === T ? (blink ? 4 : 3) : 2.5; c.fillRect(clamp(MX(m.x), x + 2, x + w - 2) - r, clamp(MY(m.y), y + 2, y + h - 2) - r, r * 2, r * 2); }
      c.fillStyle = '#ff2fb3'; c.beginPath(); c.arc(MX(P.x), MY(P.y), 3, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1; c.stroke();
      c.restore();
      V.text('MAPA', x + w / 2, y + h + 14, { size: 11, align: 'center', color: '#c4ec7c', bg: '#0a2342cc', pad: 2 });
    }
    // controles (flechas o joystick fijo) y joystick
    if (!this.big) Ctrl.draw(V);
    const j = Input.joy; if (j.on) Ctrl.palanca(V, j);   // el manubrio bajo el dedo (99zz9d-manubrio.js)
    if (this.big) { if (!MapView.open) MapView.show(this); MapView.draw(V); } else if (MapView.open && MapView.ride === this) MapView.hide();
  }
  inMini(x, y) { const r = this.mmRect; return r && x > r.x - 8 && x < r.x + r.w + 8 && y > r.y - 8 && y < r.y + r.h + 24; }
}

/* vista general de todo el valle (Monitoreo y mapa grande) */
function drawOverview(V, o) {
  const c = V.ctx, top = o.top != null ? o.top : 54, bot = o.bot != null ? o.bot : 10, avail = V.h - top - bot;
  // recorte opcional (Monitoreo por zona): o.crop = {x0, y0, x1, y1} en px del mundo
  const cr = o.crop || { x0: 0, y0: 0, x1: MW * TS, y1: MH * TS }, cw = cr.x1 - cr.x0, chh = cr.y1 - cr.y0;
  const k = Math.min((V.w - 16) / cw, avail / chh), w = cw * k, h = chh * k, x = (V.w - w) / 2, y = top + (avail - h) / 2;
  o.rect = { x: x - cr.x0 * k, y: y - cr.y0 * k, k, w, h };
  if (!o.noBg) { c.fillStyle = '#0a2342f2'; c.fillRect(0, 0, V.w, V.h); }
  const MK = JE.map.miniK; c.imageSmoothingEnabled = k * TS < 3; c.drawImage(JE.map.mini, cr.x0 / TS / MK, cr.y0 / TS / MK, cw / TS / MK, chh / TS / MK, x, y, w, h); c.imageSmoothingEnabled = false; c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(x, y, w, h);
  const X = px => x + (px - cr.x0) * k, Y = py => y + (py - cr.y0) * k;
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  if (o.title) V.text(o.title, V.w / 2, top - 8, { size: 15, align: 'center', color: '#c4ec7c' });
  const lbl = k * TS > 2.4;
  for (const L of LANDMARKS) if (lbl && L.id !== 'depot' && !L.secret) V.text(L.name.split(' · ')[0], X((L.x + L.w / 2) * TS), Y((L.y + L.h / 2) * TS), { size: 9, align: 'center', color: '#ffffffcc', stroke: '#0a2342', sw: 3 });
  const st = o.stations || (o.sim ? o.sim.st : JE.map.stations), rr = Math.max(4, Math.min(11, k * 26));
  for (const s of st) {
    const sx = X(s.x), sy = Y(s.y);
    if (o.sim) {
      const r = s.bikes / s.cap; c.fillStyle = '#0a2342'; c.beginPath(); c.arc(sx, sy, rr + 2, 0, TAU); c.fill();
      c.strokeStyle = '#ffffff33'; c.lineWidth = 3; c.beginPath(); c.arc(sx, sy, rr, 0, TAU); c.stroke();
      c.strokeStyle = o.sim.ratioCol(s); c.beginPath(); c.arc(sx, sy, rr, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(r, .02, 1)); c.stroke();
      if (o.sel === s) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(sx - rr - 4, sy - rr - 4, rr * 2 + 8, rr * 2 + 8); }
      if (rr >= 6) V.text(String(s.bikes), sx, sy + 4, { size: 10, align: 'center', color: '#fff' });
      if (s.broken) V.text('⚠', sx + rr, sy - rr, { size: 12, color: PAL.cor, body: true });
    } else { c.fillStyle = '#fff'; c.fillRect(sx - 2, sy - 2, 4, 4); }
  }
  const dp = o.base || JE.map.depot; c.fillStyle = PAL.cie; c.fillRect(X(dp.x) - 5, Y(dp.y) - 5, 10, 10); V.text(o.base ? 'BASE' : 'BODEGA', X(dp.x), Y(dp.y) + 16, { size: 10, align: 'center', color: PAL.cie, stroke: '#0a2342', sw: 3 });
  if (o.markers) for (const m of o.markers) { c.fillStyle = m.col || PAL.amb; c.beginPath(); c.arc(X(m.x), Y(m.y), m === o.target ? 6 : 4, 0, TAU); c.fill(); if (m.num) V.text(String(m.num), X(m.x), Y(m.y) - 8, { size: 11, align: 'center', color: '#fff', stroke: '#0a2342', sw: 3 }); }
  if (o.trucks) for (const t of o.trucks) { const a = Art.truckTop(t.load, 20); c.save(); c.translate(X(t.x), Y(t.y)); c.rotate(t.a + Math.PI / 2); c.drawImage(a, -6, -12, 12, 24); c.restore(); if (t.sel) { c.strokeStyle = PAL.amb; c.lineWidth = 2; c.strokeRect(X(t.x) - 9, Y(t.y) - 9, 18, 18); } }
  if (o.player) { c.fillStyle = '#ff2fb3'; c.beginPath(); c.arc(X(o.player.x), Y(o.player.y), 5, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(); }
  c.restore();
  return o.rect;
}
