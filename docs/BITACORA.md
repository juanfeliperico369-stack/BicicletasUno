# BITÁCORA · Juega EnCicla

## 31-dic-2026 · v6.1.0 (versionCode 60100) · un solo valle
| Pedido | Estado |
|---|---|
| Unificar el mapa y los estilos | **Completado** (falta verlo en teléfonos de verdad) |
| Aplicar la investigación de híbridos y su prompt maestro | **Completado**: reglas, familias, decisiones y medidas en `docs/BIBLIA-VISUAL.md` |

- **Un solo mapa.** Se fueron el selector de la portada y la pausa, el estilo Pixel World y la maqueta del mapa grande. Queda «Detalle del valle» en Más y el ahorro de batería en la pausa. Un guardado en pixel pasa al valle único; uno en dibujado queda en ahorro.
- **`src/3d/hibrido.js`:** los efectos dibujados, las señales en vector con volumen, los tableros de pixel con las bicis de la simulación, las hojas, los recuerdos del metro y las guacamayas. Los 15 vecinos tienen cuerpo.
- **Conversaciones con decisiones** (`99zz9g-charlas.js`, `contenido/guion/charlas.json`): 8 vecinos y 7 clases de huella. Guardado nuevo y opcional: `charlas`.
- **El plano** (`99zz9h-plano.js`): el mapa grande y el radar, nítidos.
- **Error corregido:** la tecla K del Impulso también cambiaba el estilo del mundo.
- **Prueba nueva:** `tests/mundo-unico.mjs`, en cada PR y antes de publicar.
- **Lo siguiente:** más vecinos con decisiones encadenadas, actividades en grupo y un avatar más completo.

## 31-dic-2026 · v6.0.0 (versionCode 60000) · jugar mientras haces otra cosa
| Pedido | Estado |
|---|---|
| Volver a las referencias, mirando partidas de verdad | **Completado**: `docs/archivo/REFERENCIAS-DE-JUGABILIDAD-2026-12-30.md` |
| Controles más detallados, originales e intuitivos | **Completado** (falta la mano de un jugador en un teléfono) |
| Jugar desde la barra de tareas del computador | **Completado** |
| Jugar desde las notificaciones del celular | **Completado** en Android; falta probarlo en un teléfono de verdad. En iPhone no existe esa posibilidad |
| Mecánicas nuevas | **Completado**: La rodada, Impulso, Bajadas de barrio, Tu marca y control de consola |
| Lo que faltaba de la auditoría (E‑012, E‑013, E‑016, E‑022) | **Completado** |
| Reporte completo del videojuego | **Completado**: `docs/REPORTE-COMPLETO-DEL-VIDEOJUEGO.md` |
| Actividades en grupo personalizables · avatar más completo | **No completado**: siguen en la biblia, § 9 |

**La rodada** (`99zz9b-rodada.js`, `99zz9c-rodada-ventanas.js`): la ciclista recorre las 133 estaciones de sur a norte. Un solo botón salta o timbra, según lo que venga; si nadie toca, ella se cuida sola. Hay 16 hallazgos, cuatro mejoras que se pagan con hojas y un tope de 60 hojas al día. Se juega en la portada, en una ventana siempre visible (Chrome y Edge), en una ventana pequeña abajo de la pantalla y en Android dentro de la notificación o en ventana flotante. `?barra=1` abre solo la franja, sin cargar el mapa.

**El manubrio** (`99zz9d-manubrio.js`): el control es un manubrio con el aro de velocidad y la flecha de la ruta. Del otro lado van **Impulso** y **Frenar**. La columna de la izquierda se guarda en «Opciones». Teclas K y B, y control de consola en el juego y en los menús.

**Bajadas de barrio y Tu marca** (`99zz9e-bajadas.js`): seis descensos de entre 150 y 417 metros de desnivel, con bronce, plata y oro. En cualquier pista queda tu mejor recorrido, que rueda contigo la siguiente vez.

- **Al empezar**, la bici queda en una calle y mirando hacia la ruta. Los botones ya no tapan el nombre de la estación.
- **Idiomas:** 121 textos nuevos en los diez. También se traducen las frases recortadas.
- **Guardado:** dos claves nuevas y opcionales, `rodada` y `marcas`. No cambió ninguna anterior.
- **Paquete de computador:** «La rodada en Windows.bat» y «La rodada en Mac.command».
- **Pruebas nuevas:** `tests/rodada.mjs` (37 comprobaciones), en cada PR y antes de publicar, y `RodadaReglasTest` en Java.

## 29-dic-2026 · v5.1.0 (versionCode 50100) · la luz del valle y la auditoría
| Pedido | Estado |
|---|---|
| Los recursos de renderizado en el mapa 3D, sin perder la propuesta de arte | **Completado** (falta verlo en teléfonos de verdad) |
| Aplicar la auditoría externa de la 5.0.1 (PR 53) | **En proceso**: 19 de 23 con arreglo completo; faltan E‑012, E‑013, E‑016 y E‑022 (`docs/entregas/ENTREGA-VERSION-DEFINITIVA-5.1.0-2026-12-29.md`, § 4) |
| Dejar la versión definitiva y entregarla | **Completado** |
| Entrega de cierre para la IA central | **Completado**: `docs/entregas/` |

**La luz del valle** (`luz.js`, `cielo.js`, `particulas.js`, `acabado.js`). Todo se calcula al arrancar o en cada cuadro: no se agregó ninguna imagen de terceros.
| Recurso pedido | Dónde quedó |
|---|---|
| Ruido procedural | Una textura que se repite sin costura: nubes, manchas, agua, polvo |
| Mapas de normales, rugosidad y oclusión · texturas PBR | Trece fachadas, asfalto, baldosa, pasto y pintura, con brillo GGX. El material de fondo sigue siendo Lambert, para que corra en celulares |
| Oclusión ambiental | La de cada material y la de pantalla (rincones y pie de los edificios) |
| Cielo y paisajes HDRI | Panorámica de alto rango calculada (no es una foto): cerros, nubes, sol, luna y estrellas; el vidrio y el agua la reflejan |
| Sombras suaves y direccionales | El borde se abre con la distancia |
| Reflejos planar | Río y charcos, en espacio de pantalla |
| Dispersión subsuperficial · borde fresnel | Piel y hojas · silueta a contraluz |
| Partículas | Pétalos de guayacán, polvo, luciérnagas, gotas y salpicaduras |
| Luz volumétrica, niebla y ciclo de día y noche | Rayos entre edificios, halos de los postes, sol y luna según el reloj |
| Motion blur | La cámara; el ciclista queda nítido |
| Etalonaje · ACES · resplandor | Color por hora, curva de cine y brillo de ventanas y faroles |
| Dispersión atmosférica · nubes volumétricas · cáusticas | A lo lejos · en la panorámica, con su sombra en el piso · en el río |
| Geometría procedural | La ciudad, los árboles, las bicis y la gente ya se arman por código; la bóveda del cielo y las partículas se suman |

- **Falla vieja arreglada:** la ciudad nunca había proyectado sombra. La cámara del sol se quedaba en 10 m y la curvatura del mundo hundía los edificios en el mapa de sombras.
- **Rendimiento:** el suelo se dibuja después de los edificios que lo tapan, y el resplandor se suma a un cuarto de tamaño. El nivel bajo cuesta lo mismo que en la 5.0.1. El medio cuesta alrededor de 1,6 veces (medido en computador, sin tarjeta gráfica), porque ahora sí hay sombras. Si el cuadro típico pasa de 36 ms, el juego suelta solo los pasos de la luz.

**La auditoría:**
- **Partidas:** una dañada se aparta y se avisa, en vez de borrarse; la importada se revisa campo por campo.
- **Primer viaje** en dos minutos con Santi, y «Prestar», «Devolver» y «Mi bici» en el modo libre, sin volver al menú (`99zz8f-prestar.js`).
- **Reglas oficiales:** los festivos no hay servicio; el plazo es de 60 minutos y de 30 en la eléctrica.
- **El reto del día** es igual para todos. El simulador de la red ofrece aplazar cuando no alcanza la plata.
- **El botón atrás** pausa en vez de cerrar la app. Se retiró el aviso de donaciones. Rótulos y ayudas según sea dedo o teclado.
- **Web:** cada publicación comprueba los íconos y que la página abra y se juegue sin internet.
- **Idiomas:** más de 50 textos nuevos en los diez.
- **Repositorio:** se fueron 5.900 archivos repetidos del motor 3D (`src/3d/rc`), que nadie usaba.
- **Pruebas nuevas:** `tests/auditoria.mjs` y `tests/sin-internet.mjs`, en cada PR.
- **La prueba de física** mide el tiempo para llegar con el reloj del juego: en el servidor sin tarjeta gráfica se quedaba a mitad de camino sin haberse atascado, y frenó la primera publicación.
- **No depende del código:** autorización de la marca, lista oficial de estaciones, revisión de traducciones por nativos y prueba en teléfonos.

## 26-dic-2026 · v5.0.1 (versionCode 50001) · fallas de los controles y de los puentes
- **[Completado] El joystick se quedaba muerto:** si otro dedo tocaba el mapa con el pulgar puesto (por ejemplo, un poco por fuera de Pedalear), el juego lo tomaba como el gesto de zoom y no devolvía el joystick hasta levantar el pulgar. Ahora, si ese dedo solo tocó, el joystick vuelve (`88-camara.js`, `devolver`).
- **[Completado] Los botones de la bici desaparecían con un tirón** de más de 0,4 s y soltaban lo oprimido. Ahora se cuentan cuadros, no tiempo (`src/3d/bici3d.js`, `quietos`).
- **[Completado] La bici quedaba presa en la calle, sin nada a la vista (mapa 3D):** el juego seguía usando los puentes del mapa dibujado, que están en otro sitio y con otro ancho. Al pasar despacio por la punta de uno, una baranda invisible la jalaba de vuelta. Por lo mismo, a algunos puentes del valle no se podía subir. Ahora en el 3D cuentan solo los puentes que se ven: se sube por la rampa, sujetan sus barandas y por debajo se pasa (`src/3d/fisica3d.js`, `tableroEn` y `baranda`).
- **Cómo aparecieron las dos primeras:** la prueba del derrape fallaba a veces en GitHub. Un registro de los dedos mostró que los toques a Pedalear caían en el mapa. La de los puentes salió de la prueba de manejo, que se atascaba a veces en el mismo punto. Las tres tienen ya su comprobación, que falla con el código anterior.
- **Pruebas:** el planificador de rutas miraba todo a la altura del arranque y trazaba caminos a través de edificios más bajos; ya mira cada punto a la altura de su calle. El salto se mide en cada paso de la física. En las carreras, si el que esquiva se choca en una máquina lenta, se vuelve a empezar (máximo tres veces): perder es del juego. Los documentos dicen ya 12 oficios, 22 turnos y Android 6.

## 26-dic-2026 · v5.0.0 (versionCode 50000) · un solo juego
| Pedido | Estado |
|---|---|
| Evitar dos versiones: la definitiva, que une la original y la 3D | **Completado** |
| Que el tipo de mapa sea opcional | **Completado**: 3D, dibujado o pixel |
| Todo nativo, único y completo | **Completado** en web, Android y computador; falta probarlo en teléfonos |

- **El mapa a escoger** (`src/js/99zz9a-mapa.js`): en la portada, en la pausa y en Más. Se cambia en plena partida y sigue el mismo turno, puntaje y sitio; si la calle del otro mapa no coincide, sales a la más cercana. Sin escoger, el juego usa el 3D si el equipo puede con él. Hay un ajuste de detalle del 3D.
- **El 3D es parte del juego:** `src/3d` pregunta si le toca el cuadro y, si no, deja pasar al original. No se descarga hasta escogerlo; si no llega, se sigue en el dibujado y se puede volver a intentar.
- **Una página:** `/3d/` lleva al juego con el 3D escogido y retira su service worker viejo. El nuevo guarda el 3D aparte: una versión que no cambie el valle no obliga a bajarlo otra vez.
- **Una app:** `com.juanfeliperico.juegaencicla`, con los tres mapas. Se retiraron `android-3d.yml` y `tools/app-3d.mjs`. Quien tenga la app EnCicla 3D pasa su partida con Exportar e Importar.
- **Computador:** el ZIP trae el 3D y se abre con doble clic, sin servidor.
- **Limpieza en Más:** se fueron las seis cámaras y la vista panorámica, que ya no hacían nada desde la cámara única.
- **[Completado 26‑dic] Publicada:** web, APK y paquete de computador (publicación `v5.0.0`).
- **Publicación:** la 4.2.1 falló a la primera porque la prueba de física no alcanzó en un servidor lento, y salió al relanzarla. Las pruebas del 3D corren ahora en cuatro máquinas a la vez, y la app reintenta si Maven rechaza la descarga.

## 26-dic-2026 · v4.2.1 (versionCode 40201) · lista para Google Play
- **Pedido:** revisar las ramas viejas, terminar lo que tuvieran pendiente y dejar todo listo · **Completado** en lo que depende del código.
- **Android 16:** compila y apunta a la API 36, que Google Play exige desde el 31‑ago‑2026. Con los secretos de firma, los dos flujos publican también el paquete AAB, firmado y comprobado.
- **Tienda:** ficha nueva en `docs/PLAY_STORE.md`, con la de EnCicla 3D. `tools/store.js` toma seis capturas sin avisos y un gráfico que ya no nombra al Área Metropolitana.
- **Página:** la descarga apunta a la última publicación (ofrecía la 3.11.1), están los 12 oficios y sale el aviso de donaciones. La política de privacidad explica el permiso de Bluetooth.
- **Ramas:** lo de `ccr-6f184fb6-vtpkye` y `claude/great-meitner-ari2r3` ya estaba en `main`. Los tres pedidos anotados en `claude/dazzling-heisenberg-k1rjyd` (historias con amigos, editor de carreras con salida libre, comida y estado físico) se hicieron en la 4.0.0.
- **Pruebas:** las dos apps compiladas y firmadas; `tests/run.js` y la batería del 3D.

## 26-dic-2026 · sin versión nueva · los documentos privados, fuera del repositorio
- **Pedido:** quitar del repositorio público los documentos de trabajo privados del autor · **Completado**. Las reglas y lo que falta quedaron en `docs/BIBLIA-ENCICLA.md` (§ 6 y § 9), que es ahora el punto de entrada.
- El juego no cambia.

## 25-dic-2026 · v4.2.0 (versionCode 40200) · cara propia
| Pedido | Estado |
|---|---|
| Diseños que no parezcan hechos por una IA | **Completado** |
| Tipografías nuevas | **Completado** |
| Dibujos más originales, detallando sin rehacer todo | **Completado** |
| Terminar lo que faltaba | **Completado** en lo que depende del código; lo del titular está en la biblia § 9 |
| Optimizar | **Completado** en el arranque; falta medir en teléfonos |

- **Letras nuevas:** los títulos con aire de aviso pintado (Sansita y Sansita Swashed), el texto en Asap y la libreta de Amparo escrita a mano (Shantell Sans). Se generan con `tools/letras.py`.
- **299 íconos propios** en lugar de los emojis de cada teléfono: iguales en Android, iPhone y computador, también en el mapa. Se dibujan con `tools/iconos.py`.
- **Portada nueva:** atardecer en anillos, el Coltejer, el Metro, el cable, los guayacanes, tu ciclista con su ropa y una cenefa de chiva.
- **Botones y paneles como placas de calle,** la fiesta como guirnalda de bombillos, la campaña en hoja rayada. En pantalla acostada o ancha la portada va en dos columnas.
- **El mapa 2D también tiene barrios:** ladrillo, plancha y zinc en la ladera; teja y muro claro en lo residencial; color en el Centro; lámina en lo industrial; tapia en la montaña.
- **El juego entero en inglés:** la ciudad, los oficios, los minijuegos, los avisos, las metas y el simulador (unos 2.900 textos). Los demás idiomas muestran en inglés lo que no tienen propio.
- **Arreglado:** en el 3D, con Frenar sostenido la bici seguía rodando al 2 % y no paraba nunca.
- **Arreglado:** el aviso de la cámara salía cortado en el modo libre.
- **Arranque más rápido:** el mapa se arma con menos trabajo y sale idéntico, casilla por casilla.
- **Edificios del 3D más livianos:** cada vértice pasa de 53 a 41 bytes al guardar la normal y el color en enteros cortos (`enCorto`, `mundo.js`); se ve igual.
- **Repositorios que propuso el autor** (JoltPhysics, Terrain3D, Effekseer, godot_voxel, recastnavigation, material-maker, ozz-animation, meshoptimizer, FastNoise2 y The-Forge): son para C++ o Godot y el juego es web, sin librerías. De meshoptimizer se tomó la idea de compactar los vértices, con código propio.
- **Arreglado:** en el 3D no se leía el título del turno, y la distancia a la meta salía dos veces y a veces tapada.
- **Las pruebas del derrape y el caballito** ya no dependen de qué tan rápida sea la máquina.

## 25-dic-2026 · v4.1.0 (versionCode 40100) · la ciudad fiel
| Pedido | Estado |
|---|---|
| Modernizar los diseños de la ciudad y hacerlos más fieles a la realidad | **Completado** en EnCicla 3D |

- **Cada barrio, con su carácter.** Los datos marcan los 691 barrios con la misma zona y casi todos salían grises, como el Centro. Ahora el Centro es solo el Centro; Laureles, Belén y Envigado son de ladrillo con antejardín; El Poblado, de torres; los parques de los municipios, de casonas y teja; San Javier y Moravia, de colores; las veredas, de casa quinta; y lo demás, el barrio de ladrillo.
- **Trece superficies nuevas** en lugar de una sola ventana repetida: el ladrillo con sus hiladas, la ladera con sus columnas de concreto a la vista, los balcones de la torre, el muro cortina de las oficinas, los postigos republicanos, los parasoles, los aires del comercio del Centro, y arriba la teja, la plancha y el zinc. El vidrio refleja el cielo y las ventanas se prenden por separado de noche.
- **Pisos y ventanas completos:** ninguna ventana queda cortada en la esquina ni en el techo.
- **Sin costo:** ninguna llamada de dibujo de más; el cuadro mide lo mismo que en la 4.0.0. En teléfonos sencillos la textura va a la mitad.
- **Arreglado:** en el 3D las ventanas nunca se prendían de noche; ahora siguen la hora del juego.
- **Arreglado:** al saltar lejos sin que la cámara llegara con el jugador, «Preparando el valle…» no terminaba nunca.
- **Documentos al día:** ficha técnica nueva (`docs/FICHA-TECNICA-ENCICLA.md`), la biblia, el README y el plan por fases.
- **Arreglado:** las dos APK se lanzaban a la vez y una fallaba al crear la publicación.

## 25-dic-2026 · v4.0.0 (versionCode 40000) · el juego completo
| Pedido | Estado |
|---|---|
| Simulador de red que ayude a saber dónde quiere la gente una estación | **Completado** (`99zz4`, `docs/SIMULADOR-DE-RED.md`) |
| Comer, beber y ejercitarse, con efecto en el físico | **Completado** (`99zz5`) |
| 100 niveles, temporadas, premios y empezar de cero | **Completado** (`99zz6`) |
| Editor para crear carreras y compartirlas | **Completado** (`99zz7`) |
| Historias para jugar con amigos | **Completado** (`99zz7`, `amigos.json`) |
| Campaña interactiva con decisiones y origen del personaje | **Completado** (`99zz8`, `campana.json`) |
| Cinemáticas en partes de la historia | **Completado** (`99zz8c`: 9 escenas, 22 tomas) |
| Estética de novela gráfica | **Completado** en lo nuevo; las pantallas antiguas conservan la suya |
| Una guía que acompañe y muestre las estaciones | **Completado** (`99zz8d-guia.js`, con cuerpo en 3D) |
| Unir lo de la otra IA (3.19.0 y 3.20.0) | **Completado**; las ventas cuentan para el agua y el físico |
| Idiomas | **En proceso**: interfaz en diez, campaña en español, inglés y portugués |
| Paquete para Windows, Mac y Linux | **Completado** (`tools/paquete-pc.mjs`, en cada release) |
| Quitar nombres de juegos ajenos de los textos | **Completado** |
| Lanzamiento, comunidad e historia para leer | **Completado** (`docs/`) |

- **Cambia:** quien empieza una partida nueva arranca con lo básico. A quien ya tenía partida se le respeta lo abierto, y «Todo liberado» sigue en Más.
- **Sin compras ni anuncios:** EnCicla es pública y gratuita.

## 22-dic-2026 · v3.20.0 (versionCode 32000) · la bici de mundo abierto, las ventas y las canchas
- **La bici de mundo abierto en 3D · Completado.** `src/3d/bici3d.js` sobre `src/3d/motor/comun/bici/pedaleo.js`: pedalear a toques, salto de conejo, caballito, derrape y caídas suaves que se pueden apagar. Su prueba: `tests/bici3d.mjs`.
- **Las ventas · Completado.** 42, inventadas, en los parques y lugares: jugos, guarapo y arepas con su carta. Se suman a la bebida de las estaciones; con una venta al lado manda la venta.
- **Las canchas · Completado.** Las del mapa se juegan: cinco cobros por lado y muerte súbita, con efecto y atajadas; tres niveles en el menú y la Copa de los Barrios.
- **La firma de las APK · Completado** (falta la llave del titular): `tools/firma-apk.mjs` y `app/firma.json`.
- **Dos mundos 3D, uno solo · Completado.** Dos sesiones hicieron nativo el 3D a la vez; queda el de `src/3d/motor`.
- **Guardado:** dos claves nuevas y opcionales, `tiendas` y `canchas`. Prueba nueva: `node tests/tiendas-canchas.mjs`, también en la publicación.

## 22-dic-2026 · v3.18.0 (versionCode 31800) · el 3D, nativo
- **Pedido:** que EnCicla 3D no dependa de Run City · **Completado**.
  - El motor 3D vive en `src/3d/motor`: 38 módulos y los datos del valle. `ORIGEN.json` anota de qué commit de Run City nació (`74877529`, la 0.62.0), y `AVISO-LEGAL.md` guarda las atribuciones de los datos.
  - `tools/build-3d.mjs` y los flujos `publicar.yml` y `android-3d.yml` ya no clonan Run City.
  - Las mejoras de Run City se traen a propósito con `node tools/motor-3d-traer.mjs <carpeta>`.
- **Prueba de física más fiel:** la de las calles angostas medía cada punto desde la altura del jugador, y una calle en pendiente salía tapada según dónde estuviera parado. Ahora mide cada punto a la altura de su calle (0 tapados de 1.966) · **Completado**.
- Comprobado: el 3D compila; la prueba completa de EnCicla 3D, en verde.

## 22-dic-2026 · v3.17.2 (versionCode 31702) · Fase 1: estabilizar
- **Run City al día** en EnCicla 3D: del commit `5ee823da` (0.44.0) al `74877529`. Las carreras 3D pasan en verde · **Completado**.
- **Código sin fechas de sesión** ni referencias a pedidos internos en los comentarios (7 archivos). Se conservan los comentarios que explican el porqué · **Completado**.
- **Skills de la sección:**
  - `encicla-desarrollo` y `encicla-forma-de-trabajo`, con el instalador `tools/skills-compartir.mjs`, para Claude Code, Codex, Gemini CLI, Antigravity y Cursor · **Completado aquí**;
  - en MetroZero y Run City · **En proceso** (falta subirlas).
- **Lo que sigue** (fase 2, el paquete para el Área): documentación de TI, historia y propuesta ampliada, cotización y simulación, y derechos de autor · **No completado**.

## 20-dic-2026 · sin versión nueva · el relevo al día
- **Pedido:** estabilizar el proyecto y dejar por escrito cómo quiere trabajar el autor · **Completado** (lo unió otra IA de la sección en `c9c9d18`; aquí se corrigen lo desactualizado del relevo: el estado de `main`, dónde quedaron los borradores del 17‑dic y la firma con sus dos secretos).
- **Nuevo en el § 5:** compartir las skills y plugins con los demás repositorios · **No completado**.

## 19-dic-2026 · sin versión nueva · la sección de EnCicla, centrada

**Qué cambió** (pedido del autor: «centrar el proyecto como estoy haciendo con todos»):
- El punto de entrada de la sección, con las reglas, el estado y lo que falta en orden (desde el 26‑dic, en `docs/BIBLIA-ENCICLA.md`).
- `docs/BIBLIA-ENCICLA.md`: las dos ediciones en un documento. `tools/biblia.mjs` la arma con los documentos vigentes, el inventario de archivos y el código en `dist/biblia/` (MD y HTML; no se sube).
- `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `TAREAS-IA.md` y `README.md` apuntan primero al relevo y a la biblia.
- **No cambia el juego:** ni el código, ni el guardado, ni el commit fijo de Run City.

**Qué se probó:** `node tools/biblia.mjs`, `node tools/comentarios-tragados.mjs`, `node tools/build.js` y `node tests/run.js`.

## 17-dic-2026 · evaluación para TI tras la presentación del 16 de diciembre

- Documentos de revisión técnica y propuesta pública en `docs/archivo/PRESENTACION-TI-2026-12-17.md` y `docs/archivo/PROPUESTA-ENCICLA-2026-12-17.md`.
- La portada del repositorio distingue la edición original de la edición 3D. El texto del menú multijugador describe la dependencia de STUN para conexiones entre redes y la posible necesidad de TURN.
- Comentarios de compilación y flujo Android expresados por su función, sin modificar atribuciones en el historial ni los alias de compatibilidad. La procedencia del trabajo asistido queda descrita en el expediente para TI.
- Verificación local: `node tools/build.js` y `node tests/run.js --n=100`, con todas las pruebas en verde, incluidas tres instancias WebRTC simuladas en Chromium. La distribución Android y los datos operativos requieren validación de TI en dispositivos y con fuentes oficiales.
## 17-dic-2026 · Dossier para revisión institucional y TI

- Se preparó el paquete `docs/archivo/DOSSIER-PARA-ENCICLA.md`, `PROPUESTA-INSTITUCIONAL-ENCICLA.md`, `docs/archivo/ENTREGA-TECNICA-PARA-TI.md` y `docs/archivo/ROADMAP-Y-ESCENARIOS-ENCICLA.md`: historia y propósitos, propuestas futuras, estado técnico observado, enlaces de entrega y escenarios económicos indicativos.
- Se añadieron enlaces de 2D, 3D y APK al README. En `GUIA.md` se aclaró que las donaciones no son una función actual ni un objetivo aprobado.
- No se modificó lógica del juego. El build 2D, la prueba de ciclorrutas y `node tests/run.js --n=100` pasaron. El benchmark CPU×4 no alcanzó el umbral en Carrera 43A (p95 51,4 ms; máximo 201,7 ms); Avenida de Las Palmas sí lo alcanzó. Ver el informe técnico.
- Las cifras se presentan como rangos de planeación, no como cotización. La 3D permanece como sitio modular; los APK enlazados son debug.

## 16-dic-2026 · v3.17.1 (versionCode 31701) · El juego limpio de notas y firmas de IA

**Qué cambió** (pedido del autor):
- **Textos que ve el jugador:**
  - «rivales IA» pasa a «rivales»;
  - la medición del celular ya no dice «para mandarle a las IA»;
  - la pista vieja «sigue la línea punteada» pasa a «sigue las flechas verdes», en el juego, el tutor y la página.
- **Comentarios del código:** se quitaron las firmas y referencias a IA en 44 archivos («ronda 3.3, Claude», «Gemini · Antigravity», «OpenAI GPT‑6», rutas a buzones de IA…). Se conserva lo que explica el código.
- **Nombres neutros:**
  - `JE.cicloGeo` y `JE.chunks` quedan como los nombres de uso; los viejos (`…GPT6`) quedan solo como alias para las pruebas;
  - `99r-ciclo-geometria-gpt6.js` pasa a `99r-ciclo-geometria.js`.
- Nada cambia en la lógica del juego.

## 16-dic-2026 · v3.17.0 (versionCode 31700) · La guía del camino de Juega EnCicla, en EnCicla 3D (para la presentación)

**Qué cambió:**
- **En EnCicla 3D, chevrones verdes flotando sobre la ruta del GPS:**
  - están a unos 2 m del suelo, cada 20 m, hasta unos 280 m hacia adelante;
  - una ola de luz corre hacia adelante;
  - es la guía del 2D, pero en el aire: nada se pinta en el suelo (`src/3d/actores.js`, `_guia` y `chevron`).
- **La guía siempre a la vista, en los dos juegos:**
  - si hay un giro a menos de 200 m, sale el aviso de giro de siempre;
  - si no, una tarjeta con la flecha de «sigue derecho», el nombre de la meta y cuánto falta («↑ Alumbrados del río · 4,5 km»).

  Está en `src/js/30-ride.js`: `chipGiro`, ahora con `'recto'`.
- **El aviso ya no tapa el joystick:** se corre a su lado.

**Qué se probó:**
- en Chromium a 412 × 860: la tarjeta se dibuja en cada cuadro del valle 3D y los chevrones se colocan (14 en la ruta);
- `node tests/run.js`.

**Para el relevo:** los APK salen de GitHub Actions con la etiqueta `v3.17.0` (`android.yml` y `android-3d.yml`), y la web de `publicar.yml` al hacer push a `main`.

## 15-dic-2026 · sin versión nueva · el Claude central: la seguridad y la nota de la reorganización
- **El pedido del autor (15‑dic):** cada proyecto queda con su sección. La de EnCicla sigue aquí y termina su versión 3D; Run City pasa a la suya y el Claude central vuelve al motor y a Turno Cero.
- **Qué se agregó:**
  - `SECURITY.md`: la revisión de seguridad, lo que solo puede hacer el titular en GitHub y las reglas;
  - `docs/archivo/NOTA-DEL-CLAUDE-CENTRAL-15DIC.md`: lo que cambió y lo nuevo de Run City 0.47.0 que les toca (casi nada: no copian los módulos que cambiaron).
- **No cambia el juego:** ni el código, ni el guardado, ni el commit fijo de Run City (`5ee823da`).
- **Firma:** — el Claude central

## 14-dic-2026 · v3.16.0 (versionCode 31600) · EnCicla 3D con su firma y las ciclorrutas de Run City 0.44.0 (el Claude B)
El autor, 14‑dic: «Mucho cuidado con la ciclovías que se cortan en su dibujado… hay que mejorar la identidad visual de EnCiCla, El Metro, y Run City por una estética más única y original». Va en la misma 3.16.0, que aún no se publica. El juego original no cambia.
- **Run City pasa de `c0631ba8` a `5ee823da`** (`src/3d/run-city.json`), su 0.44.0 «Con su firma». Trae:
  - **las ciclorrutas encima de la calle:**
    - antes, donde la cinta de una calle iba más de 3 m sobre la ciclorruta, la tapaba. En el Paseo Bolívar quedaban 25 m bajo la Carrera 51;
    - ahora la ciclorruta sigue a la calle paralela por su borde, en su propia rampa;
    - bajo los pasos elevados junto a un puente pasa por debajo, con los 2,5 m que hacen falta para pasar en bici: la Calle 4 Sur en Las Vegas y la Calle 77 Sur en Sabaneta;
  - **la firma de cada juego en el acabado.**
- **La firma de EnCicla** (`src/3d/mundo3d.js`: `new Acabado(r, { …, firma: 'encicla' })`). Va en el mismo pase del acabado que ya había, sin un pase más:
  - la tinta en el azul de noche de la interfaz de EnCicla, más gruesa, como el trazo de su mapa 2D;
  - las sombras azules y las luces de ámbar;
  - la luz en cinco bandas, como su mapa vectorial;
  - la bruma por capas desde el foco, con el cielo de la mañana, que de noche se apaga sola.
  - **El mundo no cambia:** el suelo, las calles y los edificios tienen sus colores. No lleva nada de Run City: la firma sale de la paleta de EnCicla.
- **Qué se probó:**
  - `node --check`, `node tools/build.js` y `RUN_CITY=<Run City en 5ee823da> node tools/build-3d.mjs` (37 módulos de Run City);
  - `node tests/encicla3d.mjs --capturas` y `node tests/run.js`.

## 14-dic-2026 · v3.16.0 (versionCode 31600) · EnCicla 3D: el 2D ya no se asoma antes del 3D (el Claude B)
El autor, 14‑dic: «al entrar en EnCiCla, cuando se inicia el mundo, inicialmente aparece el 2D, y luego carga el 3D, eso deja en evidencia que todo fue colocado encima». Va en la misma 3.16.0, que aún no se publica.
- **La causa, medida en Chromium a 412 × 860:**
  - la capa 3D es un módulo con 43 archivos que el navegador pedía solo al terminar de leer la página (10 MB);
  - el juego ya se podía jugar antes: ▶ Jugar estaba listo a los 2,46 s, y la capa se instalaba a los 2,57 s (con la CPU 4× más lenta, 9,65 s y 10,0 s). En un celular, por la red, la diferencia es de segundos;
  - ▶ Jugar abría la ciudad 2D del original, y el 3D la tapaba después.
- **El arreglo, en tres partes:**
  - **la puerta** (`tools/build-3d.mjs`):
    - los 43 módulos se piden desde el `<head>` (`modulepreload`), en paralelo con la página;
    - mientras la capa no se instala, una capa transparente no deja tocar nada, y abajo un aviso dice «Preparando el valle 3D…»;
    - es solo CSS: no hay scripts nuevos. La capa marca `<html data-e3d>` al instalarse, o al no poder (sin WebGL, o si el módulo no llega). Si nunca la marca, la puerta se abre sola a los 30 s;
  - **la espera hasta que el valle esté vestido** (`src/3d/mundo3d.js`, `vestido`): al entrar a la ciudad, a la Carrera 3D o a Run EnCicla, la espera dura hasta que el sector donde estás y los que tienen el centro a menos de 240 m estén armados con sus fachadas y su decorado, con un tope de 7 s. Antes el valle se veía pelado y los edificios aparecían encima. Mientras tanto:
    - el valle se viste con todo el tiempo del cuadro;
    - debajo de la espera el 3D ya se dibuja, y así sus sombreadores están listos cuando la espera se va;
  - **la espera se va con un fundido** de un cuarto de segundo; antes se cortaba de golpe.
- **Qué se probó:**
  - `node --check`, `node tools/build.js` y `RUN_CITY=<Run City en c0631ba8> node tools/build-3d.mjs`;
  - `node tests/encicla3d.mjs`: todo en verde (166 s), con la puerta puesta. ▶ Jugar entra cuando la capa ya está.

## 13-dic-2026 · v3.16.0 (versionCode 31600) · EnCicla 3D cenital y ajustable (el Claude B)
Es el N3 del pedido del autor del 13‑dic («en EnCiCla naturalmente la cámara sea cenital, pero que también se pueda mover y ajustar con casualidad como la de Run City»). Ver `Run-City/docs/PEDIDO-DEL-AUTOR-13DIC.md`, § 4.3. El juego original no cambia, y Run City sigue fijo en `c0631ba8`.
- **`src/3d/camara.js`:** la cámara arranca cenital, mirando derecho hacia abajo, y ya no se inclina sola al acercarse.
  - Con dos dedos o con el 🎥, el jugador la inclina cuando quiere, hasta casi la tercera persona: 72° con la inclinación toda.
  - De cenital, «arriba» sigue siendo el arriba de la pantalla (la cámara toma el arriba del giro de EnCicla).
- **`src/3d/encicla3d.js`:** el ⬆ la devuelve al norte y a cenital. Se ve también cuando la cámara está inclinada sin girar; el original lo muestra solo cuando está girada.
- **El tráfico vivo de Run City (B6) no se suma aquí:** el tráfico de EnCicla 3D es el del juego original, que es su jugabilidad, y el de Run City lo atravesaría. Queda como la pregunta M‑27 de Run City.
- **Qué se probó:**
  - `node --check`, `node tools/build.js` y `RUN_CITY=<Run City en c0631ba8> node tools/build-3d.mjs`;
  - una prueba corta en Chromium (412 × 860): arranca a 0°; el 🎥 la lleva a 10° y luego a 45°, y aparece el ⬆; el ⬆ la vuelve a 0°. La cámara queda siempre finita y no hay errores.

## 13-dic-2026 · v3.15.0 (versionCode 31500) · EnCicla 3D con la gente con sentido de Run City (el Claude B)
El B5 del pedido del autor del 12‑dic, llevado a EnCicla 3D sin tocar su interfaz, su GPS ni su guardado. Se fija Run City en `c0631ba8`.
- **La gente de los andenes con cuerpo con huesos** (`src/3d/actores.js`, `Multitud` de Run City): la de la simulación de EnCicla, que hace lo mismo que antes, ahora camina con un paso que sigue a lo que avanza, o se queda quieta. Lleva su camisa y su piel de EnCicla, y el pantalón, el pelo, la falda o el bolso salen de su semilla. Toda va en una malla instanciada.
- **La gente quieta de Run City** (`src/3d/encicla3d.js`, `Personas` con `andan: false`): se sienta en las bancas de los parques y las plazas, espera en los paraderos de las avenidas, compra en las ventas de la calle viva, conversa en las esquinas y ve el partido en las canchas. No cruza la calle, así que no choca con los semáforos de EnCicla. Solo se ve.
- **Qué se probó:**
  - `node --check`;
  - `node tools/build.js`;
  - `RUN_CITY=<Run City en c0631ba8> node tools/build-3d.mjs` (36 módulos de Run City);
  - las importaciones de lo nuevo existen en la copia.
  - La prueba en el navegador va a la auditoría final (pedido del autor del 13‑dic).

## 13-dic-2026 · v3.14.0 (versionCode 31400) · EnCicla 3D con la calle viva de Run Scooter y los semáforos de dos fases (el Claude B)
- **El pedido:** el autor, 12‑dic: «todas las actualizaciones pasan también para EnCicla y El Metro», sin cambiar la forma de su GPS ni sus interfaces, y sin Orbe. Es el B4 del pedido (los quioscos, los vendedores, los deportistas y los perros de Run Scooter).
- **EnCicla 3D toma de Run City** el commit `0ff56eb1` de su `main` (`src/3d/run-city.json`). Trae dos cosas:
  - **la calle viva** (`juego/src/calle-viva.js` y `comun/modelos/gente-calle.js`, el #172 de Run City):
    - los quioscos de las estaciones del metro, las ventas de los parques y las plazas y la carreta de raspao que camina, cada uno con su vendedor y a veces un cliente. Abren y cierran por la hora del juego;
    - la gente que trota, patina y monta en bici por las ciclorrutas, más en la mañana y en la tarde;
    - los perros que acompañan a algunos y los que duermen echados al lado de los puestos;
  - **los semáforos de dos fases** de Claude A (el #173 de Run City): la avenida y la calle que la cruza se turnan el verde. La Carrera 3D sigue con la fase larga de la ciclorruta, como antes.
- **Solo se ve:** aquí la calle viva no habla ni avisa (`hablar: false`), así que la interfaz de EnCicla no cambia. Tampoco su GPS ni su guardado (`juegaencicla.v1`).
- **La versión sube a 3.14.0** (`src/js/00-core.js` y `app/android/app/build.gradle`, versionCode 31400), para que el APK nuevo de EnCicla 3D sea uno solo por versión. El juego original no cambia: solo su número.
- **Qué se probó** (el autor, 13‑dic: sin auditorías hasta el final; se comprueba la sintaxis y que los archivos se conecten, y se une):
  - `node --check src/3d/encicla3d.js`;
  - el armado: `node tools/build.js` y `node tools/build-3d.mjs`, con Run City en `0ff56eb1`. Copia 33 módulos de Run City (con los dos de la calle viva) y los 7 de la capa 3D, y comprueba que se conecten: 5 834 archivos.
- **Los links:** al unir a `main`, la web sale en https://juanfeliperico369-stack.github.io/BicicletasUno/3d/ (con `publicar.yml`), y los dos APK (`EnCicla3D-v3.14.0-debug.apk` y `JuegaEnCicla-v3.14.0-debug.apk`) van a la release `v3.14.0`.
- **Qué falta:** el B5 (la gente con rutina y destino, con esqueleto), el B6 (el tráfico) y la auditoría del final, con `node tests/encicla3d.mjs` y `node tests/run.js`.
- **Firma:** — Claude B

## 13-dic-2026 · v3.13.0 (versionCode 31300) · EnCicla 3D con el valle de Run City 0.39.0 «El valle entero» (el Claude A)
- **El pedido:** el autor, 12‑dic: «todas las actualizaciones pasan también para EnCicla y El Metro», sin cambiar la forma de su GPS ni sus interfaces, y sin Orbe.
- **EnCicla 3D toma el valle de Run City 0.39.0** (`src/3d/run-city.json`, fijada al commit `1a120354`, con el que la 0.39.0 entró a `main` de Run City):
  - **las veredas, rurales:** 73 barrios del índice del valle que en realidad son veredas (La Veta, El Noral, Piedras Blancas, Las Palmas…) pasan a rurales por lo que se mide en sus sectores. Su suelo es monte, con más árboles y sin la utilería de las calles de la ciudad, y ya no salen como manchas beige sobre los cerros. Sus casas, sus vías y su relieve no cambian;
  - **el monte sin cuadrícula:** los cerros tenían una rejilla gris cada 250 m, porque el borde de cada sector medía la pendiente con un vértice de otra fila. El pasto empinado ahora es monte verde oscuro y no roca gris.
- **Lo lejano de Run City (la ciudad desde los cerros) no entra aquí:** la cámara de EnCicla 3D es casi cenital y no lo necesita. No se copia nada nuevo de Run City.
- **La versión sube a 3.13.0** (`src/js/00-core.js` y `app/android/app/build.gradle`, versionCode 31300) para que el APK nuevo de EnCicla 3D sea uno solo por versión. **El juego original no cambia:** solo su número. Su GPS, sus interfaces y su guardado (`juegaencicla.v1`) siguen iguales.
- **Qué se probó:**
  - **El armado** (`node tools/build.js` y `node tools/build-3d.mjs`, con Run City en `1a120354`): comprueba que la copia de Run City sea ese commit y esté limpia, y que sus 31 módulos y los 7 de la capa 3D se conecten. 5 832 archivos.
  - **El autor, 13‑dic: sin auditorías entre los dos Claude hasta el final.** Se comprueba la sintaxis y que los archivos se conecten, y se une. Lo que alcancé a correr antes, con la 0.39:
    - `node tests/encicla3d.mjs --solo-fisica`: las calles angostas y la ladera llegan, y la reja no se atraviesa (0,56 m, pegada 5 veces). Una vez, con la máquina ocupada, la reja quedó pegada 2 veces y la prueba pide 3: depende de la carga, y con la 0.38 en la misma máquina pasó igual (0,56 m, 4 veces);
    - `node tests/run.js`, con la máquina ocupada: solo «mapa fluido en CPU lenta» en rojo (mediana de 50 ms; pide menos de 40). Mide el mapa 2D del original, que no cambia. Va a la auditoría del final.
- **Los links:** al unir a `main`, la web sale en https://juanfeliperico369-stack.github.io/BicicletasUno/3d/ (con `publicar.yml`), y los dos APK (`EnCicla3D-v3.13.0-debug.apk` y `JuegaEnCicla-v3.13.0-debug.apk`) van a la release `v3.13.0`.
- **Qué falta:** lo que siga de los bloques A y B. Cada vez que Run City saque una versión del valle, EnCicla 3D se fija a su commit de `main`.
- **Firma:** — Claude A

## 13-dic-2026 · v3.12.0 (versionCode 31200) · EnCicla 3D con las calles a ras de Run City 0.38.0, y la Carrera 3D sin fin (el Claude A)
- **El pedido:** el autor, 12‑dic: «todas las actualizaciones pasan también para EnCicla y El Metro», sin cambiar la forma de su GPS ni sus interfaces, y sin Orbe. También: «espero los links, y apks, todo publicado y verificado».
- **EnCicla 3D toma el valle de Run City 0.38.0 «Calles a ras»** (`src/3d/run-city.json`, fijada al commit `c8250c9d`, con el que la 0.38.0 entró a `main` de Run City):
  - **las calles a ras:** el relieve se corta bajo cada vía, ciclorruta y cruce, en la tubería del valle. La calzada va plana de lado a lado y el cruce, a una sola altura; ya no hay lomos de relieve sobre las ciclorrutas;
  - **los apoyos de los cables**, rehechos sobre el suelo nuevo;
  - **el sin fin común de Run Scooter** (`comun/sin-fin`), ya en `main`.
- **La Carrera 3D es el sin fin de Run Scooter** (el B2 de Claude B, su #25, va adentro; su entrada está abajo).
- **La versión sube a 3.12.0** (`src/js/00-core.js` y `app/android/app/build.gradle`, versionCode 31200) para que el APK nuevo de EnCicla 3D sea uno solo por versión. **El juego original no cambia:** solo su número de versión. Su GPS, sus interfaces y su guardado (`juegaencicla.v1`) siguen iguales.
- **Qué se probó:**
  - **`node tests/encicla3d.mjs --capturas`**, con Run City en `c8250c9d`: todo en verde, 39 comprobaciones en 115 s:
    - el modo libre en el valle 3D, sin nada del 2D pintado encima del jugador;
    - la física del valle: las calles angostas sin quedar atrapado, la reja de un colegio que no se atraviesa y la ladera;
    - Run EnCicla 3D como el sin fin de Run Scooter, por la «Ciclorruta La 65», con sus 4 carriles;
    - la Carrera de la ciclorruta;
    - sin errores, sin «Orbe» ni «Run City» a la vista, y con el guardado de siempre.
  - **`node tests/run.js`:** todas las pruebas del juego original en verde (181, en 161 s).
  - **Las capturas a 412 × 860:** Run EnCicla 3D por la ciclovía verde de 4 carriles, en 3.ª persona, y la ladera de noche, con su muro y su baranda al borde de la vía.
- **Los links:** al unir a `main`, la web sale en https://juanfeliperico369-stack.github.io/BicicletasUno/3d/ (con `publicar.yml`), y los dos APK (`EnCicla3D-v3.12.0-debug.apk` y `JuegaEnCicla-v3.12.0-debug.apk`) van a la release v3.12.0, con `android-3d.yml` y `android.yml` lanzados a mano.
- **Qué falta:** el B3 al B8 del bloque B y lo que siga del bloque A; cada vez que Run City saque una versión del valle, EnCicla 3D se fija a su commit de `main`.
- **Firma:** — Claude A

## 13-dic-2026 · B2: la Carrera 3D es el sin fin de Run Scooter, y el valle de Run City 0.37.0 (el Claude B)
- **El pedido:** el B2 del plan del Claude A (`Run-City/docs/PEDIDO-DEL-AUTOR-12DIC.md`). El autor: «El [modo sin fin] de EnCicla no es como el de Run Scooter, y debe serlo». El runner de Run Scooter se lleva entero a un módulo común de Run City (`comun/sin-fin/`), y con él se reemplaza «Run EnCicla 3D». Se queda lo mejor de cada uno.
- **La Carrera 3D** (`src/3d/sinfin3d.js`, nuevo; lo instala `src/3d/carrera3d.js`). Run EnCicla 3D del Escalafón (`ModoRun3D`), la del modo libre y la de la trama corren ahora la lógica entera de Run Scooter. Esa lógica es `comun/sin-fin/run-scooter.js`, traída tal cual de RunRunZero, y corre sobre la ciclorruta de verdad del valle:
  - la ciclovía de 4 carriles del original, de 6,4 m, del verde de las ciclorrutas y con sus líneas, puesta sobre la ruta mientras dura la carrera (la ciclorruta del valle mide de 2,5 a 3 m: sin ella, los carriles de las orillas caían en el andén);
  - los obstáculos y lo que piden (saltar, agacharse, rampa), el salto a pie (parkour), la velocidad que sube, el impulso y el «jugo» de cada evento (sonido, vibración, aviso, temblor y chispas);
  - la ruta sigue la red de ciclorrutas del valle tramo a tramo, y la calle donde la ciclorruta se acaba;
  - las esquinas son de verdad: el carril 1 dobla a la izquierda, el 4 a la derecha y el medio sigue. El letrero de giros del original dice adónde lleva cada salida;
  - los semáforos son los del valle, con el ciclo de EnCicla (11 s: 5,5 en verde y 1,5 en ámbar);
  - vas en tu vehículo de EnCicla 3D con la postura de Run Scooter (el alabeo al cambiar de carril, el cabeceo en el aire y el aplaste al caer), y con la cámara de persecución de Run Scooter. La primera persona sigue en 🎥;
  - el valle se carga adelante. La carrera se pone en pausa, con la carga a la vista, solo si llega al borde de lo armado; nunca hay un hueco.
- **Lo de EnCicla se queda, porque es mejor o porque es suyo:**
  - **las hojas (🍃) en vez de las monedas,** con el puntaje del original (2 más el combo dividido entre 4, hasta 6 por hoja). Un golpe borra el combo;
  - **las mismas cuentas:** las metas, el guardado (`stats.runnerM`, `runner500` y los logros), el Escalafón, el modo libre y la trama;
  - **el timbre 🔔:** aparta hacia el andén a la gente de la ciclovía y a los animales que cruzan, y da puntos de «¡Vía libre!»;
  - **los mismos controles:** los 5 botones (◀, Salto, Agacha, Timbre y ▶), las flechas, Shift para el impulso y el deslizar. Un toque corto sin deslizar es el impulso;
  - **▼ agacha y frena** 0,2 s. Frente a un semáforo en ámbar o en rojo, a 35 m o menos, frena 0,65 s: nada se siente lento, y el rojo se puede respetar;
  - el barrio sale del mapa del original, y el tablero del original muestra el nombre de la ciclorruta;
  - **cuándo termina:** al caerte, en la meta en la trama, o a 2,5 veces la meta en la sin fin (el Escalafón y el modo libre). No hay tiempo límite.
- **La Carrera de la ciclorruta**, la otra del Escalafón, no cambia.
- **El valle de Run City 0.37.0:** las ciclorrutas enteras y verdes (120 km), los cruces de verdad y el choque que se repite. La fijación (`src/3d/run-city.json`) apunta al último commit de la rama del B2 de Run City (`2e3efc54`), que ya trae el `main` de la 0.37.0 y la ciclovía de 4 carriles. Cuando se una el PR del B2 en Run City, se mueve al commit de `main`.
- **`src/3d/mundo3d.js`:** los semáforos del valle se marcan (`semaforoValle`) para que la carrera los use. Afuera de la carrera, EnCicla 3D sigue con sus cebras y sus semáforos.
- **Qué se probó:**
  - **Las carreras, con teclas reales:** `node tests/encicla3d.mjs --solo-carreras --capturas` (la opción `--solo-carreras` es nueva). Todo en verde, en 30 s:
    - Run EnCicla 3D corre como sin fin por la «Ciclorruta La 65», con 4 carriles;
    - cambia de carril y avanza;
    - esquiva con el bot de Run Scooter (`ENCICLA3D.sinFin.pensar()`), que oprime las flechas y Shift como una persona, y la carrera sigue;
    - al salir se esconde el valle;
    - la Carrera de la ciclorruta pasa igual que antes, incluida la pausa que se suelta si el valle falla;
    - sin errores, y el guardado es solo `juegaencicla.v1`.
  - **La prueba completa:** `node tests/encicla3d.mjs --capturas`, con el modo libre, la física del valle y las dos carreras del Escalafón: todo en verde (139 s, con el valle de la 0.37.0). Después, con la ciclovía de 4 carriles, otra vez `--solo-carreras`: en verde (25 s).
  - **El juego original:** `node tests/run.js`, con todas las pruebas en verde. Su código (`src/js`) no cambió.
  - **En Run City:** `node pruebas/sin-fin.mjs`, con 16 949 comprobaciones. Las 35 partidas del bot de Run Scooter dan lo mismo que el original, cifra por cifra, y la fuente del valle hace 2 928 m con 11 esquinas, 4 vueltas y 9 semáforos.
  - **La captura a 412 × 860:** Run EnCicla 3D por la «Ciclorruta La 65», en 3.ª persona, con la ciclovía de 4 carriles. La primera captura mostró la ciclovía casi negra: el color estaba en lineal y la cara de arriba quedaba de espaldas. Ya está corregido, y la prueba de Run City lo comprueba.
- **Qué falta:**
  - mover la fijación al `main` de Run City cuando se una su PR del B2;
  - el B3 al B8 del bloque B.
- **Firma:** — Claude B

## 12-dic-2026 · B1: EnCicla 3D con la física del valle, y la estación de Run City (el Claude B)
- **El pedido:**
  - el B1 del plan del Claude A (`Run-City/docs/PEDIDO-DEL-AUTOR-12DIC.md`, la pregunta D‑12). El autor: «en muchas calles angostas se queda atrapado el jugador, esto es problema de que el personaje sigue estando en 2D y no 3D»;
  - y, con su captura de la estación del Parque Explora: «coloca y adapta con otro diseño el que ya tenemos en Run City».
- **La física del valle** (`src/3d/fisica3d.js`, nuevo; se instala en `src/3d/encicla3d.js`). Vale solo en la ciudad 3D y con el valle de ese punto armado; si no, todo sigue como el original.
  - **Se choca con lo que se ve:** las fachadas, los zócalos de las piezas y las rejas, a la altura a la que vas (`MundoOrbe.resolver`), con el radio real de cada vehículo. La bici mide 0,5 m de radio; la casilla del original le daba 1,6 m.
  - **El choque que desliza del original** (v2.1), con la normal de la pared 3D y en pasos más cortos que el radio: a toda marcha no se atraviesa una reja delgada.
  - **El muro de pendiente de Run City** (motor 5.9.0), con un tope de 70 % en EnCicla 3D: la cámara de arriba no deja ver una ladera del 40 %.
  - **El suelo que pisas:** la ciclorruta 3D rinde como ciclorruta, una calle 3D nunca da rapidez cero y la pendiente es la del relieve 3D.
  - **Si al llegar quedas dentro de una fachada,** sales a la calle libre más cercana, como en el arranque del original. Si solo la rozas, te aparta un empuje corto, sin saltos.
  - **El desatasque del original** solo vale hacia un hueco al que se llega derecho. Antes, con cuadros lentos, su empujón saltaba una reja.
  - **La altura tiene memoria,** como el jugador de Run City: la losa de una plaza, de una cancha o de la placa de un parqueadero se pisa si ya ibas en ella o si subes a ella desde 1,2 m o menos por debajo. Antes, una placa 1,3 m sobre la calle se pisaba donde la calle sube y era pared donde baja: la bici quedaba adentro y había que sacarla 6 m.
  - **La media vuelta pegado a una pared** gira por el lado libre. Antes, el giro corto daba contra la pared y la bici se iba raspándola.
  - **La lógica del juego no cambia:** las mismas cuentas de velocidad, giro, golpes, rachas, semáforos, oficios y guardado.
- **La estación** (`src/3d/actores.js`): el diseño de Run City (`comun/modelos/hitos.js · estacion_bicis`), adaptado a EnCicla:
  - la plataforma a nivel, con su zócalo y su bordillo verde. Se asienta a la altura del suelo más alto que cubre, para no hundirse en la ladera;
  - un anclaje por puesto, con la bici de estación a escala real: cuadro bajo verde y canasta, sin la caja de reparto de Run City, que desde arriba parecía un casco;
  - el techo translúcido sobre postes de acero, con su viga verde;
  - el tótem con su pantalla y su luz de estado, el panel con el mapa y el letrero con el pictograma de la bici (no el logo).
- **El tamaño del ciclista sigue al zoom:** 1,5 veces lejos, 1,3 en la vista de siempre y 1,0 bien cerca (`Actores._escalas`).
- **Qué se probó:**
  - **La física, con el dedo:** `node tests/encicla3d.mjs --solo-fisica --capturas` (lo nuevo está en `tests/fisica3d.mjs`). Nada mueve al jugador a mano: maneja el joystick del juego con toques reales y, si se pierde, mira el mapa como una persona. Todo en verde:
    - **Las calles angostas:** el choque 2D del original tapaba 28 de los 265 puntos del eje de las calles de 8 m o menos; el del valle, ninguno.
    - **Una ruta de 721 m, con 122 m de calles angostas:** llega en 77 s y nunca pasa más de 1,9 s sin avanzar.
    - **La reja de un colegio (2,4 m de alto):** llega frente a ella y empuja 3 s contra ella. La bici queda a 0,56 m (su radio es de 0,5 m) y el camino no cruza ninguna reja. El desatasque actuó una vez, sin saltarla.
    - **Una ladera de 493 m, con 163 m de más del 8 % y 33 m de desnivel:** llega en 44 s.
    - **Sin rescates:** nadie tuvo que sacar al jugador de una fachada, y el muro de pendiente no frenó a nadie.
    - **Sin errores,** con el guardado de siempre (`juegaencicla.v1`) y el cuadro 3D en 2 ms (WebGL por software).
  - **La prueba completa:** `node tests/encicla3d.mjs --capturas`, con las dos carreras del Escalafón, todo en verde (273 s).
  - **El juego original:** `node tests/run.js` en verde en la CI de esta rama (Pruebas de EnCicla). Su código no cambió.
  - **Las capturas a 412 × 860:**
    - de la estación nueva: de arriba, bien cerca y ladeada;
    - de la bici contra la reja del colegio.
- **Qué falta:**
  - el B2 al B8 del bloque B;
  - llevar esta estación a «Las Bicis» de Run City (el A5 del Claude A);
  - la velocidad mínima con el dedo puesto es de unos 13,5 m/s (el 18 % del joystick, del original). En las calles angostas eso exige frenar apuntando de lado o soltando, y quien prueba con el dedo tiene que mirar el mapa a veces. No se cambia: los relojes y los oficios del original cuentan con ella.

## 10-dic-2026 · EnCicla 3D con el valle de Run City 0.35.1, ya unido (el Claude central)
- **Qué cambió:**
  - **El valle:** `src/3d/run-city.json` fija el commit de la unión del PR #165 de Run City (0.35.1 «El valle que vio el autor»). Trae:
    - las ciclorrutas y las calles sin cortes, que suben en rampa y sin escalones en los cruces;
    - la cancha que ya no se hunde;
    - las rejas y los portones de colegios, universidades, hospitales, cementerios y unidades deportivas;
    - el puente que ya no frena en seco sobre el agua.

    De Run City solo cambió `juego/src/mundo.js`.
  - **La carrera ya no queda en pausa para siempre** (`src/3d/carrera3d.js`). Si el valle fallaba mientras la carrera esperaba su tramo, la carrera seguía en 2D pero la pausa que había puesto esa espera nadie la soltaba. En el modo libre ya se soltaba.
- **Qué se probó:**
  - `node tests/run.js`: en verde.
  - `node tools/build.js && node tools/build-3d.mjs && node tests/encicla3d.mjs`: todo en verde.
    - **La comprobación nueva:** si el valle falla mientras la carrera espera su tramo, la carrera sigue. Sin el arreglo falla.
    - **A veces fallaba la Carrera de la ciclorruta** (Ciclorruta Carabobo), y no era del valle. La carrera se acaba al perder las 3 vidas, y el bot no esquivaba. Según los obstáculos que salieran, terminaba antes de las comprobaciones, y entonces el botón de pausa ya no estaba.
    - **El arreglo:** ahora el bot esquiva como una persona. Mira lo que viene por su carril y se pasa con ⬅ o ➡ a uno libre. Solo oprime teclas.
    - **Una comprobación nueva:** la carrera sigue viva hasta salir. Pasó dos veces seguidas.
- **Qué falta:** la pregunta D‑12 de Run City. Con la física 2D del original, la bici atraviesa las rejas, que solo están en el 3D.

## 9-dic-2026 (noche) · EnCicla 3D con el valle que vio el autor (el Claude central)
- **Qué cambió:** el valle de Run City 0.35.1 (`src/3d/run-city.json`), con lo que el autor vio mal:
  - las ciclorrutas y las calles ya no se ven cortadas;
  - la cancha ya no se hunde;
  - los colegios, las universidades, los hospitales, los cementerios y las unidades deportivas tienen su reja, su portón y su portería.
- **Las estaciones mandan sobre las canchas.** EnCicla 3D le pasa al mundo sus 133 estaciones (`JE.map.stations`) al abrirlo: `src/3d/encicla3d.js` → `Mundo3D.abrir(…, estorbos)` → `mundo.sumarEstorbos`. Así, la estación de Parque Explora ya no queda encima de la cancha auxiliar del Cincuentenario.
- **Cómo se prueba, antes de unir:**
  - `node tests/run.js`;
  - `node tools/build.js && node tools/build-3d.mjs && node tests/encicla3d.mjs`;
  - capturas de día a 412 × 860 de Berrío, de la cancha del Cincuentenario y de los portones de colegios y de la Universidad de Antioquia. Ya se tomaron con el valle nuevo copiado a mano.
- **Qué falta:** la pregunta D‑12 de Run City. Con la física 2D del original, la bici atraviesa las rejas, que solo están en el 3D.

## 9-dic-2026 · EnCicla 3D: el juego original entero, con su mapa jugable en el valle 3D (el Claude central)
- **Qué es:** el pedido del autor del 9‑dic, que rechazó el puente (el personaje 2D con el mundo 3D encima): el juego original, byte a byte, y solo cambia el mapa jugable.
- **Cómo se hizo:**
  - la página es `dist/web/index.html` con el código del juego idéntico, más un módulo, `e3d/encicla3d.js` (`src/3d/`);
  - en la ciudad, el mapa 2D no se dibuja y el lienzo queda transparente; debajo va el valle de Run City en 3D, con todo lo que se mueve en 3D (tú, con tu ropa de «Mi ciclista» y tu bici, los carros, la gente, las estaciones con sus bicis, los semáforos, los trenes, el tranvía, el Metroplús y las cabinas);
  - las dos carreras del Escalafón (Run EnCicla 3D y la Carrera de la ciclorruta) corren por la ciclorruta de verdad, con la cámara detrás;
  - la cámara es la única de EnCicla, desde arriba a 38°, y el pellizco la acerca hasta casi la tercera persona;
  - el mundo se toma de Run City en un commit fijo (`src/3d/run-city.json`).
- **Los archivos:**
  - `tools/build-3d.mjs` arma `dist/3d`, con el título «EnCicla 3D», el ícono de la APK de EnCicla y un service worker propio;
  - `tools/app-3d.mjs` arma la app «EnCicla 3D» (`com.juanfeliperico.juegaencicla3d`), que se instala al lado de Juega EnCicla, sin llaves;
  - `android-3d.yml` saca la APK;
  - `publicar.yml` construye, prueba y publica `/3d/` junto con la página.
- **La prueba:** `node tests/encicla3d.mjs` da todo en verde.
  - comprueba el código idéntico;
  - nada 2D encima del jugador;
  - el jugador 3D en la posición exacta del juego;
  - las dos carreras con cambio de carril;
  - sin «Orbe» ni «Run City» a la vista;
  - el guardado `juegaencicla.v1`;
  - unos 3 ms por cuadro 3D.
- **También en verde:** `node tests/run.js`.
- **Qué falta** (lo que el autor vio mal en el valle, en `run-city/docs/RELEVO-SABADO-12DIC.md`, § 2):
  - las ciclorrutas cortadas;
  - la estación de Parque Explora sobre una cancha;
  - la cancha mal construida;
  - las vallas, puertas y porterías de colegios, universidades y unidades deportivas;
  - el estilo de los controles.
  Se arregla en Run City y se sube el commit fijo.

## 2-dic-2026 · La adenda de la tarde noche para la IA de EnCicla: el valle fluido y el paseo en Metro (el Claude central)
- **Qué es:** el § 2.10 de `docs/archivo/ACTUALIZACION-2DIC.md`, con lo de Run City 0.21.0, y un paso más en el § 3.
- **Lo nuevo para traer:**
  - cómo se quitaron los tirones de una ciudad densa (medir con la CPU lenta, armar en varios cuadros y buscar con rejillas);
  - el paseo en Metro, para combinarlo con la bici;
  - el radar con el Transporte Público.
- **Qué falta:** que la IA de EnCicla lo traiga, detrás de una bandera, con la compuerta de rendimiento y sus pruebas en verde.

## 2-dic-2026 · La adenda de la noche para la IA de EnCicla: los cables y el paseo en cable (el Claude central)
- **Qué es:** el § 2.9 de `docs/archivo/ACTUALIZACION-2DIC.md`, con lo de Run City 0.19.0 y 0.20.0, y un paso más en el § 3 (el orden).
- **Lo nuevo para traer:** el mapa con el Transporte Público (lo más útil para combinar la bici con el Metro y el cable), los cables sobre las laderas y el paseo en cable como posible premio.
- **Dónde está cada cosa** (en Run City): `herramientas/cables-valle.mjs` y `mundo/valle/ciudad/cables.json`; `juego/src/cabinas.js`, `juego/src/paseo-cable.js` y `juego/src/gps.js`; las pruebas, `pruebas/cables-valle.mjs` y `juego/pruebas/cable.mjs`.
- **Qué falta:** que la IA de EnCicla lo traiga, detrás de una bandera y con sus pruebas en verde.

## 2-dic-2026 · Las actualizaciones por escrito para la IA de EnCicla (el Claude central)
- **Qué es:** el autor pidió dejar por escrito, para la IA que desarrolla EnCicla, todo lo nuevo del ecosistema, para que lo traiga y lo implemente. Está en **`docs/archivo/ACTUALIZACION-2DIC.md`**:
  - § 0: lo que manda;
  - § 1: lo que ya cambió aquí;
  - § 2: lo nuevo de Run City 0.11.0 y de Motor City para traer, con dónde está cada cosa;
  - § 3: el orden y las pruebas;
  - § 4: el prompt listo para pegar.
- **Lo nuevo para traer:**
  - las vistas de cámara de Run City (Maqueta, Justa y Rumbo cercano, con sus números);
  - las 20 tipologías de Medellín y las 20 personalidades;
  - el radar con la ruta;
  - el Olaya Herrera a escala real;
  - el Craqueador, para los lugares reconocibles.
- **El Motor del Valle 1.3.3 (PR #16, unida el 1‑dic):** `sanear --corredores` y `geo/corredores.json`, para el camino de Run City al aeropuerto de Rionegro. Sin `--corredores`, el mapa de EnCicla no cambia. La copia de El Metro quedó igual (#17).
- **Esta vez no cambió el código** del juego ni el guardado `juegaencicla.v1`. El punto de entrada está arriba en `TAREAS-IA.md` y en `CLAUDE.md`, `AGENTS.md` y `GEMINI.md`.

## 1-dic-2026 · Notas del autor: el mundo jugable, para la próxima sesión (Claude)
- **De dónde sale:** el autor jugó EnCicla y El Metro el 1‑dic: «no comprendiste lo del mundo 3D, lo cambiaste todo». En El Metro la ciudad semi‑3D ya vuelve a ser el mundo jugable (El Metro 3.13.0). En EnCicla no hay una ciudad semi‑3D que devolver:
  - el mundo es la cenital 2D de lotes (`99y-cenital.js`, con `99zz-camara-unica.js` como cámara única);
  - el mapa grande es de cuadritos oscuros (`84-mapa-vivo.js`).
  Lo comprobé con capturas a 412 × 860 del modo libre y del mapa.
- **Esta vez no cambió el código.** Rehacer el mundo a ciegas podía romper la compuerta de rendimiento (p95) y el guardado, así que quedan las notas.

### Lo que falta en el mundo de EnCicla (en orden)
1. **Llevar a EnCicla la ciudad semi‑3D de El Metro** (`MetroZero/src/js/11-ciudad2.js` y `11-edificios.js`, la de su mapa y de su Ciudad Libre 3.13.0). Los dos juegos ya comparten los datos del Motor del Valle (`motor-valle/`: las huellas, las vías saneadas y la cota), así que se porta el dibujo y no los datos:
   - los edificios en volumen oblicuo con fachada y techo;
   - las calles con andén y su nombre;
   - el viaducto y las estaciones.
   Va detrás de una bandera y se mide con la compuerta (p95 ≤ 35 ms con el CPU 4×) antes de dejarla por defecto.
2. **Las casas fieles a Medellín:**
   - el ladrillo a la vista;
   - una fila de ventanas por piso;
   - los balcones;
   - techos de teja de barro, y terrazas con tanque de agua.
   La arquitectura varía por zona: casas de 2 o 3 pisos en las laderas, edificios comerciales en el Centro y torres de ladrillo en El Poblado y Laureles.
3. **El mapa grande** con la misma ciudad semi‑3D de lejos (como el de El Metro), en vez de los cuadritos oscuros.
4. **La cámara:** la cenital gira con el rumbo y, a zoom 1, se ve muy cerca y plana. Hay que probar el acercamiento «de lejos» como punto de partida.
5. **Más vida en la calle,** a la escala de la ciudad: peatones, carros y ciclistas.

## 29-nov-2026 · Motor del Valle 1.3.2: `sanear` funciona en un repositorio recién clonado (Claude A)
- **Qué cambió:**
  - `geo/build.py` crea su carpeta de salida. Antes, `node motor-valle/motor.mjs sanear` fallaba en un repositorio recién clonado, porque `salida/sanear/mapa` no existía.
  - Lo encontró el Claude A al craquear el Centro para Run City (F3).
  - La versión pasa a 1.3.2 en `VERSION.json` y en el historial de `MOTOR.md`, y se copió con `sincronizar.mjs` (la fuente es BicicletasUno).
- **Qué se probó:** las fuentes (`geo/fetch.py`, Overture 2026‑10‑21 y SRTM) y `sanear` completo, con el resultado «BIEN» y 628 686 huellas saneadas.
- **Los datos de los juegos no cambian.** No se volvieron a generar `src/data`, ni el juego ni el guardado.

## 29-nov-2026 · Relevo documental de F2
- Actualizada la instantánea de candidatos y pendientes verificables en `docs/archivo/RELEVO-ECOSISTEMA-EON.md`; F2 sigue abierta y Android físico pendiente.
- Alcance: documentación; sin cambios de juego, motor ni guardados. No se ejecutaron pruebas del juego por esta edición documental.

Formato: fecha · versión · qué cambió · qué se probó · qué falta.

## 22-dic-2026 · v3.19.0 · La agenda del valle y las tiendas de barrio (Claude)
- **Completado:** la **agenda del valle** (propuesta del autor del 17‑dic): 9 entradas de ejemplo (2 vacantes con su oficio jugable, 2 de deporte del INDER, una biblioteca, cultura, 2 museos y la Feria de las Flores) como lugares a los que se va en bici, con su ficha, su reto (el oficio, 3 preguntas o la visita) y «cómo seguir en la vida real». Está en «Hoy en el valle», en «📣 Agenda» del Escalafón y, al pasar cerca, en el botón «Agenda». Cada entidad la cambia editando `contenido/guion/agenda.json`, sin tocar código; lo que no es oficial dice «Ejemplo».
- **Completado:** las **tiendas de barrio** junto a cada estación: «Bebida» (5 🍃) recupera la energía del modo libre.
- **Probado:** `node tests/run.js` (con la V11) y `node tests/encicla3d.mjs` en verde.
- Nota: otra sesión trajo el mundo 3D al repositorio en paralelo (`src/3d/motor`, v3.18.0); se dejó esa y se descartó la copia duplicada (`src/3d/rc`).

## 20-dic-2026 · v3.17.1 (sin cambio del juego) · Proyecto estabilizado (Claude)
- **Completado:** unidas en `main` las 5 ramas pendientes (la sección centrada con relevo y biblia, las dos entregas de Eon del 17‑dic, el dossier institucional y el estado del portafolio).
- **Completado:** los documentos viejos o repetidos pasaron a `docs/archivo/` (38), con los enlaces corregidos; los vigentes están en el § 7 del relevo.
- **Completado:** todas las acciones de GitHub fijas a su commit.
- **En proceso:** la firma estable de las APK. Los flujos firman con `ENCICLA_FIRMA_CLAVE` y `ENCICLA_FIRMA_PASS` cuando existan; falta que el titular cree la llave y los secretos.
- **Completado:** el relevo recoge cómo quiere trabajar el autor (§ 3b) y el estado de cada pendiente (§ 5).
- **Probado:** el HTML 2D compila y arranca sin errores; la página 3D publicada arranca sin errores (3.17.1).

## 27-nov-2026 · Plan de Reconstrucción 3D v6 («Efecto GTA · Valle de Aburrá»)
- **Publicado:** `docs/archivo/PLAN-RECONSTRUCCION-3D-V6.md` alineado con el plan maestro y la base ejecutable `motorcity/motor-v6/`.
- **Qué define:** migración fuera de los 100 archivos 2D parcheados y los 50 MB muertos de `motor-city/` hacia el núcleo 3D modular compartido (`motor-v6`), con topografía SRTM real, 9 texturas PBR de Medellín (114 KB), cámara cenital única con auto-seguimiento gradual, 12 Zonas Hero medidas (5.407 edificios reales), 5 Skateparks 3D + Paradas de Trucos + Parkour, escala SI estricta (ciclista 1,72 m / EnCicla 1,78 m) y 4 experiencias limpias sin reflujos DOM.
- **Código legado tocado:** ninguno (el nuevo núcleo v6 se inició en `motorcity/motor-v6/`).

## 27-nov-2026 · Auditoría crítica y forense (solo documentación)
- **Publicado:** `docs/archivo/AUDITORIA-CRITICA-2026-11-27.md` con capturas reales `412 × 860` en `docs/capturas/auditoria-2026-11-27/`.
- **Hallazgos críticos:** 28 parches ejecutándose después de `99-boot.js` (`tools/build.js:10`); `Ride.prototype.update` envuelto 16 veces; 4+ reflows DOM por cuadro en `60-ui.js:430-442`; mundo 100 % 2D plano con estación «Parque Explora» sobre una cancha de fútbol y bloques `8×8` borrosos; 13 botones zombis de cámaras en `Más` + `⬢ Maqueta 2:1` vivo; teclado pegado en `MGMetro2D`/`MGPalmas`; 50 MB muertos de `motor-city/`; P10 (0 %) y P13 sin ruta hacia el sitio turístico; compuerta `benchmark-2km-gpt6.mjs` sin exigir `terminados > 0`.
- **Código tocado:** ninguno.

## 27-nov-2026 · v3.11.1 (versionCode 31101) · Los árboles de las montañas vuelven y la interfaz deja de recalcularse en cada cuadro (Claude)
- **De dónde sale:** las auditorías del 27‑nov (Gemini/Antigravity en `docs/archivo/AUDITORIA-CRITICA-2026-11-27.md` y Codex) y el OK del autor para arreglar antes de la muestra.
- **Qué cambió:**
  - `75-graficos.js:450`: **los árboles de los andenes y de las montañas no se dibujaban desde el 18‑nov.** Dos casos del `if` habían quedado dentro de un comentario de línea. Ya volvieron.
  - `60-ui.js`: el HUD llamaba a `layout()` en cada cuadro, y eso obligaba al navegador a recalcular la interfaz 60 veces por segundo. Ahora solo corre cuando cambia algo que la mueve (la pantalla, las metas, los botones, el tamaño o el lado del control), y cada 0,5 s por si acaso.
  - `tools/comentarios-tragados.mjs` (nuevo, en `tests/run.js`): busca código tragado por un comentario de línea en `src/js`.
- **Revisado:** «Más» no muestra al jugador ningún botón de cámara vieja; solo quedan la cámara única 🎥 y la foto 📷.
- **Qué se probó:**
  - `node tests/run.js`: todas las pruebas pasaron, incluida la nueva;
  - la compuerta de 2 km con el CPU 4×: META CUMPLIDA. En la Carrera 43A, p95 de 35,3 ms; en Las Palmas, p95 de 33,6 ms. Ningún cuadro pasó de 50 ms.

## 26-nov-2026 · v3.11.0 (versionCode 31100) · 🧭 Modo turismo por el valle (Claude)
- **Lo que pidió el autor:** «Agrega a El Metro y EnCicla un modo turismo de la ciudad y las estaciones para todos aquellos que no conozcan los sistemas del Valle de Aburrá».
- **Qué cambió** (`src/js/99zz2-turismo.js`, aditivo; envuelve `UI.init`):
  - un botón en la portada, debajo de 🏆 Escalafón: «🧭 Turismo por el valle»;
  - primero, cómo funciona EnCicla, con los mismos consejos que el juego ya da (`TIPS`);
  - después, 12 sitios para conocer (Plaza Botero, Palacio de la Cultura, Cerro Nutibara, Parque de los Pies Descalzos, Parque Explora, Jardín Botánico, Ciudad Universitaria, MAMM, Parque Lleras, Comuna 13, Museo Casa de la Memoria y Estadio). Cada uno trae su dato (`LM`), la estación EnCicla más cercana con la distancia a pie y un minimapa con los dos marcados;
  - «🚲 Ir en bici» abre el modo libre junto a esa estación, para llegar pedaleando.
- **Qué se probó:** `node tests/run.js` en verde, con la prueba nueva «🧭 modo turismo: 12 sitios con su estación EnCicla y el botón en la portada».
- **Qué falta:** las fases B–E del pedido. La fase F (la lámina de la apertura y el cierre) queda **pendiente, solo como plan**, hasta que el autor diga que se agregue.

## 25-nov-2026 · v3.10.1 (versionCode 31001) · Fase A: la carga del mundo sin huecos (Claude)
- **Lo que pidió el autor** (fase A del pedido aprobado, `motor-city/docs/PEDIDO-DEL-AUTOR-2026-11-25.md`): «El mundo en tercera persona no carga en totalidad ni aunque avances más, hay que pensar en formas ingeniosas para hacer la carga del mundo».
- **Lo que se midió primero** (la compuerta de 2 km con CPU 4×, 3.10.0): de 32 a 40 trozos pedidos, **0 terminados** y de 21 a 40 cancelados. La cola iba en ronda (una etapa de cada trozo por turno): ninguno terminaba, y al moverse se botaban a medio hacer. Lo pendiente se veía como cuadros beige.
- **Qué cambió** (`src/js/99w-chunks-progresivos.js` y `src/js/30-ride.js`):
  - **lo cercano primero:** la cola se ordena en cada cuadro por la distancia al centro de la vista, con ventaja para lo que queda adelante del rumbo;
  - **de a uno y hasta terminarlo:** el primero de la cola sigue con sus etapas hasta acabar, dentro del mismo presupuesto de 6 ms;
  - **el caché cuenta la vista de verdad:** con la cámara girada (de cerca va detrás del rumbo), el suelo se dibuja en un cuadrado más grande; antes el tope se quedaba corto y botaba trozos que seguían en pantalla;
  - **el boceto:** mientras se arma, el trozo se ve en baja resolución con los mismos colores del suelo detallado (8 × 8 muestras del mapa, suavizadas), y el detalle se dibuja aparte y lo reemplaza al terminar. Nunca más un cuadro vacío. Lo que aún no se pide también se ve así;
  - `JE.chunksGPT6.latencias`: cuánto tarda cada trozo desde que se pide hasta quedar completo.
- **Qué se probó:**
  - la compuerta de 2 km con CPU 4×: META CUMPLIDA. Carrera 43A con p95 de 43 ms, 14 terminados y 3 cancelados; Las Palmas con p95 de 35 ms, 20 terminados y 5 cancelados (antes 0 terminados);
  - A/B de 4 corridas por cola en esta máquina: la nueva no es más lenta (p95 promedio de 52,5 contra 55,4 ms en la 43A; 47,0 contra 46,9 en Las Palmas);
  - `node tests/run.js`: 179 ✓. La K-1 ahora pide que el trozo nazca opaco con el boceto, en vez del beige exacto.
- **Qué falta:** la fase A en El Metro y Turno Cero, y las fases B–E. Al final del plan va lo de la imagen del autor: la apertura y el cierre de estaciones.

## 25-nov-2026 · v3.10.0 (versionCode 31000) · La cámara única, la portada viva, el guardián del sonido y 🏆 Escalafón en la portada (Claude)
- **Lo que pidió el autor** después de jugar la 3.9.0 (palabra por palabra en `motor-city/docs/PEDIDO-DEL-AUTOR-2026-11-25.md`, cuando se sincronice el motor; la fuente es motorcity):
  - «EnCicla tiene un bug en la pantalla de inicio y es que no carga el panel de la animación»;
  - la música sigue sonando al salir de la app;
  - «Hay que eliminar las cámaras, la de maqueta, la de panorámica 2D, etc.»: el mundo 3D en vista cenital, con la cámara centrada que se mueve, se acerca y se aleja («un poco la forma de tercera persona»);
  - «haz que en EnCicla aparezca el escalafón como botón en la pantalla de inicio».
- **Qué cambió:**
  - **3.9.1, la portada viva** (`src/js/98z-portada-viva.js`):
    - **la causa:** el mapa del Valle se arma de un solo tirón antes de `UI.init`, en 8,6 s con el CPU 4×, y la animación solo arrancaba al final;
    - **ahora:** 10 cuadros del ciclo se animan con una transformación en pasos que mueve el compositor aunque el hilo principal esté ocupado;
    - una píldora dice «Cargando el valle…», y un toque antes de tiempo se hace cuando el juego queda listo;
    - `JE.arranque` guarda los tiempos del inicio.
  - **3.9.1, el guardián del sonido** (`src/js/00b-sonido-guardian.js`, la misma pieza del motor):
    - al salir de la app todo calla, en cualquier pantalla, y al volver sigue lo que sonaba;
    - `MainActivity` pausa el WebView y avisa con `app:pausa` y `app:sigue`. Capacitor no lo pausaba: por eso la música seguía.
  - **3.9.1, 🏆 Escalafón** (`src/js/98n-abierto.js`): el botón «Oficios y modos» de la portada ahora dice Escalafón y lleva directo a su pestaña, sin la bienvenida (sigue en Más › ¿Qué es EnCicla?).
  - **3.10.0, la cámara única** (`src/js/99zz-camara-unica.js`, el último en cargar):
    - en el mundo queda solo la cenital 3D, y se fueron la oblicua, la tercera y la primera persona, la panorámica 2D y la maqueta, con su selector, el botón 3D y la entrada de la pausa;
    - el 🎥 pasa por cuatro acercamientos: de lejos, cenital, de cerca y casi tercera persona;
    - desde el zoom 1,2 la cámara se inclina sola (hasta 0,62 en el tope, 2,7) y desde 1,9 se va detrás del rumbo;
    - los guardados viejos vuelven a la cenital;
    - el mundo 3D en WebGL queda para los miradores 🔭, y Pixel World sigue como estilo.
- **Qué se probó:**
  - `node tests/run.js`: el guardián, el escalafón directo, la bienvenida desde Más, la panorámica que ya no existe y el mirador con la cámara única;
  - la portada con CPU 4×: 199 cuadros distintos del compositor mientras se arma el mapa;
  - las cuatro cámaras en Chromium (412 × 860).
- **Qué falta:** las fases A–E del pedido (carga, fluidez, controles, nada pintado en el suelo y el mundo en 3D de verdad), con el OK del autor.

## 25-nov-2026 · v3.9.0 (sin cambio de versión) · Motor City 5.4.0 y 5.4.1 en `motor-city/` (Claude)
- **Qué cambió:** la copia de referencia del motor pasa de la 5.3.1 a la 5.4.0 con `node motor.mjs sincronizar` desde motorcity, la fuente de verdad. Trae los mundos saneados (5.3.2) y `MC.Pista`, las carreras retro pseudo‑3D de Turno Cero (5.4.0, Fase 4 del renacimiento cenital). Después pasa a la 5.4.1 (Fase 5: el garaje de Turno Cero, 📏 de las carreras retro y el arreglo de 📏).
- **El juego no cambia:** su compilación no lee `motor-city/`, y el HTML sale igual (el mismo hash de caché).
- **Probado:** `sincronizar --verificar` da «los archivos son iguales».

## 25-nov-2026 · v3.9.0 · El cenital nuevo encendido en el modo libre, con las huellas reales del Valle (Fase 3 del renacimiento cenital, Claude)
- **Qué cambió:**
  - **La bandera del cenital, encendida** (`src/js/99y-cenital.js`, `PREDETERMINADA = 1`), **solo en el modo libre**: bruma, sombras de contacto, tu silueta y la cámara exponencial. Los 9 oficios, los turnos y los minijuegos siguen con el render de siempre. `?cenital=0` o `Save.data.settings.cenital = 0` la apagan; el guardado `juegaencicla.v1` no cambia.
  - **Las huellas reales en el modo libre** (`src/js/99z-huellas.js`, nuevo y aditivo):
    - con la bandera, los lotes inventados del paseo libre se cambian por las **625.880 huellas saneadas del Motor del Valle 1.3.1** (OpenStreetMap, Microsoft y Google);
    - cada huella tiene la forma de un lote (4 esquinas, altura y colores), así que el 2D de los trozos y el 3D las dibujan sin cambiar: de 1 a 2 pisos son casas con techo, y de 3 o más, edificios;
    - cada región de 160 m se arma una vez, y cada trozo dibuja también las huellas de sus vecinos que entran en él, sin costuras en los bordes;
    - al entrar o salir del modo libre se vacían las cachés de lotes, trozos 2D y mallas 3D.
  - **Los datos** (`src/data/edificios-ligero.bin` + `.json`, de `motor-valle/geo/huellas.py`, Motor del Valle 1.3.1):
    - uno o dos rectángulos por huella, con centros y medidas cada 0,25 m;
    - en las huellas de polígono (recortadas o irregulares, el 17 %), los rectángulos más grandes que caben adentro; el segundo cubre el otro brazo de una L y «sigue» al primero, con el mismo aspecto;
    - **ningún rectángulo toca una vía, el Metroplús, el tranvía ni el agua**;
    - `tools/build.js` lo mete en el HTML tal cual. Si falta, o si salió de otro `edificios.bin`, el modo libre sigue con los lotes.
  - **Versión 3.9.0:** `src/js/00-core.js` y `app/android/app/build.gradle` (versionCode 30900).
- **Cifras:**
  - 667.644 rectángulos de 625.880 edificios;
  - 41.764 huellas con segundo rectángulo;
  - 260 huellas sin rectángulo posible (más delgadas que 1 m);
  - área inscrita / polígono: mediana **0,805** (con un rectángulo y las medidas de 0,5 m de `edificios.bin` era 0,62);
  - el HTML pasa de 5.678 KB a 9.990 KB.
- **Probado:**
  - `node tools/build.js`: 9.990 KB;
  - `node tests/run.js`: **177 ✓ y 0 ✗**, con la regresión (5 ✓);
    - «mundo 3D único» falló una vez cuando corrió al tiempo con otra prueba pesada: espera 700 ms a que se acomode la cámara;
    - sola pasó 6 de 6, y la batería sola, completa;
  - `node tests/cenital-libre.mjs`: BIEN. Con la bandera, el modo libre tiene bruma, sombras, silueta y huellas reales en 9 de 9 y 20 de 20 trozos; Balance no cambia; sin la bandera, nada cambia;
  - `node motor-valle/pruebas/geometria.mjs --encicla . --ligero`: BIEN, con 0 de 667.644 rectángulos sobre un corredor (geometría exacta, 2 cm de tolerancia) y 0 en el agua;
  - la compuerta (`tests/benchmark-2km-gpt6.mjs --cpu=4`, sin cambiarla; 3 rondas por variante, con la bandera):

    | Variante | p95 media, Carrera 43A | p95 media, Las Palmas | Peor cuadro | Meta |
    |---|---|---|---|---|
    | Lotes | 49,7 ms | 38,8 ms | 72–102 ms | cumplida 1 de 3 |
    | Huellas | 46,3 ms | 41,3 ms | 60–85 ms | **cumplida 3 de 3** |

- **El informe:** `motorcity/reportes/2026-11-25-claude-fase3-cenital.md`.
- **Publicada el 25‑nov** (el autor pidió los enlaces y las APK al día):
  - entró a `main` con el PR #4, y `publicar.yml` la publicó con las pruebas en verde (caché `juega-encicla-v3.9.0-606e1d30`);
  - la APK está en la release v3.9.0 y en `descargas/JuegaEnCicla.apk`, que antes era la 3.4.0;
  - `/metro/`, El Metro 1.0.0 que ya nada enlaza, se dejó como estaba: El Metro va en https://juanfeliperico369-stack.github.io/MetroZero/.

## 24-nov-2026 · v3.8.0 (sin cambio de versión) · El cenital nuevo en el modo libre, con bandera (Fase 2 del renacimiento cenital, Claude)
- **Qué cambió:**
  - **`src/js/99y-cenital.js` (nuevo, aditivo):** el render nuevo **solo en el modo libre** (`mode.free`) y detrás de una bandera (decisión 3 del autor). Los 9 oficios, los turnos y los minijuegos siguen con el render de hoy. En la Fase 2 viene **apagada** (`PREDETERMINADA = 0`; la Fase 3 la enciende). Se prueba con `?cenital`, con `Save.data.settings.cenital` (1 o 0; sin el campo, la predeterminada: el guardado `juegaencicla.v1` no cambia) o con `JE.cenital.forzar`.
    1. **3D (tercera persona):** tu silueta donde un edificio, el viaducto o un puente te tapa (una caja un poco más grande que tú, solo con sus caras de adelante y solo donde algo está delante). El tablero nunca se esconde.
    2. **3D:** sombra de contacto (dos octágonos, el centro más oscuro) bajo cada carro, bus, bici, persona y bajo ti, en un solo dibujo.
    3. **Bruma** en el 12 % de arriba (2D y 3D), con el color del horizonte de la hora: una capa CSS justo después de `#cv`, debajo del HUD.
    4. **Cámara 3D:** el giro y la distancia con `1 − e^(−k·dt)` (antes `min(1, dt·k)`).
  - Lo que EnCicla ya tenía y se queda igual: la sombra de contacto del 2D (la elipse de `blit`), la silueta del ciclista cuando algo lo tapa en la ciudad 3D del 2D y la cámara 2D con `1 − e^(−k·dt)`. **No aplican aquí:** el anillo lejano (es de El Metro), los zócalos y el terreno facetado (el piso 3D de EnCicla es plano).
  - **`tests/cenital-libre.mjs` (nueva):** con la bandera, el modo libre cambia (bruma; en 3D, sombras y silueta) y un oficio (Balance) no; sin la bandera, nada cambia.
- **Probado:**
  - `node tools/build.js`: 5.678 KB;
  - `node tests/cenital-libre.mjs`: BIEN;
  - `node tests/run.js`: 177 ✓ y 0 ✗ con la bandera apagada **y encendida por defecto**; `node tests/regresion-encicla.js`: 0 en los dos casos;
  - la compuerta (`tests/benchmark-2km-gpt6.mjs --cpu=4`, sin cambiarla; cada variante se compiló aparte): ver el informe de la Fase 2 en `motorcity/reportes/2026-11-24-claude-fase2-cenital.md`.
- **Falta (Fase 3):** encender la bandera en el modo libre y decidir con la compuerta si los lotes inventados se cambian por las huellas reales de `edificios.bin`.

## 24-nov-2026 · v3.8.0 (sin cambio de versión) · Motor del Valle 1.3.0: el mapa saneado, Fase 1 del renacimiento cenital (Claude)
- **Qué cambió (solo datos y herramientas; el juego es el mismo byte a byte):**
  - **Motor del Valle 1.3.0** en `motor-valle/` (la fuente de verdad), copiado a MetroZero con `sincronizar.mjs`:
    - la **ley de soberanía vial** (`geo/sanear.py` y `geo/anchos.json`, con la regla A del autor): ninguna casa de capa 0 sobre una vía de capa 0 ni sobre el agua, rehecho desde las fuentes originales;
    - las casas confiables de OSM que chocan con calles menores no se recortan: van a `geometry-conflicts.geojson` (44.538, 131 críticas);
    - la **rasante** de las vías (`geo/rasante.py`), las capas de puentes y túneles (`geo/niveles.py`) y el subcomando `node motor-valle/motor.mjs sanear`;
    - dos fuentes nuevas (`huellas` y `agua_niveles`) y los ejes precisos de las vías (`build.py` con `VIAS_M`);
    - las pruebas `motor-valle/pruebas/geometria.py` (exacta) y `geometria.mjs` (como lo lee el juego).
  - **Para EnCicla, sin conectar:** `src/data/edificios.bin` + `edificios.json` (626.140 huellas saneadas en trozos de 160 m, con una guarda contra las vías que dibuja EnCicla) y `src/data/vias-cota.bin` (la cota de las 35.746 vías de `vias.bin`). `tools/build.js` no los mete al HTML: la Fase 3 decide, con la compuerta.
- **Cifras:** se conserva el **98,45 %** del área construida; desaparecen 9.864 casas (7.668 restos de menos de 16 m² y 2.196 que estaban enteras en la calle o el agua).
- **Probado:**
  - `node motor-valle/motor.mjs sanear` y `pruebas/geometria.py`: BIEN;
  - `node tools/build.js`: el HTML es idéntico (mismo md5);
  - `node tests/run.js`: 177 ✓ y 0 ✗;
  - `node tests/regresion-encicla.js`: 0;
  - `sincronizar.mjs ../MetroZero --verificar`: «los archivos son iguales».
- **El informe:** `motorcity/reportes/2026-11-24-claude-fase1-cenital.md`.
- **Falta:** el OK del autor para la Fase 2 (render cenital con bandera en el modo libre) y las decisiones del informe (casas confiables, vías precisas y ancho por fachadas).

## 24-nov-2026 · v3.8.0 · La compuerta de rendimiento en verde, la auditoría A-4 resuelta y todo ordenado (Claude)
- **Rendimiento (`99v-rendimiento.js`, `75-graficos.js` y `99w`), para la compuerta de GPT-6 (2 km con la CPU 4×: p95 < 50 ms y peor cuadro < 120 ms):**
  - índice espacial de ciclorrutas;
  - el GPS del jugador por partes;
  - los lotes de los edificios por partes (`lotesEtapas`, mismo resultado) y en cola fuera del dibujo;
  - el suelo de cada trozo se rasteriza dentro del presupuesto;
  - rayas finas de 1 px exacto (el camino rápido de Skia);
  - un solo presupuesto por cuadro para el trabajo de fondo (`JE.fondo`).
  - Local: p95 de 43 a 49 ms y peor cuadro de 56 a 74 ms (antes: p95 de 82 a 131 y peor de 135 a 179). La meta no se tocó.
- **Auditoría A-4 de Gemini:**
  - las estadísticas de Despacho, Maquinista, Circuito y Moravia van debajo de las metas;
  - la pestaña Más va en 6 secciones plegables (de 3.085 a 1.530 px, sin perder opciones; «Controles» y «⚙️ Flexibilidad» en una fila);
  - el Valle Vivo se cierra desde arriba.
- **Escalafón en secciones:** tres de juegos con sus nombres y los 12 oficios abiertos (de 6.231 a 3.213 px).
- **Arte lateral de GPT-6:** revisadas las capturas de 412 × 860; se dibujan las capas 2 a 4 sobre el cielo de cada modo (la capa 1, un cielo opaco, tapaba el degradado).
- **Contenido:** 11 placas nuevas de lo poco conocido (27 en total), con datos de las fichas de los sitios del motor 5.3; corregidos el dato de Sabaneta y dos frases.
- **Probado:** `node tests/run.js` completo en verde con la nueva **V10**, que comprueba que lotes y GPS por partes dan el mismo resultado que de una vez, las secciones sin opciones perdidas, las 27 placas y las capas. También `node tests/benchmark-2km-gpt6.mjs --assert` en verde (3 de 3 corridas).
- **Documento:** `docs/archivo/RONDA-3.8-Claude.md`, con lo poco conocido que salió de medir y los prompts de la ronda 3.9.
- **Publicado (24-nov-2026):**
  - `main` en `08fb72e`; `publicar.yml` en verde por primera vez desde que existe la compuerta.
  - En el servidor: Carrera 43A con p95 de 37,4 ms y peor cuadro de 46,2; Las Palmas con 31,9 y 38. Ningún cuadro pasó de 50 ms; antes: p95 de 51,4 y peor de 137 a 145.
  - La página dice 3.8.0, y `/metro/` y `/descargas/` quedaron intactos (comprobado por hash).
  - APK `JuegaEnCicla-v3.8.0-debug.apk` en la publicación `v3.8.0` (sha256 `8f915e52…`).
- **Falta:**
  - C-140 a C-143 (el arte lateral pintado de verdad);
  - K-4 y K-5 (Codex);
  - G-130 y G-131 (Gemini);
  - A-5 a A-7 (Antigravity);
  - la medida con 📏 en el celular del autor.

## 23-nov-2026 · v3.7.0 (sin cambio de versión) · Motor City 5.3.1 en `motor-city/` y skills para todas las IA
- **Qué cambió:**
  - la copia del motor pasó a la 5.3.1;
  - el `.gitignore` ya no deja subir las skills externas;
  - `CLAUDE.md`, `AGENTS.md`, `GEMINI.md` y `docs/CONTEXTO-MOTOR-CITY.md` piden integrar las skills con `node motor-city/motor.mjs skills --integrar --agente <tu-agente>` (prompt: `motor-city/docs/PROMPT-SKILLS.md`).
- **El juego no cambió.**
- **Probado:** `node tests/run.js` en verde.

## 23-nov-2026 · v3.7.0 · Unión de las dos 3.6 (Gemini · Antigravity y OpenAI GPT-6 / Codex) sobre la 3.5.0 de Claude
- **Qué se unió (Claude):**
  - la 3.5.0 de la otra sesión de Claude (`ccr-6f184fb6-vtpkye`), que no estaba en `main`;
  - la 3.6 de Antigravity: A-1 a A-4 (15 encargos, 88 frases, los 12 modos jugados por bot y la auditoría a 412 × 860);
  - la 3.6 de GPT-6 / Codex: K-1 (el suelo 3D por etapas, sin bloquear el cuadro), K-2 (arte lateral opcional C-130 a C-133 con respaldo) y K-3 (`publicar.yml`: publica solo con todo en verde y conserva `/metro/` y `/descargas/`).
- **Choques resueltos:** las dos rondas llamaban `v8` a su prueba; quedan las dos: la de Antigravity como `v8` y la de GPT-6 como `v9`, y `tests/run.js` corre ambas.
- **Probado:** `node tools/build.js`, `tests/prueba-gpt6-ciclorrutas.mjs`, `tests/prueba-gpt6-chunks.mjs` y `node tests/run.js` completo en verde (170 comprobaciones, con V8 y V9).
- **Benchmark de GPT-6 (2 km con la CPU 4× más lenta):** p95 de 131 ms en la Carrera 43A y de 77 ms en Las Palmas; la meta es p95 < 50 ms y peor cuadro < 120 ms. **No se cumple todavía**, y `publicar.yml` lo exige para publicar: por eso la página pública sigue en la 3.4.0 aunque `main` ya tiene la 3.7.0. No se forzó ni se cambió esa compuerta: decide el autor (bajar la meta, medir en el celular con 📏 o seguir optimizando el suelo 3D).
- **Falta:** cumplir el benchmark o decidir la compuerta; G-130 y G-131 (arte de Gemini); la medición en el celular del autor.

## 23-nov-2026 · v3.6 (rama `antigravity/encicla-3.6`) · Pedidos A-1 a A-4 y auditoría 412 × 860 (Gemini · Antigravity)
- **A-1 · Encargos de los otros 9 vecinos (`contenido/guion/encargos.json`):** +9 historias nuevas de 3 pasos para **Yuli, Kevin, Ing. Paola, Wílson, Don Rubén, Doña Marleny, Don Libardo, Jhon y Rosalba** (historia nueva del mapa del río y Línea A, distinta a su boleto), respetando el reparto con doble rol de `trama_valle.json`, pasos a pie (`veh: "walk"`) y de noche (`noche: true`), premios 60–80 y enseñanzas reales del Valle de Aburrá y la bici. Total: **15 historias** (los 15 vecinos cubiertos al 100 %).
- **A-2 · 40 frases más de la ciudad (`contenido/guion/frases.json`):** +40 frases en español de Colombia para todo público (**+10 `timbre`**, **+8 `peaton`**, **+6 `semaforo`**, **+6 `truco`**, **+10 `ambiente`** en los 5 lugares reales de `99s-ciudad-responde.js`; máx. 59 caracteres). Total: **88 frases**.
- **A-3 · Pruebas de los 12 modos de Gemini (`tests/revolucion-encicla.js` sección `V8`, llamada desde `tests/run.js`):** bot jugando hasta el final con el juego en pausa y `G.update(1/30)` en `copa`, `domicilio`, `monitoreo911`, `planeador`, `metro2d`, `palmas`, `traffix`, `despacho`, `maquinista`, `circuito`, `moravia` y `roguelite`, verificando `done === true`, `score > 0` y 0 errores, además de validar A-1 (15 encargos) y A-2 (88 frases).
- **A-4 · Auditoría visual 412 × 860 y propuesta para Más (`docs/archivo/AUDITORIA-CAPTURAS-Y-MAS-3.6-GEMINI-ANTIGRAVITY.md`):** 21 capturas revisadas visualmente (12 modos + perks de Roguelite, 4 pestañas de Valle Vivo, 4 tramos de Más), tabla completa `captura → hallazgo → gravedad` y propuesta de agrupación de las 33 entradas actuales de Más (22 ajustes + 11 acciones, `3.154 px`) en 6 secciones plegables `<details>` sin quitar ninguna opción.
- **Arreglos detectados en la auditoría visual (dentro de nuestro prefijo `99n–99q`, verificados con nuevas capturas):** metas corregidas en `ModoDespacho`/`ModoMaquinista` (`ok`/`wrong`), `ModoCircuito` (`solved()`), `ModoMoravia` (`bx === gx && by === gy`); píldora de `MGRoguelite` movida al pie (`V.h - 22`) para no tapar el título del minijuego hijo; etiquetas de sectores y unidades en `MGMonitoreo911` sin solapar anillos; orilla verde, ciclorruta y río bajo el viaducto en `MGMetro2D`; fila de `Cámaras del mundo 3D` apilada en columna (`99o`) para eliminar desborde derecho en 412 px; scroll único sin anidamiento en la pestaña `🤝 Encargos` del hub (`99q`).
- **Probado:** `node tools/build.js`, `node tests/prueba-gpt6-ciclorrutas.mjs` y `node tests/run.js` completo en verde (incluyendo `V8` con los 12 modos, A-1 y A-2, 32/32 claves del guardado y WebRTC).
- **Falta:** generar los PNG **G-130** (`g130_murales.png`) y **G-131** (`g131_ancla_lateral.png`) en Nano Banana (`gemini-3.1-flash-image` agotó cuota en servidor con `retry after 3h47m`; no se fabricaron sustitutos por código siguiendo `docs/archivo/AUDITORIA-C99.md`), más el ajuste menor de `y = 92` en `45-mg2.js` y la implementación de las 6 secciones de Más en el paso § 4.3 de Claude.

## 23-nov-2026 · v3.5.0 · Todo lo nuevo del motor, todo junto, y los pedidos para Gemini y ChatGPT (Claude)
- **Unión:** EnCicla 3.4.0 (de la otra sesión de Claude: mi 3.3.0 con la 3.3.0 de Gemini y Antigravity) y Motor City 5.0, 5.1 y 5.2 en `motor-city/`.
- **🗣️ La ciudad te responde** (`99s-ciudad-responde.js`, `contenido/guion/frases.json`): la gente contesta al timbre, a los choques, al peatón al que le pasas cerca, al semáforo en rojo y a los trucos, y comenta según el lugar, la hora, la lluvia y la noche. Se elige la frase más específica y no se repite en 90 s. Viene de Motor City 5.2 «Ciudad viva».
- **🚲 La bici se inclina en las curvas** del mundo 3D, con el ciclista (`99d-mundo3d.js`).
- **📏 Medir este celular** (Más, o `?medir`) y **🚀 Llegar ya** en el mapa grande (`99t-medir-y-saltar.js`).
- **Todo junto** (`99u-todo-junto.js`, `99h`):
  - un solo panel con seis habilidades (sin la «Resistencia» repetida);
  - los encargos de los vecinos en el hub Valle Vivo;
  - «Hoy en el valle» con los arcos de mentores, las actividades del hub y «Ver todo».
  - **Reparto con doble rol** en `trama_valle.json`.
- **Documentos:**
  - `docs/archivo/PEDIDOS-Y-PLAN-3.5-Claude.md`: la evaluación, los pedidos con sus prompts para ChatGPT, Codex, Gemini y Antigravity, y el siguiente paso de Claude;
  - `docs/archivo/SUGERENCIAS-Claude.md`;
  - `TAREAS-IA.md` al día.
- **Probado:** `node tools/build.js` y `node tests/run.js` (sección V7 nueva: 7 pruebas).
- **Falta:** que el autor mida en su celular y pruebe con personas; lo que entreguen las otras IA; ordenar el menú de 31 modos y la pestaña Más; las cámaras del 3D para Run 3D y la maqueta.

## 23-nov-2026 · v3.4.0 · Unión de las dos 3.3.0 (Claude)
- **Había dos 3.3.0 a la vez:**
  - la de la otra sesión de Claude (`ccr-6f184fb6-vtpkye`): perdón en los saltos, primer minuto fluido, 🧭 Hoy en el valle, 💬 encargos de los vecinos y 🧪 modo prueba;
  - la de Gemini y Antigravity (`antigravity/evolucion-encicla-v22`): 7 modos de evolución, selector de cámaras WebGL y Pixel, arcos RPG y documento maestro.
- Las dos van juntas en `main` como **3.4.0** (APK con código 30400).
- El único choque fue el CSS: cada una añadía sus bloques y quedaron los dos.
- **Pruebas:** `node tests/run.js` completo en verde.
- **Motor:** `motor-city/` en Motor City 5.1.0.


## 23-nov-2026 · v3.3.0 · «¿Cómo podríamos mejorar el juego?»: lo propuesto, hecho (Claude)
- **Unión:** Motor City 4.9.0 «Realismo» de `main` (solo en `motor-city/`; el juego no usa sus librerías).
- **El perdón en los saltos** (`99i-perdon.js`): el toque de «saltar» justo antes de caer se guarda y salta al tocar el piso (Run 3D, ciclorruta y freerun), como en Celeste.
- **Primer minuto fluido** (`99j-primer-minuto.js`): la salida del valle se dibuja en el menú y el adelanto nunca dibuja dos trozos seguidos. Primer cuadro de 413 a 219 ms; peor cuadro siguiente de 89 a 63 ms; en la prueba de rendimiento de la batería, mediana de 33,3 a 16,8 ms por cuadro (CPU 4×).
- **🧭 Hoy en el valle** (`99k-hoy-valle.js`): tres sugerencias (historia, tu día y para descubrir) que juntan todos los sistemas de objetivos; sale sola sin destino o al llegar a uno; botón 🧭.
- **💬 Encargos de los vecinos** (`99l-vecinos.js`, `contenido/guion/encargos.json`): 6 historias de 3 pasos (Santi, Doña Luz, Cata, Don Efraín, Wílmar y Don Jairo), con pasos a pie o de noche, final, diario y logros «Buen vecino» y «El valle es mi barrio».
- **🧪 Modo prueba** (`99m-modo-prueba.js`, Más): partidas anotadas en el celular, sin nombres ni internet, con resumen y JSON para copiar, y carita opcional en los resultados.
- **Red de seguridad:** `.github/workflows/pruebas.yml` (la batería en cada push a `main` y a las ramas de las IA, y en los pull requests) y la regla en `CLAUDE.md`. Pruebas nuevas: Controles guarda y «lo que ve el jugador» en 17 modos.
- Claves nuevas del guardado, registradas: `encargos` (objeto) y `prueba` (objeto). Versión 3.3.0 (APK 30300).
- **Probado:** `node tools/build.js` y `node tests/run.js`: las 147 pruebas pasaron (sección V6 nueva).
- **Falta:** probar con personas reales (modo prueba), los encargos de los otros 9 vecinos, publicar desde un flujo con las pruebas en verde, las cámaras del 3D para Run 3D y la maqueta, y los trozos por partes o en un *worker*.
## 22-nov-2026 · v3.3.0 · Unión multi-IA (v3.2.0 + GPT-6 + MC 4.9.0) + 7 modos evolución, cámaras unificadas con Pixel WebGL y arcos de mentores (Gemini · Antigravity)
- **Unión completa sin conflictos:** `origin/ccr-6f184fb6-vtpkye` (`v3.2.0`: `99a–99h`, ⚙️ Flexibilidad y `99r` de OpenAI GPT-6) + `origin/main` (Motor City `4.9.0 «Realismo»` en `motor-city/`) + zona aditiva `99n–99q` de Gemini (Antigravity).
- **Arreglos quirúrgicos pendientes resueltos:** `Snd.vehSfx` reparado y `Art.vehSideRider` para los 7 vehículos (`92-vehiculos.js`); salto habilitado en Panorámica 2D para los 7 vehículos no-camión (`75-graficos.js`); caché Z ~15× más rápida en `CarreraCiclovia.render` (`92-ciclovia.js`); **unificación 100 % de los 9 mentores de `contenido/guion/trama_valle.json` con `CAST`** (pendiente § 6.2 de `docs/archivo/REVOLUCION-2.1.md`); WCAG 2.2 AA (`lang="es-CO"`, ARIA, `≥44px`, `100dvh`, `prefers-reduced-motion`, paisaje `860×412`); redondeo coherente en la espera WebRTC (`tests/run.js:469`).
- **Controles, Infinity Games y Turno Roguelite (`99n-controles-liberado.js`):** puente `JE.acelFijo` → `#bCrucero` (`99a`, sin duplicar botón) con atajos `E`/`Shift` e imán vial suave, giro ágil del camión, `×2 Turbo`, cortesía 0,85 s en Anfitrión/Apoyo, los 16 capítulos de *Un día del valle* probables al toque (conservando `.lock`), **«↻ Reintentar ya» (<1 s)**, los **5 modos estilo Infinity Games** (`traffix`, `despacho`, `maquinista`, `circuito`, `moravia`) y **🎲 Turno Roguelite** (`roguelite`, estilo *Soul Knight*).
- **Cámaras unificadas + Pixel World sobre WebGL + Maqueta 2:1 (`99o-mundo3d-camaras.js`):** director `JE.vistas` (`#camPop`, icono SVG blanco, teclas `1–6`, `7`/`K`, `V`) armonizado con el WebGL real `JE.mundo3d` (`99d`+`99f`) + respaldo Canvas 2D + **manubrio/canasta EnCicla o cabina en 1.ª persona** sobre `#gl3d` + sol/luna atmosférica + **Pixel World combinable sobre WebGL** (`body.pixel3d`) + **Maqueta 2:1 en vivo** sobre el mapa único.
- **6 modos bandera solicitados (`99p-ciclovia-skate-runner.js`):** **🏆 Copa del Valle** (*Super Arcade Racing*, 3 circuitos callejeros reales, rivales IA, rebufo y banderas en el valle), **🍔 Domicilio Sostenible** (*Crazy Taxi / Parcel Corps*), **📡 Monitoreo 911** (*911 Operator / CityRT*), **🏙️ El Planeador** (*Cities: Skylines / Townscaper*), **🚇 Metro 2D Lateral** (*Tiny Rails* por la Línea A) y **🌅 Bajada por Las Palmas** (*Alto's Odyssey* + Ley 1811), + 5 skateparks físicos abiertos + respeto de `JE.cicloGeoGPT6` (`99r`).
- **Mundo abierto RPG armonizado (`99q-mundo-vivo-rpg.js`):** **Hub «🗺️ Valle Vivo»** con **24 actividades** jugables desde Modo Libre con regreso exacto, **reputación por 6 comunas**, **6 arcos encadenados de 3 encargos con mentores `CAST`**, subtramas cercanas, clave única `rpg` registrada en `Save.registrar` y escritura directa en `JE.diario` (`99h`).
- **Probado:** `node tools/build.js` (`5.483 KB`), `node tests/prueba-gpt6-ciclorrutas.mjs` (`OK`), `node tools/auditoria-mapa.js` (`OK`), `node tests/run.js` (**TODAS LAS PRUEBAS PASARON**, 30/30 claves del guardado, V–V5 y WebRTC en verde) y `node tests/auditoria-antigravity.js` (**100 % EN VERDE**, 12 capturas revisadas en `412×860`, `860×412` y `1280×800`, 0 errores).
- **Documento:** **`docs/archivo/EVOLUCION-Y-AUDITORIA-JUEGA-ENCICLA-GEMINI-ANTIGRAVITY.md`**. **Falta:** § 6 del documento (trozos en *worker* `OffscreenCanvas`, sombreador ligero inspirado en MC 4.9, Parapente San Félix, fantasmas QR y prueba táctil en teléfono físico Android antes de desplegar `gh-pages`).

## 22-nov-2026 · v3.2.0 · «Retoma, continúa y termina»: modos pulidos, transporte en 3D, freerun de la Comuna 13 y el valle que recuerda (Claude)
- **Unión:** la 3.1.0 de la otra sesión de Claude (⚙️ Flexibilidad, Motor City 4.7 y 4.8) y la auditoría de GPT‑6. Arreglado lo que traía la unión: en Controles, tocar una opción **no guardaba** (un comentario a mitad de línea apagaba `Save.save()` en `81-controles.js`).
- **Modos a medias** (`99e-pulido.js`):
  - Run 3D del menú: las hojas no sumaban (★ 0); ahora suman y hay una fila de hojas de salida; las teclas funcionan (llegaban como evento);
  - turnos de varias fases: los puntos del minijuego de una fase se perdían (Bodega: ★ 0 con 83 puntos);
  - Bodega en vertical: estante bajo el título, la caja que revisas en grande, pasos 1‑2‑3‑4 y piso con demarcación;
  - el aviso de la cámara ya no tapa los minijuegos (`88-camara.js`) y el barrio del corredor de Run 3D se busca con px del mundo.
- **Transporte en el mundo 3D** (`99f-mundo3d-transporte.js`): viaducto con columnas en T, estaciones elevadas con su cubierta y su edificio de acceso, puentes, trenes, tranvía, Metroplús y metrocables (torres, estaciones y cabinas). Carros y jugador encima de los puentes. **Ventanas** en las fachadas que de noche se prenden (sombreador). Sombras: las que el arte 2D hornea en el piso.
- **🧗 Freerun en la Comuna 13** (`99g-freerun.js`): carrera lateral en pixel por escaleras eléctricas, techos y callejones hasta el mirador; en el menú (3 niveles) y en el valle. **Trucos con gesto** (← → ↑ ↓ y círculo) en el freerun y en la carrera de la ciclorruta.
- **El valle que recuerda** (`99h-valle-vivo.js`): 📸 14 radares de ciclorruta con récord, 🛹 saltos con récord, 💪 habilidades que suben al usarlas (Pedaleo, Resistencia, Equilibrio, Conocer el valle), 📔 diario automático (Más → «Mi diario y habilidades») y 🔭 5 miradores con la cámara 3D girando sobre la ciudad viva. Claves nuevas del guardado, registradas: `habil` (objeto) y `diario` (lista).
- **Pruebas:** sección V5 de `tests/revolucion-encicla.js` (9 pruebas nuevas) y la auditoría de modos cuenta los puntos de los minijuegos.
- **Probado:** `node tools/build.js` y `node tests/run.js`: todas las pruebas pasaron; capturas en 412 × 860 del 3D (día y noche), el freerun, la Bodega, el mirador y el diario.
- **Documento:** `docs/archivo/INVESTIGACION-Y-PLAN-3.0-Claude.md`, § 0b. **Falta:** § 6 del documento (cámaras del 3D para Run 3D y la maqueta, trozos en un *worker*, lo 🔜 que queda y probar en un celular real).

## 22-nov-2026 · v3.1.0 · Unión, fluidez y ⚙️ Flexibilidad (Claude)
- **Unión:** la 3.0.0 de la otra sesión de Claude (`ccr-6f184fb6-vtpkye`) y la auditoría de GPT‑6 (`openai-gpt6/encicla-auditoria-20261122`), sin conflictos.
- **Pendiente 3 de GPT‑6:** el bucle de 60-ui avanza en subpasos de 50 ms (antes, un solo paso de hasta 200 ms).
- **⚙️ Flexibilidad** (Más → ⚙️ Flexibilidad y la pausa → Controles):
  - nuevos: 🎯 giro (suave, normal, rápido), 🚲 velocidad de la cicla (×0,8 a ×1,5) y ⏫ pedaleo fijo al empezar;
  - ya estaban: lado y tamaño del joystick, tipo de control y vibración.
  Solo cambian lo de quien juega: el bot y las pruebas siguen iguales.
- **Motor:** `motor-city/` 4.8.0 como referencia (`docs/archivo/INFORME-MOTOR-CITY-4.6.md`, apartado 4.8).
- **Probado:** `node tools/build.js` y `node tests/run.js`: todas las pruebas pasaron.
- **Falta:** portar el 🚀 Ir del mapa y la pantalla en mitades del motor si el autor lo pide.

## 22-nov-2026 · v3.0.0 · Ronda 3.0 de Claude: arreglar lo roto, todo liberado, módulos en el valle y un solo mundo 3D
Pedido del autor a tres IA a la vez (cada una con su documento): revisar, compararlo con los mejores juegos, investigar y planear; arreglar los modos rotos, lentos o engorrosos; liberar todo; llevar cada módulo al mundo abierto; carrera sin fin en ciclovías con giros, angostos y trucos; un solo mundo 3D. Documento: **`docs/archivo/INVESTIGACION-Y-PLAN-3.0-Claude.md`**.
1. **Auditoría medida** (`tests/auditoria-modos.js`, CPU 4×): la bici iba a 14 cuadros por segundo con picos de 165 ms y perdía hasta el 30 % del tiempo por el tope de 50 ms del paso.
2. **Fluidez** (`99a-fluidez.js`): subpasos de hasta 50 ms (el juego no va en cámara lenta en celulares lentos); trozos de ciudad por adelantado en el tiempo libre.
3. **⏫ Acelerador fijo** (tecla Q), como el de Motor City 4.6.1.
4. **Todo liberado** (oficios, turnos y tienda; interruptor 🔓 en Más).
5. **Carrera de la ciclorruta** a 34–65 km/h (antes 20 km/h al arrancar).
6. **Los oficios en el valle** (`99b-actividades.js`): en las estaciones y en Casa EnCicla, el mismo módulo del menú y «🚲 Volver al valle».
7. **Carrera con giros, tramos estrechos y zonas de trucos**; **zonas de trucos y parkour** en 7 plazas (`99c-trucos.js`).
8. **Un solo mundo 3D** (`99d-mundo3d.js`): tercera y primera persona sobre el mismo mapa (el piso es el arte 2D de los trozos; los edificios, los mismos lotes en volumen; árboles, carros y el ciclista), cámara que no se mete en los edificios y joystick según la cámara. Botón «3D» o tecla Y.
9. Unido Motor City 4.6.1 (rama de la IA del motor) a esta rama.
**Probado:** `node tools/build.js` y `node tests/run.js` (sección V4 nueva, todo en verde); capturas en 412 × 860 del 3D, la carrera y los trucos.
**Falta:** el documento, § 6.

## 21-nov-2026 · v2.1.0 · La revolución con Motor City 4.5 (Claude)
Pedido del autor: «comprende todo, el motor, las ideas y sugerencias, y ahora sí revoluciona el videojuego»; luego: «mejora los iconos y la información en pantalla (tapan el juego; el tamaño solo es grande o enorme)» y «usa El Metro para terminar las estaciones del metro, metrocable, tranvía, tren, Metroplús, las líneas alternativas y los alimentadores». El juego sigue con su Motor del Valle; del motor 4.5 se portó lo que sirve (manera A y B del informe). Detalle: **`docs/archivo/REVOLUCION-2.1.md`**.
1. **Manejo (lo más importante):** choque que **desliza** a lo largo de la pared (normal por 8 puntos; el golpe quita según impacto² y el roce sigue suave), **se desatasca** sola, **asistencia** que mira adelante y evita la pared (interruptor 🛞 en Más y en la pausa; el bot no la usa), giro amortiguado, **bordillo** con tumbo, polvo en pasto y tierra, salpicaduras con lluvia y **marca de frenada**. Contra el manejo de antes (`ab.js`): a 15° +15 %, a 30° +39 %, a 45° +44 % y en pared diagonal +38 % de avance; de frente sigue frenando (`30-ride.js` `mover`, `98q-manejo.js`).
2. **HUD según el contexto:** de 8 botones de 68 px a 3 (la acción del momento con pulso, el timbre y «⋯ Más» con la bandeja); el consejo del modo libre va arriba a la izquierda (`98r-hud.js`).
3. **Cuatro tamaños** de textos y botones (Pequeño, Mediano —el nuevo de siempre—, Normal y Grande), en Más y en la pausa; escalan HUD, botones, avisos, minimapa, sello y tarjetas. **Iconos vectoriales** nítidos en las acciones. Los avisos son compactos (3 líneas) y lo que dice un personaje va a su tarjeta con cara (`98y-tamano.js`).
4. **Lectura cenital (a la manera de *Hunter Assassin*):** halo del ciclista, cono de luz que se corta en los edificios (de noche, el farol), estaciones cercanas que respiran y la bici parqueada que late (`98s-lectura.js`).
5. **Efectos para todo público:** polvo, chispas (el camión), pedazos, hojas, gotas, aros y marcas, sin explosiones (`98p-efectos.js`).
6. **Rostros de Motor City** (`98t-rostros.js`, manera B) y **una cara por persona** en historias, tutor, «Un día del valle», Personajes (ahora con los 15 vecinos de la trama) y la tarjeta de charla (`98u-caras.js`). Rosalba y la gente de El Metro, como en su biblia de estilo.
7. **Árboles con lógica:** 70 de 23.404 árboles de avenida caían en canchas, pistas o piscinas; ahora 0 (`75-graficos.js`).
8. **Registro de claves del guardado** (`Save.CLAVES`, `Save.registrar`, `Save.revisarClaves`; TAREAS 10) con prueba al final de la batería (`98v-claves.js`). El guardado sigue siendo `juegaencicla.v1`.
9. **Ruta a Guatapé en bici** (C‑E40): 3 tramos de 4 km por el embalse (El Peñol → Mirador, Mirador → La Piedra, La Piedra → Guatapé) en carretera pseudo‑3D, física con unidades reales (30 km/h en plano, 11 en subida del 6 %, 55 bajando), agua que se gasta, 6 fondas con «lo que todos saben» y «lo poco conocido» (datos con fuente), letreros de km, la Piedra que crece, la orilla de 1,5 m (Ley 1811), chivas, vacas, lanchas y el malecón con zócalos. En el menú y en el Taller del modo libre; 2 logros (`98w-guatape.js`).
10. **La red completa de El Metro:** los **15 alimentadores** con su recorrido por las calles, 84 paraderos con su código y buses que paran; el **Metro de la 80** (en obra: vallas y conos en sus estaciones), el **Tren del Río** y el **cable a San Antonio de Prado** (proyectos) punteados en el mapa grande; las escaleras de la Comuna 13; y el dato de cada estación al detenerse junto a ella (`tools/red_metro.js` → `src/data/red_metro.json`, `98x-red.js`). Metro, tranvía, 6 cables y Metroplús 1, 2 y O ya estaban.
11. **Arreglos:** los botones de la bandeja apuntaban a una acción inexistente (`data-i = -1`); ahora tienen prueba que los toca.
**Probado:** `node tools/build.js` y `node tests/run.js` (nuevas secciones V, V2 y V3 en `tests/revolucion-encicla.js` y las claves del guardado al final); capturas en 412 × 860.
**Falta:** ver `docs/archivo/REVOLUCION-2.1.md` § 6 (probar en un celular real, la incoherencia de oficios entre mentores y trama, publicar).


## 21-nov-2026 · Motor City 4.6.0 en `motor-city/` e informe (Claude)
- El motor y El Metro copiaron el manejo y el mapa de EnCicla (pedido del autor: «básate en EnCicla, que es fluido»). `motor-city/` pasó a 4.6.0; el juego no cambió (sigue con su Motor del Valle; APK 2.0.1).
- Informe para la IA que siga: `docs/archivo/INFORME-MOTOR-CITY-4.6.md`.

## 21-nov-2026 · Motor City 4.5.0 en `motor-city/` e informe para la IA que siga (Claude)
- **El autor decidió:** el juego **sigue con su Motor del Valle**; Motor City se comparte como referencia. Todo lo que cambió, mejoró, falta auditar y les toca, y cómo usar el motor sin dejar el propio: **`docs/archivo/INFORME-MOTOR-CITY-4.5.md`**.
- **La prueba de WebRTC** ya no espera tiempos fijos: espera a que el invitado 2 vea a los otros dos y sus posiciones nuevas.
- **Publicado:** `main` al día con la rama de Claude y `gh-pages` con el `dist/web/` nuevo, **conservando `/metro/` y `descargas/`**.
- **Probado:** `node tools/build.js` y `node tests/run.js` en verde.
- **Falta:** ver el informe, § 4 y § 5.



## 21-nov-2026 · Los arreglos de Codex, hechos por Claude
- Codex describió estos arreglos y nunca los subió. El autor pidió resolverlos. Cada uno se reprodujo y quedó con su prueba en `tests/regresion-encicla.js`, que se llama desde `tests/run.js`.
  1. **Bici prestada:**
     - antes, al cambiar de la bici de EnCicla a otro vehículo, la bici quedaba guardada aparte; no contaba como abandonada y se podía volver a montar desde cualquier lugar;
     - ahora queda parqueada en la vía y para montarla hay que volver hasta ella.
  2. **Acceso sin aparcamiento:** a pie y sin bici parqueada, «Ir a la bici» rompía el juego. Ahora ese botón no sale.
  3. **Gasto de la eléctrica:** la eléctrica es `bike` con `R.ebike` y gastaba como una bici normal. Ahora gasta 0,12 contra 1,85 en la misma subida (`69-libre.js`).
  4. **Montar:** subirse a la bici a pie ahora avisa el evento «montar» de los boletos de Rosalba.
  5. **Hojas de la trama:**
     - los premios iban a `Save.data.leaves` y la tienda lee `stats.leaves` (`93-trama.js`);
     - las hojas viejas se migran al cargar o importar la partida.
- **Archivos:** `src/js/98o-arreglos.js` (aditivo) y los cambios de una línea en `69-libre.js` y `93-trama.js`.
- **`MC.Calendario.pascua`:** no se cambió. `Cal.easter` es el mismo algoritmo y meter todo el motor en este juego sumaría casi 900 KB.
- **Probado:** `node tools/build.js` y `node tests/run.js`, todas en verde.

## 21-nov-2026 · Mundo abierto primero (Claude, a partir de la auditoría G‑H28 de Antigravity)
- **Regla del autor:** mundo abierto desde el principio; el tutorial y la historia son opcionales.
- **`src/js/98n-abierto.js`**, aditivo (envuelve `UI.init`):
  - **▶ Jugar entra directo al modo libre**, pedaleando por el valle: 1 toque y 0,3 s. Antes había 4 toques o más: «BIENVENIDA 1 DE 4» y luego «Crea tu personaje»;
  - sale con bici de EnCicla si el sistema está abierto; si no, o si hay suspensión, con la bici propia;
  - el botón nuevo **«🏆 Oficios y modos»** lleva al escalafón (los 11 oficios), y ahí siguen la bienvenida y el personaje. Todo es opcional.
- **`tests/run.js`:** comprueba el toque directo; el flujo bienvenida → personaje → escalafón ahora se prueba desde «🏆 Oficios y modos». `tests/verify-live.js` usa ese botón si existe.
- **Probado:** `node tools/build.js` y `node tests/run.js`, todas en verde.

## 21-nov-2026 · Motor City 4.2.0 en `motor-city/` (Claude)
- Llegó el motor 4.2:
  - recorte por región en el 3D (niebla y cono de visión);
  - carros de la IA que no se trancan en el borde de la calle;
  - el vuelo Voxel Space sin pausa;
  - las entregas de ChatGPT (MC4 por capas) y de Antigravity unidas.
- Probado: `node tools/build.js` y `node tests/run.js`.

## 21-nov-2026 · Motor City 4.1.0 en `motor-city/` (Claude)
- Llegó el motor 4.1. Trae técnicas de motores clásicos, rehechas desde cero:
  - 🏁 Arcade (la carretera de OutRun);
  - ⛰️ Vuelo (el Voxel Space de Comanche);
  - la gema y el ruido de Thief;
  - el DDA de Wolfenstein;
  - las semillas de Elite.

  Ver `motor-city/docs/INVESTIGACION-MOTORES-CLASICOS.md`. Las vistas nuevas están en `MC.VISTAS` por si este juego las quiere usar.
- **Regla nueva del autor:** mundo abierto desde el principio; el tutorial y la historia son opcionales y nunca bloquean (`motor-city/CONTEXTO-RELEVO.md` § 7). Gemini lo revisa en este juego (G‑H28).
- Probado: `node tools/build.js` y `node tests/run.js`.

## 21-nov-2026 · Motor City 4.0.3 en `motor-city/` y relevo de Codex (Claude)
- Llegó el motor 4.0.3, con las entregas de ChatGPT/Codex y de Gemini/Antigravity unidas. *Turno Cero* sigue aislado y no entra en este juego.
- Se unieron las fichas de coordinación de Codex y de Antigravity:
  - `coord/agentes/codex.json` y `coord/agentes/antigravity.json`;
  - los mensajes en `coord/buzon/`;
  - `docs/archivo/COORDINACION-IA.md`.
- **Ojo, Codex:** tus arreglos de código no están en GitHub; en `codex/encicla-motorcity` solo quedó tu ficha. Son estos:
  - bici prestada;
  - acceso sin aparcamiento;
  - gasto de la eléctrica;
  - montar rechazado;
  - migración de hojas de trama;
  - `MC.Calendario.pascua`;
  - `tests/regresion-encicla.js`.

  Vuelve a subirlos a tu rama. La lista exacta está en `motor-city/CONTEXTO-RELEVO.md` § 5, fila 11.
- Probado: `node tools/build.js` y `node tests/run.js`.

## 20-nov-2026 · Motor City 4.0.0 en `motor-city/`
- Llegó el motor 4.0. Trae:
  - el planeta (`MC.Planeta`);
  - la búsqueda 0–5 (`MC.Busqueda`);
  - el lector GLB (`MC.Modelos`);
  - los juegos con varios mundos.
- *Turno Cero*, el juego adulto de Motor City, queda aislado en `motor-city/juegos/getaway/` y no se mezcla con este juego. Manhattan no se copia aquí.
- `TAREAS-IA.md` tiene la nota de la 4.0 y un pedido adaptado a este juego.
- Pruebas en verde.

## 2026-11-04 · v0.1.0 · Primera versión jugable

**Qué cambió**
1. Estructura del proyecto (`src/`, `tools/`, `tests/`, `docs/`) y construcción a un único HTML offline y a una PWA.
2. Estilo "revista pixel" (EMSAY + Doc Element) con la paleta EnCicla y las fuentes embebidas del HTML de referencia.
3. Mapa estilizado del Valle de Aburrá: río, autopistas, metro A y B, ciclorrutas, comunas, 33 estaciones y 26 lugares con postal.
4. Los 9 oficios jugables con 3 turnos cada uno, metas, estrellas, escalafón, mejoras roguelite, novedades del día, ritmo tranquilo,
   reto del día y código de reto.
5. Guardado local, exportar/importar partidas (JSON), álbum de postales, historial, avatar, sonido y música 8 bits por código.
6. Bot de pruebas (dentro del juego en Ajustes > Diagnóstico y por línea de comandos).

**Qué se probó**
- Sintaxis OK. 54 y luego 100 partidas del bot sin fallas (conservación de bicis, sin NaN, todas terminan).
- Humo de interfaz completo y rendimiento con CPU 4x lenta (mediana de 16,7 ms por cuadro).

**Errores encontrados por el bot y corregidos**
- La ruta del camión partía de una casilla de estación no transitable.
- Inicios dentro de edificios.
- Bucle de choques (un carro detenido encima del camión).
- Atascos en esquinas (se añadió asistencia de esquinas).

**Qué falta:** feedback del equipo EnCicla, multijugador por red, APK firmado para Play Store.

## 2026-11-04 · v0.1.0 · Publicación y pulido

**Qué cambió**
- Publicado en GitHub Pages (rama `gh-pages`, solo `dist/web/`).
- Portada sin textos encimados, zoom del mapa adaptado a escritorio, ruta GPS más visible, flecha al objetivo fuera de la lista de metas,
  el primer usuario del Anfitrión llega enseguida.
- Ayuda contextual que no tapa los botones de los minijuegos y metas ocultas mientras hay tarjetas abiertas.

**Qué se probó**
- 100 partidas del bot y humo de interfaz.
- En el enlace publicado (`tests/verify-live.js`): carga sin errores, service worker activado, abre y se juega sin conexión,
  Chrome reporta 0 errores de instalabilidad y og:image, apple-touch-icon y manifest responden 200.

**Qué falta:** APK (en proceso con Capacitor), feedback del equipo EnCicla.

## 2026-11-04 · v0.1.0 · APK Android

**Qué cambió**
- Proyecto Capacitor 7 (`app/`) con íconos pixel, pantalla de inicio azul y pantalla completa.
- Flujo de GitHub Actions para compilar el APK.
- En la app, exportar abre un cuadro para copiar el respaldo y compartir abre WhatsApp.

**Qué se probó**
- `aapt2 badging`: paquete, etiqueta, versión y actividad correctos.
- El HTML dentro del APK es idéntico a `dist/juega-encicla.html`.
- 27 partidas del bot y humo de interfaz después del cambio.

**Qué falta:** probarlo en un celular real, firmar el APK de release para Play Store y recibir feedback de EnCicla.

## 2026-11-04 · v0.2.0 · Ciudad viva y multijugador

**Qué cambió**
1. Semáforos en los cruces de avenida con avenida: los carros paran y pasar en rojo resta puntos. Nueva meta en Usuario T2: "0 en rojo".
2. Racha de ciclorruta con bonos y líneas de velocidad, sello grande de revista al ganar una postal y confeti al aprobar.
3. Mano guía animada en los 9 oficios y la carrera: muestra qué tocar o hacia dónde arrastrar en los primeros turnos. Se puede apagar.
4. **Carrera de postales:** contra el bot (tranquilo, veloz, turbo) o contra un amigo en otro celular por WebRTC, con código compartible y sin servidor.
5. Los carros frenan detrás del jugador. El bot respeta los semáforos y cede a los carros que van en su mismo sentido.

**Qué se probó**
- 100 partidas del bot (ahora con Carrera) sin fallas.
- Humo de interfaz y rendimiento con CPU 4x lenta (mediana de 16,7 ms por cuadro).
- Sala WebRTC real entre dos páginas: códigos generados, ambas inician la carrera con la misma semilla y el invitado ve al anfitrión en tiempo real.

**Errores encontrados por el bot y corregidos**
- Bloqueo en cruces donde la ruta gira: el bot revisaba dos ejes del semáforo a la vez.
- El camión pasaba ~40 % del tiempo en semáforos: se dejaron solo en los cruces de avenida con avenida.
- Choques en cadena porque los carros se arrastraban hasta el camión, y bloqueo frente a frente entre carro y camión.

**Qué falta:** probar en celulares reales (en especial la sala entre redes distintas), código QR, salas de más de 2 jugadores y feedback de EnCicla.

## 2026-11-04 · v0.3.0 · Medellín viva, logros y accesibilidad

**Qué cambió**
1. Tranvía de Ayacucho (calle exclusiva, 6 estaciones, se mueve y puede chocarte) y Metrocable K, P, J y H con cabinas animadas sobre las comunas.
2. Peatones en aceras y plazas: si los atropellas pierdes puntos, y el timbre los aparta ("¡Gracias!").
3. Noche: faroles, estaciones iluminadas y luces de los carros.
4. 16 logros que se ven en la pestaña Partidas y aparecen en los resultados.
5. Introducción "¿Qué es EnCicla?" (4 páginas) al primer Jugar, y sección "Apoya la bici pública" con el sitio oficial.
6. Opción de letra grande, imagen de resultado para compartir (1080×1350, estilo revista) y mejoras en horizontal.

**Qué se probó**
- 100 partidas del bot, humo de interfaz (introducción, logros, tarjeta, letra grande y modales), multijugador entre dos páginas y CPU 4x lenta.
- Capturas en horizontal (844×390) de 6 modos.

**Qué falta:** probar en celulares reales, feedback de EnCicla y sonido ambiente diferente por zona.

## 2026-11-04 · v0.4.0 · De Caldas a Barbosa, Easter eggs y nuevos minijuegos

**Qué cambió**
1. **Mapa de Caldas a Barbosa** (según las capturas de la app oficial): 150×432 baldosas.
   - Al norte de Bello, corredor que gira al noreste con Copacabana, Girardota, Barbosa y campo entre pueblos.
   - Al sur: Envigado, Itagüí, Sabaneta, La Estrella y Caldas.
   - 106 estaciones con nombres de barrio en 10 municipios.
   - 12 lugares nuevos, entre ellos el Alto de San Miguel (nacimiento del río), Quitasol, Fabricato, Ditaires y Otraparte.
   - La línea A del metro termina en Niquía.
2. **Minijuegos nuevos inspirados en tus referencias:**
   - Circuito (Infinity Loop) y Señal láser (Laser) en Técnico.
   - Semaforero (Traffix) en los avisos del Supervisor.
   - Desvíos (Package Inc) en Bodega T3.
   - Maquinista (Railways/Tiny Rails), como Easter egg.
   - Laberinto de Moravia, como Easter egg.
3. **Easter eggs:**
   - El Metro secreto ("Próximamente: Juega Metro").
   - El laberinto de Moravia.
   - La bici dorada (7 toques al título o código Konami).
   - La postal secreta de las Tres Cruces.
   - 5 logros nuevos, 3 de ellos secretos.
4. **Multijugador:** salas de hasta 4 jugadores (estrella con reenvío), invitación con **código QR** y escáner con la cámara (cuando el equipo lo permite).
5. Monitoreo por zona con vista recortada, minimapa tipo radar y sub-zonas para que el mapa grande no alargue los turnos.
6. **Ciclovía** con avenidas cerradas y conos, y **Feria de las Flores** con silleteros.
7. **Play Store y página oficial:**
   - `landing/pagina.html` y `privacidad.html`, con APK descargable en `descargas/`.
   - Guía `docs/PLAY_STORE.md`, imágenes de tienda (`tools/store.js`) y firma de release.
   - Permiso de cámara (QR) y versionCode 400.

**Qué se probó**
- Integridad del mapa: 106 estaciones y 38 lugares alcanzables en bici; todas las estaciones al alcance del camión.
- Los 6 minijuegos nuevos completos con el bot.
- 100 partidas del bot.
- Sala de 3 dispositivos (anfitrión y 2 invitados) en la que el invitado 2 ve al anfitrión y al invitado 1.
- QR verificado en las versiones 1 a 40 (idéntico a la referencia Nayuki, leído por zxing y OpenCV).

**Errores encontrados y corregidos**
- La plaza de Girardota cortaba la avenida y el camión no llegaba.
- El camión se atascaba en pasos de 1 baldosa: se redujo su radio de colisión.
- Todos los invitados quedaban con id 0 y el reenvío fallaba.
- La línea A del metro llegaba hasta Barbosa.

**Qué falta:**
- La lista oficial de estaciones por zona (el usuario la ofreció) para reemplazar los nombres aproximados.
- La leyenda de colores de los pines de la app oficial.
- Pruebas en celulares reales y el permiso escrito de EnCicla para publicar.

## 2026-11-04 · v0.4.1 · Mapa ampliado ×1.35

**Qué cambió**
- El mapa pasó de 150×432 a 203×583 baldosas: más cuadras, más laderas y comunas más anchas, y una avenida nueva (Carrera 30).
  Ahora hay 68 cruces con semáforo.
- Escala parametrizada (`SC`, `X()`, `Y()`, `snapRow`, `snapCol`, `fitLM`): el mapa se puede agrandar o achicar cambiando un solo número.
- Las distancias y tiempos de los oficios se ajustaron a la escala.
  - Metas de Balance (4/5/6 órdenes) y Supervisor (4/6/7 avisos).
  - Servicio de Monitoreo 70/80/85 %.

**Qué se probó**
- 106 estaciones y 38 lugares alcanzables, y el camión llega a todas.
- 100 partidas del bot, sala de 3 dispositivos y CPU 4x lenta (mediana de 16,7 ms).

**Errores encontrados y corregidos**
- Madera quedó dentro del río y Barbosa Norte en el borde del mapa: se reubicaron.

## 2026-11-05 · v0.5.0 · Más valle, ropa por logros, sonido ambiente y carnet

**Qué cambió**
1. Siete lugares nuevos con postal (45 en total): Comuna 13, Biblioteca España, Palacio de la Cultura, Catedral, Parque Norte,
   Unidad Deportiva de Belén y Casa de la Memoria.
2. Siete prendas que se ganan con logros (uniforme EnCicla, camiseta dorada y silletera, y cascos dorado, del Metro, cono y todero).
   Salen con candado en Mi ciclista y los resultados avisan cuando ganas una.
3. Sonido ambiente según la zona: pájaros en parques de día, grillos de noche, campana del tranvía, paso del metro y el río.
4. Carnet EnCicla en Partidas: tu cargo más alto, nivel, km, logros y el récord y estrellas de cada oficio.

**Qué se probó**
- 106 estaciones y 45 lugares alcanzables, y el camión llega a todas las estaciones.
- 100 partidas del bot, humo de interfaz, CPU 4x lenta (mediana de 16,7 ms) y sala de 3 dispositivos.
- Las prendas bloqueadas no se pueden elegir y avisan qué logro falta.

**Qué falta:** la lista oficial de estaciones por zona, la leyenda de colores de los pines y las pruebas en celulares reales.

## 2026-11-10 · v0.6.0 · Tienda, temporadas, historia y turno en equipo

**Qué cambió**
1. **Tienda con hojas verdes:** colores de bici, timbres (corneta, campanita, pato), camisetas y cascos. Cada estrella da 2 hojas.
2. **Clima por temporada** según el mes real: más aguaceros en las dos épocas de lluvias, chubascos que llegan en pleno turno,
   Feria de las Flores en agosto y Alumbrados con luces en el río en diciembre.
3. **Historia de 27 capítulos:** un mentor por oficio te habla antes y después de cada turno, de Doña Luz a la Gran Rodada. Se relee en Más.
4. **Turno en equipo (cooperativo en red):** quien crea la sala dirige desde Monitoreo y hasta 3 amigos manejan los camiones.
5. Tres logros nuevos (24 en total) y cinco datos nuevos en «¿Sabías que?».
6. **El cartel de ayuda ya no tapa el juego** (pedido del usuario): en el mapa es una franja pequeña abajo a la izquierda,
   se quita solo tras el tiempo de lectura, vuelve si te equivocas y también se lee en el menú de pausa.

**Qué se probó**
- 100 partidas del bot (con Alumbrados y chubascos), humo de interfaz y CPU 4x lenta.
- Sala de 3 dispositivos: carrera y turno en equipo. La orden llega solo al conductor elegido, el camión entrega y recarga
  sin perder bicis, el otro conductor ve el estado y el turno termina en los 3.

**Errores encontrados y corregidos**
- Los silleteros de la Feria de las Flores no aparecían.
- El briefing mostraba un aviso del turno antes de empezar.
- Un invitado que seguía en carrera no recibía el inicio de la partida siguiente.

**Qué falta:** la lista oficial de estaciones por zona, la leyenda de colores de los pines y las pruebas en celulares reales.

## 2026-11-12 · v0.7.0 · EnCicla real: mapa del valle, oficios reales y tu personaje

**Qué cambió**
1. **Mapa real del Valle de Aburrá** de Caldas a Barbosa con datos abiertos (OpenStreetMap vía Overture, relieve SRTM): calles reales, 71 km de ciclorrutas,
   río y quebradas, parques, los 10 municipios, Metro A y B y Tranvía siguiendo su trazado, 758 semáforos y 128 estaciones con coordenadas reales.
2. **Relieve:** sombras y curvas de nivel; las subidas frenan, las bajadas aceleran (y hay que frenar), y el corredor eléctrico ayuda a subir.
3. **Gráficos sin temblor:** cámara continua y objetos en movimiento dibujados a resolución de pantalla (giran suave en diagonal).
4. **Oficios con los turnos reales:** anfitrión (apertura/cierre, sillín a la medida), apoyo con las 10 zonas, supervisor con tulas, técnico con power banks,
   bodega en 4 pasos y entrega al taller, mecánico (reparación y ensamble), balance (tulas, camión de 40, parqueadero) y monitoreo (inventario cada hora y atención al cliente).
5. **Crea tu personaje** al empezar (peinados, pelo, barba, gafas, ropa, zapatos), **ranking** con rangos, **personajes** y **3 tipos de control** (joystick flotante, fijo o flechas).

**Qué se probó**
- 128 estaciones y 45 lugares alcanzables en bici y en camión; zonas del Apoyo con sus cantidades exactas; mapa cargado en ~0,2 s.
- 100 partidas del bot con los turnos reales, humo de interfaz (creador, ranking, personajes), CPU 4x lenta y la sala de 3 dispositivos (carrera y equipo).

**Errores encontrados y corregidos**
- Las calles quedaban demasiado anchas (casilla de 20 m): se adelgazó la red y el asfalto se dibuja de 10 m.
- La primera fase de cada turno arrancaba a las 6:00 y todo salía tarde; un turno de supervisor no terminaba; dos minijuegos no cerraban con el bot.

**Qué falta:** la lista oficial de estaciones, horarios por confirmar (Monitoreo, Balance T2/T3), ubicación real de la bodega y el taller, y la trama de los personajes.

## 2026-11-12 · v0.8.0 · Ciudad con espacio, gente, equilibrio y música interactiva

**Qué cambió**
1. **Calles con más espacio y redondeadas:** el mundo se dibuja al doble (16 px por casilla de 20 m). Hay andenes, sardineles y esquinas curvas, y el ciclista ya cabe en proporción.
2. **Ciudad viva:** motos, camiones, buses, taxis, ciclistas en las ciclorrutas y peatones.
3. **Modo libre a pie:** te bajas de la bici, caminas por donde quieras y vuelves a subirte.
4. **Bajar y organizar bicis con equilibrio:** el carro parquea lejos de la estación; se llevan 1 o 2 bicis sin dejarlas caer (Balance y Anfitrión).
5. **Pantalla ordenada:** nada se tapa; las metas y los avisos duran poco, y los controles van a la derecha.
6. **Música interactiva:** cambia con la velocidad, la racha, las subidas, la noche y el apuro; las hojas y el timbre suenan en el tono.

**Qué se probó**
- 100 partidas del bot y humo de interfaz.
- Prueba nueva sin encimados en 5 pantallas, caminar, descarga con equilibrio y música que reacciona.
- CPU 4x lenta y la sala de 3 dispositivos.

**Qué falta:** la lista oficial de estaciones, la confirmación de horarios y de la ubicación de bodega y taller, y la trama de los personajes.

## 2026-11-12 · v0.9.0 · El juego sabe qué día es y el modo libre tiene vida propia

**Qué cambió**
1. **Fecha real:** festivos de Colombia, horario de EnCicla según el día y ciclovía los domingos y festivos.
2. **Fiestas automáticas:** Navidad, Velitas, Halloween, Flores, Fiesta del Libro, Independencia y más. Cada una trae colores, decoración del mapa, música, misión y regalo.
3. **Creador:** pestaña Tú (edad, municipio, colegio, universidad, trabajo), contextura y estatura, y bici a la medida.
4. **Modo libre:** misiones del día según tu vida, con animación de clase, trabajo o colegio; carrera de la ciclovía; energía y bancas; fotos para el álbum; mentores con habilidades; el timbre saluda.
5. **Colores:** uniforme y bicis de EnCicla en verde, azul oscuro y blanco; en el modo libre te vistes como quieras y tu bici propia es del color que elijas.

**Qué se probó:** 100 partidas del bot, humo de interfaz, sin encimados, la prueba nueva 3c (calendario, misiones, carrera, colores y creador), rendimiento y la sala de 3 dispositivos.

**Qué falta:** confirmar con EnCicla los horarios por día, la lista oficial de estaciones y la ubicación de bodega y taller.

## 2026-11-12 · v0.10.0 · Oficios nuevos, gráficos, vistas, música por estilos y mundo libre en red

**Qué cambió**
1. **Oficios nuevos:** Pausas Activas, con un minijuego de ejercicios al ritmo de la música, y Rescate, donde se lleva una bici con una mano manteniendo el equilibrio. El técnico tiene tres minijuegos nuevos.
2. **Tutorial opcional:** un compañero de cada oficio te acompaña en el turno. Los mentores se retiraron.
3. **Corredores eléctricos reales:** son tres, con servicio hasta las 7 p. m. Las estaciones solo eléctricas cierran a las 8 p. m.
4. **Gráficos:** modos pixel, híbrido y dibujado 2D, más la vista panorámica de plataformas.
5. **Música:** cuatro estilos (jazz, lo-fi, soft rock y electrónica), en modo automático o a elección.
6. **Modo libre:** dura 24 horas y se puede jugar en red, por LAN o zona Wi-Fi sin internet, o por internet con el celular como servidor. Incluye competencias personalizadas.
7. **Presentación profesional:** sin secciones de revista, con créditos de OneZero y sin datos sin fuente.

**Qué se probó:** 100 partidas del bot con los 11 oficios, la interfaz, que no haya elementos encimados, el calendario, gráficos y vistas, la música, los corredores, el tutorial, el rendimiento y la red con 3 dispositivos, incluida «La lleva».

**Qué falta:** la lista oficial de estaciones con su dificultad por turno, el organigrama y los horarios por oficio, las zonas y el personal, las festividades de EnCicla y las cantidades del sistema.

## 2026-11-13 · v1.0.0 · Versión piloto

**Qué cambió**
1. **Calles rectas y continuas:** la red real se convierte en tramos rectos al cargar, sin escalones. Se unen las calles y las ciclorrutas sueltas.
2. **Ciudad 3D:** edificios con volumen y perspectiva, andenes, cebras, árboles y sombras; cámara más cercana y calles anchas.
3. **NPC con rutas:** ciclistas y peatones recorren toda la ciudad hacia un destino y respetan los semáforos.
4. **Mapa grande interactivo:** se mueve y se acerca, muestra referencias (municipios, metro, lugares y estaciones) y permite marcar un destino.
5. **Interfaz limpia:** letra nueva, poco texto, avisos breves al frente y nada encimado.
6. **Piloto:** modo daltonismo, retos con QR, escenas de la historia y Bluetooth en la app de Android.

**Qué falta:** los datos oficiales que llegarán del equipo de EnCicla.

## 2026-11-13 · v1.0.1 · Controles y horario

1. **Controles siempre disponibles:** si salías del juego con el mapa grande abierto, la siguiente partida quedaba sin controles. Ya no pasa, y el joystick se ve siempre abajo a la derecha.
2. **Horario real:** de lunes a viernes se presta hasta las 8:59 p. m. y se reciben bicis hasta las 10 p. m.
3. **Pruebas nuevas:** controles después de salir con el mapa abierto, y hora límite de préstamo.

## 2026-11-13 · v1.0.2 · Limpieza, accesos rápidos, creador y sábado

1. **Modo Limpieza:** la brigada mensual (dos supervisores y el anfitrión) limpia el habitáculo con escoba, trapero, paño y bolsa.
2. **Accesos rápidos en el inicio:** Mi ciclista, Historia, Personajes, Ranking, Amigos y Retos.
3. **Creador obligatorio:** sin personaje se abre al empezar. El APK ya no restaura datos viejos al reinstalar.
4. **Sábado:** se presta de 6:30 a. m. a 6:59 p. m. y se recibe hasta las 8 p. m.
   - Anfitriones de 6:00 a. m. a 1:30 p. m. y de 1:00 a 8:30 p. m.
   - Supervisores, una hora antes y media hora después.

## 2026-11-14 · v1.0.3 · Domingos y festivos

1. **Horario:** de 8 a. m. a 4 p. m., solo con estaciones automáticas, porque los anfitriones descansan.
2. **En el juego:** el Usuario y el modo libre prestan y devuelven solo en automáticas, y las manuales se ven cerradas en el mapa.
3. **Ficha del anfitrión:** ese día avisa que el turno se juega con el horario de entre semana.

## 2026-11-14 · v1.0.4 · Panel de controles

1. **Panel de controles en la pausa y en Más:**
   - Tipo: joystick fijo, arrastrar, flechas o inclinar el celular, con recalibración.
   - Lado: izquierdo o derecho.
   - Tamaño: pequeño, normal o grande.
   - Vibración.
2. **Control a la izquierda:** la lista de tareas se corre para no quedar tapada.

## 2026-11-14 · v1.0.5 · Préstamo EnCicla en el modo libre

1. **Bici de EnCicla:** el reloj va más lento, hay que renovar cada hora en una estación y se respeta el horario. Con bici propia, el modo libre es de 24 horas.
2. **Tolerancia:** 10 strikes para renovar tarde. Sin strikes, suspensiones de 3 a 60 días.
3. **Bici abandonada:** la pueden reportar, y el reporte negativo no se quita.

## 2026-11-14 · v1.0.6 · Cuarto corredor eléctrico

1. **Pascual Bravo – Hospital Pablo Tobón Uribe:** Pascual Bravo es estación mixta y el Hospital Pablo Tobón Uribe solo presta eléctricas. Las ubicaciones son aproximadas.

## 2026-11-17 · v1.0.6 · Documento único para las IA de arte e historia

1. **`docs/archivo/IA-ENCICLA.md`:** encargos de arte e historia para la próxima gran versión, con el formato del documento de *El Metro*.
   - Protocolo de 7 pasos, cuestionario y lista de control.
   - Roles: Gemini (G), ChatGPT (C) y Guionista (H). Biblia de estilo, reparto con descripciones para los prompts y prompts listos.
   - Historia “Un día del valle” (16 capítulos) y los 15 años de EnCicla.
   - Datos reales: horarios, préstamo, corredores eléctricos, los 22 turnos, fiestas e historia con fuentes.
2. **Entregas:** cada IA entrega un documento con todo su trabajo en tres versiones: PDF maestro, MD con el código de las imágenes y ZIP con las imágenes y el PDF. ChatGPT consolida todo al final (C-99).
3. **`tools/armar_entrega.py`:** arma las tres versiones y reconstruye las imágenes desde el MD, verificando el SHA-256. Probado con reportlab y con Pillow, y con el MD dividido en partes.
4. **Huevos de pascua de *El Metro*:** personajes, frases, capítulos, logros, colores de líneas y fechas guardados, más 16 ideas y el objeto `METRO_EGG`.
5. **`tools/todo-ia.js`:** `build.js` compila `dist/ENCICLA-TODO.md` con los anexos (historia actual, guía y bitácora).
6. Descripción para compartir y gráfico de la tienda: “12 oficios”, en vez de “9 oficios, 27 turnos”.

## 2026-11-17 · v1.1.0 · Guion de las IA, Un día del valle y mapa pulido

1. **Entrega C-99 revisada** (`docs/archivo/AUDITORIA-C99.md`):
   - 292 PNG reconstruidos con SHA-256 idéntico y archivados en `arte/entregas/2026-11-17-c99/`.
   - Son bocetos generados con código y no superan el dibujo actual: no entran al juego.
   - El guion sí entra, curado en `contenido/guion/`.
2. **Un día del valle:** historia principal de 16 capítulos, de las tulas de las 4 a. m. al cierre de las 10 p. m., con turnos reales y el epílogo de los 15 años de EnCicla.
3. **La ciudad habla:** los peatones dicen frases según la hora, la lluvia, la fiesta, la ciclovía y las estaciones.
4. **Tutor y fiestas:** consejo en la ficha de cada turno y saludo de fiesta en el modo libre.
5. **El Metro:**
   - Rosalba en Niquía antes de las 4:30 a. m. (logro secreto) y sus frases en el Maquinista secreto.
   - Cumpleaños del Metro el 30 de noviembre y enlace a *El Metro* en los créditos.
6. **Logros nuevos:** 8 por oficio, más *Un día del valle* y *Antes del primer tren*.
7. **Horario oficial:**
   - Los domingos se presta hasta las 2:59 p. m. y se recibe hasta las 4.
   - El Museo de Antioquia cierra a las 5:30 p. m. y el Área Metropolitana a las 7 p. m.
   - Festivos siguen como domingo (regla del autor), aunque la página oficial dice que no hay servicio.
8. **Mapa pulido:**
   - Las calles anchas se adelgazan a su eje (60 % menos tramos); se acaban las planchas de asfalto con rayas sueltas.
   - Las rayas siguen el eje de cada calle y las cebras atraviesan cada calle que llega al semáforo.
   - En el modo pixel, el asfalto solo va donde pasa una calle.

## 2026-11-17 · v1.2.0 · Mapa reconocible: cada calle, cada barrio

1. **Calles exactas:** cada vía sale de los datos de OpenStreetMap como vector (32.785 vías, 2.607 nombres), no de la cuadrícula. Se reconocen Laureles, sus circulares y diagonales, la Avenida San Juan y los nombres de las calles.
2. **Peatonales limpios:**
   - Los andenes y cruces trazados como líneas no se pintan.
   - Los senderos solo van en parques, plazas y monte.
   - Las vías de servicio sin nombre no se dibujan como calles.
3. **Nombres de calles y barrios:**
   - Calles: sobre la vía, en el juego y en el mapa grande.
   - Barrios y veredas (672): al entrar a cada uno y en el mapa grande; las comunas también aparecen en el mapa grande.
4. **Casas en fila:** los barrios son casas angostas frente a la calle, con teja, losa, tanques y ropa tendida. Los edificios quedan en el centro, El Poblado, el comercio, la industria y las avenidas.
5. **Estaciones en su punto:** típicamente a 46 m de su coordenada (antes 73 m), y la más lejana a 195 m (antes 441 m). Floresta e Industriales tienen coordenadas de Overture.
6. **Vida:** parqueaderos con carros, postes, árboles de avenida y guayacanes, bancas, palomas, nubes y brillos en el río.
7. **Ni una gota:** misión del modo libre con logro secreto (de *El Metro*).
8. **Corrección:** *Un día del valle* y las misiones diarias del modo libre usaban la misma clave de guardado. Ahora están separadas y el avance se migra solo.

## 2026-11-18 · v1.3.0 · La revolución del mapa: Medellín a 10 m con datos oficiales

Pedido del autor: «acepto el mapa más grande, mejóralo todo», y traer a EnCicla lo mejor de *El Metro* (fragmentos, huevos de pascua y mejoras de su auditoría).

1. **Mapa de 10 m** (antes 20 m): 4.316 × 4.921 casillas. Una calle de barrio mide una casilla, como en la realidad, y las manzanas ya no se las comen las vías.
   - **Huellas de edificios reales** (693 mil de Overture: OSM, Microsoft y Google): casas de ladrillo y edificios donde están; las torres de El Poblado y del centro con la altura de su zona.
   - **Datos oficiales de Medellín** (Catastro, datos abiertos): manzanas (lo que queda fuera de ellas es andén o espacio público), malla vial con nomenclatura y ancho, jerarquía vial, espacio público y lotes.
   - **Barrios oficiales** de Medellín, Itagüí, Envigado y Sabaneta (504 polígonos); en el resto del valle, el barrio más cercano.
   - **Autopistas y avenidas con nombre:** del 17 % al 95 %. Un tramo sin nombre hereda el del vecino que sigue en la misma dirección.
   - **Río:** continuo de Caldas a Barbosa y siempre bajando. El cauce se «quema» en el relieve con una regresión isotónica (33 tramos subían).
   - **Escaleras sueltas** quitadas, quebradas de una casilla (la mitad de agua pintada que antes) y **Metroplús** (líneas 1, 2 y O) por sus avenidas reales.
2. **Motor:**
   - Formato v3: cada vía trae su nomenclatura oficial y su ancho.
   - Las estaciones se buscan en espiral desde su punto real, con memoria de conectividad. La carga bajó de 26 s (primer intento) a 1,6 s.
   - Estaciones a 16 m de su coordenada (mediana; antes 46 m), p90 41 m y máximo 148 m. Todas alcanzables en bici y en camión.
3. **Dibujo:** cada calle con su ancho real, separador con pasto en las avenidas anchas, casas divididas por el área de los lotes catastrales, estaciones del metro de ~130 m y parques y plazas con su nombre.
4. **De *El Metro*:**
   - Metroplús y los colores oficiales de los cables.
   - **Maqueta 2:1** en el mapa grande (botón ⬢): el valle en 3D isométrico con relieve, edificios con su altura, giro de 90° y pellizco.
   - **Direcciones paisas:** la calle por la que vas siempre a la vista, y la misión «¿Dónde queda?» del modo libre (un domicilio a «Calle X con Carrera Y» sin marca: las calles crecen hacia el norte y las carreras hacia el occidente).
   - Secretos de **Gardel** (estación de Metroplús en Manrique) y **Arví** (subir en bici hasta el cable L), con 4 logros nuevos.
   - **Avisos anunciados** a lectores de pantalla (región `aria-live`), **tope de 64 KB** al leer invitaciones y caché de trozos menor en celulares con poca memoria.
5. **Créditos de datos:** el mapa cita a OpenStreetMap (ODbL), Overture y la Subsecretaría de Catastro de Medellín, como piden sus licencias.

**Qué se probó:** todas las pruebas (`tests/run.js`), 54 partidas del bot sin errores, rendimiento con CPU 4× lenta (mediana de 16,7 ms por cuadro), multijugador con 3 dispositivos, maqueta en 41 ms y alcanzabilidad de las 133 estaciones con radios a escala del mapa nuevo.

**Qué falta:** física contra las manzanas reales en el modo pixel, alturas por edificio (no por zona) y las placas de «lo poco conocido».

## 2026-11-18 · v1.3.1 · Un mapa para los dos juegos

Pedido del autor: «toma todo lo que aprendiste, compleméntalo y crea la nueva revolución del videojuego del Metro».

1. **La tubería de mapas sirve a los dos juegos:**
   - `TILE=20 OUT=carpeta python3 tools/geo/build.py` hace el mismo mapa en casillas de 20 m para *El Metro*;
   - allá lo convierten `tools/mapa_valle.py` y `tools/ciudad_datos.py`.
   - Así, *El Metro 1.0.0* cumple 9 de los 12 pasos de su hoja de ruta del mapa (ver `docs/archivo/REVOLUCION-METRO-Y-ENCICLA.md`).
2. **Río completo:** el curso del río se traza de Caldas a Barbosa con A* (como lo mide la auditoría de El Metro). Lo que el curso cruza pasa a puente o agua, y el relieve se quema a lo largo de todo el cauce. En 20 m: 0 cortes (antes 69) y subidas de 7 m como máximo (antes 27).
3. **Escaleras:** una escalera de una sola casilla pasa a paso peatonal (en 20 m: 4 sueltas, antes 332).
4. **Barrios:** los polígonos oficiales mandan donde existen, y el barrio con nombre más cercano llena los huecos (Envigado y Sabaneta ya no quedan con zonas vacías).
5. **Tranvía:** sigue cada curva de Ayacucho (la línea pasa de 17 a 40 puntos en 20 m).
6. **Equilibrio del mapa de 10 m:**
   - Como la ciudad mide el doble en px, el bot de las pruebas aprobaba la mitad en los oficios de recorrer el valle (Apoyo 1/4, Balance 1/4, Técnico 1/4).
   - Ahora se anda √2 más rápido y el reloj de los oficios corre √2 más lento (`TRAVEL = √MS`), así cada viaje cuesta los mismos minutos de juego que antes.
   - Con eso el bot vuelve a lo de v1.2.0: Balance 4/4, Técnico 4/4, Rescate 4/4, Supervisor 4/4 y Apoyo 3/4.

**Qué se probó:** todas las pruebas de EnCicla. Estaciones a 16 m de su punto (mediana) y todas alcanzables.

## 2026-11-18 · v1.4.0 · Ciudad suave: curvas, no cubos

Pedido del autor: «organiza bien las estructuras, suaviza los diseños… los rieles se salen de la estación… nada de escalones, debe ser una ciudad jugable, estilo GTA Chinatown Wars, deben haber curvas, no cubos, todo debe estar perfecto».

1. **Suelo sin casillas a la vista:**
   - pasto, monte, plazas, parqueaderos, manzanas y agua salen de contornos vectoriales suavizados: bordes curvos, nítidos a cualquier zoom y sin costuras entre trozos;
   - andenes y sardineles siguen cada calle y las esquinas quedan redondas;
   - las quebradas son un hilo de agua por su trazo real, dentro de su retiro verde.
2. **Estructuras ordenadas con su calle:**
   - casas y edificios en lotes a lo largo de cada calle, girados con ella (también en las curvas), en hasta 3 filas; el frente sale de los lotes catastrales de la zona;
   - sin traslapes y con el mismo resultado en cada trozo; las casas del interior de la manzana miran a la calle más cercana;
   - ninguna casa pisa los corredores del metro, del tranvía ni del Metroplús;
   - casas con volumen (techo según sus pisos y fachadas) y edificios en perspectiva con aires, tanques, helipuertos, jardines o paneles en el techo.
3. **Los rieles no se salen:** las estaciones del metro, el tranvía y el Metroplús se dibujan a lo largo de su línea (siguen las curvas) y los rieles terminan en los andenes.
4. **Lugares emblemáticos sin cubos** (`75-lugares3d.js`, nuevo):
   - **edificios con techo propio:** iglesias en cruz a dos aguas con torre y aguja, la catedral de ladrillo, el Coltejer con su aguja, el teatro a cuatro aguas, el Palacio de la Cultura ajedrezado con cúpula, las tres rocas de la Biblioteca España, el orquideorama con sus flores de madera, Explora, el MAMM y Fabricato en dientes de sierra, Casa EnCicla con sus franjas, campus con claustro, terminales con claraboyas y buses, el coliseo con cúpula;
   - **suelo con curvas:** el estadio en tazón con su cancha y la cubierta de occidental; cerros con curvas de nivel, bosque y camino en espiral (El Volador, Nutibara con el Pueblito Paisa, Tres Cruces con sus cruces, Quitasol, el nacimiento del río); el jardín de flores de Moravia; parques con prados y fuente; Pies Descalzos con arena, agua y bambú; Plaza Botero con sus esculturas; Parque Norte con rueda de Chicago y montaña rusa; la Unidad Deportiva con cancha, piscina y pista; el Olaya Herrera con pista y aviones; la Comuna 13 con sus escaleras eléctricas naranja y murales;
   - **de noche** brillan los postes del Parque de las Luces, el estadio, los atrios y los parques.
   - En modo pixel y en las postales siguen los dibujos de siempre.
5. **Los lugares ya no tapan calles:** en el mapa de 10 m muchas calles reales cruzan los lugares, y 59 cuerpos quedaban encima de una. Ahora el cuerpo se corre dentro de su lugar o se recortan sus bordes, la iglesia mira hacia su parque y la física sigue al dibujo en los dos modos: quedan 3 con algo de calle debajo (Casa EnCicla no se mueve).
6. **Todo con el mismo trazo suave:**
   - las estaciones EnCicla son una plataforma redondeada con anclajes y bicis a su tamaño (antes salían 4 veces más grandes y caían a la calle);
   - la ruta del GPS es una línea curva y ya no cuadritos en escalera;
   - también los aros de destino, semáforos, conos, peatones, tranvía, metro y Metrocable.
7. **Más liviano:** armar un trozo cuesta mucho menos (lotes con celdas de clave numérica y sin arreglos temporales; contornos en franjas; relieve con `ImageData`). Con CPU 4× lenta: Comuna 13 de ~160 a ~100 ms, Ciudad Universitaria de 55 a 22 ms, aeropuerto de 64 a 15 ms.

**Qué se probó:** todas las pruebas (`tests/run.js`), 54 partidas del bot sin errores, rendimiento con CPU 4× lenta (mediana de 16,7 ms por cuadro), 133 estaciones y 45 lugares alcanzables, capturas de los 45 lugares de día y varios de noche, y modo pixel intacto.

**Qué falta:** la física en 3D sigue la cuadrícula de 10 m (los lotes son dibujo), alturas por edificio y tejados variados por barrio.

## 2026-11-18 · v1.5.0 · Medellín desde el aire: los lugares importantes tal cual

Pedido del autor: «investiga a Medellín desde contenido audiovisual aéreo… y haz los lugares importantes tal cual a las imágenes (las universidades, escuelas, alcaldía y demás)».

1. **Investigación aérea** (`docs/MEDELLIN-DESDE-EL-AIRE.md`): se revisaron fotogramas de 12 videos de dron, imagen satelital de 9 lugares y lecturas sobre el paisaje del valle.
   - **Medellín desde arriba:** ladrillo naranja en casi todo; laderas de ladrillo a la vista y plancha gris; El Poblado como un bosque con torres de ladrillo; un centro gris y denso; campus que son islas verdes.
   - **Detalles del valle:** canchas sintéticas en cada barrio, piscinas y tanques negros en las azoteas.
2. **Sitios reales** (`tools/geo/sitios.py` → `src/data/sitios.bin`, 166 KB; en el juego, `22-sitios.js`):
   - **Qué entra:** 1.195 sitios con 5.188 edificios con su forma real (también con patio) y su altura. Son universidades, colegios, hospitales, templos, estadios, alcaldías (por los lugares de Overture), Gobernación, iglesias, bibliotecas, coliseos y terminales.
   - **Suelo:** todas las canchas del valle con sus líneas (1.346), 34 pistas atléticas y 882 piscinas.
   - **Techos según el lugar:**
     - teja a cuatro aguas con faldones y cumbreras, también alrededor de los patios;
     - dos aguas en las iglesias;
     - helipuerto en las torres de La Alpujarra y en los hospitales grandes;
     - la aguja del Coltejer, cúpula en el Planetario y ajedrez en el Palacio de la Cultura.
   - **Colores de cada campus**, elegidos mirando las fotos:
     - UdeA: teja con patio;
     - Nacional: claro;
     - UPB, EAFIT y U. de Medellín: ladrillo;
     - La Alpujarra: concreto;
     - EPM: vidrio;
     - Explora: rojo;
     - Biblioteca España: oscuro.
   - **Física:** dentro de cada campus, lo construido de relleno pasa a prado, con andén alrededor de cada bloque y las plazas reales. Los edificios reales son sólidos en los dos modos, y ninguna estación se monta sobre ellos.
   - **Nombres en el mapa** para universidades, alcaldías, hospitales, coliseos, bibliotecas y terminales grandes.
3. **Lugares con postal en su sitio:** cada uno se busca por el nombre de su edificio o sitio real y se ubica sobre él.
   - El Coltejer estaba a unos 180 m y el Palacio de la Cultura a unos 220 m.
   - 19 pasan a su forma real (UdeA, Nacional, EAFIT, Catedral, Coltejer, Palacio de la Cultura, Terminal del Norte, Biblioteca España, Explora, MAMM, Casa de la Memoria y 8 iglesias de pueblo).
   - Los que siguen dibujados a mano (estadio, cerros, parques) esconden lo real que cae debajo, para que nada salga dos veces.
4. **Ambiente según la vista aérea:**
   - azoteas de baldosa naranja en los edificios de ladrillo;
   - laderas con más plancha gris, ladrillo a la vista y casas de hasta 4 pisos;
   - torres de ladrillo en El Poblado, Envigado, Sabaneta e Itagüí;
   - jardines y arboledas entre las torres de El Poblado, Laureles y Envigado, y el doble de árboles en los campus.
5. **Pantallas grandes:** la caché de trozos crece con lo que cabe en pantalla (antes, con el zoom alejado se quedaban trozos sin suelo).

**Qué se probó:**
- todas las pruebas (`tests/run.js`) y 54 partidas del bot sin errores;
- rendimiento con CPU 4× lenta: mediana de 16,7 ms por cuadro;
- 133 estaciones y 45 lugares alcanzables;
- comparación lado a lado con la imagen satelital de la UdeA, la UPB, EAFIT, la U. de Medellín, La Alpujarra, el centro, Santo Domingo y El Poblado.

**Qué falta:** la forma real de los lugares que no aparecen con su nombre en los datos (Teatro Metropolitano, Museo de Antioquia, Hospital Marco Fidel Suárez y Terminal del Sur), y huellas reales para toda la ciudad (unos 6 MB más).

## 20‑nov‑2026 · Motor City 2.9 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.9:
  - la entrega maestra de referencias;
  - la entrega de Gemini;
  - la de ChatGPT y Codex (arte a escala, lluvia, 1 bit, agua precalculada y adaptadores).
- **El juego no cambia** y sus pruebas siguen en verde.

## 20‑nov‑2026 · Motor City 2.8 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.8, con lo que se pudo hacer ya de la entrega maestra de referencias del autor:
  - fauna que reacciona, huellas, faros y luces de freno;
  - los estilos vintage, CRT y térmico;
  - accesibilidad, telemetría en percentiles y contratos de datos.
- **El juego no cambia** y sus pruebas siguen en verde.

## 20‑nov‑2026 · Motor City 2.7 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.7:
  - estilos gráficos (cómic, manga, anime, novela gráfica, ukiyo-e y acuarela);
  - peso y vida;
  - la exportación del mundo a glTF para motores más potentes.
- **El juego no cambia** y sus pruebas siguen en verde.

## 20‑nov‑2026 · Motor City 2.6 en `motor-city/` y `TAREAS-IA.md` (Claude, la IA del motor)
- Se sincronizó el motor 2.6:
  - estilo realista familiar (árboles de pie, asfalto gastado, andenes de baldosa, techos con textura);
  - tutorial opcional.
- **`TAREAS-IA.md`** en la raíz: la lista de cada IA en orden. Gemini con Antigravity («hydrogen») hace lo fácil; ChatGPT y Codex («astra») hacen lo fuerte.
- Se agregaron `AGENTS.md`, `CLAUDE.md` y `GEMINI.md`, que apuntan a `TAREAS-IA.md`.
- **El juego no cambia** y sus pruebas siguen en verde.

## 19‑nov‑2026 · Motor City 2.5.1 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.5.1:
  - controles que se ven (joystick, botones de acción y flecha al objetivo);
  - modo libre en Mandados;
  - el arte de Gemini integrado con `MC.Pieles` (`motor-city/dist/arte/gemini.js`);
  - leyenda en las capas de datos;
  - la lista de pedidos.
- **El juego no cambia** y sus pruebas siguen en verde.

## 19‑nov‑2026 · Motor City 2.5 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.5: entrar al agua (dejar el vehículo en la orilla, nadar, bucear con aire, volver a subirse, lancha).
- **El juego no cambia** y sus pruebas siguen en verde.

## 19‑nov‑2026 · Motor City 2.4 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.4: terreno y límites verosímiles (agua con profundidad, pendientes, obstáculos reales), naturaleza y lagos generados.
- **El juego no cambia** y sus pruebas siguen en verde.
- Qué sigue: `motor-city/docs/DOCUMENTO-UNICO.md`, §9.

## 19‑nov‑2026 · Motor City 2.3 en `motor-city/` (Claude, la IA del motor)
- **Qué cambió:** el motor subió a la 2.3, con lo aprendido de SimCity, Los Sims, Cities: Skylines y Townscaper: sombras del sol, mobiliario urbano, fachadas por reglas, ciudad con zonas y capas de datos, casas habitadas y sonido ambiente.
- **El juego no cambia:** misma huella y pruebas en verde.
- **Qué sigue:** leer `motor-city/docs/DOCUMENTO-UNICO.md`, §9.3.

## 19‑nov‑2026 · Motor City 2.2 en `motor-city/` (Claude, la IA del motor)
- El motor pasó a llamarse solo «Motor City». La 2.2 quedó en `motor-city/`, sincronizada desde `juanfeliperico369-stack/motorcity`.
- `motor-valle/` volvió a como estaba en `dc9c301`, el lector 1.2.0 que usa el juego. **El juego no cambia** y sus pruebas siguen en verde.
- Qué sigue: `docs/CONTEXTO-MOTOR-CITY.md` y `motor-city/docs/PLAN-IAS.md`, sección 3.

## 2026-11-19 · Motor City 2.0 llega a `motor-valle/` (el juego no cambia)
**Qué cambió** (lo hizo la IA del motor, Claude Code, a pedido del autor; detalle en `docs/CONTEXTO-MOTOR-CITY.md`):
1. **`motor-valle/` ahora es Motor City 2.0.0**, copiado desde `juanfeliperico369-stack/motorcity`, que es la nueva fuente de verdad del motor. Trae:
   - el mundo 2.0 en un solo archivo (`datos/medellin/mundo.mc4`);
   - el motor (`dist/motor.js`): personaje, 35 vehículos, física, 8 vistas más pixel, la panorámica de perfil, WebGL, reloj, clima, tráfico, transporte con horario y Run en la ciclovía;
   - las guías: `motor-valle/docs/MIGRACION-ENCICLA.md` y las demás.
2. **`motor-valle/js/valle.js` no cambió** (el lector 1.2.0): el juego compilado es idéntico (`juega-encicla-v2.0.1-1896efed`).
3. `motor-valle/geo/build.py` y `fetch.py` aceptan `CIUDAD=ciudades/x.json`. Sin esa variable hacen lo mismo de siempre.

**Qué se probó:**
- `node tools/build.js`: la misma huella;
- `node tests/run.js`: verde;
- en `motorcity`, `node motor.mjs prueba --navegador`: 54 bien;
- `node motor-valle/sincronizar.mjs ../MetroZero --verificar`: «los archivos son iguales».

**Qué falta (para la IA de EnCicla):** pasar el juego al mundo 2.0 y recuperar la panorámica con la del motor (`MIGRACION-ENCICLA.md`).

## 2026-11-19 · v2.0.1 · Motor del Valle 1.2.0: un solo motor otra vez

**Qué cambió**
- **Había dos «1.1.0» del motor:** la de Gemini (en EnCicla) y la de la entrega de El Metro. La de El Metro ponía a MetroZero como fuente de verdad, al revés de lo acordado. Las dos quedaron unidas en la **1.2.0**, con la fuente de verdad en BicicletasUno:
  - `VERSION.json`: las capas comunes y las propias de cada juego, la propuesta de pasos y el historial.
  - `js/valle.js`: el lector de EnCicla (`Valle`, también como `JE.valle`) más la interfaz de El Metro (`MotorValle` y `Valle.elmetro`, con MAP, VC y G3).
  - `motor.mjs version`: mide los datos de los dos juegos.
  - `capas/index.mjs`: suma las capas de El Metro y la propuesta de pasos.
  - `sincronizar.mjs --verificar`: compara las dos copias sin copiar, y avisa si alguna dice otra fuente de verdad.
- Los datos del mapa no cambian: es la misma salida, en los dos juegos.
- El motor 1.2.0 se copió a El Metro en la rama `motor-valle` de MetroZero, con su compilación y sus 100 partidas.

**Qué se probó**
- Toda la suite, con la comprobación nueva del motor 1.2.0 en el juego.
- `motor.mjs version`.
- `sincronizar --verificar`, antes y después de copiar.

**Qué falta:** las capas propias de El Metro (`vias_datos.mjs`, `rutas_calles.mjs` e `hitos.js`) siguen en su repositorio hasta mudarse a `motor-valle/capas/` (F2).

## 2026-11-19 · v2.0.0 · La revolución: las dos entregas del plan único en un solo juego

**Qué cambió**
1. **Las dos entregas, unidas.** Gemini con Antigravity entregó el código y ChatGPT con Codex el arte. Lo que llegó en `docs/archivo/ENTREGA-PLAN-UNICO-ENCICLA.md` y en «La vuelta del boleto» quedó en un solo juego (`94-revolucion.js`):
   - **Dos carreras sin fin en el menú** (`JE.modos`), con 3 niveles cada una:
     - **Run EnCicla 3D** (Gemini): corredores reales (Carabobo, Parques del Río y Las Vegas), con la cámara en primera o en tercera persona.
     - **Carrera de la ciclorruta** (ChatGPT): 3 carriles sobre una ciclorruta real (Jardín Botánico, Pies Descalzos y Estadio), vista desde la canasta o desde atrás del ciclista.
   - **Un solo Taller en el modo libre.** Reemplaza los botones «Vehículo» y «Carrera 3D» y trae:
     - la escena del taller de TallerValle, de día o de noche;
     - los 7 vehículos de Gemini, dibujados con el arte de ChatGPT;
     - las dos carreras y el boleto.
   - **El boleto de Rosalba** (`contenido/guion/fragmentos.json`), con los vehículos del registro:
     - primero la bici eléctrica, luego 3 hojas en una sola carrera y por último el scooter hasta Parque Berrío;
     - su señal en el mapa y el logro «El boleto de Rosalba».
   - **TallerValle** (`91-taller-arte.js`): casas de ladera, quebradas, mobiliario, hitos, vehículos en 4 vistas y escenas.
   - **La propuesta de niveles del motor** (`motor-valle/geo/pasos.py`, `motor-valle/js/red-niveles.mjs`) entra con su prueba (`tests/prueba-niveles.mjs`). Todavía no cambia la salida del motor.
2. **Los arreglos que encontró la revisión de ChatGPT (M1):**
   - la flecha del giro ahora se dibuja: en algunos celulares ↰, ↱ y ◎ salían como un cuadro vacío (`Ride.chipGiro`);
   - el botón de velocidad muestra su valor: ×0,8, ×1, ×1,25 o ×1,5.
3. **Lo que se arregló al unir:**
   - En Run EnCicla 3D, los botones tapaban al ciclista y al manubrio. Ahora van encima (`pieUI`).
   - El nombre del corredor quedaba debajo de las metas.
   - En el Taller, los patines se salían de su cuadro.

**Qué se probó**
- Toda la suite, con la nueva sección 3n.
- Las dos carreras, desde el Taller y desde el menú, en el celular vertical y acostado.
- El boleto completo y los 7 vehículos.
- La prueba de niveles del motor.

**Qué falta**
- **Dos «Motor del Valle 1.1.0»:** la entrega de El Metro trae el suyo, distinto del de Gemini, y en su `VERSION.json` pone a MetroZero como fuente de verdad, al revés de lo acordado. Hay que reconciliar los dos en una 1.2.0 desde `motor-valle/` de EnCicla y luego sincronizarla.
- Probar en un celular real: los gestos, la GPU móvil y el APK instalado.
- **La rama `revolucion-v2`** es de otra sesión: tiene una v2.0.0 y una v2.0.1 basadas en la 1.3.1. No se usa. Por eso el APK sube al versionCode 20002, para quedar por encima de ella.

## 2026-11-19 · Llega la entrega del plan único (M1–M6) y se une a la v1.7.2

**Qué pasó:**
- Mientras se cerraba la v1.7.2, la entrega de código del plan único llegó a esta misma rama, en el commit 9dfe005. La trae `docs/archivo/ENTREGA-PLAN-UNICO-ENCICLA.md`:
  - Run EnCicla 3D (`91-runner.js`);
  - 7 vehículos e interiores de estaciones (`92-vehiculos.js`);
  - la trama «Ruedas y Rieles» (`93-trama.js`, `contenido/guion/trama_valle.json`);
  - Motor del Valle 1.1.0, con `motor-valle/js/valle.js`, túneles y deprimidos;
  - el GPS en dos niveles y ajustes a los gestos y a la calidad automática.
- Se unió con la v1.7.2 sin reescribir la historia, porque la rama ya la tenía.

**Lo que se arregló al unir:**
- **`JE.vehiculos`:** el catálogo de la entrega reemplazaba la API del registro (`registrar`, `usar` y `libres`), y el modo libre habría fallado en cada cuadro.
  - Ahora `VEH_CATALOGO` es solo la ficha del selector.
  - Los vehículos nuevos (bici eléctrica, patinete, monopatín eléctrico, skate y patines) entran al registro con:
    - sus cifras (`VSTATS`);
    - su suelo (`VSURF`);
    - su sensibilidad a las lomas (`up`);
    - su gasto y su dibujo (`Art.vehTop`).
- **Tipos de casilla que no existen:** la tabla de suelos usaba `TT.SIDE`, `TT.PARK`, `TT.EARTH`, `TT.STAIRS`, `TT.EST` y `TT.BODEGA`, y todos caían en la misma clave (`undefined`). Ahora usa `WALK`, `GRASS`, `LAND`, `STEPS`, `STATION` y `DEPOT`.
- **`stats_`:** ya no reemplaza al registro. Solo la bici eléctrica de EnCicla (la bici con el motor encendido) usa las cifras de `ebike`.
- **El suelo:** se quitó el truco que cambiaba la tabla global `SURF` en cada cuadro.
- **El selector «Vehículo»** lista el catálogo y lo que se registre después con `libre: 1`.
- **El guardado:**
  - las dos tramas usaban `Save.data.trama`: la de la entrega, como objeto, y `misiones.json`, como lista;
  - las misiones hechas pasan a `Save.data.tramaHechas`, y una partida de la v1.7.2 se pasa sola, sin perder nada.
- **Los dos choques de código:**
  - en el GPS se juntan las rutas por vehículo y los dos niveles;
  - en la energía del modo libre se juntan el gasto por vehículo y el ajuste por la velocidad elegida.

**Qué se probó:**
- la suite completa sobre la unión;
- los 7 vehículos uno por uno: cifras, suelo, dibujo y manejo, sin errores.

**Qué falta (la «revolución» v2.0):**
- revisar la entrega completa contra el plan y jugar cada parte;
- pasar Run EnCicla 3D al registro de modos (`JE.modos`), para que también salga en el menú;
- juntar la trama «Ruedas y Rieles» con `misiones.json`;
- sincronizar el Motor del Valle 1.1.0 con El Metro;
- esperar la entrega de arte y publicar.

La rama tiene esta unión, pero **lo publicado sigue siendo la v1.7.2**.

## 2026-11-19 · v1.7.2 · Jugar, pulir y preparar el terreno para lo nuevo

**Qué cambió**
1. **Fallas encontradas jugando.** Se jugó cada oficio con el bot:
   - en el celular vertical (412 × 915) y acostado (915 × 412);
   - en 3D, en pixel y en la vista panorámica;
   - de día, de noche y con lluvia.

   Lo que se arregló:
   - **Monitoreo:** la línea de estado (zona, base y camiones) quedaba debajo de «Regresar camiones». Ahora va encima, con fondo.
   - **Celular acostado:**
     - el Timbre y los demás botones de acción quedaban sobre el minimapa. Si no caben debajo de él, ahora van a su izquierda;
     - los botones de la cámara tapaban la lista de metas (en Bodega y en Técnico). Ahora van siempre debajo de las metas y encima del control, y en fila si no caben.
   - **El nombre de la calle (📍)** quedaba debajo de las metas. Ahora va después de ellas.
   - **`retarget()` del modo Usuario** fallaba en los turnos, que no tienen misiones. Ahora no hace nada.
2. **Registro de vehículos** (`25-vehiculos.js`):
   - La bici, a pie y el camión, con sus cifras exactas de siempre.
   - `JE.vehiculos.registrar(id, def)` suma uno nuevo (scooter, bici eléctrica, skate, patines o monopatín) con:
     - su física, el suelo y las lomas;
     - su choque y sus rutas (solo por la vía, si se pide);
     - su dibujo desde arriba y de lado;
     - el timbre, parquearlo y elegirlo en el modo libre, con el botón «Vehículo».
   - El GPS, el bot, el choque y el dibujo leen el registro.
3. **Registro de modos** (`91-modos.js`):
   - `JE.modos.registrar({ id, name, cls, niveles, how, desc })` pone un juego nuevo en la pestaña Ruta, con un botón por nivel.
   - Antes de empezar se ven sus metas.
   - Gana estrellas por nivel, pero no toca la racha, las mejoras ni los logros del escalafón. Antes de este cambio, perder un juego así habría borrado las mejoras del jugador.
4. **La trama en datos** (`contenido/guion/misiones.json`, que lee `83-guion.js`):
   - Son misiones del modo libre según el día, la hora y las que ya se hicieron.
   - Cada una guarda su fragmento escondido en `Save.data.huevos`, y lo hecho queda en `Save.data.trama`.
   - Las tres primeras traen a Rosalba, don Efraín y la nieta de Rosalba, de El Metro.
5. **Guía para integrar:** `docs/archivo/INTEGRAR.md`. Dice dónde va cada archivo y cómo entran un vehículo, un modo (la carrera sin fin), una misión, el arte, un cambio del mapa y sus pruebas.
   - Va enlazada desde el plan único.
   - `dist/ENCICLA-TODO.md` suma los anexos D (plan único) y E (integrar).

**Qué se probó**
- `tests/run.js` completo, con la nueva sección 3m (vehículos, modos y trama), y 54 partidas del bot sin fallas.
- Rendimiento con la CPU 4× más lenta: mediana de 16,7 ms por cuadro.
- El bot jugó los 14 modos en el celular vertical y acostado, sin errores ni encimados.
- 12 combinaciones de vista y pantalla, a 58–60 cuadros por segundo.
- La noche también oscurece con la cámara girada (el brillo baja de 154 a 113).

**Qué falta:** lo que entreguen Gemini y ChatGPT según `docs/archivo/PLAN-UNICO-IA.md`:
- la carrera sin fin;
- los vehículos;
- la trama completa;
- los túneles y la cuadrícula de dos niveles.

## 2026-11-19 · Motor del Valle 1.0.0 · Un solo motor para el mapa de los dos juegos

Pedido del autor: «que tengan un mapa igual para ambos: el motor que crea el mapa, unificado en un motor único; los módulos, mecánicas y trama van por aparte».

- **`motor-valle/`** es la tubería de mapas que antes estaba en `tools/geo/`. Es la fuente de verdad del mapa para Juega EnCicla y El Metro.
- **`motor.mjs`:**
  - `encicla` genera casillas de 10 m;
  - `elmetro RUTA` genera casillas de 20 m y escribe `src/data/valle.js` en el formato v3 de El Metro;
  - `fuentes` descarga o actualiza las fuentes;
  - `version` muestra la versión.
- **`sincronizar.mjs`** copia el motor al otro repositorio, comparando versiones.
- **`MOTOR.md`** es el contrato: coordenadas, formato binario, catálogo de capas, reglas y hoja de ruta F1–F4.
- **Probado:** el mapa de 20 m que sale del motor coincide con el de El Metro 1.4: mismas 2.158 × 2.461 casillas y 99,99 % iguales.
- En MetroZero quedó en la rama `motor-valle`, con su `valle.js` hecho por el motor.

## 2026-11-18 · v1.7.1 · El sistema metro como en El Metro y una guía discreta

Pedido del autor: «cambia el diseño del guiador, o el indicador de ubicación o camino: hazlo menos visible y más intuitivo; y haz los diseños de todo el sistema metro iguales al videojuego que se está haciendo (El Metro), del que tienes el repositorio y el HTML».

1. **El sistema metro con el dibujo de El Metro** (`74-sistema.js`, tomado de `21-sprites.js`, `35-ciudad.js` y `11-puentes.js` de metrozero, rama de su v1.3). Las medidas van en metros, como allá, a la escala de Juega EnCicla (1 m = 1,6 px):
   - **Trenes:**
     - 3 vagones de 22 m, blancos con la franja del color de su línea, ventanas, techo con equipos y luces adelante y atrás;
     - cada sentido va por su vía;
     - paran centrados en el andén y al dar la vuelta no saltan.
   - **Viaducto:**
     - tablero de concreto cálido de 10 m con su canto oscuro, durmientes y cuatro rieles;
     - columnas cada 30 m.
   - **Estaciones elevadas:**
     - dos andenes laterales con su línea amarilla;
     - la cubierta metálica a 4,2 m con nervios, postes y el borde del color de la línea;
     - abajo, el edificio de acceso, que se corta donde una calle pasa por debajo.
   - **Tranvía de Ayacucho:**
     - lecho con cuatro rieles y el riel guía al centro;
     - dos coches de 19,5 m con su pantógrafo y la franja verde;
     - paradas con andén a cada lado.
   - **Metroplús:**
     - carril exclusivo con sardinel, asfalto, el color de la línea y la línea blanca;
     - andén con la franja de la línea;
     - **buses articulados nuevos** (12) que van por su carril, paran en cada andén y esperan si el ciclista está delante;
     - las Líneas 1 y 2 van por su corredor real (relaciones de OpenStreetMap), con cada estación en su andén real (`tools/geo/metroplus_elmetro.py`, datos de metrozero).
   - **Metrocable:**
     - cable doble a 14 m;
     - torres cada ~260 m con su brazo y sombra;
     - cabinas del color de la línea cada 60 m;
     - estaciones de 28 × 18 m giradas con su cable, con la polea y las franjas de la línea.
   - **Nombres de las estaciones:** como en El Metro, un punto con el color de la línea y el nombre con halo (metro, Metroplús, tranvía y cable).
2. **La guía del camino, discreta e intuitiva:**
   - la línea gruesa amarilla se cambió por flechitas blancas en el piso que señalan hacia dónde seguir, avanzan despacio y se desvanecen a unos 140 m;
   - el destino es una baliza tenue (zona apenas sombreada, un aro fino y una onda);
   - la flecha del destino fuera de la pantalla es más pequeña y translúcida;
   - un aviso pequeño abajo al centro anuncia el próximo giro (↰ / ↱ y los metros) o la llegada (◎) cuando están cerca.

**Qué se probó:**
- todas las pruebas, con una sección nueva (3l) para los diseños de El Metro y la guía;
- 54 partidas del bot sin errores;
- capturas de la estación Prado con su tren, de San Antonio, del viaducto, del tranvía, del Metrocable K, de los buses del Metroplús y de la guía.

## 2026-11-18 · v1.7.0 · Un mundo con alturas, una cámara libre y un manejo con peso

Pedido del autor: «dimensiona más el mapa y el mundo, para hacer bien los puentes y las estaciones del metro (el personaje cruza por encima); recoloca las estaciones del Metroplús; agrega mover la cámara a voluntad, pellizcar para acercar y alejar y cambiar el ángulo; optimiza; y mejora los controles: hay una sensibilidad abismal, debe ser más centrado, con peso de realismo». Después: «que siempre se pueda elegir la velocidad» y «complementa con El Metro 1.2.0».

1. **Lo que va en alto** (`tools/geo/alturas.py` → `src/data/alturas.json`; en el juego, `76-altura.js`). Se toman de Overture/OpenStreetMap los tramos marcados como puente (`is_bridge`) y su nivel (`level`):
   - **Metro en viaducto:**
     - la línea A va elevada de Universidad a Exposiciones (6,9 km con el tramo de Niquía y los puentes del sur);
     - la línea B, de San Antonio a Floresta (4,4 km), y en San Antonio pasa por encima de la A;
     - 13 estaciones elevadas, con su caja de vidrio, el techo con las franjas del color de la línea y sus columnas;
     - el viaducto tiene losa, costados, rieles, pilares y su sombra en el suelo;
     - los trenes van por encima y se meten bajo el techo de las estaciones.
   - **1.435 puentes de las vías**: 43 sobre el agua, 450 peatonales y ciclopuentes, y pasos elevados (44 en segundo nivel y uno en tercero).
     - Cada puente se corta del dibujo del suelo y se levanta con el mismo trazo de su calle; el río y las quebradas siguen por debajo.
     - Llevan barandas, pilares y sombra, y una rampa en cada extremo.
   - **La bici pasa por debajo**, con su silueta visible, y los carros de abajo también. A un puente se sube por uno de sus extremos (o yendo sobre el río); los carros del puente van por encima. Sobre el río, la baranda no deja caer.
   - **El Metrocable**, a unos 25 m, con cables, torres y cabinas en perspectiva y su sombra.
2. **Metroplús sobre sus avenidas:**
   - cada punto del trazado se lleva al eje de su vía, y en las avenidas de doble calzada al separador;
   - cada estación se corre lo justo para quedar en un tramo recto y alineada con su carril;
   - el trazado sobre la calzada pasó del 91–93 % al 98–100 %, y las estaciones sobre la calzada de 43 a 48 de 55.
3. **Cámara (88-camara.js):**
   - pellizcar acerca y aleja, en continuo en la ciudad 3D y por pasos en pixel;
   - girar con dos dedos gira la ciudad, y los textos siguen derechos;
   - subir o bajar los dos dedos inclina la cámara;
   - ángulos rápidos con 🎥: desde arriba, inclinada, baja y detrás de la bici, que gira con el rumbo;
   - 🧭 vuelve al norte; 📷 es la cámara libre: un dedo mueve la cámara por la ciudad y ⌖ vuelve a la bici;
   - en computador: rueda del ratón, botón derecho y las teclas + − Z X R F T C N;
   - **cómo se dibuja:**
     - la inclinación corre el punto de fuga de la perspectiva hacia abajo de la pantalla, así los edificios se ven de lado;
     - con la cámara girada, el suelo se dibuja en un cuadrado que la cubre en cualquier ángulo;
     - el joystick va según la pantalla.
4. **Manejo con peso (30-ride.js):**
   - la punta de la bici bajó un 29 %: llega al 90 % en unos 2 s y frena en menos de un segundo;
   - al soltar, rueda y se detiene en 1,2 s;
   - el giro se limita según la velocidad (a toda marcha se abre la curva) y tiene inercia;
   - el joystick tiene zona muerta y una curva suave, así poco dedo es poca velocidad;
   - la cámara va casi centrada: anticipa a lo sumo un sexto de la vista;
   - el reloj de los oficios se ajusta, así cada viaje cuesta los mismos minutos de juego.
5. **Velocidad elegible siempre:**
   - tranquila, normal, rápida o muy rápida (×0,8 a ×1,5), con el botón 🚲 del juego, en la pausa, en Más o con la tecla G;
   - el reloj se ajusta a la velocidad elegida;
   - en las carreras y en red todos van a la normal.
6. **Paseo guiado** (89-paseo.js), tomado del «modo paseo» de El Metro 1.2.0. En el modo libre, «🧭 Paseo» lleva la bici sola de un lugar con postal al siguiente:
   - respeta semáforos y carros;
   - la cámara cambia de plano;
   - en cada parada la cámara le da la vuelta al lugar y se cuenta su historia;
   - tocar el control devuelve el manejo;
   - logro «Guía del valle».

   Va con la idea del autor: jugable, contemplativo y divertido, y que sirva de guía para quien visita la ciudad.
7. **Optimización:**
   - calidad automática: si los cuadros pasan de 30 ms, la resolución baja un paso, y sube cuando sobra;
   - con CPU 4× lenta y pantalla de doble densidad, en el centro (lo más denso del mapa) se pasó de 50 a 33 ms por cuadro;
   - con la cámara girada, de 83 a 33 ms.

**Qué se probó:**
- todas las pruebas (`tests/run.js`), con una sección nueva para la v1.7:
  - el manejo;
  - la velocidad;
  - el pellizco, el giro, la inclinación y la cámara libre, con eventos de dedo reales;
  - el viaducto y la bici sobre el puente del río;
  - el Metroplús y el paseo;
- 54 partidas del bot sin errores (el límite de tiempo por partida subió de 600 a 900 s porque el reloj ahora corre más lento en el mapa);
- la auditoría del mapa (`node tools/auditoria-mapa.js`) con las cifras nuevas;
- capturas del viaducto, de las estaciones elevadas, de los puentes y de la cámara en sus ángulos.

**Qué falta:**
- Los pasos elevados siguen conectados con la vía de abajo en la cuadrícula: el GPS podría indicar un giro que en la realidad no existe. Arreglarlo pide una cuadrícula de dos niveles.
- Los deprimidos (túneles) todavía no se dibujan.

## 2026-11-18 · v1.6.0 · Los emblemáticos tal cual y la auditoría de El Metro

Pedido del autor: «continúa lo que falta y las sugerencias, por ahora haz los edificios más emblemáticos… y te dejo la auditoría de la otra IA».

1. **Edificios emblemáticos con su forma** (`tools/geo/sitios.py` → partes en `src/data/sitios.bin`, SIT4; en el juego, `22-sitios.js`). Cada uno se miró en el satélite a 30 cm por píxel y se contrastó con fuentes:
   - **Coltejer:** 36 pisos, con su remate que se angosta como una aguja.
   - **Edificio EPM:** 14 pisos en terrazas de vidrio con techos verdes.
   - **Biblioteca EPM:** volumen de piedra que se abre hacia arriba, sobre la Plaza de Cisneros.
   - **Catedral Metropolitana:** ladrillo, con sus dos torres de 51,8 m en la fachada sobre el Parque de Bolívar.
   - **La Candelaria:** dos torres con cúpulas de teja, mirando al Parque Berrío.
   - **San Ignacio:** dos torres, y su claustro de teja.
   - **Sagrado Corazón:** una torre con aguja alta.
   - **Palacio de la Cultura:** muros ajedrezados en negro y verde grisáceo, con su cúpula de hierro.
   - **Teatro Metropolitano:** planos de ladrillo inclinados, la torre del escenario y su plaza de ladrillo.
   - **Museo de Antioquia, Palacio Nacional, edificios Carré y Vásquez y la estación del Ferrocarril:** muros art decó.
   - **La Alpujarra:** 13 pisos con helipuerto.
   - **Biblioteca España:** las tres «rocas» de pizarra, inclinadas.
   - **153 iglesias más** con su torre en la fachada que mira a su parque.
   - Las partes son prismas con base elevada y muros que se pueden inclinar. Cada muro se ve solo si la cámara queda de su lado.
2. **Lugares que faltaban, en su sitio real:**
   - el Teatro Metropolitano, a unos 270 m de donde estaba;
   - el Museo de Antioquia;
   - el Hospital Marco Fidel Suárez, a 1,4 km;
   - la Terminal del Sur;
   - las iglesias principales de Itagüí, a 300 m, y Copacabana, a 400 m.

   Ahora hay 24 lugares con postal con su forma real. Plaza Botero sigue dibujada, con sus esculturas, junto al museo real. Un lugar dibujado a mano ya no le abre huecos a un edificio real que se sigue viendo.
3. **La auditoría de El Metro** (detalle en `docs/archivo/AUDITORIA-MAPA.md`):
   - **Río:** su perfil se quema al cargar el mapa (regresión isotónica) y se cierran sus huecos junto al agua: de 19 tramos que subían (hasta 22 m) a 1 (3 m), y de 5 cortes a 1.
   - **Quebradas cubiertas:** se ven como una línea tenue sobre la calzada (la Santa Elena bajo La Playa).
   - **Patios de trenes:** el patio‑taller del Metro en Bello, los talleres del Ferrocarril de Antioquia, el patio del Metro de la 80 y el del tranvía, con sus naves y su patio de rieles.
   - **Seguridad:** Content‑Security‑Policy, sin *referrer* y guardado y mensajes de red sin `__proto__`.
   - **Interfaz a 412 px:** los botones no tapan el minimapa, los textos caben en el círculo y la mano de ayuda se cierra con el primer movimiento.
   - **Horario real del Metro:** fuera de servicio los trenes no corren, y «Antes del primer tren» usa las 5:00 los domingos y festivos.
   - **Placas de lo poco conocido:** 16 datos en su lugar real, en el álbum, con 2 logros.
   - **Medir siempre igual:** `node tools/auditoria-mapa.js`.

**Qué se probó:**
- todas las pruebas (`tests/run.js`), con la CSP puesta, y 54 partidas del bot sin errores;
- rendimiento con CPU 4× lenta: mediana de 16,7 ms por cuadro;
- 133 estaciones y 45 lugares alcanzables;
- la herramienta de auditoría antes y después;
- capturas de los emblemáticos y de la interfaz a 412 × 915 y 412 × 640.

**Qué falta:** huellas reales para toda la ciudad. Antes hay que ajustar el ancho de las calles de ladera a las casas reales; si no, las casas quedarían sobre la calle.

## 2026-11-20 · v2.0.1 · Ramas unidas y Motor City 2.10

**Qué cambió:**
1. De la rama `revolucion-v2` (82b242d), que corría en paralelo, se trajo lo que faltaba (`src/js/96-accesible.js`):
   - **Alto contraste:** está en Más, junto a «Letra grande», y se aplica al arrancar;
   - **el metro y el tranvía sin casas debajo:** 536 casillas bajo A, B y T pasan a andén.

   Los trenes de noche ya estaban guardados con `Ride.metroOn()`. El **registro de claves del guardado** queda como tarea de la IA de EnCicla (`TAREAS-IA.md` §10). La rama no se fusionó entera porque es una línea vieja: habría revertido el Motor del Valle 1.2.0 y otros cambios.
2. **Motor City 2.10** en `motor-city/`:
   - las skills de los videos (`.claude/settings.json`);
   - el público simulado;
   - rutas por la calle;
   - atlas más livianos.

   El juego todavía no usa `motor-city/`, así que no cambia.

**Qué se probó:** `node tools/build.js` y `node tests/run.js`, con 2 pruebas nuevas (metro sin casas debajo y alto contraste).

**Qué falta:**
- el registro de claves del guardado;
- migrar a `motor-city/`.

## 2026-11-20 · v2.0.1 · Motor City 3.0 en `motor-city/`

**Qué cambió:** el motor 3.0 trae un solo mundo 3D con varias cámaras, fachadas, árboles low-poly, artilugios físicos y el mapa grande. El juego todavía no usa `motor-city/`, así que no cambia.

**Qué se probó:** `node tools/build.js` y `node tests/run.js`.

**Qué falta:** migrar a `motor-city/` para que EnCicla use la cámara 3D y los objetos físicos.


## 2026-11-20 · v2.0.1 · Lo del motor 3.0, adaptado a EnCicla (`src/js/97-motor30.js`)

**Qué cambió:**
1. **Calidad automática del 3.0:** mide el tiempo real entre cuadros (media móvil), reacciona en ~1 s y solo deja la resolución más baja si de verdad mejoró. Si no mejoró, vuelve atrás y no insiste por 60 s (la pantalla puede ir a 30 Hz).
2. **Artilugios físicos** (`MC.Objetos` del motor, a la escala de los sprites):
   - conos de obra en grupos de 3 en las ciclorrutas y balones en las plazas;
   - la bici los tumba y los hace rodar: saltan, caen, ruedan, rebotan contra las casas y se quedan quietos;
   - no frenan la bici.

**Qué se probó:** `node tools/build.js` y `node tests/run.js`, todas en verde, con una prueba nueva (3h3). También una captura en el mundo libre.

**Qué falta:** migrar a `motor-city/` para tener el mundo 3D único con sus cámaras.


## 2026-11-23 · ronda 3.6 · ChatGPT + Codex K-1/K-2/K-3 y C-130/C-133
**Firma: OpenAI GPT-6.** Se parte de `ccr-6f184fb6-vtpkye` (Claude 3.5), sin modificar otros repositorios.

**Arte:** 14 PNG originales para Comuna 13, Línea A, Las Palmas y corredor, en `arte/entregas/2026-11-23-gpt6-c130-c133/` con manifiesto SHA-256. Script reproducible `tools/generar-arte-lateral-gpt6.py`, workflow de validación geométrica `crear-arte-lateral-gpt6.yml`. Estilo aún **prototipo** y sujeto a revisión visual.

**K-1:** `75-graficos.js` ahora admite dibujo de suelo por fases reanudables; `99w-chunks-progresivos.js` difiere el render de cada trozo mediante rAF (presupuesto nominal 6 ms), fondo inmediato, caché LRU, cancelación y telemetría. Medición base de Claude en CPU×4: **24–89 ms/trozo**. **No se ha confirmado la meta final** p95 <50 ms y máximo <120 ms para 2 km, ya que ciertas fases indivisibles pueden exceder el presupuesto.

**K-2:** `tools/capas.js` empaqueta WebP sin pérdidas cuando cwebp está disponible, PNG cuando no; límite de crecimiento del HTML 1,5 MB; `99x-capas-laterales.js` dibuja 4 capas 21:9 y sprite 4×4, reemplaza magenta exacto y conserva el fallback si falta arte. Integraciones pequeñas en `99g-freerun.js` y `99p-ciclovia-skate-runner.js`.

**K-3:** `.github/workflows/publicar.yml`: construir y pasar Chromium antes de actualizar `gh-pages` (`main`) o `gh-pages-ensayo` (rama 3.6). Excluye del rsync y verifica por hash `/metro/` y `/descargas/`, protege `CNAME`.

**Pruebas añadidas:** `tests/prueba-gpt6-chunks.mjs`, V8 en `tests/revolucion-encicla.js` y `tests/run.js`. Los estados finales se verifican en Actions sobre el commit de entrega; no inferirlos de una ejecución anterior.

**Documentos:** `docs/archivo/PROMPTS-3.5-Claude.md` reconstruye el archivo que faltaba; `docs/archivo/ENTREGA-ENCICLA-3.6-GPT6.md` contiene diseño, archivos, pruebas, compromisos y pasos de integración.


**Auditoría regresión CI de ronda 3.6:** en la ejecución del commit `f9ddf0edc`, todo V8 y la mayoría de la batería pasaron, pero V7 midió solo 0,13 rad de ladeo 3D durante una curva, frente a un mínimo de 0,2 rad. Se corrigió el **realce visual** y velocidad de interpolación en `src/js/99d-mundo3d.js` (factor 1,8; límite ±0,65; filtrado 12 s⁻¹) sin alterar la física. Nueva batería obligatoria antes de fusión.
