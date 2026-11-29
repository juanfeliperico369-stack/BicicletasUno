# Relevo común del ecosistema Motor City / Run City · 29-nov-2026
Firma documental: Eón. Autorización del autor para recopilar, unir y actualizar el proyecto cuando las verificaciones estén completas.
## Referencias verificables
- Motor City main f77053fb62216dcb68e94a29644cc226d54aaf05: tráfico y rasante, edificios anclados y velocidad arcade.
- Motor City PR #57: A-P8 marco territorial norte correcto; implementación optativa, pruebas de componentes aprobadas, no exportar hasta integrar escenas de producción y verificar controles/rayos/modelos.
- Run City PR #35 7dbe01a764d4d1d460dccc154bacdc35610b5849: integración de Claude B, Orbe ampliada de 19,04 km² de tierra seca, 94 sectores terrestres, Brisamar y GPS. Pruebas combinadas pendientes; no tratar esta rama como motor estable. El paquete previo ya superó offline.
## Contrato para este juego
Las Bicis: F5. Conservar ciclorrutas, estaciones, controles y contrato de red; las hojas corresponden al valle, no a Orbe. No reemplazar la aplicación actual hasta validar la adaptación.
La fuente del motor es motorcity; copiar sólo mediante exportador oficial tras fijar un SHA aprobado. Coordenadas de datos x este, z norte; adoptar conversión a Three en una sola frontera (no doble espejo). Mantener guardados y juego actual. Pruebas de humo, controles táctiles/teclado, modo avión, render, regresión de economía y rutas reales antes de activar nuevo motor. No modificar distribución existente en esta actualización documental.
## Secuencia
F2 cierre de Orbe; F3 Rionegro–Las Palmas–Centro; F4 Valle y Guatapé; F5 derivados EnCicla/Metro; F6 Turno Cero; F7 publicación. Esta sincronización no es portado de código ni certificación de Android físico. 

## Actualización de dirección central · 29-11-2026
El autor designó [Run-City](https://github.com/juanfeliperico369-stack/Run-City) repositorio principal; motorcity conserva la responsabilidad de motor. Seguir la [puerta F2 de Orbe II, PR #39](https://github.com/juanfeliperico369-stack/Run-City/pull/39) y el [A-P8, PR #57 del motor](https://github.com/juanfeliperico369-stack/motorcity/pull/57). El #39 incluye la corrección candidata de faroles, pruebas de viaje largo y artefacto de inventario; el commit 1c93189 del motor convierte la oclusión al marco de render. Ambos siguen pendientes de CI y adopción real. No sustituir el motor actual. Los datos de Orbe son ficción y no se trasladan a Medellín. Firma documental: Eón.
