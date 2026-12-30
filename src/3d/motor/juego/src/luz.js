/* La luz del valle: lo que todos los materiales de la ciudad comparten para verse como cosas de verdad, sin perder el dibujo de EnCicla
   (la tinta, las bandas y el color de la tarde los pone después acabado.js).
   La ciudad se arma con materiales Lambert, baratos en un celular. Aquí no se cambian uno por uno: se amplía el sombreado que comparten,
   una sola vez, antes de que se compile el primero (instalarLuz). Cada material dice de qué está hecho con unas variables:
     rcRug   rugosidad (0 espejo, 1 tiza)            rcF0    cuánto refleja de frente
     rcOcl   oclusión propia (juntas, vanos)         rcHoja  cuánto deja pasar la luz (hojas, pasto, piel)
     rcRefl  cuánto espeja el plano (agua, charcos)  rcMicro la inclinación fina de la superficie (el mapa de normales)
   y el sombreado pone lo demás: el brillo del sol con su rugosidad (GGX), el reflejo del cielo (cielo.js), la luz que atraviesa
   las hojas, el borde encendido a contraluz, la sombra de las nubes que pasan, el piso mojado cuando llueve y la sombra suave, que se
   abre con la distancia a lo que la hace. Las texturas se calculan al arrancar: no hay archivos.
   Con la calidad baja queda el borde a contraluz y las hojas, que no cuestan. */
import { THREE } from './motor.js';

/* un valor que comparten todos los materiales: three.js copia los uniformes de cada material, y el que al copiarse se devuelve a sí mismo
   queda compartido (como RC_CURVA en motor.js) */
const comun = v => { v.clone = function () { return this; }; return v; };
export const LUZ = {
  nivel: 0,
  sol: comun(new THREE.Vector4(0.2, 0.9, 0.35, 1)),      // hacia dónde está el sol (o la luna) y cuánta luz directa hay (0 a 1)
  aire: comun(new THREE.Vector4(0, 0, 0.35, 0)),         // el reloj en segundos, cuánto está mojado, cuántas nubes hay y cuánto es de noche
  arriba: comun(new THREE.Color('#4f9ad8')), horizonte: comun(new THREE.Color('#dfe7d9')), solC: comun(new THREE.Color('#fff3d6')),
  post: comun(new THREE.Vector2(0, 0)),                  // x: el acabado puede poner los reflejos del plano (1) o no (0)
  ruido: null, cielo: null, relieve: null
};

/* ruido procedural que se repite sin costura */
function valor(sem) { const t = new Float32Array(256 * 256); let a = sem >>> 0 || 1; for (let i = 0; i < t.length; i++) { a = (Math.imul(a ^ (a >>> 15), 2246822519) + 0x9E3779B9) >>> 0; t[i] = a / 4294967296; } return t; }
const suave = t => t * t * t * (t * (t * 6 - 15) + 10);
export function ruidoTeja(tabla, x, y, P) {
  const xi = Math.floor(x), yi = Math.floor(y), u = suave(x - xi), v = suave(y - yi), q = (a, b) => tabla[(((b % P) + P) % P) * 256 + (((a % P) + P) % P)];
  const a = q(xi, yi), b = q(xi + 1, yi), c = q(xi, yi + 1), d = q(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const montes = (T, u, v, P, n, g = 0.5) => { let s = 0, a = 1, t = 0; for (let k = 0; k < n; k++) { s += a * ruidoTeja(T, u * P, v * P, P); t += a; a *= g; P *= 2; } return s / t; };
/* la distancia al punto más cercano y al segundo de una red de celdas (la telaraña de luz del agua, las piedras) */
function celdas(T, u, v, P) {
  const x = u * P, y = v * P, xi = Math.floor(x), yi = Math.floor(y); let d1 = 9, d2 = 9;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const a = ((xi + i) % P + P) % P, b = ((yi + j) % P + P) % P, px = xi + i + T[b * 256 + a], py = yi + j + T[(b + 97) * 256 + a + 31], d = Math.hypot(px - x, py - y); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
  return [d1, d2];
}
/* rojo: nubes y manchas · verde: telaraña de luz · azul: grano fino · alfa: olas chicas */
function texturaRuido(N) {
  const T = valor(77), d = new Uint8Array(N * N * 4), b = v => Math.max(0, Math.min(255, Math.round(v * 255)));
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = i / N, v = j / N, o = (j * N + i) * 4, [d1, d2] = celdas(T, u, v, 9);
    d[o] = b((montes(T, u, v, 4, 5) - 0.2) / 0.6); d[o + 1] = b(Math.pow(1 - Math.min(1, (d2 - d1) * 1.25), 3)); d[o + 2] = b(montes(T, u, v, 32, 2)); d[o + 3] = b(montes(T, u + 0.37, v + 0.11, 11, 3));
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return comun(t);
}
/* de una altura (0 a 1) a su mapa: inclinación en x, en y, rugosidad y oclusión. La oclusión sale de cuánto se hunde cada punto respecto
   a lo que lo rodea */
export function relieveDe(alt, rug, N, fuerza, d, o0) {
  const q = (i, j) => alt[((j + N) % N) * N + ((i + N) % N)], b = v => Math.max(0, Math.min(255, Math.round(v * 255)));
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const o = o0 + (j * N + i) * 4, c = alt[j * N + i], l = q(i - 1, j), r = q(i + 1, j), a = q(i, j + 1), z = q(i, j - 1), m = (l + r + a + z + q(i - 3, j) + q(i + 3, j) + q(i, j + 3) + q(i, j - 3)) / 8;
    d[o] = b(0.5 + (l - r) * fuerza); d[o + 1] = b(0.5 + (z - a) * fuerza); d[o + 2] = b(rug[j * N + i]); d[o + 3] = b(1 - Math.max(0, m - c) * 2.4);
  }
}
export function arregloRelieve(d, N, capas) {
  const t = new THREE.DataArrayTexture(d, N, N, capas); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 2; t.needsUpdate = true; return t;
}
/* el suelo, por capas: 0 asfalto (3 m), 1 concreto con sus baldosas de 40 cm (1,6 m), 2 pasto y tierra (2,4 m), 3 pintura y ciclorruta (2 m) */
function texturaRelieve(N) {
  const T = valor(1913), d = new Uint8Array(N * N * 4 * 4), alt = new Float32Array(N * N), rug = new Float32Array(N * N);
  const capas = [
    (u, v) => { const [p] = celdas(T, u, v, 40), g = montes(T, u, v, 5, 3); return [0.55 * (1 - Math.min(1, p * 1.5)) + 0.3 * g, 0.92 - 0.06 * g]; },
    (u, v) => { const a = (u * 4) % 1, b = (v * 4) % 1, j = Math.min(a, 1 - a, b, 1 - b), s = ruidoTeja(T, Math.floor(u * 4), Math.floor(v * 4), 4); return [Math.min(1, j / 0.06) * (0.75 + 0.2 * s) + 0.12 * montes(T, u, v, 24, 2), 0.74 + 0.12 * s]; },
    (u, v) => { const h = montes(T, u, v * 0.5 + Math.sin(u * 6.283) * 0.02, 28, 2); return [0.35 * montes(T, u, v, 5, 3) + 0.65 * h, 0.95 - 0.1 * h]; },
    (u, v) => { const g = montes(T, u, v, 40, 2); return [0.4 * g, 0.62 + 0.14 * g]; }];
  capas.forEach((f, k) => { for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const [a, r] = f(i / N, j / N); alt[j * N + i] = a; rug[j * N + i] = r; } relieveDe(alt, rug, N, k === 1 ? 0.9 : 0.75, d, k * N * N * 4); });
  return comun(arregloRelieve(d, N, 4));
}

/* dónde cae una dirección en la panorámica del cielo: el horizonte, donde están los cerros y los reflejos, ocupa más */
export const GLSL_PANO = `vec2 rcPano(vec3 d){ return vec2(atan(d.z, d.x) * 0.15915494 + 0.5, 0.5 + 0.5 * sign(d.y) * sqrt(abs(d.y))); }`;

const PARS = `
uniform vec4 rcSol; uniform vec4 rcAire; uniform vec3 rcArriba; uniform vec3 rcHorizonte; uniform vec2 rcPost;
float rcRug = 0.88; float rcF0 = 0.035; float rcOcl = 1.0; float rcHoja = 0.0; float rcRefl = 0.0; float rcBorde = 1.0; vec3 rcMicro = vec3(0.0);
#ifdef RC_LUZ
uniform sampler2D rcRuido; uniform sampler2D rcCielo; uniform mediump sampler2DArray rcRelieve;
${GLSL_PANO}
#endif
float rcP5(float x){ float q = x * x; return q * q * x; }
vec3 rcAlMundo(vec3 v){ return (vec4(v, 0.0) * viewMatrix).xyz; }
`;
const DIRECTA = `void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float nl = dot( geometryNormal, directLight.direction ); vec3 luz = directLight.color;
	/* la luz atraviesa las hojas y la piel: envuelve el borde de la sombra y, a contraluz, sale por el otro lado más saturada */
	float env = rcHoja * 0.45, cara = saturate( ( nl + env ) / ( 1.0 + env ) );
	reflectedLight.directDiffuse += cara * luz * BRDF_Lambert( material.diffuseColor );
	if ( rcHoja > 0.01 ) { float tz = saturate( dot( geometryViewDir, - normalize( directLight.direction + geometryNormal * 0.35 ) ) ), tras = tz * tz * tz + 0.22 * saturate( - nl );
		reflectedLight.directDiffuse += tras * rcHoja * luz * material.diffuseColor * material.diffuseColor * vec3( 1.25, 1.1, 0.6 ) * 0.55; }
#ifdef RC_LUZ
	/* el brillo del sol según la rugosidad (GGX) */
	if ( nl > 0.0 && rcRug < 0.86 ) {
		vec3 h = normalize( directLight.direction + geometryViewDir ); float nh = saturate( dot( geometryNormal, h ) ), vh = saturate( dot( geometryViewDir, h ) ), nv = saturate( dot( geometryNormal, geometryViewDir ) ) + 0.05;
		float a = rcRug * rcRug, a2 = a * a + 0.0004, q = nh * nh * ( a2 - 1.0 ) + 1.0, D = a2 / ( PI * q * q ), k = a * 0.5 + 0.02, G = 0.25 / ( ( nl * ( 1.0 - k ) + k ) * ( nv * ( 1.0 - k ) + k ) );
		reflectedLight.directSpecular += luz * nl * min( D * G, 14.0 ) * ( rcF0 + ( 1.0 - rcF0 ) * rcP5( 1.0 - vh ) ); }
#endif
}`;
/* la superficie: se decide después de leer su color y antes de alumbrarla */
const SUPERFICIE = `
	vec3 rcN = rcAlMundo( normal ), rcV = rcAlMundo( normalize( vViewPosition ) );
#ifdef RC_LUZ
	vec3 rcP = cameraPosition - rcAlMundo( vViewPosition ) * 1.0;
	/* lo mojado: el piso se oscurece y brilla, y el agua se junta en las partes bajas del ruido */
	if ( rcAire.y > 0.01 && rcRefl < 0.01 ) {
		float plano = smoothstep( 0.6, 0.95, rcN.y ), ch = smoothstep( 0.52, 0.66, texture2D( rcRuido, rcP.xz / 23.0 ).r ) * plano * ( 1.0 - rcHoja );
		diffuseColor.rgb *= 1.0 - rcAire.y * ( 0.24 + 0.18 * ch ) * ( 0.35 + 0.65 * plano );
		rcRug = mix( rcRug, mix( 0.5, 0.07, ch ), rcAire.y * ( 0.4 + 0.6 * plano ) ); rcMicro *= 1.0 - ch * rcAire.y; rcRefl = ch * rcAire.y * 0.75; rcF0 = mix( rcF0, 0.05, ch ); }
	if ( dot( rcMicro, rcMicro ) > 0.0 ) { normal = normalize( normal + ( viewMatrix * vec4( rcMicro, 0.0 ) ).xyz ); rcN = rcAlMundo( normal ); }
#endif
`;
/* después de la luz: el cielo reflejado, la oclusión y el borde a contraluz */
const SALIDA = `vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse * rcOcl + totalEmissiveRadiance;
	{ float nv = saturate( dot( normal, normalize( vViewPosition ) ) ), fr = rcP5( 1.0 - nv );
#ifdef RC_LUZ
	  outgoingLight += reflectedLight.directSpecular;
	  if ( rcRug < 0.8 ) { vec3 r = reflect( - rcV, rcN ); r.y = abs( r.y ) + 0.02;
	    vec3 c = textureLod( rcCielo, rcPano( normalize( r ) ), rcRug * 6.0 ).rgb;
	    outgoingLight += c * ( rcF0 + ( max( 1.0 - rcRug, rcF0 ) - rcF0 ) * fr ) * rcOcl * ( 1.0 - rcRefl * rcPost.x ); }
#endif
	  /* el borde encendido: el cielo que rodea la silueta, y el sol cuando está detrás */
	  if ( nv < 0.75 ) { float bo = 1.0 - nv; bo = bo * bo * bo * sqrt( bo ) * smoothstep( - 0.3, 0.6, rcN.y ) * rcBorde * ( 1.0 - 0.75 * rcAire.w );
	  float contra = saturate( - dot( rcV, rcSol.xyz ) * 0.5 + 0.5 ); contra *= contra; contra *= contra * rcSol.w;
	  outgoingLight += bo * ( mix( rcHorizonte, rcArriba, 0.35 ) * 0.16 + vec3( 1.0, 0.78, 0.46 ) * contra * 0.5 ) * ( 0.35 + diffuseColor.rgb ); } }`;

/* la sombra suave: el disco del sol visto desde el piso. Primero se busca quién tapa; mientras más lejos esté, más se abre el borde. Los
   puntos del disco vienen calculados: en cada píxel solo se giran, con un seno y un coseno para todos */
const disco = (n, f) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / n); return f(`vec2( ${(Math.cos(a) * r).toFixed(5)}, ${(Math.sin(a) * r).toFixed(5)} )`); }).join('\n');
const SOMBRA = nivel => { const n = nivel > 1 ? 9 : 5; return `#if defined( SHADOWMAP_TYPE_PCF )
			vec2 tx = vec2( 1.0 ) / shadowMapSize; float giro = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * 6.2831853, ab = 1.5; vec2 gi = vec2( cos( giro ), sin( giro ) ); mat2 mg = mat2( gi.x * tx.x, gi.y * tx.y, - gi.y * tx.x, gi.x * tx.y );
${nivel > 1 ? `			{ float sb = 0.0, nb = 0.0, z; ${disco(5, v => `z = unpackRGBAToDepth( texture2D( shadowMap, shadowCoord.xy + mg * ( ${v} * 7.0 ) ) ); if ( z < shadowCoord.z ) { sb += z; nb += 1.0; }`)}
			  if ( nb > 0.5 ) ab = clamp( ( shadowCoord.z - sb / nb ) * 120.0, 1.1, 6.0 ); }` : ''}
			shadow = 0.0; mg *= ab;
			${disco(n, v => `shadow += texture2DCompare( shadowMap, shadowCoord.xy + mg * ${v}, shadowCoord.z );`)}
			shadow /= ${n}.0;
		`; };
/* la curva de cine ACES (el ajuste de Narkowicz), con el gris medio en su sitio: las luces fuertes se doblan en vez de cortarse */
export const GLSL_ACES = `vec3 rcACES( vec3 x ) { x *= 0.82; vec3 y = clamp( ( x * ( 2.51 * x + 0.03 ) ) / ( x * ( 2.43 * x + 0.59 ) + 0.14 ), 0.0, 1.0 ); float l = dot( x, vec3( 0.2126, 0.7152, 0.0722 ) ), m = ( l * ( 2.51 * l + 0.03 ) ) / ( l * ( 2.43 * l + 0.59 ) + 0.14 ); return clamp( mix( y, x * ( m / max( l, 1e-4 ) ), 0.35 ), 0.0, 1.0 ); }`;

let puesta = false;
/* se llama una vez, antes de crear el primer material. nivel: 0 baja, 1 media, 2 alta */
export function instalarLuz(nivel = 1) {
  if (puesta) return LUZ; puesta = true; LUZ.nivel = nivel;
  const C = THREE.ShaderChunk, L = THREE.ShaderLib, def = nivel > 0 ? '#define RC_LUZ ' + nivel + '\n' : '';
  if (nivel > 0) { LUZ.ruido = texturaRuido(nivel > 1 ? 256 : 128); LUZ.relieve = texturaRelieve(nivel > 1 ? 256 : 128); }
  const U = { rcSol: { value: LUZ.sol }, rcAire: { value: LUZ.aire }, rcArriba: { value: LUZ.arriba }, rcHorizonte: { value: LUZ.horizonte }, rcPost: { value: LUZ.post } };
  if (nivel > 0) { U.rcRuido = { value: LUZ.ruido }; U.rcRelieve = { value: LUZ.relieve }; LUZ.uCielo = U.rcCielo = { value: null }; U.rcCielo.value = comun(new THREE.DataTexture(new Uint8Array([150, 180, 205, 255]), 1, 1)); U.rcCielo.value.needsUpdate = true; }
  for (const k of ['lambert', 'phong']) Object.assign(L[k].uniforms, U);
  const cambiar = (s, a, b) => { if (!s.includes(a)) throw new Error('luz.js: three.js cambió y ya no está «' + a.slice(0, 60) + '»'); return s.replace(a, () => b); };
  /* Lambert: la ciudad, la gente, los carros y las plantas */
  let f = L.lambert.fragmentShader;
  f = cambiar(f, '#include <common>', '#include <common>\n' + def + PARS);
  f = cambiar(f, '#include <lights_lambert_pars_fragment>', C.lights_lambert_pars_fragment.replace(/void RE_Direct_Lambert[\s\S]*?\n\}/, () => DIRECTA));
  /* lo verde deja pasar la luz: las copas, los arbustos y el pasto */
  f = cambiar(f, '#include <alphamap_fragment>', '\trcHoja = max( rcHoja, clamp( ( diffuseColor.g - max( diffuseColor.r, diffuseColor.b ) ) * 7.0, 0.0, 1.0 ) * 0.8 );\n#include <alphamap_fragment>');
  f = cambiar(f, '#include <lights_lambert_fragment>', SUPERFICIE + '#include <lights_lambert_fragment>');
  f = cambiar(f, 'vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;', SALIDA);
  f = cambiar(f, '#include <opaque_fragment>', '#include <opaque_fragment>\n#if defined( OPAQUE ) && defined( RC_LUZ )\n\tgl_FragColor.a = 1.0 - rcRefl * rcPost.x;\n#endif');
  L.lambert.fragmentShader = f;
  L.phong.fragmentShader = cambiar(L.phong.fragmentShader, '#include <common>', '#include <common>\n' + def + PARS);
  if (nivel > 0) {
    /* la sombra de las nubes: la misma capa de nubes del cielo, corrida por el viento */
    const antes = 'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]';
    if (C.lights_fragment_begin.includes(antes)) C.lights_fragment_begin = C.lights_fragment_begin.replace(antes, `#ifdef RC_LUZ
		{ vec3 nubeP = cameraPosition - rcAlMundo( vViewPosition ); float nb = texture2D( rcRuido, ( nubeP.xz + rcSol.xz * 60.0 ) / 620.0 + rcAire.x * vec2( 0.0031, 0.0012 ) ).r;
		  directLight.color *= 1.0 - 0.5 * smoothstep( 0.78 - rcAire.z * 0.55, 1.02 - rcAire.z * 0.45, nb ); }
		#endif
		` + antes);
    C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace(/#if defined\( SHADOWMAP_TYPE_PCF \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \))/, () => SOMBRA(nivel));
  }
  C.tonemapping_pars_fragment = cambiar(C.tonemapping_pars_fragment, 'vec3 CustomToneMapping( vec3 color ) { return color; }', GLSL_ACES + '\nvec3 CustomToneMapping( vec3 color ) { return rcACES( color * toneMappingExposure ); }');
  return LUZ;
}
