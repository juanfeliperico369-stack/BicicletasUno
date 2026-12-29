/* Lo que flota en el aire del valle, en una sola llamada de dibujo: los pétalos de guayacán que caen de día, el polvo que brilla a
   contraluz, los cocuyos de la noche y, si llueve, las gotas y su salpicadura. Todo se mueve en la tarjeta gráfica: cada punto tiene su
   semilla y vive en una caja que acompaña al jugador, así que no se crea ni se borra nada. */
import { THREE, MUNDO_CURVO } from './motor.js';
import { LUZ } from './luz.js';

const CAJA = [90, 26, 90];
export class Particulas {
  constructor(escena, nivel) {
    const n = nivel > 1 ? 900 : nivel ? 460 : 160, a = new Float32Array(n * 4); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < a.length; i++) a[i] = r();
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aSem', new THREE.BufferAttribute(a, 4));
    this.u = { uAire: { value: LUZ.aire }, uSol: { value: LUZ.sol }, uSolC: { value: LUZ.solC }, uFoco: { value: new THREE.Vector3() }, uPx: { value: 600 }, uLluvia: { value: 0 }, uCaja: { value: new THREE.Vector3(...CAJA) } };
    this.mat = new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, fog: false, vertexShader: `
attribute vec4 aSem; uniform vec4 uAire; uniform vec4 uSol; uniform vec3 uFoco; uniform vec3 uCaja; uniform float uPx; uniform float uLluvia; varying vec4 vC; varying vec3 vF;
void main(){
  float t = uAire.x, no = uAire.w; vec3 b = aSem.xyz * uCaja; float tipo = aSem.w, tam = 0.0; vC = vec4(0.0); vF = vec3(0.0, 0.0, 1.0);
  /* de cada cien puntos: con lluvia casi todos son gotas; si no, de día pétalos y polvo, y de noche cocuyos */
  float gota = step(tipo, uLluvia * 0.85), vel = 1.0; vec3 p;
  if (gota > 0.5) { float cae = b.y + uCaja.y - mod(t * 17.0 + aSem.x * 40.0, uCaja.y); p = vec3(b.x + t * 1.6, cae, b.z); }
  else { p = b + vec3(t * 0.55 + sin(t * 0.7 + aSem.x * 40.0) * 0.8, 0.0, t * 0.2 + cos(t * 0.5 + aSem.z * 50.0) * 0.8); p.y -= t * (tipo < 0.5 ? 0.55 : 0.05); }
  vec3 q = mod(p - uFoco + uCaja * 0.5, uCaja) - uCaja * 0.5; q.y = mod(p.y, uCaja.y) - 1.0; vec3 w = uFoco + q;
  float borde = 1.0 - smoothstep(uCaja.x * 0.36, uCaja.x * 0.5, max(abs(q.x), abs(q.z)));
  if (gota > 0.5) {
    if (q.y < 0.25) { w.y = uFoco.y + 0.12; tam = 0.3; vF.x = 1.0; vC = vec4(0.82, 0.92, 1.0, 0.4); } else { tam = 0.55; vF.x = 2.0; vC = vec4(0.8, 0.9, 1.0, 0.34); }
  } else if (tipo < 0.5) { float de = smoothstep(0.35, 0.0, no) * (1.0 - uLluvia) * step(0.22, aSem.y); tam = 0.13; vF.x = 3.0; vF.y = t * (1.0 + aSem.x) + aSem.z * 6.28; vF.z = 0.35 + 0.65 * abs(sin(t * 1.7 + aSem.y * 30.0));
    vC = vec4(aSem.x < 0.6 ? vec3(1.0, 0.74, 0.06) : aSem.x < 0.85 ? vec3(0.95, 0.5, 0.72) : vec3(0.98, 0.95, 0.9), 0.95 * de); vC.rgb *= 0.45 + 0.75 * uSol.w;
  } else if (tipo < 0.8 || no < 0.4) { vec3 v = normalize(w - cameraPosition); float c = pow(max(dot(v, uSol.xyz), 0.0), 3.0) + 0.12; tam = 0.05; vC = vec4(vec3(1.0, 0.92, 0.7) * 1.4, c * 0.55 * (1.0 - no) * uSol.w * (1.0 - uLluvia)); }
  else { w.y = uFoco.y + 0.5 + aSem.y * 2.6 + sin(t * 0.9 + aSem.x * 30.0) * 0.5; float l = pow(max(sin(t * (0.9 + aSem.y) + aSem.z * 60.0), 0.0), 6.0); tam = 0.16; vC = vec4(vec3(1.7, 2.3, 0.5), l * no * (1.0 - uLluvia)); }
  vC.a *= borde; vec2 d = w.xz - cameraPosition.xz; w.y -= ${MUNDO_CURVO.toFixed(6)} * dot(d, d); vec4 m = viewMatrix * vec4(w, 1.0); gl_Position = projectionMatrix * m;
  float px = uPx * tam / max(-m.z, 0.5); gl_PointSize = clamp(px, vF.x > 2.5 ? 2.2 : 1.6, 60.0); vC.a *= clamp(px / 1.6, 0.25, 1.0); if (vC.a < 0.01) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`, fragmentShader: `varying vec4 vC; varying vec3 vF;
void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float a;
  if (vF.x > 2.5) { float c = cos(vF.y), s = sin(vF.y); p = vec2(c * p.x - s * p.y, (s * p.x + c * p.y) / vF.z); a = 1.0 - smoothstep(0.7, 1.0, length(p * vec2(1.0, 1.25))); }
  else if (vF.x > 1.5) a = (1.0 - smoothstep(0.03, 0.12, abs(p.x + p.y * 0.08))) * (1.0 - abs(p.y));
  else if (vF.x > 0.5) { float l = length(p * vec2(1.0, 1.8)); a = smoothstep(0.5, 0.7, l) * (1.0 - smoothstep(0.8, 1.0, l)); }
  else { a = 1.0 - smoothstep(0.0, 1.0, length(p)); a *= a; }
  if (a * vC.a < 0.01) discard; gl_FragColor = vec4(vC.rgb, a * vC.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` });
    this.puntos = new THREE.Points(g, this.mat); this.puntos.frustumCulled = false; this.puntos.renderOrder = 950; escena.add(this.puntos);
  }
  /* alto: los píxeles del lienzo; camara: para saber cuánto mide un metro en la pantalla */
  paso(x, y, z, lluvia, camara, alto) { this.u.uFoco.value.set(x, y, z); this.u.uLluvia.value = lluvia; this.u.uPx.value = alto * 0.5 * camara.projectionMatrix.elements[5]; }
}
