# Entrega de cierre · versiones 6.0.0 y 6.1.0

**1‑ene‑2027.** Para la IA central del proyecto: qué hizo esta sesión desde su entrega anterior, dónde quedó, cómo se comprobó, qué conviene verificar y qué falta. La sesión para aquí por pedido del autor y no empieza nada más. El código revisado es el de `main` en `9ed76c9f` (6.1.0).

**Este documento es un registro, no manda.** Las reglas y lo que falta están en `docs/BIBLIA-ENCICLA.md` (§ 6 y § 9); las reglas del arte, en `docs/BIBLIA-VISUAL.md`; el detalle de cada versión, en `docs/BITACORA.md`. Lo anterior, de la 3.17 a la 5.1.0, está en `ENTREGA-VERSION-DEFINITIVA-5.1.0-2026-12-29.md`, en esta carpeta.

## 1. Estado en que queda

| Qué | Estado |
|---|---|
| Web | 6.1.0 en vivo: https://juanfeliperico369-stack.github.io/BicicletasUno/ (publicación 52934272448, en verde al segundo intento; ver § 4) |
| La rodada sola | https://juanfeliperico369-stack.github.io/BicicletasUno/?barra=1 |
| Android y computador | https://github.com/juanfeliperico369-stack/BicicletasUno/releases/tag/v6.1.0 |
| `/metro/` y `/descargas/JuegaEnCicla.apk` | Responden en la web |
| Teléfono real | **No se probó ninguna de las dos versiones** |
| Falla conocida sin arreglar | Una prueba vieja que GitHub no corre: § 5, punto 1 |
| Código sin subir | Ninguno en este repositorio |

La APK de la publicación es de prueba (`-debug`). El autor recibió aparte la firmada, el AAB para Google Play, el paquete de computador, el reporte, los documentos, la biblia con el código y las imágenes de la tienda.

## 2. Lo que hizo esta sesión

### 6.0.0 · PR 58 (`2c00b3b0`)

| Entrega | Dónde |
|---|---|
| **La rodada:** la ciclista recorre las 133 estaciones con un solo botón, mientras haces otra cosa | `src/js/99zz9b-rodada.js` |
| La rodada en ventana siempre visible (Chrome y Edge), en la barra de tareas y en `?barra=1` | `99zz9c-rodada-ventanas.js`, `tools/paquete-pc.mjs` |
| La rodada en la notificación de Android y en ventana flotante | `app/android/…/Rodada*.java`, `tools/rodada-android.mjs` |
| **El manubrio:** aro de velocidad, flecha de la ruta, Impulso, teclas K y B, y control de consola | `99zz9d-manubrio.js` |
| **Bajadas de barrio** (6) y **Tu marca** | `99zz9e-bajadas.js`, `99zz7-pistas.js` |
| Lo que faltaba de la auditoría: E‑012, E‑013, E‑016 y E‑022 | `docs/BITACORA.md` |
| Referencias de jugabilidad y reporte completo | `docs/archivo/REFERENCIAS-DE-JUGABILIDAD-2026-12-30.md`, `docs/REPORTE-COMPLETO-DEL-VIDEOJUEGO.md` |

### 6.1.0 · PR 59 (`9ed76c9f`)

| Entrega | Dónde |
|---|---|
| **Un solo mapa.** Se retiró la elección entre 3D, dibujado y pixel. Quedan «Detalle del valle» en Más y el ahorro de batería en la pausa | `99zz9a-mapa.js` |
| **La capa híbrida:** efectos dibujados, señales con volumen, tableros de pixel, vecinos con cuerpo, huellas y guacamayas | `src/3d/hibrido.js`, `99zz9f-signos.js`, `98p-efectos.js` |
| **Conversaciones con decisiones:** 8 vecinos y 7 clases de huella que quedan en el barrio | `99zz9g-charlas.js`, `contenido/guion/charlas.json` |
| **El plano:** mapa grande y radar nítidos, armados por pedazos | `99zz9h-plano.js` |
| Error corregido: la tecla K del Impulso también cambiaba el estilo del mundo | `99o-mundo3d-camaras.js` |
| Reglas, familias, decisiones técnicas y medidas del arte | `docs/BIBLIA-VISUAL.md` |

**Guardado:** sigue en `juegaencicla.v1`. Hay tres claves nuevas y opcionales: `rodada`, `marcas` y `charlas`. No se renombró ninguna. Un guardado en pixel pasa al valle único; uno en dibujado queda en ahorro.

**Se retiró a propósito:** el selector de mapas, el estilo Pixel World con su atajo de teclado y el botón de maqueta del mapa grande. No hay que recuperarlos.

## 3. Lo que hay que saber antes de tocarlo
- `hibrido.js` **lee** el estado del juego y no lo cambia. Las reglas van en `src/js`.
- El identificador de una conversación es lo que se guarda. No se cambia.
- Una huella nueva se escribe en dos sitios: `HUELLAS` (`99zz9g-charlas.js`) y `HUELLA` (`hibrido.js`).
- El ahorro es el mismo juego y es también el respaldo sin WebGL. Lo nuevo tiene que entenderse ahí.
- El HTML suelto solo trae el valle en plano; el 3D pesa unos 160 MB.

## 4. Lo que se comprobó

| Prueba | Con qué | Resultado |
|---|---|---|
| `tests/run.js`, `rodada.mjs`, `auditoria.mjs`, `sin-internet.mjs` y `prueba-gpt6-ciclorrutas.mjs` | 6.1.0, en GitHub | En verde |
| `mundo-unico.mjs` (nueva) y las cuatro partes de `encicla3d.mjs` | 6.1.0, en GitHub | En verde; la parte de la bici, al segundo intento |
| `tiendas-canchas.mjs` | 6.1.0, en GitHub y local | En verde |
| Recorrido de 2 km con CPU ×4 | 6.1.0, en GitHub | En verde: p95 de 31,4 y 26,5 ms, con límite de 50 |
| El mismo recorrido, local | 6.1.0 y 6.0.0 | Las dos rondan el límite: p95 promedio de 51,9 y 49,4 ms |
| Reglas de la notificación (`RodadaReglasTest`) | 6.0.0, local | En verde |
| Web en vivo | 6.1.0 | Carga el valle 3D con la capa híbrida, sin errores de página |
| `auditoria-antigravity.js` | 6.1.0, local | **Falla:** ver § 5, punto 1 |

**La publicación falló una vez.** En `bici3d.mjs`, el salto y el caballito dieron sus medidas correctas (47 cm y 26°), pero se agotaron las esperas, que son de reloj real (entre 5 y 8 segundos). La explicación más probable es una máquina lenta; no se demostró. La física de la bici no cambió en la 6.1.0. Se repitió solo esa parte, sin cambiar la prueba, y pasó.

## 5. Lo que debe verificar la IA central

1. **`tests/auditoria-antigravity.js` está rota desde la 6.1.0.** Llama a `JE.vistas.togglePixel`, que se retiró con el estilo pixel, y se detiene en su parte 3. No está en los flujos de GitHub, así que nada lo avisaba; se encontró al preparar esta entrega. Hay que quitarle lo del pixel y ver si lo que sigue pasa.
2. **Las esperas de `tests/bici3d.mjs`.** Conviene medirlas con el reloj del juego, como se hizo con la de física en el PR 55, para que una máquina lenta no frene otra publicación.
3. **En un teléfono real:** fluidez en cada nivel de detalle, las señales y los tableros a un brazo de distancia, la notificación y la ventana flotante en varias marcas, y el botón atrás.
4. **Un control de consola físico,** y los lanzadores de La rodada en un Windows y un Mac de verdad. Las pruebas usan un control simulado.
5. **Estaciones dentro de un edificio.** En el 3D, al menos una de Bello (la de índice 12) se ve metida en uno. Viene de antes y no se investigó; tampoco se contaron cuántas más hay.
6. **Las conversaciones en otros idiomas.** Están en español e inglés. En los otros ocho idiomas solo se tradujo la interfaz.
7. **Cuánto ayudan las huellas.** Sus valores se escogieron a criterio; no se han contrastado con jugadores.
8. **El arte contra el pedido del 25‑nov:** nada pintado en el suelo y una sola cámara. Se hizo con esa regla, pero falta otro par de ojos.

Desde la raíz, con Playwright disponible:

```bash
node tools/build.js
node tests/mundo-unico.mjs
node tests/rodada.mjs
node tests/encicla3d.mjs --solo-bici
node tests/auditoria-antigravity.js     # la que falla
```

## 6. Lo que falta

| Pendiente | De quién depende |
|---|---|
| Actividades en grupo personalizables y avatar más completo. **No se empezaron** | IA central |
| Más vecinos y decisiones encadenadas. **No se empezó** | IA central |
| Guardar en GitHub los secretos `ENCICLA_FIRMA_CLAVE` y `ENCICLA_FIRMA_PASS` | El titular |
| Copiar a `app/firma.json` la huella pública de la firma: `9cb030a91e981dbeb01e3490d0757278de5d394ead85237c36aab725078327fe` | IA central, después de lo anterior |
| Permiso para usar la marca, lista oficial de estaciones y horarios | La entidad y el titular |
| Cuenta de Google Play y prueba cerrada | El titular |
| Revisión de las traducciones por personas nativas | El titular |
| Decidir los PR abiertos 53 (auditoría externa) y 57 (relevo de reunión). Antes de unir el 57, el autor debe decidir si su contenido puede ser público | El autor |
| Repositorio privado, con uno público para la página y las descargas. **No se empezó** | El autor |
| Documentación, biblia, derechos, simulación económica y plan de lanzamiento de los otros proyectos. **No se empezó desde esta sesión** | IA central |
| Llevar a Run City el arreglo de las sombras (`RC_PLANO`). **No se empezó** | IA central, con permiso del autor |
| Subir `encicla-desarrollo` y `encicla-forma-de-trabajo` a MetroZero y Run City. Solo hay copias locales de esta sesión, que se pierden al cerrarla; se rehacen con `tools/skills-compartir.mjs` | IA central, con permiso del autor |

## 7. Para cerrar esta sesión
- Sus ramas ya unidas se pueden borrar: `claude/revolucion-179868934010621`, `claude/mundo-unico-1798692238`, `claude/entrega-cierre-179858876611987` y la de este documento, cuando esté en `main`. Esta sesión no tiene permiso para borrarlas.
- **No borres sin mirar** `claude/epic-darwin-sdneeh`: es de otra sesión y tiene cambios sin unir de la skill de Like Music.
- Los documentos privados no están en el repositorio. El autor los tiene, reunidos en un archivo de contexto para la auditoría.
- No queda ninguna tarea programada de esta sesión.
