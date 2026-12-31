/* =====================================================================
   LA RODADA · dónde se juega
   - Computador: una franja siempre visible encima de la barra de tareas. En Chrome y Edge es una ventana que queda por delante de
     todo (Document Picture-in-Picture); en los demás, una ventana pequeña pegada abajo. Con ?barra=1 el juego abre solo la franja,
     sin armar el mapa: así la abre el paquete para computador y el acceso directo de la app instalada.
   - Android (la app): la barra de notificaciones, con sus botones, y una ventana flotante sobre las demás apps (RodadaPlugin.java).
   - En cualquier parte: la franja dentro del juego, desde el menú.
   ===================================================================== */
const RodadaCSS = `.rd{position:relative;width:100%;height:100%;overflow:hidden;background:#0a2342;color:#fff;font-family:Cuerpo,system-ui,sans-serif;-webkit-user-select:none;user-select:none;touch-action:manipulation}
.rd canvas{display:block;image-rendering:pixelated}.rd .rd-l{position:absolute;inset:0;width:100%;height:100%;cursor:pointer;border:0;padding:0;background:none}.rd .rd-l:focus-visible{outline:3px solid #ffc93c;outline-offset:-3px}
.rd .rd-i{position:absolute;left:6px;top:6px;max-width:calc(100% - var(--rb,190px));pointer-events:none;background:#0a2342d9;border-radius:9px;padding:4px 9px 6px;font-size:12px;line-height:1.2;white-space:nowrap;overflow:hidden}.rd .rd-i b{font-size:13px;font-weight:800;margin-right:7px}.rd .rd-i i{display:block;height:4px;border-radius:2px;background:#ffffff38;margin-top:3px}.rd .rd-i u{display:block;height:4px;border-radius:2px;background:#9bd341;width:0}
.rd .rd-a{position:absolute;left:40%;top:36px;transform:translateX(26px);pointer-events:none;font-weight:800;font-size:14px;white-space:nowrap;text-shadow:0 0 3px #0a2342,0 1px 0 #0a2342,0 -1px 0 #0a2342,1px 0 0 #0a2342,-1px 0 0 #0a2342}
.rd .rd-b{position:absolute;right:6px;top:6px;display:flex;gap:6px;align-items:center}.rd .rd-b button,.rd .rd-p button{font:800 13px Cuerpo,system-ui,sans-serif;color:#fff;background:#0a2342e6;border:0;border-radius:9px;height:32px;min-width:32px;padding:0 8px;display:inline-flex;align-items:center;gap:5px;cursor:pointer}.rd .rd-b button:not(.on):hover{background:#17437a}.rd button:focus-visible{outline:2px solid #ffc93c;outline-offset:1px}.rd .rd-b .on{background:#9bd341;color:#0a2342}.rd .rd-b svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.rd .rd-b .hoj{background:none;padding:0 2px;font-weight:800;font-size:13px;text-shadow:0 0 3px #0a2342,0 1px 1px #0a2342}
.rd .rd-h{position:absolute;right:6px;bottom:6px;display:flex;align-items:center;gap:8px;background:#fdf7e6;color:#0a2342;border-radius:9px;padding:5px 10px 5px 6px;font-size:12px;line-height:1.2;pointer-events:none;box-shadow:0 2px 0 #0a234266}.rd .rd-h img,.rd .rd-p img{width:27px;height:27px;image-rendering:pixelated}.rd .rd-h b{display:block;font-size:13px}
.rd .rd-p{position:absolute;inset:0;background:#0a2342;display:flex;align-items:stretch;gap:8px;padding:44px 8px 8px;overflow-x:auto}.rd .rd-p[hidden],.rd .rd-h[hidden]{display:none}.rd .rd-p .c{flex:0 0 auto;display:flex;align-items:center;gap:9px;background:#143a6b;border-radius:9px;padding:0 6px 0 10px;font-size:12px;line-height:1.25;min-height:40px}.rd .rd-p .c b{display:block;font-size:13px}.rd .rd-p .c button{background:#9bd341;color:#0a2342}.rd .rd-p .c button:disabled{background:#ffffff24;color:#ffffffb0;cursor:default}
.rd .rd-p .g{flex:0 0 auto;display:grid;place-items:center;align-content:center;width:46px;border-radius:9px;background:#143a6b;font-size:11px;font-weight:800}.rd .rd-p .g.no img{filter:brightness(0) invert(.32)}.rd .rd-t{position:absolute;left:12px;top:13px;font-weight:800;font-size:15px}
.rd.ch .rd-i{padding:2px 7px 4px;max-width:calc(100% - 26px)}.rd.ch .rd-b .hoj,.rd.ch .rd-b [data-r]{display:none}@media (prefers-reduced-motion:reduce){.rd *{transition:none!important}}`;

class RodadaFranja {
  constructor(caja, o = {}) {
    const doc = this.doc = caja.ownerDocument, W = this.win = doc.defaultView; this.caja = caja; this.o = o; this.P = new RodadaPartida(); this.P.son = (k, x) => this.son(k, x); this.vivo = true; this.guarda = 0; this.nuevos = 0;
    const r = this.el = doc.createElement('div'); r.className = 'rd' + (o.chica ? ' ch' : ''); const ic = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`, T = s => Idioma.t(s);
    r.innerHTML = `<canvas aria-hidden="true"></canvas><button class="rd-l" aria-label="${T('Saltar o timbrar, según lo que venga')}"></button><div class="rd-i"><b></b><small></small><i><u></u></i></div><div class="rd-a" role="status"></div>
      <div class="rd-h" hidden></div><div class="rd-p" hidden></div><div class="rd-b"><span class="hoj"></span><button data-r="mej" aria-label="${T('Mejoras')}" title="${T('Mejoras')}">${ic('M12 20V5 M5 12l7-7 7 7')}</button><button data-r="can" aria-label="${T('Canasta')}" title="${T('Canasta')}">${ic('M4 10h16l-2 9H6z M8 10l3-6 M16 10l-3-6')}<span></span></button>${o.juego ? `<button data-r="jue" aria-label="${T('Abrir el juego')}" title="${T('Abrir el juego')}">${ic('M9 5h10v10 M19 5 8 16 M5 9v10h10')}</button>` : ''}${o.fijar ? `<button data-r="fij" aria-label="${T('Dejar siempre visible')}" title="${T('Dejar siempre visible')}">${ic('M9 4h6l-1 6 3 3H7l3-3z M12 13v7')}</button>` : ''}</div>`;
    r.style.setProperty('--rb', (150 + (o.juego ? 44 : 0) + (o.fijar ? 44 : 0)) + 'px'); caja.appendChild(r); const q = s => r.querySelector(s); this.cv = q('canvas'); this.u = { l: q('.rd-l'), n: q('.rd-i b'), s: q('.rd-i small'), b: q('.rd-i u'), a: q('.rd-a'), h: q('.rd-h'), p: q('.rd-p'), hj: q('.hoj'), c: q('[data-r=can] span') };
    this.u.l.addEventListener('pointerdown', e => { e.preventDefault(); this.tocar(); }); this.u.l.addEventListener('click', e => { if (!e.detail) this.tocar(); });
    r.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const k = b.dataset.r; if (k === 'jue') o.juego(); else if (k === 'fij') o.fijar(); else this.panel(this.pan === k ? null : k); });
    this._k = e => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') { if (e.target && e.target.closest && e.target.closest('[data-r],.rd-p button')) return; e.preventDefault(); e.stopPropagation(); this.tocar(e.code === 'Space' ? null : 'salta'); } else if (e.code === 'KeyT' || e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); e.stopPropagation(); this.tocar('timbra'); } else if (e.code === 'Escape' && this.pan) this.panel(null); };
    W.addEventListener('keydown', this._k, true); this.mide(); this._rs = () => this.mide(); W.addEventListener('resize', this._rs);
    const a = Rodada.ausente(); if (a) this.vuelta(a); this.ult = 0; const f = t => { if (!this.vivo) return; try { this.cuadro(t); } catch (e) { JE.errors.push('rodada: ' + e.message); this.vivo = false; return; } this.raf = W.requestAnimationFrame(f); }; this.raf = W.requestAnimationFrame(f); this.textos();
  }
  mide() { const w = this.caja.clientWidth || 320, h = this.caja.clientHeight || 96, k = Math.max(1, Math.round(h / 50)), d = this.k = k; this.W = Math.ceil(w / d); this.H = Math.ceil(h / d); this.cv.width = this.W; this.cv.height = this.H; this.cv.style.width = this.W * d + 'px'; this.cv.style.height = this.H * d + 'px'; }
  tocar(q) { if (this.pan) return; try { Snd.init(); Snd.resume(); } catch (e) { } this.P.tocar(q); }
  son(k, x) {
    const S = Save.data.settings; if (!S.sfx || !Snd.ctx) return; try {
      if (k === 'salta') Snd.tone(320, .09, { type: 'sine', v: .045, to: 560 }); else if (k === 'timbra') { Snd.tone(1720, .16, { type: 'sine', v: .04 }); Snd.tone(2140, .2, { type: 'sine', v: .03 }); } else if (k === 'bien') Snd.tone(520 + 28 * Math.min(14, x | 0), .08, { type: 'triangle', v: .05 }); else if (k === 'mal') Snd.tone(150, .14, { type: 'sine', v: .05, to: 90 }); else if (k === 'halla') Snd.sfx(x > 1 ? 'star' : 'leaf'); else if (k === 'llega') Snd.sfx('ok');
    } catch (e) { }
  }
  /* el resumen de lo que rodó sin ti */
  vuelta(a) { const m = a.hall.length; this.P.decir(Idioma.t('Mientras no estabas') + ': ' + Rodada.km(a.m) + (a.g ? ' · +' + a.g + ' 🍃' : ''), '#ffe08a'); this.P.aviso.s = 5; if (m) this.P.hall = { h: a.hall.slice().sort((p, q) => q.r - p.r)[0], s: 6 }; }
  cuadro(t) {
    const real = this.ult ? (t - this.ult) / 1000 : 0; if (this.ult && real < 1 / 34) return; this.ult = t;   /* treinta cuadros por segundo: se ve de reojo y no gasta el equipo */
    if (real > 20) { Rodada.d().t = Date.now() - real * 1000; const a = Rodada.ausente(); if (a) this.vuelta(a); } else { let r = Math.min(real, .5); while (r > 0) { const h = Math.min(.05, r); this.P.paso(h); r -= h; } }
    const f = new Date(); if (!this.pan) { const c = this.cv.getContext('2d'); c.imageSmoothingEnabled = false; RodadaArte.cuadro(c, this.W, this.H, this.P, this.o.hora != null ? this.o.hora : f.getHours() + f.getMinutes() / 60); }
    if ((this._tx = (this._tx || 0) + real) > .2) { this._tx = 0; this.textos(); } if ((this.guarda += real) > 15) this.guardar();
  }
  textos() {
    const R = Rodada.d(), P = this.P, L = Rodada.ruta(), L2 = Rodada.tramo(R.i), sg = L[(R.i + 1) % L.length], u = this.u, pon = (e, v) => { if (e.textContent !== v) e.textContent = v; };
    pon(u.n, P.parada > 0 && P.estacion ? P.estacion.n : sg.n); pon(u.s, P.parada > 0 ? L[R.i].mu : Rodada.km(Math.max(10, L2 - R.d)) + (R.racha > 1 ? ' · ' + Idioma.t('racha') + ' ' + R.racha : '')); u.b.style.width = Math.round(100 * R.d / L2) + '%'; pon(u.a, P.aviso ? P.aviso.t : ''); if (P.aviso) u.a.style.color = P.aviso.c; pon(u.hj, '🍃 ' + hojas()); pon(u.c, String(Rodada.distintos()));
    const h = P.hall && P.hall.h, k = h && !this.pan ? h.id : ''; if (k !== this._hk) { this._hk = k; u.h.hidden = !k; if (k) { u.h.innerHTML = `<img alt="" src="${RodadaArte.hallazgo(k).toDataURL()}"><span><b>${esc(Idioma.t(h.n))}</b>${esc(Idioma.t(h.nuevo ? '¡Nuevo en tu canasta!' : Rodada.RAREZA[h.r]))}</span>`; if (this.doc.hidden || !this.doc.hasFocus()) this.insignia(1); } }
    if (this.o.titulo) { const T = Math.round(100 * R.d / L2) + ' % · ' + sg.n; if (this.doc.title !== T) this.doc.title = T; }
  }
  insignia(n) { this.nuevos += n; try { if (navigator.setAppBadge && this.o.titulo) navigator.setAppBadge(this.nuevos).catch(() => { }); } catch (e) { } }
  panel(k) {
    this.pan = k; const p = this.u.p, R = Rodada.d(); this.el.querySelectorAll('[data-r]').forEach(b => b.classList.toggle('on', b.dataset.r === k)); p.hidden = !k; if (!k) return;
    if (k === 'mej') { p.innerHTML = `<div class="rd-t">${Idioma.t('Mejoras')}</div>` + Rodada.MEJ.map(m => { const n = Rodada.nivel(m.id), c = Rodada.precio(m.id); return `<div class="c"><span><b>${Idioma.t(m.n)} ${n ? n : ''}</b>${Idioma.t(m.d)}</span><button data-m="${m.id}" ${c && hojas() >= c ? '' : 'disabled'}>${c ? c + ' 🍃' : Idioma.t('Al máximo')}</button></div>`; }).join(''); p.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { if (Rodada.comprar(b.dataset.m)) { try { Snd.sfx('star'); } catch (e) { } this.panel('mej'); this.textos(); } }); }
    else { this.nuevos = 0; try { if (navigator.clearAppBadge) navigator.clearAppBadge().catch(() => { }); } catch (e) { } p.innerHTML = `<div class="rd-t">${Idioma.t('Canasta')} · ${Rodada.distintos()}/${Rodada.HALL.length}</div>` + Rodada.HALL.map(h => { const n = R.h[h[0]] | 0; return `<div class="g ${n ? '' : 'no'}" title="${n ? esc(Idioma.t(h[1])) : '?'}"><img alt="${n ? esc(Idioma.t(h[1])) : ''}" src="${RodadaArte.hallazgo(h[0]).toDataURL()}">${n ? '×' + n : '?'}</div>`; }).join(''); }
  }
  guardar() { this.guarda = 0; Rodada.d().t = Date.now(); Save.save(); }
  cerrar() { if (!this.vivo && !this.el) return; this.vivo = false; try { this.win.cancelAnimationFrame(this.raf); this.win.removeEventListener('keydown', this._k, true); this.win.removeEventListener('resize', this._rs); } catch (e) { } this.guardar(); if (this.el) this.el.remove(); this.el = null; }
}

Object.assign(Rodada, {
  franja: null, pip: null, ANCHO: 640, ALTO: 100,
  nativo() { const C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.JERodada || null; },
  escritorio() { return !this.nativo() && !JE.tactil; },
  vestir(doc) { const s = doc.createElement('style'); let f = ''; if (doc !== document) for (const h of document.styleSheets) try { for (const r of h.cssRules) if (r.type === 5) f += r.cssText; } catch (e) { } s.textContent = f + 'html,body{margin:0;height:100%;overflow:hidden;background:#0a2342}' .repeat(doc !== document || this.sola ? 1 : 0) + RodadaCSS; doc.head.appendChild(s); },
  montar(caja, o) { if (this.franja) this.franja.cerrar(); if (!document.getElementById('rdCss')) { const s = document.createElement('style'); s.id = 'rdCss'; s.textContent = RodadaCSS; document.head.appendChild(s); } return (this.franja = new RodadaFranja(caja, o)); },
  soltar() { if (this.franja) { this.franja.cerrar(); this.franja = null; } },

  /* ---------- computador: siempre visible ---------- */
  async fijar() {
    const D = window.documentPictureInPicture, W = Math.min(this.ANCHO, Math.max(360, screen.availWidth - 40)); if (!D) return this.ventana();
    try {
      const w = await D.requestWindow({ width: W, height: this.ALTO }); this.soltar(); this.pip = w; w.document.title = 'La rodada'; w.document.documentElement.lang = document.documentElement.lang; this.vestir(w.document); const c = w.document.createElement('div'); c.style.cssText = 'position:fixed;inset:0'; w.document.body.appendChild(c);
      this.franja = new RodadaFranja(c, { juego: () => { w.close(); window.focus(); } }); w.addEventListener('pagehide', () => { this.soltar(); this.pip = null; if (this.sola) this.pagina(); }); if (Game.mode && !Game.paused) Game.pause(); else UI.closeModal && !this.sola && UI.closeModal(); return true;
    } catch (e) { return this.sola ? false : this.ventana(); }
  },
  ventana() {
    const w = this.ANCHO, h = this.ALTO, u = new URL(location.href); u.search = '?barra=1'; u.hash = '';
    const v = window.open(u.href, 'encicla-rodada', `popup,width=${w},height=${h},left=${Math.max(0, (screen.availLeft | 0) + screen.availWidth - w - 24)},top=${Math.max(0, (screen.availTop | 0) + screen.availHeight - h - 40)}`); if (!v) UI.toast('Tu navegador bloqueó la ventana. Permítela y vuelve a tocar'); else if (Game.mode && !Game.paused) Game.pause(); return !!v;
  },
  /* la página de la franja sola (?barra=1): sin mapa ni menús. Guarda solo lo suyo encima de lo último guardado, por si el juego está abierto */
  pagina() {
    if (!this.sola) {
      this.sola = true; const g = Save.save; let l0 = Save.data.stats.leaves | 0, s0 = Save.data.spent | 0;
      Save.save = function () { const mia = this.data.rodada, dl = (this.data.stats.leaves | 0) - l0, ds = (this.data.spent | 0) - s0; this.load(); this.data.rodada = mia; this.data.stats.leaves = (this.data.stats.leaves | 0) + dl; this.data.spent = (this.data.spent | 0) + ds; const r = g.apply(this, arguments); l0 = this.data.stats.leaves | 0; s0 = this.data.spent | 0; return r; };
      document.body.innerHTML = ''; document.body.className = ''; this.vestir(document); addEventListener('pagehide', () => { if (this.franja) this.franja.guardar(); }); JE.ready = true;
      /* si la ventana quedó más alta que la franja (el navegador ya estaba abierto), se acomoda sola */
      if (!JE.tactil && outerHeight > 230 && (window.opener || matchMedia('(display-mode: standalone)').matches || !window.menubar.visible)) try { resizeTo(664, 136); moveTo((screen.availLeft | 0) + screen.availWidth - 680, (screen.availTop | 0) + screen.availHeight - 142); } catch (e) { }
    }
    document.body.innerHTML = '<div style="position:fixed;inset:0"></div>'; const u = new URL(location.href); u.search = ''; this.franja = new RodadaFranja(document.body.firstChild, { titulo: true, juego: () => window.open(u.href, 'encicla-juego'), fijar: window.documentPictureInPicture ? () => this.fijar() : null });
  },

  /* ---------- Android: notificaciones y ventana flotante ---------- */
  estado() { const R = this.d(), L = this.ruta(); return { i: R.i, d: Math.round(R.d), racha: R.racha, piernas: this.nivel('piernas'), canasta: this.nivel('canasta'), avisos: !!R.avisos, est: L.map(e => e.n), tr: L.map((_, i) => this.tramo(i)), hall: this.HALL.map(h => [h[0], Idioma.t(h[1]), h[2]]), camisa: RodadaArte.yo().shirt,
    txt: Object.fromEntries(['Pedalear', 'Saltar', 'Timbre', 'Viene un hueco', 'Hay un charco adelante', 'Alguien va a cruzar', 'Un perro en la vía', 'Vía libre', 'Empieza la loma', 'Llegaste a #', '¡A tiempo!', 'Vas despacio', 'Encontraste: #', 'Siguiente: #', 'racha', 'La rodada'].map(s => [s, Idioma.t(s)])) }; },
  sincronizar(ya) { const N = this.nativo(); if (!N) return; clearTimeout(this._sy); const f = () => { try { N.sincronizar({ estado: JSON.stringify(this.estado()) }).catch(() => { }); } catch (e) { } }; if (ya) f(); else this._sy = setTimeout(f, 1500); },
  async recoger() { const N = this.nativo(); if (!N) return; try { const r = await N.recoger(), o = r && r.dato ? JSON.parse(r.dato) : null, q = this.traer(o); if (q) { UI.toast('🚲 ' + Idioma.t('En las notificaciones rodaste') + ' ' + this.km(q.m) + (q.g ? ' · +' + q.g + ' 🍃' : '')); this.sincronizar(true); } } catch (e) { } },
  async avisos(on) { const N = this.nativo(); if (!N) return false; const R = this.d(); if (on) { let ok = false; try { ok = !!(await N.permiso()).ok; } catch (e) { } if (!ok) { UI.toast('Android no dio permiso para las notificaciones. Se activa en Ajustes › Apps › Juega EnCicla'); return false; } } R.avisos = !!on; Save.save(); this.sincronizar(true); return true; },
  async flotar() {
    const N = this.nativo(); if (!N) return; if (Game.mode && !Game.paused) Game.pause(); const c = document.createElement('div'); c.id = 'rdFlota'; c.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#0a2342'; document.body.appendChild(c); this.montar(c, { chica: true });
    const fuera = () => { removeEventListener('app:ventana', oye); this.soltar(); c.remove(); }, oye = e => { if (!(e.detail && e.detail.on)) fuera(); }; addEventListener('app:ventana', oye); let ok = false; try { ok = !!(await N.flotar()).ok; } catch (e) { } if (!ok) { fuera(); UI.toast('Este celular no deja abrir la ventana flotante'); }
  },

  /* ---------- la entrada desde el juego ---------- */
  abrir() {
    const N = this.nativo(), pc = this.escritorio(), b = (id, t, c = '') => `<button class="btn ${c}" id="${id}">${t}</button>`;
    UI.modal(`<h2>La rodada</h2><p class="m">Tu ciclista recorre las estaciones del valle mientras haces otra cosa. Toca a tiempo para saltar los huecos o avisar con el timbre.</p><div id="rdCaja" style="height:100px;border-radius:12px;overflow:hidden;margin:12px 0"></div>
      <div class="col">${pc ? b('rdFij', 'Dejarla sobre la barra de tareas', 'pri') : ''}${N ? b('rdAv', this.d().avisos ? 'Quitar de las notificaciones' : 'Jugar en las notificaciones', 'pri') + b('rdFl', 'Abrir ventana flotante') : ''}${b('mClose', 'Cerrar', 'gh')}</div>${!pc && !N ? '<p class="m" style="font-size:13px;margin-top:10px">En la app de Android también se juega desde las notificaciones, y en el computador, sobre la barra de tareas.</p>' : ''}`, () => {
      this.montar($('#rdCaja'), {}); const f = $('#rdFij'); if (f) f.onclick = () => this.fijar(); const a = $('#rdAv'); if (a) a.onclick = async () => { const v = !this.d().avisos; if (await this.avisos(v)) { a.textContent = Idioma.t(v ? 'Quitar de las notificaciones' : 'Jugar en las notificaciones'); if (v) UI.toast('Listo: al salir del juego la encuentras en las notificaciones'); } }; const l = $('#rdFl'); if (l) l.onclick = () => { UI.closeModal(); this.flotar(); };
    });
  }
});
(function () {
  /* en la portada, al lado del reto del día */
  const portada = () => { const r = $('#bReto'); if (!r || $('#bRodada')) return; const f = document.createElement('div'); f.className = 'rd-port'; f.style.cssText = 'display:flex;gap:10px'; r.style.flex = '1 1 0'; r.before(f); f.appendChild(r); const b = document.createElement('button'); b.className = 'btn'; b.id = 'bRodada'; b.style.flex = '1 1 0'; b.textContent = '🧺 La rodada'; b.onclick = () => { Snd.init(); Snd.sfx('tap'); Rodada.abrir(); }; f.appendChild(b); };
  const in0 = UI.init; UI.init = function () { const r = in0.apply(this, arguments); portada(); return r; };
  Campana.MENU.push(['rodada', '🧺', 'La rodada', () => Rodada.distintos() + ' de ' + Rodada.HALL.length + ' hallazgos', () => Rodada.abrir()]);
  /* la franja del menú se apaga con su ventana */
  const cm = UI.closeModal; UI.closeModal = function () { if (Rodada.franja && !Rodada.pip && !Rodada.sola && !document.getElementById('rdFlota')) Rodada.soltar(); return cm.apply(this, arguments); };
  const mo = UI.modal; UI.modal = function () { if (Rodada.franja && !Rodada.pip && !Rodada.sola && !document.getElementById('rdFlota')) Rodada.soltar(); return mo.apply(this, arguments); };
  const pa = Game.pause; Game.pause = function () { const r = pa.apply(this, arguments), g = $('#pEnd'); if (!g || $('#pRod') || !this.mode || this.meta && this.meta.net || !(Rodada.escritorio() || Rodada.nativo())) return r; const b = document.createElement('button'); b.className = 'btn'; b.id = 'pRod'; b.textContent = Rodada.nativo() ? 'Seguir en ventana flotante' : 'Seguir en la barra de tareas'; b.onclick = () => { if (Rodada.nativo()) Rodada.flotar(); else Rodada.fijar(); }; g.before(b); return r; };
  /* el juego abierto en otra pestaña toma lo de la franja sin perder su partida */
  addEventListener('storage', e => { if (e.key !== SAVE_KEY || !e.newValue || Rodada.sola || Rodada.franja || !Save.data) return; try { const o = JSON.parse(e.newValue, sinProto); if (o && o.rodada && (+o.rodada.m || 0) >= Rodada.d().m) Save.data.rodada = o.rodada; } catch (x) { } });
  const sv = Save.save; Save.save = function () { const r = sv.apply(this, arguments); if (!Rodada.sola && Rodada.nativo()) Rodada.sincronizar(); return r; };
  const ini = UI.init; UI.init = function () { const r = ini.apply(this, arguments); if (Rodada.nativo()) { Rodada.recoger(); addEventListener('app:sigue', () => Rodada.recoger()); addEventListener('app:accion', e => { if (Rodada.franja) Rodada.franja.tocar(e.detail && e.detail.k); }); Rodada.sincronizar(); } return r; };
  LOGROS.push({ id: 'canasta', name: 'Canasta llena', desc: 'Encuentra los 16 hallazgos de La rodada', icon: 'hoja', test: S => !!(S.rodada && S.rodada.h && Object.keys(S.rodada.h).length >= Rodada.HALL.length) }, { id: 'vueltaValle', name: 'De sur a norte', desc: 'Rueda 50 km en La rodada', icon: 'mapa', test: S => !!(S.rodada && S.rodada.m >= 50000) });
})();
