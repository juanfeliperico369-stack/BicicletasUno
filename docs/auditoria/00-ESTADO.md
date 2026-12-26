# Auditoría de Juega EnCicla · estado

**Fecha:** 26-dic-2026 · **Versión:** 5.0.1 · **Commit auditado:** `ae07f4c03b91f2513cc07245c4ddb02f860b39e8` · **Auditor:** Claude (externo, no modificó el juego)

## Fases
| Fase | Estado | Qué falta |
|---|---|---|
| Inventario y documentos base | Parcial | `GUIA.md`, `HISTORIA` y casi toda `BITACORA.md` no se leyeron |
| Compilar y probar | Hecho | |
| Primera impresión y juego | Parcial | No se jugaron turnos completos, campaña completa, niveles, multijugador ni editor de carreras de punta a punta |
| Código | **Parcial** | Ver cobertura: una sexta parte leída entera |
| Seguridad | Parcial | Revisar `src/3d`, Bluetooth nativo y el resto de `innerHTML` |
| Rendimiento | Parcial | Sin teléfono real, sin prueba de 20 minutos, 3D sin medir |
| Verosimilitud | Parcial | Calles, barrios, relieve, Metro y cables sin contrastar |
| Idiomas | Parcial | Sin revisión línea por línea de `historia.txt` y `largo.txt` |
| Arte e interfaz | Parcial | Sonido sin oír |
| Destino y negocio | Entregado en privado | |

**Próximo paso:** probar en dos teléfonos reales y jugar la campaña completa; la lectura del código restante queda pendiente.

## Cobertura real
El encargo pedía leer entero todo el código propio. **No se cumplió.** `src/js` tiene 112 archivos, unas 20.200 líneas muy largas (1,9 MB).

| Alcance | Archivos |
|---|---|
| Leídos enteros o casi | `CLAUDE.md`, `PROTOCOLO-AUTOR.md`, `BIBLIA-ENCICLA.md`, `FICHA-TECNICA-ENCICLA.md`, `SIMULADOR-DE-RED.md`, `AVISO-LEGAL.md`, `SECURITY.md`, `00-core.js`, `70-net.js`, `82-prestamo.js`, `idiomas/interfaz.txt` |
| Leídos por partes | unos 20 archivos de `src/js` (mapa, recorrido, interfaz, calendario, campaña, pistas, idioma, arranque, música), `tests/run.js`, `publicar.yml`, `pruebas.yml`, política de privacidad |
| Solo búsquedas o sin abrir | la mayoría de `src/js`, los 8 módulos de `src/3d` y todo su motor |
| Muestreados | datos generados (no se revisaron sus generadores) |

**Segunda pasada (26-dic):** leídos enteros `99zz4-planeacion.js`, `99zz6-viaje.js` y `99zz8-campana.js`; salieron E-018 y E-019. Además, las 46 combinaciones de oficio y turno que usan los 100 niveles arrancan sin errores (no se jugaron hasta el final).

**Cierre de la segunda pasada (26-dic):** además se leyeron enteros `30-ride.js`, `50-modes.js`, `60-ui.js`, `65-extra.js`, `76-red-libre.js` y `3d/mundo3d.js`; por partes `69-libre.js`, `99p`, `3d/fisica3d.js` y `3d/encicla3d.js`. Se recorrieron 76 partidas automáticas (30 modos), 36 pantallas en cuatro tamaños y los 10 idiomas. Salieron E-020 a E-023.

Por volumen, los archivos de `src/js` leídos enteros suman 322 KB de 1.951 KB: **cerca de una sexta parte**. El resto se revisó solo con el analizador, búsquedas y las pruebas de uso. No es una lectura completa; puede haber fallas que no aparecen aquí.

## Lo que no se pudo probar
| Qué | Por qué | Qué se necesita |
|---|---|---|
| Teléfonos reales, APK instalada, botón atrás, llamada entrante, varios dedos | No hay aparatos | Un Android modesto y uno medio |
| Multijugador entre aparatos y redes | Igual | Dos o tres teléfonos en redes distintas |
| Sonido y música | El entorno no reproduce audio | Escuchar 30 minutos |
| Web publicada en vivo | El entorno la bloquea; se revisó la rama `gh-pages`, que es lo que se publica | Abrirla en un teléfono |
| Rendimiento del 3D | Sin tarjeta gráfica | Teléfono real |
| Traducciones por nativos | El auditor no es hablante nativo | Una persona por idioma |
| Lector de pantalla, contraste medido | No se hizo | TalkBack y un medidor de contraste |
