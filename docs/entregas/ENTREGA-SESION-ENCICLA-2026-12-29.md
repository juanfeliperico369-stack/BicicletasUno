# Entrega de cierre · sesión de apoyo «EnCicla»

**29‑dic‑2026.** Para la IA central del proyecto: qué hizo esta sesión, dónde quedó, qué se comprobó y qué falta. La sesión para aquí; no deja nada a medias ni sin subir. El `main` revisado es `4e542342` (5.1.0).

**Este documento es un registro, no manda.** Las reglas y lo que falta están en `docs/BIBLIA-ENCICLA.md`.

## 1. Lo que entregó, y cómo está hoy en `main`

| Entrega | Llegó en | Dónde está | Hoy en `main` |
|---|---|---|---|
| Biblia del juego y su herramienta | PR #38 (`b371c81a`) | `docs/BIBLIA-ENCICLA.md`, `tools/biblia.mjs` | Siguen, cambiadas después por otra sesión |
| Bici de mundo abierto en el mapa 3D: pedalear a toques, salto de conejo, caballito, derrape y caídas suaves que se pueden apagar | PR #44 (`e70cd929`, 3.20.0) | `src/3d/bici3d.js`, `src/3d/motor/comun/bici/pedaleo.js` | Sigue; `bici3d.js` se mejoró en la 4.1.1 y la 5.0.1 |
| 42 ventas inventadas en los parques, que devuelven energía por hojas | PR #44 | `src/js/99zz3-tiendas.js` | Sigue; la 4.0.0 le sumó el agua |
| Canchas jugables: tanda de cobros en las canchas del mapa y modo «La Tanda del Barrio», con tres niveles | PR #44 | `src/js/99zz4-canchas.js` | Igual a como se entregó |
| Carretas de las ventas en el mapa 3D | PR #44 | `src/3d/actores.js` (`ventas`, `_ventas`) | El código sigue; cómo se ve en la 5.1.0, por verificar |
| Comprobación de la firma de las APK | PR #44 | `tools/firma-apk.mjs`, `app/firma.json`, `android.yml` | Igual; corre en cada APK, con la huella todavía vacía |
| Pruebas de las ventas, las canchas y la bici | PR #44 | `tests/tiendas-canchas.mjs`, `tests/bici3d.mjs` | Siguen; `bici3d.mjs` se ajustó después |

- La bici parte de una entrega de Run City; aquí se conectó, se corrigió y se probó.
- **Guardado:** dos claves nuevas y opcionales, `tiendas` y `canchas`, dentro de `juegaencicla.v1`. No se cambió ni se renombró ninguna anterior.
- **Descartado a propósito:** la primera versión del mundo 3D (`src/3d/rc/`, `tools/traer-mundo.mjs`). Otra sesión hizo lo mismo a la vez; quedó una sola, `src/3d/motor`. No hay que recuperarla.
- **Otros repositorios:** esta sesión no hizo cambios en ninguno.

## 2. Lo que se comprobó, y con qué versión

Todo es de la **3.20.0** (25‑dic). Esta sesión **no** ha probado la 4.x ni la 5.x.

| Prueba | Resultado |
|---|---|
| Pruebas y publicación en GitHub | En verde |
| `node tests/run.js --n=30`, local | Una falla: la fluidez del mapa, con otras pruebas corriendo a la vez. Medida aparte dio 33 ms de mediana (límite: 40), igual o mejor que la 3.19.0 |
| `node tests/tiendas-canchas.mjs` | En verde |
| `node tests/encicla3d.mjs --solo-bici` y `--solo-carreras` | En verde |
| `node tests/encicla3d.mjs --solo-fisica` | Una falla en la reja con la máquina cargada (la bici no la atravesó); repetida sola, en verde |
| Teléfono real | **No se probó** |

Balance de las canchas, simulado: un jugador bueno gana el 99 % en el nivel 1 y el 80 % en el 3; uno novato, el 82 % y el 41 %. No se ha contrastado con personas.

## 3. Lo que debe verificar la IA central

1. **Ventas y bebida de la estación.** Con una venta al lado debe salir «Tomar algo» y no también «Bebida». Se escribió en la 3.20.0, pero ninguna prueba automática lo cubre.
2. **Ventas y agua.** La 4.0.0 cambió cuándo se puede comprar. Revisar que los precios y lo que devuelve cada producto sigan equilibrados.
3. **Carretas en el mapa 3D.** Mirar que cada venta tenga su carreta en el andén y su nombre encima.
4. **Canchas en los tres mapas** (3D, dibujado y pixel): que el balón se vea y el botón «Jugar» aparezca. En la 3.20.0 no existía la vista pixel como parte de un solo juego.
5. **Textos en inglés.** Se escribieron solo en español y otra sesión los tradujo en parte (`contenido/idiomas/`). Una búsqueda literal no encontró ahí «Tomar algo», «la casa invita», «Seguir pedaleando» ni «Reta a»: comprobar en el juego si salen en español.
6. **Bici con el dedo, en un teléfono real:** dos dedos a la vez, derrape y caballito.

Rápido, desde la raíz:

```bash
node tools/build.js && node tools/build-3d.mjs
node tests/tiendas-canchas.mjs
node tests/encicla3d.mjs --solo-bici
```

## 4. Lo que falta

| Pendiente | De quién depende |
|---|---|
| Llave de firma: secretos `ENCICLA_FIRMA_CLAVE` y `ENCICLA_FIRMA_PASS`. La APK de la 5.1.0 todavía sale como `debug` | El titular |
| Tras la primera APK firmada, copiar su huella pública a `app/firma.json`. Hasta entonces la comprobación no bloquea nada | La IA central |
| Actividades en grupo personalizables. Esta sesión no las empezó | La IA central; ver si la 4.x o la 5.x ya las cubre |
| Avatar más completo. Esta sesión no lo empezó | La IA central; ver si la 4.x o la 5.x ya lo cubre |
| Lista oficial de estaciones: en la 3.20.0 estaban ubicadas por barrio | Datos oficiales |

## 5. Para cerrar esta sesión

- Todo lo de esta sesión está en `main`, salvo este documento, que está en la rama `claude/great-meitner-ari2r3`.
- Esa rama se puede borrar cuando este documento esté en `main`.
- No queda ningún PR, tarea programada ni publicación pendiente de esta sesión.
