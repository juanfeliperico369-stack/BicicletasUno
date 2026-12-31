/* El mapa 3D · el mundo: el valle 3D de Run City (su motor three.js, sus sectores, su luz y su acabado), en un lienzo WebGL
   debajo del lienzo del juego. El lienzo del juego queda para la interfaz (el tablero, el minimapa, los letreros y los botones).
   - El valle es el de Run City tal cual, con dos cosas de EnCicla: sus estaciones (las dibuja actores.js, con las bicis que hay
     de verdad en cada una) y sus semáforos (los de EnCicla, que son los que paran a los carros y cuentan los pasos en rojo). Por
     eso de los datos del valle se quitan las estaciones de Las Bicis y los semáforos: los cruces quedan con su cebra.
   - La luz sigue el reloj del juego (Art.sky y Art.night de EnCicla): el cielo, el sol que cruza de oriente a occidente, la luna, las
     nubes, la lluvia que moja el piso y los postes que se prenden (luz.js, cielo.js, particulas.js y el acabado).
   - La calidad sale de los ajustes de EnCicla (Más › Gráficos): «baja» sin sombras ni antialias. */
import { THREE } from '../motor/juego/src/motor.js';
import { instalarLuz, LUZ } from '../motor/juego/src/luz.js';
import { Cielo, astro } from '../motor/juego/src/cielo.js';
import { Particulas } from '../motor/juego/src/particulas.js';
import { MundoOrbe, NOCHE, CORTE } from '../motor/juego/src/mundo.js';
import { arteDeBarrios, conEmblematicos } from '../motor/juego/src/valle-compartido.js';
import { Acabado } from '../motor/juego/src/acabado.js';

export { THREE };
export const Z_NORTE = (6.46 - 6.015) * 110574;   // 49 205,43 m: el borde norte del mapa de EnCicla, en el eje z del valle
const RAIZ = 'motor/';
const json = u => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); });

/* los semáforos del valle se vuelven cruces con cebra (los de EnCicla los pone actores.js donde el juego los tiene). Quedan marcados
   (semaforoValle): la Carrera 3D, que es el sin fin de Run Scooter, sí para en ellos y dibuja los suyos (sinfin3d.js) */
const indexar0 = MundoOrbe.prototype._indexar;
MundoOrbe.prototype._indexar = function (s, agregar) {
  if (agregar && this.sinSemaforos && s && s.nodos) for (const n of s.nodos) if (n.cruce === 'semaforo') { n.cruce = 'cebra'; n.semaforoValle = true; }   // la Carrera 3D sí los usa (sinfin3d.js)
  return indexar0.call(this, s, agregar);
};

const V = new THREE.Vector3(), GRIS = new THREE.Color(), BLANCO = new THREE.Color('#ffffff');

export class Mundo3D {
  constructor({ calidad = 'media' } = {}) {
    this.calidad = calidad; this.listo = false; this.error = null; this.cuadros = 0;
    const nivel = this.nivel = calidad === 'alta' ? 2 : calidad === 'baja' ? 0 : 1; instalarLuz(nivel);   // antes del primer material
    const lienzo = this.lienzo = document.createElement('canvas'); lienzo.id = 'e3d'; lienzo.setAttribute('aria-hidden', 'true');
    lienzo.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:none;pointer-events:none;touch-action:none';
    const r = this.render = new THREE.WebGLRenderer({ canvas: lienzo, antialias: false, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, calidad === 'alta' ? 2 : calidad === 'baja' ? 1 : 1.5));
    r.shadowMap.enabled = calidad !== 'baja'; r.shadowMap.type = THREE.PCFShadowMap;
    r.toneMapping = THREE.CustomToneMapping;   // la curva ACES de luz.js, cuando se dibuja directo a la pantalla (con el acabado, la pone él)
    const e = this.escena = new THREE.Scene(); e.background = null; e.fog = new THREE.Fog(new THREE.Color('#dfe7d9'), 420, 1500);
    this.hemi = new THREE.HemisphereLight('#e8f4ff', '#7a6448', 1.5); e.add(this.hemi);
    const sol = this.sol = new THREE.DirectionalLight('#fff3d6', 2.4); sol.castShadow = calidad !== 'baja'; sol.shadow.mapSize.set(calidad === 'alta' ? 2048 : 1024, calidad === 'alta' ? 2048 : 1024);
    Object.assign(sol.shadow.camera, { left: -150, right: 150, top: 150, bottom: -150, near: 10, far: 900 }); sol.shadow.camera.updateProjectionMatrix(); sol.shadow.bias = -0.0006; e.add(sol, sol.target);
    this.camara = new THREE.PerspectiveCamera(36, 1, 2, 2600);
    this.cielo3 = new Cielo(r, e, nivel); this.particulas = new Particulas(e, nivel); this.lluvia = 0; this.nubes = 0.35; this.min = 600;
    this.acabado = new Acabado(r, { calidad: calidad === 'baja' ? 'baja' : 'media', firma: 'encicla', fx: nivel });   // la firma de EnCicla en el acabado de Run City 
  }
  /* el lienzo va justo antes del lienzo del juego, en su mismo contenedor: queda debajo de la interfaz */
  montar(lienzoJuego) {
    if (this.lienzo.parentNode) return; const p = lienzoJuego.parentNode;
    if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
    p.insertBefore(this.lienzo, lienzoJuego);
  }
  mostrar(si) { const d = si ? 'block' : 'none'; if (this.lienzo.style.display !== d) this.lienzo.style.display = d; }
  /* el valle: los datos de Run City y los sectores alrededor del primer punto (x, zValle) */
  async abrir(x, zv, progreso, estorbos) {
    try {
      const C = RAIZ + 'contenido/run-city/';
      const [zonas, hitos, tipologias, arte, indice] = await Promise.all([
        json(C + 'zonas.json'), json(C + 'hitos-valle.json').catch(() => null),
        json(C + 'tipologias-medellin.json').catch(() => null), json(C + 'arte-barrios-valle.json').catch(() => null),
        json(RAIZ + 'mundo/valle/ciudad/indice.json')
      ]);
      let piezas = conEmblematicos(hitos);
      if (piezas) piezas = { ...piezas, piezas: (piezas.piezas || []).filter(p => p.modelo !== 'estacion_bicis') };
      const m = this.mundo = new MundoOrbe({ escena: this.escena, zonas, base: RAIZ + 'mundo/valle/ciudad/', radio: this.calidad === 'baja' ? 340 : 440, piezas, arteBarrios: arteDeBarrios(arte), tipologias, semaforos: null });
      m.sinSemaforos = true;
      m.decoradoHasta = this.calidad === 'alta' ? 260 : 190; m.sombraHasta = 220; m.detalleExtra = 140;
      await m.iniciar(indice);
      /* (9‑dic, noche) lo que las canchas no pueden pisar, además del viaducto y los rieles: las estaciones de EnCicla */
      if (estorbos && m.sumarEstorbos) { const lista = typeof estorbos === 'function' ? await estorbos() : estorbos; this.estorbos = m.sumarEstorbos(lista); }
      if (m.mar) m.mar.visible = false; m.conMar = false;
      await m.asegurar(x, zv, progreso);
      this.listo = true;
    } catch (err) { this.error = err; console.error('Mapa 3D · el valle:', err); }
  }
  /* ¿está armado el sector de este punto? */
  armado(x, zv) { const m = this.mundo; return !!(this.listo && m && m.sectores.get(m.idSector(x, zv))); }
  /* (14‑dic; el autor: «inicialmente aparece el 2D, y luego carga el 3D, eso deja en evidencia que todo fue colocado encima») ¿está
     vestido lo que se ve alrededor de [x, zv]? Su sector y los que tienen el centro a menos de r metros, armados y con su detalle
     (fachadas, decorado, árboles y postes). Al entrar, la espera dura hasta esto: el valle nunca se ve pelado y luego vestido */
  vestido(x, zv, r = 240) {
    const m = this.mundo; if (!this.armado(x, zv)) return false;
    let hechos = 0, total = 0;
    for (const s of m.idx.cerca(x, zv, r)) { if (Math.hypot(s.x - x, s.z - zv) > r) continue; total++; if (m.sectores.get(s.id)?.decorado) hechos++; }
    this.vestidos = total ? hechos / total : 1; return hechos === total;
  }
  asegurar(x, zv, progreso) { return this.mundo ? this.mundo.asegurar(x, zv, progreso) : Promise.resolve(); }
  /* la altura del suelo donde se anda: la calle (o el puente, si se va por uno) */
  suelo(x, zv, arriba = false) {
    const m = this.mundo; if (!m || !m.sectores.get(m.idSector(x, zv))) return NaN;   // sin su sector no hay altura: NaN (quien pregunta decide)
    if (arriba) { const s = m.superficie(x, zv); if (s && Number.isFinite(s.h)) return s.h; }
    const h = m.alturaCalle ? m.alturaCalle(x, zv) : m.altura(x, zv); return Number.isFinite(h) ? h : 0;
  }
  /* la luz de la hora de EnCicla: el color del cielo, el del horizonte, cuánto es de noche (0 a 1), el reloj (minutos) y si llueve. El sol
     cruza el valle de oriente a occidente y de noche lo releva la luna. El etalonaje sigue la hora: dorado con el sol bajo, azul de noche */
  luz(cielo, horizonte, noche, min = this.min, lluvia = 0) {
    this.min = min; const n = noche || 0, L = LUZ;
    /* el piso se moja en unos segundos y se seca despacio */
    this.lluvia += (lluvia - this.lluvia) * 0.02; const a = L.aire; a.x = performance.now() / 1000 % 36000; a.y += (lluvia - a.y) * (lluvia > a.y ? 0.01 : 0.0012); a.w = n;
    a.z = this.nubes + (0.95 - this.nubes) * this.lluvia;
    if (cielo) L.arriba.set(cielo); if (horizonte) L.horizonte.set(horizonte);
    /* el cielo cerrado de la lluvia: gris y parejo */
    if (this.lluvia > 0.01) { const g = c => { const l = c.r * 0.3 + c.g * 0.55 + c.b * 0.15; c.lerp(GRIS.setRGB(l * 0.8, l * 0.86, l * 0.92), this.lluvia * 0.7); }; g(L.arriba); g(L.horizonte); }
    const f = astro(min, n, V, L.solC), d = 1 - n, sol = f * (1 - 0.72 * this.lluvia); L.sol.set(V.x, V.y, V.z, n > 0.62 ? sol * 0.35 : sol);
    this.escena.fog.color.copy(L.horizonte); this.sol.color.copy(L.solC);
    this.sol.shadow.intensity = (n > 0.62 ? 0.72 : 1) * (1 - 0.65 * this.lluvia);   // con el cielo cerrado o a la luz de la luna, la sombra es tenue
    this.sol.intensity = n > 0.62 ? 0.55 * sol : 0.1 + 3.1 * sol; this.hemi.intensity = 0.42 + 1.16 * d + 0.25 * this.lluvia * d;
    this.hemi.intensity += 0.45 * d * Math.pow(1 - Math.min(1, V.y / 0.85), 1.2);   // con el sol bajo casi toda la calle queda a la sombra: el cielo ayuda
    this.hemi.color.copy(L.arriba).lerp(BLANCO, 0.62); NOCHE.uNoche.value = n;
    const bajo = d * Math.pow(1 - Math.min(1, V.y / 0.85), 1.2) * (1 - this.lluvia), u = this.acabado.mat && this.acabado.mat.uniforms;
    if (u && u.uEtS) { u.uEtS.value.set(1 - 0.03 * bajo - 0.1 * n, 1 - 0.03 * bajo - 0.02 * n, 1 + 0.1 * bajo + 0.16 * n); u.uEtL.value.set(1 + 0.06 * bajo, 1 - 0.01 * bajo, 1 - 0.12 * bajo - 0.02 * n); u.uExp.value = 0.68 + 0.46 * n + 0.22 * bajo; }
    this.cielo3.paso(performance.now(), (Math.round(min / 3)) + '|' + Math.round(this.lluvia * 8));
  }
  /* la bruma empieza más allá de lo que se ve alrededor del foco (D: la distancia de la cámara): lo cercano queda nítido */
  niebla(D) { const f = this.escena.fog; f.near = D * 1.15 + 160; f.far = D * 1.15 + 1500; }
  /* los postes más cercanos al foco, prendidos de noche: [x, y, z de la escena, fuerza]. La lista se rehace cada medio segundo */
  _postes(x, zv) {
    const t = performance.now(); if (LUZ.aire.w < 0.05 || t - (this._tPo || 0) < 500) return; this._tPo = t; const F = this.mundo && this.mundo.faroles; if (!F) return;
    const mios = this.farolesDelBarrio || [];   // los que pidieron los vecinos (hibrido.js), siempre primero
    const c = []; for (const f of F.values()) { const d = (f[0] - x) ** 2 + (f[2] - zv) ** 2; if (d < 8100) c.push([d, f]); } c.sort((a, b) => a[0] - b[0]);
    this.acabado.lamparas = [...mios.map(f => [0, f]), ...c].slice(0, 10).map(([d, f]) => [f[0] - 1.35 * Math.cos(f[3]), f[1] + 3.95, -f[2] + 1.35 * Math.sin(f[3]), 1 - (d / 8100) ** 2]);
  }
  tam(ancho, alto) {
    const r = this.render, s = r.getSize(this._v2 || (this._v2 = new THREE.Vector2()));
    if (Math.round(s.x) !== Math.round(ancho) || Math.round(s.y) !== Math.round(alto)) r.setSize(ancho, alto, false);
  }
  /* un cuadro: el valle alrededor del foco, la sombra del sol que lo sigue y el acabado de Run City. Lo que tapa al jugador
     desde la cámara (el tablero del viaducto, un puente, un edificio) se oculta entero, como en Run City (tapar) */
  dibujar(foco, jugador = null, presupuestoMs = 6) {
    const [x, y, zv] = foco, s = this.sol;
    if (jugador) { CORTE.uCam.value.copy(this.camara.position); CORTE.uJug.value.set(jugador[0], jugador[1] + 1.0, jugador[2]); this.mundo.tapar(CORTE.uCam.value, CORTE.uJug.value); }
    this.mundo.actualizar(x, zv, presupuestoMs);
    if (this.mundo.animar) this.mundo.animar(1 / 60);
    /* el cuadro de la sombra se ajusta a lo que se ve (de 45 a 150 m a cada lado): de cerca, cada punto del mapa mide pocos centímetros */
    const lado = [45, 70, 105, 150].find(l => l >= this.camara.position.distanceTo(V.set(x, y, -zv)) * 0.62) || 150, sc = s.shadow.camera;
    if (sc.right !== lado) { Object.assign(sc, { left: -lado, right: lado, top: lado, bottom: -lado }); sc.updateProjectionMatrix(); }
    /* la sombra sigue al foco a saltos de un punto de su mapa: si se moviera de a poquitos, sus bordes titilarían */
    const paso = lado * 2 / s.shadow.mapSize.x * 4, fx = Math.round(x / paso) * paso, fz = Math.round(-zv / paso) * paso, fy = Math.round(y / 4) * 4;
    s.target.position.set(fx, fy, fz); s.position.copy(LUZ.sol).multiplyScalar(420).add(s.target.position); s.target.updateMatrixWorld();
    this.acabado.sol = s; this.acabado.piso = y; if (jugador) this.acabado.jug.set(jugador[0], jugador[1] + 0.9, jugador[2], 2.6); this._postes(x, zv);
    this.particulas.paso(x, y, -zv, this.lluvia, this.camara, this.lienzo.height);
    this.acabado.dibujar(this.escena, this.camara); this.cuadros++;
  }
}
