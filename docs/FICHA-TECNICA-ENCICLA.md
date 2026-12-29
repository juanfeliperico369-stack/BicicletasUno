# Juega EnCicla · ficha técnica

**Autor:** Juan Felipe Rico Vieira · **versión:** 5.1.0 · **corte:** 29 de diciembre de 2026 · **código:** [BicicletasUno](https://github.com/juanfeliperico369-stack/BicicletasUno)

> Es una demostración independiente y no oficial. Los datos y los procedimientos deben contrastarse con la operación antes de un uso institucional. La ficha que se entregó a TI el 17 de diciembre (3.17.1) se conserva aparte, como registro.

## Qué es
Un videojuego gratuito, sin anuncios, compras ni cuentas, sobre la bicicleta pública del Valle de Aburrá. Es un solo juego con tres mapas para escoger: el valle en 3D, dibujado o en pixel. Se cambia en la portada o en la pausa, y la partida sigue donde iba.

## Dónde está
| Dónde | Enlace o archivo |
|---|---|
| Web | [Jugar](https://juanfeliperico369-stack.github.io/BicicletasUno/) |
| Android | `JuegaEnCicla-v5.1.0` (APK) |
| Computador | `Juega-EnCicla-5.1.0-PC.zip` (Windows, Mac y Linux) |

Los tres traen los tres mapas y están en la [publicación 5.1.0](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/tag/v5.1.0). La dirección de la antigua edición 3D (`/3d/`) lleva al mismo juego. El HTML suelto (`dist/juega-encicla.html`) trae el dibujado y el pixel.

## Qué trae
- **Doce oficios y 22 turnos**, del Usuario al Supervisor, con tres metas cada uno.
- **Mundo libre** de Caldas a Barbosa: préstamo, comida, estado físico, canchas, ventas y agenda del valle.
- **Campaña** de 12 capítulos con decisiones, cinemáticas y tres finales.
- **El gran viaje:** 100 niveles en cinco temporadas y 100 premios.
- **Planea la red y Propón tu estación:** el simulador y la consulta ciudadana (`SIMULADOR-DE-RED.md`).
- **Guía de estaciones**, editor de carreras e historias con amigos.
- **Interfaz en diez idiomas;** la campaña, en español, inglés y portugués.

## Con qué está hecho
| Capa | Tecnología |
|---|---|
| Juego e interfaz | HTML, CSS y JavaScript, sin librerías: 114 archivos y unas 20.700 líneas en `src/js` |
| Mapa 3D | Módulos ES con Three.js 0.170 (WebGL2), incluido en el proyecto: `src/3d` y su motor en `src/3d/motor` |
| Datos | JSON y binarios propios, preparados antes con Python |
| Android | Capacitor, Java y Gradle; desde Android 6 (API 23), dirigido a la API 36 (Android 16) |
| Construcción y pruebas | Node.js y Playwright con Chromium |

**Tamaños:** el juego es un solo HTML de 10,5 MB. El mapa 3D suma unos 160 MB en el servidor, pero en la web el teléfono solo baja unos 3 MB al escogerlo y después la zona por la que se rueda. La app y el paquete de computador lo traen completo.

## La luz del mapa 3D
Todo se calcula en el teléfono, sin fotos ni texturas de terceros, y el dibujo de EnCicla (la tinta, las bandas y el color de la tarde) va encima.
- **Superficies:** relieve fino, rugosidad y oclusión en fachadas, calles, andenes y pasto; brillo del sol según el material; piel y hojas que dejan pasar la luz; borde encendido a contraluz.
- **Sol y sombra:** ciclo de día y noche con el sol y la luna en su sitio, sombras direccionales suaves y sombra de las nubes.
- **Aire y cielo:** panorámica de alto rango con nubes con volumen, los cerros y las estrellas; rayos de luz, niebla y atmósfera a lo lejos.
- **Agua y lluvia:** reflejos del plano, cáusticas en el río, piso mojado y charcos.
- **Cámara:** desenfoque de movimiento, resplandor de faroles y ventanas, curva ACES y etalonaje según la hora; pétalos, polvo, luciérnagas y gotas.

El detalle tiene tres niveles (Más › Detalle del 3D). El bajo deja lo que casi no cuesta: el cielo, el borde a contraluz, las hojas, ACES y pocas partículas. Si un equipo va lento, el juego suelta solo primero los pasos de la luz y luego el suavizado.

## Datos personales y permisos
- **No hay servidor, cuenta ni analítica.** La partida se guarda en el aparato (`juegaencicla.v1`) y se puede exportar e importar.
- **La consulta de estaciones** genera un código sin nombre, correo ni datos del teléfono. El juego no lo envía: la persona decide si lo comparte.
- **Multijugador:** conexión directa entre teléfonos (WebRTC) con códigos o QR. En la misma red funciona sin internet; entre redes usa un servidor STUN público y puede necesitar uno TURN, que no está configurado.
- **Permisos de Android:** internet, cámara (leer códigos QR) y Bluetooth (jugar de cerca).

## Cómo revisarlo
```bash
node tools/build.js                 # el juego con sus tres mapas
node tests/run.js                   # reglas, 100 partidas con el bot, interfaz y rendimiento
node tests/tiendas-canchas.mjs      # ventas y canchas
node tests/encicla3d.mjs            # el mapa 3D y el cambio de mapa
node tests/auditoria.mjs            # lo que arregló la auditoría y la luz del mapa 3D
node tests/sin-internet.mjs         # la web abre y se juega sin conexión
```
El detalle, archivo por archivo, está en `GUIA.md`; la seguridad, en `../SECURITY.md`; los derechos y las licencias de los datos, en `../AVISO-LEGAL.md`.

**Cada publicación pasa por estas pruebas.** Si una falla, la web no se actualiza.

## Lo que falta comprobar
1. **Teléfonos reales:** carga inicial, fluidez y memoria, sobre todo en el mapa 3D. Hasta ahora se midió en computador con el procesador limitado.
2. **Multijugador** entre dos o más teléfonos y entre redes distintas.
3. **Las 133 estaciones** están en posiciones aproximadas por barrio: falta la lista oficial.
4. **El simulador** usa pesos supuestos: falta calibrarlo con préstamos reales.
5. **La firma de las APK:** la llave ya existe; falta guardarla en los secretos de GitHub. Al pasar de una APK de prueba a la firmada, Android pide desinstalar la anterior.
6. **Las traducciones** necesitan revisión de personas nativas; los textos de la ciudad están en español e inglés, y en los demás idiomas se ven en inglés.
7. **La marca:** el uso del nombre, el logo y los datos de EnCicla necesita autorización escrita.
