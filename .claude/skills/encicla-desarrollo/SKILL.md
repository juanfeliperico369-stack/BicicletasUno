---
name: encicla-desarrollo
description: Cómo trabajar el código de Juega EnCicla y EnCicla 3D (BicicletasUno): estructura de un solo HTML sin librerías, módulos src/js y src/3d, compilación, comprobación rápida, pruebas largas solo cuando el autor las pide, APK por GitHub Actions y publicación protegida en gh-pages. Úsala siempre que leas, cambies, compiles o publiques EnCicla.
---
# EnCicla · desarrollo

## Mapa
- `src/js/NN-*.js`: el juego. Se concatenan en orden alfabético con `node tools/build.js` y salen en `dist/juega-encicla.html` (un solo HTML que funciona sin red). Las capas tardías (`9x-*.js`) envuelven las anteriores: `const _f = X.prototype.f; X.prototype.f = function () { … _f.call(this, …) }`.
- `src/3d/*.js`: la capa 3D (three.js de Run City). `node tools/build-3d.mjs` arma `dist/3d/` con el valle que vive en `src/3d/rc/` (módulos y paquetes con huellas; no se edita a mano). Una versión nueva del valle se trae con `node tools/traer-mundo.mjs --de <carpeta de Run City> --commit <sha>`.
- `contenido/guion/*.json`: textos y trama, embebidos como `GUION`.
- `motor-valle/` y `motor-city/`: los motores del mapa (no se editan los datos generados a mano).
- Guardado: `localStorage` `juegaencicla.v1`. Campos nuevos con valor por defecto; nunca renombrar.

## Comprobar rápido (lo normal)
1. `node tools/build.js` y, si tocaste el 3D, `node tools/build-3d.mjs`.
2. Sintaxis: `node -e "const fs=require('fs');for(const f of fs.readdirSync('src/js'))new (require('vm').Script)(fs.readFileSync('src/js/'+f,'utf8'))"` y `node --check --input-type=module < src/3d/<archivo>.js`.
3. Revisa que cada función nueva esté conectada (quién la llama, en qué orden carga el archivo).

## Pruebas largas (solo si el autor lo pide, o antes de publicar en main)
- `node tests/run.js` (180 comprobaciones) y `node tests/encicla3d.mjs [--solo-carreras|--solo-fisica|--solo-bici]`, `node tests/tiendas-canchas.mjs` (Playwright está en `/opt/node22/lib/node_modules`; usa `NODE_PATH`).

## Publicar
- Push a `main` → `.github/workflows/publicar.yml` compila, prueba y publica en `gh-pages` (conserva `/metro/`, `/descargas/` y `CNAME`). Si falla por tiempo en el servidor, relanza los trabajos fallidos; nunca fuerces una publicación en rojo.
- APK: `android.yml` y `android-3d.yml` por `workflow_dispatch` (o etiqueta `v*`); crean la release `v<versión>` con `JuegaEnCicla-…apk` y `EnCicla3D-…apk`.
- Versión: `src/js/00-core.js` (`JE.version`) y `app/android/app/build.gradle` (`versionCode`, `versionName`).

## Reglas
Un solo HTML, sin red ni librerías externas · español de Colombia, todo público · nada pintado en el suelo del mundo 3D · comentarios que explican el porqué, sin firmas de IA ni fechas de sesión · nunca subir llaves.
