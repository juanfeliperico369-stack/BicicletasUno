/* =====================================================================
   CUIDADOS: lo que hace que el juego no se pierda ni deje a nadie atascado
   - Una partida dañada no bloquea el arranque: queda aparte y se puede empezar de nuevo.
   - Dos pestañas abiertas: la que está quieta toma lo que guardó la otra.
   - El botón atrás (Android y el navegador) cierra lo que esté abierto, pausa o vuelve un paso; solo sale desde la portada.
   - Al volver al menú, el nivel o el capítulo que se estaba jugando queda suelto.
   ===================================================================== */
UI.rescate = function (e) {
  const raw = (() => { try { return localStorage.getItem(SAVE_KEY) || ''; } catch (x) { return ''; } })(); Save.apartar(raw);
  const d = document.createElement('div'); d.id = 'rescate'; d.setAttribute('role', 'alertdialog');
  d.innerHTML = '<h2>Tu partida no se pudo abrir</h2><p>El texto guardado está dañado. Puedes empezar de nuevo; dejamos una copia de lo que había en este aparato.</p><button class="btn pri" id="reN">Empezar de nuevo</button><button class="btn" id="reC">Copiar mi partida</button>';
  (document.getElementById('app') || document.body).appendChild(d);
  $('#reN').onclick = () => { try { localStorage.removeItem(SAVE_KEY); } catch (x) { } location.reload(); };
  $('#reC').onclick = () => { const b = $('#reC'); (navigator.clipboard ? navigator.clipboard.writeText(raw) : Promise.reject()).then(() => { b.textContent = 'Copiada ✓'; }, () => { b.textContent = 'Este aparato no deja copiar'; }); };
};
(function () {
  const _in = UI.init; UI.init = function () { const r = _in.apply(this, arguments); if (Save.roto) setTimeout(() => UI.toast('No pudimos leer tu partida. Empezaste de nuevo y la copia quedó en este aparato.'), 900); return r; };
  const _par = UI.renderParts; UI.renderParts = function () {
    const r = _par.apply(this, arguments); let c = null; try { c = localStorage.getItem(SAVE_KEY + '.roto'); } catch (e) { } const im = $('#bImp'); if (!c || !im) return r;
    const b = document.createElement('button'); b.className = 'btn sm gh'; b.textContent = '⇩ Copia dañada'; b.onclick = () => UI.download(new Blob([c], { type: 'application/json' }), 'juega-encicla-copia.json'); im.after(b); return r;
  };
  addEventListener('storage', e => { if (e.key !== SAVE_KEY || !e.newValue || e.newValue === e.oldValue || JE.headless) return; if (Game.mode && !Game.paused && !document.hidden) return; Save.load(); if (UI.cur === 'sHome') UI.renderHome(); });

  /* ---------- atrás ---------- */
  JE.atras = function () {
    const toca = s => { const b = $(s); if (b && b.offsetParent) { b.click(); return true; } return false; }, m = $('#modal'), cine = document.getElementById('cine');
    if (cine && cine.offsetParent) return toca('#cine button') || true;
    if (typeof PlanRed !== 'undefined' && PlanRed.on && m.hidden) { PlanRed.cerrar(); return true; }
    if (!m.hidden) { if (Game.mode && Game.paused && $('#pGo')) Game.resume(); else if (!toca('#mClose') && !toca('#modal .btn.gh')) { if ($('#avOk')) return true; UI.closeModal(); if (Game.mode && Game.paused) Game.resume(); } return true; }
    if (Game.mode) { const R = Game.mode.ride; if (typeof HUD21 !== 'undefined' && HUD21.abierta) HUD21.cerrar(); else if (R && R.big) R.big = false; else Game.pause(); return true; }
    if (UI.cur === 'sResult' || UI.cur === 'sBrief') { UI.go('sHome'); return true; }
    if (UI.cur === 'sHome') { UI.go('sCover'); return true; }
    return false;
  };
  if (!window.Capacitor && /^https?:$/.test(location.protocol) && history.pushState) {
    let puesto = false; const poner = () => { if (!puesto) { puesto = true; history.pushState({ juego: 1 }, ''); } };
    addEventListener('pointerup', poner, true); addEventListener('keydown', poner, true);
    addEventListener('popstate', () => { if (!puesto) return; puesto = false; let q = false; try { q = JE.atras(); } catch (e) { JE.errors.push('atrás: ' + e.message); } if (q) poner(); else history.back(); });
  }

  /* los botones de la izquierda dicen qué son en las primeras partidas; con «Texto grande», siempre */
  const N = { vel: 'Velocidad', ang: 'Cámara', norte: 'Norte', libre: 'Mirar', bCrucero: 'Pedaleo solo', bHoy: 'Ideas para hoy', b3D: 'Vista 3D' }, _b = Cam.barra; Cam.barra = function () {
    const r = _b.apply(this, arguments), B = $('#camBar'); if (B && !B.hidden) { for (const x of B.children) { const n = N[x.dataset.cam || x.id]; if (n && x.dataset.r !== n) x.dataset.r = Idioma.t(n); } const S = Save.data, on = (S.stats.plays | 0) < 6 || !!S.settings.big; document.body.classList.toggle('rotulos', on); } return r;
  };

  /* ---------- salir al menú suelta el nivel y el capítulo ---------- */
  const _pa = Game.pause; Game.pause = function () {
    const r = _pa.apply(this, arguments), b = $('#pEnd'); if (!b) return r; const f = b.onclick;
    b.onclick = () => { if (!(this.meta && this.meta.free)) { if (typeof Viaje !== 'undefined') Viaje._cur = null; if (typeof Campana !== 'undefined') { Campana._cap = null; Campana._esq = 0; } } return f.apply(b, arguments); }; return r;
  };
})();
