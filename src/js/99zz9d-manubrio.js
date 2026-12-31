/* =====================================================================
   EL MANUBRIO · los controles
   Dos pulgares y cada uno con un oficio: de un lado, a dónde vas; del otro, la bici.
   - LA GUÍA (donde estaba el joystick): un manubrio visto desde arriba que apunta a donde va la bici. Se arrastra igual que siempre,
     encima o en cualquier parte de la pantalla. El aro es el velocímetro, con los km/h abajo, y la flecha que gira por fuera dice
     hacia dónde sigue la ruta: basta poner el dedo donde está la flecha.
   - LAS MANETAS (al otro lado): Impulso y Frenar. En la ciudad 3D acompañan a Pedalear y Saltar.
   - EL IMPULSO se carga rodando bien: por la ciclorruta, timbrando a quien cruza, recogiendo hojas, haciendo trucos y a la rueda de
     otro ciclista. Se gasta sosteniendo el botón (tecla K). Un golpe le quita la mitad.
   - La columna de cámara, velocidad e ideas queda en un solo botón.
   - Con un control de consola o de computador se juega todo, menús incluidos.
   Guarda en settings: cambar (la columna abierta). El tipo de control sigue siendo settings.ctrl.
   ===================================================================== */
const Impulso = JE.impulso = {
  c: 35, on: false, luz: 0, crudo: 0, R: null, gastado: 0,
  humano(R) { return !!(R && R.p && R.mode && R.mode.ride === R && !R.mode.sub && !JE.headless && !(Game.meta && Game.meta.net && R.mode.id === 'carrera') && typeof Manejo !== 'undefined' && Manejo.humano(R)); },
  sirve(R) { return this.humano(R) && ['bike', 'ebike', 'skate', 'patines', 'scooter', 'emonopatin'].includes(R.p.veh) && !(R.libre && R.libre.on); },
  suma(n) { const a = this.c; this.c = clamp(this.c + n, 0, 100); if (n > 0 && this.c >= 100 && a < 100) { this.luz = 1; Snd.sfx('ok'); } },
  usar(v) { this.on = !!v; },
  activo() { return this.on && this.c > 0 && !!this.R; },
  paso(R, dt) {
    if (!this.sirve(R)) { if (this.R === R) this.R = null; return; } if (this.R !== R) { this.R = R; this.hj = null; this.cr = R.stats.crashes; this.be = R.stats.bells; this.tr = null; }
    const P = R.p, S = R.stats; this.luz = Math.max(0, this.luz - dt);
    if (this.activo() && P.v > 5) { this.c = Math.max(0, this.c - 34 * dt); this.gastado += dt; if (this.c <= 0) this.on = false; return; }
    /* lo que carga: rodar por la ciclorruta, las hojas, el timbre a tiempo y los trucos */
    const t = JE.map.t[Math.floor(P.y / TS) * MW + Math.floor(P.x / TS)]; if (P.v > 12) this.suma((t === TT.CICLO ? 4.2 : .9) * dt);
    const lv = Save.data.stats.leaves | 0; if (this.hj != null && lv > this.hj) this.suma(8); this.hj = lv;
    if (S.bells > this.be) { if ((R.peds || []).some(p => dist(p.x, p.y, P.x, P.y) < 46 * WK)) this.suma(9); this.be = S.bells; }
    const tr = typeof Habil !== 'undefined' ? Habil.d().trucos : 0; if (this.tr != null && tr > this.tr) this.suma(18); this.tr = tr;
    if (S.crashes > this.cr) { this.c *= .5; this.cr = S.crashes; }
  }
};
const Manetas = JE.manetas = {
  freno: false, caja: null, ver: null,
  armar() {
    if (this.caja) return this.caja; const c = this.caja = document.createElement('div'); c.id = 'manetas'; c.setAttribute('role', 'group'); c.setAttribute('aria-label', 'La bici');
    c.innerHTML = '<button type="button" class="mnt" data-mn="imp" aria-label="Impulso. Se carga rodando bien; sostenlo para ir más rápido"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18 12 11l7 7M5 12l7-7 7 7"/></svg><span>Impulso</span></button><button type="button" class="mnt" data-mn="fre" aria-label="Frenar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 1 7 0" stroke-width="3.4"/></svg><span>Frenar</span></button>';
    $('#sGame').appendChild(c); const vivos = new Map(), pone = (b, on) => { b.classList.toggle('on', on); if (b.dataset.mn === 'imp') Impulso.usar(on); else this.freno = on; };
    c.addEventListener('pointerdown', e => { const b = e.target.closest('.mnt'); if (!b) return; e.preventDefault(); e.stopPropagation(); try { b.setPointerCapture(e.pointerId); } catch (x) { } try { Snd.init(); Snd.resume(); } catch (x) { } vivos.set(e.pointerId, b); pone(b, true); vib(8); });
    const suelta = e => { const b = vivos.get(e.pointerId); if (b) { vivos.delete(e.pointerId); pone(b, false); } }; for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) c.addEventListener(k, suelta);
    c.addEventListener('click', e => { const b = e.target.closest('.mnt'); if (!b || e.detail) return; pone(b, true); setTimeout(() => pone(b, false), 900); }); c.addEventListener('contextmenu', e => e.preventDefault());
    this.soltar = () => { for (const b of vivos.values()) pone(b, false); vivos.clear(); this.freno = false; Impulso.on = false; }; return c;
  },
  soltar() { },
  /* a la vista solo cuando la bici está en la calle y la maneja una persona */
  tick() {
    const M = Game.mode, R = M && M.ride, on = !!(R && !Game.paused && !R.big && Impulso.sirve(R) && !(M.carry) && !(typeof panoOn === 'function' && panoOn(R)) && !(MapView.live && MapView.live())), c = this.armar(), d3 = document.body.classList.contains('b3d-on');
    if (on !== this.ver) { this.ver = on; document.body.classList.toggle('mnt-on', on); if (!on) this.soltar(); } if (!on) return;
    const izq = Ctrl.side() === 'izq' ? 'der' : 'izq'; if (c.dataset.lado !== izq) c.dataset.lado = izq; if (c.classList.contains('d3') !== d3) c.classList.toggle('d3', d3);
    const n = Math.round(Impulso.c / 2) * 2; if (n !== this._n) { this._n = n; c.style.setProperty('--imp', n * 3.6 + 'deg'); c.classList.toggle('lleno', n >= 100); c.classList.toggle('bajo', n < 12); }
  }
};
(function () {
  const st = document.createElement('style'); st.id = 'manubrioCss';
  st.textContent = '#manetas{position:absolute;bottom:calc(var(--sab,0px) + 84px);display:none;grid-template-columns:auto auto;gap:10px;align-items:end;z-index:21;touch-action:none;-webkit-user-select:none;user-select:none}body.mnt-on #manetas{display:grid}body.mapc #manetas{display:none}#manetas[data-lado=izq]{left:calc(14px + var(--sal,0px))}#manetas[data-lado=der]{right:calc(14px + var(--sar,0px));bottom:calc(var(--sab,0px) + 240px)}#manetas[data-lado=der] [data-mn=imp]{order:2}'
    + '.mnt{all:unset;box-sizing:border-box;position:relative;display:grid;place-items:center;align-content:center;width:58px;height:58px;border-radius:50%;color:#fff;font:700 12px/1.05 Cuerpo,system-ui,sans-serif;text-align:center;background:#0a2342b0;border:2.5px solid #ffffffb0;box-shadow:0 3px 10px #0a234255;cursor:pointer;touch-action:none;transition:transform .06s}.mnt svg{width:24px;height:24px;margin-bottom:1px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.mnt:focus-visible{outline:3px solid #ffc93c;outline-offset:2px}.mnt.on{transform:scale(.93);background:#0e2d55f2}'
    + '.mnt[data-mn=imp]{width:76px;height:76px;border-color:transparent;background:radial-gradient(closest-side,#0a2342d9 calc(100% - 7px),transparent calc(100% - 6px)),conic-gradient(#ffc93c var(--imp,120deg),#ffffff38 0)}#manetas.lleno .mnt[data-mn=imp]{box-shadow:0 0 0 4px #ffc93c55,0 3px 10px #0a234255}#manetas.bajo .mnt[data-mn=imp]{opacity:.75}.mnt[data-mn=imp].on{background:radial-gradient(closest-side,#ffc93c calc(100% - 7px),transparent calc(100% - 6px)),conic-gradient(#fff var(--imp,120deg),#ffffff38 0);color:#0a2342}'
    /* en la ciudad 3D: Impulso ocupa el puesto libre junto a Saltar, y Frenar es el de siempre */
    + '#manetas.d3 [data-mn=fre]{display:none}#manetas.d3 .mnt[data-mn=imp]{width:60px;height:60px;font-size:11px}#manetas.d3[data-lado=izq]{left:calc(102px + var(--sal,0px));bottom:calc(var(--sab,0px) + 96px)}#manetas.d3[data-lado=der]{right:calc(102px + var(--sar,0px));bottom:calc(var(--sab,0px) + 310px)}'
    + '@media (max-height:720px){.mnt[data-mn=imp]{width:66px;height:66px}.mnt{width:52px;height:52px}#manetas{bottom:calc(var(--sab,0px) + 26px)}#manetas.d3 .mnt[data-mn=imp]{width:54px;height:54px}#manetas.d3[data-lado=izq]{left:calc(90px + var(--sal,0px));bottom:calc(var(--sab,0px) + 88px)}#manetas.d3[data-lado=der]{right:calc(90px + var(--sar,0px))}}'
    /* la columna de la izquierda, en un botón */
    + '#camBar #bVer{order:-1}#camBar:not(.abre)>button:not(#bVer):not(#bCrucero):not([data-cam=norte]):not(.on){display:none}#camBar #bVer.on{background:var(--vd);color:var(--az)}#camBar #bVer.on svg{stroke:var(--az)}'
    + 'body.mando .btn:focus,body.mando button:focus,body.mando a:focus,body.mando input:focus{outline:4px solid #ffc93c!important;outline-offset:3px}.ctrlD{display:grid;grid-template-columns:1fr 1fr;gap:8px 14px;margin:10px 0;font-size:13.5px;line-height:1.35}.ctrlD b{display:block}@media (prefers-reduced-motion:reduce){.mnt{transition:none}}';
  document.head.appendChild(st);

  /* ---------- la guía: el dibujo ---------- */
  const rueda = (c, x, y, r, a0, a1, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke(); };
  Ctrl.guia = function (V, x, y, z, j) {
    const c = V.ctx, M = Game.mode, R = M && M.ride; if (!R || !R.p) return; const P = R.p, rot = View.giro ? View.rot : 0, r = 50 * z, imp = Impulso.activo(), pie = P.veh === 'walk'; let S, k = 0; try { S = JE.radares ? (Impulso.crudo++, R.stats_()) : R.stats_(); } finally { if (JE.radares) Impulso.crudo--; } try { k = Radares.kmh(R); } catch (e) { }
    const f = clamp(P.v / Math.max(1, S.max), 0, 1.4), A0 = Math.PI * .75, AT = Math.PI * 1.5; c.save();
    c.fillStyle = 'rgba(10,35,66,.62)'; c.beginPath(); c.arc(x, y, r + 5 * z, 0, TAU); c.fill(); rueda(c, x, y, r, A0, A0 + AT, 7 * z, 'rgba(255,255,255,.26)'); if (f > .02) rueda(c, x, y, r, A0, A0 + AT * Math.min(1, f / (imp || f > 1.02 ? 1.4 : 1.12)), 7 * z, imp || f > 1.05 ? '#ffc93c' : '#9bd341');
    /* hacia dónde sigue la ruta */
    const g = R.gps && R.gps.length > 1 && !R.offRoute ? R.gps[Math.min(R.gps.length - 1, 3)] : null, T = R.way || R.target; let q = null; if (T && !pie) { const D = g && dist(g.x, g.y, P.x, P.y) > 6 ? g : T; if (dist(T.x, T.y, P.x, P.y) > 14) q = Math.atan2(D.y - P.y, D.x - P.x) - rot; }
    if (q != null) { this._q = this._q == null ? q : this._q + angDiff(this._q, q) * .18; q = this._q; const R1 = r + 21 * z, R2 = r + 9 * z; c.beginPath(); c.moveTo(x + Math.cos(q) * R1, y + Math.sin(q) * R1); c.lineTo(x + Math.cos(q + .2) * R2, y + Math.sin(q + .2) * R2); c.lineTo(x + Math.cos(q - .2) * R2, y + Math.sin(q - .2) * R2); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = '#0a2342'; c.stroke(); c.fillStyle = T.col || PAL.amb; c.fill(); } else this._q = null;
    /* el manubrio, que gira con la bici, o la brújula de quien va a pie */
    const h = P.a - rot, dx = j ? j.x - j.ox : 0, dy = j ? j.y - j.oy : 0, l = Math.hypot(dx, dy), m = l > 46 ? 46 / l : 1, ux = dx * m * z, uy = dy * m * z; c.translate(x + ux * .35, y + uy * .35); c.rotate(h + Math.PI / 2); c.lineCap = 'round'; c.lineJoin = 'round';
    if (pie) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -20 * z); c.lineTo(11 * z, 12 * z); c.lineTo(0, 6 * z); c.lineTo(-11 * z, 12 * z); c.closePath(); c.fill(); }
    else { c.strokeStyle = '#eef2f6'; c.lineWidth = 5 * z; c.beginPath(); c.moveTo(-25 * z, 9 * z); c.quadraticCurveTo(-19 * z, -5 * z, 0, -6 * z); c.quadraticCurveTo(19 * z, -5 * z, 25 * z, 9 * z); c.stroke(); c.strokeStyle = PAL.vd; c.lineWidth = 9 * z; c.beginPath(); c.moveTo(-26 * z, 12 * z); c.lineTo(-23 * z, 3 * z); c.moveTo(26 * z, 12 * z); c.lineTo(23 * z, 3 * z); c.stroke(); c.fillStyle = '#eef2f6'; c.beginPath(); c.arc(0, -7 * z, 6 * z, 0, TAU); c.fill(); c.fillStyle = imp ? '#ffc93c' : '#fff6b0'; c.beginPath(); c.arc(0, -15 * z, 4 * z, 0, TAU); c.fill(); }
    c.restore(); if (j) { c.save(); c.globalAlpha = .92; c.fillStyle = PAL.vd; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(x + ux, y + uy, 15 * z, 0, TAU); c.fill(); c.stroke(); c.restore(); }
    V.text(k + ' km/h', x, j ? y - r - 9 : y + r + 1 * z, { size: Math.max(12, Math.round(13 * z)), align: 'center', color: '#fff', stroke: '#0a2342', sw: 4 });
  };
  const dib = Ctrl.draw; Ctrl.draw = function (V) { if (this.kind() !== 'fijo' || Input.joy.on) return dib.call(this, V); const a = this.anchor(); this.guia(V, a.x, a.y, this.size(), null); };
  Ctrl.palanca = function (V, j) { this.guia(V, j.ox, j.oy, 1, j); };

  /* ---------- el impulso y el freno en el paso de la bici ---------- */
  const st0 = Ride.prototype.stats_; Ride.prototype.stats_ = function () { const S = st0.apply(this, arguments); if (Impulso.crudo || Impulso.R !== this || !Impulso.activo()) return S; return Object.assign({}, S, { max: S.max * 1.42, acc: S.acc * 1.7 }); };
  const km0 = Radares.kmh; Radares.kmh = function () { Impulso.crudo++; try { return km0.apply(this, arguments); } finally { Impulso.crudo--; } };
  const up0 = Ride.prototype.update; Ride.prototype.update = function (dt, dir) {
    Impulso.paso(this, dt); const P = this.p, d3 = document.body.classList.contains('b3d-on');
    if (Impulso.R === this && !d3 && Manetas.freno) { P.v = Math.max(0, P.v - 95 * dt * (typeof VEL !== 'undefined' ? VEL : 1)); dir = P.v < 2 ? { x: 0, y: 0, m: 0 } : { x: dir && dir.m ? dir.x : Math.cos(P.a), y: dir && dir.m ? dir.y : Math.sin(P.a), m: .02 }; }
    else if (Impulso.R === this && Impulso.activo() && !(dir && dir.m > .05)) dir = { x: Math.cos(P.a), y: Math.sin(P.a), m: 1 };
    const r = up0.call(this, dt, dir); if (Impulso.R === this && Impulso.activo() && P.v > 20 && Math.random() < dt * 14) JE.efx.polvo(P.x, P.y, 1, '#e8eef2', .8); return r;
  };
  const dr0 = Game.draw; Game.draw = function () { const r = dr0.apply(this, arguments); try { Manetas.tick(); } catch (e) { if (!Manetas._e) { Manetas._e = 1; JE.errors.push('manetas: ' + e.message); } } return r; };
  for (const k of ['stop', 'finish', 'pause']) { const f = Game[k]; Game[k] = function () { Manetas.soltar(); document.body.classList.remove('mnt-on'); Manetas.ver = null; return f.apply(this, arguments); }; }
  const go0 = Game.start; Game.start = function () { Impulso.c = 35; Impulso.on = false; Impulso.R = null; return go0.apply(this, arguments); };
  addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey || !Game.mode || Game.paused || Game.mode.sub) return; if (e.code === 'KeyK') Impulso.usar(true); else if (e.code === 'KeyB' && !document.body.classList.contains('b3d-on')) Manetas.freno = true; });
  addEventListener('keyup', e => { if (e.code === 'KeyK') Impulso.usar(false); else if (e.code === 'KeyB') Manetas.freno = false; }); addEventListener('blur', () => Manetas.soltar());
  /* el aviso del giro sube para no tocar las manetas en un celular parado */
  const ch0 = Ride.prototype.chipGiro; Ride.prototype.chipGiro = function (c, x, y, ...a) { return ch0.call(this, c, x, Manetas.ver && View.w < 620 && !document.body.classList.contains('b3d-on') ? y - 84 : y, ...a); };

  /* ---------- la columna de la izquierda en un botón ---------- */
  const tk0 = Cam.tick; Cam.tick = function () {
    const r = tk0.apply(this, arguments), bar = $('#camBar'); if (bar && !bar.querySelector('#bVer')) { const b = document.createElement('button'); b.id = 'bVer'; b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M16 4.5v5M8 14.5v5"/></svg>'; const pinta = () => { const on = !!Save.data.settings.cambar; bar.classList.toggle('abre', on); b.classList.toggle('on', on); b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', on ? 'Guardar los botones' : 'Cámara, velocidad e ideas'); b.dataset.r = Idioma.t('Opciones'); }; b.onclick = e => { e.stopPropagation(); Snd.sfx('tap'); Save.data.settings.cambar = !Save.data.settings.cambar; Save.save(); pinta(); Cam.lugar(); }; bar.append(b); pinta(); Cam.lugar(); } return r;
  };
  Cam.lugar = function () {
    const bar = $('#camBar'); if (!bar || bar.hidden) return; const V = [...bar.children].filter(b => !b.hidden && getComputedStyle(b).display !== 'none'), n = V.length; if (!n) return; const bw = V[0].offsetHeight || 44, bh = n * bw + (n - 1) * 8, top = (View.top || 60) + 4, izq = Ctrl.pad() && Ctrl.side() === 'izq';
    const bot = izq ? Ctrl.anchor().y - (40 + 46 * Ctrl.size()) - 12 : View.h - (Manetas.ver ? (View.h <= 720 ? 26 + 66 : 84 + 76) + (document.body.classList.contains('b3d-on') ? 62 : 0) + 10 : 84), fila = bh > bot - top, ty = Math.round(fila ? top + 21 : clamp(View.h * .36, top + bh / 2, bot - bh / 2)) + 'px', fd = fila ? 'row' : ''; if (bar.style.top !== ty) bar.style.top = ty; if (bar.style.flexDirection !== fd) bar.style.flexDirection = fd;
  };

  /* ---------- el control de consola o de computador ---------- */
  const Mando = JE.mando = {
    on: false, ant: [], dir: null, foco: 0, nombre: '',
    lee() { let g = null; try { for (const q of navigator.getGamepads ? navigator.getGamepads() : []) if (q && q.connected && q.buttons.length >= 10) { g = q; break; } } catch (e) { } return g; },
    ctx() { const b = $('#actBar .abtn.ctx') || $('#actBar .abtn[data-i]'); if (b && b.offsetParent) { b.click(); return true; } return false; },
    /* moverse por los menús con la cruceta: al botón más cercano en esa dirección */
    mueve(dx, dy) {
      const caja = $('#modal') && !$('#modal').hidden ? $('#modal') : $('#chV:not([hidden])') || $('.scr.on') || document.body, L = [...caja.querySelectorAll('button,a[href],input,select')].filter(b => b.offsetParent && !b.disabled), a = document.activeElement; if (!L.length) return; document.body.classList.add('mando');
      if (!L.includes(a)) { (caja.querySelector('.btn.pri') || L[0]).focus(); return; } const r = a.getBoundingClientRect(), cx = r.x + r.width / 2, cy = r.y + r.height / 2; let m = null, md = 1e9;
      for (const b of L) { if (b === a) continue; const q = b.getBoundingClientRect(), x = q.x + q.width / 2 - cx, y = q.y + q.height / 2 - cy, al = x * dx + y * dy, la = Math.abs(x * dy) + Math.abs(y * dx); if (al < 6) continue; const d = al + la * 2.2; if (d < md) { md = d; m = b; } } if (m) { m.focus(); m.scrollIntoView({ block: 'nearest' }); Snd.sfx('tap'); }
    },
    paso(dt) {
      const g = this.lee(); if (!g) { if (this.on) { this.on = false; this.dir = null; } return; } if (!this.on) { this.on = true; this.nombre = String(g.id || '').slice(0, 60); this.ant = g.buttons.map(b => b.pressed); if (JE.ui && !JE.headless) JE.ui.toast('🎮 Control conectado'); }
      const B = i => !!(g.buttons[i] && (g.buttons[i].pressed || g.buttons[i].value > .4)), nuevo = i => B(i) && !this.ant[i], suelto = i => !B(i) && this.ant[i], M = Game.mode, juega = !!(M && !Game.paused && ($('#modal') || {}).hidden !== false), bici = window.ENCICLA3D && ENCICLA3D.bici, d3 = document.body.classList.contains('b3d-on');
      let x = g.axes[0] || 0, y = g.axes[1] || 0; const l = Math.hypot(x, y); this.dir = null;
      if (juega) {
        if (B(14)) x = -1; if (B(15)) x = 1; if (B(12)) y = -1; if (B(13)) y = 1; const q = Math.hypot(x, y); if (q > .2) this.dir = { x: x / q, y: y / q, m: clamp((q - .2) / .7, .2, 1) }; else this.dir = { x: 0, y: 0, m: 0 };
        const R = M.ride; if (nuevo(9)) Game.pause(); else if (R && !M.sub) {
          if (nuevo(0)) { if (!this.ctx() && d3 && bici) { bici.saltar(true); this.salta = 1; } } if (suelto(0) && this.salta) { this.salta = 0; bici.saltar(false); } if (nuevo(2)) R.bell(); if (nuevo(3) && $('#bMas')) $('#bMas').click(); if (nuevo(8)) { R.big = !R.big; }
          if (nuevo(7)) Impulso.usar(true); if (suelto(7)) Impulso.usar(false); if (d3 && bici) { if (nuevo(5)) bici.toque(); if (nuevo(4)) bici.saltar(true); if (suelto(4)) bici.saltar(false); }
          for (const i of [1, 6]) { if (nuevo(i)) { if (d3 && bici) bici.frenar(true); else Manetas.freno = true; } if (suelto(i)) { if (d3 && bici) bici.frenar(false); Manetas.freno = false; } }
          const cx = g.axes[2] || 0, cy = g.axes[3] || 0; if (Math.abs(cx) > .25 && Cam.d3()) { const C = Cam.cfg(); C.sigue = 0; C.r = angDiff(0, C.r + cx * dt * 1.9); } if (Math.abs(cy) > .25) Cam.inclinar(-cy * dt * .8);
        } else if (M.sub || !R) { if (nuevo(0)) { const a = M.sub || M; if (a.key) a.key({ code: 'Space' }); } }
      } else {
        const n = performance.now(); let dx = 0, dy = 0; if (B(14) || x < -.6) dx = -1; else if (B(15) || x > .6) dx = 1; else if (B(12) || y < -.6) dy = -1; else if (B(13) || y > .6) dy = 1; if (dx || dy) { if (n - this.foco > 230) { this.foco = n; this.mueve(dx, dy); } } else this.foco = 0;
        if (nuevo(0)) { const a = document.activeElement; if (a && a !== document.body && a.offsetParent) a.click(); else this.mueve(0, 1); } if (nuevo(1)) JE.atras(); if (nuevo(9) && M && Game.paused) Game.resume();
      }
      this.ant = g.buttons.map((b, i) => B(i));
    }
  };
  const di0 = Input.dir; Input.dir = function () { const d = di0.call(this); if (this.botDir || d.m || !Mando.on || !Mando.dir) return d; return Mando.dir; };
  if (navigator.getGamepads && !JE.headless) { let u = 0, vivo = false; const f = t => { if (!Mando.lee()) { vivo = false; Mando.paso(0); return; } Mando.paso(Math.min(.1, (t - u) / 1000)); u = t; requestAnimationFrame(f); }; const arr = () => { if (!vivo) { vivo = true; u = performance.now(); requestAnimationFrame(f); } }; addEventListener('gamepadconnected', arr); Mando.arrancar = arr; }
  addEventListener('pointerdown', () => document.body.classList.remove('mando'), true);

  /* ---------- la ventana de Controles ---------- */
  const co0 = UI.controles; UI.controles = function () {
    const r = co0.apply(this, arguments), b = $('[data-c="ctrl"][data-v="fijo"]'); if (b) b.textContent = 'Manubrio'; const p = b && b.closest('.seg').nextElementSibling; if (p && Ctrl.kind() === 'fijo') p.textContent = 'Arrastra el manubrio hacia donde quieres ir, o cualquier parte de la pantalla. La flecha de afuera marca la ruta y el aro, la velocidad.';
    const z = $('#mClose'), f = z && z.closest('.col'); if (f && !$('.ctrlD')) { const d = document.createElement('div'); d.innerHTML = '<p class="pag">La bici</p><div class="ctrlD"><span><b>Impulso</b>Se carga por la ciclorruta, timbrando a quien cruza, con hojas y trucos. Sostenlo para ir más rápido.</span><span><b>Frenar</b>Sostenlo hasta parar. En la ciudad 3D, con el manubrio de lado, derrapa.</span></div>' + (JE.tactil && !Mando.on ? '' : '<p class="pag">Teclado</p><div class="ctrlD"><span><b>Flechas o WASD</b>Mover</span><span><b>K</b>Impulso</span><span><b>B</b>Frenar</span><span><b>Espacio</b>Timbre</span><span><b>Q</b>Pedaleo fijo</span><span><b>P</b>Pausa</span></div>') + '<p class="pag">Control de consola</p><div class="ctrlD"><span><b>Palanca izquierda</b>Mover</span><span><b>Palanca derecha</b>Cámara</span><span><b>A</b>La acción del momento</span><span><b>X</b>Timbre</span><span><b>Gatillo derecho</b>Impulso</span><span><b>Gatillo izquierdo o B</b>Frenar</span></div>'; f.before(d); } return r;
  };
})();
