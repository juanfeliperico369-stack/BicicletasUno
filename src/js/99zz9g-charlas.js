/* =====================================================================
   CONVERSACIONES QUE CAMBIAN EL BARRIO · el texto como mecánica
   Ocho vecinos te piden decidir algo de su cuadra. Conversas, preguntas y escoges; lo que escojas queda construido en el valle para
   siempre, sirve de algo cuando vuelves a pasar, y el vecino lo recuerda.
   - El contenido está en contenido/guion/charlas.json: nodos con lo que dice el vecino y opciones {t: texto, a: nodo, si: condición,
     ef: efectos}. Condiciones: hojas (las que hay que tener). Efectos: hojas, rep (reputación en la comuna) y huella.
   - Mientras lees, el juego espera; la cámara no se mueve y el valle se ve detrás. Las opciones se escogen con el dedo, con 1 a 4, con
     la cruceta del control o con Tab. Salir no gasta la decisión: la charla empieza de nuevo la próxima vez.
   - Una HUELLA es lo que quedó: jardín, banca, bebedero, taller, farol, estante de libros o mural. Al pasar cerca, una vez por partida,
     ayuda (las tablas de abajo). En el valle 3D es un objeto más (src/3d/hibrido.js); en ahorro, su dibujo.
   Guarda en 'charlas': { hechas: { idCharla: { fin, huella } } }. El efecto se aplica una sola vez, al llegar al final.
   ===================================================================== */
Save.registrar('charlas', 'objeto', 'decisiones con los vecinos (99zz9g-charlas.js)');
const HUELLAS = {
  jardin: { n: 'Jardín', col: '#4c9a3f', da: '+2 hojas', f: () => { Save.data.stats.leaves = (Save.data.stats.leaves | 0) + 2; } },
  banca: { n: 'Banca', col: '#b5761f', da: '+15 de energía', f: M => { M.energy = Math.min(100, M.energy + 15); } },
  bebedero: { n: 'Bebedero', col: '#56c7ff', da: 'agua completa', f: M => { M.agua = 100; M.energy = Math.min(100, M.energy + 5); } },
  taller: { n: 'Poste de taller', col: '#e8582c', da: 'Impulso cargado', f: () => { if (JE.impulso) JE.impulso.c = 100; } },
  farol: { n: 'Farol', col: '#ffc93c', da: '+15 puntos', f: M => { M.score += 15; } },
  libros: { n: 'Estante de libros', col: '#d6409f', da: '+10 de experiencia', f: () => { Save.data.xp = (Save.data.xp | 0) + 10; } },
  mural: { n: 'Mural', col: '#8a5cf0', da: '+15 puntos', f: M => { M.score += 15; } }
};
const Charlas = JE.charlas = {
  CERCA: 14,
  lista() { return typeof GUION !== 'undefined' && Array.isArray(GUION.charlas) ? GUION.charlas : []; },
  d() { const S = Save.data; if (!S.charlas || typeof S.charlas !== 'object' || Array.isArray(S.charlas)) S.charlas = {}; const D = S.charlas; if (!D.hechas || typeof D.hechas !== 'object' || Array.isArray(D.hechas)) D.hechas = {}; return D; },
  de(pid) { const D = this.d(); return this.lista().find(c => c.quien === pid && !D.hechas[c.id]) || null; },
  pers(id) { return typeof Trama !== 'undefined' ? Trama.personajes().find(p => p.id === id) || null : null; },
  puede(o) { return !(o.si && o.si.hojas && hojas() < o.si.hojas); },
  /* lo que ya quedó en el valle: a unos pasos del vecino, sobre suelo libre y siempre en el mismo sitio */
  huellas() {
    const H = this.d().hechas, k = Object.keys(H).length; if (this._h && this._hk === k) return this._h; const l = [];
    for (const c of this.lista()) {
      const h = H[c.id], p = h && HUELLAS[h.huella] && this.pers(c.quien); if (!p) continue; const a0 = (Caras.hash(c.id) % 628) / 100; let x = p.x, y = p.y;
      for (let i = 0; i < 16; i++) { const a = a0 + i * TAU / 16, qx = p.x + Math.cos(a) * 5 * PXM, qy = p.y + Math.sin(a) * 5 * PXM, t = JE.map.get(Math.floor(qx / TS), Math.floor(qy / TS)); if (!SOLID[t] && t !== TT.ROAD && t !== TT.AVE && t !== TT.AUTO && t !== TT.CICLO) { x = qx; y = qy; break; } }
      l.push({ id: c.id, tipo: h.huella, x, y, quien: p.name });
    }
    this._hk = k; return (this._h = l);
  },
  /* pasar junto a una huella: su ayuda, una vez por partida */
  pasar(M) {
    const P = M.ride.p, U = M._huellas || (M._huellas = {}); for (const h of this.huellas()) {
      if (U[h.id] || dist(h.x, h.y, P.x, P.y) > this.CERCA * PXM) continue; U[h.id] = 1; const T = HUELLAS[h.tipo]; T.f(M); Snd.sfx('coin'); M.ride.float(T.n + ': ' + T.da, PAL.amb); if (JE.efx.gracias) JE.efx.gracias(h.x, h.y);
    }
  },
  aplicar(M, C, e, fin) {
    const D = this.d(); if (D.hechas[C.id]) return false; e = e || {};
    if (e.hojas > 0) Save.data.stats.leaves = (Save.data.stats.leaves | 0) + e.hojas; else if (e.hojas < 0) Save.data.spent = (Save.data.spent | 0) - e.hojas;
    if (JE.rpg) JE.rpg.ganarSkill('civismo', 4 + (e.rep | 0)); D.hechas[C.id] = { fin, huella: e.huella }; const p = this.pers(C.quien); this.memoria();
    if (M) { M.score += 40; (M._huellas || (M._huellas = {}))[C.id] = 1; if (JE.efx.gracias && p) JE.efx.gracias(p.x, p.y); }
    if (JE.diario) JE.diario.anotar(`Decidiste con ${p ? p.name : C.quien}: «${C.titulo}»`, '💬');
    const nw = typeof Logros !== 'undefined' ? Logros.check() : []; if (nw && nw.length && JE.ui) setTimeout(() => JE.ui.toast('🏅 Logro: ' + nw.map(l => l.name).join(', ')), 1800);
    Save.save(); return true;
  },
  /* el vecino recuerda: su saludo pasa a ser el de lo que decidiste */
  memoria() { const H = this.d().hechas; for (const c of this.lista()) { const h = H[c.id], p = h && this.pers(c.quien); if (p && c.luego && c.luego[h.fin]) p.saludo = c.luego[h.fin]; } },

  /* ---------- la conversación ---------- */
  act: null,
  abrir(M, C) {
    if (this.act || !M || M.net) return; const p = this.pers(C.quien); if (!p) return; Caras.ocultar(); Snd.sfx('tap');
    this.act = { M, C, p, ef: null, pausa: Game.paused, foco: document.activeElement }; Game.paused = true; document.body.classList.add('charlando');
    let el = $('#chV'); if (!el) { el = document.createElement('div'); el.id = 'chV'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'chQ'); $('#sGame').appendChild(el); }
    el.hidden = false; this.nodo('inicio');
  },
  nodo(k) {
    const A = this.act, N = A.C.nodos[k], el = $('#chV'); A.k = k;
    if (N.fin) this.aplicar(A.M, A.C, A.ef, k); const h = N.fin && A.ef && HUELLAS[A.ef.huella], O = N.fin ? [{ t: 'Seguir pedaleando', salir: 1 }] : N.op;
    el.innerHTML = `<div class="chC"><img src="${Caras.url(A.p.name, 128, N.fin ? 'sonrisa' : 'neutral')}" alt=""><div class="chG"><b id="chQ">${esc(A.p.name)}</b><p>${esc(N.dice)}</p>${h ? `<p class="chH"><i style="background:${h.col}"></i><span>Queda en el barrio: <b>${esc(h.n)}</b></span></p>` : ''}</div></div>`
      + `<div class="chO">${O.map((o, i) => { const si = this.puede(o), n = o.si && o.si.hojas; return `<button data-op="${i}" ${si ? '' : 'disabled'} class="${o.salir ? 'fin' : ''}"><kbd>${i + 1}</kbd><span>${esc(o.t)}</span>${n ? `<em>${n} 🍃</em>` : ''}</button>`; }).join('')}</div>${N.fin ? '' : '<button class="chX" aria-label="Dejar la conversación">Después</button>'}`;
    $$('[data-op]', el).forEach(b => b.onclick = () => this.escoger(+b.dataset.op)); const x = $('.chX', el); if (x) x.onclick = () => this.cerrar(); this.ops = O; const f = $('[data-op]:not([disabled])', el); if (f) f.focus({ preventScroll: true });
  },
  escoger(i) { const A = this.act, o = A && this.ops[i]; if (!o || !this.puede(o)) return; Snd.sfx(o.salir ? 'tap' : 'ok'); if (o.salir) return this.cerrar(); if (o.ef) A.ef = o.ef; this.nodo(o.a); },
  cerrar() { const A = this.act; if (!A) return false; this.act = null; const el = $('#chV'); if (el) { el.hidden = true; el.innerHTML = ''; } document.body.classList.remove('charlando'); Game.paused = A.pausa; Game.last = performance.now(); if (A.foco && A.foco.isConnected && A.foco.focus) A.foco.focus({ preventScroll: true }); return true; }
};
LOGROS.push({ id: 'manos_barrio', name: 'El barrio lo haces tú', desc: 'Decide con 4 vecinos qué queda en su cuadra', icon: 'estrella', test: S => !!(S.charlas && S.charlas.hechas && Object.keys(S.charlas.hechas).length >= 4) });
(function () {
  const st = document.createElement('style'); st.id = 'chCss';
  st.textContent = '#chV{position:absolute;left:50%;bottom:calc(var(--sab,0px) + 14px);transform:translateX(-50%);z-index:26;width:min(94vw,560px);max-height:calc(100% - 90px);overflow:auto;box-sizing:border-box;color:#0a2342;font-family:Cuerpo,system-ui,sans-serif;filter:drop-shadow(0 6px 0 #0a234266)}#chV[hidden]{display:none}'
    + '.chC{display:grid;grid-template-columns:84px 1fr;align-items:end;gap:0}.chC img{width:96px;height:96px;object-fit:cover;border-radius:50% 50% 8px 50%;border:4px solid #0a2342;background:#9bd341;box-sizing:border-box;position:relative;z-index:1}'
    + '.chG{position:relative;background:#fffdf4;border:4px solid #0a2342;border-radius:18px 18px 18px 4px;padding:12px 16px 14px 20px;margin-bottom:10px}.chG>b{font:800 19px/1 Rotulo,Titulos,system-ui;display:block;margin-bottom:6px}.chG p{margin:0;font-size:calc(17px*var(--u,1));line-height:1.38}.chG .chH{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:calc(15px*var(--u,1))}.chH i{width:14px;height:14px;border-radius:4px;box-shadow:0 0 0 2px #0a2342;flex:none}'
    + '.chO{display:grid;gap:7px}.chO button{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;box-sizing:border-box;padding:9px 14px;border:4px solid #0a2342;border-radius:12px;background:#ffc93c;color:#0a2342;font:700 calc(16px*var(--u,1))/1.25 Cuerpo,system-ui;text-align:left;cursor:pointer}.chO button:active{transform:translateY(2px)}.chO button.fin{background:#9bd341}.chO button:disabled{background:#d8d3c2;color:#4d5868;cursor:default}.chO button:focus-visible,.chX:focus-visible{outline:4px solid #fff;outline-offset:-1px}.chO span{flex:1}.chO kbd{font:800 14px Rotulo,Titulos,system-ui;width:24px;height:24px;border-radius:50%;background:#0a2342;color:#fff;display:grid;place-items:center;flex:none}.chO em{font-style:normal;white-space:nowrap}'
    + '.chX{display:block;margin:8px auto 0;min-height:44px;padding:0 22px;border:0;border-radius:22px;background:#0a2342e6;color:#fff;font:700 15px Cuerpo,system-ui;cursor:pointer}body.charlando #actBar,body.charlando #camBar,body.charlando #b3dBici,body.charlando #coach,body.charlando #mnt{visibility:hidden}';
  document.head.append(st);
  const _act = ModeUsuarioR.prototype.actions;
  ModeUsuarioR.prototype.actions = function () {
    const a = _act.call(this); if (!this.free || this.net || this.sub || this.sitting || !this.ride || this.mirador || (typeof Paseo !== 'undefined' && Paseo.on(this))) return a;
    const p = typeof Trama !== 'undefined' && Trama.cerca(this), C = p && Charlas.de(p.id); if (C) a.push({ id: 'charla', icon: 'estrella', label: '💬 Conversar', fn: () => Charlas.abrir(this, C) }); return a;
  };
  if (typeof HUD21 !== 'undefined' && !HUD21.CTX.includes('charla')) HUD21.CTX.unshift('charla');
  if (typeof ICO21 !== 'undefined') ICO21.charla = 'M4 4h16v11h-9l-5 5v-5H4z M8 9.500h.01 M12 9.500h.01 M16 9.500h.01';
  const _tick = ModeUsuarioR.prototype.tick; ModeUsuarioR.prototype.tick = function (dt) { _tick.call(this, dt); if (this.free && this.ride && !this.net && !JE.headless) Charlas.pasar(this); };
  const _init = ModeUsuarioR.prototype.libreInit; ModeUsuarioR.prototype.libreInit = function () { const r = _init.apply(this, arguments); if (this.free) try { Charlas.memoria(); } catch (e) { JE.errors.push('charlas: ' + e.message); } return r; };
  addEventListener('keydown', e => { if (!Charlas.act || e.ctrlKey || e.metaKey) return; const n = /^(?:Digit|Numpad)([1-4])$/.exec(e.code); if (n) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) Charlas.escoger(+n[1] - 1); } else if (e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); Charlas.cerrar(); } else e.stopImmediatePropagation(); }, true);
  /* si la partida termina o se pausa con una charla abierta, se cierra primero */
  for (const k of ['stop', 'finish']) { const f = Game[k]; Game[k] = function () { Charlas.cerrar(); return f.apply(this, arguments); }; }
  const _sigue = Game.resume; Game.resume = function () { if (Charlas.act) return Charlas.cerrar(); return _sigue.apply(this, arguments); };
  const _pausa = Game.pause; Game.pause = function () { if (Charlas.act) return Charlas.cerrar(); return _pausa.apply(this, arguments); };
  if (JE.atras) { const _at = JE.atras; JE.atras = function () { if (Charlas.cerrar()) return true; return _at.apply(this, arguments); }; }
  /* «Hoy en el valle»: el vecino más cercano que quiere que decidas */
  if (typeof Hoy !== 'undefined') Hoy.fuentes.push((M, add) => {
    if (M.net) return; const P = M.ride.p; let b = null, bd = 1e9; for (const C of Charlas.lista()) { if (Charlas.d().hechas[C.id]) continue; const p = Charlas.pers(C.quien); if (!p) continue; const d = dist(p.x, p.y, P.x, P.y); if (d < bd) { bd = d; b = [p, C]; } }
    if (b) add('historia', '💬', b[0].name + ' quiere tu opinión: ' + b[1].titulo, b[0].x, b[0].y + 8 * WK, { aqui: () => Charlas.abrir(M, b[1]) });
  });
  /* en ahorro: la huella dibujada en su sitio */
  const _hl = Ride.prototype.hudLife; Ride.prototype.hudLife = function (V, sx, sy, W) {
    _hl.call(this, V, sx, sy, W); const M = this.mode; if (!M || !M.free || M.net || !W || this.big || (window.ENCICLA3D && ENCICLA3D.activo)) return; const P = this.p, c = V.ctx;
    for (const h of Charlas.huellas()) { if (dist(h.x, h.y, P.x, P.y) > 240 * WK) continue; const q = W(h.x, h.y); if (q.x < -30 || q.x > V.w + 30 || q.y < 50 || q.y > V.h - 40) continue; const T = HUELLAS[h.tipo]; c.fillStyle = '#0a2342'; c.beginPath(); c.roundRect(q.x - 12, q.y - 12, 24, 24, 7); c.fill(); c.fillStyle = T.col; c.beginPath(); c.roundRect(q.x - 9.500, q.y - 9.500, 19, 19, 5); c.fill(); V.text(T.n, q.x, q.y + 26, { size: 11, align: 'center', color: '#fff', stroke: '#0a2342', sw: 3 }); }
  };
})();
