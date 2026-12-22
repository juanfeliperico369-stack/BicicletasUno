# Skills y plugins para cualquier IA (kit compartido, 20‑dic‑2026)

> Viene del motor (`juanfeliperico369-stack/motorcity`). Sirve para que Claude, Codex, Gemini, Antigravity o Cursor trabajen igual en este repositorio aunque lo retomen por separado.

## 1. Las propias (ya vienen en este repositorio)
Están en `.claude/skills/` (las lee Claude Code) y en `.agents/skills/` (las leen Codex, Antigravity, Gemini CLI y Cursor). Son iguales en las dos carpetas.

| Skill | Para qué |
|---|---|
| `motor-city-web-moderna` | HTML, CSS, Canvas, WebGL y audio con la plataforma web moderna (Baseline) y respaldos livianos |
| `motor-city-diseno-ui` | HUD, menús y portadas sin estética genérica de IA, a 412 × 860 |
| `motor-city-qa-playwright` | Probar en el navegador móvil, revisar capturas y medir |
| `motor-city-revision-ia` | Revisar cambios de otras IA y evaluar skills nuevas antes de adoptarlas |
| `motor-city-skills-externas` | Cuándo usar cada skill de terceros |
| `coordinacion-multi-ia` | Trabajar varias IA al tiempo sin pisarse (buzón, ramas, zonas) |

## 2. Las externas (cada IA las instala; no se suben)
| Skill | Licencia | Cómo instalarla | Para qué |
|---|---|---|---|
| `hallmark` | MIT | `npx -y skills add Nutlope/hallmark@04977e15f3dfd6ee4b74c887dac3eb52665d6c92 --skill hallmark -a <agente> -y` | Páginas web de los juegos (portadas de GitHub Pages, landing, prensa) que no parezcan hechas por IA: piso de reglas, temas y revisión con sloplint en 8 tamaños de pantalla |
| `modern-web-guidance` | Apache-2.0 | `npx -y skills add GoogleChrome/modern-web-guidance@64a6d708f5a43f2cd3fde5d4d7db3905ba1bdf65 --skill modern-web-guidance -a <agente> -y` | Todo HTML, CSS y JS del lado del navegador: diálogos, formularios, accesibilidad, rendimiento (INP, LCP), seguridad, modo oscuro |
| `find-skills` | MIT | `npx -y skills add vercel-labs/skills@57217cf86ba38148a57af9e90d14a4c049558330 --skill find-skills -a <agente> -y` | Buscar la skill que falta para una tarea nueva (npx skills find) |
| `hyperframes` | Apache-2.0 | `npx -y skills add heygen-com/hyperframes@a755e3f58588024cdbc3f698e3d7673a4760dbc2 --skill hyperframes -a <agente> -y` | Videos de lanzamiento y tráileres de los juegos hechos con HTML (subtítulos, música, movimiento), a partir de capturas reales del juego (node motor |
| `game-feel` | Apache-2.0 | `npx -y skills add gamedev-skills/awesome-gamedev-agent-skills@523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10 --skill game-feel -a <agente> -y` | La vibra arcade del pedido del autor del 6-dic, sobre todo en EnCicla: que cada acción responda, con sacudida por «trauma», un congelado corto en el golpe, interpolaciones suaves, estirar y aplastar, y retroceso |
| `level-design` | Apache-2.0 | `npx -y skills add gamedev-skills/awesome-gamedev-agent-skills@523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10 --skill level-design -a <agente> -y` | Diseñar y ampliar los modos (oficios, turnos, capítulos y retos): metas que se puedan medir, ritmo y dificultad, y que nadie quede trabado sin salida (su revisión de «soft-lock») |
| `game-ui-ux` | Apache-2.0 | `npx -y skills add gamedev-skills/awesome-gamedev-agent-skills@523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10 --skill game-ui-ux -a <agente> -y` | El HUD, los menús y los paneles de los modos: jerarquía, foco con control o teclado y accesibilidad, sin cambiar la identidad de cada juego |
| `camera-systems` | Apache-2.0 | `npx -y skills add gamedev-skills/awesome-gamedev-agent-skills@523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10 --skill camera-systems -a <agente> -y` | Las cámaras de los modos nuevos: la cabina del Metro en primera persona, la vista por la ventanilla y la cámara lenta de los miradores, que son la contemplación de El Metro |
| `audio-design` | Apache-2.0 | `npx -y skills add gamedev-skills/awesome-gamedev-agent-skills@523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10 --skill audio-design -a <agente> -y` | El sonido de los modos: el ambiente de los miradores, el zumbido del tren, la mezcla que baja la música con los avisos y la variedad de los efectos, con Web Audio y sin archivos de internet |
| `three-best-practices` | MIT (según su README; el repositorio no trae el archivo LICENSE) | `npx -y skills add emalorenzo/three-agent-skills@f950f95ae3b13581546e6d6d8b2f88a08eb3e577 --skill three-best-practices -a <agente> -y` | El rendimiento y el render con Three |

**Por IA:**
- **Claude Code:** los plugins de `.claude/settings.json` se aceptan al confiar en el repositorio. En la nube basta con instalar las externas con el mismo comando con `-a claude-code`.
- **Codex, Gemini CLI, Antigravity, Cursor:** el comando de la tabla con `-a codex`, `-a gemini-cli`, `-a antigravity` o `-a cursor`; quedan en `.agents/skills/`.
- **Si el repositorio trae `motor-city/`:** un solo comando lo hace todo: `node motor-city/motor.mjs skills --integrar --agente <tu-agente>`.
- **Chats sin terminal (ChatGPT o Gemini web):** copia las reglas del `SKILL.md` que necesites en las instrucciones de tu Proyecto o Gem.

## 3. Reglas
- Las externas **no se suben** (están en `.gitignore`) ni van dentro del juego.
- Una skill de terceros nueva entra solo si es de fuente conocida, se leyó su `SKILL.md` y se anota en `skills-externas.json` con su commit y licencia.
- Si cambias una skill propia, cámbiala en las dos carpetas (o en el motor y vuelve a copiar este kit).
