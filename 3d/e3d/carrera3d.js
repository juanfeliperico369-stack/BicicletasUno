/* EnCicla 3D · las carreras de las ciclorrutas en el valle de verdad: la Carrera 3D (la carrera sin fin de EnCicla, MGRunner3D
   en 91-runner.js, con lo que le suman 99p, 99r y 94-revolucion) y la Carrera de la ciclorruta (CarreraCiclovia, 92-ciclovia.js).
   Su juego no cambia: los tres carriles, el salto, agacharse, el timbre que aparta al perro y a la chaza, las hojas, el tinto,
   los regalos, la rampa, los choques, las vidas, la meta, los puntos y sus botones. Lo que cambia es dónde se corre y cómo se ve:
   - Se corre por la ciclorruta de verdad: el trazado vectorial de EnCicla (TramoCiclista), desde donde estás (99r). Si no hay
     una cerca, el corredor (CORREDORES_3D) se recorre por las calles con la ruta del GPS de la bici (map.flow), suavizada:
     nunca a través de un edificio.
   - Tú, en tu vehículo de EnCicla, con el cuerpo articulado de Run City; la cámara va detrás (3.ª persona) o a la altura de
     los ojos (1.ª persona), como el 🎥 de la carrera.
   - Los obstáculos son objetos 3D sobre la calle: el hueco con su borde roto, el cono, la rama baja del guayacán, el perro, la
     chaza con su sombrilla, el charco, la moto y la rampa; las hojas y el tinto flotan donde se recogen. Nada se pinta en el
     suelo: ni flechas ni rayas.
   Si el valle no se pudo abrir, la carrera se ve como siempre (su dibujo de píxel). */
import { THREE } from './mundo3d.js';
import { aValle } from './actores.js';
import { Malla, materialPlano } from '../rc/comun/modelos/malla.js';
import { CIUDAD } from '../rc/comun/modelos/ciudad.js';
import { motoTrafico, ESCALA_REAL } from '../rc/comun/modelos/vehiculos.js';

const CARRIL = 1.3;   // m entre carriles

/* ---------- la ruta del corredor ---------- */
function trazar(C) {
  const M = JE.map, via = typeof vehVia === 'function' ? vehVia('bike') : undefined;
  let celdas = [];
  try {
    const x0 = Math.round(C.x0), y0 = Math.round(C.y0), x1 = Math.round(C.x1), y1 = Math.round(C.y1), D = M.flow(x1, y1, via, x0, y0);
    let c = { x: x0, y: y0 }; if (M.fv && M.fv(D, c.x, c.y) >= 1e9 && M.nearestOpen) c = M.nearestOpen(c.x, c.y, via);
    celdas.push([c.x, c.y]);
    for (let i = 0; i < 4000; i++) { const n = M.nextStep(D, c.x, c.y, 0); if (!n || (n.x === c.x && n.y === c.y)) break; c = n; celdas.push([c.x, c.y]); if (n.x === x1 && n.y === y1) break; }
  } catch (e) { celdas = []; }
  if (celdas.length < 6) celdas = [[C.x0, C.y0], [C.x1, C.y1]];
  let P = celdas.map(([tx, ty]) => aValle((tx + 0.5) * TS, (ty + 0.5) * TS));
  /* la escalera de las celdas se vuelve curva: un promedio móvil y dos pasadas de Chaikin */
  if (P.length > 6) P = P.map((p, i) => { let sx = 0, sz = 0, n = 0; for (let k = Math.max(0, i - 3); k <= Math.min(P.length - 1, i + 3); k++) { sx += P[k][0]; sz += P[k][1]; n++; } return [sx / n, sz / n]; });
  for (let pasada = 0; pasada < 2 && P.length > 2; pasada++) { const Q = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; Q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } Q.push(P[P.length - 1]); P = Q; }
  const acum = [0]; for (let i = 1; i < P.length; i++) acum.push(acum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const largo = Math.max(1, acum[acum.length - 1]);
  /* el punto a d metros (ida y vuelta si la carrera es más larga que el corredor) y el rumbo, promediado en ±4 m */
  const punto = d => {
    d = ((d % (2 * largo)) + 2 * largo) % (2 * largo); const vuelta = d > largo; if (vuelta) d = 2 * largo - d;
    let lo = 0, hi = acum.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (acum[m] <= d) lo = m; else hi = m; }
    const a = P[lo], b = P[hi], t = (d - acum[lo]) / Math.max(1e-6, acum[hi] - acum[lo]);
    return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, vuelta };
  };
  const en = d => {
    const p = punto(d), q0 = punto(d - 4), q1 = punto(d + 4); let hx = q1.x - q0.x, hz = q1.z - q0.z; const l = Math.hypot(hx, hz) || 1; hx /= l; hz /= l;
    if (p.vuelta) { hx = -hx; hz = -hz; }
    return { x: p.x, z: p.z, hx, hz };   // (hx, hz): adelante, en coordenadas del valle (x este, z norte)
  };
  return { en, largo, puntos: P.length };
}

/* la ruta de un tramo de ciclorruta de EnCicla (TramoCiclista.punto: px y rumbo, ida y vuelta al llegar al final), suavizada */
function rutaDeTramo(T) {
  const P = s => { const q = T.punto(Math.max(0, s)), [x, z] = aValle(q.x, q.y); return { x, z, a: q.ang }; };
  const en = d => {
    const a = P(d - 3), b = P(d), c = P(d + 3); let hx = c.x - a.x, hz = c.z - a.z; const l = Math.hypot(hx, hz);
    if (l < 1) { hx = Math.cos(b.a); hz = -Math.sin(b.a); } else { hx /= l; hz /= l; }
    return { x: (a.x + 2 * b.x + c.x) / 4, z: (a.z + 2 * b.z + c.z) / 4, hx, hz };
  };
  return { en, largo: T.largo || 0, puntos: T.p ? T.p.length / 2 : 0, nombre: T.nombre };
}
/* la ciclorruta donde estás, para la Carrera 3D (como la busca 99r para dejarla empezar) */
function tramoAqui(R) {
  try {
    const G = JE.cicloGeoGPT6; if (!G || !R || !R.p || typeof TramoCiclista === 'undefined') return null;
    const q = G.cercana(JE.map, R.p); if (!q || q.distanciaMetros > 60) return null;
    const T = new TramoCiclista(q.via); T.inicioMetros = q.inicioMetros; return T;
  } catch { return null; }
}

/* ---------- los objetos de la carrera ---------- */
function modelos() {
  const g = m => m.geometria(), M = {};
  M.cono = g(CIUDAD.cono());
  M.hueco = g((() => { const m = new Malla(); m.cilindro(0, 0.005, 0, 0.62, 0.02, 14, '#26231f'); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r = 0.66 + (i % 3) * 0.04; m.en(Math.cos(a) * r, 0.025, Math.sin(a) * r, a, 0, 0.2 * ((i % 2) - 0.5), 1, 1, 1, q => q.caja(0, 0, 0, 0.18, 0.05, 0.12, i % 2 ? '#5d5a55' : '#6f6b64')); } return m; })());
  M.charco = g((() => { const m = new Malla(); m.cilindro(0, 0.01, 0, 0.85, 0.02, 16, '#6fa8c8', 0.25); m.cilindro(0.35, 0.012, 0.2, 0.45, 0.02, 12, '#8cc3dd', 0.35); return m; })());
  M.rama = g((() => { const m = new Malla(), amarillo = '#f2c12e';
    m.cilindro(2.7, 0, 0, 0.22, 3.4, 8, '#6b4a2b', 0, 0.16);                       // el tronco del guayacán, al borde
    m.ico(2.7, 4.0, 0, 1.6, amarillo, 0.15); m.ico(1.9, 3.6, 0.5, 1.1, '#e8b21f', 0.12);
    m.en(0.6, 1.32, 0, 0, 0, Math.PI / 2 - 0.12, 1, 1, 1, q => q.cilindro(0, -2.3, 0, 0.09, 4.4, 6, '#7a5532', 0, 0.06));   // la rama baja, de lado a lado
    for (const x of [-1.6, -0.6, 0.4, 1.3]) m.ico(x, 1.18 + (x + 1.6) * 0.06, 0, 0.36, x < 0 ? amarillo : '#cfe08a', 0.12);
    return m; })());
  M.perro = g((() => { const m = new Malla(), c = '#a0703f', o = '#5b3d22';
    m.caja(0, 0.42, 0, 0.26, 0.24, 0.62, c); m.caja(0, 0.6, -0.36, 0.2, 0.2, 0.22, c); m.caja(0, 0.56, -0.5, 0.12, 0.1, 0.12, o);
    for (const [x, z] of [[-0.09, -0.22], [0.09, -0.22], [-0.09, 0.22], [0.09, 0.22]]) m.caja(x, 0.16, z, 0.07, 0.32, 0.07, o);
    m.en(0, 0.55, 0.33, 0, -0.7, 0, 1, 1, 1, q => q.caja(0, 0.1, 0, 0.05, 0.22, 0.05, c)); m.caja(-0.08, 0.72, -0.32, 0.05, 0.08, 0.05, o); m.caja(0.08, 0.72, -0.32, 0.05, 0.08, 0.05, o);
    return m; })());
  M.chaza = g((() => { const m = new Malla();
    m.caja(0, 0.72, 0, 1.1, 0.62, 0.7, '#f4efe1'); m.caja(0, 1.05, 0, 1.14, 0.06, 0.74, '#e2231a'); m.caja(0, 0.44, 0, 1.14, 0.06, 0.74, '#2e5eaa');
    for (const s of [-1, 1]) m.cilindro(s * 0.5, 0, -0.38, 0.2, 0.06, 10, '#2b3035');
    m.cilindro(0.3, 1.08, 0.2, 0.025, 1.0, 5, '#c9cdd1');
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; m.en(0.3 + Math.cos(a) * 0.42, 2.02, 0.2 + Math.sin(a) * 0.42, -a, 0, 0.5, 1, 1, 1, q => q.caja(0, 0, 0, 0.62, 0.03, 0.5, i % 2 ? '#ffc93c' : '#e2231a')); }
    return m; })());
  M.rampa = g((() => { const m = new Malla(), am = '#ffc93c', ne = '#2b3035', W = 0.75, L = 1.1, H = 0.55;
    m.quad([-W, 0.02, L], [W, 0.02, L], [W, H, -L], [-W, H, -L], am, 0.1);                  // la cara que se sube
    m.quad([-W, 0, -L], [W, 0, -L], [W, H, -L], [-W, H, -L], ne);                            // el frente alto
    for (const s of [-1, 1]) m.quad([s * W, 0, L], [s * W, 0, -L], [s * W, H, -L], [s * W, 0.02, L], ne);
    for (let k = 0; k < 4; k++) { const t0 = k / 4 + 0.06, t1 = t0 + 0.1; m.quad([-W - 0.01, 0.02 + H * t0, L - 2 * L * t0], [W + 0.01, 0.02 + H * t0, L - 2 * L * t0], [W + 0.01, 0.02 + H * t1, L - 2 * L * t1], [-W - 0.01, 0.02 + H * t1, L - 2 * L * t1], ne); }
    return m; })());
  /* la hoja: de pie y en cruz (se ve de cualquier lado y nunca parece pintada en la calle), con su nervio y su tallo */
  M.hoja = g((() => { const m = new Malla(); for (const a of [0, Math.PI / 2]) m.en(0, 0, 0, a, 0, 0, 1, 1, 1, q => { q.quad([0, -0.42, 0], [0.26, 0, 0], [0, 0.42, 0], [-0.26, 0, 0], '#7cc242', 0.6); q.quad([0, 0.42, 0], [-0.26, 0, 0], [0, -0.42, 0], [0.26, 0, 0], '#6fb33a', 0.6); }); m.caja(0, -0.05, 0, 0.035, 0.84, 0.035, '#3f7a1f', 0.3); m.caja(0, -0.52, 0, 0.03, 0.16, 0.03, '#5b3d22', 0.2); return m; })());
  M.tinto = g((() => { const m = new Malla(); m.cilindro(0, 0, 0, 0.15, 0.22, 12, '#ffffff', 0.5, 0.12); m.cilindro(0, 0.2, 0, 0.13, 0.025, 12, '#6b3a1e', 0.3); m.en(0.16, 0.11, 0, 0, 0, Math.PI / 2, 1, 1, 1, q => q.cilindro(0, -0.04, 0, 0.05, 0.08, 6, '#ffffff', 0.5)); return m; })());
  M.regalo = g((() => { const m = new Malla(); m.caja(0, 0.25, 0, 0.5, 0.5, 0.5, '#e2231a', 0.3); m.caja(0, 0.25, 0, 0.52, 0.52, 0.1, '#ffc93c', 0.5); m.caja(0, 0.25, 0, 0.1, 0.52, 0.52, '#ffc93c', 0.5); m.ico(0, 0.56, 0, 0.1, '#ffc93c', 0.5); return m; })());
  M.moto = g(motoTrafico(0));
  return M;
}

/* lo que cada carrera sabe de sí misma, leído igual para las dos */
const LEER = {
  runner: {
    d: g => g.distM, lat: g => g.lx, carril: g => g.lane, alto: g => g.z, veh: g => g.veh, primera: g => !!g.fp, agachado: g => g.duckT > 0, golpe: g => g.hitT > 0,
    rapidez: g => g.spd, reloj: g => g.p.clock, objetos: g => g.items,
    ruta: g => { const T = tramoAqui(g.p && g.p.ride); return T ? rutaDeTramo(T) : g.corr ? trazar(g.corr) : null; }
  },
  ciclovia: {
    d: g => g.metros, lat: g => g.lateral, carril: g => g.carril, alto: g => g.altura, veh: g => (g.vehiculo === 'bici' ? 'bike' : g.vehiculo), primera: g => g.camara === 'primera', agachado: () => false, golpe: g => g.flash > 0,
    rapidez: g => g.rapidez(), reloj: g => g.p.clock, objetos: g => g.objetos.filter(o => !o.resuelto).map(o => ({ d: o.z, lane: o.c, kind: o.k })),
    ruta: g => (g.tramo ? rutaDeTramo(g.tramo) : null)
  }
};

export function instalarCarrera({ E3D, M3, act, carga, estado }) {
  let M = null, R = null; const mat = materialPlano({ emision: 0.35 }), matB = materialPlano({ emision: 0.9 });
  const armar = () => {
    if (R) return R; M = modelos(); R = {};
    const reb = (geo, cap, brillo) => { const m = new THREE.InstancedMesh(geo, brillo ? matB : mat, cap); m.count = 0; m.frustumCulled = false; m.castShadow = !brillo; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); M3.escena.add(m); return m; };
    for (const k of Object.keys(M)) R[k] = reb(M[k], k === 'hoja' ? 60 : 16, k === 'hoja' || k === 'tinto' || k === 'regalo');
    return R;
  };
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
  const giro = (hx, hz) => Math.atan2(-hx, hz);   // un modelo de Run City (que mira a −Z de la escena) hacia (hx, hz) del valle
  let pausaMia = false, esperando = false, ult = performance.now(), camPos = null;

  function envolver(Clase, L) {
    if (!Clase || !Clase.prototype || !Clase.prototype.render) return;
    const render0 = Clase.prototype.render;
    Clase.prototype.render = function (V) {
      /* sin valle, la carrera de siempre en 2D. Si el valle falló mientras la carrera esperaba su tramo, se suelta la pausa que puso
         esa espera: sin esto, el juego quedaba en pausa para siempre (10‑dic) */
      if (!M3.listo || M3.error) { if (R) for (const k in R) R[k].count = 0; if (pausaMia) { pausaMia = false; Game.paused = false; Game.last = performance.now(); carga.ocultar(); } return render0.call(this, V); }
      if (this._ruta3d === undefined) this._ruta3d = L.ruta(this) || null;
      const ruta = this._ruta3d; if (!ruta) return render0.call(this, V);
      const t0 = performance.now(), dt = Math.min(0.1, Math.max(0.001, (t0 - ult) / 1000)); ult = t0;
      const D = L.d(this), aqui = ruta.en(D), nx = aqui.hz, nz = -aqui.hx, lat = L.lat(this) * CARRIL, px = aqui.x + nx * lat, pz = aqui.z + nz * lat;   // (nx, nz): a la derecha
      M3.montar(V.cv); estado.capa = 'carrera';
      /* el valle de este tramo aún no está: se espera con la carrera en pausa (nunca un hueco) */
      if (!M3.armado(px, pz)) {
        M3.mostrar(false); carga.mostrar();
        if (!Game.paused && !(Game.meta && Game.meta.net)) { Game.paused = true; pausaMia = true; }
        if (!esperando) { esperando = true; M3.asegurar(px, pz, p => carga.avance(p)).catch(e => { M3.error = M3.error || e; }).finally(() => { esperando = false; }); }
        return;
      }
      if (pausaMia) { pausaMia = false; Game.paused = false; Game.last = performance.now(); } carga.ocultar();
      armar(); act.vaciar();
      const suelo = (x, z) => { const h = M3.suelo(x, z); return Number.isFinite(h) ? h : (act.jugY != null ? act.jugY : 0); };
      const yJ = suelo(px, pz), alto = L.alto(this), primera = L.primera(this), agachado = L.agachado(this), golpe = L.golpe(this) ? Math.sin(performance.now() / 22) * 0.12 : 0;
      /* tú */
      act.jugadorEn({ x: px, y: yJ + alto, suelo: yJ, zs: -pz, ry: giro(aqui.hx, aqui.hz), veh: L.veh(this), rapidez: L.rapidez(this), dt, lad: (L.carril(this) - L.lat(this)) * 0.5 + golpe, visible: !primera, agachado, enSuelo: alto <= 0.02 });
      /* los obstáculos y lo que se recoge */
      for (const k in R) R[k].count = 0;
      const poner = (k, d, lane, sobre = 0, rot = 0, esc = 1) => {
        const m = R[k]; if (!m || m.count >= m.instanceMatrix.count) return;
        const q = ruta.en(d), l = lane * CARRIL, x = q.x + q.hz * l, z = q.z - q.hx * l;
        _e.set(0, giro(q.hx, q.hz) + rot, 0, 'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(x, suelo(x, z) + sobre, -z), _q, _s.set(esc, esc, esc)); m.setMatrixAt(m.count++, _m);
      };
      const tt = this.t || 0;
      for (const it of L.objetos(this)) {
        if (it.done && it.kind !== 'rampa') continue; const rel = it.d - D; if (rel < -8 || rel > 120) continue;
        switch (it.kind) {
          case 'hoja': poner('hoja', it.d, it.lane, (it.z || 0.2) + 0.55 + Math.sin(tt * 4 + it.d) * 0.12, tt * 2 + it.d, 1.3); break;
          case 'tinto': poner('tinto', it.d, it.lane, 0.9 + Math.sin(tt * 3) * 0.1, tt * 1.5, 1.6); break;
          case 'regalo': poner('regalo', it.d, it.lane, 0.5 + Math.sin(tt * 3 + it.d) * 0.1, tt * 1.2, 1.1); break;
          case 'perro': poner('perro', it.d, it.lane, Math.abs(Math.sin(tt * 9 + it.d)) * 0.05, it.moved ? Math.PI / 2 * Math.sign(it.lane) : Math.PI, 1.2); break;
          case 'chaza': poner('chaza', it.d, it.lane, 0, it.moved ? Math.PI / 2 : 0, 1); break;
          case 'moto': poner('moto', it.d, it.lane, 0, Math.PI, ESCALA_REAL.moto); break;
          case 'cono': poner('cono', it.d, it.lane, 0, 0, 1.25); break;
          default: if (R[it.kind]) poner(it.kind, it.d, it.lane);
        }
      }
      for (const k in R) R[k].instanceMatrix.needsUpdate = true;
      /* la cámara: detrás de ti (3.ª persona) o a la altura de los ojos (1.ª persona); al agacharte baja, al chocar tiembla */
      const c = M3.camara, atras = primera ? 0.15 : 6.2, sobre = (primera ? 1.55 : 2.9) - (agachado ? 0.35 : 0), mira = ruta.en(D + (primera ? 14 : 11));
      const obj = [px - aqui.hx * atras, yJ + alto * 0.6 + sobre, pz - aqui.hz * atras];
      if (!camPos || Math.hypot(obj[0] - camPos[0], obj[2] - camPos[2]) > 30) camPos = obj.slice(); else for (let i = 0; i < 3; i++) camPos[i] += (obj[i] - camPos[i]) * Math.min(1, dt * 9);
      const lx = mira.x + mira.hz * lat * 0.6, lz = mira.z - mira.hx * lat * 0.6;
      M3.tam(V.w, V.h); c.fov = V.h > V.w ? 64 : 50; c.aspect = V.w / V.h; c.near = 0.25; c.far = 1400; c.updateProjectionMatrix();
      c.position.set(camPos[0] + golpe, camPos[1], -camPos[2]); c.up.set(0, 1, 0); c.lookAt(lx, suelo(lx, lz) + (primera ? 1.2 : 1.0), -lz); c.updateMatrixWorld();
      const min = L.reloj(this) || 540, cie = Art.sky ? Art.sky(min) : null; M3.luz(cie && cie[0], cie && cie[1], Art.night ? Art.night(min) : 0);
      const f = M3.escena.fog; f.near = 140; f.far = 430;
      M3.dibujar([px, yJ, pz], [px, yJ + alto, -pz]); M3.mostrar(true); E3D.cuadros++;
      E3D.carrera = { tipo: L === LEER.runner ? 'Carrera 3D' : 'Carrera de la ciclorruta', ruta: ruta.puntos, largo: Math.round(ruta.largo), tramo: ruta.nombre || null, d: Math.round(D) };
    };
  }
  envolver(typeof JE !== 'undefined' && JE.MGRunner3D, LEER.runner);
  envolver(typeof CarreraCiclovia !== 'undefined' ? CarreraCiclovia : null, LEER.ciclovia);
}
