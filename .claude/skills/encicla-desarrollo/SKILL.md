---
name: encicla-desarrollo
description: Cómo trabajar el código de Juega EnCicla (BicicletasUno), un solo juego en un solo valle híbrido (3D, dibujo, vector, pixel y texto): estructura de un solo HTML sin librerías, módulos src/js y src/3d, compilación, comprobación rápida, pruebas largas solo cuando el autor las pide, APK por GitHub Actions y publicación protegida en gh-pages. Úsala siempre que leas, cambies, compiles o publiques EnCicla.
---
# EnCicla · desarrollo

## Mapa
- `src/js/NN-*.js`: el juego. Se concatenan en orden alfabético con `node tools/build.js` y salen en `dist/juega-encicla.html` (un solo HTML que funciona sin red). Las capas tardías (`9x-*.js`) envuelven las anteriores: `const _f = X.prototype.f; X.prototype.f = function () { … _f.call(this, …) }`.
- `src/3d/*.js`: la capa 3D de EnCicla. `src/3d/motor/`: el motor 3D propio (three.js, el valle, los modelos y los datos; nació en Run City, ver `ORIGEN.json`). Es una opción del mapa, no otra edición: `src/js/99zz9a-mapa.js` la escoge, la descarga y la cambia en plena partida; la capa pregunta `E3D.elegido()` y, si no le toca, deja pasar al original. `node tools/build.js` la pone en `dist/web/`. Para traer mejoras de Run City: `node tools/motor-3d-traer.mjs <carpeta-de-run-city>`.
- `contenido/guion/*.json`: textos y trama, embebidos como `GUION`.
- `motor-valle/` y `motor-city/`: los motores del mapa (no se editan los datos generados a mano).
- Guardado: `localStorage` `juegaencicla.v1`. Campos nuevos con valor por defecto; nunca renombrar.

## Comprobar rápido (lo normal)
1. `node tools/build.js` (todo el juego, con el 3D; `--sin-3d` para no ponerlo).
2. Sintaxis: `node -e "const fs=require('fs');for(const f of fs.readdirSync('src/js'))new (require('vm').Script)(fs.readFileSync('src/js/'+f,'utf8'))"` y `node --check --input-type=module < src/3d/<archivo>.js`.
3. Revisa que cada función nueva esté conectada (quién la llama, en qué orden carga el archivo).

## Pruebas largas (solo si el autor lo pide, o antes de publicar en main)
- `node tests/run.js` (180 comprobaciones) y `node tests/encicla3d.mjs [--solo-mapa|--solo-fisica|--solo-bici|--solo-carreras]` (Playwright está en `/opt/node22/lib/node_modules`; usa `NODE_PATH`).

## Publicar
- Push a `main` → `.github/workflows/publicar.yml` compila, prueba y publica en `gh-pages` (conserva `/metro/`, `/descargas/` y `CNAME`). Si falla por tiempo en el servidor, relanza los trabajos fallidos; nunca fuerces una publicación en rojo.
- App y paquete de computador: `android.yml` por `workflow_dispatch` (o etiqueta `v*`); crea la release `v<versión>` con `JuegaEnCicla-…apk` y el ZIP. `node tools/app.mjs` arma `app/www`; `node tools/paquete-pc.mjs`, el ZIP (necesita esbuild).
- Versión: `src/js/00-core.js` (`JE.version`) y `app/android/app/build.gradle` (`versionCode`, `versionName`).

## Reglas
Un solo juego y un solo guardado: un solo mapa: lo nuevo entra con la técnica que le toca (`docs/BIBLIA-VISUAL.md`) y se entiende también en ahorro · Un solo HTML, sin red ni librerías externas · español de Colombia, todo público · nada pintado en el suelo del mundo 3D · comentarios que explican el porqué, sin firmas de IA ni fechas de sesión · nunca subir llaves.
