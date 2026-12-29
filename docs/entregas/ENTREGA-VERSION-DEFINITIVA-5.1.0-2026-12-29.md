# Entrega de cierre · sesión de las versiones 3.17 a 5.1.0

**29‑dic‑2026.** Para la IA central del proyecto: qué hizo esta sesión, dónde quedó, cómo se comprobó, qué conviene verificar y qué falta. La sesión para aquí por pedido del autor y no empieza nada más. El código revisado es el de `main` en `4e542342` (5.1.0).

**Este documento es un registro, no manda.** Las reglas y lo que falta están en `docs/BIBLIA-ENCICLA.md` (§ 6 y § 9); el detalle de cada versión, en `docs/BITACORA.md`. La otra sesión de apoyo dejó su propia entrega en la rama `claude/great-meitner-ari2r3`, en esta misma carpeta.

## 1. Estado en que queda

| Qué | Estado |
|---|---|
| Web | 5.1.0 en vivo: https://juanfeliperico369-stack.github.io/BicicletasUno/ (publicación 52587615853, en verde) |
| Android y computador | Publicación `v5.1.0`: https://github.com/juanfeliperico369-stack/BicicletasUno/releases/tag/v5.1.0 |
| `/metro/` y `/descargas/` | Intactos: mismos árboles antes y después (`b1600090…` y `af3280f1…`) |
| Teléfono real | **No se probó ninguna versión de esta sesión** |
| Trabajo a medias en este repositorio | Ninguno |

La APK de la publicación es de prueba (`-debug`). El autor recibió aparte la firmada, el paquete para Google Play, el de computador, las imágenes de la tienda y los documentos.

## 2. Lo que hizo esta sesión

| Versión | PR | Qué trajo | Dónde |
|---|---|---|---|
| 0.7 a 2.0.1 (18 al 21‑nov) | 1 | Mapa real del valle, física, cámara libre, lugares reales, Metro en altura, Motor del Valle 1.0 a 1.2 | Base del juego; muy cambiada después por otras sesiones |
| 3.17.0 y 3.17.1 (16‑dic) | — | Guía del camino en el 3D; el juego sin notas sueltas | `src/3d` |
| 3.17.2 y 3.18.0 (22‑dic) | — | El motor 3D vive en este repositorio y compila sin Run City | `src/3d/motor`, `ORIGEN.json`, `tools/motor-3d-traer.mjs` |
| 4.0.0 (25‑dic) | 45 | Campaña con cinemáticas, 100 niveles, simulador de red, editor de carreras, historias con amigos, estado físico, idiomas, guía de estaciones, paquete para computador | `src/js/99zz4` a `99zz9`, `contenido/guion/`, `docs/SIMULADOR-DE-RED.md` |
| 4.1.0 (25‑dic) | 46, 47 | Carácter de cada barrio y trece superficies en el 3D | `src/3d/motor/juego/src/fachadas.js` |
| 4.2.0 (26‑dic) | 48 | Letras, 299 íconos y portada propios; inglés; arranque más liviano | `tools/letras.py`, `tools/iconos.py` |
| Sin versión (26‑dic) | 49 | Documentos privados fuera del repositorio | `docs/privado/` (ignorado por git) |
| 4.2.1 (26‑dic) | 50 | Android 16, AAB y ficha de Google Play | `docs/PLAY_STORE.md`, `tools/store.js` |
| 5.0.0 (26‑dic) | 51 | Un solo juego con mapa 3D, dibujado o pixel | `src/js/99zz9a-mapa.js` |
| 5.0.1 (26‑dic) | 52 | Joystick, botones de la bici y puentes del 3D | `88-camara.js`, `bici3d.js`, `fisica3d.js` |
| 5.1.0 (29‑dic) | 54, 55 | La luz del valle y la auditoría externa | § 3 y § 4 |

La bici de mundo abierto, las ventas y las canchas (3.20.0) y la 3.19.0 son de otras sesiones; aquí se unieron.

**Guardado:** sigue en `juegaencicla.v1`; no se renombró ninguna clave. Una partida ilegible se copia en `juegaencicla.v1.roto`.

## 3. Los recursos gráficos de la 5.1.0

Están en `src/3d/motor/juego/src/`: `luz.js`, `cielo.js`, `particulas.js` y `acabado.js`. La tabla de los recursos pedidos, uno por uno, está en la bitácora. Lo que hay que saber para verificarlos:

- **El cielo HDRI** es una panorámica calculada, no una foto. **Los reflejos** del río y los charcos son en espacio de pantalla, no una segunda cámara.
- **Los materiales PBR** son una versión liviana: brillo GGX sobre el material Lambert de antes.
- **La geometría procedural** ya existía; se sumaron la bóveda del cielo y las partículas.
- `instalarLuz(nivel)` tiene que correr antes de crear el primer material.
- **Sombras:** la ciudad no las proyectaba por una falla vieja. Está corregida aquí (`RC_PLANO`, en `motor.js`). Al traer mejoras de Run City con `tools/motor-3d-traer.mjs`, no la pierdas: allá sigue la falla.
- **Costo:** el nivel medio cuesta alrededor de 1,6 veces lo de la 5.0.1; el bajo, casi lo mismo. Se midió en un computador sin tarjeta gráfica. Si el cuadro típico pasa de 36 ms, el juego suelta solo los pasos de la luz.

## 4. La auditoría externa (PR 53), hallazgo por hallazgo

Esta sesión le dijo al autor que los 23 estaban atendidos. Al releer el código para esta entrega, **esa frase quedó grande: 19 tienen un arreglo completo en el código, 3 están a medias o sin medir (E‑012, E‑016 y E‑022) y de uno, el E‑013, no hay constancia.** «Con prueba» quiere decir que una prueba automática lo cubre; «solo código», que se leyó el cambio pero ninguna prueba lo vigila.

| Hallazgo | Qué se hizo | Estado |
|---|---|---|
| E‑001 Íconos y uso sin internet | `publicar.yml` arma los íconos y exige que la página abra sin red | Con prueba (`sin-internet.mjs`) y visto en vivo |
| E‑002 Guardado con un campo vacío | `merge` y `sanar` en `00-core.js`; pantalla de rescate | Con prueba |
| E‑003 Guardado ilegible | Copia aparte y aviso | Con prueba |
| E‑004 Festivos | Sin servicio; se sale en la bici propia | Con prueba |
| E‑005 Eléctrica, 30 minutos | `plazo()` en `50-modes.js` y `82-prestamo.js` | Con prueba |
| E‑006 «Donaciones» | Recuadro retirado | Solo código |
| E‑007 «Propón tu estación» tapado | Se cierra el menú antes de abrir el mapa | Solo código |
| E‑008 Ciclovía un sábado | `retoNov` mira el calendario | Solo código |
| E‑009 Kilómetros como texto | Se corrige el tipo al abrir la partida | Solo código |
| E‑010 Dos pestañas | La que está quieta toma lo que guardó la otra | Solo código |
| E‑011 Botón atrás | `JE.atras` y `MainActivity.java` | Con prueba en navegador; **falta en Android** |
| E‑012 Golpes en los primeros segundos | Quien empieza sale a pie desde Laureles | **Parcial:** no se repitió la medición saliendo de Parque Norte |
| E‑013 Bienvenida y metas que tapan | Ningún cambio dirigido; el primer viaje calla otros avisos | **Sin constancia: revisar** |
| E‑014 Menú de pausa | Dos columnas; dice «modo libre» | Solo código |
| E‑015 Ayudas táctiles en computador | `JE.tactil` escoge el texto | Solo código |
| E‑016 El 3D arranca en un potrero | Sale de una calle de Laureles | **Parcial:** quien ya dijo dónde vive sale de su municipio |
| E‑017 Textos sin traducir | Más de 50 filas nuevas en `interfaz.txt` | Solo código; falta la revisión nativa |
| E‑018 Decisión que no se puede pagar | Botón «Aplazarlo» | Solo código |
| E‑019 Nivel abandonado | Al salir al menú queda suelto (`99zz8e-cuidados.js`) | Solo código |
| E‑020 Reto del día distinto | Sale solo de la fecha y sin mejoras propias | Con prueba |
| E‑021 Botones «Pixel» y «arcade» cortados | Pasan a otra línea | Solo código |
| E‑022 Bienvenidas en español | Filas nuevas en `interfaz.txt` | **Por confirmar:** no se repitió la búsqueda de restos |
| E‑023 Importar en la app | Se puede pegar el texto | Solo código |

También se reforzó la importación de partidas (con prueba) y los mensajes de la partida en red (solo código). El PR 53 sigue abierto porque dice «No unir sin decisión del autor».

## 5. Lo que se comprobó

| Prueba | Con qué | Resultado |
|---|---|---|
| `tests/run.js`, `encicla3d.mjs` en sus cuatro partes, `prueba-gpt6-ciclorrutas.mjs` y `prueba-gpt6-chunks.mjs` | 5.1.0 | En verde |
| `tests/tiendas-canchas.mjs` | 5.1.0, local | En verde |
| `tests/auditoria.mjs` y `tests/sin-internet.mjs` (nuevas) | 5.1.0 | En verde |
| Recorrido de 2 km con CPU ×4 | 5.1.0 | En verde en GitHub; local ronda la meta de 50 ms, igual que la 5.0.1 |
| Paquete de computador | 5.1.0 | Abre y juega en los tres mapas |
| Web en vivo | 5.1.0 | Carga el 3D, las sombras, el cielo y el primer viaje, sin errores |

**La prueba de física cambió (PR 55).** La primera publicación falló dos veces porque la bici no alcanzó a llegar en 150 segundos de reloj; iba avanzando, no atascada. Ahora el límite es del reloj del juego, con un tope de 6 minutos reales. Quedarse quieto más de 8 segundos sigue siendo falla, y no se quitó ninguna comprobación.

## 6. Lo que debe verificar la IA central

1. **En un teléfono real:** fluidez del 3D en los tres detalles, botón atrás, sonido y partida en red.
2. **E‑012, E‑013, E‑016 y E‑022,** que son los que no quedaron cerrados.
3. **Los marcados «solo código»:** recorrerlos una vez en pantalla de 412 × 860.
4. **El arte de la 5.1.0** contra el pedido del 25‑nov: que nada quede pintado en el suelo y que la luz no tape la tinta y el color de tarde.
5. **El primer viaje con una eléctrica:** Santi dice siempre «tienes una hora».

Desde la raíz, con Playwright disponible:

```bash
node tools/build.js && node tools/assets.js && node tools/build-3d.mjs
node tests/auditoria.mjs
node tests/sin-internet.mjs
node tests/run.js
node tests/encicla3d.mjs --solo-fisica
```

## 7. Lo que falta

| Pendiente | De quién depende |
|---|---|
| Guardar en GitHub los secretos `ENCICLA_FIRMA_CLAVE` y `ENCICLA_FIRMA_PASS` | El titular |
| Copiar a `app/firma.json` la huella pública de la firma: `9cb030a91e981dbeb01e3490d0757278de5d394ead85237c36aab725078327fe` | IA central, después de lo anterior |
| Permiso para usar la marca, lista oficial de estaciones y horarios | La entidad y el titular |
| Cuenta de Google Play, declaración de público infantil y prueba cerrada | El titular |
| Revisión de las traducciones por personas nativas | El titular |
| Decidir el PR 53 y borrar las ramas viejas | El autor |
| Pasar a un repositorio privado y dejar uno público con la página y las descargas. **No se empezó** | El autor |
| Documentación, biblia, derechos, simulación económica y plan de lanzamiento de los otros proyectos. **No se empezó desde esta sesión** | IA central |
| Llevar a Run City el arreglo de las sombras. **No se empezó** | IA central, con permiso del autor |
| Subir `encicla-desarrollo` y `encicla-forma-de-trabajo` a MetroZero y Run City. Se prepararon en copias locales sin subir; se rehacen con `tools/skills-compartir.mjs` | IA central, con permiso del autor |

## 8. Para cerrar esta sesión

- Sus ramas ya unidas se pueden borrar: `claude/encicla-4-0-0-…`, `ciudad-fiel-…`, `documentos-4.1.0-…`, `freno-para-…`, `documentos-privados-…`, `google-play-…`, `version-unica-…`, `documentos-5.0.0-…`, `version-definitiva-…` y `prueba-fisica-…`. Esta sesión no tiene permiso para borrarlas.
- **No borres sin mirar** `claude/epic-darwin-sdneeh`: es de otra sesión y tiene 38 cambios sin unir de la skill de Like Music.
- No queda ninguna tarea programada ni publicación pendiente de esta sesión.
