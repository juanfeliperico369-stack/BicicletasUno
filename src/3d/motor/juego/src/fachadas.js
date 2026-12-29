/* Las superficies de la ciudad de Medellín, dibujadas al arrancar en una sola textura por capas (sin archivos ni llamadas de más):
   las fachadas de cada época y barrio, y lo que se ve desde arriba (la teja, la plancha y el zinc). Cada capa cubre 12,8 m de ancho
   por 12,4 m de alto: cuatro columnas de 3,2 m y cuatro pisos de 3,1 m, con la ventana en el centro de su columna.
   Color: multiplica al del edificio. Alfa: 0 es muro (toma el color del edificio); 0,5 es lo que tiene color propio (el vidrio, el
   aluminio, el concreto a la vista); 1 es una ventana que se prende de noche. El número de cada capa es CAPA (arquitectura.js). */
import { THREE } from './motor.js';
import { LUZ, relieveDe, arregloRelieve } from './luz.js';
import { CAPA } from '../../comun/modelos/arquitectura.js';

const NC = Object.keys(CAPA).length;

export function texturaCiudad(N = 512) {
  const M = N / 12.8, H = 12.4, KY = N / H, datos = new Uint8Array(N * N * 4 * NC);
  const lienzo = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c.getContext('2d', { willReadFrequently: true }); };
  const x = lienzo(), m = lienzo();
  let sem = 7; const azar = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
  /* en metros desde la esquina de abajo a la izquierda; modo: 0 muro, 1 color propio, 2 se prende de noche, null solo tiñe */
  const caja = (px, py, w, h, color, modo = 0) => {
    const X = px * M, Y = N - (py + h) * KY, W = Math.max(1, w * M), A = Math.max(1, h * KY);
    x.fillStyle = color; x.fillRect(X, Y, W, A);
    if (modo !== null) { const g = modo * 127.5 | 0; m.fillStyle = `rgb(${g},${g},${g})`; m.fillRect(X, Y, W, A); }
  };
  const VIDRIOS = ['#5f7886', '#6b8796', '#546b78', '#7a96a4'], ALUMINIO = '#d9dcdc', CONCRETO = '#b4b0a6';
  const fondo = c => caja(0, 0, 12.8, H, c, 0);
  const celdas = f => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) f(i * 3.2, j * 3.1, i, j); };
  /* el ladrillo a la vista: hiladas de 7,5 cm y ladrillos de 25 cm trabados, cada uno con su tono, y la junta más clara */
  const ladrillo = (alto = 0.125, largo = 0.32) => {
    fondo('#f3ede6'); let f = 0;
    for (let y = 0; y < H; y += alto, f++) for (let u = f % 2 ? -largo / 2 : 0; u < 12.8; u += largo) { const t = 214 + azar() * 38 | 0; caja(u, y, largo - 0.03, alto - 0.03, `rgb(${t},${t - 5},${t - 9})`, 0); }
  };
  /* el pañete: manchas suaves de lluvia que bajan desde cada losa */
  const panete = () => { fondo('#f4f2ee'); for (let k = 0; k < 90; k++) caja(azar() * 12.8, azar() * H, 0.05 + azar() * 0.5, 0.4 + azar() * 1.4, `rgba(70,64,56,${0.02 + azar() * 0.035})`, null); };
  /* el vidrio, con el reflejo del cielo en diagonal y, a veces, la cortina adentro */
  const vidrio = (px, py, w, h, prende = 0.42) => {
    const on = azar() < prende; caja(px, py, w, h, VIDRIOS[azar() * 4 | 0], on ? 2 : 1);
    caja(px, py + h * 0.55, w, h * 0.45, 'rgba(200,224,236,0.34)', null);
    if (azar() < 0.38) { const c = azar() * w * 0.5; caja(px, py, w * 0.18 + c * 0.4, h, 'rgba(236,228,212,0.5)', null); }
  };
  /* la ventana corrediza de aluminio: su marco, sus dos naves y el alféizar de concreto con su sombra */
  const corrediza = (px, py, w, h, marco = ALUMINIO, prende) => {
    caja(px - 0.05, py + h, w + 0.1, 0.09, 'rgba(0,0,0,0.3)', null); caja(px - 0.05, py - 0.05, w + 0.1, h + 0.1, marco, 1);
    const n = w > 1.9 ? 3 : 2, a = w / n; for (let k = 0; k < n; k++) vidrio(px + k * a + 0.025, py + 0.025, a - 0.05, h - 0.05, prende);
    caja(px - 0.12, py - 0.15, w + 0.24, 0.1, '#cfcabf', 1); caja(px - 0.1, py - 0.27, w + 0.2, 0.12, 'rgba(0,0,0,0.16)', null);
  };
  const reja = (px, py, w, h, c) => { for (let u = 0; u <= w; u += 0.2) caja(px + u, py, 0.03, h, c, 1); for (const k of [0, 0.5, 1]) caja(px, py + k * (h - 0.04), w, 0.04, c, 1); };
  const pinta = {
    /* los apartamentos de ladrillo de Laureles, Belén y Envigado: la losa a la vista y ventanas corredizas anchas */
    ladrillo() { ladrillo(); celdas((u, v) => { caja(u, v, 3.2, 0.2, CONCRETO, 1); caja(u, v + 0.2, 3.2, 0.03, 'rgba(0,0,0,0.2)', null); corrediza(u + 0.65, v + 0.95, 1.9, 1.45); }); },
    /* el mismo ladrillo, sin ventanas: las plantas bajas */
    muro() { ladrillo(); },
    /* la ladera: el bloque de ladrillo hueco sin revocar entre las columnas y las vigas de concreto, y ventanas pequeñas con reja */
    ladera() {
      ladrillo(0.21, 0.4);
      const REJAS = ['#ece9e1', '#2f4a3c', '#3a3a3c', '#8c2f28'];
      celdas((u, v, i, j) => {
        caja(u, v, 3.2, 0.26, '#a5a199', 1); caja(u + 3.02, v, 0.36, 3.1, '#a5a199', 1); if (!i) caja(0, v, 0.18, 3.1, '#a5a199', 1);
        const r = azar(); if (r < 0.14) return;
        if (r < 0.5) caja(u + 0.75, v + 0.75, 1.75, 1.75, ['#dfe3da', '#c9d8e0', '#ead9b4', '#d9c1b4'][(i + j) % 4], 1);   // el pedazo que sí alcanzaron a pintar
        corrediza(u + 0.95, v + 1, 1.3, 1.2, '#c9c9c4', 0.5); if (azar() < 0.75) reja(u + 0.95, v + 1, 1.3, 1.2, REJAS[azar() * 4 | 0]);
      });
    },
    /* la casa revocada y pintada: el marco claro, la reja y la gotera */
    revoque() { panete(); celdas((u, v) => { caja(u, v, 3.2, 0.12, 'rgba(0,0,0,0.13)', null); caja(u + 0.72, v + 0.78, 1.76, 1.66, '#ffffff', 0); corrediza(u + 0.85, v + 0.92, 1.5, 1.35, '#efece4'); if (azar() < 0.45) reja(u + 0.85, v + 0.92, 1.5, 1.35, '#4a4d50'); }); },
    /* la torre de ladrillo de El Poblado: columnas de ladrillo y el balcón corrido con puertaventana y baranda de vidrio */
    balcones() {
      ladrillo();
      celdas((u, v, i) => {
        caja(u, v, 3.2, 0.24, '#d3cec3', 1);
        if (i % 2) { corrediza(u + 0.7, v + 0.95, 1.8, 1.45, '#3c4144'); return; }
        caja(u + 0.25, v + 0.24, 2.7, 2.55, '#4a3f3a', 1); caja(u + 0.25, v + 2.45, 2.7, 0.34, 'rgba(0,0,0,0.35)', null);   // el hondo del balcón, en sombra
        for (let k = 0; k < 3; k++) vidrio(u + 0.42 + k * 0.8, v + 0.24, 0.75, 2.2, 0.5);
        caja(u + 0.2, v + 0.24, 2.8, 0.95, 'rgba(176,208,214,0.62)', null); caja(u + 0.15, v + 1.17, 2.9, 0.06, '#e4e6e5', 1);
        if (azar() < 0.5) caja(u + 0.4 + azar() * 1.8, v + 0.24, 0.45, 0.6, '#4f7a43', 1);   // la mata
      });
    },
    /* la torre nueva: losas blancas corridas, vidrio de piso a techo y baranda de vidrio */
    torre() {
      fondo('#f6f5f1');
      celdas((u, v, i) => {
        caja(u, v, 3.2, 0.34, '#f4f2ec', 0); caja(u, v + 0.34, 3.2, 2.76, '#59676f', 1);
        for (let k = 0; k < 3; k++) vidrio(u + 0.04 + k * 1.06, v + 0.34, 1, 2.6, 0.45);
        caja(u, v + 2.8, 3.2, 0.3, 'rgba(0,0,0,0.32)', null); caja(u, v + 0.34, 3.2, 1, 'rgba(196,222,226,0.4)', null); caja(u, v + 1.32, 3.2, 0.05, '#e9ebea', 1);
        if (i === 3) { caja(u + 2.5, v, 0.7, 3.1, '#fbfaf6', 0); caja(u + 2.5, v, 0.05, 3.1, 'rgba(0,0,0,0.18)', null); }
      });
    },
    /* las oficinas de la Milla de Oro: muro cortina, con el antepecho opaco y los parales finos */
    cortina() {
      fondo('#8aa3ae');
      celdas((u, v) => { for (let k = 0; k < 2; k++) { const w = 1.6, t = azar(); caja(u + k * w, v, w, 0.85, `rgb(${104 + t * 20 | 0},${134 + t * 20 | 0},${148 + t * 20 | 0})`, 1); caja(u + k * w, v + 0.85, w, 2.25, `rgb(${128 + t * 44 | 0},${170 + t * 40 | 0},${190 + t * 36 | 0})`, azar() < 0.5 ? 2 : 1); caja(u + k * w, v + 1.9, w, 1.2, 'rgba(206,228,238,0.2)', null); caja(u + k * w, v, 0.06, 3.1, '#c3cdd1', 1); } caja(u, v + 0.82, 3.2, 0.05, '#c3cdd1', 1); caja(u, v, 3.2, 0.05, '#aab7bd', 1); });
    },
    /* la casona republicana y el art déco del Centro y Prado: vano alto con moldura, postigos de madera y balconcillo de hierro */
    republicana() {
      panete();
      const POSTIGO = ['#5b3a26', '#2f5a45', '#6b2f28', '#3f5870'][1];
      celdas((u, v) => {
        caja(u, v + 2.94, 3.2, 0.16, '#ffffff', 0); caja(u, v + 2.9, 3.2, 0.04, 'rgba(0,0,0,0.25)', null);
        for (const k of [0, 2.98]) caja(u + k, v, 0.22, 2.9, '#ffffff', 0); caja(u + 0.2, v, 0.03, 2.9, 'rgba(0,0,0,0.12)', null);
        caja(u + 0.82, v + 0.3, 1.56, 2.42, '#ffffff', 0); caja(u + 0.78, v + 0.24, 0.05, 2.5, 'rgba(0,0,0,0.16)', null);
        caja(u + 1, v + 0.36, 1.2, 2.2, POSTIGO, 1); vidrio(u + 1.27, v + 0.95, 0.66, 1.5, 0.45); caja(u + 1.58, v + 0.36, 0.04, 2.2, 'rgba(0,0,0,0.4)', null);
        for (let y = 0.5; y < 2.5; y += 0.14) { caja(u + 1.03, v + y, 0.2, 0.05, 'rgba(0,0,0,0.25)', null); caja(u + 1.97, v + y, 0.2, 0.05, 'rgba(0,0,0,0.25)', null); }
        reja(u + 0.85, v + 0.3, 1.5, 0.8, '#26282a');
      });
    },
    /* lo institucional: concreto a la vista con sus juntas, ventana corrida y parasoles verticales */
    concreto() {
      panete();
      celdas((u, v) => {
        caja(u, v, 0.03, 3.1, 'rgba(0,0,0,0.2)', null); caja(u, v + 0.9, 3.2, 0.03, 'rgba(0,0,0,0.2)', null); caja(u, v + 2.62, 3.2, 0.03, 'rgba(0,0,0,0.25)', null);
        caja(u, v + 1.02, 3.2, 1.52, '#59646a', 1); for (let k = 0; k < 2; k++) vidrio(u + 0.05 + k * 1.6, v + 1.06, 1.5, 1.44, 0.5);
        for (let k = 0; k < 4; k++) { caja(u + k * 0.8, v + 0.95, 0.16, 1.66, '#ebe8e0', 0); caja(u + k * 0.8 + 0.16, v + 1.02, 0.1, 1.52, 'rgba(0,0,0,0.28)', null); }
      });
    },
    /* el edificio comercial del Centro (los años 60 y 70): ventanería corrida sobre un panel de color, con sus aires acondicionados */
    centro() {
      panete();
      const PANEL = ['#8fb0b3', '#c7a873', '#9db08b', '#b3a294'];
      celdas((u, v, i, j) => {
        caja(u, v, 3.2, 0.22, '#c9c4b8', 0); caja(u + 0.3, v + 0.3, 2.6, 0.7, PANEL[j % 4], 1); corrediza(u + 0.3, v + 1.1, 2.6, 1.6, '#a9adad', 0.5);
        caja(u, v, 0.28, 3.1, '#ffffff', 0); caja(u + 0.28, v + 0.22, 0.06, 2.88, 'rgba(0,0,0,0.25)', null);
        if (azar() < 0.3) { caja(u + 1.9, v + 0.42, 0.8, 0.52, '#e6e6e0', 1); caja(u + 1.98, v + 0.5, 0.46, 0.36, '#8d9293', 1); }
      });
    },
    /* la teja de barro: canales a lo largo de la caída (v) y las hiladas, con su musgo y sus tejas cambiadas */
    teja() {
      fondo('#ded6cf');
      for (let u = 0; u < 12.79; u += 0.32) for (let y = 0; y < H; y += 0.4) { const t = 190 + azar() * 60 | 0, r = azar(); caja(u, y, 0.32, 0.4, r < 0.04 ? '#a3a58a' : r < 0.08 ? '#ffffff' : `rgb(${t},${t - 6},${t - 12})`, 0); caja(u, y, 0.32, 0.06, 'rgba(0,0,0,0.26)', null); }
      for (let u = 0; u < 12.79; u += 0.32) { caja(u, 0, 0.09, H, 'rgba(0,0,0,0.34)', null); caja(u + 0.17, 0, 0.07, H, 'rgba(255,255,255,0.28)', null); }
    },
    /* la plancha: concreto por paños, con sus juntas, los charcos secos y los parches de impermeabilizante */
    azotea() {
      fondo('#eceae6');
      for (let k = 0; k < 90; k++) { const a = 0.4 + azar() * 1.9; caja(azar() * 11, azar() * 10.5, a, a * (0.4 + azar() * 0.7), azar() < 0.6 ? `rgba(60,58,54,${0.015 + azar() * 0.03})` : 'rgba(255,255,255,0.09)', null); }
      for (let k = 0; k < 4; k++) { caja(k * 3.2, 0, 0.05, H, 'rgba(0,0,0,0.24)', null); caja(0, k * 3.1, 12.8, 0.05, 'rgba(0,0,0,0.24)', null); }
      caja(3.6, 6.6, 1.5, 1.1, 'rgba(150,84,60,0.09)', null);
    },
    /* la lámina de zinc: la onda, los traslapos y el óxido que baja */
    zinc() {
      fondo('#eef0f0');
      for (let u = 0; u < 12.79; u += 0.2) { caja(u, 0, 0.08, H, 'rgba(0,0,0,0.17)', null); caja(u + 0.11, 0, 0.04, H, 'rgba(255,255,255,0.4)', null); }
      for (let k = 0; k < 26; k++) caja(azar() * 12.4, azar() * 9, 0.1 + azar() * 0.35, 0.6 + azar() * 2.6, `rgba(150,82,44,${0.07 + azar() * 0.16})`, null);
      for (const y of [0, 3.1, 6.2, 9.3]) caja(0, y, 12.8, 0.06, 'rgba(0,0,0,0.28)', null);
    }
  };
  /* el relieve de cada capa sale de lo mismo que se pintó: lo claro sobresale, la junta y la sombra se hunden, el vidrio va adentro y liso */
  const R = LUZ.nivel ? (LUZ.nivel > 1 ? N / 2 : N / 4) : 0, dr = R && new Uint8Array(R * R * 4 * NC), chico = R && (() => { const c = document.createElement('canvas'); c.width = c.height = R; return c.getContext('2d', { willReadFrequently: true }); })();
  const relieve = capa => {
    const alt = new Float32Array(R * R), rug = new Float32Array(R * R); chico.drawImage(x.canvas, 0, 0, R, R); const c = chico.getImageData(0, 0, R, R).data; chico.drawImage(m.canvas, 0, 0, R, R); const a = chico.getImageData(0, 0, R, R).data;
    for (let f = 0; f < R; f++) for (let k = 0; k < R; k++) { const o = ((R - 1 - f) * R + k) * 4, i = f * R + k, l = (c[o] + c[o + 1] + c[o + 2]) / 765, p = a[o] / 255, vid = p > 0.3 && c[o + 1] < 200 && c[o + 2] > c[o] + 6; alt[i] = vid ? 0.1 : 0.25 + l * 0.75; rug[i] = vid ? 0.16 : p > 0.3 ? 0.5 : 0.9; }
    relieveDe(alt, rug, R, 0.8, dr, capa * R * R * 4);
  };
  for (const [nombre, capa] of Object.entries(CAPA)) {
    pinta[nombre](); if (R) relieve(capa);
    const c = x.getImageData(0, 0, N, N).data, a = m.getImageData(0, 0, N, N).data;
    for (let f = 0; f < N; f++) for (let k = 0; k < N; k++) { const o = (f * N + k) * 4, d = (capa * N * N + (N - 1 - f) * N + k) * 4; datos[d] = c[o]; datos[d + 1] = c[o + 1]; datos[d + 2] = c[o + 2]; datos[d + 3] = a[o]; }
  }
  const t = new THREE.DataArrayTexture(datos, N, N, NC);
  t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  if (R) t.userData.relieve = arregloRelieve(dr, R, NC);
  return t;
}
