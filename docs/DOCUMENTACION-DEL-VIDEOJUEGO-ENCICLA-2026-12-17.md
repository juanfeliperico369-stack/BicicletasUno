# Juega EnCiCla: documentación técnica de las dos ediciones

**Presento:** Juan Felipe Rico Vieira · **versión:** 3.17.1 · **corte:** 17 de diciembre de 2026 · **código:** [BicicletasUno](https://github.com/juanfeliperico369-stack/BicicletasUno). Presento una demostración independiente para evaluación. **La Original y la 3D están a votación para decidir cuál será la edición definitiva.** Ninguna es todavía una publicación institucional aprobada; los datos y procedimientos deben contrastarse con la operación.

## Sinopsis

Juega EnCiCla es un arcade de movilidad urbana ambientado en una representación jugable del Valle de Aburrá. Puedo recorrer estaciones, prestar y devolver bicicletas y progresar por oficios relacionados con la operación del sistema. Combina recorridos, tareas por tiempo, minijuegos y exploración. Los horarios, posiciones de estaciones y reglas son adaptaciones lúdicas, no información oficial en tiempo real.

## Versiones y entregables

| | Original | 3D |
| --- | --- | --- |
| Experiencia | Arte vectorial y recursos pixel; mapa y modos originales. | El mismo escalafón, modos e interfaz con recorridos en un mundo tridimensional WebGL. |
| Web | [Jugar Original](https://juanfeliperico369-stack.github.io/BicicletasUno/) | [Jugar 3D](https://juanfeliperico369-stack.github.io/BicicletasUno/3d/) |
| HTML de código y juego | `EnCicla-Original-3.17.1-codigo-ejecutable.html`. Archivo único, utilizable sin conexión tras descargarlo. | `EnCicla-3D-3.17.1-offline.html`. Archivo único de 68,7 MB con código y sectores comprimidos por separado. También entrego `EnCicla-3D-3.17.1-codigo-ejecutable.html`, de 12,2 MB, que consulta sectores en línea. |
| Android de prueba | [APK Original](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/download/v3.17.1/JuegaEnCicla-v3.17.1-debug.apk), 10,9 MB aproximadamente. | [APK 3D](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/download/v3.17.1/EnCicla3D-v3.17.1-debug.apk), 61 MB aproximadamente, con sectores empaquetados. |

**Adjunto un HTML autónomo por edición.** El archivo 3D sin conexión incorpora 5.884 recursos de escena y datos comprimidos por archivo; el mundo distribuido sin comprimir ocupa aproximadamente 175 MB. Lo probé desde disco, con el navegador en modo sin red: cargó el mundo y permitió entrar en una partida sin solicitudes HTTP. El tamaño y uso de memoria requieren comprobación en teléfonos reales. Conservo como alternativa el HTML 3D liviano que consulta sectores en línea. Las dos APK son *debug*, instalables para pruebas, y no son paquetes de publicación comercial firmados.

## Lenguajes y tecnologías

| Capa | Lenguaje / tecnología | Función |
| --- | --- | --- |
| Interfaz | HTML5, CSS3 | Pantallas, controles, estilos adaptables y opciones de accesibilidad. |
| Juego | JavaScript | Reglas, simulación, dibujo, sonido, guardado y conectividad. |
| Ciudad 3D | JavaScript con módulos ES, Three.js empaquetado y WebGL | Escena, cámara, actores, geometría, física y carga de sectores. |
| Datos | JSON y formatos binarios | Lugares, rutas, guion, relieve y sectores. |
| Construcción y pruebas | Node.js y JavaScript | Generación de las dos webs y ejecución de pruebas. |
| Preparación cartográfica | Python | Procesamiento previo de datos; no se ejecuta durante la partida. |
| Android | Capacitor, Java y Gradle | Empaquetado APK y funciones nativas como Bluetooth Android. |

La partida individual no requiere servidor ni cuenta. Uso `localStorage` con clave `juegaencicla.v1`, además de exportación e importación de progreso. No hay sincronización de partida entre dispositivos por cuenta de usuario.

## Mecánicas, controles y conectividad

Hay nueve oficios principales: **Usuario, Anfitrión, Mecánico, Bodega, Apoyo, Técnico, Balance, Monitoreo y Supervisor**. El código define **19 turnos principales** (3 + 2 + 2 + 1 + 2 + 1 + 3 + 2 + 3), con tres metas por turno y primera meta obligatoria. Las estrellas desbloquean el siguiente contenido; mejoras y novedades dan variación. El tiempo laboral se comprime en minutos jugables. Hay también modo libre, carreras, retos, minijuegos, álbum, postales, historia y personalización. La tienda usa recursos ganados en el juego; no hay pagos reales en el alcance descrito.

En celular se puede arrastrar para dirigir al personaje o elegir joystick y flechas en **Más → Controles**. En PC se usan flechas o WASD. Hay ritmo tranquilo, normal o arcade, ayudas, zoom, ajustes de tamaño y lado del control, opciones de color e inclinación del teléfono. Su accesibilidad efectiva debe comprobarse con usuarios de diversas edades y capacidades.

Las salas utilizan códigos de oferta/respuesta y WebRTC; el transporte permite un anfitrión y hasta tres invitados. En una misma red Wi-Fi puede funcionar sin internet. Entre redes distintas emplea STUN público y puede requerir TURN, aún no configurado. Bluetooth solo existe en la app Android con dispositivos emparejados. Estos modos deben validarse con dos o más teléfonos reales antes de prometer compatibilidad amplia.

## Arquitectura para revisión

| Ruta | Contenido |
| --- | --- |
| `src/index.html`, `src/style.css`, `src/js/`, `src/assets/` | Interfaz, reglas, arte y sonido de la edición Original. |
| `src/data/`, `src/js/19-lugares.js` | Geometría y lugares representados. |
| `src/3d/` | Cámara, física, actores, carreras y escena de la edición 3D. |
| `tools/build.js`, `tools/build-3d.mjs` | Compilación de Original y del paquete web 3D. |
| `app/`, `tools/app-3d.mjs` | Proyecto Android y preparación de la aplicación 3D. |
| `tests/`, `docs/GUIA.md`, `docs/BITACORA.md`, `docs/PLAY_STORE.md`, `SECURITY.md` | Pruebas, guía de desarrollo, historial, tienda y seguridad. |

Para compilar Original uso `node tools/build.js` y compruebo el resultado con `node tests/run.js --n=100`. La construcción web 3D se hace con `node tools/build-3d.mjs` y su batería específica con `node tests/encicla3d.mjs`. La publicación 3D sirve módulos y sectores bajo la propia ruta web de EnCiCla y los carga progresivamente. El HTML 3D autónomo comprime cada recurso por separado y lo descomprime al solicitarlo; no necesita servidor durante la partida. El inicio solicita metadatos e índice en paralelo; luego prepara los sectores cercanos antes de mostrar el mundo. Aun así, la construcción desde la fuente requiere un conjunto de módulos y datos de escena fijado en una revisión: **incorporarlo íntegramente a este repositorio continúa pendiente**. La distribución jugable está empaquetada para EnCiCla; no afirmo que el proceso de compilación ya sea autónomo.

## Verificación y elección de edición

La compilación y las pruebas automatizadas de la Original pasaron en este corte. Verifiqué en navegador que el HTML 3D independiente abre el juego, entra al modo libre y dibuja su escena al obtener los sectores en línea. La batería automatizada 3D también terminó en verde con la versión de Chromium prevista por las pruebas. Todavía debo medir la fluidez en varios teléfonos, la conexión entre redes y la fidelidad de datos antes de certificar una versión definitiva. Las APK publicadas corresponden a la compilación de prueba 3.17.1; los dos HTML adjuntos incluyen la revisión de la ayuda sobre turnos y el empaquetado del código 3D.

Para la votación propongo el mismo recorrido de 10 minutos en cada edición, un turno de Usuario y uno de Anfitrión, guardado y reapertura, además de una prueba con amistades. Registrar modelo de teléfono, tiempo de carga inicial y de una zona nueva, estabilidad, fluidez, claridad de controles, comprensión de tareas y preferencia expresa. La decisión puede sumar esos resultados a la evaluación de mantenimiento y datos. Antes de un uso institucional necesito validar coordenadas, horarios, capacidades, contenidos, permisos de fuentes y atribuciones con sus responsables.

## Ideas posteriores, fuera del alcance de la votación

Estas son ideas individuales, no funciones completas de la versión actual: eventos deportivos y ciclovías vinculados a fechas verificadas; bibliotecas y museos con contenido autorizado; guías turísticas; actividades informativas jugables; partidos en canchas; rutas grupales personalizables; más opciones de avatar; viajes en otros medios; agenda de noticias; y funciones sociales con privacidad y moderación. Cada una necesita alcance, responsable y pruebas por separado.
