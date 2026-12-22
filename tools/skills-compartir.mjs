#!/usr/bin/env node
/* Copia las skills de la sección EnCicla (.agents/skills/encicla-*) a otro repositorio y las deja visibles para la IA elegida.
   node tools/skills-compartir.mjs <ruta-del-repo> [--agente claude-code|codex|gemini-cli|antigravity|cursor] */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), SRC = path.join(ROOT, '.agents', 'skills');
const args = process.argv.slice(2), i = args.indexOf('--agente'), ag = i >= 0 ? args[i + 1] : 'todas', dest = args.find((a, k) => !a.startsWith('--') && k !== i + 1 || (i < 0 && !a.startsWith('--')));
if (!dest || !fs.existsSync(dest)) { console.error('Uso: node tools/skills-compartir.mjs <ruta-del-repo> [--agente <ia>]'); process.exit(1); }
const skills = fs.readdirSync(SRC).filter(d => d.startsWith('encicla-'));
for (const base of ['.agents/skills', '.claude/skills']) for (const s of skills) fs.cpSync(path.join(SRC, s), path.join(dest, base, s), { recursive: true });
const linea = '\n- Skills de la sección EnCicla: `.agents/skills/encicla-*` (cómo trabajar el código y la forma de trabajo del autor).\n';
const sumar = f => { const p = path.join(dest, f); const t = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''; if (!t.includes('.agents/skills/encicla-')) fs.writeFileSync(p, t + linea); };
if (ag === 'codex' || ag === 'todas') sumar('AGENTS.md');
if (ag === 'gemini-cli' || ag === 'antigravity' || ag === 'todas') sumar('GEMINI.md');
if (ag === 'cursor' || ag === 'todas') for (const s of skills) { const t = fs.readFileSync(path.join(SRC, s, 'SKILL.md'), 'utf8').replace(/^---[\s\S]*?---\n/, ''); fs.mkdirSync(path.join(dest, '.cursor', 'rules'), { recursive: true }); fs.writeFileSync(path.join(dest, '.cursor', 'rules', s + '.mdc'), '---\ndescription: ' + s + '\nalwaysApply: false\n---\n' + t); }
console.log('✓ ' + skills.length + ' skills en ' + dest + ' (' + ag + ')');
