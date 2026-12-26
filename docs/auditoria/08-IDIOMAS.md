# Idiomas

## Cómo funciona
Se traduce por encima del texto en español ya pintado, buscando la frase exacta (`99zz9-idioma.js`). Si falta, cae a inglés y luego a español. **D:** una comilla, un número o un emoji de más dejan la frase sin traducir. Interfaz: 238 filas completas en 10 idiomas. Historia: 256 en es/en/pt. Textos largos: 3.283 solo en es/en, así que en otros siete idiomas salen en inglés.

## Restos vistos en pantalla (C: portada, menú, Más, ficha de turno y juego en en, de y ja)
| Dónde | Texto actual | Problema | Propuesta | Confianza |
|---|---|---|---|---|
| Portada | «🎄 Navidad y Alumbrados, hasta el 7 de enero» | Español en todos | Traducir como plantilla («until Jan 7») | Alta |
| Ficha mecánico (`52-oficios.js:300`) | «3 bicis perfectas» | Sin traducción | «3 perfect bikes» | Alta |
| Ficha mecánico (texto de `66-historia.js:29`) | La frase de Don Jairo entre «» | La traducción existe (`largo.txt:2126`) pero las comillas impiden hallarla | Buscar sin comillas | Alta |
| Ficha mecánico | «Don Jairo, mecánico del taller» | Sin traducción | «Don Jairo, workshop mechanic» | Alta |
| `71-tutor.js:73` | «🎓 Con Don Jairo (tutorial)» | Sin traducción | «With Don Jairo (tutorial)» | Alta |
| Japonés, tablero | «利用者 · First loan» | Mezcla de idiomas | 利用者・はじめての利用 | Media |

## Segunda pasada: los 10 idiomas
Se cambió a cada idioma y se recorrieron 36 pantallas (C). Sin errores del programa y sin textos salidos de la pantalla. En los nueve idiomas distintos del español quedan las mismas frases de bienvenida y cargos sin traducir (E-022). No se evaluó la calidad de la traducción en esta pasada.

## Por idioma
| Idioma | Revisado | Hallazgo | Necesita nativo |
|---|---|---|---|
| Español | Guion por muestras | Colombiano, natural; tú en narrador y usted en personajes mayores, coherente. «roguelite» es jerga (cambiar por «turno sorpresa») | Menos |
| Inglés | Tabla de interfaz y 30 frases largas | Bueno; ortografía británica: decidir una | Sí |
| Portugués | Tabla de interfaz | Correcto en general; «Bici» suena más a español que «bike» o «bicicleta» (confianza media) | Sí |
| Francés | Tabla de interfaz | Sin errores claros | Sí |
| Alemán | Tabla de interfaz | `interfaz.txt:89` «Deshacer» → «Zurück» (significa Atrás); propuesta «Rückgängig» (alta). `:203` «Toca» → «Tippen» (infinitivo; «Tippe», media) | Sí |
| Italiano | Tabla de interfaz | Sin errores claros | Sí |
| Japonés, chino, coreano, ruso | Tabla de interfaz | No domino lo suficiente para certificar | **Sí, obligatorio** |

No se revisó la ortografía línea por línea de historia y textos largos, . El desborde se revisó en la segunda pasada, solo en menús y fichas, no durante el juego.
