# Juega EnCicla · reporte completo del videojuego

**Versión 6.0.0 · 31 de diciembre de 2026 · Autor: Juan Felipe Rico Vieira**

Demostración independiente y no oficial sobre la bicicleta pública del Valle de Aburrá. Gratis, sin anuncios, compras, cuentas ni recolección de datos.

## 1. En una página

Juega EnCicla es un arcade sobre la gente que hace funcionar la bici pública. Se empieza prestando una bicicleta y se llega a dirigir el sistema entero, en un mapa del valle hecho con datos abiertos, de Caldas a Barbosa. Es un solo juego con tres maneras de verlo: **3D, dibujado y pixel**. Se cambia en la portada o en plena partida.

| En cifras | |
|---|---|
| Oficios y turnos | 12 y 22 |
| Campaña | 12 capítulos, tres orígenes y tres finales |
| El gran viaje | 100 niveles y 100 premios |
| Estaciones y lugares reales | 133 (ubicación aproximada por barrio) y 45 |
| Pistas | 5 del valle, 6 bajadas de barrio y las que cree cada jugador |
| Logros | 76 |
| Idiomas de la interfaz | 10 |
| Plataformas | Web, Android 6 o superior, Windows, Mac y Linux |

## 2. Lo nuevo de la 6.0

### La rodada: jugar mientras haces otra cosa
Tu ciclista cruza el valle de sur a norte, estación por estación, en una franja delgada. **Un solo toque** salta el hueco o el charco, o le timbra a quien se atraviesa: el juego sabe cuál toca. Si no haces nada, ella se cuida sola y sigue despacio.

| Dónde se juega | Cómo |
|---|---|
| Computador, sobre la barra de tareas | «La rodada» en la portada y luego el pin. Queda encima de las demás ventanas en Chrome y Edge; en los otros navegadores se abre una ventana pequeña abajo |
| Computador, sin abrir el juego | «La rodada en Windows» o «en Mac», en el paquete descargable |
| Android, en las notificaciones | «Jugar en las notificaciones»: el dibujo y el botón van dentro del aviso |
| Android, en ventana flotante | Desde La rodada o desde la pausa |
| iPhone | Solo dentro del juego: el sistema no permite lo demás |

- Se encuentran **16 hallazgos** en cuatro rarezas, de la guayaba a la campana de tranvía.
- Las hojas compran cuatro mejoras: Piernas, Canasta, Termo y Parche.
- Todo es la misma partida: las hojas sirven en el resto del juego, con un tope de 60 al día para que nadie sienta que tiene que quedarse.
- No llama a nadie: la notificación solo existe si la persona la enciende, y se quita ahí mismo.

### El manubrio
El control muestra lo que antes estaba regado por la pantalla. **La barra gira con la bici, el aro es la velocidad y la flecha de afuera es la ruta.** Se puede arrastrar ahí o en cualquier parte.
- **Impulso:** se carga yendo por la ciclorruta, timbrando a quien cruza, con hojas y trucos. Se sostiene para correr más; un choque quita la mitad. Premia rodar bien.
- **Frenar:** se sostiene hasta parar. En el mapa 3D se frena con el control de siempre, y de lado derrapa.
- Las demás opciones quedan guardadas en un solo botón.
- También se juega con teclado y con **control de consola**, incluidos los menús.

### Bajadas de barrio y Tu marca
Seis descensos por calles y pendientes reales, contra el reloj, con bronce, plata y oro.

| Bajada | Desnivel |
|---|---|
| Santo Domingo a Acevedo | 417 m |
| Manrique a Prado | 322 m |
| La Aurora a Robledo | 317 m |
| El Escobero a Envigado | 238 m |
| Enciso a Buenos Aires | 161 m |
| San Javier a la 80 | 151 m |

En cualquier pista queda guardado tu mejor recorrido. La siguiente vez rueda a tu lado, y en cada punto dice cuánto le ganas o le debes.

## 3. Todo lo que se puede jugar

- **Mundo libre:** el valle abierto desde el principio. Préstamo con las reglas reales, misiones del día, comida y bebida, estado físico, canchas, ventas, fotos, 45 postales, Metro, tranvía y cables, y el calendario de la ciudad.
- **El escalafón:** Usuario, Anfitrión, Mecánico, Bodega, Apoyo, Pausas Activas, Limpieza, Técnico, Rescate, Balance, Monitoreo y Supervisor. Cada turno tiene tres metas y sus minijuegos.
- **Campaña «La libreta de Amparo»:** viñetas, cinemáticas y decisiones que cambian el final.
- **El gran viaje:** 100 niveles en cinco temporadas.
- **Planea la red y Propón tu estación:** un simulador del sistema y una consulta ciudadana que no recoge datos.
- **Guía de estaciones:** Santi te acompaña y te cuenta cada una.
- **Tus carreras:** un editor sobre las calles reales, con código para compartir.
- **Run EnCicla, la ciclorruta con giros, el freerun de la Comuna 13 y la ruta a Guatapé.**
- **Turismo por el valle, agenda y reto del día.**
- **Con amigos:** hasta cuatro, sin servidor, con código o QR; por Bluetooth en Android.

Nada es obligatorio: ni la historia ni el tutorial bloquean, y de cualquier modo se sale cuando se quiera.

## 4. El mundo
Calles, ciclorrutas, río, relieve, barrios y transporte salen de datos abiertos (Overture Maps y OpenStreetMap, relieve SRTM y capas oficiales). La pendiente cuenta: en subida cuesta y en bajada hay que frenar. En el mapa 3D, la luz, las nubes, las sombras, los reflejos y la lluvia se calculan en el momento, sin fotos ni texturas de terceros.

## 5. El arte y el sonido
Dibujo propio: tinta azul de noche, verde de la bici y los colores de la tarde sobre las montañas. Los hallazgos y la ciclista de La rodada se dibujaron punto por punto para el juego. La música y los efectos los compone el código. Las letras tienen licencia abierta (OFL) y están en los créditos.

## 6. Accesibilidad
Letra grande, alto contraste, modo para daltonismo, menos movimiento, tres ritmos de juego, lado y tamaño de los controles, y botones de 44 px o más.

## 7. Cómo está hecho
- **Juego:** 118 archivos de JavaScript sin librerías, unidos en un solo HTML de 11,2 MB que abre sin internet.
- **Mapa 3D:** motor propio sobre Three.js, incluido en el proyecto.
- **Android:** Capacitor y Java. La notificación tiene sus propias reglas en Java, y lo que se gana ahí pasa a la partida cuando se abre el juego.
- **Guardado:** en el aparato, con exportar e importar. Las partidas de versiones anteriores sirven igual.

## 8. Qué se comprobó

| Prueba | Qué mira |
|---|---|
| `tests/run.js` | Reglas, partidas con el bot, interfaz, idiomas, rendimiento y salas de tres |
| `tests/rodada.mjs` | La rodada, sus ventanas, el manubrio, el control de consola y Tu marca (37 comprobaciones) |
| `tests/encicla3d.mjs` | El mapa 3D, la física, la bici y las carreras |
| `tests/tiendas-canchas.mjs`, `auditoria.mjs`, `sin-internet.mjs` | Ventas y canchas, los arreglos de la auditoría y la web sin conexión |
| `RodadaReglasTest` | Las reglas de la notificación en Android |

Si una falla, no se publica.

**Lo que no se ha podido comprobar aquí:** la notificación y la ventana flotante en un teléfono de verdad, un control de consola físico, las ventanas en un Windows y un Mac reales, y el multijugador entre redes distintas.

## 9. Estado y lo que falta

| Asunto | Estado |
|---|---|
| Juego, web, Android y computador | Completado |
| Auditoría externa de la 5.0.1 | Completado |
| Probar en varios teléfonos | No completado: necesita aparatos reales |
| Lista oficial de las 133 estaciones | Espera datos oficiales |
| Permiso escrito para el nombre y la marca | Espera respuesta |
| Cuenta de Google Play y prueba cerrada con 12 personas | No completado: depende del titular |
| Firma de las APK desde GitHub | En proceso: falta guardar dos secretos |
| Revisión de los idiomas por personas nativas | No completado |
| Actividades en grupo personalizables y avatar más completo | No completado: siguiente fase |

## 10. Dónde está cada cosa
- **Jugar:** https://juanfeliperico369-stack.github.io/BicicletasUno/
- **La rodada sola:** https://juanfeliperico369-stack.github.io/BicicletasUno/?barra=1
- **Descargas:** https://github.com/juanfeliperico369-stack/BicicletasUno/releases/latest
- **Reglas y plan:** `docs/BIBLIA-ENCICLA.md` · **ficha técnica:** `docs/FICHA-TECNICA-ENCICLA.md` · **historia:** `docs/HISTORIA-LA-LIBRETA-DE-AMPARO.md` · **derechos:** `AVISO-LEGAL.md`
