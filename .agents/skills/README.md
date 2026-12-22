# Skills de la sección EnCicla

| Skill | Para qué |
|---|---|
| `encicla-desarrollo` | Trabajar el código de Juega EnCicla y EnCicla 3D: compilar, comprobar rápido, publicar y sacar los APK |
| `encicla-forma-de-trabajo` | La forma de trabajar del autor, que vale en todos sus proyectos |

Las del motor (`motor-city-*`) están en `motor-city/.claude/skills/`. Las externas (Hallmark, Modern Web Guidance, find-skills y HyperFrames) se integran con `node motor-city/motor.mjs skills --integrar --agente <ia>`.

## Instalarlas en otro repositorio o en otra IA
`node tools/skills-compartir.mjs <ruta-del-repo> [--agente claude-code|codex|gemini-cli|antigravity|cursor]`

El instalador copia las skills a `.agents/skills/` y a `.claude/skills/` del otro repositorio. Según la IA, además:

| IA | Dónde las lee |
|---|---|
| Claude Code | `.claude/skills/` |
| Codex | `.agents/skills/`. Se agrega una línea en `AGENTS.md` |
| Gemini CLI y Antigravity | `.agents/skills/`. Se agrega una línea en `GEMINI.md` |
| Cursor | `.cursor/rules/encicla-*.mdc` |

Sin el instalador también sirve copiar a mano la carpeta de cada skill.
