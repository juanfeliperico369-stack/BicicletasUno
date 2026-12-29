/* =====================================================================
   LAS VENTAS DEL VALLE · tomar algo en la calle devuelve la energía.
   - En los parques y los lugares del valle hay ventas de tres clases: jugos, guarapo y arepas. Son inventadas: los nombres son
     del juego, no de negocios reales, y no anuncian nada.
   - Se paga con las hojas verdes que se recogen al pedalear (la misma moneda de la tienda de «Mi ciclista»). Quien llega sin
     hojas y cansado recibe un vaso de agua: el juego nunca deja a nadie varado.
   - Cada venta tiene su especialidad: rinde un poco más en su casa. Las visitadas quedan en la libreta («Ventas del valle»).
   - Se llega con el GPS desde «Hoy en el valle» cuando la energía va baja.
   En EnCicla 3D cada venta es su carreta en el andén (src/3d/actores.js lee Tiendas.lista()).
   Se guarda en 'tiendas' (objeto), registrada como pide 98v-claves.js.
   ===================================================================== */
Save.registrar('tiendas', 'objeto', 'ventas del valle (99zz3-tiendas.js)');
const Tiendas = JE.tiendas = {
  CLASES: [
    { id: 'jugos', ic: '🥭', n: 'Jugos', nombres: ['Jugos La Sombrita', 'Frutas Doña Nena', 'El Mango Biche', 'Jugos El Paradero', 'La Fruta Fresca', 'Jugos La Rueda', 'Salpicón de la Esquina', 'Frutas El Vecino'] },
    { id: 'guarapo', ic: '🥤', n: 'Guarapo', nombres: ['Guarapo Don Chepe', 'El Trapiche Rodante', 'Guarapo La Loma', 'La Caña Dulce', 'Guarapo El Pedal', 'El Trapichito', 'Guarapo Buen Viaje', 'La Panela'] },
    { id: 'arepas', ic: '🫓', n: 'Arepas', nombres: ['Arepas La Abuela', 'El Fogón de Rosa', 'Arepas Doña Mery', 'La Parrillita', 'Arepas El Descanso', 'El Maíz Tostado', 'Arepas La Bajada', 'El Fogoncito'] }
  ],
  /* lo que se vende: hojas que cuesta y energía que devuelve; casa: la venta donde es la especialidad */
  CARTA: [
    { id: 'agua', ic: '💧', n: 'Botella de agua', hojas: 1, e: 20 },
    { id: 'guarapo', ic: '🥤', n: 'Guarapo con limón', hojas: 2, e: 38, casa: 'guarapo' },
    { id: 'mango', ic: '🥭', n: 'Jugo de mango', hojas: 3, e: 52, casa: 'jugos' },
    { id: 'salpicon', ic: '🍉', n: 'Salpicón', hojas: 4, e: 68, casa: 'jugos' },
    { id: 'arepa', ic: '🫓', n: 'Arepa con queso', hojas: 5, e: 85, casa: 'arepas' }
  ],
  CASA: 1.25, AQUI: 22, _l: null,
  d() { const S = Save.data; if (!S.tiendas || typeof S.tiendas !== 'object' || Array.isArray(S.tiendas)) S.tiendas = {}; const D = S.tiendas; if (!Array.isArray(D.vistas)) D.vistas = []; D.compras = D.compras | 0; return D; },
  /* una venta por lugar del valle, en el andén abierto junto a su parque: siempre las mismas y en el mismo sitio */
  lista() {
    if (this._l) return this._l; if (!JE.map || !JE.map.poi || typeof PUBLIC_LM !== 'function') return [];
    const n = [0, 0, 0], l = [];
    PUBLIC_LM().forEach((L, i) => {
      const o = JE.map.nearestOpen(Math.floor(L.x + L.w * .25), Math.floor(L.y + L.h) + 1, false); if (!o) return;
      const x = o.x * TS + TS / 2, y = o.y * TS + TS / 2; if (l.some(t => dist(t.x, t.y, x, y) < 90 * PXM)) return;
      const c = i % 3, C = this.CLASES[c], k = n[c]++, nm = C.nombres[k % C.nombres.length];
      l.push({ id: 't_' + L.id, clase: C.id, c, ic: C.ic, x, y, name: nm + (k >= C.nombres.length ? ' ' + (1 + Math.floor(k / C.nombres.length)) : ''), donde: L.name || '' });
    });
    return (this._l = l);
  },
  cerca(M, r) { const P = M.ride.p; let b = null, bd = (r || this.AQUI) * PXM; for (const t of this.lista()) { const d = dist(t.x, t.y, P.x, P.y); if (d < bd) { bd = d; b = t; } } return b; },
  rinde(t, p) { return Math.round(p.e * (p.casa === t.clase ? this.CASA : 1)); },
  comprar(M, t, id) {
    const p = this.CARTA.find(q => q.id === id); if (!p || !M || !M.ride) return false; const S = Save.data, e0 = M.energy;
    if (this.llena(M)) { if (JE.ui) JE.ui.toast('💪 Tienes la energía llena: vuelve cuando la necesites'); return false; }
    if (hojas() < p.hojas) { Snd.sfx('bad'); if (JE.ui) JE.ui.toast('🍃 ' + (p.hojas - hojas() === 1 ? 'Te falta 1 hoja' : 'Te faltan ' + (p.hojas - hojas()) + ' hojas') + '. Se recogen pedaleando por las ciclorrutas'); return false; }
    S.spent = (S.spent | 0) + p.hojas; return this._tomar(M, t, p.n, p.ic, this.rinde(t, p));
  },
  llena(M) { return M.energy >= 99.5 && !(M.agua < 80); },   /* con sed se puede tomar aunque la energía esté llena */
  /* sin hojas y cansado: agua de la casa */
  invita(M) { return hojas() < 1 && M.energy < 40; },
  agua(M, t) { return this.invita(M) ? this._tomar(M, t, 'Vaso de agua', '💧', 25) : false; },
  _tomar(M, t, n, ic, e) {
    const D = this.d(), e0 = M.energy; M.energy = Math.min(100, M.energy + e); M.tiredTold = 0; D.compras++;
    if (!D.vistas.includes(t.id)) { D.vistas.push(t.id); if (JE.diario) JE.diario.anotar('Paraste en ' + t.name + ' (' + t.donde + ')', t.ic); }
    Snd.sfx('coin'); M.ride.float(ic + ' +' + Math.round(M.energy - e0) + ' energía', PAL.vd1);
    const nw = typeof Logros !== 'undefined' ? Logros.check() : []; if (nw && nw.length && JE.ui) setTimeout(() => JE.ui.toast('🏅 Logro: ' + nw.map(l => l.name).join(', ')), 1800);
    Save.save(); return true;
  },
  abrir(M, t) {
    Game.paused = true; const seguir = () => { UI.closeModal(); Game.resume(); };
    const pinta = () => {
      const e = Math.round(M.energy), D = this.d(), H = hojas(), libre = this.invita(M);
      const fila = p => { const r = this.rinde(t, p), casa = p.casa === t.clase, no = H < p.hojas || this.llena(M); return `<button class="btn ${casa ? 'amb' : 'gh'}" data-tomar="${p.id}" ${no ? 'disabled' : ''} style="display:grid;grid-template-columns:34px 1fr auto;gap:8px;align-items:center;text-align:left;min-height:56px;width:100%${no ? ';opacity:.55' : ''}"><span style="font-size:26px">${p.ic}</span><span><b>${esc(p.n)}</b>${casa ? ' ⭐' : ''}<br><small>+${r} de energía</small></span><b>🍃 ${p.hojas}</b></button>`; };
      UI.modal(`<h2>${t.ic} ${esc(t.name)}</h2><p class="m" style="margin:2px 0 8px">${esc(t.donde)} · tienes 🍃 ${H} ${H === 1 ? 'hoja' : 'hojas'}</p>
        <div role="meter" aria-label="Energía" aria-valuenow="${e}" aria-valuemin="0" aria-valuemax="100" style="height:16px;border-radius:8px;background:#0a234233;overflow:hidden;margin-bottom:4px"><div style="height:100%;width:${e}%;background:${e < 25 ? PAL.cor : e < 60 ? PAL.amb : PAL.vd}"></div></div>
        <p class="m" style="margin:0 0 10px">⚡ ${e} de 100</p>
        <div class="col" style="gap:8px;max-height:46vh;overflow:auto">${libre ? '<button class="btn pri" id="tdAgua" style="min-height:52px">💧 Vaso de agua · la casa invita</button>' : ''}${this.CARTA.map(fila).join('')}</div>
        <p class="m" style="margin:10px 0 8px">⭐ La especialidad rinde más. Ventas visitadas: ${D.vistas.length} de ${this.lista().length}</p>
        <button class="btn ${e >= 60 ? 'pri' : 'gh'}" id="tdSeguir" style="width:100%">🚲 Seguir pedaleando</button>`, () => {
        $('#tdSeguir').onclick = () => { Snd.sfx('tap'); seguir(); };
        const a = $('#tdAgua'); if (a) a.onclick = () => { this.agua(M, t); pinta(); };
        $$('[data-tomar]').forEach(b => b.onclick = () => { if (this.comprar(M, t, b.dataset.tomar)) pinta(); });
      });
    };
    pinta();
  },
  /* la carreta en el mapa 2D: toldo de franjas, mostrador y lo que vende. En 3D el modelo está en el andén y aquí va solo el nombre */
  dibujar(V, q, t, cerca) {
    const c = V.ctx, en3D = !!(window.ENCICLA3D && ENCICLA3D.activo), col = ['#ffb02e', '#4c9a3f', '#e8582c'][t.c];
    if (!en3D) {
      c.save(); c.translate(q.x, q.y); c.lineWidth = 1.5; c.strokeStyle = '#0a2342'; c.fillStyle = '#0a234233'; c.beginPath(); c.ellipse(0, 3, 15, 4, 0, 0, TAU); c.fill();
      c.fillStyle = '#f7efe0'; c.fillRect(-11, -9, 22, 11); c.strokeRect(-11, -9, 22, 11); c.fillStyle = col; c.fillRect(-11, -4, 22, 6);
      c.fillStyle = '#5a4630'; c.fillRect(-12, -22, 2, 14); c.fillRect(10, -22, 2, 14);
      for (let i = 0; i < 6; i++) { c.fillStyle = i & 1 ? '#fff' : col; c.beginPath(); c.moveTo(-15 + i * 5, -27); c.lineTo(-10 + i * 5, -27); c.lineTo(-10 + i * 5, -20); c.arc(-12.5 + i * 5, -20, 2.5, 0, Math.PI); c.closePath(); c.fill(); }
      c.strokeRect(-15, -27, 30, 7); c.restore(); V.text(t.ic, q.x, q.y - 8, { size: 11, align: 'center' });
    }
    if (cerca) V.text(t.ic + ' ' + t.name, q.x, q.y - 34, { size: 12, align: 'center', color: '#fff', bg: '#0a2342dd', pad: 3 });
  }
};
LOGROS.push({ id: 'ventas5', name: 'Cliente de la casa', desc: 'Toma algo en 5 ventas distintas del valle', icon: 'estrella', test: S => !!(S.tiendas && S.tiendas.vistas && S.tiendas.vistas.length >= 5) });
(function () {
  const _act = ModeUsuarioR.prototype.actions;
  ModeUsuarioR.prototype.actions = function () {
    const a = _act.call(this); if (!this.free || this.sub || this.sitting || !this.ride || this.mirador || this.net || (typeof Paseo !== 'undefined' && Paseo.on(this))) return a;
    if (this.ride.p.v > this.ride.stats_().max * .5) return a;
    const t = Tiendas.cerca(this); if (t) { const i = a.findIndex(q => q.id === 'bebida'); if (i >= 0) a.splice(i, 1); }   /* con una venta al lado manda su carta, no la bebida de la estación */
    if (t) a.push({ id: 'venta', icon: 'hoja', label: t.ic + ' Tomar algo', fn: () => Tiendas.abrir(this, t) });
    return a;
  };
  if (typeof HUD21 !== 'undefined' && !HUD21.CTX.includes('venta')) HUD21.CTX.unshift('venta');
  if (typeof ICO21 !== 'undefined') ICO21.venta = 'M7 8h10l-1 12H8z M6 5h12v3H6z M12 5l2-4';
  const _hl = Ride.prototype.hudLife;
  Ride.prototype.hudLife = function (V, sx, sy, W) {
    _hl.call(this, V, sx, sy, W); const M = this.mode; if (!M || !M.free || M.net || !W || this.big) return; const P = this.p;
    for (const t of Tiendas.lista()) { const d = dist(P.x, P.y, t.x, t.y); if (d > 240 * WK) continue; const q = W(t.x, t.y); if (q.x < -30 || q.x > V.w + 30 || q.y < 60 || q.y > V.h - 40) continue; Tiendas.dibujar(V, q, t, d < 110 * WK); }
  };
  if (typeof Hoy !== 'undefined') Hoy.fuentes.push((M, add) => {
    if (!(M.energy < 40)) return; const P = M.ride.p; let b = null, bd = 1e9; for (const t of Tiendas.lista()) { const d = dist(t.x, t.y, P.x, P.y); if (d < bd) { bd = d; b = t; } }
    if (b) add('dia', b.ic, 'Toma algo en ' + b.name + ' y recupera energía', b.x, b.y, { prio: -1, aqui: () => Tiendas.abrir(M, b) });
  });
})();
