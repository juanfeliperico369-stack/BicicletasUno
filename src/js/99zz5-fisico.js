/* =====================================================================
   EL FÍSICO DEL CICLISTA: COMER, TOMAR AGUA Y HACER EJERCICIO
   En el modo libre el cuerpo cuenta. Tres medidas:
   - energía (la de siempre, 69-libre.js): se gasta pedaleando y más en las lomas;
   - agua: baja con el pedaleo y más con el sol del mediodía; con sed la energía se va más rápido;
   - estado físico (0 a 100, empieza en 50): se mueve despacio con lo que haces. Pedalear, hacer ejercicio en los parques y comer
     variado lo suben; vivir de frito y gaseosa lo baja. Cambia cuánto te cansas y un poco la velocidad, y se ve en el avatar.
   En la tienda de cada estación y en los puestos de los lugares hay un menú de aquí; en los parques, un bebedero gratis y las
   barras para entrenar al ritmo de la música. Nada bloquea el juego: quien no quiera cuidarse solo se cansa antes.
   En carreras y en red no se aplica, para que todos compitan igual. Guarda en Save.data.fisico.
   ===================================================================== */
/* id, emoji, nombre, hojas, energía, agua, estado físico, segundos de llenura, lo que se siente */
const COMIDAS = [
  ['agua', '💧', 'Botella de agua', 1, 4, 60, .3, 0, 'Fresca. Justo lo que faltaba.'],
  ['banano', '🍌', 'Banano', 2, 24, 6, .6, 0, 'El clásico del ciclista.'],
  ['jugo', '🥭', 'Jugo de mango', 3, 22, 42, .5, 0, 'Recién hecho y sin colar.'],
  ['salpicon', '🍉', 'Salpicón', 4, 30, 38, .7, 0, 'Fruta picada para seguir de largo.'],
  ['arepa', '🫓', 'Arepa con quesito', 4, 46, 0, .3, 6, 'Calientica, de la parrilla.'],
  ['mazamorra', '🥣', 'Mazamorra con panela', 3, 38, 16, .4, 8, 'Como la de la casa.'],
  ['sancocho', '🍲', 'Sancocho', 8, 82, 26, .6, 26, 'Quedaste lleno y contento.'],
  ['bandeja', '🍛', 'Bandeja paisa', 11, 100, 0, -.3, 60, 'Un festín. Reposa un poco antes de la loma.'],
  ['empanada', '🥟', 'Empanadas con ají', 3, 34, -8, -.7, 12, 'Ricas, y dan sed.'],
  ['bunuelo', '🧆', 'Buñuelo', 2, 22, -6, -.5, 6, 'Uno solo nunca alcanza.'],
  ['gaseosa', '🥤', 'Gaseosa', 2, 36, 14, -.9, 0, 'Sube rápido y baja rápido.'],
  ['tinto', '☕', 'Tinto', 1, 16, -8, 0, 0, 'Despiertos otra vez.']
];
const ESTADOS = [[0, '😮‍💨', 'Sin aire'], [22, '🙂', 'Arrancando'], [42, '🚲', 'En ritmo'], [62, '💪', 'En forma'], [82, '🏅', 'De competencia']];
const Fisico = JE.fisico = {
  d() { const S = Save.data; if (!S.fisico || typeof S.fisico !== 'object' || Array.isArray(S.fisico)) S.fisico = {}; const F = S.fisico; F.f = clamp(F.f == null ? 50 : +F.f || 0, 0, 100); if (!Array.isArray(F.u)) F.u = []; F.n = F.n | 0; F.ej = F.ej | 0; return F; },
  estado(v) { v = v == null ? this.d().f : v; let e = ESTADOS[0]; for (const x of ESTADOS) if (v >= x[0]) e = x; return e; },
  sumar(v) {
    const F = this.d(), a = this.estado(); F.f = clamp(F.f + v, 0, 100); const b = this.estado(); if (a !== b && JE.ui && !JE.headless) { Snd.sfx(v > 0 ? 'star' : 'bad'); JE.ui.toast(b[1] + (v > 0 ? ' Tu cuerpo lo nota: ' : ' Bajaste el ritmo: ') + b[2]); }
  },
  /* cuánto se cansa: 1 en el punto medio, 0,75 en la mejor forma y 1,25 sin entrenar; con sed, la mitad más */
  gasto(M) { return (1.25 - this.d().f / 200) * (M.agua < 15 ? 1.5 : 1); },
  menu(lugar) { const R = new RNG(Caras.hash(lugar)), L = COMIDAS.slice(1); return [COMIDAS[0]].concat(R.shuffle(L).slice(0, 6)).sort((a, b) => b[6] - a[6]); },
  comer(M, c) {
    if (hojas() < c[3]) { Snd.sfx('bad'); UI.toast('Te faltan ' + (c[3] - hojas()) + ' 🍃: recógelas en el camino'); return false; }
    const F = this.d(), rep = F.u.filter(x => x === c[0]).length; Save.data.spent = (Save.data.spent | 0) + c[3]; M.energy = clamp(M.energy + c[4], 0, 100); M.agua = clamp(M.agua + c[5], 0, 100); if (c[7]) M.lleno = Math.max(M.lleno || 0, c[7]); if (c[0] === 'gaseosa') M.bajon = 45;
    const v = c[6] > 0 ? c[6] / (1 + rep) : c[6] * (1 + rep * .5); this.sumar(v); F.u.push(c[0]); if (F.u.length > 5) F.u.shift(); F.n++; const P = Save.data.flags; P.menu = Object.assign({}, P.menu, { [c[0]]: 1 }); Save.save(); Snd.sfx('star'); UI.toast(c[1] + ' ' + c[8]); return true;
  },
  abrir(M, lugar) {
    Game.paused = true; const L = this.menu(lugar), sig = v => v > 0 ? '+' + v : '' + v;
    const pinta = () => UI.modal(`<h2>🧺 ${esc(lugar)}</h2><div class="fisB">${this.barras(M)}</div><p class="m" style="margin:6px 0">Tienes ${hojas()} 🍃. Comer variado mejora tu estado físico.</p><div class="fisM">${L.map((c, i) => `<button data-co="${i}" ${hojas() < c[3] ? 'class="no"' : ''}><b>${c[1]}</b><span>${esc(c[2])}<small>⚡${sig(c[4])} 💧${sig(c[5])} ${c[6] > 0 ? '💪▲' : c[6] < 0 ? '💪▼' : ''}</small></span><i>${c[3]} 🍃</i></button>`).join('')}</div><div class="col" style="margin-top:10px"><button class="btn pri" id="fiX">Seguir rodando</button></div>`, () => {
      $('#fiX').onclick = () => { UI.closeModal(); Game.resume(); }; $$('[data-co]').forEach(b => b.onclick = () => { if (this.comer(M, L[+b.dataset.co])) pinta(); });
    }); pinta();
  },
  barras(M) { const e = this.estado(), b = (i, n, v, c) => `<div><span>${i} ${n}</span><i><u style="width:${Math.round(v)}%;background:${c}"></u></i></div>`; return (M ? b('⚡', 'Energía', M.energy, '#ffc93c') + b('💧', 'Agua', M.agua, '#56c7ff') : '') + b(e[1], esc(e[2]), this.d().f, '#9bd341'); },
  entrenar(M) {
    const F = this.d(); M.runSub(new MGParque(M, { lvl: Math.min(3, F.ej / 3 | 0), clock0: M.clock }), s => {
      const v = s.acc >= 80 ? 2.4 : s.acc >= 55 ? 1.6 : .8; F.ej++; M.energy = clamp(M.energy - 10, 5, 100); M.agua = clamp(M.agua - 14, 0, 100); this.sumar(v); Save.data.xp += 10 + Math.round(s.acc / 8); if (JE.rpg) JE.rpg.ganarSkill('resistencia', 6); Save.save(); M._ejT = M.t + 90;
      M.ride.stamp = { t: 2.2, title: '¡BUEN ENTRENO!', sub: s.acc + ' % al ritmo', bg: PAL.vd }; Snd.sfx('win');
    });
  }
};
/* las barras del parque: la misma mecánica de ritmo de la pausa activa, con otro sitio y sin uniforme */
class MGParque extends MGPausa {
  constructor(p, o) { super(p, o); this.crew.forEach((c, i) => { c.p.shirt = ['#ff6b5a', '#56c7ff', '#ffc93c'][i]; }); this.coach = 'Sigue el ritmo: desliza o toca la flecha cuando la tarjeta llegue al círculo.'; }
  render(V) {
    const b = V.b, vw = V.vw, vh = V.vh, gy = Math.round(vh * .66), k = Math.max(1, Math.min(3, Math.floor(vh / 60))); b.drawImage(Art.panorama(vw, vh, this.min, gy - 14), 0, 0); prect(b, 0, gy - 14, vw, vh, '#5d9c4b'); for (let x = 0; x < vw; x += 9) prect(b, x, gy - 14 + (x * 7 % 30), 2, 1, '#79b864'); prect(b, 0, gy + 4, vw, 12, '#c9b48a');
    for (const x of [.12, .8]) { const a = Math.round(vw * x); prect(b, a, gy - 34, 2, 32, '#c0392b'); prect(b, a + 20, gy - 34, 2, 32, '#c0392b'); prect(b, a, gy - 34, 22, 2, '#ffc93c'); }
    this.crew.forEach((c, i) => drawPose(b, Math.round(vw * (.24 + i * .26)), gy - 6, this.poseAt(this.t - c.lag), c.p, Math.max(1, k - 1))); drawPose(b, Math.round(vw * .5), gy + 12, this.poseAt(this.t), Art.me(), k);
  }
  hud(V) { this.o.st = ''; super.hud(V); }
}

(function () {
  Save.registrar('fisico', 'objeto', '99zz5-fisico.js');
  const P = ModeUsuarioR.prototype, vale = M => M.free && !M.net && !(M.meta && M.meta.net) && M.id !== 'carrera';
  const _ini = P.libreInit; P.libreInit = function () { const r = _ini.apply(this, arguments); this.agua = 100; this.lleno = 0; this.bajon = 0; this._km0 = 0; return r; };
  const _tick = P.tick;
  P.tick = function (dt) {
    const e0 = this.energy; _tick.call(this, dt); if (!vale(this) || this.agua == null) return; const R = this.ride, p = R.p, rueda = p.v > 5;
    if (this.energy < e0) this.energy = clamp(e0 - (e0 - this.energy) * Fisico.gasto(this), 0, 100);
    const h = this.clock / 60, sol = h > 10.5 && h < 15.5 && !this.mods.rain ? 1.5 : 1; if (rueda) this.agua = clamp(this.agua - .16 * sol * dt * velMul(this), 0, 100);
    if (this.lleno > 0) this.lleno -= dt; if (this.bajon > 0 && (this.bajon -= dt) <= 0) this.energy = Math.max(8, this.energy - 18);
    if (this.agua < 15 && !this._sed) { this._sed = 1; if (JE.ui) JE.ui.toast('💧 Tienes sed: busca un parque o una tienda'); } if (this.agua > 40) this._sed = 0;
    const km = R.stats.dist * M_PER_PX / 1000; if (km - this._km0 > .5) { this._km0 = km; Fisico.sumar(p.veh === 'bike' || p.veh === 'walk' || !p.veh ? .12 : .02); }
  };
  const _sp = P.speedMul; P.speedMul = function () { let v = _sp.apply(this, arguments); if (vale(this) && this.agua != null) v *= (.97 + Fisico.d().f * .0006) * (this.lleno > 0 ? .93 : 1); return v; };
  if (typeof HUD21 !== 'undefined') for (const k of ['ejercicio', 'bebedero', 'comer']) if (!HUD21.CTX.includes(k)) HUD21.CTX.push(k);
  const _act = P.actions;
  P.actions = function () {
    const a = _act.apply(this, arguments); if (!vale(this) || this.sub || this.sitting || this.agua == null) return a; const i = a.findIndex(x => x.id === 'bebida'); if (i >= 0) a.splice(i, 1);
    const p = this.ride.p; if (p.v > 6) return a; if (!(Math.abs(this.t - (this._coT || -9)) < .5)) { this._coT = this.t; const s = typeof Hoy !== 'undefined' ? Hoy.estacionCerca(this, p.x, p.y) : null, L = this.nearLM(); this._co = s && dist(s.x, s.y, p.x, p.y) < 40 * WK ? 'Tienda de ' + s.name : L ? 'Puesto de ' + L.name.split(' · ')[0] : ''; }
    const v = this.ride.tileAt(), parque = v === TT.PLAZA || v === TT.GRASS; if (this._co && !a.some(x => x.id === 'venta')) a.push({ id: 'comer', icon: 'hoja', label: 'Comer', fn: () => Fisico.abrir(this, this._co) });
    if (parque) { if (this.agua < 80) a.push({ id: 'bebedero', icon: 'hoja', label: 'Agua', fn: () => { this.agua = 100; Snd.sfx('ok'); UI.toast('💧 Agua fresca del bebedero'); } }); if (!(this._ejT > this.t) && this.energy > 15) a.push({ id: 'ejercicio', icon: 'usuario', label: 'Ejercicio', fn: () => Fisico.entrenar(this) }); }
    return a;
  };
  /* las ventas del valle (99zz3-tiendas.js) también cuentan para el cuerpo: agua y estado físico según lo que se tome */
  if (typeof Tiendas !== 'undefined') {
    const V = { agua: [60, .3], guarapo: [40, -.2], mango: [42, .5], salpicon: [38, .7], arepa: [0, .3] }, efecto = (M, id) => { if (M.agua == null || !V[id]) return; M.agua = clamp(M.agua + V[id][0], 0, 100); Fisico.sumar(V[id][1]); };
    const _co = Tiendas.comprar; Tiendas.comprar = function (M, t, id) { const r = _co.apply(this, arguments); if (r) efecto(M, id); return r; };
    const _ag = Tiendas.agua; Tiendas.agua = function (M) { const r = _ag.apply(this, arguments); if (r) efecto(M, 'agua'); return r; };
  }
  const _info = P.info; P.info = function () { const i = _info.apply(this, arguments); if (vale(this) && this.agua != null && this.agua < 50 && i.chips) i.chips.splice(2, 0, { t: '💧 ' + Math.round(this.agua) + '%', c: this.agua < 15 ? 'bad' : 'warn' }); return i; };
  /* el avatar: el estado físico al lado del personaje */
  const _av = UI.avatar; UI.avatar = function (first) { const r = _av.apply(this, arguments), c = $('#avPrev'); if (c && !first && !$('.fisB')) c.insertAdjacentHTML('afterend', '<div class="fisB">' + Fisico.barras() + '</div>'); return r; };
  LOGROS.push(
    { id: 'enforma', name: 'En forma', desc: 'Lleva tu estado físico a «En forma»', icon: 'usuario', test: S => !!(S.fisico && S.fisico.f >= 62) },
    { id: 'buenmuela', name: 'Buena muela', desc: 'Prueba los 12 platos y bebidas del valle', icon: 'estrella', test: S => !!(S.flags && S.flags.menu && Object.keys(S.flags.menu).length >= COMIDAS.length) },
    { id: 'barras10', name: 'Las barras del parque', desc: 'Entrena 10 veces en los parques', icon: 'usuario', test: S => !!(S.fisico && S.fisico.ej >= 10) }
  );
})();
