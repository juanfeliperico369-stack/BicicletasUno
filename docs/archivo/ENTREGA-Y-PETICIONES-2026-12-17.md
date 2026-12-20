# Entrega y peticiones vigentes · Juega EnCicla

Corte del 17 de diciembre de 2026. Rama de producto `main`, commit `306744c6464d481821f423ed1a8e451fba54eb38`.

Arcade de bicicletas públicas del Valle de Aburrá, con nueve oficios y 27 turnos. La edición 3D conserva el objetivo de servicio y el mundo local. Juega EnCicla y EnCicla 3D 3.17.1; ambas APK disponibles tienen certificado Android Debug.

## Peticiones y criterios de cierre

- **Distribución inventariada.** 2 HTML entregados para uso local y 2 APK identificadas por paquete, versión, certificado y SHA-256. La comparación de firmas sirve para planear actualizaciones.
- **Pendiente de la sección.** Validar un turno y una carrera en celular físico. Definir firma permanente y migración antes de distribución comercial. Verificar créditos geográficos y permiso de uso de identidad institucional.
- **Prueba con el titular.** Una carta de interés y una sesión completa observada antes de fabricar material o comprar publicidad.
- **Derechos antes de comercializar.** EnCicla y símbolos de terceros requieren examen independiente. Mantener trazabilidad de OSM y demás datos, y de la licencia de cada derivado.

## Cómo continuar

Asume la sección de Juega EnCicla en https://github.com/juanfeliperico369-stack/BicicletasUno. Trabaja desde la rama main; el corte de entrega es 306744c6464d481821f423ed1a8e451fba54eb38. Comprueba primero si cambió HEAD y revisa las PR y peticiones nuevas. Lee README.md, docs/GUIA.md, docs/BITACORA.md, docs/NOTA-DEL-CLAUDE-CENTRAL-15DIC.md. Juega EnCicla y EnCicla 3D 3.17.1; ambas APK disponibles tienen certificado Android Debug.

El objetivo jugable o de uso es el siguiente. Ver la necesidad del turno, tomar la bicicleta, cumplir el oficio y progresar del usuario al supervisor. Probar la primera entrega con controles táctiles. La implementación está organizada así. src/data y src/js contienen reglas y mapa. tools/build.js y tools/build-3d.mjs ensamblan ediciones. La 3D fija Run-City en src/3d/run-city.json.

Tu primer encargo es reproducir la distribución entregada y resolver la primera tarea comprobable de esta lista. Validar un turno y una carrera en celular físico. Definir firma permanente y migración antes de distribución comercial. Verificar créditos geográficos y permiso de uso de identidad institucional. Usa estos puntos de entrada según la rama: node tools/build.js; node tests/fisica3d.mjs; para 3D preparar el checkout fijado y ejecutar node tools/build-3d.mjs. Registra dispositivo, versión, pasos y resultado observado. Conserva las partidas y la compatibilidad de la edición original. EnCicla y símbolos de terceros requieren examen independiente. Mantener trazabilidad de OSM y demás datos, y de la licencia de cada derivado.

Abre una rama pequeña y entrega por PR si modificas código. Concluye con el commit de base y el nuevo, diferencias de edición, prueba ejecutada, hallazgos y siguiente decisión del titular. Vincula los archivos o enlaces verificables. Una prueba en un navegador de escritorio no acredita una instalación en teléfono ni una publicación en tienda.

## Fuentes y distribución

- [README.md](https://github.com/juanfeliperico369-stack/BicicletasUno/blob/306744c6464d481821f423ed1a8e451fba54eb38/README.md)
- [docs/GUIA.md](https://github.com/juanfeliperico369-stack/BicicletasUno/blob/306744c6464d481821f423ed1a8e451fba54eb38/docs/GUIA.md)
- [docs/BITACORA.md](https://github.com/juanfeliperico369-stack/BicicletasUno/blob/306744c6464d481821f423ed1a8e451fba54eb38/docs/BITACORA.md)
- [docs/NOTA-DEL-CLAUDE-CENTRAL-15DIC.md](https://github.com/juanfeliperico369-stack/BicicletasUno/blob/306744c6464d481821f423ed1a8e451fba54eb38/docs/NOTA-DEL-CLAUDE-CENTRAL-15DIC.md)

- [Juega EnCicla](https://juanfeliperico369-stack.github.io/BicicletasUno/)
- [EnCicla 3D](https://juanfeliperico369-stack.github.io/BicicletasUno/3d/)
