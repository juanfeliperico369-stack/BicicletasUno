# Juega EnCicla — documentación del videojuego

**Autor y dirección del proyecto:** Juan Felipe Rico Vieira. **Repositorio:** [BicicletasUno](https://github.com/juanfeliperico369-stack/BicicletasUno). **Versión examinada:** 3.17.1, diciembre de 2026. **Estado:** demostración independiente presentada a EnCicla el 16 de diciembre de 2026; no es una publicación institucional aprobada. Este documento describe el producto existente y sus necesidades de mantenimiento. No constituye una cesión de derechos, una oferta económica ni un compromiso institucional.

## 1. Resumen del juego

Juega EnCicla nació al observar la llegada y salida de bicicletas en una estación y el trabajo del anfitrión al recibirlas, organizar los cupos y apoyar el balanceo. Convierte esas tareas en un arcade progresivo: el jugador empieza como usuario, recorre una representación del Valle de Aburrá, desempeña oficios de operación y resuelve situaciones de estaciones, taller, bodega, monitoreo y balanceo.

El juego busca que las personas se diviertan mientras reconocen lugares, rutas, el transporte y el trabajo que sostiene un sistema de bicicletas públicas. La ciudad y las operaciones se adaptaron con fines lúdicos. **No sustituye los mapas, horarios, normas, datos de disponibilidad ni comunicaciones oficiales de EnCicla.**

Hay dos presentaciones del mismo juego: una edición original con ilustración vectorial y recursos pixel, y una edición 3D que conserva el escalafón, los modos y el guardado base, pero presenta el recorrido en un mundo tridimensional. Ambas se mostraron en la presentación; la 3D requiere más recursos del dispositivo.

## 2. Experiencia de una partida

1. Al abrir, el jugador puede leer la introducción, crear su ciclista, elegir un oficio o entrar a un modo de juego.
2. Cada turno presenta una ficha con contexto, instrucciones, objetivos y un primer objetivo obligatorio. Hay tareas en el mapa, trayectos y minijuegos de interacción según el oficio.
3. Se avanza al cumplir las metas. Las estrellas desbloquean oficios posteriores; el juego guarda progreso, mejoras, récords, postales y preferencias en el dispositivo.
4. También hay exploración libre, retos, carreras, actividades de ciclovía y opciones de juego con amistades. Algunas actividades están disponibles desde el inicio; otras aparecen mediante el progreso o el menú correspondiente.

Los **nueve oficios principales** implementados son: Usuario, Anfitrión, Mecánico, Bodega, Apoyo, Técnico, Balance, Monitoreo y Supervisor. Sus turnos definidos en `src/js/52-oficios.js` suman **19** (3 + 2 + 2 + 1 + 2 + 1 + 3 + 2 + 3). Los modos adicionales y sus niveles se documentan por separado; no deben confundirse con turnos laborales. Cada turno puede otorgar hasta tres estrellas, por lo que los 19 turnos principales permiten hasta 57. La simulación comprime varias horas de operación en minutos de juego.

| Oficio | Qué hace el jugador en términos de juego |
| --- | --- |
| Usuario | Presta y devuelve bicicletas, recorre rutas y descubre lugares. |
| Anfitrión | Abre o cierra estaciones, atiende a usuarios e inventaría bicicletas. |
| Mecánico | Diagnostica, repara o ensambla bicicletas en minijuegos. |
| Bodega | Recibe, verifica y organiza piezas, y prepara pedidos para el taller. |
| Apoyo | Recorre una zona, atiende relevos y hace controles. |
| Técnico | Resuelve fallas de tótem, luces y equipos de las estaciones. |
| Balance | Conduce el vehículo, mueve bicicletas y atiende órdenes de redistribución. |
| Monitoreo | Revisa inventarios, emite órdenes y resuelve casos simulados de atención. |
| Supervisor | Organiza apertura y cierre, entrega equipos y responde a incidencias. |

Los horarios, oficios y procedimientos representados son **mecánicas de juego**; la entidad deberá comprobar su fidelidad operativa. La ubicación de estaciones y algunos puntos de apoyo se considera aproximada hasta cotejarla con inventario vigente.

## 3. Contenido que ya puede explorarse

- **Mundo y movilidad:** mapa estilizado del Valle de Aburrá, vías, ciclorrutas, río, relieve, sectores, estaciones, tránsito y una representación lúdica de otros sistemas de transporte. Lugares y postales se descubren mediante recorridos. La edición 3D agrega sectores cargados progresivamente a partir de una revisión fijada de Run-City.
- **Operación:** metas cronometradas, inventarios, préstamos, atención en ventanilla, mantenimiento, logística y balanceo; eventos de demanda o clima alteran algunas partidas.
- **Otras actividades:** modo libre, carreras, retos, ciclovía, minijuegos, álbum, historia y personalización del avatar y la bicicleta. La “tienda” usa recursos obtenidos jugando; no se documenta aquí un sistema de pagos reales.
- **Accesibilidad y control:** opciones de ritmo tranquilo, normal o arcade, ayudas, escala de interfaz, zoom, posición y tamaño de controles, joystick, flechas y controles táctiles; el código incluye opciones de color y orientación del teléfono. Su utilidad con públicos específicos todavía debe comprobarse con pruebas de usuario.
- **Partida social:** salas por códigos intercambiados entre jugadores, carreras y turno cooperativo. La capacidad de sala en el código WebRTC es un anfitrión y hasta tres invitados; se debe probar cada modalidad en teléfonos reales antes de anunciar compatibilidad general.

**No están implementados como servicio institucional:** editor de noticias y convocatorias, vacantes oficiales jugables, red social de perfiles y publicaciones, moderación, catálogo vivo de eventos, administración de cuentas, iOS o consolas. Las canchas con partidos completos, bibliotecas y museos con contenido autorizado y guías turísticos institucionales son ideas de expansión. Su descripción está en la propuesta de colaboración, no en el alcance de esta versión.

## 4. Cómo probarlo

| Edición | Acceso | Condición importante |
| --- | --- | --- |
| Original web | [Abrir Juega EnCicla](https://juanfeliperico369-stack.github.io/BicicletasUno/) | Navegador moderno; puede instalarse como web progresiva donde el navegador lo permita. |
| Original en archivo | Compilar `dist/juega-encicla.html` desde el repositorio o usar la copia de entrega | Un solo HTML para la experiencia original; abre desde disco y guarda localmente cuando el navegador lo permite. |
| 3D web | [Abrir EnCicla 3D](https://juanfeliperico369-stack.github.io/BicicletasUno/3d/) | Necesita WebGL y carga módulos y sectores. Una instalación inicial no equivale a tener todo el valle disponible sin conexión. |
| Android de prueba | [Versiones de prueba](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/tag/v3.17.1) | Los APK publicados son de depuración; revisar permisos, firma, compatibilidad y rendimiento antes de distribuirlos. |

**Recorrido sugerido para evaluadores:** abrir Original → crear ciclista → completar primer préstamo de Usuario → probar un turno de Anfitrión y su minijuego → revisar álbum, mapa y ajustes → repetir un trayecto en 3D → probar sala con dos dispositivos. Anotar modelo, sistema, navegador, duración, cierres, fluidez y discrepancias observadas con una estación real. El avance desbloquea oficios; TI puede usar una instalación de prueba separada para revisar todos los modos sin alterar partidas de usuarios.

**Controles básicos:** en pantalla táctil se puede arrastrar hacia la dirección de avance o elegir joystick y flechas en Más → Controles; en computador se usan flechas o WASD. El minimapa abre una vista más amplia. Las instrucciones específicas de cada minijuego aparecen en el turno. Las funciones de sensor, cámara o Bluetooth necesitan permisos y dispositivos compatibles.

## 5. Arquitectura y archivos de mantenimiento

| Parte | Ubicación | Responsabilidad |
| --- | --- | --- |
| Juego original | `src/index.html`, `src/style.css`, `src/js/`, `src/assets/` | Plantilla, interfaz, reglas, arte y sonido. `tools/build.js` reúne los recursos en el HTML y la web. |
| Datos del valle | `src/data/`, `src/js/19-lugares.js`, `motor-valle/geo/` | Geometría, lugares y estaciones; algunas fuentes y permisos requieren inventario formal. |
| 3D | `src/3d/`, `src/3d/run-city.json`, `tools/build-3d.mjs` | Capa 3D y referencia exacta del mundo de Run-City; salida distribuida en `dist/3d/`. |
| Guardado | `src/js/00-core.js` y `juegaencicla.v1` | `localStorage` por navegador/dispositivo, con exportación e importación de partida. No hay sincronización de cuenta. |
| Conectividad | `src/js/70-net.js`, `src/js/76-red-libre.js`, `app/` | WebRTC, modos compartidos y puente Bluetooth clásico de Android. |
| Android | `app/`, `.github/workflows/android.yml`, `.github/workflows/android-3d.yml` | Aplicación Capacitor y compilaciones de prueba. |
| Pruebas y publicación | `tests/`, `.github/workflows/publicar.yml`, `docs/GUIA.md`, `docs/BITACORA.md` | Pruebas automatizadas, GitHub Pages, guía histórica y cambios. |

La versión original **no necesita un servidor para la partida individual**. El modo local WebRTC intercambia ofertas y respuestas entre jugadores; en la misma red Wi-Fi puede funcionar sin internet. Entre redes diferentes usa un servidor STUN público, pero algunas redes necesitan TURN, que no está configurado. Bluetooth es una función de la app Android y requiere dispositivos emparejados; no está disponible como transporte de la web. La 3D, por su parte, descarga y almacena sectores de forma progresiva.

Para compilar la versión original con Node.js:

```bash
node tools/build.js
node tests/run.js --n=100
```

La compilación 3D exige el repositorio Run-City en el árbol exacto señalado por `src/3d/run-city.json`, sin cambios en los directorios copiados. Después de construir la original, ejecutar `node tools/build-3d.mjs` y `node tests/encicla3d.mjs`. El flujo de publicación del repositorio automatiza checkout, pruebas y subida web. El Android requiere, además, herramientas de Android y la configuración descrita en `docs/PLAY_STORE.md`. Regenerar cartografía exige revisar el proceso y las licencias de las fuentes, no solamente ejecutar la compilación.

## 6. Datos, permisos y operación posterior

Antes de adoptar el juego como canal oficial, solicitar a la operación un inventario de estaciones con identificador, tipo, coordenadas, capacidad, estado y fecha de actualización. Contrastar una muestra en campo. Señalar en pantalla qué información es simulada y quién valida textos sobre normas, horarios o actividades. Las fuentes geográficas y los recursos artísticos deben quedar en una lista con su licencia, atribución y permiso de distribución. El juego no incorpora hoy un panel editorial para anuncios institucionales.

La partida se guarda en el equipo del usuario. El repositorio no incluye cuentas de jugador, tablero institucional de métricas ni un servicio de noticias actualizado automáticamente. Si se añadieran convocatorias o comentarios, harían falta flujo editorial, vencimientos, privacidad, moderación y soporte. Para Android distribuido públicamente hacen falta compilación de lanzamiento firmada, pruebas de dispositivos, ficha y declaraciones de tienda. Definir quién conserva el certificado y las cuentas de publicación.

El creador definió la idea, el diseño y la dirección del proyecto y utilizó Claude y ChatGPT como apoyo para producir y revisar código y contenidos. El historial y los archivos del proyecto deben conservarse para identificar aportes humanos, dependencias y materiales de terceros. La revisión técnica del repositorio no sustituye un acuerdo sobre uso del código o de la marca.

## 7. Estado de verificación y siguiente paso

Al corte de esta entrega, `node tools/build.js` y `node tests/run.js --n=100` terminaron correctamente en el entorno de trabajo; el flujo de publicación de la rama principal también terminó correctamente. Esas pruebas automatizadas no certifican fidelidad de datos, accesibilidad con usuarios, rendimiento en todos los teléfonos, conexión entre cualquier par de redes, ni aprobación institucional. Las versiones web están disponibles para demostración y el código puede examinarse en el repositorio.

**Resultado solicitado de la revisión:** un listado de lo que TI pudo reproducir, problemas encontrados, datos faltantes y requisitos para un piloto acotado. Con ese resultado, el equipo puede decidir qué versión priorizar y quiénes validarían contenido, licencias, experiencia y mantenimiento.

**Material complementario, si lo solicitan:** `docs/PRESENTACION-TI-2026-12-17.md` para la matriz de pruebas técnicas; `docs/PROPUESTA-ENCICLA-2026-12-17.md` para expansión de actividades; `docs/ACUERDO-Y-COSTOS-2026-12-17.md` para una conversación posterior sobre piloto y recursos.
