/* =====================================================================
   LAS CANCHAS DEL VALLE SE JUEGAN · la tanda de cobros contra el equipo del barrio.
   Todas las canchas del mapa (las reales, 22-sitios.js) se pueden jugar: al parar en una sale «⚽ Jugar». Es una tanda: cinco
   cobros por lado y, si van iguales, muerte súbita.
   - COBRAS: desliza el dedo desde el balón. Hacia dónde deslizas es la dirección; el largo, la altura; la rapidez, la fuerza; y
     si el trazo va en curva, el balón lleva efecto y el arquero se confunde. Un toque en el arco coloca el balón, más suave.
   - ATAJAS: mira el cuerpo de quien cobra y toca el punto del arco adonde va el balón. Si te lanzas antes, te lo cambian de lado.
   - Sin lector de gestos: flechas para apuntar o lanzarte y Espacio para cobrar.
   En el valle, el rival sube de nivel con tus triunfos, jugar gasta energía (se recupera en las ventas, 99zz3-tiendas.js) y cada
   cancha nueva que ganas cuenta para la Copa de los Barrios. En el menú, tres niveles con sus estrellas.
   Los equipos son inventados. La cancha se ve en su material: grama, sintética o placa de concreto.
   Se guarda en 'canchas' (objeto).
   ===================================================================== */
Save.registrar('canchas', 'objeto', 'canchas del valle (99zz4-canchas.js)');
const Canchas = JE.canchas = {
  EQUIPOS: [['La Cuadra', '#e8582c'], ['Los de la Loma', '#7a3fa0'], ['Real Empanada', '#e0a21a'], ['Las Panteras', '#22262e'], ['Deportivo Arepazo', '#c0392b'], ['Unión Cafetal', '#6b4226'], ['Los Guayacanes', '#d9b400'], ['La Quebrada', '#1f8a8a'], ['Sol de Barrio', '#ff7f50'], ['Las Orquídeas', '#c2408f']],
  d() { const S = Save.data; if (!S.canchas || typeof S.canchas !== 'object' || Array.isArray(S.canchas)) S.canchas = {}; const D = S.canchas; if (!Array.isArray(D.ids)) D.ids = []; for (const k of ['jugadas', 'ganadas', 'goles', 'atajadas']) D[k] = D[k] | 0; return D; },
  _l: null, _de: null,
  lista() {
    const C = JE.map && JE.map.sit && JE.map.sit.C; if (!C) return []; if (this._de === C) return this._l; this._de = C;
    const L = typeof PUBLIC_LM === 'function' ? PUBLIC_LM() : [];
    const ya = new Set(); return (this._l = C.map((k, i) => { let b = null, bd = 1e18; for (const q of L) { const d = dist((q.x + q.w / 2) * TS, (q.y + q.h / 2) * TS, k.x, k.y); if (d < bd) { bd = d; b = q; } }
      return { id: Math.round(k.x) + '_' + Math.round(k.y), i, x: k.x, y: k.y, r: Math.hypot(k.L, k.A) / 2, t: k.t, donde: b ? b.name : 'el valle' }; }).filter(c => !ya.has(c.id) && ya.add(c.id)));
  },
  /* la cancha junto a la que estás (se busca unas dos veces por segundo, no en cada cuadro) */
  cerca(M) {
    const P = M.ride.p, ya = M.t || 0; if (this._M === M && Math.abs(ya - this._t) < .4) return this._c; this._M = M; this._t = ya;
    let b = null, bd = 1e9; for (const c of this.lista()) { const d = dist(c.x, c.y, P.x, P.y) - c.r; if (d < 14 * PXM && d < bd) { bd = d; b = c; } } return (this._c = b);
  },
  nivel() { const g = this.d().ganadas; return g < 2 ? 1 : g < 6 ? 2 : 3; },
  equipo(i) { return this.EQUIPOS[(i * 7 + 3) % this.EQUIPOS.length]; },
  jugar(M, c) {
    if (!M || M.sub) return; if (M.energy < 12) { Snd.sfx('bad'); if (JE.ui) JE.ui.toast('😮‍💨 Estás sin energía para jugar: toma algo en una venta o siéntate un rato'); return; }
    M.ride.p.v = 0; const n0 = this.d().ids.length;
    M.runSub(new MGCancha(M, { nivel: this.nivel(), piso: c.t, equipo: this.equipo(c.i), donde: c.donde, clock0: M.clock }), mg => {
      const D = this.d(); D.jugadas++; D.goles += mg.goles; D.atajadas += mg.atajadas; M.energy = Math.max(0, M.energy - 10); M.score += Math.round(mg.score); let h = 0;
      if (mg.gano) { D.ganadas++; h = 1; if (!D.ids.includes(c.id)) { D.ids.push(c.id); h = 4; } Save.data.stats.leaves = (Save.data.stats.leaves | 0) + h; }
      M.ride.stamp = { t: 2.6, title: mg.gano ? '¡GANASTE LA TANDA!' : mg.fin === 'empate' ? '¡EMPATE!' : 'ESTA SE FUE', sub: mg.yo + ' a ' + mg.el + ' contra ' + mg.eq[0] + (h ? ' · 🍃 +' + h : ''), bg: mg.gano ? PAL.vd : PAL.cie };
      if (JE.ui) JE.ui.toast(mg.gano ? (D.ids.length > n0 ? '🏆 Copa de los Barrios: ' + D.ids.length + (D.ids.length === 1 ? ' cancha ganada' : ' canchas ganadas') : '⚽ ¡Otra victoria en esta cancha!') : '⚽ Revancha cuando quieras: aquí te esperan');
      if (mg.gano && D.ids.length > n0 && JE.diario) JE.diario.anotar('Ganaste la tanda cerca de ' + c.donde + ': ' + mg.yo + ' a ' + mg.el + ' contra ' + mg.eq[0], '⚽');
      const nw = typeof Logros !== 'undefined' ? Logros.check() : []; if (nw && nw.length && JE.ui) setTimeout(() => JE.ui.toast('🏅 Logro: ' + nw.map(l => l.name).join(', ')), 2600);
      Save.save();
    });
  }
};

/* medidas en metros: el arco de 5 × 2, el cobro a unos 8 m. Cada nivel: el arquero rival y quien cobra */
const CNV = [null,
  { arq: { ve: 2.5, re: .26, al: .55, eng: .26 }, tiro: { T: 1.05, ang: .55, avisa: .92, efecto: 0 } },
  { arq: { ve: 3.1, re: .21, al: .6, eng: .2 }, tiro: { T: .9, ang: .72, avisa: .82, efecto: .4 } },
  { arq: { ve: 3.45, re: .19, al: .62, eng: .16 }, tiro: { T: .78, ang: .86, avisa: .7, efecto: .7 } }];
class MGCancha extends MG {
  constructor(parent, o = {}) {
    super(parent, o); this.nivel = clamp(o.nivel || 1, 1, 3); this.N = CNV[this.nivel]; this.piso = o.piso || 1; this.eq = o.equipo || Canchas.EQUIPOS[this.rng.i(0, 9)]; this.donde = o.donde || '';
    this.min = o.clock0 || 600; this.mios = []; this.suyos = []; this.yo = 0; this.el = 0; this.goles = 0; this.atajadas = 0; this.golazos = 0; this.gano = false; this.fin = null; this.fiesta = 0;
    this.hideGoals = true; this.semilla = this.rng.i(1, 999); this.mira = { x: 0, y: .8, on: false }; Gesto.instalar(); this.turno('cobra');
  }
  get tanda() { return Math.max(this.mios.length, this.suyos.length); }
  turno(q) {
    this.q = q; this.fase = q === 'cobra' ? 'apunta' : 'carrera'; this.ft = 0; this.arq = { x: 0, y: 0, tx: 0, ty: .8, va: false, k: 0 }; this.bal = null; this.res = null; this._traz = null;
    if (q === 'ataja') this.plan = this.planRival();
    this.guia = q === 'cobra' ? 'Desliza desde el balón hacia el arco. En curva lleva efecto.' : 'Mira el cuerpo de quien cobra y toca adonde va el balón.';
  }
  planRival() { const R = this.rng, T = this.N.tiro, lado = R.f() < .5 ? -1 : 1, x = lado * R.range(.5, 1) * 2.25 * Math.min(1, T.ang + .2), avisa = R.f() < T.avisa ? lado : -lado; return { x, y: R.f() < T.ang ? R.range(.25, 1.7) : R.range(.2, .8), ef: R.f() < T.efecto ? R.range(-1, 1) : 0, avisa }; }
  /* ---------- cobrar: x, y (m) en el arco; fuerza 0..1; efecto en metros hacia un lado ---------- */
  cobrar(x, y, fuerza, ef = 0) {
    if (this.q !== 'cobra' || this.fase !== 'apunta' || this.done) return; const R = this.rng, A = this.N.arq;
    fuerza = clamp(fuerza, 0, 1); const abre = .08 + fuerza * fuerza * .16; x += R.range(-abre, abre); y = Math.max(.12, y + R.range(-abre, abre) * .7);
    this.bal = { x0: 0, x, y, ef: clamp(ef, -1.5, 1.5), T: 1 - .45 * fuerza, k: 0, f: fuerza };
    /* el arquero lee la salida del balón: con efecto la lee mal, y a veces se la juega a un lado */
    const enga = R.f() < A.eng, lee = x + this.bal.ef * 1.1 + R.range(-.25, .25); this.arq.tx = enga ? -Math.sign(x || 1) * 1.3 : clamp(lee, -2.3, 2.3); this.arq.ty = clamp(y + R.range(-.3, .3), .3, 1.6); this.arq.re = A.re + R.range(0, .08); this.arq.ve = A.ve; this.arq.al = A.al;
    this.fase = 'vuelo'; this.ft = 0; this.mira.on = false; Snd.sfx('coin'); vib(15);
  }
  /* ---------- atajar: te lanzas al punto x, y del arco ---------- */
  lanzarse(x, y) {
    if (this.q !== 'ataja' || this.arq.va || this.done || (this.fase !== 'carrera' && this.fase !== 'vuelo')) return; x = clamp(x, -2.5, 2.5); y = clamp(y, .2, 2);
    Object.assign(this.arq, { va: true, tx: x, ty: y, re: 0, ve: 6.4, al: .72 }); Snd.sfx('tap');
    if (this.fase === 'carrera' && Math.abs(x) > .5 && this.rng.f() < .8) { this.plan.x = -Math.sign(x) * Math.abs(this.plan.x); this.plan.ef = 0; }   // te vio venir
  }
  mover(dt) { const a = this.arq; if (!(this.q === 'cobra' ? this.fase === 'vuelo' && this.ft > a.re : a.va)) return; const dx = a.tx - a.x, l = Math.abs(dx), p = a.ve * dt; a.x += l <= p ? dx : Math.sign(dx) * p; a.k = Math.min(1, a.k + dt * 4.5); }
  update(dt) {
    this.tick(dt); if (this.done) return; this.ft += dt; this.min += dt * .25; this.fiesta = Math.max(0, this.fiesta - dt); this.mover(dt);
    if (this.fase === 'carrera' && this.ft >= 1.35) { const p = this.plan; this.bal = { x0: 0, x: p.x, y: p.y, ef: p.ef, T: this.N.tiro.T, k: 0, f: .6 }; this.fase = 'vuelo'; this.ft = 0; Snd.sfx('coin'); }
    else if (this.fase === 'vuelo') { this.bal.k = this.ft / this.bal.T; if (this.bal.k >= 1) this.juzgar(); }
    else if (this.fase === 'res' && this.ft > 1.25) this.seguir();
  }
  juzgar() {
    const b = this.bal, a = this.arq, mio = this.q === 'cobra'; b.k = 1; this.fase = 'res'; this.ft = 0;
    const palo = Math.abs(Math.abs(b.x) - 2.5) < .12 && b.y < 2.08 || Math.abs(b.y - 2) < .1 && Math.abs(b.x) < 2.55, fuera = Math.abs(b.x) > 2.5 || b.y > 2;
    const yMano = lerp(.95, a.ty, a.k), ataja = Math.hypot(b.x - a.x, (b.y - yMano) * .8) < a.al + (a.k < .3 ? -.1 : 0);
    const r = palo ? 'palo' : fuera ? 'fuera' : ataja ? 'ataja' : 'gol'; this.res = r; const gol = r === 'gol'; (mio ? this.mios : this.suyos).push(gol ? 1 : 0); const x = 100, y = 62;
    if (mio) {
      if (gol) { this.goles++; this.yo++; const ang = Math.abs(b.x) > 1.65 && b.y > 1.15, p = 20 + (ang ? 15 : 0) + (Math.abs(b.ef) > .45 ? 5 : 0); if (ang) this.golazos++; this.fiesta = 1.3; this.score += p; Snd.sfx('win'); vib(40); this.pop((ang ? '¡AL ÁNGULO! +' : Math.abs(b.ef) > .45 ? '¡CON EFECTO! +' : '¡GOOOL! +') + p, x, y, PAL.vd1); }
      else { Snd.sfx('bad'); this.pop(r === 'palo' ? '¡Al palo!' : r === 'fuera' ? '¡Se fue!' : '¡La atajó!', x, y, PAL.amb); }
    } else if (gol) { this.el++; Snd.sfx('bad'); this.pop('Gol de ' + this.eq[0], x, y, PAL.cor); }
    else { if (r === 'ataja') { this.atajadas++; this.score += 20; this.fiesta = 1; vib(40); } Snd.sfx(r === 'ataja' ? 'star' : 'ok'); this.pop(r === 'ataja' ? '¡ATAJADA! +20' : r === 'palo' ? '¡Al palo!' : '¡La botó!', x, y, PAL.vd1); }
  }
  /* cinco por lado; se acaba apenas no hay cómo alcanzar. Iguales: muerte súbita, hasta diez */
  seguir() {
    const a = this.mios.length, b = this.suyos.length, dA = Math.max(0, 5 - a), dB = Math.max(0, 5 - b); let fin = null;
    if (a <= 5 && b <= 5) { if (this.yo > this.el + dB) fin = 'gana'; else if (this.el > this.yo + dA) fin = 'pierde'; }
    if (!fin && a === b && a >= 5 && this.yo !== this.el) fin = this.yo > this.el ? 'gana' : 'pierde'; if (!fin && a === b && a >= 10) fin = 'empate';
    if (fin) { this.fin = fin; this.gano = fin === 'gana'; if (this.gano) { this.score += 50; Snd.sfx('win'); } this.done = true; return; }
    this.turno(a > b ? 'ataja' : 'cobra'); if (a === b && a >= 5) this.guia = '¡Muerte súbita! El que falle, pierde.';
  }
  /* ---------- la vista: cámara baja detrás de quien cobra o detrás del arquero ---------- */
  camara(V) { const m = Math.min(V.w, V.h * .8), c = this.q === 'cobra' ? { D: 12, B: 6, cam: 2.4, yH: V.h * .3, f: .8 * m * 12 / 5 } : { D: 4.6, B: 14, cam: 1.75, yH: V.h * .46, f: .84 * m * 4.6 / 5 }; c.cx = V.w / 2; return (this.C = c); }
  P(x, y, d) { const C = this.C, s = C.f / d; return { x: C.cx + x * s, y: C.yH + (C.cam - y) * s, s }; }
  alArco(cx, cy) { const C = this.C, s = C.f / C.D; return { x: (cx - C.cx) / s, y: C.cam - (cy - C.yH) / s }; }
  pointer(type, vx, vy, cx, cy) {
    if (!this.C || this.done) return false;
    if (type === 'down') { if (this.q === 'ataja') { const g = this.alArco(cx, cy); this.lanzarse(g.x, g.y); return true; } if (this.fase === 'apunta') { this._traz = [[cx, cy]]; this._t0 = performance.now(); } return true; }
    if (type === 'up' && this._traz) { const T = this._traz; this._traz = null; T.push([cx, cy]); this.trazo(T, performance.now() - this._t0); return true; }
    return false;
  }
  trazo(T, ms) {
    const a = T[0], z = T[T.length - 1], dx = z[0] - a[0], dy = a[1] - z[1], l = Math.hypot(dx, dy), C = this.C;
    if (l < 22) { const g = this.alArco(z[0], z[1]); if (Math.abs(g.x) < 2.9 && g.y > -.3 && g.y < 2.6) this.cobrar(clamp(g.x, -2.3, 2.3), clamp(g.y, .2, 1.8), .35); return; }
    if (dy < 12) return;   // hacia atrás: se arrepintió
    const H = this.o.alto || View.h, B = this.P(0, .1, C.B), A = this.P(0, .8, C.D), x = dx / dy * (B.y - A.y) / A.s; let ef = 0;
    for (const p of T) { const q = ((p[0] - a[0]) * dy + (p[1] - a[1]) * dx) / l; if (Math.abs(q) > Math.abs(ef)) ef = q; }
    this.cobrar(clamp(x, -3.4, 3.4), clamp((l / H - .06) / .3, .05, 1.5) * 1.85, clamp(l / Math.max(60, ms) / 1.7, .25, 1), Math.abs(ef) < 7 ? 0 : ef / l * 5);
  }
  key(e) {
    if (!e || e.repeat && this.q === 'ataja') return; const k = e.code;
    if (this.q === 'ataja') { const g = { ArrowLeft: [-1.7, .7], ArrowRight: [1.7, .7], ArrowUp: [0, 1.7], ArrowDown: [0, .4], Space: [0, .9] }[k]; if (g) this.lanzarse(g[0], g[1]); return; }
    const m = this.mira, g = { ArrowLeft: [-.3, 0], ArrowRight: [.3, 0], ArrowUp: [0, .2], ArrowDown: [0, -.2] }[k];
    if (g) { m.on = true; m.x = clamp(m.x + g[0], -2.4, 2.4); m.y = clamp(m.y + g[1], .2, 1.9); } else if (k === 'Space' || k === 'Enter') this.cobrar(m.x, m.y, .7);
  }
  bot(err) {
    if (this.done) return; const R = this.rng, mal = R.f() < (err || 0);
    if (this.q === 'cobra' && this.fase === 'apunta' && this.ft > .3) this.cobrar(mal ? R.range(-3, 3) : R.range(1.2, 2.1) * (R.f() < .5 ? -1 : 1), R.range(.3, 1.6), R.range(.5, .9), R.range(-.8, .8));
    else if (this.q === 'ataja' && this.fase === 'vuelo') this.lanzarse(mal ? -this.bal.x : this.bal.x + R.range(-.3, .3), this.bal.y);
  }
  render(V) { prect(V.b, 0, 0, V.vw, V.vh, '#1d3a5c'); }
  hud(V) {
    this.btns = []; const c = V.ctx, C = this.camara(V); c.save(); c.lineJoin = c.lineCap = 'round'; this.fondo(V, c, C);
    const b = this.bal, cobra = this.q === 'cobra', rival = { camisa: this.eq[1], pant: '#1c222b', piel: SKINS[(this.semilla + 1) % SKINS.length], pelo: '#1a1410' }, me = Art.me(), yo = { camisa: me.shirt || PAL.vd, pant: '#1f3350', piel: me.skin || '#e0a878', pelo: me.hair || '#2a1a10' };
    if (cobra) {
      this.arco(c, C.D, true); this.arquero(c, C.D, rival, false); if (b && this.res) this.balon(c); this.arco(c, C.D, false);
      if (this.fase !== 'apunta') c.globalAlpha = .55;   // ya cobró: deja ver el arco
      this.persona(c, this.P(-1.15 + Math.min(1, this.fase === 'apunta' ? 0 : this.ft * 5) * .55, 0, C.B - .35), yo, { patea: this.fase === 'vuelo' ? Math.max(0, 1 - this.ft * 3) : 0, atras: true, gana: this.fiesta }); c.globalAlpha = 1;
      if (!(b && this.res)) this.balon(c); if (this.mira.on && this.fase === 'apunta') { const p = this.P(this.mira.x, this.mira.y, C.D); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(p.x, p.y, 12, 0, TAU); c.stroke(); }
      if (this._traz && this._traz.length > 1) { c.strokeStyle = '#ffffffb0'; c.lineWidth = 5; c.beginPath(); this._traz.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }
      else if (this.fase === 'apunta' && !this.mios.length) { const k = (this.t * .8) % 1, p = this.P(0, .1, C.B); c.strokeStyle = 'rgba(255,255,255,' + (.9 - k * .8).toFixed(2) + ')'; c.lineWidth = 5; c.beginPath(); c.moveTo(p.x, p.y - 26); c.lineTo(p.x + 34 * k, p.y - 26 - 110 * k); c.stroke(); }
    } else {
      const corre = this.fase === 'carrera' ? clamp(this.ft / 1.35, 0, 1) : 1;
      this.persona(c, this.P(-1.3 * (1 - corre), 0, C.B + 1.8 * (1 - corre)), rival, { paso: this.fase === 'carrera' ? this.ft * 9 : 0, patea: this.fase === 'vuelo' ? Math.max(0, 1 - this.ft * 3) : 0, lado: this.plan.avisa * corre, gana: this.res === 'gol' ? 1 : 0 });
      if (!this.res || this.res === 'ataja') { this.arquero(c, C.D, yo, true); this.balon(c); } else { this.balon(c); this.arquero(c, C.D, yo, true); } this.arco(c, C.D, false);
    }
    c.restore(); this.marcador(V, c); this.drawPops(V);
  }
  /* el cielo de la hora, la montaña con sus casas, la malla, la barra y la cancha en su material */
  fondo(V, c, C) {
    const n = Art.night(this.min), w = V.w, h = V.h, y = C.yH, S = this.semilla, g = c.createLinearGradient(0, 0, 0, y); g.addColorStop(0, n > .5 ? '#0b1530' : '#4aa3df'); g.addColorStop(1, n > .5 ? '#2a3157' : '#cfeaf5'); c.fillStyle = g; c.fillRect(0, 0, w, y + 2);
    for (let k = 0; k < 2; k++) { c.fillStyle = n > .5 ? ['#17233f', '#141d30'][k] : ['#7fa98a', '#56865a'][k]; c.beginPath(); c.moveTo(0, y); const al = [y * .52, y * .36][k]; for (let i = 0; i <= 12; i++) c.lineTo(w * i / 12, y - al * (.55 + .45 * h2(i, k + 5, S))); c.lineTo(w, y); c.fill(); }
    const cw = 17, casas = ['#c9674a', '#b5553a', '#d98a5a', '#e0c070', '#6aa3c8']; for (let f = 0; f < 3; f++) for (let i = -1; i < w / cw + 1; i++) { const r = h2(i, f, S), x = i * cw + f * 7, yy = y - 14 - f * 13 - r * 8; c.fillStyle = shade(casas[Math.floor(r * 5)], n > .5 ? -.55 : -.05); c.fillRect(x, yy, cw - 1, 16); c.fillStyle = n > .5 && h2(i, f, S + 3) > .4 ? '#ffd970' : '#2b3442'; c.fillRect(x + 5, yy + 5, 5, 5); }
    const P = [['#5aa845', '#4f9a3c'], ['#5aa845', '#4f9a3c'], ['#2f8f55', '#28824b'], ['#8d959c', '#858d94']][this.piso] || ['#5aa845', '#4f9a3c'], osc = n > .5 ? -.32 : 0; c.fillStyle = shade(P[0], osc); c.fillRect(0, y, w, h - y);
    for (let d = 2, i = 0; d < 40; d += 2, i++) if (i & 1) { const a = this.P(0, 0, d), b = this.P(0, 0, d + 2); c.fillStyle = shade(P[1], osc); c.fillRect(0, b.y, w, a.y - b.y); }
    /* la malla y la barra del barrio, detrás del arco o del que cobra */
    const F = C.D > 8 ? 15 : 22, p0 = this.P(0, 0, F), s = p0.s; for (let i = -9; i <= 9; i++) { const r = h2(i, 9, S), p = this.P(i * .95 + r * .3, 0, F), alto = this.fiesta > 0 ? Math.abs(Math.sin(this.t * 11 + i)) * .28 * s : 0; if (p.x < -20 || p.x > w + 20) continue; c.fillStyle = i & 1 ? this.eq[1] : ['#7ab800', '#56c7ff', '#ffc93c'][Math.floor(r * 3)]; c.fillRect(p.x - .2 * s, p.y - 1.35 * s - alto, .4 * s, .75 * s); c.fillStyle = SKINS[Math.floor(r * SKINS.length)]; c.beginPath(); c.arc(p.x, p.y - 1.52 * s - alto, .15 * s, 0, TAU); c.fill(); }
    c.fillStyle = n > .5 ? '#24304a' : '#e9eef2'; c.fillRect(0, p0.y - .75 * s, w, .75 * s); c.fillStyle = PAL.vd; c.fillRect(0, p0.y - .75 * s, w, .1 * s);
    c.strokeStyle = '#ffffff40'; c.lineWidth = 1; c.beginPath(); for (let x = 0; x < w; x += Math.max(9, .5 * s)) { c.moveTo(x, p0.y - 3.2 * s); c.lineTo(x, p0.y - .75 * s); } c.stroke();
    /* las líneas: la de gol, el área y el punto */
    c.strokeStyle = '#ffffffd0'; const L = (x0, d0, x1, d1) => { const a = this.P(x0, 0, d0), b = this.P(x1, 0, d1); c.lineWidth = Math.max(1.5, .07 * Math.min(a.s, b.s)); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); };
    const dir = C.B > C.D ? 1 : -1, dA = C.D + dir * 5; L(-9, C.D, 9, C.D); L(-5, C.D, -5, dA); L(5, C.D, 5, dA); L(-5, dA, 5, dA); const p = this.P(0, 0, C.B); c.fillStyle = '#ffffffd0'; c.beginPath(); c.ellipse(p.x, p.y, .14 * p.s, .05 * p.s, 0, 0, TAU); c.fill();
  }
  arco(c, D, red) {
    const a = this.P(-2.5, 0, D), b = this.P(-2.5, 2, D), d = this.P(2.5, 2, D), e = this.P(2.5, 0, D);
    if (red) { const g = this.res === 'gol' ? Math.max(0, .5 - this.ft) * 10 : 0, N = (x, y) => { const q = this.P(x, y, D + 1.1); return [q.x + Math.sin(y * 9 + this.t * 30) * g, q.y]; }; c.strokeStyle = '#ffffff70'; c.lineWidth = 1; c.beginPath(); for (let i = -10; i <= 10; i++) { c.moveTo(...N(i / 4, 0)); c.lineTo(...N(i / 4, 1.8)); } for (let j = 0; j <= 7; j++) { c.moveTo(...N(-2.5, j * .257)); c.lineTo(...N(2.5, j * .257)); } for (const [p, x, y] of [[a, -2.5, 0], [b, -2.5, 1.8], [d, 2.5, 1.8], [e, 2.5, 0]]) { c.moveTo(p.x, p.y); c.lineTo(...N(x, y)); } c.stroke(); return; }
    c.lineWidth = Math.max(4, .11 * a.s) + 3; c.strokeStyle = '#0a234255'; for (let k = 0; k < 2; k++) { c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.lineTo(d.x, d.y); c.lineTo(e.x, e.y); c.stroke(); c.lineWidth = Math.max(4, .11 * a.s); c.strokeStyle = '#fff'; }
  }
  /* el balón: por el aire con su curva; después, a la red, rebotado o de largo */
  balon(c) {
    const C = this.C, b = this.bal; let x = 0, y = .11, d = C.B, gir = 0;
    if (b) { const k = b.k, r = this.res, t = this.ft; x = b.x * k + b.ef * 4 * k * (1 - k) * .8; y = .11 + (b.y - .11) * k + (.5 - b.f * .3) * 4 * k * (1 - k); d = C.B + (C.D - C.B) * k; gir = this.t * 14;
      if (r) { const s = C.D > C.B ? 1 : -1; if (r === 'gol') { d += s * Math.min(.9, t * 5); y = Math.max(.11, b.y - 5 * t * t); if (s < 0) d = Math.max(3.4, d); } else if (r === 'fuera') { d += s * t * 6; if (d < 1.2) return; } else { d -= s * t * 3.2; x += (r === 'ataja' ? Math.sign(b.x - this.arq.x || 1) : -Math.sign(b.x)) * t * 1.6; y = Math.max(.11, b.y + 1.4 * t - 5 * t * t); } } }
    const so = this.P(x, 0, d), p = this.P(x, y, d), R = Math.max(4, .15 * p.s); c.fillStyle = '#0a234240'; c.beginPath(); c.ellipse(so.x, so.y, R, R * .35, 0, 0, TAU); c.fill();
    c.save(); c.translate(p.x, p.y); c.rotate(gir); c.fillStyle = '#fff'; c.strokeStyle = '#1c222b'; c.lineWidth = Math.max(1, R * .1); c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#1c222b'; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; c.beginPath(); c.arc(Math.cos(a) * R * .72, Math.sin(a) * R * .72, R * .2, 0, TAU); c.fill(); } c.beginPath(); c.arc(0, 0, R * .28, 0, TAU); c.fill(); c.restore();
  }
  arquero(c, D, ropa, atras) { const a = this.arq, q = a.k * Math.min(1, Math.abs(a.tx) / 1.2), p = this.P(a.x, 0, D); this.persona(c, p, Object.assign({}, ropa, { camisa: atras ? '#ffc93c' : '#39d0c8', guante: 1 }), { vuela: q * Math.sign(a.tx || 1), alto: a.k * Math.max(0, a.ty - .7), atras, espera: a.k < .1, gana: atras && this.res === 'ataja' ? 0 : 0 }); }
  /* una persona de 1,7 m en su sitio: brazos, piernas, camiseta y cabeza; corre, patea, se lanza y celebra */
  persona(c, p, r, o = {}) {
    const s = p.s, u = (x, y) => [x * s, -y * s], tr = (w, col, pts) => { c.strokeStyle = col; c.lineWidth = w * s; c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(...u(...q)) : c.moveTo(...u(...q))); c.stroke(); };
    c.fillStyle = '#0a234238'; c.beginPath(); c.ellipse(p.x, p.y, .42 * s, .1 * s, 0, 0, TAU); c.fill(); c.save(); c.translate(p.x, p.y);
    const v = o.vuela || 0, sal = o.gana > 0 ? Math.abs(Math.sin(this.t * 10)) * .18 : 0, bob = o.espera ? Math.sin(this.t * 6) * .03 : 0; c.translate(0, -((o.alto || 0) * .75 + sal) * s); if (v) { c.translate(0, -.75 * s); c.rotate(v * 1.25); c.translate(0, .75 * s); } if (o.lado) c.rotate(o.lado * .16);
    const z = Math.sin(o.paso || 0) * .28, k = o.patea || 0, ca = .82 + bob; tr(.15, r.piel, [[-.1, ca], [-.14 - z * .5 - (o.espera ? .08 : 0), .42], [-.16 - z, .06]]); tr(.15, r.piel, [[.1, ca], [.14 + z * .5 + k * .1, .42 + k * .12], [.16 + z + k * .28, .06 + k * .42]]);
    tr(.12, '#f4f4f4', [[-.16 - z, .22], [-.16 - z, .05]]); tr(.12, '#f4f4f4', [[.16 + z + k * .28, .22 + k * .36], [.16 + z + k * .28, .05 + k * .42]]); tr(.24, r.pant, [[-.08, ca], [-.1, .64]]); tr(.24, r.pant, [[.08, ca], [.1, .64]]);
    const h = 1.32 + bob, br = o.gana > 0 || v ? [[.24, h], [.34, 1.62], [.3, 1.95]] : o.espera ? [[.24, h], [.5, 1.12], [.62, 1.38]] : [[.24, h], [.36, 1.08 + z * .3], [.34, .86 + z]]; for (const m of [-1, 1]) { tr(.13, r.piel, br.map(q => [q[0] * m, q[1]])); tr(.16, r.camisa, br.slice(0, 2).map(q => [q[0] * m, q[1]])); if (r.guante) { c.fillStyle = '#fff'; c.beginPath(); c.arc(br[2][0] * m * s, -br[2][1] * s, .1 * s, 0, TAU); c.fill(); } }
    tr(.42, r.camisa, [[0, 1.2 + bob], [0, .98 + bob]]); if (o.atras) { c.fillStyle = '#ffffffd8'; c.fillRect(-.05 * s, -1.24 * s, .1 * s, .24 * s); }
    c.fillStyle = r.piel; c.beginPath(); c.arc(0, -(1.6 + bob) * s, .155 * s, 0, TAU); c.fill(); c.fillStyle = r.pelo; c.beginPath(); if (o.atras) c.arc(0, -(1.62 + bob) * s, .165 * s, 0, TAU); else c.arc(0, -(1.63 + bob) * s, .165 * s, Math.PI, TAU); c.fill(); c.restore();
  }
  marcador(V, c) {
    const y = V.h - 92, w = Math.min(V.w - 24, 380), x = (V.w - w) / 2; c.fillStyle = '#0a2342e0'; c.fillRect(x, y, w, 58); if (this.guia && (this.tanda < 2 || this.tanda >= 5) && this.fase !== 'res') V.text(this.guia, V.w / 2, y - 14, { size: 13.5, align: 'center', color: '#fff', stroke: '#0a2342', sw: 4 }); const n = Math.max(5, this.tanda), i0 = Math.max(0, n - 5);
    [['Tú', this.mios, PAL.vd1, this.yo], [this.eq[0], this.suyos, '#ffb48a', this.el]].forEach(([t, L, col, g], f) => { const yy = y + 21 + f * 25; V.text(t, x + 10, yy, { size: 15, color: '#fff' }); V.text(String(g), x + w - 14, yy, { size: 18, align: 'right', color: col }); for (let i = 0; i < 5; i++) { const v = L[i0 + i], X = x + w - 134 + i * 21; c.beginPath(); c.arc(X, yy - 5, 7, 0, TAU); c.fillStyle = v == null ? '#ffffff22' : v ? '#7ac943' : '#e0523f'; c.fill(); if (v != null) V.text(v ? '✓' : '✕', X, yy - 1, { size: 11, align: 'center', color: '#fff' }); } });
  }
}
JE.MGCancha = MGCancha;

class ModoCancha extends ModeSub {
  constructor(role, turno, opt) {
    super(role, turno, opt); this.clock = [9 * 60, 16 * 60, 19 * 60 + 30][turno - 1] || 600; const S = this.sub = new MGCancha(this, { nivel: turno, piso: [3, 1, 2][turno - 1] || 1, clock0: this.clock }); this.view = S.view;
    this.goal('Gana la tanda', true, () => S.gano, () => S.yo + ' a ' + S.el); this.goal('Ataja 2 cobros', false, () => S.atajadas >= 2, () => S.atajadas + '/2'); this.goal('Mete uno al ángulo', false, () => S.golazos >= 1, () => S.golazos + '/1');
  }
}
JE.modos.registrar({ id: 'cancha', name: 'La Tanda del Barrio', cls: ModoCancha, emoji: '⚽', niveles: ['La placa', 'La grama', 'La final'],
  desc: 'Cinco cobros por lado contra el equipo del barrio: cobra con efecto y ataja leyendo el cuerpo del rival.',
  how: ['Para cobrar, desliza desde el balón hacia el arco: más largo, más alto; más rápido, más fuerte.', 'Si el trazo va en curva, el balón lleva efecto y confunde al arquero.', 'Para atajar, mira hacia dónde se inclina quien cobra y toca el punto del arco adonde va el balón.'] });
LOGROS.push({ id: 'copabarrios', name: 'Copa de los Barrios', desc: 'Gana la tanda en 8 canchas distintas del valle', icon: 'estrella', test: S => !!(S.canchas && S.canchas.ids && S.canchas.ids.length >= 8) });
(function () {
  const _act = ModeUsuarioR.prototype.actions;
  ModeUsuarioR.prototype.actions = function () {
    const a = _act.call(this); if (!this.free || this.sub || this.sitting || !this.ride || this.mirador || this.net || (typeof Paseo !== 'undefined' && Paseo.on(this))) return a;
    if (this.ride.p.v > this.ride.stats_().max * .4) return a; const c = Canchas.cerca(this); if (c) a.push({ id: 'cancha', icon: 'estrella', label: '⚽ Jugar', fn: () => Canchas.jugar(this, c) }); return a;
  };
  if (typeof HUD21 !== 'undefined' && !HUD21.CTX.includes('cancha')) HUD21.CTX.splice(1, 0, 'cancha');
  if (typeof ICO21 !== 'undefined') ICO21.cancha = 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18 M12 8l4 3-1.5 5h-5L8 11z M12 3v5 M16 11l5-1 M8 11l-5-1 M14.500 16l3 3 M9.500 16l-3 3';
  /* un aviso flotante sobre las canchas cercanas: se sabe que se juegan antes de llegar */
  const _hl = Ride.prototype.hudLife;
  Ride.prototype.hudLife = function (V, sx, sy, W) {
    _hl.call(this, V, sx, sy, W); const M = this.mode; if (!M || !M.free || M.net || !W || this.big || (window.ENCICLA3D && ENCICLA3D.activo)) return; const P = this.p, D = Canchas.d();
    for (const k of Canchas.lista()) { if (Math.abs(k.x - P.x) > 170 * WK || Math.abs(k.y - P.y) > 170 * WK) continue; const q = W(k.x, k.y); if (q.x < 20 || q.x > V.w - 20 || q.y < 80 || q.y > V.h - 60) continue; const yb = q.y + Math.sin((M.t || 0) * 3 + k.i) * 3; Signos.dib(V.ctx, 'cancha', q.x, yb, 30); if (D.ids.includes(k.id)) V.text('🏆', q.x + 20, yb + 5, { size: 15, align: 'center' }); }
  };
  if (typeof Hoy !== 'undefined') Hoy.fuentes.push((M, add) => {
    const P = M.ride.p, D = Canchas.d(); let b = null, bd = 2500 * PXM; for (const c of Canchas.lista()) { if (D.ids.includes(c.id)) continue; const d = dist(c.x, c.y, P.x, P.y); if (d < bd) { bd = d; b = c; } }
    if (b) add('descubrir', '⚽', 'Reta a ' + Canchas.equipo(b.i)[0] + ' en su cancha', b.x, b.y, { aqui: () => Canchas.jugar(M, b) });
  });
})();
