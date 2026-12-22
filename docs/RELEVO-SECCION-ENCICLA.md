# Relevo · la sección de EnCicla (20‑dic‑2026)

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
> - `juanfeliperico369-stack/Run-City`: solo lectura. EnCicla 3D toma de ahí el mundo 3D del valle, desde un commit fijo (`src/3d/run-city.json`).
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

**El contrato con Run City.** EnCicla 3D tiene el mundo del valle dentro del repositorio (`src/3d/rc/`, 22‑dic): los módulos y datos que lista `src/3d/run-city.json`, con todo lo que importan, copiados por `tools/traer-run-city.mjs` desde un clon de Run City, con la huella de cada archivo en `src/3d/rc/ORIGEN.json`. No se editan a mano: un cambio en el valle se pide en `Run-City/coord/buzon/` y se trae con la herramienta.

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

## 4. Lo que hay hoy: la v3.17.1 (17‑dic‑2026)

**Los links:**

| | Web | APK de prueba (*debug*) |
|---|---|---|
| Juega EnCicla | https://juanfeliperico369-stack.github.io/BicicletasUno/ | https://github.com/juanfeliperico369-stack/BicicletasUno/releases/download/v3.17.1/JuegaEnCicla-v3.17.1-debug.apk |
| EnCicla 3D | https://juanfeliperico369-stack.github.io/BicicletasUno/3d/ | https://github.com/juanfeliperico369-stack/BicicletasUno/releases/download/v3.17.1/EnCicla3D-v3.17.1-debug.apk |

Desde el 20‑dic `main` lleva la sección centrada, las ramas del 17‑dic unidas, las acciones fijas a su commit y la firma estable lista en los flujos. El juego sigue en la v3.17.1.

**Lo último que se hizo:**
- **3.16.0** (14‑dic): el 2D ya no se asoma antes del 3D (la puerta de carga y la espera hasta que el valle esté vestido), la firma visual de EnCicla en el acabado y las ciclorrutas de Run City 0.44.0.
- **3.17.0** (16‑dic, para la presentación): la guía del camino de Juega EnCicla en EnCicla 3D (chevrones verdes en el aire sobre la ruta) y la tarjeta de «sigue derecho» con la meta siempre a la vista.
- **3.17.1** (16‑dic): el juego limpio de notas y firmas de IA, en los textos y en 44 archivos de código.
- **17‑dic, después de la presentación:** la ficha técnica para TI (`docs/DOCUMENTACION-DEL-VIDEOJUEGO-ENCICLA-2026-12-17.md`), el HTML 3D autónomo sin red y la carga paralela del índice del valle. Los borradores anteriores (presentación, propuesta, acuerdo y costos, dossier, portafolio) están en `docs/archivo/`; la ficha única los reemplaza.

**Dónde está el autor con EnCicla** (su relato del 17‑dic): presentó las dos ediciones el 16‑dic. A EnCicla le gustó; no lo compran ni lo hacen ellos, y le propusieron pasarlo de la operación al área para desarrollarlo con apoyo, con su mismo sueldo, mientras estudia. Los términos no están por escrito. TI va a revisar el código con la ficha técnica. **Las dos ediciones están a votación** para elegir la definitiva. El juego sería gratuito y sin compras. Los documentos de negocio y derechos son de todo el proyecto: `motorcity/docs/MERCADO-FUTURO-Y-LANZAMIENTO.md` y `motorcity/docs/propiedad-intelectual/`.

---

## 5. Lo que falta, en orden (con su estado)

> **20‑dic: lo que deja Run City** (traer su 0.49.0, la bici de N2.2 lista para conectar y lo que llegará con cada commit nuevo) está en `docs/PLAN-DESDE-RUN-CITY.md`, con su estado. La forma de trabajar del autor, en la skill `plan-vivo-y-relevo`.

1. **[En proceso]** **La firma estable de los APK.** Los flujos `android.yml` y `android-3d.yml` ya firman con `ENCICLA_FIRMA_CLAVE` (la llave `.jks` en base64, alias `encicla`) y `ENCICLA_FIRMA_PASS`, las dos apps con la misma llave. Falta que el titular cree la llave y los dos secretos (§ 6); sin ellos las APK siguen saliendo de prueba. Lo que queda después: una comprobación que no publique un APK con otra firma.
2. **[Completado 20‑dic]** **Fijar las acciones de terceros a su commit:** `softprops/action-gh-release@v2` en `android.yml` y `android-3d.yml` (`uses: softprops/action-gh-release@<sha de 40>`).
3. **[Completado 22‑dic, v3.18.0]** **El mundo 3D, nativo de EnCicla**: vive en `src/3d/rc/` con su `ORIGEN.json` (commit y huella sha256 de cada archivo); lo trae `node tools/traer-run-city.mjs <carpeta de Run City>` y `build-3d.mjs` comprueba las huellas. La CI ya no clona Run City. Antes: (pedido del autor): hoy el 3D se construye solo si hay una copia de Run City en el commit fijo; la ficha técnica lo marca como pendiente. Traer al repositorio, en `src/3d/rc/`, los módulos y datos que lista `run-city.json`, con una herramienta que los copie y compruebe (como `traer-motor.mjs` de Run City), para que `build-3d.mjs` y la CI no dependan del otro repositorio. Los sectores del valle pesan unos 175 MB: van comprimidos o con Git LFS, a decidir midiendo.
4. **[Completado 22‑dic]** Run City subió a la **0.64.0** (`7487752`) y pasa `tests/encicla3d.mjs` entero. Para la siguiente: clonar Run City, `node tools/traer-run-city.mjs`, construir y probar. Antes: **Subir el commit fijo de Run City** de `5ee823da` (0.44.0) a la 0.49.0 o la que esté: trae las ciclorrutas que se cruzan por la cebra y el monte. Revisar la nota del Claude central (`docs/archivo/NOTA-DEL-CLAUDE-CENTRAL-15DIC.md`): `mundo.js` cambió `agua()`, y `sueloFuera` no aplica aquí. Construir, `node tests/encicla3d.mjs --capturas` y mirar las capturas.
5. **[Espera al autor]** **Lo que pidió TI o la votación**, cuando el autor lo traiga: medir en teléfonos reales (carga inicial, zona nueva, fluidez), probar el multijugador entre dos o más teléfonos y, entre redes distintas, decidir si hace falta un servidor TURN.
6. **[Espera datos oficiales]** **Los datos de verdad:** las 133 estaciones están por barrio (`src/js/19-lugares.js`, `ESTACIONES`); con la lista oficial solo se cambian lat/lon. También los horarios y supuestos de la `GUIA.md` § 4 («Supuestos que hay que confirmar»).
7. **[En proceso, 22‑dic]** Hecho: la **agenda del valle** (`src/js/99zz3-agenda.js` + `contenido/guion/agenda.json`): vacantes con su oficio jugable, deporte del INDER, bibliotecas, cultura, museos y ferias como lugares a los que se va, con ficha, reto (oficio, 3 preguntas o visita) y «cómo seguir en la vida real»; la entidad la cambia editando el JSON. Y las **tiendas de barrio** junto a cada estación (bebida por 5 🍃 que recupera la energía). Falta: canchas jugables, actividades en grupo personalizables y avatar más profundo. **Las propuestas del autor para EnCicla** (su relato del 17‑dic), como actividades jugables y no como anuncios: los anuncios del área como lugares a los que se va (una vacante con su minijuego, un evento del INDER, de una biblioteca o un concierto), las canchas jugables, las tiendas con bebidas para la energía, las guías turísticas a los museos, las actividades en grupo personalizables y un avatar más completo. Cada una necesita la aprobación del autor y, la de datos, su fuente.
8. **[En proceso 22‑dic: `encicla-desarrollo` y `encicla-forma-de-trabajo` en `.agents/skills/` y `.claude/skills/`, con su instalador `node tools/skills-compartir.mjs <repo> [--agente <ia>]`; falta subirlas a MetroZero y Run City]** **Compartir las skills y plugins de la sección** con los demás repositorios, con su instalación por IA (`node motor-city/motor.mjs skills --integrar --agente <agente>`).
9. **[No completado]** **Antes de Google Play:** `docs/PLAY_STORE.md` (la ficha, la clasificación y la seguridad de datos) con la llave del punto 1.

---

## 6. Lo que solo puede hacer el titular
- Los ajustes de GitHub de `SECURITY.md` (aprobación de forks, permisos de los flujos, reglas de `main`, Dependabot y el reporte privado de fallas) y la verificación en dos pasos.
- Crear la llave y los secretos `ENCICLA_FIRMA_CLAVE` y `ENCICLA_FIRMA_PASS`, y guardar una copia de la llave fuera de GitHub.
- Borrar las ramas viejas que ya no mandan (§ 4 y las de nov‑2026: `openai-gpt6/*`, `antigravity/*`, `codex/*`, `revolucion-v2`, `ccr-*`), si quiere. No contienen nada que falte en `main`, salvo los borradores ya reemplazados.
- El acuerdo con EnCicla, por escrito, antes de ceder código, licencia o marca.

---

## 7. Lo que ya no manda (historia)
Todo lo histórico está en **`docs/archivo/`**: las rondas y listas de noviembre, las entregas y auditorías de otras IA, los planes del 3D anteriores, los borradores de la presentación del 17‑dic (dossier, propuesta, roadmap, entrega para TI, portafolio) y los informes del motor. Sirve para saber de dónde viene algo; donde choque con este relevo, manda este.

**Los documentos vigentes:** este relevo, `BIBLIA-ENCICLA.md`, `BITACORA.md`, `DOCUMENTACION-DEL-VIDEOJUEGO-ENCICLA-2026-12-17.md` (la ficha para TI), `PROPUESTA-INSTITUCIONAL-ENCICLA.md` y `ACUERDO-Y-COSTOS-2026-12-17.md` (la propuesta y la cotización), `GUIA.md`, `PLAY_STORE.md`, `CONTEXTO-MOTOR-CITY.md` y `MEDELLIN-DESDE-EL-AIRE.md`.
