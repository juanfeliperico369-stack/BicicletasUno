/* EnCicla 3D · el mundo: el valle 3D de Run City (su motor three.js, sus sectores, su luz y su acabado), en un lienzo WebGL
   debajo del lienzo del juego. El lienzo del juego queda para la interfaz (el tablero, el minimapa, los letreros y los botones).
   - El valle es el de Run City tal cual, con dos cosas de EnCicla: sus estaciones (las dibuja actores.js, con las bicis que hay
     de verdad en cada una) y sus semáforos (los de EnCicla, que son los que paran a los carros y cuentan los pasos en rojo). Por
     eso de los datos del valle se quitan las estaciones de Las Bicis y los semáforos: los cruces quedan con su cebra.
   - La luz sigue el reloj del juego (Art.sky y Art.night de EnCicla): el cielo, el sol y la noche del valle.
   - La calidad sale de los ajustes de EnCicla (Más › Gráficos): «baja» sin sombras ni antialias. */
import { THREE } from '../motor/juego/src/motor.js';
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

export class Mundo3D {
  constructor({ calidad = 'media' } = {}) {
    this.calidad = calidad; this.listo = false; this.error = null; this.cuadros = 0;
    const lienzo = this.lienzo = document.createElement('canvas'); lienzo.id = 'e3d'; lienzo.setAttribute('aria-hidden', 'true');
    lienzo.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:none;pointer-events:none;touch-action:none';
    const r = this.render = new THREE.WebGLRenderer({ canvas: lienzo, antialias: false, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, calidad === 'alta' ? 2 : calidad === 'baja' ? 1 : 1.5));
    r.shadowMap.enabled = calidad !== 'baja'; r.shadowMap.type = THREE.PCFShadowMap;
    const e = this.escena = new THREE.Scene();
    e.background = new THREE.Color('#8fc6d8'); e.fog = new THREE.Fog(new THREE.Color('#dfe7d9'), 420, 1500);
    this.hemi = new THREE.HemisphereLight('#e8f4ff', '#7a6448', 1.5); e.add(this.hemi);
    const sol = this.sol = new THREE.DirectionalLight('#fff3d6', 2.4); sol.castShadow = calidad !== 'baja'; sol.shadow.mapSize.set(calidad === 'alta' ? 2048 : 1024, calidad === 'alta' ? 2048 : 1024);
    Object.assign(sol.shadow.camera, { left: -150, right: 150, top: 150, bottom: -150, near: 10, far: 900 }); sol.shadow.bias = -0.0008; e.add(sol, sol.target);
    this.camara = new THREE.PerspectiveCamera(36, 1, 2, 2600);
    this.acabado = new Acabado(r, { calidad: calidad === 'baja' ? 'baja' : 'media', firma: 'encicla' });   // la firma de EnCicla en el acabado de Run City 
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
    } catch (err) { this.error = err; console.error('EnCicla 3D · el valle:', err); }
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
  /* la luz de la hora de EnCicla: el color del cielo, el del horizonte y cuánto es de noche (0 a 1) */
  luz(cielo, horizonte, noche) {
    if (cielo && horizonte) this._cielo(cielo, horizonte); else if (cielo) this.escena.background = new THREE.Color(cielo);
    if (horizonte) this.escena.fog.color.set(horizonte);
    const d = 1 - noche; this.sol.intensity = 0.2 + 2.2 * d; this.hemi.intensity = 0.45 + 1.05 * d; NOCHE.uNoche.value = noche;
  }
  /* la bruma empieza más allá de lo que se ve alrededor del foco (D: la distancia de la cámara): lo cercano queda nítido */
  niebla(D) { const f = this.escena.fog; f.near = D * 1.15 + 160; f.far = D * 1.15 + 1500; }
  /* el cielo: un degradado del color de arriba al del horizonte (los de la hora de EnCicla), rehecho solo si cambian */
  _cielo(arriba, horizonte) {
    const k = arriba + horizonte; if (this._cieloK === k) return; this._cieloK = k;
    const c = this._cieloLienzo || (this._cieloLienzo = Object.assign(document.createElement('canvas'), { width: 2, height: 256 })), g = c.getContext('2d'), d = g.createLinearGradient(0, 0, 0, 256);
    d.addColorStop(0, arriba); d.addColorStop(0.62, horizonte); d.addColorStop(1, horizonte); g.fillStyle = d; g.fillRect(0, 0, 2, 256);
    if (!this._cieloTex) { this._cieloTex = new THREE.CanvasTexture(c); this._cieloTex.colorSpace = THREE.SRGBColorSpace; }
    this._cieloTex.needsUpdate = true; this.escena.background = this._cieloTex;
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
    s.target.position.set(x, y, -zv); s.position.set(x - 150, y + 320, -zv - 110); s.target.updateMatrixWorld();
    this.acabado.dibujar(this.escena, this.camara); this.cuadros++;
  }
}
