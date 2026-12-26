/* =====================================================================
   EL MAPA A TU GUSTO: 3D, DIBUJADO O PIXEL
   Es un solo juego: la misma partida, los mismos oficios y el mismo guardado. Lo que se escoge es cómo se ve el valle.
   - «3D»: el valle con volumen (src/3d). Sus archivos se piden solo cuando se escoge.
   - «Dibujado»: la ciudad ilustrada vista desde arriba. Es la que usa menos batería y datos.
   - «Pixel»: la misma ciudad en pixel art.
   Se cambia en la portada, en la pausa (sin salir de la partida) y en Más › Mapa y cámara.
   Guarda en Save.data.settings.mapa ('3d' | '2d' | 'pixel'). Sin escoger nada, manda el equipo: 3D si puede con él.
   La página dice dónde está el 3D con <meta name="valle3d"> (tools/build-3d.mjs). Si no la trae (el HTML suelto), si no hay WebGL o
   si el valle no carga, el juego sigue con el mapa dibujado.
   ===================================================================== */
const Mapa = JE.mapa = {
  LISTA: [['3d', '3D'], ['2d', 'Dibujado'], ['pixel', 'Pixel']],
  estado: 'fuera',   // la capa 3D: 'fuera' (sin pedir), 'cargando', 'lista' o 'falla'
  lenta: 45000,      // ms: pasado este tiempo sin la capa, se sigue con el mapa dibujado
  webgl() { if (this._gl == null) { let g = null; try { const c = document.createElement('canvas'); g = c.getContext('webgl2'); const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { } this._gl = !!g; } return this._gl; },
  ruta() { if (this._ruta == null) { const m = document.querySelector('meta[name="valle3d"]'); this._ruta = m ? m.content : ''; } return this._ruta; },   // se pregunta varias veces por cuadro
  hay3D() { return !JE.headless && !!this.ruta() && this.webgl(); },
  /* sin escoger: 3D si el equipo puede con él y no pidió ahorrar datos */
  sugerido() { const n = navigator, c = n.connection; return this.hay3D() && (n.deviceMemory || 8) >= 4 && (n.hardwareConcurrency || 8) >= 4 && !(c && c.saveData) ? '3d' : '2d'; },
  modo() { const S = Save.data && Save.data.settings; if (!S) return '2d'; if (S.gfx === 'pixel') return 'pixel'; if (this.estado === 'falla' || !this.hay3D() || (S.mapa && S.mapa !== '3d')) return '2d'; return S.mapa === '3d' ? '3d' : this.sugerido(); },
  /* ¿el mapa de este cuadro es el 3D? La capa 3D pregunta aquí antes de tomar la pantalla */
  es3D() { return this.modo() === '3d'; },
  opciones() { return this.LISTA.filter(([k]) => k !== '3d' || this.hay3D()); },
  nombre(k) { return (this.LISTA.find(q => q[0] === k) || this.LISTA[1])[1]; },

  poner(k) {
    const S = Save.data.settings, antes = this.modo(), px = S.gfx === 'pixel', E = window.ENCICLA3D; S.mapa = k; S.gfx = k === 'pixel' ? 'pixel' : '3d'; S.vista = 'cenital'; Save.save();
    /* después de una falla, escogerlo otra vez lo vuelve a intentar */
    if (k === '3d') { if (this.estado === 'falla') { if (E && E.reabrir) { this.estado = 'lista'; E.reabrir(); } else this.estado = 'fuera'; } this.cargar(); }
    if (px !== (k === 'pixel')) { Art.cache.clear(); CityMap.chunks2.clear(); CityMap.chunks.clear(); }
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
  fallar(por) { if (this.estado === 'falla') return; this.estado = 'falla'; this.por = String(por); console.warn('El mapa 3D:', por); if (UI.toast) UI.toast('No se pudo abrir el mapa 3D: sigues con el dibujado'); this.pintar(); },
  /* en la web instalada: el 3D también queda guardado para jugar sin internet donde ya jugaste */
  guardarSinInternet() { const w = navigator.serviceWorker; if (!w || !w.controller && !w.ready) return; w.ready.then(r => { if (r.active) r.active.postMessage({ guardar: 'valle3d' }); }).catch(() => { }); },

  /* ---------- la espera, una sola para el juego y para la capa 3D ---------- */
  carga: {
    caja: null, barra: null, n: 0, sale: 0, reloj: 0,
    armar() {
      if (this.caja) return; const c = this.caja = document.createElement('div'); c.id = 'e3dCarga'; c.setAttribute('role', 'status'); c.setAttribute('aria-live', 'polite');
      c.innerHTML = '<div class="e3d-c"><b>Preparando el valle</b><span>Calles, edificios y ciclorrutas en 3D</span><i><u></u></i><button class="btn sm" hidden>Seguir con el mapa dibujado</button></div>';
      this.barra = c.querySelector('u'); c.querySelector('button').onclick = () => { Snd.sfx('tap'); Mapa.poner('2d'); UI.toast('Mapa dibujado. En la pausa puedes volver al 3D'); };
      ($('#sGame') || document.body).appendChild(c);
    },
    mostrar() {
      this.armar(); const c = this.caja; if (this.sale) { clearTimeout(this.sale); this.sale = 0; c.classList.remove('e3d-sale'); }
      if (c.style.display !== 'grid') { this.n = 0; this.barra.style.width = '8%'; c.style.display = 'grid'; const b = c.querySelector('button'); b.hidden = true; clearTimeout(this.reloj); this.reloj = setTimeout(() => { b.hidden = false; }, 6000); }
    },
    ocultar() { const c = this.caja; if (!c || c.style.display === 'none' || !c.style.display || this.sale) return; clearTimeout(this.reloj); c.classList.add('e3d-sale'); this.sale = setTimeout(() => { this.sale = 0; c.classList.remove('e3d-sale'); c.style.display = 'none'; }, 260); },
    avance(p) { if (!this.barra) return; this.n = Math.max(this.n, typeof p === 'number' ? p : (p && (p.hechos / Math.max(1, p.total))) || 0); this.barra.style.width = Math.round(8 + 92 * Math.min(1, this.n)) + '%'; }
  },

  /* ---------- el control para escoger ---------- */
  seg() { const m = this.modo(); return `<div class="seg" role="group" aria-label="Mapa">${this.opciones().map(([k, n]) => `<button data-mapa="${k}" class="${m === k ? 'on' : ''}" aria-pressed="${m === k}">${n}</button>`).join('')}</div>`; },
  pintar() { const m = this.modo(); $$('[data-mapa]').forEach(b => { const on = b.dataset.mapa === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); },
  escuchar(z) { $$('[data-mapa]', z).forEach(b => b.onclick = () => { Snd.sfx('tap'); this.poner(b.dataset.mapa); }); },
  portada() {
    if ($('#mapaPortada')) return; const ref = $('#bPlay'); if (!ref) return; const d = document.createElement('div'); d.id = 'mapaPortada'; d.innerHTML = '<span>Mapa</span>' + this.seg(); ref.after(d); this.escuchar(d);
  }
};
(function () {
  const st = document.createElement('style'); st.id = 'mapaCss';
  st.textContent = '#mapaPortada{display:flex;align-items:center;gap:10px;width:100%}#mapaPortada>span{font-weight:700;font-size:15px;color:#fff;text-shadow:0 1px 4px #0a2342}#mapaPortada .seg{flex:1;background:#0a2342b8}#mapaPortada .seg button,#pMapa .seg button{flex:1;min-height:44px;font-size:15px;color:#fff}#mapaPortada .seg button.on,#pMapa .seg button.on{color:var(--az)}'
    + '#pMapa{display:flex;align-items:center;gap:10px}#pMapa>span{font-weight:700}#pMapa .seg{flex:1}'
    + '#e3dCarga{position:absolute;inset:0;display:none;place-items:center;background:#0a2342;z-index:30;pointer-events:auto;transition:opacity .25s ease-out}#e3dCarga.e3d-sale{opacity:0;pointer-events:none}#e3dCarga .e3d-c{display:grid;gap:10px;justify-items:center;width:min(82%,320px);box-sizing:border-box;padding:22px 26px;border-radius:7px;background:#0e2d55;box-shadow:inset 0 0 0 4px #0e2d55,inset 0 0 0 5.5px #9bd34199;text-align:center;color:#fff;font:600 16px Cuerpo,system-ui,sans-serif}#e3dCarga b{font:800 26px/1.1 Rotulo,Titulos,system-ui,sans-serif;color:#9bd341}#e3dCarga i{display:block;width:100%;height:8px;border-radius:2px;background:#ffffff22;overflow:hidden}#e3dCarga u{display:block;height:100%;width:8%;background:#7ab800;transition:width .2s}#e3dCarga button{min-height:44px;margin-top:6px}'
    + '@media (orientation:landscape) and (max-height:500px){#mapaPortada{flex:1 1 100%!important}}@media (prefers-reduced-motion:reduce){#e3dCarga,#e3dCarga u{transition:none}}';
  document.head.append(st);

  /* ?mapa=3d: así llegan los enlaces y accesos directos de la antigua página del 3D (/3d/) */
  const init0 = UI.init; UI.init = function () {
    const r = init0.apply(this, arguments);
    try {
      const q = new URLSearchParams(location.search), m = q.get('mapa'); if (Mapa.LISTA.some(([k]) => k === m)) { Save.data.settings.mapa = m; Save.data.settings.gfx = m === 'pixel' ? 'pixel' : '3d'; Save.save(); q.delete('mapa'); const s = q.toString(); history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash); }
      Mapa.portada(); if (Mapa.modo() === '3d') Mapa.cargar();
    } catch (e) { JE.errors.push('mapa: ' + e.message); }
    return r;
  };

  /* la pausa: cambiar de mapa sin salir de la partida */
  const pausa0 = Game.pause; Game.pause = function () {
    const r = pausa0.apply(this, arguments), g = $('#pGo'); if (!g || $('#pMapa') || !this.mode || !(this.mode.ride || pide3D(this.mode))) return r;
    const d = document.createElement('div'); d.id = 'pMapa'; d.innerHTML = '<span>Mapa</span>' + Mapa.seg(); g.after(d); Mapa.escuchar(d); return r;
  };

  /* Más › Mapa y cámara */
  const mas0 = UI.renderMas; UI.renderMas = function () {
    mas0.apply(this, arguments); const z = $('#tab-mas [data-zoom]'); if (!z || $('#tab-mas [data-mapa]')) return;
    const d = document.createElement('div'); d.className = 'opt'; d.innerHTML = `<span>Mapa<br><small class="m">${Mapa.hay3D() ? 'Es la misma partida con otro dibujo. El dibujado gasta menos batería y datos' : Mapa.ruta() ? 'Este equipo no tiene WebGL, que el mapa 3D necesita' : 'El mapa 3D viene en la app y en la página del juego'}</small></span>` + Mapa.seg(); z.closest('.opt').before(d); Mapa.escuchar(d);
    if (!Mapa.hay3D()) return; const S = Save.data.settings, q = document.createElement('div'); q.className = 'opt';
    q.innerHTML = `<span>Detalle del 3D<br><small class="m">Bájalo si se siente lento. Al cambiarlo, el juego se vuelve a abrir</small></span><div class="seg wrap">${[['', 'Automático'], ['baja', 'Bajo'], ['media', 'Medio'], ['alta', 'Alto']].map(([k, n]) => `<button data-cal3="${k}" class="${(S.cal3d || '') === k ? 'on' : ''}">${n}</button>`).join('')}</div>`; d.after(q);
    $$('[data-cal3]', q).forEach(b => b.onclick = () => { if ((S.cal3d || '') === b.dataset.cal3) return; S.cal3d = b.dataset.cal3; Save.save(); if (Mapa.estado === 'fuera') this.renderMas(); else location.reload(); });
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
