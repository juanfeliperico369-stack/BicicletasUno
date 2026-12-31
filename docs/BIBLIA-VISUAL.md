# La biblia visual de EnCicla · un solo valle

> Desde la 6.1.0 hay **un solo mapa**. El 3D, el dibujo, el vector, el pixel y el texto conviven en el mismo cuadro mientras se juega, con la misma cámara y los mismos controles. No se cambia de juego ni de estilo.
> Quien agregue algo empieza por la primera tabla: si no sabe a qué oficio pertenece, todavía no lo dibuja.

## 1. Cada técnica tiene un oficio

| Técnica | Qué cuenta | Qué no hace |
|---|---|---|
| **3D** | Lo que pesa: ciudad, vehículos, personas, lo que dejan tus decisiones | No lleva letras |
| **Dibujo a mano** | Las fuerzas: polvo, chispas, agua, viento, el timbre, el gracias | No se queda quieto: dura menos de tres segundos |
| **Vector** | La información: qué vende un puesto, quién quiere conversar, dónde se juega. El mapa grande y el radar | No es escenografía |
| **Pixel** | Las máquinas y los tesoros: el tablero de la estación, las hojas, los recuerdos del metro, las guacamayas | No se usa en personas, ni en textos para leer |
| **Texto** | Las decisiones: conversaciones con efectos que quedan | No se dibuja en el mundo: va en la interfaz, grande y legible |

## 2. Reglas que se pueden medir
- **Tinta:** `#0a2342`. En el 3D la pone el acabado (`acabado.js`), que ve la profundidad; los dibujos y las señales la reciben por eso mismo.
- **Colores de señal:** ámbar `#ffc93c`, papel `#fff6df`, verde `#9bd341`, naranja `#e8582c`, magenta `#d6409f`, cielo `#56c7ff`.
- **Una señal mide 2,3 m** y se lee a 30 px en un celular. Se balancea 0,34 radianes para que se note su volumen.
- **El dibujo tiene cuatro fases por efecto** y no se funde: se achica. Recorte en alfa 0,5.
- **El pixel mide lo mismo dentro de cada objeto** (0,115 m en las hojas, 0,16 m en los recuerdos), sin suavizar, y gira en 16 poses por vuelta. Solo cambia la pose que se ve; el lugar y el choque son continuos.
- **Nada se pinta en el suelo.** Una sola cámara.
- **Botones de 44 px o más** y letra que sigue el tamaño escogido en Más.

## 3. Las familias

| Familia | Cómo se hace | Cómo se muestra | Tamaño y apoyo | Luz, bruma y sombra | Choca | Se ve hasta | Si hay que ahorrar |
|---|---|---|---|---|---|---|---|
| Vecinos (15) | Cuerpo con huesos | Malla instanciada, con la gente de la calle | 1,12 × la gente; pies | Todas | No | 260 m | Ficha dibujada |
| Huellas (7 clases) | Cajas y cilindros por código; el mural, con vector encima | Malla instanciada | De 1 a 5,4 m; base | Todas; el farol prende de noche | No | 260 m | Placa de color con su nombre |
| Señales (8) | Trazos de 24 × 24 en `99zz9f-signos.js` | Extruidas al abrir, una malla por señal | 2,3 m; centro, a 4 m del piso | Luz y bruma, sin sombra | No | 200 a 260 m | El mismo trazo, plano |
| Fuerzas (9) | Lienzo de 576 × 256, pintado una vez | Cuadros hacia la cámara, una sola llamada | De 0,3 a 3 m; centro | Tono del sol y de la noche; escriben profundidad | No | 130 m | Las mismas partículas en 2D |
| Tablero de estación | Letra de 5 × 7 y 17 × 9 luces | Un cuadro con su dato por instancia | 2,5 m; poste de 3,6 m | Luz propia; la caja recibe sombra | No | 190 m | Etiqueta de la estación |
| Hojas y recuerdos | Dibujos de 9 a 11 puntos | Volumen con solo las caras que se ven | 1,3 y 2,5 m; centro | Todas | Al tocarlos, como siempre | 260 m | Dibujo de antes |
| Guacamayas (5) | Dos dibujos de 14 × 11 puntos | Volumen, dos poses | 2 m, a 13 m de altura | Luz y bruma, sin sombra | No | Pasan cada 38 s de día | No salen |
| Plano (mapa y radar) | Casillas y vías del valle | Teselas de 256 puntos, hasta 90 guardadas | Según el acercamiento | Relieve en tres tonos | — | Todo el valle | Igual |

## 4. Las decisiones técnicas

| Tema | Decisión | Por qué |
|---|---|---|
| Transparencia de los dibujos | Recorte, no mezcla | No hay que ordenarlos, un edificio los tapa bien y la tinta los bordea |
| Mirar a la cámara | Solo señales y fuerzas. El tablero gira sobre su poste; lo demás se queda quieto | Si todo mira a la cámara, el mundo parece de cartón |
| Vector | Se convierte en malla una vez, al abrir | Leer SVG en cada cuadro cuesta y no aporta |
| Pixel de lejos | Cuando una luz mide menos de unos 2 puntos, se funde con las vecinas | Sin eso, el tablero titila al alejarse |
| Impostores (fotos de un modelo 3D) | No se usan | La cámara es alta y de corto alcance: casi nada se ve tan lejos como para ganar algo, y ocuparían memoria |
| Poses a saltos | Solo en hojas, recuerdos y fuerzas | Lo que se maneja sigue siendo continuo |
| Reglas y dibujo | `hibrido.js` lee el estado y no lo cambia | El juego sin pantalla y el multijugador dan lo mismo |

## 5. Las conversaciones
Están en `contenido/guion/charlas.json`. Ocho vecinos, una decisión cada uno; lo que escoges queda construido y ayuda una vez por partida.

```
{ "id": "luz-anden", "quien": "luz", "titulo": "…",
  "nodos": { "inicio": { "dice": "…", "op": [ { "t": "…", "a": "otroNodo", "si": { "hojas": 6 }, "ef": { "hojas": -6, "huella": "bebedero", "rep": 6 } } ] },
             "final":  { "dice": "…", "fin": 1 } },
  "luego": { "final": "lo que dice el vecino desde entonces" } }
```
- El identificador no se cambia: es lo que se guarda (`charlas.hechas`).
- Los efectos se aplican una vez, al llegar al final. Salir antes no gasta nada.
- Huellas: `jardin`, `banca`, `bebedero`, `taller`, `farol`, `libros`, `mural`. Una nueva va en `HUELLAS` (`99zz9g-charlas.js`) y en `HUELLA` (`src/3d/hibrido.js`).
- `tests/mundo-unico.mjs` rechaza un nodo que falte, uno al que nadie llegue, un final sin huella o sin recuerdo, un cobro sin condición y un nodo sin salida para quien no tiene hojas.

## 6. El detalle del valle

| Nivel | Qué cambia |
|---|---|
| Automático | Lo escoge el juego según el equipo |
| Alto, Medio, Bajo | Sombras, luces y distancia. En Bajo, 140 dibujos a la vez en lugar de 260 |
| Ahorro | El valle en plano, sin WebGL ni descarga del 3D. Es también el respaldo cuando el 3D no abre, y lo que trae el HTML suelto |

Es el mismo juego en todos: lugares, reglas, colores, señales y guardado. Se cambia en Más; el ahorro, también en la pausa.

## 7. Lo medido
En el servidor de pruebas, sin tarjeta gráfica (la imagen la calcula el procesador), con la pantalla de 412 × 860, junto a una vecina y con efectos seguidos. Sirve para comparar, no para saber los cuadros por segundo de un teléfono.

| Con la capa híbrida y sin ella | Con | Sin |
|---|---|---|
| Cuadro, primera medición: mediana / p95 | 66,1 / 102,7 ms | 65,6 / 101,9 ms |
| Cuadro, segunda medición (unos 40 cuadros): mediana / p95 | 74,8 / 89,2 ms | 68,4 / 103,7 ms |
| Trabajo propio de la capa: mediana / p95 | 0,2 / 0,4 ms | — |
| Llamadas de dibujo | 69 | 66 |
| Triángulos | unos 200.000 | unos 200.000 |

| Recorrido de 2 km en ahorro, CPU 4 veces más lenta (promedio de 3 vueltas en 2 calles) | 6.1.0 | 6.0.0 |
|---|---|---|
| p95 | 51,9 ms | 49,4 ms |
| Peor cuadro | 74,4 ms | 73,1 ms |

Entre una vuelta y otra el p95 varía unos 10 ms, así que las dos versiones quedan parejas. El radar arma sus teselas por pedazos, hasta 2 ms por cuadro: de una sola vez, el peor cuadro llegó a 111 ms.

**Sin medir todavía:** teléfonos reales. En Más › Medir este celular sale el informe para compartir.
