/* El cielo del valle, en alto rango: una panorámica calculada (sin fotos ni archivos) con el azul que se dispersa, el sol con su halo,
   las nubes con volumen, los cerros de oriente y occidente en capas, las luces de las laderas de noche, la luna y las estrellas.
   - La panorámica (pano) se pinta en una textura de 16 bits por canal cada pocos segundos, y de ella salen los reflejos de todo lo que
     brilla: sus reducciones (mipmaps) son el cielo cada vez más borroso, para lo rugoso.
   - La bóveda que se ve de fondo usa la misma panorámica para las nubes y calcula aparte lo que tiene que verse nítido.
   Los dos colores del cielo de cada hora son los de EnCicla (Art.sky): el cielo cambia de física, no de paleta. */
import { THREE, MUNDO_CURVO } from './motor.js';
import { LUZ, GLSL_PANO } from './luz.js';

const COMUN = `
precision highp float;
uniform vec4 uSol; uniform vec4 uAire; uniform vec3 uArriba; uniform vec3 uHor; uniform vec3 uSolC; uniform sampler2D uRuido; uniform float uAlto;
float h1(float n){ return fract(sin(n * 127.1) * 43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }
/* el aire: el azul se espesa hacia el horizonte (Rayleigh) y el polvo brilla alrededor del sol (Mie) */
vec3 aire(vec3 d){
  float y = max(d.y, 0.0), op = 1.0 / (y * 11.0 + 0.3), k = 1.0 - exp(-op * 0.85); vec3 c = mix(uArriba * 0.92, uHor, clamp(k * 1.05 - 0.06, 0.0, 1.0));
  float m = max(dot(d, uSol.xyz), 0.0), g = 0.76, mie = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * m, 1.5), bajo = 1.0 - smoothstep(0.05, 0.5, uSol.y);
  c += uSolC * uSol.w * (mie * 0.035 * (0.6 + bajo) + pow(m, 5.0) * 0.18 * bajo * (1.0 - smoothstep(0.0, 0.5, y)));
  c += uArriba * 0.16 * m * m * uSol.w;
  return c;
}
/* los cerros: el valle corre de sur a norte, así que oriente y occidente se levantan más. Tres capas, cada una más clara por el aire */
float cumbre(float a, float k){ float lado = pow(abs(cos(a)), 0.7); return (0.02 + 0.075 * lado) * (1.0 - 0.27 * k) + (n1(a * (5.0 + 3.0 * k) + k * 31.0) - 0.45) * 0.036 + (n1(a * (19.0 + 7.0 * k) + k * 11.0) - 0.5) * 0.012 + (n1(a * 71.0 + k * 5.0) - 0.5) * 0.005; }
vec3 cerros(vec3 d, vec3 c, float bordes){
  float a = atan(d.z, d.x), y = d.y; vec3 som = mix(vec3(0.045, 0.1, 0.09), vec3(0.012, 0.02, 0.045), uAire.w);
  for (int i = 0; i < 3; i++) { float k = float(i), h = cumbre(a, k) , m = 1.0 - smoothstep(h - bordes, h + bordes, y); if (m < 0.004) continue;
    /* la luz del sol en los filos: cada estribación mira a un lado */
    float fil = n1(a * 46.0 + y * 30.0 + k * 9.0), sol = 0.35 + 0.65 * smoothstep(0.35, 0.75, fil) * uSol.w;
    vec3 t = som * (0.8 + 1.9 * sol) * mix(vec3(1.0), uSolC, 0.35 * uSol.w); t = mix(t, uHor * (0.92 - 0.35 * uAire.w * 0.0), (0.56 - 0.17 * k) * (1.0 - 0.35 * smoothstep(0.0, h, y)));
    /* las luces de las comunas en la ladera */
    if (uAire.w > 0.02 && k > 0.5) { vec2 q = vec2(a * 260.0, y * 640.0), ce = floor(q); float b = h2(ce + k * 17.0); t += vec3(1.0, 0.72, 0.38) * step(0.8, b) * (1.0 - smoothstep(0.1, 0.42, length(fract(q) - 0.5))) * (1.0 - smoothstep(h * 0.45, h * 0.95, y)) * uAire.w * 1.3 * (0.6 + 0.4 * sin(uAire.x * 2.0 + b * 90.0)); }
    c = mix(c, t, m); }
  return c;
}
/* las nubes, con espesor: el rayo cruza la capa por pasos y en cada uno se mira cuánta nube hay hacia el sol */
float dens(vec3 p){ vec2 q = p.xz / 5200.0 + uAire.x * vec2(0.0011, 0.0004); float al = (p.y - 1500.0) / 1100.0, b = texture2D(uRuido, q).r, f = texture2D(uRuido, q * 4.3 + 0.21).r * 0.3 + texture2D(uRuido, q * 13.0 + al * 0.3).b * 0.12;
  float cu = 1.02 - uAire.z * 0.75, pe = smoothstep(0.0, 0.18, al) * smoothstep(1.0, 0.35, al); return clamp((b + f - 0.2 - cu * 0.62) * 3.2, 0.0, 1.0) * pe; }
vec4 nubes(vec3 d, float giro){
  if (d.y < 0.025) return vec4(0.0); float t0 = 1500.0 / d.y, t1 = 2600.0 / d.y, tr = 1.0; vec3 lu = vec3(0.0); if (t0 > 26000.0) return vec4(0.0); t1 = min(t1, t0 + 5200.0);
  float paso = (t1 - t0) / float(PASOS), m = max(dot(d, uSol.xyz), 0.0), fase = 0.55 + 0.9 * pow(m, 6.0) + 0.25 * pow(m, 40.0);
  for (int i = 0; i < PASOS; i++) { vec3 p = d * (t0 + (float(i) + giro) * paso); float e = dens(p); if (e < 0.01) continue;
    float s = dens(p + uSol.xyz * 260.0) + dens(p + uSol.xyz * 620.0) * 1.4, l = exp(-s * 1.5), a = 1.0 - exp(-e * paso * 0.0032);
    vec3 c = uSolC * uSol.w * (l * (1.0 - 0.6 * exp(-e * 3.0)) * fase * 1.5) + mix(uHor, uArriba, 0.45) * (0.42 + 0.3 * (p.y - 1500.0) / 1100.0);
    lu += tr * a * c; tr *= 1.0 - a; if (tr < 0.03) break; }
  float le = smoothstep(26000.0, 9000.0, t0); return vec4(mix(uHor * (1.0 - tr), lu, le), (1.0 - tr) * mix(0.4, 1.0, le));
}
`;
const VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
/* la panorámica: a la inversa de rcPano */
const PANO = `varying vec2 vUv;
void main(){ float a = (vUv.x - 0.5) * 6.2831853, s = vUv.y * 2.0 - 1.0, y = clamp(sign(s) * s * s, -1.0, 1.0), r = sqrt(max(1.0 - y * y, 0.0)); vec3 d = vec3(cos(a) * r, y, sin(a) * r), c = aire(d);
  if (d.y > 0.0) { vec4 n = nubes(d, h2(gl_FragCoord.xy)); c = c * (1.0 - n.a) + n.rgb; c += uSolC * uSol.w * smoothstep(0.9986, 0.9996, dot(d, uSol.xyz)) * 9.0 * (1.0 - n.a); c = cerros(d, c, 0.01); gl_FragColor = vec4(c, n.a); }
  else gl_FragColor = vec4(mix(uHor, vec3(0.2, 0.21, 0.2) * (uHor + 0.05), smoothstep(0.0, 0.25, -d.y)), 0.0); }`;
const DOMO = `varying vec3 vD; uniform sampler2D uPano; ${GLSL_PANO}
void main(){ vec3 d = normalize(vD); d.y += uAlto; d = normalize(d); vec3 c;
  if (d.y > 0.0) { vec2 u = rcPano(d); vec4 p = textureLod(uPano, u, 0.0); vec3 l = aire(d);
    /* de noche: las estrellas, que titilan, y la luna */
    float no = uAire.w * uAire.w * (1.0 - p.a);
    if (no > 0.01) { vec2 q = u * vec2(420.0, 210.0), ce = floor(q); float e = h2(ce); vec2 f = fract(q) - 0.5 - (vec2(h2(ce + 3.1), h2(ce + 7.7)) - 0.5) * 0.7; l += vec3(0.85, 0.92, 1.0) * step(0.93, e) * (1.0 - smoothstep(0.02, 0.13, length(f))) * (0.4 + 5.0 * fract(e * 91.0)) * (0.7 + 0.3 * sin(uAire.x * 3.0 + e * 400.0)) * smoothstep(0.02, 0.3, d.y) * no * 0.5;
      float m = dot(d, uSol.xyz); l += (vec3(0.95, 0.96, 1.0) * smoothstep(0.99945, 0.9996, m) * (1.0 - 0.3 * texture2D(uRuido, d.xz * 9.0).r) * 2.2 + vec3(0.35, 0.45, 0.7) * pow(max(m, 0.0), 220.0) * 0.5) * no; }
    /* el disco del sol */
    l += uSolC * uSol.w * (1.0 - uAire.w) * (smoothstep(0.99925, 0.99955, dot(d, uSol.xyz)) * 9.0);
    c = mix(l, p.rgb, smoothstep(0.0, 0.25, p.a)); c = cerros(d, c, 0.0016); }
  else c = uHor;
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class Cielo {
  constructor(render, escena, nivel) {
    this.r = render; this.nivel = nivel; const flot = render.extensions.has('EXT_color_buffer_half_float') || render.extensions.has('EXT_color_buffer_float');
    const N = nivel > 1 ? 1024 : nivel ? 512 : 256;
    this.rt = new THREE.WebGLRenderTarget(N, N / 2, { type: flot ? THREE.HalfFloatType : THREE.UnsignedByteType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping });
    /* la textura la comparten todos los materiales: sin esto three.js no deja copiar su uniforme */
    const t = this.rt.texture; t.isRenderTargetTexture = false; t.clone = function () { return this; };
    if (LUZ.uCielo) LUZ.uCielo.value = t;
    const ruido = this.ruido = LUZ.ruido || blanco(), u = this.u = { uSol: { value: LUZ.sol }, uAire: { value: LUZ.aire }, uArriba: { value: LUZ.arriba }, uHor: { value: LUZ.horizonte }, uSolC: { value: LUZ.solC }, uRuido: { value: ruido }, /* el mundo es redondo: el horizonte se ve más abajo que en uno plano, y la bóveda baja con él */ uAlto: { value: MUNDO_CURVO > 0 ? 0.2 : 0.02 } }, defines = { PASOS: nivel > 1 ? 18 : nivel ? 10 : 5 };
    this.matP = new THREE.ShaderMaterial({ uniforms: u, defines, vertexShader: VERT, fragmentShader: COMUN + PANO, depthTest: false, depthWrite: false });
    this.escP = new THREE.Scene(); const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.matP); q.frustumCulled = false; this.escP.add(q); this.camP = new THREE.Camera();
    /* la bóveda va pegada al fondo (z = 1) y al final de lo opaco: solo se pinta donde no hay ciudad */
    this.matD = new THREE.ShaderMaterial({ uniforms: { ...u, uPano: { value: t } }, defines, side: THREE.BackSide, depthWrite: false, depthFunc: THREE.LessEqualDepth, fog: false,
      vertexShader: 'varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }', fragmentShader: COMUN + DOMO });
    this.boveda = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), this.matD); this.boveda.frustumCulled = false; this.boveda.renderOrder = 900; this.boveda.castShadow = this.boveda.receiveShadow = false; escena.add(this.boveda);
    this.clave = ''; this.t = -1e9; this.veces = 0;
  }
  /* repinta la panorámica si cambió la luz o si las nubes ya se movieron. ms: el reloj del navegador */
  paso(ms, clave) {
    const dt = ms - this.t; if (this.clave === clave && dt < (this.nivel ? 2500 : 20000)) return; if (this.clave && dt < 400) return;
    this.clave = clave; this.t = ms; this.veces++;
    const r = this.r, prev = r.getRenderTarget(), info = r.info, auto = info.autoReset, tm = r.toneMapping; info.autoReset = false; r.toneMapping = THREE.NoToneMapping;
    try { r.setRenderTarget(this.rt); r.render(this.escP, this.camP); } finally { r.setRenderTarget(prev); info.autoReset = auto; r.toneMapping = tm; }
  }
}
/* con la calidad baja no hay ruido armado: una mancha pequeña basta para las nubes */
function blanco() { const N = 32, d = new Uint8Array(N * N * 4); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = (j * N + i) * 4, a = i / N * 6.2832, b = j / N * 6.2832; d[o] = 128 + 60 * Math.sin(a + 1.7 * Math.sin(b)) + 50 * Math.sin(2 * b + Math.cos(3 * a)); d[o + 2] = d[o + 1] = d[o + 3] = 128; } const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }

/* dónde está el sol a cada hora en Medellín (6° de latitud norte: sale por el oriente a las 6 y se pone por el occidente a las 6), o la
   luna de noche. Nunca baja de 20° ni sube de 66°: las sombras siempre se leen y siempre caben. Se mueve a pasos cortos para que las
   sombras no tiemblen. Devuelve en `v` la dirección y, aparte, cuánta luz directa hay y de qué color */
export function astro(min, noche, v, color) {
  const h = (((min % 1440) + 1440) % 1440) / 60;
  if (noche > 0.62) { v.set(-0.42, 0.84, 0.36).normalize(); color.setRGB(0.52, 0.66, 1); return (noche - 0.62) / 0.38; }
  const a = Math.round(Math.max(0.34, Math.min(Math.PI - 0.34, (h - 6) / 12 * Math.PI)) * 160) / 160, bajo = Math.pow(1 - Math.sin(a), 1.6);
  v.set(Math.cos(a), Math.sin(a), 0.44).normalize(); color.setRGB(1, 0.93 - 0.42 * bajo, 0.8 - 0.6 * bajo); return 1 - noche / 0.62;
}
