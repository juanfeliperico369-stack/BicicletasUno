# Lo que Run City deja para la sección de EnCicla (20‑dic‑2026)

> **Lo decidió el autor el 20‑dic:** EnCicla y El Metro tienen su propia sesión y se encargan de lo suyo. La sección de Run City deja aquí lo que del plan vivo de Run City (`Run-City/docs/PLAN-VIVO.md`) le toca a EnCicla, para que esta sección lo haga a su ritmo.
> **Estados:** ✅ Completado · 🔄 En proceso · ⏳ Pendiente · ❌ No completado · ⏹ Ya no aplica. Nada se borra: se marca.
> **Cómo se trabaja:** la skill `plan-vivo-y-relevo` (`.claude/skills/` y `.agents/skills/`, con su `INSTALAR.md` para cada IA): los tres propósitos (profesional y completo; diseño original, inspirado y nunca copiado; divertido, atractivo, intuitivo y profundo), sin malgastar y con las pruebas largas solo cuando el autor las pida.

## 1. Traer el Run City de hoy
| Qué | Estado |
|---|---|
| Mover el commit de `src/3d/run-city.json` de `5ee823da` (antes de la 0.45) a `4f3a8cb4` (0.49.0 «El monte», estabilizado). Trae las ciclovías legibles que cruzan por la cebra, todo el transporte (Metro, cables, bus de carril exclusivo y alimentadores), el Metrocable con paradas y transbordos, y el monte con vegetación fuera de los sectores. Se construye y se prueba con `node tests/encicla3d.mjs` | ✅ 22‑dic: quedó en la 0.64.0, nativo en `src/3d/rc/` |

## 2. La bici de mundo abierto (N2.2)
| Qué | Estado |
|---|---|
| Conectar en EnCicla 3D la bici de N2: montarse, pedalear a toques, salto de conejo, caballito, derrape, caídas y rutas libres. La entrega está lista en `Run-City/docs/entregas/n2-encicla/`: `bici3d.js` (el módulo), `encicla3d.patch` (la conexión), `prueba-bici3d.mjs` (su prueba) y un README. Pide el commit de Run City `a2077831` o posterior (el del punto 1 sirve) y sumar `comun/bici/pedaleo.js` a `modulos` | ✅ 22‑dic: `src/3d/bici3d.js` |

## 3. Lo que llega solo con mover el commit (cuando Run City lo publique)
| Qué | Fase en Run City | Estado allá |
|---|---|---|
| El corredor de Run Scooter 2.7.0 en el módulo común (`comun/sin-fin/`): la Carrera 3D queda igual a Run Scooter | Fase 2 | ⏳ |
| Las calles: dibujo y pavimento, terreno adaptado y aplanado, según las fotos de los barrios | Fase 1 | ⏳ |
| Lo que falta del mundo: iglesias, bibliotecas, parques, canchas, comercio, edificios y casas | Fase 1 | ⏳ |
| La verificación del craqueo por zonas, con fotos | Fase 1 | ⏳ |
| El tráfico vivo sin tirones al cambiar de sector y 30 fps en gama media | Fase 3 | ⏳ |

Cada vez que Run City publique una de estas, su aviso queda en `Run-City/coord/buzon/`. Aquí se trae con `node tools/traer-mundo.mjs --de <Run City> --commit <sha>`, se construye y se prueba.

## 4. Lo que no cambia (pedidos del autor del 12 y 13‑dic)
- El GPS y las interfaces de EnCicla son los suyos. **Sin Orbe**, y nunca «Orbe», «Run City» ni Turno Cero en el valle.
- La cámara es cenital y ajustable (N3).
- Ninguna marca ajena ni nombre de IA en lo que ve el jugador. Español de Colombia, para todo público.
