# Juega EnCicla · entrega técnica para TI

**Corte del repositorio:** 17 de diciembre de 2026
**Versión consultada:** v3.17.1
**Repositorio:** [juanfeliperico369-stack/BicicletasUno](https://github.com/juanfeliperico369-stack/BicicletasUno)

## 1. Qué se entrega para revisión

Juega EnCicla es un videojuego web principalmente autocontenido, con modos 2D y una edición 3D separada. El código fuente está en `src/`, los datos geográficos y de juego en `src/data/`, el motor de preparación de datos en `motor-valle/geo/`, y las herramientas de construcción en `tools/`.

El alcance observado incluye:

- nueve oficios principales, niveles/turnos y minijuegos de operación;
- modo libre, colección de lugares, turismo, historia, actividades y accesibilidad;
- 133 estaciones modeladas en las pruebas de navegación del mapa y 45 lugares alcanzables en la batería actual;
- mundo 2D con mapa, vías, relieve, estaciones y transporte;
- edición 3D basada en una copia de módulos/datos fijados a un commit de Run City;
- modo multijugador directo y Bluetooth en la aplicación Android, sujeto a las limitaciones que se explican abajo.

El conteo de estaciones que pasa la prueba es un dato interno del modelo del juego, **no certifica** que sean todas las estaciones reales ni que cada ubicación sea exacta.

## 2. Arquitectura y artefactos

| Componente | Ruta | Resultado/observación |
|---|---|---|
| Plantilla y estilos | `src/index.html`, `src/style.css` | Interfaz del juego |
| Lógica | `src/js/*.js` | Módulos JavaScript concatenados por nombre en el build |
| Datos del mapa 2D | `src/data/` | Archivos binarios/JSON incrustados en el HTML 2D |
| Preparación geográfica | `motor-valle/geo/` | Obtención, saneamiento y generación de datos |
| Build web/2D | `tools/build.js` | Produce `dist/juega-encicla.html` y `dist/web/` |
| Capa 3D | `src/3d/*.js`, `tools/build-3d.mjs` | Produce `dist/3d/` con HTML, módulos y recursos aparte |
| Android | `app/` (Capacitor 7) | WebView que empaqueta el HTML |
| Pruebas | `tests/`, `.github/workflows/pruebas.yml` | Chromium, bot, humo de interfaz, mapa y rendimiento |
| Publicación | `.github/workflows/publicar.yml` | Compila, prueba y despliega web; conserva las carpetas compartidas `/metro/` y `/descargas/` |

### HTML 2D

El build del 17-dic-2026 generó `dist/juega-encicla.html` de **10 268 463 bytes** (≈9,8 MiB), con aproximadamente **9 826 KB** de JavaScript. Integra estilos, fuentes, datos y lógica para jugar como un archivo local. La PWA usa `dist/web/`, manifiesto y service worker.

Acceso a la entrega disponible:

- [Jugar 2D en la web/PWA](https://juanfeliperico369-stack.github.io/BicicletasUno/)
- [Jugar 3D en la web](https://juanfeliperico369-stack.github.io/BicicletasUno/3d/)
- [HTML 2D autónomo en el repositorio](https://github.com/juanfeliperico369-stack/BicicletasUno/raw/refs/heads/main/dist/juega-encicla.html)

### Edición 3D

La versión 3D no sale del build 2D estándar. `node tools/build-3d.mjs` espera un checkout de Run City en el commit fijado en `src/3d/run-city.json`, y construye `dist/3d/`: HTML, módulos propios, módulos/datos de Run City, manifiesto y service worker. Los sectores se pueden descargar/cachéar bajo el mismo origen; el primer acceso necesita que los recursos estén disponibles.

**Consecuencia para distribución:** hoy el 2D sí tiene un HTML autónomo identificado. El 3D es un conjunto web compuesto por varios archivos. Si se requiere un HTML 3D de archivo único, debe estimarse y probarse como una tarea técnica distinta.

## 3. Android y distribución

- Identificador: `com.juanfeliperico.juegaencicla`.
- Proyecto: Capacitor 7; build web se copia a `app/android`.
- Comandos indicados en `app/package.json`: `npm run build:debug` y `npm run build:release`.
- El canal ya existente y verificado por README es web/PWA y Android. Publicar una app nativa iOS, un ejecutable de PC o versiones de consola requiere trabajo, cuentas, certificaciones y pruebas aparte; no está representado por la entrega Android actual.
- El archivo ignorado `app/keystore.properties` es necesario para firmar release localmente. Sin él, Gradle puede producir una release sin firmar. **No se incluye ni se debe solicitar la llave privada para una revisión técnica.**
- Release observada [v3.17.1](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/tag/v3.17.1):
  - [JuegaEnCicla-v3.17.1-debug.apk](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/download/v3.17.1/JuegaEnCicla-v3.17.1-debug.apk), 10 914 761 bytes;
  - [EnCicla3D-v3.17.1-debug.apk](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/download/v3.17.1/EnCicla3D-v3.17.1-debug.apk), 61 032 041 bytes.
- Ambos assets son **debug**. No deben describirse como paquetes de producción firmados o aprobados por tienda.
- Ya existe `docs/PLAY_STORE.md` con guía de publicación; revisar las reglas y formularios vigentes en la consola antes de enviar.

## 4. Funcionamiento sin conexión y red

- El juego individual 2D se construye para abrirse offline; la PWA almacena sus recursos estáticos después de cargarlos.
- La edición 3D solicita módulos/datos de la carpeta `rc/` y dispone de service worker propio para cachear recursos. Debe probarse instalación, primer uso online y segundo uso offline por separado.
- La red de partida usa WebRTC: una sala host y hasta tres invitados (cuatro participantes en total), con topología estrella. Los códigos de oferta/respuesta se intercambian manualmente.
- Para misma red, el código evita el servidor STUN. Para redes distintas configura `stun:stun.l.google.com:19302`; **no existe un servidor propio de juego**, pero se necesita conectividad a Internet y el establecimiento directo no está garantizado en todas las redes. No hay servidor TURN de respaldo configurado en el módulo inspeccionado.
- Bluetooth usa un plugin nativo solo en Android y depende de emparejar dispositivos en el sistema. No equivale al Bluetooth web disponible en todos los navegadores.
- La documentación comercial no debe prometer conexión universal ni coste de infraestructura cero para futuras funciones sociales. Una comunidad online, publicaciones, noticias en vivo y moderación sí requerirían servicios, políticas y operación.

## 5. Datos, privacidad y derechos de terceros

- El diseño declarado guarda progreso/ajustes en el dispositivo y no requiere cuenta; consultar `landing/privacidad.html` y verificar el comportamiento real de cada versión.
- El juego no necesita GPS para ubicar al jugador en el mapa ficticio; QR/cámara y Bluetooth dependen de la función Android utilizada y sus permisos.
- La red P2P puede intercambiar datos técnicos de conexión y un apodo/estado de partida. TI debe revisar SDP/ICE, consentimiento, exposición de direcciones de red, retención y lenguaje de privacidad, especialmente si el público incluye menores.
- La documentación de datos indica uso de geometrías OSM/Overture y relieve SRTM, además de fuentes institucionales u otros conjuntos. Revisar manifiestos y licencias exactas de cada asset/dataset antes de redistribución.
- `AVISO-LEGAL.md` declara el proyecto no oficial y reserva derechos del material propio. No se debe incorporar logo o contenido institucional sin autorización; la visibilidad pública del repo no equivale por sí sola a una licencia de uso.

## 6. Construir y probar

Build 2D:

```bash
node tools/build.js
```

Pruebas alineadas con `.github/workflows/pruebas.yml`:

```bash
npm install --no-save --no-package-lock playwright
npx playwright install --with-deps chromium
node tools/build.js
node tests/prueba-gpt6-ciclorrutas.mjs
node tests/run.js
node tests/benchmark-2km-gpt6.mjs --cpu=4 --km=2 --step=12 --assert
```

Build/test 3D requiere además el checkout de Run City en el commit previsto por `src/3d/run-city.json`:

```bash
node tools/build-3d.mjs
node tests/encicla3d.mjs
```

No ejecutar `node tools/build-3d.mjs` sin verificar el commit requerido. La publicación automatizada corre tests antes del despliegue y preserva las carpetas ajenas compartidas.

## 7. Validación realizada para este dossier

- `node tools/build.js`: correcto; generó el HTML 2D y la PWA.
- `node tests/prueba-gpt6-ciclorrutas.mjs`: pasó.
- `node tests/run.js --n=100`: pasó en Chromium; las comprobaciones de sintaxis, mapa, interfaz, regresiones y simulaciones terminaron sin fallos.
- `node tests/benchmark-2km-gpt6.mjs --cpu=4 --km=2 --step=12 --assert`: **falló el umbral global**. En Carrera 43A dio p95 de 51,4 ms y máximo de 201,7 ms (límites configurados: p95 <50 ms y máximo <120 ms). Avenida de Las Palmas sí pasó, con p95 de 38,9 ms y máximo de 76,4 ms. Hace falta perfilar y corregir el caso lento antes de afirmar que rendimiento en CPU lenta está aprobado o que el flujo de publicación está verde.
- La batería de pruebas simula algunos canales/dispositivos; no sustituye pruebas manuales en teléfonos, redes Bluetooth/LAN reales o aprobación de publicación.

Últimos checks remotos observados antes de esta revisión:

- [Ejecución de pruebas del 17-dic](https://github.com/juanfeliperico369-stack/BicicletasUno/actions/runs/50061341992): `action_required` (pendiente de autorización de GitHub Actions).
- [Pruebas verdes anteriores](https://github.com/juanfeliperico369-stack/BicicletasUno/actions/runs/50040035464): 17-dic-2026 11:15 UTC. Un éxito anterior no certifica el estado de un commit posterior.

## 8. Preguntas concretas para TI

1. ¿Pueden reproducir build/tests con la configuración soportada de Node y Android, revisar el APK por tamaño/permisos y resolver el caso de rendimiento que incumple el umbral?
2. ¿Qué formato de entrega necesita la revisión: rama de solo lectura, artefactos CI, o paquete fuente firmado internamente?
3. ¿Qué pruebas de dispositivos/red son requisito para 2D, 3D, PWA, LAN, Internet P2P y Bluetooth?
4. ¿Qué se necesita para AAB de producción, cuenta institucional, firma, privacidad, clasificación y publicación en Google Play/App Store?
5. ¿Qué estrategia proponen para datos oficiales, actualización editorial, soporte, moderación y presupuesto de operación?
