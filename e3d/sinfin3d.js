/* El mapa 3D · Run EnCicla 3D es el sin fin de Run Scooter («El de EnCicla no es como el
   de Run Scooter, y debe serlo»).
   La Carrera 3D de EnCicla (MGRunner3D, 91-runner.js) juega en el valle con la lógica entera de Run Scooter: la del Escalafón
   («Run EnCicla 3D»), la del 🏁 del modo libre y la de la trama. Es el módulo común de Run City (comun/sin-fin), el mismo de su
   carrera.
   - Trae los 4 carriles y los obstáculos con lo que piden: saltar, agacharse o la rampa. También el parkour y los trucos en el aire,
     la velocidad que sube, los poderes, el rival, los perros y los animales que cruzan, los cruces con semáforo y el jugo.
   - Corre por las calles de verdad del valle (comun/sin-fin/fuente-valle.js): las ciclorrutas y, donde se acaban, la calle. En las
     esquinas de verdad, el carril de la izquierda dobla a la izquierda, el de la derecha a la derecha y los del medio siguen. Los
     semáforos son los del valle, con el ciclo de EnCicla.
   Lo de EnCicla se queda:
   - su interfaz: el tablero de la carrera, los botones ◀ ▲ ▼ 🔔 ▶ y 🎥, el letrero de los giros (con las calles de verdad), el de la
     vía angosta y los textos que suben;
   - las hojas como premio (son las monedas de Run Scooter), sus puntos, sus logros y sus metas;
   - el guardado juegaencicla.v1, sin nada nuevo;
   - el 🔔 timbre, que aparta al perro, a la gente y a la chaza.
   Los mandos:
   - ◀ ▶ (flechas, A y D, deslizar) cambian de carril;
   - ▲ (flecha arriba, W, deslizar arriba) salta; en el aire hace el doble salto y los trucos;
   - ▼ (flecha abajo, S, deslizar abajo) agacha y frena un poco, como el ▼ de EnCicla. Con un semáforo en ámbar o en rojo adelante
     frena del todo, porque el botón no se puede sostener;
   - un toque en la pantalla (o Shift) es el ⚡ impulso de Run Scooter;
   - 🔔 (o la barra) es el timbre, y 🎥 (V o C) cambia la cámara.
   La del modo libre y la del Escalafón son sin fin, como en Run Scooter: se acaban al caerte, o a 2,5 veces la meta (como la
   Carrera de la ciclorruta). La de la trama se acaba en su meta. Si el valle no se pudo abrir, la carrera es la de siempre, en 2D.
   Coordenadas del valle: x al este y z al norte; en la escena el norte es −Z. */
import { RS, RutaReal, Corredor, jugo } from '../motor/comun/sin-fin/corredor.js';
import { EscenaSinFin, PosturaJugador, CamaraSinFin, aplicarPostura } from '../motor/comun/sin-fin/escena.js';
import { FuenteValle } from '../motor/comun/sin-fin/fuente-valle.js';
import { alturasTramo } from '../motor/juego/src/calzadas.js';
import { CICLOS_CRUCE } from '../motor/juego/src/trafico-principal.js';
import { inicioCarrera } from '../motor/juego/src/inicio-carrera.js';
import { aValle, aMapa, VEH } from './actores.js';

const ANDEN = 4.6;                    // m del centro: el andén, fuera de los 4 carriles (±3,2 m), adonde se aparta lo que pide vía
const CERCA_TUYA = 60, CERCA_CORREDOR = 160;   // m para encontrar la ciclorruta: desde donde estás y desde el comienzo del corredor
const FRENO = 0.2, FRENO_ROJO = 0.65;  // s de freno con cada ▼: un toque (~3 m/s menos) y, con el semáforo en contra, hasta parar
/* lo que la ruta necesita del valle alrededor de cada esquina (los tramos que salen pueden venir del sector de al lado, de 250 m) */
const ALREDEDOR = [[0, 0], [130, 0], [-130, 0], [0, 130], [0, -130]];
/* lo que suena cada evento de Run Scooter, con los sonidos de EnCicla */
const SONIDO = { coin: 'coin', jump: 'tap', jump2: 'tap', duck: 'tap', lane: 'tap', vault: 'tap', brake: 'tap', trickGo: 'tap', pump: 'tap', smash: 'spark',
  near: 'spark', grind: 'spark', grindOn: 'spark', power: 'star', gift: 'star', shield: 'star', combo: 'leaf', zone: 'leaf', rank: 'win', revive: 'win', siren: 'honk', bark: 'honk', buy: 'ok', trick: 'ok' };
/* lo bueno suma puntos de EnCicla (pocos, como su carrera de siempre); los de Run Scooter no se muestran */
const BUENO = { near: 3, trick: 5, vault: 3, duckOk: 3, turn: 5, civic: 6, rivWin: 10, polEsc: 8, polDodge: 8, dogEsc: 4 };
const BIEN = { duckOk: '✓ ¡Pasaste agachado!', vault: '🦘 ¡Buen salto!' };
/* lo que cuenta como error de EnCicla (bad: el sonido, la vibración y el destello rojo) */
const MAL = new Set(['stumble', 'crash', 'redrun', 'dogBite', 'polFine', 'rivPass']);
/* los textos de Run Scooter en las palabras de EnCicla: sus monedas son las hojas, y sus puntos se quitan */
const enCicla = t => String(t).replace(/◉ ?/g, '🍃 ').replace(/monedas/g, 'hojas').replace(/moneda/g, 'hoja');
const sinPuntos = t => t.replace(/\s*(·\s*)?[+−-]\s?[\d.,]+k?\s*$/, '');
const mayuscula = t => t ? t[0].toUpperCase() + t.slice(1) : t;
const MANDOS = '◀ ▶ carril (en el de un lado doblas en la esquina) · ▲ salta · ▼ agáchate y frena · toca la pantalla: ⚡ impulso · 🔔 timbre · 🎥 cámara';

export function instalarSinFin({ E3D, M3, act, carga, estado }) {
  const Clase = typeof JE !== 'undefined' && JE.MGRunner3D; if (!Clase || !Clase.prototype) return;
  const P0 = Clase.prototype, de = { update: P0.update, render: P0.render, key: P0.key, pointer: P0.pointer, bot: P0.bot };
  const vista = new EscenaSinFin({ escena: M3.escena, emision: 0.42 }), cam = new CamaraSinFin();
  let precargada = false, pausaMia = false, cargando = false, esperando = false, ult = performance.now(), activo = null;
  const ciclo = () => CICLOS_CRUCE.encicla, semaforo = n => n.cruce === 'semaforo' || !!n.semaforoValle;
  const pausar = () => { if (!Game.paused && !(Game.meta && Game.meta.net)) { Game.paused = true; pausaMia = true; } M3.mostrar(false); carga.mostrar(); cargando = true; };
  const soltar = () => { if (pausaMia) { pausaMia = false; Game.paused = false; Game.last = performance.now(); } if (cargando) { cargando = false; carga.ocultar(); } };
  const asegurar = (x, zv) => { if (esperando) return; esperando = true; M3.asegurar(x, zv, p => carga.avance(p)).catch(e => { M3.error = M3.error || e; }).finally(() => { esperando = false; }); };
  /* lo que falta del valle alrededor de un punto: el primer punto cuyo sector no ha llegado (fuera del valle no hay sector y no falta) */
  const falta = (x, zv) => { for (const [dx, dz] of ALREDEDOR) if (!M3.mundo.cargado(x + dx, zv + dz)) return [x + dx, zv + dz]; return null; };

  /* la fuente del valle, que espera el sector de la esquina que viene en vez de devolverse por falta de él */
  class FuenteE3D extends FuenteValle {
    extender(co) {
      const u = co.ruta.p[co.ruta.n - 1], f = u ? falta(u[0], u[2]) : null;
      if (f) { this.falta = f; return true; }
      this.falta = null; return super.extender(co);
    }
    tomar(co, c, op) { this.falta = null; return super.tomar(co, c, op); }
  }
  /* y el corredor, que no la vuelve a llamar mientras ese sector no llega */
  class CorredorE3D extends Corredor {
    alargar(desde) { const F = this.fuente, f = F && F.falta; if (f && !M3.mundo.cargado(f[0], f[1])) return; return super.alargar(desde); }
  }

  /* ---------- la salida: la ciclorruta junto a ti (como la buscaba la Carrera 3D) o la del comienzo del corredor ---------- */
  function candidatos(mg) {
    const L = [], C = mg.corr, Rd = mg.p && mg.p.ride && mg.p.ride.p;
    if (Rd && Number.isFinite(Rd.x) && Number.isFinite(Rd.y)) L.push({ x: Rd.x, y: Rd.y, a: Rd.a || 0, r: CERCA_TUYA });
    if (C) { const x0 = (C.x0 + 0.5) * TS, y0 = (C.y0 + 0.5) * TS, x1 = (C.x1 + 0.5) * TS, y1 = (C.y1 + 0.5) * TS; L.push({ x: x0, y: y0, a: Math.atan2(y1 - y0, x1 - x0), r: CERCA_CORREDOR }); }
    return L;
  }
  /* 'espera' mientras baja el valle del punto; el estado de la carrera ya armada; o null si no hay por dónde (queda la de siempre) */
  function arrancar(mg) {
    const B = mg._busca || (mg._busca = { L: candidatos(mg), i: 0 });
    while (B.i < B.L.length) {
      const d = B.L[B.i], [x, zv] = aValle(d.x, d.y);
      if (!M3.mundo.idSector(x, zv)) { B.i++; continue; }   // fuera del valle
      if (!M3.armado(x, zv) || falta(x, zv)) { pausar(); asegurar(x, zv); B.vt = 0; return 'espera'; }
      /* y vestido (fachadas y decorado), con un tope de 7 s: la carrera nunca sale por un valle pelado que se viste después */
      if (!B.vt) B.vt = performance.now();
      if (performance.now() - B.vt < 7000 && !(Game.meta && Game.meta.net) && !M3.vestido(x, zv)) { pausar(); carga.avance(0.8 + 0.2 * (M3.vestidos || 0)); try { M3.mundo.actualizar(x, zv, 34); } catch (e) { B.vt = -1e9; } return 'espera'; }
      const c = M3.mundo.ciclovíaCerca ? M3.mundo.ciclovíaCerca(x, zv, d.r) : null;
      const rumbo = Math.atan2(Math.cos(d.a), -Math.sin(d.a));   // el ángulo de EnCicla (con y hacia el sur) en el rumbo del valle
      if (c && c.tramo) {
        const fuente = new FuenteE3D({ mundo: M3.mundo, alturas: alturasTramo, ciclo, semaforo });
        const t = c.tramo, p3 = fuente.perfil(t, false), ini = inicioCarrera(t.puntos, p3.map(p => p[1]), c.i, c.t, rumbo);
        if (ini) {
          fuente.empezar(t, ini.alFrente);
          const id = VEH[mg.veh] || 'bike', co = new CorredorE3D({ ruta: new RutaReal(ini.ruta), fuente, veh: id, entregas: false });
          return { co, fuente, id, postura: new PosturaJugador(), t: 0, muerto: 0, freno: 0, esperas: {}, barrioT: 0, apartar: [], nombre: t.nombre || '' };
        }
      }
      B.i++;
    }
    return null;
  }

  /* ---------- el timbre de EnCicla sobre Run Scooter: el perro que iba a cruzar se queda en el andén y el que ya cruza se apura; la
     gente y las chazas de adelante se hacen a un lado ---------- */
  function timbre(S) {
    const g = S.co.g, P = g.p; let n = 0;
    for (const c of g.crs) {
      const d = c.s - P.s; if (c.done || c.hit || d < 2 || d > 36) continue;
      if (c.t0 < 0) c.done = 1;
      else { const v = c.v * 2.4; c.t0 = g.t - (c.x - c.x0) / (c.dir * v); c.v = v; }
      n++;
    }
    for (const o of g.obs) {
      const d = o.s - P.s; if (!o.alive || (o.t !== 'npc' && o.t !== 'stall') || d < 2 || d > 36 || Math.abs(o.x) >= ANDEN - 0.1 || S.apartar.includes(o)) continue;
      o._a = o.x < 0 ? -ANDEN : o.x > 0 ? ANDEN : (P.x >= 0 ? -ANDEN : ANDEN); S.apartar.push(o); n++;
    }
    return n;
  }
  /* se van haciendo a un lado en un tercio de segundo; ya fuera de los carriles no estorban */
  function apartar(S, dt) {
    if (S.apartar.length) S.apartar = S.apartar.filter(o => {
      if (!o.alive) return false;
      o.x += Math.sign(o._a - o.x) * Math.min(Math.abs(o._a - o.x), dt * 14);
      return Math.abs(o._a - o.x) > 1e-3;
    });
  }

  /* ---------- lo que cada evento suena y dice, con lo de EnCicla ---------- */
  function jugoE3D(mg, S, e) {
    const g = S.co.g, j = jugo(e, g);
    vista.alEvento(e, j, g);
    if (j) { S.postura.alEvento(j); cam.alEvento(j); }
    if (e.k === 'coin') { mg.combo = (mg.combo | 0) + 1; if (mg.p) mg.p.score += 2 + Math.min(4, mg.combo >> 2); }   // como las hojas de siempre
    else if (MAL.has(e.k)) mg.combo = 0;
    if (e.k === 'turn' && e.a && e.a.nombre) S.nombre = e.a.nombre;
    if (j && j.edicion) S.barrioT = 0;
    if (!j && !BIEN[e.k] && !MAL.has(e.k)) return;
    if (j && j.espera) { if (S.t - (S.esperas[e.k] ?? -9) < j.espera) return; S.esperas[e.k] = S.t; }
    const texto = enCicla((j && (j.texto || j.mal || j.aviso)) || BIEN[e.k] || '');
    if (BUENO[e.k]) return mg.good(BUENO[e.k], 160, 62, (texto ? sinPuntos(texto) + ' ' : '') + '+' + BUENO[e.k]);
    if (MAL.has(e.k)) {
      const o = e.a, cosa = o && (o.name || (o.T && o.T.name));
      const msg = texto ? sinPuntos(texto) : e.k === 'crash' ? (g.cause && g.cause !== 'una caída' ? '💥 ¡Chocaste con ' + g.cause + '!' : '💥 ¡Te caíste!') : '💥 ¡' + (mayuscula(cosa) || 'Cuidado') + '!';
      mg.hits = (mg.hits | 0) + 1; return mg.bad(msg, 160, 74);
    }
    const son = j && SONIDO[j.sonido || e.k]; if (son) Snd.sfx(son);
    if (texto) mg.pop(texto, 160, 68, j && j.mal ? PAL.amb : PAL.cie);
  }

  /* ---------- el fin: como el de la carrera de siempre (el récord, el logro de los 500 m y ganar con el 75 % de la meta) ---------- */
  function terminar(mg, motivo) {
    const S = mg._sf; if (!S || S.fin) return;
    S.fin = motivo; mg.won = mg.distM >= mg.metaM * 0.75;
    if (Save.data) {
      Save.data.stats.runnerM = Math.max(Save.data.stats.runnerM | 0, Math.round(mg.distM));
      Save.data.flags = Save.data.flags || {}; if (mg.distM >= 500) Save.data.flags.runner500 = 1;
      Logros.check(); Save.save();
    }
    if (motivo === 'meta') Snd.sfx('win');
    mg.done = true; soltarEscena();
  }
  /* al salir no queda nada de la carrera en la escena, y tu cuerpo vuelve a su postura */
  function soltarEscena() {
    vista.ocultar(); activo = null;
    const J = act.jug; if (J && J.modelo) { const m = J.modelo; m.raiz.scale.setScalar(1); m.raiz.rotation.set(0, 0, 0); if (m.vehiculo) { m.vehiculo.rotation.set(0, 0, 0); m.vehiculo.position.z = 0; } }
  }
  /* un cuadro sin la carrera (se salió del juego, o un menú la tapa): nada suyo queda a la vista ni en pausa; vuelve al siguiente */
  const draw0 = Game.draw;
  Game.draw = function () {
    try { return draw0.apply(this, arguments); }
    finally { if (estado.capa !== 'carrera') { if (activo) soltarEscena(); soltar(); } }
  };

  /* ---------- la carrera ---------- */
  P0.update = function (dt) {
    const S = this._sf; if (!S) return de.update.call(this, dt);
    if (S.fin) return;
    if (M3.error) return terminar(this, 'el valle');
    const co = S.co, g = co.g, P = g.p, p = this.p, s0 = p ? p.score : 0;
    this.tick(dt); S.t += dt; this.bellT = Math.max(0, (this.bellT || 0) - dt);
    if (S.freno > 0 && (S.freno -= dt) <= 0) co.pedir('k');
    apartar(S, dt);
    co.paso(dt);
    for (const e of co.tomarEventos()) jugoE3D(this, S, e);
    /* lo que el tablero de EnCicla y sus modos leen */
    this.distM = P.s; this.spd = P.alive ? P.v : 0; this.z = P.y; this.lane = P.lane - (RS.NL - 1) / 2; this.lx = P.x / RS.LW; this.hojas = Math.max(0, g.coinsRun | 0);
    this.duckT = P.crouch > 0 ? P.crouch : 0; this.hitT = P.stumble > 0 ? 0.3 : 0;
    if (S.nombre && this.corr && this.corr.name !== S.nombre) this.corr = { ...this.corr, name: S.nombre };
    if ((S.barrioT -= dt) <= 0) {
      S.barrioT = 1.5; const q = co.ruta.aMundo(P.s, 0, 0, S._b || (S._b = {})), [px, py] = aMapa(q.x, q.z);
      const b = (JE.map && JE.map.barrioAt && JE.map.barrioAt(px, py)) || (M3.mundo.barrioEn && (M3.mundo.barrioEn(q.x, q.z) || {}).nombre);
      if (b) this.barrio = b;
    }
    /* el letrero de los giros de EnCicla (99p) con la esquina de verdad que viene, y el de la vía angosta */
    const CN = co.esquinaQueViene();
    this._turn = CN && (CN.izq || CN.der) ? { at: CN.s, izq: CN.izq ? CN.izq.nombre || 'izquierda' : '—', der: CN.der ? CN.der.nombre || 'derecha' : '—', done: false } : null;
    this._wIdx = g.nars.some(n => n.a - P.s < 55 && n.b - P.s > -2) ? 2 : 0;
    this.coach = MANDOS;
    /* en los modos del menú el puntaje es el del minijuego: las hojas también van ahí (como en 99e) */
    if (p && typeof ModeSub !== 'undefined' && p instanceof ModeSub && p.score > s0) this.score += p.score - s0;
    /* el fin: al caerte (Run Scooter), en la meta de la trama o a 2,5 veces la meta en la sin fin */
    if (!P.alive) { if ((S.muerto += dt) > 1.4) terminar(this, 'caída'); return; }
    if (this.distM >= this.metaM * (this._sinFin ? 2.5 : 1)) return terminar(this, 'meta');
    if (co.sinSalida && P.s > co.ruta.L - 2) terminar(this, 'sin vía');
  };

  P0.render = function (V) {
    /* el mapa se decide al arrancar: una carrera empezada termina en el suyo, porque la ruta y los obstáculos son otros */
    if (this._sf === undefined && !E3D.elegido()) { soltar(); this._sf = null; }
    if (this._sf === null) return de.render.call(this, V);
    if (M3.error) { soltar(); if (this._sf) terminar(this, 'el valle'); else this._sf = null; return de.render.call(this, V); }
    M3.montar(V.cv); estado.capa = 'carrera'; activo = this;
    if (this._sf === undefined) {
      if (!M3.listo) { pausar(); return; }   // el valle aún se abre: se espera con la carrera en pausa
      const r = arrancar(this);
      if (r === 'espera') return;
      soltar(); this._busca = null;
      if (!r) { this._sf = null; estado.capa = null; activo = null; M3.mostrar(false); return de.render.call(this, V); }   // sin ciclorruta: la de siempre
      this._sf = r; this._sinFin = !!this._sinFin3D || (typeof ModoRun3D !== 'undefined' && this.p instanceof ModoRun3D);
      if (r.nombre) this.corr = { ...this.corr, name: r.nombre };
      if (!precargada) { vista.precargar(); precargada = true; }
      vista.ocultar(); cam.empezar(M3.camara); ult = performance.now();
      this.pop('🏁 ¡' + (this._sinFin ? 'Sin fin' : 'A rodar') + ' por ' + (r.nombre || 'la ciclorruta') + '!', 160, 50, PAL.vd1);
    }
    const S = this._sf; if (S.fin) return;
    const co = S.co, g = co.g, P = g.p, q = co.ruta.aMundo(P.s, P.x, P.y, S._q || (S._q = {}));
    /* tu sector aún no está armado, o la esquina que viene no ha llegado y la ruta ya casi se acaba: se espera en pausa (nunca un hueco) */
    const sinSuelo = !M3.armado(q.x, q.z) && M3.mundo.idSector(q.x, q.z), f = S.fuente.falta, corta = f && co.ruta.L - P.s < 30;
    if (sinSuelo || corta) { pausar(); asegurar(...(sinSuelo ? [q.x, q.z] : f)); return; }
    soltar();
    const t0 = performance.now(), dt = Math.min(0.1, Math.max(0.001, (t0 - ult) / 1000)); ult = t0;
    act.vaciar();
    /* tú, en tu vehículo de EnCicla, con la postura de Run Scooter (en primera persona no se te ve) */
    const J = act._modelo(S.id), m = J.modelo;
    m.raiz.position.set(q.x, q.h, -q.z); m.raiz.scale.setScalar(1);
    aplicarPostura(m, S.postura.calcular(g, S.t, dt), q.rumbo);
    if (this.fp) m.raiz.visible = false;
    act.jugY = q.h;
    vista.dibujar(co, S.t, dt);
    /* la cámara: la de persecución de Run Scooter o, con 🎥, a la altura de los ojos */
    const c = M3.camara; M3.tam(V.w, V.h); c.aspect = V.w / V.h; c.near = 0.25; c.far = 1400;
    if (this.fp) {
      const o = co.ruta.aMundo(P.s + 0.2, P.x, P.y + 1.55 - (P.crouch > 0 ? 0.35 : 0), S._o || (S._o = {})), a = co.ruta.aMundo(P.s + 14, P.x * 0.6, P.y + 1.2, S._a || (S._a = {}));
      c.fov = V.h > V.w ? 64 : 50; c.position.set(o.x, o.h, -o.z); c.up.set(0, 1, 0); c.lookAt(a.x, a.h, -a.z); c.updateProjectionMatrix();
    } else cam.poner(c, co, Math.min(dt, 0.05), V.w / Math.max(1, V.h));
    c.updateMatrixWorld();
    const min = (this.p && this.p.clock) || 540, cie = Art.sky ? Art.sky(min) : null; M3.luz(cie && cie[0], cie && cie[1], Art.night ? Art.night(min) : 0, min);
    const fog = M3.escena.fog; fog.near = 140; fog.far = 430;
    M3.dibujar([q.x, q.h, q.z], [q.x, q.h, -q.z]); M3.mostrar(true); E3D.cuadros++;
    E3D.carrera = { tipo: 'Carrera 3D', sinFin: !!this._sinFin, ruta: co.ruta.n, largo: Math.round(co.ruta.L), tramo: S.nombre || null, d: Math.round(P.s), carril: P.lane, vivo: P.alive,
      esquinas: g.turns | 0, cruces: g.xs.length, hojas: Math.max(0, g.coinsRun | 0) };
  };

  /* ---------- los mandos: los botones, las teclas y los gestos de siempre, con las órdenes de Run Scooter ---------- */
  const orden = (mg, k) => {
    const S = mg._sf; if (!S || S.fin) return false;
    const co = S.co, g = co.g, P = g.p;
    switch (k) {
      case 'izq': co.pedir('L'); break;
      case 'der': co.pedir('R'); break;
      case 'salta': co.pedir('U'); break;
      case 'agacha': {
        co.pedir('D');
        const rojo = g.xs.some(X => !X.pass && X.s - P.s > 0 && X.s - P.s < 35 && RS.lightAt(X, g.t) > 0);
        if (S.freno <= 0) co.pedir('K'); S.freno = Math.max(S.freno, rojo ? FRENO_ROJO : FRENO); break;
      }
      case 'impulso': co.pedir('B'); break;
      case 'timbre': { if (mg.bellT > 0.15) break; mg.bellT = 0.55; Snd.vehSfx(mg.veh, 'bell'); const n = timbre(S); if (n) mg.good(4 * n, 160, 62, '🔔 +' + 4 * n + ' ¡Vía libre!'); break; }
      default: return false;
    }
    return true;
  };
  const conRS = (nombre, k) => { const f = P0[nombre]; if (typeof f === 'function') P0[nombre] = function () { return this._sf ? orden(this, typeof k === 'function' ? k.apply(this, arguments) : k) : f.apply(this, arguments); }; };
  conRS('moveLane', dl => (dl < 0 ? 'izq' : 'der'));
  conRS('jump', 'salta'); conRS('duck', 'agacha'); conRS('ringBell', 'timbre');
  P0.key = function (e) {
    if (!this._sf) return de.key.call(this, e);
    const k = e && typeof e === 'object' ? (e.repeat ? null : e.code) : e;
    if (k === 'ShiftLeft' || k === 'ShiftRight') return orden(this, 'impulso');
    return de.key.call(this, e);   // las flechas, WASD, la barra y V llaman a moveLane, jump, duck, ringBell y toggleCam
  };
  /* deslizar cambia de carril, salta o agacha (como siempre); un toque sin deslizar es el impulso */
  P0.pointer = function (type, vx, vy, cx, cy) {
    if (this._sf && type === 'up' && this._sw && Math.hypot(cx - this._sw.x, cy - this._sw.y) <= 22) { this._sw = null; orden(this, 'impulso'); return true; }
    return de.pointer.call(this, type, vx, vy, cx, cy);
  };
  /* el piloto de las pruebas: el bot del original de Run Scooter */
  P0.bot = function (dt) { if (!this._sf) return de.bot.call(this, dt); this._sf.co.bot = true; };

  /* para las pruebas (tests/encicla3d.mjs): lo que haría ahora el bot de Run Scooter; la prueba lo oprime con las teclas de siempre */
  E3D.sinFin = { pensar: () => { const S = activo && activo._sf; return S && !S.fin && S.co.g.p.alive ? RS.aiThink(S.co.g, 1) : null; } };

  /* el 🏁 del modo libre es sin fin */
  if (typeof ModeUsuarioR !== 'undefined' && typeof ModeUsuarioR.prototype.iniciarRunner3D === 'function') {
    const iniciar0 = ModeUsuarioR.prototype.iniciarRunner3D;
    ModeUsuarioR.prototype.iniciarRunner3D = function () { const antes = this.sub, r = iniciar0.apply(this, arguments); if (this.sub && this.sub !== antes && this.sub instanceof Clase) this.sub._sinFin3D = true; return r; };
  }
}
