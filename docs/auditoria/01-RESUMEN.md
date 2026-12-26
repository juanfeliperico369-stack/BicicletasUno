# Resumen

## Veredicto
Juega EnCicla es un juego con identidad propia, mucho contenido y un valle reconocible: está por encima de lo que suele hacer un aficionado. **Todavía no está para mostrarlo sin acompañarlo ni para publicarlo en tienda:** la web publicada no se puede guardar para usar sin internet, un guardado dañado puede dejarlo sin abrir, y enseña mal dos reglas del servicio real. Lo más urgente es poco trabajo; lo más costoso es ordenar el código y guiar al jugador nuevo.

**Las 193 comprobaciones de `tests/run.js` y la batería del 3D pasaron en verde, y aun así estas fallas existen.**

## Notas (0 a 10; 5 = aficionado correcto, 7 = publicable, 9 = compite con los mejores)
Varias se apoyan en lectura parcial (ver `00-ESTADO.md`).

| Área | Nota | Por qué | Para subir un punto |
|---|---|---|---|
| Código | 4 | Funciones envueltas capa sobre capa (319 sitios); orden según el nombre del archivo | Unir las capas de `Ride`, `Game` y `UI` |
| Rendimiento | 5 | Fluido sin limitar el procesador; unos 15 cuadros por segundo a 6× y 11 s hasta responder | Sacar los datos del HTML y medir en teléfono |
| Estabilidad | 5 | Sin errores al navegar, pero un guardado dañado lo bloquea | Validar el guardado y tener copia |
| Jugabilidad | 6 | Mucho que hacer; el primer minuto no enseña a prestar una bici | Primer viaje guiado |
| Mecánicas | 6 | Manejo con peso, pendiente y lluvia; mucha repetición en los 100 niveles | Menos niveles, más distintos |
| Verosimilitud | 7 | Horarios exactos y honestidad sobre lo supuesto; falla en festivos y e-bike | Corregir las dos y cargar la lista oficial |
| Historia | 7 | La libreta de Amparo tiene voz y tema propios | Que las decisiones pesen más (no verificado a fondo) |
| Idiomas | 5 | Diez en la interfaz, con restos en español e inglés mezclados | Cerrar los textos sueltos y revisión nativa |
| Arte | 7 | Portada y cinemáticas muy buenas; el mapa pixel baja el conjunto | Unificar o retirar el pixel |
| Sonido | sin nota | No se pudo oír | |
| Interfaz | 5 | Menús limpios, pero en el celular hay opciones recortadas; fichas diminutas e íconos sin explicar | Arreglar los recortes, agrandar y rotular |
| Accesibilidad | 5 | Tiene contraste alto, daltonismo, texto grande y ritmo; quedan letras de 9 a 11 px | Mínimo de 12–14 px y prueba con TalkBack |
| Seguridad | 6 | Sin servidor ni rastreo; falta validar lo importado | Validar todo lo que se importa |
| Documentación | 6 | Abundante y franca; pesada, repetida y a veces desfasada | Una sola fuente corta |
| Potencial | 7 | El simulador, la consulta y el mapa del valle son raros de encontrar juntos | Datos reales y aval |

## Lo mejor
1. La identidad: portada, color, ambiente del valle y del calendario.
2. Sin servidor, cuentas, anuncios ni rastreo; la privacidad está bien explicada.
3. La red entre jugadores limita tamaños y limpia nombres (`70-net.js`).
4. El mapa 3D en la calle: el más fuerte de los tres.
5. La honestidad de los documentos sobre lo que no está comprobado.

## Lo peor
1. Web sin íconos desde el 24-nov: no hay modo sin internet ni instalación (E-001).
2. Un guardado dañado deja el juego sin abrir (E-002).
3. Un guardado ilegible se reemplaza por uno nuevo sin avisar (E-003).
4. En festivos el juego anuncia servicio que no existe (E-004).
5. El juego anuncia «Donaciones: próximamente» a nombre de EnCicla (E-006).

## Hallado en la segunda pasada
- El mapa «Pixel» queda fuera de la pantalla en el celular (E-021).
- El «reto del día» cambia según el jugador (E-020).
- Las frases de los personajes no se traducen (E-022).
- «Planea la red» se puede trabar (E-018).

## Qué hacer primero
E-001, E-002, E-003, E-006, E-004 y E-005, en ese orden. Ver `10-PLAN-DE-ARREGLOS.md`.
