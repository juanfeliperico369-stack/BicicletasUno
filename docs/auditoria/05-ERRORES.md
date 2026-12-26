# Errores

Gravedad: Crítico / Alto / Medio / Bajo. **C** comprobado, **D** deducido leyendo, **O** opinión.

## E-001 · La web publicada no tiene íconos: no funciona sin internet ni se instala — Alto · C
- **Pasos:** la rama `gh-pages` (despliegue de `ae07f4c`) no tiene `apple-touch-icon.png`, `compartir.png` ni `icons/`. `sw.js` los exige con `cache.addAll`; si uno falta, no se instala nada.
- **Prueba:** compilado sin íconos, al cortar la red la recarga falla. Con archivos en esas rutas, abre sin red.
- **Desde cuándo:** el despliegue `3533f5a3` (24-nov-2026) los borró.
- **Además:** sin imagen al compartir el enlace ni ícono en iPhone. **D:** quien instaló antes del 24-nov puede haberse quedado en una versión vieja, porque la nueva nunca termina de instalarse.
- **Causa:** `publicar.yml` corre `tools/build.js` pero no `tools/assets.js`, y publica con `rsync --delete`.
- **Arreglo:** añadir `node tools/assets.js` después de compilar (o versionar los íconos) y en «Comprobar salida web» exigir cada archivo de `FILES`.

## E-002 · Un guardado con un campo vacío deja el juego sin abrir — Crítico · C
- **Pasos:** una partida con `settings` vacío (`null`) se acepta al importar; al recargar, la portada se ve pero ningún botón responde, para siempre. Error: `Cannot read properties of null (reading 'big')`.
- **Archivo:** `src/js/00-core.js`, `merge()` y `valid()` (líneas 63–78).
- **Frecuencia:** rara, pero sin salida salvo borrar los datos del sitio o la app.
- **Arreglo:** en `merge`, ignorar valores de tipo distinto al original; si arrancar falla, ofrecer «Empezar de nuevo» guardando copia.

## E-003 · Un guardado ilegible se reemplaza en silencio — Alto · C
- `00-core.js:64`: `catch → this.def()`. El siguiente guardado escribe encima y no queda copia.
- **Arreglo:** copiar el texto a `juegaencicla.v1.roto` y avisar.

## E-004 · En festivos usa el horario del domingo; no hay servicio — Alto · C
- El juego da 8:00–16:00 el 25-dic y el 1-ene. Las [preguntas frecuentes oficiales](https://encicla.metropol.gov.co/preguntas-frecuentes/) (consultadas el 26-dic-2026) dicen que en festivos no hay servicio.
- **Archivo:** `69-calendario.js:53`. **Arreglo:** para `festivo`, sin préstamo, con mensaje claro y la bici propia disponible.

## E-005 · La bici eléctrica se presta 60 minutos; son 30 — Medio · C (lectura) / fuente oficial
- `82-prestamo.js:33,53` y `50-modes.js:225` usan 60 para todas. **Arreglo:** plazo según el tipo de bici.

## E-006 · «Donaciones: próximamente… podrás apoyar a EnCicla» — Alto · C
- Más → «Apoya la bici pública» (`65-extra.js:56`).
- Contradice que la versión EnCicla sea gratis, sin donaciones, y sugiere recaudo a nombre de una marca ajena. `docs/LANZAMIENTO-Y-COMUNIDAD.md:3` dice «sin donaciones».
- **Arreglo:** quitar ese recuadro.

## E-007 · «Propón tu estación» queda tapado por el menú — Medio · C
- Portada → «Campaña, niveles y más» → «Propón tu estación»: el mapa abre detrás y el menú sigue encima. Desde Escalafón sí funciona.
- `99zz8-campana.js:87`. **Arreglo:** `UI.closeModal()` antes de `PlanRed.abrir('propon')`.

## E-008 · El reto del día anuncia Ciclovía un sábado — Medio · C
- 26-dic (sábado): cierra vías «por Ciclovía». El calendario del propio juego la deja en domingos y festivos.
- `60-ui.js:146` la elige al azar. **Arreglo:** permitirla solo si `Cal.ciclovia(hoy)`.

## E-009 · Kilómetros guardados como texto rompen el Escalafón — Bajo · C
- `60-ui.js:103`, `.toFixed is not a function`. Se arregla con E-002.

## E-010 · Dos pestañas abiertas se pisan la partida — Medio · D
- No hay escucha del evento `storage`. Gana la última que guarde.

## E-011 · Botón atrás de Android sin manejar — Alto si se confirma · D
- No hay `backButton` ni `popstate`, y `app/package.json` no trae el complemento App. Probablemente cierra el juego a media partida. **Probar en un teléfono.**

## E-012 · En los primeros segundos la bici termina contra la orilla y un techo — Medio · C parcial
- En 14 s arrastrando desde Parque Norte: 3 golpes y 3 desatascos automáticos. El dibujo sobre el techo no lo verifiqué a fondo.

## E-013 · La bienvenida tapa la frase de Doña Luz; las metas tapan el nombre de la estación — Medio · C

## E-014 · El menú de pausa no cabe en 412×860 y en modo libre dice «práctica» — Bajo · C

## E-015 · En computador salen ayudas táctiles («Arrastra», pellizco) — Bajo · C

## E-016 · El 3D arranca en un potrero verde casi plano — Medio · C (dibujo por software)
- En Parque Norte, tras más de 75 s. En las calles el 3D se ve muy bien. **Arreglo:** empezar en una calle.

## E-017 · Textos sin traducir — Medio · C
- Ver `08-IDIOMAS.md`.

## E-018 · «Planea la red» se traba en una decisión que no se puede pagar — Medio · C
- **Pasos:** cada tres meses sale una decisión. En 5 de las 10, las dos opciones cuestan dinero. Si la caja no alcanza para ninguna, los botones solo avisan «Faltan… de presupuesto»; no hay botón para cerrar y tocar el fondo no cierra.
- **Prueba:** comprando camiones y equipos cada vez que alcanzaba, quedó trabado en el mes 57 (caja −7,4; opciones de $80 M y $20 M). La compra se automatizó con las mismas reglas de los botones.
- **Salida:** Escape en computador. En teléfono, **D:** solo cerrando la app o recargando.
- **Archivo:** `src/js/99zz4-planeacion.js`, `decidir()` y `paga()`.
- **Arreglo:** ofrecer siempre una opción sin costo («Aplazar») cuando no alcance.

## E-019 · Un nivel o capítulo abandonado se completa jugando otra cosa igual — Bajo · C (nivel), D (capítulo)
- **Pasos:** empezar el nivel 1 de El gran viaje, salir y jugar el mismo oficio y turno por fuera: el juego sigue contando esa partida como el nivel.
- **Archivo:** `src/js/99zz6-viaje.js`, envoltura de `Game.start` (solo suelta el nivel si cambia el oficio o el turno); patrón parecido en `99zz8-campana.js`.
- **Arreglo:** soltar el nivel o capítulo al salir al menú.

## E-020 · El «reto del día» no es el mismo para todos — Medio · C
- **Prueba:** el mismo día, una partida nueva (0 estrellas) recibió «Usuario» y una con 27 estrellas, «Limpieza».
- **Causa:** `src/js/60-ui.js:201`, `reto()` escoge entre los oficios que cada jugador tiene desbloqueados, y el turno depende de su avance. Las ventajas propias también entran en la ficha (**D**).
- **Efecto:** compartir la marca con «¿Me superas?» compara retos distintos.
- **Arreglo:** escoger oficio y turno solo con la fecha, entre una lista igual para todos, y jugar el reto sin ventajas.

## E-021 · En el celular, el mapa «Pixel» y el ritmo «arcade» quedan fuera de la pantalla — Medio · C
- **Pasos:** pestaña «Más».
- **Medido:** a 412×860, «Pixel» se ve 0 de 48 px, «arcade» 25 de 59 y «Dibujado» 53 de 73. A 360 px de ancho, «arcade» se ve 3 px. A 768 y 1280 px se ven completos. El contenedor recorta y no deja deslizar.
- **Matiz:** en el código hay otro botón que alterna Pixel dentro del juego (`99o-mundo3d-camaras.js:67`); no lo verifiqué en celular.
- **Arreglo:** permitir que esos grupos de botones pasen a una segunda línea, como el de velocidad.

## E-022 · Las frases de bienvenida de los oficios salen en español en los otros idiomas — Medio · C
- **Prueba:** en inglés quedan en español las frases de Santi, Don Jairo, Yuli, Kevin, Maryi, Doña Marta, Ing. Paola, Jhon, Wilson, Cata y Don Rubén, sus cargos, los botones «🎓 Con … (tutorial)», el crédito del mapa y el aviso de El Metro. La revisión automática de frases en español dio 40 restos (incluye algunos nombres propios).
- **Arreglo:** buscar la frase sin las comillas «», y añadir las filas que falten a `idiomas/`.

## E-023 · En la app de Android, exportar da texto pero importar pide un archivo — Bajo · D
- **Archivo:** `src/js/60-ui.js`, `exportSave()`: el aviso dice copiar el texto y luego «usa Importar con un archivo .json».
- **Arreglo:** permitir pegar el texto al importar.
