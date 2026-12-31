/* =====================================================================
   EL MAPA: UN SOLO VALLE, CON SU NIVEL DE DETALLE
   El mundo es uno, el valle en 3D (src/3d), y en él conviven el dibujo, el vector, el pixel y el texto (docs/BIBLIA-VISUAL.md).
   No se escoge entre mapas: lo que se ajusta es cuánto trabaja el equipo.
   - Automático, Bajo, Medio y Alto: el valle con más o menos sombras, luces y distancia.
   - Ahorro: el mismo valle visto en plano, sin WebGL. Gasta menos batería y datos, y es el respaldo cuando no hay WebGL, cuando el
     valle no carga y en el HTML suelto, que no trae sus 160 MB.
   Se cambia en Más › Detalle del valle; en la pausa se prende y se apaga el ahorro sin salir de la partida.
   Guarda en Save.data.settings.mapa (sin valor: automático; '3d'; '2d': ahorro) y settings.cal3d ('', 'baja', 'media', 'alta').
   La página dice dónde está el 3D con <meta name="valle3d"> (tools/build-3d.mjs).
   ===================================================================== */
const Mapa = JE.mapa = {
  NIVELES: [['', 'Automático'], ['ahorro', 'Ahorro'], ['baja', 'Bajo'], ['media', 'Medio'], ['alta', 'Alto']],
  estado: 'fuera',   // la capa 3D: 'fuera' (sin pedir), 'cargando', 'lista' o 'falla'
  lenta: 45000,      // ms: pasado este tiempo sin la capa, se sigue con el mapa dibujado
  webgl() { if (this._gl == null) { let g = null; try { const c = document.createElement('canvas'); g = c.getContext('webgl2'); const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { } this._gl = !!g; } return this._gl; },
  ruta() { if (this._ruta == null) { const m = document.querySelector('meta[name="valle3d"]'); this._ruta = m ? m.content : ''; } return this._ruta; },   // se pregunta varias veces por cuadro
  hay3D() { return !JE.headless && !!this.ruta() && this.webgl(); },
  /* sin escoger: 3D si el equipo puede con él y no pidió ahorrar datos */
  sugerido() { const n = navigator, c = n.connection; return this.hay3D() && (n.deviceMemory || 8) >= 4 && (n.hardwareConcurrency || 8) >= 4 && !(c && c.saveData) ? '3d' : '2d'; },
  modo() { const S = Save.data && Save.data.settings; if (!S) return '2d'; if (this.estado === 'falla' || !this.hay3D() || (S.mapa && S.mapa !== '3d')) return '2d'; return S.mapa === '3d' ? '3d' : this.sugerido(); },
  /* ¿el mapa de este cuadro es el 3D? La capa 3D pregunta aquí antes de tomar la pantalla */
  es3D() { return this.modo() === '3d'; },
  nivel() { const S = Save.data.settings; return S.mapa === '2d' || this.estado === 'falla' ? 'ahorro' : S.cal3d || ''; },
  /* los guardados de cuando se escogía entre tres mapas: el pixel pasa al valle único y el dibujado sigue siendo el ahorro */
  unificar() { const S = Save.data && Save.data.settings; if (!S) return; if (S.gfx === 'pixel' || S.mapa === 'pixel') { S.gfx = '3d'; delete S.mapa; } },
  /* devuelve true si hay que volver a abrir el juego (las sombras y las luces del 3D se arman al empezar) */
  ponerNivel(k) {
    const S = Save.data.settings, antes = S.cal3d || ''; if (k === 'ahorro') { this.poner('2d'); return false; }
    S.cal3d = k; if (k) this.poner('3d'); else { this.poner(this.sugerido()); delete S.mapa; Save.save(); this.pintar(); } return this.estado !== 'fuera' && !!window.ENCICLA3D && antes !== k;
  },

  poner(k) {
    const S = Save.data.settings, antes = this.modo(), E = window.ENCICLA3D; S.mapa = k; S.gfx = '3d'; S.vista = 'cenital'; Save.save();
    /* después de una falla, escogerlo otra vez lo vuelve a intentar */
    if (k === '3d') { if (this.estado === 'falla') { if (E && E.reabrir) { this.estado = 'lista'; E.reabrir(); } else this.estado = 'fuera'; } this.cargar(); }
    const M = Game.mode, R = M && M.ride;
    if (M) { View.rotOn = false; View.rot = 0; Game._vk = ''; Game.applyView(); View.apply(); if (R) { if (k !== '3d') this.asentar(R); if (JE.cam && JE.cam.barra) JE.cam.barra(M); } Game.layout(!!R); }
    this.pintar(); return antes !== this.modo();
  },
  /* las paredes del mapa dibujado no son las del 3D: si al cambiar quedaste sobre una, sales a la calle libre más cercana */
  asentar(R) {
    const P = R.p, r = R.stats_().r; if (R._puente3D) R._puente3D = false; if (!R.blocked(P.x, P.y, r)) return false; let mejor = null, costo = 1e9;
    for (let d = 4; d <= 160 && d < costo; d += 4) for (let i = 0, n = Math.max(12, d >> 1); i < n; i++) {
      const a = i / n * TAU, x = P.x + Math.cos(a) * d, y = P.y + Math.sin(a) * d; if (R.blocked(x, y, r)) continue;
      const t = R.map.get(Math.floor(x / TS), Math.floor(y / TS)), c = d + (t === TT.ROAD || t === TT.CICLO ? 0 : 12); if (c < costo) { costo = c; mejor = [x, y]; }
    }
    if (!mejor) return false; P.x = mejor[0]; P.y = mejor[1]; P.v = 0; return true;
  },

  /* ---------- traer la capa 3D ---------- */
  cargar() {
    if (this.estado !== 'fuera' || !this.hay3D()) return; this.estado = 'cargando'; this.desde = performance.now();
    let lista = []; try { lista = JSON.parse(document.getElementById('valle3dModulos').textContent); } catch (e) { }
    for (const u of lista) { const l = document.createElement('link'); l.rel = 'modulepreload'; l.href = u; document.head.append(l); }
    const s = document.createElement('script'), u = this.ruta(); if (!/\.iife\.js$/.test(u)) s.type = 'module'; s.src = u + (this._veces ? '?v=' + this._veces : ''); this._veces = (this._veces || 0) + 1;
    s.onerror = () => { s.remove(); this.fallar('no llegaron sus archivos'); }; document.head.append(s);
    this.guardarSinInternet();
  },
  /* la capa avisa aquí que quedó puesta (o por qué no pudo) */
  puesta(error) { if (error) return this.fallar(error); if (this.estado === 'cargando') this.estado = 'lista'; },
  fallar(por) { if (this.estado === 'falla') return; this.estado = 'falla'; this.por = String(por); console.warn('El mapa 3D:', por); if (UI.toast) UI.toast('No se pudo abrir el valle 3D: sigues en modo ahorro'); this.pintar(); },
  /* en la web instalada: el 3D también queda guardado para jugar sin internet donde ya jugaste */
  guardarSinInternet() { const w = navigator.serviceWorker; if (!w || !w.controller && !w.ready) return; w.ready.then(r => { if (r.active) r.active.postMessage({ guardar: 'valle3d' }); }).catch(() => { }); },

  /* ---------- la espera, una sola para el juego y para la capa 3D ---------- */
  carga: {
    caja: null, barra: null, n: 0, sale: 0, reloj: 0,
    armar() {
      if (this.caja) return; const c = this.caja = document.createElement('div'); c.id = 'e3dCarga'; c.setAttribute('role', 'status'); c.setAttribute('aria-live', 'polite');
      c.innerHTML = '<div class="e3d-c"><b>Preparando el valle</b><span>Calles, edificios y ciclorrutas en 3D</span><i><u></u></i><button class="btn sm" hidden>Seguir en modo ahorro</button></div>';
      this.barra = c.querySelector('u'); c.querySelector('button').onclick = () => { Snd.sfx('tap'); Mapa.poner('2d'); UI.toast('Modo ahorro. En la pausa puedes volver al 3D'); };
      ($('#sGame') || document.body).appendChild(c);
    },
    mostrar() {
      this.armar(); const c = this.caja; if (this.sale) { clearTimeout(this.sale); this.sale = 0; c.classList.remove('e3d-sale'); }
      if (c.style.display !== 'grid') { this.n = 0; this.barra.style.width = '8%'; c.style.display = 'grid'; const b = c.querySelector('button'); b.hidden = true; clearTimeout(this.reloj); this.reloj = setTimeout(() => { b.hidden = false; }, 6000); }
    },
    ocultar() { const c = this.caja; if (!c || c.style.display === 'none' || !c.style.display || this.sale) return; clearTimeout(this.reloj); c.classList.add('e3d-sale'); this.sale = setTimeout(() => { this.sale = 0; c.classList.remove('e3d-sale'); c.style.display = 'none'; }, 260); },
    avance(p) { if (!this.barra) return; this.n = Math.max(this.n, typeof p === 'number' ? p : (p && (p.hechos / Math.max(1, p.total))) || 0); this.barra.style.width = Math.round(8 + 92 * Math.min(1, this.n)) + '%'; }
  },

  pintar() { const m = this.nivel(); $$('[data-nivel]').forEach(b => { const on = b.dataset.nivel === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); const a = $('#pAhorro'); if (a) { const p = this.modo() === '2d'; a.classList.toggle('on', p); a.setAttribute('aria-checked', p); } }
};
(function () {
  const st = document.createElement('style'); st.id = 'mapaCss';
  st.textContent = '#pMapa{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;font-weight:700}#pMapa small{display:block;font-weight:400;opacity:.8}'
    + '#pAhorro{flex:none;width:60px;height:44px;border:0;background:none;padding:0;cursor:pointer;position:relative}#pAhorro:before{content:"";position:absolute;inset:8px 2px;border-radius:14px;background:#ffffff33;box-shadow:inset 0 0 0 2px #ffffff55}#pAhorro:after{content:"";position:absolute;left:6px;top:12px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .16s ease-out}#pAhorro.on:before{background:var(--vd)}#pAhorro.on:after{transform:translateX(28px)}'
    + '#e3dCarga{position:absolute;inset:0;display:none;place-items:center;background:#0a2342;z-index:30;pointer-events:auto;transition:opacity .25s ease-out}#e3dCarga.e3d-sale{opacity:0;pointer-events:none}#e3dCarga .e3d-c{display:grid;gap:10px;justify-items:center;width:min(82%,320px);box-sizing:border-box;padding:22px 26px;border-radius:7px;background:#0e2d55;box-shadow:inset 0 0 0 4px #0e2d55,inset 0 0 0 5.5px #9bd34199;text-align:center;color:#fff;font:600 16px Cuerpo,system-ui,sans-serif}#e3dCarga b{font:800 26px/1.1 Rotulo,Titulos,system-ui,sans-serif;color:#9bd341}#e3dCarga i{display:block;width:100%;height:8px;border-radius:2px;background:#ffffff22;overflow:hidden}#e3dCarga u{display:block;height:100%;width:8%;background:#7ab800;transition:width .2s}#e3dCarga button{min-height:44px;margin-top:6px}'
    + '@media (prefers-reduced-motion:reduce){#pAhorro:after,#e3dCarga,#e3dCarga u{transition:none}}';
  document.head.append(st);

  /* ?mapa=3d: así llegan los enlaces y accesos directos de la antigua página del 3D (/3d/). ?mapa=2d (o ahorro) abre en ahorro */
  const init0 = UI.init; UI.init = function () {
    Mapa.unificar(); const r = init0.apply(this, arguments);
    try {
      const q = new URLSearchParams(location.search), m = q.get('mapa'); if (m) { const S = Save.data.settings; if (m === '3d') S.mapa = '3d'; else if (m === '2d' || m === 'ahorro') S.mapa = '2d'; else delete S.mapa; Save.save(); q.delete('mapa'); const s = q.toString(); history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash); }
      if (Mapa.modo() === '3d') Mapa.cargar();
    } catch (e) { JE.errors.push('mapa: ' + e.message); }
    return r;
  };

  /* la pausa: el ahorro se prende y se apaga sin salir de la partida */
  const pausa0 = Game.pause; Game.pause = function () {
    const r = pausa0.apply(this, arguments), g = $('#pGo'); if (!g || $('#pMapa') || !Mapa.hay3D() || !this.mode || !(this.mode.ride || pide3D(this.mode))) return r;
    const d = document.createElement('div'); d.id = 'pMapa'; d.innerHTML = '<span>Ahorrar batería<small>El valle en plano, sin volumen</small></span><button id="pAhorro" role="switch" aria-label="Ahorrar batería"></button>'; g.after(d);
    $('#pAhorro').onclick = () => { Snd.sfx('tap'); Mapa.poner(Mapa.modo() === '2d' ? '3d' : '2d'); }; Mapa.pintar(); return r;
  };

  /* Más › Detalle del valle */
  const mas0 = UI.renderMas; UI.renderMas = function () {
    mas0.apply(this, arguments); const z = $('#tab-mas [data-zoom]'); if (!z || $('#tab-mas [data-detalle]')) return; const d = document.createElement('div'), hay = Mapa.hay3D(); d.className = 'opt'; d.dataset.detalle = '';
    d.innerHTML = `<span>Detalle del valle<br><small class="m">${hay ? 'Bájalo si se siente lento. Ahorro lo muestra en plano: gasta menos batería y datos' : Mapa.ruta() ? 'Este equipo no tiene WebGL: el valle se ve en plano' : 'Este archivo trae el valle en plano. El 3D viene en la app y en la página del juego'}</small></span>` + (hay ? `<div class="seg wrap" role="group" aria-label="Detalle del valle">${Mapa.NIVELES.map(([k, n]) => `<button data-nivel="${k}">${n}</button>`).join('')}</div>` : ''); z.closest('.opt').before(d);
    Mapa.pintar(); $$('[data-nivel]', d).forEach(b => b.onclick = () => { if (b.dataset.nivel === Mapa.nivel()) return; Snd.sfx('tap'); if (Mapa.ponerNivel(b.dataset.nivel)) location.reload(); else Mapa.pintar(); });
  };

  /* si empiezas a jugar antes de que llegue la capa 3D, se espera en pausa: nunca se ve un mapa y luego el otro */
  const pide3D = M => { const s = M.sub; return !!s && ((JE.MGRunner3D && s instanceof JE.MGRunner3D) || (typeof CarreraCiclovia !== 'undefined' && s instanceof CarreraCiclovia)); };
  let mia = false; const suelta = () => { if (!mia) return; mia = false; Game.paused = false; Game.last = performance.now(); Mapa.carga.ocultar(); };
  const draw0 = Game.draw; Game.draw = function () {
    if (Mapa.estado === 'fuera' && Mapa.es3D()) Mapa.cargar();
    const M = this.mode, falta = M && Mapa.estado === 'cargando' && Mapa.es3D() && (pide3D(M) || (M.ride && !M.sub && !M.ride.big));
    if (falta && performance.now() - Mapa.desde > Mapa.lenta) Mapa.fallar('tardó demasiado');
    else if (falta) { Mapa.carga.mostrar(); if (!this.paused && !(this.meta && this.meta.net)) { this.paused = true; mia = true; } return; }
    suelta(); return draw0.apply(this, arguments);
  };
  for (const k of ['stop', 'finish']) { const f = Game[k]; Game[k] = function () { mia = false; Mapa.carga.ocultar(); return f.apply(this, arguments); }; }
})();
