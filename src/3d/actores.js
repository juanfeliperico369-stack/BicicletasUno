/* EnCicla 3D · lo que se mueve en el mapa, en 3D. Cada cuadro se lee del juego (Ride: sus listas, en px del mapa de EnCicla) y
   se pone en el valle con los modelos de Run City. El juego no cambia: aquí solo se mira y se dibuja.
   - Tú: el cuerpo articulado de Run City (comun/modelos/personaje.js) con tu ropa de EnCicla (Art.me: piel, camisa, pantalón,
     casco y pelo) en tu vehículo de EnCicla: la bici verde, la eléctrica, el patinete, el monopatín, la tabla, los patines, a pie
     o el camión de Balance. Pedalea con la distancia, se inclina en las curvas como en EnCicla y va en el puente si vas por uno.
   - Los carros, los taxis, las motos, los camiones, los buses y los ciclistas del tráfico de EnCicla; los rivales de la carrera
     y los ciclistas de la ciudad; la gente de los andenes.
   - Las estaciones de EnCicla con sus bicis de verdad (las de la simulación: llena, a medias o vacía) y su tótem con la luz
     del estado (verde, ámbar, rojo o azul si está llena). Su diseño es el de Run City (hitos.js · estacion_bicis)
     llevado a EnCicla: la losa nivelada, los anclajes, la cubierta translúcida que deja ver las bicis desde arriba, el panel y la señal.
   - Los semáforos de EnCicla, en poste, con la luz de su fase (y un halo para verla desde arriba).
   - Las metas: una columna de luz del color de la meta (el destino, además, con una flecha que baja). Nada se pinta en el suelo.
   - Las hojas que se recogen, los conos de la ciclovía, los trenes del metro y el tranvía, el Metroplús y las cabinas del cable.
   Todo va en mallas instanciadas por tipo (pocas llamadas de dibujo) y solo lo que está cerca. */
import { THREE, Z_NORTE } from './mundo3d.js';
import { crearPersonaje, VESTUARIO_BASE } from '../motor/comun/modelos/personaje.js';
import { vehiculo, motoTrafico, ciclistaTrafico } from '../motor/comun/modelos/vehiculos.js';
import { CIUDAD } from '../motor/comun/modelos/ciudad.js';
import { GENTE_CALLE } from '../motor/comun/modelos/gente-calle.js';
import { Multitud } from '../motor/comun/modelos/cuerpo.js';
import { busAlimentador } from '../motor/comun/modelos/bus-alimentador.js';
import { Malla, materialPlano, mallaRueda, unir } from '../motor/comun/modelos/malla.js';
import { ESCALA_REAL } from '../motor/comun/modelos/vehiculos.js';
import { MUNDO_CURVO } from '../motor/juego/src/motor.js';

const PX = () => (typeof PXM !== 'undefined' ? PXM : 1.6);   // px del mapa de EnCicla por metro (74-sistema.js)
export const aValle = (x, y) => [x / PX(), Z_NORTE - y / PX()];
export const aMapa = (x, zv) => [x * PX(), (Z_NORTE - zv) * PX()];   // del valle al mapa de EnCicla (px)
/* el rumbo de EnCicla (a: 0 al este, crece hacia el sur) al giro en y de un modelo de Run City (su frente mira a −Z) */
const giroDe = a => Math.atan2(-Math.cos(a), -Math.sin(a));
export const VEH = { bike: 'bike', ebike: 'ebike', scooter: 'scooter', emonopatin: 'escooter', skate: 'skate', patines: 'inline', walk: 'foot', truck: 'camion' };
const PELO = ['corto', 'largo', 'gorra', 'rapado', 'afro', 'coleta', 'mono', 'trenzas', 'crespo'];
const K = ESCALA_REAL;   // los vehículos de Run City están a la escala de Run Scooter: así quedan a tamaño real
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();

/* un tipo de cosa en una malla instanciada: cada cuadro se llena de nuevo con lo que está cerca */
class Rebano {
  constructor(escena, geo, mat, cap, { sombra = true, color = false, nombre = '' } = {}) {
    const m = this.m = new THREE.InstancedMesh(geo, mat, cap); m.name = 'e3d-' + nombre; m.count = 0; m.frustumCulled = false; m.castShadow = sombra;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if (color) { m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3); m.instanceColor.setUsage(THREE.DynamicDrawUsage); }
    this.cap = cap; this.n = 0; escena.add(m);
  }
  empezar() { this.n = 0; }
  poner(x, y, z, ry = 0, k = 1, color = null, rx = 0, rz = 0, ky = k) {
    if (this.n >= this.cap) return false;
    _e.set(rx, ry, rz, 'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(x, y, z), _q, _s.set(k, ky, k));
    this.m.setMatrixAt(this.n, _m); if (color != null && this.m.instanceColor) this.m.setColorAt(this.n, _c.set(color)); this.n++; return true;
  }
  terminar() { const m = this.m; m.count = this.n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
}

/* el vagón del metro de EnCicla (22 m, la franja del color de su línea) y el del tranvía (19,5 m, verde), sin letras ni logos */
function vagon(largo, ancho, franja) {
  const m = new Malla(), L = largo, W = ancho;
  m.caja(0, 2.0, 0, W, 3.2, L, '#f1f3f4'); m.caja(0, 1.35, 0, W + 0.04, 0.5, L - 0.4, franja);
  m.caja(0, 2.6, 0, W + 0.06, 0.95, L - 2.2, '#22303a'); m.caja(0, 3.72, 0, W - 0.5, 0.3, L - 1.6, '#b9c0c6');
  m.caja(0, 0.32, 0, W - 0.3, 0.55, L - 3, '#3a3f44');
  for (const s of [-1, 1]) m.caja(0, 2.4, s * (L / 2 + 0.02), W - 0.6, 1.0, 0.04, '#2b3640');
  return m;
}
/* la estación de EnCicla (12‑dic, el autor vio una losa verde: «coloca y adapta el que ya tenemos en Run City»). Es la de Run City
   (comun/modelos/hitos.js · estacion_bicis: la losa, los postes de acero, la cubierta con su remate claro y los tótems en las puntas)
   llevada a EnCicla y pensada para la cámara de arriba: la cubierta es un marco verde con lámina translúcida (policarbonato), así que
   se ven las bicis de la simulación en sus anclajes; la losa va nivelada sobre su zócalo, como lo que se construye en ladera.
   Ejes locales: z a lo largo (los puestos), x de través; los anclajes en −x (el frente de cada bici) y el paso de la gente en +x */
const EST = { xa: -0.85, xb: 0.18, x0: -1.45, x1: 1.75, hT: 2.85, xt0: -1.3, xt1: 1.42, piso: 0.14 };
const largoEstacion = cap => Math.max(4, cap * 0.62 + 1.4);
function estacionBase(cap) {
  const m = new Malla(), largo = largoEstacion(cap), verde = '#7ab800', acero = '#d9e2ec', grafito = '#3b424c', concreto = '#c9d1d9', zocalo = '#a3abb3';
  const { xa, x0, x1, hT, xt0, xt1, piso } = EST, Lp = largo + 2.6, xc = (x0 + x1) / 2, W = x1 - x0;
  /* la losa de Run City sobre su zócalo (en la ladera no flota: el zócalo baja 1,6 m) y el bordillo verde que la remata */
  m.caja(xc, -0.8, 0, W + 0.16, 1.6, Lp + 0.16, zocalo);
  m.caja(xc, piso / 2, 0, W, piso, Lp, concreto);
  for (const x of [x0 + 0.06, x1 - 0.06]) m.caja(x, piso + 0.025, 0, 0.12, 0.05, Lp, verde, 0.25);
  for (const z of [-Lp / 2 + 0.06, Lp / 2 - 0.06]) m.caja(xc, piso + 0.025, z, W - 0.24, 0.05, 0.12, verde, 0.25);
  /* los módulos de anclaje, uno por puesto: el poste gris con su tapa verde y la horquilla que toma la rueda de adelante */
  const paso = (largo - 1.4) / cap;
  m.caja(xa, piso + 0.04, 0, 0.36, 0.08, largo - 1.0, grafito);
  for (let k = 0; k < cap; k++) {
    const z = -largo / 2 + 0.7 + paso * (k + 0.5);
    m.caja(xa, piso + 0.5, z, 0.16, 0.84, 0.2, grafito);
    m.caja(xa, piso + 0.96, z, 0.2, 0.08, 0.24, verde, 0.45);
    m.caja(xa + 0.17, piso + 0.24, z + 0.075, 0.34, 0.07, 0.05, grafito);
  }
  /* la cubierta: los postes de acero (los de atrás cada 5 m o menos; adelante solo en las puntas, para sacar la bici), el marco verde,
     las costillas y el remate claro del centro, como el de Run City. La lámina translúcida va aparte (techoEstacion) */
  const Lt = largo + 0.8, nT = Math.max(1, Math.ceil(Lt / 5)), xm = (xt0 + xt1) / 2, Wt = xt1 - xt0;
  for (let i = 0; i <= nT; i++) m.cilindro(xt0 + 0.12, piso, -Lt / 2 + 0.25 + (Lt - 0.5) * i / nT, 0.075, hT - piso, 8, acero);
  for (const z of [-Lt / 2 + 0.25, Lt / 2 - 0.25]) m.cilindro(xt1 - 0.12, piso, z, 0.075, hT - piso, 8, acero);
  for (const x of [xt0, xt1]) m.caja(x, hT + 0.1, 0, 0.14, 0.26, Lt, verde, 0.3);
  for (const z of [-Lt / 2, Lt / 2]) m.caja(xm, hT + 0.1, z, Wt - 0.14, 0.26, 0.14, verde, 0.3);
  for (let z = -Lt / 2 + 1.25; z < Lt / 2 - 0.6; z += 1.25) m.caja(xm, hT + 0.05, z, Wt - 0.14, 0.08, 0.07, verde, 0.3);
  m.caja(xm, hT + 0.25, 0, 0.34, 0.07, Lt - 0.3, '#f2f6ee', 0.3);
  /* en la punta de atrás, el panel con el mapa de la red (sin letras ni logos), de cara al paso de la gente */
  const zp = -(largo / 2 + 0.7);
  for (const dz of [-0.5, 0.5]) m.caja(xa - 0.04, piso + 0.7, zp + dz, 0.08, 1.4, 0.08, grafito);
  m.caja(xa - 0.04, piso + 1.35, zp, 0.06, 0.95, 1.1, verde, 0.3);
  m.caja(xa, piso + 1.35, zp, 0.04, 0.82, 0.96, '#f4f7f2', 0.5);
  m.caja(xa + 0.025, piso + 1.42, zp, 0.01, 0.05, 0.8, verde, 0.6);
  m.caja(xa + 0.025, piso + 1.3, zp - 0.12, 0.01, 0.5, 0.05, '#1f6fb5', 0.6);
  m.caja(xa + 0.025, piso + 1.22, zp + 0.18, 0.01, 0.05, 0.4, '#e04f5f', 0.6);
  /* en la punta de adelante, la señal: un poste con el cuadro verde y la bici dibujada en las dos caras (un pictograma, no un logo) */
  const xs = xa - 0.45, zs = largo / 2 + 0.95, ys = piso + 3.4;
  m.cilindro(xs, piso, zs, 0.05, ys - piso, 8, acero);
  m.caja(xs, ys, zs, 0.05, 0.9, 0.9, '#ffffff', 0.4);
  m.caja(xs, ys, zs, 0.07, 0.8, 0.8, verde, 0.45);
  for (const lado of [-1, 1]) {
    const xf = xs + lado * 0.045, yr = ys - 0.12;
    for (const dz of [-0.2, 0.2]) { m.rueda(xf, yr, zs + dz, 0.15, 0.012, '#ffffff', 12); m.rueda(xf, yr, zs + dz, 0.11, 0.016, verde, 12); }
    for (const [y0, z0, y1, z1] of [[yr, zs + 0.2, yr, zs], [yr, zs, ys + 0.1, zs + 0.06], [ys + 0.1, zs + 0.06, yr, zs + 0.2], [ys + 0.1, zs + 0.06, ys + 0.1, zs - 0.13], [ys + 0.1, zs - 0.13, yr, zs - 0.2], [yr, zs, ys + 0.1, zs - 0.13]]) m.barra(xf, y0, z0, y1, z1, 0.035, '#ffffff');
  }
  return { malla: m, largo };
}
/* la bici de EnCicla parqueada, a tamaño real: el cuadro verde de paso bajo, los guardabarros, el cubrecadena, el sillín y la canasta
   de adelante vacía y verde, para que desde arriba se lea (la bici de Run City lleva la caja de los domicilios, que desde arriba
   parecía un casco). Su frente mira a −z */
function biciEstacion() {
  const m = new Malla(), v = '#7ab800', g = '#2b3138', gris = '#a3acb4', llanta = '#22272d';
  for (const z of [0.52, -0.52]) { m.rueda(0, 0.34, z, 0.34, 0.045, llanta, 14); m.rueda(0, 0.34, z, 0.1, 0.06, gris, 8); m.caja(0, 0.71, z, 0.07, 0.02, 0.46, v, 0.2); }
  for (const [y0, z0, y1, z1] of [[0.34, 0.52, 0.3, 0.02], [0.3, 0.02, 0.8, 0.14], [0.8, 0.14, 0.34, 0.52], [0.3, 0.02, 0.38, -0.25], [0.38, -0.25, 0.62, -0.42], [0.6, -0.43, 0.92, -0.38], [0.6, -0.43, 0.34, -0.52]]) m.barra(0, y0, z0, y1, z1, 0.05, v, 0.2);
  m.barra(0, 0.92, -0.38, 0.99, -0.34, 0.04, g); m.caja(0, 0.99, -0.34, 0.56, 0.035, 0.035, g); for (const sx of [-1, 1]) m.caja(sx * 0.26, 0.99, -0.34, 0.08, 0.05, 0.05, llanta);
  m.barra(0, 0.8, 0.14, 0.86, 0.16, 0.035, gris); m.caja(0, 0.88, 0.17, 0.15, 0.05, 0.26, g);
  m.caja(0.05, 0.31, 0.26, 0.02, 0.12, 0.48, g);
  m.caja(0, 0.82, -0.68, 0.38, 0.025, 0.3, gris); for (const sx of [-1, 1]) m.caja(sx * 0.18, 0.91, -0.68, 0.025, 0.18, 0.3, v, 0.2);
  for (const dz of [-0.15, 0.15]) m.caja(0, 0.91, -0.68 + dz, 0.38, 0.18, 0.025, v, 0.2);
  m.caja(0, 0.78, -0.86, 0.08, 0.06, 0.04, '#fff3c4', 1);
  return m;
}
/* la lámina de la cubierta (translúcida: deja ver las bicis desde arriba) */
function techoEstacion(cap) { const m = new Malla(), Lt = largoEstacion(cap) + 0.8, { hT, xt0, xt1 } = EST; m.caja((xt0 + xt1) / 2, hT + 0.12, 0, xt1 - xt0 - 0.1, 0.03, Lt - 0.1, '#e6f4ff', 0.5); return m; }
/* el tótem de préstamo, como los de Run City pero con la cara de EnCicla: el cuerpo claro, la franja verde, la pantalla, el lector de
   la tarjeta y la luz del estado arriba (pantallaTotem). Su cara mira a −z */
function totem() {
  const m = new Malla();
  m.caja(0, 0.1, 0, 0.72, 0.2, 0.6, '#59606c'); m.caja(0, 1.1, 0, 0.56, 1.8, 0.44, '#eef1f3'); m.caja(0, 1.55, 0, 0.6, 0.62, 0.48, '#7ab800', 0.3);
  m.caja(0, 1.45, -0.245, 0.4, 0.46, 0.02, '#1d2c44'); m.caja(0, 0.95, -0.235, 0.22, 0.14, 0.02, '#59606c'); m.caja(0, 2.04, 0, 0.62, 0.08, 0.5, '#59606c');
  return m;
}
function pantallaTotem() { const m = new Malla(); m.caja(0, 1.45, -0.26, 0.34, 0.38, 0.02, '#ffffff', 1); m.caja(0, 2.2, 0, 0.3, 0.24, 0.3, '#ffffff', 1); return m; }
/* un vehículo de Run City con sus ruedas en la misma geometría (en Run City van aparte para girar; aquí, quietas, en una sola) */
function conRuedas(m) {
  const gs = [m.geometria()];
  for (const r of m.ruedas || []) { const g = mallaRueda({ radio: r.radio, ancho: r.ancho, color: r.color, seg: r.seg, aro: r.aro }).geometria(); g.translate(r.centro[0], r.centro[1], r.centro[2]); gs.push(g); }
  return unir(gs);
}
/* la meta: una columna de luz (abierta, sin tapas) y la flecha que baja sobre el destino */
function columnaLuz() {
  const g = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true); g.translate(0, 0.5, 0);
  const n = g.attributes.position.count, a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = 1 - g.attributes.position.getY(i);
  g.setAttribute('alfa', new THREE.BufferAttribute(a, 1)); return g;
}
function materialColumna() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, uniforms: { uT: { value: 0 } },
    vertexShader: 'attribute float alfa; varying float vA; varying vec3 vC; void main(){ vA = alfa; vC = instanceColor; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vec2 d = w.xz - cameraPosition.xz; w.y -= ' + MUNDO_CURVO.toFixed(6) + ' * dot(d, d); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'uniform float uT; varying float vA; varying vec3 vC; void main(){ float o = vA * vA * (0.55 + 0.12 * sin(uT * 4.0)); gl_FragColor = vec4(vC * o, o); }'
  });
}
/* la flecha que baja sobre el destino: la punta abajo (en y = 0) */
function flecha() { const m = new Malla(); m.en(0, 1.0, 0, 0, Math.PI, 0, 1, 1, 1, q => q.cilindro(0, 0, 0, 0.95, 1.0, 4, '#ffffff', 0.9, 0)); m.cilindro(0, 1.0, 0, 0.34, 1.3, 8, '#ffffff', 0.9); return m; }
/* la guía del camino de Juega EnCicla en 3D: un chevrón que flota sobre la ruta del GPS (no se pinta en el suelo), con la punta hacia adelante (−z) */
function chevron() { const m = new Malla(); m.en(-0.3, 0, -0.12, 0, -0.72, 0, 1, 1, 1, q => q.caja(0, 0, 0, 0.26, 0.14, 0.95, '#ffffff', 1)); m.en(0.3, 0, -0.12, 0, 0.72, 0, 1, 1, 1, q => q.caja(0, 0, 0, 0.26, 0.14, 0.95, '#ffffff', 1)); return m; }
/* el halo de un semáforo, para leer su luz desde arriba: un disco delgado sobre la caja */
function halo() { const m = new Malla(); m.cilindro(0, 0, 0, 0.6, 0.04, 16, '#ffffff', 1); return m; }
function hoja() { const m = new Malla(); m.quad([0, 0.02, -0.55], [0.3, 0.02, 0], [0, 0.02, 0.55], [-0.3, 0.02, 0], '#7cc242', 0.6); m.caja(0, 0.03, 0.15, 0.04, 0.03, 0.8, '#3f7a1f', 0.3); return m; }
function semaforoE3D() { return CIUDAD.semaforo(); }
function lampara() { const m = new Malla(); m.ico(0, 0, 0, 0.13, '#ffffff', 1); return m; }
/* la cabina del cable (como las de EnCicla: 2,6 × 2,2 m, a 14 m del suelo) */
function cabina() { const m = new Malla(); m.caja(0, -0.7, 0, 0.12, 1.4, 0.12, '#59606c'); m.caja(0, -0.08, 0, 0.5, 0.16, 0.9, '#3a3f44'); m.caja(0, -2.55, 0, 2.2, 2.3, 2.6, '#eef1f3'); m.caja(0, -2.3, 0, 2.24, 0.85, 2.64, '#25323d'); m.caja(0, -1.36, 0, 2.0, 0.1, 2.4, '#c9cdd1'); return m; }
function franjaCabina() { const m = new Malla(); m.caja(0, -3.62, 0, 2.26, 0.22, 2.66, '#ffffff'); return m; }
/* la paloma: un cuerpo gris con cabeza y alas (abiertas cuando vuela, las pone la escala en y) */
function paloma() { const m = new Malla(); m.caja(0, 0.16, 0, 0.14, 0.13, 0.3, '#8d939b'); m.caja(0, 0.25, -0.15, 0.09, 0.09, 0.1, '#5d6a72'); m.caja(0, 0.2, 0, 0.5, 0.03, 0.16, '#a7adb4'); return m; }
const hashTxt = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

export class Actores {
  constructor(escena, mundo3d) {
    this.escena = escena; this.m3 = mundo3d; this.t = 0; this.errores = new Set();
    const mat = this.mat = materialPlano({ emision: 0.35 }), matB = materialPlano({ emision: 1.0 });
    const R = (geo, cap, o) => new Rebano(escena, geo, o && o.brillo ? matB : mat, cap, o);
    const g = m => m.geometria();
    /* el tráfico: los carros llevan su pintura en la instancia (el modelo es blanco donde va el color) */
    this.carros = R(conRuedas(vehiculo('auto', '#ffffff')), 90, { color: true, nombre: 'carros' });
    this.taxis = R(conRuedas(vehiculo('auto', '#f5c400')), 30, { nombre: 'taxis' });
    this.buses = R(g(busAlimentador({ variante: 'alimentador', separarRuedas: false })), 16, { nombre: 'buses' });
    this.brt = R(g(busAlimentador({ variante: 'corredor', separarRuedas: false })), 16, { nombre: 'metroplus' });
    this.motos = R(g(motoTrafico(0)), 40, { nombre: 'motos' });
    this.camiones = R(conRuedas(vehiculo('camion', '#d8dde3')), 16, { nombre: 'camiones' });
    this.ciclistas = R(g(ciclistaTrafico(1)), 60, { color: true, nombre: 'ciclistas' });
    /* la gente de los andenes con el cuerpo con huesos de Run City: camina con su paso o se queda quieta, con su camisa y su
       piel; toda en una malla instanciada. Lo que hace es lo de EnCicla */
    this.gente = new Multitud(escena, 280, { emision: 0.35, nombre: 'e3d-gente' }); this.pasoPed = new WeakMap();
    /* las estaciones: la base por tamaño (los puestos), el tótem y su luz, y las bicis parqueadas */
    this.bases = new Map(); this.yEst = new WeakMap(); this.matVidrio = materialPlano({ emision: 0.5, transparente: true }); this.matVidrio.opacity = 0.3; this.matVidrio.depthWrite = false;
    this.totems = R(g(totem()), 80, { nombre: 'totems' }); this.luzTotem = R(g(pantallaTotem()), 80, { color: true, sombra: false, brillo: true, nombre: 'luz-totem' });
    this.bicis = R(g(biciEstacion()), 900, { nombre: 'bicis' });
    /* los semáforos: el poste y sus tres luces (encendida o apagada por instancia) */
    this.postes = R(g(semaforoE3D()), 160, { nombre: 'semaforos' });
    this.lamparas = R(g(lampara()), 480, { color: true, sombra: false, brillo: true, nombre: 'lamparas' });
    this.halos = R(g(halo()), 160, { color: true, sombra: false, brillo: true, nombre: 'halos' });
    /* las metas, las hojas, los conos y el transporte */
    this.matColumna = materialColumna();
    this.columnas = new Rebano(escena, columnaLuz(), this.matColumna, 40, { color: true, sombra: false, nombre: 'metas' }); this.columnas.m.renderOrder = 5;
    this.flechas = R(g(flecha()), 6, { color: true, sombra: false, brillo: true, nombre: 'flecha-destino' });
    this.guia = R(g(chevron()), 16, { color: true, sombra: false, brillo: true, nombre: 'guia-camino' });
    this.hojas = R(g(hoja()), 120, { sombra: false, brillo: true, nombre: 'hojas' });
    this.conos = R(g(CIUDAD.cono()), 200, { nombre: 'conos' });
    const cl = typeof SIS !== 'undefined' ? SIS : { metro: { carL: 22, W: 3 }, tram: { carL: 19.5, W: 3 }, cable: { z: 14 } };
    this.SIS = cl;
    this.vagones = R(g(vagon(cl.metro.carL - 0.6, cl.metro.W, '#ffffff')), 40, { color: true, nombre: 'metro' });
    this.tranvia = R(g(vagon(cl.tram.carL - 0.6, cl.tram.W * 0.9, '#59AB42')), 12, { nombre: 'tranvia' });
    this.cabinas = R(g(cabina()), 120, { nombre: 'cabinas' }); this.franjas = R(g(franjaCabina()), 120, { color: true, sombra: false, nombre: 'cabinas-franja' });
    /* las ventas del valle (Tiendas, 99zz3-tiendas.js): jugos, guarapo y arepas */
    this.ventas = [0, 1, 2].map(v => R(g(GENTE_CALLE.venta(v)), 8, { nombre: 'venta-' + v }));
    this.palomas = R(g(paloma()), 120, { sombra: false, nombre: 'palomas' });

    this.todos = [...this.ventas, this.carros, this.taxis, this.buses, this.brt, this.motos, this.camiones, this.ciclistas, this.gente, this.totems, this.luzTotem, this.bicis, this.postes, this.lamparas, this.halos, this.columnas, this.flechas, this.guia, this.hojas, this.conos, this.vagones, this.tranvia, this.cabinas, this.franjas, this.palomas];
    this.jug = null; this.jugY = null; this.otros = new Map();
    /* la ciudad va a tamaño real; la gente, un poco más grande para que se lea desde arriba (como en los juegos de mundo abierto
       vistos desde arriba): tú y los otros ciclistas con cuerpo 1,3 veces (1,5 con la cámara alejada y 1 bien cerca); la gente de los
       andenes y los ciclistas del tráfico, 1,15 (de 1,3 a 1). Lo ajusta _escalas cada cuadro */
    this.escalaJugador = 1.3; this.escalaGente = 1.15;
  }
  /* de lejos el cuerpo se agranda para leerse; al acercar la cámara vuelve a su tamaño real, junto a las estaciones y las bicis,
     que van a escala real como la física (fisica3d.js). El acercamiento es el de EnCicla (View.zf: 0,72 a 2,7) */
  _escalas() {
    const z = typeof View !== 'undefined' && View.zf ? View.zf : 1, lejos = Math.max(0, Math.min(1, (1 - z) / 0.28)), cerca = Math.max(0, Math.min(1, (z - 1) / 1.2));
    this.escalaJugador = 1.3 + 0.2 * lejos - 0.3 * cerca; this.escalaGente = 1.15 + 0.15 * lejos - 0.15 * cerca;
  }
  /* la altura del suelo en un punto del mapa de EnCicla (en la calle; o en el puente si va arriba) */
  /* lo que cae en un sector aún sin armar (lejos) toma la altura del jugador: así nada queda 1 400 m bajo el valle */
  y(x, zv, arriba = false) { const h = this.m3.suelo(x, zv, arriba); return Number.isFinite(h) ? h : this.jugY != null ? this.jugY : 0; }
  _err(k, e) { if (this.errores.has(k)) return; this.errores.add(k); try { (JE.errors || []).push('EnCicla 3D · ' + k + ': ' + e.message); } catch { } console.warn('EnCicla 3D · ' + k, e); }

  /* ---------- tú ---------- */
  /* el color del cuadro de tu vehículo, como en EnCicla (99o): la bici del préstamo es verde y la tuya del color que elegiste */
  _pintura(veh) { return veh === 'ebike' ? '#2fa8dc' : veh === 'escooter' ? '#1f242e' : veh === 'scooter' ? '#c9d1db' : (typeof bikeCol === 'function' ? bikeCol() : '#7ab800'); }
  _vestuario(veh) {
    const me = typeof Art !== 'undefined' && Art.me ? Art.me() : {};
    return { ...VESTUARIO_BASE, piel: me.skin || VESTUARIO_BASE.piel, colorPelo: me.hair || VESTUARIO_BASE.colorPelo, pelo: PELO[me.hairStyle | 0] || 'corto', camisa: me.shirt || '#7ab800', pantalon: me.pants || VESTUARIO_BASE.pantalon, casco: me.cap || VESTUARIO_BASE.casco, pintura: this._pintura(veh) };
  }
  /* tu cuerpo en tu vehículo: se rehace solo si cambias de vehículo o de ropa */
  _modelo(veh) {
    const vest = this._vestuario(veh), clave = veh + JSON.stringify(vest);
    if (!this.jug || this.jug.clave !== clave) {
      if (this.jug) this.escena.remove(this.jug.modelo.raiz);
      const modelo = crearPersonaje({ vestuario: vest, vehiculo: veh });
      modelo.raiz.traverse(o => { if (o.isMesh) o.castShadow = true; });
      this.escena.add(modelo.raiz); this.jug = { clave, modelo, fase: 0, lad: 0, veh };
    }
    return this.jug;
  }
  /* tú, puesto a mano (la Carrera 3D): dónde, hacia dónde, en qué y cómo vas */
  jugadorEn({ x, y, suelo = y, zs, ry, veh, rapidez = 0, dt = 1 / 60, lad = 0, visible = true, agachado = false, enSuelo = true, caida = 0 }) {
    const J = this._modelo(VEH[veh] || 'bike'); J.fase += rapidez * dt; this.jugY = suelo;
    const r = J.modelo.raiz; r.position.set(x, y, zs); r.rotation.order = 'YXZ'; r.rotation.set(agachado ? 0.16 : 0, ry, lad); r.scale.setScalar(1); r.visible = visible;
    J.modelo.posar({ rapidez, fase: J.fase, tiempo: this.t, enSuelo, frenando: agachado, empujando: rapidez > 0.3, giro: 0, dt, caida });
  }
  /* nada de la ciudad (en la Carrera 3D la calle es de la carrera) */
  vaciar() { for (const r of this.todos) { r.empezar(); r.terminar(); } for (const O of this.otros.values()) O.modelo.raiz.visible = false; }
  _jugador(R, dt) {
    const P = R.p, veh = VEH[P.veh] || 'bike', J = this._modelo(veh), [x, zv] = aValle(P.x, P.y), arriba = (P.lvl || 0) > 0 || !!R._puente3D, y0 = typeof R.alturaValle === 'function' ? R.alturaValle() : this.y(x, zv, arriba);   // la altura de la física: el puente del valle o la losa de una pieza (fisica3d.js)
    this.jugY = this.jugY == null || Math.abs(this.jugY - y0) > 6 ? y0 : this.jugY + (y0 - this.jugY) * Math.min(1, dt * 14);
    const v = Math.max(0, P.v || 0) / PX(); J.fase += v * dt;
    /* la inclinación en las curvas, como la de EnCicla (99d): física, un poco exagerada para que se lea en el celular */
    let obj = 0;
    if (veh !== 'foot' && veh !== 'camion') { const S0 = R.stats_ ? R.stats_() : { max: 60 }, veq = Math.max(0, Math.min(1.2, (P.v || 0) / Math.max(1, S0.max))) * 7; obj = Math.max(-0.6, Math.min(0.6, -Math.atan(veq * (P.w || 0) / 9.81) * 1.6)); }
    J.lad += (obj - J.lad) * Math.min(1, dt * 12);
    const r = J.modelo.raiz; r.position.set(x, this.jugY, -zv); r.rotation.order = 'YXZ'; r.rotation.set(0, giroDe(P.a), J.lad); r.scale.setScalar(this.escalaJugador);
    r.visible = !(R.big || R.mode.sub);
    J.modelo.posar({ rapidez: v, fase: J.fase, tiempo: this.t, enSuelo: true, frenando: !!(R.keyBrake || (P.v || 0) < 0.5), empujando: v > 0.3, giro: P.w || 0, dt, caida: P.stun > 0 ? Math.min(1, P.stun * 2) : 0 });
    return [x, this.jugY, -zv];
  }
  /* los otros ciclistas con cuerpo (los rivales de la carrera, el compañero del tutor y los de la red): hasta 8 */
  _otro(clave, o, dt, vest) {
    let O = this.otros.get(clave);
    if (!O) { const modelo = crearPersonaje({ vestuario: { ...VESTUARIO_BASE, ...vest }, vehiculo: 'bike' }); this.escena.add(modelo.raiz); O = { modelo, fase: 0, x: o.x, y: o.y }; this.otros.set(clave, O); }
    const [x, zv] = aValle(o.x, o.y), v = Math.min(14, Math.hypot(o.x - O.x, o.y - O.y) / PX() / Math.max(dt, 1e-3)); O.x = o.x; O.y = o.y; O.fase += v * dt; O.visto = this.t;
    const r = O.modelo.raiz; r.position.set(x, this.y(x, zv), -zv); r.rotation.set(0, giroDe(o.a || 0), 0); r.scale.setScalar(this.escalaJugador); r.visible = true;
    O.modelo.posar({ rapidez: v, fase: O.fase, tiempo: this.t, enSuelo: true, empujando: v > 0.3, dt });
  }

  /* ---------- cada cuadro ---------- */
  actualizar(R, dt) {
    this.t += dt; this._dt = dt; this.matColumna.uniforms.uT.value = this.t; this.gente.uT.value = this.t; this._escalas();
    for (const r of this.todos) r.empezar();
    let foco = null;
    try { foco = this._jugador(R, dt); } catch (e) { this._err('el jugador', e); }
    const P = R.p, [px, pzv] = aValle(P.x, P.y), cerca = (x, y, r) => Math.abs(x - P.x) < r && Math.abs(y - P.y) < r, alc = 420 * PX();
    const tramos = [
      ['el tráfico', () => this._trafico(R, cerca, alc)],
      ['la gente', () => this._gente(R, cerca, alc)],
      ['los ciclistas', () => this._ciclistas(R, cerca, alc, dt)],
      ['las estaciones', () => this._estaciones(R, cerca, alc)],
      ['los semáforos', () => this._semaforos(R, cerca, alc)],
      ['las ventas', () => this._ventas(R, cerca, alc)],
      ['las metas', () => this._metas(R, cerca)],
      ['la guía del camino', () => this._guia(R)],
      ['las hojas y los conos', () => this._cosas(R, cerca, alc)],
      ['el transporte', () => this._transporte(R, cerca, alc)]
    ];
    for (const [k, f] of tramos) try { f(); } catch (e) { this._err(k, e); }
    for (const r of this.todos) r.terminar();
    for (const [k, O] of this.otros) if (O.visto !== this.t) { O.modelo.raiz.visible = false; if (this.t - (O.visto || 0) > 20) { this.escena.remove(O.modelo.raiz); this.otros.delete(k); } }
    return foco || [px, this.y(px, pzv), -pzv];
  }
  _trafico(R, cerca, alc) {
    for (const c of R.cars || []) {
      if (!cerca(c.x, c.y, alc)) continue;
      const [x, zv] = aValle(c.x, c.y), arriba = !!c.arriba, y = this.y(x, zv, arriba), ry = giroDe(c.ang || 0);
      switch (c.kind) {
        case 'taxi': this.taxis.poner(x, y, -zv, ry, K.auto); break;
        case 'bus': this.buses.poner(x, y, -zv, ry, 1.4); break;
        case 'moto': this.motos.poner(x, y, -zv, ry, K.moto); break;
        case 'camion': this.camiones.poner(x, y, -zv, ry, K.camion); break;
        case 'bici': this.ciclistas.poner(x, y, -zv, ry, K.bike * this.escalaGente, c.col || '#56c7ff'); break;
        default: this.carros.poner(x, y, -zv, ry, K.auto, c.col || '#e9eef3');
      }
    }
  }
  _gente(R, cerca, alc) {
    let i = 0;
    for (const q of R.peds || []) {
      if (!cerca(q.x, q.y, alc * 0.7)) continue; i++;
      const [x, zv] = aValle(q.x, q.y), y = this.y(x, zv), a = q.a != null ? q.a : Math.atan2(q.dy || 0, q.dx || 1);
      /* el paso sigue a lo que de verdad avanzó (una zancada de 1,4 m), y se suaviza la rapidez */
      let w = this.pasoPed.get(q); if (!w) { w = { x, z: zv, v: 0, fase: (i * 1.7) % 6.28, s: hashTxt((q.col || '') + (q.skin || '') + i) }; this.pasoPed.set(q, w); }
      const d = Math.hypot(x - w.x, zv - w.z), dt = Math.max(1e-3, this._dt || 1 / 60); w.x = x; w.z = zv;
      if (d < 3) { w.v += (d / dt - w.v) * Math.min(1, dt * 6); w.fase += d * 4.4; } else w.v = 0;
      const anda = w.v > 0.15;
      this.gente.poner(x, y, -zv, giroDe(a), (q.kid ? 0.72 : 1) * this.escalaGente, { semilla: w.s, clip: anda ? 'caminar' : 'quieto', fase: w.fase, cantidad: anda ? Math.min(1.15, Math.max(0.3, w.v / 1.35)) : 0, camisa: q.col, piel: q.skin });
    }
    /* las palomas de las plazas y los parques: picotean en el suelo y vuelan cuando llegas */
    for (const f of R.palomas || []) {
      if (!cerca(f.x, f.y, alc * 0.5)) continue;
      for (const q of f.ps) {
        const [x, zv] = aValle(f.x + q.dx, f.y + q.dy), y0 = this.y(x, zv), vuela = f.fly > 0, aleteo = vuela ? 0.4 + Math.abs(Math.sin(this.t * 22 + q.ph)) * 2.2 : 1;
        const y = vuela ? y0 + 0.3 + f.fly * f.fly * 3.2 : y0 + Math.max(0, Math.sin(q.ph * 2)) * 0.03, ry = vuela ? giroDe(Math.atan2(q.vy || 0, q.vx || 1)) : q.ph;
        this.palomas.poner(x, y, -zv, ry, 1, null, vuela ? -0.25 : Math.max(0, Math.sin(q.ph)) * 0.5, 0, aleteo);
      }
    }
  }
  _ciclistas(R, cerca, alc, dt) {
    /* los rivales de la carrera y el compañero, con cuerpo y pedaleo; los ciclistas de la ciudad, en la malla del tráfico */
    let k = 0;
    for (const o of R.opps || []) { if (k >= 6 || !cerca(o.x, o.y, alc)) continue; this._otro('opp' + k++, o, dt, { camisa: o.shirt || '#ff6b5a', piel: o.skin || '#c98e62', casco: '#ffffff', pintura: '#7ab800' }); }
    const T = typeof Tutor !== 'undefined' ? Tutor : null;
    if (T && T.on && T.trail && T.trail.length >= 14 && R.mode === (typeof Game !== 'undefined' && Game.mode) && !R.mode.sub && R.p.veh !== 'truck') {
      const q = T.trail[T.trail.length - 14], side = q.a + Math.PI / 2, off = 7 * (typeof WK !== 'undefined' ? WK : 1);
      this._otro('tutor', { x: q.x - Math.cos(side) * off, y: q.y - Math.sin(side) * off, a: q.a }, dt, { camisa: T.role !== 'usuario' ? '#0e2d55' : (T.C && T.C[5]) || '#ffc93c', casco: '#ffffff', pintura: '#7ab800' });
    }
    const G = typeof Guia !== 'undefined' && R.mode === (typeof Game !== 'undefined' && Game.mode) && !R.mode.sub ? Guia.pos : null;   /* la guía de las estaciones, que rueda adelante */
    if (G && cerca(G.x, G.y, alc)) this._otro('guia', G, dt, { camisa: '#0e2d55', piel: '#c68a5c', casco: '#ffffff', pintura: '#7ab800' });
    for (const n of R.npcB || []) { if (!cerca(n.x, n.y, alc)) continue; const [x, zv] = aValle(n.x, n.y); this.ciclistas.poner(x, this.y(x, zv), -zv, giroDe(n.a != null ? n.a : Math.atan2(n.vy || 0, n.vx || 1)), K.bike * this.escalaGente, n.shirt || n.col || '#ff8fc7'); }
    const red = typeof Net !== 'undefined' && Net.peers ? Net.peers : null;
    if (red) for (const [id, o] of Object.entries(red)) { if (!o || o.x == null || !cerca(o.x, o.y, alc)) continue; this._otro('red' + id, o, dt, { camisa: o.shirt || '#56c7ff', casco: '#ffffff', pintura: '#7ab800' }); }
  }
  _estaciones(R, cerca, alc) {
    const M = R.map; if (!M || !M.stations) return;
    const t = performance.now() / 1000, { xa, xb, piso } = EST;
    for (const s of M.stations) {
      if (!cerca(s.x, s.y, alc)) continue;
      const ss = R.sim ? R.sim.st[s.i] : null, cap = s.cap || 10, bicis = ss ? ss.bikes : Math.round(cap * 0.55), [x, zv] = aValle(s.x, s.y);
      /* la estación va a lo largo del lado mayor de su huella en el mapa (de pie, s.v, o acostada), nivelada sobre su zócalo */
      const ry = s.v ? 0 : Math.PI / 2, base = this._base(cap), L = base.largo, y = this._alturaEstacion(s, x, zv, ry, L), z = -zv;
      base.poner(x, y, z, ry); base.techo.poner(x, y, z, ry);
      const ux = Math.sin(ry), uz = Math.cos(ry), px = Math.cos(ry), pz = -Math.sin(ry), yp = y + piso;
      /* el tótem en la punta de adelante, en la línea de los anclajes, con la pantalla hacia el paso de la gente (+x) */
      const dT = L / 2 + 0.7, tx = x + ux * dT + px * xa, tz = z + uz * dT + pz * xa, rt = ry - Math.PI / 2;
      this.totems.poner(tx, yp, tz, rt);
      const col = R.sim && R.sim.ratioCol && ss ? R.sim.ratioCol(ss) : '#7ab800', apagada = ss && (ss.broken || !ss.open);
      this.luzTotem.poner(tx, yp, tz, rt, 1, apagada && (t * 3 | 0) % 2 ? '#3a3f44' : col);
      /* las bicis de la simulación, cada una con la rueda de adelante en su anclaje */
      const paso = (L - 1.4) / cap;
      for (let k = 0; k < Math.min(bicis, cap); k++) { const d = -L / 2 + 0.7 + paso * (k + 0.5); this.bicis.poner(x + ux * d + px * xb, yp, z + uz * d + pz * xb, ry + Math.PI / 2, 1); }
    }
    for (const b of this.bases.values()) { b.terminar(); b.techo.terminar(); }
  }
  /* la altura de la losa: la más alta del suelo bajo la estación (sus puntas y sus lados), hasta 1 m sobre el centro; el zócalo llena lo
     que cae. Se calcula una vez, cuando su sector está armado */
  _alturaEstacion(s, x, zv, ry, L) {
    const c = this.yEst.get(s); if (c != null) return c;
    const yc = this.m3.suelo(x, zv); if (!Number.isFinite(yc)) return this.y(x, zv);
    const ux = Math.sin(ry), uzv = -Math.cos(ry), px = Math.cos(ry), pzv = Math.sin(ry), D = L / 2 + 1.2;
    let alta = yc;
    for (const [a, b] of [[D, 0], [-D, 0], [0, EST.x0], [0, EST.x1], [D, EST.x1], [-D, EST.x1]]) { const h = this.m3.suelo(x + ux * a + px * b, zv + uzv * a + pzv * b); if (!Number.isFinite(h)) return yc; alta = Math.max(alta, h); }
    const y = Math.min(alta, yc + 1.0); this.yEst.set(s, y); return y;
  }
  _base(cap) {
    let b = this.bases.get(cap);
    if (!b) {
      const e = estacionBase(cap); b = new Rebano(this.escena, e.malla.geometria(), this.mat, 60, { nombre: 'estacion' + cap }); b.largo = e.largo;
      b.techo = new Rebano(this.escena, techoEstacion(cap).geometria(), this.matVidrio, 60, { sombra: false, nombre: 'estacion-techo' + cap }); b.techo.m.renderOrder = 3;
      this.bases.set(cap, b); this.todos.push(b, b.techo); b.empezar(); b.techo.empezar();
    }
    return b;
  }
  _semaforos(R, cerca, alc) {
    const M = R.map; if (!M || !M.lights || !M.lightState) return;
    const cb = typeof CB === 'function' && CB(), COL = cb ? { g: '#35b8ff', a: '#ffc93c', r: '#ff3fa4' } : { g: '#12d39b', a: '#ffb000', r: '#ff3b30' }, APAG = '#2a2f35';
    const tt = R.mode.t != null ? R.mode.t : this.t, k3 = 1.35, Y = [3.55, 3.25, 2.95], FASE = { r: 0, a: 1, g: 2 };
    for (const L of M.lights) {
      if (!cerca(L.x, L.y, alc * 0.6)) continue;
      const s = M.lightState(L, tt);
      /* las cuatro esquinas, como en EnCicla: noroeste y sureste con la fase del eje 0; noreste y suroeste con la del eje 1 */
      const esquinas = [[L.x0 - 3, L.y0 - 3, s[0], 0], [L.x1 + 1, L.y1 + 1, s[0], Math.PI], [L.x1 + 1, L.y0 - 3, s[1], -Math.PI / 2], [L.x0 - 3, L.y1 + 1, s[1], Math.PI / 2]];
      for (const [ex, ey, f, ry] of esquinas) {
        const [x, zv] = aValle(ex, ey), y = this.y(x, zv); this.postes.poner(x, y, -zv, ry, k3);
        const fx = Math.sin(ry), fz = Math.cos(ry), on = FASE[f];
        for (let i = 0; i < 3; i++) this.lamparas.poner(x + fx * 0.2 * k3, y + Y[i] * k3, -zv + fz * 0.2 * k3, ry, k3, i === on ? COL[f] : APAG);
        this.halos.poner(x, y + 4.1 * k3, -zv, 0, 1, COL[f]);
      }
    }
  }
  /* cada venta en su andén, abierta hacia la cámara (al sur), con quien atiende detrás del mostrador */
  _ventas(R, cerca, alc) {
    if (typeof Tiendas === 'undefined' || !R.mode || !R.mode.free) return;
    for (const t of Tiendas.lista()) {
      if (!cerca(t.x, t.y, alc)) continue; const [x, zv] = aValle(t.x, t.y), y = this.y(x, zv);
      this.ventas[t.c].poner(x, y, -zv, 0, 1.25); this.gente.poner(x, y, -zv - 0.35, Math.PI, 1.1, { semilla: hashTxt(t.id), clip: 'quieto', fase: 0, cantidad: 0, camisa: ['#ffb02e', '#4c9a3f', '#e8582c'][t.c] });
    }
  }
  _metas(R, cerca) {
    const lista = (R.markers || []).slice(); if (R.way && !lista.includes(R.way)) lista.push(R.way);
    if (R.target && !lista.includes(R.target)) lista.push(R.target);
    for (const m of lista) {
      if (!m || m.x == null || !cerca(m.x, m.y, 900 * PX())) continue;
      const [x, zv] = aValle(m.x, m.y), y = this.y(x, zv), r = Math.max(1.6, Math.min(9, ((m.r || 14) * 0.62) / PX())), col = m.col || '#ffc93c';
      this.columnas.poner(x, y, -zv, 0, r, col, 0, 0, m === R.target || m === R.way ? 26 : 14);
      if (m === R.target || m === R.way) { const b = Math.abs(Math.sin(this.t * 2.6)) * 1.2; this.flechas.poner(x, y + 5.5 + b, -zv, this.t * 1.6, 1.2, col); }
    }
  }
  /* la guía del camino: chevrones verdes que flotan a 1,5 m sobre la ruta del GPS (cada 20 m, hasta unos 280 m), con una ola de luz
     que corre hacia adelante. Como en Juega EnCicla, pero en el aire: nada se pinta en el suelo */
  _guia(R) {
    const G = R.gps, T = R.way || R.target; if (!T || !G || G.length < 2 || R.big || (R.libre && R.libre.on)) return;
    const P = R.p, k = PX(); let n = 0;
    for (let i = 0; i + 1 < G.length && n < 14; i++) {
      const q = G[i], s = G[i + 1]; if (Math.hypot(q.x - P.x, q.y - P.y) < 9 * k) continue;
      const [x, zv] = aValle(q.x, q.y), y = this.y(x, zv), ola = 0.5 + 0.5 * Math.sin(this.t * 5 - n * 0.8);
      this.guia.poner(x, y + 2.2 + ola * 0.3, -zv, giroDe(Math.atan2(s.y - q.y, s.x - q.x)), 2.6 + ola * 0.4, n < 2 ? '#c4ec7c' : '#9bd341'); n++;
    }
  }
  _cosas(R, cerca, alc) {
    const t = this.t;
    for (const l of R.leaves || []) { if (l.got || !cerca(l.x, l.y, alc)) continue; const [x, zv] = aValle(l.x, l.y); this.hojas.poner(x, this.y(x, zv) + 1.0 + Math.sin(t * 3 + l.x) * 0.25, -zv, t * 1.5 + l.x, 1.3, null, 0.35, 0); }
    const M = R.map, WKk = typeof WK !== 'undefined' ? WK : 1;
    if (R.mode && R.mode.mods && R.mode.mods.ciclovia && M && M.lanesNear) for (const ln of M.lanesNear(R.cam.x, R.cam.y)) {
      if (!ln.cv || ln.dir < 0) continue;
      for (let s = 0; s < ln.len; s += 40 * WKk) { const q = M.at(ln, s); if (!cerca(q.x, q.y, alc * 0.7)) continue; const [x, zv] = aValle(q.x, q.y); this.conos.poner(x, this.y(x, zv), -zv, 0); }
    }
  }
  /* los rieles del valle de Run City (el viaducto de las líneas A y B y el tranvía), en una rejilla de 64 m: los trenes de EnCicla
     se ponen sobre ellos (el juego decide dónde va cada tren; el valle, por dónde pasa exactamente su vía) */
  _rejillaRieles() {
    const m = this.m3.mundo, Rr = m && m.rieles; if (this._rejDe === Rr) return this._rej;
    this._rejDe = Rr; this._rej = null; if (!Rr) return null; const rej = this._rej = new Map();
    for (const L of Rr) for (let i = 1; i < L.pts.length; i++) {
      const a = L.pts[i - 1], b = L.pts[i], seg = { a, b, el: !!L.elevada };
      for (let gx = Math.floor(Math.min(a[0], b[0]) / 64); gx <= Math.floor(Math.max(a[0], b[0]) / 64); gx++)
        for (let gz = Math.floor(Math.min(a[1], b[1]) / 64); gz <= Math.floor(Math.max(a[1], b[1]) / 64); gz++) { const k = gx * 4096 + gz; let l = rej.get(k); if (!l) rej.set(k, l = []); l.push(seg); }
    }
    return rej;
  }
  /* el punto del riel más cercano (a menos de 30 m): dónde y hacia dónde va la vía (en coordenadas del valle) */
  _alRiel(x, zv, elevada) {
    const rej = this._rejillaRieles(); if (!rej) return null;
    const gx = Math.floor(x / 64), gz = Math.floor(zv / 64); let mejor = null, dm = 900;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const s of rej.get((gx + i) * 4096 + gz + j) || []) {
      if (s.el !== elevada) continue;
      const a = s.a, dx = s.b[0] - a[0], dz = s.b[1] - a[1], l2 = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (zv - a[1]) * dz) / l2));
      const px = a[0] + dx * t, pz = a[1] + dz * t, d = (px - x) ** 2 + (pz - zv) ** 2;
      if (d < dm) { dm = d; const l = Math.sqrt(l2); mejor = { x: px, z: pz, hx: dx / l, hz: dz / l }; }
    }
    return mejor;
  }
  /* un coche de tren en la vía: sobre el riel del valle si lo hay (en su carril: el de la derecha según el sentido), si no donde
     lo pone el juego */
  _coche(reb, q, dirSigno, elevada, color) {
    const [x, zv] = aValle(q.x, q.y), hx0 = Math.cos(q.a), hz0 = -Math.sin(q.a), r = this._alRiel(x, zv, elevada);
    let px = x, pz = zv, hx = hx0, hz = hz0;
    if (r) { const s = r.hx * hx0 + r.hz * hz0 < 0 ? -1 : 1; hx = r.hx * s; hz = r.hz * s; const lado = elevada ? 1.9 : 0; px = r.x + hz * lado * dirSigno; pz = r.z - hx * lado * dirSigno; }
    const m = this.m3.mundo, y = elevada ? m.altura(px, pz) + 8.25 : this.y(px, pz) + 0.2;
    reb.poner(px, y, -pz, giroDe(Math.atan2(-hz, hx)), 1, color);
  }
  _transporte(R, cerca, alc) {
    const M = R.map; if (!M) return; const lejos = alc * 2.2, m = PX();
    /* el metro: tres vagones por tren (los trenes de EnCicla, R.trains), arriba en el viaducto del valle */
    if (R.trains && (!R.metroOn || R.metroOn())) {
      const cl = this.SIS.metro.carL * m;
      for (const tr of R.trains) { if (!tr.L) continue; const col = tr.L.col || '#1C5C9C';
        for (let j = -1; j <= 1; j++) { const s = tr.s + j * (cl + m); if (s < 0 || s > tr.L.len) continue; const q = M.at(tr.L, s); if (!cerca(q.x, q.y, lejos)) continue;
          const el = tr.L.zAt ? tr.L.zAt(s) > 0.015 : true; this._coche(this.vagones, { x: q.x, y: q.y, a: q.a + ((tr.dir || 1) < 0 ? Math.PI : 0) }, 1, el, col); } }
    }
    /* el tranvía de Ayacucho: dos coches con su franja verde, a ras de la calle, sobre sus rieles */
    const T = M.tram, trm = R.trm;
    if (T && trm) { const cl = this.SIS.tram.carL * m;
      for (let i = 0; i < 2; i++) { const s = Math.max(0, Math.min(T.len, trm.s + (i ? -1 : 1) * (trm.dir || 1) * (cl + m) / 2)), q = M.at(T, s); if (!cerca(q.x, q.y, lejos)) continue;
        this._coche(this.tranvia, { x: q.x, y: q.y, a: q.a + ((trm.dir || 1) < 0 ? Math.PI : 0) }, 1, false, null); } }
    /* el Metroplús */
    for (const v of R.brts || []) { if (!v.L) continue; const q = M.at(v.L, v.s, (v.dir || 1) * 2.2 * m); if (!cerca(q.x, q.y, lejos)) continue; const [x, zv] = aValle(q.x, q.y); this.brt.poner(x, this.y(x, zv), -zv, giroDe(q.a + ((v.dir || 1) < 0 ? Math.PI : 0)), 1.25); }
    /* las cabinas del cable, por los cables del valle (sus torres y sus cotas): una cada 60 m, a 5 m/s, cada sentido por su cable */
    const C = this.m3.mundo && this.m3.mundo.cables, t = (R.mode && R.mode.t) || this.t, sep = this.SIS.cable.sep || 60, [px, pzv] = aValle(R.p.x, R.p.y), rad = 520;
    if (C) for (const L of C) {
      const A = L.apoyos; if (!A || A.length < 2) continue;
      if (!L._largo) { let acc = 0; L._acum = A.map((p, i) => (acc += i ? Math.hypot(p.x - A[i - 1].x, p.z - A[i - 1].z) : 0)); L._largo = acc; }
      let lejosTodo = true; for (const p of A) if (Math.abs(p.x - px) < rad && Math.abs(p.z - pzv) < rad) { lejosTodo = false; break; } if (lejosTodo) continue;
      const total = L._largo, n = Math.max(1, Math.floor(total / sep)), col = L.color || '#e2231a';
      for (let k = 0; k < n; k++) for (const sd of [1, -1]) {
        const d = sd > 0 ? (k * sep + t * 5) % total : total - (k * sep + t * 5) % total;
        let i = 1; while (i < A.length - 1 && L._acum[i] < d) i++;
        const a = A[i - 1], b = A[i], seg = (L._acum[i] - L._acum[i - 1]) || 1, u = Math.max(0, Math.min(1, (d - L._acum[i - 1]) / seg)), ux = (b.x - a.x) / seg, uz = (b.z - a.z) / seg;
        const x = a.x + (b.x - a.x) * u + uz * 2.4 * sd, z = a.z + (b.z - a.z) * u - ux * 2.4 * sd; if (Math.abs(x - px) > rad || Math.abs(z - pzv) > rad) continue;
        const y = a.cable + (b.cable - a.cable) * u, ry = giroDe(Math.atan2(-uz * sd, ux * sd));
        this.cabinas.poner(x, y, -z, ry); this.franjas.poner(x, y, -z, ry, 1, col);
      }
    }
  }
}
