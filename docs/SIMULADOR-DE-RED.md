# El simulador de red y «Propón tu estación»

Dos cosas en una: un juego de planear la red, y una forma sencilla de **preguntarle a la gente dónde quiere una estación**. Código: `src/js/99zz4-planeacion.js`.

## Cómo sirve para averiguar dónde hace falta una estación
1. **Proponer.** Cada persona marca hasta tres esquinas, con un motivo y una frecuencia.
2. **Enviar.** Sale un código `EST1.…` con las coordenadas de las esquinas, el motivo y la frecuencia. **No lleva nombre, correo ni datos del teléfono**, y el juego no lo envía solo: la persona lo comparte.
3. **Reunir.** Quien organiza abre «La consulta», pega los códigos (de WhatsApp, de un formulario o de un taller) y ve el mapa de calor y la lista de sectores más pedidos.
4. **Decidir.** Cada sector cruza los votos con la demanda del modelo. Se exporta en CSV para el equipo de planeación.

**Lo que la consulta no es:** una encuesta representativa. Participa quien juega, y un código se puede mandar dos veces desde teléfonos distintos. Sirve para descubrir sectores que nadie estaba mirando; la decisión necesita estudio de campo. Una esquina repetida puede ser la casa de alguien: los resultados se publican por sector, nunca por punto.

**Por qué vale la pena.** En Nueva York y Chicago las estaciones sugeridas por la gente y las construidas se agrupan en los mismos lugares ([Griffin y Jiao, 2019](https://ideas.repec.org/a/taf/rjpaxx/v85y2019i1p35-48.html)). Un trabajo preliminar sobre 10.086 sugerencias de Citi Bike encontró una correlación moderada entre lo pedido y el uso ([Universidad de Maryland](https://www.cs.umd.edu/sites/default/files/scholarly_papers/JosephOwen_Bikeshare.pdf)).

## Cómo calcula el modelo
| Pieza | Regla | De dónde sale |
|---|---|---|
| Demanda por celda de 250 m | manzanas construidas, universidades, lugares, metro, tranvía y Metroplús; +25 % con ciclorruta | el mapa del juego; **los pesos son supuestos** |
| Pendiente | baja la demanda; la bici eléctrica recupera una parte | supuesto |
| Alcance a pie | cae con la distancia (escala de 340 m) | supuesto, cercano a los ~305 m entre estaciones que [recomienda NACTO](https://nacto.org/publication/walkable-station-spacing-is-key-to-successful-equitable-bike-share/) |
| Efecto de red | más estaciones entre 400 m y 5 km, más viajes | supuesto |
| Cobertura | demanda a 400 m o menos de una estación | definición del juego |
| Viajes de partida | `BASE_VIAJES = 2000` al día | aproximación a los más de 2 millones de préstamos desde 2024 que cita [Portafolio](https://www.portafolio.co/contenido-patrocinado/de-piloto-a-referente-encicla-cumple-15-anos-en-el-valle-de-aburra-505236) (contenido patrocinado) |
| Costos y presupuesto | millones de pesos de juego | **inventados para que el juego tenga decisiones** |

**No sirve todavía** para estimar los viajes ni el costo de una estación de verdad.

## Para usarlo en serio
1. Cambiar las 133 estaciones por la lista oficial (`ESTACIONES`, en `src/js/19-lugares.js`). La fuente citada habla de 156 en operación.
2. Calibrar los pesos con préstamos reales por estación, agregados.
3. Acordar con la entidad quién recibe los códigos, cuánto se guardan y cómo se publica el resultado.
