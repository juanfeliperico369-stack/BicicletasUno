/* EnCicla 3D · la entrada. El juego es Juega EnCicla, entero y sin cambios: su portada, el Escalafón, los oficios, el modo libre,
   las carreras, los minijuegos, sus textos, su música y su guardado (juegaencicla.v1). Lo único que cambia es el mapa jugable:
   cuando juegas en la ciudad, el mundo es el valle 3D y todo lo que se mueve en él es 3D (actores.js), con la cámara de EnCicla
   puesta como la de un mundo abierto visto desde arriba (camara.js). La Carrera 3D de las ciclorrutas también corre en el valle
   (carrera3d.js). El tablero, el minimapa, los letreros, los botones y el joystick son los de EnCicla, encima, en su lienzo.
   Cómo entra (los mismos puntos por donde el EnCicla original ya cambiaba a su vista 3D, 99d-mundo3d.js):
   - Game.draw: cada cuadro empieza sin capa 3D; la ciudad o la carrera la piden si les toca. Si nadie la pide (la portada, un
     minijuego, el mapa grande), el valle se esconde y todo es el EnCicla de siempre.
   - Ride.render: en la ciudad no se dibuja el mapa 2D; se deja lista la cuenta de la cámara que usa el tablero.
   - View.present: con una capa 3D, el lienzo del juego queda transparente (debajo se ve el valle).
   - Ride.renderTop: el cuadro 3D de la ciudad (el valle, tú y todo lo demás) y, si llueve, la lluvia.
   - Ride.w2s y Ride.s2w: de un punto del mapa a la pantalla y al revés, con la cámara 3D.
   - Ride.blocked, mover, tileAt y la pendiente: en la ciudad 3D se choca con el valle, no con las casillas del 2D (fisica3d.js). */
import { Mundo3D, Z_NORTE } from './mundo3d.js';
import { CamaraE3D } from './camara.js';
import { Actores, aValle } from './actores.js';
import { instalarCarrera } from './carrera3d.js';
import { instalarFisica } from './fisica3d.js';
import { instalarBici } from './bici3d.js';
import { CalleViva } from '../motor/juego/src/calle-viva.js';
import { Personas } from '../motor/juego/src/personas.js';

const BERRIO = [14563, 26007];   // Parque Berrío en el valle: se empieza a cargar mientras se está en la portada
const hayWebGL = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();
const calidad = (() => {
  const q = new URLSearchParams(location.search).get('calidad'); if (q === 'baja' || q === 'media' || q === 'alta') return q;
  return Math.min(innerWidth, innerHeight) < 600 || (navigator.hardwareConcurrency || 8) <= 4 ? 'media' : 'alta';
})();

const E3D = window.ENCICLA3D = { activo: false, listo: false, error: null, cuadros: 0, calidad, ms: 0, version: 2 };
/* la puerta de la portada (tools/build-3d.mjs) se abre aquí: con la capa instalada (o sin poder instalarla) ▶ Jugar ya entra */
try {
  if (typeof Ride === 'undefined' || typeof View === 'undefined' || typeof Game === 'undefined') console.warn('EnCicla 3D: no encontré el juego');
  else if (!hayWebGL) { E3D.error = 'sin WebGL'; addEventListener('load', () => { try { UI.toast('Este celular no tiene WebGL: EnCicla 3D sigue con el mapa de siempre'); } catch { } }); }
  else instalar();
} catch (e) { E3D.error = String((e && e.message) || e); console.error('EnCicla 3D:', e); }
finally { document.documentElement.setAttribute('data-e3d', E3D.error ? 'no' : 'si'); }

function instalar() {
  const M3 = E3D.mundo = new Mundo3D({ calidad }), cam = E3D.camara = new CamaraE3D(M3.camara), act = E3D.actores = new Actores(M3.escena, M3);
  const estado = E3D.estado = { capa: null };   // la capa 3D de este cuadro: 'ciudad', 'carrera' o ninguna
  estilos(); const carga = cargador();
  let ultimoT = performance.now(), focoActual = null, esperando = false, pausaMia = false, avisado = false;
  /* (9‑dic, noche; el autor: «la estación sigue en la cancha») las estaciones de EnCicla mandan sobre las canchas del valle: cada
     una con su largo (los puestos y el tótem) y 1,5 m de holgura por lado; la cancha que las pisa se corre o se achica */
  const estaciones = async () => { for (let i = 0; i < 200 && !(window.JE && JE.map && JE.map.stations && JE.map.stations.length); i++) await new Promise(r => setTimeout(r, 50)); return ((window.JE && JE.map && JE.map.stations) || []).map(st => { const L = Math.max(4, (st.cap || 10) * 0.62 + 1.4) + 2.4; return { c: aValle(st.x, st.y), frente: st.v ? [0, 1] : [1, 0], largo: L + 3, ancho: 2.6 + 3 }; }); };
  const abierto = M3.abrir(...BERRIO, p => carga.avance(p), estaciones).then(() => {
    E3D.listo = M3.listo; E3D.error = M3.error && String(M3.error.message || M3.error);
    /* la calle viva de Run Scooter: los quioscos, las ventas y las carretas, la gente que trota, patina y monta en bici
       por las ciclorrutas, y los perros. Solo se ve: la interfaz de EnCicla no cambia (sin pregones ni avisos) */
    if (M3.listo && M3.mundo) try { E3D.calle = new CalleViva({ escena: M3.escena, mundo: M3.mundo, calidad, semilla: 23, estaciones: M3.mundo.indice?.estaciones || [] }); } catch (e) { console.warn('EnCicla 3D, la calle viva:', e); }
    /* la gente con sentido de Run City, quieta: la que se sienta en las bancas de los parques y las plazas, espera en los
       paraderos de las avenidas, compra en las ventas, conversa en las esquinas y ve el partido. La que camina y cruza sigue siendo la
       de EnCicla, con sus semáforos; esta no cruza (andan: false). Solo se ve: la interfaz no cambia */
    if (M3.listo && M3.mundo) fetch('motor/contenido/run-city/personalidades-valle.json').then(r => r.ok ? r.json() : null).catch(() => null).then(P => {
      if (P) try { E3D.personas = new Personas({ escena: M3.escena, mundo: M3.mundo, calidad, semilla: 31, personalidades: P, calleViva: E3D.calle, andan: false }); } catch (e) { console.warn('EnCicla 3D, la gente:', e); }
    });
  });

  /* cada cuadro empieza sin capa 3D; al final, si nadie la pidió, el valle se esconde */
  const draw0 = Game.draw;
  Game.draw = function () {
    estado.capa = null;
    try { return draw0.apply(this, arguments); }
    finally { if (!estado.capa) { M3.mostrar(false); if (!esperando) carga.ocultar(); soltarPausa(); } E3D.activo = !!estado.capa; document.body.classList.toggle('e3d-on', !!estado.capa); }
  };

  /* ¿estás en la ciudad, con el mapa a la vista? (la misma pregunta que se hacía el 3D del original) */
  const enCiudad = R => !!(R && R.mode && R.mode.ride === R && !R.mode.sub && !R.big && View.kind === 'map' && !(typeof panoOn === 'function' && panoOn(R)));
  const ciudad3D = R => estado.capa === 'ciudad' && enCiudad(R) && cam.listo;

  /* el foco de la cámara: el de EnCicla (R.cam, que sigue al jugador y anticipa un poco su rumbo, o se queda en la cámara libre),
     con la cuenta que el tablero espera (ccx, cxf, ox, piv…): así lo que el juego calcula con ella sigue cuadrando */
  function cuentaDeLaVista(R, V) {
    const ccx = Math.max(0, Math.min(MW * TS, R.cam.x)), ccy = Math.max(0, Math.min(MH * TS, R.cam.y)), hw = V.vw / 2, hh = V.vh / 2;
    R.ccx = ccx; R.ccy = ccy; R.cxf = ccx - hw; R.cyf = ccy - hh; R.ox = Math.floor(R.cxf); R.oy = Math.floor(R.cyf); R.piv = { x: hw, y: hh, G: 0 };
  }

  /* lo que las capas del dibujo 2D hacían además de dibujar, y que el juego necesita (sin dibujar nada) */
  function loDelDibujo(R, min) {
    R.min = min; R.pLab = []; R.z = 0;
    const CEN = JE.cenital, H = CEN && CEN.huellas;
    if (H) { const u = H.forzar != null ? !!H.forzar : !!CEN.activo(R); if (u !== H.activo) { H.activo = u; const C = CityMap; C.lotC.clear(); if (C.chunks2) C.chunks2.clear(); if (C.chunks) C.chunks.clear(); } }
    if (CEN && CEN.bruma) CEN.bruma(false);
  }

  const render0 = Ride.prototype.render;
  let entrada = 0;   // desde cuándo se espera a que el valle de aquí esté vestido (0: ya lo está)
  Ride.prototype.render = function (V, min) {
    if (!enCiudad(this)) return render0.call(this, V, min);
    if (M3.error) { if (!avisado) { avisado = true; try { UI.toast('No se pudo abrir el valle 3D: sigues con el mapa de siempre'); } catch { } } return render0.call(this, V, min); }
    const llega = !E3D.activo;   // el primer cuadro en la ciudad (al empezar, o al volver del mapa grande, un minijuego o la vista panorámica)
    M3.montar(V.cv); estado.capa = 'ciudad';
    loDelDibujo(this, min); cuentaDeLaVista(this, V);
    const [x, zv] = aValle(this.p.x, this.p.y);
    if (llega) entrada = performance.now();
    /* si el valle de aquí aún no está armado (al empezar lejos de donde se cargó), se espera con el juego en pausa: nunca un hueco */
    if (!M3.armado(x, zv)) {
      /* en un salto lejos (el metro, un viaje), la cámara llega con el jugador: quieta en el sitio viejo por la pausa, el valle soltaba los
         sectores recién armados para él y la espera no terminaba nunca */
      if (this.cam && Math.hypot(this.cam.x - this.p.x, this.cam.y - this.p.y) > 150 * PXM) { this.cam.x = this.p.x; this.cam.y = this.p.y; }
      entrada = performance.now(); carga.mostrar();
      if (!esperando) { esperando = true; if (!Game.paused && !(Game.meta && Game.meta.net)) { Game.paused = true; pausaMia = true; } abierto.then(() => M3.asegurar(x, zv, p => carga.avance(p * 0.8))).catch(e => { M3.error = M3.error || e; }).finally(() => { esperando = false; }); }
    } else if (entrada && performance.now() - entrada < 7000 && !(Game.meta && Game.meta.net) && !M3.vestido(x, zv)) {
      /* armado pero aún sin vestir (las fachadas y el decorado se hacen por partes): la espera sigue, ahora con todo el
         tiempo del cuadro para vestirlo, y debajo el 3D ya se dibuja (así sus sombreadores están listos cuando la espera se va).
         Con un tope de 7 s, por si un sector no llega */
      carga.mostrar(); carga.avance(0.8 + 0.2 * (M3.vestidos || 0));
      if (!Game.paused) { Game.paused = true; pausaMia = true; }
      try { M3.mundo.actualizar(x, zv, 34); } catch (e) { console.warn('EnCicla 3D, vestir el valle:', e); entrada = 0; }
    } else { entrada = 0; soltarPausa(); }
  };
  function soltarPausa() { if (pausaMia && !esperando) { pausaMia = false; Game.paused = false; Game.last = performance.now(); } if (!esperando) carga.ocultar(); }
  /* al terminar o dejar una partida el juego deja de dibujar: el valle se esconde ya, sin esperar otro cuadro */
  for (const k of ['stop', 'finish']) {
    const f = Game[k]; if (typeof f !== 'function') continue;
    Game[k] = function () { try { return f.apply(this, arguments); } finally { estado.capa = null; M3.mostrar(false); carga.ocultar(); pausaMia = false; E3D.activo = false; document.body.classList.remove('e3d-on'); } };
  }

  /* la cámara arranca cenital y solo se inclina cuando el jugador quiere (camara.js). El ⬆ la devuelve al norte y a
     cenital, y se ve también cuando está inclinada sin girar (el original lo muestra solo girada): mientras el original arma sus
     botones, la cámara inclinada cuenta como girada, y nada más cambia */
  const Cm = window.JE && JE.cam;
  if (Cm && typeof Cm.norte === 'function' && typeof Cm.barra === 'function' && typeof Cm.cfg === 'function') {
    const norte0 = Cm.norte, barra0 = Cm.barra;
    Cm.norte = function () { if (E3D.activo) this.cfg().t = 0; return norte0.apply(this, arguments); };
    Cm.barra = function () {
      const C = E3D.activo && this.d3() ? this.cfg() : null, s = C ? C.sigue : 0, marca = !!C && !s && (C.t || 0) > 0.03;
      if (marca) C.sigue = 1;
      try { return barra0.apply(this, arguments); } finally { if (marca) C.sigue = s; }
    };
  }

  const present0 = View.present;
  View.present = function () {
    if (!estado.capa) return present0.apply(this, arguments);
    const c = this.ctx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cv.width, this.cv.height); c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  };

  const top0 = Ride.prototype.renderTop;
  Ride.prototype.renderTop = function (V) {
    if (estado.capa !== 'ciudad' || !enCiudad(this)) return top0.call(this, V);
    const t0 = performance.now(), dt = Math.min(0.1, Math.max(0.001, (t0 - ultimoT) / 1000)); ultimoT = t0;
    if (!M3.listo || !M3.armado(...aValle(this.p.x, this.p.y))) { M3.mostrar(false); return; }
    try {
      const jug = act.actualizar(this, dt), [fx, fzv] = aValle(this.cam.x, this.cam.y), fy = act.y(fx, fzv, (this.p.lvl || 0) > 0 && Math.hypot(this.cam.x - this.p.x, this.cam.y - this.p.y) < 30 * TS);
      focoActual = [fx, focoActual ? focoActual[1] + (fy - focoActual[1]) * Math.min(1, dt * 6) : fy, -fzv];
      M3.tam(V.w, V.h);
      cam.poner({ foco: focoActual, pxm: V.s * (typeof PXM !== 'undefined' ? PXM : 1.6) * cam.cerca, rot: V.giro ? V.rot || 0 : 0, til: this.til || 0, zoom: V.zf || 1, ancho: V.w, alto: V.h });
      M3.niebla(cam.D);
      const min = this.min || (this.mode && this.mode.clock) || 600, cie = Art.sky ? Art.sky(min) : null;
      M3.luz(cie && cie[0], cie && cie[1], Art.night ? Art.night(min) : 0);
      if (E3D.calle) { const [jx, jzv] = aValle(this.p.x, this.p.y); E3D.calle.paso(Game.paused ? 0 : dt, { x: jx, z: jzv, velocidad: Math.max(0, this.p.v || 0) / (typeof PXM !== 'undefined' ? PXM : 1.6), enSuelo: true }, { hora: (min / 60) % 24, lluvia: this.mode.mods && this.mode.mods.rain ? 1 : 0 }, { hablar: false }); }
      if (E3D.personas) { const [jx, jzv] = aValle(this.p.x, this.p.y); E3D.personas.paso(Game.paused ? 0 : dt, { x: jx, z: jzv, velocidad: 0 }, { hora: (min / 60) % 24, lluvia: this.mode.mods && this.mode.mods.rain ? 1 : 0 }); }
      M3.dibujar([fx, focoActual[1], fzv], jug); M3.mostrar(true); E3D.cuadros++;
      lluvia(this, V);
    } catch (e) { if (!E3D._err) { E3D._err = 1; JE.errors.push('EnCicla 3D: ' + e.message); console.error(e); } }
    E3D.ms = E3D.ms * 0.9 + (performance.now() - t0) * 0.1;
  };

  /* la lluvia (un efecto de la pantalla, como en EnCicla: gotas que caen y el cielo un poco más oscuro) */
  function lluvia(R, V) {
    if (!(R.mode.mods && R.mode.mods.rain)) return;
    const c = V.ctx, k = V.dpr, fw = V.w, fh = V.h; c.save(); c.setTransform(k, 0, 0, k, 0, 0);
    c.fillStyle = '#cfe8ff88'; for (const d of R.drops || []) c.fillRect(d.x * fw / 400, d.y * fh / 400, 0.8, 4); c.fillStyle = '#0a234222'; c.fillRect(0, 0, fw, fh); c.restore();
  }

  /* de un punto del mapa (px de EnCicla) a la pantalla (px CSS): a un metro del suelo, con la cámara 3D */
  const w2s0 = Ride.prototype.w2s;
  Ride.prototype.w2s = function (x, y) {
    if (!ciudad3D(this)) return w2s0.call(this, x, y);
    const [X, zv] = aValle(x, y), q = cam.pantalla(X, act.y(X, zv) + 1.0, -zv); return q || { x: -9999, y: -9999 };
  };
  const s2w0 = Ride.prototype.s2w;
  Ride.prototype.s2w = function (X, Y) {
    if (!ciudad3D(this)) return s2w0.call(this, X, Y);
    const q = cam.suelo(X, Y); if (!q) return s2w0.call(this, X, Y); const k = typeof PXM !== 'undefined' ? PXM : 1.6;
    return { x: q[0] * k, y: (q[1] + Z_NORTE) * k };
  };

  /* la Carrera 3D por las ciclorrutas, en el valle */
  instalarCarrera({ E3D, M3, act, carga, estado });

  /* en la ciudad 3D se choca con el valle: sus fachadas y rejas, a la escala real de cada vehículo (fisica3d.js) */
  instalarFisica({ E3D, M3, ciudad3D });

  /* (14‑dic, N2) la bici de mundo abierto: Pedalear a toques, Saltar (el salto de conejo y el caballito), Frenar (el derrape) y las
     caídas suaves, sobre la física del valle (bici3d.js, con la lógica de Run City: comun/bici/pedaleo.js) */
  instalarBici({ E3D, M3 });

  /* el valle sigue cargando hacia donde vas aunque el cuadro aún no lo pida (en la portada se queda con Berrío) */
  setInterval(() => { const R = Game.mode && Game.mode.ride; if (M3.listo && R && R.p && !esperando && !estado.capa) { const [x, zv] = aValle(R.p.x, R.p.y); M3.mundo.actualizar(x, zv, 3); } }, 500);
}

/* los estilos de la capa 3D: la espera y el «3D» del título de la portada */
function estilos() { const st = document.createElement('style'); st.id = 'e3dEstilos'; st.textContent = '#e3dCarga{position:absolute;inset:0;display:none;place-items:center;background:#0a2342e6;z-index:30;pointer-events:auto;transition:opacity .25s ease-out}#e3dCarga.e3d-sale{opacity:0;pointer-events:none}#e3dCarga .e3d-c{display:grid;gap:10px;justify-items:center;padding:22px 26px;border-radius:7px;background:#0e2d55;box-shadow:inset 0 0 0 4px #0e2d55,inset 0 0 0 5.5px #9bd34199;color:#fff;font:600 16px Cuerpo,system-ui,sans-serif;min-width:220px}#e3dCarga b{font:800 26px Rotulo,Titulos,system-ui,sans-serif;color:#9bd341}#e3dCarga i{display:block;width:180px;height:8px;border-radius:2px;background:#ffffff22;overflow:hidden}#e3dCarga u{display:block;height:100%;width:8%;background:#7ab800;transition:width .2s}.e3d-marca{color:#ffc93c}body.e3d-on #hud .ttl{color:#c4ec86}body.e3d-on #hud .chip,body.e3d-on #hud .ttl{background:#0a2342b8;-webkit-backdrop-filter:blur(6px) saturate(1.2);backdrop-filter:blur(6px) saturate(1.2);box-shadow:0 1px 0 #ffffff1f inset,0 2px 8px #0a234240}body.e3d-on #hud .ttl{border-color:#ffffff55}body.e3d-on #bPause{background:#0a2342b8;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}body.e3d-on #camBar button{background:#0a2342a8;border-color:#ffffff70;box-shadow:0 2px 8px #0a234240;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}body.e3d-on #camBar button.on{background:var(--vd);color:var(--az)}body.e3d-on .abtn{background:#0a2342b0;border-color:#ffffffb0;box-shadow:0 3px 10px #0a234255;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}body.e3d-on #goalsMini div{background:#0a2342b8;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border-radius:0 8px 8px 0}body.e3d-on #coach.mini{background:#f6efd9d9;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}@media (prefers-reduced-transparency:reduce){body.e3d-on #hud .chip,body.e3d-on #hud .ttl,body.e3d-on #camBar button,body.e3d-on .abtn,body.e3d-on #goalsMini div{background:#0a2342f2;-webkit-backdrop-filter:none;backdrop-filter:none}}'; document.head.appendChild(st); }

/* la espera, con la cara de EnCicla (azul de noche y verde EnCicla), solo si al entrar a jugar el valle de ese punto aún no está */
function cargador() {
  let caja = null, barra = null, n = 0;
  const armar = () => {
    if (caja) return; caja = document.createElement('div'); caja.id = 'e3dCarga'; caja.setAttribute('role', 'status'); caja.setAttribute('aria-live', 'polite');
    caja.innerHTML = '<div class="e3d-c"><b>EnCicla 3D</b><span>Preparando el valle…</span><i><u></u></i></div>';
    barra = caja.querySelector('u');
    const g = document.getElementById('sGame') || document.body; g.appendChild(caja);
  };
  /* la espera se va con un fundido de un cuarto de segundo (antes se cortaba de golpe) */
  let fundido = 0;
  return {
    mostrar() { armar(); if (fundido) { clearTimeout(fundido); fundido = 0; caja.classList.remove('e3d-sale'); } if (caja.style.display !== 'grid') { n = 0; caja.style.display = 'grid'; } },
    ocultar() { if (!caja || caja.style.display === 'none' || fundido) return; caja.classList.add('e3d-sale'); fundido = setTimeout(() => { fundido = 0; caja.classList.remove('e3d-sale'); caja.style.display = 'none'; }, 260); },
    avance(p) { if (!barra) return; n = Math.max(n, typeof p === 'number' ? p : (p && (p.hechos / Math.max(1, p.total))) || 0); barra.style.width = Math.round(8 + 92 * Math.min(1, n)) + '%'; }
  };
}
