# Relevo · la sección de EnCicla (25‑dic‑2026)

> **Lo decidió el autor el 15‑dic‑2026:** cada proyecto tiene su sección. Esta es la de **EnCicla**: **Juega EnCicla** (la edición original, 2D vectorial) y **EnCicla 3D** (el mismo juego sobre el valle 3D). La llevan dos IA en relevo, que trabajan como una sola: lo que una deja, la otra lo retoma desde aquí.
> El 19‑dic el autor pidió **centrar el proyecto**: un solo punto de entrada, como Run City (`Run-City/docs/RELEVO-SECCION-RUN-CITY.md`) y el motor (`motorcity/docs/BIBLIA-MOTOR-CITY.md`).
>
> **20‑dic: proyecto estabilizado.** Todas las ramas pendientes quedaron en `main`; los documentos viejos o repetidos pasaron a `docs/archivo/` (historia, no mandan); las acciones de GitHub van fijas a su commit y las APK se firman con llave estable cuando exista el secreto.
>
> Este documento **manda sobre los relevos, rondas y listas de tareas anteriores** del repositorio (§ 7). Los pedidos del autor mandan sobre todo.

---

## 1. El prompt (pégalo tal cual en la sección nueva)

> Eres la IA a cargo de **EnCicla**, con el mando del juego. Son dos ediciones de un mismo videojuego: **Juega EnCicla** (la original, 2D vectorial, un solo HTML) y **EnCicla 3D** (el mismo juego entero, con el mapa jugable en el valle 3D). Es un arcade de movilidad sobre el sistema de bicicletas públicas del Valle de Aburrá, del Usuario al Supervisor. El autor y dueño es Juan Felipe Rico; lo presentó a EnCicla el 16‑dic‑2026 y está en conversación con ellos (§ 4).
>
> **Repositorios:**
> - `juanfeliperico369-stack/BicicletasUno`: el tuyo. Trabajas en tu rama y con PR a `main`.
> - `juanfeliperico369-stack/Run-City`: solo lectura y opcional. Desde la 3.18.0 el motor 3D vive en EnCicla (`src/3d/motor`); Run City es de donde se traen sus mejoras, cuando se quieran (`node tools/motor-3d-traer.mjs ../run-city`).
> - `juanfeliperico369-stack/MetroZero`: solo lectura (los datos del transporte, y `/metro/` se publica en el mismo sitio).
> - `juanfeliperico369-stack/motorcity`: solo lectura (el motor de referencia en `motor-city/` y la propiedad intelectual).
>
> **Lee, en este orden:**
> 1. `CLAUDE.md`;
> 2. `docs/RELEVO-SECCION-ENCICLA.md` (este: el estado, las reglas, lo que falta y los límites);
> 3. `docs/BIBLIA-ENCICLA.md`, el juego entero en un documento;
> 4. `docs/DOCUMENTACION-DEL-VIDEOJUEGO-ENCICLA-2026-12-17.md`, la ficha técnica que se le entregó a TI;
> 5. `docs/GUIA.md` (el código por archivo) y las últimas entradas de `docs/BITACORA.md`.
>
> **Reglas que no se negocian:** las del § 3.
>
> **Tu trabajo, en orden:** el § 5. Lo primero es comprobar que `main` sigue en verde y publicado.
>
> **Cada entrega:** su versión en `app/android/app/build.gradle` (`versionCode` y `versionName`), las pruebas en verde, la entrada en `docs/BITACORA.md`, la biblia al día si cambió algo del juego, y un informe al autor de 5 a 10 líneas con los links. Si se te acaba el contexto, pon al día el § 5 de este documento antes de irte.

---

## 2. Los repositorios y cómo se relacionan

| Repositorio | Qué es | Qué haces ahí |
|---|---|---|
| **`BicicletasUno`** | Juega EnCicla (`src/js`, `src/data`, `contenido/`), EnCicla 3D (`src/3d`), la app Android (`app/`), la página (`landing/`), las pruebas y los documentos | Todo, en tu rama y con PR |
| `Run-City` | El juego de mundo abierto, con su propia sección. Da el valle 3D | Nada. Si necesitas un cambio en el valle, se pide en `Run-City/coord/buzon/` |
| `MetroZero` | El Metro original y El Metro 3D, con su sección | Nada. Comparte el sitio web: **nunca borres `/metro/`** al publicar |
| `motorcity` | El motor y la propiedad intelectual de todo el proyecto | Nada |

**El motor 3D, propio (desde la 3.18.0).** `src/3d/motor/` guarda los 38 módulos (three.js, el mundo del valle, el acabado y los modelos) y los datos del valle (`mundo/valle/ciudad`, 175 MB en 5.880 archivos pequeños). `src/3d/motor/ORIGEN.json` anota de qué commit de Run City nació, y `AVISO-LEGAL.md` guarda las atribuciones de los datos. `tools/build-3d.mjs` ya no busca ningún otro repositorio, y los flujos de GitHub tampoco. Para traer mejoras de Run City: `node tools/motor-3d-traer.mjs <carpeta-de-run-city>` y después las pruebas del 3D.

---

## 3. Las reglas
- **Nadie sube directo a `main`.** Rama, PR y pruebas en verde. Nunca se fuerza un push ni se reescribe la historia: es la prueba de autoría del autor.
- **No se publica en rojo:** `publicar.yml` construye y prueba antes de publicar; no se baja una meta para que pase.
- **El guardado no se rompe:** `juegaencicla.v1`. Lo nuevo va con valores por omisión.
- **Las dos ediciones son el mismo juego.** Lo que se agrega al original llega al 3D sin código aparte (el 3D solo cambia el mapa jugable). El 3D no cambia las reglas, los textos ni la interfaz del original.
- **Cámara y arte** (pedido del 25‑nov y del 13‑dic): una sola cámara; en el 3D arranca cenital y se ajusta hasta casi tercera persona. Nada pintado en el suelo: la guía del camino son chevrones en el aire.
- **Lo que ve el jugador:** español de Colombia, para todo público, sin nombres de IA ni notas de trabajo. El juego es una demo no oficial: los datos son aproximados y lo dice (`AVISO-LEGAL.md`). El logo oficial de EnCicla solo con su licencia.
- **El código, limpio** (pedido del 16‑dic): los comentarios explican qué hace el código, sin firmas de IA ni rondas. `node tools/comentarios-tragados.mjs` debe pasar.
- **Seguridad:** ninguna llave, contraseña ni token en el repositorio. Lo secreto va en *Secrets* (`SECURITY.md`). El juego no recoge datos personales ni carga nada de otros sitios.
- **Un solo HTML, sin internet ni librerías** en la original. El 3D lleva three.js empaquetado y sus sectores.
- Nada se da por hecho sin jugarlo en el navegador a 412 × 860.

---

## 3b. Cómo quiere trabajar el autor (20‑dic, manda)
- **Preciso y ágil:** sin chats de contexto ni capturas; esfuerzo según la tarea (avisar si algo pide más nivel o modelo). Verificar por sintaxis y conexión de archivos; pruebas largas solo cuando el autor lo pida o antes de una entrega completa.
- **Tres propósitos:** cada versión profesional y completa (nada de demos); diseño gráfico original (inspiración, nunca copia de material ajeno); un juego divertido, atractivo, intuitivo y profundo.
- **Investigar proyectos parecidos** para tomar caminos e ideas, adaptándolas; nunca usar material de otros dentro del juego.
- **Plan por fases que cambia** con las ideas nuevas; lo que se le pide a las IA se integra de una vez, sin auditar el trabajo de las otras. Las fallas las señala el autor y se corrigen de inmediato.
- **Registro corto:** cada pedido, qué se hará y su estado (**Completado**, **En proceso**, **No completado**) en el § 5 y en `docs/BITACORA.md`. Este relevo, siempre al día. Skills y plugins compartidos entre repositorios con sus instrucciones por IA.

## 4. Lo que hay hoy: la v4.2.0 (25‑dic‑2026)

**Los links:**

| | Web | APK de prueba (*debug*) |
|---|---|---|
| Juega EnCicla | https://juanfeliperico369-stack.github.io/BicicletasUno/ | https://github.com/juanfeliperico369-stack/BicicletasUno/releases/download/v4.2.0/JuegaEnCicla-v4.2.0-debug.apk |
| EnCicla 3D | https://juanfeliperico369-stack.github.io/BicicletasUno/3d/ | https://github.com/juanfeliperico369-stack/BicicletasUno/releases/download/v4.2.0/EnCicla3D-v4.2.0-debug.apk |

Desde el 20‑dic `main` lleva la sección centrada, las ramas del 17‑dic unidas, las acciones fijas a su commit y la firma estable lista en los flujos. Paquete para PC: `Juega-EnCicla-4.0.0-PC.zip`, en la misma release.

**Lo último que se hizo:**
- **4.2.0** (25‑dic): cara propia. Letras nuevas (`tools/letras.py`), 299 íconos dibujados en casa que reemplazan los emojis del teléfono (`tools/iconos.py` → `src/assets/iconos.woff2`, por `unicode-range`: los textos no cambian), portada nueva (`10-art.js`, `cover`), botones y paneles como placas de calle (final de `style.css`), el carácter de cada barrio en el mapa 2D (`99z-huellas.js`, `BARRIO`), la ciudad entera en inglés y el freno del 3D que ahora sí detiene la bici.
- **4.1.0** (25‑dic): la ciudad fiel. `src/3d/motor/juego/src/fachadas.js` dibuja trece superficies de Medellín en una sola textura por capas (ladrillo, ladera, revoque, balcones, torre, muro cortina, republicana, concreto, comercio del Centro, muro, teja, plancha y zinc); `comun/modelos/arquitectura.js` (`fachadaDe`, `CAPA`) escoge la de cada edificio y `mundo.js` (`familiaMedellin`) el carácter de cada barrio. Para sumar un barrio a un estilo, su nombre va en una de las listas de `mundo.js`.
- **4.0.0** (25‑dic): el juego completo. Archivos nuevos en `src/js`: `99zz4-planeacion`, `99zz5-fisico`, `99zz6-viaje`, `99zz7-pistas`, `99zz8-campana`, `99zz8c-cinematicas`, `99zz8d-guia` y `99zz9-idioma`. Los textos, en `contenido/guion/campana.json`, `amigos.json` y `contenido/idiomas/*.txt`.
- **3.16.0** (14‑dic): el 2D ya no se asoma antes del 3D (la puerta de carga y la espera hasta que el valle esté vestido), la firma visual de EnCicla en el acabado y las ciclorrutas de Run City 0.44.0.
- **3.17.0** (16‑dic, para la presentación): la guía del camino de Juega EnCicla en EnCicla 3D (chevrones verdes en el aire sobre la ruta) y la tarjeta de «sigue derecho» con la meta siempre a la vista.
- **3.17.1** (16‑dic): el juego limpio de notas y firmas de IA, en los textos y en 44 archivos de código.
- **3.18.0 y 3.19.0** (22‑dic): el motor 3D propio (`src/3d/motor`), la agenda del valle y la bebida de las estaciones.
- **3.20.0** (22‑dic):
  - la bici de mundo abierto en 3D (`src/3d/bici3d.js`): pedalear a toques, salto de conejo, caballito, derrape y caídas suaves;
  - 42 ventas en los parques, con su carta (`99zz3-tiendas.js`);
  - las canchas del mapa se juegan: la tanda de cobros, también en el menú con tres niveles (`99zz4-canchas.js`);
  - ninguna APK sale con una firma distinta a la anotada en `app/firma.json`.
- **17‑dic, después de la presentación:** la ficha técnica para TI (`docs/DOCUMENTACION-DEL-VIDEOJUEGO-ENCICLA-2026-12-17.md`), el HTML 3D autónomo sin red y la carga paralela del índice del valle. Los borradores anteriores (presentación, propuesta, acuerdo y costos, dossier, portafolio) están en `docs/archivo/`; la ficha única los reemplaza.

**Dónde está el autor con EnCicla** (su relato del 17‑dic): presentó las dos ediciones el 16‑dic. A EnCicla le gustó; no lo compran ni lo hacen ellos, y le propusieron pasarlo de la operación al área para desarrollarlo con apoyo, con su mismo sueldo, mientras estudia. Los términos no están por escrito. TI va a revisar el código con la ficha técnica. **Las dos ediciones están a votación** para elegir la definitiva. El juego sería gratuito y sin compras. Los documentos de negocio y derechos son de todo el proyecto: `motorcity/docs/MERCADO-FUTURO-Y-LANZAMIENTO.md` y `motorcity/docs/propiedad-intelectual/`.

---

## 5. Lo que falta, en orden (con su estado)

> **20‑dic: lo que deja Run City** (traer su 0.49.0, la bici de N2.2 lista para conectar y lo que llegará con cada commit nuevo) está en `docs/PLAN-DESDE-RUN-CITY.md`, con su estado. La forma de trabajar del autor, en la skill `plan-vivo-y-relevo`.

1. **[En proceso]** **La firma estable de los APK.** Los flujos `android.yml` y `android-3d.yml` ya firman con `ENCICLA_FIRMA_CLAVE` (la llave `.jks` en base64, alias `encicla`) y `ENCICLA_FIRMA_PASS`, las dos apps con la misma llave. Falta que el titular cree la llave y los dos secretos (§ 6); sin ellos las APK siguen saliendo de prueba. La comprobación ya está (`tools/firma-apk.mjs`): la primera APK firmada dice su huella en el registro de la acción y se copia a `app/firma.json`; desde ahí, una APK con otra firma no se publica.
2. **[Completado 20‑dic]** **Fijar las acciones de terceros a su commit:** `softprops/action-gh-release@v2` en `android.yml` y `android-3d.yml` (`uses: softprops/action-gh-release@<sha de 40>`).
3. **[Completado 22‑dic, v3.18.0]** **El mundo 3D, nativo de EnCicla:** el motor vive en `src/3d/motor` y compila sin Run City (ver § 2).
4. **[Completado 22‑dic]** **Subir el motor de Run City** de `5ee823da` (0.44.0) a `74877529` (0.62.0), que trae las calles con oficio, los separadores elevados, el monte y los buses del valle.
5. **[Espera al autor]** **Lo que pidió TI o la votación**, cuando el autor lo traiga: medir en teléfonos reales (carga inicial, zona nueva, fluidez), probar el multijugador entre dos o más teléfonos y, entre redes distintas, decidir si hace falta un servidor TURN.
6. **[Espera datos oficiales]** **Los datos de verdad:** las 133 estaciones están por barrio (`src/js/19-lugares.js`, `ESTACIONES`); con la lista oficial solo se cambian lat/lon. También los horarios y supuestos de la `GUIA.md` § 4 («Supuestos que hay que confirmar»).
7. **[En proceso, 22‑dic, v3.19.0]** Hecho: la **agenda del valle** (`src/js/99zz3-agenda.js` + `contenido/guion/agenda.json`): vacantes con su oficio jugable, deporte del INDER, bibliotecas, cultura, museos y ferias como lugares a los que se va, con ficha, reto (oficio, 3 preguntas o visita) y «cómo seguir en la vida real»; la entidad la cambia editando el JSON. Al pasar cerca, el botón contextual «Agenda». Y las **tiendas de barrio** junto a cada estación (bebida por 5 🍃 que recupera la energía). En la 3.20.0: las **canchas jugables** (`99zz4-canchas.js`) y 42 **ventas** con su carta en los parques (`99zz3-tiendas.js`). Falta: actividades en grupo personalizables y avatar más profundo. **Las propuestas del autor para EnCicla** (su relato del 17‑dic), como actividades jugables y no como anuncios: los anuncios del área como lugares a los que se va (una vacante con su minijuego, un evento del INDER, de una biblioteca o un concierto), las canchas jugables, las tiendas con bebidas para la energía, las guías turísticas a los museos, las actividades en grupo personalizables y un avatar más completo. Cada una necesita la aprobación del autor y, la de datos, su fuente.
8. **[En proceso 22‑dic: `encicla-desarrollo` y `encicla-forma-de-trabajo` en `.agents/skills/` y `.claude/skills/`, con su instalador `node tools/skills-compartir.mjs <repo> [--agente <ia>]`; falta subirlas a MetroZero y Run City]** **Compartir las skills y plugins de la sección** con los demás repositorios, con su instalación por IA (`node motor-city/motor.mjs skills --integrar --agente <agente>`).
9. **[Completado 25‑dic, v4.0.0]** **El juego completo:** 100 niveles y premios, campaña con decisiones y cinemáticas, simulador de red con consulta ciudadana, editor de carreras, historias con amigos, comida y estado físico, paquete para PC. Sin compras ni anuncios.
10. **[En proceso]** **Idiomas:** la interfaz está en diez, la campaña en tres y los textos de la ciudad en español e inglés. Falta que los revise una persona nativa.
11. **[No completado]** **Validar la consulta con la entidad:** quién recibe los códigos y cómo se publica (`docs/SIMULADOR-DE-RED.md`).
12. **[No completado]** **Antes de Google Play:** `docs/PLAY_STORE.md` (la ficha, la clasificación y la seguridad de datos) con la llave del punto 1.

---

## 6. Lo que solo puede hacer el titular
- Los ajustes de GitHub de `SECURITY.md` (aprobación de forks, permisos de los flujos, reglas de `main`, Dependabot y el reporte privado de fallas) y la verificación en dos pasos.
- Crear la llave y los secretos `ENCICLA_FIRMA_CLAVE` y `ENCICLA_FIRMA_PASS`, y guardar una copia de la llave fuera de GitHub.
- Borrar las ramas viejas que ya no mandan (§ 4 y las de nov‑2026: `openai-gpt6/*`, `antigravity/*`, `codex/*`, `revolucion-v2`, `ccr-*`), si quiere. No contienen nada que falte en `main`, salvo los borradores ya reemplazados.
- El acuerdo con EnCicla, por escrito, antes de ceder código, licencia o marca.

---

## 7. Lo que ya no manda (historia)
Todo lo histórico está en **`docs/archivo/`**: las rondas y listas de noviembre, las entregas y auditorías de otras IA, los planes del 3D anteriores, los borradores de la presentación del 17‑dic (dossier, propuesta, roadmap, entrega para TI, portafolio) y los informes del motor. Sirve para saber de dónde viene algo; donde choque con este relevo, manda este.

**Los documentos vigentes:** este relevo, `FICHA-TECNICA-ENCICLA.md` (la técnica al día), `HISTORIA-LA-LIBRETA-DE-AMPARO.md`, `SIMULADOR-DE-RED.md`, `LANZAMIENTO-Y-COMUNIDAD.md`, `BIBLIA-ENCICLA.md`, `BITACORA.md`, `DOCUMENTACION-DEL-VIDEOJUEGO-ENCICLA-2026-12-17.md` (la ficha para TI), `PROPUESTA-INSTITUCIONAL-ENCICLA.md` y `ACUERDO-Y-COSTOS-2026-12-17.md` (la propuesta y la cotización), `GUIA.md`, `PLAY_STORE.md`, `CONTEXTO-MOTOR-CITY.md` y `MEDELLIN-DESDE-EL-AIRE.md`.
