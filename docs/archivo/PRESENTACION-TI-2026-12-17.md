# Juega EnCicla y EnCicla 3D

Documento técnico de evaluación para el equipo de TI. Corte del 17 de diciembre de 2026. Repositorio [BicicletasUno](https://github.com/juanfeliperico369-stack/BicicletasUno), versión de la rama principal 3.17.1, revisión `306744c` anterior a este documento. Preparado a partir del código y de la presentación del 16 de diciembre. Las dos ediciones son una demostración independiente presentada al sistema EnCicla, sin que este documento presuponga aprobación institucional.

## 1. Qué se entrega para evaluación

| Componente | Localización | Función |
| --- | --- | --- |
| Juego original | `src/`, `tools/build.js`, `dist/juega-encicla.html` | Una página HTML autónoma con reglas, interfaz, arte y datos incorporados. El guardado local usa `juegaencicla.v1`. |
| Edición 3D | `src/3d/`, `tools/build-3d.mjs`, `dist/3d/` | Conserva la experiencia base y agrega módulos WebGL y sectores del valle. Fija la fuente de Run-City en `src/3d/run-city.json` al commit `5ee823da29617594ce452cc1670bd44e6e546fe7`. |
| Android | `app/`, `app/android/` | Proyecto Capacitor y puente Android para Bluetooth clásico. Los APK de GitHub son compilaciones de depuración. |
| Publicación web | Rama `gh-pages` | [Original](https://juanfeliperico369-stack.github.io/BicicletasUno/) y [3D](https://juanfeliperico369-stack.github.io/BicicletasUno/3d/). |
| Pruebas y operación | `tests/`, `docs/GUIA.md`, `docs/BITACORA.md`, `SECURITY.md` | Pruebas de regresión, especificación de datos, historial y estado de seguridad. |

La obra propone nueve oficios y 27 turnos progresivos, modos libres, minijuegos de operación, ciudad explorables y actividades compartidas. La información en pantalla que parece operativa o institucional debe revisarse con responsables del sistema antes de publicación oficial. El mapa es una interpretación lúdica basada en datos geográficos de distintas procedencias. Las estaciones, horarios y métricas del simulador pueden ser aproximados o ficticios.

## 2. Reproducción y entradas

```bash
node tools/build.js
node tests/run.js --n=100
```

La compilación produce el HTML original y el paquete web. Para la edición 3D se requiere un checkout de Run-City en la revisión fijada, ubicado según `tools/build-3d.mjs`. Ejecutar después `node tools/build-3d.mjs` y `node tests/encicla3d.mjs`. Consultar la guía antes de regenerar cartografía, porque el proceso usa dependencias de Python y fuentes externas. Un archivo HTML abierto desde disco sirve para la edición original; la edición 3D publicada depende de sus módulos y sectores, descargados y guardados de forma progresiva. No considerar que una instalación nueva contiene sin conexión todo el valle sin verificar su caché.

El Android se construye en `app/` y sus flujos están en `.github/workflows/android.yml` y `android-3d.yml`. La tienda necesita AAB de publicación, firma de larga duración, cuenta y declaraciones revisadas. El APK de depuración sirve para pruebas, no como artefacto de lanzamiento comercial. La firma cambia entre algunas versiones anteriores, de modo que una actualización directa puede fallar. Registrar certificado y plan de migración antes de distribuir otra versión.

## 3. Arquitectura de uso y límites comprobables

- La edición original concatena archivos `src/js/` e incorpora datos del mapa en el HTML. Conserva partidas en el almacenamiento local y permite exportar e importar según las funciones del juego. No se necesita un servidor para la partida individual.
- La edición 3D añade módulos JavaScript, Three.js empaquetado y sectores de ciudad con carga gradual. Usa el mismo guardado base. Su compatibilidad y velocidad dependen del navegador, WebGL y dispositivo.
- Las salas usan WebRTC. En una red Wi-Fi común se intercambian códigos de oferta y respuesta y el teléfono anfitrión coordina hasta tres invitados. Entre redes distintas el código apunta a STUN público y algunas topologías requieren TURN, aún pendiente. `BroadcastChannel` permite respaldo entre contextos del mismo origen, sin sustituir la prueba entre teléfonos.
- Bluetooth usa un plugin nativo Android y emparejamiento. La página web no ofrece ese transporte. iOS y consolas requieren portabilidad, pruebas y publicación propias. No hay aplicación iOS ni experiencia de consola verificada en este corte.
- Para mostrar noticias, vacantes o actividades actualizadas no existe un editor institucional integrado ni un servicio editorial de producción. La actualización de datos requiere construir flujo de revisión, caducidad y publicación. Una red social con perfiles o mensajes entre usuarios sería una función nueva y exigiría diseño, moderación, seguridad y gobierno de datos.

## 4. Fuentes, permisos y mantenimiento

Inventariar estaciones con identificador, latitud, longitud, capacidad, modalidad, horario, fotografía autorizada, vigencia y fuente. Contrastar en campo una muestra y registrar discrepancias con quien suministre el dato. La cartografía deriva de OSM/Overture, capas locales y datos de relieve. Para cada capa TI debe comprobar licencia, atribución, restricciones de redistribución y fecha antes de integrarla a un canal institucional. Ver `docs/GUIA.md` y los generadores `motor-valle/geo/`.

Los derechos del código, guion, imágenes, nombres, marcas y material de terceros se examinan por componente. El trabajo del creador empleó herramientas de IA de pago junto con decisiones de concepto, selección y revisión humanas. El historial de Git y la documentación previa preservan esa procedencia. Para un examen de seguridad, revisar imports, licencias, dependencias, procesos de compilación y permisos Android sobre una copia del repositorio. Evitar subir llaves o datos personales al repositorio. No hay analítica institucional, panel de moderación o respuesta operativa a incidentes configurados para una red social.

## 5. Acta corta de evaluación solicitada a TI

| Pregunta | Evidencia que TI puede producir | Criterio de aceptación del piloto |
| --- | --- | --- |
| ¿Corre en dispositivos objetivo? | Modelo, Android/WebView, memoria, FPS y tiempo de carga en una ruta de 10 minutos en ambas ediciones | Ruta completada sin cierre, pérdida de partida ni bloqueo del control. Definir umbral de FPS con el equipo. |
| ¿Qué tan fieles son estaciones y actividades? | Lista comparada con inventario oficial y muestras de campo | Discrepancias anotadas y fuente responsable de cada corrección. |
| ¿Sirve la conectividad prometida? | Matriz Wi-Fi local, redes distintas y Bluetooth en dos o más teléfonos | Cada modo reproducido con invitación, partida, desconexión y recuperación. |
| ¿Puede mantenerse? | Construcción limpia desde el commit, lista de dependencias, tiempos y responsables | Persona nueva reproduce Original y 3D con la documentación. |
| ¿Puede publicarse como iniciativa institucional? | Evaluación de derechos, marca, licencias, accesibilidad, privacidad y firma de aplicación | Documento de acuerdos y responsable de cada aprobación. |

## 6. Carpeta de lectura para TI

`README.md` → este documento → `docs/GUIA.md` → `docs/BITACORA.md` → `docs/PLAY_STORE.md` → `SECURITY.md` → `src/3d/run-city.json` → pruebas del repositorio. Para una entrega formal conviene registrar commit exacto, SHA-256 de los binarios, lista de dependencias y fecha de cada prueba. La revisión del código puede empezar con acceso al repositorio y un inventario acotado de dudas, mientras las condiciones de uso y colaboración se plasman por escrito.
