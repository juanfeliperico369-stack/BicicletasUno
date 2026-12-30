# Relevo para la IA central · EnCicla

**Corte:** 29 de diciembre de 2026. **Alcance:** registro de contexto y entregas ya realizadas. No autoriza nuevas funciones, cambios de producto ni acuerdos institucionales. Leer antes `PROTOCOLO-AUTOR.md`, `docs/BIBLIA-ENCICLA.md` y `docs/FICHA-TECNICA-ENCICLA.md`; este relevo complementa sus estados vigentes y no los sustituye.

## 1. Contexto que relaté sobre la presentación

Presenté primero la versión original de gráficos vectoriales y al final la 3D. Expliqué que la idea surgió al observar en una estación la llegada y salida de bicicletas, el trabajo del anfitrión al recibirlas y organizarlas, y el traslado de algunas en el camión de balance. Imaginé una experiencia arcade en la que los niveles y la complejidad crecieran al recorrer estaciones y aprender sus tareas.

Expuse tres propósitos:

1. **Reconocimiento de ciudad y cultura de la bicicleta pública.** Una representación jugable de Medellín y el Valle de Aburrá puede interesar especialmente a jóvenes y usuarios, pero también a quienes simplemente buscan un juego. La accesibilidad para personas mayores se debe probar, no presuponer. El atractivo incluye poder explorar la ciudad natal, realizar actividades y jugar en compañía.
2. **Turismo y descubrimiento.** La distribución mundial podría permitir que personas de otros países conozcan lugares, transporte, cultura y el sistema de bicicleta pública. Una visita futura, el interés en implantar un sistema parecido o una inversión son posibilidades por comprobar, no resultados prometidos. Propongo recorridos temáticos, museos, bibliotecas, parques y guías que orienten dentro del juego, con datos turísticos validados y enlaces a canales oficiales para lo real.
3. **Actividades lúdicas y deportivas.** Ciclovías, competencias, maratones y eventos de barrio podrían tener una parte virtual relacionada con actividades presenciales organizadas por las entidades responsables. La mecánica nunca debe invitar a usar el teléfono mientras se pedalea en la vía pública.

La conexión entre jugadores se planteó mediante partida alojada por un jugador, red local y Bluetooth, sin dar por hecho que cualquier conexión entre redes funcionará sin infraestructura: WebRTC puede requerir TURN y Bluetooth corresponde a la app Android. La gratuidad para jugadores, sin microtransacciones, quedó alineada con la reacción recibida en la reunión y con la dirección posterior del juego.

Según mi relato, gustaron tanto la idea como el juego; hubo preguntas sobre cómo se juega y sugerencias que coincidían con posibilidades que llevaba preparadas. Esta recepción no equivale a aval, contrato ni autorización de marca. Se habló verbalmente de una posible colaboración para desarrollar, revisar técnicamente, publicar y mantener el juego, con apoyo de equipo y formación; no hay aquí términos acordados o firmados. TI necesita evaluar el código, la publicación, la compatibilidad, los datos y el mantenimiento. Los asuntos laborales y de derechos se tratan fuera de este repositorio público.

**Decisión posterior:** en aquella presentación las ediciones original y 3D estaban a votación. El 26 de diciembre se integraron en **un solo juego** con mapas 3D, dibujado y pixel seleccionables, una partida y una app; véase la biblia v5.1.0. No reabrir la separación de ediciones por interpretar literalmente la propuesta presentada.

## 2. Ideas de contenido, con estado a este corte

| Idea | Estado documentado y próximo criterio |
|---|---|
| Agenda de noticias, vacantes, cultura y deporte como actividades localizadas | Existe una agenda de **ejemplos** en `contenido/guion/agenda.json`, con visitas, preguntas y oficios (`src/js/99zz3-agenda.js`). Falta un flujo editorial autorizado: entidad, fuente, enlace oficial, fecha de publicación y vencimiento, revisión y retiro. Una simulación de oficio no acredita para una vacante ni recibe hojas de vida. |
| Actividades del INDER, bibliotecas, museos, conciertos, ferias y propuestas públicas | Ideas de nuevos contenidos dentro de la agenda; ningún evento real debe mostrarse como vigente sin validación. Para eventos, indicar lugar, requisitos, accesibilidad, fecha, responsable y enlace oficial. |
| Ciclovías, skateparks, parques, UVA y retos deportivos | Hay modos y lugares en el juego; cualquier integración con eventos presenciales o datos del día requiere coordinación y prueba específica. |
| Canchas de fútbol jugables y Copa de los Barrios | Implementadas como tandas en `src/js/99zz4-canchas.js`. Probar experiencia y fidelidad de ubicaciones con jugadores y datos autorizados. |
| Tiendas, bebida, comida, ejercicio y energía | Hay ventas y estado físico en `src/js/99zz3-tiendas.js` y `src/js/99zz5-fisico.js`. No implican comercio real ni pagos. |
| Metro y exploración turística | Se representa transporte y existen postales, lugares y guía de estaciones (`src/js/99zz8d-guia.js`). Ampliar museos y recorridos solo con datos contrastados; no confundir el juego con información operativa en tiempo real. |
| Actividades personalizables para grupos y mayor personalización del avatar | Hay historias con amigos, editor de carreras y creador de avatar; las ampliaciones concretas siguen siendo ideas, por definir según uso y rendimiento. |
| Noticias y función social | Una agenda local no es una red social. Perfiles públicos, comentarios y contenido de usuarios exigirían producto, privacidad, moderación y protección de menores antes de implementarse. |

**Criterio de producto:** las personas regresan por las cosas que pueden hacer. Cada nueva actividad debe tener un lugar y una acción claros, una recompensa no monetaria, accesibilidad, caducidad si es un evento, y un motivo para volver; conservar el tono público y gratuito.

## 3. Entregas que hice y qué quedó superado

- Preparé la documentación técnica conjunta de las dos ediciones que se mostraron, fechada el 17 de diciembre: `docs/DOCUMENTACION-DEL-VIDEOJUEGO-ENCICLA-2026-12-17.md`. Incluyó sinopsis breve, HTML/CSS/JavaScript, Three.js/WebGL, Node, Python y Android/Capacitor/Java/Gradle, arquitectura, controles, guardado, conectividad, enlaces web y APK de prueba. Es una **fotografía histórica de v3.17.1**, no la ficha de la versión actual.
- Entregué como archivos externos a este repositorio `EnCicla-Original-3.17.1-codigo-ejecutable.html`, `EnCicla-3D-3.17.1-codigo-ejecutable.html` y `EnCicla-3D-3.17.1-offline.html`. El último empaquetaba código y sectores comprimidos en un solo HTML de unos 68,7 MB; lo probé desde disco sin solicitudes HTTP en Chromium. **No se verificó ese HTML en teléfonos físicos.** Esos archivos de 3.17.1 no sustituyen el empaquetado ni la publicación de 5.1.0.
- En la línea antigua de 3D se paralelizó la obtención de índice y metadatos de sectores; se limpiaron textos de presentación y se corrigieron documentos técnicos. La arquitectura cambió después: el 3D ahora se integra en `src/3d/motor`, y la edición autónoma histórica no debe confundirse con la salida actual.
- En 5.1.0, según la biblia y la bitácora del repositorio, el juego ofrece una sola web y app con tres mapas, 12 oficios, 22 turnos, campaña, 100 niveles, agenda de ejemplo, canchas y guía. La web está en https://juanfeliperico369-stack.github.io/BicicletasUno/ y los paquetes vigentes en https://github.com/juanfeliperico369-stack/BicicletasUno/releases/latest. El HTML suelto actual `dist/juega-encicla.html` lleva dibujado y pixel; **no lleva el mapa 3D**. El 3D se distribuye por sectores en web o dentro de los paquetes de app y computador. Confirmar cada descarga y prueba en el release vigente antes de compartirla.

## 4. Para estabilizar y cerrar este relevo

No arrancar una ronda de funciones por este archivo. La IA central puede usarlo como inventario de intención y comprobar las ideas frente a lo ya implementado, sin duplicar agenda, canchas, ventas o guía. Sus prioridades vigentes están en la biblia § 9:

1. Probar en teléfonos reales arranque, memoria, rendimiento del 3D y red entre dos o más equipos; documentar dispositivos y resultados.
2. Validar con fuentes oficiales coordenadas de estaciones, reglas operativas, horarios, evento y permiso de marca. Mantener los ejemplos de agenda identificados como tales.
3. Confirmar firma estable y requisitos de publicación; las APK debug antiguas no son entregables comerciales.
4. Si más adelante se autoriza contenido institucional, definir responsables editoriales, esquema de publicación y retiro, enlaces oficiales y medición de uso. Las actividades presenciales requieren su propia organización y seguridad.
5. Conservar el guardado `juegaencicla.v1`, los tres mapas dentro de un único juego, la posibilidad de jugar sin 3D, y las pruebas y reglas de PR de `PROTOCOLO-AUTOR.md`.

**Handoff:** lo relatado de la reunión es testimonio del autor; las posibilidades son ideas; los estados de implementación se apoyan en el código y los documentos de la versión 5.1.0. Cualquier avance posterior debe actualizar la biblia/bitácora con evidencia y sin atribuir a la institución acuerdos que no existen por escrito.
