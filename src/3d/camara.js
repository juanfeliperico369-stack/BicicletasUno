/* EnCicla 3D · la cámara: la cámara única de EnCicla (88-camara.js y 99zz-camara-unica.js), puesta sobre el mundo 3D como la de
   un juego de mundo abierto visto desde arriba (la referencia del autor: GTA Chinatown Wars). Se maneja igual que siempre:
   pellizcar acerca y aleja, dos dedos giran e inclinan, el 🎥 pasa por los acercamientos, 📷 la suelta y ⬆ vuelve al norte.
   - Arranca cenital, mirando derecho hacia abajo (el pedido del autor del 13‑dic: «en EnCicla naturalmente la cámara sea
     cenital, pero que también se pueda mover y ajustar como la de Run City»), y no se inclina sola al acercarse.
   - El jugador la inclina cuando quiere, con dos dedos o con el 🎥 (Desde arriba, Inclinada, Baja y Detrás de la bici), hasta
     casi la tercera persona (72° con la inclinación toda, R.til = 1), como en Run City. El ⬆ la devuelve al norte y a cenital.
   - El foco es el de EnCicla (R.cam: sigue al jugador y anticipa un poco su rumbo, o se queda donde la dejaste en la cámara
     libre). Inclinada, la cámara mira un poco por delante: el ciclista baja en la pantalla y se ve más camino.
   - El giro es el de EnCicla (View.rot): el joystick sigue siendo «arriba es arriba en la pantalla».
   - La escala sale del zoom del juego (View.s), más cerca que el mapa 2D (ACERCA): en el celular, con el zoom de siempre, se
     ven unos 23 m de ancho (una calle con sus andenes y las fachadas). En el 2D los dibujos iban más grandes que la calle; en el
     3D la ciudad va a tamaño real y la gente un poco más grande (actores.js), como en los juegos de mundo abierto desde arriba.
   - Lo que el juego pone encima con Ride.w2s (los letreros, la flecha del destino, los avisos) cae sobre lo que señala,
     proyectado con esta cámara y con la curva del mundo redondeado. Lo que queda fuera del cuadro se proyecta plano: así la
     flecha del borde apunta bien, y lo lejano no se cuela en la pantalla por la curva. */
import { THREE } from './mundo3d.js';
import { MUNDO_CURVO } from '../motor/juego/src/motor.js';

export const ACERCA = 3.8;
const FOV = 34, GRADO = Math.PI / 180, INCL_BASE = 0, INCL_MAX = 72 * GRADO;
const v3 = new THREE.Vector3(), ray = new THREE.Raycaster(), plano = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), ndc = new THREE.Vector2();
const clamp01 = v => Math.max(0, Math.min(1, v));

export class CamaraE3D {
  constructor(cam) { this.cam = cam; this.ancho = 1; this.alto = 1; this.foco = [0, 0, 0]; this.listo = false; this.t = 0; this.cerca = ACERCA; this.inclBase = INCL_BASE; }
  /* foco: [x, y, z] de la escena (metros); pxm: px de pantalla por metro en el foco; rot: el giro de EnCicla; til: la
     inclinación de EnCicla (Cam.cfg().t, suavizada en R.til: 0 es cenital y 1 casi la tercera persona); zoom: el acercamiento
     de EnCicla (View.zf), que ya no inclina */
  poner({ foco, pxm, rot, til = 0, zoom = 1, ancho, alto }) {
    const c = this.cam, t = this.t = clamp01(til);
    const th = this.inclBase + (INCL_MAX - this.inclBase) * t, D = alto / (2 * pxm * Math.tan(FOV * GRADO / 2));
    const ux = Math.sin(rot), uz = -Math.cos(rot);   // arriba de la pantalla, en el suelo de la escena
    const adelante = D * Math.sin(th) * 0.16 * t, mx = foco[0] + ux * adelante, mz = foco[2] + uz * adelante;
    c.fov = FOV; c.aspect = ancho / alto; c.near = Math.max(1.2, D * 0.06); c.far = D + 1800; c.updateProjectionMatrix();
    c.position.set(mx - ux * D * Math.sin(th), foco[1] + D * Math.cos(th), mz - uz * D * Math.sin(th));
    c.up.set(ux, 0, uz); c.lookAt(mx, foco[1], mz); c.updateMatrixWorld();   // arriba de la pantalla: también sirve mirando derecho hacia abajo
    this.ancho = ancho; this.alto = alto; this.foco = foco; this.D = D; this.incl = th; this.listo = true;
  }
  /* de la escena a la pantalla (px CSS); null si queda detrás de la cámara */
  pantalla(x, y, z) {
    const c = this.cam; if (!this.listo) return null;
    v3.set(x, y, z).applyMatrix4(c.matrixWorldInverse); if (v3.z > -0.5) return null;
    v3.applyMatrix4(c.projectionMatrix);
    const fx = (v3.x + 1) / 2 * this.ancho, fy = (1 - v3.y) / 2 * this.alto;
    /* fuera del cuadro: plano (la dirección es la buena y la curva no lo trae de vuelta) */
    if (fx < -this.ancho * 0.25 || fx > this.ancho * 1.25 || fy < -this.alto * 0.25 || fy > this.alto * 1.25 || !(MUNDO_CURVO > 0)) return { x: fx, y: fy };
    const dx = x - c.position.x, dz = z - c.position.z;
    v3.set(x, y - MUNDO_CURVO * (dx * dx + dz * dz), z).applyMatrix4(c.matrixWorldInverse); if (v3.z > -0.5) return null;
    v3.applyMatrix4(c.projectionMatrix);
    return { x: (v3.x + 1) / 2 * this.ancho, y: (1 - v3.y) / 2 * this.alto };
  }
  /* de la pantalla (px CSS) al suelo a la altura del foco: [x, z] de la escena */
  suelo(X, Y) {
    if (!this.listo) return null;
    ndc.set(X / this.ancho * 2 - 1, 1 - Y / this.alto * 2); ray.setFromCamera(ndc, this.cam);
    plano.constant = -this.foco[1]; const p = ray.ray.intersectPlane(plano, v3); return p ? [p.x, p.z] : null;
  }
}
