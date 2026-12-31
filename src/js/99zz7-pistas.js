/* =====================================================================
   TUS CARRERAS Y LAS HISTORIAS CON AMIGOS
   1) El editor: se toca el mapa para poner la salida, los puntos de paso y la meta, y la pista sigue las calles de verdad. Se
      eligen vueltas, vehículo, rival, hora y clima, se prueba, se guarda y se comparte con un código (PISTA1…).
   2) ModePista corre cualquier pista: contra el juego o en red, con los amigos de la sala.
   3) Historias con amigos (contenido/guion/amigos.json): repartirse los encargos, reunirse en un lugar y decidir votando. Quien
      crea la sala lleva la cuenta de los pasos. También se pueden jugar en solitario.
   Guarda en Save.data.pistas la lista de las propias y las recibidas.
   ===================================================================== */
const Pistas = JE.pistas = {
  FIJAS: [
    { n: 'Vuelta al estadio', p: [[6.2546, -75.5893], [6.2465, -75.5923], [6.2424, -75.5893], [6.2508, -75.5846]], v: 2, veh: 'bike', r: 2, h: 960, c: 'normal' },
    { n: 'Del río a la plaza', p: [[6.2447, -75.5785], [6.2430, -75.5765], [6.2457, -75.5716], [6.2489, -75.5680], [6.2523, -75.5683]], v: 1, veh: 'bike', r: 1, h: 480, c: 'normal' },
    { n: 'Ruta del conocimiento', p: [[6.2610, -75.5770], [6.2668, -75.5690], [6.2702, -75.5662], [6.2770, -75.5640]], v: 1, veh: 'bike', r: 2, h: 420, c: 'sincarro' },
    { n: 'Noche del sur', p: [[6.1997, -75.5785], [6.1860, -75.5800], [6.1715, -75.5860]], v: 1, veh: 'bike', r: 3, h: 1170, c: 'normal' },
    { n: 'Aguacero en Belén', p: [[6.2314, -75.5995], [6.2380, -75.5920], [6.2369, -75.5820]], v: 1, veh: 'bike', r: 2, h: 900, c: 'lluvia' }
  ],
  HORAS: [[420, 'Mañana'], [780, 'Mediodía'], [1080, 'Tarde'], [1260, 'Noche']], CLIMA: [['normal', 'Despejado'], ['lluvia', 'Aguacero'], ['sincarro', 'Sin carros'], ['pico', 'Hora pico']], RIV: ['Sin rival', 'Tranquilo', 'Veloz', 'Turbo'],
  d() { const S = Save.data; if (!Array.isArray(S.pistas)) S.pistas = []; return S.pistas; },
  limpia(o) {   // lo que llega de un código o de la red se revisa campo por campo
    if (!o || !Array.isArray(o.p)) return null; const p = o.p.slice(0, 12).filter(q => Array.isArray(q) && isFinite(q[0]) && isFinite(q[1])).map(q => [+(+q[0]).toFixed(5), +(+q[1]).toFixed(5)]).filter(q => { const g = geoP(q[0], q[1]); return g.x > 0 && g.y > 0 && g.x < MW * TS && g.y < MH * TS; }); if (p.length < 2) return null;
    const V = JE.vehiculos.libres().map(v => v.id); return { n: String(o.n || 'Pista').replace(/[<>]/g, '').slice(0, 28), p, v: clamp(o.v | 0, 1, 5), veh: V.includes(o.veh) ? o.veh : 'bike', r: clamp(o.r | 0, 0, 3), h: clamp(o.h | 0, 0, 1439), c: this.CLIMA.some(c => c[0] === o.c) ? o.c : 'normal', b: o.b ? 1 : 0 };
  },
  codigo(t) { return 'PISTA1.' + b64u.enc(new TextEncoder().encode(JSON.stringify(t))); },
  leer(s) { const m = String(s || '').slice(0, 5000).match(/PISTA1\.([A-Za-z0-9_-]{10,2400})/); if (!m) return null; try { return this.limpia(JSON.parse(new TextDecoder().decode(b64u.dec(m[1])))); } catch (e) { return null; } },
  xy(q) { const g = geoP(q[0], q[1]), o = JE.map.nearestOpen(Math.floor(g.x / TS), Math.floor(g.y / TS), false); return { x: o.x * TS + TS / 2, y: o.y * TS + TS / 2 }; },
  correr(t, o) { UI.closeModal(); if (PlanRed.on) { PlanRed.on = false; cancelAnimationFrame(PlanRed.raf); $('#planR').hidden = true; } if (Game.mode) Game.stop(); Snd.init(); Snd.resume(); Game.start('pista', clamp(t.r || 1, 1, 3), Object.assign({ seed: (Date.now() ^ 0x71ab) >>> 0, nov: NOVEDADES.find(n => n.id === t.c) || NOVEDADES[0], comp: { pista: t } }, o || {})); },
  guardar(t) { const L = this.d(), i = L.findIndex(x => x.n === t.n); if (i >= 0) L[i] = t; else { L.unshift(t); if (L.length > 30) L.pop(); } Save.data.flags.pista = 1; Save.save(); },
  desc(t) { const v = VEHICULOS[t.veh]; return `${v ? v.icon : '🚲'} ${t.p.length} puntos · ${t.v} ${t.v === 1 ? 'vuelta' : 'vueltas'} · ${t.r ? 'rival ' + this.RIV[t.r].toLowerCase() : 'contra el reloj'}${Marcas.fila(t)}`; },
  menu() {
    const L = this.d(), fila = (t, k, i) => `<div class="pzF"><button data-pz="${k}${i}"><b>${esc(t.n)}</b><small>${esc(this.desc(t))}</small></button>${k === 'm' ? `<button class="btn sm gh" data-pe="${i}" aria-label="Editar">✏️</button><button class="btn sm gh" data-ps="${i}" aria-label="Compartir">📤</button><button class="btn sm gh" data-pd="${i}" aria-label="Borrar">✕</button>` : ''}</div>`;
    UI.modal(`<h2>🏁 Tus carreras</h2><div class="col"><button class="btn pri" id="pzN">✏️ Crear una carrera</button></div>${L.length ? '<p class="pag" style="margin-top:12px">Mis pistas</p>' + L.map((t, i) => fila(t, 'm', i)).join('') : ''}<p class="pag" style="margin-top:12px">Bajadas de barrio</p>${Marcas.BAJADAS.map((t, i) => fila(t, 'b', i)).join('')}<p class="pag" style="margin-top:12px">Pistas del valle</p>${this.FIJAS.map((t, i) => fila(t, 'f', i)).join('')}
      <p class="pag" style="margin-top:12px">¿Te mandaron un código?</p><div class="row" style="gap:8px"><input class="txtin" id="pzC" placeholder="PISTA1…" style="flex:1;min-width:0"><button class="btn sm" id="pzA">Abrir</button></div><div class="col" style="margin-top:12px"><button class="btn gh" id="pzX">Cerrar</button></div>`, () => {
      $('#pzX').onclick = () => UI.closeModal(); $('#pzN').onclick = () => { UI.closeModal(); this.editar(null); }; $$('[data-pz]').forEach(b => b.onclick = () => this.correr(({ m: L, f: this.FIJAS, b: Marcas.BAJADAS })[b.dataset.pz[0]][+b.dataset.pz.slice(1)])); $$('[data-pe]').forEach(b => b.onclick = () => { UI.closeModal(); this.editar(L[+b.dataset.pe]); }); $$('[data-ps]').forEach(b => b.onclick = () => this.compartir(L[+b.dataset.ps]));
      $$('[data-pd]').forEach(b => b.onclick = () => UI.confirm('¿Borrar la pista ' + L[+b.dataset.pd].n + '?', () => { L.splice(+b.dataset.pd, 1); Save.save(); this.menu(); })); $('#pzA').onclick = () => { const t = this.leer($('#pzC').value); if (!t) { Snd.sfx('bad'); return UI.toast('Ese código no es de una pista'); } this.guardar(t); Snd.sfx('star'); UI.toast('Pista guardada: ' + t.n); this.menu(); };
    });
  },
  compartir(t) { UI.share('🏁 Corre mi pista «' + t.n + '» en Juega EnCicla. Ábrela en Tus carreras con este código: ' + this.codigo(t)); },

  /* ---------- el editor, sobre el mapa de la planeación ---------- */
  editar(t) { this.E = t ? JSON.parse(JSON.stringify(t)) : { n: 'Mi carrera', p: [], v: 1, veh: 'bike', r: 2, h: 480, c: 'normal' }; this.tramos = []; PlanRed.abrir('pista'); if (this.E.p.length) { const a = this.xy(this.E.p[0]); PlanRed.cx = a.x; PlanRed.cy = a.y; PlanRed.z = .05; this.trazo(); } PlanRed.barra(); if (!t) UI.toast('Toca el mapa: el primer punto es la salida'); },
  trazo() { const P = this.E.p.map(q => this.xy(q)), C = this.E.v > 1 && P.length > 2 ? P.concat([P[0]]) : P; this.tramos = []; this.km = 0; for (let i = 1; i < C.length; i++) { const r = PlanRed.camino(C[i - 1], C[i]); if (!r) return i; this.tramos.push(r.p); this.km += r.km; } if (this.E.v > 1) this.km *= this.E.v; return 0; },
  poner(x, y) {
    const E = this.E; if (E.p.length >= 12) { Snd.sfx('bad'); return UI.toast('Máximo 12 puntos'); } const o = JE.map.nearestOpen(Math.floor(x / TS), Math.floor(y / TS), false); if (!o) return; const px = o.x * TS + TS / 2, py = o.y * TS + TS / 2;
    if (E.p.length) { const a = this.xy(E.p[E.p.length - 1]), d = dist(a.x, a.y, px, py) * M_PER_PX; if (d < 80 || d > 3500) { Snd.sfx('bad'); return UI.toast(d < 80 ? 'Muy cerca del punto anterior' : 'Muy lejos: pon un punto antes'); } } E.p.push([+(VM.latN - py / TS / VM.ky).toFixed(5), +(VM.lon0 + px / TS / VM.kx).toFixed(5)]);
    if (this.trazo()) { E.p.pop(); this.trazo(); Snd.sfx('bad'); return UI.toast('No hay calles para llegar ahí'); } Snd.sfx('ok'); PlanRed.sucio = true; PlanRed.barra();
  },
  opciones() {
    const E = this.E, V = JE.vehiculos.libres(), S = (k, L) => `<div class="seg wrap">${L.map(([v, n]) => `<button data-po="${k}" data-v="${v}" class="${String(E[k]) === String(v) ? 'on' : ''}">${n}</button>`).join('')}</div>`, nom = () => { const i = $('#poN'); if (i) E.n = (i.value || 'Mi carrera').replace(/[<>]/g, '').trim().slice(0, 28) || 'Mi carrera'; };
    UI.modal(`<h2>Las reglas</h2><p class="pag">Nombre</p><input class="txtin" id="poN" maxlength="28" value="${esc(E.n)}"><p class="pag">Vueltas</p>${S('v', [1, 2, 3, 4, 5].map(v => [v, v]))}<p class="pag">Vehículo</p>${S('veh', V.map(v => [v.id, v.icon + ' ' + esc(v.n)]))}<p class="pag">Rival</p>${S('r', this.RIV.map((n, i) => [i, n]))}<p class="pag">Hora</p>${S('h', this.HORAS)}<p class="pag">Clima y calles</p>${S('c', this.CLIMA)}<div class="col" style="margin-top:12px"><button class="btn pri" id="poX">Listo</button></div>`, () => {
      $$('[data-po]').forEach(b => b.onclick = () => { nom(); const k = b.dataset.po; E[k] = k === 'veh' || k === 'c' ? b.dataset.v : +b.dataset.v; Snd.sfx('tap'); this.opciones(); }); $('#poX').onclick = () => { nom(); UI.closeModal(); this.trazo(); PlanRed.sucio = true; PlanRed.barra(); };
    });
  }
};

/* el mapa de la planeación aprende el modo «pista» */
(function () {
  const R = PlanRed, _toque = R.toque, _barra = R.barra, _dib = R.dibuja;
  R.toque = function (sx, sy) { if (this.modo !== 'pista') return _toque.apply(this, arguments); Pistas.poner(this.cx + (sx - this.w / 2) / this.z, this.cy + (sy - this.h / 2) / this.z); };
  R.barra = function () {
    if (this.modo !== 'pista') return _barra.apply(this, arguments); const E = Pistas.E; if (!E) return; this.capa = ''; $('#prCapas').innerHTML = ''; const ok = E.p.length >= 2;
    $('#prTop').innerHTML = `<button class="x" id="prX" aria-label="Salir">✕</button><div class="st gr"><b>${esc(E.n)}</b><small>${E.p.length < 2 ? (E.p.length ? 'Ahora toca el siguiente punto' : 'Toca la salida en el mapa') : (Pistas.km || 0).toFixed(1).replace('.', ',') + ' km · ' + esc(Pistas.desc(E))}</small></div>`; $('#prX').onclick = () => { this.cerrar(); Pistas.menu(); };
    $('#prNav').innerHTML = [['u', '↩️', 'Deshacer', E.p.length], ['o', '⚙️', 'Reglas', 1], ['p', '▶️', 'Probar', ok], ['g', '💾', 'Guardar', ok], ['s', '📤', 'Compartir', ok]].map(([k, i, n, a]) => `<button data-pn="${k}" ${a ? '' : 'disabled style="opacity:.4"'}><b>${i}</b>${n}</button>`).join('');
    $$('[data-pn]').forEach(b => b.onclick = () => { const k = b.dataset.pn; Snd.sfx('tap'); if (k === 'u') { E.p.pop(); Pistas.trazo(); this.sucio = true; this.barra(); } else if (k === 'o') Pistas.opciones(); else { const t = Pistas.limpia(E); if (!t) return; if (k !== 's') Pistas.guardar(t); if (k === 'p') Pistas.correr(t); else if (k === 'g') { Snd.sfx('star'); UI.toast('Guardada en Tus carreras'); } else Pistas.compartir(t); } });
  };
  R.dibuja = function () {
    _dib.apply(this, arguments); if (this.modo !== 'pista' || !Pistas.E) return; const c = $('#prCv').getContext('2d'), z = this.z, X = x => (x - this.cx) * z + this.w / 2, Y = y => (y - this.cy) * z + this.h / 2, P = Pistas.E.p.map(q => Pistas.xy(q)); c.lineJoin = c.lineCap = 'round';
    for (const [an, col] of [[11, '#0a2342'], [6, '#ff2fb3']]) for (const t of Pistas.tramos) { c.strokeStyle = col; c.lineWidth = an; c.beginPath(); for (let i = 0; i < t.length; i += 2) i ? c.lineTo(X(t[i]), Y(t[i + 1])) : c.moveTo(X(t[i]), Y(t[i + 1])); c.stroke(); }
    P.forEach((p, i) => { const x = X(p.x), y = Y(p.y), fin = i === P.length - 1 && i > 0 && Pistas.E.v === 1; c.fillStyle = i === 0 ? '#9bd341' : fin ? '#ffffff' : '#ffc93c'; c.strokeStyle = '#0a2342'; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 15, 0, TAU); c.fill(); c.stroke(); this.txt(c, i === 0 ? '🚩' : fin ? '🏁' : String(i), x, y + 6, 15, '#0a2342'); });
  };
})();

/* ---------- la carrera en una pista propia ---------- */
class ModePista extends ModeCarrera {
  constructor(role, T, opt) {
    super(role, T, Object.assign({}, opt, { n: 1, zona: 'centro' })); const t = this.pista = Pistas.limpia((opt.comp || {}).pista) || Pistas.FIJAS[(T - 1) % Pistas.FIJAS.length], P = t.p.map(q => Pistas.xy(q)), M = JE.map, R = this.ride;
    const nom = p => { const s = M.stations.find(s => dist(s.x, s.y, p.x, p.y) < 60 * WK); return s ? s.name : M.barrioAt(p.x, p.y) || 'Punto'; }; this.pts = []; for (let v = 0; v < t.v; v++) { for (let i = 1; i < P.length; i++) this.pts.push({ x: P[i].x, y: P[i].y, r: 20 * WK, name: nom(P[i]) }); if (t.v > 1) this.pts.push({ x: P[0].x, y: P[0].y, r: 20 * WK, name: 'Vuelta ' + (v + 1) }); }
    const f = this.pts[this.pts.length - 1]; f.meta = true; f.name = 'Meta'; this.np = this.pts.length - 1; this.clock = t.h; let L = 0; for (let i = 0; i < this.pts.length; i++) { const a = i ? this.pts[i - 1] : P[0]; L += dist(a.x, a.y, this.pts[i].x, this.pts[i].y); } this.limit = Math.max(240, L / (14 * WK));
    R.p.x = P[0].x; R.p.y = P[0].y; R.p.a = Math.atan2(P[1].y - P[0].y, P[1].x - P[0].x); R.cam.x = R.p.x; R.cam.y = R.p.y; if (t.veh !== 'bike') R.setVeh(t.veh); if (!this.net && !t.r) { this.opps = []; R.opps = []; }
    this.opps.forEach((o, k) => { o.x = o.tx = P[0].x + (3 + k * 3) * WK; o.y = o.ty = P[0].y + (k + 1) * 2 * WK; o.a = R.p.a; }); this.idx = 0; this.place(); const ganar = this.opps.length > 0; this.goals = [];
    this.goal(ganar ? 'Gana la carrera' : 'Completa la pista', true, () => ganar ? this.won : this.myT != null, () => this.myT != null ? this.myT.toFixed(1) + ' s' : 'en carrera'); this.goal('Pasa por los ' + this.pts.length + ' puntos', false, () => this.idx >= this.pts.length, () => this.idx + '/' + this.pts.length); this.goal('Máx. 1 choque y 0 en rojo', false, () => R.stats.crashes <= 1 && R.stats.reds === 0, () => R.stats.crashes + ' choques · ' + R.stats.reds + ' rojos'); this.coach = 'Sigue la línea hasta el punto 1.'; Marcas.preparar(this);
  }
  tick(dt) { super.tick(dt); Marcas.paso(this, dt); const p = this.pts[this.idx]; if (this.medalla && this.t < 6) { this.coach = this.avisoB; return; } this.coach = p ? (p.meta ? '¡Última! Llega a la meta' : 'Punto ' + (this.idx + 1) + ' de ' + (this.np + 1) + ': ' + p.name) : ''; }
  reach() { const p = this.pts[this.idx]; super.reach(); Marcas.corte(this); if (p && !p.meta && this.ride.stamp) this.ride.stamp.title = 'PUNTO ' + this.idx + ' DE ' + (this.np + 1); }
  hud2(V) { if (this.opps.length) return super.hud2(V); if (this.countdown > 0) { const n = Math.ceil(this.countdown); V.text(n > 0 ? String(n) : '¡YA!', V.w / 2, V.h * .42, { size: 120, align: 'center', color: PAL.amb, stroke: PAL.az, sw: 10 }); } else V.text('⏱ ' + (this.myT != null ? this.myT : this.t).toFixed(1).replace('.', ',') + ' s' + (this.medalla ? ' · oro ' + Marcas.seg(this.medalla[2]) : '') + ' · ' + this.idx + '/' + (this.np + 1), 10, V.h - 20, { size: 13, color: PAL.vd1, bg: '#0a2342dd', pad: 4, body: true }); }
}
JE.modos.registrar({ id: 'pista', name: 'Tu carrera', cls: ModePista, emoji: '🏁', icon: 'usuario', niveles: ['Tranquila', 'Veloz', 'Turbo'], menu: false, vista: 'Mapa · carrera', desc: 'Corre las pistas que crean los jugadores.', how: ['Sigue la línea de punto en punto.', 'Las ciclorrutas son más rápidas.', 'Llega primero a la meta.'] });

/* ---------- historias con amigos ---------- */
COMP.pista = { name: 'Tu carrera', desc: 'Corran una pista creada por ustedes.' };
COMP.historia = { name: 'Historias', desc: 'Una aventura en equipo: repártanse los encargos, reúnanse y decidan votando.' };
const HistAmigos = () => (GUION.amigos && GUION.amigos.historias) || [];
class ModeHistoria extends ModeLibreRed {
  constructor(role, T, opt) {
    super(role, T, opt); const H = this.H = HistAmigos().find(h => h.id === (opt.comp || {}).h) || HistAmigos()[0], a = this.sitio(H.inicio), R = this.ride, k = this.myId(); this.ride.markers = []; this.paso = -1; this.val = null; this.hits = {}; this.on = {}; this.votos = {}; this.ganada = false; this.hechos = 0;
    const o = JE.map.nearestOpen(Math.floor(a.x / TS) + k * 2, Math.floor(a.y / TS) + 2, false); R.p.x = o.x * TS + TS / 2; R.p.y = o.y * TS + TS / 2; R.cam.x = R.p.x; R.cam.y = R.p.y; for (const p of this.peers) { p.x = p.tx = R.p.x + 8 * WK; p.y = p.ty = R.p.y; }
    this.goals = []; this.goal('Terminen «' + H.t + '»', true, () => this.ganada, () => Math.max(0, this.paso) + '/' + H.pasos.length); this.goal('Sin choques graves', false, () => R.stats.crashes <= 2, () => R.stats.crashes + ' choques'); this.goal('Que sobre un minuto', false, () => this.ganada && this.sobra >= 60, () => ''); this.coach = H.intro; this.left = 9e3; this.espera = JE.headless ? .1 : 5;
  }
  sitio(id) { const L = LM[id], o = JE.map.nearestOpen(Math.floor(L.x + L.w / 2), Math.floor(L.y + L.h) + 3, false); return { x: o.x * TS + TS / 2, y: o.y * TS + TS / 2, name: L.name.split(' · ')[0] }; }
  jefe() { return !this.net || Net.role === 'host'; }
  todos() { return [this.myId()].concat(this.peers.filter(p => !p.gone).map(p => p.id)); }
  irA(n) {
    const S = this.H.pasos[n], R = this.ride; this.paso = n; R.markers = []; R.target = null; R.way = null; this.hits = {}; this.on = {}; this.votos = {}; if (!S) { this.ganada = true; this.sobra = this.left; return this.finish(); } if (S.seg) this.left = S.seg + (n ? Math.min(120, this.left > 5e3 ? 0 : this.left) : 0);
    if (S.k === 'repartir') { this.mk = S.lugares.map(([id, n], i) => { const q = this.sitio(id); return R.marker({ x: q.x, y: q.y, r: 16, col: PAL.amb, label: n + ' · ' + q.name, enter: () => this.coger(i, this.myId()) }); }); this.guia(); }
    else if (S.k === 'juntos') { const q = this.sitio(S.lugar); this.mk = [R.marker({ x: q.x, y: q.y, r: 26, col: '#ff2fb3', label: q.name, enter() { } })]; R.target = this.mk[0]; } else { this.vt = 22; this.votar(S); }
    this.coach = S.txt; if (JE.ui) JE.ui.toast(this.H.ic + ' ' + S.txt); R.gpsT = 0; if (this.net && this.jefe()) Net.send({ t: 'hs', p: n, v: this.val });
  }
  guia() { const P = this.ride.p, L = this.mk.filter((m, i) => !this.hits[i]); L.sort((a, b) => dist(a.x, a.y, P.x, P.y) - dist(b.x, b.y, P.x, P.y)); this.ride.target = L[this.net ? this.myId() % Math.max(1, L.length) : 0] || null; }
  coger(i, quien) {
    if (this.hits[i] || !this.mk || !this.mk[i]) return; this.hits[i] = 1; const m = this.mk[i]; this.ride.removeMarker(m); this.score += 40; Snd.sfx('star'); if (quien === this.myId()) { this.ride.float('✓ ' + m.label.split(' · ')[0], PAL.vd1); if (this.net) Net.send({ t: 'hc', p: this.paso, i }); } else { const o = this.peers.find(p => p.id === quien); if (o && JE.ui) JE.ui.toast(o.name + ': ' + m.label.split(' · ')[0]); } this.guia();
    if (this.jefe() && Object.keys(this.hits).length >= this.mk.length) this.irA(this.paso + 1);
  }
  votar(S) { if (JE.headless) { this.votos[this.myId()] = 0; return; } const n = this.paso, pon = i => { this.votos[this.myId()] = i; if (this.net) Net.send({ t: 'hv', p: n, o: i }); Snd.sfx('ok'); UI.closeModal(); if (this.net) UI.toast('Votaste: ' + S.op[i][0]); }; UI.modal(`<h2>${this.H.ic} Decidan</h2><p>${esc(S.txt)}</p><div class="col">${S.op.map((o, i) => `<button class="btn ${i ? '' : 'pri'}" data-hv="${i}">${esc(o[0])}</button>`).join('')}</div>`, () => $$('[data-hv]').forEach(b => b.onclick = () => pon(+b.dataset.hv))); }
  msg(m) {
    const de = m.from | 0; if (m.t === 'hs' && !de && !this.jefe()) { const n = m.p | 0; if (typeof m.v === 'string') this.val = m.v.slice(0, 20); if (!$('#modal').hidden && $('[data-hv]')) UI.closeModal(); if (n !== this.paso && n >= 0 && n <= this.H.pasos.length) this.irA(n); return; }
    if ((m.p | 0) === this.paso) { if (m.t === 'hc') return this.coger(m.i | 0, de); if (m.t === 'hj') { this.on[de] = !!m.on; return; } if (m.t === 'hv') { this.votos[de] = clamp(m.o | 0, 0, 1); return; } } if (m.t === 'hc' || m.t === 'hj' || m.t === 'hv') return; super.msg(m);
  }
  tick(dt) {
    super.tick(dt); if (this.res) return; if (this.paso < 0) { this.left = 9e3; if (this.jefe() && (this.espera -= dt) <= 0) this.irA(0); return; } const S = this.H.pasos[this.paso]; if (!S) return; this.coach = S.txt;
    if (S.k === 'juntos') { const m = this.mk[0], P = this.ride.p, on = dist(m.x, m.y, P.x, P.y) < m.r; if (on !== !!this.on[this.myId()]) { this.on[this.myId()] = on; if (this.net) Net.send({ t: 'hj', p: this.paso, on }); if (on && this.todos().length > 1) this.ride.float('¡Llegaste! Esperen a los demás', PAL.vd1); } if (this.jefe() && this.todos().every(id => this.on[id])) this.irA(this.paso + 1); }
    else if (S.k === 'voto') { this.left += dt; this.vt -= dt; const T = this.todos(); if (this.jefe() && (T.every(id => this.votos[id] != null) || (this.vt <= 0 && this.net))) { const n = [0, 0]; for (const id of T) if (this.votos[id] != null) n[this.votos[id]]++; const g = n[1] > n[0] ? 1 : 0; this.val = S.op[g][1]; if (!$('#modal').hidden && $('[data-hv]')) UI.closeModal(); if (JE.ui) JE.ui.toast('Decidieron: ' + S.op[g][0]); this.irA(this.paso + 1); } }
  }
  finish() { if (this.res) return; const g = this.ganada; this.res = { pos: 1, win: g, L: [] }; if (g) { this.score += 150; const F = Save.data.flags; F.amigos = Object.assign({}, F.amigos, { [this.H.id]: this.val || 1 }); } this.ride.stamp = { t: 3, title: g ? '¡LO LOGRARON!' : 'SE ACABÓ EL TIEMPO', sub: this.H.t, bg: g ? PAL.vd : PAL.amb }; Snd.sfx(g ? 'win' : 'bad'); this.endT = 3.2; if (g) JE._finAmigos = { t: this.H.t, ic: this.H.ic, x: this.H.finales[this.val] || '' }; }
  hud2(V) { if (this.countdown > 0) return super.hud2(V); const S = this.H.pasos[this.paso]; if (!S) return; const m = Math.max(0, Math.ceil(this.left)), av = S.k === 'repartir' ? Object.keys(this.hits).length + '/' + S.lugares.length : S.k === 'juntos' ? this.todos().filter(id => this.on[id]).length + '/' + this.todos().length + ' en el punto' : 'votando'; V.text((S.seg ? '⏱ ' + Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') + ' · ' : '') + av, 10, V.h - 20, { size: 13, color: PAL.vd1, bg: '#0a2342dd', pad: 4, body: true }); }
  info() { const i = super.info(); i.chips = [{ t: this.H.ic + ' ' + (Math.min(this.paso, this.H.pasos.length - 1) + 1) + '/' + this.H.pasos.length }]; return i; }
}
(function () {
  Save.registrar('pistas', 'lista', '99zz7-pistas.js');
  /* «Reiniciar» en la pausa vuelve a la misma pista o historia */
  const _st = Game.start; Game.start = function (id, t, o) { if (id === 'pista' || id === 'libre') { if (o && o.comp) this._comp = [id, o.comp]; else if (o && this._comp && this._comp[0] === id) o.comp = this._comp[1]; } return _st.call(this, id, t, o); };
  /* la clase de «libre» depende de lo que se juegue */
  const Base = MODE_CLASS.libre; MODE_CLASS.libre = function (role, T, opt) { return opt.comp && opt.comp.k === 'historia' ? new ModeHistoria(role, T, opt) : new Base(role, T, opt); };
  const _net = UI.netLibre; UI.netLibre = function (seed, players, C) {
    if (!C || (C.k !== 'pista' && C.k !== 'historia')) return _net.apply(this, arguments); this.closeModal(); if (Game.mode) Game.stop(); const otros = (players || []).filter(p => p.id !== Net.myId);
    if (C.k === 'pista') { const t = Pistas.limpia(C.pista) || Pistas.FIJAS[0]; return Pistas.correr(t, { seed, net: true, players: otros.length ? otros : [{ id: 0, name: 'Amigo', shirt: PAL.cor }] }); }
    Game.start('libre', 1, { seed, nov: NOVEDADES[0], net: true, players: otros, comp: { k: 'historia', h: String(C.h || ''), min: 9 } });
  };
  const _ini = UI.netStartLibre; UI.netStartLibre = function () { this._otra = 1; return _ini.apply(this, arguments); }; const _lob = UI.renderLobby;
  UI.renderLobby = function () {
    const r = _lob.apply(this, arguments); if (this._lobbyBusy) return r; const C = this.compCfg, b = $('#nLibre'); if (!C || !b) return r; const d = document.createElement('div');
    if (C.k === 'pista') { const L = Pistas.d().concat(Pistas.FIJAS); if (!C.pista) C.pista = L[0]; d.innerHTML = `<p class="pag">Pista</p><div class="seg wrap">${L.slice(0, 14).map((t, i) => `<button data-lp="${i}" class="${C.pista && C.pista.n === t.n ? 'on' : ''}">${esc(t.n)}</button>`).join('')}</div>`; $$('[data-lp]', d).forEach(x => x.onclick = () => { C.pista = L[+x.dataset.lp]; Snd.sfx('tap'); this.renderLobby(); }); }
    else if (C.k === 'historia') { const L = HistAmigos(); if (!C.h) C.h = L[0] && L[0].id; const H = L.find(h => h.id === C.h); d.innerHTML = `<p class="pag">Historia</p><div class="seg wrap">${L.map(h => `<button data-lh="${h.id}" class="${C.h === h.id ? 'on' : ''}">${h.ic} ${esc(h.t)}</button>`).join('')}</div>${H ? `<p style="margin:6px 0;font-size:13px">${esc(H.intro)}</p>` : ''}`; $$('[data-lh]', d).forEach(x => x.onclick = () => { C.h = x.dataset.lh; Snd.sfx('tap'); this.renderLobby(); }); } else return r;
    b.parentNode.before(d); return r;
  };
  /* «Repetir» en red repite lo que se estaba jugando */
  const _race = UI.netStartRace; UI.netStartRace = function () { const m = Game.meta || {}; if (this._otra && m.net && (m.roleId === 'libre' || m.roleId === 'pista')) return this.netStartLibre(); return _race.apply(this, arguments); };
  /* el resultado cuenta el final de la historia; y «Repetir» en solitario vuelve a la misma pista */
  const _res = UI.result; UI.result = function (res, meta) {
    const r = _res.apply(this, arguments), b = $('#resBody'), f = JE._finAmigos; JE._finAmigos = null; if (f && res.pass) b.insertAdjacentHTML('afterbegin', `<div class="cvB"><div class="pag">${f.ic} ${esc(f.t)}</div><p>${esc(f.x)}</p></div>`);
    if (meta.roleId === 'pista' && !meta.net) { const c = Game._comp && Game._comp[1].pista, nx = $('#bNext'); if (c) $('#bAgain').onclick = () => Pistas.correr(c); if (nx) nx.remove(); } if (meta.roleId === 'libre' && !meta.net && Pistas._hist) { const h = Pistas._hist; $('#bAgain').onclick = () => Pistas.historia(h); } return r;
  };
  Pistas.historia = function (h) { this._hist = h; UI.closeModal(); if (Game.mode) Game.stop(); Snd.init(); Snd.resume(); Game.start('libre', 1, { seed: (Date.now() ^ 0x33) >>> 0, nov: NOVEDADES[0], comp: { k: 'historia', h, min: 9 } }); };
  Pistas.historias = function () { const F = Save.data.flags.amigos || {}; UI.modal(`<h2>👥 Historias con amigos</h2><p class="m">Con dos, tres o cuatro personas se reparten el trabajo. Si estás sin compañía, también se dejan jugar.</p>${HistAmigos().map(h => `<div class="pzF"><button data-hh="${h.id}"><b>${h.ic} ${esc(h.t)} ${F[h.id] ? '✅' : ''}</b><small>${esc(h.intro)}</small></button></div>`).join('')}<div class="col" style="margin-top:12px"><button class="btn pri" id="hhM">Crear o entrar a una sala</button><button class="btn gh" id="hhX">Cerrar</button></div>`, () => { $$('[data-hh]').forEach(b => b.onclick = () => this.historia(b.dataset.hh)); $('#hhM').onclick = () => { UI.compCfg = Object.assign(UI.compCfg || { n: 3, min: 3, zona: 'centro' }, { k: 'historia' }); UI.multi(); }; $('#hhX').onclick = () => UI.closeModal(); }); };
  LOGROS.push({ id: 'trazador', name: 'Quien traza el camino', desc: 'Crea y guarda tu propia carrera', icon: 'pin', test: S => !!(S.flags && S.flags.pista) }, { id: 'parche4', name: 'Parche completo', desc: 'Termina las cuatro historias con amigos', icon: 'usuario', test: S => !!(S.flags && S.flags.amigos && Object.keys(S.flags.amigos).length >= 4) });
})();
