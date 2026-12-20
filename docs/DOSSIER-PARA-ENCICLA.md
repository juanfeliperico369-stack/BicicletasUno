# Juega EnCicla · dossier para revisión de EnCicla y TI

**Fecha:** 17 de diciembre de 2026
**Proyecto:** [BicicletasUno](https://github.com/juanfeliperico369-stack/BicicletasUno)
**Producto:** Juega EnCicla, demo independiente, no oficial y gratuita para el público

Este dossier organiza la revisión técnica y la propuesta del autor. No constituye una oferta comercial, cesión de derechos, aprobación institucional ni certificación jurídica.

## Documentos

- [Historia, propósitos y propuesta de experiencias](PROPUESTA-INSTITUCIONAL-ENCICLA.md)
- [Informe técnico para TI](ENTREGA-TECNICA-PARA-TI.md)
- [Hoja de ruta y estimación económica preliminar](ROADMAP-Y-ESCENARIOS-ENCICLA.md)
- [Guía técnica existente](GUIA.md) · [bitácora existente](BITACORA.md) · [página del proyecto](https://juanfeliperico369-stack.github.io/BicicletasUno/)

## Repositorio y versiones

- La versión 2D se construye como HTML autónomo (`dist/juega-encicla.html`) y como PWA (`dist/web/`).
- La edición 3D se arma aparte (`tools/build-3d.mjs`) y publica una carpeta web con módulos y datos propios; no es actualmente el mismo archivo autónomo del 2D.
- [Jugar 2D](https://juanfeliperico369-stack.github.io/BicicletasUno/) · [Jugar 3D](https://juanfeliperico369-stack.github.io/BicicletasUno/3d/) · [HTML 2D autónomo](https://github.com/juanfeliperico369-stack/BicicletasUno/raw/refs/heads/main/dist/juega-encicla.html).
- Release observada: [v3.17.1](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/tag/v3.17.1). Los dos APK de esa release están etiquetados `debug`; no son APK/AAB comerciales firmados.
- El documento técnico señala con claridad qué es funcional hoy, qué requiere validación institucional y qué es una propuesta futura.

## Qué se solicita a los equipos que revisen el proyecto

1. TI: revisar arquitectura, builds, seguridad, distribución móvil, rendimiento, requisitos de publicación y dependencias de la edición 3D.
2. EnCicla/Área Metropolitana: validar ubicaciones, operación, términos, eventos, información turística y permisos de marca/datos.
3. Equipo creativo: proponer mejoras de arte, contenido y accesibilidad preservando el tono local y para todo público.
4. Después de esas revisiones, estimar alcance, recursos y calendario con los datos validados; las cifras de este dossier son únicamente rangos de planeación.
