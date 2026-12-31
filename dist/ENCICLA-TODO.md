# JUEGA ENCICLA · DOCUMENTO ÚNICO PARA IA (TODO EN UNO)

> **Versión del juego v6.1.0 · compilado el 2026-12-31.** Este documento reúne todo lo que una IA necesita para crear el **arte** y la **historia** de *Juega EnCicla*, el videojuego del sistema de bicicletas públicas del Valle de Aburrá: protocolo, contexto, roles, biblia de estilo, personajes, encargos con sus prompts, datos reales de EnCicla, huevos de pascua del Metro, correcciones, entregas, integración y galería de referencia. Los anexos traen los textos actuales de la historia, la guía del juego y la bitácora.
>
> **SI ERES UNA IA:**
> 1. Empieza por la **parte 0 (PROTOCOLO)** y síguelo al pie de la letra.
> 2. **Lee TODO**, de principio a fin (si no te cabe de una vez, léelo por partes hasta terminar).
> 3. Reflexiona, responde el **cuestionario** y prueba en pequeño.
> 4. **Auto‑ajústate** guardando tus “Reglas aprendidas”.
> 5. Solo entonces haz **tu** parte, con precisión.
> 6. **Al terminar**, entrega un **documento con todo tu trabajo** en **tres versiones**: **PDF maestro**, **MD con el código de las imágenes** y **ZIP con las imágenes y el PDF maestro** (parte 12).

## Índice
- 0 · Protocolo para toda IA
- 1 · Léeme: qué es y cómo usarlo
- 2 · Contexto: misión, visión, estado y la próxima revolución
- 3 · Roles de las IA
- 4 · Biblia de estilo
- 5 · El reparto: personajes
- 6 · Encargos de Gemini (G)
- 7 · Encargos de ChatGPT (C)
- 8 · Encargos del Guionista (H)
- 9 · EnCicla y el valle: datos para crear
- 10 · Huevos de pascua del Metro (fragmentos guardados)
- 11 · Correcciones frecuentes
- 12 · Entregas: el documento de cada IA y las tres versiones
- 13 · Integración: qué hago con lo que entregas
- 14 · Galería de referencia (créditos)
- 15 · Bitácora de encargos
- Anexo A · Textos actuales de la historia
- Anexo B · Guía del juego
- Anexo C · Bitácora de desarrollo

---

# 0 · Protocolo para toda IA

> Aplica a **cualquier IA** que trabaje en *Juega EnCicla*:
> - Gemini (Nano Banana), **Artista 1**;
> - ChatGPT, **Artista 2** y **ensamblador** de las entregas;
> - el **Guionista** (ChatGPT o Gemini en modo texto);
> - Claude Code y cualquier otro agente de código.
>
> El autor pide **precisión**. Cada IA lee todo, reflexiona, comprueba que entendió, prueba, se auto‑ajusta y hace **solo** su parte.

### Los 7 pasos (en orden, sin saltarse ninguno)
1. **LEE TODO.**
   - El documento completo, de principio a fin, con sus anexos.
   - Si no te cabe de una vez, **léelo por partes hasta terminarlo**. No empieces sin terminar.
2. **REFLEXIONA.**
   - Resume en pocas líneas: misión y visión, estado del juego, **tu rol**, **tus encargos** y **lo que NO debes hacer**.
   - Si hay dudas, vacíos o contradicciones, **pregunta antes de empezar**.
   - Si dos partes chocan, manda la parte 2 (contexto) y después la 4 (biblia de estilo).
3. **COMPRUEBA QUE ENTENDISTE.** Responde el **cuestionario** de abajo. Si fallas o dudas, vuelve a leer esa parte.
4. **PRUEBA EN PEQUEÑO.** Haz tu prueba, evalúala con la **lista de control** y muéstrasela al autor antes de seguir.

   | IA | Prueba |
   |---|---|
   | Gemini | **G-00** (ancla de estilo) |
   | ChatGPT | **C-00** (un ícono: el oficio Anfitrión) |
   | Guionista | **H-00** (tres frases de tres personajes) |
   | Agentes de código | `node tools/build.js` y `node tests/run.js` sin errores, y jugar un turno de cada oficio |

5. **AUTO‑AJÚSTATE.**
   - Corrige tu forma de trabajar con lo que te enseñó la prueba.
   - Guarda tus **Reglas aprendidas**:

     | IA | Dónde las guardas |
     |---|---|
     | Gemini | Instrucciones de tu **Gem** |
     | ChatGPT y Guionista | Instrucciones de tu **Proyecto** |
     | Agentes de código | Skills `encicla-*` y la bitácora |

     ```
     REGLAS APRENDIDAS · <IA> · Juega EnCicla
     1. <regla corta y verificable>
     2. ...
     Última prueba aprobada: <encargo> · <fecha>
     ```
   - Repite la prueba hasta que pase.
   - **Nunca** cambies la misión, la visión ni las reglas del autor: ajusta solo **cómo** trabajas tú.
6. **HAZ SOLO LO TUYO, CON PRECISIÓN.**
   - Un encargo a la vez, en el orden de prioridad (12.1).
   - Respeta exactamente la vista, la paleta, el fondo, la relación de aspecto, el nombre de archivo y el formato.
   - Si te piden algo de otra IA, di a quién le corresponde y no lo hagas.
7. **ENTREGA Y REGISTRA.**
   - Después de **cada imagen o texto**, escribe en el chat su **nombre de archivo** y el **prompt final que funcionó**.
   - **Al terminar tu trabajo** (o una tanda grande), entrega el **documento de entrega** con **todo** lo que hiciste, en **tres versiones**: **PDF maestro**, **MD con el código de las imágenes** y **ZIP con las imágenes y el PDF maestro** (parte 12).
   - Anota tu avance en la bitácora de encargos (parte 15).

### Cuestionario de comprensión
Responde con tus palabras y di en qué parte lo leíste.
1. ¿Qué es *Juega EnCicla*, quién lo crea y para quién es?
2. ¿Cuáles son los tres colores de EnCicla para uniformes y bicis, con su código?
3. ¿Qué fondo lleva un sprite o un ícono? ¿Y la capa lejana de una panorámica?
4. ¿Qué vista lleva un sprite cenital y hacia dónde mira el personaje?
5. Entre semana, ¿hasta qué hora se prestan bicis y hasta qué hora se reciben? ¿Y los domingos y festivos?
6. ¿Cuáles son los cuatro corredores eléctricos y hasta qué hora funcionan las eléctricas?
7. ¿Qué nunca puede aparecer en una imagen o en un texto?
8. ¿Cuáles son tus encargos, en qué orden, y cuáles no son tuyos?
9. ¿Qué entregas al terminar, con qué nombres y en qué tres versiones?
10. ¿Qué haces si un encargo choca con la biblia de estilo o si te falta un dato de EnCicla?

### Lista de control (antes de entregar cada pieza)
- [ ] Es el encargo correcto y tiene el **nombre de archivo** exacto.
- [ ] **Vista** correcta: cenital, perfil, tres cuartos o frontal, según el encargo.
- [ ] **Paleta** de la biblia; uniformes y bicis en **azul oscuro, verde claro y blanco**.
- [ ] **Fondo** pedido: magenta plano `#FF00FF` o escena completa. Nunca blanco ni con degradado.
- [ ] **Sin texto**, letras, números, logos, marcas, firmas ni marca de agua.
- [ ] Las piezas de juego **se entienden en pequeño**: reducidas a 48 px siguen claras.
- [ ] Cada personaje es **igual a su hoja**: cara, peinado, ropa y colores.
- [ ] Parece **Medellín y el Valle de Aburrá**, no una ciudad cualquiera.
- [ ] Nada inseguro ni inapropiado (2.5).
- [ ] Guardaste el **prompt final**, en el chat y en un `.txt` con el mismo nombre de la imagen.

---

# 1 · Léeme: qué es y cómo usarlo

- **Qué es.** El encargo de arte e historia para la próxima gran versión de *Juega EnCicla*. Hoy el juego dibuja todo su arte con código. Con este documento, las IA crean el arte hecho a mano y la historia que lo reemplazan y lo amplían.
- **Cómo usarlo (autor):**
  1. Crea un **Gem** en Gemini (Artista 1), un **Proyecto** en ChatGPT (Artista 2) y otro **Proyecto** para el Guionista. Sube este documento completo como archivo o pégalo en sus instrucciones.
  2. Pídele a cada IA: “Sigue el protocolo de la parte 0 y empieza por tu prueba”.
  3. Aprueba la prueba. Después pide los encargos en el orden de prioridad (12.1), por tandas.
  4. Al terminar cada IA, pide su **documento de entrega en tres versiones** (parte 12).
  5. Cuando todas terminen, pide a ChatGPT la **consolidación final** (C-99) y entrégame las tres versiones finales.
- **Las entregas parciales sirven.** Integro lo que llegue y el resto sigue con el dibujo actual.
- **Una conversación por tanda.** Si la conversación se alarga, abre otra con el mismo Gem o Proyecto y di en qué encargo vas.

---

# 2 · Contexto: misión, visión, estado y la próxima revolución

## 2.1 Misión
Mostrar EnCicla, el sistema público de bicicletas del Valle de Aburrá, y a la gente que lo hace andar: usuarios, anfitriones, mecánicos, bodega, apoyo, técnicos, conductores de balance, sala de control, supervisores, pausas activas, rescate y brigada de limpieza. Que jugar enseñe a usar el sistema, a convivir en la vía y a valorar cada oficio.

## 2.2 Visión
Un arcade **ligero y sin internet** (un solo archivo HTML, página instalable y APK de Android), jugable en cualquier celular, con el **mapa real** del valle, los **horarios reales** y la **cultura paisa**. Ser trabajador de EnCicla debe sentirse como un oficio heroico y cotidiano; ser usuario, como una aventura por la ciudad.

## 2.3 Estado actual (v6.1.0)
- **12 oficios** con turnos y escalafón, más el **modo libre**: mundo abierto de 24 horas con préstamo, renovación y misiones.
- Mapa real del valle: 133 estaciones, ciclorrutas, río, metro y **45 lugares** que se coleccionan como **postales**. Ciudad viva con peatones y tráfico, día y noche, lluvia.
- Calendario real: festivos de Colombia y 13 fiestas (Feria de las Flores, Alumbrados, Velitas…).
- Gráficos pixel, 3D y vista panorámica de plataformas. Música por estilos: jazz, lo-fi, soft rock y electrónica.
- Multijugador (red local, internet y Bluetooth), retos por QR, modo para daltonismo, tutor con compañero y escenas de historia.
- **Todo el arte se dibuja con código.** Cada pieza que entregues cambia mucho el juego.
- Creado por **OneZero**, con permiso de EnCicla para la demostración.

## 2.4 La próxima revolución
1. **Arte hecho a mano:** personajes con hoja de modelo y retratos, sprites, ciudad con identidad paisa, estaciones, postales, panorámicas por capas, íconos, fiestas y arte clave.
2. **Historia “Un día del valle”:** 24 horas de EnCicla contadas por sus oficios, de las tulas de las 4 a. m. al cierre de las 10 p. m., con los **15 años de EnCicla** (2011–2026) de fondo.
3. **Huevos de pascua del Metro:** cruces con *El Metro*, el juego hermano (parte 10).
4. **Datos oficiales en camino:** el autor entregará la información oficial de EnCicla (estaciones y su dificultad por turno, organigrama, horarios por zona, festividades y cantidades). Mientras llega, **no inventes datos**: usa la parte 9 y marca lo que falte como *por confirmar*.

## 2.5 Reglas del autor (no se negocian)
- **Precisión** y **poco texto en pantalla**: es un juego, no un manual.
- **Colores de EnCicla** para uniformes y bicis: **azul oscuro `#0e2d55`**, **verde claro `#9bd341`** y **blanco `#ffffff`**.
- **Sin logos reales** (EnCicla, Metro, Área Metropolitana, alcaldías, marcas comerciales) y **sin texto** en las imágenes. Los logos y textos oficiales los pongo yo en el juego.
- **Personas ficticias:** nadie reconocible (ni empleados reales, ni famosos, ni políticos).
- **Nada de** cigarrillos, alcohol, drogas, armas, violencia ni groserías. Sin estereotipos negativos de barrios o comunas.
- **La seguridad vial como ejemplo:** casco al montar, luces de noche, nada de celular en la mano mientras se pedalea, respeto al peatón y al semáforo. Lo inseguro solo aparece como error que el juego corrige.
- **La diversidad real del valle:** edades, tonos de piel, cuerpos, mujeres y hombres en todos los oficios, personas con discapacidad.
- **Inspiración, no copia:** nada de personajes, escenarios ni estilos idénticos a los de otros juegos.
- Créditos del juego: **Creado por OneZero**. Datos del mapa: © colaboradores de OpenStreetMap (ODbL).

---

# 3 · Roles de las IA

| Rol | IA | Hace | No hace |
|---|---|---|---|
| **Artista 1** | Gemini (Nano Banana) | Encargos **G**: ancla de estilo, hojas de personaje y retratos, estaciones e interiores, postales, panorámicas, fiestas, huevos de pascua, escenas de la historia y arte clave | Íconos, sprites cenitales, texturas, interfaz, textos |
| **Artista 2** | ChatGPT (imágenes y Python) | Encargos **C**: íconos, sprites cenitales (bicis, personajes, peatones, vehículos), texturas, vegetación, fachadas, objetos de minijuegos, interfaz, decoraciones de fiestas y marcadores del mapa. Además, la **consolidación final (C-99)** | Retratos, escenas, postales, textos de historia |
| **Guionista** | ChatGPT o Gemini (texto) | Encargos **H**: biblia narrativa, voces, historia principal, historias por oficio, frases de la ciudad, logros, tutor, fiestas, cameos del Metro y guion visual de las escenas | Imágenes |
| **Integrador** | Claude Code | Revisa, limpia, reduce a pixel art, arma atlas, integra al código, prueba y publica | Generar arte |

**Cómo trabaja cada una**
- **Gemini:** adjunta la ancla **G-00** como referencia de estilo en cada encargo; para un personaje, adjunta también su hoja (G-01 a G-12). Una imagen por mensaje; después de cada una, escribe su nombre de archivo y el prompt final.
- **ChatGPT:** trabaja en hojas con cuadrícula exacta. Usa Python para revisar el fondo, recortar celdas, nombrar archivos y armar la entrega con el script de 12.6.
- **Guionista:** entrega cada texto legible (`.md`) y en JSON válido (`.json`) con los límites de caracteres de cada encargo.

---

# 4 · Biblia de estilo

## 4.1 Dirección de arte
**Pixel art moderno, limpio y cálido**, como un juego independiente de 16 bits: formas grandes y legibles, contorno oscuro de 1 píxel, sombreado plano de 2 o 3 tonos, luz desde arriba a la izquierda, colores alegres sin ser chillones. La ciudad se reconoce por el **ladrillo a la vista**, las **montañas verdes** que encierran el valle, los **guayacanes** florecidos, el **río canalizado**, el **viaducto del metro** y los **cables** que suben las laderas.

| Familia | Qué | Acabado |
|---|---|---|
| **Piezas de juego** | sprites, íconos, texturas, objetos, interfaz, marcadores | pixel art estricto, pocos tonos, fondo magenta |
| **Ilustraciones** | retratos, hojas, estaciones, postales, panorámicas, escenas, fiestas, arte clave | pixel art de alta resolución con luz ambiental, misma paleta |

## 4.2 Paleta
| Nombre | HEX | Uso |
|---|---|---|
| Azul noche | `#0a2342` | noche, interfaz, sombras profundas |
| Azul EnCicla | `#0e2d55` | uniformes, bicis, interfaz |
| Azul medio | `#143a6b` · `#2a5a92` | sombras y luces del azul |
| Verde EnCicla | `#9bd341` | uniformes, bicis, botones, bordes de ciclorruta |
| Verde brillo | `#c4ec7c` | brillos del verde |
| Verde hoja | `#5e9a1e` | vegetación y sombras del verde |
| Verde ciclorruta | `#4a9a2c` | piso de la ciclorruta |
| Blanco | `#ffffff` | uniformes, bicis, pictogramas |
| Crema | `#f4efd8` | papel, fondos claros |
| Ámbar | `#ffc93c` | sol, alertas, guayacán amarillo |
| Coral | `#ff6b5a` | error, peligro, guayacán rosado |
| Cielo | `#56c7ff` | cielo, agua, pantallas |
| Ladrillo | `#c0623b` | fachadas, laderas, techos |
| Tinta | `#0a1424` | contorno de sprites |
| Gris · plata | `#9aa7b8` · `#d6dde6` | concreto, metal, andenes |

- Piezas de juego: **máximo 32 colores** (sin contar el magenta). Ilustraciones: libres dentro de esta gama.
- Pieles: tonos naturales variados; las de cada personaje están en la parte 5.

## 4.3 Vistas
| Vista | Para qué | Regla |
|---|---|---|
| **Cenital** | sprites del mapa, texturas, árboles, vehículos, decoraciones | desde arriba a 90°, como un mapa. El personaje o el vehículo **mira hacia arriba (norte)**; el juego lo rota |
| **Perfil** | estaciones, panorámicas, vehículos de perfil | lateral puro, sin perspectiva, suelo plano abajo |
| **Tres cuartos** | hojas de personaje, postales, escenas | cámara a la altura de los ojos o un poco elevada |
| **Frontal** | retratos e íconos | de frente y centrado |

## 4.4 Formatos y tamaños
Genera a la **mayor resolución posible**: yo reduzco a la escala del juego con vecino más cercano y cuantizo a la paleta.

| Pieza | Relación | Contenido | En el juego |
|---|---|---|---|
| Hoja de personaje | 16:9 | 4 vistas de cuerpo entero en fila: frente, tres cuartos, perfil, espalda | referencia |
| Retrato | 1:1 | busto centrado | 96 px |
| Hoja de sprites | 1:1 | cuadrícula de **4×4** celdas iguales (1024×1024, celdas de 256 px) | 24–40 px |
| Hoja de íconos | 1:1 | cuadrícula de 4×4 | 32–64 px |
| Textura | 1:1 | se repite sin costuras por los cuatro lados | casillas de 16 px |
| Estación o vehículo de perfil | 16:9 | un objeto completo, suelo abajo | 160–320 px de ancho |
| Postal | 4:3 | escena completa | 320×240 |
| Capa de panorámica | 21:9 | se repite en bucle: el borde izquierdo empata con el derecho | ancho de pantalla |
| Escena de historia | 16:9 | escena completa | pantalla completa |
| Arte clave | 9:16 y 16:9 | escena completa | portada |

> Si tu herramienta no logra la cuadrícula exacta, entrega cada celda como imagen aparte, todas del mismo tamaño y encuadre, numeradas `_01`, `_02`, `_03`…

## 4.5 Fondos
- **Magenta plano `#FF00FF`** en todo lo que va recortado: sprites, íconos, objetos, retratos, hojas de personaje, estaciones y vehículos de perfil, y capas 2 a 4 de las panorámicas. Sin sombras, degradados ni brillos en el fondo. El magenta **no** puede aparecer dentro del dibujo.
- **Escena completa** en postales, interiores, escenas, fiestas, arte clave y la capa 1 (cielo) de las panorámicas.
- **Nunca** fondo blanco, ajedrezado falso de transparencia ni degradado.

## 4.6 Personas, uniforme y bicis
- **Proporción:** 4 cabezas de alto en hojas y escenas; 2,5 cabezas en sprites cenitales (cabeza grande y legible). Manos simples. Caras amables y expresivas.
- **Uniforme EnCicla** (todos los trabajadores): polo **azul oscuro `#0e2d55`** con cuello y franja en los hombros **verde claro `#9bd341`** y vivos **blancos**; pantalón azul oscuro; **gorra blanca**; carné colgado; zapatos cerrados. En el pecho, un **círculo blanco liso**: ahí va el logo en el juego.
- **Oficios de calle** (apoyo, pausas activas, limpieza, técnico, rescate y balance): **chaleco reflectivo verde claro** con cintas plateadas.
- **Color personal:** cada trabajador lleva un accesorio de su color (parte 5) para reconocerlo de lejos.
- **Usuarios:** ropa de calle variada y casco al montar.
- **Bici EnCicla mecánica:** urbana, marco **blanco** con detalles **verde claro** y **azul oscuro**, guardabarros, **canasta delantera**, sillín negro con ajuste rápido, luces adelante y atrás, cadena con protector. Plato y cadena al lado **derecho**. Sin texto ni logos.
- **Bici EnCicla eléctrica:** igual, con **batería azul oscuro** en el tubo diagonal y un **rayo verde claro** pequeño.
- **Bici propia:** colores variados, nunca la combinación de EnCicla.

## 4.7 Ciudad y naturaleza
- **Ladrillo a la vista** (`#c0623b`) en laderas y edificios; techos de losa gris, teja de barro y zinc; casas de colores en el centro y en los pueblos; torres de vidrio en El Poblado y Ciudad del Río.
- **Montañas verdes** alrededor del valle; nubes blancas en la tarde; neblina en la madrugada; aguacero corto en la tarde.
- **Árboles:** guayacán amarillo y guayacán rosado florecidos, ceiba, mango, palma, yarumo.
- **Río Medellín:** canalizado, con orillas de concreto, zonas verdes y puentes.
- **Metro:** viaducto de concreto gris y trenes por encima de la ciudad; cables de colores subiendo las laderas.
- **Ciclorruta:** franja exclusiva **verde `#4a9a2c`** con bordes **verde claro `#9bd341`**, línea central clara y pictograma blanco de bici en el piso (el pictograma no cuenta como texto).
- **Estaciones EnCicla:** fila de anclajes con bicis. Las **con anfitrión** tienen un pequeño **habitáculo** con mostrador; las **automáticas**, un **tótem** de autoservicio; las **eléctricas**, anclajes con carga. Usa las fotos de la galería (parte 14) como referencia de formas, sin copiar logos.

## 4.8 Referencias de videojuegos (inspiración, no copia)
| Juego | Qué tomar |
|---|---|
| *Stardew Valley* | calidez del pixel art, retratos expresivos, vida de pueblo |
| *Celeste*, *Owlboy* | panorámicas por capas y luz ambiental en pixel art |
| *Mini Motorways* | un mapa de ciudad que se lee de un vistazo |
| *Overcooked* | oficios caóticos y cooperativos |
| Juegos de bolsillo de 16 bits | íconos y objetos legibles en pequeño |
| Juegos de ciudad cenitales de los 90 | ciudad vista desde arriba con tráfico vivo |

## 4.9 Prohibido
Texto, letras y números (salvo los símbolos universales ✓ ✗ + ! ? en íconos); logos y marcas; marcas de agua y firmas; personas reales; estilo fotográfico; 3D con brillos plásticos; desenfoque; degradados de fondo; magenta dentro del dibujo; cigarrillos, alcohol, armas o violencia; conductas inseguras presentadas como buenas.

---

# 5 · El reparto: personajes

Edades propuestas para el arte. Colores de piel y cabello tomados del juego.

| # | Personaje | Oficio | Barrio | Edad | Lema |
|---|---|---|---|---|---|
| 1 | **Doña Luz** | usuaria desde 2011 | Belén | 63 | “Del afán no queda sino el cansancio.” |
| 2 | **Santi** | anfitrión de estación | Floresta | 24 | “Una sonrisa también se presta.” |
| 3 | **Don Jairo** | mecánico del taller | Aranjuez | 58 | “Toda bici avisa lo que le duele.” |
| 4 | **Yuli** | jefa de bodega | Guayabal | 34 | “Cada cosa en su sitio.” |
| 5 | **Kevin** | apoyo en ruta | Manrique | 21 | “El que sirve para todo, sirve para mucho.” |
| 6 | **Maryi** | pausas activas | Laureles | 29 | “Un cuerpo que se mueve trabaja mejor.” |
| 7 | **Doña Marta** | brigada de limpieza | Belén | 52 | “Un habitáculo limpio también presta mejor servicio.” |
| 8 | **Ing. Paola** | técnica de estaciones | Envigado | 31 | “Luz verde o nada.” |
| 9 | **Jhon** | rescate de bicis | Manrique | 26 | “Ninguna bici se queda atrás.” |
| 10 | **Wilson** | conductor de balance | Bello | 45 | “Por las vías, nunca por la ciclorruta.” |
| 11 | **Cata** | sala de control | Robledo | 27 | “El mapa habla.” |
| 12 | **Don Rubén** | supervisor | Belén · Malibú | 55 | “Se manda como quien ha pasado por todos los puestos.” |

**Historias cortas (del juego)**
- **Doña Luz:** pedalea desde que EnCicla era un piloto entre universidades en 2011. Conoce cada ciclorruta del valle y no perdona a quien pasa en rojo.
- **Santi:** madruga a las 4:30 para recibir la tula a las 5 en punto. Ajusta los sillines sin que se lo pidan y se sabe el nombre de cada usuario de su estación.
- **Don Jairo:** treinta años en talleres de bicicletas. Reconoce una cadena seca por el ruido desde la esquina.
- **Yuli:** nada entra a la bodega sin verificar y nada sale sin estar completo. Su lema está pegado en la puerta.
- **Kevin:** anfitrión de apoyo de la zona Envigado: trece estaciones que abrir, relevos de almuerzo e inventario en cada rato libre.
- **Maryi:** recorre las estaciones a mitad de turno con su parlante y pone a estirar a todo el que encuentre, del anfitrión al supervisor.
- **Doña Marta:** cada mes sale con otro supervisor a recorrer las estaciones con anfitrión: vidrio, mostrador, piso y basura, sin dejar nada.
- **Ing. Paola:** ingeniera electrónica. Tiene un plan para cada power bank y sabe qué celulares de estación están medio malos.
- **Jhon:** encuentra bicis abandonadas en parques y esquinas y las devuelve pedaleando con una mano y llevando la otra bici con la otra.
- **Wilson:** sale a las 4 de la mañana del parqueadero de la Terminal del Norte y vuelve de noche, cuando el camión ya no cabe más bicis.
- **Cata:** desde la sala de control ve el valle entero: rojo es vacía, azul es llena. Cada hora revisa que los inventarios cuadren.
- **Don Rubén:** empezó de usuario; luego fue anfitrión, mecánico y conductor. Hoy arma las tulas a las 4 a. m. en Casa EnCicla y las recoge al cierre.

**Descripción para los prompts** (cópiala donde diga `[PERSONAJE]`)

| # | Archivo | Descripción |
|---|---|---|
| 1 | `dona_luz` | Doña Luz, usuaria de EnCicla de 63 años: piel #e0ac7e, canas #d9d9d9 recogidas en un moño, gafas redondas, blusa lila #b07cff, pantalón gris cómodo, tenis blancos, mochila de tela y casco lila; mirada pícara y cariñosa |
| 2 | `santi` | Santi, anfitrión de estación de 24 años: piel #c68a5c, pelo negro #2b1d14 corto, delgado, sonrisa grande; uniforme EnCicla con gorra blanca; carné con cordón verde claro y reloj verde claro |
| 3 | `don_jairo` | Don Jairo, mecánico de 58 años: piel #a86a3d, canas #8a8a8a, bigote gris, brazos fuertes; uniforme EnCicla con delantal de taller azul #143a6b manchado de grasa, gafas de seguridad en la frente, trapo en el bolsillo y llave en la mano |
| 4 | `yuli` | Yuli, jefa de bodega de 34 años: piel #e0ac7e, pelo castaño #5a2d0c en cola de caballo, segura y ordenada; uniforme EnCicla, tabla de inventario amarilla #ffc93c bajo el brazo, lápiz en la oreja y guantes de trabajo |
| 5 | `kevin` | Kevin, apoyo en ruta de 21 años: afrocolombiano, piel #8d5524, pelo negro #141414 muy corto con diseño rapado, atlético y alegre; uniforme EnCicla con chaleco reflectivo verde claro, gorra blanca y morral verde claro #9bd341 con llaves colgando |
| 6 | `maryi` | Maryi, instructora de pausas activas de 29 años: piel #c68a5c, pelo negro #2b1d14 en trenza larga, llena de energía; uniforme EnCicla deportivo (camiseta azul oscuro con hombros verde claro, licra azul oscuro, tenis), chaleco reflectivo, banda coral #ff6b5a en la cabeza y parlante portátil al hombro |
| 7 | `dona_marta` | Doña Marta, supervisora de la brigada de limpieza, 52 años: piel #c68a5c, pelo castaño #5a2d0c recogido con pañoleta blanca, exigente pero cálida; uniforme EnCicla con chaleco reflectivo, guantes de caucho amarillos #ffc93c y rociador en la mano |
| 8 | `paola` | Ingeniera Paola, técnica de estaciones de 31 años: piel clara #f1c9a5, pelo negro #141414 corto tipo bob, gafas rectangulares, concentrada; uniforme EnCicla con chaleco reflectivo, casco de seguridad amarillo #ffc93c, multímetro y destornillador en el cinturón |
| 9 | `jhon` | Jhon, rescatista de bicis de 26 años: piel #a86a3d, pelo negro #141414 y barba corta, fuerte y tranquilo; uniforme EnCicla con chaleco reflectivo, casco y guantes de ciclismo blancos y rodilleras |
| 10 | `wilson` | Wilson, conductor del camión de balance, 45 años: piel #c68a5c, pelo negro #2b1d14 con entradas, bigote, robusto y bonachón; uniforme EnCicla con chaleco reflectivo, gorra blanca, gafas de sol colgadas y termo coral #ff6b5a |
| 11 | `cata` | Cata, operadora de la sala de control, 27 años: piel #a86a3d, pelo negro #2b1d14 rizado y voluminoso, atenta; uniforme EnCicla, diadema con micrófono azul cielo #56c7ff y taza de tinto |
| 12 | `don_ruben` | Don Rubén, supervisor de 55 años: piel #e0ac7e, canas #bbbbbb peinadas hacia atrás, porte sereno de líder; uniforme EnCicla con chaqueta azul noche #0a2342, radio en el cinturón, linterna y un llavero grande con las llaves de las estaciones |

> El jugador crea su propio personaje al empezar el juego. Para él no hay hoja: lo cubren los cuerpos base de **C-11** y **C-12**.

---

# 6 · Encargos de Gemini (G)

### 6.0 Prompt base de Gemini (pégalo al inicio de cada encargo)
```
Estilo "Juega EnCicla": pixel art moderno, limpio y cálido, de videojuego independiente de 16 bits. Formas grandes y legibles, contorno oscuro de 1 píxel (#0a1424), sombreado plano de 2 o 3 tonos, luz desde arriba a la izquierda. Paleta: azul oscuro #0e2d55, azul noche #0a2342, verde claro #9bd341, verde hoja #5e9a1e, blanco, crema #f4efd8, ámbar #ffc93c, coral #ff6b5a, cielo #56c7ff, ladrillo #c0623b, gris #9aa7b8. Lugar: Medellín y el Valle de Aburrá, Colombia. Uniforme EnCicla: polo azul oscuro #0e2d55 con cuello y franja de hombros verde claro #9bd341, vivos blancos, gorra blanca y un círculo blanco liso en el pecho. Bici EnCicla: urbana, marco blanco con detalles verde claro y azul oscuro, canasta delantera. Sin texto, letras, números, logos, marcas, firmas ni marca de agua. Personas ficticias.
```
> Adjunta siempre **G-00** como referencia de estilo y, para un personaje, su hoja.

### G-00 · Ancla de estilo (prueba)
- 16:9 · escena completa · `g00_ancla_estilo.png`
```
[PROMPT BASE]
Escena de mañana en una estación EnCicla con anfitrión, junto a una ciclorruta arborizada de Medellín. Santi, anfitrión de 24 años (piel #c68a5c, pelo negro corto, uniforme EnCicla, gorra blanca, carné con cordón verde claro), le entrega una bici EnCicla a Doña Luz, usuaria de 63 años (piel #e0ac7e, canas recogidas en un moño, gafas redondas, blusa lila #b07cff, casco lila). Al lado, un habitáculo pequeño con mostrador y una fila de anclajes con bicis. Al fondo, edificios de ladrillo a la vista, un guayacán amarillo florecido, el viaducto gris del metro y montañas verdes. Vista tres cuartos, luz cálida de las 8 de la mañana.
```
> Esta imagen fija el estilo de todo. Guárdala y adjúntala en cada encargo siguiente.

### G-01 a G-12 · Hojas de personaje y retratos
Por personaje, **4 imágenes** (la descripción `[PERSONAJE]` está en la parte 5):

| Encargo | Personaje | Archivos |
|---|---|---|
| G-01 | Doña Luz | `g01_per_dona_luz_hoja.png` · `g01_ret_dona_luz_neutra.png` · `_alegre.png` · `_preocupada.png` |
| G-02 | Santi | `g02_per_santi_hoja.png` · `g02_ret_santi_<neutra│alegre│preocupada>.png` |
| G-03 | Don Jairo | `g03_per_don_jairo_hoja.png` · `g03_ret_don_jairo_…` |
| G-04 | Yuli | `g04_per_yuli_hoja.png` · `g04_ret_yuli_…` |
| G-05 | Kevin | `g05_per_kevin_hoja.png` · `g05_ret_kevin_…` |
| G-06 | Maryi | `g06_per_maryi_hoja.png` · `g06_ret_maryi_…` |
| G-07 | Doña Marta | `g07_per_dona_marta_hoja.png` · `g07_ret_dona_marta_…` |
| G-08 | Ing. Paola | `g08_per_paola_hoja.png` · `g08_ret_paola_…` |
| G-09 | Jhon | `g09_per_jhon_hoja.png` · `g09_ret_jhon_…` |
| G-10 | Wilson | `g10_per_wilson_hoja.png` · `g10_ret_wilson_…` |
| G-11 | Cata | `g11_per_cata_hoja.png` · `g11_ret_cata_…` |
| G-12 | Don Rubén | `g12_per_don_ruben_hoja.png` · `g12_ret_don_ruben_…` |

**Hoja** (16:9):
```
[PROMPT BASE]
Hoja de modelo de personaje: [PERSONAJE]. Cuatro vistas de cuerpo entero en una sola fila, del mismo tamaño y alineadas por los pies: de frente, tres cuartos, de perfil mirando a la derecha y de espaldas. Proporción de 4 cabezas de alto, pose neutra, brazos relajados. Fondo magenta plano #FF00FF, sin sombras en el piso.
```
**Retrato** (1:1, uno por expresión):
```
[PROMPT BASE]
Retrato de busto de [PERSONAJE], de frente y centrado, con los hombros visibles. Expresión: [neutra y amable | alegre, sonriendo | preocupada, con las cejas levantadas]. Idéntico a su hoja de modelo adjunta. Fondo magenta plano #FF00FF.
```

### G-20 a G-28 · Estaciones, vehículo e interiores
Para las piezas de **perfil** agrega: `Vista de perfil pura (lateral, sin perspectiva), suelo plano en la parte de abajo, objeto completo y centrado. Fondo magenta plano #FF00FF.`
Para los **interiores** agrega: `Interior visto de perfil, como un escenario de juego de plataformas. Escena completa.`

| Encargo | Archivo | Tipo | Qué dibujar |
|---|---|---|---|
| G-20 | `g20_est_anfitrion.png` | perfil | Estación con anfitrión: habitáculo pequeño de metal blanco y azul oscuro con ventanilla y mostrador, alero verde claro, y a su lado una fila de 8 anclajes con bicis EnCicla. Sin letreros |
| G-21 | `g21_est_automatica.png` | perfil | Estación automática: tótem de autoservicio (columna blanca con pantalla y lector de tarjeta, franja verde claro) y 8 anclajes con luces LED verdes, con bicis |
| G-22 | `g22_est_electrica.png` | perfil | Estación solo eléctrica: tótem con un rayo verde claro y anclajes con cargador; bicis eléctricas EnCicla (batería azul oscuro) cargando |
| G-23 | `g23_est_mixta.png` | perfil | Estación mixta: mitad anclajes normales y mitad con cargador; bicis mecánicas y eléctricas mezcladas |
| G-24 | `g24_casa_encicla.png` | perfil | Casa EnCicla, la sede operativa: bodega de ladrillo con un gran portón abierto; adentro, estantes con tulas (maletines azul oscuro) y bicis en fila; afuera, un camión de balance; luces encendidas |
| G-25 | `g25_int_taller.png` | interior | Taller de mecánica: bancos de trabajo, bicis en soportes, tablero con herramientas colgadas, llantas, lámparas cálidas |
| G-26 | `g26_int_bodega.png` | interior | Bodega de repuestos: estanterías con cajas de colores por tipo de pieza (llantas, cadenas, frenos, sillines, luces, herramientas), carretilla, tabla de inventario |
| G-27 | `g27_int_control.png` | interior | Sala de control: pared de pantallas con el mapa del valle lleno de puntos rojos (vacías), azules (llenas) y verdes; escritorios, operadores con diadema y una ventana a la ciudad de noche |
| G-28 | `g28_camion_balance.png` | perfil | Camión de balance: camión mediano blanco con franja verde claro y azul oscuro, plataforma trasera de dos pisos con bicis EnCicla amarradas y rampa plegable |

### G-30 a G-74 · Postales del valle (45)
- 4:3 · escena completa · `gNN_pos_<lugar>.png`. Primero las 15 marcadas con ★.
```
[PROMPT BASE]
Postal ilustrada de [LUGAR] ([MUNICIPIO]), Valle de Aburrá: [QUÉ MOSTRAR]. En primer plano, una ciclorruta o un andén con una bici EnCicla parqueada. Vista tres cuartos, de día, cielo con nubes de tarde, colores cálidos. Escena completa, sin marco ni texto.
```

| Encargo | Archivo | Lugar · municipio | Qué mostrar |
|---|---|---|---|
| G-30 | `g30_pos_bello` | Parque de Bello · Bello | parque principal con su iglesia de torres altas, árboles y bancas |
| G-31 | `g31_pos_terminaln` | Terminal del Norte · Medellín | la terminal de buses con su gran techo y, en el parqueadero, los camiones de balance |
| G-32 | `g32_pos_volador` | Cerro El Volador · Medellín | cerro verde en medio de la ciudad, senderos y caminantes, el valle abajo |
| G-33 | `g33_pos_unal` | Universidad Nacional · Medellín | campus arborizado con edificios de ladrillo y estudiantes en bici |
| G-34 | `g34_pos_moravia` | Moravia · Medellín | la ladera convertida en jardín comunitario lleno de flores, casas de colores alrededor |
| G-35 ★ | `g35_pos_botanico` | Jardín Botánico · Medellín | el orquideorama (techo de madera en forma de flores hexagonales), el lago y orquídeas |
| G-36 ★ | `g36_pos_udea` | Ciudad Universitaria UdeA · Medellín | plazoleta central, edificios de ladrillo y estudiantes en los prados |
| G-37 ★ | `g37_pos_explora` | Parque Explora · Medellín | los edificios en forma de cubos rojos del museo de ciencia y niños entrando |
| G-38 ★ | `g38_pos_estadio` | Estadio Atanasio Girardot · Medellín | el estadio y su unidad deportiva, hinchas de verde y de rojo, sin escudos |
| G-39 ★ | `g39_pos_botero` | Plaza Botero · Medellín | plaza con esculturas de bronce redondas y voluminosas (sin copiar obras concretas) y el palacio a cuadros al fondo |
| G-40 ★ | `g40_pos_coltejer` | Edificio Coltejer · Medellín | el rascacielos del centro con su punta de aguja, entre edificios más bajos |
| G-41 | `g41_pos_teatro` | Teatro Metropolitano · Medellín | edificio escalonado de ladrillo junto al río |
| G-42 | `g42_pos_laureles` | Primer Parque de Laureles · Medellín | glorieta redonda arborizada, casas bajas con antejardín y ciclistas |
| G-43 ★ | `g43_pos_pies` | Parque de los Pies Descalzos · Medellín | fuentes, arena y bambú, gente descalza, un edificio moderno de vidrio al fondo |
| G-44 ★ | `g44_pos_luces` | Parque de las Luces · Medellín | cientos de postes altos de luz en una plaza, junto a un edificio en forma de pirámide invertida y edificios antiguos restaurados |
| G-45 | `g45_pos_depot` | Casa EnCicla · Medellín | la sede operativa: portón, bicis en fila, tulas y el camión de balance (lugar del juego) |
| G-46 ★ | `g46_pos_cerro` | Cerro Nutibara · Pueblito Paisa · Medellín | réplica de un pueblo antioqueño con iglesia blanca, plaza y balcones de colores en la cima, la ciudad abajo |
| G-47 | `g47_pos_mamm` | MAMM · Ciudad del Río · Medellín | museo en una antigua bodega de ladrillo con un volumen de acero oxidado, parque y patinadores |
| G-48 | `g48_pos_poblado` | Parque del Poblado · Medellín | parque fundacional con su iglesia blanca y árboles grandes |
| G-49 | `g49_pos_aeropuerto` | Aeropuerto Olaya Herrera · Medellín | terminal blanca de estilo art déco con su torre y avionetas en la pista |
| G-50 | `g50_pos_lleras` | Parque Lleras · Medellín | parque arborizado rodeado de cafés y restaurantes, de tarde |
| G-51 | `g51_pos_terminals` | Terminal del Sur · Medellín | terminal de buses del sur, buses intermunicipales, montañas al fondo |
| G-52 ★ | `g52_pos_eafit` | Universidad EAFIT · Medellín | campus con lago y árboles, edificios de ladrillo y una iguana tomando el sol |
| G-53 ★ | `g53_pos_envigado` | Parque de Envigado · Envigado | parque principal con su iglesia de dos torres, árboles y bancas |
| G-54 | `g54_pos_itagui` | Parque de Itagüí · Itagüí | parque principal con su iglesia y vida de pueblo |
| G-55 | `g55_pos_sabaneta` | Parque de Sabaneta · Sabaneta | parque principal con su iglesia y fondas alrededor, sin letreros |
| G-56 | `g56_pos_estrella` | Parque de La Estrella · La Estrella | parque principal con su basílica y montañas cercanas |
| G-57 | `g57_pos_barbosa` | Parque de Barbosa · Barbosa | parque de pueblo cálido con su iglesia, palmas y un puesto de piñas |
| G-58 | `g58_pos_girardota` | Parque de Girardota · Girardota | parque con su gran catedral de ladrillo y peregrinos |
| G-59 | `g59_pos_copacabana` | Parque de Copacabana · Copacabana | parque principal con su iglesia y montañas verdes |
| G-60 | `g60_pos_quitasol` | Cerro Quitasol · Bello | gran cerro verde sobre Bello y senderistas |
| G-61 | `g61_pos_fabricato` | Fabricato · Bello | fábrica textil histórica de ladrillo con chimeneas altas |
| G-62 | `g62_pos_hospbello` | Hospital Marco Fidel Suárez · Bello | hospital de fachada sencilla, ambulancia y jardín al frente |
| G-63 | `g63_pos_otraparte` | Casa Museo Otraparte · Envigado | casa blanca de estilo campestre con jardín y café al aire libre |
| G-64 | `g64_pos_ditaires` | Parque Ditaires · Itagüí | parque ecológico con árboles grandes, lago y familias |
| G-65 | `g65_pos_caldas` | Parque de Caldas · Caldas | parque principal con su iglesia, en el sur frío del valle, gente con ruana |
| G-66 | `g66_pos_nacimiento` | Alto de San Miguel · Caldas | bosque de niebla donde nace el río Medellín, una quebrada cristalina entre helechos |
| G-67 ★ | `g67_pos_comuna13` | Comuna 13 · Escaleras eléctricas · Medellín | escaleras eléctricas al aire libre con techos naranjas subiendo la ladera, grafitis coloridos de figuras (sin letras) y casas de ladrillo |
| G-68 ★ | `g68_pos_bibespana` | Parque Biblioteca España · Medellín | tres edificios oscuros con forma de rocas en lo alto de la ladera, junto al metrocable |
| G-69 ★ | `g69_pos_palacio` | Palacio de la Cultura · Medellín | palacio de estilo gótico con fachada a cuadros blancos y negros |
| G-70 ★ | `g70_pos_catedral` | Catedral Metropolitana · Medellín | gran catedral de ladrillo frente a un parque con palomas |
| G-71 | `g71_pos_parquenorte` | Parque Norte · Medellín | parque de diversiones con rueda de Chicago y montaña rusa |
| G-72 | `g72_pos_unidadbelen` | Unidad Deportiva de Belén · Medellín | canchas, pista atlética y coliseo, gente haciendo deporte |
| G-73 | `g73_pos_memoria` | Museo Casa de la Memoria · Medellín | edificio contemporáneo de concreto en un parque, con un jardín sereno |
| G-74 | `g74_pos_trescruces` | Cerro de las Tres Cruces · Medellín | cerro con tres cruces blancas en la cima y gente subiendo al amanecer |

### G-80 a G-83 · Panorámicas por capas
- 21:9 · 4 capas por zona y momento · `gNN_pan_<zona>_<momento>_<capa>.png`, con capa `1` lejana, `2` laderas, `3` ciudad y `4` frente.
- Prioridad: centro de día y de noche → occidente de día → sur de día → norte de tarde → lo demás.
```
[PROMPT BASE]
Capa [N] de 4 de una panorámica lateral (vista de perfil, para desplazamiento horizontal como en un juego de plataformas) de [ZONA], Medellín, [MOMENTO]. Contenido de la capa: [CAPA]. Relación 21:9. El borde izquierdo debe continuar exactamente el borde derecho, porque la imagen se repite en bucle. [Capas 2 a 4: por encima de la silueta, fondo magenta plano #FF00FF.]
```

| Capa | Contenido |
|---|---|
| 1 · lejana | cielo del momento con nubes y las montañas más lejanas del valle en tonos azulados (escena completa) |
| 2 · laderas | cerros y laderas con barrios de casas de ladrillo, techos de zinc y teja y, donde aplique, cables del metrocable subiendo |
| 3 · ciudad | edificios de ladrillo y de vidrio, los lugares de la zona y el viaducto gris del metro con un tren |
| 4 · frente | ciclorruta con bordes verdes, andén, guayacanes, postes de luz, bancas y una estación EnCicla pequeña |

| Encargo | Zona | Lugares de la capa 3 |
|---|---|---|
| G-80 | `centro` | rascacielos con punta de aguja, palacio a cuadros blancos y negros, catedral de ladrillo, viaducto sobre la ciudad |
| G-81 | `norte` (Bello) | chimeneas de fábrica textil, Cerro Quitasol, terminal de buses, casas de ladrillo |
| G-82 | `sur` (Envigado, Sabaneta, Itagüí, La Estrella) | torres de las iglesias de los parques, fábricas bajas, montañas cercanas, más verde |
| G-83 | `occidente` (Laureles, Floresta, Belén) | casas bajas con antejardín, glorietas arborizadas, estadio, Cerro Nutibara |

| Momento | Archivo | Luz |
|---|---|---|
| Día | `dia` | cielo azul `#56c7ff`, sol alto |
| Tarde | `tarde` | cielo naranja y rosado, sombras largas |
| Noche | `noche` | azul noche, ventanas encendidas, faroles amarillos |
| Alumbrados | `alumbrados` | noche de diciembre con luces de colores en árboles, río y puentes (solo centro y occidente) |

### G-84 a G-89 · Fiestas (ambiente)
- 16:9 · escena completa · `gNN_fie_<fiesta>.png`
```
[PROMPT BASE]
Escena de fiesta en Medellín: [FIESTA]. Bicis EnCicla y ciclistas con casco en la escena. Vista tres cuartos, ambiente alegre y familiar. Escena completa.
```

| Encargo | Archivo | Fiesta |
|---|---|---|
| G-84 | `g84_fie_flores` | Feria de las Flores (agosto): desfile de silleteros con grandes silletas de flores a la espalda, gente aplaudiendo, bicis adornadas con flores |
| G-85 | `g85_fie_alumbrados` | Navidad y Alumbrados (diciembre y enero): el río y sus puentes llenos de luces de colores de noche, familias paseando, bicis con luces |
| G-86 | `g86_fie_velitas` | Noche de las Velitas (7 de diciembre): andenes y balcones con velitas y faroles de papel de colores, familias, una estación cerrando |
| G-87 | `g87_fie_halloween` | Halloween (31 de octubre): niños con disfraces tiernos recorren una ciclorruta con sus familias; calabazas y dulces, sin nada de terror |
| G-88 | `g88_fie_libro` | Fiesta del Libro y la Cultura (septiembre, Jardín Botánico): carpas de libros bajo el orquideorama, lectores, bicis parqueadas |
| G-89 | `g89_fie_ciclovia` | Ciclovía de los domingos: avenida cerrada a los carros, familias en bici y en patines, gente trotando, conos naranjas y guías con chaleco |

### G-90 a G-96 · Huevos de pascua del Metro (parte 10)
- Si en *El Metro* ya existe la hoja de un personaje, úsala como referencia y no la repitas: solo adáptala al estilo de este documento.

| Encargo | Archivo | Qué dibujar | Formato |
|---|---|---|---|
| G-90 | `g90_per_rosalba_hoja` + 3 retratos | Rosalba, conductora del Metro de unos 60 años que manejó el primer tren de 1995: canas #dcd8d0, uniforme azul #12446c con franja #1C5C9C, pañoleta y termo de tinto | como G-01 |
| G-91 | `g91_per_nieta_hoja` + 3 retratos | La nieta de Rosalba, 16 años: chaqueta azul, morral y tenis blancos; con casco, aprendiendo a montar en bici EnCicla | como G-01 |
| G-92 | `g92_per_efrain_hoja` | Don Efraín, de unos 65 años, del Puesto de Control del Metro: chaqueta gris #5a6470 y audífonos de radio | hoja 16:9 |
| G-93 | `g93_obj_arepas_marleny` | Doña Marleny, de unos 55 años, con ruana roja #c8201f, en su puesto de arepas con parrilla de carbón | perfil, magenta |
| G-94 | `g94_veh_alimentador` | Bus alimentador del metro, blanco con franja azul #1C5C9C y sin texto, con Wílmar al volante (unos 40 años, piel #8a5a3b, camisa blanca, gorra azul) | perfil, magenta |
| G-95 | `g95_esc_primer_tren` | 4:20 a. m. frente a la estación Niquía del metro: neblina, faroles amarillos, cielo azul oscuro que empieza a aclarar; Rosalba, con su termo, saluda a Wilson que pasa en el camión de balance | 16:9, escena |
| G-96 | `g96_esc_ultima_vuelta` | 10 p. m.: el último tren pasa por el viaducto; abajo, Santi recibe la última bici del día y saluda a Rosalba, que se asoma desde la cabina; luces de la ciudad | 16:9, escena |

### G-100 a G-115 · Escenas de la historia “Un día del valle”
- 16:9 · escena completa · `gNN_esc_dia<NN>.png` (por ejemplo `g100_esc_dia01.png`).
- La descripción de cada escena la escribe el Guionista en **H-80**. Sin ella, usa la línea de la tabla.
```
[PROMPT BASE]
Escena de historia, viñeta a pantalla completa: [DESCRIPCIÓN DE H-80]. Personajes idénticos a sus hojas adjuntas. Vista tres cuartos, luz según la hora. Escena completa.
```

| Encargo | Hora · lugar | Momento |
|---|---|---|
| G-100 | 4:00 a. m. · Casa EnCicla | Don Rubén arma las tulas a la luz de una lámpara |
| G-101 | 4:45 a. m. · Floresta | Santi espera la tula frente a su estación todavía cerrada |
| G-102 | 4:50 a. m. · Terminal del Norte | Wilson enciende el camión de balance |
| G-103 | 5:30 a. m. · Sala de control | Cata abre el mapa: el valle amanece en rojo y azul |
| G-104 | 6:30 a. m. · Taller, Aranjuez | Don Jairo escucha una cadena seca |
| G-105 | 7:15 a. m. · Belén | Doña Luz frena en el semáforo en rojo en plena hora pico |
| G-106 | 9:00 a. m. · Bodega, Guayabal | Yuli revisa que el pedido salga completo |
| G-107 | 10:30 a. m. · Envigado | Ing. Paola revive un tótem apagado |
| G-108 | 11:30 a. m. · Zona Envigado | Kevin llega al relevo de almuerzo |
| G-109 | 12:30 p. m. · Laureles | Maryi pone a bailar a toda una estación |
| G-110 | 2:00 p. m. · Un parque de Manrique | Jhon rescata una bici abandonada |
| G-111 | 3:00 p. m. · Belén | Doña Marta y la brigada del mes dejan brillando el habitáculo |
| G-112 | 6:15 p. m. · Corredor UdeA–Hospital Infantil | carrera contra las 7 p. m., cuando terminan las eléctricas |
| G-113 | 8:59 p. m. · Floresta | el último préstamo del día |
| G-114 | 10:00 p. m. · Cierre | todas las bicis en su anclaje; Don Rubén recoge las tulas |
| G-115 | Domingo · Ciclovía | epílogo: los 15 años de EnCicla, todo el reparto pedaleando junto |

### G-120 a G-124 · Arte clave
| Encargo | Archivo | Relación | Qué dibujar |
|---|---|---|---|
| G-120 | `g120_clave_portada_vertical.png` | 9:16 | Los 12 personajes en una ciclorruta del valle al atardecer, Santi y Doña Luz al frente con bicis EnCicla, el viaducto del metro y las montañas detrás, guayacanes. Tercio superior más limpio: ahí va el título |
| G-121 | `g121_clave_portada_horizontal.png` | 16:9 | La misma composición en horizontal; tercio izquierdo más limpio para el título |
| G-122 | `g122_clave_compartir.png` | 16:9 | Doña Luz y Santi pedalean juntos hacia la cámara por una ciclorruta con el valle detrás y mucho cielo (la recorto a 1200×630) |
| G-123 | `g123_clave_icono.png` | 1:1 | Ícono de la app: una bici EnCicla de tres cuartos sobre un círculo verde claro, fondo azul oscuro liso, formas muy simples; debe entenderse a 48 px |
| G-124 | `g124_clave_carga.png` | 9:16 | Pantalla de carga: amanecer sobre el valle visto desde una ladera, la ciudad encendiéndose y un ciclista subiendo |

---

# 7 · Encargos de ChatGPT (C)

### 7.0 Prompt base de ChatGPT (pégalo al inicio de cada encargo)
```
Estilo "Juega EnCicla": pixel art estricto de videojuego de 16 bits. Contorno de 1 píxel #0a1424, 2 o 3 tonos por color, luz desde arriba a la izquierda, máximo 32 colores de esta paleta: #0e2d55, #0a2342, #143a6b, #9bd341, #c4ec7c, #5e9a1e, #4a9a2c, #ffffff, #f4efd8, #ffc93c, #ff6b5a, #56c7ff, #c0623b, #9aa7b8, #d6dde6 y tonos de piel naturales. Fondo magenta plano #FF00FF, sin sombras ni degradados; el magenta no aparece dentro del dibujo. Sin texto, letras, números, logos ni marcas. Hoja de 1024×1024 en una cuadrícula de 4×4 celdas iguales de 256 px: cada elemento centrado en su celda, ocupando cerca del 80 % y sin tocar los bordes. Todo a la misma escala dentro de la hoja.
```
- **Sprites cenitales:** agrega `Vista cenital exacta a 90°, como un mapa. Cada personaje o vehículo mira hacia arriba (norte).`
- **Animaciones:** cada fila es un personaje y sus 4 celdas son los 4 cuadros del ciclo, en orden.
- Con Python, revisa que el fondo sea `#FF00FF` exacto, recorta las celdas si hace falta y nombra los archivos.

### C-00 · Prueba
- `c00_ico_prueba.png` · 1:1 · un solo ícono: **el oficio Anfitrión** (un habitáculo pequeño con mostrador y una bici EnCicla al lado), fondo magenta.

### C-01 a C-03 · Íconos y logros
| Encargo | Archivo | Celdas (en orden, de izquierda a derecha y de arriba abajo) |
|---|---|---|
| C-01 | `c01_ico_oficios.png` | usuario (bici EnCicla de perfil) · anfitrión (habitáculo con bici) · mecánico (llave cruzada con un rin) · bodega (caja con una llanta) · apoyo (morral con llaves) · pausas activas (persona estirando los brazos con notas musicales) · limpieza (escoba y rociador con destellos) · técnico (tótem con un rayo) · rescate (bici con una flecha curva de regreso) · balance (camión con bicis) · monitoreo (pantalla con mapa y puntos) · supervisor (radio y tabla con ✓) · modo libre (pin sobre montañas) · multijugador (dos bicis lado a lado) · reto QR (cuadro QR estilizado) · historia (libro abierto con una bici) |
| C-02 | `c02_ico_acciones.png` | prestar (bici saliendo del anclaje con flecha) · devolver (bici entrando con flecha) · renovar (reloj con flecha circular) · timbre (campana de bici) · mapa (mapa plegado) · destino (pin de GPS) · foto (cámara) · pausa (dos barras) · controles (joystick) · música (nota) · gráficos (cubo de píxeles) · tutor (globo de diálogo con un bombillo) · compartir (tres nodos unidos) · energía (batería con rayo) · postal (sello postal con montañas) · alerta (triángulo con !) |
| C-03 | `c03_ico_logros_1.png` · `c03_ico_logros_2.png` | una **medalla redonda** por logro, con un símbolo grande en el centro: los 21 logros de 9.8, más *Saludo de alimentador* y *Frenada al centímetro* (10.10). Borde verde claro sobre azul oscuro; las secretas, borde ámbar |

### C-10 a C-16 · Sprites cenitales
| Encargo | Archivo | Contenido |
|---|---|---|
| C-10 | `c10_spr_bicis.png` | bicis solas, estacionadas: EnCicla mecánica · EnCicla eléctrica · propia roja · propia amarilla · propia negra · propia azul cielo · EnCicla con llanta pinchada · sin cadena · sin sillín · tirada en el piso, de lado · con un tinto en la canasta · adornada con flores · con luces de navidad · bici de niño · triciclo de carga · bici de carreras |
| C-11 | `c11_spr_ciclistas_1.png` a `_4.png` | personajes **en bici EnCicla**, 4 cuadros de pedaleo por fila. Hoja 1: Doña Luz, Santi, Don Jairo, Yuli · hoja 2: Kevin, Maryi, Doña Marta, Paola · hoja 3: Jhon, Wilson, Cata, Don Rubén · hoja 4: cuerpos base del jugador (mujer joven, hombre joven, niño o niña, persona mayor) con ropa neutra |
| C-12 | `c12_spr_caminando_1.png` a `_4.png` | los mismos personajes **a pie**, 4 cuadros de caminar por fila, en el mismo orden de hojas |
| C-13 | `c13_spr_acciones.png` | fila 1: Jhon pedalea con una mano y lleva otra bici de la otra · fila 2: Doña Marta barre · fila 3: Maryi baila (brazos arriba, a la izquierda, a la derecha, abajo) · fila 4: Santi entrega una bici |
| C-14 | `c14_spr_peatones_1.png` a `_4.png` | 16 peatones, 4 cuadros de caminar cada uno: estudiante con morral · oficinista con maletín · señora con bolsas de mercado · abuelo con bastón · niña con casco y patines · vendedor de frutas con carrito · turista con cámara · persona trotando · mamá con coche de bebé · persona en silla de ruedas · vendedor de tintos con termo · agente de tránsito con chaleco #c7e000 · perro · gato · palomas · pareja caminando |
| C-15 | `c15_spr_vehiculos.png` | carro rojo · carro blanco · carro gris · carro azul · taxi amarillo · moto con conductor y casco · moto con parrillero y cascos · buseta urbana · alimentador del metro (blanco con franja azul #1C5C9C) · bus articulado verde azulado #0E6F76 · camión de balance EnCicla con bicis en la plataforma · camión de reparto · patrulla de tránsito · ambulancia · volqueta · chiva de colores (fiestas). Escala común: una bici mide un cuarto de un carro |
| C-16 | `c16_veh_perfil.png` | de **perfil**, para la panorámica: carro · taxi amarillo · moto · buseta · alimentador · bus articulado · tren del metro de 2 vagones (azul #1C5C9C) · cabina de metrocable (verde lima #B8CF40) |

### C-20 a C-22 · Ciudad: texturas, vegetación y fachadas
| Encargo | Archivo | Contenido |
|---|---|---|
| C-20 | `c20_tex_<material>.png` (una imagen de 512×512 por material) | Texturas que **se repiten sin costuras** por los cuatro lados: `asfalto` · `asfalto_linea` (línea blanca discontinua) · `cebra` · `ciclorruta` (verde #4a9a2c, bordes #9bd341) · `anden_baldosa` · `anden_ladrillo` · `adoquin` · `pasto` · `pasto_flores` · `tierra` · `rio` (agua del río canalizado) · `quebrada` · `viaducto` (vista superior con rieles) · `techo_losa` · `techo_teja` · `techo_zinc` · `arena` · `cancha` · `madera` · `piso_estacion` |
| C-21 | `c21_spr_vegetacion.png` | vista cenital con sombra suave hacia abajo a la derecha, dentro de la celda: guayacán amarillo florecido · guayacán rosado florecido · ceiba · mango · palma · yarumo · bambú · arbusto · jardín de flores · matera · árbol pequeño de andén · seto · flores de Moravia · árbol de navidad iluminado · árbol con alumbrados · tronco cortado |
| C-22 | `c22_fac_<tipo>.png` (512×512 cada una) | Fachadas para los edificios 3D y la panorámica, repetibles en horizontal y vertical: `ladrillo_ventanas` · `apartamentos_blancos` · `torre_vidrio` · `casa_colores_balcon` · `local_persiana` (sin letreros) · `fabrica_ladrillo` · `iglesia_ladrillo` · `casa_ladera` (ladrillo, zinc y rejas) · `institucional_gris` · `muro_grafiti` (figuras, sin letras) · `muro_enredadera` · `garaje` |

### C-30 a C-38 · Objetos de minijuegos (una hoja de 4×4 por oficio)
| Encargo | Archivo | Objetos |
|---|---|---|
| C-30 | `c30_obj_mecanico.png` | llanta pinchada · parche · bomba de aire · llave inglesa · destornillador · cadena · aceitera · pastilla de freno · sillín · pedal · rin con radios · neumático (cámara de aire) · guaya de freno · manubrio · luz delantera · luz trasera |
| C-31 | `c31_obj_bodega.png` | 6 cajas de repuestos con pictograma y color propio (llantas azul, cadenas verde, frenos ámbar, sillines coral, luces cielo, herramientas gris) · estantería vacía · estantería llena · carretilla · estiba · cinta de embalar · tabla de inventario · caja abierta · caja dañada · marco de bici nuevo · rueda nueva |
| C-32 | `c32_obj_tecnico.png` | tótem cerrado · tótem abierto por dentro · anclaje con LED verde · rojo · ámbar · apagado · celular de estación sano · con la pantalla rota · power bank lleno · vacío · cable USB · tarjeta electrónica · fusible · tablero eléctrico · multímetro · cinta aislante |
| C-33 | `c33_obj_anfitrion.png` | tula (maletín azul oscuro) · llavero de la estación · celular de préstamo · tarjeta de transporte azul sin logo ni texto · carné · sello · planilla · radio · linterna · sombrilla · botiquín · vaso de tinto · reloj de pared · candado · cono · campana de mostrador |
| C-34 | `c34_obj_limpieza.png` | escoba · trapero · paño · bolsa de basura · balde con agua · rociador · guantes · recogedor · mancha de barro · polvo · telaraña · chicle · hojas secas · vaso desechable · papel arrugado · destello de limpio |
| C-35 | `c35_obj_pausas.png` | parlante portátil · flecha de baile arriba · abajo · izquierda · derecha (verde claro) · botella de agua · toalla · estrella de “perfecto” · nota musical · colchoneta · banda elástica · reloj · corazón · confeti · brillo · tenis |
| C-36 | `c36_obj_rescate_balance.png` | bici abandonada en el pasto · amarrada a un poste · con hojas encima · en un charco · volteada · eslinga · rampa del camión · plataforma con 6 bicis · plataforma vacía · anclaje rápido · conos · cinta de seguridad · chaleco · guantes · linterna · mapa doblado |
| C-37 | `c37_obj_monitoreo.png` | marcador de estación vacía (rojo) · normal (verde) · llena (azul) · cerrada (gris) · eléctrica (con rayo) · con anfitrión · automática · pantalla pequeña · alerta · flecha de ruta · camioncito · reloj · gráfico de barras sin números · audífonos · taza de tinto · teclado |
| C-38 | `c38_obj_ciudad.png` | tinto en taza · termo · arepa · mango biche en vaso · empanada · salpicón · botella de agua · cámara de fotos · casco · guantes · hoja verde (coleccionable) · postal · candado de la bici propia · mapa · gafas de sol · paraguas |

### C-40 y C-41 · Interfaz y mapa
| Encargo | Archivo | Contenido |
|---|---|---|
| C-40 | `c40_ui_botones.png` · `c40_ui_marcos.png` | botón principal verde (normal, presionado, apagado) · botón secundario azul · botón redondo · marco de diálogo con espacio para retrato (esquinas y bordes por separado, para estirarlo) · globo de diálogo · pastilla de información · barra de progreso vacía y llena · interruptor · casilla con ✓ · estrella vacía y llena · corazón · reloj de préstamo · dedo de toque · flecha de navegación |
| C-41 | `c41_ui_mapa.png` | pin de destino tipo GPS verde · flecha del jugador · marcadores de estación por tipo (con anfitrión, automática, eléctrica, mixta) y por estado (vacía, normal, llena, cerrada) · marcador de lugar con postal · marcador de misión · marcador de amigo · marco redondo del minimapa · rosa de los vientos sin letras |

### C-50 · Decoraciones de fiestas (cenitales)
- `c50_dec_fiestas_1.png` y `_2.png`: silleta de flores · macetas de flores · guirnalda de luces · árbol con alumbrados · farol de papel · velita encendida · banderín de Colombia (amarillo, azul y rojo) · banderín de Antioquia (blanco y verde) · calabaza · telaraña de adorno · globos · corazones · libros apilados · carpa de feria · fuegos artificiales · cono de ciclovía · confeti · estrella de navidad · pesebre pequeño · ramo de palma · ramo de flores · caja de regalo · serpentinas · bandera de cuadros de llegada.

### C-60 · Marcadores de lugares para el mapa
- `c60_ico_lugares_1.png` y `_2.png`: un marcador redondo por tipo de lugar, en este orden: iglesia · terminal · cerro con antena · campus · jardín de Moravia · orquideorama · cubos rojos (Explora) · estadio · escultura redonda · rascacielos de aguja · teatro escalonado · parque con árboles · pie descalzo · postes de luz · Casa EnCicla · pueblito en el cerro · fábrica de acero oxidado · avión · escalera eléctrica · rocas oscuras (biblioteca) · palacio a cuadros · catedral de ladrillo · rueda de Chicago · coliseo · casa de la memoria · tres cruces · chimeneas · hospital · casa blanca con jardín · lago con árboles · nacimiento del río · aeropuerto.

### C-70 y C-71 · Huevos de pascua del Metro
| Encargo | Archivo | Contenido |
|---|---|---|
| C-70 | `c70_obj_metro.png` | termo de tinto de Rosalba · taza de tinto humeante · pañoleta · gorra azul de Wílmar · arepa en la parrilla · radio con audífonos · tren del metro cenital, 2 vagones azul #1C5C9C · cabina de metrocable cenital #B8CF40 · tranvía cenital #59AB42 · alimentador cenital · medalla “La última vuelta” (taza de tinto) · “Antes del primer tren” (luna y tren) · “Ni una gota” (taza en equilibrio) · “Punta a punta” (dos pines) · “Ciudad colgante” (cabina de cable) · “Turno de noche” (luna y bici) |
| C-71 | `c71_spr_metro.png` | 4 cuadros por fila: Rosalba caminando con su termo · la nieta en bici EnCicla con casco · Wílmar caminando · Doña Marleny volteando arepas |

### C-99 · Consolidación final
Cuando todas las IA terminen, ChatGPT junta todas las entregas y arma las **tres versiones finales** (12.5).

---

# 8 · Encargos del Guionista (H)

**Reglas de escritura**
- Español de Colombia con sabor paisa, cálido y con humor. Frases cortas. Una idea por frase.
- Respeta los límites de caracteres (incluyen espacios). Los textos se leen en un celular, sobre el juego.
- Usa solo los datos de la parte 9. Lo que no esté, márcalo *por confirmar*; no lo inventes.
- Cada encargo se entrega legible (`.md`) y en JSON válido (`.json`), en UTF-8.

| Encargo | Archivo | Qué escribir |
|---|---|---|
| **H-00** | `h00_prueba.md` | Prueba: una frase (máx. 120) de Doña Luz, Santi y Don Rubén ante un usuario que devuelve la bici diez minutos tarde |
| **H-01** | `h01_biblia.md` | Biblia narrativa (1 página): tono, temas (cuidado, puntualidad, convivencia vial, orgullo del oficio, la ciudad), glosario paisa permitido (mijo, mija, parce, ¿sí o qué?, bacano, de una, pues, ome, ¡Ave María!, listo pues, a la orden, camellar, tinto) y palabras prohibidas (groserías, insultos, burlas a barrios) |
| **H-02** | `h02_voces.json` | Ficha de voz de los 12 personajes: saludo, muletilla, cómo celebra, cómo regaña, cómo consuela y una frase típica (máx. 80 cada una) |
| **H-10** | `h10_dia_del_valle.json` | Historia principal **“Un día del valle”**: 16 capítulos (los de G-100 a G-115, mismo orden y horas) con este formato ↓ |
| **H-20** | `h20_oficios.json` | Un texto por cada uno de los **22 turnos** (9.5), con el formato del juego `{ "t", "a", "d" }`: título (máx. 28), antes del turno (máx. 220) y después de aprobarlo (máx. 160). Mejora los textos actuales (Anexo A) sin cambiar sus datos. Además, propón **2 turnos nuevos por oficio** (nombre, horario y texto), marcados como *propuesta* |
| **H-30** | `h30_ciudad.json` | 96 frases de la ciudad viva (máx. 60): 12 por contexto: mañana, hora pico, mediodía, lluvia, noche, ciclovía del domingo, fiesta y cerca de una estación. Hablan peatones, usuarios, vendedores y conductores amables |
| **H-40** | `h40_logros.json` | 12 logros nuevos para el contenido nuevo: nombre (máx. 24) y descripción (máx. 60); revisa también los nombres actuales (9.8) |
| **H-50** | `h50_tutor.json` | Compañero del tutorial: 3 consejos por oficio y 3 del modo libre (máx. 80) |
| **H-60** | `h60_fiestas.json` | Por cada fiesta de 9.6: título, frase de un personaje (máx. 140) y misión sugerida (máx. 90) |
| **H-70** | `h70_metro.json` | Cameos del Metro (parte 10): diálogos (máx. 160) de Rosalba, la nieta, Don Efraín, Doña Marleny y Wílmar para cada idea de 10.10, usando las frases guardadas donde encajen; y la minihistoria **“La nieta aprende a pedalear”** en 5 escenas con el formato de H-10 |
| **H-80** | `h80_guion_visual.json` | Para cada capítulo de H-10, la descripción de su escena para Gemini (máx. 400): encuadre, personajes, acción, hora, luz y detalles del lugar |

**Formato de H-10** (y de la minihistoria de H-70):
```json
{
  "id": "dia-01",
  "hora": "4:00 a. m.",
  "lugar": "Casa EnCicla",
  "oficio": "supervisor",
  "titulo": "Las tulas de las cuatro",
  "escena": "Qué pasa, para el guion visual (máx. 300)",
  "antes": "Lo que dice el personaje antes de jugar (máx. 220)",
  "despues": "Al aprobar (máx. 160)",
  "fallo": "Si no aprueba (máx. 120)",
  "npc": ["Frase de la ciudad (máx. 60)", "…", "…"],
  "consejo": "Seguridad vial o cultura ciudadana (máx. 90)"
}
```
Los valores de `oficio` son: `usuario`, `anfitrion`, `mecanico`, `bodega`, `apoyo`, `pausas`, `limpieza`, `tecnico`, `rescate`, `balance`, `monitoreo` y `supervisor`.

---

# 9 · EnCicla y el valle: datos para crear

## 9.1 Horarios (como están en el juego)
| Día | Préstamo | Devolución | Personal |
|---|---|---|---|
| Lunes a viernes | 5:30 a. m. – 8:59 p. m. | hasta las 10:00 p. m. | el supervisor arma las tulas a las 4 a. m.; el anfitrión recibe la tula a las 5 a. m. |
| Sábado | 6:30 a. m. – 6:59 p. m. | hasta las 8:00 p. m. | anfitriones en dos turnos: 6:00 a. m. – 1:30 p. m. y 1:00 p. m. – 8:30 p. m.; supervisores desde 1 hora antes hasta 30 minutos después |
| Domingos y festivos | 8:00 a. m. – 4:00 p. m. | hasta las 4:00 p. m. | **solo estaciones automáticas**; los anfitriones descansan |
| Bicis eléctricas | hasta las 7:00 p. m. | — | las estaciones solo eléctricas cierran a las 8:00 p. m. |

## 9.2 Préstamo en el modo libre
- Con bici de EnCicla: **una hora** por préstamo; se **renueva** en cualquier estación. El reloj del juego corre más despacio.
- Renovar o devolver tarde gasta un **strike**: la cuenta empieza con **10**. Sin strikes, cada retraso trae una **suspensión** de 3, 7, 15, 30 y 60 días.
- Si cierra el sistema y no devolviste la bici, también cuenta como retraso.
- **Bici abandonada:** si la dejas sola, un anfitrión, un funcionario o un usuario puede reportarla. El **reporte negativo** queda para siempre.
- Con **bici propia** el modo libre dura las 24 horas.

## 9.3 Estaciones y corredores eléctricos
- **133 estaciones** en el juego: con anfitrión (manuales), automáticas, eléctricas y mixtas.
- Corredores de bici eléctrica (salen de una estación mixta y llegan a una solo eléctrica):

| Corredor | Desde (mixta) | Hasta (solo eléctricas) |
|---|---|---|
| 1 | Floresta | C4TA |
| 2 | UdeA | Hospital Infantil |
| 3 | San Cayetano (Sabaneta) | La Estrella |
| 4 | Pascual Bravo | Hospital Pablo Tobón Uribe |

## 9.4 El valle
Diez territorios, de norte a sur: **Barbosa, Girardota, Copacabana, Bello, Medellín, Itagüí, Envigado, Sabaneta, La Estrella y Caldas**. El río Medellín nace en el Alto de San Miguel (Caldas) y atraviesa el valle de sur a norte.

## 9.5 Oficios
| Oficio | Personaje | Qué hace en el juego | Turnos en el juego (entre semana) |
|---|---|---|---|
| Usuario | Doña Luz | presta, viaja y devuelve antes de la hora; en el modo libre recorre el valle | Primer préstamo · Dos viajes · Día de ciclista |
| Anfitrión | Santi | recibe la tula, abre la estación, presta y recibe bicis, ajusta sillines y cierra | Turno 1 · Apertura (5:00 a. m. – 1:30 p. m.) · Turno 3 · Cierre (1:30 p. m. – 10:30 p. m.) |
| Mecánico | Don Jairo | repara bicis contra el reloj en el taller | Equipo de reparación · Equipo de ensamble (8:00 a. m. – 5:00 p. m.) |
| Bodega | Yuli | clasifica repuestos y despacha pedidos completos | Turno intermedio (8:00 a. m. – 5:00 p. m.) |
| Apoyo | Kevin | recorre su zona: abre estaciones, cubre relevos y hace inventarios | Turno 1 · Apertura y relevos (5:00 a. m. – 1:30 p. m.) · Turno 3 · Relevos y cierre (1:30 p. m. – 10:30 p. m.) |
| Pausas activas | Maryi | visita estaciones a mitad de turno y pone a todos a moverse con un juego de ritmo | Turno intermedio (9:00 a. m. – 6:00 p. m.) |
| Limpieza | Doña Marta | una vez al mes, dos supervisores y el anfitrión limpian el habitáculo | Brigada mensual (9:00 a. m. – 5:00 p. m.) |
| Técnico | Ing. Paola | arregla tótems, luces de los anclajes, celulares y power banks | Turno intermedio (8:00 a. m. – 5:00 p. m.) |
| Rescate | Jhon | encuentra bicis abandonadas y las devuelve llevándolas a mano | Turno de rescate (8:00 a. m. – 5:00 p. m.) |
| Balance | Wilson | mueve bicis en camión de las estaciones llenas a las vacías, por las vías | Turno de apertura (4:00 a. m. – 1:00 p. m.) · Camión especial de 40 bicis (9:00 a. m. – 6:00 p. m.) · Turno de cierre (2:00 p. m. – 11:00 p. m.) |
| Monitoreo | Cata | vigila el mapa desde la sala de control (rojo vacía, azul llena) y despacha | Sala de control (inventario cada hora) · Atención al cliente (llamadas e inscripciones) |
| Supervisor | Don Rubén | arma y entrega las tulas, abre y cierra el sistema y coordina | Turno de apertura (4:00 a. m. – 12:00 m.) · Turno intermedio (9:00 a. m. – 6:00 p. m.) · Turno de cierre (2:00 p. m. – 11:00 p. m.) |

Los sábados, anfitriones y apoyo trabajan de 6:00 a. m. a 1:30 p. m. y de 1:00 p. m. a 8:30 p. m.; los supervisores, de 5:00 a. m. a 1:00 p. m., de 9:00 a. m. a 6:00 p. m. y de 1:00 p. m. a 9:00 p. m. En total hay **22 turnos**, uno por cada texto de historia del Anexo A.

## 9.6 Fiestas del calendario
| Fiesta | Fecha en el juego |
|---|---|
| Año Nuevo | 1 de enero |
| Semana Santa | del Domingo de Ramos al Domingo de Pascua |
| Día del Niño | último sábado de abril |
| Día de la Madre | segundo domingo de mayo |
| Día del Padre | tercer domingo de junio |
| Independencia de Colombia | 19 y 20 de julio |
| Feria de las Flores | 10 días desde el primer viernes de agosto |
| Independencia de Antioquia | 11 de agosto |
| Fiesta del Libro y la Cultura | 10 días desde el segundo viernes de septiembre |
| Amor y Amistad | tercer sábado de septiembre |
| Halloween | 24 al 31 de octubre |
| Noche de las Velitas | 7 y 8 de diciembre |
| Navidad y Alumbrados | 1 de diciembre al 7 de enero |

## 9.7 Lugares
Los 45 lugares con postal están en la tabla de G-30 a G-74. Hay además una **postal secreta** que no aparece en el álbum hasta encontrarla pedaleando.

## 9.8 Logros actuales
Primer pedalazo · ¡Aprobado! · Turno perfecto · En racha · Turista paisa · Conocedor del valle · Álbum completo · Explorador secreto · Ciclorrutero · Pulmón verde · 10 km pedaleados · Buena convivencia · Todero EnCicla · Supervisor de corazón · Más rápido que el bot · Pedalear en compañía · Retador · Maquinista secreto · Jardinero de Moravia · Bici dorada · De Caldas a Copacabana.

## 9.9 Historia de EnCicla (lo que sabemos)
> Datos de prensa y fuentes públicas. **Por confirmar** con la información oficial que entregará el autor.

- **2011 · El piloto.** La idea nació entre estudiantes de EAFIT. El piloto conectó estaciones del metro con universidades por los corredores de las carreras 65 y 70; sus primeros usuarios fueron estudiantes de la Universidad Nacional y de la UPB, y visitantes del Parque Arví. Un registro fecha el inicio el **10 de octubre de 2011**, con seis estaciones manuales; las fuentes hablan de entre 105 y 145 bicis.
- **Quiénes lo hacen posible.** El Área Metropolitana del Valle de Aburrá lo impulsa y lo opera; EAFIT apoyó el piloto.
- **Crecimiento.** Pasó de Medellín a los diez territorios del valle.
- **Bicis eléctricas.** Llegaron con un piloto posterior (fecha por confirmar) y hoy tienen corredores propios (9.3).
- **Cifras.** Cambian según la fecha y la fuente: una fuente anterior habla de 101 estaciones, 2.000 bicis y 112.363 usuarios activos; una publicación reciente, de 156 estaciones y más de 150.000 usuarios registrados.
- **2026 · 15 años.** El aniversario es el telón de fondo de “Un día del valle”.

Fuentes: [EnCicla en Wikipedia](https://en.wikipedia.org/wiki/EnCicla) · [Portafolio: de piloto a referente, 15 años](https://www.portafolio.co/contenido-patrocinado/de-piloto-a-referente-encicla-cumple-15-anos-en-el-valle-de-aburra-505236) · [Alcaldía de Medellín: diez años de EnCicla](https://www.medellin.gov.co/es/sala-de-prensa/noticias/con-los-recorridos-turisticos-encicla-en-el-centro-de-medellin-es-un-parche-se-celebran-diez-anos-del-sistema-de-bicicletas/) · [Telemedellín](https://telemedellin.tv/?p=200223) · [El Colombiano: universitarios estrenarán bicis públicas](https://www.elcolombiano.com/historico/universitarios_estrenaran_145_bicis_publicas-IYEC_153029)

## 9.10 Datos que llegarán
Estaciones con su dificultad por turno, organigrama, horarios por zona, festividades propias de EnCicla y cantidades (bicis, estaciones, personal). Hasta entonces, el juego usa los datos de esta parte.

---

# 10 · Huevos de pascua del Metro (fragmentos guardados)

## 10.1 El juego hermano
*El Metro* es el videojuego del Metro de Medellín del mismo autor. Usa el mismo mapa real del valle. Su historia se llama **“La última vuelta”**.
- Web: https://juanfeliperico369-stack.github.io/MetroZero/
- Repositorio: `juanfeliperico369-stack/MetroZero`

## 10.2 Personajes
| Personaje | Quién es | Colores |
|---|---|---|
| **Rosalba** (~60) | conductora del primer tren, en 1995 | uniforme azul `#12446c` con franja `#1C5C9C`, pañoleta, termo de tinto, canas `#dcd8d0` |
| **La nieta** (16) | nieta de Rosalba | chaqueta azul, morral, tenis blancos |
| **Don Efraín** (~65) | Puesto de Control | chaqueta gris `#5a6470`, audífonos de radio |
| **Doña Marleny** (~55) | vende arepas en Santo Domingo | ruana roja `#c8201f` |
| **Wílmar** (~40) | conductor de alimentador | piel `#8a5a3b`, camisa blanca, gorra azul |
| Agente de tránsito | — | chaleco `#c7e000` |

## 10.3 “La última vuelta”: capítulos
Niquía, 4:30 a. m. · El Puesto de Control · Santo Domingo mira al cielo · Los que alimentan la red · Wílmar presta el timón · Belén – Aranjuez · El articulado · Ayacucho sobre llantas · La hora pico · La última vuelta · Epílogo.

## 10.4 Frases guardadas
- “Mija, despierte. El primer tren sale a las cuatro y media y la ciudad no espera a nadie.”
- “Nadie aplaude al conductor, pero todos llegan.”
- “Los trenes son como los nietos: hay que mandarlos para donde es.”
- “Usted tiene mano.”
- “El valle se ve como un pesebre encendido.”
- “Wílmar pitó dos veces al despedirse.”
- “Y ojo con las motos, mija. Esas se cuelan hasta por el ojo de una aguja.”
- “Sobrevivir a la hora pico es el diploma no oficial…”
- “…sin regar ni una gota.”
- “La red no es de hierro, mija. Es de la gente que la cuida. Cultura Metro, ¿sí o qué?”
- “Tranquila, mija. Nadie nace aprendido. Otra vez.”

## 10.5 Logros de *El Metro*
Frenada al centímetro · Punta a punta · Ciudad colgante · Ni una gota (tinto en equilibrio) · La última vuelta (taza de tinto) · Turno de noche · Antes del primer tren.

## 10.6 Colores de las líneas
| Línea | HEX | Línea | HEX |
|---|---|---|---|
| A | `#1C5C9C` | H | `#EB318E` |
| B | `#E38835` | L | `#8E612A` |
| T (tranvía) | `#59AB42` | M | `#743D90` |
| K | `#B8CF40` | P | `#EC343A` |
| J | `#F6C538` | Metroplús 1 · 2 | `#0E6F76` · `#65A9AC` |

## 10.7 Cultura Metro → Cultura EnCicla
| Cultura Metro | Versión EnCicla |
|---|---|
| Respeta la línea amarilla | Respeta la ciclorruta y la cebra |
| Deja salir antes de entrar | Cede el paso al peatón |
| Cede la silla | Ayuda al que está aprendiendo |
| Mantén limpio | Devuelve la bici limpia y a tiempo |

## 10.8 Fechas
| Fecha | Hito |
|---|---|
| 30 de noviembre de 1995 | inauguración del Metro |
| 28 de febrero de 1996 | Línea B |
| 7 de agosto de 2004 | Metrocable K |
| 3 de marzo de 2008 | Línea J |
| Febrero de 2010 | Línea L (Arví) |
| 22 de diciembre de 2011 | Metroplús |
| 2015–2016 | Tranvía de Ayacucho |
| 2016 | Línea H |
| Febrero de 2019 | Línea M |
| 10 de junio de 2021 | Línea P |
| 30 de noviembre de 2025 | 30 años del Metro |
| Futuro | Metro de la 80 |

## 10.9 Lo que ya existe en *Juega EnCicla*
**Maquinista secreto:** tres timbrazos seguidos debajo de una estación del metro abren el minijuego “¡Maquinista del Metro!” y el logro *Maquinista secreto*.

## 10.10 Ideas de huevos de pascua
| # | Idea | Dónde y cómo se activa | Piezas |
|---|---|---|---|
| 1 | **Antes del primer tren** | modo libre, de 4:00 a 4:29 a. m., cerca de la estación Niquía: Rosalba con su termo dice la frase del primer tren. Logro *Antes del primer tren* | G-90, G-95, C-71, H-70 |
| 2 | **Rosalba en la cabina** | en el Maquinista secreto, Rosalba acompaña: “Usted tiene mano” al ganar y “Tranquila, mija. Nadie nace aprendido. Otra vez.” al perder | G-90, H-70 |
| 3 | **Ni una gota** | modo libre: llevar un tinto en la canasta de una estación a otra sin chocar ni frenar en seco. Logro *Ni una gota* | C-10, C-70 |
| 4 | **Wílmar pita dos veces** | a veces un alimentador pasa y pita dos veces; si le respondes con el timbre, logro *Saludo de alimentador* | G-94, C-15, C-03 |
| 5 | **Las arepas de Doña Marleny** | en las mañanas, cerca de Santo Domingo: comprar una arepa recupera energía | G-93, C-70 |
| 6 | **La red no es de hierro** | en Monitoreo, Don Efraín habla a veces por la radio (“Puesto de Control, ¿me copia?”); al terminar un turno perfecto aparece su frase | G-92, H-70 |
| 7 | **Cumpleaños del Metro** | cada 30 de noviembre, banderines en el viaducto y un aviso: “El Metro cumple N años” | C-50 |
| 8 | **Frenada al centímetro** | devolver la bici exacta en el centro del anclaje y a buena velocidad | C-03 |
| 9 | **Punta a punta** | recorrer el valle de Niquía a La Estrella en una sola salida del modo libre | C-70 |
| 10 | **Ciudad colgante** | visitar las tres zonas de cables (Santo Domingo, San Javier y Arví) | C-70 |
| 11 | **Turno de noche** | pedalear con bici propia y luces entre las 11 p. m. y las 4 a. m. | C-70 |
| 12 | **La última vuelta** | al terminar toda la historia: “Nadie aplaude al anfitrión, pero todos llegan.” y la medalla de la taza de tinto | G-96, C-70 |
| 13 | **La nieta aprende a pedalear** | compañera opcional del tutorial del usuario y minihistoria de 5 escenas | G-91, C-71, H-70 |
| 14 | **Metro de la 80** | vallas de obra por la carrera 80 y un trabajador que dice: “Algún día pasará por aquí” | C-14, H-70 |
| 15 | **Código MetroZero** | escribir *MetroZero* como nombre en el creador desbloquea la pañoleta de Rosalba y el termo de tinto | C-70 |
| 16 | **Juega El Metro** | en los créditos: “¿Te gustan los trenes? Juega El Metro”, con el enlace | — |

## 10.11 Fragmento de código listo para integrar
```js
/* Huevos de pascua de El Metro, el juego hermano. */
const METRO_EGG = {
  web: 'https://juanfeliperico369-stack.github.io/MetroZero/',
  lineas: { A: '#1C5C9C', B: '#E38835', T: '#59AB42', K: '#B8CF40', J: '#F6C538', H: '#EB318E', L: '#8E612A', M: '#743D90', P: '#EC343A', MP1: '#0E6F76', MP2: '#65A9AC' },
  gente: {
    rosalba: { n: 'Rosalba', d: 'conductora del primer tren de 1995', uniforme: '#12446c', franja: '#1C5C9C', pelo: '#dcd8d0' },
    nieta: { n: 'La nieta', d: '16 años, chaqueta azul, morral y tenis blancos' },
    efrain: { n: 'Don Efraín', d: 'Puesto de Control', chaqueta: '#5a6470' },
    marleny: { n: 'Doña Marleny', d: 'arepas en Santo Domingo', ruana: '#c8201f' },
    wilmar: { n: 'Wílmar', d: 'conductor de alimentador', piel: '#8a5a3b' },
    transito: { n: 'Agente de tránsito', chaleco: '#c7e000' }
  },
  frases: {
    primerTren: 'Mija, despierte. El primer tren sale a las cuatro y media y la ciudad no espera a nadie.',
    aplauso: 'Nadie aplaude al conductor, pero todos llegan.',
    aplausoEnCicla: 'Nadie aplaude al anfitrión, pero todos llegan.',
    nietos: 'Los trenes son como los nietos: hay que mandarlos para donde es.',
    mano: 'Usted tiene mano.',
    pesebre: 'El valle se ve como un pesebre encendido.',
    motos: 'Y ojo con las motos, mija. Esas se cuelan hasta por el ojo de una aguja.',
    red: 'La red no es de hierro, mija. Es de la gente que la cuida. Cultura Metro, ¿sí o qué?',
    otraVez: 'Tranquila, mija. Nadie nace aprendido. Otra vez.',
    control: 'Puesto de Control, ¿me copia?',
    la80: 'Algún día pasará por aquí.'
  },
  capitulos: ['Niquía, 4:30 a. m.', 'El Puesto de Control', 'Santo Domingo mira al cielo', 'Los que alimentan la red', 'Wílmar presta el timón', 'Belén – Aranjuez', 'El articulado', 'Ayacucho sobre llantas', 'La hora pico', 'La última vuelta', 'Epílogo'],
  logros: ['Antes del primer tren', 'Ni una gota', 'Saludo de alimentador', 'Frenada al centímetro', 'Punta a punta', 'Ciudad colgante', 'Turno de noche', 'La última vuelta'],
  fechas: [['1995-11-30', 'Inauguración del Metro'], ['1996-02-28', 'Línea B'], ['2004-08-07', 'Metrocable K'], ['2008-03-03', 'Línea J'], ['2011-12-22', 'Metroplús'], ['2021-06-10', 'Línea P']],
  cumple: d => d.getMonth() === 10 && d.getDate() === 30 ? d.getFullYear() - 1995 : 0,   // años del Metro el 30 de noviembre
  codigo: 'metrozero'                                                                     // nombre secreto en el creador
};
```

---

# 11 · Correcciones frecuentes

| Problema | Pide así |
|---|---|
| Salió texto, letras o un logo | “Repite exactamente igual, pero sin ningún texto, letra, número, letrero ni logo.” |
| Fondo blanco, ajedrezado o con degradado | “Fondo magenta plano #FF00FF, uniforme, sin sombras ni degradados.” |
| Magenta dentro del dibujo | “Cambia los tonos rosados y morados del dibujo: el magenta solo va en el fondo.” |
| Perspectiva equivocada en un sprite | “Vista cenital exacta a 90°, como un mapa visto desde arriba; el personaje mira hacia arriba.” |
| No respeta la cuadrícula | “Cuadrícula exacta de 4×4 celdas iguales; cada elemento centrado en su celda, sin tocar los bordes.” O entrega las celdas sueltas |
| El personaje no es igual a su hoja | “Usa la hoja adjunta: misma cara, peinado, ropa y colores.” |
| Demasiado detalle | “Simplifica: formas grandes, máximo 16 colores, que se entienda a 48 píxeles.” |
| Colores de EnCicla equivocados | “Uniforme y bici solo en azul oscuro #0e2d55, verde claro #9bd341 y blanco.” |
| Bici mal dibujada | “Bici urbana con ruedas redondas iguales, cadena y plato a la derecha, canasta adelante, sillín y manubrio alineados.” |
| Manos o caras raras | “Manos simples y cara sencilla, con ojos pequeños y claros.” |
| No parece Medellín | “Agrega ladrillo a la vista, laderas con casas de ladrillo, montañas verdes alrededor, guayacanes y el viaducto del metro.” |
| Luz incoherente | “Luz desde arriba a la izquierda; sombras hacia abajo a la derecha.” |
| Parece foto o 3D | “Pixel art plano, sin brillos plásticos, sin desenfoque ni texturas de foto.” |
| La panorámica no empata | “El borde izquierdo debe continuar exactamente el borde derecho: la imagen se repite en bucle.” |
| Texto largo (Guionista) | “Recorta al límite de caracteres; una idea por frase.” |
| Dato inventado (Guionista) | “Usa solo los datos de la parte 9; lo demás, márcalo por confirmar.” |

---

# 12 · Entregas: el documento de cada IA y las tres versiones

## 12.1 Orden recomendado (de más a menos impacto)
1. Pruebas: **G-00**, **C-00** y **H-00**.
2. Personajes: **G-01 a G-12**, con **H-01** y **H-02**.
3. Sprites de personajes y bicis: **C-11**, **C-12**, **C-10**.
4. Ciudad: **C-20**, **C-21** y **C-22**.
5. Peatones y vehículos: **C-14**, **C-15**.
6. Estaciones e interiores: **G-20 a G-28**.
7. Íconos, logros, interfaz y mapa: **C-01 a C-03**, **C-40**, **C-41** y **C-60**.
8. Objetos de minijuegos: **C-30 a C-38**, y **C-13**.
9. Panorámicas: **G-80 a G-83** (centro primero) y **C-16**.
10. Historia: **H-10**, **H-20** y **H-80**; después las escenas **G-100 a G-115**.
11. Postales: **G-30 a G-74**, primero las 15 con ★.
12. Fiestas: **G-84 a G-89**, **C-50** y **H-60**.
13. Huevos de pascua: **G-90 a G-96**, **C-70**, **C-71** y **H-70**; además **H-30**, **H-40** y **H-50**.
14. Arte clave: **G-120 a G-124**.
15. Consolidación final: **C-99**.

## 12.2 Carpetas y nombres
```
entrega/                 una carpeta por IA (gemini, chatgpt, guionista)
  entrega.md             documento de entrega (obligatorio)
  00_pruebas/            g00_ancla_estilo.png · c00_ico_prueba.png · h00_prueba.md
  personajes/            g01_per_dona_luz_hoja.png · g01_ret_dona_luz_alegre.png …
  estaciones/            g20_est_anfitrion.png … g28_camion_balance.png
  postales/              g30_pos_bello.png … g74_pos_trescruces.png
  panoramicas/           g80_pan_centro_dia_1.png … (1 lejana, 2 laderas, 3 ciudad, 4 frente)
  fiestas/               g84_fie_flores.png …
  metro/                 g90… g96 · c70_obj_metro.png · c71_spr_metro.png
  escenas/               g100_esc_dia01.png … g115_esc_dia16.png
  clave/                 g120_clave_portada_vertical.png …
  iconos/                c01_ico_oficios.png · c02 · c03 · c60
  sprites/               c10_spr_bicis.png · c11_spr_ciclistas_1.png … c16_veh_perfil.png
  ciudad/                c20_tex_asfalto.png … c21 · c22_fac_…
  objetos/               c30_obj_mecanico.png … c38_obj_ciudad.png
  interfaz/              c40_ui_botones.png · c41_ui_mapa.png · c50_dec_fiestas_1.png
  textos/                h01_biblia.md · h10_dia_del_valle.json …
```
- **Nombre:** `<encargo>_<tipo>_<nombre>[_<variante>].<ext>`. El encargo va primero (`g01`, `c10`, `h20`). Todo en minúsculas, sin tildes ni espacios, con guion bajo.
- **PNG** para todo; JPG de buena calidad solo en escenas, postales, fiestas y arte clave.
- Cada imagen lleva al lado un **`.txt` con el mismo nombre** y el **prompt final**.
- Los textos del Guionista van en `.md` y en `.json`, en UTF-8.
- Gemini en la app no crea carpetas: después de cada imagen dice su nombre de archivo y el autor la guarda con ese nombre.

## 12.3 Al terminar: el documento de entrega (obligatorio)
Cuando termines tu trabajo (o una tanda grande), escribe **`entrega.md`** con **todo** lo que hiciste. **Sin este documento, la entrega no está completa.**

```markdown
# Entrega de <IA> · Juega EnCicla · <aaaa-mm-dd>

## Resumen
Qué hiciste, cuántas piezas, qué quedó pendiente.

## Encargos
| Encargo | Archivos | Estado | Notas |
|---|---|---|---|
| G-00 | 00_pruebas/g00_ancla_estilo.png | ✅ listo | aprobado por el autor |

## Detalle por encargo
### G-00 · Ancla de estilo
- Prompt final: …
- Correcciones que hicieron falta: …
- Para integrar: cuadrícula, número de cuadros, punto de apoyo (pies o ruedas), escala.

## Reglas aprendidas
1. …

## Pendientes y dudas
- …
```
Estados: ✅ listo · 🔁 para corregir · ⏳ pendiente · ❌ descartado.

## 12.4 Las tres versiones
El documento de entrega se da, al final, en **tres versiones**:

| # | Versión | Archivo | Contiene |
|---|---|---|---|
| 1 | **PDF maestro** | `encicla_maestro_<ia>_<fecha>.pdf` | todo el trabajo: portada, documento de entrega, cada imagen visible con su encargo, archivo y prompt, y todos los textos |
| 2 | **MD con el código de las imágenes** | `encicla_imagenes_<ia>_<fecha>.md` | cada imagen codificada en base64 entre marcas, con su manifiesto (encargo, ruta, tamaño, SHA-256 y prompt). Con él reconstruyo cada imagen idéntica y la ensamblo en el juego. Si pasa de 45 MB, se divide en partes |
| 3 | **ZIP** | `encicla_entrega_<ia>_<fecha>.zip` | las imágenes originales en sus carpetas, los `.txt` de prompts, los textos, el documento de entrega, el manifiesto y el **PDF maestro** |

- **Cómo se arman:** con el script de 12.6 (Python). ChatGPT lo corre directamente.
- **Si tu herramienta no puede crear archivos** (por ejemplo, Gemini en la app): entrega las imágenes descargables con sus nombres y el texto de `entrega.md` en el chat. El autor se los pasa a ChatGPT (C-99) o a Claude Code, que arman las tres versiones.

## 12.5 Consolidación final (C-99 · ChatGPT)
1. El autor sube a ChatGPT los ZIP de cada IA.
2. ChatGPT los descomprime en `consolidado/gemini/`, `consolidado/chatgpt/` y `consolidado/guionista/`; revisa los nombres y que cada imagen tenga su `.txt`.
3. Corre `python armar_entrega.py armar consolidado final`.
4. Entrega las **tres versiones finales**: `encicla_maestro_final_<fecha>.pdf`, `encicla_imagenes_final_<fecha>.md` y `encicla_entrega_final_<fecha>.zip`, con un resumen en el chat: piezas por IA y lo que falta.

## 12.6 Script `armar_entrega.py`
Cópialo en un archivo `armar_entrega.py` y córrelo con Python 3 (necesita Pillow; con reportlab el PDF queda mejor).
```
python armar_entrega.py armar entrega gemini
python armar_entrega.py desarmar encicla_imagenes_gemini_2026-11-20.md reconstruidas
```
```python
#!/usr/bin/env python3
"""Juega EnCicla · arma y desarma las entregas de arte e historia de las IA.

ARMAR (cada IA al terminar, y la consolidación final C-99):
    python armar_entrega.py armar <carpeta> <ia> [carpeta_salida]
  Lee <carpeta>: imágenes (.png .jpg .webp) con su .txt de prompt al lado, textos (.md .txt .json)
  y el documento de entrega (entrega.md). Crea en carpeta_salida (por defecto listo_<ia>, junto a <carpeta>):
    1. encicla_maestro_<ia>_<fecha>.pdf   PDF maestro con todo el trabajo
    2. encicla_imagenes_<ia>_<fecha>.md    MD con el código (base64) de cada imagen y su manifiesto
    3. encicla_entrega_<ia>_<fecha>.zip    ZIP con las imágenes originales, los textos y el PDF maestro
DESARMAR (reconstruye las imágenes exactas desde el MD y verifica el SHA-256):
    python armar_entrega.py desarmar <archivo.md> [más partes .md] <carpeta_destino>
Requiere Python 3.8+ y Pillow. Con reportlab el PDF queda con mejor texto (si no está, usa Pillow).
"""
import base64, datetime, hashlib, io, json, os, re, sys, zipfile

IMG = ('.png', '.jpg', '.jpeg', '.webp')
TXT = ('.md', '.txt', '.json')
LIM = 45 * 1024 * 1024          # tamaño máximo de cada parte del MD
FUENTES = ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/dejavu/DejaVuSans.ttf',
           '/Library/Fonts/Arial Unicode.ttf', 'C:/Windows/Fonts/arial.ttf']
PAT = re.compile(r'<!-- img:inicio (\S+) sha256=([0-9a-f]{64}) -->\s*```base64\s*\n(.*?)```\s*<!-- img:fin -->', re.S)


def ident(nombre):
    """g01_per_santi_hoja.png -> G-01 · c10_... -> C-10 · h20_... -> H-20"""
    m = re.match(r'([gch])(\d{2,3})_', os.path.basename(nombre).lower())
    return '%s-%s' % (m.group(1).upper(), m.group(2)) if m else '-'


def fuente_ttf():
    for p in FUENTES:
        if os.path.isfile(p):
            return p
    try:
        import matplotlib
        p = os.path.join(matplotlib.get_data_path(), 'fonts', 'ttf', 'DejaVuSans.ttf')
        return p if os.path.isfile(p) else None
    except Exception:
        return None


def leer(ruta):
    with open(ruta, encoding='utf-8', errors='replace') as f:
        return f.read()


def recoger(carpeta, excluir):
    """Devuelve (imágenes, textos, documentos de entrega) como rutas relativas, en orden."""
    rutas = []
    for raiz, dirs, archivos in os.walk(carpeta):
        dirs[:] = sorted(d for d in dirs if not d.startswith('.') and os.path.abspath(os.path.join(raiz, d)) != excluir)
        rutas += [os.path.relpath(os.path.join(raiz, a), carpeta).replace(os.sep, '/') for a in sorted(archivos)]
    imgs = [r for r in rutas if r.lower().endswith(IMG)]
    tallos = {os.path.splitext(r)[0] for r in imgs}
    docs = [r for r in rutas if os.path.basename(r).lower() == 'entrega.md']
    textos = [r for r in rutas if r.lower().endswith(TXT) and r not in docs and os.path.splitext(r)[0] not in tallos]
    return imgs, textos, docs


def manifiesto(carpeta, imgs):
    from PIL import Image
    M = []
    for r in imgs:
        p = os.path.join(carpeta, r)
        with open(p, 'rb') as f:
            b = f.read()
        try:
            with Image.open(p) as im:
                w, h = im.size
        except Exception:
            w = h = 0
        sc = os.path.splitext(p)[0] + '.txt'
        M.append({'id': ident(r), 'ruta': r, 'ancho': w, 'alto': h, 'bytes': len(b),
                  'sha256': hashlib.sha256(b).hexdigest(), 'prompt': leer(sc).strip() if os.path.isfile(sc) else ''})
    return sorted(M, key=orden)


def orden(it):
    """G antes que C, luego por número de encargo y por ruta."""
    i = it['id']
    return ('GCH'.find(i[0]) % 9 if i != '-' else 9, int(i[2:]) if i != '-' else 0, it['ruta'])


def escribir_md(carpeta, salida, base, ia, fecha, M):
    cab = ('# Juega EnCicla · Código de las imágenes · %s · %s\n\n'
           '> Cada imagen va en base64 entre `<!-- img:inicio ruta sha256=... -->` y `<!-- img:fin -->`.\n'
           '> Para reconstruirlas: `python armar_entrega.py desarmar <este .md> <carpeta>` (verifica el SHA-256).\n\n') % (ia, fecha)
    bloques = []
    for it in M:
        with open(os.path.join(carpeta, it['ruta']), 'rb') as f:
            s = base64.b64encode(f.read()).decode('ascii')
        cuerpo = '\n'.join(s[i:i + 76] for i in range(0, len(s), 76))
        bloques.append('### %s · %s\n%d×%d px · %.1f KB · sha256 `%s`\n\n**Prompt:** %s\n\n<!-- img:inicio %s sha256=%s -->\n```base64\n%s\n```\n<!-- img:fin -->\n\n'
                       % (it['id'], it['ruta'], it['ancho'], it['alto'], it['bytes'] / 1024, it['sha256'],
                          ' '.join(it['prompt'].split()) or '(sin prompt)', it['ruta'], it['sha256'], cuerpo))
    partes, actual, tam = [], [], 0
    for b in bloques:
        if actual and tam + len(b) > LIM:
            partes.append(actual); actual, tam = [], 0
        actual.append(b); tam += len(b)
    partes.append(actual)
    sal = []
    for i, p in enumerate(partes, 1):
        nom = base + ('.md' if len(partes) == 1 else '_parte%d.md' % i)
        with open(os.path.join(salida, nom), 'w', encoding='utf-8') as f:
            f.write(cab + ('> Parte %d de %d.\n\n' % (i, len(partes)) if len(partes) > 1 else ''))
            if i == 1:
                f.write('## Manifiesto\n```json\n' + json.dumps(M, ensure_ascii=False, indent=1) + '\n```\n\n')
            f.write('## Imágenes\n\n' + ''.join(p))
        sal.append(nom)
    return sal


def plano(im):
    """Imagen lista para el PDF: el pixel art pequeño se amplía sin suavizar y se aplana sobre gris claro."""
    from PIL import Image
    im = im.convert('RGBA')
    k = max(1, 512 // max(im.size))
    if k > 1:
        im = im.resize((im.width * k, im.height * k), Image.NEAREST)
    fondo = Image.new('RGB', im.size, (238, 238, 238))
    fondo.paste(im, (0, 0), im)
    return fondo


def lineas_doc(carpeta, docs, textos, M, ia, fecha):
    """Contenido del PDF como lista de (tipo, dato): ('h1'|'h2'|'p'|'small', texto) o ('img', item) o ('pag', None)."""
    L = [('h1', 'Juega EnCicla · Entrega de arte e historia'), ('p', 'IA: %s · Fecha: %s' % (ia, fecha)),
         ('p', '%d imágenes · %d textos · %d documentos de entrega' % (len(M), len(textos), len(docs))), ('h2', 'Contenido')]
    L += [('small', '%s · %s' % (it['id'], it['ruta'])) for it in M] + [('small', '%s · %s' % (ident(t), t)) for t in textos]
    for d in docs:
        L += [('pag', None), ('h1', 'Documento de entrega · ' + (os.path.dirname(d) or ia))]
        for l in leer(os.path.join(carpeta, d)).splitlines():
            L.append(('h2', l.lstrip('#').strip()) if l.startswith('#') else ('p', l.replace('**', '')))
    for it in M:
        L += [('pag', None), ('h2', '%s · %s' % (it['id'], it['ruta'])),
              ('small', '%d×%d px · %.1f KB · sha256 %s' % (it['ancho'], it['alto'], it['bytes'] / 1024, it['sha256'])),
              ('img', it), ('small', 'Prompt: ' + (' '.join(it['prompt'].split()) or '(sin prompt)'))]
    for t in textos:
        L += [('pag', None), ('h2', '%s · %s' % (ident(t), t))] + [('code', l) for l in leer(os.path.join(carpeta, t)).splitlines()]
    return L


def pdf_reportlab(ruta, carpeta, L, ttf):
    from PIL import Image
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.utils import ImageReader, simpleSplit
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfgen import canvas
    fn, fb = 'Helvetica', 'Helvetica-Bold'
    if ttf:
        try:
            from reportlab.pdfbase.ttfonts import TTFont
            pdfmetrics.registerFont(TTFont('F', ttf)); fn = fb = 'F'
            neg = ttf.replace('.ttf', '-Bold.ttf')
            if os.path.isfile(neg):
                pdfmetrics.registerFont(TTFont('FB', neg)); fb = 'FB'
        except Exception:
            fn, fb = 'Helvetica', 'Helvetica-Bold'
    W, H = A4; m = 40; c = canvas.Canvas(ruta, pagesize=A4); c.setTitle('Juega EnCicla · Entrega'); y = [H - m]
    limpio = (lambda s: s) if fn == 'F' else (lambda s: s.encode('cp1252', 'replace').decode('cp1252'))
    TAM = {'h1': (fb, 18, 1.6), 'h2': (fb, 12.5, 1.5), 'p': (fn, 10, 1.4), 'small': (fn, 8, 1.35), 'code': (fn, 9, 1.35)}

    def nueva():
        c.showPage(); y[0] = H - m

    for tipo, dato in L:
        if tipo == 'pag':
            if y[0] < H - m: nueva()
        elif tipo == 'img':
            with Image.open(os.path.join(carpeta, dato['ruta'])) as im:
                im = plano(im)
            bw, bh = W - 2 * m, y[0] - m - 90
            if bh < 120: nueva(); bh = y[0] - m - 90
            s = min(bw / im.width, bh / im.height)
            buf = io.BytesIO(); im.save(buf, 'JPEG', quality=88); buf.seek(0)
            c.drawImage(ImageReader(buf), m + (bw - im.width * s) / 2, y[0] - im.height * s, im.width * s, im.height * s)
            y[0] -= im.height * s + 12
        else:
            f, t, g = TAM[tipo]
            ind = pdfmetrics.stringWidth(' ', f, t) * (len(dato) - len(dato.lstrip(' '))) if tipo == 'code' else 0
            for l in simpleSplit(limpio(dato.strip() if ind else dato), f, t, W - 2 * m - ind) or ['']:
                if y[0] < m + t: nueva()
                c.setFont(f, t); c.drawString(m + ind, y[0] - t, l); y[0] -= t * g
    c.save()


def pdf_pillow(ruta, carpeta, L, ttf):
    from PIL import Image, ImageDraw, ImageFont
    W, H, m = 1240, 1754, 80          # A4 a 150 ppp; cada página se agrega al archivo al terminarla

    def fuente(t):
        try:
            return ImageFont.truetype(ttf or 'DejaVuSans.ttf', t)
        except Exception:
            try:
                return ImageFont.load_default(size=t)
            except TypeError:
                return ImageFont.load_default()
    TAM = {'h1': (fuente(38), 1.5), 'h2': (fuente(26), 1.45), 'p': (fuente(21), 1.4), 'small': (fuente(17), 1.35), 'code': (fuente(19), 1.35)}
    st = {'pag': None, 'd': None, 'y': m, 'n': 0}

    def cerrar():
        if st['pag'] is not None:
            st['pag'].save(ruta, 'PDF', resolution=150, append=st['n'] > 0); st['n'] += 1

    def nueva():
        cerrar(); st['pag'] = Image.new('RGB', (W, H), 'white'); st['d'] = ImageDraw.Draw(st['pag']); st['y'] = m

    def partir(t, f, ancho):
        out = []
        for par in t.split('\n'):
            l = ''
            for w in par.split(' '):
                k = (l + ' ' + w).strip()
                if st['d'].textlength(k, font=f) <= ancho or not l: l = k
                else: out.append(l); l = w
            out.append(l)
        return out
    nueva()
    for tipo, dato in L:
        if tipo == 'pag':
            if st['y'] > m: nueva()
        elif tipo == 'img':
            with Image.open(os.path.join(carpeta, dato['ruta'])) as im:
                im = plano(im)
            bw, bh = W - 2 * m, H - st['y'] - m - 200
            if bh < 250: nueva(); bh = H - st['y'] - m - 200
            s = min(bw / im.width, bh / im.height)
            im = im.resize((max(1, int(im.width * s)), max(1, int(im.height * s))), Image.NEAREST if s >= 1 else Image.LANCZOS)
            st['pag'].paste(im, (m + (bw - im.width) // 2, st['y'])); st['y'] += im.height + 24
        else:
            f, g = TAM[tipo]
            ind = int(st['d'].textlength(' ', font=f) * (len(dato) - len(dato.lstrip(' ')))) if tipo == 'code' else 0
            for l in partir(dato.strip() if ind else dato, f, W - 2 * m - ind):
                if st['y'] > H - m - f.size: nueva()
                st['d'].text((m + ind, st['y']), l, fill='black', font=f); st['y'] += int(f.size * g)
    cerrar()


def armar(carpeta, ia, salida=None):
    ia = re.sub(r'[^a-z0-9]+', '', ia.lower()) or 'ia'
    fecha = datetime.date.today().isoformat()
    carpeta = os.path.abspath(carpeta)
    salida = os.path.abspath(salida or os.path.join(os.path.dirname(carpeta), 'listo_' + ia))
    os.makedirs(salida, exist_ok=True)
    imgs, textos, docs = recoger(carpeta, salida)
    M = manifiesto(carpeta, imgs)
    with open(os.path.join(salida, 'manifiesto.json'), 'w', encoding='utf-8') as f:
        json.dump(M, f, ensure_ascii=False, indent=1)
    mds = escribir_md(carpeta, salida, 'encicla_imagenes_%s_%s' % (ia, fecha), ia, fecha, M)
    pdf = 'encicla_maestro_%s_%s.pdf' % (ia, fecha)
    L = lineas_doc(carpeta, docs, textos, M, ia, fecha)
    try:
        import reportlab  # noqa: F401
        if os.environ.get('ENCICLA_SIN_REPORTLAB'): raise ImportError
        pdf_reportlab(os.path.join(salida, pdf), carpeta, L, fuente_ttf())
    except ImportError:
        pdf_pillow(os.path.join(salida, pdf), carpeta, L, fuente_ttf())
    zp, raiz = 'encicla_entrega_%s_%s.zip' % (ia, fecha), 'encicla_entrega_%s_%s/' % (ia, fecha)
    with zipfile.ZipFile(os.path.join(salida, zp), 'w', zipfile.ZIP_DEFLATED) as z:
        for r in imgs + [os.path.splitext(i)[0] + '.txt' for i in imgs] + textos + docs:
            if os.path.isfile(os.path.join(carpeta, r)): z.write(os.path.join(carpeta, r), raiz + r)
        z.write(os.path.join(salida, pdf), raiz + pdf); z.write(os.path.join(salida, 'manifiesto.json'), raiz + 'manifiesto.json')
    print('Listo en %s:\n  1. %s\n  2. %s\n  3. %s\n%d imágenes · %d textos · %d documentos de entrega'
          % (salida, pdf, ' + '.join(mds), zp, len(M), len(textos), len(docs)))


def desarmar(mds, destino):
    base = os.path.abspath(destino); n = mal = 0; man = None
    for md in mds:
        txt = leer(md)
        mm = re.search(r'## Manifiesto\s*```json\s*\n(.*?)```', txt, re.S)
        if mm and man is None: man = mm.group(1)
        for ruta, sha, datos in PAT.findall(txt):
            final = os.path.abspath(os.path.join(base, ruta))
            if not final.startswith(base + os.sep):
                print('Ruta no válida:', ruta); mal += 1; continue
            b = base64.b64decode(''.join(datos.split()))
            if hashlib.sha256(b).hexdigest() != sha:
                print('El SHA-256 no coincide:', ruta); mal += 1; continue
            os.makedirs(os.path.dirname(final), exist_ok=True)
            with open(final, 'wb') as f:
                f.write(b)
            n += 1
    if man:
        os.makedirs(base, exist_ok=True)
        with open(os.path.join(base, 'manifiesto.json'), 'w', encoding='utf-8') as f:
            f.write(man)
    print('%d imágenes reconstruidas en %s%s' % (n, destino, ' · %d con problemas' % mal if mal else ''))
    return mal == 0 and n > 0


if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) >= 3 and a[0] == 'armar':
        armar(a[1], a[2], a[3] if len(a) > 3 else None)
    elif len(a) >= 3 and a[0] == 'desarmar':
        sys.exit(0 if desarmar(a[1:-1], a[-1]) else 1)
    else:
        print(__doc__); sys.exit(2)
```

## 12.7 Cómo me lo entregas (elige una)
1. **Aquí mismo:** adjunta el PDF maestro, el MD y el ZIP en la conversación con Claude Code y di “ya está la entrega de …”.
2. **GitHub:** en `juanfeliperico369-stack/BicicletasUno`, rama `ccr-bed2d98a-uho2kr`, carpeta `arte/entregas/<ia>/` → *Add file* → *Upload files* (la web acepta archivos de hasta 25 MB; si el ZIP es más grande, usa la opción 3).
3. **Google Drive:** una carpeta “Juega EnCicla · Arte” con una subcarpeta por IA; comparte el enlace.

## 12.8 Créditos y licencias
- Lo que generes con Gemini o ChatGPT en la cuenta del autor es del autor, según los términos de cada servicio. Lo registro en `arte/CREDITOS.md`.
- Las fotos de la galería son **solo referencia**. Si alguna se usa tal cual, se cita con su licencia; las de licencia NC no se usan en el juego.

---

# 13 · Integración: qué hago con lo que entregas

1. **Recibo:** desarmo el MD (verifica el SHA-256) o abro el ZIP.
2. **Reviso** cada pieza con la lista de control. Lo que no cumpla vuelve con una corrección concreta (parte 11).
3. **Limpio:** magenta a transparencia, recorte y alineación a la cuadrícula.
4. **Reduzco a pixel art:** vecino más cercano a la escala del juego (casillas de 16 px, sprites de 24 a 40 px, retratos de 96 px) y cuantizo a la paleta.
5. **Armo atlas** comprimidos (`src/art/*.png` + `*.json`). Meta: **menos de 4 MB** de arte, para que el juego siga liviano y sin internet.
6. **Código con respaldo:** si falta una pieza, el juego sigue con el dibujo actual.
7. **Variantes por hora y fiesta:** el juego elige la capa según la hora y la fecha reales.
8. **Pruebas:** `node tests/run.js` (100 partidas sin errores) y capturas en vertical y horizontal, de día y de noche.
9. **Publicación:** nueva versión en GitHub Pages, APK y bitácora.

| Pieza | Dónde entra |
|---|---|
| Retratos | `66-historia.js` (caras), `67-personaje.js` (personajes), `71-tutor.js` (compañero), `77-piloto.js` (escenas) |
| Sprites de personajes y bicis | `75-graficos.js`, `30-ride.js` |
| Peatones y vehículos | `35-life.js`, `68-ciudad.js`, `78-ciudad-viva.js` |
| Texturas, vegetación y fachadas | `20-map.js`, `75-graficos.js` (suelo y edificios 3D) |
| Estaciones de perfil y panorámicas | `75-graficos.js` (vista panorámica) |
| Postales y marcadores de lugares | `21-map-art.js` (mapa), `60-ui.js` (álbum) |
| Íconos y logros | `10-art.js`, `65-extra.js` |
| Objetos de minijuegos | `40-mg.js`, `45-mg2.js`, `46-mg3.js`, `72-oficios2.js`, `80-limpieza.js` |
| Interfaz y mapa grande | `style.css`, `60-ui.js`, `79-interfaz.js`, `78-ciudad-viva.js` |
| Fiestas | `69-calendario.js` |
| Arte clave | `95-promo.js` y `tools/assets.js` (ícono de la app e imagen para compartir) |
| Textos | `66-historia.js` (historia), `71-tutor.js` (tutor), `69-libre.js` (misiones), `65-extra.js` (logros) |

---

# 14 · Galería de referencia (créditos)

Fotos con licencia libre encontradas con [Openverse](https://openverse.org) (Wikimedia Commons y Flickr). **No se copiaron al repositorio:** se enlazan a su fuente con autor y licencia. Úsalas como referencia de formas, materiales, colores y ambiente, **sin copiar logos ni personas**.

### EnCicla: estaciones, bicis y eventos (17)

- [EnCicla Bicicletas Públicas](https://www.flickr.com/photos/59505201@N07/6224413289) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Recorridos miércoles EnCicla](https://www.flickr.com/photos/59505201@N07/10043175106) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [EnCicla Bicicletas Públicas](https://www.flickr.com/photos/59505201@N07/6224934420) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [EnCicla Bicicletas Públicas](https://www.flickr.com/photos/59505201@N07/6220379291) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [EnCicla Bicicletas Públicas](https://www.flickr.com/photos/59505201@N07/6224939262) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [EnCicla Bicicletas Públicas](https://www.flickr.com/photos/59505201@N07/6220376711) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [EnCicla Bicicletas Públicas](https://www.flickr.com/photos/59505201@N07/6224420913) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [EnCicla - Estación Ruta N](https://commons.wikimedia.org/w/index.php?curid=64019042) — Bertahan Luxing · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Lanzamiento de los nuevos tramos y estaciones EnCiCla](https://www.flickr.com/photos/59505201@N07/9725263989) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Lanzamiento de los nuevos tramos y estaciones EnCiCla](https://www.flickr.com/photos/59505201@N07/9728492890) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [EnCicla en la Feria](https://www.flickr.com/photos/90132199@N07/14879533082) — EnCicla · [CC BY-NC 2.0](https://creativecommons.org/licenses/by-nc/2.0/) · solo referencia
- [EnCicla en la Feria](https://www.flickr.com/photos/90132199@N07/14693309678) — EnCicla · [CC BY-NC 2.0](https://creativecommons.org/licenses/by-nc/2.0/) · solo referencia
- [EnCicla en la Feria](https://www.flickr.com/photos/90132199@N07/14856957016) — EnCicla · [CC BY-NC 2.0](https://creativecommons.org/licenses/by-nc/2.0/) · solo referencia
- [EnCicla Pura Vida](https://www.flickr.com/photos/59505201@N07/16439324487) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Lanzamiento de los nuevos tramos y estaciones EnCiCla](https://www.flickr.com/photos/59505201@N07/9728508622) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Lanzamiento de los nuevos tramos y estaciones EnCiCla](https://www.flickr.com/photos/59505201@N07/9725266101) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [EnCicla en la #F2Ruedas](https://www.flickr.com/photos/90132199@N07/13936514310) — EnCicla · [CC BY-NC 2.0](https://creativecommons.org/licenses/by-nc/2.0/) · solo referencia

### Ciudad, fiestas y transporte (de la galería de *El Metro*)

#### Metro (líneas A y B): trenes y estaciones (12)

- [Metro de Medellín - Tren MAN en estación San Antonio](https://commons.wikimedia.org/w/index.php?curid=149715874) — AXF02 · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Nuevos trenes del Metro de Medellín](https://www.flickr.com/photos/59505201@N07/5726674779) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Ayacucho Tram's San Antonio terminus, with 2 Translohr cars underneath metro station (2016)](https://commons.wikimedia.org/w/index.php?curid=67254775) — J Daoss · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Estación Bello Metro de Medellín (08-25)](https://commons.wikimedia.org/w/index.php?curid=174260177) — Minoh09 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Estación Envigado (Metro de Medellín)](https://commons.wikimedia.org/w/index.php?curid=54053732) — Jdapenao Di · [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/)
- [Estación Alpujarra (Metro de Medellín)](https://commons.wikimedia.org/w/index.php?curid=51651121) — Jdapenao Di · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Imaginario estación Parque Berrío Metro de Medellín](https://commons.wikimedia.org/w/index.php?curid=48420073) — Jdapenao Di · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Estación Parque Berrío - metro de Medellín](https://commons.wikimedia.org/w/index.php?curid=35826419) — Yimicorrea · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Tren CAF del Metro de Medellín en la estación Hospital](https://commons.wikimedia.org/w/index.php?curid=154001126) — Daniel Angulo Ibarbo · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Tren CAF del Metro de Medellín saliendo de la estación Exposiciones](https://commons.wikimedia.org/w/index.php?curid=154000807) — Daniel Angulo Ibarbo · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Metro de Medellín - Tren MAN Modernizado](https://commons.wikimedia.org/w/index.php?curid=141587939) — AXF02 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Medellín: metro station](https://www.flickr.com/photos/27035950@N00/6432088363) — Daniel-Latorre · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)

#### Metrocable (10)

- [Metrocable Arví](https://www.flickr.com/photos/46785962@N03/7543321676) — Saluda UdeA · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Estación Metrocable Arví](https://www.flickr.com/photos/18618970@N00/4480800604) — medea_material · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Estación metrocable Arví](https://www.flickr.com/photos/18618970@N00/4480150765) — medea_material · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Metro cable Santo domingo y Metro Cable Arví](https://www.flickr.com/photos/18618970@N00/4480152131) — medea_material · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [2018 Línea H del Metrocable Medellín - estación Villa Sierra](https://commons.wikimedia.org/w/index.php?curid=69379966) — Felipe Restrepo Acosta · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Sobrevolando Arví](https://www.flickr.com/photos/18618970@N00/4480845032) — medea_material · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Metrocable Medellín](https://www.flickr.com/photos/59505201@N07/8067331943) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Metrocable Medellín](https://www.flickr.com/photos/59505201@N07/8067325861) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Metrocable - Reaching the least developed suburban areas of Medellín (5083096780)](https://commons.wikimedia.org/w/index.php?curid=31949822) — Jorge Láscar from Australia · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Línea H (Metrocable Medellín)](https://commons.wikimedia.org/w/index.php?curid=44252575) — Andinodecorazón · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

#### Tranvía de Ayacucho (4)

- [Presentación de la primera unidad del Tranvía de Ayacucho](https://www.flickr.com/photos/59505201@N07/14433527190) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Presentación de la primera unidad del Tranvía de Ayacucho](https://www.flickr.com/photos/59505201@N07/14433528230) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Tranvía de Ayacucho](https://www.flickr.com/photos/63488671@N00/49850407138) — chilangoco · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Medellin Tram](https://commons.wikimedia.org/w/index.php?curid=47852637) — FoxerMG · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

#### Metroplús, alimentadores y busetas (8)

- [Metro Medellin](https://www.flickr.com/photos/11121717@N02/4148901975) — Omar Uran · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [2018 Medellín - buseta en la calle 45 con carrera 53 A](https://commons.wikimedia.org/w/index.php?curid=69393596) — Felipe Restrepo Acosta · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [2018 Medellín calle 41 con carrera 51, buseta bajo la vía del metro](https://commons.wikimedia.org/w/index.php?curid=69393616) — Felipe Restrepo Acosta · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Buseta en Medellín](https://commons.wikimedia.org/w/index.php?curid=169989884) — Xemenendura · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Alimentador Metro Medellin](https://commons.wikimedia.org/w/index.php?curid=44342629) — Petruss · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Estación Universidad de Medellín (Metroplús)](https://commons.wikimedia.org/w/index.php?curid=54158668) — Jdapenao Di · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Intervención a peatones en la Estación de Metroplús Los Alpes](https://www.flickr.com/photos/59505201@N07/27976747553) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Estación Fátima (Metroplús)](https://commons.wikimedia.org/w/index.php?curid=54508580) — Jdapenao Di · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)

#### Ciudad: barrios, río, plazas y vistas (20)

- [Medellín](https://www.flickr.com/photos/100759833@N05/52473316749) — santiagolopezpastor · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Medellin Skyline](https://www.flickr.com/photos/7942389@N04/504021074) — sergejf · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Medellin... que chimba parce!!!!](https://www.flickr.com/photos/72494726@N00/280693114) — jduquetr · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Una vista de Medellín](https://www.flickr.com/photos/44124369279@N01/10968329364) — morrissey · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [el poblado, medellin](https://www.flickr.com/photos/37083012@N00/1354729251) — willy gil · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Medellin, Comuna 13](https://www.flickr.com/photos/11121717@N02/4148916737) — Omar Uran · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Medellín](https://www.flickr.com/photos/92529460@N00/5919196715) — Hugo Quintero · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Iglesia San José (Medellín)](https://www.flickr.com/photos/92529460@N00/4842401044) — Hugo Quintero · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Graffiti in Comuna 13, Medellín 10](https://commons.wikimedia.org/w/index.php?curid=99422890) — Bernard Gagnon · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Graffiti in Comuna 13, Medellín 11](https://commons.wikimedia.org/w/index.php?curid=99422914) — Bernard Gagnon · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Gato by Fernando Botero - Plaza Botero - Medellín - Colombia 2024](https://commons.wikimedia.org/w/index.php?curid=148836121) — José Luiz · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Hombre a Caballo by Fernando Botero - Plaza Botero - Medellín - Colombia 2024](https://commons.wikimedia.org/w/index.php?curid=148835816) — José Luiz · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Parque de los pies descalzos](https://www.flickr.com/photos/63488671@N00/321377268) — chilangoco · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Parque de los pies descalzos](https://www.flickr.com/photos/63488671@N00/321377264) — chilangoco · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Pueblito Paisa](https://www.flickr.com/photos/63488671@N00/321345952) — chilangoco · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Pueblito Paisa](https://www.flickr.com/photos/63488671@N00/321353707) — chilangoco · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Esa noche en el Pueblito Paisa](https://www.flickr.com/photos/123844098@N03/21065460872) — dgorrz · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Río Medellín](https://www.flickr.com/photos/15072398@N00/45869123621) — *Iván Erre Jota* · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Río Medellín](https://www.flickr.com/photos/15072398@N00/45705409781) — *Iván Erre Jota* · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [2018 Río Medellín y estación de metro Poblado](https://commons.wikimedia.org/w/index.php?curid=69377388) — Felipe Restrepo Acosta · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

#### Fiestas: Feria de las Flores y Alumbrados (12)

- [Río Medellín en navidad 2007](https://www.flickr.com/photos/63488671@N00/2168714421) — chilangoco · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Alumbrado en el Río Medellín](https://www.flickr.com/photos/63488671@N00/347034965) — chilangoco · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [DESFILE DE SILLETEROS - 2014](https://www.flickr.com/photos/15072398@N00/14719290768) — *Iván Erre Jota* · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Desfile de Silleteros](https://www.flickr.com/photos/54818270@N05/5278143814) — Guía de Viajes Oficial de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [De Flores y Silletas.... #silleteros #medellíncity #medellín #instamedellín #ig_colombia_ #feriadelasflores #IgersColombia #orquídea #igers](https://www.flickr.com/photos/15072398@N00/20405838375) — *Iván Erre Jota* · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [MEDELLÍN - FERIA DE LAS FLORES](https://www.flickr.com/photos/15072398@N00/14895383753) — *Iván Erre Jota* · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Bazar de las Flores](https://www.flickr.com/photos/59505201@N07/20094775915) — Secretaría de Movilidad de Medellín · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [MEDELLÍN - NAVIDAD 2014](https://www.flickr.com/photos/15072398@N00/15356148703) — *Iván Erre Jota* · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [MEDELLÍN - NAVIDAD 2014](https://www.flickr.com/photos/15072398@N00/15975111382) — *Iván Erre Jota* · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [ALUMBRADOS 2010](https://www.flickr.com/photos/15072398@N00/5263449320) — *Iván Erre Jota* · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Desfile de Autos Clasicos y Antiguos(57)](https://commons.wikimedia.org/w/index.php?curid=2518840) — SajoR · [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/)
- [Desfile de Autos Clasicos y Antiguos(56)](https://commons.wikimedia.org/w/index.php?curid=2518836) — SajoR · [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/)

#### Cultura: chivas y comida (5)

- [Chiva Colombiana - bus escalera - FORD 600 1965 SYJ 097](https://www.flickr.com/photos/59102567@N02/7919623836) — @ferchos04 - F04 °°II YES · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Locombia Colombia PANACA Quindío Bus Chiva](https://www.flickr.com/photos/36283871@N03/4093177918) — 15Adar2 [340 cu.in.] Mamá ha muerto · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Dodge 600 bus escalera chiva Colombiana en Piendamó](https://www.flickr.com/photos/41979499@N03/15550435167) — N Fernando Sotelo Castro@Ferchos04 - V.2.0 · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Bandeja Paisa](https://www.flickr.com/photos/25834786@N03/4346303841) — secretlondon123 · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- [Bandeja paisa 30062011](https://commons.wikimedia.org/w/index.php?curid=15705199) — Dtarazona · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

---

# 15 · Bitácora de encargos

| Fecha | IA | Encargos | Estado | Notas |
|---|---|---|---|---|
| 2026-12-31 | Claude Code | documento creado (v6.1.0) | ✅ | primera versión de los encargos de arte e historia |

---

# Anexo A · Textos actuales de la historia

> Lo que hoy dice cada personaje en sus turnos. *Antes*: al empezar el turno · *Después*: al aprobarlo. El Guionista los continúa y mejora (H-20).

## Doña Luz · usuaria desde 2011 (`usuario`)

1. **El primer pedalazo**
   - Antes: ¡Bienvenido, mijo! Yo monto en EnCicla desde 2011. Presta tu primera bici y llévala a la otra estación antes de una hora. Suave, que nadie nace aprendido.
   - Después: ¿Viste? Gratis, sin humo y sin trancón. Mañana te enseño a respetar los semáforos.
2. **Semáforo en rojo**
   - Antes: Hoy son dos viajes. Ojo con los semáforos: en bici también se frena en rojo, y en las bajadas suelta un poquito, que del afán no queda sino el cansancio.
   - Después: Así da gusto: pedaleas como todo un ciudadano. Dicen que EnCicla anda buscando anfitriones…
3. **Tres viajes y una decisión**
   - Antes: Tres viajes seguidos, como cualquier día de trabajo. Si los logras, pasa por la estación: Santi, el anfitrión, quiere conocerte.
   - Después: ¡Te lo dije! Santi dice que tienes madera. Ponte el chaleco: mañana madrugas a las 5.

## Santi · anfitrión de estación (`anfitrion`)

1. **Las 5 de la mañana**
   - Antes: A las 5 en punto el supervisor te entrega la tula: llaves y celular. Tienes media hora para abrir las automáticas del sector y la tuya, con su inventario. A las 5:30 arranca el sistema.
   - Después: ¡Abriste a tiempo! Y en la ventanilla: sacar la bici, entregarla y ajustar el sillín a la medida. Así se atiende.
2. **La estación es tuya**
   - Antes: Hoy te toca el cierre. A las 9 p. m. el sistema cierra, pero sigues recibiendo bicis hasta las 10. Después el inventario y a cerrar las automáticas antes de las 10:30.
   - Después: Estación impecable. Don Jairo, el mecánico, preguntó quién dejaba las bicis tan ordenadas.

## Don Jairo · mecánico del taller (`mecanico`)

1. **El oído del mecánico**
   - Antes: Toda bici avisa lo que le duele. Las que llegan malas del camión de balance se diagnostican primero: el que adivina, daña.
   - Después: Eso. Bici que sale de aquí, sale como nueva. Mañana te paso al equipo de ensamble.
2. **Bicis nuevas**
   - Antes: Llegaron las piezas de bodega. Marco, ruedas, manubrio, cadena, sillín, frenos y luces: en ese orden y con las tuercas en su punto.
   - Después: ¡Qué berraquera! Bicis nuevas para el valle. Yuli, la de bodega, necesita a alguien juicioso.

## Yuli · jefa de bodega (`bodega`)

1. **Cada cosa en su sitio**
   - Antes: La bodega es el corazón: aquí llega todo. Descarga, verifica que nada venga golpeado ni con cantidades raras, organiza y carga el pedido del taller. Después lo llevas tú mismo.
   - Después: Pedido exacto y a tiempo. Kevin, el de apoyo, anda pidiendo ayuda con los relevos.

## Kevin · apoyo en ruta (`apoyo`)

1. **La zona entera**
   - Antes: El de apoyo abre todas las automáticas de su zona: Envigado tiene trece, Aeropuerto dos. Después, entre las 8 y las 12, los relevos. Y nunca pares de hacer inventarios de control.
   - Después: Llegaste a tiempo a cada relevo. Eso también es servicio.
2. **De relevo en relevo**
   - Antes: Turno 3: relevos de 4 a 8:30 de la noche, inventarios en cada rato libre y, a las 10, el cierre de toda la zona.
   - Después: Ni un relevo tarde. La ingeniera Paola pregunta si sabes de cables.

## Ing. Paola · técnica de estaciones (`tecnico`)

1. **Luz verde**
   - Antes: Tótems, luces LED de los anclajes, celulares de las estaciones… y los power banks. Los celulares que están medio malos se descargan rápido: arma tu plan para que ninguno se apague.
   - Después: Todo encendido y ningún celular apagado. Wilson, el del carro de balance, te guarda puesto.

## Wilson · conductor de balance (`balance`)

1. **Las tulas de las 4 a. m.**
   - Antes: El camión duerme en la Terminal del Norte. A las 4 sales: unos llevan al supervisor jefe a Suramericana, otros las tulas de la universidad, de Envigado e Itagüí (en el Puente Pandequeso) o de Sabaneta y La Estrella.
   - Después: Ruta cumplida. Y de paso, las bicis malas al taller.
2. **El camión de 40**
   - Antes: Hoy manejas el camión especial: 40 bicis entre el Campus de la Nacional, Suramericana y el Estadio, y tanteas las estaciones del sur.
   - Después: Corredor balanceado. Cata, la de la sala de control, quiere conocerte.
3. **Turno de noche**
   - Antes: Balanceo hasta las 10, también en los corredores eléctricos. Luego recoges las tulas, las entregas en Casa EnCicla y guardas el camión en la Terminal del Norte.
   - Después: Camión guardado y sin un rayón. Sube a la sala de control: Cata te espera.

## Cata · sala de control (`monitoreo`)

1. **La sala de control**
   - Antes: Desde aquí se ve todo. Rojo es estación vacía; azul, llena. Manda las misiones a los carros y, cada hora, revisa que los inventarios cuadren.
   - Después: Buen ojo. El mapa te habla y tú ya lo entiendes.
2. **Atención al cliente**
   - Antes: Suena el teléfono: sanciones, bicis que no se sueltan, gente que se quiere inscribir. Lee el sistema antes de contestar.
   - Después: Nadie colgó bravo. Don Rubén anda preguntando por ti.

## Don Rubén · supervisor (`supervisor`)

1. **Las tulas**
   - Antes: A las 4 llegas a Casa EnCicla, por el Parque de Malibú. Arma cada tula con su llave y un celular cargado, súbete al carro de balance y, a las 5, entrega cada una a su anfitrión.
   - Después: Sistema abierto sin novedad. Mandas como quien ha pasado por todos los puestos.
2. **Un día cualquiera**
   - Antes: No hay días cualquiera: relevos, bicis con falla, semáforos dañados y usuarios inconformes. Cuida las estaciones y cuida a tu gente.
   - Después: Todo resuelto. Falta una sola cosa: el cierre.
3. **La Gran Rodada**
   - Antes: Hoy el cierre es especial: miles pedalean de Caldas a Barbosa. A las 10:30 recoges todas las tulas y pones a cargar los celulares en Casa EnCicla.
   - Después: ¡Lo lograste! Empezaste prestando una bici y hoy cuidas las de todo el valle. Gracias por rodar con EnCicla.

## Maryi · pausas activas (`pausas`)

1. **A mover el cuerpo**
   - Antes: Hoy recorres las estaciones haciendo pausas activas. Llega, pon la música y que todos estiren: nadie aguanta un turno entero quieto.
   - Después: ¡Así se cuida al equipo! Los anfitriones quedaron como nuevos.

## Jhon · rescate de bicis (`rescate`)

1. **Ninguna bici atrás**
   - Antes: Nos reportaron bicis fuera de las estaciones. Ve por ellas y llévalas con una mano: despacio y derecho, que el equilibrio es todo.
   - Después: Todas de vuelta en su anclaje. Buen pulso, compañero.

## Doña Marta · brigada de limpieza (`limpieza`)

1. **Brigada del mes**
   - Antes: Hoy toca brigada: vamos dos supervisores y en cada estación nos ayuda el anfitrión. Escoge bien la herramienta y que brille el habitáculo.
   - Después: ¡Quedaron impecables! Los usuarios lo notan apenas llegan.

---

# Anexo B · Guía del juego

## GUÍA DEL PROYECTO · Juega EnCicla

> Documento de traspaso: con esto otra persona o IA puede continuar el proyecto sin perder contexto.
> Mantener actualizado junto con `docs/BITACORA.md` en cada cambio.

### 1. Qué es

Videojuego arcade **offline** (HTML único, sin librerías) sobre el trabajo diario de **EnCicla**, el sistema
de bicicletas públicas gratuito del Área Metropolitana del Valle de Aburrá (Medellín). Es una demo propuesta
por Juan Felipe Rico a EnCicla. Su objetivo es generar conciencia y diversión. Cualquier mecanismo de aporte o donación
al sistema requiere autorización de la entidad responsable y no forma parte de la versión actual.
Público: todas las edades (niños y abuelos), por eso todo es intuitivo y la dificultad sube por niveles.

- **Nombre:** Juega EnCicla (repo `juanfeliperico369-stack/BicicletasUno`).
- **Colores de marca:** verde claro `#9bd341`, azul oscuro `#0a2342`, blanco. Acentos: ámbar `#ffc93c` (tiempo y estrellas),
  coral `#ff6b5a` (errores), cielo `#56c7ff` (información), crema `#f4efd8` (papel de revista).
- **Estilo:** "revista pixel". Es una evolución de la revista EMSAY (PDF "Evolución musical": titulares condensados,
  cajas con borde grueso, letras espaciadas, franjas, garabatos, etiquetas "PAG · SESIÓN") y del juego Doc Element
  (HTML de referencia del usuario). Tipografías embebidas de ese HTML: **TeX Gyre Heros Condensed Bold** ("Titulos", licencia GUST)
  e **Inter** ("Cuerpo", licencia OFL). Pixel art 100 % generado por código.

### 2. Estructura

```
src/index.html        plantilla (marcadores <!--HEAD--> /*FONTS*/ /*CSS*/ /*JS*/)
src/style.css         estilos de revista (tokens en :root)
src/assets/           fuentes woff/woff2 (se incrustan en base64)
src/js/00-core.js     utilidades, RNG con semilla, Save (localStorage + exportar/importar), Snd (WebAudio 8 bits), Input, View
src/js/10-art.js      arte pixel: personas, bicis (cenital, lateral, frontal), camión, carros, panorámica, íconos 16x16, portada
src/js/19-lugares.js  estaciones (lat/lon), lugares con postal, zonas del Apoyo, puntos de la operación y Metrocable
src/js/20-map.js      mapa REAL del valle (carga valle.bin, relieve, carriles, semáforos, metro, rutas en ventana, dibujo con relieve), metro, ruta (Dial), dibujo por bloques
src/js/30-ride.js     StationSim (demanda de préstamos) + Ride (bici/camión, tráfico, metro, GPS, minimapa) + drawOverview
src/js/35-life.js     vida urbana: Tranvía de Ayacucho (calle sin carros), Metrocable K/P/J/H, peatones, luces de noche
src/js/40-mg.js       minijuegos: MGAnfitrion, MGMecanico, MGBodega, MGApertura(cierre), MGCables, MGSimon, MGInspeccion
src/js/45-mg2.js      minijuegos v0.4 inspirados en Infinity Games y Railways: MGLoop (Circuito), MGLaser (Señal), MGTraffix (Semaforero),
                      MGRutas (Desvíos de Bodega T3 y «Maquinista» secreto) y MGLaberinto (Moravia secreto)
src/js/50-modes.js    ROLES (9 oficios), PERKS, NOVEDADES, Mode/MapMode/ModeSub y las 9 clases de modo
src/js/55-carrera.js  Carrera de postales (multijugador): contra un bot (3 niveles) o en red
src/js/21-map-art.js  dibujos pixel de los lugares con postal
src/js/22-sitios.js   sitios reales (universidades, colegios, alcaldías, hospitales, iglesias…): carga, cuadrícula, canchas, piscinas, edificios con su forma real y partes de los emblemáticos
src/js/87-placas.js   placas de lo poco conocido (16 datos en su lugar real, álbum y logros)
src/js/74-sistema.js  el sistema metro con los diseños de El Metro (trenes, tranvía, Metroplús con sus buses, Metrocable y estaciones) y los andenes reales del Metroplús
src/js/76-altura.js   lo que va en alto: metro en viaducto, estaciones elevadas, puentes (cortados del suelo), nivel del jugador y Metroplús sobre sus avenidas
src/js/88-camara.js   cámara (pellizco, giro, inclinación, ángulos, cámara libre), velocidad elegible y calidad automática
src/js/89-paseo.js    paseo guiado del modo libre: la bici va sola por los lugares con postal y la cámara cambia de plano
motor-valle/geo/metroplus_elmetro.py corredores y andenes reales del Metroplús tomados de El Metro (metrozero) -> src/data/metroplus.json
motor-valle/geo/alturas.py  tramos del metro en viaducto y puentes con su nivel (Overture) -> src/data/alturas.json
tools/auditoria-mapa.js mide el mapa que se juega (río, agua, escaleras, estaciones, sitios, CSP): docs/archivo/AUDITORIA-MAPA.md
src/js/46-mg3.js      minijuegos de la operación real: Conteo, Tulas, Bodega en 4 pasos, Ensamble, Llamadas
src/js/52-oficios.js  turnos reales por fases (ShiftMode) y los 9 oficios reales (reemplazan a los de 50-modes.js en MODE_CLASS)
src/js/57-equipo.js   Turno en equipo (cooperativo en red): ModeCoopMon (anfitrión, Monitoreo) y ModeCoopDriver (invitados, camión)
src/js/66-historia.js historia (un capítulo por turno real, 19) (CAST, HISTORIA), retratos pixel y logros cronista/estreno/equipo
src/js/65-extra.js    logros (16), introducción «¿Qué es EnCicla?», «Apoya la bici pública», tarjeta de resultado 1080x1350
src/js/70-net.js      Net: salas WebRTC de hasta 4 jugadores en estrella (el anfitrión reenvía), sin servidor
src/js/72-qr.js       QR: generador propio (v1–40, idéntico a la referencia Nayuki) + escáner con BarcodeDetector y cámara
landing/              página oficial (pagina.html), privacidad.html, capturas y arte; build.js la copia a dist/web
tools/store.js        capturas 1080x1920 y gráfico 1024x500 para Play Store (dist/store/) y la página oficial
docs/PLAY_STORE.md    ficha de Play Store, clasificación, seguridad de datos y pasos de firma (keystore.properties fuera de git)
src/js/60-ui.js       UI (portada, escalafón, briefing, resultados, álbum, partidas, ajustes), Game (bucle), Progress
src/js/90-bot.js      bot de pruebas (JE.bot.run): juega partidas y valida invariantes
src/js/95-promo.js    íconos de la app e imagen OG 1200x630
src/js/67-personaje.js creador de personaje, rankings, personajes y tipos de control
src/js/68-ciudad.js   motos, camiones, ciclistas de las ciclorrutas, caminar en el modo libre y MGDescarga (bajar bicis con equilibrio)
src/js/69-calendario.js fecha real: festivos, horarios por día, ciclovía y festividades (decoración, colores, música, regalos)
src/js/69-libre.js    modo libre con vida propia: perfil, misiones del día, MGRutina, carrera de ciclovía, energía, fotos y regla de colores
src/js/71-tutor.js    tutorial opcional con un compañero del oficio
src/js/72-oficios2.js Pausas Activas, Rescate y los minijuegos nuevos del técnico
src/js/73-musica.js   música por estilos (jazz, lo-fi, soft rock, electrónica)
src/js/75-graficos.js gráficos pixel y ciudad 3D suave (suelo vectorial, lotes con su calle, edificios con volumen); vista panorámica de plataformas
src/js/75-lugares3d.js lugares emblemáticos en 3D (cuerpos con techo propio y suelo vectorial), estación EnCicla suave
src/js/76-red-libre.js mundo libre en red y competencias personalizadas
src/js/77-piloto.js   daltonismo, retos con QR, escenas de la historia y Bluetooth
src/js/78-ciudad-viva.js NPC con rutas por toda la ciudad y mapa grande interactivo con destino
src/js/79-interfaz.js avisos al frente y breves; carga del mapa grande por partes
src/js/80-limpieza.js brigada de limpieza, accesos rápidos del inicio, creador al empezar y horario del sábado
src/js/81-controles.js panel de controles: tipo, lado, tamaño e inclinar el celular
src/js/82-prestamo.js préstamo EnCicla en el modo libre: renovar cada hora, strikes, suspensiones y reportes
src/js/84-mapa-vivo.js barrio/comuna al entrar, palomas, nubes y brillos del agua; centros de comunas y barrios para el mapa grande
src/js/83-guion.js    guion: Un día del valle, frases de la ciudad, consejos del tutor, saludos de fiesta, huevos del Metro y logros
src/js/99-boot.js     arranque (carga el mapa de forma asíncrona) y registro del service worker
src/data/             valle.bin + valle.json (casillas de 10 m, relieve, municipios, comunas, barrios, alturas y lotes) y vias.bin (cada vía como vector, con su nombre, nomenclatura y ancho); se regeneran con motor-valle/geo/build.py
motor-valle/geo/            fetch.py (OpenStreetMap vía Overture, huellas de edificios y relieve), oficial.py (capas oficiales de Medellín, Itagüí, Envigado y Sabaneta), lineas.json (Metroplús y cables, de El Metro) y build.py (cuadrícula del mapa)
tools/build.js        construye dist/juega-encicla.html (archivo único) y dist/web/ (PWA)
tools/assets.js       genera los PNG (íconos, apple-touch-icon, favicon, compartir.png) con Playwright
contenido/guion/      textos del juego en JSON; tools/build.js los incrusta como GUION (ver contenido/LEEME.md)
arte/entregas/        entregas de arte de las IA archivadas tal cual (ver arte/LEEME.md y docs/archivo/AUDITORIA-C99.md)
tools/todo-ia.js      compila dist/ENCICLA-TODO.md: docs/archivo/IA-ENCICLA.md + script de entregas + historia actual, guía y bitácora
tools/armar_entrega.py arma las entregas de las IA (PDF maestro, MD con el código de las imágenes, ZIP) y las desarma
docs/archivo/IA-ENCICLA.md    documento único para las IA de arte e historia (fuente; lo compila tools/todo-ia.js)
tests/run.js          pruebas: sintaxis, N partidas con el bot, humo de interfaz, rendimiento con CPU 4x lenta
app/                  proyecto Capacitor (Android); ver sección 8
```

Todos los `.js` se concatenan en orden alfabético dentro de **un solo `<script>`**, así que las constantes de nivel superior se comparten entre archivos.
Objeto global de depuración: `window.JE` (`JE.map`, `JE.game`, `JE.ui`, `JE.bot`, `JE.save`, `JE.errors`).

### 3. Comandos

```bash
node tools/build.js            # construye dist/
node tools/assets.js           # íconos + compartir.png (necesita dist/juega-encicla.html)
python3 motor-valle/geo/fetch.py && python3 motor-valle/geo/oficial.py && python3 motor-valle/geo/build.py   # rehace el mapa de 10 m (duckdb, numpy, pillow, shapely; ~1 min)
TILE=20 OUT=carpeta python3 motor-valle/geo/build.py   # el mismo mapa en casillas de 20 m (el que usa El Metro)
# El Metro: python3 tools/mapa_valle.py carpeta landuse.parquet && ENCICLA_MAPA=carpeta python3 tools/ciudad_datos.py motor-valle/geo/cache/oficial (en su repositorio)
node tools/todo-ia.js          # solo el documento para IA (build.js ya lo genera)
python3 tools/armar_entrega.py desarmar <entrega.md> <carpeta>   # reconstruye las imágenes de una entrega
node tests/run.js --n=100      # pruebas; --shots guarda capturas en tests/out/
```
Para depurar en el navegador: `?unlock=1` desbloquea todos los oficios. En consola: `JE.bot.run({n:27}).then(r=>console.log(JE.bot.format(r)))`.

### 4. Diseño del juego

**Escalafón (orden pedagógico, de una sola habilidad a combinadas):**

| # | Oficio | Turnos reales (SHIFTS en 52-oficios.js) | Se desbloquea con |
|---|--------|------------------------------------------|-------------------|
| 1 | Usuario | 3 niveles: primer préstamo, dos viajes, día de ciclista | 0 ★ |
| 2 | Anfitrión | T1 Apertura 5:00–13:30 · T3 Cierre 13:30–22:30 | 1 ★ |
| 3 | Mecánico | Equipo de reparación · Equipo de ensamble (8:00–17:00) | 3 ★ |
| 4 | Bodega | Turno intermedio 8:00–17:00 (recibir, verificar, organizar, cargar y llevar al taller) | 5 ★ |
| 5 | Apoyo | T1 apertura de zona + relevos 8–12 · T3 relevos 16–20:30 + cierre de zona | 7 ★ |
| 6 | Técnico | Turno intermedio 8:00–17:00 (tótems, LED, celulares, power banks) | 10 ★ |
| 7 | Balance | Apertura 4:00–13:00 (tulas) · Camión especial de 40 · Cierre (tulas, parqueadero) | 12 ★ |
| 8 | Monitoreo | Sala de control (inventario cada hora) · Atención al cliente | 16 ★ |
| 9 | Supervisor | Apertura 4:00–12:00 · Intermedio 9:00–18:00 · Cierre 14:00–23:00 | 20 ★ |

- Cada turno tiene **3 metas** (la primera obligatoria). Máximo de estrellas = 3 × turnos (`MAX_STARS()`, hoy 57).
  El turno N+1 se abre con ≥1 ★ en el turno N. Hay modo "Libre" (práctica).
- **Roguelite:** al aprobar un turno eliges 1 de 3 mejoras (`PERKS`, máximo 3). Si fallas pierdes todas y la racha vuelve a 0.
- **Novedad del día** (`NOVEDADES` + `NOV_EXTRA`): tráfico, demanda, lluvia, ciclovía, partido, Flores, Alumbrados. El primer turno siempre es "Día normal".

**v0.7 · EnCicla real (lo más importante para continuar):**

*Mapa real del Valle de Aburrá* (`motor-valle/geo/`, `src/data/`, `19-lugares.js`, `20-map.js`, `21-map-art.js`):
- `motor-valle/geo/fetch.py` baja datos abiertos: calles, ciclorrutas, Metro, tranvía, ríos, quebradas, parques y municipios de **Overture Maps**
  (datos de OpenStreetMap, licencia ODbL) con DuckDB, y el relieve de **Terrain Tiles** (AWS Open Data, SRTM). Caché en `motor-valle/geo/cache/` (no se sube).
  Para el bucket público hay que correrlo sin credenciales AWS: `env -u AWS_ACCESS_KEY_ID -u AWS_SECRET_ACCESS_KEY python3 motor-valle/geo/fetch.py`.
- `motor-valle/geo/build.py` hace la cuadrícula: **1 casilla = 10 m** desde v1.3.0 (antes 20 m), 4316×4921 casillas (lon −75,70…−75,31, lat 6,46…6,015), fila 0 = norte. Ver *v1.3.0* más abajo.
  - Rasteriza vías por clase y ancho (autopista, avenida, calle, ciclorruta al lado de la vía, andén, escaleras), agua con puentes, parques, zonas urbanas,
    potreros y monte; adelgaza las calles (número de Yokoi, 4 subcampos) para que no queden bloques de asfalto; fuera de los 10 municipios todo es montaña.
  - Saca líneas en JSON: carriles de carros (troncales, primarias y secundarias encadenadas), 758 semáforos (cruces de vías principales),
    Metro A y B y Tranvía de Ayacucho siguiendo la vía real, y el río Medellín.
  - Salida: `src/data/valle.bin` (casillas + relieve cada 80 m + municipio y comuna cada 8 casillas, deflate) y `src/data/valle.json`. ~700 KB + 110 KB.
  - `tools/build.js` los incrusta en el HTML (`VALLE_BIN` en base64 y `VALLE_META`). El juego descomprime con `DecompressionStream` o con `inflateRaw` propio (≈0,2 s).
- `19-lugares.js`: **estaciones con lat/lon** (`ESTACIONES`: id, nombre, municipio, lat, lon, tipo m/a, demanda, zona del Apoyo), `LUGARES` (45 postales),
  `APOYO_ZONAS` (Poblado 7, Vegas 5, AMVA 7, Laureles 4, Aeropuerto 2, Carabobo 2, Sabaneta 10, Itagüí 10, Envigado 13, Bello 5),
  `CORREDOR_E` (estaciones del corredor eléctrico), `PUNTOS` (Casa EnCicla en el Parque de Malibú, parqueadero de la Terminal del Norte,
  Puente Pandequeso, Suramericana, Campus Nacional, taller) y `CABLES` (Metrocable con posiciones aproximadas).
  **Las posiciones de las estaciones son aproximadas por barrio: cuando llegue la lista oficial, solo hay que cambiar lat/lon aquí** (`carveStation` las acomoda en 4×2 casillas junto a una vía).
- `20-map.js`: carga (`load()` asíncrono en el arranque), relieve (`elevT`, `elev`, `slope`), `muniAt`/`comunaAt`, semáforos (`lightIdx`), carriles (`lanes`, `lanesNear`, polilíneas con `at`/`project`),
  rutas Dial **en ventana** (`flow(tx,ty,truck,fx,fy)` mira solo el rectángulo destino+origen ±90 casillas; `fv(F,x,y)` lee el campo; `fx=-1` = todo el mapa, solo para pruebas).
- **Dibujo:** las calles se "autoajustan" (asfalto de ~10 m en el centro de la casilla, andenes a los lados); cada bloque de 32×32 casillas se dibuja una vez y se le aplican
  **sombras del relieve** (luz del noroeste) y curvas de nivel en el campo (`relief()`), que es la parte de "dibujo 2D" sobre el pixel. El minimapa va a mitad de resolución (`miniK = 2`).
- **Sin temblor:** la cámara es continua. El búfer pixelado del suelo mide vw+1 × vh+1 y `View.present` lo corre por la fracción de pixel (`subX/subY`).
  Todo lo que se mueve (jugador, carros, trenes, tranvía, cables, partículas, lluvia, noche, luces) se dibuja en `Ride.renderTop` directamente en el canvas de pantalla,
  con posiciones decimales y giro suave. **No volver a dibujar objetos que se mueven en el búfer pixelado.**
- **Pendientes** (como Run Scooter): `Ride.update` mide la pendiente en la dirección de avance (±40 m). Bici: velocidad × clamp(1 − 2,2·pendiente, 0,5, 1,32);
  camión: × clamp(1 − 0,9·pendiente, 0,7, 1,12); bici eléctrica (`ride.ebike`, estaciones de `CORREDOR_E`) no pierde velocidad en subida.
  En bajadas de más de 7 % a más de 112 % de la velocidad máxima hay que soltar el dedo: a los 3,2 s la bici "se desboca" (aturdida 0,5 s). Aviso ▲ SUBIDA / ▼ BAJADA sobre el ciclista.

*Oficios reales* (`52-oficios.js`, minijuegos nuevos en `46-mg3.js`):
- `ShiftMode` juega un turno por **fases**: `{name, from, to, tasks}` (tareas en el mapa con hora límite, opcionales `opt`, en orden `ordered`, con condición `can`)
  o `{mg, secs}` (un minijuego a pantalla completa). Entre fases el reloj salta (sello ⏩). `timed` = la fase dura un tiempo fijo y en ella aparecen avisos (`spawn`, `every`, `maxDyn`).
  El reloj de cada fase se calcula con el recorrido estimado (`calRate`). Red de seguridad: ninguna fase dura más de 240 s reales.
- Anfitrión T1: tula a las 5:00, abre 2–5 automáticas cercanas + la suya (apertura con inventario) antes de las 5:30; ventanilla (MGAnfitrion: saca la bici, la entrega y
  **ajusta el sillín** a la estatura, `seatMove`/`seatOk`). T3: ventanilla, a las 21:00 solo devoluciones hasta las 22:00 (`returnsOnly`), inventario y cierre de su estación, y cierre de 2–5 automáticas antes de las 22:30.
- Apoyo: zona elegida en el briefing (`o.zona`). T1 abre todas las automáticas de la zona antes de las 5:30, relevos (2–5) de 8 a 12 e inventarios de control opcionales (`MGConteo`).
  T3 relevos de 16:00 a 20:30 + inventarios, y cierre de la zona a las 22:00.
- Supervisor: T1 arma tulas (`MGTulas` modo armar: llave del color + celular con batería) en Casa EnCicla a las 4:00, las entrega en carro a las 5:00 y luego atiende avisos
  (relevo, bicis con falla, usuario inconforme, semáforo dañado, celular descargado, visita al anfitrión). T2 avisos + inventarios. T3 avisos, recoge tulas a las 22:30 y carga celulares (`MGTulas` modo cargar).
- Técnico: fallas de tótem (Laser/Simon), LED de anclajes (Loop/Simon) y celular (Cables); los celulares de las estaciones físicas pierden batería (los "medio malos" el doble):
  se lleva un power bank (máx. 3, se recargan en Casa EnCicla). Meta: ningún celular apagado.
- Bodega: `MGBodega2` en 4 pasos (descargar, verificar etiqueta/golpes, organizar en estantes, cargar el pedido exacto) y luego manejar el camión al taller.
- Mecánico: reparación (MGMecanico con diagnóstico) y ensamble (`MGEnsamble`: marco, ruedas, manubrio, cadena, sillín, frenos, luces; las tuercas se aprietan en la zona verde).
- Balance: capacidad 14 (40 en el camión especial). T1 sale del parqueadero de la Terminal del Norte con una de 4 rutas de tulas (supervisor jefe a Suramericana, universidades,
  Puente Pandequeso, Sabaneta/La Estrella) y luego balancea; recoge **bicis dañadas** que van al taller (`sim.shop`). T2 corredor Campus Nacional–Suramericana–Estadio + tanteo del sur.
  T3 balanceo nocturno, recoge tulas, las entrega en Casa EnCicla y guarda el camión en la Terminal del Norte.
- Monitoreo: sala de control (`ModeMonitoreoR`: cada hora aparece la verificación de inventario, hay que encontrar la estación que no cuadra) y atención al cliente
  (`MGLlamadas`: sanciones, errores de préstamo, inscripciones; casos en `CASOS`).
- **Supuestos que hay que confirmar con el usuario:** ubicación de la bodega (`PUNTO_BODEGA`, Guayabal) y del taller (junto a Casa EnCicla), horarios de Monitoreo y de los turnos 2 y 3 de Balance,
  y cuántos relevos/inventarios se exigen. El usuario dijo que luego confirma horarios, la lista oficial de estaciones, más puestos y la historia de los personajes.

*v2.0.1 · Motor del Valle 1.2.0*: `motor-valle/js/valle.js` va dentro del HTML (lo agrega `tools/build.js`) y expone `Valle` (y `JE.valle`, `MotorValle`), con `Valle.version === '1.2.0'` y `Valle.elmetro`. Las dos copias del motor se comparan con `node motor-valle/sincronizar.mjs RUTA --verificar`.

*v2.0.0 · La revolución* (`94-revolucion.js`, `91-runner.js`, `91-taller-arte.js`, `92-ciclovia.js`, `92-vehiculos.js`, `93-trama.js`, `contenido/guion/fragmentos.json`):
- **Carreras en el menú:**
  - `ModoRun3D` y `ModoCiclovia` (`extends ModeSub`) se registran con `JE.modos.registrar`, con 3 niveles cada una.
  - `ModoRun3D` envuelve a `MGRunner3D`, con el corredor, la meta y la duración de cada nivel.
  - `ModoCiclovia` envuelve a `CarreraCiclovia` sobre `TramoCiclista.cercana`, la ciclorruta de 100 m o más más cercana al hito del nivel. Termina sola al llegar a 2,5 veces su meta.
- **`JE.taller`:**
  - `abrir(M, resultado)` pinta en un modal la escena de TallerValle y los vehículos de `vehLista()`, con su dibujo de lado.
  - `ARTE_VEH` traduce los ids del registro a los de TallerValle.
  - Las acciones `vehiculo` y `runner3d` se quitan y en su lugar queda una sola: `taller`.
- **`JE.boleto`:**
  - Lleva los pasos de `GUION.fragmentos`, con eventos `montar`, `carrera` y `visitar`, en `Save.data.flags.fragmentosCiclovia`.
  - `marca(M)` pone la señal y el marcador.
  - Todo `runSub` de `MGRunner3D` o de `CarreraCiclovia` cuenta sus hojas para el boleto.
- **`Ride.chipGiro(c, x, y, k, texto)`:** el aviso del giro, con la flecha dibujada.
- **Botón de velocidad:** muestra `×valor`, con la clase `ritmo`.
- **`MGRunner3D.pieUI()`:** el espacio de los controles en px del búfer.

*v1.7.2 · Terreno para lo nuevo* (`25-vehiculos.js`, `91-modos.js`, `83-guion.js`, `contenido/guion/misiones.json`, `docs/archivo/INTEGRAR.md`):
- **`VEHICULOS` y `JE.vehiculos`:**
  - `registrar(id, def)` hereda de su base (`bike`, `walk` o `truck`). Lee `fis`, `suelo(t)`, `loma`, `asist`, `solido(t)`, `via`, `spr(R)`, `lado(...)`, `timbre`, `bajar`, `libre` y `gasto`.
  - `mejorar(id, partes)` cambia el arte de uno de siempre, sin su física.
  - `usar(id)` sube al jugador; `libres()` lista los que se eligen en el modo libre.
  - El código consulta el registro con `vehStats`, `vehDef` y `vehVia` en `stats_`, `solidAt`, `update` (suelo y loma), el GPS, el bot, `renderTop0`, la vista panorámica, `getOff`/`getOn` y la energía del modo libre.
- **`JE.modos`:**
  - `registrar({ id, name, cls, niveles, how, desc, emoji })` crea `ROLE[id]`, con `juego: 1` y los niveles como `shifts`, y `MODE_CLASS[id]`.
  - El panel va en Ruta, debajo de la carrera de postales.
  - `isJuego(id)` deja fuera del escalafón la racha, las mejoras y los logros «Aprobado» y «Turno perfecto».
  - `quitar(id)` lo retira.
- **`guionMisiones(now)`:**
  - Toma de `GUION.misiones` una o dos misiones por día, con la semilla de la fecha, según `dias`, `desde`, `hasta` y `req`.
  - Son de tipo `visita` hacia un id de `LUGARES` o `[lat, lon]`.
  - Al cumplirlas se guardan en `Save.data.tramaHechas` (la v1.7.2 usaba `Save.data.trama`, que ahora es de «Ruedas y Rieles»; se pasa sola) y `Save.data.huevos` y se ven las frases de `despues`.
- **Interfaz:**
  - `Cam.lugar()` pone los botones de la cámara entre las metas y el control, en fila si no caben.
  - `#actBar` pasa a la izquierda del minimapa cuando no cabe debajo.

*v1.7.1 · El sistema metro como en El Metro y la guía discreta* (`74-sistema.js`, `76-altura.js`, `35-life.js`, `75-graficos.js`, `30-ride.js`, `motor-valle/geo/metroplus_elmetro.py`, `src/data/metroplus.json`):
- **`SisSpr`:**
  - `veh(g, kind, L, W, col, o)` es el `Spr.veh` de El Metro (metro, tranvía, `brt` y cable), en px, mirando a +x;
  - `img()` lo guarda en caché a 4× y `dib()` lo dibuja girado y escalado (la altura en perspectiva).
- **Medidas (`SIS`)**, en metros y con `PXM = 1,6` px por metro:
  - metro: vagón de 22 × 3, 3 vagones y andén de 110;
  - tranvía: 19,5 × 3, 2 coches y andén de 50;
  - Metroplús: bus de 18 × 2,5 y andén de 30;
  - cable: a 14 m, torres cada 260 m y cabinas cada 60 m.
- **Dibujo:**
  - `altMetro` hace el viaducto y las estaciones;
  - `altHall` arma el edificio de acceso sin las calles que pasan por debajo;
  - `sisBanda`/`sisMuro` son franjas y muros a lo largo de una polilínea, con altura;
  - `altVagones`/`altTrenes` ponen los trenes por su vía, recortados a cada pieza del viaducto;
  - en el suelo (sección 7 de `drawGround3`) van el tranvía y el Metroplús;
  - `drawSky` dibuja el Metrocable;
  - `updBrt` y `drawGround` mueven y dibujan los buses articulados.
- **Metroplús real (`CityMap.mpReal`, antes de `mpAjusta`):**
  - corredores de las Líneas 1 y 2 y andenes de El Metro (metros del mapa del valle × 1,6);
  - el corredor de OSM (`P.osm`) no se ajusta a la vía del dibujo;
  - la estación se corre a lo sumo 12 px de su andén real.
- **Guía (`render` y `hud` en 30-ride.js):**
  - flechitas cada 13 px sobre la ruta suavizada (`chaikin`), con opacidad que baja con la distancia (hasta 230 px);
  - baliza tenue en los marcadores;
  - flecha fuera de pantalla al 85 %;
  - `Ride.giro()` da el próximo giro de más de 40° a menos de 200 m, o la llegada a menos de 60 m.

*v1.7.0 · Alturas, cámara, manejo con peso, velocidad y paseo* (`motor-valle/geo/alturas.py`, `src/data/alturas.json`, `76-altura.js`, `88-camara.js`, `89-paseo.js`, `30-ride.js`, `00-core.js`):
- **Datos:**
  - `fetch.py` baja `puentes.parquet` (vías con `road_flags`/`level_rules`) y `rail_niveles.parquet` (rieles con `rail_flags`);
  - `alturas.py` escribe en `alturas.json` los tramos del metro en viaducto (puntas, en casillas ×8) y los puentes (tipo de vía, nivel, largo y trazo);
  - `build.js` lo mete como `ALTURAS`.
- **En el juego (`CityMap.alturas`):**
  - Los tramos del metro se proyectan sobre `lineA`/`lineB` (`L.alto`, `L.zAt(s)`, con rampas salvo donde la línea termina en el viaducto).
  - Las estaciones de un tramo alto llevan `st.alto` y `st.z`.
  - Cada puente se empareja con la vía del dibujo (`chProj`) y se corta de ella (`chCorta`/`chNueva`), así el suelo ya no lo pinta.
  - Lo elevado se parte en piezas de 36 px (`altPieza`) que entran en `draw3D` ordenadas con los edificios y se dibujan con `altoPieza`: pilares, costados que miran a la cámara, losa, rieles o barandas, trenes recortados a la losa y la caja de la estación.
  - En el suelo (`altSuelo`) quedan las sombras y las bases de los pilares.
  - El agua de la capa del río incluye las casillas de puente.
- **Nivel del jugador (`Ride.nivel`):**
  - `P.lvl = 1` si entró por un extremo del puente, alineado con él, o si va sobre el río; si no, va por debajo;
  - el jugador de abajo se dibuja antes que `draw3D`, con su silueta encima;
  - el de arriba, y los carros del puente (`nivelCarros`), se dibujan en `drawArriba` con su altura;
  - la cuadrícula no cambia: el bot, el GPS y la física siguen igual.
- **Metroplús (`CityMap.mpAjusta`):**
  - el trazado se lleva al eje de su vía (en doble calzada, al punto medio entre las dos, si van en el mismo sentido);
  - cada estación busca, a ±42 px de su punto real, el tramo más recto y con más calzada (`st.x`, `st.y`);
  - las cifras quedan en `JE.map.mpInfo`.
- **Cámara (`Cam`):**
  - `Save.data.settings.cam = {z, t, r, sigue}`;
  - `View.zf` es el zoom continuo (solo en 3D);
  - `View.rotOn`/`View.rot` giran la vista:
    - el búfer del suelo es un cuadrado de lado `gw` (la diagonal) y `present` lo gira;
    - `Ride.mundo(c)` pone la transformación del mundo en la capa nítida;
    - `w2s`/`s2w` convierten entre mundo y pantalla;
    - `girarDir` gira el joystick al mundo.
  - **Inclinación (`Ride.ojo`):**
    - corre el punto de vista de la perspectiva `D = 43,2·tan(t·0,96)/K` hacia abajo de la pantalla, con `K = 0,36·(1 − 0,3t)`;
    - las paredes que miran a la cámara y el orden de dibujo salen de ese punto.
  - **Gestos:**
    - dos dedos: zoom y giro juntos, o inclinación si suben o bajan juntos;
    - en cámara libre, un dedo mueve la cámara;
    - ratón: rueda y botón derecho.
  - **Calidad automática (`Calidad`):** baja `View.calidad` de 1 a 0,8 o 0,6 si la mediana de 2 s pasa de 30 ms, y la sube tras tres ventanas bajo 18 ms.
- **Manejo (`stats_`):**
  - `max`, `acc`, `brk`, `coast` en px/s²; `w0`/`w1` son la velocidad de giro parado y a toda marcha, y `tw` la inercia del giro;
  - `VEL = 1` y `RELOJ = MS / VEL`;
  - la velocidad elegida (`settings.vel`, `velMul(M)`) multiplica la punta y divide el reloj; en carrera y en red, 1.
- **Paseo (`Paseo`):**
  - usa `botDrive()` con una parada frente a cada lugar (`nearestOpen`) y salta al siguiente si en 25 s no se acerca;
  - cambia de plano cada 9 s y devuelve la cámara del jugador al terminar.

*v1.6.0 · Emblemáticos y auditoría de El Metro* (`motor-valle/geo/sitios.py`, `22-sitios.js`, `20-map.js`, `87-placas.js`, `tools/auditoria-mapa.js`):
- **Partes (`SIT3`/`SIT4`):** prismas entre los pisos `z0` y `z1`, con su anillo de abajo `B` y, si los muros se inclinan, el de arriba `T` (mismos vértices; no se quitan puntos repetidos, para que una aguja pueda converger en un punto).
  - Se calculan con shapely: `ejes()` (rectángulo mínimo), `escala()`, `caja()` y `adentro()` (*buffer* negativo).
  - Las recetas van por nombre (`emb(rx, fn)`); `torres()` pone una o dos torres en el extremo que mira al parque más grande y cercano (`frente()`).
  - Los suelos (plaza de ladrillo y patio de rieles con su ángulo) van en su propia sección.
- **Dibujo (`sitEdif3D`):** el cuerpo (si `fl > 0`), y luego las partes de abajo hacia arriba (`sitParte3D`).
  - Un muro se ve si la cámara, a la altura `1/K`, queda del lado de su normal 3D.
  - Techos: `jardin`, `cupula` y borde.
  - Ajedrezado de muros con `sitCuadros` (interpolación bilineal).
- **Lugares:**
  - `PUNTOS` en `sitios.py` nombra las huellas que no tienen nombre en los datos (por su coordenada mirada en el satélite);
  - `SIT_NOMBRE` ubica cada lugar sobre su edificio real;
  - `paintLandmark` respeta las casillas de un edificio real cuyo centro queda fuera del lugar (`sitBE`).
- **Río y agua (`rioCorrido`, `limpiaManchones`):**
  - regresión isotónica decreciente sobre el perfil del cauce, quemada en las cuatro esquinas del relieve de cada punto;
  - los huecos junto al agua pasan a agua o puente;
  - los manchones de 1 a 4 casillas en plena ciudad pasan a lo que los rodea.
- **Otros:**
  - `Cal.metro(d)` da el horario del Metro y `Ride.metroOn()` detiene los trenes fuera de servicio;
  - CSP y `referrer` en `src/index.html`;
  - `sinProto` en todo `JSON.parse` de datos externos.

*v1.5.0 · Medellín desde el aire: sitios reales* (`motor-valle/geo/sitios.py`, `src/data/sitios.bin` y `sitios.json`, `22-sitios.js`, `docs/MEDELLIN-DESDE-EL-AIRE.md`):
- **Datos:**
  - `fetch.py` baja `edificios.parquet` (nombre, clase, pisos y forma de techo de Overture) y `lugares_poi.parquet` (lugares; de ahí salen las alcaldías).
  - `sitios.py` arma:
    - las áreas (land_use: universidad, colegio, hospital, templo y estadio) con los edificios cuyo centro cae adentro;
    - los edificios sueltos importantes (por nombre o clase);
    - todas las canchas (rectángulo mínimo y tipo por tamaño), pistas, piscinas y plazas.
  - Escribe `sitios.bin` (deflate) en unidades de 1/8 de casilla; cada anillo es `n, x0, y0` y luego `dx, dy` (i16).
  - Los techos de teja y de dos aguas llevan su polígono de cumbreras, precalculado con un `buffer` negativo (con patios).
  - Los estilos se curan por nombre en `CURADO`, mirando las fotos aéreas.
- **Carga y física (`CityMap.parseSitios`, `rasterSitios`), antes de colocar estaciones y lugares:**
  - dentro de un área, lo construido de relleno (ladrillo, edificio y, en campus, plaza o andén) pasa a prado (campus y estadios) o a plaza (los demás);
  - las plazas reales vuelven a plaza;
  - cada edificio real es `BLDG` (`sitB`) y lleva un andén alrededor en los campus;
  - `sitT` (casilla → sitio) evita que los lotes de relleno y las casas del interior se monten encima, y duplica los árboles;
  - `sitG` indexa por trozo los sitios, edificios, canchas, pistas y piscinas;
  - `carveStation` no pone estaciones sobre `sitB`.
- **Lugares con postal (`sitLugares`, `SIT_NOMBRE`):**
  - si el edificio o sitio real con ese nombre está a menos de 600 m, el lugar se ubica sobre él y pasa a `L.real`, sin dibujo a mano ni sólidos;
  - las iglesias de pueblo pasan a reales si hay un templo real a menos de 250 m;
  - `sitOcultar` esconde lo real bajo los lugares que siguen dibujados a mano.
- **Dibujo:**
  - `sitSuelo` pinta las canchas, pistas y piscinas, bajo las calles;
  - los edificios de 1 o 2 pisos van con el suelo (`sitEdifSuelo`, como las casas);
  - los de 3 o más van en `draw3D` (`sitEdif3D`): paredes que miran a la cámara (de la más lejana a la más cercana), techo par-impar con patios y faldones de teja con su luz;
  - techos especiales: helipuerto, aguja, cúpula y ajedrez;
  - `sitNombres` pone el nombre de los sitios grandes.
- **Ambiente:**
  - en ladera (pendiente del trozo > 10 %), más plancha y ladrillo, y hasta 4 pisos;
  - en El Poblado, Envigado, Sabaneta e Itagüí, torres de ladrillo;
  - en El Poblado, Laureles y Envigado (`verdeZ`), jardines entre las torres y más árboles.

*v1.4.0 · Ciudad suave: curvas, no cubos* (`75-graficos.js`, `75-lugares3d.js`, `20-map.js`, `30-ride.js`, `35-life.js`, `motor-valle/geo/build.py`):
- **Suelo:** `CityMap.contorno` saca cada capa (monte, pasto, plaza, parqueadero, manzana, edificio, orilla, agua) como contorno vectorial: cuadrícula con 2 casillas de margen → suavizado [1 2 1] dos veces → media casilla (bilineal) → marching squares en una sola ruta; las celdas llenas seguidas salen como un rectángulo. El relieve va en `ImageData`, una muestra por casilla.
- **Calles (`drawGround3`):** andén y sardinel como trazos a lo largo de cada cadena (`SWK` por tipo), asfalto por grupos de ancho, bordes, separadores, líneas y cebras. Las quebradas (tipo 9 de `vias.bin`) son un hilo de agua en su retiro verde.
- **Lotes (`CityMap.lotes`, caché `lotC` de 64 trozos):** frente según los lotes catastrales (`LT`), hasta 3 filas por lado, prioridad fija `[fila, tipo de calle, calle, lado, número]` y descarte por traslape (SAT en celdas de 32 px con clave numérica): todos los trozos llegan al mismo resultado. Ningún lote pisa los corredores del metro, del tranvía ni del Metroplús (`_trG`); `build.py` también los despeja de casas. Las casas del interior toman la dirección del tramo de calle más cercano (`rumbo`, tramos por celda de 32 px, a menos de 48 px).
- **Volumen:** casas con techo levantado según sus pisos y fachadas al sur, dibujadas en el suelo (sin costo por cuadro); edificios extruidos por cuadro en `draw3D` (pared solo si mira a la cámara, líneas de piso, techos de `techoL`).
- **Lugares (`75-lugares3d.js`):** `lmPartes()` arma, una vez, los cuerpos de cada lugar (`ed`, con techo propio `t`: `dos`, `cuatro`, `aguja`, `cupula`, `claustro`, `claraboya`, `flores`, `dientes`, `ajedrez`, `encicla`, `roca`, `focos`, `escalera`, `jardin`) y sus casas (`casas`); `lugar3(c, L, i, fase)` dibuja el suelo (fase 0, bajo las calles) y lo de encima (fase 1: árboles, esculturas, postes, buses, aviones, rueda de Chicago, cruces). `draw3D` ordena las partes de un lugar juntas y de las bajas a las altas. En modo pixel siguen los dibujos de `21-map-art.js`.
- **Cuerpos que no tapan calles (`paintLandmark`):** el grupo de cuerpos sólidos se corre dentro del lugar (10 por casilla de calle tapada, 1 por casilla corrida) y, si aún tapa, se recortan los bordes que caen en la calle (mínimo 2 casillas); `L.sdx`, `L.sdy` corren también el dibujo pixel. En los lugares de tierra (`LM_TIERRA`) cada cuerpo se corre hasta 16 px o no va, y las casas sobre una calle no van.
- **Todo suave en 3D:** estación EnCicla (`estacion3`: plataforma, anclajes y bicis a su tamaño; antes salían ×4), ruta GPS (línea con Chaikin y hormigas), aros de destino, semáforos, conos de ciclovía, peatones, tranvía, metro (`Art.trainCar` dibujado) y Metrocable. De noche brillan los postes del Parque de las Luces, el estadio, los atrios y los parques.
- **Regla aprendida:** en código compacto de una línea nunca va un comentario `//` en la mitad (se come el resto de la línea); se usa `/* */`.

*v1.3.0 · Mapa de 10 m con datos oficiales* (`motor-valle/geo/oficial.py`, `motor-valle/geo/build.py`, `20-map.js`, `75-graficos.js`, `85-direcciones.js`, `86-maqueta.js`):
- **Casillas de 10 m.** `TILE` y `S = 20 / TILE` escalan radios y ventanas en `build.py`; en el juego, `MS = 20 / VM.tile` escala las búsquedas en casillas (estaciones, lugares, rutas, minimapa, etiquetas del mapa grande). Lo que se mide en px (velocidades, radios de marcas) no cambia: la ciudad mide el doble en px y las cuadras se recorren como cuadras.
- **Relleno de manzanas:** huella de edificio → casa (ladrillo) o edificio según pisos, área y zona; dentro de la manzana oficial, el hueco es la casa vecina o patio; fuera, andén o espacio público. Si una zona no tiene huellas, se usa la regla antigua.
- **Formato v3:** `valle.bin` = casillas + relieve + municipios + comunas + barrios (u16) + pisos (u8) + área de lotes (u8, ×4 m²), en celdas de 8 casillas. `vias.bin` por vía: tipo, nombre, nomenclatura oficial, ancho (medios metros) y puntos en cuartos de casilla (`VM.vq`).
- **Estaciones:** búsqueda en espiral desde el punto real y BFS con memoria (`_cn`: 1 conectado, 2 encerrado).
- **Dirección y misión «¿Dónde queda?»:** `CityMap.calleAt` y `CityMap.esquina` (cruce de una «Calle» y una «Carrera» con nomenclatura oficial). La marca aparece a los 75 s.
- **Maqueta 2:1** (de El Metro): `JE.maqueta.render` dibuja por columnas con búfer de altura; el mapa grande la guarda en caché y baja la resolución si un dibujo pasa de 70 ms.

*v1.2.0 · Mapa reconocible, como en un mapa real* (`motor-valle/geo/build.py`, `src/data/vias.bin`, `75-graficos.js`, `84-mapa-vivo.js`):
- **Calles exactas.** `build.py` exporta cada vía de OpenStreetMap como vector (`vias.bin`), y el juego las dibuja desde ahí en vez de rastrearlas en la cuadrícula.
  - Formato de cada vía: tipo, nombre y puntos cada 2,5 m. Las vías del mismo nombre se unen.
  - Tipos: 1 calle, 4 carrera, 2 avenida, 3 autopista, 6 peatonal, 7 escalas, 8 sendero. Hay 32.785 vías y 2.607 nombres.
  - La física solo toma el eje de calles y carreras (`rp`), así las manzanas no se comen.
- **Peatonales limpios.** Los andenes y cruces trazados como líneas no se pintan. Los senderos solo van en parques, plazas y monte, y las vías de servicio sin nombre (parqueaderos, entradas) no son calles.
- **Nombres.**
  - Calles: sobre la calzada y en el sentido de la vía, cada ~1 km; se ven en el juego y en el mapa grande de cerca.
  - Barrios y veredas: 672 nombres, a partir de los puntos de Overture asignados a celdas de 8 casillas (`ba`). Aparecen al entrar (barrio · comuna · municipio) y en el mapa grande.
- **Casas en fila.** Los barrios residenciales son casas (ladrillo), salvo el centro, El Poblado, el comercio, la industria y los corredores de avenida (`nearAve`), con un 8 % de edificios sueltos.
  - Cada casilla son dos lotes de ~10 m con el frente hacia la calle, con teja, losa, tanques o ropa tendida.
  - Se dibujan en el suelo, sin costo por cuadro; las cajas 3D quedan para los edificios.
- **Estaciones en su punto.** Se colocan antes que los lugares, acostadas (4×2) o de pie (2×4). Pueden montarse sobre hasta 2 casillas de calle menor, con castigo. Quedan típicamente a 46 m, el 90 % a menos de 101 m.
- **Vida:** parqueaderos con carros, postes, árboles de avenida con guayacanes, bancas, palomas que vuelan al pasar, sombras de nubes y brillos en el río.
- **Ni una gota:** misión diaria del modo libre: llevar un tinto a otra estación sin chocar. Si chocas, se riega y se recarga en cualquier estación; la entrega da un logro secreto.
- **Corrección:** el avance de *Un día del valle* se guarda en `Save.data.diaValle`. `Save.data.dia` es de las misiones del modo libre; antes chocaban, y la migración es automática.

*v1.1.0 · Guion C-99 y mapa pulido* (`83-guion.js`, `contenido/guion/`, `docs/archivo/AUDITORIA-C99.md`):
- **Un día del valle** (`Dia`, `DIA`, `Save.data.dia`): 16 capítulos en orden, de las 4 a. m. al cierre.
  - Cada capítulo juega un turno real con sus diálogos (`antes`, `despues`, `fallo`, `consejo`). El capítulo viaja en `Game.meta.dia`, también al repetir.
  - El 16 es el epílogo de los 15 años: una escena y el logro *Un día del valle*.
  - No depende del escalafón y aparece primero en la pantalla de Historia.
- **La ciudad habla:** cada 7 a 14 segundos, un peatón cercano dice una frase del contexto (`Ciudad.ctx`): lluvia, fiesta, ciclovía, estación o la hora. Usa `Math.random` y no el azar de la partida, para no romper retos ni multijugador.
- **Tutor y fiestas:** consejo del oficio en la ficha del turno; saludo de un personaje al entrar al modo libre en día de fiesta.
- **El Metro:**
  - Rosalba en Niquía de 4:00 a 4:29 a. m. (logro secreto *Antes del primer tren*) y sus frases al terminar el Maquinista secreto.
  - Cumpleaños del Metro el 30 de noviembre y enlace a *El Metro* en los créditos.
- **Horario especial** (`HORARIO_ESP` en `80-limpieza.js`): el Museo de Antioquia cierra a las 5:30 p. m. y el Área Metropolitana a las 7 p. m. `stOk` las cierra y el mapa las oscurece.
- **Escenas** (`Cine.show`, `Cine.paseo`, `Cine.charla`): las tomas se arman con piezas reutilizables.
- **Mapa:**
  - `CityMap.vectorize` adelgaza las zonas anchas de calle (Zhang-Suen) antes de rastrear: 60 % menos tramos y sin planchas de asfalto.
  - `CityMap.cov` es la huella de las calles: en pixel, el asfalto solo va bajo una calle y lo demás se ve como plaza.
  - Las rayas siguen el eje de cada tramo.
  - `CityMap.zebras`: una cebra por calle que llega a cada semáforo, perpendicular a ella.

*v1.0.5 · Préstamo EnCicla en el modo libre* (`82-prestamo.js`, `Cuenta`, `Save.data.encicla`):
- Con bici de EnCicla el reloj va más lento (`rate` 0,55: una hora ≈ 2 minutos), el préstamo se renueva cada hora con el botón **Renovar** cerca de una estación
  (solo mientras se presta) y se respeta el horario: al cierre la bici debía estar devuelta (sanción y fin de la sesión). Con bici propia el modo libre es de 24 horas (`rate` 0,9).
- Renovar o devolver tarde gasta uno de los **10 strikes**; sin strikes, **suspensión** de 3, 7, 15, 30 y 60 días (fechas reales): mientras dura, el modo libre es con bici propia.
- **Bici abandonada:** si te bajas y te alejas más de 30 m, alguien (anfitrión, funcionario del Área o usuario) puede reportarla: el reporte negativo queda para siempre
  y te quedas sin bici. La ficha del modo libre muestra el estado de la cuenta.

*v1.0.2 · Limpieza, accesos rápidos y creador al empezar* (`80-limpieza.js`):
- **Limpieza** (oficio 7, brigada mensual 9 a. m.–5 p. m., SUPUESTO): dos supervisores y el anfitrión limpian el habitáculo de 3 estaciones con anfitrión. `MGLimpieza`: elegir herramienta
  (escoba: polvo y hojas; trapero: manchas del piso; paño: vidrio y mostrador; bolsa: basura) y tocar lo sucio; la brigada limpia también. Metas: los 3 habitáculos, impecables, máximo 2 errores.
- **Accesos rápidos** en el inicio: Mi ciclista, Historia, Personajes, Ranking, Amigos y Retos.
- **Creador al empezar:** si no hay personaje, se abre al entrar al inicio o a una ficha. La app de Android ya no restaura datos viejos al reinstalar (`allowBackup=false`).
  En Mi ciclista: «Empezar con un personaje nuevo» (borra el progreso).

*v1.0 · Piloto: ciudad 3D, calles rectas, mapa interactivo, interfaz limpia* (archivos 75, 77, 78 y 79):
- **Calles rectas** (`CityMap.vectorize`, al cargar): la red de vías y de ciclorrutas se rastrea casilla por casilla, se simplifica a tramos rectos (Ramer-Douglas-Peucker, tolerancia 0,95 casillas)
  y se guarda en `CityMap.chains` con un índice por celdas (`chainsNear`). Las casillas bajo cada tramo pasan a ser vía, para que la física siga la misma línea que se dibuja.
  Antes, `CityMap.bridge` une puntas sueltas de calles (hasta 3 casillas) y de ciclorrutas (hasta 5), y vuelve andén los retazos de ciclorruta de 1 o 2 casillas.
- **Ciudad 3D** (`GFX() === '3d'`; desde la 5.0.0 es el mapa «Dibujado», junto a «3D» y «Pixel»: `99zz9a-mapa.js`): suelo dibujado con andenes en losas, sardinel, asfalto, bordes y línea de centro
  (amarilla en avenidas, blanca en autopistas), cebras en los semáforos, ciclorrutas verdes, árboles con sombra, sombras de edificios y metro elevado.
  Los edificios (`CityMap.blocks`: rectángulos por manzana de 4×4 casillas y casas de 2×2) se dibujan en cada cuadro con **perspectiva desde el jugador** (`Ride.draw3D`):
  muros con pisos, techos con tanques, aires y helipuertos; más altos en el Centro, El Poblado y los centros municipales (`TALL`). De noche las ventanas se encienden.
  La cámara se acerca más (`View.apply`: divisor 128) y los vehículos se dibujan al 74 % (`SPRK`), para que las calles se sientan anchas.
- **NPC con rutas** (`78-ciudad-viva.js`): ciclistas y peatones eligen un destino (una estación) y avanzan casilla a casilla por toda la red (`npcNext`/`npcMove`):
  ciclistas por ciclorrutas y calles (por la derecha), frenan en rojo, ante el jugador y ante otros; peatones por andenes, plazas y parques, y cruzan la calle.
- **Mapa grande** (`MapView`): se abre tocando el minimapa; se arrastra, se acerca con dos dedos, rueda o botones + y −, ◎ vuelve a tu posición y ✕ lo cierra.
  Muestra municipios, metro con sus estaciones, lugares, estaciones EnCicla, tareas y la ruta. **Tocar el mapa marca un destino** (`ride.way`, como en los juegos de mundo abierto):
  la flecha, la línea punteada y el mapa lo siguen hasta que llegas o lo quitas. De cerca se ve la ciudad real; los bloques se cargan de a dos por cuadro.
- **Controles** (`81-controles.js`, `UI.controles`, botón en la pausa y en Más): joystick fijo (por defecto, también se puede arrastrar en cualquier parte), arrastrar, flechas grandes
  o **inclinar el celular** (`Tilt`: sensor de orientación; la posición al empezar es la neutra, botón Recalibrar). Lado (`settings.cside`) y tamaño (`settings.csize` 0-2);
  si el control va a la izquierda, la lista de tareas se corre (`Ctrl.leftGap`) y los botones de acción no suben (`ctrlR` solo a la derecha). El mapa grande se cierra solo al empezar, salir o terminar un turno (`MapView.reset`, `MapView.live`).
- **Interfaz** (`79-interfaz.js` y el bloque «tema limpio» de `style.css`): letras Sansita (títulos), Sansita Swashed (rótulos), Asap (texto) y Shantell Sans (la libreta), todas OFL (`tools/letras.py`); íconos propios (`tools/iconos.py`); tarjetas y botones como placas de calle,
  sin trama, sin franjas ni etiquetas de revista. Inicio, ficha y portada con poco texto. Los avisos (`#coach`) salen al frente, debajo de las metas y del minimapa,
  y duran de 2 a 3,4 s; los mensajes (`UI.toast`) de 1,5 a 2,8 s; el aviso se oculta mientras hay un mensaje o el mapa grande abierto.
- **Piloto** (`77-piloto.js`): colores para daltonismo (Okabe-Ito, magenta en vez de rojo y etiquetas en los juegos de colores), retos con código y QR (`Reto`: `RC<postales><zona><rival>-<semilla>`
  o `RH<minutos>-<semilla>`, también como enlace `?reto=`), escenas de la historia (`Cine`) al aprobar un turno por primera vez, y **Bluetooth en la app de Android**
  (`BluetoothPlugin.java`, RFCOMM entre celulares emparejados, hasta 3 invitados; en JS cada conexión se comporta como un canal de datos de `Net`).
- Corredores eléctricos: San Cayetano está en los bajos de la estación Estrella del metro; Hospital Infantil en la calle 72A con carrera 48 (aproximados).

*v0.10 · Oficios nuevos, gráficos, vistas, música por estilos y mundo libre en red* (archivos 71 a 76):
- **Tutorial opcional con compañero** (`71-tutor.js`, `Tutor`): en la ficha de cada turno, botón «Con <compañero> (tutorial)». El juego se detiene mientras el compañero habla
  (burbuja con su retrato, «Entendido» o «Saltar tutorial») y en el mapa pedalea a tu lado. Pasos: saludo y oficio, moverse, la ruta, un consejo del oficio (`TUT_EXTRA`),
  la primera tarea (minijuego) y el cierre. Los mentores de la v0.9 se retiraron.
- **Pausas Activas** (`72-oficios2.js`, `ModePausas`, oficio 6, turno intermedio 9 a. m.–6 p. m.): como el Apoyo, recorre 4 estaciones con anfitrión; en cada una,
  `MGPausa` (inspirado en los juegos de baile): tarjetas de ejercicios llegan al círculo al ritmo; se responde deslizando o con las flechas ◀ ▲ ● ▼ ▶ y se mantiene oprimido en «Respira».
  Perfecto/Bien/Fallo, combo, ánimo del grupo y tres compañeros que imitan los movimientos. La música se sincroniza con la coreografía (`Snd.lock`).
- **Rescate** (`ModeRescate`, oficio 8, turno 8 a. m.–5 p. m., SUPUESTO): bicis reportadas fuera de las estaciones; se revisan (`MGHallazgo`) y se llevan
  **pedaleando con una mano y la otra bici en la otra mano**: equilibrio con inercia (curvas bruscas, terreno, bajadas) y ◀ ▶ a los lados para corregir; si pasa la raya, se cae y se daña.
  Las buenas van a la estación más cercana; las dañadas, a una estación con anfitrión para que Balance las lleve al taller.
- **Minijuegos nuevos del técnico:** tótem (`MGTotem`: medir con multímetro, cambiar la pieza y reiniciar en la zona verde), luces de los anclajes (`MGLeds`: prueba, marcar y soldar)
  y celular de la estación (`MGCelular`: power bank, reinicio, PIN de la tula y sincronizar).
- **Corredores eléctricos** (`CORREDOR_E`, `CORREDORES`): Floresta (mixta) – C4TA (solo eléctricas); Universidad de Antioquia (mixta) – Hospital Infantil (solo eléctricas);
  San Cayetano (mixta) – La Estrella (solo eléctricas); Pascual Bravo (mixta) – Hospital Pablo Tobón Uribe (solo eléctricas, ubicaciones aproximadas). Servicio eléctrico hasta las 7 p. m. (`E_HASTA`); las estaciones solo eléctricas cierran a las 8 p. m. (`E_CIERRE`).
  C4TA está en San Javier (antigua cárcel El Buen Pastor); Hospital Infantil y San Cayetano tienen posición APROXIMADA.
- **Día y noche de 24 horas** en el modo libre: el reloj sigue la hora real, cambia de día a medianoche, el tráfico depende de la hora y avisa antes del cierre de EnCicla.
- **Música por estilos** (`73-musica.js`): jazz (walking bass, ride con swing, acordes de 7.ª), lo-fi (crujido de vinilo, teclado suave, filtro), soft rock (rasgueo, bajo en corcheas)
  y electrónica (bombo a negras, bajo filtrado, pad con compresión lateral, arpegios). Automático: lo-fi en menús y paseos de día, jazz de noche, soft rock en los turnos,
  electrónica en carreras, ciclovía, competencias y pausas activas. Se elige en Más > Estilo musical. Siguen el mood y las notas interactivas; las capas de temporada van encima.
- **Gráficos** (`75-graficos.js`, Más > Gráficos): Pixel; Híbrido (mapa dibujado vectorial a mayor resolución con personajes en pixel); Dibujado 2D (también personajes y vehículos dibujados).
  El búfer del mapa usa `View.q` > 1 y los bloques dibujados se guardan en `CityMap.chunks2`. Los sprites se dibujan con `blit()` (respeta `img.sc`). Desde v1.4.0 la ciudad 3D es toda vectorial, también los lugares emblemáticos (ver *v1.4.0*); el modo pixel conserva su arte.
- **Vista panorámica de plataformas** (Más > Vista del mapa, botón en la pausa o tecla V): de lado, con el perfil real de elevación de la vía, ciudad alrededor con paralaje,
  carros y estaciones al pasar. La bici sigue la ruta sola; tú pedaleas (→), frenas (←) y saltas (↑, espacio o botón Saltar) huecos, conos y charcos. El minimapa sigue arriba.
- **Mundo libre en red** (`76-red-libre.js`, `ModeLibreRed`, rol `libre`): en «Jugar con amigos» se elige la conexión (misma red o zona Wi-Fi sin internet, `Net.lan`, o por internet con STUN)
  y el modo: paseo libre, carrera de postales (1, 3 o 5 postales y zona), cazadores de hojas o la lleva (2, 3 o 5 minutos). El que crea la sala es el servidor. Bluetooth no está disponible en web.
- Limpieza: portada sin secciones de revista (misma paleta y estilo), créditos «Creado por OneZero», datos sin fuente retirados de los consejos.
- Prueba nueva **3d** (gráficos, vistas, música, corredores, tutorial y pausa activa) y «La lleva» con 3 dispositivos en la prueba 5.

*v0.9 · El juego sabe qué día es; modo libre con vida propia* (`69-calendario.js`, `69-libre.js`):
- **Fecha real** (`Cal`, `JE.cal`): `Cal.now()` usa el reloj del dispositivo; para probar otra fecha: `?fecha=2026-12-24T19:00` en la URL o `JE.fecha = '...'`.
  Festivos de Colombia calculados (fijos, Ley Emiliani al lunes y Semana Santa con la Pascua), tipo de día (`semana`, `sabado`, `domingo`, `festivo`).
  **Horario según el día** (`Cal.service`: `open` primer préstamo, `lend` desde esa hora ya no se presta, `close` hasta esa hora se reciben bicis): de lunes a viernes se presta de 5:30 a. m. a 8:59 p. m.
  y se recibe hasta las 10 p. m. (dato del equipo). Sábado: se presta de 6:30 a. m. a 6:59 p. m. y se recibe hasta las 8 p. m.; anfitriones T1 6:00 a. m.–1:30 p. m. y T3 1:00–8:30 p. m. (7 h 30 min), supervisores una hora antes y media hora después
  (`80-limpieza.js`: `SAB_H`, `horasDelDia`, y `ModeAnfitrionR.prototype.begin` corre las fases con `SAB_MAP`). Domingos y festivos: se presta de 8 a. m. a 2:59 p. m. y se recibe hasta las 4 p. m. (página oficial: último préstamo 3 p. m.), solo estaciones automáticas (los anfitriones descansan; `Cal.soloAuto`, `JE.soloAuto`, `stOk`):
  el Usuario y el modo libre prestan y devuelven solo en automáticas, las manuales se ven cerradas en el mapa y la ficha del anfitrión avisa que se juega con el horario de entre semana.
  **Ciclovía:** domingos y festivos de 7 a. m. a 1 p. m. (`Cal.cicloviaNow`): ese día la novedad del turno pasa a ser Ciclovía sola.
- **Festividades automáticas** (`FIESTAS`): Navidad y Alumbrados (1 dic–7 ene), Velitas (7–8 dic), Semana Santa, Día del Niño, de la Madre y del Padre, Independencia (19–20 jul),
  Feria de las Flores (desde el primer viernes de agosto, 10 días), Independencia de Antioquia (11 ago), Fiesta del Libro (desde el segundo viernes de septiembre),
  Amor y Amistad (tercer sábado de septiembre), Halloween (24–31 oct) y Año Nuevo. Gana la más corta si se cruzan. Cada una trae: franja y colores en portada e inicio (`body.fest-<id>`, `--fest1/2`),
  decoración del mapa (`Ride.drawFest`: pinos y luces, velitas, calabazas, flores, casetas de libros, banderas, corazones, globos), capa musical (`Snd.fest`: jingle o spooky),
  novedad del turno (Alumbrados o Flores), una misión del modo libre y un **regalo de temporada** en Mi ciclista (`FEST_REQ`, solo se reclama durante la fiesta).
- **Tu vida** (creador, pestaña **Tú**, primera al crear el personaje): edad (`edad`; niño o adulto mayor activan ritmo tranquilo, adulto mayor también letra grande),
  municipio donde vives (`casaM` → estación de tu casa), colegio (`colegio`), universidad (`uni`, lista `UNIS` con coordenadas) y trabajo (`trabajo`, lista `TRABAJOS`).
  **Contextura** (`build`) y **estatura** (`tall`) cambian el dibujo de la persona (`Art.person`) y la **talla de la bici** (S/M/L, marco 48/52/56 cm).
- **Regla de colores** (pedido del usuario): el verde claro, el azul oscuro y el blanco son de los **trabajadores de EnCicla** (uniforme: camisa azul oscuro, chaleco verde, casco blanco,
  `Art.me({ uniforme: true })` y `mode.uniform`) y de **las bicis EnCicla** (siempre verdes, `bikeCol()`). En el modo libre (y como usuario) te vistes como quieras,
  y el color elegido de bici es para **tu bici propia** (`JE.ownBike`).
- **Modo libre de Usuario** (`ModeUsuarioR`): empiezas en la estación de tu casa a la hora real; si EnCicla está cerrada sales en tu bici. **Misiones del día** (`genMisiones`, guardadas en `Save.data.dia`):
  según el día de la semana y tu vida: llegar a clase (horario por día), al trabajo, al colegio (con **animación del tiempo pasando**, `MGRutina`), plan de viernes, grupo de estudio o medio turno del sábado,
  **carrera de la ciclovía** contra 3 ciclistas por la avenida cerrada (cuenta regresiva y 3 puntos), km por la ciclovía, saludar con el timbre, misión de la fiesta, foto, banca, mentor y volver a casa.
  Premio: hojas verdes y XP (la mitad si llegas tarde). Logros nuevos: Vida sobre ruedas, Rey de la ciclovía, De fiesta en el valle, Aprendiz de maestros, Fotógrafo del valle.
- **Energía** (⚡ en el HUD): las subidas cansan; con menos de 15 % pedaleas más lento. **Sentarse** en un parque o plaza recupera energía y adelanta el reloj. Gancho general: `mode.speedMul(ride)` en `Ride.update`.
- **Fotos** (botón Foto cerca de un lugar con postal): se guardan en `Save.data.fotos` (fecha y fiesta) y se ven en el Álbum como polaroids.
- **El timbre saluda:** los ciclistas cercanos responden («¡Buenas!») y bajan la velocidad. En la ciclovía la avenida se llena de ciclistas (`kind: 'bici'`); si los rozas, solo frenas.
- Prueba nueva **3c**: festivos 2026, fiestas por fecha, horarios, misiones por perfil y día, rutina con animación, energía, banca, foto, carrera de la ciclovía, colores y creador.

*v0.8 · Ciudad con espacio, gente y música* (`68-ciudad.js` y cambios en 20/30/35/00/60):
- **Escala del mundo ×2:** `TS = 16` px por casilla (antes 8) y `WK = TS / 8` = 2. Toda distancia o velocidad en px que venía del diseño de 8 px se multiplica por `WK`
  (velocidades de bici, camión, carros, trenes, tranvía y peatones; radios de llegada; distancias de órdenes). `Ride.marker` escala solo los radios fijos (≤ 30 px);
  los que se calculan con el tamaño del lugar ya vienen en la escala. Bloques de dibujo de 16×16 casillas (`CH = 16`). Zoom del mapa: `View.apply` divide entre 185 (≈ 12 casillas de ancho en el celular).
- **Dibujo de 16 px por casilla** (`drawTile`): calles con andén y sardinel, asfalto de ~10 m, **esquinas redondeadas**, bordes amarillos en autopistas, puentes con baranda;
  edificios por manzana con tanques de agua, aires y terrazas verdes; casas de ladrillo de las laderas; bosque con copas; ciclorrutas con línea central y bici pintada.
  Los dibujos de los lugares (`21-map-art.js`) siguen siendo de 8 px por casilla y se escalan ×2 al pintarlos. Las estaciones ocupan 64×32 px.
- **Gente y vehículos:** además de carros, taxis y buses hay **motos** (rápidas, ~38 % de los vehículos) y **camiones** en las vías grandes (`Art.carTop` 'moto'/'camion');
  **ciclistas** que recorren las ciclorrutas (`ride.npcB`, si los rozas frenas) y peatones.
- **Caminar (modo libre de Usuario):** botón **Bajarse** deja la bici parqueada (`ride.parked`) y el jugador camina (`veh: 'walk'`, `WSURF`, sprite `Art.walker`);
  **Subirse** vuelve a la bici cuando estás cerca, o **Ir a la bici** marca el camino. A pie no hay multas de semáforo ni choques con peatones.
- **Bajar y organizar bicis con equilibrio** (`MGDescarga`): el carro de balance parquea lejos (15–60 m) porque la estación no lo deja acercarse; se llevan 1 o 2 bicis a la vez
  (2 = el doble de inestable) y con ◀ ▶ se mantiene el equilibrio; si pasa de la raya, se caen. Lo usan las órdenes de **Balance** (cada orden de llevar/recoger)
  y el **Anfitrión** a mitad de turno (T1: llega el carro y hay que bajar bicis a las 9:30; T3: recoger bicis a las 6 p. m.).
- **Pantalla sin encimados** (`Game.layout`): las metas van debajo del HUD y a la izquierda (completas 7 s al empezar y 3,5 s cuando cambian; luego una línea),
  el minimapa a la derecha debajo del HUD, los avisos (`UI.toast`, en cola, 2,2–4,5 s según el largo) debajo de las metas y del minimapa,
  las tareas y la ayuda abajo a la izquierda (recortadas para no llegar a los controles), y el joystick fijo o las flechas abajo a la derecha (los botones de acción suben).
  Los nombres de estaciones y lugares se muestran en cualquier tamaño de pantalla pero solo si caben sin taparse entre sí ni con el HUD (`lblRoom`).
  En los minijuegos, los títulos usan **`V.top`** (debajo del HUD y de las metas): **no volver a poner textos en y fijas (66/70)**.
- **Música interactiva** (`Snd.mood` = energía, tensión, racha, noche, pendiente; `Game.moodOf` la calcula cada cuadro): el tempo va de ~90 a ~130 BPM, entran bombo,
  platillos y melodía con la velocidad, arpegio de fiesta con la racha de ciclorruta, pulso de tensión cuando una tarea está por vencer o la fila crece,
  colchón suave de noche, registro más alto en bajada. **Notas interactivas** en el acorde actual (`Snd.note`): cada hoja verde seguida sube una nota, el timbre suena en el tono
  y cada sello de postal toca un arpegio (`Snd.fanfare`).
- Prueba nueva **3b**: revisa en 5 pantallas que metas, minimapa, avisos, ayuda, botones y flechas no se encimen; caminar; la descarga con equilibrio; y que la música reaccione.

*Tu personaje, rankings, personajes y controles* (`67-personaje.js`):
- Al primer "Jugar", después de la introducción se abre **Crea tu personaje** (`UI.avatar(true)`): piel (7), peinado (9: `PEINADOS`), color de pelo (10), barba, gafas,
  camiseta, estilo (camiseta, manga larga, chaleco EnCicla), pantalón, zapatos, casco, color de bici y timbre (tienda). Perfil: `hair, hairCol, beard, glasses, sleeve, pants, shoes`.
  `Art.me()` arma la persona para los minijuegos; `Art.person` dibuja los peinados nuevos; `Art.rider` agrega la cola de pelo largo en la vista de arriba.
- **Ranking** (`UI.ranking`): rango por experiencia (`RANGOS`, 11 rangos), "El valle" contra rivales ficticios (`RIVALES`), "Mis marcas" (10 mejores partidas) y "Por oficio" (récord por turno).
- **Personajes** (`UI.personajes`): fichas del elenco (`CAST` + `BIOS`). Espacio listo para la trama que va a mandar el usuario.
- **Controles** (Más > Controles, `Save.data.settings.ctrl`): joystick flotante (por defecto), joystick fijo o flechas grandes (para abuelos), los dos abajo a la derecha. `Ctrl` en 67-personaje.js.

**Minijuegos v0.4 (inspirados en las referencias del usuario):**
- Infinity Loop → Circuito (Técnico T2/T3, anclajes).
- Laser → Señal (Técnico, tótem).
- Traffix → Semaforero (aviso "semáforo dañado" del Supervisor).
- Package Inc → Desvíos (Bodega T3, y en los avisos de bodega del Supervisor).
- Railways y Tiny Rails → Maquinista (Easter egg).
- Laberinto → Moravia (Easter egg).

**Easter eggs:**
1. Tres timbrazos seguidos bajo una estación del Metro abren el Maquinista secreto, que anuncia "Próximamente: Juega Metro" (el juego 11).
2. Tres timbrazos en Moravia abren el laberinto.
3. 7 toques al título "EnCicla" de la portada, o el código Konami, activan la bici dorada.
4. Postal secreta en el Cerro de las Tres Cruces (no sale en el álbum hasta encontrarla).

Las pistas están en "¿Sabías que?" y hay 4 logros secretos.
- **Ritmo** (Ajustes): tranquilo (+40 % de tiempo y +35 % de paciencia), normal o arcade.
- **Reto del día:** la semilla es la fecha. **Código de reto** `N-T-SEMILLA36`: multijugador asíncrono sin servidor.

**Escalas del mundo:** 1 casilla = 10 m reales desde v1.3.0 (antes 20 m; `MS = 20 / VM.tile` escala las búsquedas que miden distancias reales). Desde v1.3.1 las velocidades se multiplican por `TRAVEL = √MS` y el reloj de los oficios en el mapa se divide por lo mismo (`Mode.tm()`), para que un viaje cueste los mismos minutos de juego que en el mapa de 20 m. Bici 60 px/s (×1,3 en ciclorruta, ×0,62 en acera, ×0,55 en pasto). Camión 50 px/s, solo por vías.
Cada modo tiene su propia velocidad de reloj (minutos de juego por segundo real), por ejemplo Usuario 1,2 y Monitoreo ~4,5.
El préstamo dura máximo 60 min de juego.

**Simulación de estaciones (`StationSim`):** salidas ~ 0,045 × demanda × perfil(hora, tipo) por estación y minuto.
Los tipos son res, work, uni y mix. En la mañana se va de residencial a trabajo/universidad, y en la tarde al revés.
Las bicis se **conservan** (estaciones + viajes + camiones + bodega + en préstamo): el bot verifica este invariante.
El nivel de servicio es 1 − (minutos de estación vacía o llena / minutos totales).

**Datos reales usados (aproximados, para verosimilitud):** horario L–V 5:30 a.m.–10 p.m., sáb. 6:30 a.m.–9 p.m., dom. 8 a.m.–4 p.m.
Máximo 1 hora por préstamo, más de 130 estaciones (2026), más de 3 millones de préstamos entre 2024 y 2026, inicio en 2011.
Hay estaciones manuales (anfitrión) y automáticas (tótem y anclajes) y meta de operatividad del 94 %.
Las estaciones del metro son las reales (líneas A y B). Los municipios del juego son Bello, Medellín, Itagüí, Envigado, Sabaneta y La Estrella.
El mapa es **estilizado**: río de sur a norte, autopistas, ciclorrutas verdes, comunas de ladrillo en las laderas y 26 lugares con postal.
El "Centro de Operaciones EnCicla" es ficticio.

**Semáforos:** solo en los cruces de avenida con avenida (`map.lights`). Ciclo de 10 s: el este-oeste está 4,2 s en verde
y 0,8 s en amarillo, y luego el norte-sur igual. Los carros paran; pasar en rojo resta 5 puntos y suma a `ride.stats.reds`
(hay 0,7 s de tolerancia por inercia). Usuario T2 exige 0 en rojo. El bot espera el verde y solo cede a carros que van en su mismo sentido.

**Racha de ciclorruta:** 4, 8 y 15 s seguidos en ciclorruta dan bonos (x2, x3, x4) y líneas de velocidad.
**Sello de revista:** cada postal muestra un sello grande en pantalla (`ride.stamp`).
**Mano guía:** cada modo o minijuego tiene `hint(V)`, que devuelve el punto (en px CSS) a tocar o la dirección a arrastrar.
Sale mientras no hayas aprobado el turno 1 de ese oficio y se apaga en Más > Mano guía.
Los botones con `{key}` guardan su centro en `this.rects`.

**Multijugador (Carrera):** el anfitrión crea la oferta (`Net.host()`), el invitado responde (`Net.join(código)`) y el anfitrión la acepta (`Net.accept`).
Los códigos son `JE1o…`/`JE1a…`, es decir, el SDP comprimido con deflate-raw y en base64url (unos 560 caracteres).
Mensajes: `hi` (nombre y camiseta), `start` (semilla) y `p` (posición cada 0,1 s), además de `fin` y `bye`.
En la misma Wi-Fi funciona sin internet. Entre redes distintas usa STUN de Google, pero las redes con NAT simétrico necesitarían un servidor TURN (pendiente).

**Vida urbana (v0.3):**
- **Tranvía:** va y viene por la calle 112 con 6 estaciones y te choca si te atraviesas.
- **Metrocable:** cuatro líneas en diagonal hacia las laderas, con cabinas animadas.
- **Peatones:** caminan por aceras y plazas. Atropellar resta 3 puntos y el timbre los aparta (suma 1 punto).
- **Noche:** faroles junto a las avenidas, estaciones iluminadas y luces de los carros.

**Logros:** `LOGROS` (id, nombre, prueba sobre `Save.data`). Se revisan al final de cada turno con `Logros.check()`. `Save.data.flags` guarda hitos puntuales.

**v0.5 · Más valle y más personalización:**
- **7 lugares nuevos** (45 en total): Comuna 13 y sus escaleras eléctricas, Biblioteca España, Palacio de la Cultura, Catedral Metropolitana,
  Parque Norte, Unidad Deportiva de Belén y Museo Casa de la Memoria. Se agregan en `LANDMARKS` (coordenadas de diseño),
  en `base` (tipo de suelo), en `solid()` y con su dibujo pixel. La prueba 1b exige que todos sean alcanzables.
- **Ropa que se gana con logros:** `SHIRTS`/`HELMETS` crecieron, y `COSMETIC_REQ` (10-art.js) dice qué logro abre cada índice.
  En Mi ciclista salen con 🔒 (al tocarlas, un aviso dice qué logro falta; si es secreto, dice «???») y con ★ cuando ya son tuyas.
  Al ganar el logro, la pantalla de resultados avisa «Nueva ropa».
- **Sonido ambiente por zona:** `Snd.amb(k)` con k = birds, crickets, tram, metro o river. `Ride.updLife` mira cada 2,5–6 s
  el entorno (pasto o agua alrededor, cercanía del tranvía o del metro, y si es de noche) y usa `Math.random`, no la semilla,
  para no cambiar la simulación. Respeta el interruptor de efectos.
- **Carnet EnCicla** (pestaña Partidas, `UI.carnet()`): avatar, nombre, nivel, cargo más alto con estrellas, km, timbrazos, logros
  y el récord y estrellas de cada oficio (de `Save.data.best` y `Save.data.stars`).

**v0.6 · Tienda, temporadas, historia y cooperativo:**
- **Tienda con hojas verdes** (`SHOP` en 10-art.js: clave → índice → [precio, nombre]). El saldo es `hojas()` = `stats.leaves − spent`.
  Lo comprado queda en `Save.data.owned` (`'bike2'`, `'bell3'`…). Categorías: camisetas, cascos, color de bici (`BIKES`, `profile.bike`)
  y timbre (`BELLS`, `profile.bell`, cambia el sonido en `Snd.sfx('bell')`). Se compra con dos toques en «Mi ciclista y tienda».
  Además de las hojas de Usuario, cada turno da 2 hojas por estrella (`Progress.apply` → `out.hojas`).
- **Clima por temporada** (`SEASONS`, `Season.now()` según el mes real): dos épocas secas y dos de lluvias.
  `Season.pick(rng)` elige la novedad con pesos (más aguaceros en lluvias, Feria de las Flores en agosto, Alumbrados en diciembre).
  En temporada de lluvias el briefing pasa `wet` y el modo puede tener un **chubasco pasajero** (`mode.shower`, semilla aparte).
  Los retos con código y la carrera no usan temporada, para que todos jueguen lo mismo.
  `NOV_EXTRA` guarda las novedades de temporada (Alumbrados: luces en el río con `Ride.drawAlum`); el bot las prueba todas.
- **Historia** (66-historia.js): un mentor por oficio (`CAST`) y 3 capítulos por oficio (`HISTORIA`: título, antes, después).
  Sale como globo en el briefing y en los resultados de los turnos del escalafón. Un capítulo queda completo cuando el turno tiene estrellas,
  así que no usa datos de guardado nuevos. «Más > La historia» permite releerlos.
- **Turno en equipo** (57-equipo.js, rol `equipo`): el anfitrión de la sala juega `ModeCoopMon` (Monitoreo T1 con un camión automático y uno por invitado)
  y cada invitado juega `ModeCoopDriver` (camión). El anfitrión es la autoridad: simulación, carga de camiones y bodega.
  - Anfitrión → invitados: `ord` (orden, con `to`), `s` (estado cada 0,5 s: reloj, bicis de la zona, servicio), `mv`/`ld` (respuestas), `say`, `end`.
  - Invitado → anfitrión: `p` (posición), `at` (llegué a la estación de la orden), `dep` (llegué a la base).
  - Si un invitado se va, su camión sigue en automático. Si se pierde el anfitrión, el invitado termina el turno a los 10 s.
  - `isMulti(id)` agrupa `carrera` y `equipo`: sin mejoras, sin estrellas de escalafón y sin botón Reiniciar. En red la pausa no detiene el juego.
- Corrección: los silleteros de la Feria de las Flores no salían porque faltaba `flores: true` en la novedad.
- **Cartel de ayuda (`#coach`, `Game.dom`)**: el usuario pidió que no tape el juego. Reglas: en modos de mapa lleva la clase `mini`
  (franja pequeña abajo a la izquierda, lejos del timbre); en todos los modos se oculta tras el tiempo de lectura (3,5–9 s según el largo,
  ×1,4 en ritmo tranquilo); reaparece si cambia el texto o si sube `errors`; el texto también sale en el menú de pausa.
  Los modos con lista abajo (Apoyo, Balance, Carrera, conductor en equipo) definen `get coachB()` para que la ayuda quede encima de la lista.
  **No volver a poner carteles grandes o permanentes sobre el mapa.**

**Accesibilidad:** «Letra grande» pone la clase `body.big` y multiplica por 1,15 el texto del canvas. «Mano guía» se puede apagar.
En pantallas bajas (horizontal) la ayuda de los minijuegos va arriba a la derecha.

### 5. Convenciones de código

- La lógica está separada del dibujo. Cada modo o minijuego tiene `update(dt)`, `render(V)` (búfer pixelado), `hud(V)` (texto nítido),
  `pointer(type, vx, vy, cx, cy)` y `bot(err)`. El bot llama a las acciones directamente, sin clics.
- `View`: búfer de baja resolución escalado ×s (pixel perfecto) más una capa nítida para textos (`View.text`).
  En el mapa la escala depende del lado menor de la pantalla y del zoom. En los minijuegos el diseño base es de 200×150.
- El mapa se dibuja en bloques de 16×16 casillas (`CH`); en 3D la caché `chunks2` guarda 10–14 bloques según la memoria del equipo. Se arma a lo sumo un bloque nuevo por cuadro y se precalienta uno vecino en la dirección de avance.
- En código compacto de una línea no se usa `//` en la mitad de la línea: se usa `/* */`.
- Para añadir un modo: clase en `50-modes.js`, entrada en `ROLES` y `MODE_CLASS`, metas con `this.goal(texto, obligatoria, ok(), progreso())`
  y un método `bot()`.
- Todo texto del jugador va en español. Usa símbolos simples (★ ✓ ✗ ⏱ 🚚 📻) que se ven en todos los equipos.

### 6. Pruebas (HECHO CUANDO)

`node tests/run.js --n=100` debe terminar con "✓ TODAS LAS PRUEBAS PASARON":
- El JS compila (vm.Script).
- 100 partidas del bot (los 9 oficios × 3 turnos × novedades × mejoras) sin excepciones, sin NaN, sin bicis perdidas y todas terminan.
- Prueba de humo de la interfaz: portada, escalafón, briefing, juego, dedo, resultados, mejora, pestañas, modales, bot desde Ajustes y código de reto.
- Rendimiento con CPU 4x lenta: mediana del cuadro < 40 ms.
- Multijugador: dos páginas crean la sala, se conectan, arrancan la misma carrera y cada una ve al rival en tiempo real.
- Mapa (3j): vías exactas con nombre, barrio en Floresta, casas en el suelo, historia y misiones guardadas aparte, Ni una gota.
- Guion (3i): capítulos válidos, ficha y resultado con diálogos, siguiente capítulo al aprobar, epílogo con logro, peatones que hablan, consejo, fiesta, Metro y horario especial.

### 7. Publicación web (GitHub Pages)

- La rama `gh-pages` contiene **solo** el contenido de `dist/web/`: `index.html`, `.nojekyll`, `manifest.webmanifest`
  (con un ícono maskable), `sw.js` (caché `juega-encicla-v<versión>-<hash>`), `apple-touch-icon.png` (180 px, sin transparencia),
  `icons/` y `compartir.png` (1200×630, usada en og:image).
- Enlace: https://juanfeliperico369-stack.github.io/BicicletasUno/
- iPhone: abrir en Safari → Compartir → "Añadir a pantalla de inicio".

### 8. Android (APK)

- Proyecto Capacitor 7 en `app/`. `app/www/index.html` es una copia de `dist/juega-encicla.html`. El id del paquete es `com.juanfeliperico.juegaencicla`, con minSdk 23 y targetSdk 35.
- Compilar en local: `cd app && ANDROID_HOME=/opt/android-sdk npm run build:debug`. El APK sale en `app/android/app/build/outputs/apk/debug/`.
- En CI: `.github/workflows/android.yml` (ejecución manual o etiquetas `v*`). Sube el APK como artefacto y lo adjunta al *release*.
- Dentro de la app, exportar abre un cuadro para copiar el respaldo (el WebView no descarga blobs) y compartir abre WhatsApp.
- Pendiente para Play Store: firmar un AAB de release con keystore propio, versión 1.0, ficha y política de privacidad.

- Antes de compilar una versión, borra `app/android/app/build/outputs/apk/debug/app-debug.apk`. El empaquetado incremental de Gradle reutiliza el archivo y deja huecos: en la v1.6.0 la APK pasó de 7,1 a 10,3 MB con el mismo contenido.

### 9. Pendientes / ideas (feedback del usuario)

- **Arte e historia hechos por IA:** `docs/archivo/IA-ENCICLA.md` reparte los encargos (G: Gemini, C: ChatGPT, H: Guionista). Cada IA entrega un documento con todo su trabajo en tres versiones (PDF maestro, MD con el código de las imágenes y ZIP). Al llegar: desarmar, revisar, reducir a pixel art, atlas de menos de 4 MB e integración con respaldo al dibujo actual (parte 13 del documento).
- **Huevos de pascua de *El Metro*:** fragmentos e ideas guardados en la parte 10 de `docs/archivo/IA-ENCICLA.md`, con el objeto `METRO_EGG` listo para integrar.
- Pulir cada oficio con el conocimiento real del equipo EnCicla (procesos de anfitrión, relevos, balanceo, taller).
- Multijugador: ya hay carrera 1 contra 1 por código. Faltan salas de más de 2 jugadores, código QR, TURN y modos cooperativos (por ejemplo, Monitoreo con Balance).
- Bluetooth: solo en la app nativa (plugin de Capacitor); los navegadores no permiten Bluetooth entre celulares.
- Lista oficial de estaciones por zona y leyenda de colores de los pines (el usuario la ofreció): reemplazar `STATIONS_DEF`.
- Ideas siguientes: ver a los otros camiones en el turno en equipo, cooperativo con Técnico y Apoyo, eventos de temporada con postales exclusivas, ranking local de récords y más prendas en la tienda.
- Página oficial con donaciones. Tiendas: Play Store primero; después iOS/Mac, Steam, Microsoft Store, Epic y Amazon (con Capacitor o Electron).

---

# Anexo C · Bitácora de desarrollo

## BITÁCORA · Juega EnCicla

### 31-dic-2026 · v6.1.0 (versionCode 60100) · un solo valle
| Pedido | Estado |
|---|---|
| Unificar el mapa y los estilos | **Completado** (falta verlo en teléfonos de verdad) |
| Aplicar la investigación de híbridos y su prompt maestro | **Completado**: reglas, familias, decisiones y medidas en `docs/BIBLIA-VISUAL.md` |

- **Un solo mapa.** Se fueron el selector de la portada y la pausa, el estilo Pixel World y la maqueta del mapa grande. Queda «Detalle del valle» en Más y el ahorro de batería en la pausa. Un guardado en pixel pasa al valle único; uno en dibujado queda en ahorro.
- **`src/3d/hibrido.js`:** los efectos dibujados, las señales en vector con volumen, los tableros de pixel con las bicis de la simulación, las hojas, los recuerdos del metro y las guacamayas. Los 15 vecinos tienen cuerpo.
- **Conversaciones con decisiones** (`99zz9g-charlas.js`, `contenido/guion/charlas.json`): 8 vecinos y 7 clases de huella. Guardado nuevo y opcional: `charlas`.
- **El plano** (`99zz9h-plano.js`): el mapa grande y el radar, nítidos.
- **Error corregido:** la tecla K del Impulso también cambiaba el estilo del mundo.
- **Prueba nueva:** `tests/mundo-unico.mjs`, en cada PR y antes de publicar.
- **Lo siguiente:** más vecinos con decisiones encadenadas, actividades en grupo y un avatar más completo.

### 31-dic-2026 · v6.0.0 (versionCode 60000) · jugar mientras haces otra cosa
| Pedido | Estado |
|---|---|
| Volver a las referencias, mirando partidas de verdad | **Completado**: `docs/archivo/REFERENCIAS-DE-JUGABILIDAD-2026-12-30.md` |
| Controles más detallados, originales e intuitivos | **Completado** (falta la mano de un jugador en un teléfono) |
| Jugar desde la barra de tareas del computador | **Completado** |
| Jugar desde las notificaciones del celular | **Completado** en Android; falta probarlo en un teléfono de verdad. En iPhone no existe esa posibilidad |
| Mecánicas nuevas | **Completado**: La rodada, Impulso, Bajadas de barrio, Tu marca y control de consola |
| Lo que faltaba de la auditoría (E‑012, E‑013, E‑016, E‑022) | **Completado** |
| Reporte completo del videojuego | **Completado**: `docs/REPORTE-COMPLETO-DEL-VIDEOJUEGO.md` |
| Actividades en grupo personalizables · avatar más completo | **No completado**: siguen en la biblia, § 9 |

**La rodada** (`99zz9b-rodada.js`, `99zz9c-rodada-ventanas.js`): la ciclista recorre las 133 estaciones de sur a norte. Un solo botón salta o timbra, según lo que venga; si nadie toca, ella se cuida sola. Hay 16 hallazgos, cuatro mejoras que se pagan con hojas y un tope de 60 hojas al día. Se juega en la portada, en una ventana siempre visible (Chrome y Edge), en una ventana pequeña abajo de la pantalla y en Android dentro de la notificación o en ventana flotante. `?barra=1` abre solo la franja, sin cargar el mapa.

**El manubrio** (`99zz9d-manubrio.js`): el control es un manubrio con el aro de velocidad y la flecha de la ruta. Del otro lado van **Impulso** y **Frenar**. La columna de la izquierda se guarda en «Opciones». Teclas K y B, y control de consola en el juego y en los menús.

**Bajadas de barrio y Tu marca** (`99zz9e-bajadas.js`): seis descensos de entre 150 y 417 metros de desnivel, con bronce, plata y oro. En cualquier pista queda tu mejor recorrido, que rueda contigo la siguiente vez.

- **Al empezar**, la bici queda en una calle y mirando hacia la ruta. Los botones ya no tapan el nombre de la estación.
- **Idiomas:** 121 textos nuevos en los diez. También se traducen las frases recortadas.
- **Guardado:** dos claves nuevas y opcionales, `rodada` y `marcas`. No cambió ninguna anterior.
- **Paquete de computador:** «La rodada en Windows.bat» y «La rodada en Mac.command».
- **Pruebas nuevas:** `tests/rodada.mjs` (37 comprobaciones), en cada PR y antes de publicar, y `RodadaReglasTest` en Java.

### 29-dic-2026 · v5.1.0 (versionCode 50100) · la luz del valle y la auditoría
| Pedido | Estado |
|---|---|
| Los recursos de renderizado en el mapa 3D, sin perder la propuesta de arte | **Completado** (falta verlo en teléfonos de verdad) |
| Aplicar la auditoría externa de la 5.0.1 (PR 53) | **En proceso**: 19 de 23 con arreglo completo; faltan E‑012, E‑013, E‑016 y E‑022 (`docs/entregas/ENTREGA-VERSION-DEFINITIVA-5.1.0-2026-12-29.md`, § 4) |
| Dejar la versión definitiva y entregarla | **Completado** |
| Entrega de cierre para la IA central | **Completado**: `docs/entregas/` |

**La luz del valle** (`luz.js`, `cielo.js`, `particulas.js`, `acabado.js`). Todo se calcula al arrancar o en cada cuadro: no se agregó ninguna imagen de terceros.
| Recurso pedido | Dónde quedó |
|---|---|
| Ruido procedural | Una textura que se repite sin costura: nubes, manchas, agua, polvo |
| Mapas de normales, rugosidad y oclusión · texturas PBR | Trece fachadas, asfalto, baldosa, pasto y pintura, con brillo GGX. El material de fondo sigue siendo Lambert, para que corra en celulares |
| Oclusión ambiental | La de cada material y la de pantalla (rincones y pie de los edificios) |
| Cielo y paisajes HDRI | Panorámica de alto rango calculada (no es una foto): cerros, nubes, sol, luna y estrellas; el vidrio y el agua la reflejan |
| Sombras suaves y direccionales | El borde se abre con la distancia |
| Reflejos planar | Río y charcos, en espacio de pantalla |
| Dispersión subsuperficial · borde fresnel | Piel y hojas · silueta a contraluz |
| Partículas | Pétalos de guayacán, polvo, luciérnagas, gotas y salpicaduras |
| Luz volumétrica, niebla y ciclo de día y noche | Rayos entre edificios, halos de los postes, sol y luna según el reloj |
| Motion blur | La cámara; el ciclista queda nítido |
| Etalonaje · ACES · resplandor | Color por hora, curva de cine y brillo de ventanas y faroles |
| Dispersión atmosférica · nubes volumétricas · cáusticas | A lo lejos · en la panorámica, con su sombra en el piso · en el río |
| Geometría procedural | La ciudad, los árboles, las bicis y la gente ya se arman por código; la bóveda del cielo y las partículas se suman |

- **Falla vieja arreglada:** la ciudad nunca había proyectado sombra. La cámara del sol se quedaba en 10 m y la curvatura del mundo hundía los edificios en el mapa de sombras.
- **Rendimiento:** el suelo se dibuja después de los edificios que lo tapan, y el resplandor se suma a un cuarto de tamaño. El nivel bajo cuesta lo mismo que en la 5.0.1. El medio cuesta alrededor de 1,6 veces (medido en computador, sin tarjeta gráfica), porque ahora sí hay sombras. Si el cuadro típico pasa de 36 ms, el juego suelta solo los pasos de la luz.

**La auditoría:**
- **Partidas:** una dañada se aparta y se avisa, en vez de borrarse; la importada se revisa campo por campo.
- **Primer viaje** en dos minutos con Santi, y «Prestar», «Devolver» y «Mi bici» en el modo libre, sin volver al menú (`99zz8f-prestar.js`).
- **Reglas oficiales:** los festivos no hay servicio; el plazo es de 60 minutos y de 30 en la eléctrica.
- **El reto del día** es igual para todos. El simulador de la red ofrece aplazar cuando no alcanza la plata.
- **El botón atrás** pausa en vez de cerrar la app. Se retiró el aviso de donaciones. Rótulos y ayudas según sea dedo o teclado.
- **Web:** cada publicación comprueba los íconos y que la página abra y se juegue sin internet.
- **Idiomas:** más de 50 textos nuevos en los diez.
- **Repositorio:** se fueron 5.900 archivos repetidos del motor 3D (`src/3d/rc`), que nadie usaba.
- **Pruebas nuevas:** `tests/auditoria.mjs` y `tests/sin-internet.mjs`, en cada PR.
- **La prueba de física** mide el tiempo para llegar con el reloj del juego: en el servidor sin tarjeta gráfica se quedaba a mitad de camino sin haberse atascado, y frenó la primera publicación.
- **No depende del código:** autorización de la marca, lista oficial de estaciones, revisión de traducciones por nativos y prueba en teléfonos.

### 26-dic-2026 · v5.0.1 (versionCode 50001) · fallas de los controles y de los puentes
- **[Completado] El joystick se quedaba muerto:** si otro dedo tocaba el mapa con el pulgar puesto (por ejemplo, un poco por fuera de Pedalear), el juego lo tomaba como el gesto de zoom y no devolvía el joystick hasta levantar el pulgar. Ahora, si ese dedo solo tocó, el joystick vuelve (`88-camara.js`, `devolver`).
- **[Completado] Los botones de la bici desaparecían con un tirón** de más de 0,4 s y soltaban lo oprimido. Ahora se cuentan cuadros, no tiempo (`src/3d/bici3d.js`, `quietos`).
- **[Completado] La bici quedaba presa en la calle, sin nada a la vista (mapa 3D):** el juego seguía usando los puentes del mapa dibujado, que están en otro sitio y con otro ancho. Al pasar despacio por la punta de uno, una baranda invisible la jalaba de vuelta. Por lo mismo, a algunos puentes del valle no se podía subir. Ahora en el 3D cuentan solo los puentes que se ven: se sube por la rampa, sujetan sus barandas y por debajo se pasa (`src/3d/fisica3d.js`, `tableroEn` y `baranda`).
- **Cómo aparecieron las dos primeras:** la prueba del derrape fallaba a veces en GitHub. Un registro de los dedos mostró que los toques a Pedalear caían en el mapa. La de los puentes salió de la prueba de manejo, que se atascaba a veces en el mismo punto. Las tres tienen ya su comprobación, que falla con el código anterior.
- **Pruebas:** el planificador de rutas miraba todo a la altura del arranque y trazaba caminos a través de edificios más bajos; ya mira cada punto a la altura de su calle. El salto se mide en cada paso de la física. En las carreras, si el que esquiva se choca en una máquina lenta, se vuelve a empezar (máximo tres veces): perder es del juego. Los documentos dicen ya 12 oficios, 22 turnos y Android 6.

### 26-dic-2026 · v5.0.0 (versionCode 50000) · un solo juego
| Pedido | Estado |
|---|---|
| Evitar dos versiones: la definitiva, que une la original y la 3D | **Completado** |
| Que el tipo de mapa sea opcional | **Completado**: 3D, dibujado o pixel |
| Todo nativo, único y completo | **Completado** en web, Android y computador; falta probarlo en teléfonos |

- **El mapa a escoger** (`src/js/99zz9a-mapa.js`): en la portada, en la pausa y en Más. Se cambia en plena partida y sigue el mismo turno, puntaje y sitio; si la calle del otro mapa no coincide, sales a la más cercana. Sin escoger, el juego usa el 3D si el equipo puede con él. Hay un ajuste de detalle del 3D.
- **El 3D es parte del juego:** `src/3d` pregunta si le toca el cuadro y, si no, deja pasar al original. No se descarga hasta escogerlo; si no llega, se sigue en el dibujado y se puede volver a intentar.
- **Una página:** `/3d/` lleva al juego con el 3D escogido y retira su service worker viejo. El nuevo guarda el 3D aparte: una versión que no cambie el valle no obliga a bajarlo otra vez.
- **Una app:** `com.juanfeliperico.juegaencicla`, con los tres mapas. Se retiraron `android-3d.yml` y `tools/app-3d.mjs`. Quien tenga la app EnCicla 3D pasa su partida con Exportar e Importar.
- **Computador:** el ZIP trae el 3D y se abre con doble clic, sin servidor.
- **Limpieza en Más:** se fueron las seis cámaras y la vista panorámica, que ya no hacían nada desde la cámara única.
- **[Completado 26‑dic] Publicada:** web, APK y paquete de computador (publicación `v5.0.0`).
- **Publicación:** la 4.2.1 falló a la primera porque la prueba de física no alcanzó en un servidor lento, y salió al relanzarla. Las pruebas del 3D corren ahora en cuatro máquinas a la vez, y la app reintenta si Maven rechaza la descarga.

### 26-dic-2026 · v4.2.1 (versionCode 40201) · lista para Google Play
- **Pedido:** revisar las ramas viejas, terminar lo que tuvieran pendiente y dejar todo listo · **Completado** en lo que depende del código.
- **Android 16:** compila y apunta a la API 36, que Google Play exige desde el 31‑ago‑2026. Con los secretos de firma, los dos flujos publican también el paquete AAB, firmado y comprobado.
- **Tienda:** ficha nueva en `docs/PLAY_STORE.md`, con la de EnCicla 3D. `tools/store.js` toma seis capturas sin avisos y un gráfico que ya no nombra al Área Metropolitana.
- **Página:** la descarga apunta a la última publicación (ofrecía la 3.11.1), están los 12 oficios y sale el aviso de donaciones. La política de privacidad explica el permiso de Bluetooth.
- **Ramas:** lo de `ccr-6f184fb6-vtpkye` y `claude/great-meitner-ari2r3` ya estaba en `main`. Los tres pedidos anotados en `claude/dazzling-heisenberg-k1rjyd` (historias con amigos, editor de carreras con salida libre, comida y estado físico) se hicieron en la 4.0.0.
- **Pruebas:** las dos apps compiladas y firmadas; `tests/run.js` y la batería del 3D.

### 26-dic-2026 · sin versión nueva · los documentos privados, fuera del repositorio
- **Pedido:** quitar del repositorio público los documentos de trabajo privados del autor · **Completado**. Las reglas y lo que falta quedaron en `docs/BIBLIA-ENCICLA.md` (§ 6 y § 9), que es ahora el punto de entrada.
- El juego no cambia.

### 25-dic-2026 · v4.2.0 (versionCode 40200) · cara propia
| Pedido | Estado |
|---|---|
| Diseños que no parezcan hechos por una IA | **Completado** |
| Tipografías nuevas | **Completado** |
| Dibujos más originales, detallando sin rehacer todo | **Completado** |
| Terminar lo que faltaba | **Completado** en lo que depende del código; lo del titular está en la biblia § 9 |
| Optimizar | **Completado** en el arranque; falta medir en teléfonos |

- **Letras nuevas:** los títulos con aire de aviso pintado (Sansita y Sansita Swashed), el texto en Asap y la libreta de Amparo escrita a mano (Shantell Sans). Se generan con `tools/letras.py`.
- **299 íconos propios** en lugar de los emojis de cada teléfono: iguales en Android, iPhone y computador, también en el mapa. Se dibujan con `tools/iconos.py`.
- **Portada nueva:** atardecer en anillos, el Coltejer, el Metro, el cable, los guayacanes, tu ciclista con su ropa y una cenefa de chiva.
- **Botones y paneles como placas de calle,** la fiesta como guirnalda de bombillos, la campaña en hoja rayada. En pantalla acostada o ancha la portada va en dos columnas.
- **El mapa 2D también tiene barrios:** ladrillo, plancha y zinc en la ladera; teja y muro claro en lo residencial; color en el Centro; lámina en lo industrial; tapia en la montaña.
- **El juego entero en inglés:** la ciudad, los oficios, los minijuegos, los avisos, las metas y el simulador (unos 2.900 textos). Los demás idiomas muestran en inglés lo que no tienen propio.
- **Arreglado:** en el 3D, con Frenar sostenido la bici seguía rodando al 2 % y no paraba nunca.
- **Arreglado:** el aviso de la cámara salía cortado en el modo libre.
- **Arranque más rápido:** el mapa se arma con menos trabajo y sale idéntico, casilla por casilla.
- **Edificios del 3D más livianos:** cada vértice pasa de 53 a 41 bytes al guardar la normal y el color en enteros cortos (`enCorto`, `mundo.js`); se ve igual.
- **Repositorios que propuso el autor** (JoltPhysics, Terrain3D, Effekseer, godot_voxel, recastnavigation, material-maker, ozz-animation, meshoptimizer, FastNoise2 y The-Forge): son para C++ o Godot y el juego es web, sin librerías. De meshoptimizer se tomó la idea de compactar los vértices, con código propio.
- **Arreglado:** en el 3D no se leía el título del turno, y la distancia a la meta salía dos veces y a veces tapada.
- **Las pruebas del derrape y el caballito** ya no dependen de qué tan rápida sea la máquina.

### 25-dic-2026 · v4.1.0 (versionCode 40100) · la ciudad fiel
| Pedido | Estado |
|---|---|
| Modernizar los diseños de la ciudad y hacerlos más fieles a la realidad | **Completado** en EnCicla 3D |

- **Cada barrio, con su carácter.** Los datos marcan los 691 barrios con la misma zona y casi todos salían grises, como el Centro. Ahora el Centro es solo el Centro; Laureles, Belén y Envigado son de ladrillo con antejardín; El Poblado, de torres; los parques de los municipios, de casonas y teja; San Javier y Moravia, de colores; las veredas, de casa quinta; y lo demás, el barrio de ladrillo.
- **Trece superficies nuevas** en lugar de una sola ventana repetida: el ladrillo con sus hiladas, la ladera con sus columnas de concreto a la vista, los balcones de la torre, el muro cortina de las oficinas, los postigos republicanos, los parasoles, los aires del comercio del Centro, y arriba la teja, la plancha y el zinc. El vidrio refleja el cielo y las ventanas se prenden por separado de noche.
- **Pisos y ventanas completos:** ninguna ventana queda cortada en la esquina ni en el techo.
- **Sin costo:** ninguna llamada de dibujo de más; el cuadro mide lo mismo que en la 4.0.0. En teléfonos sencillos la textura va a la mitad.
- **Arreglado:** en el 3D las ventanas nunca se prendían de noche; ahora siguen la hora del juego.
- **Arreglado:** al saltar lejos sin que la cámara llegara con el jugador, «Preparando el valle…» no terminaba nunca.
- **Documentos al día:** ficha técnica nueva (`docs/FICHA-TECNICA-ENCICLA.md`), la biblia, el README y el plan por fases.
- **Arreglado:** las dos APK se lanzaban a la vez y una fallaba al crear la publicación.

### 25-dic-2026 · v4.0.0 (versionCode 40000) · el juego completo
| Pedido | Estado |
|---|---|
| Simulador de red que ayude a saber dónde quiere la gente una estación | **Completado** (`99zz4`, `docs/SIMULADOR-DE-RED.md`) |
| Comer, beber y ejercitarse, con efecto en el físico | **Completado** (`99zz5`) |
| 100 niveles, temporadas, premios y empezar de cero | **Completado** (`99zz6`) |
| Editor para crear carreras y compartirlas | **Completado** (`99zz7`) |
| Historias para jugar con amigos | **Completado** (`99zz7`, `amigos.json`) |
| Campaña interactiva con decisiones y origen del personaje | **Completado** (`99zz8`, `campana.json`) |
| Cinemáticas en partes de la historia | **Completado** (`99zz8c`: 9 escenas, 22 tomas) |
| Estética de novela gráfica | **Completado** en lo nuevo; las pantallas antiguas conservan la suya |
| Una guía que acompañe y muestre las estaciones | **Completado** (`99zz8d-guia.js`, con cuerpo en 3D) |
| Unir lo de la otra IA (3.19.0 y 3.20.0) | **Completado**; las ventas cuentan para el agua y el físico |
| Idiomas | **En proceso**: interfaz en diez, campaña en español, inglés y portugués |
| Paquete para Windows, Mac y Linux | **Completado** (`tools/paquete-pc.mjs`, en cada release) |
| Quitar nombres de juegos ajenos de los textos | **Completado** |
| Lanzamiento, comunidad e historia para leer | **Completado** (`docs/`) |

- **Cambia:** quien empieza una partida nueva arranca con lo básico. A quien ya tenía partida se le respeta lo abierto, y «Todo liberado» sigue en Más.
- **Sin compras ni anuncios:** EnCicla es pública y gratuita.

### 22-dic-2026 · v3.20.0 (versionCode 32000) · la bici de mundo abierto, las ventas y las canchas
- **La bici de mundo abierto en 3D · Completado.** `src/3d/bici3d.js` sobre `src/3d/motor/comun/bici/pedaleo.js`: pedalear a toques, salto de conejo, caballito, derrape y caídas suaves que se pueden apagar. Su prueba: `tests/bici3d.mjs`.
- **Las ventas · Completado.** 42, inventadas, en los parques y lugares: jugos, guarapo y arepas con su carta. Se suman a la bebida de las estaciones; con una venta al lado manda la venta.
- **Las canchas · Completado.** Las del mapa se juegan: cinco cobros por lado y muerte súbita, con efecto y atajadas; tres niveles en el menú y la Copa de los Barrios.
- **La firma de las APK · Completado** (falta la llave del titular): `tools/firma-apk.mjs` y `app/firma.json`.
- **Dos mundos 3D, uno solo · Completado.** Dos sesiones hicieron nativo el 3D a la vez; queda el de `src/3d/motor`.
- **Guardado:** dos claves nuevas y opcionales, `tiendas` y `canchas`. Prueba nueva: `node tests/tiendas-canchas.mjs`, también en la publicación.

### 22-dic-2026 · v3.18.0 (versionCode 31800) · el 3D, nativo
- **Pedido:** que EnCicla 3D no dependa de Run City · **Completado**.
  - El motor 3D vive en `src/3d/motor`: 38 módulos y los datos del valle. `ORIGEN.json` anota de qué commit de Run City nació (`74877529`, la 0.62.0), y `AVISO-LEGAL.md` guarda las atribuciones de los datos.
  - `tools/build-3d.mjs` y los flujos `publicar.yml` y `android-3d.yml` ya no clonan Run City.
  - Las mejoras de Run City se traen a propósito con `node tools/motor-3d-traer.mjs <carpeta>`.
- **Prueba de física más fiel:** la de las calles angostas medía cada punto desde la altura del jugador, y una calle en pendiente salía tapada según dónde estuviera parado. Ahora mide cada punto a la altura de su calle (0 tapados de 1.966) · **Completado**.
- Comprobado: el 3D compila; la prueba completa de EnCicla 3D, en verde.

### 22-dic-2026 · v3.17.2 (versionCode 31702) · Fase 1: estabilizar
- **Run City al día** en EnCicla 3D: del commit `5ee823da` (0.44.0) al `74877529`. Las carreras 3D pasan en verde · **Completado**.
- **Código sin fechas de sesión** ni referencias a pedidos internos en los comentarios (7 archivos). Se conservan los comentarios que explican el porqué · **Completado**.
- **Skills de la sección:**
  - `encicla-desarrollo` y `encicla-forma-de-trabajo`, con el instalador `tools/skills-compartir.mjs`, para Claude Code, Codex, Gemini CLI, Antigravity y Cursor · **Completado aquí**;
  - en MetroZero y Run City · **En proceso** (falta subirlas).
- **Lo que sigue** (fase 2, el paquete para el Área): documentación de TI, historia y propuesta ampliada, cotización y simulación, y derechos de autor · **No completado**.

### 20-dic-2026 · sin versión nueva · el relevo al día
- **Pedido:** estabilizar el proyecto y dejar por escrito cómo quiere trabajar el autor · **Completado** (lo unió otra IA de la sección en `c9c9d18`; aquí se corrigen lo desactualizado del relevo: el estado de `main`, dónde quedaron los borradores del 17‑dic y la firma con sus dos secretos).
- **Nuevo en el § 5:** compartir las skills y plugins con los demás repositorios · **No completado**.

### 19-dic-2026 · sin versión nueva · la sección de EnCicla, centrada

**Qué cambió** (pedido del autor: «centrar el proyecto como estoy haciendo con todos»):
- El punto de entrada de la sección, con las reglas, el estado y lo que falta en orden (desde el 26‑dic, en `docs/BIBLIA-ENCICLA.md`).
- `docs/BIBLIA-ENCICLA.md`: las dos ediciones en un documento. `tools/biblia.mjs` la arma con los documentos vigentes, el inventario de archivos y el código en `dist/biblia/` (MD y HTML; no se sube).
- `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `TAREAS-IA.md` y `README.md` apuntan primero al relevo y a la biblia.
- **No cambia el juego:** ni el código, ni el guardado, ni el commit fijo de Run City.

**Qué se probó:** `node tools/biblia.mjs`, `node tools/comentarios-tragados.mjs`, `node tools/build.js` y `node tests/run.js`.

### 17-dic-2026 · evaluación para TI tras la presentación del 16 de diciembre

- Documentos de revisión técnica y propuesta pública en `docs/archivo/PRESENTACION-TI-2026-12-17.md` y `docs/archivo/PROPUESTA-ENCICLA-2026-12-17.md`.
- La portada del repositorio distingue la edición original de la edición 3D. El texto del menú multijugador describe la dependencia de STUN para conexiones entre redes y la posible necesidad de TURN.
- Comentarios de compilación y flujo Android expresados por su función, sin modificar atribuciones en el historial ni los alias de compatibilidad. La procedencia del trabajo asistido queda descrita en el expediente para TI.
- Verificación local: `node tools/build.js` y `node tests/run.js --n=100`, con todas las pruebas en verde, incluidas tres instancias WebRTC simuladas en Chromium. La distribución Android y los datos operativos requieren validación de TI en dispositivos y con fuentes oficiales.
### 17-dic-2026 · Dossier para revisión institucional y TI

- Se preparó el paquete `docs/archivo/DOSSIER-PARA-ENCICLA.md`, `PROPUESTA-INSTITUCIONAL-ENCICLA.md`, `docs/archivo/ENTREGA-TECNICA-PARA-TI.md` y `docs/archivo/ROADMAP-Y-ESCENARIOS-ENCICLA.md`: historia y propósitos, propuestas futuras, estado técnico observado, enlaces de entrega y escenarios económicos indicativos.
- Se añadieron enlaces de 2D, 3D y APK al README. En `GUIA.md` se aclaró que las donaciones no son una función actual ni un objetivo aprobado.
- No se modificó lógica del juego. El build 2D, la prueba de ciclorrutas y `node tests/run.js --n=100` pasaron. El benchmark CPU×4 no alcanzó el umbral en Carrera 43A (p95 51,4 ms; máximo 201,7 ms); Avenida de Las Palmas sí lo alcanzó. Ver el informe técnico.
- Las cifras se presentan como rangos de planeación, no como cotización. La 3D permanece como sitio modular; los APK enlazados son debug.

### 16-dic-2026 · v3.17.1 (versionCode 31701) · El juego limpio de notas y firmas de IA

**Qué cambió** (pedido del autor):
- **Textos que ve el jugador:**
  - «rivales IA» pasa a «rivales»;
  - la medición del celular ya no dice «para mandarle a las IA»;
  - la pista vieja «sigue la línea punteada» pasa a «sigue las flechas verdes», en el juego, el tutor y la página.
- **Comentarios del código:** se quitaron las firmas y referencias a IA en 44 archivos («ronda 3.3, Claude», «Gemini · Antigravity», «OpenAI GPT‑6», rutas a buzones de IA…). Se conserva lo que explica el código.
- **Nombres neutros:**
  - `JE.cicloGeo` y `JE.chunks` quedan como los nombres de uso; los viejos (`…GPT6`) quedan solo como alias para las pruebas;
  - `99r-ciclo-geometria-gpt6.js` pasa a `99r-ciclo-geometria.js`.
- Nada cambia en la lógica del juego.

### 16-dic-2026 · v3.17.0 (versionCode 31700) · La guía del camino de Juega EnCicla, en EnCicla 3D (para la presentación)

**Qué cambió:**
- **En EnCicla 3D, chevrones verdes flotando sobre la ruta del GPS:**
  - están a unos 2 m del suelo, cada 20 m, hasta unos 280 m hacia adelante;
  - una ola de luz corre hacia adelante;
  - es la guía del 2D, pero en el aire: nada se pinta en el suelo (`src/3d/actores.js`, `_guia` y `chevron`).
- **La guía siempre a la vista, en los dos juegos:**
  - si hay un giro a menos de 200 m, sale el aviso de giro de siempre;
  - si no, una tarjeta con la flecha de «sigue derecho», el nombre de la meta y cuánto falta («↑ Alumbrados del río · 4,5 km»).

  Está en `src/js/30-ride.js`: `chipGiro`, ahora con `'recto'`.
- **El aviso ya no tapa el joystick:** se corre a su lado.

**Qué se probó:**
- en Chromium a 412 × 860: la tarjeta se dibuja en cada cuadro del valle 3D y los chevrones se colocan (14 en la ruta);
- `node tests/run.js`.

**Para el relevo:** los APK salen de GitHub Actions con la etiqueta `v3.17.0` (`android.yml` y `android-3d.yml`), y la web de `publicar.yml` al hacer push a `main`.

### 15-dic-2026 · sin versión nueva · el Claude central: la seguridad y la nota de la reorganización
- **El pedido del autor (15‑dic):** cada proyecto queda con su sección. La de EnCicla sigue aquí y termina su versión 3D; Run City pasa a la suya y el Claude central vuelve al motor y a Turno Cero.
- **Qué se agregó:**
  - `SECURITY.md`: la revisión de seguridad, lo que solo puede hacer el titular en GitHub y las reglas;
  - `docs/archivo/NOTA-DEL-CLAUDE-CENTRAL-15DIC.md`: lo que cambió y lo nuevo de Run City 0.47.0 que les toca (casi nada: no copian los módulos que cambiaron).
- **No cambia el juego:** ni el código, ni el guardado, ni el commit fijo de Run City (`5ee823da`).
- **Firma:** — el Claude central

### 14-dic-2026 · v3.16.0 (versionCode 31600) · EnCicla 3D con su firma y las ciclorrutas de Run City 0.44.0 (el Claude B)
El autor, 14‑dic: «Mucho cuidado con la ciclovías que se cortan en su dibujado… hay que mejorar la identidad visual de EnCiCla, El Metro, y Run City por una estética más única y original». Va en la misma 3.16.0, que aún no se publica. El juego original no cambia.
- **Run City pasa de `c0631ba8` a `5ee823da`** (`src/3d/run-city.json`), su 0.44.0 «Con su firma». Trae:
  - **las ciclorrutas encima de la calle:**
    - antes, donde la cinta de una calle iba más de 3 m sobre la ciclorruta, la tapaba. En el Paseo Bolívar quedaban 25 m bajo la Carrera 51;
    - ahora la ciclorruta sigue a la calle paralela por su borde, en su propia rampa;
    - bajo los pasos elevados junto a un puente pasa por debajo, con los 2,5 m que hacen falta para pasar en bici: la Calle 4 Sur en Las Vegas y la Calle 77 Sur en Sabaneta;
  - **la firma de cada juego en el acabado.**
- **La firma de EnCicla** (`src/3d/mundo3d.js`: `new Acabado(r, { …, firma: 'encicla' })`). Va en el mismo pase del acabado que ya había, sin un pase más:
  - la tinta en el azul de noche de la interfaz de EnCicla, más gruesa, como el trazo de su mapa 2D;
  - las sombras azules y las luces de ámbar;
  - la luz en cinco bandas, como su mapa vectorial;
  - la bruma por capas desde el foco, con el cielo de la mañana, que de noche se apaga sola.
  - **El mundo no cambia:** el suelo, las calles y los edificios tienen sus colores. No lleva nada de Run City: la firma sale de la paleta de EnCicla.
- **Qué se probó:**
  - `node --check`, `node tools/build.js` y `RUN_CITY=<Run City en 5ee823da> node tools/build-3d.mjs` (37 módulos de Run City);
  - `node tests/encicla3d.mjs --capturas` y `node tests/run.js`.

### 14-dic-2026 · v3.16.0 (versionCode 31600) · EnCicla 3D: el 2D ya no se asoma antes del 3D (el Claude B)
El autor, 14‑dic: «al entrar en EnCiCla, cuando se inicia el mundo, inicialmente aparece el 2D, y luego carga el 3D, eso deja en evidencia que todo fue colocado encima». Va en la misma 3.16.0, que aún no se publica.
- **La causa, medida en Chromium a 412 × 860:**
  - la capa 3D es un módulo con 43 archivos que el navegador pedía solo al terminar de leer la página (10 MB);
  - el juego ya se podía jugar antes: ▶ Jugar estaba listo a los 2,46 s, y la capa se instalaba a los 2,57 s (con la CPU 4× más lenta, 9,65 s y 10,0 s). En un celular, por la red, la diferencia es de segundos;
  - ▶ Jugar abría la ciudad 2D del original, y el 3D la tapaba después.
- **El arreglo, en tres partes:**
  - **la puerta** (`tools/build-3d.mjs`):
    - los 43 módulos se piden desde el `<head>` (`modulepreload`), en paralelo con la página;
    - mientras la capa no se instala, una capa transparente no deja tocar nada, y abajo un aviso dice «Preparando el valle 3D…»;
    - es solo CSS: no hay scripts nuevos. La capa marca `<html data-e3d>` al instalarse, o al no poder (sin WebGL, o si el módulo no llega). Si nunca la marca, la puerta se abre sola a los 30 s;
  - **la espera hasta que el valle esté vestido** (`src/3d/mundo3d.js`, `vestido`): al entrar a la ciudad, a la Carrera 3D o a Run EnCicla, la espera dura hasta que el sector donde estás y los que tienen el centro a menos de 240 m estén armados con sus fachadas y su decorado, con un tope de 7 s. Antes el valle se veía pelado y los edificios aparecían encima. Mientras tanto:
    - el valle se viste con todo el tiempo del cuadro;
    - debajo de la espera el 3D ya se dibuja, y así sus sombreadores están listos cuando la espera se va;
  - **la espera se va con un fundido** de un cuarto de segundo; antes se cortaba de golpe.
- **Qué se probó:**
  - `node --check`, `node tools/build.js` y `RUN_CITY=<Run City en c0631ba8> node tools/build-3d.mjs`;
  - `node tests/encicla3d.mjs`: todo en verde (166 s), con la puerta puesta. ▶ Jugar entra cuando la capa ya está.

### 13-dic-2026 · v3.16.0 (versionCode 31600) · EnCicla 3D cenital y ajustable (el Claude B)
Es el N3 del pedido del autor del 13‑dic («en EnCiCla naturalmente la cámara sea cenital, pero que también se pueda mover y ajustar con casualidad como la de Run City»). Ver `Run-City/docs/PEDIDO-DEL-AUTOR-13DIC.md`, § 4.3. El juego original no cambia, y Run City sigue fijo en `c0631ba8`.
- **`src/3d/camara.js`:** la cámara arranca cenital, mirando derecho hacia abajo, y ya no se inclina sola al acercarse.
  - Con dos dedos o con el 🎥, el jugador la inclina cuando quiere, hasta casi la tercera persona: 72° con la inclinación toda.
  - De cenital, «arriba» sigue siendo el arriba de la pantalla (la cámara toma el arriba del giro de EnCicla).
- **`src/3d/encicla3d.js`:** el ⬆ la devuelve al norte y a cenital. Se ve también cuando la cámara está inclinada sin girar; el original lo muestra solo cuando está girada.
- **El tráfico vivo de Run City (B6) no se suma aquí:** el tráfico de EnCicla 3D es el del juego original, que es su jugabilidad, y el de Run City lo atravesaría. Queda como la pregunta M‑27 de Run City.
- **Qué se probó:**
  - `node --check`, `node tools/build.js` y `RUN_CITY=<Run City en c0631ba8> node tools/build-3d.mjs`;
  - una prueba corta en Chromium (412 × 860): arranca a 0°; el 🎥 la lleva a 10° y luego a 45°, y aparece el ⬆; el ⬆ la vuelve a 0°. La cámara queda siempre finita y no hay errores.

### 13-dic-2026 · v3.15.0 (versionCode 31500) · EnCicla 3D con la gente con sentido de Run City (el Claude B)
El B5 del pedido del autor del 12‑dic, llevado a EnCicla 3D sin tocar su interfaz, su GPS ni su guardado. Se fija Run City en `c0631ba8`.
- **La gente de los andenes con cuerpo con huesos** (`src/3d/actores.js`, `Multitud` de Run City): la de la simulación de EnCicla, que hace lo mismo que antes, ahora camina con un paso que sigue a lo que avanza, o se queda quieta. Lleva su camisa y su piel de EnCicla, y el pantalón, el pelo, la falda o el bolso salen de su semilla. Toda va en una malla instanciada.
- **La gente quieta de Run City** (`src/3d/encicla3d.js`, `Personas` con `andan: false`): se sienta en las bancas de los parques y las plazas, espera en los paraderos de las avenidas, compra en las ventas de la calle viva, conversa en las esquinas y ve el partido en las canchas. No cruza la calle, así que no choca con los semáforos de EnCicla. Solo se ve.
- **Qué se probó:**
  - `node --check`;
  - `node tools/build.js`;
  - `RUN_CITY=<Run City en c0631ba8> node tools/build-3d.mjs` (36 módulos de Run City);
  - las importaciones de lo nuevo existen en la copia.
  - La prueba en el navegador va a la auditoría final (pedido del autor del 13‑dic).

### 13-dic-2026 · v3.14.0 (versionCode 31400) · EnCicla 3D con la calle viva de Run Scooter y los semáforos de dos fases (el Claude B)
- **El pedido:** el autor, 12‑dic: «todas las actualizaciones pasan también para EnCicla y El Metro», sin cambiar la forma de su GPS ni sus interfaces, y sin Orbe. Es el B4 del pedido (los quioscos, los vendedores, los deportistas y los perros de Run Scooter).
- **EnCicla 3D toma de Run City** el commit `0ff56eb1` de su `main` (`src/3d/run-city.json`). Trae dos cosas:
  - **la calle viva** (`juego/src/calle-viva.js` y `comun/modelos/gente-calle.js`, el #172 de Run City):
    - los quioscos de las estaciones del metro, las ventas de los parques y las plazas y la carreta de raspao que camina, cada uno con su vendedor y a veces un cliente. Abren y cierran por la hora del juego;
    - la gente que trota, patina y monta en bici por las ciclorrutas, más en la mañana y en la tarde;
    - los perros que acompañan a algunos y los que duermen echados al lado de los puestos;
  - **los semáforos de dos fases** de Claude A (el #173 de Run City): la avenida y la calle que la cruza se turnan el verde. La Carrera 3D sigue con la fase larga de la ciclorruta, como antes.
- **Solo se ve:** aquí la calle viva no habla ni avisa (`hablar: false`), así que la interfaz de EnCicla no cambia. Tampoco su GPS ni su guardado (`juegaencicla.v1`).
- **La versión sube a 3.14.0** (`src/js/00-core.js` y `app/android/app/build.gradle`, versionCode 31400), para que el APK nuevo de EnCicla 3D sea uno solo por versión. El juego original no cambia: solo su número.
- **Qué se probó** (el autor, 13‑dic: sin auditorías hasta el final; se comprueba la sintaxis y que los archivos se conecten, y se une):
  - `node --check src/3d/encicla3d.js`;
  - el armado: `node tools/build.js` y `node tools/build-3d.mjs`, con Run City en `0ff56eb1`. Copia 33 módulos de Run City (con los dos de la calle viva) y los 7 de la capa 3D, y comprueba que se conecten: 5 834 archivos.
- **Los links:** al unir a `main`, la web sale en https://juanfeliperico369-stack.github.io/BicicletasUno/3d/ (con `publicar.yml`), y los dos APK (`EnCicla3D-v3.14.0-debug.apk` y `JuegaEnCicla-v3.14.0-debug.apk`) van a la release `v3.14.0`.
- **Qué falta:** el B5 (la gente con rutina y destino, con esqueleto), el B6 (el tráfico) y la auditoría del final, con `node tests/encicla3d.mjs` y `node tests/run.js`.
- **Firma:** — Claude B

### 13-dic-2026 · v3.13.0 (versionCode 31300) · EnCicla 3D con el valle de Run City 0.39.0 «El valle entero» (el Claude A)
- **El pedido:** el autor, 12‑dic: «todas las actualizaciones pasan también para EnCicla y El Metro», sin cambiar la forma de su GPS ni sus interfaces, y sin Orbe.
- **EnCicla 3D toma el valle de Run City 0.39.0** (`src/3d/run-city.json`, fijada al commit `1a120354`, con el que la 0.39.0 entró a `main` de Run City):
  - **las veredas, rurales:** 73 barrios del índice del valle que en realidad son veredas (La Veta, El Noral, Piedras Blancas, Las Palmas…) pasan a rurales por lo que se mide en sus sectores. Su suelo es monte, con más árboles y sin la utilería de las calles de la ciudad, y ya no salen como manchas beige sobre los cerros. Sus casas, sus vías y su relieve no cambian;
  - **el monte sin cuadrícula:** los cerros tenían una rejilla gris cada 250 m, porque el borde de cada sector medía la pendiente con un vértice de otra fila. El pasto empinado ahora es monte verde oscuro y no roca gris.
- **Lo lejano de Run City (la ciudad desde los cerros) no entra aquí:** la cámara de EnCicla 3D es casi cenital y no lo necesita. No se copia nada nuevo de Run City.
- **La versión sube a 3.13.0** (`src/js/00-core.js` y `app/android/app/build.gradle`, versionCode 31300) para que el APK nuevo de EnCicla 3D sea uno solo por versión. **El juego original no cambia:** solo su número. Su GPS, sus interfaces y su guardado (`juegaencicla.v1`) siguen iguales.
- **Qué se probó:**
  - **El armado** (`node tools/build.js` y `node tools/build-3d.mjs`, con Run City en `1a120354`): comprueba que la copia de Run City sea ese commit y esté limpia, y que sus 31 módulos y los 7 de la capa 3D se conecten. 5 832 archivos.
  - **El autor, 13‑dic: sin auditorías entre los dos Claude hasta el final.** Se comprueba la sintaxis y que los archivos se conecten, y se une. Lo que alcancé a correr antes, con la 0.39:
    - `node tests/encicla3d.mjs --solo-fisica`: las calles angostas y la ladera llegan, y la reja no se atraviesa (0,56 m, pegada 5 veces). Una vez, con la máquina ocupada, la reja quedó pegada 2 veces y la prueba pide 3: depende de la carga, y con la 0.38 en la misma máquina pasó igual (0,56 m, 4 veces);
    - `node tests/run.js`, con la máquina ocupada: solo «mapa fluido en CPU lenta» en rojo (mediana de 50 ms; pide menos de 40). Mide el mapa 2D del original, que no cambia. Va a la auditoría del final.
- **Los links:** al unir a `main`, la web sale en https://juanfeliperico369-stack.github.io/BicicletasUno/3d/ (con `publicar.yml`), y los dos APK (`EnCicla3D-v3.13.0-debug.apk` y `JuegaEnCicla-v3.13.0-debug.apk`) van a la release `v3.13.0`.
- **Qué falta:** lo que siga de los bloques A y B. Cada vez que Run City saque una versión del valle, EnCicla 3D se fija a su commit de `main`.
- **Firma:** — Claude A

### 13-dic-2026 · v3.12.0 (versionCode 31200) · EnCicla 3D con las calles a ras de Run City 0.38.0, y la Carrera 3D sin fin (el Claude A)
- **El pedido:** el autor, 12‑dic: «todas las actualizaciones pasan también para EnCicla y El Metro», sin cambiar la forma de su GPS ni sus interfaces, y sin Orbe. También: «espero los links, y apks, todo publicado y verificado».
- **EnCicla 3D toma el valle de Run City 0.38.0 «Calles a ras»** (`src/3d/run-city.json`, fijada al commit `c8250c9d`, con el que la 0.38.0 entró a `main` de Run City):
  - **las calles a ras:** el relieve se corta bajo cada vía, ciclorruta y cruce, en la tubería del valle. La calzada va plana de lado a lado y el cruce, a una sola altura; ya no hay lomos de relieve sobre las ciclorrutas;
  - **los apoyos de los cables**, rehechos sobre el suelo nuevo;
  - **el sin fin común de Run Scooter** (`comun/sin-fin`), ya en `main`.
- **La Carrera 3D es el sin fin de Run Scooter** (el B2 de Claude B, su #25, va adentro; su entrada está abajo).
- **La versión sube a 3.12.0** (`src/js/00-core.js` y `app/android/app/build.gradle`, versionCode 31200) para que el APK nuevo de EnCicla 3D sea uno solo por versión. **El juego original no cambia:** solo su número de versión. Su GPS, sus interfaces y su guardado (`juegaencicla.v1`) siguen iguales.
- **Qué se probó:**
  - **`node tests/encicla3d.mjs --capturas`**, con Run City en `c8250c9d`: todo en verde, 39 comprobaciones en 115 s:
    - el modo libre en el valle 3D, sin nada del 2D pintado encima del jugador;
    - la física del valle: las calles angostas sin quedar atrapado, la reja de un colegio que no se atraviesa y la ladera;
    - Run EnCicla 3D como el sin fin de Run Scooter, por la «Ciclorruta La 65», con sus 4 carriles;
    - la Carrera de la ciclorruta;
    - sin errores, sin «Orbe» ni «Run City» a la vista, y con el guardado de siempre.
  - **`node tests/run.js`:** todas las pruebas del juego original en verde (181, en 161 s).
  - **Las capturas a 412 × 860:** Run EnCicla 3D por la ciclovía verde de 4 carriles, en 3.ª persona, y la ladera de noche, con su muro y su baranda al borde de la vía.
- **Los links:** al unir a `main`, la web sale en https://juanfeliperico369-stack.github.io/BicicletasUno/3d/ (con `publicar.yml`), y los dos APK (`EnCicla3D-v3.12.0-debug.apk` y `JuegaEnCicla-v3.12.0-debug.apk`) van a la release v3.12.0, con `android-3d.yml` y `android.yml` lanzados a mano.
- **Qué falta:** el B3 al B8 del bloque B y lo que siga del bloque A; cada vez que Run City saque una versión del valle, EnCicla 3D se fija a su commit de `main`.
- **Firma:** — Claude A

### 13-dic-2026 · B2: la Carrera 3D es el sin fin de Run Scooter, y el valle de Run City 0.37.0 (el Claude B)
- **El pedido:** el B2 del plan del Claude A (`Run-City/docs/PEDIDO-DEL-AUTOR-12DIC.md`). El autor: «El [modo sin fin] de EnCicla no es como el de Run Scooter, y debe serlo». El runner de Run Scooter se lleva entero a un módulo común de Run City (`comun/sin-fin/`), y con él se reemplaza «Run EnCicla 3D». Se queda lo mejor de cada uno.
- **La Carrera 3D** (`src/3d/sinfin3d.js`, nuevo; lo instala `src/3d/carrera3d.js`). Run EnCicla 3D del Escalafón (`ModoRun3D`), la del modo libre y la de la trama corren ahora la lógica entera de Run Scooter. Esa lógica es `comun/sin-fin/run-scooter.js`, traída tal cual de RunRunZero, y corre sobre la ciclorruta de verdad del valle:
  - la ciclovía de 4 carriles del original, de 6,4 m, del verde de las ciclorrutas y con sus líneas, puesta sobre la ruta mientras dura la carrera (la ciclorruta del valle mide de 2,5 a 3 m: sin ella, los carriles de las orillas caían en el andén);
  - los obstáculos y lo que piden (saltar, agacharse, rampa), el salto a pie (parkour), la velocidad que sube, el impulso y el «jugo» de cada evento (sonido, vibración, aviso, temblor y chispas);
  - la ruta sigue la red de ciclorrutas del valle tramo a tramo, y la calle donde la ciclorruta se acaba;
  - las esquinas son de verdad: el carril 1 dobla a la izquierda, el 4 a la derecha y el medio sigue. El letrero de giros del original dice adónde lleva cada salida;
  - los semáforos son los del valle, con el ciclo de EnCicla (11 s: 5,5 en verde y 1,5 en ámbar);
  - vas en tu vehículo de EnCicla 3D con la postura de Run Scooter (el alabeo al cambiar de carril, el cabeceo en el aire y el aplaste al caer), y con la cámara de persecución de Run Scooter. La primera persona sigue en 🎥;
  - el valle se carga adelante. La carrera se pone en pausa, con la carga a la vista, solo si llega al borde de lo armado; nunca hay un hueco.
- **Lo de EnCicla se queda, porque es mejor o porque es suyo:**
  - **las hojas (🍃) en vez de las monedas,** con el puntaje del original (2 más el combo dividido entre 4, hasta 6 por hoja). Un golpe borra el combo;
  - **las mismas cuentas:** las metas, el guardado (`stats.runnerM`, `runner500` y los logros), el Escalafón, el modo libre y la trama;
  - **el timbre 🔔:** aparta hacia el andén a la gente de la ciclovía y a los animales que cruzan, y da puntos de «¡Vía libre!»;
  - **los mismos controles:** los 5 botones (◀, Salto, Agacha, Timbre y ▶), las flechas, Shift para el impulso y el deslizar. Un toque corto sin deslizar es el impulso;
  - **▼ agacha y frena** 0,2 s. Frente a un semáforo en ámbar o en rojo, a 35 m o menos, frena 0,65 s: nada se siente lento, y el rojo se puede respetar;
  - el barrio sale del mapa del original, y el tablero del original muestra el nombre de la ciclorruta;
  - **cuándo termina:** al caerte, en la meta en la trama, o a 2,5 veces la meta en la sin fin (el Escalafón y el modo libre). No hay tiempo límite.
- **La Carrera de la ciclorruta**, la otra del Escalafón, no cambia.
- **El valle de Run City 0.37.0:** las ciclorrutas enteras y verdes (120 km), los cruces de verdad y el choque que se repite. La fijación (`src/3d/run-city.json`) apunta al último commit de la rama del B2 de Run City (`2e3efc54`), que ya trae el `main` de la 0.37.0 y la ciclovía de 4 carriles. Cuando se una el PR del B2 en Run City, se mueve al commit de `main`.
- **`src/3d/mundo3d.js`:** los semáforos del valle se marcan (`semaforoValle`) para que la carrera los use. Afuera de la carrera, EnCicla 3D sigue con sus cebras y sus semáforos.
- **Qué se probó:**
  - **Las carreras, con teclas reales:** `node tests/encicla3d.mjs --solo-carreras --capturas` (la opción `--solo-carreras` es nueva). Todo en verde, en 30 s:
    - Run EnCicla 3D corre como sin fin por la «Ciclorruta La 65», con 4 carriles;
    - cambia de carril y avanza;
    - esquiva con el bot de Run Scooter (`ENCICLA3D.sinFin.pensar()`), que oprime las flechas y Shift como una persona, y la carrera sigue;
    - al salir se esconde el valle;
    - la Carrera de la ciclorruta pasa igual que antes, incluida la pausa que se suelta si el valle falla;
    - sin errores, y el guardado es solo `juegaencicla.v1`.
  - **La prueba completa:** `node tests/encicla3d.mjs --capturas`, con el modo libre, la física del valle y las dos carreras del Escalafón: todo en verde (139 s, con el valle de la 0.37.0). Después, con la ciclovía de 4 carriles, otra vez `--solo-carreras`: en verde (25 s).
  - **El juego original:** `node tests/run.js`, con todas las pruebas en verde. Su código (`src/js`) no cambió.
  - **En Run City:** `node pruebas/sin-fin.mjs`, con 16 949 comprobaciones. Las 35 partidas del bot de Run Scooter dan lo mismo que el original, cifra por cifra, y la fuente del valle hace 2 928 m con 11 esquinas, 4 vueltas y 9 semáforos.
  - **La captura a 412 × 860:** Run EnCicla 3D por la «Ciclorruta La 65», en 3.ª persona, con la ciclovía de 4 carriles. La primera captura mostró la ciclovía casi negra: el color estaba en lineal y la cara de arriba quedaba de espaldas. Ya está corregido, y la prueba de Run City lo comprueba.
- **Qué falta:**
  - mover la fijación al `main` de Run City cuando se una su PR del B2;
  - el B3 al B8 del bloque B.
- **Firma:** — Claude B

### 12-dic-2026 · B1: EnCicla 3D con la física del valle, y la estación de Run City (el Claude B)
- **El pedido:**
  - el B1 del plan del Claude A (`Run-City/docs/PEDIDO-DEL-AUTOR-12DIC.md`, la pregunta D‑12). El autor: «en muchas calles angostas se queda atrapado el jugador, esto es problema de que el personaje sigue estando en 2D y no 3D»;
  - y, con su captura de la estación del Parque Explora: «coloca y adapta con otro diseño el que ya tenemos en Run City».
- **La física del valle** (`src/3d/fisica3d.js`, nuevo; se instala en `src/3d/encicla3d.js`). Vale solo en la ciudad 3D y con el valle de ese punto armado; si no, todo sigue como el original.
  - **Se choca con lo que se ve:** las fachadas, los zócalos de las piezas y las rejas, a la altura a la que vas (`MundoOrbe.resolver`), con el radio real de cada vehículo. La bici mide 0,5 m de radio; la casilla del original le daba 1,6 m.
  - **El choque que desliza del original** (v2.1), con la normal de la pared 3D y en pasos más cortos que el radio: a toda marcha no se atraviesa una reja delgada.
  - **El muro de pendiente de Run City** (motor 5.9.0), con un tope de 70 % en EnCicla 3D: la cámara de arriba no deja ver una ladera del 40 %.
  - **El suelo que pisas:** la ciclorruta 3D rinde como ciclorruta, una calle 3D nunca da rapidez cero y la pendiente es la del relieve 3D.
  - **Si al llegar quedas dentro de una fachada,** sales a la calle libre más cercana, como en el arranque del original. Si solo la rozas, te aparta un empuje corto, sin saltos.
  - **El desatasque del original** solo vale hacia un hueco al que se llega derecho. Antes, con cuadros lentos, su empujón saltaba una reja.
  - **La altura tiene memoria,** como el jugador de Run City: la losa de una plaza, de una cancha o de la placa de un parqueadero se pisa si ya ibas en ella o si subes a ella desde 1,2 m o menos por debajo. Antes, una placa 1,3 m sobre la calle se pisaba donde la calle sube y era pared donde baja: la bici quedaba adentro y había que sacarla 6 m.
  - **La media vuelta pegado a una pared** gira por el lado libre. Antes, el giro corto daba contra la pared y la bici se iba raspándola.
  - **La lógica del juego no cambia:** las mismas cuentas de velocidad, giro, golpes, rachas, semáforos, oficios y guardado.
- **La estación** (`src/3d/actores.js`): el diseño de Run City (`comun/modelos/hitos.js · estacion_bicis`), adaptado a EnCicla:
  - la plataforma a nivel, con su zócalo y su bordillo verde. Se asienta a la altura del suelo más alto que cubre, para no hundirse en la ladera;
  - un anclaje por puesto, con la bici de estación a escala real: cuadro bajo verde y canasta, sin la caja de reparto de Run City, que desde arriba parecía un casco;
  - el techo translúcido sobre postes de acero, con su viga verde;
  - el tótem con su pantalla y su luz de estado, el panel con el mapa y el letrero con el pictograma de la bici (no el logo).
- **El tamaño del ciclista sigue al zoom:** 1,5 veces lejos, 1,3 en la vista de siempre y 1,0 bien cerca (`Actores._escalas`).
- **Qué se probó:**
  - **La física, con el dedo:** `node tests/encicla3d.mjs --solo-fisica --capturas` (lo nuevo está en `tests/fisica3d.mjs`). Nada mueve al jugador a mano: maneja el joystick del juego con toques reales y, si se pierde, mira el mapa como una persona. Todo en verde:
    - **Las calles angostas:** el choque 2D del original tapaba 28 de los 265 puntos del eje de las calles de 8 m o menos; el del valle, ninguno.
    - **Una ruta de 721 m, con 122 m de calles angostas:** llega en 77 s y nunca pasa más de 1,9 s sin avanzar.
    - **La reja de un colegio (2,4 m de alto):** llega frente a ella y empuja 3 s contra ella. La bici queda a 0,56 m (su radio es de 0,5 m) y el camino no cruza ninguna reja. El desatasque actuó una vez, sin saltarla.
    - **Una ladera de 493 m, con 163 m de más del 8 % y 33 m de desnivel:** llega en 44 s.
    - **Sin rescates:** nadie tuvo que sacar al jugador de una fachada, y el muro de pendiente no frenó a nadie.
    - **Sin errores,** con el guardado de siempre (`juegaencicla.v1`) y el cuadro 3D en 2 ms (WebGL por software).
  - **La prueba completa:** `node tests/encicla3d.mjs --capturas`, con las dos carreras del Escalafón, todo en verde (273 s).
  - **El juego original:** `node tests/run.js` en verde en la CI de esta rama (Pruebas de EnCicla). Su código no cambió.
  - **Las capturas a 412 × 860:**
    - de la estación nueva: de arriba, bien cerca y ladeada;
    - de la bici contra la reja del colegio.
- **Qué falta:**
  - el B2 al B8 del bloque B;
  - llevar esta estación a «Las Bicis» de Run City (el A5 del Claude A);
  - la velocidad mínima con el dedo puesto es de unos 13,5 m/s (el 18 % del joystick, del original). En las calles angostas eso exige frenar apuntando de lado o soltando, y quien prueba con el dedo tiene que mirar el mapa a veces. No se cambia: los relojes y los oficios del original cuentan con ella.

### 10-dic-2026 · EnCicla 3D con el valle de Run City 0.35.1, ya unido (el Claude central)
- **Qué cambió:**
  - **El valle:** `src/3d/run-city.json` fija el commit de la unión del PR #165 de Run City (0.35.1 «El valle que vio el autor»). Trae:
    - las ciclorrutas y las calles sin cortes, que suben en rampa y sin escalones en los cruces;
    - la cancha que ya no se hunde;
    - las rejas y los portones de colegios, universidades, hospitales, cementerios y unidades deportivas;
    - el puente que ya no frena en seco sobre el agua.

    De Run City solo cambió `juego/src/mundo.js`.
  - **La carrera ya no queda en pausa para siempre** (`src/3d/carrera3d.js`). Si el valle fallaba mientras la carrera esperaba su tramo, la carrera seguía en 2D pero la pausa que había puesto esa espera nadie la soltaba. En el modo libre ya se soltaba.
- **Qué se probó:**
  - `node tests/run.js`: en verde.
  - `node tools/build.js && node tools/build-3d.mjs && node tests/encicla3d.mjs`: todo en verde.
    - **La comprobación nueva:** si el valle falla mientras la carrera espera su tramo, la carrera sigue. Sin el arreglo falla.
    - **A veces fallaba la Carrera de la ciclorruta** (Ciclorruta Carabobo), y no era del valle. La carrera se acaba al perder las 3 vidas, y el bot no esquivaba. Según los obstáculos que salieran, terminaba antes de las comprobaciones, y entonces el botón de pausa ya no estaba.
    - **El arreglo:** ahora el bot esquiva como una persona. Mira lo que viene por su carril y se pasa con ⬅ o ➡ a uno libre. Solo oprime teclas.
    - **Una comprobación nueva:** la carrera sigue viva hasta salir. Pasó dos veces seguidas.
- **Qué falta:** la pregunta D‑12 de Run City. Con la física 2D del original, la bici atraviesa las rejas, que solo están en el 3D.

### 9-dic-2026 (noche) · EnCicla 3D con el valle que vio el autor (el Claude central)
- **Qué cambió:** el valle de Run City 0.35.1 (`src/3d/run-city.json`), con lo que el autor vio mal:
  - las ciclorrutas y las calles ya no se ven cortadas;
  - la cancha ya no se hunde;
  - los colegios, las universidades, los hospitales, los cementerios y las unidades deportivas tienen su reja, su portón y su portería.
- **Las estaciones mandan sobre las canchas.** EnCicla 3D le pasa al mundo sus 133 estaciones (`JE.map.stations`) al abrirlo: `src/3d/encicla3d.js` → `Mundo3D.abrir(…, estorbos)` → `mundo.sumarEstorbos`. Así, la estación de Parque Explora ya no queda encima de la cancha auxiliar del Cincuentenario.
- **Cómo se prueba, antes de unir:**
  - `node tests/run.js`;
  - `node tools/build.js && node tools/build-3d.mjs && node tests/encicla3d.mjs`;
  - capturas de día a 412 × 860 de Berrío, de la cancha del Cincuentenario y de los portones de colegios y de la Universidad de Antioquia. Ya se tomaron con el valle nuevo copiado a mano.
- **Qué falta:** la pregunta D‑12 de Run City. Con la física 2D del original, la bici atraviesa las rejas, que solo están en el 3D.

### 9-dic-2026 · EnCicla 3D: el juego original entero, con su mapa jugable en el valle 3D (el Claude central)
- **Qué es:** el pedido del autor del 9‑dic, que rechazó el puente (el personaje 2D con el mundo 3D encima): el juego original, byte a byte, y solo cambia el mapa jugable.
- **Cómo se hizo:**
  - la página es `dist/web/index.html` con el código del juego idéntico, más un módulo, `e3d/encicla3d.js` (`src/3d/`);
  - en la ciudad, el mapa 2D no se dibuja y el lienzo queda transparente; debajo va el valle de Run City en 3D, con todo lo que se mueve en 3D (tú, con tu ropa de «Mi ciclista» y tu bici, los carros, la gente, las estaciones con sus bicis, los semáforos, los trenes, el tranvía, el Metroplús y las cabinas);
  - las dos carreras del Escalafón (Run EnCicla 3D y la Carrera de la ciclorruta) corren por la ciclorruta de verdad, con la cámara detrás;
  - la cámara es la única de EnCicla, desde arriba a 38°, y el pellizco la acerca hasta casi la tercera persona;
  - el mundo se toma de Run City en un commit fijo (`src/3d/run-city.json`).
- **Los archivos:**
  - `tools/build-3d.mjs` arma `dist/3d`, con el título «EnCicla 3D», el ícono de la APK de EnCicla y un service worker propio;
  - `tools/app-3d.mjs` arma la app «EnCicla 3D» (`com.juanfeliperico.juegaencicla3d`), que se instala al lado de Juega EnCicla, sin llaves;
  - `android-3d.yml` saca la APK;
  - `publicar.yml` construye, prueba y publica `/3d/` junto con la página.
- **La prueba:** `node tests/encicla3d.mjs` da todo en verde.
  - comprueba el código idéntico;
  - nada 2D encima del jugador;
  - el jugador 3D en la posición exacta del juego;
  - las dos carreras con cambio de carril;
  - sin «Orbe» ni «Run City» a la vista;
  - el guardado `juegaencicla.v1`;
  - unos 3 ms por cuadro 3D.
- **También en verde:** `node tests/run.js`.
- **Qué falta** (lo que el autor vio mal en el valle, en `run-city/docs/RELEVO-SABADO-12DIC.md`, § 2):
  - las ciclorrutas cortadas;
  - la estación de Parque Explora sobre una cancha;
  - la cancha mal construida;
  - las vallas, puertas y porterías de colegios, universidades y unidades deportivas;
  - el estilo de los controles.
  Se arregla en Run City y se sube el commit fijo.

### 2-dic-2026 · La adenda de la tarde noche para la IA de EnCicla: el valle fluido y el paseo en Metro (el Claude central)
- **Qué es:** el § 2.10 de `docs/archivo/ACTUALIZACION-2DIC.md`, con lo de Run City 0.21.0, y un paso más en el § 3.
- **Lo nuevo para traer:**
  - cómo se quitaron los tirones de una ciudad densa (medir con la CPU lenta, armar en varios cuadros y buscar con rejillas);
  - el paseo en Metro, para combinarlo con la bici;
  - el radar con el Transporte Público.
- **Qué falta:** que la IA de EnCicla lo traiga, detrás de una bandera, con la compuerta de rendimiento y sus pruebas en verde.

### 2-dic-2026 · La adenda de la noche para la IA de EnCicla: los cables y el paseo en cable (el Claude central)
- **Qué es:** el § 2.9 de `docs/archivo/ACTUALIZACION-2DIC.md`, con lo de Run City 0.19.0 y 0.20.0, y un paso más en el § 3 (el orden).
- **Lo nuevo para traer:** el mapa con el Transporte Público (lo más útil para combinar la bici con el Metro y el cable), los cables sobre las laderas y el paseo en cable como posible premio.
- **Dónde está cada cosa** (en Run City): `herramientas/cables-valle.mjs` y `mundo/valle/ciudad/cables.json`; `juego/src/cabinas.js`, `juego/src/paseo-cable.js` y `juego/src/gps.js`; las pruebas, `pruebas/cables-valle.mjs` y `juego/pruebas/cable.mjs`.
- **Qué falta:** que la IA de EnCicla lo traiga, detrás de una bandera y con sus pruebas en verde.

### 2-dic-2026 · Las actualizaciones por escrito para la IA de EnCicla (el Claude central)
- **Qué es:** el autor pidió dejar por escrito, para la IA que desarrolla EnCicla, todo lo nuevo del ecosistema, para que lo traiga y lo implemente. Está en **`docs/archivo/ACTUALIZACION-2DIC.md`**:
  - § 0: lo que manda;
  - § 1: lo que ya cambió aquí;
  - § 2: lo nuevo de Run City 0.11.0 y de Motor City para traer, con dónde está cada cosa;
  - § 3: el orden y las pruebas;
  - § 4: el prompt listo para pegar.
- **Lo nuevo para traer:**
  - las vistas de cámara de Run City (Maqueta, Justa y Rumbo cercano, con sus números);
  - las 20 tipologías de Medellín y las 20 personalidades;
  - el radar con la ruta;
  - el Olaya Herrera a escala real;
  - el Craqueador, para los lugares reconocibles.
- **El Motor del Valle 1.3.3 (PR #16, unida el 1‑dic):** `sanear --corredores` y `geo/corredores.json`, para el camino de Run City al aeropuerto de Rionegro. Sin `--corredores`, el mapa de EnCicla no cambia. La copia de El Metro quedó igual (#17).
- **Esta vez no cambió el código** del juego ni el guardado `juegaencicla.v1`. El punto de entrada está arriba en `TAREAS-IA.md` y en `CLAUDE.md`, `AGENTS.md` y `GEMINI.md`.

### 1-dic-2026 · Notas del autor: el mundo jugable, para la próxima sesión (Claude)
- **De dónde sale:** el autor jugó EnCicla y El Metro el 1‑dic: «no comprendiste lo del mundo 3D, lo cambiaste todo». En El Metro la ciudad semi‑3D ya vuelve a ser el mundo jugable (El Metro 3.13.0). En EnCicla no hay una ciudad semi‑3D que devolver:
  - el mundo es la cenital 2D de lotes (`99y-cenital.js`, con `99zz-camara-unica.js` como cámara única);
  - el mapa grande es de cuadritos oscuros (`84-mapa-vivo.js`).
  Lo comprobé con capturas a 412 × 860 del modo libre y del mapa.
- **Esta vez no cambió el código.** Rehacer el mundo a ciegas podía romper la compuerta de rendimiento (p95) y el guardado, así que quedan las notas.

#### Lo que falta en el mundo de EnCicla (en orden)
1. **Llevar a EnCicla la ciudad semi‑3D de El Metro** (`MetroZero/src/js/11-ciudad2.js` y `11-edificios.js`, la de su mapa y de su Ciudad Libre 3.13.0). Los dos juegos ya comparten los datos del Motor del Valle (`motor-valle/`: las huellas, las vías saneadas y la cota), así que se porta el dibujo y no los datos:
   - los edificios en volumen oblicuo con fachada y techo;
   - las calles con andén y su nombre;
   - el viaducto y las estaciones.
   Va detrás de una bandera y se mide con la compuerta (p95 ≤ 35 ms con el CPU 4×) antes de dejarla por defecto.
2. **Las casas fieles a Medellín:**
   - el ladrillo a la vista;
   - una fila de ventanas por piso;
   - los balcones;
   - techos de teja de barro, y terrazas con tanque de agua.
   La arquitectura varía por zona: casas de 2 o 3 pisos en las laderas, edificios comerciales en el Centro y torres de ladrillo en El Poblado y Laureles.
3. **El mapa grande** con la misma ciudad semi‑3D de lejos (como el de El Metro), en vez de los cuadritos oscuros.
4. **La cámara:** la cenital gira con el rumbo y, a zoom 1, se ve muy cerca y plana. Hay que probar el acercamiento «de lejos» como punto de partida.
5. **Más vida en la calle,** a la escala de la ciudad: peatones, carros y ciclistas.

### 29-nov-2026 · Motor del Valle 1.3.2: `sanear` funciona en un repositorio recién clonado (Claude A)
- **Qué cambió:**
  - `geo/build.py` crea su carpeta de salida. Antes, `node motor-valle/motor.mjs sanear` fallaba en un repositorio recién clonado, porque `salida/sanear/mapa` no existía.
  - Lo encontró el Claude A al craquear el Centro para Run City (F3).
  - La versión pasa a 1.3.2 en `VERSION.json` y en el historial de `MOTOR.md`, y se copió con `sincronizar.mjs` (la fuente es BicicletasUno).
- **Qué se probó:** las fuentes (`geo/fetch.py`, Overture 2026‑10‑21 y SRTM) y `sanear` completo, con el resultado «BIEN» y 628 686 huellas saneadas.
- **Los datos de los juegos no cambian.** No se volvieron a generar `src/data`, ni el juego ni el guardado.

### 29-nov-2026 · Relevo documental de F2
- Actualizada la instantánea de candidatos y pendientes verificables en `docs/archivo/RELEVO-ECOSISTEMA-EON.md`; F2 sigue abierta y Android físico pendiente.
- Alcance: documentación; sin cambios de juego, motor ni guardados. No se ejecutaron pruebas del juego por esta edición documental.

Formato: fecha · versión · qué cambió · qué se probó · qué falta.

### 22-dic-2026 · v3.19.0 · La agenda del valle y las tiendas de barrio (Claude)
- **Completado:** la **agenda del valle** (propuesta del autor del 17‑dic): 9 entradas de ejemplo (2 vacantes con su oficio jugable, 2 de deporte del INDER, una biblioteca, cultura, 2 museos y la Feria de las Flores) como lugares a los que se va en bici, con su ficha, su reto (el oficio, 3 preguntas o la visita) y «cómo seguir en la vida real». Está en «Hoy en el valle», en «📣 Agenda» del Escalafón y, al pasar cerca, en el botón «Agenda». Cada entidad la cambia editando `contenido/guion/agenda.json`, sin tocar código; lo que no es oficial dice «Ejemplo».
- **Completado:** las **tiendas de barrio** junto a cada estación: «Bebida» (5 🍃) recupera la energía del modo libre.
- **Probado:** `node tests/run.js` (con la V11) y `node tests/encicla3d.mjs` en verde.
- Nota: otra sesión trajo el mundo 3D al repositorio en paralelo (`src/3d/motor`, v3.18.0); se dejó esa y se descartó la copia duplicada (`src/3d/rc`).

### 20-dic-2026 · v3.17.1 (sin cambio del juego) · Proyecto estabilizado (Claude)
- **Completado:** unidas en `main` las 5 ramas pendientes (la sección centrada con relevo y biblia, las dos entregas de Eon del 17‑dic, el dossier institucional y el estado del portafolio).
- **Completado:** los documentos viejos o repetidos pasaron a `docs/archivo/` (38), con los enlaces corregidos; los vigentes están en el § 7 del relevo.
- **Completado:** todas las acciones de GitHub fijas a su commit.
- **En proceso:** la firma estable de las APK. Los flujos firman con `ENCICLA_FIRMA_CLAVE` y `ENCICLA_FIRMA_PASS` cuando existan; falta que el titular cree la llave y los secretos.
- **Completado:** el relevo recoge cómo quiere trabajar el autor (§ 3b) y el estado de cada pendiente (§ 5).
- **Probado:** el HTML 2D compila y arranca sin errores; la página 3D publicada arranca sin errores (3.17.1).

### 27-nov-2026 · Plan de Reconstrucción 3D v6 («Efecto GTA · Valle de Aburrá»)
- **Publicado:** `docs/archivo/PLAN-RECONSTRUCCION-3D-V6.md` alineado con el plan maestro y la base ejecutable `motorcity/motor-v6/`.
- **Qué define:** migración fuera de los 100 archivos 2D parcheados y los 50 MB muertos de `motor-city/` hacia el núcleo 3D modular compartido (`motor-v6`), con topografía SRTM real, 9 texturas PBR de Medellín (114 KB), cámara cenital única con auto-seguimiento gradual, 12 Zonas Hero medidas (5.407 edificios reales), 5 Skateparks 3D + Paradas de Trucos + Parkour, escala SI estricta (ciclista 1,72 m / EnCicla 1,78 m) y 4 experiencias limpias sin reflujos DOM.
- **Código legado tocado:** ninguno (el nuevo núcleo v6 se inició en `motorcity/motor-v6/`).

### 27-nov-2026 · Auditoría crítica y forense (solo documentación)
- **Publicado:** `docs/archivo/AUDITORIA-CRITICA-2026-11-27.md` con capturas reales `412 × 860` en `docs/capturas/auditoria-2026-11-27/`.
- **Hallazgos críticos:** 28 parches ejecutándose después de `99-boot.js` (`tools/build.js:10`); `Ride.prototype.update` envuelto 16 veces; 4+ reflows DOM por cuadro en `60-ui.js:430-442`; mundo 100 % 2D plano con estación «Parque Explora» sobre una cancha de fútbol y bloques `8×8` borrosos; 13 botones zombis de cámaras en `Más` + `⬢ Maqueta 2:1` vivo; teclado pegado en `MGMetro2D`/`MGPalmas`; 50 MB muertos de `motor-city/`; P10 (0 %) y P13 sin ruta hacia el sitio turístico; compuerta `benchmark-2km-gpt6.mjs` sin exigir `terminados > 0`.
- **Código tocado:** ninguno.

### 27-nov-2026 · v3.11.1 (versionCode 31101) · Los árboles de las montañas vuelven y la interfaz deja de recalcularse en cada cuadro (Claude)
- **De dónde sale:** las auditorías del 27‑nov (Gemini/Antigravity en `docs/archivo/AUDITORIA-CRITICA-2026-11-27.md` y Codex) y el OK del autor para arreglar antes de la muestra.
- **Qué cambió:**
  - `75-graficos.js:450`: **los árboles de los andenes y de las montañas no se dibujaban desde el 18‑nov.** Dos casos del `if` habían quedado dentro de un comentario de línea. Ya volvieron.
  - `60-ui.js`: el HUD llamaba a `layout()` en cada cuadro, y eso obligaba al navegador a recalcular la interfaz 60 veces por segundo. Ahora solo corre cuando cambia algo que la mueve (la pantalla, las metas, los botones, el tamaño o el lado del control), y cada 0,5 s por si acaso.
  - `tools/comentarios-tragados.mjs` (nuevo, en `tests/run.js`): busca código tragado por un comentario de línea en `src/js`.
- **Revisado:** «Más» no muestra al jugador ningún botón de cámara vieja; solo quedan la cámara única 🎥 y la foto 📷.
- **Qué se probó:**
  - `node tests/run.js`: todas las pruebas pasaron, incluida la nueva;
  - la compuerta de 2 km con el CPU 4×: META CUMPLIDA. En la Carrera 43A, p95 de 35,3 ms; en Las Palmas, p95 de 33,6 ms. Ningún cuadro pasó de 50 ms.

### 26-nov-2026 · v3.11.0 (versionCode 31100) · 🧭 Modo turismo por el valle (Claude)
- **Lo que pidió el autor:** «Agrega a El Metro y EnCicla un modo turismo de la ciudad y las estaciones para todos aquellos que no conozcan los sistemas del Valle de Aburrá».
- **Qué cambió** (`src/js/99zz2-turismo.js`, aditivo; envuelve `UI.init`):
  - un botón en la portada, debajo de 🏆 Escalafón: «🧭 Turismo por el valle»;
  - primero, cómo funciona EnCicla, con los mismos consejos que el juego ya da (`TIPS`);
  - después, 12 sitios para conocer (Plaza Botero, Palacio de la Cultura, Cerro Nutibara, Parque de los Pies Descalzos, Parque Explora, Jardín Botánico, Ciudad Universitaria, MAMM, Parque Lleras, Comuna 13, Museo Casa de la Memoria y Estadio). Cada uno trae su dato (`LM`), la estación EnCicla más cercana con la distancia a pie y un minimapa con los dos marcados;
  - «🚲 Ir en bici» abre el modo libre junto a esa estación, para llegar pedaleando.
- **Qué se probó:** `node tests/run.js` en verde, con la prueba nueva «🧭 modo turismo: 12 sitios con su estación EnCicla y el botón en la portada».
- **Qué falta:** las fases B–E del pedido. La fase F (la lámina de la apertura y el cierre) queda **pendiente, solo como plan**, hasta que el autor diga que se agregue.

### 25-nov-2026 · v3.10.1 (versionCode 31001) · Fase A: la carga del mundo sin huecos (Claude)
- **Lo que pidió el autor** (fase A del pedido aprobado, `motor-city/docs/PEDIDO-DEL-AUTOR-2026-11-25.md`): «El mundo en tercera persona no carga en totalidad ni aunque avances más, hay que pensar en formas ingeniosas para hacer la carga del mundo».
- **Lo que se midió primero** (la compuerta de 2 km con CPU 4×, 3.10.0): de 32 a 40 trozos pedidos, **0 terminados** y de 21 a 40 cancelados. La cola iba en ronda (una etapa de cada trozo por turno): ninguno terminaba, y al moverse se botaban a medio hacer. Lo pendiente se veía como cuadros beige.
- **Qué cambió** (`src/js/99w-chunks-progresivos.js` y `src/js/30-ride.js`):
  - **lo cercano primero:** la cola se ordena en cada cuadro por la distancia al centro de la vista, con ventaja para lo que queda adelante del rumbo;
  - **de a uno y hasta terminarlo:** el primero de la cola sigue con sus etapas hasta acabar, dentro del mismo presupuesto de 6 ms;
  - **el caché cuenta la vista de verdad:** con la cámara girada (de cerca va detrás del rumbo), el suelo se dibuja en un cuadrado más grande; antes el tope se quedaba corto y botaba trozos que seguían en pantalla;
  - **el boceto:** mientras se arma, el trozo se ve en baja resolución con los mismos colores del suelo detallado (8 × 8 muestras del mapa, suavizadas), y el detalle se dibuja aparte y lo reemplaza al terminar. Nunca más un cuadro vacío. Lo que aún no se pide también se ve así;
  - `JE.chunksGPT6.latencias`: cuánto tarda cada trozo desde que se pide hasta quedar completo.
- **Qué se probó:**
  - la compuerta de 2 km con CPU 4×: META CUMPLIDA. Carrera 43A con p95 de 43 ms, 14 terminados y 3 cancelados; Las Palmas con p95 de 35 ms, 20 terminados y 5 cancelados (antes 0 terminados);
  - A/B de 4 corridas por cola en esta máquina: la nueva no es más lenta (p95 promedio de 52,5 contra 55,4 ms en la 43A; 47,0 contra 46,9 en Las Palmas);
  - `node tests/run.js`: 179 ✓. La K-1 ahora pide que el trozo nazca opaco con el boceto, en vez del beige exacto.
- **Qué falta:** la fase A en El Metro y Turno Cero, y las fases B–E. Al final del plan va lo de la imagen del autor: la apertura y el cierre de estaciones.

### 25-nov-2026 · v3.10.0 (versionCode 31000) · La cámara única, la portada viva, el guardián del sonido y 🏆 Escalafón en la portada (Claude)
- **Lo que pidió el autor** después de jugar la 3.9.0 (palabra por palabra en `motor-city/docs/PEDIDO-DEL-AUTOR-2026-11-25.md`, cuando se sincronice el motor; la fuente es motorcity):
  - «EnCicla tiene un bug en la pantalla de inicio y es que no carga el panel de la animación»;
  - la música sigue sonando al salir de la app;
  - «Hay que eliminar las cámaras, la de maqueta, la de panorámica 2D, etc.»: el mundo 3D en vista cenital, con la cámara centrada que se mueve, se acerca y se aleja («un poco la forma de tercera persona»);
  - «haz que en EnCicla aparezca el escalafón como botón en la pantalla de inicio».
- **Qué cambió:**
  - **3.9.1, la portada viva** (`src/js/98z-portada-viva.js`):
    - **la causa:** el mapa del Valle se arma de un solo tirón antes de `UI.init`, en 8,6 s con el CPU 4×, y la animación solo arrancaba al final;
    - **ahora:** 10 cuadros del ciclo se animan con una transformación en pasos que mueve el compositor aunque el hilo principal esté ocupado;
    - una píldora dice «Cargando el valle…», y un toque antes de tiempo se hace cuando el juego queda listo;
    - `JE.arranque` guarda los tiempos del inicio.
  - **3.9.1, el guardián del sonido** (`src/js/00b-sonido-guardian.js`, la misma pieza del motor):
    - al salir de la app todo calla, en cualquier pantalla, y al volver sigue lo que sonaba;
    - `MainActivity` pausa el WebView y avisa con `app:pausa` y `app:sigue`. Capacitor no lo pausaba: por eso la música seguía.
  - **3.9.1, 🏆 Escalafón** (`src/js/98n-abierto.js`): el botón «Oficios y modos» de la portada ahora dice Escalafón y lleva directo a su pestaña, sin la bienvenida (sigue en Más › ¿Qué es EnCicla?).
  - **3.10.0, la cámara única** (`src/js/99zz-camara-unica.js`, el último en cargar):
    - en el mundo queda solo la cenital 3D, y se fueron la oblicua, la tercera y la primera persona, la panorámica 2D y la maqueta, con su selector, el botón 3D y la entrada de la pausa;
    - el 🎥 pasa por cuatro acercamientos: de lejos, cenital, de cerca y casi tercera persona;
    - desde el zoom 1,2 la cámara se inclina sola (hasta 0,62 en el tope, 2,7) y desde 1,9 se va detrás del rumbo;
    - los guardados viejos vuelven a la cenital;
    - el mundo 3D en WebGL queda para los miradores 🔭, y Pixel World sigue como estilo.
- **Qué se probó:**
  - `node tests/run.js`: el guardián, el escalafón directo, la bienvenida desde Más, la panorámica que ya no existe y el mirador con la cámara única;
  - la portada con CPU 4×: 199 cuadros distintos del compositor mientras se arma el mapa;
  - las cuatro cámaras en Chromium (412 × 860).
- **Qué falta:** las fases A–E del pedido (carga, fluidez, controles, nada pintado en el suelo y el mundo en 3D de verdad), con el OK del autor.

### 25-nov-2026 · v3.9.0 (sin cambio de versión) · Motor City 5.4.0 y 5.4.1 en `motor-city/` (Claude)
- **Qué cambió:** la copia de referencia del motor pasa de la 5.3.1 a la 5.4.0 con `node motor.mjs sincronizar` desde motorcity, la fuente de verdad. Trae los mundos saneados (5.3.2) y `MC.Pista`, las carreras retro pseudo‑3D de Turno Cero (5.4.0, Fase 4 del renacimiento cenital). Después pasa a la 5.4.1 (Fase 5: el garaje de Turno Cero, 📏 de las carreras retro y el arreglo de 📏).
- **El juego no cambia:** su compilación no lee `motor-city/`, y el HTML sale igual (el mismo hash de caché).
- **Probado:** `sincronizar --verificar` da «los archivos son iguales».

### 25-nov-2026 · v3.9.0 · El cenital nuevo encendido en el modo libre, con las huellas reales del Valle (Fase 3 del renacimiento cenital, Claude)
- **Qué cambió:**
  - **La bandera del cenital, encendida** (`src/js/99y-cenital.js`, `PREDETERMINADA = 1`), **solo en el modo libre**: bruma, sombras de contacto, tu silueta y la cámara exponencial. Los 9 oficios, los turnos y los minijuegos siguen con el render de siempre. `?cenital=0` o `Save.data.settings.cenital = 0` la apagan; el guardado `juegaencicla.v1` no cambia.
  - **Las huellas reales en el modo libre** (`src/js/99z-huellas.js`, nuevo y aditivo):
    - con la bandera, los lotes inventados del paseo libre se cambian por las **625.880 huellas saneadas del Motor del Valle 1.3.1** (OpenStreetMap, Microsoft y Google);
    - cada huella tiene la forma de un lote (4 esquinas, altura y colores), así que el 2D de los trozos y el 3D las dibujan sin cambiar: de 1 a 2 pisos son casas con techo, y de 3 o más, edificios;
    - cada región de 160 m se arma una vez, y cada trozo dibuja también las huellas de sus vecinos que entran en él, sin costuras en los bordes;
    - al entrar o salir del modo libre se vacían las cachés de lotes, trozos 2D y mallas 3D.
  - **Los datos** (`src/data/edificios-ligero.bin` + `.json`, de `motor-valle/geo/huellas.py`, Motor del Valle 1.3.1):
    - uno o dos rectángulos por huella, con centros y medidas cada 0,25 m;
    - en las huellas de polígono (recortadas o irregulares, el 17 %), los rectángulos más grandes que caben adentro; el segundo cubre el otro brazo de una L y «sigue» al primero, con el mismo aspecto;
    - **ningún rectángulo toca una vía, el Metroplús, el tranvía ni el agua**;
    - `tools/build.js` lo mete en el HTML tal cual. Si falta, o si salió de otro `edificios.bin`, el modo libre sigue con los lotes.
  - **Versión 3.9.0:** `src/js/00-core.js` y `app/android/app/build.gradle` (versionCode 30900).
- **Cifras:**
  - 667.644 rectángulos de 625.880 edificios;
  - 41.764 huellas con segundo rectángulo;
  - 260 huellas sin rectángulo posible (más delgadas que 1 m);
  - área inscrita / polígono: mediana **0,805** (con un rectángulo y las medidas de 0,5 m de `edificios.bin` era 0,62);
  - el HTML pasa de 5.678 KB a 9.990 KB.
- **Probado:**
  - `node tools/build.js`: 9.990 KB;
  - `node tests/run.js`: **177 ✓ y 0 ✗**, con la regresión (5 ✓);
    - «mundo 3D único» falló una vez cuando corrió al tiempo con otra prueba pesada: espera 700 ms a que se acomode la cámara;
    - sola pasó 6 de 6, y la batería sola, completa;
  - `node tests/cenital-libre.mjs`: BIEN. Con la bandera, el modo libre tiene bruma, sombras, silueta y huellas reales en 9 de 9 y 20 de 20 trozos; Balance no cambia; sin la bandera, nada cambia;
  - `node motor-valle/pruebas/geometria.mjs --encicla . --ligero`: BIEN, con 0 de 667.644 rectángulos sobre un corredor (geometría exacta, 2 cm de tolerancia) y 0 en el agua;
  - la compuerta (`tests/benchmark-2km-gpt6.mjs --cpu=4`, sin cambiarla; 3 rondas por variante, con la bandera):

    | Variante | p95 media, Carrera 43A | p95 media, Las Palmas | Peor cuadro | Meta |
    |---|---|---|---|---|
    | Lotes | 49,7 ms | 38,8 ms | 72–102 ms | cumplida 1 de 3 |
    | Huellas | 46,3 ms | 41,3 ms | 60–85 ms | **cumplida 3 de 3** |

- **El informe:** `motorcity/reportes/2026-11-25-claude-fase3-cenital.md`.
- **Publicada el 25‑nov** (el autor pidió los enlaces y las APK al día):
  - entró a `main` con el PR #4, y `publicar.yml` la publicó con las pruebas en verde (caché `juega-encicla-v3.9.0-606e1d30`);
  - la APK está en la release v3.9.0 y en `descargas/JuegaEnCicla.apk`, que antes era la 3.4.0;
  - `/metro/`, El Metro 1.0.0 que ya nada enlaza, se dejó como estaba: El Metro va en https://juanfeliperico369-stack.github.io/MetroZero/.

### 24-nov-2026 · v3.8.0 (sin cambio de versión) · El cenital nuevo en el modo libre, con bandera (Fase 2 del renacimiento cenital, Claude)
- **Qué cambió:**
  - **`src/js/99y-cenital.js` (nuevo, aditivo):** el render nuevo **solo en el modo libre** (`mode.free`) y detrás de una bandera (decisión 3 del autor). Los 9 oficios, los turnos y los minijuegos siguen con el render de hoy. En la Fase 2 viene **apagada** (`PREDETERMINADA = 0`; la Fase 3 la enciende). Se prueba con `?cenital`, con `Save.data.settings.cenital` (1 o 0; sin el campo, la predeterminada: el guardado `juegaencicla.v1` no cambia) o con `JE.cenital.forzar`.
    1. **3D (tercera persona):** tu silueta donde un edificio, el viaducto o un puente te tapa (una caja un poco más grande que tú, solo con sus caras de adelante y solo donde algo está delante). El tablero nunca se esconde.
    2. **3D:** sombra de contacto (dos octágonos, el centro más oscuro) bajo cada carro, bus, bici, persona y bajo ti, en un solo dibujo.
    3. **Bruma** en el 12 % de arriba (2D y 3D), con el color del horizonte de la hora: una capa CSS justo después de `#cv`, debajo del HUD.
    4. **Cámara 3D:** el giro y la distancia con `1 − e^(−k·dt)` (antes `min(1, dt·k)`).
  - Lo que EnCicla ya tenía y se queda igual: la sombra de contacto del 2D (la elipse de `blit`), la silueta del ciclista cuando algo lo tapa en la ciudad 3D del 2D y la cámara 2D con `1 − e^(−k·dt)`. **No aplican aquí:** el anillo lejano (es de El Metro), los zócalos y el terreno facetado (el piso 3D de EnCicla es plano).
  - **`tests/cenital-libre.mjs` (nueva):** con la bandera, el modo libre cambia (bruma; en 3D, sombras y silueta) y un oficio (Balance) no; sin la bandera, nada cambia.
- **Probado:**
  - `node tools/build.js`: 5.678 KB;
  - `node tests/cenital-libre.mjs`: BIEN;
  - `node tests/run.js`: 177 ✓ y 0 ✗ con la bandera apagada **y encendida por defecto**; `node tests/regresion-encicla.js`: 0 en los dos casos;
  - la compuerta (`tests/benchmark-2km-gpt6.mjs --cpu=4`, sin cambiarla; cada variante se compiló aparte): ver el informe de la Fase 2 en `motorcity/reportes/2026-11-24-claude-fase2-cenital.md`.
- **Falta (Fase 3):** encender la bandera en el modo libre y decidir con la compuerta si los lotes inventados se cambian por las huellas reales de `edificios.bin`.

### 24-nov-2026 · v3.8.0 (sin cambio de versión) · Motor del Valle 1.3.0: el mapa saneado, Fase 1 del renacimiento cenital (Claude)
- **Qué cambió (solo datos y herramientas; el juego es el mismo byte a byte):**
  - **Motor del Valle 1.3.0** en `motor-valle/` (la fuente de verdad), copiado a MetroZero con `sincronizar.mjs`:
    - la **ley de soberanía vial** (`geo/sanear.py` y `geo/anchos.json`, con la regla A del autor): ninguna casa de capa 0 sobre una vía de capa 0 ni sobre el agua, rehecho desde las fuentes originales;
    - las casas confiables de OSM que chocan con calles menores no se recortan: van a `geometry-conflicts.geojson` (44.538, 131 críticas);
    - la **rasante** de las vías (`geo/rasante.py`), las capas de puentes y túneles (`geo/niveles.py`) y el subcomando `node motor-valle/motor.mjs sanear`;
    - dos fuentes nuevas (`huellas` y `agua_niveles`) y los ejes precisos de las vías (`build.py` con `VIAS_M`);
    - las pruebas `motor-valle/pruebas/geometria.py` (exacta) y `geometria.mjs` (como lo lee el juego).
  - **Para EnCicla, sin conectar:** `src/data/edificios.bin` + `edificios.json` (626.140 huellas saneadas en trozos de 160 m, con una guarda contra las vías que dibuja EnCicla) y `src/data/vias-cota.bin` (la cota de las 35.746 vías de `vias.bin`). `tools/build.js` no los mete al HTML: la Fase 3 decide, con la compuerta.
- **Cifras:** se conserva el **98,45 %** del área construida; desaparecen 9.864 casas (7.668 restos de menos de 16 m² y 2.196 que estaban enteras en la calle o el agua).
- **Probado:**
  - `node motor-valle/motor.mjs sanear` y `pruebas/geometria.py`: BIEN;
  - `node tools/build.js`: el HTML es idéntico (mismo md5);
  - `node tests/run.js`: 177 ✓ y 0 ✗;
  - `node tests/regresion-encicla.js`: 0;
  - `sincronizar.mjs ../MetroZero --verificar`: «los archivos son iguales».
- **El informe:** `motorcity/reportes/2026-11-24-claude-fase1-cenital.md`.
- **Falta:** el OK del autor para la Fase 2 (render cenital con bandera en el modo libre) y las decisiones del informe (casas confiables, vías precisas y ancho por fachadas).

### 24-nov-2026 · v3.8.0 · La compuerta de rendimiento en verde, la auditoría A-4 resuelta y todo ordenado (Claude)
- **Rendimiento (`99v-rendimiento.js`, `75-graficos.js` y `99w`), para la compuerta de GPT-6 (2 km con la CPU 4×: p95 < 50 ms y peor cuadro < 120 ms):**
  - índice espacial de ciclorrutas;
  - el GPS del jugador por partes;
  - los lotes de los edificios por partes (`lotesEtapas`, mismo resultado) y en cola fuera del dibujo;
  - el suelo de cada trozo se rasteriza dentro del presupuesto;
  - rayas finas de 1 px exacto (el camino rápido de Skia);
  - un solo presupuesto por cuadro para el trabajo de fondo (`JE.fondo`).
  - Local: p95 de 43 a 49 ms y peor cuadro de 56 a 74 ms (antes: p95 de 82 a 131 y peor de 135 a 179). La meta no se tocó.
- **Auditoría A-4 de Gemini:**
  - las estadísticas de Despacho, Maquinista, Circuito y Moravia van debajo de las metas;
  - la pestaña Más va en 6 secciones plegables (de 3.085 a 1.530 px, sin perder opciones; «Controles» y «⚙️ Flexibilidad» en una fila);
  - el Valle Vivo se cierra desde arriba.
- **Escalafón en secciones:** tres de juegos con sus nombres y los 12 oficios abiertos (de 6.231 a 3.213 px).
- **Arte lateral de GPT-6:** revisadas las capturas de 412 × 860; se dibujan las capas 2 a 4 sobre el cielo de cada modo (la capa 1, un cielo opaco, tapaba el degradado).
- **Contenido:** 11 placas nuevas de lo poco conocido (27 en total), con datos de las fichas de los sitios del motor 5.3; corregidos el dato de Sabaneta y dos frases.
- **Probado:** `node tests/run.js` completo en verde con la nueva **V10**, que comprueba que lotes y GPS por partes dan el mismo resultado que de una vez, las secciones sin opciones perdidas, las 27 placas y las capas. También `node tests/benchmark-2km-gpt6.mjs --assert` en verde (3 de 3 corridas).
- **Documento:** `docs/archivo/RONDA-3.8-Claude.md`, con lo poco conocido que salió de medir y los prompts de la ronda 3.9.
- **Publicado (24-nov-2026):**
  - `main` en `08fb72e`; `publicar.yml` en verde por primera vez desde que existe la compuerta.
  - En el servidor: Carrera 43A con p95 de 37,4 ms y peor cuadro de 46,2; Las Palmas con 31,9 y 38. Ningún cuadro pasó de 50 ms; antes: p95 de 51,4 y peor de 137 a 145.
  - La página dice 3.8.0, y `/metro/` y `/descargas/` quedaron intactos (comprobado por hash).
  - APK `JuegaEnCicla-v3.8.0-debug.apk` en la publicación `v3.8.0` (sha256 `8f915e52…`).
- **Falta:**
  - C-140 a C-143 (el arte lateral pintado de verdad);
  - K-4 y K-5 (Codex);
  - G-130 y G-131 (Gemini);
  - A-5 a A-7 (Antigravity);
  - la medida con 📏 en el celular del autor.

### 23-nov-2026 · v3.7.0 (sin cambio de versión) · Motor City 5.3.1 en `motor-city/` y skills para todas las IA
- **Qué cambió:**
  - la copia del motor pasó a la 5.3.1;
  - el `.gitignore` ya no deja subir las skills externas;
  - `CLAUDE.md`, `AGENTS.md`, `GEMINI.md` y `docs/CONTEXTO-MOTOR-CITY.md` piden integrar las skills con `node motor-city/motor.mjs skills --integrar --agente <tu-agente>` (prompt: `motor-city/docs/PROMPT-SKILLS.md`).
- **El juego no cambió.**
- **Probado:** `node tests/run.js` en verde.

### 23-nov-2026 · v3.7.0 · Unión de las dos 3.6 (Gemini · Antigravity y OpenAI GPT-6 / Codex) sobre la 3.5.0 de Claude
- **Qué se unió (Claude):**
  - la 3.5.0 de la otra sesión de Claude (`ccr-6f184fb6-vtpkye`), que no estaba en `main`;
  - la 3.6 de Antigravity: A-1 a A-4 (15 encargos, 88 frases, los 12 modos jugados por bot y la auditoría a 412 × 860);
  - la 3.6 de GPT-6 / Codex: K-1 (el suelo 3D por etapas, sin bloquear el cuadro), K-2 (arte lateral opcional C-130 a C-133 con respaldo) y K-3 (`publicar.yml`: publica solo con todo en verde y conserva `/metro/` y `/descargas/`).
- **Choques resueltos:** las dos rondas llamaban `v8` a su prueba; quedan las dos: la de Antigravity como `v8` y la de GPT-6 como `v9`, y `tests/run.js` corre ambas.
- **Probado:** `node tools/build.js`, `tests/prueba-gpt6-ciclorrutas.mjs`, `tests/prueba-gpt6-chunks.mjs` y `node tests/run.js` completo en verde (170 comprobaciones, con V8 y V9).
- **Benchmark de GPT-6 (2 km con la CPU 4× más lenta):** p95 de 131 ms en la Carrera 43A y de 77 ms en Las Palmas; la meta es p95 < 50 ms y peor cuadro < 120 ms. **No se cumple todavía**, y `publicar.yml` lo exige para publicar: por eso la página pública sigue en la 3.4.0 aunque `main` ya tiene la 3.7.0. No se forzó ni se cambió esa compuerta: decide el autor (bajar la meta, medir en el celular con 📏 o seguir optimizando el suelo 3D).
- **Falta:** cumplir el benchmark o decidir la compuerta; G-130 y G-131 (arte de Gemini); la medición en el celular del autor.

### 23-nov-2026 · v3.6 (rama `antigravity/encicla-3.6`) · Pedidos A-1 a A-4 y auditoría 412 × 860 (Gemini · Antigravity)
- **A-1 · Encargos de los otros 9 vecinos (`contenido/guion/encargos.json`):** +9 historias nuevas de 3 pasos para **Yuli, Kevin, Ing. Paola, Wílson, Don Rubén, Doña Marleny, Don Libardo, Jhon y Rosalba** (historia nueva del mapa del río y Línea A, distinta a su boleto), respetando el reparto con doble rol de `trama_valle.json`, pasos a pie (`veh: "walk"`) y de noche (`noche: true`), premios 60–80 y enseñanzas reales del Valle de Aburrá y la bici. Total: **15 historias** (los 15 vecinos cubiertos al 100 %).
- **A-2 · 40 frases más de la ciudad (`contenido/guion/frases.json`):** +40 frases en español de Colombia para todo público (**+10 `timbre`**, **+8 `peaton`**, **+6 `semaforo`**, **+6 `truco`**, **+10 `ambiente`** en los 5 lugares reales de `99s-ciudad-responde.js`; máx. 59 caracteres). Total: **88 frases**.
- **A-3 · Pruebas de los 12 modos de Gemini (`tests/revolucion-encicla.js` sección `V8`, llamada desde `tests/run.js`):** bot jugando hasta el final con el juego en pausa y `G.update(1/30)` en `copa`, `domicilio`, `monitoreo911`, `planeador`, `metro2d`, `palmas`, `traffix`, `despacho`, `maquinista`, `circuito`, `moravia` y `roguelite`, verificando `done === true`, `score > 0` y 0 errores, además de validar A-1 (15 encargos) y A-2 (88 frases).
- **A-4 · Auditoría visual 412 × 860 y propuesta para Más (`docs/archivo/AUDITORIA-CAPTURAS-Y-MAS-3.6-GEMINI-ANTIGRAVITY.md`):** 21 capturas revisadas visualmente (12 modos + perks de Roguelite, 4 pestañas de Valle Vivo, 4 tramos de Más), tabla completa `captura → hallazgo → gravedad` y propuesta de agrupación de las 33 entradas actuales de Más (22 ajustes + 11 acciones, `3.154 px`) en 6 secciones plegables `<details>` sin quitar ninguna opción.
- **Arreglos detectados en la auditoría visual (dentro de nuestro prefijo `99n–99q`, verificados con nuevas capturas):** metas corregidas en `ModoDespacho`/`ModoMaquinista` (`ok`/`wrong`), `ModoCircuito` (`solved()`), `ModoMoravia` (`bx === gx && by === gy`); píldora de `MGRoguelite` movida al pie (`V.h - 22`) para no tapar el título del minijuego hijo; etiquetas de sectores y unidades en `MGMonitoreo911` sin solapar anillos; orilla verde, ciclorruta y río bajo el viaducto en `MGMetro2D`; fila de `Cámaras del mundo 3D` apilada en columna (`99o`) para eliminar desborde derecho en 412 px; scroll único sin anidamiento en la pestaña `🤝 Encargos` del hub (`99q`).
- **Probado:** `node tools/build.js`, `node tests/prueba-gpt6-ciclorrutas.mjs` y `node tests/run.js` completo en verde (incluyendo `V8` con los 12 modos, A-1 y A-2, 32/32 claves del guardado y WebRTC).
- **Falta:** generar los PNG **G-130** (`g130_murales.png`) y **G-131** (`g131_ancla_lateral.png`) en Nano Banana (`gemini-3.1-flash-image` agotó cuota en servidor con `retry after 3h47m`; no se fabricaron sustitutos por código siguiendo `docs/archivo/AUDITORIA-C99.md`), más el ajuste menor de `y = 92` en `45-mg2.js` y la implementación de las 6 secciones de Más en el paso § 4.3 de Claude.

### 23-nov-2026 · v3.5.0 · Todo lo nuevo del motor, todo junto, y los pedidos para Gemini y ChatGPT (Claude)
- **Unión:** EnCicla 3.4.0 (de la otra sesión de Claude: mi 3.3.0 con la 3.3.0 de Gemini y Antigravity) y Motor City 5.0, 5.1 y 5.2 en `motor-city/`.
- **🗣️ La ciudad te responde** (`99s-ciudad-responde.js`, `contenido/guion/frases.json`): la gente contesta al timbre, a los choques, al peatón al que le pasas cerca, al semáforo en rojo y a los trucos, y comenta según el lugar, la hora, la lluvia y la noche. Se elige la frase más específica y no se repite en 90 s. Viene de Motor City 5.2 «Ciudad viva».
- **🚲 La bici se inclina en las curvas** del mundo 3D, con el ciclista (`99d-mundo3d.js`).
- **📏 Medir este celular** (Más, o `?medir`) y **🚀 Llegar ya** en el mapa grande (`99t-medir-y-saltar.js`).
- **Todo junto** (`99u-todo-junto.js`, `99h`):
  - un solo panel con seis habilidades (sin la «Resistencia» repetida);
  - los encargos de los vecinos en el hub Valle Vivo;
  - «Hoy en el valle» con los arcos de mentores, las actividades del hub y «Ver todo».
  - **Reparto con doble rol** en `trama_valle.json`.
- **Documentos:**
  - `docs/archivo/PEDIDOS-Y-PLAN-3.5-Claude.md`: la evaluación, los pedidos con sus prompts para ChatGPT, Codex, Gemini y Antigravity, y el siguiente paso de Claude;
  - `docs/archivo/SUGERENCIAS-Claude.md`;
  - `TAREAS-IA.md` al día.
- **Probado:** `node tools/build.js` y `node tests/run.js` (sección V7 nueva: 7 pruebas).
- **Falta:** que el autor mida en su celular y pruebe con personas; lo que entreguen las otras IA; ordenar el menú de 31 modos y la pestaña Más; las cámaras del 3D para Run 3D y la maqueta.

### 23-nov-2026 · v3.4.0 · Unión de las dos 3.3.0 (Claude)
- **Había dos 3.3.0 a la vez:**
  - la de la otra sesión de Claude (`ccr-6f184fb6-vtpkye`): perdón en los saltos, primer minuto fluido, 🧭 Hoy en el valle, 💬 encargos de los vecinos y 🧪 modo prueba;
  - la de Gemini y Antigravity (`antigravity/evolucion-encicla-v22`): 7 modos de evolución, selector de cámaras WebGL y Pixel, arcos RPG y documento maestro.
- Las dos van juntas en `main` como **3.4.0** (APK con código 30400).
- El único choque fue el CSS: cada una añadía sus bloques y quedaron los dos.
- **Pruebas:** `node tests/run.js` completo en verde.
- **Motor:** `motor-city/` en Motor City 5.1.0.


### 23-nov-2026 · v3.3.0 · «¿Cómo podríamos mejorar el juego?»: lo propuesto, hecho (Claude)
- **Unión:** Motor City 4.9.0 «Realismo» de `main` (solo en `motor-city/`; el juego no usa sus librerías).
- **El perdón en los saltos** (`99i-perdon.js`): el toque de «saltar» justo antes de caer se guarda y salta al tocar el piso (Run 3D, ciclorruta y freerun), como en Celeste.
- **Primer minuto fluido** (`99j-primer-minuto.js`): la salida del valle se dibuja en el menú y el adelanto nunca dibuja dos trozos seguidos. Primer cuadro de 413 a 219 ms; peor cuadro siguiente de 89 a 63 ms; en la prueba de rendimiento de la batería, mediana de 33,3 a 16,8 ms por cuadro (CPU 4×).
- **🧭 Hoy en el valle** (`99k-hoy-valle.js`): tres sugerencias (historia, tu día y para descubrir) que juntan todos los sistemas de objetivos; sale sola sin destino o al llegar a uno; botón 🧭.
- **💬 Encargos de los vecinos** (`99l-vecinos.js`, `contenido/guion/encargos.json`): 6 historias de 3 pasos (Santi, Doña Luz, Cata, Don Efraín, Wílmar y Don Jairo), con pasos a pie o de noche, final, diario y logros «Buen vecino» y «El valle es mi barrio».
- **🧪 Modo prueba** (`99m-modo-prueba.js`, Más): partidas anotadas en el celular, sin nombres ni internet, con resumen y JSON para copiar, y carita opcional en los resultados.
- **Red de seguridad:** `.github/workflows/pruebas.yml` (la batería en cada push a `main` y a las ramas de las IA, y en los pull requests) y la regla en `CLAUDE.md`. Pruebas nuevas: Controles guarda y «lo que ve el jugador» en 17 modos.
- Claves nuevas del guardado, registradas: `encargos` (objeto) y `prueba` (objeto). Versión 3.3.0 (APK 30300).
- **Probado:** `node tools/build.js` y `node tests/run.js`: las 147 pruebas pasaron (sección V6 nueva).
- **Falta:** probar con personas reales (modo prueba), los encargos de los otros 9 vecinos, publicar desde un flujo con las pruebas en verde, las cámaras del 3D para Run 3D y la maqueta, y los trozos por partes o en un *worker*.
### 22-nov-2026 · v3.3.0 · Unión multi-IA (v3.2.0 + GPT-6 + MC 4.9.0) + 7 modos evolución, cámaras unificadas con Pixel WebGL y arcos de mentores (Gemini · Antigravity)
- **Unión completa sin conflictos:** `origin/ccr-6f184fb6-vtpkye` (`v3.2.0`: `99a–99h`, ⚙️ Flexibilidad y `99r` de OpenAI GPT-6) + `origin/main` (Motor City `4.9.0 «Realismo»` en `motor-city/`) + zona aditiva `99n–99q` de Gemini (Antigravity).
- **Arreglos quirúrgicos pendientes resueltos:** `Snd.vehSfx` reparado y `Art.vehSideRider` para los 7 vehículos (`92-vehiculos.js`); salto habilitado en Panorámica 2D para los 7 vehículos no-camión (`75-graficos.js`); caché Z ~15× más rápida en `CarreraCiclovia.render` (`92-ciclovia.js`); **unificación 100 % de los 9 mentores de `contenido/guion/trama_valle.json` con `CAST`** (pendiente § 6.2 de `docs/archivo/REVOLUCION-2.1.md`); WCAG 2.2 AA (`lang="es-CO"`, ARIA, `≥44px`, `100dvh`, `prefers-reduced-motion`, paisaje `860×412`); redondeo coherente en la espera WebRTC (`tests/run.js:469`).
- **Controles, Infinity Games y Turno Roguelite (`99n-controles-liberado.js`):** puente `JE.acelFijo` → `#bCrucero` (`99a`, sin duplicar botón) con atajos `E`/`Shift` e imán vial suave, giro ágil del camión, `×2 Turbo`, cortesía 0,85 s en Anfitrión/Apoyo, los 16 capítulos de *Un día del valle* probables al toque (conservando `.lock`), **«↻ Reintentar ya» (<1 s)**, los **5 modos estilo Infinity Games** (`traffix`, `despacho`, `maquinista`, `circuito`, `moravia`) y **🎲 Turno Roguelite** (`roguelite`, estilo *Soul Knight*).
- **Cámaras unificadas + Pixel World sobre WebGL + Maqueta 2:1 (`99o-mundo3d-camaras.js`):** director `JE.vistas` (`#camPop`, icono SVG blanco, teclas `1–6`, `7`/`K`, `V`) armonizado con el WebGL real `JE.mundo3d` (`99d`+`99f`) + respaldo Canvas 2D + **manubrio/canasta EnCicla o cabina en 1.ª persona** sobre `#gl3d` + sol/luna atmosférica + **Pixel World combinable sobre WebGL** (`body.pixel3d`) + **Maqueta 2:1 en vivo** sobre el mapa único.
- **6 modos bandera solicitados (`99p-ciclovia-skate-runner.js`):** **🏆 Copa del Valle** (*Super Arcade Racing*, 3 circuitos callejeros reales, rivales IA, rebufo y banderas en el valle), **🍔 Domicilio Sostenible** (*Crazy Taxi / Parcel Corps*), **📡 Monitoreo 911** (*911 Operator / CityRT*), **🏙️ El Planeador** (*Cities: Skylines / Townscaper*), **🚇 Metro 2D Lateral** (*Tiny Rails* por la Línea A) y **🌅 Bajada por Las Palmas** (*Alto's Odyssey* + Ley 1811), + 5 skateparks físicos abiertos + respeto de `JE.cicloGeoGPT6` (`99r`).
- **Mundo abierto RPG armonizado (`99q-mundo-vivo-rpg.js`):** **Hub «🗺️ Valle Vivo»** con **24 actividades** jugables desde Modo Libre con regreso exacto, **reputación por 6 comunas**, **6 arcos encadenados de 3 encargos con mentores `CAST`**, subtramas cercanas, clave única `rpg` registrada en `Save.registrar` y escritura directa en `JE.diario` (`99h`).
- **Probado:** `node tools/build.js` (`5.483 KB`), `node tests/prueba-gpt6-ciclorrutas.mjs` (`OK`), `node tools/auditoria-mapa.js` (`OK`), `node tests/run.js` (**TODAS LAS PRUEBAS PASARON**, 30/30 claves del guardado, V–V5 y WebRTC en verde) y `node tests/auditoria-antigravity.js` (**100 % EN VERDE**, 12 capturas revisadas en `412×860`, `860×412` y `1280×800`, 0 errores).
- **Documento:** **`docs/archivo/EVOLUCION-Y-AUDITORIA-JUEGA-ENCICLA-GEMINI-ANTIGRAVITY.md`**. **Falta:** § 6 del documento (trozos en *worker* `OffscreenCanvas`, sombreador ligero inspirado en MC 4.9, Parapente San Félix, fantasmas QR y prueba táctil en teléfono físico Android antes de desplegar `gh-pages`).

### 22-nov-2026 · v3.2.0 · «Retoma, continúa y termina»: modos pulidos, transporte en 3D, freerun de la Comuna 13 y el valle que recuerda (Claude)
- **Unión:** la 3.1.0 de la otra sesión de Claude (⚙️ Flexibilidad, Motor City 4.7 y 4.8) y la auditoría de GPT‑6. Arreglado lo que traía la unión: en Controles, tocar una opción **no guardaba** (un comentario a mitad de línea apagaba `Save.save()` en `81-controles.js`).
- **Modos a medias** (`99e-pulido.js`):
  - Run 3D del menú: las hojas no sumaban (★ 0); ahora suman y hay una fila de hojas de salida; las teclas funcionan (llegaban como evento);
  - turnos de varias fases: los puntos del minijuego de una fase se perdían (Bodega: ★ 0 con 83 puntos);
  - Bodega en vertical: estante bajo el título, la caja que revisas en grande, pasos 1‑2‑3‑4 y piso con demarcación;
  - el aviso de la cámara ya no tapa los minijuegos (`88-camara.js`) y el barrio del corredor de Run 3D se busca con px del mundo.
- **Transporte en el mundo 3D** (`99f-mundo3d-transporte.js`): viaducto con columnas en T, estaciones elevadas con su cubierta y su edificio de acceso, puentes, trenes, tranvía, Metroplús y metrocables (torres, estaciones y cabinas). Carros y jugador encima de los puentes. **Ventanas** en las fachadas que de noche se prenden (sombreador). Sombras: las que el arte 2D hornea en el piso.
- **🧗 Freerun en la Comuna 13** (`99g-freerun.js`): carrera lateral en pixel por escaleras eléctricas, techos y callejones hasta el mirador; en el menú (3 niveles) y en el valle. **Trucos con gesto** (← → ↑ ↓ y círculo) en el freerun y en la carrera de la ciclorruta.
- **El valle que recuerda** (`99h-valle-vivo.js`): 📸 14 radares de ciclorruta con récord, 🛹 saltos con récord, 💪 habilidades que suben al usarlas (Pedaleo, Resistencia, Equilibrio, Conocer el valle), 📔 diario automático (Más → «Mi diario y habilidades») y 🔭 5 miradores con la cámara 3D girando sobre la ciudad viva. Claves nuevas del guardado, registradas: `habil` (objeto) y `diario` (lista).
- **Pruebas:** sección V5 de `tests/revolucion-encicla.js` (9 pruebas nuevas) y la auditoría de modos cuenta los puntos de los minijuegos.
- **Probado:** `node tools/build.js` y `node tests/run.js`: todas las pruebas pasaron; capturas en 412 × 860 del 3D (día y noche), el freerun, la Bodega, el mirador y el diario.
- **Documento:** `docs/archivo/INVESTIGACION-Y-PLAN-3.0-Claude.md`, § 0b. **Falta:** § 6 del documento (cámaras del 3D para Run 3D y la maqueta, trozos en un *worker*, lo 🔜 que queda y probar en un celular real).

### 22-nov-2026 · v3.1.0 · Unión, fluidez y ⚙️ Flexibilidad (Claude)
- **Unión:** la 3.0.0 de la otra sesión de Claude (`ccr-6f184fb6-vtpkye`) y la auditoría de GPT‑6 (`openai-gpt6/encicla-auditoria-20261122`), sin conflictos.
- **Pendiente 3 de GPT‑6:** el bucle de 60-ui avanza en subpasos de 50 ms (antes, un solo paso de hasta 200 ms).
- **⚙️ Flexibilidad** (Más → ⚙️ Flexibilidad y la pausa → Controles):
  - nuevos: 🎯 giro (suave, normal, rápido), 🚲 velocidad de la cicla (×0,8 a ×1,5) y ⏫ pedaleo fijo al empezar;
  - ya estaban: lado y tamaño del joystick, tipo de control y vibración.
  Solo cambian lo de quien juega: el bot y las pruebas siguen iguales.
- **Motor:** `motor-city/` 4.8.0 como referencia (`docs/archivo/INFORME-MOTOR-CITY-4.6.md`, apartado 4.8).
- **Probado:** `node tools/build.js` y `node tests/run.js`: todas las pruebas pasaron.
- **Falta:** portar el 🚀 Ir del mapa y la pantalla en mitades del motor si el autor lo pide.

### 22-nov-2026 · v3.0.0 · Ronda 3.0 de Claude: arreglar lo roto, todo liberado, módulos en el valle y un solo mundo 3D
Pedido del autor a tres IA a la vez (cada una con su documento): revisar, compararlo con los mejores juegos, investigar y planear; arreglar los modos rotos, lentos o engorrosos; liberar todo; llevar cada módulo al mundo abierto; carrera sin fin en ciclovías con giros, angostos y trucos; un solo mundo 3D. Documento: **`docs/archivo/INVESTIGACION-Y-PLAN-3.0-Claude.md`**.
1. **Auditoría medida** (`tests/auditoria-modos.js`, CPU 4×): la bici iba a 14 cuadros por segundo con picos de 165 ms y perdía hasta el 30 % del tiempo por el tope de 50 ms del paso.
2. **Fluidez** (`99a-fluidez.js`): subpasos de hasta 50 ms (el juego no va en cámara lenta en celulares lentos); trozos de ciudad por adelantado en el tiempo libre.
3. **⏫ Acelerador fijo** (tecla Q), como el de Motor City 4.6.1.
4. **Todo liberado** (oficios, turnos y tienda; interruptor 🔓 en Más).
5. **Carrera de la ciclorruta** a 34–65 km/h (antes 20 km/h al arrancar).
6. **Los oficios en el valle** (`99b-actividades.js`): en las estaciones y en Casa EnCicla, el mismo módulo del menú y «🚲 Volver al valle».
7. **Carrera con giros, tramos estrechos y zonas de trucos**; **zonas de trucos y parkour** en 7 plazas (`99c-trucos.js`).
8. **Un solo mundo 3D** (`99d-mundo3d.js`): tercera y primera persona sobre el mismo mapa (el piso es el arte 2D de los trozos; los edificios, los mismos lotes en volumen; árboles, carros y el ciclista), cámara que no se mete en los edificios y joystick según la cámara. Botón «3D» o tecla Y.
9. Unido Motor City 4.6.1 (rama de la IA del motor) a esta rama.
**Probado:** `node tools/build.js` y `node tests/run.js` (sección V4 nueva, todo en verde); capturas en 412 × 860 del 3D, la carrera y los trucos.
**Falta:** el documento, § 6.

### 21-nov-2026 · v2.1.0 · La revolución con Motor City 4.5 (Claude)
Pedido del autor: «comprende todo, el motor, las ideas y sugerencias, y ahora sí revoluciona el videojuego»; luego: «mejora los iconos y la información en pantalla (tapan el juego; el tamaño solo es grande o enorme)» y «usa El Metro para terminar las estaciones del metro, metrocable, tranvía, tren, Metroplús, las líneas alternativas y los alimentadores». El juego sigue con su Motor del Valle; del motor 4.5 se portó lo que sirve (manera A y B del informe). Detalle: **`docs/archivo/REVOLUCION-2.1.md`**.
1. **Manejo (lo más importante):** choque que **desliza** a lo largo de la pared (normal por 8 puntos; el golpe quita según impacto² y el roce sigue suave), **se desatasca** sola, **asistencia** que mira adelante y evita la pared (interruptor 🛞 en Más y en la pausa; el bot no la usa), giro amortiguado, **bordillo** con tumbo, polvo en pasto y tierra, salpicaduras con lluvia y **marca de frenada**. Contra el manejo de antes (`ab.js`): a 15° +15 %, a 30° +39 %, a 45° +44 % y en pared diagonal +38 % de avance; de frente sigue frenando (`30-ride.js` `mover`, `98q-manejo.js`).
2. **HUD según el contexto:** de 8 botones de 68 px a 3 (la acción del momento con pulso, el timbre y «⋯ Más» con la bandeja); el consejo del modo libre va arriba a la izquierda (`98r-hud.js`).
3. **Cuatro tamaños** de textos y botones (Pequeño, Mediano —el nuevo de siempre—, Normal y Grande), en Más y en la pausa; escalan HUD, botones, avisos, minimapa, sello y tarjetas. **Iconos vectoriales** nítidos en las acciones. Los avisos son compactos (3 líneas) y lo que dice un personaje va a su tarjeta con cara (`98y-tamano.js`).
4. **Lectura cenital (a la manera de *Hunter Assassin*):** halo del ciclista, cono de luz que se corta en los edificios (de noche, el farol), estaciones cercanas que respiran y la bici parqueada que late (`98s-lectura.js`).
5. **Efectos para todo público:** polvo, chispas (el camión), pedazos, hojas, gotas, aros y marcas, sin explosiones (`98p-efectos.js`).
6. **Rostros de Motor City** (`98t-rostros.js`, manera B) y **una cara por persona** en historias, tutor, «Un día del valle», Personajes (ahora con los 15 vecinos de la trama) y la tarjeta de charla (`98u-caras.js`). Rosalba y la gente de El Metro, como en su biblia de estilo.
7. **Árboles con lógica:** 70 de 23.404 árboles de avenida caían en canchas, pistas o piscinas; ahora 0 (`75-graficos.js`).
8. **Registro de claves del guardado** (`Save.CLAVES`, `Save.registrar`, `Save.revisarClaves`; TAREAS 10) con prueba al final de la batería (`98v-claves.js`). El guardado sigue siendo `juegaencicla.v1`.
9. **Ruta a Guatapé en bici** (C‑E40): 3 tramos de 4 km por el embalse (El Peñol → Mirador, Mirador → La Piedra, La Piedra → Guatapé) en carretera pseudo‑3D, física con unidades reales (30 km/h en plano, 11 en subida del 6 %, 55 bajando), agua que se gasta, 6 fondas con «lo que todos saben» y «lo poco conocido» (datos con fuente), letreros de km, la Piedra que crece, la orilla de 1,5 m (Ley 1811), chivas, vacas, lanchas y el malecón con zócalos. En el menú y en el Taller del modo libre; 2 logros (`98w-guatape.js`).
10. **La red completa de El Metro:** los **15 alimentadores** con su recorrido por las calles, 84 paraderos con su código y buses que paran; el **Metro de la 80** (en obra: vallas y conos en sus estaciones), el **Tren del Río** y el **cable a San Antonio de Prado** (proyectos) punteados en el mapa grande; las escaleras de la Comuna 13; y el dato de cada estación al detenerse junto a ella (`tools/red_metro.js` → `src/data/red_metro.json`, `98x-red.js`). Metro, tranvía, 6 cables y Metroplús 1, 2 y O ya estaban.
11. **Arreglos:** los botones de la bandeja apuntaban a una acción inexistente (`data-i = -1`); ahora tienen prueba que los toca.
**Probado:** `node tools/build.js` y `node tests/run.js` (nuevas secciones V, V2 y V3 en `tests/revolucion-encicla.js` y las claves del guardado al final); capturas en 412 × 860.
**Falta:** ver `docs/archivo/REVOLUCION-2.1.md` § 6 (probar en un celular real, la incoherencia de oficios entre mentores y trama, publicar).


### 21-nov-2026 · Motor City 4.6.0 en `motor-city/` e informe (Claude)
- El motor y El Metro copiaron el manejo y el mapa de EnCicla (pedido del autor: «básate en EnCicla, que es fluido»). `motor-city/` pasó a 4.6.0; el juego no cambió (sigue con su Motor del Valle; APK 2.0.1).
- Informe para la IA que siga: `docs/archivo/INFORME-MOTOR-CITY-4.6.md`.

### 21-nov-2026 · Motor City 4.5.0 en `motor-city/` e informe para la IA que siga (Claude)
- **El autor decidió:** el juego **sigue con su Motor del Valle**; Motor City se comparte como referencia. Todo lo que cambió, mejoró, falta auditar y les toca, y cómo usar el motor sin dejar el propio: **`docs/archivo/INFORME-MOTOR-CITY-4.5.md`**.
- **La prueba de WebRTC** ya no espera tiempos fijos: espera a que el invitado 2 vea a los otros dos y sus posiciones nuevas.
- **Publicado:** `main` al día con la rama de Claude y `gh-pages` con el `dist/web/` nuevo, **conservando `/metro/` y `descargas/`**.
- **Probado:** `node tools/build.js` y `node tests/run.js` en verde.
- **Falta:** ver el informe, § 4 y § 5.



### 21-nov-2026 · Los arreglos de Codex, hechos por Claude
- Codex describió estos arreglos y nunca los subió. El autor pidió resolverlos. Cada uno se reprodujo y quedó con su prueba en `tests/regresion-encicla.js`, que se llama desde `tests/run.js`.
  1. **Bici prestada:**
     - antes, al cambiar de la bici de EnCicla a otro vehículo, la bici quedaba guardada aparte; no contaba como abandonada y se podía volver a montar desde cualquier lugar;
     - ahora queda parqueada en la vía y para montarla hay que volver hasta ella.
  2. **Acceso sin aparcamiento:** a pie y sin bici parqueada, «Ir a la bici» rompía el juego. Ahora ese botón no sale.
  3. **Gasto de la eléctrica:** la eléctrica es `bike` con `R.ebike` y gastaba como una bici normal. Ahora gasta 0,12 contra 1,85 en la misma subida (`69-libre.js`).
  4. **Montar:** subirse a la bici a pie ahora avisa el evento «montar» de los boletos de Rosalba.
  5. **Hojas de la trama:**
     - los premios iban a `Save.data.leaves` y la tienda lee `stats.leaves` (`93-trama.js`);
     - las hojas viejas se migran al cargar o importar la partida.
- **Archivos:** `src/js/98o-arreglos.js` (aditivo) y los cambios de una línea en `69-libre.js` y `93-trama.js`.
- **`MC.Calendario.pascua`:** no se cambió. `Cal.easter` es el mismo algoritmo y meter todo el motor en este juego sumaría casi 900 KB.
- **Probado:** `node tools/build.js` y `node tests/run.js`, todas en verde.

### 21-nov-2026 · Mundo abierto primero (Claude, a partir de la auditoría G‑H28 de Antigravity)
- **Regla del autor:** mundo abierto desde el principio; el tutorial y la historia son opcionales.
- **`src/js/98n-abierto.js`**, aditivo (envuelve `UI.init`):
  - **▶ Jugar entra directo al modo libre**, pedaleando por el valle: 1 toque y 0,3 s. Antes había 4 toques o más: «BIENVENIDA 1 DE 4» y luego «Crea tu personaje»;
  - sale con bici de EnCicla si el sistema está abierto; si no, o si hay suspensión, con la bici propia;
  - el botón nuevo **«🏆 Oficios y modos»** lleva al escalafón (los 11 oficios), y ahí siguen la bienvenida y el personaje. Todo es opcional.
- **`tests/run.js`:** comprueba el toque directo; el flujo bienvenida → personaje → escalafón ahora se prueba desde «🏆 Oficios y modos». `tests/verify-live.js` usa ese botón si existe.
- **Probado:** `node tools/build.js` y `node tests/run.js`, todas en verde.

### 21-nov-2026 · Motor City 4.2.0 en `motor-city/` (Claude)
- Llegó el motor 4.2:
  - recorte por región en el 3D (niebla y cono de visión);
  - carros de la IA que no se trancan en el borde de la calle;
  - el vuelo Voxel Space sin pausa;
  - las entregas de ChatGPT (MC4 por capas) y de Antigravity unidas.
- Probado: `node tools/build.js` y `node tests/run.js`.

### 21-nov-2026 · Motor City 4.1.0 en `motor-city/` (Claude)
- Llegó el motor 4.1. Trae técnicas de motores clásicos, rehechas desde cero:
  - 🏁 Arcade (la carretera de OutRun);
  - ⛰️ Vuelo (el Voxel Space de Comanche);
  - la gema y el ruido de Thief;
  - el DDA de Wolfenstein;
  - las semillas de Elite.

  Ver `motor-city/docs/INVESTIGACION-MOTORES-CLASICOS.md`. Las vistas nuevas están en `MC.VISTAS` por si este juego las quiere usar.
- **Regla nueva del autor:** mundo abierto desde el principio; el tutorial y la historia son opcionales y nunca bloquean (`motor-city/CONTEXTO-RELEVO.md` § 7). Gemini lo revisa en este juego (G‑H28).
- Probado: `node tools/build.js` y `node tests/run.js`.

### 21-nov-2026 · Motor City 4.0.3 en `motor-city/` y relevo de Codex (Claude)
- Llegó el motor 4.0.3, con las entregas de ChatGPT/Codex y de Gemini/Antigravity unidas. *Turno Cero* sigue aislado y no entra en este juego.
- Se unieron las fichas de coordinación de Codex y de Antigravity:
  - `coord/agentes/codex.json` y `coord/agentes/antigravity.json`;
  - los mensajes en `coord/buzon/`;
  - `docs/archivo/COORDINACION-IA.md`.
- **Ojo, Codex:** tus arreglos de código no están en GitHub; en `codex/encicla-motorcity` solo quedó tu ficha. Son estos:
  - bici prestada;
  - acceso sin aparcamiento;
  - gasto de la eléctrica;
  - montar rechazado;
  - migración de hojas de trama;
  - `MC.Calendario.pascua`;
  - `tests/regresion-encicla.js`.

  Vuelve a subirlos a tu rama. La lista exacta está en `motor-city/CONTEXTO-RELEVO.md` § 5, fila 11.
- Probado: `node tools/build.js` y `node tests/run.js`.

### 20-nov-2026 · Motor City 4.0.0 en `motor-city/`
- Llegó el motor 4.0. Trae:
  - el planeta (`MC.Planeta`);
  - la búsqueda 0–5 (`MC.Busqueda`);
  - el lector GLB (`MC.Modelos`);
  - los juegos con varios mundos.
- *Turno Cero*, el juego adulto de Motor City, queda aislado en `motor-city/juegos/getaway/` y no se mezcla con este juego. Manhattan no se copia aquí.
- `TAREAS-IA.md` tiene la nota de la 4.0 y un pedido adaptado a este juego.
- Pruebas en verde.

### 2026-11-04 · v0.1.0 · Primera versión jugable

**Qué cambió**
1. Estructura del proyecto (`src/`, `tools/`, `tests/`, `docs/`) y construcción a un único HTML offline y a una PWA.
2. Estilo "revista pixel" (EMSAY + Doc Element) con la paleta EnCicla y las fuentes embebidas del HTML de referencia.
3. Mapa estilizado del Valle de Aburrá: río, autopistas, metro A y B, ciclorrutas, comunas, 33 estaciones y 26 lugares con postal.
4. Los 9 oficios jugables con 3 turnos cada uno, metas, estrellas, escalafón, mejoras roguelite, novedades del día, ritmo tranquilo,
   reto del día y código de reto.
5. Guardado local, exportar/importar partidas (JSON), álbum de postales, historial, avatar, sonido y música 8 bits por código.
6. Bot de pruebas (dentro del juego en Ajustes > Diagnóstico y por línea de comandos).

**Qué se probó**
- Sintaxis OK. 54 y luego 100 partidas del bot sin fallas (conservación de bicis, sin NaN, todas terminan).
- Humo de interfaz completo y rendimiento con CPU 4x lenta (mediana de 16,7 ms por cuadro).

**Errores encontrados por el bot y corregidos**
- La ruta del camión partía de una casilla de estación no transitable.
- Inicios dentro de edificios.
- Bucle de choques (un carro detenido encima del camión).
- Atascos en esquinas (se añadió asistencia de esquinas).

**Qué falta:** feedback del equipo EnCicla, multijugador por red, APK firmado para Play Store.

### 2026-11-04 · v0.1.0 · Publicación y pulido

**Qué cambió**
- Publicado en GitHub Pages (rama `gh-pages`, solo `dist/web/`).
- Portada sin textos encimados, zoom del mapa adaptado a escritorio, ruta GPS más visible, flecha al objetivo fuera de la lista de metas,
  el primer usuario del Anfitrión llega enseguida.
- Ayuda contextual que no tapa los botones de los minijuegos y metas ocultas mientras hay tarjetas abiertas.

**Qué se probó**
- 100 partidas del bot y humo de interfaz.
- En el enlace publicado (`tests/verify-live.js`): carga sin errores, service worker activado, abre y se juega sin conexión,
  Chrome reporta 0 errores de instalabilidad y og:image, apple-touch-icon y manifest responden 200.

**Qué falta:** APK (en proceso con Capacitor), feedback del equipo EnCicla.

### 2026-11-04 · v0.1.0 · APK Android

**Qué cambió**
- Proyecto Capacitor 7 (`app/`) con íconos pixel, pantalla de inicio azul y pantalla completa.
- Flujo de GitHub Actions para compilar el APK.
- En la app, exportar abre un cuadro para copiar el respaldo y compartir abre WhatsApp.

**Qué se probó**
- `aapt2 badging`: paquete, etiqueta, versión y actividad correctos.
- El HTML dentro del APK es idéntico a `dist/juega-encicla.html`.
- 27 partidas del bot y humo de interfaz después del cambio.

**Qué falta:** probarlo en un celular real, firmar el APK de release para Play Store y recibir feedback de EnCicla.

### 2026-11-04 · v0.2.0 · Ciudad viva y multijugador

**Qué cambió**
1. Semáforos en los cruces de avenida con avenida: los carros paran y pasar en rojo resta puntos. Nueva meta en Usuario T2: "0 en rojo".
2. Racha de ciclorruta con bonos y líneas de velocidad, sello grande de revista al ganar una postal y confeti al aprobar.
3. Mano guía animada en los 9 oficios y la carrera: muestra qué tocar o hacia dónde arrastrar en los primeros turnos. Se puede apagar.
4. **Carrera de postales:** contra el bot (tranquilo, veloz, turbo) o contra un amigo en otro celular por WebRTC, con código compartible y sin servidor.
5. Los carros frenan detrás del jugador. El bot respeta los semáforos y cede a los carros que van en su mismo sentido.

**Qué se probó**
- 100 partidas del bot (ahora con Carrera) sin fallas.
- Humo de interfaz y rendimiento con CPU 4x lenta (mediana de 16,7 ms por cuadro).
- Sala WebRTC real entre dos páginas: códigos generados, ambas inician la carrera con la misma semilla y el invitado ve al anfitrión en tiempo real.

**Errores encontrados por el bot y corregidos**
- Bloqueo en cruces donde la ruta gira: el bot revisaba dos ejes del semáforo a la vez.
- El camión pasaba ~40 % del tiempo en semáforos: se dejaron solo en los cruces de avenida con avenida.
- Choques en cadena porque los carros se arrastraban hasta el camión, y bloqueo frente a frente entre carro y camión.

**Qué falta:** probar en celulares reales (en especial la sala entre redes distintas), código QR, salas de más de 2 jugadores y feedback de EnCicla.

### 2026-11-04 · v0.3.0 · Medellín viva, logros y accesibilidad

**Qué cambió**
1. Tranvía de Ayacucho (calle exclusiva, 6 estaciones, se mueve y puede chocarte) y Metrocable K, P, J y H con cabinas animadas sobre las comunas.
2. Peatones en aceras y plazas: si los atropellas pierdes puntos, y el timbre los aparta ("¡Gracias!").
3. Noche: faroles, estaciones iluminadas y luces de los carros.
4. 16 logros que se ven en la pestaña Partidas y aparecen en los resultados.
5. Introducción "¿Qué es EnCicla?" (4 páginas) al primer Jugar, y sección "Apoya la bici pública" con el sitio oficial.
6. Opción de letra grande, imagen de resultado para compartir (1080×1350, estilo revista) y mejoras en horizontal.

**Qué se probó**
- 100 partidas del bot, humo de interfaz (introducción, logros, tarjeta, letra grande y modales), multijugador entre dos páginas y CPU 4x lenta.
- Capturas en horizontal (844×390) de 6 modos.

**Qué falta:** probar en celulares reales, feedback de EnCicla y sonido ambiente diferente por zona.

### 2026-11-04 · v0.4.0 · De Caldas a Barbosa, Easter eggs y nuevos minijuegos

**Qué cambió**
1. **Mapa de Caldas a Barbosa** (según las capturas de la app oficial): 150×432 baldosas.
   - Al norte de Bello, corredor que gira al noreste con Copacabana, Girardota, Barbosa y campo entre pueblos.
   - Al sur: Envigado, Itagüí, Sabaneta, La Estrella y Caldas.
   - 106 estaciones con nombres de barrio en 10 municipios.
   - 12 lugares nuevos, entre ellos el Alto de San Miguel (nacimiento del río), Quitasol, Fabricato, Ditaires y Otraparte.
   - La línea A del metro termina en Niquía.
2. **Minijuegos nuevos inspirados en tus referencias:**
   - Circuito (Infinity Loop) y Señal láser (Laser) en Técnico.
   - Semaforero (Traffix) en los avisos del Supervisor.
   - Desvíos (Package Inc) en Bodega T3.
   - Maquinista (Railways/Tiny Rails), como Easter egg.
   - Laberinto de Moravia, como Easter egg.
3. **Easter eggs:**
   - El Metro secreto ("Próximamente: Juega Metro").
   - El laberinto de Moravia.
   - La bici dorada (7 toques al título o código Konami).
   - La postal secreta de las Tres Cruces.
   - 5 logros nuevos, 3 de ellos secretos.
4. **Multijugador:** salas de hasta 4 jugadores (estrella con reenvío), invitación con **código QR** y escáner con la cámara (cuando el equipo lo permite).
5. Monitoreo por zona con vista recortada, minimapa tipo radar y sub-zonas para que el mapa grande no alargue los turnos.
6. **Ciclovía** con avenidas cerradas y conos, y **Feria de las Flores** con silleteros.
7. **Play Store y página oficial:**
   - `landing/pagina.html` y `privacidad.html`, con APK descargable en `descargas/`.
   - Guía `docs/PLAY_STORE.md`, imágenes de tienda (`tools/store.js`) y firma de release.
   - Permiso de cámara (QR) y versionCode 400.

**Qué se probó**
- Integridad del mapa: 106 estaciones y 38 lugares alcanzables en bici; todas las estaciones al alcance del camión.
- Los 6 minijuegos nuevos completos con el bot.
- 100 partidas del bot.
- Sala de 3 dispositivos (anfitrión y 2 invitados) en la que el invitado 2 ve al anfitrión y al invitado 1.
- QR verificado en las versiones 1 a 40 (idéntico a la referencia Nayuki, leído por zxing y OpenCV).

**Errores encontrados y corregidos**
- La plaza de Girardota cortaba la avenida y el camión no llegaba.
- El camión se atascaba en pasos de 1 baldosa: se redujo su radio de colisión.
- Todos los invitados quedaban con id 0 y el reenvío fallaba.
- La línea A del metro llegaba hasta Barbosa.

**Qué falta:**
- La lista oficial de estaciones por zona (el usuario la ofreció) para reemplazar los nombres aproximados.
- La leyenda de colores de los pines de la app oficial.
- Pruebas en celulares reales y el permiso escrito de EnCicla para publicar.

### 2026-11-04 · v0.4.1 · Mapa ampliado ×1.35

**Qué cambió**
- El mapa pasó de 150×432 a 203×583 baldosas: más cuadras, más laderas y comunas más anchas, y una avenida nueva (Carrera 30).
  Ahora hay 68 cruces con semáforo.
- Escala parametrizada (`SC`, `X()`, `Y()`, `snapRow`, `snapCol`, `fitLM`): el mapa se puede agrandar o achicar cambiando un solo número.
- Las distancias y tiempos de los oficios se ajustaron a la escala.
  - Metas de Balance (4/5/6 órdenes) y Supervisor (4/6/7 avisos).
  - Servicio de Monitoreo 70/80/85 %.

**Qué se probó**
- 106 estaciones y 38 lugares alcanzables, y el camión llega a todas.
- 100 partidas del bot, sala de 3 dispositivos y CPU 4x lenta (mediana de 16,7 ms).

**Errores encontrados y corregidos**
- Madera quedó dentro del río y Barbosa Norte en el borde del mapa: se reubicaron.

### 2026-11-05 · v0.5.0 · Más valle, ropa por logros, sonido ambiente y carnet

**Qué cambió**
1. Siete lugares nuevos con postal (45 en total): Comuna 13, Biblioteca España, Palacio de la Cultura, Catedral, Parque Norte,
   Unidad Deportiva de Belén y Casa de la Memoria.
2. Siete prendas que se ganan con logros (uniforme EnCicla, camiseta dorada y silletera, y cascos dorado, del Metro, cono y todero).
   Salen con candado en Mi ciclista y los resultados avisan cuando ganas una.
3. Sonido ambiente según la zona: pájaros en parques de día, grillos de noche, campana del tranvía, paso del metro y el río.
4. Carnet EnCicla en Partidas: tu cargo más alto, nivel, km, logros y el récord y estrellas de cada oficio.

**Qué se probó**
- 106 estaciones y 45 lugares alcanzables, y el camión llega a todas las estaciones.
- 100 partidas del bot, humo de interfaz, CPU 4x lenta (mediana de 16,7 ms) y sala de 3 dispositivos.
- Las prendas bloqueadas no se pueden elegir y avisan qué logro falta.

**Qué falta:** la lista oficial de estaciones por zona, la leyenda de colores de los pines y las pruebas en celulares reales.

### 2026-11-10 · v0.6.0 · Tienda, temporadas, historia y turno en equipo

**Qué cambió**
1. **Tienda con hojas verdes:** colores de bici, timbres (corneta, campanita, pato), camisetas y cascos. Cada estrella da 2 hojas.
2. **Clima por temporada** según el mes real: más aguaceros en las dos épocas de lluvias, chubascos que llegan en pleno turno,
   Feria de las Flores en agosto y Alumbrados con luces en el río en diciembre.
3. **Historia de 27 capítulos:** un mentor por oficio te habla antes y después de cada turno, de Doña Luz a la Gran Rodada. Se relee en Más.
4. **Turno en equipo (cooperativo en red):** quien crea la sala dirige desde Monitoreo y hasta 3 amigos manejan los camiones.
5. Tres logros nuevos (24 en total) y cinco datos nuevos en «¿Sabías que?».
6. **El cartel de ayuda ya no tapa el juego** (pedido del usuario): en el mapa es una franja pequeña abajo a la izquierda,
   se quita solo tras el tiempo de lectura, vuelve si te equivocas y también se lee en el menú de pausa.

**Qué se probó**
- 100 partidas del bot (con Alumbrados y chubascos), humo de interfaz y CPU 4x lenta.
- Sala de 3 dispositivos: carrera y turno en equipo. La orden llega solo al conductor elegido, el camión entrega y recarga
  sin perder bicis, el otro conductor ve el estado y el turno termina en los 3.

**Errores encontrados y corregidos**
- Los silleteros de la Feria de las Flores no aparecían.
- El briefing mostraba un aviso del turno antes de empezar.
- Un invitado que seguía en carrera no recibía el inicio de la partida siguiente.

**Qué falta:** la lista oficial de estaciones por zona, la leyenda de colores de los pines y las pruebas en celulares reales.

### 2026-11-12 · v0.7.0 · EnCicla real: mapa del valle, oficios reales y tu personaje

**Qué cambió**
1. **Mapa real del Valle de Aburrá** de Caldas a Barbosa con datos abiertos (OpenStreetMap vía Overture, relieve SRTM): calles reales, 71 km de ciclorrutas,
   río y quebradas, parques, los 10 municipios, Metro A y B y Tranvía siguiendo su trazado, 758 semáforos y 128 estaciones con coordenadas reales.
2. **Relieve:** sombras y curvas de nivel; las subidas frenan, las bajadas aceleran (y hay que frenar), y el corredor eléctrico ayuda a subir.
3. **Gráficos sin temblor:** cámara continua y objetos en movimiento dibujados a resolución de pantalla (giran suave en diagonal).
4. **Oficios con los turnos reales:** anfitrión (apertura/cierre, sillín a la medida), apoyo con las 10 zonas, supervisor con tulas, técnico con power banks,
   bodega en 4 pasos y entrega al taller, mecánico (reparación y ensamble), balance (tulas, camión de 40, parqueadero) y monitoreo (inventario cada hora y atención al cliente).
5. **Crea tu personaje** al empezar (peinados, pelo, barba, gafas, ropa, zapatos), **ranking** con rangos, **personajes** y **3 tipos de control** (joystick flotante, fijo o flechas).

**Qué se probó**
- 128 estaciones y 45 lugares alcanzables en bici y en camión; zonas del Apoyo con sus cantidades exactas; mapa cargado en ~0,2 s.
- 100 partidas del bot con los turnos reales, humo de interfaz (creador, ranking, personajes), CPU 4x lenta y la sala de 3 dispositivos (carrera y equipo).

**Errores encontrados y corregidos**
- Las calles quedaban demasiado anchas (casilla de 20 m): se adelgazó la red y el asfalto se dibuja de 10 m.
- La primera fase de cada turno arrancaba a las 6:00 y todo salía tarde; un turno de supervisor no terminaba; dos minijuegos no cerraban con el bot.

**Qué falta:** la lista oficial de estaciones, horarios por confirmar (Monitoreo, Balance T2/T3), ubicación real de la bodega y el taller, y la trama de los personajes.

### 2026-11-12 · v0.8.0 · Ciudad con espacio, gente, equilibrio y música interactiva

**Qué cambió**
1. **Calles con más espacio y redondeadas:** el mundo se dibuja al doble (16 px por casilla de 20 m). Hay andenes, sardineles y esquinas curvas, y el ciclista ya cabe en proporción.
2. **Ciudad viva:** motos, camiones, buses, taxis, ciclistas en las ciclorrutas y peatones.
3. **Modo libre a pie:** te bajas de la bici, caminas por donde quieras y vuelves a subirte.
4. **Bajar y organizar bicis con equilibrio:** el carro parquea lejos de la estación; se llevan 1 o 2 bicis sin dejarlas caer (Balance y Anfitrión).
5. **Pantalla ordenada:** nada se tapa; las metas y los avisos duran poco, y los controles van a la derecha.
6. **Música interactiva:** cambia con la velocidad, la racha, las subidas, la noche y el apuro; las hojas y el timbre suenan en el tono.

**Qué se probó**
- 100 partidas del bot y humo de interfaz.
- Prueba nueva sin encimados en 5 pantallas, caminar, descarga con equilibrio y música que reacciona.
- CPU 4x lenta y la sala de 3 dispositivos.

**Qué falta:** la lista oficial de estaciones, la confirmación de horarios y de la ubicación de bodega y taller, y la trama de los personajes.

### 2026-11-12 · v0.9.0 · El juego sabe qué día es y el modo libre tiene vida propia

**Qué cambió**
1. **Fecha real:** festivos de Colombia, horario de EnCicla según el día y ciclovía los domingos y festivos.
2. **Fiestas automáticas:** Navidad, Velitas, Halloween, Flores, Fiesta del Libro, Independencia y más. Cada una trae colores, decoración del mapa, música, misión y regalo.
3. **Creador:** pestaña Tú (edad, municipio, colegio, universidad, trabajo), contextura y estatura, y bici a la medida.
4. **Modo libre:** misiones del día según tu vida, con animación de clase, trabajo o colegio; carrera de la ciclovía; energía y bancas; fotos para el álbum; mentores con habilidades; el timbre saluda.
5. **Colores:** uniforme y bicis de EnCicla en verde, azul oscuro y blanco; en el modo libre te vistes como quieras y tu bici propia es del color que elijas.

**Qué se probó:** 100 partidas del bot, humo de interfaz, sin encimados, la prueba nueva 3c (calendario, misiones, carrera, colores y creador), rendimiento y la sala de 3 dispositivos.

**Qué falta:** confirmar con EnCicla los horarios por día, la lista oficial de estaciones y la ubicación de bodega y taller.

### 2026-11-12 · v0.10.0 · Oficios nuevos, gráficos, vistas, música por estilos y mundo libre en red

**Qué cambió**
1. **Oficios nuevos:** Pausas Activas, con un minijuego de ejercicios al ritmo de la música, y Rescate, donde se lleva una bici con una mano manteniendo el equilibrio. El técnico tiene tres minijuegos nuevos.
2. **Tutorial opcional:** un compañero de cada oficio te acompaña en el turno. Los mentores se retiraron.
3. **Corredores eléctricos reales:** son tres, con servicio hasta las 7 p. m. Las estaciones solo eléctricas cierran a las 8 p. m.
4. **Gráficos:** modos pixel, híbrido y dibujado 2D, más la vista panorámica de plataformas.
5. **Música:** cuatro estilos (jazz, lo-fi, soft rock y electrónica), en modo automático o a elección.
6. **Modo libre:** dura 24 horas y se puede jugar en red, por LAN o zona Wi-Fi sin internet, o por internet con el celular como servidor. Incluye competencias personalizadas.
7. **Presentación profesional:** sin secciones de revista, con créditos de OneZero y sin datos sin fuente.

**Qué se probó:** 100 partidas del bot con los 11 oficios, la interfaz, que no haya elementos encimados, el calendario, gráficos y vistas, la música, los corredores, el tutorial, el rendimiento y la red con 3 dispositivos, incluida «La lleva».

**Qué falta:** la lista oficial de estaciones con su dificultad por turno, el organigrama y los horarios por oficio, las zonas y el personal, las festividades de EnCicla y las cantidades del sistema.

### 2026-11-13 · v1.0.0 · Versión piloto

**Qué cambió**
1. **Calles rectas y continuas:** la red real se convierte en tramos rectos al cargar, sin escalones. Se unen las calles y las ciclorrutas sueltas.
2. **Ciudad 3D:** edificios con volumen y perspectiva, andenes, cebras, árboles y sombras; cámara más cercana y calles anchas.
3. **NPC con rutas:** ciclistas y peatones recorren toda la ciudad hacia un destino y respetan los semáforos.
4. **Mapa grande interactivo:** se mueve y se acerca, muestra referencias (municipios, metro, lugares y estaciones) y permite marcar un destino.
5. **Interfaz limpia:** letra nueva, poco texto, avisos breves al frente y nada encimado.
6. **Piloto:** modo daltonismo, retos con QR, escenas de la historia y Bluetooth en la app de Android.

**Qué falta:** los datos oficiales que llegarán del equipo de EnCicla.

### 2026-11-13 · v1.0.1 · Controles y horario

1. **Controles siempre disponibles:** si salías del juego con el mapa grande abierto, la siguiente partida quedaba sin controles. Ya no pasa, y el joystick se ve siempre abajo a la derecha.
2. **Horario real:** de lunes a viernes se presta hasta las 8:59 p. m. y se reciben bicis hasta las 10 p. m.
3. **Pruebas nuevas:** controles después de salir con el mapa abierto, y hora límite de préstamo.

### 2026-11-13 · v1.0.2 · Limpieza, accesos rápidos, creador y sábado

1. **Modo Limpieza:** la brigada mensual (dos supervisores y el anfitrión) limpia el habitáculo con escoba, trapero, paño y bolsa.
2. **Accesos rápidos en el inicio:** Mi ciclista, Historia, Personajes, Ranking, Amigos y Retos.
3. **Creador obligatorio:** sin personaje se abre al empezar. El APK ya no restaura datos viejos al reinstalar.
4. **Sábado:** se presta de 6:30 a. m. a 6:59 p. m. y se recibe hasta las 8 p. m.
   - Anfitriones de 6:00 a. m. a 1:30 p. m. y de 1:00 a 8:30 p. m.
   - Supervisores, una hora antes y media hora después.

### 2026-11-14 · v1.0.3 · Domingos y festivos

1. **Horario:** de 8 a. m. a 4 p. m., solo con estaciones automáticas, porque los anfitriones descansan.
2. **En el juego:** el Usuario y el modo libre prestan y devuelven solo en automáticas, y las manuales se ven cerradas en el mapa.
3. **Ficha del anfitrión:** ese día avisa que el turno se juega con el horario de entre semana.

### 2026-11-14 · v1.0.4 · Panel de controles

1. **Panel de controles en la pausa y en Más:**
   - Tipo: joystick fijo, arrastrar, flechas o inclinar el celular, con recalibración.
   - Lado: izquierdo o derecho.
   - Tamaño: pequeño, normal o grande.
   - Vibración.
2. **Control a la izquierda:** la lista de tareas se corre para no quedar tapada.

### 2026-11-14 · v1.0.5 · Préstamo EnCicla en el modo libre

1. **Bici de EnCicla:** el reloj va más lento, hay que renovar cada hora en una estación y se respeta el horario. Con bici propia, el modo libre es de 24 horas.
2. **Tolerancia:** 10 strikes para renovar tarde. Sin strikes, suspensiones de 3 a 60 días.
3. **Bici abandonada:** la pueden reportar, y el reporte negativo no se quita.

### 2026-11-14 · v1.0.6 · Cuarto corredor eléctrico

1. **Pascual Bravo – Hospital Pablo Tobón Uribe:** Pascual Bravo es estación mixta y el Hospital Pablo Tobón Uribe solo presta eléctricas. Las ubicaciones son aproximadas.

### 2026-11-17 · v1.0.6 · Documento único para las IA de arte e historia

1. **`docs/archivo/IA-ENCICLA.md`:** encargos de arte e historia para la próxima gran versión, con el formato del documento de *El Metro*.
   - Protocolo de 7 pasos, cuestionario y lista de control.
   - Roles: Gemini (G), ChatGPT (C) y Guionista (H). Biblia de estilo, reparto con descripciones para los prompts y prompts listos.
   - Historia “Un día del valle” (16 capítulos) y los 15 años de EnCicla.
   - Datos reales: horarios, préstamo, corredores eléctricos, los 22 turnos, fiestas e historia con fuentes.
2. **Entregas:** cada IA entrega un documento con todo su trabajo en tres versiones: PDF maestro, MD con el código de las imágenes y ZIP con las imágenes y el PDF. ChatGPT consolida todo al final (C-99).
3. **`tools/armar_entrega.py`:** arma las tres versiones y reconstruye las imágenes desde el MD, verificando el SHA-256. Probado con reportlab y con Pillow, y con el MD dividido en partes.
4. **Huevos de pascua de *El Metro*:** personajes, frases, capítulos, logros, colores de líneas y fechas guardados, más 16 ideas y el objeto `METRO_EGG`.
5. **`tools/todo-ia.js`:** `build.js` compila `dist/ENCICLA-TODO.md` con los anexos (historia actual, guía y bitácora).
6. Descripción para compartir y gráfico de la tienda: “12 oficios”, en vez de “9 oficios, 27 turnos”.

### 2026-11-17 · v1.1.0 · Guion de las IA, Un día del valle y mapa pulido

1. **Entrega C-99 revisada** (`docs/archivo/AUDITORIA-C99.md`):
   - 292 PNG reconstruidos con SHA-256 idéntico y archivados en `arte/entregas/2026-11-17-c99/`.
   - Son bocetos generados con código y no superan el dibujo actual: no entran al juego.
   - El guion sí entra, curado en `contenido/guion/`.
2. **Un día del valle:** historia principal de 16 capítulos, de las tulas de las 4 a. m. al cierre de las 10 p. m., con turnos reales y el epílogo de los 15 años de EnCicla.
3. **La ciudad habla:** los peatones dicen frases según la hora, la lluvia, la fiesta, la ciclovía y las estaciones.
4. **Tutor y fiestas:** consejo en la ficha de cada turno y saludo de fiesta en el modo libre.
5. **El Metro:**
   - Rosalba en Niquía antes de las 4:30 a. m. (logro secreto) y sus frases en el Maquinista secreto.
   - Cumpleaños del Metro el 30 de noviembre y enlace a *El Metro* en los créditos.
6. **Logros nuevos:** 8 por oficio, más *Un día del valle* y *Antes del primer tren*.
7. **Horario oficial:**
   - Los domingos se presta hasta las 2:59 p. m. y se recibe hasta las 4.
   - El Museo de Antioquia cierra a las 5:30 p. m. y el Área Metropolitana a las 7 p. m.
   - Festivos siguen como domingo (regla del autor), aunque la página oficial dice que no hay servicio.
8. **Mapa pulido:**
   - Las calles anchas se adelgazan a su eje (60 % menos tramos); se acaban las planchas de asfalto con rayas sueltas.
   - Las rayas siguen el eje de cada calle y las cebras atraviesan cada calle que llega al semáforo.
   - En el modo pixel, el asfalto solo va donde pasa una calle.

### 2026-11-17 · v1.2.0 · Mapa reconocible: cada calle, cada barrio

1. **Calles exactas:** cada vía sale de los datos de OpenStreetMap como vector (32.785 vías, 2.607 nombres), no de la cuadrícula. Se reconocen Laureles, sus circulares y diagonales, la Avenida San Juan y los nombres de las calles.
2. **Peatonales limpios:**
   - Los andenes y cruces trazados como líneas no se pintan.
   - Los senderos solo van en parques, plazas y monte.
   - Las vías de servicio sin nombre no se dibujan como calles.
3. **Nombres de calles y barrios:**
   - Calles: sobre la vía, en el juego y en el mapa grande.
   - Barrios y veredas (672): al entrar a cada uno y en el mapa grande; las comunas también aparecen en el mapa grande.
4. **Casas en fila:** los barrios son casas angostas frente a la calle, con teja, losa, tanques y ropa tendida. Los edificios quedan en el centro, El Poblado, el comercio, la industria y las avenidas.
5. **Estaciones en su punto:** típicamente a 46 m de su coordenada (antes 73 m), y la más lejana a 195 m (antes 441 m). Floresta e Industriales tienen coordenadas de Overture.
6. **Vida:** parqueaderos con carros, postes, árboles de avenida y guayacanes, bancas, palomas, nubes y brillos en el río.
7. **Ni una gota:** misión del modo libre con logro secreto (de *El Metro*).
8. **Corrección:** *Un día del valle* y las misiones diarias del modo libre usaban la misma clave de guardado. Ahora están separadas y el avance se migra solo.

### 2026-11-18 · v1.3.0 · La revolución del mapa: Medellín a 10 m con datos oficiales

Pedido del autor: «acepto el mapa más grande, mejóralo todo», y traer a EnCicla lo mejor de *El Metro* (fragmentos, huevos de pascua y mejoras de su auditoría).

1. **Mapa de 10 m** (antes 20 m): 4.316 × 4.921 casillas. Una calle de barrio mide una casilla, como en la realidad, y las manzanas ya no se las comen las vías.
   - **Huellas de edificios reales** (693 mil de Overture: OSM, Microsoft y Google): casas de ladrillo y edificios donde están; las torres de El Poblado y del centro con la altura de su zona.
   - **Datos oficiales de Medellín** (Catastro, datos abiertos): manzanas (lo que queda fuera de ellas es andén o espacio público), malla vial con nomenclatura y ancho, jerarquía vial, espacio público y lotes.
   - **Barrios oficiales** de Medellín, Itagüí, Envigado y Sabaneta (504 polígonos); en el resto del valle, el barrio más cercano.
   - **Autopistas y avenidas con nombre:** del 17 % al 95 %. Un tramo sin nombre hereda el del vecino que sigue en la misma dirección.
   - **Río:** continuo de Caldas a Barbosa y siempre bajando. El cauce se «quema» en el relieve con una regresión isotónica (33 tramos subían).
   - **Escaleras sueltas** quitadas, quebradas de una casilla (la mitad de agua pintada que antes) y **Metroplús** (líneas 1, 2 y O) por sus avenidas reales.
2. **Motor:**
   - Formato v3: cada vía trae su nomenclatura oficial y su ancho.
   - Las estaciones se buscan en espiral desde su punto real, con memoria de conectividad. La carga bajó de 26 s (primer intento) a 1,6 s.
   - Estaciones a 16 m de su coordenada (mediana; antes 46 m), p90 41 m y máximo 148 m. Todas alcanzables en bici y en camión.
3. **Dibujo:** cada calle con su ancho real, separador con pasto en las avenidas anchas, casas divididas por el área de los lotes catastrales, estaciones del metro de ~130 m y parques y plazas con su nombre.
4. **De *El Metro*:**
   - Metroplús y los colores oficiales de los cables.
   - **Maqueta 2:1** en el mapa grande (botón ⬢): el valle en 3D isométrico con relieve, edificios con su altura, giro de 90° y pellizco.
   - **Direcciones paisas:** la calle por la que vas siempre a la vista, y la misión «¿Dónde queda?» del modo libre (un domicilio a «Calle X con Carrera Y» sin marca: las calles crecen hacia el norte y las carreras hacia el occidente).
   - Secretos de **Gardel** (estación de Metroplús en Manrique) y **Arví** (subir en bici hasta el cable L), con 4 logros nuevos.
   - **Avisos anunciados** a lectores de pantalla (región `aria-live`), **tope de 64 KB** al leer invitaciones y caché de trozos menor en celulares con poca memoria.
5. **Créditos de datos:** el mapa cita a OpenStreetMap (ODbL), Overture y la Subsecretaría de Catastro de Medellín, como piden sus licencias.

**Qué se probó:** todas las pruebas (`tests/run.js`), 54 partidas del bot sin errores, rendimiento con CPU 4× lenta (mediana de 16,7 ms por cuadro), multijugador con 3 dispositivos, maqueta en 41 ms y alcanzabilidad de las 133 estaciones con radios a escala del mapa nuevo.

**Qué falta:** física contra las manzanas reales en el modo pixel, alturas por edificio (no por zona) y las placas de «lo poco conocido».

### 2026-11-18 · v1.3.1 · Un mapa para los dos juegos

Pedido del autor: «toma todo lo que aprendiste, compleméntalo y crea la nueva revolución del videojuego del Metro».

1. **La tubería de mapas sirve a los dos juegos:**
   - `TILE=20 OUT=carpeta python3 tools/geo/build.py` hace el mismo mapa en casillas de 20 m para *El Metro*;
   - allá lo convierten `tools/mapa_valle.py` y `tools/ciudad_datos.py`.
   - Así, *El Metro 1.0.0* cumple 9 de los 12 pasos de su hoja de ruta del mapa (ver `docs/archivo/REVOLUCION-METRO-Y-ENCICLA.md`).
2. **Río completo:** el curso del río se traza de Caldas a Barbosa con A* (como lo mide la auditoría de El Metro). Lo que el curso cruza pasa a puente o agua, y el relieve se quema a lo largo de todo el cauce. En 20 m: 0 cortes (antes 69) y subidas de 7 m como máximo (antes 27).
3. **Escaleras:** una escalera de una sola casilla pasa a paso peatonal (en 20 m: 4 sueltas, antes 332).
4. **Barrios:** los polígonos oficiales mandan donde existen, y el barrio con nombre más cercano llena los huecos (Envigado y Sabaneta ya no quedan con zonas vacías).
5. **Tranvía:** sigue cada curva de Ayacucho (la línea pasa de 17 a 40 puntos en 20 m).
6. **Equilibrio del mapa de 10 m:**
   - Como la ciudad mide el doble en px, el bot de las pruebas aprobaba la mitad en los oficios de recorrer el valle (Apoyo 1/4, Balance 1/4, Técnico 1/4).
   - Ahora se anda √2 más rápido y el reloj de los oficios corre √2 más lento (`TRAVEL = √MS`), así cada viaje cuesta los mismos minutos de juego que antes.
   - Con eso el bot vuelve a lo de v1.2.0: Balance 4/4, Técnico 4/4, Rescate 4/4, Supervisor 4/4 y Apoyo 3/4.

**Qué se probó:** todas las pruebas de EnCicla. Estaciones a 16 m de su punto (mediana) y todas alcanzables.

### 2026-11-18 · v1.4.0 · Ciudad suave: curvas, no cubos

Pedido del autor: «organiza bien las estructuras, suaviza los diseños… los rieles se salen de la estación… nada de escalones, debe ser una ciudad jugable, estilo GTA Chinatown Wars, deben haber curvas, no cubos, todo debe estar perfecto».

1. **Suelo sin casillas a la vista:**
   - pasto, monte, plazas, parqueaderos, manzanas y agua salen de contornos vectoriales suavizados: bordes curvos, nítidos a cualquier zoom y sin costuras entre trozos;
   - andenes y sardineles siguen cada calle y las esquinas quedan redondas;
   - las quebradas son un hilo de agua por su trazo real, dentro de su retiro verde.
2. **Estructuras ordenadas con su calle:**
   - casas y edificios en lotes a lo largo de cada calle, girados con ella (también en las curvas), en hasta 3 filas; el frente sale de los lotes catastrales de la zona;
   - sin traslapes y con el mismo resultado en cada trozo; las casas del interior de la manzana miran a la calle más cercana;
   - ninguna casa pisa los corredores del metro, del tranvía ni del Metroplús;
   - casas con volumen (techo según sus pisos y fachadas) y edificios en perspectiva con aires, tanques, helipuertos, jardines o paneles en el techo.
3. **Los rieles no se salen:** las estaciones del metro, el tranvía y el Metroplús se dibujan a lo largo de su línea (siguen las curvas) y los rieles terminan en los andenes.
4. **Lugares emblemáticos sin cubos** (`75-lugares3d.js`, nuevo):
   - **edificios con techo propio:** iglesias en cruz a dos aguas con torre y aguja, la catedral de ladrillo, el Coltejer con su aguja, el teatro a cuatro aguas, el Palacio de la Cultura ajedrezado con cúpula, las tres rocas de la Biblioteca España, el orquideorama con sus flores de madera, Explora, el MAMM y Fabricato en dientes de sierra, Casa EnCicla con sus franjas, campus con claustro, terminales con claraboyas y buses, el coliseo con cúpula;
   - **suelo con curvas:** el estadio en tazón con su cancha y la cubierta de occidental; cerros con curvas de nivel, bosque y camino en espiral (El Volador, Nutibara con el Pueblito Paisa, Tres Cruces con sus cruces, Quitasol, el nacimiento del río); el jardín de flores de Moravia; parques con prados y fuente; Pies Descalzos con arena, agua y bambú; Plaza Botero con sus esculturas; Parque Norte con rueda de Chicago y montaña rusa; la Unidad Deportiva con cancha, piscina y pista; el Olaya Herrera con pista y aviones; la Comuna 13 con sus escaleras eléctricas naranja y murales;
   - **de noche** brillan los postes del Parque de las Luces, el estadio, los atrios y los parques.
   - En modo pixel y en las postales siguen los dibujos de siempre.
5. **Los lugares ya no tapan calles:** en el mapa de 10 m muchas calles reales cruzan los lugares, y 59 cuerpos quedaban encima de una. Ahora el cuerpo se corre dentro de su lugar o se recortan sus bordes, la iglesia mira hacia su parque y la física sigue al dibujo en los dos modos: quedan 3 con algo de calle debajo (Casa EnCicla no se mueve).
6. **Todo con el mismo trazo suave:**
   - las estaciones EnCicla son una plataforma redondeada con anclajes y bicis a su tamaño (antes salían 4 veces más grandes y caían a la calle);
   - la ruta del GPS es una línea curva y ya no cuadritos en escalera;
   - también los aros de destino, semáforos, conos, peatones, tranvía, metro y Metrocable.
7. **Más liviano:** armar un trozo cuesta mucho menos (lotes con celdas de clave numérica y sin arreglos temporales; contornos en franjas; relieve con `ImageData`). Con CPU 4× lenta: Comuna 13 de ~160 a ~100 ms, Ciudad Universitaria de 55 a 22 ms, aeropuerto de 64 a 15 ms.

**Qué se probó:** todas las pruebas (`tests/run.js`), 54 partidas del bot sin errores, rendimiento con CPU 4× lenta (mediana de 16,7 ms por cuadro), 133 estaciones y 45 lugares alcanzables, capturas de los 45 lugares de día y varios de noche, y modo pixel intacto.

**Qué falta:** la física en 3D sigue la cuadrícula de 10 m (los lotes son dibujo), alturas por edificio y tejados variados por barrio.

### 2026-11-18 · v1.5.0 · Medellín desde el aire: los lugares importantes tal cual

Pedido del autor: «investiga a Medellín desde contenido audiovisual aéreo… y haz los lugares importantes tal cual a las imágenes (las universidades, escuelas, alcaldía y demás)».

1. **Investigación aérea** (`docs/MEDELLIN-DESDE-EL-AIRE.md`): se revisaron fotogramas de 12 videos de dron, imagen satelital de 9 lugares y lecturas sobre el paisaje del valle.
   - **Medellín desde arriba:** ladrillo naranja en casi todo; laderas de ladrillo a la vista y plancha gris; El Poblado como un bosque con torres de ladrillo; un centro gris y denso; campus que son islas verdes.
   - **Detalles del valle:** canchas sintéticas en cada barrio, piscinas y tanques negros en las azoteas.
2. **Sitios reales** (`tools/geo/sitios.py` → `src/data/sitios.bin`, 166 KB; en el juego, `22-sitios.js`):
   - **Qué entra:** 1.195 sitios con 5.188 edificios con su forma real (también con patio) y su altura. Son universidades, colegios, hospitales, templos, estadios, alcaldías (por los lugares de Overture), Gobernación, iglesias, bibliotecas, coliseos y terminales.
   - **Suelo:** todas las canchas del valle con sus líneas (1.346), 34 pistas atléticas y 882 piscinas.
   - **Techos según el lugar:**
     - teja a cuatro aguas con faldones y cumbreras, también alrededor de los patios;
     - dos aguas en las iglesias;
     - helipuerto en las torres de La Alpujarra y en los hospitales grandes;
     - la aguja del Coltejer, cúpula en el Planetario y ajedrez en el Palacio de la Cultura.
   - **Colores de cada campus**, elegidos mirando las fotos:
     - UdeA: teja con patio;
     - Nacional: claro;
     - UPB, EAFIT y U. de Medellín: ladrillo;
     - La Alpujarra: concreto;
     - EPM: vidrio;
     - Explora: rojo;
     - Biblioteca España: oscuro.
   - **Física:** dentro de cada campus, lo construido de relleno pasa a prado, con andén alrededor de cada bloque y las plazas reales. Los edificios reales son sólidos en los dos modos, y ninguna estación se monta sobre ellos.
   - **Nombres en el mapa** para universidades, alcaldías, hospitales, coliseos, bibliotecas y terminales grandes.
3. **Lugares con postal en su sitio:** cada uno se busca por el nombre de su edificio o sitio real y se ubica sobre él.
   - El Coltejer estaba a unos 180 m y el Palacio de la Cultura a unos 220 m.
   - 19 pasan a su forma real (UdeA, Nacional, EAFIT, Catedral, Coltejer, Palacio de la Cultura, Terminal del Norte, Biblioteca España, Explora, MAMM, Casa de la Memoria y 8 iglesias de pueblo).
   - Los que siguen dibujados a mano (estadio, cerros, parques) esconden lo real que cae debajo, para que nada salga dos veces.
4. **Ambiente según la vista aérea:**
   - azoteas de baldosa naranja en los edificios de ladrillo;
   - laderas con más plancha gris, ladrillo a la vista y casas de hasta 4 pisos;
   - torres de ladrillo en El Poblado, Envigado, Sabaneta e Itagüí;
   - jardines y arboledas entre las torres de El Poblado, Laureles y Envigado, y el doble de árboles en los campus.
5. **Pantallas grandes:** la caché de trozos crece con lo que cabe en pantalla (antes, con el zoom alejado se quedaban trozos sin suelo).

**Qué se probó:**
- todas las pruebas (`tests/run.js`) y 54 partidas del bot sin errores;
- rendimiento con CPU 4× lenta: mediana de 16,7 ms por cuadro;
- 133 estaciones y 45 lugares alcanzables;
- comparación lado a lado con la imagen satelital de la UdeA, la UPB, EAFIT, la U. de Medellín, La Alpujarra, el centro, Santo Domingo y El Poblado.

**Qué falta:** la forma real de los lugares que no aparecen con su nombre en los datos (Teatro Metropolitano, Museo de Antioquia, Hospital Marco Fidel Suárez y Terminal del Sur), y huellas reales para toda la ciudad (unos 6 MB más).

### 20‑nov‑2026 · Motor City 2.9 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.9:
  - la entrega maestra de referencias;
  - la entrega de Gemini;
  - la de ChatGPT y Codex (arte a escala, lluvia, 1 bit, agua precalculada y adaptadores).
- **El juego no cambia** y sus pruebas siguen en verde.

### 20‑nov‑2026 · Motor City 2.8 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.8, con lo que se pudo hacer ya de la entrega maestra de referencias del autor:
  - fauna que reacciona, huellas, faros y luces de freno;
  - los estilos vintage, CRT y térmico;
  - accesibilidad, telemetría en percentiles y contratos de datos.
- **El juego no cambia** y sus pruebas siguen en verde.

### 20‑nov‑2026 · Motor City 2.7 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.7:
  - estilos gráficos (cómic, manga, anime, novela gráfica, ukiyo-e y acuarela);
  - peso y vida;
  - la exportación del mundo a glTF para motores más potentes.
- **El juego no cambia** y sus pruebas siguen en verde.

### 20‑nov‑2026 · Motor City 2.6 en `motor-city/` y `TAREAS-IA.md` (Claude, la IA del motor)
- Se sincronizó el motor 2.6:
  - estilo realista familiar (árboles de pie, asfalto gastado, andenes de baldosa, techos con textura);
  - tutorial opcional.
- **`TAREAS-IA.md`** en la raíz: la lista de cada IA en orden. Gemini con Antigravity («hydrogen») hace lo fácil; ChatGPT y Codex («astra») hacen lo fuerte.
- Se agregaron `AGENTS.md`, `CLAUDE.md` y `GEMINI.md`, que apuntan a `TAREAS-IA.md`.
- **El juego no cambia** y sus pruebas siguen en verde.

### 19‑nov‑2026 · Motor City 2.5.1 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.5.1:
  - controles que se ven (joystick, botones de acción y flecha al objetivo);
  - modo libre en Mandados;
  - el arte de Gemini integrado con `MC.Pieles` (`motor-city/dist/arte/gemini.js`);
  - leyenda en las capas de datos;
  - la lista de pedidos.
- **El juego no cambia** y sus pruebas siguen en verde.

### 19‑nov‑2026 · Motor City 2.5 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.5: entrar al agua (dejar el vehículo en la orilla, nadar, bucear con aire, volver a subirse, lancha).
- **El juego no cambia** y sus pruebas siguen en verde.

### 19‑nov‑2026 · Motor City 2.4 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.4: terreno y límites verosímiles (agua con profundidad, pendientes, obstáculos reales), naturaleza y lagos generados.
- **El juego no cambia** y sus pruebas siguen en verde.
- Qué sigue: `motor-city/docs/DOCUMENTO-UNICO.md`, §9.

### 19‑nov‑2026 · Motor City 2.3 en `motor-city/` (Claude, la IA del motor)
- **Qué cambió:** el motor subió a la 2.3, con lo aprendido de SimCity, Los Sims, Cities: Skylines y Townscaper: sombras del sol, mobiliario urbano, fachadas por reglas, ciudad con zonas y capas de datos, casas habitadas y sonido ambiente.
- **El juego no cambia:** misma huella y pruebas en verde.
- **Qué sigue:** leer `motor-city/docs/DOCUMENTO-UNICO.md`, §9.3.

### 19‑nov‑2026 · Motor City 2.2 en `motor-city/` (Claude, la IA del motor)
- El motor pasó a llamarse solo «Motor City». La 2.2 quedó en `motor-city/`, sincronizada desde `juanfeliperico369-stack/motorcity`.
- `motor-valle/` volvió a como estaba en `dc9c301`, el lector 1.2.0 que usa el juego. **El juego no cambia** y sus pruebas siguen en verde.
- Qué sigue: `docs/CONTEXTO-MOTOR-CITY.md` y `motor-city/docs/PLAN-IAS.md`, sección 3.

### 2026-11-19 · Motor City 2.0 llega a `motor-valle/` (el juego no cambia)
**Qué cambió** (lo hizo la IA del motor, Claude Code, a pedido del autor; detalle en `docs/CONTEXTO-MOTOR-CITY.md`):
1. **`motor-valle/` ahora es Motor City 2.0.0**, copiado desde `juanfeliperico369-stack/motorcity`, que es la nueva fuente de verdad del motor. Trae:
   - el mundo 2.0 en un solo archivo (`datos/medellin/mundo.mc4`);
   - el motor (`dist/motor.js`): personaje, 35 vehículos, física, 8 vistas más pixel, la panorámica de perfil, WebGL, reloj, clima, tráfico, transporte con horario y Run en la ciclovía;
   - las guías: `motor-valle/docs/MIGRACION-ENCICLA.md` y las demás.
2. **`motor-valle/js/valle.js` no cambió** (el lector 1.2.0): el juego compilado es idéntico (`juega-encicla-v2.0.1-1896efed`).
3. `motor-valle/geo/build.py` y `fetch.py` aceptan `CIUDAD=ciudades/x.json`. Sin esa variable hacen lo mismo de siempre.

**Qué se probó:**
- `node tools/build.js`: la misma huella;
- `node tests/run.js`: verde;
- en `motorcity`, `node motor.mjs prueba --navegador`: 54 bien;
- `node motor-valle/sincronizar.mjs ../MetroZero --verificar`: «los archivos son iguales».

**Qué falta (para la IA de EnCicla):** pasar el juego al mundo 2.0 y recuperar la panorámica con la del motor (`MIGRACION-ENCICLA.md`).

### 2026-11-19 · v2.0.1 · Motor del Valle 1.2.0: un solo motor otra vez

**Qué cambió**
- **Había dos «1.1.0» del motor:** la de Gemini (en EnCicla) y la de la entrega de El Metro. La de El Metro ponía a MetroZero como fuente de verdad, al revés de lo acordado. Las dos quedaron unidas en la **1.2.0**, con la fuente de verdad en BicicletasUno:
  - `VERSION.json`: las capas comunes y las propias de cada juego, la propuesta de pasos y el historial.
  - `js/valle.js`: el lector de EnCicla (`Valle`, también como `JE.valle`) más la interfaz de El Metro (`MotorValle` y `Valle.elmetro`, con MAP, VC y G3).
  - `motor.mjs version`: mide los datos de los dos juegos.
  - `capas/index.mjs`: suma las capas de El Metro y la propuesta de pasos.
  - `sincronizar.mjs --verificar`: compara las dos copias sin copiar, y avisa si alguna dice otra fuente de verdad.
- Los datos del mapa no cambian: es la misma salida, en los dos juegos.
- El motor 1.2.0 se copió a El Metro en la rama `motor-valle` de MetroZero, con su compilación y sus 100 partidas.

**Qué se probó**
- Toda la suite, con la comprobación nueva del motor 1.2.0 en el juego.
- `motor.mjs version`.
- `sincronizar --verificar`, antes y después de copiar.

**Qué falta:** las capas propias de El Metro (`vias_datos.mjs`, `rutas_calles.mjs` e `hitos.js`) siguen en su repositorio hasta mudarse a `motor-valle/capas/` (F2).

### 2026-11-19 · v2.0.0 · La revolución: las dos entregas del plan único en un solo juego

**Qué cambió**
1. **Las dos entregas, unidas.** Gemini con Antigravity entregó el código y ChatGPT con Codex el arte. Lo que llegó en `docs/archivo/ENTREGA-PLAN-UNICO-ENCICLA.md` y en «La vuelta del boleto» quedó en un solo juego (`94-revolucion.js`):
   - **Dos carreras sin fin en el menú** (`JE.modos`), con 3 niveles cada una:
     - **Run EnCicla 3D** (Gemini): corredores reales (Carabobo, Parques del Río y Las Vegas), con la cámara en primera o en tercera persona.
     - **Carrera de la ciclorruta** (ChatGPT): 3 carriles sobre una ciclorruta real (Jardín Botánico, Pies Descalzos y Estadio), vista desde la canasta o desde atrás del ciclista.
   - **Un solo Taller en el modo libre.** Reemplaza los botones «Vehículo» y «Carrera 3D» y trae:
     - la escena del taller de TallerValle, de día o de noche;
     - los 7 vehículos de Gemini, dibujados con el arte de ChatGPT;
     - las dos carreras y el boleto.
   - **El boleto de Rosalba** (`contenido/guion/fragmentos.json`), con los vehículos del registro:
     - primero la bici eléctrica, luego 3 hojas en una sola carrera y por último el scooter hasta Parque Berrío;
     - su señal en el mapa y el logro «El boleto de Rosalba».
   - **TallerValle** (`91-taller-arte.js`): casas de ladera, quebradas, mobiliario, hitos, vehículos en 4 vistas y escenas.
   - **La propuesta de niveles del motor** (`motor-valle/geo/pasos.py`, `motor-valle/js/red-niveles.mjs`) entra con su prueba (`tests/prueba-niveles.mjs`). Todavía no cambia la salida del motor.
2. **Los arreglos que encontró la revisión de ChatGPT (M1):**
   - la flecha del giro ahora se dibuja: en algunos celulares ↰, ↱ y ◎ salían como un cuadro vacío (`Ride.chipGiro`);
   - el botón de velocidad muestra su valor: ×0,8, ×1, ×1,25 o ×1,5.
3. **Lo que se arregló al unir:**
   - En Run EnCicla 3D, los botones tapaban al ciclista y al manubrio. Ahora van encima (`pieUI`).
   - El nombre del corredor quedaba debajo de las metas.
   - En el Taller, los patines se salían de su cuadro.

**Qué se probó**
- Toda la suite, con la nueva sección 3n.
- Las dos carreras, desde el Taller y desde el menú, en el celular vertical y acostado.
- El boleto completo y los 7 vehículos.
- La prueba de niveles del motor.

**Qué falta**
- **Dos «Motor del Valle 1.1.0»:** la entrega de El Metro trae el suyo, distinto del de Gemini, y en su `VERSION.json` pone a MetroZero como fuente de verdad, al revés de lo acordado. Hay que reconciliar los dos en una 1.2.0 desde `motor-valle/` de EnCicla y luego sincronizarla.
- Probar en un celular real: los gestos, la GPU móvil y el APK instalado.
- **La rama `revolucion-v2`** es de otra sesión: tiene una v2.0.0 y una v2.0.1 basadas en la 1.3.1. No se usa. Por eso el APK sube al versionCode 20002, para quedar por encima de ella.

### 2026-11-19 · Llega la entrega del plan único (M1–M6) y se une a la v1.7.2

**Qué pasó:**
- Mientras se cerraba la v1.7.2, la entrega de código del plan único llegó a esta misma rama, en el commit 9dfe005. La trae `docs/archivo/ENTREGA-PLAN-UNICO-ENCICLA.md`:
  - Run EnCicla 3D (`91-runner.js`);
  - 7 vehículos e interiores de estaciones (`92-vehiculos.js`);
  - la trama «Ruedas y Rieles» (`93-trama.js`, `contenido/guion/trama_valle.json`);
  - Motor del Valle 1.1.0, con `motor-valle/js/valle.js`, túneles y deprimidos;
  - el GPS en dos niveles y ajustes a los gestos y a la calidad automática.
- Se unió con la v1.7.2 sin reescribir la historia, porque la rama ya la tenía.

**Lo que se arregló al unir:**
- **`JE.vehiculos`:** el catálogo de la entrega reemplazaba la API del registro (`registrar`, `usar` y `libres`), y el modo libre habría fallado en cada cuadro.
  - Ahora `VEH_CATALOGO` es solo la ficha del selector.
  - Los vehículos nuevos (bici eléctrica, patinete, monopatín eléctrico, skate y patines) entran al registro con:
    - sus cifras (`VSTATS`);
    - su suelo (`VSURF`);
    - su sensibilidad a las lomas (`up`);
    - su gasto y su dibujo (`Art.vehTop`).
- **Tipos de casilla que no existen:** la tabla de suelos usaba `TT.SIDE`, `TT.PARK`, `TT.EARTH`, `TT.STAIRS`, `TT.EST` y `TT.BODEGA`, y todos caían en la misma clave (`undefined`). Ahora usa `WALK`, `GRASS`, `LAND`, `STEPS`, `STATION` y `DEPOT`.
- **`stats_`:** ya no reemplaza al registro. Solo la bici eléctrica de EnCicla (la bici con el motor encendido) usa las cifras de `ebike`.
- **El suelo:** se quitó el truco que cambiaba la tabla global `SURF` en cada cuadro.
- **El selector «Vehículo»** lista el catálogo y lo que se registre después con `libre: 1`.
- **El guardado:**
  - las dos tramas usaban `Save.data.trama`: la de la entrega, como objeto, y `misiones.json`, como lista;
  - las misiones hechas pasan a `Save.data.tramaHechas`, y una partida de la v1.7.2 se pasa sola, sin perder nada.
- **Los dos choques de código:**
  - en el GPS se juntan las rutas por vehículo y los dos niveles;
  - en la energía del modo libre se juntan el gasto por vehículo y el ajuste por la velocidad elegida.

**Qué se probó:**
- la suite completa sobre la unión;
- los 7 vehículos uno por uno: cifras, suelo, dibujo y manejo, sin errores.

**Qué falta (la «revolución» v2.0):**
- revisar la entrega completa contra el plan y jugar cada parte;
- pasar Run EnCicla 3D al registro de modos (`JE.modos`), para que también salga en el menú;
- juntar la trama «Ruedas y Rieles» con `misiones.json`;
- sincronizar el Motor del Valle 1.1.0 con El Metro;
- esperar la entrega de arte y publicar.

La rama tiene esta unión, pero **lo publicado sigue siendo la v1.7.2**.

### 2026-11-19 · v1.7.2 · Jugar, pulir y preparar el terreno para lo nuevo

**Qué cambió**
1. **Fallas encontradas jugando.** Se jugó cada oficio con el bot:
   - en el celular vertical (412 × 915) y acostado (915 × 412);
   - en 3D, en pixel y en la vista panorámica;
   - de día, de noche y con lluvia.

   Lo que se arregló:
   - **Monitoreo:** la línea de estado (zona, base y camiones) quedaba debajo de «Regresar camiones». Ahora va encima, con fondo.
   - **Celular acostado:**
     - el Timbre y los demás botones de acción quedaban sobre el minimapa. Si no caben debajo de él, ahora van a su izquierda;
     - los botones de la cámara tapaban la lista de metas (en Bodega y en Técnico). Ahora van siempre debajo de las metas y encima del control, y en fila si no caben.
   - **El nombre de la calle (📍)** quedaba debajo de las metas. Ahora va después de ellas.
   - **`retarget()` del modo Usuario** fallaba en los turnos, que no tienen misiones. Ahora no hace nada.
2. **Registro de vehículos** (`25-vehiculos.js`):
   - La bici, a pie y el camión, con sus cifras exactas de siempre.
   - `JE.vehiculos.registrar(id, def)` suma uno nuevo (scooter, bici eléctrica, skate, patines o monopatín) con:
     - su física, el suelo y las lomas;
     - su choque y sus rutas (solo por la vía, si se pide);
     - su dibujo desde arriba y de lado;
     - el timbre, parquearlo y elegirlo en el modo libre, con el botón «Vehículo».
   - El GPS, el bot, el choque y el dibujo leen el registro.
3. **Registro de modos** (`91-modos.js`):
   - `JE.modos.registrar({ id, name, cls, niveles, how, desc })` pone un juego nuevo en la pestaña Ruta, con un botón por nivel.
   - Antes de empezar se ven sus metas.
   - Gana estrellas por nivel, pero no toca la racha, las mejoras ni los logros del escalafón. Antes de este cambio, perder un juego así habría borrado las mejoras del jugador.
4. **La trama en datos** (`contenido/guion/misiones.json`, que lee `83-guion.js`):
   - Son misiones del modo libre según el día, la hora y las que ya se hicieron.
   - Cada una guarda su fragmento escondido en `Save.data.huevos`, y lo hecho queda en `Save.data.trama`.
   - Las tres primeras traen a Rosalba, don Efraín y la nieta de Rosalba, de El Metro.
5. **Guía para integrar:** `docs/archivo/INTEGRAR.md`. Dice dónde va cada archivo y cómo entran un vehículo, un modo (la carrera sin fin), una misión, el arte, un cambio del mapa y sus pruebas.
   - Va enlazada desde el plan único.
   - `dist/ENCICLA-TODO.md` suma los anexos D (plan único) y E (integrar).

**Qué se probó**
- `tests/run.js` completo, con la nueva sección 3m (vehículos, modos y trama), y 54 partidas del bot sin fallas.
- Rendimiento con la CPU 4× más lenta: mediana de 16,7 ms por cuadro.
- El bot jugó los 14 modos en el celular vertical y acostado, sin errores ni encimados.
- 12 combinaciones de vista y pantalla, a 58–60 cuadros por segundo.
- La noche también oscurece con la cámara girada (el brillo baja de 154 a 113).

**Qué falta:** lo que entreguen Gemini y ChatGPT según `docs/archivo/PLAN-UNICO-IA.md`:
- la carrera sin fin;
- los vehículos;
- la trama completa;
- los túneles y la cuadrícula de dos niveles.

### 2026-11-19 · Motor del Valle 1.0.0 · Un solo motor para el mapa de los dos juegos

Pedido del autor: «que tengan un mapa igual para ambos: el motor que crea el mapa, unificado en un motor único; los módulos, mecánicas y trama van por aparte».

- **`motor-valle/`** es la tubería de mapas que antes estaba en `tools/geo/`. Es la fuente de verdad del mapa para Juega EnCicla y El Metro.
- **`motor.mjs`:**
  - `encicla` genera casillas de 10 m;
  - `elmetro RUTA` genera casillas de 20 m y escribe `src/data/valle.js` en el formato v3 de El Metro;
  - `fuentes` descarga o actualiza las fuentes;
  - `version` muestra la versión.
- **`sincronizar.mjs`** copia el motor al otro repositorio, comparando versiones.
- **`MOTOR.md`** es el contrato: coordenadas, formato binario, catálogo de capas, reglas y hoja de ruta F1–F4.
- **Probado:** el mapa de 20 m que sale del motor coincide con el de El Metro 1.4: mismas 2.158 × 2.461 casillas y 99,99 % iguales.
- En MetroZero quedó en la rama `motor-valle`, con su `valle.js` hecho por el motor.

### 2026-11-18 · v1.7.1 · El sistema metro como en El Metro y una guía discreta

Pedido del autor: «cambia el diseño del guiador, o el indicador de ubicación o camino: hazlo menos visible y más intuitivo; y haz los diseños de todo el sistema metro iguales al videojuego que se está haciendo (El Metro), del que tienes el repositorio y el HTML».

1. **El sistema metro con el dibujo de El Metro** (`74-sistema.js`, tomado de `21-sprites.js`, `35-ciudad.js` y `11-puentes.js` de metrozero, rama de su v1.3). Las medidas van en metros, como allá, a la escala de Juega EnCicla (1 m = 1,6 px):
   - **Trenes:**
     - 3 vagones de 22 m, blancos con la franja del color de su línea, ventanas, techo con equipos y luces adelante y atrás;
     - cada sentido va por su vía;
     - paran centrados en el andén y al dar la vuelta no saltan.
   - **Viaducto:**
     - tablero de concreto cálido de 10 m con su canto oscuro, durmientes y cuatro rieles;
     - columnas cada 30 m.
   - **Estaciones elevadas:**
     - dos andenes laterales con su línea amarilla;
     - la cubierta metálica a 4,2 m con nervios, postes y el borde del color de la línea;
     - abajo, el edificio de acceso, que se corta donde una calle pasa por debajo.
   - **Tranvía de Ayacucho:**
     - lecho con cuatro rieles y el riel guía al centro;
     - dos coches de 19,5 m con su pantógrafo y la franja verde;
     - paradas con andén a cada lado.
   - **Metroplús:**
     - carril exclusivo con sardinel, asfalto, el color de la línea y la línea blanca;
     - andén con la franja de la línea;
     - **buses articulados nuevos** (12) que van por su carril, paran en cada andén y esperan si el ciclista está delante;
     - las Líneas 1 y 2 van por su corredor real (relaciones de OpenStreetMap), con cada estación en su andén real (`tools/geo/metroplus_elmetro.py`, datos de metrozero).
   - **Metrocable:**
     - cable doble a 14 m;
     - torres cada ~260 m con su brazo y sombra;
     - cabinas del color de la línea cada 60 m;
     - estaciones de 28 × 18 m giradas con su cable, con la polea y las franjas de la línea.
   - **Nombres de las estaciones:** como en El Metro, un punto con el color de la línea y el nombre con halo (metro, Metroplús, tranvía y cable).
2. **La guía del camino, discreta e intuitiva:**
   - la línea gruesa amarilla se cambió por flechitas blancas en el piso que señalan hacia dónde seguir, avanzan despacio y se desvanecen a unos 140 m;
   - el destino es una baliza tenue (zona apenas sombreada, un aro fino y una onda);
   - la flecha del destino fuera de la pantalla es más pequeña y translúcida;
   - un aviso pequeño abajo al centro anuncia el próximo giro (↰ / ↱ y los metros) o la llegada (◎) cuando están cerca.

**Qué se probó:**
- todas las pruebas, con una sección nueva (3l) para los diseños de El Metro y la guía;
- 54 partidas del bot sin errores;
- capturas de la estación Prado con su tren, de San Antonio, del viaducto, del tranvía, del Metrocable K, de los buses del Metroplús y de la guía.

### 2026-11-18 · v1.7.0 · Un mundo con alturas, una cámara libre y un manejo con peso

Pedido del autor: «dimensiona más el mapa y el mundo, para hacer bien los puentes y las estaciones del metro (el personaje cruza por encima); recoloca las estaciones del Metroplús; agrega mover la cámara a voluntad, pellizcar para acercar y alejar y cambiar el ángulo; optimiza; y mejora los controles: hay una sensibilidad abismal, debe ser más centrado, con peso de realismo». Después: «que siempre se pueda elegir la velocidad» y «complementa con El Metro 1.2.0».

1. **Lo que va en alto** (`tools/geo/alturas.py` → `src/data/alturas.json`; en el juego, `76-altura.js`). Se toman de Overture/OpenStreetMap los tramos marcados como puente (`is_bridge`) y su nivel (`level`):
   - **Metro en viaducto:**
     - la línea A va elevada de Universidad a Exposiciones (6,9 km con el tramo de Niquía y los puentes del sur);
     - la línea B, de San Antonio a Floresta (4,4 km), y en San Antonio pasa por encima de la A;
     - 13 estaciones elevadas, con su caja de vidrio, el techo con las franjas del color de la línea y sus columnas;
     - el viaducto tiene losa, costados, rieles, pilares y su sombra en el suelo;
     - los trenes van por encima y se meten bajo el techo de las estaciones.
   - **1.435 puentes de las vías**: 43 sobre el agua, 450 peatonales y ciclopuentes, y pasos elevados (44 en segundo nivel y uno en tercero).
     - Cada puente se corta del dibujo del suelo y se levanta con el mismo trazo de su calle; el río y las quebradas siguen por debajo.
     - Llevan barandas, pilares y sombra, y una rampa en cada extremo.
   - **La bici pasa por debajo**, con su silueta visible, y los carros de abajo también. A un puente se sube por uno de sus extremos (o yendo sobre el río); los carros del puente van por encima. Sobre el río, la baranda no deja caer.
   - **El Metrocable**, a unos 25 m, con cables, torres y cabinas en perspectiva y su sombra.
2. **Metroplús sobre sus avenidas:**
   - cada punto del trazado se lleva al eje de su vía, y en las avenidas de doble calzada al separador;
   - cada estación se corre lo justo para quedar en un tramo recto y alineada con su carril;
   - el trazado sobre la calzada pasó del 91–93 % al 98–100 %, y las estaciones sobre la calzada de 43 a 48 de 55.
3. **Cámara (88-camara.js):**
   - pellizcar acerca y aleja, en continuo en la ciudad 3D y por pasos en pixel;
   - girar con dos dedos gira la ciudad, y los textos siguen derechos;
   - subir o bajar los dos dedos inclina la cámara;
   - ángulos rápidos con 🎥: desde arriba, inclinada, baja y detrás de la bici, que gira con el rumbo;
   - 🧭 vuelve al norte; 📷 es la cámara libre: un dedo mueve la cámara por la ciudad y ⌖ vuelve a la bici;
   - en computador: rueda del ratón, botón derecho y las teclas + − Z X R F T C N;
   - **cómo se dibuja:**
     - la inclinación corre el punto de fuga de la perspectiva hacia abajo de la pantalla, así los edificios se ven de lado;
     - con la cámara girada, el suelo se dibuja en un cuadrado que la cubre en cualquier ángulo;
     - el joystick va según la pantalla.
4. **Manejo con peso (30-ride.js):**
   - la punta de la bici bajó un 29 %: llega al 90 % en unos 2 s y frena en menos de un segundo;
   - al soltar, rueda y se detiene en 1,2 s;
   - el giro se limita según la velocidad (a toda marcha se abre la curva) y tiene inercia;
   - el joystick tiene zona muerta y una curva suave, así poco dedo es poca velocidad;
   - la cámara va casi centrada: anticipa a lo sumo un sexto de la vista;
   - el reloj de los oficios se ajusta, así cada viaje cuesta los mismos minutos de juego.
5. **Velocidad elegible siempre:**
   - tranquila, normal, rápida o muy rápida (×0,8 a ×1,5), con el botón 🚲 del juego, en la pausa, en Más o con la tecla G;
   - el reloj se ajusta a la velocidad elegida;
   - en las carreras y en red todos van a la normal.
6. **Paseo guiado** (89-paseo.js), tomado del «modo paseo» de El Metro 1.2.0. En el modo libre, «🧭 Paseo» lleva la bici sola de un lugar con postal al siguiente:
   - respeta semáforos y carros;
   - la cámara cambia de plano;
   - en cada parada la cámara le da la vuelta al lugar y se cuenta su historia;
   - tocar el control devuelve el manejo;
   - logro «Guía del valle».

   Va con la idea del autor: jugable, contemplativo y divertido, y que sirva de guía para quien visita la ciudad.
7. **Optimización:**
   - calidad automática: si los cuadros pasan de 30 ms, la resolución baja un paso, y sube cuando sobra;
   - con CPU 4× lenta y pantalla de doble densidad, en el centro (lo más denso del mapa) se pasó de 50 a 33 ms por cuadro;
   - con la cámara girada, de 83 a 33 ms.

**Qué se probó:**
- todas las pruebas (`tests/run.js`), con una sección nueva para la v1.7:
  - el manejo;
  - la velocidad;
  - el pellizco, el giro, la inclinación y la cámara libre, con eventos de dedo reales;
  - el viaducto y la bici sobre el puente del río;
  - el Metroplús y el paseo;
- 54 partidas del bot sin errores (el límite de tiempo por partida subió de 600 a 900 s porque el reloj ahora corre más lento en el mapa);
- la auditoría del mapa (`node tools/auditoria-mapa.js`) con las cifras nuevas;
- capturas del viaducto, de las estaciones elevadas, de los puentes y de la cámara en sus ángulos.

**Qué falta:**
- Los pasos elevados siguen conectados con la vía de abajo en la cuadrícula: el GPS podría indicar un giro que en la realidad no existe. Arreglarlo pide una cuadrícula de dos niveles.
- Los deprimidos (túneles) todavía no se dibujan.

### 2026-11-18 · v1.6.0 · Los emblemáticos tal cual y la auditoría de El Metro

Pedido del autor: «continúa lo que falta y las sugerencias, por ahora haz los edificios más emblemáticos… y te dejo la auditoría de la otra IA».

1. **Edificios emblemáticos con su forma** (`tools/geo/sitios.py` → partes en `src/data/sitios.bin`, SIT4; en el juego, `22-sitios.js`). Cada uno se miró en el satélite a 30 cm por píxel y se contrastó con fuentes:
   - **Coltejer:** 36 pisos, con su remate que se angosta como una aguja.
   - **Edificio EPM:** 14 pisos en terrazas de vidrio con techos verdes.
   - **Biblioteca EPM:** volumen de piedra que se abre hacia arriba, sobre la Plaza de Cisneros.
   - **Catedral Metropolitana:** ladrillo, con sus dos torres de 51,8 m en la fachada sobre el Parque de Bolívar.
   - **La Candelaria:** dos torres con cúpulas de teja, mirando al Parque Berrío.
   - **San Ignacio:** dos torres, y su claustro de teja.
   - **Sagrado Corazón:** una torre con aguja alta.
   - **Palacio de la Cultura:** muros ajedrezados en negro y verde grisáceo, con su cúpula de hierro.
   - **Teatro Metropolitano:** planos de ladrillo inclinados, la torre del escenario y su plaza de ladrillo.
   - **Museo de Antioquia, Palacio Nacional, edificios Carré y Vásquez y la estación del Ferrocarril:** muros art decó.
   - **La Alpujarra:** 13 pisos con helipuerto.
   - **Biblioteca España:** las tres «rocas» de pizarra, inclinadas.
   - **153 iglesias más** con su torre en la fachada que mira a su parque.
   - Las partes son prismas con base elevada y muros que se pueden inclinar. Cada muro se ve solo si la cámara queda de su lado.
2. **Lugares que faltaban, en su sitio real:**
   - el Teatro Metropolitano, a unos 270 m de donde estaba;
   - el Museo de Antioquia;
   - el Hospital Marco Fidel Suárez, a 1,4 km;
   - la Terminal del Sur;
   - las iglesias principales de Itagüí, a 300 m, y Copacabana, a 400 m.

   Ahora hay 24 lugares con postal con su forma real. Plaza Botero sigue dibujada, con sus esculturas, junto al museo real. Un lugar dibujado a mano ya no le abre huecos a un edificio real que se sigue viendo.
3. **La auditoría de El Metro** (detalle en `docs/archivo/AUDITORIA-MAPA.md`):
   - **Río:** su perfil se quema al cargar el mapa (regresión isotónica) y se cierran sus huecos junto al agua: de 19 tramos que subían (hasta 22 m) a 1 (3 m), y de 5 cortes a 1.
   - **Quebradas cubiertas:** se ven como una línea tenue sobre la calzada (la Santa Elena bajo La Playa).
   - **Patios de trenes:** el patio‑taller del Metro en Bello, los talleres del Ferrocarril de Antioquia, el patio del Metro de la 80 y el del tranvía, con sus naves y su patio de rieles.
   - **Seguridad:** Content‑Security‑Policy, sin *referrer* y guardado y mensajes de red sin `__proto__`.
   - **Interfaz a 412 px:** los botones no tapan el minimapa, los textos caben en el círculo y la mano de ayuda se cierra con el primer movimiento.
   - **Horario real del Metro:** fuera de servicio los trenes no corren, y «Antes del primer tren» usa las 5:00 los domingos y festivos.
   - **Placas de lo poco conocido:** 16 datos en su lugar real, en el álbum, con 2 logros.
   - **Medir siempre igual:** `node tools/auditoria-mapa.js`.

**Qué se probó:**
- todas las pruebas (`tests/run.js`), con la CSP puesta, y 54 partidas del bot sin errores;
- rendimiento con CPU 4× lenta: mediana de 16,7 ms por cuadro;
- 133 estaciones y 45 lugares alcanzables;
- la herramienta de auditoría antes y después;
- capturas de los emblemáticos y de la interfaz a 412 × 915 y 412 × 640.

**Qué falta:** huellas reales para toda la ciudad. Antes hay que ajustar el ancho de las calles de ladera a las casas reales; si no, las casas quedarían sobre la calle.

### 2026-11-20 · v2.0.1 · Ramas unidas y Motor City 2.10

**Qué cambió:**
1. De la rama `revolucion-v2` (82b242d), que corría en paralelo, se trajo lo que faltaba (`src/js/96-accesible.js`):
   - **Alto contraste:** está en Más, junto a «Letra grande», y se aplica al arrancar;
   - **el metro y el tranvía sin casas debajo:** 536 casillas bajo A, B y T pasan a andén.

   Los trenes de noche ya estaban guardados con `Ride.metroOn()`. El **registro de claves del guardado** queda como tarea de la IA de EnCicla (`TAREAS-IA.md` §10). La rama no se fusionó entera porque es una línea vieja: habría revertido el Motor del Valle 1.2.0 y otros cambios.
2. **Motor City 2.10** en `motor-city/`:
   - las skills de los videos (`.claude/settings.json`);
   - el público simulado;
   - rutas por la calle;
   - atlas más livianos.

   El juego todavía no usa `motor-city/`, así que no cambia.

**Qué se probó:** `node tools/build.js` y `node tests/run.js`, con 2 pruebas nuevas (metro sin casas debajo y alto contraste).

**Qué falta:**
- el registro de claves del guardado;
- migrar a `motor-city/`.

### 2026-11-20 · v2.0.1 · Motor City 3.0 en `motor-city/`

**Qué cambió:** el motor 3.0 trae un solo mundo 3D con varias cámaras, fachadas, árboles low-poly, artilugios físicos y el mapa grande. El juego todavía no usa `motor-city/`, así que no cambia.

**Qué se probó:** `node tools/build.js` y `node tests/run.js`.

**Qué falta:** migrar a `motor-city/` para que EnCicla use la cámara 3D y los objetos físicos.


### 2026-11-20 · v2.0.1 · Lo del motor 3.0, adaptado a EnCicla (`src/js/97-motor30.js`)

**Qué cambió:**
1. **Calidad automática del 3.0:** mide el tiempo real entre cuadros (media móvil), reacciona en ~1 s y solo deja la resolución más baja si de verdad mejoró. Si no mejoró, vuelve atrás y no insiste por 60 s (la pantalla puede ir a 30 Hz).
2. **Artilugios físicos** (`MC.Objetos` del motor, a la escala de los sprites):
   - conos de obra en grupos de 3 en las ciclorrutas y balones en las plazas;
   - la bici los tumba y los hace rodar: saltan, caen, ruedan, rebotan contra las casas y se quedan quietos;
   - no frenan la bici.

**Qué se probó:** `node tools/build.js` y `node tests/run.js`, todas en verde, con una prueba nueva (3h3). También una captura en el mundo libre.

**Qué falta:** migrar a `motor-city/` para tener el mundo 3D único con sus cámaras.


### 2026-11-23 · ronda 3.6 · ChatGPT + Codex K-1/K-2/K-3 y C-130/C-133
**Firma: OpenAI GPT-6.** Se parte de `ccr-6f184fb6-vtpkye` (Claude 3.5), sin modificar otros repositorios.

**Arte:** 14 PNG originales para Comuna 13, Línea A, Las Palmas y corredor, en `arte/entregas/2026-11-23-gpt6-c130-c133/` con manifiesto SHA-256. Script reproducible `tools/generar-arte-lateral-gpt6.py`, workflow de validación geométrica `crear-arte-lateral-gpt6.yml`. Estilo aún **prototipo** y sujeto a revisión visual.

**K-1:** `75-graficos.js` ahora admite dibujo de suelo por fases reanudables; `99w-chunks-progresivos.js` difiere el render de cada trozo mediante rAF (presupuesto nominal 6 ms), fondo inmediato, caché LRU, cancelación y telemetría. Medición base de Claude en CPU×4: **24–89 ms/trozo**. **No se ha confirmado la meta final** p95 <50 ms y máximo <120 ms para 2 km, ya que ciertas fases indivisibles pueden exceder el presupuesto.

**K-2:** `tools/capas.js` empaqueta WebP sin pérdidas cuando cwebp está disponible, PNG cuando no; límite de crecimiento del HTML 1,5 MB; `99x-capas-laterales.js` dibuja 4 capas 21:9 y sprite 4×4, reemplaza magenta exacto y conserva el fallback si falta arte. Integraciones pequeñas en `99g-freerun.js` y `99p-ciclovia-skate-runner.js`.

**K-3:** `.github/workflows/publicar.yml`: construir y pasar Chromium antes de actualizar `gh-pages` (`main`) o `gh-pages-ensayo` (rama 3.6). Excluye del rsync y verifica por hash `/metro/` y `/descargas/`, protege `CNAME`.

**Pruebas añadidas:** `tests/prueba-gpt6-chunks.mjs`, V8 en `tests/revolucion-encicla.js` y `tests/run.js`. Los estados finales se verifican en Actions sobre el commit de entrega; no inferirlos de una ejecución anterior.

**Documentos:** `docs/archivo/PROMPTS-3.5-Claude.md` reconstruye el archivo que faltaba; `docs/archivo/ENTREGA-ENCICLA-3.6-GPT6.md` contiene diseño, archivos, pruebas, compromisos y pasos de integración.


**Auditoría regresión CI de ronda 3.6:** en la ejecución del commit `f9ddf0edc`, todo V8 y la mayoría de la batería pasaron, pero V7 midió solo 0,13 rad de ladeo 3D durante una curva, frente a un mínimo de 0,2 rad. Se corrigió el **realce visual** y velocidad de interpolación en `src/js/99d-mundo3d.js` (factor 1,8; límite ±0,65; filtrado 12 s⁻¹) sin alterar la física. Nueva batería obligatoria antes de fusión.

---

# Anexo D · Plan único (Gemini con Antigravity y ChatGPT con Codex)

## Plan único · Juega EnCicla + El Metro

**Para Gemini (con Antigravity) y ChatGPT (con Codex) · 19‑nov‑2026 · Escrito por Claude, a pedido del autor (OneZero).**

> ## REGLA DE ENTREGA (obligatoria)
> **Entrega ABSOLUTAMENTE TODO en UN SOLO DOCUMENTO** (un archivo Markdown).
> - Ahí va el reporte de pruebas, las fallas, las ideas, el código y el arte.
> - Nada de entregas sueltas, varios archivos, enlaces a otros documentos ni «ver el chat».
> - Si algo no cabe completo, divídelo dentro del mismo documento en secciones numeradas.
> - El formato del documento está al final, en la sección 6.
>
> **Para que lo de EnCicla entre sin tocar el resto:** sigue [`docs/INTEGRAR.md`](INTEGRAR.md). Ahí está:
> - el registro de vehículos (`JE.vehiculos.registrar`) y el de modos (`JE.modos.registrar`);
> - la trama en datos (`contenido/guion/misiones.json`);
> - las reglas del arte, el mapa y las pruebas.

### 1. Los dos juegos y lo que comparten
| | Juega EnCicla | El Metro |
|---|---|---|
| De qué trata | Arcade de acción por actividades: los oficios reales de EnCicla, la bici pública del Valle de Aburrá | Juego contemplativo del Metro de Medellín, que sirve de guía para turistas: manejar, operar y pasear por la ciudad |
| Repositorio | `juanfeliperico369-stack/BicicletasUno` (la rama de trabajo más reciente) | `juanfeliperico369-stack/MetroZero` (rama `motor-valle`, que es la v1.4.0 más el motor) |
| Jugar | https://juanfeliperico369-stack.github.io/BicicletasUno/ | https://juanfeliperico369-stack.github.io/MetroZero/ |
| Código | `src/js/NN-nombre.js` (se juntan en orden) y `tools/build.js` → `dist/juega-encicla.html` | `src/js/NN-nombre.js` y `tools/build.mjs` → `dist/index.html` |
| Pruebas | `node tests/run.js` | `node tools/test.mjs` |
| Estado | `docs/BITACORA.md`, `docs/GUIA.md` y `dist/ENCICLA-TODO.md` | `docs/BITACORA.md`, `docs/PLAN.md` y `arte/06-guia-unica-ia.md` |

**El tercer juego, para tomar su jugabilidad: Run Scooter.**
- **Repositorio:** `juanfeliperico369-stack/RunRunZero`. Las ramas `main` y la de trabajo más reciente.
- **Jugar:** https://juanfeliperico369-stack.github.io/RunRunZero/
- **Qué es:** un corredor sin fin en 3D por la ciclovía, con scooter, bici, skate, patines y monopatín eléctrico; monedas, regalos y las páginas perdidas de EMSAY; funciona sin internet.
- Es del mismo autor: su jugabilidad y sus vehículos se pueden adaptar a los otros dos juegos (misiones M4 y M5).

**Lo que comparten: el mismo mapa.**
- Está en `motor-valle/` (contrato en `motor-valle/MOTOR.md`). Es la misma tubería y las mismas fuentes: OpenStreetMap vía Overture, capas oficiales de Medellín y relieve SRTM.
- EnCicla lo usa en casillas de 10 m (1 m = 1,6 px) y El Metro en casillas de 20 m (en metros).
- **Regla:** el mapa solo se cambia en `motor-valle/` del repositorio de EnCicla, con la versión subida en `VERSION.json`, y se copia al otro con `node motor-valle/sincronizar.mjs`.
- Todo lo demás es de cada juego, que es una obra aparte: módulos, mecánicas, trama, estilo y Easter eggs.

**Condiciones de los dos:**
- un solo HTML que funciona sin internet y sin librerías externas;
- textos en español de Colombia y fluido en un celular medio;
- atribución de OpenStreetMap (ODbL), Overture y las capas oficiales;
- nada de datos personales.

### 2. El reparto: dos trabajos con las mismas misiones
| Trabajo | Quién | Qué hace en cada misión |
|---|---|---|
| **Trabajo 1 · CÓDIGO** | **Gemini con Antigravity** | Prueba, encuentra fallas y escribe el código: mecánicas, modos, motor del mapa y pruebas. |
| **Trabajo 2 · ARTE** | **ChatGPT con Codex** | Diseña y produce el arte de la ciudad, los vehículos, los modos y los personajes, como código de dibujo (Canvas 2D, WebGL o SVG en línea), paletas y medidas. |

(Si el autor lo prefiere, los dos trabajos se intercambian. Las misiones son las mismas para los dos.)

Cada misión se hace para **los dos juegos**. El código y el arte de cada uno quedan separados: lo de EnCicla en su repositorio y lo de El Metro en el suyo.

### 3. Las misiones (iguales para los dos trabajos)

#### M1 · Probar a fondo, encontrar fallas y proponer ideas innovadoras
- **Código:**
  - Corre las pruebas de cada juego y juega cada modo en un celular (412 × 915) y en un computador.
  - Reporta cada falla: pasos para reproducirla, lo esperado y lo que pasa, archivo y línea, gravedad y el arreglo propuesto en código.
  - Mide el rendimiento: cuadros por segundo en el centro de Medellín, con la cámara girada y lejos.
- **Arte:**
  - Revisa lo que se ve mal o no se entiende: textos encimados, colores sin contraste, íconos confusos o escalas equivocadas.
  - Por cada cosa, una captura descrita y su arreglo visual.
- **Ideas:** al menos 10 por juego, innovadoras y posibles en un HTML sin librerías, ordenadas por impacto y esfuerzo.

#### M2 · El mapa único: terminar de detallarlo
- **Código** (en `motor-valle/`, según su hoja de ruta F2–F4):
  - Pasar al motor los generadores de capas de El Metro (vías, edificios, puentes, ciudad, rieles, Metroplús y rutas), con salida para los dos.
  - Escribir un solo cargador `motor-valle/js/valle.js` para los dos juegos.
  - Agregar los deprimidos o túneles (`is_tunnel`).
  - Hacer una cuadrícula de dos niveles para que el GPS no conecte un puente con la calle de abajo.
  - Ampliar la auditoría del mapa para medir los dos juegos con las mismas cifras.
- **Arte:**
  - Detallar el mapa: barrios de ladera, quebradas, parques, separadores, andenes, mobiliario, vegetación por zona, más lugares emblemáticos con su forma real, y noche y lluvia.
  - Entregar por cada elemento sus colores, medidas y el código para dibujarlo.

#### M3 · Mejores gráficos en cada modo de juego
- **Código:** optimizar y mejorar el dibujo de cada modo, sin perder fluidez:
  - EnCicla: ciudad 3D, pixel clásico, vista panorámica, mapa grande y minijuegos de los oficios;
  - El Metro: cabina, Ciudad Libre, vista 3D, maqueta y Metrocable.
- **Arte:** una guía de estilo para cada modo con paleta, luz, sombras y tipografía en pantalla. Además, los diseños nuevos que falten:
  - escenarios de los minijuegos;
  - interiores de las estaciones;
  - pantallas de inicio y de resultado.

#### M4 · RunScooter en los dos juegos: endless runner en bici, en primera y tercera persona 3D
Se toma la jugabilidad de *endless runner* de **Run Scooter** (`juanfeliperico369-stack/RunRunZero`, https://juanfeliperico369-stack.github.io/RunRunZero/, del mismo autor) y se adapta a cada juego. Se reutiliza su motor de carrera en 3D (carriles, saltos, obstáculos, monedas y regalos) y se pasa al mapa real:
- **Código:**
  - Un modo «carrera sin fin» en bici, en 3D con vista en **primera persona** (manubrio) y en **tercera persona** (detrás de la bici).
  - Corre por calles reales del mapa único: carriles, obstáculos, saltos, rampas, monedas u hojas, y un ritmo que acelera.
  - Funciona con el control táctil de los dos juegos y es fluido en un celular medio.
  - En EnCicla va por las ciclorrutas; en El Metro, a lo largo de las líneas y los corredores del Metroplús.
- **Arte:**
  - La bici y el ciclista vistos de atrás y en primera persona (manubrio y manos).
  - Obstáculos de Medellín: huecos, conos, motos, perros, chazas y charcos.
  - El horizonte del valle, las montañas en capas, la luz de cada hora y los efectos de velocidad.

#### M5 · Más vehículos para un mundo abierto más jugable
- **Código:** se puede subir y bajar de cada vehículo en el mundo abierto, cada uno con su física y su sonido:
  - scooter, moto, carro, taxi, bus alimentador, bus del Metroplús, tranvía y metro (en El Metro);
  - en EnCicla, la bici, la bici eléctrica, el scooter, el camión de Balance y caminar;
  - de Run Scooter se traen el skate, los patines y el monopatín eléctrico, con su manejo, a los dos juegos.

  Hay reglas de tránsito y de dónde puede ir cada uno.
- **Arte:** cada vehículo visto desde arriba, en 3D en primera y tercera persona, y de lado, con su librea real cuando exista, luces de noche y su sombra.

#### M6 · La trama del mundo abierto, con fragmentos cruzados
- **Código:** misiones del mundo abierto que usan los vehículos de M5 y el modo de M4.
  - Personajes que aparecen en los dos juegos, cada uno en su papel.
  - **Easter eggs cruzados:** fragmentos de la historia de El Metro escondidos en EnCicla, y al revés.
  - Un guion en datos (JSON) por juego.
- **Arte:** retratos de los personajes, escenas o cinemáticas, objetos de la trama y señales en el mapa para los Easter eggs.

### 4. Lo que pide Claude para Juega EnCicla (que es lo que Claude va a armar)
1. **Fallas:** la lista de M1 para EnCicla, con prioridad. Sobre todo:
   - los gestos de dos dedos en celulares reales;
   - los puentes y el viaducto (cuándo vas arriba o abajo);
   - el paseo guiado;
   - la velocidad elegible;
   - la calidad automática.
2. **RunScooter para EnCicla:**
   - el diseño del modo (reglas, puntaje, ritmo, obstáculos) y el código del modo;
   - el arte de la bici EnCicla (verde, con la canasta) en primera y tercera persona, como funciones de Canvas o WebGL autocontenidas.
3. **Vehículos de EnCicla:** scooter y bici eléctrica jugables, con sus sprites desde arriba (16 px por casilla, 1 m = 1,6 px) y en 3D.
4. **Mapa:** túneles y deprimidos (dibujo y datos) y la cuadrícula de dos niveles para los pasos elevados, con el diseño del cambio en `motor-valle/`.
5. **Trama:** misiones del modo libre de EnCicla con los fragmentos de El Metro para sus Easter eggs, en el formato de `contenido/guion/*.json`.
6. **Gráficos:**
   - la guía de estilo de la ciudad 3D de EnCicla para la noche, la lluvia y la niebla;
   - los interiores de las estaciones EnCicla;
   - mejores casas de ladera.

### 5. Después de la entrega
Claude arma lo entregado en Juega EnCicla: revisa, prueba, integra y publica la «revolución» (v2.0): HTML, APK y enlace. La IA de El Metro hace lo mismo en El Metro. El mapa sigue siendo uno solo, en `motor-valle/`.

### 6. Formato del documento único de entrega
1. **Resumen:** qué se hizo y qué falta.
2. **M1 a M6, cada una con:**
   - lo que se hizo;
   - el código completo de cada archivo nuevo o cambiado, con su ruta (`src/js/NN-nombre.js`) y su juego;
   - el arte como código de dibujo y especificaciones (paleta en hexadecimal, medidas en metros y en px);
   - cómo probarlo.
3. **Reporte de pruebas y fallas:** una tabla por juego.
4. **Ideas innovadoras:** por juego, ordenadas por impacto y esfuerzo.
5. **Lista de verificación:** qué se probó y en qué dispositivo.

**Todo en este único documento.**

---

# Anexo E · Cómo integrar lo nuevo (vehículos, modos, trama, arte, mapa y pruebas)

## Integrar lo nuevo en Juega EnCicla

**Para Gemini con Antigravity, ChatGPT con Codex y cualquier agente que entregue código o arte para EnCicla · v1.7.2 · 19‑nov‑2026.**

Esta guía dice **dónde y cómo** entra cada cosa del [plan único](PLAN-UNICO-IA.md):
- un vehículo;
- un modo de juego (la carrera sin fin de Run Scooter);
- una misión de la trama;
- el arte;
- un cambio del mapa;
- sus pruebas.

Si lo entregado sigue esta guía, entra sin tocar el resto del juego.

### 0. Reglas que no se negocian
- **Un solo HTML**, sin librerías externas (nada de Three.js, Phaser ni CDN) y sin internet. WebGL o Canvas 2D a mano.
- **Español de Colombia, todo público.** Sin datos personales.
- **Fluido en un celular modesto.** En la prueba con la CPU 4 veces más lenta, la mediana debe quedar por debajo de 40 ms por cuadro.
- **No romper el guardado** (`localStorage` `juegaencicla.v1`, objeto `Save.data`):
  - campos nuevos con valor por defecto (`S.x || (S.x = …)`);
  - nunca renombrar ni borrar los que ya existen.
- **El arte va como código de dibujo**, con respaldo procedural: si falta un dibujo nuevo, el juego usa el de siempre.
- **El mapa solo se cambia en `motor-valle/`** (ver [MOTOR.md](../motor-valle/MOTOR.md)).
- **Pruebas en verde:** `node tools/build.js` y `node tests/run.js` deben terminar en `✓ TODAS LAS PRUEBAS PASARON`.

### 1. Dónde va cada archivo
Los archivos de `src/js/` se juntan **en orden alfabético** en `dist/juega-encicla.html`. El número del nombre decide el orden.

| Qué | Archivo nuevo | Por qué ahí |
|---|---|---|
| Arte (funciones de dibujo) | `src/js/11-arte-<tema>.js` | Después de `10-art.js` (`Art`, `PAL`, `prect`…) |
| Vehículos | `src/js/26-veh-<id>.js` | Después del registro `25-vehiculos.js` |
| Modos y juegos | `src/js/94-<id>.js` (ya están `91-runner.js`, `92-vehiculos.js` y `93-trama.js`) | Después del registro `91-modos.js` y antes de `95-promo.js` y `99-boot.js` |
| Trama y textos | `contenido/guion/<nombre>.json` | `tools/build.js` lo embebe como `GUION.<nombre>` |
| Datos del mapa | `motor-valle/` | Nunca a mano en `src/data/` |
| Pruebas | una sección `3x)` en `tests/run.js` | Antes de `4) Rendimiento` |

**En la v2.0 ya están:**

| Archivo | Qué es |
|---|---|
| `91-runner.js` | Run EnCicla 3D |
| `91-taller-arte.js` | TallerValle: el arte de ChatGPT |
| `92-ciclovia.js` | La carrera de 3 carriles |
| `92-vehiculos.js` | Los 7 vehículos de Gemini |
| `93-trama.js` | «Ruedas y Rieles» |
| `94-revolucion.js` | Las une: las carreras en el menú, el Taller y el boleto |

Un vehículo nuevo con `libre: 1` sale solo en el Taller. Su dibujo de lado sale de TallerValle si se agrega a `ARTE_VEH`.

### 2. Un vehículo nuevo (M5: scooter, bici eléctrica, skate, patines, monopatín)
**Registro:** `src/js/25-vehiculos.js`. Ahí también están las cifras exactas de los tres de siempre: la bici EnCicla, a pie y el camión de Balance.

```js
/* src/js/26-veh-scooter.js */
const _scooterCache = {};
function scooterTop(col) {   // visto desde arriba, mirando al norte y centrado · 16 px por casilla (1 m = 1,6 px)
  if (_scooterCache[col]) return _scooterCache[col];
  const c = document.createElement('canvas'); c.width = 8; c.height = 16; const b = c.getContext('2d');
  prect(b, 3, 1, 2, 14, '#23272f');      // tabla (1,0 m × 0,15 m)
  prect(b, 1, 2, 6, 1, '#d6dde6');       // manubrio
  prect(b, 2, 6, 4, 5, col);             // conductor (hombros)
  pdisc(b, 4, 8, 2, SKINS[1]);           // cabeza
  return (_scooterCache[col] = c);
}
JE.vehiculos.registrar('scooter', {
  n: 'Scooter eléctrico', corto: 'scooter', icon: '🛴',
  fis: { max: 70, acc: 45, brk: 80, coast: 30, w0: 4.2, w1: 2.2, tw: .08, r: 2.2 },   // px/s del diseño de 8 px (la bici: 60/30/72/40)
  asist: 1,                                   // motor: no se frena en las subidas
  suelo: t => t === TT.STEPS ? 0 : t === TT.GRASS ? .35 : (SURF[t] || .5),   // no sube escaleras, en el pasto casi no anda
  timbre: 1, bajar: 1, libre: 1,              // con timbre, se parquea y sale en el selector «Vehículo» del modo libre
  gasto: .05,                                 // energía por segundo en el modo libre (la bici gasta 0,35)
  spr: R => scooterTop(R.mode.shirt || PAL.vd),
  lado: (b, x, y, R, yo, fase) => { prect(b, x - 6, y - 3, 12, 2, '#23272f'); prect(b, x + 4, y - 14, 2, 11, '#d6dde6'); Art.person(b, x - 1, y - 3, yo, 0, 1); }   // vista panorámica
});
```

**Campos:**

| Campo | Qué es | Si falta |
|---|---|---|
| `n`, `corto`, `icon` | Nombre, nombre corto y emoji para avisos y botones | `n` = id |
| `base` | De quién hereda: `'bike'`, `'walk'` o `'truck'` | `'bike'` |
| `fis` | `max`, `acc`, `brk` y `coast` en px/s del diseño de 8 px (×`WK` y ×la velocidad elegida); `w0` y `w1` giro en rad/s parado y a toda marcha; `tw` inercia del giro en s; `r` radio de choque en px | Los de la base |
| `suelo(t)` | Multiplicador de la velocidad por tipo de casilla (`TT`) | El de la base |
| `loma` | `[k, mín, máx]`: en la pendiente `p`, la velocidad se multiplica por `clamp(1 − k·p, mín, máx)` | El de la base (bici `[2.2, .5, 1.32]`) |
| `asist` | `1`: no se frena en subida | No |
| `solido(t)` | `true` si no puede entrar a la casilla `t` | El de la base (`SOLID`) |
| `via` | `1`: solo por calles; el GPS y las salidas van por la vía | No |
| `spr(R)` | Lienzo visto desde arriba, mirando al norte | El de la base |
| `lado(b, x, y, R, yo, fase)` | Dibujo de lado en la vista panorámica | El de la bici |
| `timbre`, `bajar`, `libre`, `gasto` | Timbre, parquear, salir en el selector «Vehículo» del modo libre (`92-vehiculos.js`) y energía | `0`, `1`, `0`, la de la bici |

**API:**
- `JE.vehiculos.usar('scooter')`: súbete ya, en la partida actual.
- `JE.vehiculos.libres()`: los que se eligen en el modo libre.
- `JE.vehiculos.mejorar('bike', { spr, lado })`: arte nuevo para uno de siempre. Su física no se cambia: está probada.

### 3. Un modo nuevo (M4: la carrera sin fin)
**Registro:** `src/js/91-modos.js`. El modo sale solo en la pestaña **Ruta**, debajo de la carrera de postales, con un botón por nivel. Antes de empezar se ven sus metas y sus reglas. Gana estrellas por nivel, pero no toca la racha, las mejoras ni los logros del escalafón.

```js
/* src/js/92-sinfin.js */
class ModoSinFin extends Mode {
  constructor(role, turno, opt) {
    super(role, turno, opt);                        // this.t, this.score, this.rng (semilla), this.mods, this.goals…
    this.view = { kind: 'px', dw: 320, dh: 180 };   // búfer de 320×180 px que se escala a la pantalla ('fit': sin pixelar)
    this.vel = [9, 12, 15][turno - 1];              // m/s según el nivel; turno = nivel (1, 2, 3)
    this.dist = 0; this.carril = 1;
    this.goal('Recorre 800 m', true, () => this.dist >= 800, () => Math.round(this.dist) + ' m');
    this.goal('Recoge 20 hojas', false, () => this.hojas >= 20, () => (this.hojas | 0) + '/20');
  }
  update(dt) {                                      // dt en segundos (máx. 0,05)
    this.t += dt; const d = Input.dir();            // joystick o teclado: { x, y, m } (m de 0 a 1)
    if (d && d.m > .5 && !this.giro) { this.carril = clamp(this.carril + Math.sign(d.x), 0, 2); this.giro = 1; } else if (!d || d.m < .3) this.giro = 0;
    this.dist += this.vel * dt; this.score = Math.round(this.dist / 10);
    if (this.choco) this.end();                     // end(): termina y muestra el resultado
  }
  render(V) { const b = V.b; b.fillStyle = '#7ec8ff'; b.fillRect(0, 0, 320, 180); /* … el camino en 3D … */ }
  hud(V) { this.btns = []; V.text(Math.round(this.dist) + ' m', 12, 40, { size: 18, color: '#fff', bg: '#0a2342cc', pad: 4 }); }
  pointer(type, vx, vy, cx, cy) { if (type === 'down') { this.carril = clamp(this.carril + (cx < V_W() / 2 ? -1 : 1), 0, 2); return true; } return super.pointer(type, vx, vy, cx, cy); }
  bot() { /* lo que haría un jugador: para las pruebas */ }
}
const V_W = () => View.w;
JE.modos.registrar({
  id: 'sinfin', name: 'Carrera sin fin', cls: ModoSinFin, emoji: '🛴',
  niveles: ['Fácil', 'Rápida', 'Turbo'],
  desc: 'Por la ciclorruta: esquiva huecos y conos, salta y recoge hojas.',
  how: ['Desliza a los lados para cambiar de carril.', 'Arriba para saltar los huecos.', 'Cada 200 m va más rápido.']
});
```

**Lo que el juego llama en el modo:**

| Método | Cuándo |
|---|---|
| `update(dt)` | Cada cuadro, sin pausa |
| `render(V)` | Dibujar en `V.b` (Canvas 2D del búfer, en px de `view`) |
| `renderTop(V)` (opcional) | Capa nítida en `V.ctx`, la pantalla |
| `hud(V)` | Textos y botones del lienzo: `V.text(t, x, y, { size, color, bg, pad, align, body })` y `this.button(…)` |
| `info()` | Lo de arriba: `{ clock, score, chips: [{ t, c }] }` |
| `actions()` | Botones redondos de la derecha: `[{ id, icon, label, fn }]` |
| `pointer(type, vx, vy, cx, cy)` y `key(e)` | Toque y teclado |
| `result()` | Por defecto sale de las metas: las obligatorias (`main`) aprueban y cada meta cumplida es una estrella |

**Vistas (`this.view.kind`):**
- `'px'`: búfer pixelado de `dw × dh`;
- `'fit'`: el mismo búfer, suave;
- `'map'`: la ciudad, con `MapMode` y `this.setupRide({ start: { x, y } })`, como los oficios.

Para **WebGL**, crea tu propio `<canvas>` encima de `#cv` en el constructor y quítalo cuando termine el modo.

**El mapa real para la carrera:**

| Llamada | Devuelve |
|---|---|
| `JE.map.lanes` | Ciclorrutas: polilíneas con `len` en px; `cv` es la ciclovía |
| `JE.map.at(L, s)` | `{ x, y, a }` a `s` px del inicio |
| `JE.map.project(L, x, y)` | `{ s, d }` |
| `JE.map.slope(x, y, a)` | La pendiente real |
| `JE.map.get(tx, ty)` | El tipo de casilla (`TT`) |
| `JE.map.lanesNear` | Las ciclorrutas cercanas |
| `JE.map.district` | El barrio |

Unidades: `TS = 16` px por casilla de 10 m (1 m = 1,6 px).

**Utilidades:**
- **Sonido:** `Snd.sfx('tap' | 'coin' | 'ok' | 'bad' | 'win' | 'star' | 'bell')` y `Snd.note(n, { type, v })`.
- **Avisos:** `JE.ui.toast(texto)`.
- **Guardar lo propio:** `const J = Save.data.juegos || (Save.data.juegos = {});` y luego `Save.save()`.
- **Para probar sin el menú:** `Game.start('sinfin', 1, { seed: 1, nov: NOVEDADES[0] })`.

### 4. Una misión de la trama (M6)
**Archivo:** `contenido/guion/misiones.json`. Son misiones del modo libre. Salen una o dos por día, las mismas todo el día, antes de las misiones menores. El lector está en `src/js/83-guion.js` (`guionMisiones`).

```json
{
  "id": "efrain-1",
  "txt": "Saluda a don Efraín, que cuida la red del Metro, en el Parque Norte",
  "lugar": "parquenorte",
  "nombre": "Don Efraín",
  "dias": "sabado|domingo|festivo",
  "desde": "8:00 a. m.",
  "hasta": "5:00 p. m.",
  "req": ["rosalba-1"],
  "h": 10,
  "xp": 25,
  "despues": "🔧 Don Efraín: «La red no es de hierro: es de la gente que la cuida.»",
  "huevo": "metro-efrain"
}
```

**Campos:**

| Campo | Qué es |
|---|---|
| `lugar` | Un id de `LUGARES` (`src/js/19-lugares.js`: `botero`, `pies`, `parquenorte`, `comuna13`…) o `[lat, lon]` |
| `dias` | `semana`, `sabado`, `domingo` y `festivo`, separados con `|`, o `todos` |
| `desde` y `hasta` | La hora, con el formato `7:00 a. m.` |
| `req` | Misiones de la trama que ya se deben haber hecho |
| `repite` | `true`: se puede repetir |
| `h` y `xp` | Hojas y experiencia |
| `despues` | Una frase o una lista, al cumplirla |
| `huevo` | El fragmento escondido (Easter egg) que queda en `Save.data.huevos` |

Lo hecho queda en `Save.data.tramaHechas`. (`Save.data.trama` es el estado de la trama «Ruedas y Rieles» de `93-trama.js`.)

**Los otros guiones** son JSON en la misma carpeta:
- `dia_del_valle.json`: la campaña, con un capítulo por turno;
- `ciudad.json`: lo que dice la ciudad por momento;
- `tutor.json`: los consejos por oficio;
- `fiestas.json`: los saludos de fiesta;
- `metro.json`: los huevos de pascua de El Metro, con Rosalba, su nieta y don Efraín.

### 5. El arte (M2, M3, M4 y M5)
- **Siempre código de dibujo:** Canvas 2D (o WebGL) que pinta en un lienzo propio, guardado en caché por clave (`color`, `fase`). Nada de imágenes externas.
- **Escala:** 16 px por casilla de 10 m, es decir 1 m = 1,6 px. Las vistas desde arriba miran al norte y van centradas. En la ciudad 3D, la altura se da en pisos (1 piso ≈ 3 m).
- **Paleta base** (`PAL` en `10-art.js`):

  | Nombre | Color |
  |---|---|
  | azul | `#0a2342` |
  | verde EnCicla | `#9bd341` |
  | crema | `#f4efd8` |
  | ámbar | `#ffc93c` |
  | coral | `#ff6b5a` |
  | cielo | `#56c7ff` |

  También están `SKINS`, `SHIRTS`, `HELMETS` y `BIKES`.
- **Ayudas:**
  - `prect(b, x, y, w, h, col)`, `pdisc(b, x, y, r, col)` y `pline(b, x0, y0, x1, y1, col)`;
  - `shade(col, k)` aclara u oscurece;
  - `Art.night(min)`: de 0 (día) a 1 (noche), para las luces y las ventanas encendidas.
- **El sistema Metro** se dibuja con `SisSpr` (`74-sistema.js`), que es el diseño de El Metro: no se duplica.
- **Arte nuevo para algo que ya existe:** se cambia la función y se deja la anterior como respaldo. En los vehículos se usa `JE.vehiculos.mejorar`.

### 6. Un cambio del mapa (M2: túneles, deprimidos, cuadrícula de dos niveles)
- Va en `motor-valle/`: `geo/build.py` y `geo/alturas.py`, o una capa nueva en `motor-valle/capas/`. Hay que subir la versión en `VERSION.json`.
- Se genera con `node motor-valle/motor.mjs encicla` y se copia a El Metro con `node motor-valle/sincronizar.mjs ../MetroZero`.
- **Cómo lo lee el juego:** los puentes y el viaducto llegan por `alturas.json` y `76-altura.js`. Un túnel puede seguir el mismo camino, con un nivel `-1`: va debajo de la calle, sin dibujarse encima.

### 7. Pruebas
1. `node tools/build.js`: compila `dist/juega-encicla.html` y `dist/ENCICLA-TODO.md`.
2. `node tests/run.js`: autotest, minijuegos, 54 partidas del bot, interfaz sin encimados, cada versión (3k, 3l, 3m…) y rendimiento.
3. **Una sección nueva** por cada cosa entregada, como la `3m` (registro de vehículos, modos y trama):
   - registra lo nuevo;
   - juégalo unos segundos;
   - comprueba que no deja errores (`JE.errors`);
   - limpia lo que creó.
4. **Juégalo de verdad:**
   - en un celular de 412 × 915 y acostado (915 × 412);
   - en un computador;
   - de día y de noche, con lluvia;
   - en 3D, en pixel y en la vista panorámica.

### 8. La entrega
Según el plan único, **todo en un solo documento**:
- el código completo de cada archivo nuevo o cambiado, con su ruta;
- el arte como código;
- cómo se probó.

Claude lo arma en el juego, corre las pruebas y lo publica.

---

# FIN DEL DOCUMENTO
