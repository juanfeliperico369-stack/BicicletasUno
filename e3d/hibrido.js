/* =====================================================================
   EL VALLE HÍBRIDO · dibujo, vector y pixel dentro del mismo mundo 3D
   Cada técnica tiene un oficio y no se cruza con el de otra (docs/BIBLIA-VISUAL.md):
   - 3D: lo que pesa y se toca. La ciudad, tú, los vecinos y lo que dejan tus decisiones.
   - Dibujo: las fuerzas. Polvo, chispas, salpicaduras, viento, el timbre. Sale de JE.efx (98p-efectos.js), a cuatro dibujos por efecto,
     en un atlas que se pinta una vez. Van recortados, no transparentes: escriben profundidad, un edificio los tapa y la tinta los bordea.
   - Vector: la información. Las señales de JE.signos (99zz9f-signos.js) extruidas al abrir, con volumen, siempre de frente a la cámara.
   - Pixel: las máquinas y los tesoros. El tablero de cada estación con las bicis que hay, las hojas, los recuerdos del metro y las
     guacamayas; su movimiento va a saltos, 16 poses por vuelta.
   - Texto: los nombres y las decisiones, en la interfaz, para que se lean siempre (99zz9g-charlas.js).
   Nada de esto decide nada: lee el estado del juego y lo muestra. Los choques y las reglas siguen donde estaban.
   ===================================================================== */
import * as THREE from '../motor/comun/three.js';
import { Malla, materialPlano, unir } from '../motor/comun/modelos/malla.js';
import { MUNDO_CURVO } from '../motor/juego/src/motor.js';
import { LUZ } from '../motor/juego/src/luz.js';
import { aValle } from './actores.js';

const PX = () => (typeof PXM !== 'undefined' ? PXM : 1.6), PASOS = 16, aPasos = a => Math.round(a / (Math.PI * 2) * PASOS) * Math.PI * 2 / PASOS;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _v = new THREE.Vector3(), _c = new THREE.Color();
const CURVA = `vec2 d = w.xz - cameraPosition.xz; w.y -= ${MUNDO_CURVO.toFixed(6)} * dot(d, d);`;

/* una malla instanciada que se llena cada cuadro, con el giro como cuaternión */
class Grupo {
  constructor(escena, geo, mat, cap, nombre, sombra = true) {
    const m = this.m = new THREE.InstancedMesh(geo, mat, cap); m.name = 'hib-' + nombre; m.count = 0; m.visible = false; m.frustumCulled = false; m.castShadow = sombra; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.cap = cap; this.n = 0; escena.add(m);
  }
  q(x, y, z, q, k = 1) { if (this.n >= this.cap) return; this.m.setMatrixAt(this.n++, _m.compose(_p.set(x, y, z), q, _s.set(k, k, k))); }
  e(x, y, z, ry = 0, k = 1, rx = 0, rz = 0) { this.q(x, y, z, _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), k); }
  fin() { const m = this.m; m.count = this.n; m.visible = this.n > 0; if (this.n) m.instanceMatrix.needsUpdate = true; this.n = 0; }
}

/* ---------- vector: de trazo a volumen ---------- */
function formas(d) {
  const T = d.match(/[MLHVCQZ]|-?\d*\.?\d+/g) || [], L = []; let s = null, c = '', x = 0, y = 0, i = 0; const n = () => +T[i++];
  while (i < T.length) {
    if (/[A-Z]/.test(T[i])) c = T[i++]; if (c === 'Z') continue;
    if (c === 'M') { x = n(); y = n(); s = new THREE.Shape(); L.push(s); s.moveTo(x, -y); c = 'L'; }
    else if (c === 'L') { x = n(); y = n(); s.lineTo(x, -y); } else if (c === 'H') { x = n(); s.lineTo(x, -y); } else if (c === 'V') { y = n(); s.lineTo(x, -y); }
    else if (c === 'Q') { const a = n(), b = n(); x = n(); y = n(); s.quadraticCurveTo(a, -b, x, -y); }
    else if (c === 'C') { const a = n(), b = n(), e = n(), f = n(); x = n(); y = n(); s.bezierCurveTo(a, -b, e, -f, x, -y); }
  }
  return L;
}
/* las piezas [color, trazo, alto] en una sola geometría de `ancho` unidades → `m` metros, centrada; alturas en unidades del dibujo */
export function extruir(piezas, ancho, alto, m, emision = 0.5, grosor = 1) {
  const gs = []; for (const [col, d, h] of piezas) for (const s of formas(d)) {
    const g = new THREE.ExtrudeGeometry(s, { depth: h * grosor, bevelEnabled: false, curveSegments: 6 }), g1 = g.index ? g.toNonIndexed() : g, n = g1.attributes.position.count, C = new Float32Array(n * 3), E = new Float32Array(n).fill(emision); _c.set(col);
    for (let i = 0; i < n; i++) { const canto = g1.attributes.normal.getZ(i) < 0.5 ? 0.72 : 1; C[i * 3] = _c.r * canto; C[i * 3 + 1] = _c.g * canto; C[i * 3 + 2] = _c.b * canto; }
    g1.setAttribute('color', new THREE.BufferAttribute(C, 3)); g1.setAttribute('emisivo', new THREE.BufferAttribute(E, 1)); gs.push(g1);
  }
  const g = unir(gs); g.translate(-ancho / 2, alto / 2, 0); g.scale(m / ancho, m / ancho, m / ancho); return g;
}

/* ---------- pixel: de sprite a volumen (solo las caras que se ven) ---------- */
export function pixelar(filas, tinta, lado, emision = 0.6, fondo = 0.12) {
  const m = new Malla(), H = filas.length, W = Math.max(...filas.map(f => f.length)), en = (i, j) => { const c = filas[j] && filas[j][i]; return c && c !== '.' ? tinta[c] : null; }, z = fondo / 2;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const c = en(i, j); if (!c) continue; const x0 = (i - W / 2) * lado, x1 = x0 + lado, y1 = (H / 2 - j) * lado, y0 = y1 - lado;
    m.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], c, emision); m.quad([x1, y0, -z], [x0, y0, -z], [x0, y1, -z], [x1, y1, -z], c, emision);
    if (!en(i - 1, j)) m.quad([x0, y0, -z], [x0, y0, z], [x0, y1, z], [x0, y1, -z], c, emision * 0.6); if (!en(i + 1, j)) m.quad([x1, y0, z], [x1, y0, -z], [x1, y1, -z], [x1, y1, z], c, emision * 0.6);
    if (!en(i, j - 1)) m.quad([x0, y1, z], [x1, y1, z], [x1, y1, -z], [x0, y1, -z], c, emision * 0.6); if (!en(i, j + 1)) m.quad([x0, y0, -z], [x1, y0, -z], [x1, y0, z], [x0, y0, z], c, emision * 0.6);
  }
  return m;
}
const TINTA = { o: '#0a2342', v: '#5fae2e', c: '#a6e04a', b: '#fff6df', a: '#ffc93c', r: '#e23b2e', z: '#2d7fd6', n: '#e8882a', m: '#8a5a2b', g: '#9aa7b8' };
const PIXEL = {
  hoja: ['......oo.', '....oocvo', '..oocccvo', '.occcovvo', '.occovvo.', 'occovvvo.', 'ocovvvo..', '.oovoo...', 'oo.oo....'],
  tiquete: ['ooooooooooo', 'obbbbbbbbbo', 'obrrrrrrrbo', '.obbbbbbbo.', 'obozozozbbo', 'obbbbbbbbbo', 'ooooooooooo'],
  farol: ['....o....', '..ooooo..', '.oaaaaao.', '.oabbbao.', '.oabbbao.', '.oaaaaao.', '..ooooo..', '...ogo...', '...ogo...'],
  sello: ['..ooooo..', '.ozzzzzo.', 'ozzbbbzzo', 'ozbzbzbzo', 'ozbzbzbzo', 'ozzbbbzzo', '.ozzzzzo.', '..ooooo..'],
  gorra: ['..ooooo...', '.ozzzzzo..', 'ozzaazzzo.', 'ozzzzzzzoo', 'ooooooooao', '.....oaaao', '......ooo.'],
  /* la guacamaya desde arriba, con el pico hacia −y del dibujo: alas abiertas y a medio cerrar */
  guaca1: ['......bb......', '......rr......', '.....rrrr.....', 'zzaarrrrrraazz', '.zzaarrrraazz.', '..zz.rrrr.zz..', '.....rrrr.....', '......rr......', '......rz......', '......zr......', '......r.......'],
  guaca2: ['......bb......', '......rr......', '.....rrrr.....', '....arrrra....', '...zarrrraz...', '...zarrrraz...', '....zrrrrz....', '......rr......', '......rz......', '......zr......', '......r.......']
};

/* ---------- pixel: el tablero de las estaciones ----------
   17 × 9 luces. De cerca se ven redondas; de lejos, cuando cada luz mide menos de 2,5 puntos, se funden con las vecinas para que no
   titilen. Letra propia de 5 × 7. */
const LETRA = ['01110 10001 10011 10101 11001 10001 01110', '00100 01100 00100 00100 00100 00100 01110', '01110 10001 00001 00110 01000 10000 11111', '11110 00001 00001 01110 00001 00001 11110', '00010 00110 01010 10010 11111 00010 00010', '11111 10000 11110 00001 00001 10001 01110', '00110 01000 10000 11110 10001 10001 01110', '11111 00001 00010 00100 01000 01000 01000', '01110 10001 10001 01110 10001 10001 01110', '01110 10001 10001 01111 00001 00010 01100'];
function materialTablero() {
  const d = new Uint8Array(50 * 7 * 4); LETRA.forEach((l, n) => l.split(' ').forEach((f, y) => [...f].forEach((b, x) => { const o = ((6 - y) * 50 + n * 5 + x) * 4; d[o] = b === '1' ? 255 : 0; d[o + 3] = 255; })));
  const t = new THREE.DataTexture(d, 50, 7, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true;
  return new THREE.ShaderMaterial({
    uniforms: { tL: { value: t }, uAire: { value: LUZ.aire } }, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 dato; varying vec2 vU; varying vec4 vD; void main(){ vU = uv; vD = dato; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); ${CURVA} gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D tL; uniform vec4 uAire; varying vec2 vU; varying vec4 vD;
float luz(vec2 c){ vec2 q = c - vec2(3.0, 1.0); if (q.y < 0.0 || q.y > 6.5) return 0.0; float n; if (q.x >= 0.0 && q.x < 5.0) n = floor(vD.x / 10.0); else { q.x -= 6.0; if (q.x < 0.0 || q.x >= 5.0) return 0.0; n = mod(vD.x, 10.0); } if (vD.x < 10.0 && c.x < 9.0) return 0.0; return texture2D(tL, vec2((n * 5.0 + q.x + 0.5) / 50.0, (q.y + 0.5) / 7.0)).r; }
void main(){ vec2 g = vU * vec2(17.0, 9.0), c = floor(g), f = fract(g) - 0.5; float px = max(fwidth(g.x), fwidth(g.y)), lejos = smoothstep(0.25, 0.6, px), on = luz(c);
  float punto = mix(1.0 - smoothstep(0.34, 0.5, length(f)), 0.72, lejos); vec3 col = mix(vec3(0.015, 0.03, 0.06), vD.yzw * (1.1 + 0.9 * uAire.w), on * punto) + vD.yzw * 0.05 * punto; gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` });
}

/* ---------- dibujo: el atlas de las fuerzas ---------- */
const TIPOS = ['polvo', 'chispa', 'gota', 'viento', 'onda', 'gracias', 'pedazo', 'hoja', 'aro'], CEL = 64, FASES = 4;
function atlas() {
  const cv = document.createElement('canvas'); cv.width = CEL * TIPOS.length; cv.height = CEL * FASES; const c = cv.getContext('2d', { willReadFrequently: true }), T = Math.PI * 2; c.lineJoin = c.lineCap = 'round';
  /* blanco: lo tiñe el color del efecto. Gris: su sombra. Azul noche: la línea de tinta */
  const O = '#0a2342', S = '#c4c9d2', trazo = (f, w = 5, col = '#fff') => { c.beginPath(); f(); c.strokeStyle = O; c.lineWidth = w + 2.5; c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }, llena = (f, col = '#fff', w = 2.5) => { c.beginPath(); f(); c.strokeStyle = O; c.lineWidth = w; c.stroke(); c.fillStyle = col; c.fill(); };
  TIPOS.forEach((t, i) => { for (let j = 0; j < FASES; j++) {
    c.save(); c.beginPath(); c.rect(i * CEL, j * CEL, CEL, CEL); c.clip(); c.translate(i * CEL + 32, j * CEL + 32); const f = j / (FASES - 1);
    if (t === 'polvo') { const B = [[-9, 3, 11], [6, 6, 12], [1, -8, 10]], k = 1 + f * 0.35, r = 1 - f * 0.62; c.beginPath(); for (const [x, y, q] of B) { c.moveTo(x * k + q * r, y * k); c.arc(x * k, y * k, q * r, 0, T); } c.strokeStyle = O; c.lineWidth = 2.5; c.stroke(); c.fillStyle = S; c.fill(); c.fillStyle = '#fff'; for (const [x, y, q] of B) { c.beginPath(); c.arc(x * k - 2, y * k - 3, q * r * 0.76, 0, T); c.fill(); } }
    else if (t === 'chispa') { const n = 4 + (j % 2), R = 27 - f * 13; llena(() => { for (let a = 0; a < n * 2; a++) { const r = a % 2 ? R * 0.27 : R, q = a * Math.PI / n + j * 0.3; c[a ? 'lineTo' : 'moveTo'](Math.cos(q) * r, Math.sin(q) * r); } c.closePath(); }); }
    else if (t === 'gota') llena(() => { const r = 11 - f * 5; c.arc(0, 6, r, -0.3, Math.PI + 0.3); c.quadraticCurveTo(-r * 0.4, -r, 0, -r * 2); c.quadraticCurveTo(r * 0.4, -r, r * 0.95, 3); c.closePath(); });
    else if (t === 'viento') { const a = -26 + f * 24, b = 6 + f * 20; trazo(() => { c.moveTo(a, 0); c.quadraticCurveTo((a + b) / 2, -5, b, 0); if (j === 1 || j === 2) c.arc(b - 1, -6, 6, Math.PI / 2, -Math.PI * 0.7, true); }, 4.5 - f * 1.5); }
    else if (t === 'onda') for (const s of [0, Math.PI]) for (let k = 0; k <= Math.min(1, j); k++) trazo(() => { const r = 12 + f * 14 - k * 8; c.arc(0, 0, r, s - 0.62 + f * 0.2, s + 0.62 - f * 0.2); }, 4.5 - f * 2);
    else if (t === 'gracias') { const k = [0.7, 1.05, 0.95, 0.6][j]; llena(() => { c.moveTo(0, 19 * k); c.bezierCurveTo(-30 * k, -2 * k, -15 * k, -24 * k, 0, -9 * k); c.bezierCurveTo(15 * k, -24 * k, 30 * k, -2 * k, 0, 19 * k); }); }
    else if (t === 'pedazo') llena(() => { const k = 1 - f * 0.4; c.moveTo(-15 * k, -8 * k); c.lineTo(10 * k, -13 * k); c.lineTo(16 * k, 6 * k); c.lineTo(-6 * k, 13 * k); c.closePath(); });
    else if (t === 'hoja') { const k = [1, 0.55, 1, 0.3][j]; llena(() => { c.moveTo(-21, 0); c.quadraticCurveTo(0, -19 * k, 21, 0); c.quadraticCurveTo(0, 19 * k, -21, 0); }); c.beginPath(); c.moveTo(-15, 0); c.lineTo(13, 0); c.strokeStyle = S; c.lineWidth = 2; c.stroke(); }
    else { const n = 9 - j, r = 11 + f * 16; for (let a = 0; a < n; a++) { const q = a * T / n + j; trazo(() => { c.moveTo(Math.cos(q) * r * 0.72, Math.sin(q) * r * 0.72); c.lineTo(Math.cos(q) * r, Math.sin(q) * r); }, 5 - f * 2.5); } }
    c.restore();
  } });
  const x = new THREE.CanvasTexture(cv); x.colorSpace = THREE.SRGBColorSpace; x.generateMipmaps = true; x.minFilter = THREE.LinearMipmapLinearFilter; x.magFilter = THREE.LinearFilter; return x;
}
const VIDA = { polvo: 1.05, chispa: 0.9, gota: 0.7, viento: 0.8, onda: 0.75, gracias: 0.5, pedazo: 0.9, hoja: 0.8, aro: 0.8 };   // cuánto se agranda cada dibujo respecto al radio del efecto
class Fuerzas {
  constructor(escena, cap) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const A = (n, k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(cap * k), k); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; }; this.a = A('aP', 4); this.b = A('aC', 4); this.d = A('aD', 2); this.cap = cap; this.n = 0; this.g = g;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { tA: { value: atlas() }, uAire: { value: LUZ.aire }, uSolC: { value: LUZ.solC } }, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 aP; attribute vec4 aC; attribute vec2 aD; varying vec2 vU; varying vec3 vC; void main(){ float s = sin(aC.w), c = cos(aC.w); vec2 q = mat2(c, s, -s, c) * position.xy * aP.w; vec4 w = vec4(aP.xyz, 1.0); ${CURVA} vec4 m = viewMatrix * w; m.xy += q; m.z += 0.3; gl_Position = projectionMatrix * m; vU = (aD + position.xy * 0.5 + 0.5) / vec2(${TIPOS.length}.0, ${FASES}.0); vC = aC.rgb; }`,
      fragmentShader: `uniform sampler2D tA; uniform vec4 uAire; uniform vec3 uSolC; varying vec2 vU; varying vec3 vC; void main(){ vec4 t = texture2D(tA, vU); if (t.a < 0.5) discard; vec3 k = mix(mix(vec3(1.0), uSolC, 0.35), vec3(0.42, 0.5, 0.72), uAire.w * 0.85); float tinta = smoothstep(0.35, 0.1, t.r); gl_FragColor = vec4(mix(t.rgb * vC, t.rgb, tinta) * k, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` });
    this.m = new THREE.Mesh(g, this.mat); this.m.name = 'hib-fuerzas'; this.m.frustumCulled = false; this.m.visible = false; escena.add(this.m); this.col = new Map();
  }
  poner(tipo, fase, x, y, z, r, col, giro) {
    if (this.n >= this.cap) return; const i = this.n++; let c = this.col.get(col); if (!c) { c = new THREE.Color(col); if (this.col.size > 200) this.col.clear(); this.col.set(col, c); }
    this.a.setXYZW(i, x, y, z, r); this.b.setXYZW(i, c.r, c.g, c.b, giro); this.d.setXY(i, TIPOS.indexOf(tipo), FASES - 1 - fase);
  }
  fin() { this.g.instanceCount = this.n; this.m.visible = this.n > 0; if (this.n) for (const a of [this.a, this.b, this.d]) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * a.itemSize); a.needsUpdate = true; } this.n = 0; }
}

/* ---------- 3D: lo que dejan las decisiones con los vecinos ---------- */
const HUELLA = {
  jardin() { const m = new Malla(), F = ['#ffc93c', '#ff5b8a', '#ffffff', '#8a5cf0']; m.caja(0, 0.22, 0, 3.4, 0.44, 1.7, '#b8643c'); m.caja(0, 0.45, 0, 3.1, 0.06, 1.4, '#5b3a22'); for (let i = 0; i < 15; i++) { const x = -1.35 + (i % 5) * 0.68 + (i * 37 % 10) * 0.02, z = -0.45 + Math.floor(i / 5) * 0.45, h = 0.3 + (i * 53 % 10) * 0.035; m.caja(x, 0.46 + h / 2, z, 0.05, h, 0.05, '#2f6e3c'); m.ico(x, 0.5 + h, z, 0.17, F[i % 4], 0.35, 0.7); m.ico(x + 0.12, 0.56, z, 0.16, '#4c9a3f', 0, 0.6); } m.cilindro(1.35, 0.46, -0.4, 0.09, 1.9, 6, '#6b4a2c'); m.ico(1.35, 2.7, -0.4, 0.85, '#ffc93c', 0.2, 0.75); return m; },
  banca() { const m = new Malla(); for (const z of [-0.2, 0, 0.2]) m.caja(0, 0.5, z, 2.3, 0.07, 0.16, '#b5761f'); for (const y of [0.75, 0.97]) m.caja(0, y, 0.34, 2.3, 0.16, 0.06, '#b5761f'); for (const x of [-0.95, 0.95]) { m.caja(x, 0.25, 0, 0.1, 0.5, 0.6, '#0a2342'); m.caja(x, 0.75, 0.38, 0.1, 0.6, 0.06, '#0a2342'); } m.cilindro(1.6, 0, 0.3, 0.05, 2.9, 6, '#0a2342'); m.cilindro(1.6, 2.5, 0.3, 1.5, 0.6, 8, '#e8582c', 0.1, 0.05); return m; },
  bebedero() { const m = new Malla(); m.cilindro(0, 0, 0, 0.42, 0.16, 10, '#59606c'); m.cilindro(0, 0.16, 0, 0.2, 0.85, 8, '#2d7fd6'); m.cilindro(0, 1.0, 0, 0.3, 0.16, 10, '#eef1f3', 0, 0.5); m.cilindro(0, 1.12, 0, 0.4, 0.05, 10, '#8fdcff', 0.6); m.cilindro(0, 1.12, 0, 0.04, 0.5, 6, '#dff6ff', 0.7); m.caja(0.75, 0.95, 0, 0.12, 1.9, 0.12, '#59606c'); m.ico(0.75, 2.15, 0, 0.32, '#56c7ff', 0.5, 1.25); return m; },
  taller() { const m = new Malla(); m.caja(0, 0.06, 0, 1.2, 0.12, 0.9, '#59606c'); m.caja(0, 1.0, 0, 0.3, 1.9, 0.22, '#e8582c'); m.caja(0, 1.98, 0, 0.36, 0.1, 0.28, '#0a2342'); m.caja(0, 1.55, 0.35, 0.9, 0.08, 0.08, '#c9cdd1'); m.caja(-0.42, 1.55, 0.35, 0.1, 0.24, 0.16, '#0a2342'); for (const [x, c] of [[-0.1, '#ffc93c'], [0, '#9bd341'], [0.1, '#56c7ff']]) m.caja(x, 1.05, 0.14, 0.05, 0.4, 0.05, c, 0.3); m.cilindro(0.75, 0.12, 0, 0.09, 0.9, 8, '#ffc93c'); m.caja(0.75, 1.05, 0, 0.42, 0.05, 0.05, '#0a2342'); return m; },
  farol() { const m = new Malla(); m.caja(0, 0.2, 0, 0.42, 0.4, 0.42, '#0a2342'); m.cilindro(0, 0.4, 0, 0.09, 3.9, 6, '#0a2342'); m.caja(-0.68, 4.25, 0, 1.4, 0.1, 0.1, '#0a2342'); m.caja(-1.35, 4.12, 0, 0.62, 0.18, 0.38, '#0a2342'); m.caja(-1.35, 4.0, 0, 0.52, 0.06, 0.3, '#ffe9a8', 1); return m; },
  libros() { const m = new Malla(), C = ['#e8582c', '#ffc93c', '#2d7fd6', '#9bd341', '#d6409f', '#fff6df']; m.caja(0, 0.45, 0, 0.16, 0.9, 0.16, '#6b4a2c'); m.caja(0, 1.45, -0.24, 1.3, 1.15, 0.05, '#8a5a2b'); for (const x of [-0.65, 0.65]) m.caja(x, 1.45, 0, 0.06, 1.15, 0.5, '#d6409f'); for (const y of [0.9, 1.45, 2.0]) m.caja(0, y, 0, 1.3, 0.06, 0.5, '#d6409f'); for (let i = 0; i < 18; i++) { const f = i < 9 ? 0 : 1, h = 0.32 + (i * 31 % 9) * 0.012; m.caja(-0.52 + (i % 9) * 0.13, (f ? 1.48 : 0.93) + h / 2, 0.02, 0.1, h, 0.32, C[(i * 5) % 6], 0.15); } m.en(-0.38, 2.25, 0, 0, 0, 0.5, 1, 1, 1, q => q.caja(0, 0, 0, 0.95, 0.06, 0.8, '#0a2342')); m.en(0.38, 2.25, 0, 0, 0, -0.5, 1, 1, 1, q => q.caja(0, 0, 0, 0.95, 0.06, 0.8, '#0a2342')); return m; }
};
/* el mural: un muro 3D y, encima, un dibujo de vector con volumen: el valle, el metro, un guayacán y una bici */
const MURAL = [['#56c7ff', 'M0 0H40V20H0Z', 0.3], ['#ffc93c', 'M30 2C33 2 35 4 35 7C35 10 33 12 30 12C27 12 25 10 25 7C25 4 27 2 30 2Z', 0.6], ['#2f6e3c', 'M0 12L7 5L13 10L20 4L28 11L34 7L40 11V20H0Z', 0.8], ['#9bd341', 'M0 15Q10 11 20 14Q30 17 40 13V20H0Z', 1.1], ['#fff6df', 'M2 11H17V14H2Z', 1.5], ['#e23b2e', 'M2 12.600H17V13.300H2Z', 1.7], ['#0a2342', 'M3 11.500H5.500V12.400H3ZM6.500 11.500H9V12.400H6.500ZM10 11.500H12.500V12.400H10ZM13.500 11.500H16V12.400H13.500Z', 1.7], ['#6b4a2c', 'M34.500 12H35.700V18H34.500Z', 1.5], ['#ffc93c', 'M35 5.500C38 5.500 39.500 8 39 10.500C38.500 13 36.500 13.500 35 13.500C33 13.500 31 12.500 31 10C31 7.500 32.500 5.500 35 5.500Z', 1.9], ['#d6409f', 'M20.500 18.500C18.800 18.500 17.500 17.200 17.500 15.500C17.500 13.800 18.800 12.500 20.500 12.500C22.200 12.500 23.500 13.800 23.500 15.500C23.500 17.200 22.200 18.500 20.500 18.500ZM28.500 18.500C26.800 18.500 25.500 17.200 25.500 15.500C25.500 13.800 26.800 12.500 28.500 12.500C30.200 12.500 31.500 13.800 31.500 15.500C31.500 17.200 30.200 18.500 28.500 18.500Z', 1.8], ['#fff6df', 'M20.200 15.200L22.500 10.800H26.500L28.900 15.200L28.100 15.700L26 12L23.800 15.900L20.500 15.900Z', 2.2]];

const dura = f => Math.min(FASES - 1, Math.floor(f * FASES));
export class Hibrido {
  constructor(escena, act, m3, calidad) {
    this.act = act; this.m3 = m3; this.on = true; this.ms = 0; const mat = materialPlano({ emision: 0.45 }), G = (g, cap, n, s) => new Grupo(escena, g, mat, cap, n, s);
    this.fuerzas = new Fuerzas(escena, calidad === 'baja' ? 140 : 260); this.signos = {};
    for (const id of ['jugos', 'guarapo', 'arepas', 'quiere', 'charla', 'cancha', 'mirador', 'radar']) this.signos[id] = G(extruir(JE.signos.lista()[id], 24, 24, 2.3, 1.5), 24, 'signo-' + id, false);
    const px = (k, lado) => pixelar(PIXEL[k], TINTA, lado, 0.35, lado).geometria();
    this.hojas = G(px('hoja', 0.115), 120, 'hojas'); this.recuerdos = ['tiquete', 'farol', 'sello', 'gorra'].map(k => G(px(k, 0.16), 2, 'recuerdo-' + k));
    this.guacas = ['guaca1', 'guaca2'].map(k => { const g = pixelar(PIXEL[k], TINTA, 0.13, 0.08, 0.1).geometria(); g.rotateX(-Math.PI / 2); return G(g, 8, k, false); });
    const caja = new Malla(); caja.caja(0, 0, -0.09, 2.5, 1.42, 0.16, '#0a2342'); caja.caja(0, 0.74, -0.05, 2.5, 0.09, 0.24, '#7ab800', 0.4); const poste = new Malla(); poste.cilindro(0, 0, 0, 0.09, 3.6, 6, '#0a2342');
    this.cajas = G(caja.geometria(), 24, 'tablero-caja'); this.postes = G(poste.geometria(), 24, 'tablero-poste');
    const pl = new THREE.PlaneGeometry(2.3, 1.22); this.dato = new THREE.InstancedBufferAttribute(new Float32Array(24 * 4), 4); this.dato.setUsage(THREE.DynamicDrawUsage); pl.setAttribute('dato', this.dato); this.luces = new Grupo(escena, pl, materialTablero(), 24, 'tablero-luces', false);
    this.huellas = {}; for (const k in HUELLA) this.huellas[k] = G(HUELLA[k]().geometria(), 8, 'huella-' + k);
    const muro = new Malla(); muro.caja(0, 1.4, -0.14, 5.4, 2.8, 0.24, '#e9e1cd'); muro.caja(0, 2.85, -0.14, 5.6, 0.12, 0.36, '#b8643c'); const dib = extruir(MURAL, 40, 20, 5.1, 0.3); dib.translate(0, 1.42, 0); this.huellas.mural = G(unir([muro.geometria(), dib]), 8, 'huella-mural');
    this.todos = [...Object.values(this.signos), this.hojas, ...this.recuerdos, ...this.guacas, this.cajas, this.postes, this.luces, ...Object.values(this.huellas)]; this.tablero = new Map();
  }
  vaciar() { for (const g of this.todos) { g.n = 0; g.fin(); } this.fuerzas.n = 0; this.fuerzas.fin(); this.m3.farolesDelBarrio = null; }
  /* la altura del suelo de algo que no se mueve: se guarda cuando su pedazo de valle ya está armado */
  _y(o, x, zv) { if (o._yh != null) return o._yh; const h = this.m3.suelo(x, zv, false); if (Number.isFinite(h)) { Object.defineProperty(o, '_yh', { value: h, enumerable: false, configurable: true }); return h; } return this.act.y(x, zv); }

  /* camara: ya puesta para este cuadro */
  paso(R, camara, dt) {
    const t0 = performance.now(), t = this.act.t, P = R.p, k = PX(), M = R.mode, cerca = (o, m) => Math.abs(o.x - P.x) < m * k && Math.abs(o.y - P.y) < m * k; if (!this.on || R.big) { this.vaciar(); return; }
    const libre = M && M.free, solo = libre && !M.net && !M.sub; camara.updateMatrixWorld();
    /* las señales: de frente a la cámara, con un vaivén que deja ver su volumen. Lo que gira sobre un poste solo mira hacia su lado */
    const frente = camara.getWorldQuaternion(_q2), signo = (id, x, y, z, s, fase = 0) => { _e.set(-0.1, Math.sin(t * 1.3 + fase) * 0.34, 0, 'YXZ'); _q.setFromEuler(_e).premultiply(frente); this.signos[id].q(x, y + Math.sin(t * 2 + fase) * 0.1, z, _q, s); };
    _v.set(0, 0.7, -1).applyQuaternion(frente); const haciaCam = Math.atan2(-_v.x, -_v.z); let S = 0.85 + 0.35 * Math.min(1.4, Math.max(0, 1.9 - (View.zf || 1)));
    const donde = o => { const [x, zv] = aValle(o.x, o.y); return [x, o === P ? this.act.jugY || 0 : this._y(o, x, zv), -zv]; };

    /* las fuerzas */
    for (const p of JE.efx.P) {
      if (p.t >= p.vida || !cerca(p, 130)) continue; const f = p.t / p.vida, [x, zv] = aValle(p.x, p.y); if (p.k3 !== p.vida + p.col + p.r) { p.k3 = p.vida + p.col + p.r; const h = this.m3.suelo(x, zv, (P.lvl || 0) > 0); p.y3 = Number.isFinite(h) ? h : this.act.jugY || 0; }
      const r = Math.max(0.28, p.r / k * VIDA[p.tipo]) * (p.tipo === 'polvo' ? 1.1 + f * 0.8 : 1), plano = p.tipo === 'viento' ? -p.rot + Math.PI - (this._acimut(frente)) : p.tipo === 'hoja' || p.tipo === 'pedazo' ? aPasos(p.rot) : 0;
      this.fuerzas.poner(p.tipo, dura(p.tipo === 'hoja' ? (p.t * 2.5) % 1 : f), x, p.y3 + Math.max(0.25, p.z / k) + 0.2, -zv, r, p.col, plano);
    }
    /* pixel: las hojas, los recuerdos del metro, el tablero de cada estación y las guacamayas */
    for (const l of R.leaves || []) if (!l.got && cerca(l, 260)) { const [x, y, z] = donde(l); this.hojas.e(x, y + 1.15 + Math.round(Math.sin(t * 3 + l.x) * 2) * 0.09, z, aPasos(t * 2.2 + l.x), 1.25, -0.5); }
    if (solo && typeof Trama !== 'undefined') Trama.fragmentos().forEach((f, i) => { if (Trama.estado().frags.includes(f.id) || !cerca(f, 260)) return; const [x, y, z] = donde(f); this.recuerdos[i % 4].e(x, y + 1.7 + Math.round(Math.sin(t * 2) * 3) * 0.08, z, aPasos(t * 1.6), 1.5, -0.45); });
    { let n = 0; const jx = P.x / k, jz = donde(P)[2];
      for (const [x, y, z, bicis, apagada] of this.act.tableros) {
        if (n >= 24) break; if (Math.abs(x - jx) > 190 || Math.abs(z - jz) > 190) continue; const v = Math.max(0, Math.min(99, bicis | 0)), Y = y + 4.2; this.postes.e(x, y, z); _q.setFromEuler(_e.set(-0.85, haciaCam, 0, 'YXZ')); this.cajas.q(x, Y, z, _q, S);
        _v.set(0, 0, 0.02 * S).applyQuaternion(_q); this.luces.q(x + _v.x, Y + _v.y, z + _v.z, _q, S); _c.set(apagada || v === 0 ? '#ff5a3c' : v <= 2 ? '#ffc93c' : '#a6f03c'); this.dato.setXYZW(n++, v, _c.r, _c.g, _c.b);
      }
      if (n) this.dato.needsUpdate = true;
    }
    if (LUZ.aire.w < 0.3 && !(M.mods && M.mods.rain)) { const c = (t % 38) / 12; if (c < 1) { const [jx, jzv] = aValle(P.x, P.y), a0 = Math.floor(t / 38) * 2.4, dx = Math.cos(a0), dz = Math.sin(a0), y = (this.act.jugY || 0) + 13; for (let i = 0; i < 5; i++) { const u = (c * 2 - 1) * 75 - Math.abs(i - 2) * 3.2, l = (i - 2) * 3; this.guacas[Math.floor(t * 7 + i * 1.7) % 2].e(jx + dx * u - dz * l, y + Math.sin(t * 2 + i) * 0.7, -jzv + dz * u + dx * l, Math.atan2(-dx, -dz), 1.1); } } }
    /* los vecinos, con cuerpo: te miran cuando llegas; y sus señales */
    if (solo) {
      const En = JE.encargos, D = En && En.d(), Ch = JE.charlas;
      if (typeof Trama !== 'undefined') for (const p of Trama.personajes()) {
        if (!cerca(p, 260)) continue; const [x, y, z] = donde(p), d = Math.hypot(p.x - P.x, p.y - P.y) / k, ve = d < 20, ry = ve ? Math.atan2(-(P.x - p.x), -(P.y - p.y)) : Caras.hash(p.id) % 628 / 100;
        this.act.gente.poner(x, y, z, ry, this.act.escalaGente * 1.12, { semilla: Caras.hash(p.id), clip: d < 12 ? 'conversa' : 'quieto', fase: t, cantidad: 0, camisa: p.shirt, piel: SKINS[p.skin | 0] });
        const E = En && En.de(p.id), quiere = Ch.de(p.id), id = E && D.activo === E.id ? 'charla' : quiere || E ? 'quiere' : null; if (id && !(Ch.act && Ch.act.p === p)) signo(id, x, y + 3.5, z, S, p.x);
      }
      const luces = []; for (const h of Ch.huellas()) { if (!cerca(h, 260)) continue; const [x, y, z] = donde(h), ry = Caras.hash(h.id) % 4 * Math.PI / 2; this.huellas[h.tipo].e(x, y, z, h.tipo === 'mural' ? 0 : ry, 1.25); if (h.tipo === 'farol') luces.push([x, y + 0.9, -z, ry]); }
      this.m3.farolesDelBarrio = luces.length ? luces : null;
      if (JE.canchas) for (const q of JE.canchas.lista()) if (cerca(q, 220)) { const [x, y, z] = donde(q); signo('cancha', x, y + 4, z, S * 1.25, q.i); }
    } else this.m3.farolesDelBarrio = null;
    if (libre) {
      if (typeof Tiendas !== 'undefined') for (const q of Tiendas.lista()) if (cerca(q, 200)) { const [x, y, z] = donde(q); signo(q.clase, x, y + 4.4, z, S, q.x); }
      if (JE.mirador) for (const q of JE.mirador.lista()) if (cerca(q, 260)) { const [x, y, z] = donde(q); signo('mirador', x, y + 4, z, S * 1.25, 1); }
      if (typeof Radares !== 'undefined') for (const q of Radares.lista()) if (cerca(q, 200)) { const [x, y, z] = donde(q); signo('radar', x, y + 5.6, z, S, q.x); }
    }
    for (const g of this.todos) g.fin(); this.fuerzas.fin(); this.ms = this.ms * 0.95 + (performance.now() - t0) * 0.05;
  }
  /* hacia dónde queda el norte del valle en la pantalla */
  _acimut(q) { _v.set(1, 0, 0).applyQuaternion(q); return Math.atan2(_v.z, _v.x); }
}
