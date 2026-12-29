/* Run City · el acabado (pedido del autor del 9‑dic: «un diseño uniforme de estilos híbridos, conviviendo juntos en cada
   fotograma, sin necesidad de cambiar opciones», con filtros nuevos). Un solo pase sobre la imagen 3D, siempre encendido:
   - la tinta: una línea oscura donde cambia la profundidad (los bordes y los pliegues), como un dibujo a mano encima del 3D, que se
     apaga con la distancia para que el horizonte quede limpio;
   - el color de la tarde de Medellín: un poco más de saturación y de contraste, las sombras un poco frías y las luces cálidas;
   - una viñeta suave.
   Lo usaban Run City y las ediciones 3D por el puente de ediciones/, retirado en A7 (14‑dic); así las tres se ven de la misma familia. Con la calidad baja,
   o sin WebGL 2, se dibuja directo, como antes. Sin opciones en Ajustes: es el estilo del juego, no un filtro que se escoge. En un
   teléfono que no da (el cuadro típico de más de 45 ms) se acomoda solo: suelta el antialias y, si no alcanza, se apaga (_medir).
   (14‑dic; el autor: «hay que mejorar la identidad visual de EnCicla, El Metro y Run City por una estética más única y original»)
   Cada juego trae su firma (FIRMAS), en el mismo pase y sin tocar el suelo:
   - la tinta, del color de su interfaz y con algo del color de lo que bordea, como el dibujo con línea de color de la ilustración;
   - su color: la saturación, el contraste, la luz y la sombra;
   - la bruma en capas: más allá de lo que rodea al jugador, el aire toma el color del juego y, más lejos, el del horizonte. Es la
     perspectiva aérea de los pintores (los cerros lejanos se ven más claros y de otro color), en franjas como un afiche serigrafiado.
     De noche se apaga;
   - El Metro, además, deja con todo su color lo que tiene color fuerte (sus líneas, sus trenes y sus avisos) y calma lo demás, como
     su plano.
   Con luz.js puesta (nivel 1 o 2) el acabado trabaja en tres pasos, y el dibujo de arriba va de último, encima de todo:
   1. la luz (a la mitad del tamaño): con la profundidad se sabe dónde está cada punto. De ahí salen la oclusión ambiental (los rincones y
      el pie de cada cosa se oscurecen), los rayos del sol entre los edificios (la luz con volumen: se camina el rayo de la cámara mirando el
      mapa de sombras) y, de noche, la luz de cada poste sobre lo que tiene cerca y su halo en la niebla;
   2. el resplandor (a la cuarta parte): lo que brilla más que el papel, cada vez más borroso;
   3. la mezcla: el desenfoque del movimiento (lo que la cámara deja atrás; el jugador queda nítido), el reflejo del plano en el agua y los
      charcos, la luz y el resplandor, el aire que se llena de sol a lo lejos, la curva de cine ACES y el etalonaje de la hora. */
import { THREE, MUNDO_CURVO } from './motor.js';
import { LUZ, GLSL_PANO, GLSL_ACES } from './luz.js';

const FRAG = `
uniform sampler2D tColor; uniform sampler2D tDepth; uniform vec2 uTexel; uniform float uNear; uniform float uFar; uniform float uTinta; uniform float uOrto; uniform float uEsc;
uniform vec3 uTintaC; uniform vec3 uTintaF; uniform vec4 uColor; uniform vec3 uLuz; uniform vec3 uSombra; uniform vec3 uBrumaA; uniform vec3 uBrumaB; uniform vec3 uBrumaD; uniform vec3 uSel; uniform float uDia;
uniform vec3 uSombraC; uniform vec3 uLuzC; uniform vec3 uPapel; uniform vec3 uNegro; uniform vec3 uTono;
uniform vec3 uG0; uniform vec3 uG1; uniform vec3 uG2; uniform vec3 uG3; uniform vec2 uGrad; uniform vec2 uPoster;
uniform float uExp; uniform vec3 uEtS; uniform vec3 uEtL;
varying vec2 vUv;
#ifdef RC_FX
uniform float uFx; uniform sampler2D tLuz; uniform sampler2D tBrillo; uniform sampler2D tPano; uniform sampler2D tRuido; uniform vec2 uTexL; uniform mat4 uPI; uniform mat4 uP; uniform mat4 uCW; uniform mat4 uPrevVP; uniform vec4 uJug; uniform float uMov;
uniform vec4 uSol; uniform vec4 uAire; uniform vec3 uSolC; uniform vec3 uHor;
${GLSL_PANO}
vec3 vista(vec2 q){ vec4 p = uPI * vec4(q * 2.0 - 1.0, texture2D(tDepth, q).r * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
#endif
${GLSL_ACES}
float lin(float d) { return uOrto > 0.5 ? uNear + d * (uFar - uNear) : uNear * uFar / (uFar - d * (uFar - uNear)); }
vec3 aSRGB(vec3 c) { c = max(c, 0.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main() {
  vec4 c4 = texture2D(tColor, vUv); vec3 c = c4.rgb;
  vec2 o = uTexel * uTintaF.z;
  float d0 = lin(texture2D(tDepth, vUv).r);
  float dl = lin(texture2D(tDepth, vUv - vec2(o.x, 0.0)).r), dr = lin(texture2D(tDepth, vUv + vec2(o.x, 0.0)).r);
  float du = lin(texture2D(tDepth, vUv + vec2(0.0, o.y)).r), dd = lin(texture2D(tDepth, vUv - vec2(0.0, o.y)).r);
  /* en perspectiva el salto se mide contra la distancia; en la vista paralela (las ediciones), contra una escala fija en metros */
  float e = (abs(dl + dr - 2.0 * d0) + abs(du + dd - 2.0 * d0)) / max(uOrto > 0.5 ? uEsc : d0, 0.001);
  float lejos = uOrto > 0.5 ? 1.0 : (1.0 - smoothstep(0.55 * uFar, 0.85 * uFar, d0)) * (1.0 - smoothstep(420.0, 1500.0, d0));
  float tinta = smoothstep(0.018, 0.07, e) * uTinta * lejos;
#ifdef RC_FX
  if (uFx > 0.5) {
    vec3 P = vista(vUv), W = (uCW * vec4(P, 1.0)).xyz; float cielo = step(0.985 * uFar, d0);
    /* el desenfoque del movimiento: de dónde venía este punto en el cuadro anterior. El jugador (uJug) y el cielo no se corren */
    if (uMov > 0.0) { vec4 a = uPrevVP * vec4(W, 1.0); vec2 v = (vUv - (a.xy / a.w * 0.5 + 0.5)) * uMov * (1.0 - cielo) * smoothstep(uJug.w, uJug.w * 2.6, distance(W, uJug.xyz)); float L = length(v / uTexel);
      if (L > 1.2) { v *= min(1.0, 26.0 / L); float g = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5; vec3 m = c; float n = 1.0; for (int i = 0; i < N_MOV; i++) { vec2 q = vUv + v * ((float(i) + 0.5 + g) / float(N_MOV) - 0.5); if (abs(lin(texture2D(tDepth, q).r) - d0) < d0 * 0.2) { m += texture2D(tColor, q).rgb; n += 1.0; } } c = m / n; } }
    /* el reflejo del plano: el agua y los charcos traen en el alfa cuánto espejan. El rayo se refleja en el plano horizontal, con sus ondas, y se
       camina en la imagen; si no toca nada, refleja el cielo */
    float esp = 1.0 - c4.a;
    if (esp > 0.02 && cielo < 0.5) { vec3 cam = uCW[3].xyz, v = normalize(W - cam); float t = uAire.x; vec2 on = vec2(texture2D(tRuido, W.xz / 9.0 + t * vec2(0.02, 0.013)).a, texture2D(tRuido, W.zx / 7.0 - t * vec2(0.017, 0.022)).a) - 0.5;
      vec3 n = normalize(vec3(on.x * 0.16, 1.0, on.y * 0.16)), r = reflect(v, n); r.y = max(r.y, 0.03); r = normalize(r); float f = 0.04 + 0.96 * pow(1.0 - max(dot(-v, n), 0.0), 5.0);
      vec3 re = min(textureLod(tPano, rcPano(r), 1.0).rgb, 6.0), rv = (vec4(r, 0.0) * uCW).xyz; float k = 0.6, golpe = 0.0;
      for (int i = 0; i < N_REF; i++) { vec3 q = P + rv * k; vec4 h = uP * vec4(q, 1.0); vec2 u = h.xy / h.w * 0.5 + 0.5; if (h.w <= 0.0 || u.x < 0.0 || u.y < 0.0 || u.x > 1.0 || u.y > 1.0) break; float z = lin(texture2D(tDepth, u).r), dz = -q.z - z;
        if (dz > 0.0 && dz < k * 0.7 + 1.0) { vec2 bo = smoothstep(vec2(0.0), vec2(0.08), u) * smoothstep(vec2(0.0), vec2(0.08), 1.0 - u); re = mix(re, texture2D(tColor, u).rgb, bo.x * bo.y); break; } k *= 1.55; }
      c = mix(c, re, esp * clamp(0.2 + f, 0.0, 1.0)); }
    /* la luz: cuatro lecturas alrededor, y solo cuentan las que están a la misma distancia (así no se sale de los bordes) */
    vec4 lz = vec4(0.0); float pe = 1e-4; for (int i = 0; i < 4; i++) { vec2 q = vUv + (vec2(i == 1 || i == 3 ? 1.0 : -1.0, i > 1 ? 1.0 : -1.0)) * uTexL; vec4 a = texture2D(tLuz, q); float w = 1.0 / (0.02 + abs(a.a - d0) / d0) ; lz += a * w; pe += w; } lz /= pe;
    float dia = 1.0 - uAire.w; c *= mix(1.0, lz.r, 0.9 - 0.25 * smoothstep(0.35, 1.0, dot(c, vec3(0.333))));
    c += (c + 0.012) * vec3(1.0, 0.66, 0.3) * lz.g * 9.0;
    /* el aire: a lo lejos se llena de luz, más del lado del sol (el azul se dispersa y el polvo brilla) */
    vec3 dir = normalize(W - uCW[3].xyz); float m = max(dot(dir, uSol.xyz), 0.0), dcF = min(lin(texture2D(tDepth, vec2(0.5)).r), 400.0), leja = max(d0 - dcF, 0.0) * (1.0 - cielo);
    float disp = 1.0 - exp(-leja * 0.00042); c = mix(c, uHor * (0.75 + 0.25 * dia) + uSolC * uSol.w * pow(m, 6.0) * 0.4 * dia, disp * 0.75);
    /* los rayos: de día el sol entre los edificios; de noche, el halo de los postes en la niebla */
    c += uSolC * uSol.w * dia * lz.b * (0.05 + 0.3 * pow(m, 4.0)) + vec3(1.0, 0.74, 0.42) * uAire.w * lz.b * 0.55;
    vec3 br = texture2D(tBrillo, vUv).rgb;
    c += br * (0.35 + 0.65 * uAire.w);
  }
#endif
  c = rcACES(c * uExp);
  vec3 s = aSRGB(c);
  float l = dot(s, vec3(0.299, 0.587, 0.114));
  /* el color de la firma: lo de color fuerte guarda su saturación y lo demás toma uSel.z (en 1, todo igual) */
  float cro = max(s.r, max(s.g, s.b)) - min(s.r, min(s.g, s.b));
  s = mix(vec3(l), s, uColor.x * mix(uSel.z, 1.0, smoothstep(uSel.x, uSel.y, cro)));
  s += (s - 0.5) * uColor.y;
  s = pow(max(s, 0.0), vec3(uColor.z));
  /* la luz en bandas (EnCicla: como su mapa vectorial): uPoster.x niveles, con el borde suave, y uPoster.y cuánto; solo en lo
     construido, no en el cielo */
  float lp = dot(s, vec3(0.299, 0.587, 0.114)), fq = fract(lp * uPoster.x);
  float lq = (floor(lp * uPoster.x) + smoothstep(0.3, 0.7, fq)) / max(uPoster.x, 1.0);
  s = mix(s, s * (lq / max(lp, 0.02)), uPoster.y * step(0.5, uPoster.x) * smoothstep(0.08, 0.3, lp) * (1.0 - step(0.985 * uFar, d0)));
  s += uLuz * smoothstep(0.45, 0.95, l) + uSombra * (1.0 - smoothstep(0.05, 0.45, l));
  /* las sombras toman el color de sombra del juego y las luces, el de su luz, sin cambiar cuánta luz tienen (el pintor no pinta la
     sombra gris); y el juego se imprime en su papel con su tinta: el blanco va a uPapel y el negro a uNegro */
  vec3 W = vec3(0.299, 0.587, 0.114); float l2 = dot(s, W);
  s = mix(s, min(uSombraC * (l2 / max(dot(uSombraC, W), 0.05)), 1.0), uTono.x * (1.0 - smoothstep(0.08, 0.5, l2)));
  s = mix(s, min(uLuzC * (l2 / max(dot(uLuzC, W), 0.05)), 1.0), uTono.y * smoothstep(0.5, 0.98, l2));
  s = mix(s, mix(uNegro, uPapel, clamp(s, 0.0, 1.0)), uTono.z);
  /* el mapa de degradado del juego (como el del colorista): cada luz toma el color de su paleta (uG0 la sombra, uG3 la luz), mezclado
     con el suyo; lo de color fuerte se salva en uGrad.y (El Metro: sus líneas) */
  l2 = clamp(dot(s, W), 0.0, 1.0);
  vec3 g = l2 < 0.3333 ? mix(uG0, uG1, l2 * 3.0) : l2 < 0.6667 ? mix(uG1, uG2, l2 * 3.0 - 1.0) : mix(uG2, uG3, l2 * 3.0 - 2.0);
  s = mix(s, g, uGrad.x * (1.0 - uGrad.y * smoothstep(uSel.x, uSel.y, cro)));
  /* la bruma en capas, desde donde está el foco (el centro de la imagen): de uBrumaD.x a uBrumaD.y metros más allá llega a
     uBrumaD.z, y su color va de uBrumaA a uBrumaB. El cielo no la lleva, y de noche se apaga (uDia) */
  float dc = min(lin(texture2D(tDepth, vec2(0.5)).r), 400.0), dist = max(d0 - dc, 0.0);
  float b = smoothstep(uBrumaD.x, uBrumaD.y, dist) * uBrumaD.z * uDia * (1.0 - step(0.985 * uFar, d0));
  s = mix(s, mix(uBrumaA, uBrumaB, smoothstep(uBrumaD.x, uBrumaD.y * 1.8, dist)), b);
  /* el etalonaje de la hora: las sombras y las luces se corren al color del amanecer, de la tarde o de la noche */
  { float le = dot(s, W); s *= mix(uEtS, uEtL, smoothstep(0.1, 0.8, le)); }
  /* la tinta: su color, con algo del de lo que bordea (más oscuro y más saturado) */
  s = mix(s, mix(uTintaC, s * s * 0.55, uTintaF.y), tinta * uTintaF.x);
  vec2 q = vUv - 0.5; s *= 1.0 - dot(q, q) * uColor.w;
  gl_FragColor = vec4(clamp(s, 0.0, 1.0), 1.0);
}`;

/* el paso de la luz: rojo, la oclusión; verde, la luz de los postes (÷ 4); azul, los rayos; alfa, la distancia */
const LUZ_FRAG = `
precision highp float;
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tSombra; uniform sampler2D tRuido; uniform mat4 uPI; uniform mat4 uP; uniform mat4 uCW; uniform mat4 uSM; uniform vec2 uTexD; uniform float uHaySombra; uniform float uPiso; uniform vec4 uAire; uniform vec4 uLamp[N_LAMP]; uniform int uNL; uniform float uFar;
varying vec2 vUv;
vec3 vista(vec2 q){ vec4 p = uPI * vec4(q * 2.0 - 1.0, texture2D(tDepth, q).r * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
void main(){
  vec3 P = vista(vUv); float d = -P.z, cielo = step(0.985 * uFar, d); vec3 cam = uCW[3].xyz, W = (uCW * vec4(P, 1.0)).xyz;
  vec3 r1 = vista(vUv + vec2(uTexD.x, 0.0)) - P, l1 = P - vista(vUv - vec2(uTexD.x, 0.0)), a1 = vista(vUv + vec2(0.0, uTexD.y)) - P, b1 = P - vista(vUv - vec2(0.0, uTexD.y));
  vec3 N = normalize(cross(abs(r1.z) < abs(l1.z) ? r1 : l1, abs(a1.z) < abs(b1.z) ? a1 : b1));
  float g = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float ao = 1.0;
  if (cielo < 0.5 && d < 520.0) { float oc = 0.0, R = 2.6, rp = clamp(R * uP[1][1] * 0.5 / d, 0.006, 0.09); vec2 as = vec2(uP[0][0] / uP[1][1], 1.0);
    for (int i = 0; i < N_AO; i++) { float k = (float(i) + 0.4 + g * 0.6) / float(N_AO), a = (float(i) + g) * 2.39996; vec3 v = vista(vUv + vec2(cos(a), sin(a)) * as * rp * k) - P; float q = dot(v, v), f = max(0.0, 1.0 - q / (R * R * 2.2)); oc += max(0.0, dot(v, N) - 0.03 - d * 0.0009) / (q + 0.12) * f * f * f; }
    ao = clamp(1.0 - oc * 2.6 / float(N_AO), 0.0, 1.0); ao = mix(ao, 1.0, smoothstep(300.0, 520.0, d)); }
  /* los postes: su luz sobre la superficie y su halo (lo cerca que pasa el rayo de la cámara) */
  float lamp = 0.0, halo = 0.0; vec3 dir = (W - cam) / max(length(W - cam), 0.001), NW = normalize((uCW * vec4(N, 0.0)).xyz); float largo = length(W - cam);
  for (int i = 0; i < N_LAMP; i++) { if (i >= uNL) break; vec4 q = uLamp[i]; vec3 v = q.xyz - W; float e = dot(v, v); lamp += q.w * max(0.15, dot(NW, v) / sqrt(e + 0.01)) / (1.0 + e * 0.035) * smoothstep(520.0, 60.0, e);
    vec3 c = q.xyz - cam; float t = dot(c, dir); float h = dot(c, c) - t * t; if (t > 0.0 && t < largo + 0.6) halo += q.w / (1.0 + max(h, 0.0) * 2.2); }
  /* los rayos del sol: la parte baja del camino de la cámara (hasta 60 m sobre el piso), a pasos, mirando si ese aire está al sol */
  float rayo = 0.0;
  if (uHaySombra > 0.5) { float fin = min(largo, 620.0), ini = dir.y < -0.02 ? clamp((uPiso + 60.0 - cam.y) / dir.y, 0.0, fin) : 0.0; ini = max(ini, fin - 260.0); float paso = (fin - ini) / float(N_RAYO);
    for (int i = 0; i < N_RAYO; i++) { vec3 p = cam + dir * (ini + (float(i) + g) * paso); vec2 dd = p.xz - cam.xz; p.y += ${MUNDO_CURVO.toFixed(6)} * dot(dd, dd); vec4 s = uSM * vec4(p, 1.0); float al = 1.0; if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0) al = step(s.z - 0.002, unpackRGBAToDepth(texture2D(tSombra, s.xy)));
      rayo += al * exp(-max(p.y - uPiso, 0.0) / 24.0) * (0.45 + 1.1 * texture2D(tRuido, p.xz / 140.0 + uAire.x * 0.004).r) * paso; }
    rayo = (1.0 - exp(-rayo * 0.012)); }
  gl_FragColor = vec4(ao, min(lamp * 0.25, 4.0), rayo * (1.0 - uAire.w) + halo * uAire.w, d);
}`;
/* el resplandor: lo que pasa del blanco del papel, sin que un solo punto fuerte titile */
const BRILLO_FRAG = `
uniform sampler2D tColor; uniform vec2 uTexel; uniform float uUmbral; varying vec2 vUv;
vec3 br(vec2 q){ vec3 c = min(texture2D(tColor, q).rgb, vec3(12.0)); float l = max(c.r, max(c.g, c.b)); return c * smoothstep(uUmbral, uUmbral * 1.9, l) / (1.0 + l * 0.35); }
void main(){ vec2 o = uTexel; gl_FragColor = vec4((br(vUv + vec2(o.x, o.y)) + br(vUv + vec2(-o.x, o.y)) + br(vUv + vec2(o.x, -o.y)) + br(vUv - o)) * 0.25, 1.0); }`;
/* sus cuatro anchos, del filo al halo, sumados a un cuarto de resolución: la imagen final solo lo lee una vez */
const ANCHOS_FRAG = `
uniform sampler2D tBrillo; uniform vec2 uTexL; varying vec2 vUv;
void main(){ vec3 br = textureLod(tBrillo, vUv, 0.0).rgb * 0.35; for (int i = 1; i < 5; i++) { float l = float(i); vec2 o = uTexL * exp2(l) * 1.1; br += (textureLod(tBrillo, vUv + vec2(o.x, o.y * 0.4), l).rgb + textureLod(tBrillo, vUv + vec2(-o.x * 0.4, o.y), l).rgb + textureLod(tBrillo, vUv - vec2(o.x, o.y * 0.4), l).rgb + textureLod(tBrillo, vUv + vec2(o.x * 0.4, -o.y), l).rgb) * 0.06; } gl_FragColor = vec4(br, 1.0); }`;
const VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

/* las firmas (14‑dic). tinta: su color, fuerza (0,5 era la de antes), propia (cuánto toma del color de lo que bordea) y grosor (en
   píxeles); sat, con, gamma, luz y sombra: el color; tono: [el color de las sombras, el de las luces] y tonoF, cuánto; papel: [el
   blanco, el negro] y papelF, cuánto; bruma: [cerca, lejos], brumaD: [empieza, llena] en metros más allá del foco, y brumaF,
   cuánta; sel: [croma desde, croma hasta, la saturación de lo demás]; vin: la viñeta. La clásica es la de antes, igualita */
const hex = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const NADA = { grad: ['#000000', '#555555', '#aaaaaa', '#ffffff'], gradF: 0, gradSalva: 0, tono: ['#000000', '#ffffff'], tonoF: [0, 0], papel: ['#ffffff', '#000000'], papelF: 0, bruma: ['#000000', '#000000'], brumaD: [100, 600], brumaF: 0, sel: [0, 0.01, 1] };
export const FIRMAS = {
  clasica: { ...NADA, tinta: '#000000', fuerza: 0.5, propia: 0, grosor: 1, sat: 1.12, con: 0.06, gamma: 1, luz: [0.024, 0.012, -0.018], sombra: [-0.014, 0, 0.026], vin: 0.3 },
  /* Run City, la tarde del valle en flor (docs/DIRECCION-VISUAL.md § 4): la tinta verde casi negra, las sombras del verde azulado
     del cerro, las luces del guayacán, el papel de niebla y, a lo lejos, el rosado de la tarde que se vuelve niebla */
  'run-city': { tinta: '#12201b', fuerza: 0.66, propia: 0.45, grosor: 1.15, sat: 1.16, con: 0.09, gamma: 1, luz: [0, 0, 0], sombra: [0, 0, 0], grad: ['#12201b', '#2c5a63', '#d2bb93', '#f6ecd8'], gradF: 0.4, gradSalva: 0.55, tono: ['#1f5a5c', '#ffd49a'], tonoF: [0.32, 0.2], papel: ['#eef1e8', '#12201b'], papelF: 0, bruma: ['#e9879f', '#eef1e8'], brumaD: [60, 620], brumaF: 0.24, sel: [0, 0.01, 1], vin: 0.26 },
  /* EnCicla, el domingo de ciclovía: el azul de noche de su interfaz en la tinta, más gruesa como el trazo de su mapa 2D; colores
     vivos y claros, las sombras azules y las luces de ámbar y, a lo lejos, el cielo de la mañana */
  encicla: { tinta: '#0a2342', fuerza: 0.78, propia: 0.2, grosor: 1.6, sat: 1.34, con: 0.1, gamma: 0.94, poster: [5, 0.7], luz: [0, 0, 0], sombra: [0, 0, 0], grad: ['#0a2342', '#2a5a92', '#f0d9a0', '#fff8e6'], gradF: 0.34, gradSalva: 0.6, tono: ['#3a4fa0', '#ffd25a'], tonoF: [0.4, 0.16], papel: ['#f4efd8', '#0a2342'], papelF: 0, bruma: ['#8fd6f5', '#dfe9f5'], brumaD: [80, 760], brumaF: 0.2, sel: [0, 0.01, 1], vin: 0.2 },
  /* El Metro, su plano: la tinta del azul de su interfaz, fina como un dibujo técnico; las sombras en ese azul, la ciudad en calma y
     con todo su color lo que lo tiene fuerte (las líneas, los trenes); a lo lejos, la cordillera azul de su panorámica */
  metro: { tinta: '#13253a', fuerza: 0.58, propia: 0.15, grosor: 1, sat: 1.1, con: 0.12, gamma: 1, luz: [0, 0, 0], sombra: [0, 0, 0], grad: ['#13253a', '#566676', '#c3ccd3', '#f1ece0'], gradF: 0.38, gradSalva: 0.85, tono: ['#28466a', '#f1ece0'], tonoF: [0.15, 0.05], papel: ['#e8ecef', '#13253a'], papelF: 0, bruma: ['#7f9fbf', '#d6ecf3'], brumaD: [50, 560], brumaF: 0.3, sel: [0.14, 0.38, 0.6], vin: 0.14 }
};

export class Acabado {
  constructor(render, { calidad = 'media', activo = true, firma = 'run-city', fx = 0 } = {}) {
    this.r = render; this.activo = !!(activo && calidad !== 'baja' && render.capabilities.isWebGL2); this.tinta = 1; this.fx = 0;
    /* lo que llena quien dibuja: el piso del foco, el jugador (y a cuántos metros de él no hay desenfoque), los postes prendidos y el sol */
    this.piso = 0; this.jug = new THREE.Vector4(0, 0, 0, 2.4); this.lamparas = []; this.sol = null;
    if (!this.activo) return;
    const flotante = render.extensions.has('EXT_color_buffer_half_float') || render.extensions.has('EXT_color_buffer_float');
    const dt = new THREE.DepthTexture(2, 2); dt.type = THREE.UnsignedIntType;
    this.rt = new THREE.WebGLRenderTarget(2, 2, { type: flotante ? THREE.HalfFloatType : THREE.UnsignedByteType, samples: calidad === 'alta' ? 4 : 2, depthTexture: dt });
    this.mat = new THREE.ShaderMaterial({
      uniforms: { tColor: { value: this.rt.texture }, tDepth: { value: dt }, uTexel: { value: new THREE.Vector2(0.5, 0.5) }, uNear: { value: 0.5 }, uFar: { value: 2000 }, uTinta: { value: 1 }, uOrto: { value: 0 }, uEsc: { value: 140 }, uDia: { value: 1 },
        uTintaC: { value: new THREE.Vector3() }, uTintaF: { value: new THREE.Vector3() }, uColor: { value: new THREE.Vector4() }, uLuz: { value: new THREE.Vector3() }, uSombra: { value: new THREE.Vector3() },
        uBrumaA: { value: new THREE.Vector3() }, uBrumaB: { value: new THREE.Vector3() }, uBrumaD: { value: new THREE.Vector3() }, uSel: { value: new THREE.Vector3() },
        uSombraC: { value: new THREE.Vector3() }, uLuzC: { value: new THREE.Vector3() }, uPapel: { value: new THREE.Vector3() }, uNegro: { value: new THREE.Vector3() }, uTono: { value: new THREE.Vector3() },
        uG0: { value: new THREE.Vector3() }, uG1: { value: new THREE.Vector3() }, uG2: { value: new THREE.Vector3() }, uG3: { value: new THREE.Vector3() }, uGrad: { value: new THREE.Vector2() }, uPoster: { value: new THREE.Vector2() } },
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FRAG, depthTest: false, depthWrite: false, toneMapped: false   // la curva ACES la pone el pase, no three.js
    });
    const lienzo = mat => { const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat), e = new THREE.Scene(); q.frustumCulled = false; e.add(q); return e; };
    Object.assign(this.mat.uniforms, { uExp: { value: 1 }, uEtS: { value: new THREE.Vector3(1, 1, 1) }, uEtL: { value: new THREE.Vector3(1, 1, 1) } });
    this.fx = flotante && fx > 0 ? fx : 0; this.mov = 0.55;
    if (this.fx) this._ponerLuz(lienzo);
    this.escena = lienzo(this.mat); this.cam = new THREE.Camera();
    this.ponerFirma(firma);
  }
  _ponerLuz(lienzo) {
    const alta = this.fx > 1, T = THREE, op = { type: T.HalfFloatType, depthBuffer: false, magFilter: T.LinearFilter }, N = alta ? 10 : 6;
    this.rtL = new T.WebGLRenderTarget(2, 2, { ...op, minFilter: T.LinearFilter }); this.rtB = new T.WebGLRenderTarget(2, 2, { ...op, minFilter: T.LinearMipmapLinearFilter, generateMipmaps: true });
    this.rtB2 = new T.WebGLRenderTarget(2, 2, { ...op, minFilter: T.LinearFilter });
    const dt = this.rt.depthTexture, m4 = () => ({ value: new T.Matrix4() }), PI = m4(), P = m4(), CW = m4(), aire = { value: LUZ.aire }, ruido = { value: LUZ.ruido };
    this.uL = { tDepth: { value: dt }, tSombra: { value: null }, tRuido: ruido, uPI: PI, uP: P, uCW: CW, uSM: m4(), uTexD: { value: new T.Vector2() }, uHaySombra: { value: 0 }, uPiso: { value: 0 }, uAire: aire, uLamp: { value: Array.from({ length: N }, () => new T.Vector4()) }, uNL: { value: 0 }, uFar: this.mat.uniforms.uFar };
    const quieto = { depthTest: false, depthWrite: false, blending: T.NoBlending };
    this.escL = lienzo(new T.ShaderMaterial({ uniforms: this.uL, defines: { N_AO: alta ? 10 : 6, N_RAYO: alta ? 12 : 6, N_LAMP: N }, vertexShader: VERT, fragmentShader: LUZ_FRAG, ...quieto }));
    this.escB = lienzo(new T.ShaderMaterial({ uniforms: { tColor: { value: this.rt.texture }, uTexel: this.mat.uniforms.uTexel, uUmbral: this.uUmbral = { value: 0.9 } }, vertexShader: VERT, fragmentShader: BRILLO_FRAG, ...quieto }));
    const texL = { value: new T.Vector2() }; this.escA = lienzo(new T.ShaderMaterial({ uniforms: { tBrillo: { value: this.rtB.texture }, uTexL: texL }, vertexShader: VERT, fragmentShader: ANCHOS_FRAG, ...quieto }));
    Object.assign(this.mat.uniforms, { uFx: { value: 1 }, tLuz: { value: this.rtL.texture }, tBrillo: { value: this.rtB2.texture }, tPano: LUZ.uCielo, tRuido: ruido, uTexL: texL, uPI: PI, uP: P, uCW: CW, uPrevVP: m4(), uJug: { value: this.jug }, uMov: { value: 0 }, uSol: { value: LUZ.sol }, uAire: aire, uSolC: { value: LUZ.solC }, uHor: { value: LUZ.horizonte } });
    this.mat.defines = { RC_FX: 1, N_MOV: alta ? 7 : 4, N_REF: alta ? 14 : 8 }; this._vp = new T.Matrix4();
  }
  /* los pasos de la luz y del resplandor, con la escena ya dibujada */
  _luz(camara, W, H) {
    const r = this.r, u = this.uL, m = this.mat.uniforms, l = (a, k) => Math.max(1, Math.round(a / k)), wl = l(W, 2), hl = l(H, 2);
    if (this.rtL.width !== wl || this.rtL.height !== hl) { this.rtL.setSize(wl, hl); this.rtB.setSize(l(W, 4), l(H, 4)); this.rtB2.setSize(l(W, 4), l(H, 4)); u.uTexD.value.set(1.5 / W, 1.5 / H); m.uTexL.value.set(1 / wl, 1 / hl); }
    u.uPI.value.copy(camara.projectionMatrixInverse); u.uP.value.copy(camara.projectionMatrix); u.uCW.value.copy(camara.matrixWorld); u.uPiso.value = this.piso;
    const s = this.sol && this.sol.castShadow && this.sol.shadow, map = s && s.map && s.map.texture; u.uHaySombra.value = map && LUZ.aire.w < 0.6 ? 1 : 0; if (map) { u.tSombra.value = map; u.uSM.value.copy(s.matrix); }
    const c = camara.position; let n = 0; if (LUZ.aire.w > 0.05) for (const q of this.lamparas) { if (n >= u.uLamp.value.length) break; const dx = q[0] - c.x, dz = q[2] - c.z; u.uLamp.value[n++].set(q[0], q[1] - MUNDO_CURVO * (dx * dx + dz * dz), q[2], q[3] * LUZ.aire.w); } u.uNL.value = n;
    r.setRenderTarget(this.rtL); r.render(this.escL, this.cam); this.uUmbral.value = 1.15 - 0.6 * LUZ.aire.w; r.setRenderTarget(this.rtB); r.render(this.escB, this.cam); r.setRenderTarget(this.rtB2); r.render(this.escA, this.cam);
    /* el movimiento: la cámara de este cuadro contra la del anterior; en un salto (otro sitio), no hay */
    const vp = this._vp2 || (this._vp2 = new THREE.Matrix4()); vp.multiplyMatrices(camara.projectionMatrix, camara.matrixWorldInverse); const t = performance.now(), dt = t - (this._tVP || 0);
    m.uMov.value = this._tVP && dt < 120 && this._cAnt.distanceTo(c) < 12 ? this.mov * Math.min(1, 33 / Math.max(dt, 8)) : 0; m.uPrevVP.value.copy(this._vp); this._vp.copy(vp); this._tVP = t; (this._cAnt || (this._cAnt = new THREE.Vector3())).copy(c);
  }
  /* la firma del juego (FIRMAS); una que no existe deja la de Run City */
  ponerFirma(nombre) {
    const f = FIRMAS[nombre] || FIRMAS['run-city']; this.firma = FIRMAS[nombre] ? nombre : 'run-city';
    if (!this.mat) return;
    const u = this.mat.uniforms;
    u.uTintaC.value.set(...hex(f.tinta)); u.uTintaF.value.set(f.fuerza, f.propia, f.grosor);
    u.uColor.value.set(f.sat, f.con, f.gamma, f.vin); u.uLuz.value.set(...f.luz); u.uSombra.value.set(...f.sombra);
    u.uBrumaA.value.set(...hex(f.bruma[0])); u.uBrumaB.value.set(...hex(f.bruma[1])); u.uBrumaD.value.set(f.brumaD[0], f.brumaD[1], f.brumaF);
    u.uSel.value.set(...f.sel); u.uSombraC.value.set(...hex(f.tono[0])); u.uLuzC.value.set(...hex(f.tono[1])); u.uPapel.value.set(...hex(f.papel[0])); u.uNegro.value.set(...hex(f.papel[1]));
    u.uTono.value.set(f.tonoF[0], f.tonoF[1], f.papelF);
    for (let k = 0; k < 4; k++) u['uG' + k].value.set(...hex(f.grad[k])); u.uGrad.value.set(f.gradF, f.gradSalva); u.uPoster.value.set(...(f.poster || [0, 0]));
  }
  tam() { }   /* el tamaño sale del lienzo en cada cuadro */
  /* dibuja la escena con el acabado (la tinta usa el cerca y el lejos de la cámara; en una cámara paralela, la profundidad es lineal).
     tinta: cuánta tinta en este cuadro (por omisión, this.tinta) */
  dibujar(escena, camara, tinta = this.tinta) {
    const r = this.r;
    if (!this.activo || !(camara.isPerspectiveCamera || camara.isOrthographicCamera)) { LUZ.post.x = 0; r.render(escena, camara); return; }
    const W = r.domElement.width, H = r.domElement.height;
    if (this.rt.width !== W || this.rt.height !== H) { this.rt.setSize(W, H); this.mat.uniforms.uTexel.value.set(1 / W, 1 / H); }
    const u = this.mat.uniforms; u.uNear.value = camara.near; u.uFar.value = camara.far; u.uTinta.value = tinta; u.uOrto.value = camara.isOrthographicCamera ? 1 : 0;
    /* cuánto es de día, por el color del horizonte (la bruma de la escena, que sigue la hora en los tres juegos): de noche, la bruma
       de la firma se apaga */
    const h = escena.fog?.color; u.uDia.value = h ? Math.min(1, Math.max(0, (0.2126 * h.r + 0.7152 * h.g + 0.0722 * h.b - 0.03) / 0.27)) : 1;
    /* las cuentas del cuadro (render.info: llamadas de dibujo y triángulos, que leen el diagnóstico y las pruebas): las de la escena,
       como las cuenta three.js (reinicia después del pase de las sombras, que no entra), más la del pase. Sin esto, el render() del
       pase las reiniciaba y quedaban en una llamada */
    const prev = r.getRenderTarget(), info = r.info, auto = info.autoReset;
    LUZ.post.x = this.fx ? 1 : 0;
    r.setRenderTarget(this.rt); r.render(escena, camara);
    info.autoReset = false; const sb = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    try { if (this.fx) this._luz(camara, W, H); r.setRenderTarget(prev); r.render(this.escena, this.cam); } finally { info.autoReset = auto; r.shadowMap.autoUpdate = sb; }
    this._medir();
    if (this._aDirecto) this._prepararDirecto(escena, camara);
  }
  /* (22‑dic, Fase 3) lo que la portada no muestra (la gente, la calle viva, la lluvia, las estrellas, la utilería…) armaba su programa
     de sombreado el primer cuadro en que aparecía, ya jugando: un tirón por cada cosa nueva. Mientras se ve la portada, se piden todos
     de una vez, con el mismo lienzo con que se dibujan (el del acabado o la pantalla): se prende un instante lo oculto, se piden
     (en paralelo si el navegador tiene KHR_parallel_shader_compile) y se vuelve a ocultar en el mismo paso, sin dibujar nada.
     Devuelve cuántos materiales pidió */
  precalentar(escena, camara) {
    const r = this.r, ocultos = [];
    escena.traverse(o => { if (!o.visible) { ocultos.push(o); o.visible = true; } });
    const prev = r.getRenderTarget(); let n = 0;
    try {
      r.setRenderTarget(this.activo && this.rt ? this.rt : null);
      n = r.compile(escena, camara)?.size ?? 0;
    } catch { n = 0; }
    finally { r.setRenderTarget(prev); for (const o of ocultos) o.visible = false; }
    return n;
  }
  /* (14‑dic, A8) dibujar directo cambia el programa de sombreado de cada material (la pantalla va en sRGB y el lienzo del acabado en
     lineal), y armarlos todos en el cuadro del cambio era el tirón más largo de la sesión (unos 600 ms a CPU 4×, 22 programas). Ahora
     se piden antes (render.compile con la pantalla de destino) y se sigue con el acabado mientras el navegador los arma aparte
     (KHR_parallel_shader_compile): se apaga cuando estén listos, o a los 3 s. Sin esa extensión, se espera 1 s, que es lo que tarda */
  _prepararDirecto(escena, camara) {
    const r = this.r, t = performance.now();
    if (!this._listos) {
      const prev = r.getRenderTarget(); r.setRenderTarget(null);
      try { this._listos = [...r.compile(escena, camara)].map(m => r.properties.get(m).currentProgram).filter(p => p?.isReady); }
      catch { this._listos = []; } finally { r.setRenderTarget(prev); }
      this._tListos = t; return;
    }
    const espera = t - this._tListos;
    if (r.extensions.has('KHR_parallel_shader_compile') ? espera < 3000 && !this._listos.every(p => p.isReady()) : espera < 1000) return;
    this.activo = false; this.rt.dispose(); this.paso = 'directo'; this._aDirecto = false; this._listos = null;
  }
  /* (9‑dic, la flexibilidad y la R10 del plan: «nada se siente lento») el acabado se acomoda al teléfono. Si el cuadro típico (la
     mediana de una ventana de 2 s) pasa de 45 ms, primero suelta los pasos de la luz, después el antialias y, si sigue lento, se apaga y se dibuja directo, como en
     la calidad baja. No vuelve en la sesión (así no titila). La carga (los primeros 3 s) y las pausas largas (la pestaña oculta) no
     cuentan. this.paso dice en qué va: 'completo', 'sin pasos de luz', 'sin antialias' o 'directo' */
  _medir() {
    const t = performance.now();
    if (this._t0 === undefined) { this._t0 = this._t = t; this._v = []; this.paso = 'completo'; return; }
    const dt = t - this._t; this._t = t;
    if (!this.activo || dt > 1000 || t - this._t0 < 3000) return;
    const v = this._v; v.push(dt); let suma = 0; for (const x of v) suma += x;
    if (suma < 2000 || v.length < 12) return;
    v.sort((x, y) => x - y); const mediana = v[v.length >> 1]; v.length = 0;
    if (mediana <= (this.fx ? 36 : 45)) return;
    /* lo primero que suelta son los pasos de la luz (sin recompilar nada: es un interruptor); la tinta y el color se quedan */
    if (this.fx) { this.fx = 0; this.mat.uniforms.uFx.value = 0; this.rtL.dispose(); this.rtB.dispose(); this.rtB2.dispose(); this.paso = 'sin pasos de luz'; return; }
    if (this.rt.samples > 0) { this.rt.samples = 0; this.rt.dispose(); this.paso = 'sin antialias'; }
    else this._aDirecto = true;   // (14‑dic, A8) se apaga cuando sus sombreadores para la pantalla estén listos (_prepararDirecto)
  }
}
