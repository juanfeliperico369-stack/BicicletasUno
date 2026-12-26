/* El mapa 3D · la física del valle (B1, 12‑dic‑2026). El autor: «en muchas calles angostas se queda atrapado el jugador, esto es
   problema de que el personaje sigue estando en 2D y no 3D viendo que el mundo ya se intercambió, por lo cual es más grande y sin
   físicas, así mismo los demás vehículos».
   El original choca con las casillas de su mapa 2D (10 m cada una) y con un radio de 1,6 m en la bici (3 m el camión). En el valle
   3D eso deja paredes que no se ven en las calles angostas, y una calle 3D encima de una casilla de «edificio» daba rapidez cero:
   ahí te quedabas quieto. Las fachadas, las rejas y los zócalos que sí se ven no chocaban.
   Aquí, solo cuando juegas en la ciudad 3D y el valle de ese punto está armado (si no, todo sigue como el original):
   - blocked(x, y, r): lo que ocupa un punto lo dice el valle. Son las fachadas, los zócalos de las piezas y las rejas, a la
     altura a la que vas (MundoOrbe.resolver), el agua sin puente y, para el camión, lo que no es vía. Cada vehículo tiene su radio
     real (RADIO_REAL), no el de la casilla. Así responden igual la asistencia de manejo, el desatasque, las barandas de los
     puentes y el arranque, que preguntan con blocked().
   - mover(): el choque que desliza de EnCicla (v2.1). El golpe quita según el impacto², el rumbo se alinea con el borde y deja
     R.golpe para el sonido y el polvo. La normal es la de la pared 3D, y el paso se parte en tramos más cortos que el radio:
     a toda marcha no se atraviesa una reja delgada. Encima va el muro de pendiente de Run City (motor 5.9.0,
     fisica/seguridad.js): fuera de la vía, una ladera más empinada que el tope es una pared. Siempre se puede bajar de ella.
     En el mapa 3D el tope es de 70 % o el del vehículo, si es mayor: la cámara de arriba no deja ver una ladera del 40 % (el tope
     de la bici en Run City), y en los parques aún sin aplanar eso eran paredes invisibles en un pasto que se ve plano. El original
     no tenía muros de pendiente; la pendiente sí frena y empuja (CityMap.slope, abajo).
   - tileAt(): el suelo que pisas en el valle. La ciclorruta 3D cuenta como ciclorruta: rinde más y suma a la racha. Una calle 3D
     sobre una casilla que el original tiene por sólida es calle, o andén si no hay vía; nunca da rapidez cero donde se ve calle.
   - la pendiente: la del relieve 3D. Lo que ves es lo que pedaleas.
   - si al entrar a la ciudad 3D, o al cambiar de vehículo, quedas dentro de una fachada o en el agua, sales a la calle libre más
     cercana. No es un teletransporte de las pruebas: el arranque del original ponía al jugador en la casilla libre más cercana.
     Si solo quedaste rozando algo (a menos de tu radio y medio metro), te aparta el empuje del valle, sin saltos.
   - el desatasque del original (98q-manejo.js) buscaba un hueco a 2–7 m hacia donde empujas: del otro lado de una reja hay hueco,
     y con cuadros lentos su empujón la saltaba. En el valle solo vale un hueco al que se llega derecho sin cruzar nada.
   - la altura a la que vas tiene memoria, como el jugador de Run City (MundoOrbe.superficie): la losa de una pieza (una plaza, una
     cancha, la placa de un parqueadero) se pisa si ya ibas sobre ella o si subes a ella desde 1,2 m o menos por debajo. Sin esa
     memoria, una placa a 1,3 m sobre la calle se pisaba donde la calle sube y era pared donde baja: la bici quedaba adentro.
   - la media vuelta pegado a una pared: el giro va por el lado más corto y, si ese lado es la pared, el choque que desliza
     alineaba el rumbo con ella en cada cuadro y la bici se iba raspándola. Con el dedo hacia atrás y pegado a algo, gira por el
     lado libre, como haría quien maneja.
   - los puentes son los que se ven. El mapa dibujado tiene los suyos (76-altura.js), en otro sitio y con otro ancho: al pasar
     despacio por la punta de uno, te daba por subido y su baranda, invisible aquí, te jalaba de vuelta en cada paso. En el valle
     vas por un puente si llegas a la altura de su tablero (por su rampa), y solo sujetan las barandas dibujadas.
   La lógica del juego no cambia: las mismas cuentas de velocidad, giro, golpes, rachas, semáforos, oficios y guardado. */
import { muroDePendiente, pendienteMaxima } from '../motor/motor/src/fisica/seguridad.js';
import { Z_NORTE } from './mundo3d.js';
import { aValle } from './actores.js';
import { dentroXZ } from '../motor/juego/src/mundo.js';

/* el radio real de cada vehículo de EnCicla, en metros (los de Run City, jugador.js: RADIO, con la bici un poco más delgada) */
export const RADIO_REAL = { bike: 0.5, ebike: 0.5, scooter: 0.42, emonopatin: 0.45, skate: 0.42, patines: 0.38, walk: 0.35, truck: 1.25 };
const BARANDA = 1.2;   // m: un tablero lleva barandas donde va más alto que esto sobre el suelo (mundo.js, _puentes)
/* el tope de pendiente fuera de la vía (fisica/seguridad.js) con los nombres de Run City */
const ID_RC = { bike: 'bike', ebike: 'ebike', scooter: 'scooter', emonopatin: 'escooter', skate: 'skate', patines: 'inline', walk: 'foot', truck: 'camion' };
const PX = () => (typeof PXM !== 'undefined' ? PXM : 1.6);   // px del mapa de EnCicla por metro (74-sistema.js)
const PASO = 0.35;   // m: el tramo más largo de un paso sin mirar el valle (además, menos de ¾ del radio)
const TOPE_E3D = 0.7;   // m por m: desde aquí una ladera fuera de la vía es un talud que se ve (ver arriba)
const topeDe = veh => Math.max(TOPE_E3D, pendienteMaxima(ID_RC[veh] || 'bike'));
const SUBE_PIEZA = 1.2;   // m: lo que se sube a la losa de una pieza desde abajo (Run City, mundo.js)
/* la losa más alta de una pieza bajo [X, Z] que pisa quien va a la altura y (MundoOrbe.superficie, la parte de las piezas) */
const pisoPieza = (m, X, Z, y) => {
  const lz = m.rejPiezas && m.rejPiezas.get(Math.floor(X / 40) * 100000 + Math.floor(Z / 40)); let h = -Infinity;
  if (lz) for (const p of lz) { const c = p.caja; if (y < p.piso - SUBE_PIEZA || p.piso <= h || X < c[0] || X > c[2] || Z < c[1] || Z > c[3] || !dentroXZ(X, Z, p.huella)) continue; h = p.piso; }
  return h;
};

export function instalarFisica({ E3D, M3, ciudad3D }) {
  if (typeof Ride === 'undefined') return;
  const R0 = Ride.prototype, blocked0 = R0.blocked, mover0 = R0.mover, tile0 = R0.tileAt, upd0 = R0.update;
  const fis = E3D.fisica = { activa: false, cuadros: 0, choques: 0, liberados: 0, empujes: 0, desatascos: 0, muros: 0, saltos: [], R: null, radio: v => RADIO_REAL[v] || 0.45 };
  /* ¿se puede ir derecho de [x0, z0] a [x1, z1] sin que lo pare el muro de pendiente? (para quien planea un recorrido, como las pruebas) */
  fis.subible = (x0, z0, x1, z1, veh = 'bike') => {
    const m = M3.mundo; if (!m || !M3.armado(x0, z0) || !M3.armado(x1, z1)) return false; const y = M3.suelo(x0, z0);
    return !muroDePendiente({ desde: [x0, z0], quiso: [x1, z1], suelo: (a, b) => m.sueloSeguridad(a, b, y), limite: topeDe(veh) }).muro;
  };

  /* el tablero del valle bajo [X, Z] que pisa quien va a la altura y: el más alto que no quede a más de 1 m por encima y que vaya
     sobre el suelo. Pasar por debajo de un puente no es subirse a él */
  const tableroEn = (m, X, Z, y) => {
    const lp = m.rejPuente && m.rejPuente.get(Math.floor(X / 40) * 100000 + Math.floor(Z / 40)); let mejor = null; if (!lp) return null;
    const piso = m.altura(X, Z);
    for (const p of lp) {
      const dx = p.b[0] - p.a[0], dz = p.b[1] - p.a[1], l2 = dx * dx + dz * dz; let t = l2 ? ((X - p.a[0]) * dx + (Z - p.a[1]) * dz) / l2 : 0; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const qx = p.a[0] + dx * t, qz = p.a[1] + dz * t, d = Math.hypot(X - qx, Z - qz); if (d > p.r) continue;
      const h = p.ha + (p.hb - p.ha) * t + 0.12; if (h > y + 1 || h <= piso || (mejor && h <= mejor.h)) continue; mejor = { h, d, qx, qz, r: p.r, alto: h - piso };
    }
    return mejor;
  };
  /* la baranda: yendo por un tablero en alto (desde [x, z]), el paso a [nx, nz] no se sale de él. Devuelve a dónde deja, por dentro
     de la baranda dibujada, o null si el paso vale (sigue en ese tablero o en otro, o ya va a ras del suelo) */
  const baranda = (m, x, z, nx, nz, y, rm) => {
    const de = tableroEn(m, x, z, y); if (!de || de.alto <= BARANDA) return null;
    const lim = t => Math.max(0.3, t.r - 0.15 - rm), a = tableroEn(m, nx, nz, y); if (a && a.d <= lim(a)) return null;
    if (!a && y - M3.suelo(nx, nz) <= BARANDA) return null;
    const lp = m.rejPuente.get(Math.floor(nx / 40) * 100000 + Math.floor(nz / 40)) || []; let mejor = null, falta = Infinity;
    for (const p of lp) {
      const dx = p.b[0] - p.a[0], dz = p.b[1] - p.a[1], l2 = dx * dx + dz * dz; let t = l2 ? ((nx - p.a[0]) * dx + (nz - p.a[1]) * dz) / l2 : 0; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const qx = p.a[0] + dx * t, qz = p.a[1] + dz * t, h = p.ha + (p.hb - p.ha) * t + 0.12; if (Math.abs(h - y) > 1) continue;
      const d = Math.hypot(nx - qx, nz - qz), l = lim(p); if (d <= l) return null; if (d - l < falta) { falta = d - l; mejor = [qx + (nx - qx) * l / d, qz + (nz - qz) * l / d]; }
    }
    return mejor || [x, z];
  };

  /* ¿esta partida se juega en la ciudad 3D, con el valle de [X, Z] armado? */
  const enValle = (R, X, Z) => !!(M3.listo && M3.mundo && ciudad3D(R) && M3.armado(X, Z));
  const radioDe = R => RADIO_REAL[R.p.veh] || 0.45;
  /* la altura a la que vas: la calle, el tablero si vas por un puente o la losa de una pieza si ya ibas en ella o subes a ella
     (R._yAnda, la altura del paso anterior, es la memoria). Con ella cuentan las rejas, los zócalos y los techos, y con ella se
     dibuja la bici (alturaValle) */
  const alturaDe = R => {
    const P = R.p; if (R._fisY != null && R._fisYx === P.x && R._fisYy === P.y) return R._fisY;
    const [X, Z] = aValle(P.x, P.y), m = M3.mundo;
    /* la memoria no vale si te llevaron lejos (un viaje, el arranque): se empieza en la calle */
    if (R._yAnda != null && !(Math.hypot(P.x - R._yx, P.y - R._yy) < 15 * PX())) R._yAnda = null;
    const ya = R._yAnda, tab = m && Number.isFinite(ya) ? tableroEn(m, X, Z, ya) : null, arriba = !tab && !!R._puente3D; R._tablero = !!tab || arriba;
    let h = tab ? tab.h : M3.suelo(X, Z, arriba);
    if (Number.isFinite(h) && !R._tablero && m) { const hp = pisoPieza(m, X, Z, Number.isFinite(ya) && Math.abs(ya - h) < 6 ? Math.max(h, ya) : h); if (hp > h) h = hp; }
    R._fisYx = R._yx = P.x; R._fisYy = R._yy = P.y; R._fisY = Number.isFinite(h) ? h : (E3D.actores && E3D.actores.jugY) || 0; R._yAnda = R._fisY; return R._fisY;
  };
  R0.alturaValle = function () { return alturaDe(this); };
  /* ¿hay una vía de carros (o un puente) bajo [X, Z]? */
  const enVia = (m, X, Z) => {
    const lv = m.rejVia.get(Math.floor(X / 40) * 100000 + Math.floor(Z / 40));
    if (lv) for (const v of lv) {
      if (v.ha == null) continue;
      const dx = v.b[0] - v.a[0], dz = v.b[1] - v.a[1], l2 = dx * dx + dz * dz; let t = l2 ? ((X - v.a[0]) * dx + (Z - v.a[1]) * dz) / l2 : 0; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const ex = X - v.a[0] - t * dx, ez = Z - v.a[1] - t * dz; if (ex * ex + ez * ez <= (v.rs + 0.3) * (v.rs + 0.3)) return true;
    }
    return false;
  };
  /* lo que no se pisa aunque no haya pared: el agua sin puente encima y, para el camión, lo que no es vía (ni una casilla de vía del
     original: sus vías de 10 m son más anchas que las del valle) */
  const prohibido = (R, m, X, Z, px, py) => {
    if (m.agua(X, Z) && !m.superficie(X, Z, Infinity).puente) return true;
    if (R.p.veh === 'truck' && !enVia(m, X, Z) && !TRUCK_OK[R.map.get(Math.floor(px / TS), Math.floor(py / TS))] && !m.superficie(X, Z, Infinity).puente) return true;
    return false;
  };
  /* el resolver de Run City pasa una vez por cada cosa: entre dos (una fachada y una reja) puede dejarte encima de la primera. Aquí se
     repite hasta que ya no mueve (4 veces a lo sumo); libre dice si quedó fuera de todo */
  const resolver = (m, X, Z, rm, y) => {
    let x = X, z = Z;
    for (let i = 0; i < 4; i++) { const [qx, qz] = m.resolver(x, z, rm, y), d = Math.abs(qx - x) + Math.abs(qz - z); x = qx; z = qz; if (d <= 0.004) return [x, z, true]; }
    return [x, z, false];
  };
  /* ¿un círculo de radio rm en [X, Z] choca con algo del valle, a la altura y? */
  const ocupado = (R, m, X, Z, rm, y) => {
    const [qx, qz] = m.resolver(X, Z, rm, y);
    if (Math.abs(qx - X) + Math.abs(qz - Z) > 0.01) return true;
    const k = PX(); return prohibido(R, m, X, Z, X * k, (Z_NORTE - Z) * k);
  };

  R0.blocked = function (x, y, r) {
    const [X, Z] = aValle(x, y); if (!enValle(this, X, Z)) return blocked0.call(this, x, y, r);
    const S = this.stats_(), rm = radioDe(this) * Math.min(1.5, r / Math.max(0.1, S.r));   // r = S.r: el radio real; las sondas (r chico), a su escala
    return ocupado(this, M3.mundo, X, Z, rm, alturaDe(this));
  };

  /* el choque que desliza de EnCicla con la pared del valle */
  R0.mover = function (dx, dy, S, dt) {
    const P = this.p, L = Math.hypot(dx, dy); if (L < 1e-6) return 0;
    const [x0, z0] = aValle(P.x, P.y); if (!enValle(this, x0, z0)) return mover0.call(this, dx, dy, S, dt);
    const m = M3.mundo, k = PX(), rm = radioDe(this), y = alturaDe(this), ux = dx / L, uy = dy / L, Lm = L / k, UX = ux, UZ = -uy;
    const n = Math.min(60, Math.ceil(Lm / Math.min(PASO, rm * 0.75))), sx = UX * Lm / n, sz = UZ * Lm / n;
    let x = x0, z = z0;
    for (let i = 0; i < n; i++) {
      let [qx, qz, libre] = resolver(m, x + sx, z + sz, rm, y);
      if (!libre || !M3.armado(qx, qz) || prohibido(this, m, qx, qz, qx * k, (Z_NORTE - qz) * k)) {
        /* una cuña entre dos cosas, el agua o lo que no es vía: se sigue por el eje que aún avanza (como el respaldo del original), o
           se queda */
        let sigue = false;
        for (const [ax, az] of Math.abs(sx) >= Math.abs(sz) ? [[sx, 0], [0, sz]] : [[0, sz], [sx, 0]]) {
          if (Math.hypot(ax, az) < 0.25 * Math.hypot(sx, sz)) continue;
          const [bx, bz, lb] = resolver(m, x + ax, z + az, rm, y);
          if (lb && M3.armado(bx, bz) && !prohibido(this, m, bx, bz, bx * k, (Z_NORTE - bz) * k)) { qx = bx; qz = bz; sigue = true; break; }
        }
        if (!sigue) break;
      }
      const b = baranda(m, x, z, qx, qz, y, rm); if (b) [qx, qz] = b;
      x = qx; z = qz;
    }
    /* el muro de pendiente (fuera de la vía y del puente, una ladera más empinada que el tope del vehículo) */
    if (!this._tablero && (x !== x0 || z !== z0)) {
      const mu = muroDePendiente({ desde: [x0, z0], quiso: [x, z], suelo: (a, b) => m.sueloSeguridad(a, b, y), limite: topeDe(P.veh) });
      if (mu.muro) {
        /* donde deja el muro va sobre la recta desde donde saliste: si esa recta cortaba una esquina, se resuelve; si no queda libre,
           este paso no se da */
        const [wx, wz, lw] = resolver(m, mu.quedo[0], mu.quedo[1], rm, y);
        if (lw && M3.armado(wx, wz) && !prohibido(this, m, wx, wz, wx * k, (Z_NORTE - wz) * k)) { x = wx; z = wz; } else { x = x0; z = z0; }
        fis.muros++;
      }
    }
    const QX = x0 + UX * Lm, QZ = z0 + UZ * Lm, ex = x - QX, ez = z - QZ, emp = Math.hypot(ex, ez);
    P.x = x * k; P.y = (Z_NORTE - z) * k;
    if (emp <= 0.002) return 0;
    /* el contacto, con las cuentas del original (30-ride.js, mover): la normal sale de la pared hacia ti */
    const nx = ex / emp, ny = -ez / emp, dot = ux * nx + uy * ny, imp = clamp(-dot, 0, 1);
    let tx = ux - dot * nx, ty = uy - dot * ny; const tl = Math.hypot(tx, ty); if (tl > 1e-6) { tx /= tl; ty /= tl; }
    const movio = Math.hypot(x - x0, z - z0) > Math.min(0.02, Lm * 0.2), t = this.mode.t || 0, nuevo = !(this.golpe && t - this.golpe.t < .1), rp = rm * k + 1;
    this.golpe = { imp, nx, ny, x: P.x - nx * rp, y: P.y - ny * rp, v: P.v, t, movio, nuevo };
    if (movio) { if (nuevo) P.v *= 1 - Math.min(.9, imp * imp * .6); P.v *= Math.exp(-dt * (.4 + 3 * imp * imp)); if (tl > .05) P.a += angDiff(P.a, Math.atan2(ty, tx)) * Math.min(1, dt * 7) * (1 - imp * .6); P.w *= .6; }
    else { P.v *= Math.exp(-40 * dt); P.w = 0; }
    if (nuevo) fis.choques++;
    return imp;
  };

  /* el suelo que pisas, en el valle */
  R0.tileAt = function () {
    const t = tile0.call(this), P = this.p;
    if (!fis.activa || fis.R !== this) return t;
    if (this._tX === P.x && this._tY === P.y && this._tV === P.veh) return this._tT;
    const [X, Z] = aValle(P.x, P.y); let r = t;
    if (M3.armado(X, Z)) {
      const m = M3.mundo, c = m.ciclovíaCerca(X, Z, 4), D = vehDef(P.veh);
      if (c && c.d <= ((c.tramo && c.tramo.ancho_m) || 2.4) / 2 + 0.35 && P.veh !== 'truck') r = TT.CICLO;
      else if (SOLID[t] === 1 || !(D.suelo(t) > 0)) r = enVia(m, X, Z) ? TT.ROAD : TT.WALK;
    }
    this._tX = P.x; this._tY = P.y; this._tV = P.veh; this._tT = r; return r;
  };

  /* la pendiente del relieve 3D, a ±5 m por tu rumbo (solo la tuya: el resto del juego sigue con la del mapa) */
  const slope0 = CityMap.slope;
  CityMap.slope = function (px, py, a) {
    const R = fis.R;
    if (R && px === R.p.x && py === R.p.y) {
      const [X, Z] = aValle(px, py), m = M3.mundo, ux = Math.cos(a) * 5, uz = -Math.sin(a) * 5, y = alturaDe(R) + 1;
      if (M3.armado(X + ux, Z + uz) && M3.armado(X - ux, Z - uz)) {
        const h1 = m.superficie(X + ux, Z + uz, y, false, false).h, h0 = m.superficie(X - ux, Z - uz, y, false, false).h;
        if (Number.isFinite(h0) && Number.isFinite(h1)) return (h1 - h0) / 10;
      }
    }
    return slope0.call(this, px, py, a);
  };

  /* si quedaste dentro de una fachada o en el agua: la calle libre más cercana (mejor una vía), en anillos de hasta 80 m */
  function liberar(R, m, X, Z, rm) {
    let mejor = null, costo = Infinity;
    for (let d = 1; d <= 80 && d < costo; d += d < 10 ? 1 : 2) {
      const n = Math.max(12, Math.round(2 * Math.PI * d / 1.5));
      for (let i = 0; i < n; i++) {
        const a = (i + (d % 2) * 0.5) / n * 2 * Math.PI, x = X + Math.cos(a) * d, z = Z + Math.sin(a) * d;
        if (!M3.armado(x, z)) continue; const h = M3.suelo(x, z, false); if (!Number.isFinite(h) || ocupado(R, m, x, z, rm, h)) continue;
        const c = d + (enVia(m, x, z) ? 0 : 6); if (c < costo) { costo = c; mejor = [x, z]; }
      }
    }
    return mejor;
  }

  /* el desatasque (98q-manejo.js · Manejo.desatascar): los mismos anillos (3, 5, 8 y 12 px) y la misma preferencia (cerca y hacia
     donde quieres ir), pero en el valle un hueco solo vale si se llega a él derecho: la recta, con medio radio, no cruza ninguna
     reja, fachada ni zócalo, ni el agua. Así el empujón nunca pasa al otro lado de una reja delgada */
  const Man = typeof JE !== 'undefined' && JE.manejo;
  if (Man && typeof Man.desatascar === 'function') {
    const desat0 = Man.desatascar;
    const derecho = (R, m, X, Z, cx, cz, rm, y) => {
      const L = Math.hypot(cx - X, cz - Z), n = Math.max(1, Math.ceil(L / 0.25)), k = PX();
      for (let i = 1; i <= n; i++) {
        const t = i / n, x = X + (cx - X) * t, z = Z + (cz - Z) * t;
        if (!M3.armado(x, z) || ocupado(R, m, x, z, rm * 0.45, y) || prohibido(R, m, x, z, x * k, (Z_NORTE - z) * k)) return false;
      }
      return true;
    };
    Man.desatascar = function (R, dir) {
      const P = R.p, [X, Z] = aValle(P.x, P.y); if (!enValle(R, X, Z)) return desat0.call(this, R, dir);
      const m = M3.mundo, S = R.stats_(), rm = radioDe(R), y = alturaDe(R), k = PX(), want = dir && dir.m ? Math.atan2(dir.y, dir.x) : P.a; let best = null, bp = 1e9;
      for (const d of [3, 5, 8, 12]) {
        for (let i = 0; i < 16; i++) {
          const a = i / 16 * TAU, x = P.x + Math.cos(a) * d, yy = P.y + Math.sin(a) * d; if (R.blocked(x, yy, S.r)) continue;
          const pen = d * M_PER_PX * .6 + Math.abs(angDiff(want, a)) * 1.2; if (pen >= bp) continue;
          const [cx, cz] = aValle(x, yy); if (!derecho(R, m, X, Z, cx, cz, rm, y)) continue;
          bp = pen; best = { x: x - P.x, y: yy - P.y, a };
        }
        if (best) break;
      }
      if (!best) return false; R._empujon = { x: best.x, y: best.y }; if (P.veh !== 'walk') P.a += angDiff(P.a, best.a) * .5; P.v = 0; P.w = 0;
      R.stats.desatascos = (R.stats.desatascos | 0) + 1; fis.desatascos++; return true;
    };
  }

  /* la media vuelta pegado a una pared (ver arriba): con el dedo a más de 92° del rumbo y un golpe de hace 0,2 s o menos, si el
     lado corto del giro da contra la pared (la normal sale de ella hacia ti), el rumbo pedido pasa al otro lado, a 86° del rumbo:
     la bici frena (pide lejos de su rumbo) y gira por el lado libre. Cuando ya no la toca, el giro corto ya no da contra ella */
  if (Man && typeof Man.asistir === 'function') {
    const asis0 = Man.asistir;
    Man.asistir = function (R, dt, dir) {
      const d = asis0.call(this, R, dt, dir), P = R.p, g = R.golpe;
      if (!d || !(d.m > 0) || !g || fis.R !== R || !fis.activa || (R.mode && R.mode.t || 0) - g.t > 0.2) return d;
      const da = angDiff(P.a, Math.atan2(d.y, d.x)); if (Math.abs(da) < 1.6) return d;
      const s = da >= 0 ? 1 : -1; if (-Math.sin(P.a) * s * g.nx + Math.cos(P.a) * s * g.ny > -0.15) return d;
      const b = P.a - s * 1.5; return { x: Math.cos(b), y: Math.sin(b), m: d.m };
    };
  }

  /* el nivel (arriba de un puente o en la calle) lo dice el tablero del valle que pisas; el del mapa dibujado, fuera de él */
  const nivel0 = R0.nivel;
  R0.nivel = function () {
    if (!fis.activa || fis.R !== this) return nivel0.call(this);
    const P = this.p; alturaDe(this); P.deck = null; P.z = 0; P.lvl = this._tablero ? 1 : 0;
  };

  R0.update = function (dt, dir) {
    const P = this.p, [X, Z] = aValle(P.x, P.y), on = enValle(this, X, Z);
    if (!on) { if (fis.R === this) { fis.R = null; this._tablero = false; this._yAnda = null; P.deck = null; P.lvl = 0; P.z = 0; } fis.activa = false; return upd0.call(this, dt, dir); }
    const m = M3.mundo; fis.activa = true; fis.R = this; this._fisY = null;
    this._puente3D = !!(m.agua(X, Z) && m.superficie(X, Z, Infinity).puente);
    /* ¿dentro de una fachada, de una reja o en el agua? (al llegar a la ciudad 3D o al cambiar de vehículo) */
    const rm = radioDe(this), y = alturaDe(this);
    if (ocupado(this, m, X, Z, rm, y)) {
      const [qx, qz, libre] = resolver(m, X, Z, rm, y), k = PX(), d = Math.hypot(qx - X, qz - Z);
      const corto = libre && d <= rm + 0.6 && M3.armado(qx, qz) && !prohibido(this, m, qx, qz, qx * k, (Z_NORTE - qz) * k);
      const q = corto ? [qx, qz] : liberar(this, m, X, Z, rm);
      if (q) {
        P.x = q[0] * k; P.y = (Z_NORTE - q[1]) * k; this._fisY = null;
        if (corto) fis.empujes++;
        else { fis.liberados++; fis.saltos.push({ x: +X.toFixed(1), z: +Z.toFixed(1), d: +Math.hypot(q[0] - X, q[1] - Z).toFixed(1), agua: !!m.agua(X, Z), cuña: !libre, veh: P.veh, t: +(this.mode.t || 0).toFixed(1) }); if (fis.saltos.length > 12) fis.saltos.shift(); }
      }
    }
    try { return upd0.call(this, dt, dir); } finally { fis.cuadros++; }
  };
}
