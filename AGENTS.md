# Instrucciones para agentes (Codex, Gemini, Claude, Cursor…) · Juega EnCicla

> **Protocolo del autor (vale para toda IA y manda sobre lo viejo): `PROTOCOLO-AUTOR.md`.** Las skills del ecosistema están en `.claude/skills/` y `.agents/skills/`; cómo instalarlas en cada IA: `docs/SKILLS-ECOSISTEMA.md`.

> **Lo vigente (25‑dic‑2026), manda sobre todo lo de abajo:** EnCicla tiene su sección propia (el autor, 15‑dic).
> - **Un solo mapa (el autor, 31‑dic):** 3D, dibujo, vector, pixel y texto conviven en el mismo valle. El oficio de cada uno: `docs/BIBLIA-VISUAL.md`.
> - **Empieza por `docs/BIBLIA-ENCICLA.md`**: el juego entero, las reglas (§ 6) y lo que falta, en orden (§ 9). Con todo el código: `node tools/biblia.mjs` → `dist/biblia/`.
> - **La ficha técnica al día:** `docs/FICHA-TECNICA-ENCICLA.md` (la entregada a TI el 17‑dic: `docs/DOCUMENTACION-DEL-VIDEOJUEGO-ENCICLA-2026-12-17.md`).
> - Lo de abajo y las rondas de noviembre son historia donde choquen con la biblia. Siguen en pie el pedido del 25‑nov sobre la cámara y el arte, y las reglas de publicación.

- **Pedido vigente del autor (25‑nov‑2026), manda sobre lo demás:** `motor-city/docs/PEDIDO-DEL-AUTOR-2026-11-25.md` (la fuente es motorcity). Pide el mundo 3D cenital con **una sola cámara** que se acerca hasta casi tercera persona, y las demás cámaras se eliminaron. Pide también que **nada quede pintado en el suelo** y que el 2D y el pixel queden solo en los modos ya establecidos. Léelo antes de tocar cámaras, vistas o el arte del mundo.

- **Lo nuevo (2‑dic‑2026, el Claude central): `docs/archivo/ACTUALIZACION-2DIC.md`.** Trae lo nuevo del ecosistema para llevar a EnCicla (las vistas de cámara de Run City, las 20 tipologías de Medellín, las 20 personalidades, el radar con la ruta, el Olaya Herrera y el Craqueador), en orden y con el prompt listo. La decisión del autor del 1‑dic dice cómo se cumple aquí el pedido del 25‑nov: la ciudad semi‑3D vectorial es el mundo definitivo hasta que esté terminado el 3D de Run City. Está ahí y en `docs/BITACORA.md`.

- **¿Te dijeron «mira el repositorio y haz tu parte»?** Abre **`TAREAS-IA.md`**.
- El motor está en `motor-city/`. Su contexto está en `motor-city/docs/DOCUMENTO-UNICO.md` y lo nuevo en `docs/CONTEXTO-MOTOR-CITY.md`.
- **Skills (5.3.1):** intégralas con `node motor-city/motor.mjs skills --integrar --agente codex` (o `antigravity`, `gemini-cli`, `cursor`). Pasos y reglas: `motor-city/docs/PROMPT-SKILLS.md`.
- **Comandos:**
  - `node tools/build.js` (compila);
  - `node tests/run.js` (pruebas en verde);
  - al terminar, actualiza `docs/BITACORA.md`.
- **Reglas:**
  - un solo HTML, sin internet ni librerías;
  - español de Colombia y todo público;
  - no romper el guardado;
  - al publicar en `gh-pages`, conserva `/metro/`;
  - nunca subas llaves.
