# Juega EnCicla y EnCicla 3D · el plan por fases (20‑dic‑2026)

> Lo dejó el Claude central (el motor) por pedido del autor: **esta sección se encarga de su juego**. Es una base para que la sección la ajuste con lo que sabe de su juego. Es flexible: las ideas nuevas y los fallos entran en la fase que toque.

| Fase | Qué | Estado |
|---|---|---|
| **0 · Estabilizar** | Un documento vigente por tema y el resto marcado como historia; un registro corto (cada pedido en una línea con su estado); skills integradas; el prompt de relevo al día; la línea del trabajo en `Todo/docs/REGISTRO.md` | En proceso: falta la línea en `Todo` |
| **1 · Completar la versión 3D** | Lo que falte para que la versión 3D quede completa y profesional, sobre el mundo del valle de Run City | Completado: nativo desde la 3.18.0 y con la ciudad fiel en la 4.1.0 |
| **2 · Profundidad y diversión** | Que el juego sea divertido, atractivo, intuitivo y profundo: progresión, misiones y retos | Completado en la 4.0.0; falta que el autor lo juegue |
| **3 · Pulido y arte** | Diseño gráfico original, 30 fps en un Android de gama media y accesibilidad | En proceso: la cara propia (letras, íconos, portada, placas) quedó en la 4.2.0; falta medir en teléfonos |
| **4 · Cierre y publicación** | Prueba completa, APK con firma estable, web, documentos y enlaces | En proceso: falta la firma estable |

**Del motor:** si necesitan algo de Motor City, se pide por el buzón de `motorcity` (`coord/buzon/`).

## El modo de trabajo del autor (20‑dic‑2026, vale para todas las IA)
- **Rápido y preciso:**
  - lee el código a fondo y verifica la sintaxis y las conexiones entre archivos;
  - pruebas cortas; las largas, solo cuando el autor las pida o al cierre;
  - el autor juega y dice qué está bien o mal, y se corrige de inmediato.
- **Sin gastar de más:**
  - pocos mensajes, sin capturas obvias;
  - si algo necesita más esfuerzo o cambiar de modelo, se dice antes;
  - no se audita lo que hacen las otras IA: se integra.
- **Los tres propósitos de cada versión:**
  1. profesional y completa, nunca una demo a medias;
  2. diseño gráfico original: el documento de estética del autor y los proyectos parecidos inspiran, no se copian (de otros, ni código, ni arte, ni música, ni nombres);
  3. divertido, atractivo, intuitivo y profundo.
- **Plan por fases flexible:** las ideas nuevas y los fallos entran en la fase que toque; nada queda atrás sin pulir.
- **Registro corto:**
  - cada pedido en una línea, con su estado: Completado, En proceso o No completado;
  - el prompt de relevo, siempre al día;
  - las skills y plugins del proyecto, compartidas: `node motor-city/motor.mjs skills --integrar --agente <tu-agente>` (guía: `motor-city/docs/PROMPT-SKILLS.md`).
- **El cierre es aparte:** cuando el juego esté casi completo, prueba completa de todo (documentos, HTML, APK y enlaces) y después la publicación.
