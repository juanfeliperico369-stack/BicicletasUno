/* =====================================================================
   AGENDA DEL VALLE Y TIENDAS DE BARRIO
   1) La agenda (contenido/guion/agenda.json): vacantes, deporte, bibliotecas, cultura, museos y ferias del valle como lugares
      a los que se llega en bici. Al llegar se abre su ficha (qué es, requisitos, cuándo) con un reto: jugar el oficio de la
      vacante, responder tres preguntas o simplemente conocer el lugar. Al final, cómo seguir en la vida real.
      Aparece en «Hoy en el valle», en la lista «📣 Agenda del valle» de la portada y, al pasar cerca, con el botón «Agenda».
      Lo que no es oficial lo dice («Ejemplo»): la agenda real la carga la entidad editando el archivo, sin tocar el código.
   2) Las tiendas de barrio: junto a cada estación hay una tienda. Parado allí, «Bebida» recupera la energía del modo libre
      por unas hojas verdes.
   Guarda en Save.data.agenda los retos hechos ({id: 1}).
   ===================================================================== */
const Agenda = JE.agenda = {
  TIPOS: { vacante: ['💼', 'Vacante'], deporte: ['⚽', 'Deporte'], biblioteca: ['📚', 'Biblioteca'], cultura: ['🎶', 'Cultura'], museo: ['🏛️', 'Museo'], feria: ['🌸', 'Feria'] },
  RADIO: 34,
  d() { return Save.data.agenda || (Save.data.agenda = {}); },
  lista() {
    if (this._L) return this._L;
    const A = ((typeof GUION !== 'undefined' && GUION.agenda) || {}).agenda || [];
    return this._L = A.map(e => {
      let x, y; const L = typeof e.lugar === 'string' && typeof LM !== 'undefined' ? LM[e.lugar] : null;
      if (L) { x = (L.x + L.w / 2) * TS; y = (L.y + L.h / 2) * TS; } else if (e.lat != null && e.lon != null) { const p = geoP(e.lat, e.lon); x = p.x; y = p.y; }
      if (x == null || !JE.map) return null;
      const o = JE.map.nearestOpen(Math.floor(x / TS), Math.floor(y / TS), false); if (!o) return null;
      const T = this.TIPOS[e.tipo] || ['📣', 'Agenda'];
      return Object.assign({}, e, { x: o.x * TS + TS / 2, y: o.y * TS + TS / 2, ico: T[0], tipoN: T[1], lugarN: L ? L.name : (e.lugarNombre || '') });
    }).filter(Boolean);
  },
  hecho(e) { return !!this.d()[e.id]; },
  marcar(e) {
    const D = this.d(); if (D[e.id]) return false; D[e.id] = 1; Save.data.stats.leaves = (Save.data.stats.leaves | 0) + 10; Save.save(); return true;
  },
  ficha(e) {
    const hecho = this.hecho(e), R = e.reto || { tipo: 'visita' };
    const boton = R.tipo === 'oficio' ? '▶ Jugar el oficio' : R.tipo === 'preguntas' ? '▶ Responder 3 preguntas' : '✔ Conocer el lugar';
    return `<h2>${e.ico} ${esc(e.titulo)}</h2>` +
      `<p class="m" style="margin:2px 0 8px">${esc(e.tipoN)} · ${esc(e.entidad || '')}${e.lugarN ? ' · ' + esc(e.lugarN) : ''}${e.ejemplo ? ' · <b>Ejemplo</b>' : ''}</p>` +
      `<p>${esc(e.que || '')}</p>` +
      (e.requisitos ? `<p><b>Qué se necesita:</b> ${esc(e.requisitos)}</p>` : '') +
      (e.cuando ? `<p><b>Cuándo:</b> ${esc(e.cuando)}</p>` : '') +
      (hecho ? `<p class="boxed">✅ Ya lo hiciste. ${esc(e.siguiente || '')}</p>` : '') +
      `<div class="col" style="margin-top:10px"><button class="btn pri" id="agReto">${boton}</button><button class="btn gh" id="agCerrar">Seguir rodando</button></div>`;
  },
  abrir(M, e) {
    if (!e) return; const juego = !!(M && M.ride && Game.mode === M); if (juego) Game.paused = true; Snd.sfx('tap');
    const seguir = () => { UI.closeModal(); if (juego) Game.resume(); };
    UI.modal(this.ficha(e), () => {
      $('#agCerrar').onclick = seguir;
      $('#agReto').onclick = () => { const R = e.reto || { tipo: 'visita' }; if (R.tipo === 'oficio' && ROLE[R.rol]) this.oficio(M, e, R); else if (R.tipo === 'preguntas' && R.preguntas && R.preguntas.length) this.preguntas(M, e, 0, 0, juego); else this.cierre(M, e, juego, '¡Lo conociste!'); };
    });
  },
  oficio(M, e, R) {
    this._pend = { id: e.id, rol: R.rol }; UI.closeModal();
    if (M && M.ride && typeof Actividades !== 'undefined') Actividades.jugar(M, R.rol, R.turno || 1);
    else { Game.stop(); Game.start(R.rol, R.turno || 1, { seed: (Date.now() ^ 0x5bd1e995) >>> 0, nov: NOVEDADES[0] }); }
  },
  preguntas(M, e, i, bien, juego) {
    const Q = e.reto.preguntas, q = Q[i]; if (!q) return this.cierre(M, e, juego, bien + ' de ' + Q.length + ' bien');
    const orden = q.o.map((t, k) => k).sort(() => Math.random() - .5);
    UI.modal(`<h2>${e.ico} Pregunta ${i + 1} de ${Q.length}</h2><p>${esc(q.p)}</p><div class="col" style="gap:8px">${orden.map(k => `<button class="btn" data-ag="${k}">${esc(q.o[k])}</button>`).join('')}</div>`, () => {
      $$('[data-ag]').forEach(b => b.onclick = () => {
        const ok = +b.dataset.ag === q.ok; Snd.sfx(ok ? 'star' : 'bad'); if (JE.ui) JE.ui.toast(ok ? '✅ ¡Bien!' : '❌ Era: ' + q.o[q.ok]);
        this.preguntas(M, e, i + 1, bien + (ok ? 1 : 0), juego);
      });
    });
  },
  cierre(M, e, juego, titulo) {
    const nuevo = this.marcar(e);
    UI.modal(`<h2>${e.ico} ${esc(titulo)}</h2>${nuevo ? '<p>+10 🍃 hojas verdes</p>' : ''}<p class="boxed">${esc(e.siguiente || '')}</p>${e.ejemplo ? '<p class="m">Es un ejemplo: la agenda real la publica cada entidad.</p>' : ''}<div class="col" style="margin-top:10px"><button class="btn pri" id="agOk">Seguir rodando</button></div>`, () => {
      $('#agOk').onclick = () => { UI.closeModal(); if (juego) Game.resume(); };
    });
  },
  /* la lista de la portada: cada entrada con «Ir en bici» (el modo libre arranca junto a ella) */
  portada() {
    const L = this.lista();
    UI.modal(`<h2>📣 Agenda del valle</h2><p>Vacantes, deporte, bibliotecas, cultura y museos: ve en bici, conoce de qué se trata y juega su reto.</p><div class="col" style="gap:8px">` +
      L.map((e, i) => `<button class="btn" data-agi="${i}" style="text-align:left;min-height:52px">${e.ico} ${esc(e.titulo)}<br><small class="m">${esc(e.tipoN)}${e.lugarN ? ' · ' + esc(e.lugarN) : ''}${this.hecho(e) ? ' · ✅' : ''}</small></button>`).join('') +
      `</div><p class="m" style="margin-top:8px">Las entradas marcadas «Ejemplo» muestran cómo funcionaría; la agenda real la carga cada entidad.</p><div class="col" style="margin-top:8px"><button class="btn gh" id="agX">Cerrar</button></div>`, () => {
      $('#agX').onclick = () => UI.closeModal();
      $$('[data-agi]').forEach(b => b.onclick = () => { const e = L[+b.dataset.agi]; UI.closeModal(); this.irEnBici(e); });
    });
  },
  irEnBici(e) {
    Game.stop(); Game.start('usuario', 1, { free: true, seed: (Date.now() ^ 0x2545f491) >>> 0, nov: NOVEDADES[0] });
    const M = Game.mode, R = M && M.ride; if (!R) return;
    const s = typeof Hoy !== 'undefined' ? Hoy.estacionCerca(M, e.x, e.y) : null;
    if (s) { R.p.x = s.x; R.p.y = s.y + 12 * WK; R.cam.x = R.p.x; R.cam.y = R.p.y; }
    const o = JE.map.nearestOpen(Math.floor(e.x / TS), Math.floor(e.y / TS), vehVia(R.p.veh));
    if (o) { R.way = { x: o.x * TS + TS / 2, y: o.y * TS + TS / 2, label: e.titulo.slice(0, 44), col: '#ff2fb3' }; R.gpsT = 0; }
    if (JE.ui) JE.ui.toast('📣 ' + e.titulo + ': sigue la flecha');
  },
  /* en el modo libre: la entrada que tienes al lado (para el botón «Agenda») y un aviso corto al llegar, una vez por visita */
  cerca(M) {
    if (!M || !M.free || M.sub || M.net || !M.ride) return null; const P = M.ride.p, r2 = (this.RADIO * WK) ** 2;
    for (const e of this.lista()) if ((e.x - P.x) ** 2 + (e.y - P.y) ** 2 < r2) return e; return null;
  },
  revisar(M) {
    if (!M.free || M.sub || M.net || JE.headless || !(M.t > 6)) return; const e = this.cerca(M); M._agVistos = M._agVistos || {};   /* no al arrancar: los avisos de la entrada van primero */
    if (e && !M._agVistos[e.id]) { M._agVistos[e.id] = 1; if (JE.ui) JE.ui.toast(e.ico + ' ' + e.titulo + ' · toca «Agenda» para verla'); }
    if (!e) for (const k in M._agVistos) M._agVistos[k] = 0;
  }
};
(function () {
  Save.registrar('agenda', 'objeto', '99zz3-agenda.js');
  /* el oficio de una vacante: al terminarlo, su ficha de cierre */
  const _fin = Game.finish;
  Game.finish = function () {
    const p = Agenda._pend, rol = this.meta && this.meta.roleId, r = _fin.apply(this, arguments);
    if (p && rol === p.rol) { Agenda._pend = null; const e = Agenda.lista().find(x => x.id === p.id); if (e) setTimeout(() => Agenda.cierre(null, e, false, '¡Oficio jugado!'), 400); }
    return r;
  };
  const _tick = ModeUsuarioR.prototype.tick;
  ModeUsuarioR.prototype.tick = function (dt) { _tick.call(this, dt); try { Agenda.revisar(this); } catch (e) { } };
  /* «Hoy en el valle» sugiere la entrada más cercana que no has hecho */
  if (typeof Hoy !== 'undefined') Hoy.fuentes.push((M, add) => { for (const e of Agenda.lista()) if (!Agenda.hecho(e)) add('descubrir', e.ico, e.tipoN + ' · ' + e.titulo, e.x, e.y, { aqui: () => Agenda.abrir(M, e) }); });
  /* la portada: un botón más en la fila de accesos del Escalafón */
  const _ruta = UI.renderRuta;
  UI.renderRuta = function () {
    const r = _ruta.apply(this, arguments);
    try { const q = $('#tab-ruta .quick'); if (q && !q.querySelector('#agQ')) { const b = document.createElement('button'); b.id = 'agQ'; b.style.gridColumn = '1 / -1'; b.innerHTML = '<b>📣</b><span>Agenda del valle: vacantes, deporte, bibliotecas y cultura</span>'; b.onclick = () => { Snd.sfx('tap'); Agenda.portada(); }; q.append(b); } } catch (e) { }
    return r;
  };
  /* 2) tiendas de barrio: junto a cada estación, parado, «Bebida» recupera energía por 5 hojas */
  if (typeof HUD21 !== 'undefined') for (const k of ['agenda', 'bebida']) if (!HUD21.CTX.includes(k)) HUD21.CTX.splice(0, 0, k);
  const _act = ModeUsuarioR.prototype.actions;
  ModeUsuarioR.prototype.actions = function () {
    const a = _act.apply(this, arguments); if (!this.free || this.sub || this.sitting) return a;
    const ag = Agenda.cerca(this); if (ag) a.unshift({ id: 'agenda', icon: 'estrella', label: 'Agenda', fn: () => Agenda.abrir(this, ag) });
    if (this.energy == null || this.energy > 85) return a;
    const P = this.ride.p; if (P.v > 6) return a;
    const s = typeof Hoy !== 'undefined' ? Hoy.estacionCerca(this, P.x, P.y) : null; if (!s || dist(s.x, s.y, P.x, P.y) > 40 * WK) return a;
    a.unshift({ id: 'bebida', icon: 'hoja', label: 'Bebida', fn: () => {
      if (hojas() < 5) { Snd.sfx('bad'); if (JE.ui) JE.ui.toast('🥤 La bebida cuesta 5 🍃: recoge hojas verdes en el camino'); return; }
      Save.data.spent = (Save.data.spent | 0) + 5; Save.save(); this.energy = 100; Snd.sfx('star'); if (JE.ui) JE.ui.toast('🥤 Bebida de la tienda de la estación ' + s.name + ': energía al máximo');
    } });
    return a;
  };
})();
