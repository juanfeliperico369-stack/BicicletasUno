# Código y arquitectura

**Segunda pasada:** un analizador (ESLint) sobre todo `src/js` unido, buscando claves repetidas, código inalcanzable y funciones reasignadas, dio un solo aviso, al parecer intencional. El código propio del 3D que se leyó (`mundo3d.js`, parte de `fisica3d.js` y `encicla3d.js`) está ordenado y bien comentado; no encontré fallas en él.

**Comprobado**
- Compila: `node tools/build.js` produce un HTML de 10,5 MB. `node --check` pasa en todos los `src/js`.
- `node tests/run.js`: salida 0, 193 ✓, 0 ✗. `node tests/encicla3d.mjs`: salida 0, todo en verde.
- Hay 319 sitios del tipo `const _x = X.fn` que guardan una función y la envuelven, sobre 134 funciones. Las más envueltas: `ModeUsuarioR.prototype.actions` ×18, `Ride.prototype.update` ×16, `Game.start` ×16, `Ride.prototype.drawGround` ×14, `UI.renderMas` ×13, `UI.result` ×9.
- `src/3d/rc/` pesa 178 MB y casi duplica `src/3d/motor/` (9 diferencias). La compilación usa `motor`; no encontré importaciones hacia `rc` (**Deducido** que sobra).
- El repositorio tiene 13.491 archivos y `.git` pesa 112 MB.

**Deducido**
- El resultado depende del orden alfabético de los archivos (`99zz`, `99zz9a`). Renombrar uno puede cambiar el juego sin error visible.
- Hay código reemplazado que sigue ahí: el botón Jugar define introducción y creación de personaje en `60-ui.js:27`, y `98n-abierto.js:22` lo sustituye por el modo libre.
- Dos pestañas: se escribe el guardado completo y nada escucha cambios de la otra (E-010).

## Qué comprueban las pruebas y qué no
| Comprueban | Dejan pasar |
|---|---|
| Que el bot juegue sin errores de JavaScript (`90-bot.js:38`) | Que los turnos se puedan ganar: Carrera 0/4, Apoyo 1/4 y Usuario 3/5 aprobados, y la prueba pasa. No prueba que sean imposibles: puede ser el bot |
| Mediana de cuadro menor de 40 ms a 4× en un turno | Procesadores más lentos, arranque, memoria |
| Seis minijuegos completados por el bot | Que se entiendan con los dedos |
| Multijugador con tres «aparatos» en un navegador | Redes reales |
| — | El modo sin internet (no hay ninguna prueba: por eso pasó E-001) |
| — | Guardados dañados |

## Cómo mantenerlo (propuesta)
1. Congelar capas nuevas: lo nuevo entra en su módulo, no envolviendo.
2. Unir primero `Ride.update`, `Ride.drawGround` y `Game.start`, con las pruebas como red.
3. Borrar `src/3d/rc/` tras confirmarlo, y sacar del repositorio lo que no sea de este juego (`motor-city/`, 50 MB) si no se usa.
4. Añadir a las pruebas: servidor con sin internet, guardados rotos y que cada turno sea ganable.
