# Rendimiento

**Máquina:** nube, 2 núcleos, 7 GB, sin tarjeta gráfica, Chrome con dibujo por software, pantalla 412×860 a densidad 2,625 (el juego la topa en 2). **No es un teléfono:** sirve para comparar, no para prometer cifras. 4× y 6× = procesador frenado.

## Cuadros al manejar 8 s (milisegundos: mediana / percentil 95)
| Mapa | 1× | 4× | 6× |
|---|---|---|---|
| Dibujado | 16,7 / 16,7 | 16,8 / 50,1 (máx. 83) | **66,8 / 100,1** (≈15 por segundo) |
| Pixel | 16,7 / 16,8 | 16,7 / 16,8 (máx. 233) | 33,3 / 66,7 (máx. 450) |
| 3D | sin medición fiable | | |

## Arranque (servidor local)
| Freno | Se ve la portada | Responden los botones |
|---|---|---|
| 1× | 0,3 s | 2,0 s |
| 4× | 1,4 s | 7,1 s |
| 6× | 2,2 s | **10,8 s** |

- **Peso:** `index.html` 11,06 MB (unos 7,1 MB comprimido; en 4G lento, unos 35 s, calculado).
- **3D:** unas 106 peticiones y 5 MB al aparecer.
- **Memoria:** 200–320 MB recién cargado, antes de limpiar; 44 MB en portada y 50–57 MB jugando, estable en 5 rondas de 90 s. No se probó 20 minutos ni el consumo de batería.
- **Ya hay algo bien hecho:** la calidad baja sola si el equipo no da abasto (`88-camara.js`, `97-motor30.js`).

## Cinco cuellos probables (causa **Deducida**; las ganancias son **estimaciones sin medir**)
1. Un solo HTML de 11 MB con datos en base64 que se interpretan al abrir. Separarlos: arranque quizá 30–50 % menor.
2. El mapa se genera al arrancar en el hilo principal. Guardarlo o hacerlo en segundo plano: botones activos varios segundos antes.
3. El suelo del mapa dibujado a 6×. Guardar trozos ya dibujados o topar la densidad en 1,5 para equipos modestos.
4. El tablero se rehace seguido (las metas, 8 veces en 3 s). Menos tirones y toques perdidos.
5. 16 capas en `Ride.update` y 14 en `drawGround`. Ganancia probablemente pequeña; el beneficio es de mantenimiento.

## Segunda pasada: pantallas
36 pantallas en 320×568, 412×860, 740×360 y 1280×720: sin errores ni textos salidos (C). La comprobación automática no detectó botones recortados dentro de su grupo; esos se hallaron mirando la captura (E-021). Hay 21 textos por debajo de 12 px.

## Cómo repetir
`node tools/build.js`, servir `dist/web`, abrir en Chromium con Playwright a 412×860, frenar con `Emulation.setCPUThrottlingRate`, medir intervalos de `requestAnimationFrame` durante 8 s manejando y leer `JE.arranque`.
