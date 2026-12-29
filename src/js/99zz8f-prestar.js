/* =====================================================================
   PRESTAR Y DEVOLVER EN EL MODO LIBRE, Y EL PRIMER VIAJE
   - En una estación, a pie o en tu bici, sale «Prestar»: sales en una bici de EnCicla y corre su plazo. «Devolver» la deja en
     su anclaje y sigues a pie por el valle: puedes prestar otra o pedir tu bici, sin volver al menú.
   - Quien juega por primera vez toca ▶ Jugar y hace un viaje de dos minutos con Santi: presta, rueda hasta la estación vecina
     y devuelve. No bloquea nada: se puede ir por otro lado, y no vuelve a salir. Si EnCicla está cerrada a esa hora, el primer
     viaje es a las 9 de la mañana del siguiente día hábil.
   ===================================================================== */
const Viaje1 = JE.viaje1 = {
  M: null, paso: 0,
  toca() { const S = Save.data; return !JE.headless && !S.settings.seen.viaje1 && !S.stats.plays && !S.history.length && !/[?&]viaje=no\b/.test(location.search); },
  fecha() {
    const n = Cal.now(), m = Cal.min(n); if (Cal.open(n) && Cal.dayType(n) === 'semana' && m > 360 && m < 1020) return n;
    let d = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 9, 0); while (Cal.dayType(d) !== 'semana') d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 9, 0); return d;
  },
  di(t, ms) { Caras.charla(CAST.anfitrion[0], Idioma.t(CAST.anfitrion[1]), t, ms || 7000); },
  empezar(M) {
    const R = M.ride, s = M.home; this.M = M; this.a = s; this.paso = 0; this.t = 0; UI._tq = []; $('#toast').classList.remove('on');
    /* la estación vecina: cerca, abierta y a más de tres cuadras */
    this.b = JE.map.stations.filter(q => q !== s && stOk(q) && dist(q.x, q.y, s.x, s.y) * M_PER_PX > 260).sort((x, y) => dist(x.x, x.y, s.x, s.y) - dist(y.x, y.y, s.x, s.y))[0];
    const v = enCalle(s.x, s.y, 3), o = v ? null : JE.map.nearestOpen(Math.floor(s.x / TS), Math.floor(s.y / TS) + 1, false); if (v || o) { R.p.x = v ? v.x : o.x * TS + TS / 2; R.p.y = v ? v.y : o.y * TS + TS / 2; if (v) R.p.a = v.a; R.cam.x = R.p.x; R.cam.y = R.p.y; }
    M.ownBike = false; M.sinBici = true; JE.ownBike = false; R.p.veh = 'walk'; R.p.v = 0; R.parked = null; R.ebike = false; M.sim.held = Math.max(0, M.sim.held - 1); M.coach = '';
    setTimeout(() => { if (Game.mode === M && this.paso === 0) this.di(Idioma.f('Hola, soy Santi. Esta es la estación {0}. Toca «Prestar» y vamos juntos hasta la próxima.', s.name), 9000); }, 600);
  },
  ya() { Save.data.settings.seen.viaje1 = 1; Save.save(); this.M = null; },
  soltar() { const M = this.M; if (M && M.ride && M.ride.way && M.ride.way.v1) { M.ride.way = null; M.ride.gpsT = 0; } this.ya(); },
  presto(M) {
    if (this.M !== M || this.paso) return; const R = M.ride, b = this.b; if (!b) return this.soltar(); this.paso = 1; const o = JE.map.nearestOpen(Math.floor(b.x / TS), Math.floor(b.y / TS) + 1, false);
    this.way = R.way = { x: o ? o.x * TS + TS / 2 : b.x, y: o ? o.y * TS + TS / 2 : b.y, label: b.name.slice(0, 44), col: '#9bd341', v1: 1 }; R.gpsT = 0; this.d0 = dist(b.x, b.y, R.p.x, R.p.y);
    this.di(Idioma.f('Es gratis y tienes una hora. Sigue la línea verde hasta {0}, a {1}.', b.name, Guia.metros(this.d0)), 8000);
  },
  tick(M) {
    if (this.M !== M || !this.paso) return; const R = M.ride, b = this.b, d = dist(b.x, b.y, R.p.x, R.p.y);
    if (R.way && R.way !== this.way) return this.soltar();   // escogió otro destino: el valle es suyo
    if (this.paso === 1 && d < this.d0 * .55) { this.paso = 2; this.di(Idioma.t('Vas muy bien. En los cruces mira a los lados, y si alguien se atraviesa, toca el timbre.')); }
    if (this.paso < 3 && M.nearStation() === b) { this.paso = 3; R.way = null; R.gpsT = 0; this.di(Idioma.t('Llegamos. Toca «Devolver» y deja la bici en su anclaje.'), 9000); }
  },
  devolvio(M) {
    if (this.M !== M) return; const S = Save.data; S.stats.leaves = (S.stats.leaves | 0) + 20; S.xp += 40; M.ride.way = null; M.ride.gpsT = 0; this.ya();
    M.ride.stamp = { t: 2.8, title: 'TU PRIMER VIAJE', sub: '+20 hojas · +40 XP', bg: PAL.vd }; Snd.sfx('win'); this.di(Idioma.t('Eso es EnCicla: prestas, ruedas y devuelves. Toca «Prestar» cuando quieras otra, y conoce el valle a tu ritmo.'), 9000); M.retarget();
  }
};
(function () {
  const P = ModeUsuarioR.prototype, solo = M => M.free && M.id === 'usuario' && !M.sub && !M.sitting && !M.net && !M.comp && !(M.meta && M.meta.net);
  P.puedePrestar = function () { const sv = Cal.service(this.fecha), c = this.clock; return !sv.cerrado && c >= sv.open && c < sv.lend && !(JE.cuenta && Cuenta.suspHasta && Cuenta.suspHasta()); };
  P.prestar = function (s) {
    const R = this.ride, p = R.p, st = this.sim.st[s.i]; if (st && st.bikes < 1) return UI.toast('Aquí no quedan bicis. Prueba en otra estación.');
    this.ownBike = false; this.sinBici = false; JE.ownBike = false; R.parked = null; p.veh = 'bike'; p.v = 0; this.rate = .55; this.loan0 = this.clock; this.svc = Cal.service(this.fecha); this.told50 = this.told60 = 0; this.takeBike(s);
    Snd.sfx('coin'); R.float('¡A pedalear!', PAL.vd1); if (Viaje1.M !== this) UI.toast(Idioma.f('Bici prestada en {0}. Plazo: {1} minutos.', s.name, this.plazo())); Viaje1.presto(this);
  };
  P.miBici = function () { const p = this.ride.p; this.ownBike = true; this.sinBici = false; JE.ownBike = true; this.ride.ebike = false; this.ride.parked = null; p.veh = 'bike'; p.v = 0; this.rate = .9; Snd.sfx('coin'); this.ride.float('¡A pedalear!', PAL.vd1); };
  const _dev = ModeUsuario.prototype.devolver;
  P.devolver = function () {
    if (!solo(this)) return _dev.call(this); const s = this.nearStation(), R = this.ride; if (!s) return; const st = this.sim.st[s.i];
    Save.data.stats.trips++; this.sim.held = Math.max(0, this.sim.held - 1); if (st) { if (st.bikes < st.cap) st.bikes++; else this.sim.depot++; } this.score += 15; Save.save();
    this.sinBici = true; R.parked = null; R.ebike = false; R.p.veh = 'walk'; R.p.v = 0; this.rate = .9; Snd.sfx('win'); if (Viaje1.M === this) return Viaje1.devolvio(this); UI.toast(Idioma.f('Bici devuelta en {0}. Sigues a pie.', s.name));
  };
  const _act = P.actions; P.actions = function () {
    const a = _act.apply(this, arguments); if (!solo(this)) return a; const v = this.ride.p.veh, enBici = v === 'bike' && !this.ownBike && !this.sinBici;
    if (this.sinBici || v !== 'bike') { const i = a.findIndex(x => x.id === 'dock'); if (i >= 0) a.splice(i, 1); }   // sin la bici de EnCicla en la mano no hay qué devolver
    const s = this.nearStation(); if (s && !enBici && (v === 'walk' || v === 'bike') && !(this.ride.parked && !this.ownBike) && this.puedePrestar()) a.push({ id: 'prestar', icon: 'estacion', label: 'Prestar', fn: () => this.prestar(s) });
    if (this.sinBici && v === 'walk' && Viaje1.M !== this) a.push({ id: 'mibici', icon: 'usuario', label: 'Mi bici', fn: () => this.miBici() }); return a;
  };
  if (typeof HUD21 !== 'undefined') HUD21.CTX.splice(HUD21.CTX.indexOf('dock') + 1, 0, 'prestar');
  const _inf = P.info; P.info = function () { const i = _inf.apply(this, arguments); if (this.free && this.sinBici) i.chips = i.chips.filter(c => !/^⏱|^EnCicla$/.test(c.t)).concat([{ t: '🚶 A pie' }]); return i; };
  const _tk = P.tick; P.tick = function () { const r = _tk.apply(this, arguments); Viaje1.tick(this); return r; };
  const _st = Game.start; Game.start = function (id, t, o = {}) {
    const v = id === 'usuario' && o.free && o.primero && Viaje1.toca(); if (v) o = Object.assign({}, o, { fecha: Viaje1.fecha(), bici: 'encicla', nov: NOVEDADES[0] });
    if (Viaje1.M) Viaje1.ya(); const r = _st.call(this, id, t, o); if (v) try { Viaje1.empezar(this.mode); } catch (e) { JE.errors.push('primer viaje: ' + e.message); Viaje1.M = null; } return r;
  };
})();
