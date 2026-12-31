# La biblia de EnCicla

> **Versión 6.1.0 · 31‑dic‑2026.** Juega EnCicla en un solo documento: qué es, cómo se juega, cómo está hecho, cómo se publica, las reglas y lo que falta.
> **Todo junto, con el código:** `node tools/biblia.mjs` arma un MD y un HTML únicos en `dist/biblia/`.
> Quien lleva el proyecto empieza por aquí: las reglas en el § 6 y lo que falta en el § 9. Si algo de aquí choca con un pedido del autor, manda el pedido.

> **Entregas de cierre de las sesiones de apoyo**, para que la IA central verifique: `docs/entregas/`.

---

## 0. En una página

**Juega EnCicla** es un videojuego arcade sobre el sistema de bicicletas públicas del Valle de Aburrá. El jugador recorre el camino de quienes lo hacen funcionar, del **Usuario** al **Supervisor**: presta y devuelve bicicletas, abre y cierra estaciones, repara, balancea con el camión y vigila desde la sala de control, en un mapa jugable del valle hecho con datos abiertos. Hay modo libre, carreras, minijuegos, historia, álbum y multijugador sin servidor.

**Es un solo juego con un solo mapa.** En el mismo valle conviven el 3D, el dibujo a mano, el vector, el pixel y el texto, y cada técnica tiene su oficio (`docs/BIBLIA-VISUAL.md`). No se escoge entre mapas: en Más › Detalle del valle se ajusta cuánto trabaja el equipo, y «Ahorro» lo muestra en plano.

| | |
|---|---|
| **Autor y dueño** | Juan Felipe Rico Vieira: la idea, la dirección y las decisiones. Las IA trabajan por encargo suyo |
| **Público** | Todo público, español de Colombia. Pensado sobre todo para jóvenes y usuarios del sistema, y accesible para mayores |
| **Plataformas** | Web (GitHub Pages, también sin internet como un solo HTML) y Android 6 en adelante |
| **Guardado** | `juegaencicla.v1` en el aparato, con exportar e importar. Sin cuenta y sin recoger datos |
| **Estado** | Demo no oficial, presentada a EnCicla el 16‑dic‑2026. La 5.0.0 une las dos ediciones en la definitiva |

| | |
|---|---|
| Web | https://juanfeliperico369-stack.github.io/BicicletasUno/ (la dirección de antes, `/3d/`, lleva ahí mismo con el 3D escogido) |
| Android y computador | https://github.com/juanfeliperico369-stack/BicicletasUno/releases/latest |

---

## 1. La idea y sus propósitos

El autor trabaja como anfitrión de una estación. Viendo llegar y salir las bicicletas mientras el anfitrión organiza, recibe y carga las del camión de balance, pensó en EnCicla como un arcade: cada estación, un nivel, y la operación cada vez más compleja.

Los propósitos, como los presentó el 16‑dic:
1. **Conciencia por la ciudad y su sistema**, conociéndola desde adentro.
2. **Turismo:** cualquier persona del mundo puede recorrer el valle, conocer sus lugares y su bici pública, y querer venir o llevar un sistema así a su ciudad.
3. **Actividades lúdicas y deportivas:** eventos reales ligados al juego (ciclovías, maratones, competencias) que se juegan a la vez en la ciudad y en el videojuego.

**El modelo:** gratuito y sin compras. Si EnCicla lo adopta, sería un canal para sus propuestas, convertidas en actividades jugables, no en anuncios en pantalla.

---

## 2. Cómo se juega

**Lo que trae la 4.0,** cada cosa en su sitio desde el botón «📖 Campaña, niveles y más»:
- **Mundo libre** (▶ Jugar): sin tutorial obligatorio. Ahora también se come, se bebe y se hace ejercicio en los parques, y eso cambia la energía y el estado físico.
- **Guía de estaciones:** Santi rueda contigo, te lleva a las estaciones que no conoces (de todo el valle o de un municipio) y te cuenta cómo funciona cada una y qué hay cerca.
- **Campaña, «La libreta de Amparo»:** 12 capítulos en viñetas, cinemáticas, decisiones, tres orígenes y tres finales (`HISTORIA-LA-LIBRETA-DE-AMPARO.md`).
- **El gran viaje:** 100 niveles en cinco temporadas y 100 premios distintos. Se empieza con lo básico y todo se gana jugando.
- **Planea la red y Propón tu estación:** simulador y consulta (`SIMULADOR-DE-RED.md`).
- **Tus carreras:** editor de pistas sobre las calles reales, con código para compartir.
- **Con amigos:** cuatro historias en equipo con votación, además de las carreras.
- **La rodada** (6.0): la ciclista cruza el valle sola mientras haces otra cosa. Se juega sobre la barra de tareas del computador o en las notificaciones de Android, con un solo toque.
- **Bajadas de barrio y Tu marca** (6.0): seis descensos por calles reales, y tu mejor recorrido rodando a tu lado en cualquier pista.
- **El manubrio** (6.0): dirección, velocidad y ruta en un solo control, con Impulso y Frenar del otro lado. También con teclado y control de consola.
- **Idiomas:** la interfaz en diez; la campaña en español, inglés y portugués.

**El escalafón:** doce oficios y 22 turnos. Cada turno tiene tres metas, la primera obligatoria, y las estrellas abren lo siguiente (máximo 66).

| # | Oficio | Turnos | Se abre con |
|---|---|---|---|
| 1 | Usuario | 3: primer préstamo, dos viajes, día de ciclista | 0 ★ |
| 2 | Anfitrión | Apertura y cierre de la estación | 1 ★ |
| 3 | Mecánico | Reparación y ensamble | 3 ★ |
| 4 | Bodega | Recibir, verificar, organizar, cargar y llevar al taller | 5 ★ |
| 5 | Apoyo | Apertura de zona con relevos; relevos y cierre de zona | 7 ★ |
| 6 | Pausas Activas | Llevar pausas activas a los equipos | 8 ★ |
| 7 | Limpieza | La brigada mensual | 9 ★ |
| 8 | Técnico | Tótems, luces, celulares y power banks | 10 ★ |
| 9 | Rescate | El turno de rescate | 11 ★ |
| 10 | Balance | Apertura con tulas, camión especial de 40 y cierre | 12 ★ |
| 11 | Monitoreo | Sala de control y atención al cliente | 16 ★ |
| 12 | Supervisor | Apertura, intermedio y cierre | 20 ★ |

- **Los turnos** van por fases con la hora del día comprimida: tareas en el mapa con hora límite y minijuegos a pantalla completa.
- **Las mejoras:** al aprobar un turno se elige una de tres (máximo tres); al fallar se pierden. La **novedad del día** cambia el turno: tráfico, lluvia, ciclovía, partido, Flores, Alumbrados.
- **Los minijuegos** salen de la operación real: la ventanilla del anfitrión con el sillín a la estatura, el diagnóstico del mecánico, el ensamble, la bodega en cuatro pasos, las tulas, el conteo, las llamadas, los tótems y las luces, la descarga del camión con equilibrio, entre otros.
- **El primer viaje:** quien empieza sale a pie en Laureles con Santi, presta una bici, rueda hasta la estación vecina y la devuelve. Dura dos minutos y no obliga: se puede ir por otro lado (`99zz8f-prestar.js`).
- **El modo libre:** el valle abierto, con préstamo de verdad (prestar y devolver en cualquier estación abierta, renovar cada hora, sanciones; los festivos no hay servicio y se sale en bici propia), misiones del día, energía, fotos, postales de 45 lugares, placas de lo poco conocido, la brigada de limpieza, el paseo guiado, Metro, tranvía y cables, y el calendario real (festivos, ciclovía, festividades).
- **Las carreras:** la Carrera de postales (contra el bot o en red), la de la ciclorruta y **Run EnCicla**, el sin fin.
- **La historia:** un capítulo por turno, con su elenco, retratos, logros y la tarjeta para compartir.
- **El personaje:** creador de avatar, vehículos (bici, eléctrica, patinete, monopatín, patines, a pie), música por estilos.
- **El multijugador:** salas de hasta cuatro con WebRTC y códigos QR, sin servidor. En la misma Wi‑Fi funciona sin internet; entre redes usa STUN y puede necesitar TURN (no configurado). Bluetooth solo en la app Android. Hay turno en equipo (Monitoreo con camiones invitados) y mundo libre en red.
- **Los controles:** en el celular, el manubrio (se arrastra ahí o en cualquier parte), joystick o flechas, con tamaño y lado elegibles e inclinación del teléfono, y al otro lado Impulso y Frenar; en PC, flechas o WASD, K para Impulso y B para frenar, o un control de consola. Ritmo tranquilo, normal o arcade; tutor opcional; modo para daltonismo.
- **La guía del camino:** flechas verdes sobre la ruta y el aviso del próximo giro; sin giro cerca, la tarjeta de «sigue derecho» con la meta y la distancia.

---

## 3. El mundo

- **El valle de verdad:** de Caldas a Barbosa, en casillas de 10 m, con calles, ciclorrutas, río, quebradas, parques, relieve, municipios, comunas y barrios, hecho con datos abiertos (Overture Maps / OpenStreetMap, ODbL; relieve SRTM) y capas oficiales de los municipios. Las calles van como vectores con su nombre y nomenclatura.
- **El transporte:** Metro A y B en viaducto, tranvía de Ayacucho, Metrocables y Metroplús con sus andenes reales (de El Metro), tráfico, semáforos, motos, buses y ciclistas.
- **Las estaciones de EnCicla:** 133, **en posiciones aproximadas por barrio**. Con la lista oficial solo cambian sus coordenadas (`src/js/19-lugares.js`).
- **La pendiente cuenta:** la bici pierde velocidad en subida, la eléctrica no, y en las bajadas fuertes hay que soltar.
- **Los barrios en 3D:** cada uno con su carácter (ladrillo en Laureles, torres en El Poblado, colores en San Javier y Moravia, casonas en los parques de los municipios), con trece superficies de Medellín y las ventanas prendidas de noche.
- **En el mapa 3D:** el valle con volumen (fachadas, rejas, puentes, ciclorrutas encima de la calle, luz que sigue el reloj del juego) con las estaciones de EnCicla y sus bicis de la simulación, y la física que choca con lo que se ve. La cámara arranca cenital y se ajusta hasta casi tercera persona. La firma de EnCicla en el acabado: tinta azul de noche, sombras azules y luces de ámbar.

---

## 4. Cómo está hecho

| Capa | Tecnología |
|---|---|
| Interfaz y juego | HTML5, CSS y JavaScript sin librerías: 121 archivos en `src/js` (≈21.300 líneas) que se unen en un solo `<script>` |
| Datos | `src/data` (`valle.bin`, `vias.bin` y sus JSON), `contenido/guion` (los textos) |
| El mapa 3D | `src/3d` (9 módulos propios) sobre el motor 3D del repositorio (`src/3d/motor`) con three.js y WebGL |
| Mapas | Python (`motor-valle/geo`), solo para preparar los datos |
| Android | Capacitor, Java y Gradle (`app/`). Una sola app: `com.juanfeliperico.juegaencicla` |
| Pruebas | Node y Playwright con Chromium |

**Lo principal de `src/js`** (la lista entera, archivo por archivo, está en `docs/GUIA.md` § 2):
- `00-core.js`: utilidades, guardado, sonido, entrada y vista;
- `19-lugares.js`, `20-map.js`, `22-sitios.js`: las estaciones, los lugares, el mapa y los sitios reales;
- `30-ride.js`: la simulación de las estaciones y el recorrido (bici, camión, tráfico, GPS, minimapa y guía del camino);
- `40-mg.js`, `45-mg2.js`, `46-mg3.js`, `72-oficios2.js`: los minijuegos;
- `50-modes.js`, `52-oficios.js`: los oficios y los turnos por fases;
- `60-ui.js`: la interfaz y el bucle del juego;
- `66-historia.js`, `83-guion.js`: la historia y el guion;
- `69-libre.js`, `82-prestamo.js`: el modo libre y el préstamo;
- `70-net.js`, `72-qr.js`, `76-red-libre.js`, `77-piloto.js`: la red, los QR, el mundo en red y Bluetooth;
- `99zz3-agenda.js`, `99zz3-tiendas.js` y `99zz4-canchas.js`: la agenda, las ventas y las canchas del valle;
- `99zz9a-mapa.js`: el valle único: su nivel de detalle, el ahorro en plena partida, la descarga del 3D y la espera;
- `99zz9f-signos.js`, `99zz9g-charlas.js` y `99zz9h-plano.js`: las señales en vector, las conversaciones con decisiones y el plano (mapa grande y radar);
- `99zz9b-rodada.js`, `99zz9c-rodada-ventanas.js`, `99zz9d-manubrio.js` y `99zz9e-bajadas.js`: La rodada y sus ventanas, el manubrio con Impulso y control de consola, y las bajadas con Tu marca;
- `88-camara.js`: la cámara; `90-bot.js`: el bot que juega las pruebas; `99-boot.js`: el arranque.

**`src/3d`:**
- `bici3d.js`: la bici de mundo abierto (toques, saltos, caballito, derrape y caídas);
- `encicla3d.js`: la entrada. Envuelve el dibujo y la física del juego y deja pasar al original en ahorro (`E3D.elegido()`);
- `mundo3d.js`: el valle en un lienzo WebGL debajo del de la interfaz;
- `actores.js`: tú, el tráfico, la gente, las estaciones y los chevrones de la guía;
- `hibrido.js`: lo dibujado, lo vectorial y lo de pixel dentro del valle, más los vecinos y las huellas de las decisiones;
- `camara.js`, `fisica3d.js`, `carrera3d.js` y `sinfin3d.js`: la cámara, la física, la carrera de la ciclorruta y Run EnCicla;
- `motor/juego/src/luz.js`, `cielo.js`, `particulas.js` y `acabado.js`: la luz del valle. `luz.js` amplía una sola vez el sombreado que comparten todos los materiales (relieve fino, rugosidad, oclusión, piel y hojas, borde a contraluz, piso mojado, sombra suave); `cielo.js` pinta la panorámica con nubes; `acabado.js` hace la oclusión, los rayos, el resplandor, los reflejos, el movimiento y el color, y encima la tinta;
- `motor/`: el motor 3D propio (three.js, el valle, los modelos y sus datos); `motor/ORIGEN.json` dice de qué commit de Run City nació.

**Comandos:**

```bash
node tools/build.js                 # todo: dist/web/ (con el valle 3D) y dist/juega-encicla.html
node tests/run.js --n=100           # pruebas: sintaxis, 100 partidas con el bot, interfaz y rendimiento con CPU 4×
node tools/app.mjs                  # el juego dentro de la app de Android (app/www)
node tools/paquete-pc.mjs           # el paquete para computador (necesita esbuild)
node tests/encicla3d.mjs            # el valle 3D y el ahorro (--solo-mapa, --solo-fisica, --solo-bici, --solo-carreras)
node tests/mundo-unico.mjs          # las cinco técnicas en un cuadro, las conversaciones, el plano y los guardados viejos
node tests/rodada.mjs               # La rodada, el manubrio, el control de consola y Tu marca (menos de un minuto)
node tools/rodada-android.mjs       # los dibujos de La rodada para la notificación de Android
node tests/auditoria.mjs            # lo que arregló la auditoría y la luz del 3D (--solo-juego, --solo-luz)
node tests/sin-internet.mjs         # la web abre y se juega sin conexión
node tools/comentarios-tragados.mjs # ningún comentario que se trague código
node tools/biblia.mjs               # esta biblia con todo, en dist/biblia/
```
En el navegador: `?unlock=1` abre todos los oficios; `window.JE` expone el mapa, el juego, el bot y el guardado.

---

## 5. Cómo se publica
- **La web:** `publicar.yml`, en cada push a `main`: construye el juego, corre las pruebas (las del 3D, en cinco máquinas a la vez) y, solo si pasan, publica en `gh-pages`. `/3d/` queda como una página que lleva al juego. Conserva `/metro/`, `/descargas/` y `CNAME`, y lo comprueba por huella.
- **La app y el paquete de computador:** `android.yml`, con una etiqueta `v<versión>` o a mano. Salen *debug* hasta que esté la llave propia.
- **El archivo suelto:** `dist/juega-encicla.html`, el juego en un solo HTML sin internet, con el valle en plano. El 3D pesa unos 160 MB y no cabe ahí: va en la web, en la app y en el paquete de computador, que se abre con doble clic.
- **Google Play:** la ficha, la clasificación y la seguridad de datos están en `docs/PLAY_STORE.md`.

---

## 6. Las reglas
- **Nadie sube directo a `main`:** rama, PR y pruebas en verde. Nunca se fuerza un push ni se reescribe la historia.
- **No se publica en rojo**, y al publicar se conservan `/metro/`, `/descargas/` y `CNAME`.
- **El guardado no se rompe:** `juegaencicla.v1`. Lo nuevo va con valores por omisión.
- **Un solo juego y un solo mapa (el autor, 26 y 31‑dic).** No se vuelven a separar ediciones ni estilos. Lo nuevo entra en el valle con la técnica que le toca (`docs/BIBLIA-VISUAL.md`) y se entiende también en ahorro.
- **El 3D nunca bloquea:** si no hay WebGL o no llega, se sigue en ahorro con la misma partida.
- **Una sola cámara y nada pintado en el suelo:** la guía del camino son chevrones en el aire.
- **Lo que ve el jugador:** español de Colombia y todo público, sin nombres de IA ni notas de trabajo.
- **Un solo HTML, sin internet ni librerías,** para el juego. El mapa 3D va al lado, con three.js y sus sectores incluidos en el proyecto.
- **Seguridad:** ni llaves, ni contraseñas, ni datos personales, ni conversaciones de negocio en el repositorio, que es público.
- **Cada entrega:** versión en `src/js/00-core.js` y `app/android/app/build.gradle`, pruebas en verde y entrada en `docs/BITACORA.md`.

---

## 7. La seguridad
`SECURITY.md`: no hay llaves en el repositorio, GitHub escanea secretos y no hay flujos peligrosos. Falta la firma estable de los APK y los ajustes que solo puede hacer el titular.

---

## 8. Los derechos
- El autor es Juan Felipe Rico Vieira. El historial de git es la prueba de autoría y no se reescribe.
- `AVISO-LEGAL.md`: demo no oficial; EnCicla y el Metro son marcas de sus dueños; los datos de mapa son de OpenStreetMap (ODbL) y las letras (Sansita, Sansita Swashed, Asap y Shantell Sans) son de licencia abierta OFL; los íconos y la portada son dibujos propios.
- El inventario de obras, el registro ante la DNDA, las patentes posibles y cómo reclamar los derechos: `motorcity/docs/propiedad-intelectual/`. EnCicla es una de las obras del inventario.
- Antes de ceder algo a EnCicla, un acuerdo escrito que diga qué se licencia, a quién, por cuánto tiempo y quién queda a cargo.

---

## 9. Lo que falta
1. **[En proceso] La firma estable de las APK.** El flujo `android.yml` ya firma con los secretos `ENCICLA_FIRMA_CLAVE` (la llave `.jks` en base64, alias `encicla`) y `ENCICLA_FIRMA_PASS`. Falta que el titular los guarde en GitHub. La primera APK firmada dice su huella y se copia a `app/firma.json`; desde ahí, una APK con otra firma no se publica.
2. **[No completado] Teléfonos reales:** carga inicial, fluidez y multijugador entre dos o más; entre redes distintas, decidir si hace falta un servidor TURN.
3. **[Espera datos oficiales] Las 133 estaciones** están por barrio (`src/js/19-lugares.js`, `ESTACIONES`); con la lista oficial solo cambian latitud y longitud. También los horarios y supuestos de `docs/GUIA.md` § 4.
4. **[En proceso] Idiomas:** la interfaz está en diez, la campaña en tres y los textos de la ciudad en español e inglés. Falta la revisión de una persona nativa.
5. **[No completado] La consulta ciudadana:** quién recibe los códigos y cómo se publica (`docs/SIMULADOR-DE-RED.md`).
6. **[En proceso] Google Play:** listos el paquete AAB firmado, Android 16 (API 36), la ficha, las imágenes y la política (`docs/PLAY_STORE.md`). Falta la cuenta de desarrollador, el permiso de la marca y la prueba cerrada.
7. **[No completado] La rodada en teléfonos reales:** la notificación y la ventana flotante compilan y sus reglas están probadas, pero falta verlas en varias marcas de Android.
8. **[No completado] Actividades en grupo personalizables** (crear un recorrido o un reto e invitar a otros) y **un avatar más completo**.

---

## 10. Dónde está lo demás
| Para | Lee |
|---|---|
| Continuar el proyecto | Los § 6 y 9 de este documento |
| La historia de la campaña | `docs/HISTORIA-LA-LIBRETA-DE-AMPARO.md` |
| La ficha técnica al día | `docs/FICHA-TECNICA-ENCICLA.md` |
| La ficha técnica entregada a TI el 17‑dic | `docs/DOCUMENTACION-DEL-VIDEOJUEGO-ENCICLA-2026-12-17.md` |
| El código archivo por archivo y los detalles de cada oficio | `docs/GUIA.md` |
| Todo lo que se ha hecho, versión por versión | `docs/BITACORA.md` |
| Google Play | `docs/PLAY_STORE.md` |
| El mercado y el lanzamiento de todo el proyecto | `motorcity/docs/MERCADO-FUTURO-Y-LANZAMIENTO.md` |
