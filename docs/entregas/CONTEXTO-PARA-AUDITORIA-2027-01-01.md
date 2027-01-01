# Contexto para auditar Juega EnCicla

**1‑ene‑2027 · versión 6.1.0 · `main` en `9ed76c9f`.** Para una IA que va a auditar el proyecto y no conoce su historia. Cuenta qué es, por qué es así, qué se decidió, qué se afirma y en qué confiar poco.

**Es un punto de partida, no una prueba.** Lo escribió la misma sesión que hizo buena parte del juego. Todo lo que se afirma aquí se debe comprobar en el código y jugando. Las reglas vigentes están en `docs/BIBLIA-ENCICLA.md`; si algo choca, manda un pedido del autor.

## 1. El proyecto en pocas líneas
- **Qué es:** un videojuego arcade sobre la bicicleta pública del Valle de Aburrá (Medellín, Colombia). Se empieza prestando una bici y se llega a dirigir el sistema.
- **De quién es:** la idea, la dirección y las decisiones son de su autor, Juan Felipe Rico Vieira. El código, los textos y el arte los hicieron varias IA por encargo suyo, en sesiones que se relevan.
- **Qué no es:** un producto oficial. EnCicla y el Metro son marcas de sus dueños y no hay permiso escrito para usarlas.
- **Cómo se ofrece:** gratis, sin anuncios, compras, donaciones ni cuentas. Es una decisión del autor.
- **Dónde:** web, Android y un paquete para computador. No hay servidores; la partida se guarda en el aparato.

| Enlace | Para qué |
|---|---|
| https://juanfeliperico369-stack.github.io/BicicletasUno/ | Jugar |
| https://juanfeliperico369-stack.github.io/BicicletasUno/?barra=1 | La rodada sola |
| https://github.com/juanfeliperico369-stack/BicicletasUno/releases/tag/v6.1.0 | Descargas |

## 2. Cómo llegó hasta aquí

| Fecha | Versión | Qué cambió |
|---|---|---|
| 18 a 27‑nov‑2026 | 0.7 a 3.11 | De un arcade pequeño a un mapa real del valle. Varias IA a la vez, con muchas rondas y vistas distintas |
| 1 a 16‑dic | 3.12 a 3.17 | Aparece una segunda edición, en 3D, con el motor de Run City |
| 16‑dic | 3.17.1 | El autor presenta el juego a la entidad |
| 22‑dic | 3.18 a 3.20 | El motor 3D pasa a vivir en este repositorio. Llegan la agenda, las ventas, las canchas y la bici con física |
| 25‑dic | 4.0 a 4.2 | Campaña, 100 niveles, simulador de red, editor de carreras, idiomas, letras e íconos propios |
| 26‑dic | 5.0 | Las dos ediciones se unen en un solo juego con tres mapas para escoger |
| 29‑dic | 5.1 | Luz del 3D y arreglos de una auditoría externa |
| 31‑dic | 6.0 | La rodada, el manubrio y las bajadas de barrio |
| 31‑dic | 6.1 | **Un solo mapa** donde conviven 3D, dibujo, vector, pixel y texto |

Esa historia explica las capas: muchos archivos de `src/js` con números altos envuelven funciones de otros más viejos. Los documentos reemplazados están en `docs/archivo/` y no mandan.

## 3. Lo que decidió el autor y no es un error

| Decisión | Fecha |
|---|---|
| Una sola cámara, que arranca desde arriba y se acerca hasta casi tercera persona | 25‑nov |
| Nada pintado en el suelo del mundo 3D | 25‑nov |
| EnCicla queda gratis, sin anuncios, compras ni donaciones | dic |
| Mundo abierto desde el principio; tutorial e historia son opcionales y nunca bloquean | dic |
| Un solo juego, sin ediciones aparte | 26‑dic |
| Un solo mapa; los estilos conviven en vez de escogerse | 31‑dic |
| Un solo HTML sin librerías para el juego. El 3D va al lado, con three.js incluido | nov |
| El guardado `juegaencicla.v1` no se rompe | nov |
| Inspirarse en otros juegos sí; usar material ajeno, nunca | nov |
| El juego no debe invitar a usar el teléfono mientras se pedalea en una calle real | dic |

Se puede opinar en contra de cualquiera, diciendo que es una opinión.

## 4. Cómo está hecho
- **Juego:** 121 archivos en `src/js` (unas 21.500 líneas), unidos por orden de nombre en un solo `<script>` con `node tools/build.js`.
- **Valle 3D:** `src/3d` (9 módulos de EnCicla) sobre `src/3d/motor`, que nació en Run City (`ORIGEN.json`). Pesa unos 160 MB y se descarga aparte.
- **Ahorro:** el mismo valle en plano, sin WebGL. Es el respaldo y lo único que trae el HTML suelto.
- **Textos:** `contenido/guion/*.json` y `contenido/idiomas/*.txt`.
- **Android:** Capacitor y Java (`app/`). **Datos del mapa:** `motor-valle/`, desde datos abiertos.
- **Publicación:** cada cambio en `main` corre las pruebas y, si pasan, publica. Nadie sube directo a `main`.

**Qué leer, en orden:** `CLAUDE.md` · `PROTOCOLO-AUTOR.md` · `docs/BIBLIA-ENCICLA.md` · `docs/BIBLIA-VISUAL.md` · `docs/GUIA.md` (archivo por archivo) · `docs/HISTORIA-LA-LIBRETA-DE-AMPARO.md` · `docs/SIMULADOR-DE-RED.md` · `AVISO-LEGAL.md` · `SECURITY.md` · `docs/BITACORA.md` · `docs/entregas/`.

```bash
npm install --no-save playwright && npx playwright install chromium
node tools/build.js                      # el juego y el valle 3D, en dist/
node tests/run.js                        # la batería completa, unos 3 minutos
node tests/mundo-unico.mjs
node tests/rodada.mjs
node tests/auditoria.mjs
node tests/sin-internet.mjs
node tests/tiendas-canchas.mjs
node tests/encicla3d.mjs --solo-mapa     # también --solo-fisica, --solo-bici y --solo-carreras
```

En el navegador, `?unlock=1` abre los oficios y `window.JE` deja ver el mapa, el juego y el guardado.

## 5. Lo que se afirma y qué tanto confiar

| Afirmación | En qué se apoya | Confianza |
|---|---|---|
| El juego abre y se juega en web y sin internet | Pruebas automáticas y revisión en vivo | Alta |
| Las partidas viejas siguen sirviendo | Pruebas con guardados armados a mano | Media: no se probó con partidas reales de cada versión |
| La capa híbrida casi no cuesta | Medido sin tarjeta gráfica | Media: sirve para comparar, no dice cómo va un teléfono |
| El recorrido de 2 km cumple el límite de 50 ms | En GitHub sí (31,4 y 26,5 ms); local, ronda el límite | Media |
| Lo que faltaba de la auditoría (E‑012, E‑013, E‑016 y E‑022) quedó completo | Así lo dice la bitácora de la 6.0.0. Ninguna prueba cita esos números | Baja: comprobar uno por uno |
| La notificación y la ventana flotante de Android funcionan | Compilan y sus reglas tienen prueba | Baja: nadie las vio en un teléfono |
| Los controles son intuitivos y el juego es divertido | Criterio de quien lo hizo | Baja: no hay pruebas con jugadores |
| El arte no parece hecho por IA | Criterio de quien lo hizo | Baja: juzgarlo desde cero |

**Las pruebas las escribieron las mismas IA que hicieron el juego.** Muchas miran que algo exista o no falle, no que se entienda o se disfrute.

## 6. Debilidades que ya conocemos
1. `tests/auditoria-antigravity.js` está rota desde la 6.1.0 y GitHub no la corre.
2. Las esperas de `tests/bici3d.mjs` son de reloj real; una máquina lenta ya frenó una publicación.
3. No hay ninguna prueba en teléfonos reales, ni de red entre aparatos distintos.
4. Las 133 estaciones están ubicadas por barrio, sin la lista oficial. Los pesos del simulador de red son supuestos.
5. En el 3D, al menos una estación de Bello se ve metida en un edificio.
6. Nadie nativo revisó las traducciones. Las conversaciones nuevas solo están en español e inglés.
7. El código depende de muchas capas que se envuelven unas a otras. Cambiar una vieja puede romper algo lejos.
8. Hay mucha documentación; `docs/BITACORA.md` es larga y guarda decisiones que ya no mandan.
9. La APK pública es de prueba. La firmada se hace aparte porque faltan dos secretos en GitHub.
10. Faltan las actividades en grupo personalizables y un avatar más completo.

## 7. Auditorías anteriores
- **PR 53:** auditoría externa de la 5.0.1, con 23 hallazgos. Sigue abierto por decisión pendiente del autor. Lo que se hizo con cada uno está en `ENTREGA-VERSION-DEFINITIVA-5.1.0-2026-12-29.md`, § 4.
- **Lo último entregado:** `ENTREGA-VERSIONES-6.0-Y-6.1-2027-01-01.md`, en esta carpeta.

## 8. Reglas para quien audite
- **Se audita, no se arregla.** Los hallazgos van en `docs/auditoria/`, en una rama nueva y con PR sin unir.
- Cada hallazgo lleva evidencia: archivo y línea, pasos o medición. Lo que no se pudo probar se dice.
- **Este repositorio es público.** No se suben aquí llaves, detalles para explotar una falla, ni lo relacionado con dinero o con la relación con la entidad. Eso se entrega directamente al autor, que tiene el contexto de esa parte.
