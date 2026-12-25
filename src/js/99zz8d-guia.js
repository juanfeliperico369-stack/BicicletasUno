/* =====================================================================
   LA GUÍA DE LAS ESTACIONES
   Santi, anfitrión de estación, rueda contigo en el modo libre y te va mostrando las estaciones de EnCicla.
   - Va unos metros adelante, por la ruta del GPS, y te espera si te quedas. En 3D es un ciclista con cuerpo (src/3d/actores.js).
   - Te lleva a la estación más cercana que no conoces, de todo el valle o del municipio que elijas. Al llegar cuenta cuál es, si
     tiene anfitrión o anclajes, si presta eléctricas y qué queda cerca. También presenta las que encuentran de paso.
   - Entre una estación y otra explica cómo funciona el sistema, con los mismos consejos del juego (TIPS).
   - No bloquea nada: maneja quien juega, un destino propio manda sobre el suyo, y se apaga cuando se quiera.
   Se abre en el menú de la portada y en el modo libre (⋯ Más › Guía). No se usa en red ni en carreras.
   Guarda en Save.data.guia: v (ids de las estaciones conocidas), on (sigue contigo la próxima vez) y z (municipio elegido).
   ===================================================================== */
const Guia = JE.guia = {
  CONSEJOS: [6, 11, 7, 9, 8, 10], AQUI: 38, pos: null, st: null, way: null,
  d() { const S = Save.data; if (!S.guia || typeof S.guia !== 'object' || Array.isArray(S.guia)) S.guia = {}; const D = S.guia; if (!Array.isArray(D.v)) D.v = []; return D; },
  vale(M) { return !!(M && M.free && M.id === 'usuario' && M.ride && !M.net && !(M.meta && M.meta.net)); },
  activa(M) { return !!this.d().on && this.vale(M); },
  total(z) { return JE.map.stations.filter(s => !z || s.muni === z).length; },
  vistas(z) { const V = new Set(this.d().v); return JE.map.stations.filter(s => V.has(s.id) && (!z || s.muni === z)).length; },
  di(t, ms) { if (!JE.headless) Caras.charla(CAST.anfitrion[0], Idioma.t(CAST.anfitrion[1]), t, ms); },
  metros(d) { return d * M_PER_PX >= 1000 ? (d * M_PER_PX / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(d * M_PER_PX / 10) * 10 + ' m'; },
  proxima(p) {
    const D = this.d(), V = new Set(D.v); let b = null, bd = 1e18;
    for (const s of JE.map.stations) { if (V.has(s.id) || (D.z && s.muni !== D.z) || (this.saltada && this.saltada.has(s.id))) continue; const d = dist(s.x, s.y, p.x, p.y); if (d < bd) { bd = d; b = s; } } return b;
  },
  /* lo que cuenta de una estación: solo datos que el juego ya tiene */
  relato(s) {
    const T = [Idioma.f('Esta es {0}, en {1}.', s.name, s.muni), Idioma.t(s.type === 'm' ? 'Aquí te atiende un anfitrión, como yo.' : 'Es automática: tiene anclajes y tótem.')]; if (s.e) T.push(Idioma.t('También presta bicis eléctricas.'));
    let m = null, md = 450 / M_PER_PX; for (const q of JE.map.metroA.concat(JE.map.metroB)) { const d = dist(q.px, q.py, s.x, s.y); if (d < md) { md = d; m = q; } }
    let l = null, ld = 700 / M_PER_PX; for (const L of PUBLIC_LM()) { if (L.name.split(' · ')[0] === s.name) continue; const d = dist((L.x + L.w / 2) * TS, (L.y + L.h / 2) * TS, s.x, s.y); if (d < ld) { ld = d; l = L; } }
    if (m) T.push(Idioma.f('A unos pasos está el metro {0}.', m.name)); if (l) T.push(Idioma.f('Cerca puedes conocer {0}.', l.name.split(' · ')[0])); return T.join(' ');
  },
  marcar(M) {
    const R = M.ride, s = this.st = this.proxima(R.p); if (!s) return this.fin(M); const o = JE.map.nearestOpen(Math.floor(s.x / TS), Math.floor(s.y / TS) + 1, false);
    this.way = R.way = { x: o ? o.x * TS + TS / 2 : s.x, y: o ? o.y * TS + TS / 2 : s.y, label: s.name.slice(0, 44), col: '#9bd341', guia: 1 }; R.gpsT = 0;
  },
  fin(M) {
    const z = this.d().z; if (this.saltada && this.saltada.size) { this.saltada = null; if (this.proxima(M.ride.p)) return this.marcar(M); }
    if (z) { this.d().z = ''; if (this.proxima(M.ride.p)) { this.di(Idioma.f('Ya conoces todas las de {0}. Sigamos por el valle.', z)); return this.marcar(M); } }
    this.parar(M); this.di(Idioma.t('¡Conoces todas las estaciones del valle! Ahora eres tú quien puede guiar.'), 7000);
  },
  empezar(M, z) {
    const D = this.d(); D.on = 1; D.z = z || ''; this.saltada = null; this.limpia(M); this.pos = null; this.n = 0; const s = this.proxima(M.ride.p); if (!s) return this.fin(M);
    /* si el municipio queda lejos, el recorrido empieza en su estación más cercana (como en «Turismo por el valle») */
    if (z && dist(s.x, s.y, M.ride.p.x, M.ride.p.y) * M_PER_PX > 2500) { const R = M.ride, o = JE.map.nearestOpen(Math.floor(s.x / TS), Math.floor(s.y / TS) + 1, false), x = o ? o.x * TS + TS / 2 : s.x, y = o ? o.y * TS + TS / 2 : s.y; R.p.x = x; R.p.y = y; R.p.v = 0; if (R.cam) { R.cam.x = x; R.cam.y = y; } }
    this.marcar(M); this.esp = 3.5; this.di(Idioma.f('Vamos juntos. Te muestro {0}, a {1}.', s.name, this.metros(dist(s.x, s.y, M.ride.p.x, M.ride.p.y))), 5000); Save.save();
  },
  limpia(M) { if (M && M.ride && M.ride.way && M.ride.way.guia) { M.ride.way = null; M.ride.gpsT = 0; } this.way = null; this.st = null; },
  parar(M) { this.d().on = 0; this.limpia(M); this.pos = null; Save.save(); },
  /* llegar a una estación nueva: la presenta y la suma */
  conocer(M, s) {
    const D = this.d(); D.v.push(s.id); this.n = (this.n | 0) + 1; Save.data.xp += 8; Save.data.stats.leaves = (Save.data.stats.leaves | 0) + 2; const v = this.vistas(s.muni), t = this.total(s.muni), todo = v >= t; if (todo) { Save.data.xp += 40; Save.data.stats.leaves += 15; }
    M.ride.stamp = { t: 2.6, title: s.name.toUpperCase().slice(0, 26), sub: todo ? Idioma.f('{0} completo · +17 hojas', s.muni) : s.muni + ' · ' + v + ' / ' + t, bg: todo ? PAL.amb : PAL.vd }; Snd.sfx(todo ? 'win' : 'star'); this.di(this.relato(s), 8000);
    const nw = Logros.check(); if (nw.length && JE.ui) JE.ui.toast('🏅 Logro: ' + nw.map(l => l.name).join(', ')); Save.save(); this.esp = 8; this.dicho = false; if (this.st === s || !this.st) this.limpia(M);
  },
  tick(M, dt) {
    const R = M.ride, p = R.p; if (this.M !== M) { this.M = M; this.pos = null; this.way = null; this.st = null; this.esp = 2; this.n = 0; this.saltada = null; }
    this.esp = Math.max(0, (this.esp || 0) - dt);
    if (!(this._ct > M.t) || this._ct - M.t > 1) { this._ct = M.t + .3; const V = this.d().v, s = Hoy.estacionCerca(M, p.x, p.y); if (s && !V.includes(s.id) && dist(s.x, s.y, p.x, p.y) < this.AQUI * WK) this.conocer(M, s); }
    if (!R.way && this.esp <= 0) { this.marcar(M); if (!this.st) return; const s = this.st; if (this.n) this.di(Idioma.f('Sigue {0}, a {1}.', s.name, this.metros(dist(s.x, s.y, p.x, p.y))), 4200); this.consT = M.t + 14; }
    if (this.st && !this.dicho && this.consT && M.t > this.consT && p.v > 5) { this.dicho = true; this.di(Idioma.t(TIPS[this.CONSEJOS[(this.d().v.length) % this.CONSEJOS.length]])); }
    /* dónde rueda: adelante por la ruta; sin ruta, a tu lado */
    let q = null; const lejos = 9 * WK; for (const g of R.gps || []) if (dist(g.x, g.y, p.x, p.y) >= lejos) { q = g; break; } if (!q || dist(q.x, q.y, p.x, p.y) > 40 * WK) { const l = p.a + Math.PI / 2; q = { x: p.x - Math.cos(l) * 6 * WK, y: p.y - Math.sin(l) * 6 * WK }; } else { const d = dist(q.x, q.y, p.x, p.y), f = Math.min(1, lejos * 1.15 / d); q = { x: p.x + (q.x - p.x) * f, y: p.y + (q.y - p.y) * f }; }
    const G = this.pos; if (!G || dist(G.x, G.y, p.x, p.y) > 90 * WK) { this.pos = { x: q.x, y: q.y, a: p.a, v: 0 }; return; }
    const k = 1 - Math.exp(-dt * 3), dx = (q.x - G.x) * k, dy = (q.y - G.y) * k, m = Math.hypot(dx, dy); G.x += dx; G.y += dy; G.v = dt > 0 ? m / dt : 0; if (m > .15) G.a = angDiff(0, G.a + angDiff(G.a, Math.atan2(dy, dx)) * Math.min(1, dt * 8));
  },
  /* ---------- el panel ---------- */
  abrir(M) {
    const D = this.d(), on = this.activa(M), jug = this.vale(M), n = this.vistas(), N = this.total(), Z = []; for (const s of JE.map.stations) if (!Z.includes(s.muni)) Z.push(s.muni); if (jug) Game.paused = true;
    const cerrar = () => { UI.closeModal(); if (jug) Game.resume(); };
    const ir = z => { cerrar(); if (jug) return this.empezar(M, z); const b = $('#bPlay'); if (b && b.onclick) b.onclick(); if (this.vale(Game.mode)) this.empezar(Game.mode, z); };
    UI.modal(`<h2>🧭 Guía de estaciones</h2><div class="guC"><img src="${Historia.face('anfitrion')}" alt=""><p>${n >= N ? 'Ya conoces todas las estaciones. Puedes recorrerlas cuando quieras.' : 'Te acompaño en bici y te muestro cada estación: cuál es, cómo funciona y qué hay cerca.'}</p></div>
      <div class="guB" role="meter" aria-label="Estaciones conocidas" aria-valuemin="0" aria-valuemax="${N}" aria-valuenow="${n}"><u style="width:${Math.round(n / N * 100)}%"></u></div><p class="m" style="margin:4px 0 10px">${n} de ${N} estaciones</p>
      <div class="col" style="gap:8px">${on ? '<button class="btn pri" id="guX">Seguir juntos</button><button class="btn" id="guS">Ir a otra estación</button><button class="btn gh" id="guN">Seguir sin guía</button>' : n >= N ? '' : '<button class="btn pri" id="guV">Acompáñame a la más cercana</button>'}</div>
      <h3 style="margin:14px 0 6px">O elige un municipio</h3><div class="guZ">${Z.map((z, i) => { const v = this.vistas(z), t = this.total(z); return `<button data-gz="${i}" class="${D.z === z && on ? 'on' : ''}" ${v >= t ? 'disabled' : ''}><b>${esc(z)}</b><small>${v >= t ? '✓ ' : ''}${v} / ${t}</small></button>`; }).join('')}</div>${on ? '' : '<div class="col" style="margin-top:12px"><button class="btn gh" id="guX">Cerrar</button></div>'}`, () => {
      $('#guX').onclick = cerrar; const v = $('#guV'), s = $('#guS'), q = $('#guN'); if (v) v.onclick = () => ir(''); if (q) q.onclick = () => { this.parar(M); cerrar(); UI.toast('Sigues por tu cuenta. La guía queda en ⋯ Más'); };
      if (s) s.onclick = () => { if (this.st) (this.saltada = this.saltada || new Set()).add(this.st.id); this.limpia(M); this.n = Math.max(1, this.n | 0); this.esp = 0; cerrar(); }; $$('[data-gz]').forEach(b => b.onclick = () => ir(Z[+b.dataset.gz]));
    });
  }
};
(function () {
  Save.registrar('guia', 'objeto', '99zz8d-guia.js'); const P = ModeUsuarioR.prototype;
  const _tick = P.tick; P.tick = function (dt) { const r = _tick.apply(this, arguments); if (Guia.activa(this) && !this.sub && !this.sitting && !(typeof Paseo !== 'undefined' && Paseo.on(this))) Guia.tick(this, dt); else Guia.pos = null; return r; };
  const _act = P.actions; P.actions = function () { const a = _act.apply(this, arguments); if (Guia.vale(this) && !this.sub && !this.sitting && !(typeof Paseo !== 'undefined' && Paseo.on(this))) a.push({ id: 'guia', icon: 'pin', label: 'Guía', fn: () => Guia.abrir(this) }); return a; };
  /* la guía en el mapa 2D; en 3D la dibuja la capa 3D con cuerpo y pedaleo */
  const _rt = Ride.prototype.renderTop; Ride.prototype.renderTop = function (V) {
    _rt.call(this, V); const G = Guia.pos; if (!G || !this.mode || this.mode !== Game.mode || this.mode.sub || this.p.veh === 'truck') return; const c = V.ctx, C = CAST.anfitrion;
    c.save(); this.mundo(c); c.imageSmoothingEnabled = false; c.translate(G.x - this.cxf, G.y - this.cyf); c.rotate(G.a + Math.PI / 2); blit(c, Art.riderTop('#0e2d55', '#ffffff', C[2], PAL.vd)); c.restore();
  };
  for (const k of ['stop', 'finish']) { const f = Game[k]; Game[k] = function () { Guia.pos = null; Guia.way = null; Guia.st = null; Guia.M = null; return f.apply(this, arguments); }; }
  if (typeof Campana !== 'undefined' && Campana.MENU) Campana.MENU.splice(1, 0, ['guia', '🧭', 'Guía de estaciones', () => Guia.vistas() + ' de ' + Guia.total() + ' estaciones', () => Guia.abrir(null)]);
  LOGROS.push(
    { id: 'guia10', name: 'De estación en estación', desc: 'Conoce 10 estaciones con la guía', icon: 'pin', test: S => !!(S.guia && S.guia.v && S.guia.v.length >= 10) },
    { id: 'guiatodas', name: 'El mapa en la cabeza', desc: 'Conoce todas las estaciones del valle', icon: 'estrella', test: S => !!(S.guia && S.guia.v && JE.map && JE.map.stations && S.guia.v.length >= JE.map.stations.length) }
  );
})();
