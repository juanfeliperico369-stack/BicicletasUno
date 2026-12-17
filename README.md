# Juega EnCicla

Videojuego arcade **offline** sobre el sistema de bicicletas públicas **EnCicla** (Valle de Aburrá).
Recorre el camino del Usuario al Supervisor: 9 oficios y 27 turnos, en pixel art con estilo de revista.

- **Jugar en la web:** https://juanfeliperico369-stack.github.io/BicicletasUno/
- **Jugar la edición 3D:** https://juanfeliperico369-stack.github.io/BicicletasUno/3d/
- **Archivo único sin internet:** `dist/juega-encicla.html` (ábrelo en cualquier navegador)
- **APK Android:** [2D](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/download/v3.17.1/JuegaEnCicla-v3.17.1-debug.apk) · [3D](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/download/v3.17.1/EnCicla3D-v3.17.1-debug.apk) (ambos son builds debug)
- **Guía para continuar el proyecto:** `docs/GUIA.md` · **Bitácora:** `docs/BITACORA.md`
- **Dossier para revisión institucional y TI:** [`docs/DOSSIER-PARA-ENCICLA.md`](docs/DOSSIER-PARA-ENCICLA.md)
- **Historia y propuesta:** [`docs/PROPUESTA-INSTITUCIONAL-ENCICLA.md`](docs/PROPUESTA-INSTITUCIONAL-ENCICLA.md) · **Informe técnico:** [`docs/ENTREGA-TECNICA-PARA-TI.md`](docs/ENTREGA-TECNICA-PARA-TI.md)
- **Hoja de ruta y escenarios de costos:** [`docs/ROADMAP-Y-ESCENARIOS-ENCICLA.md`](docs/ROADMAP-Y-ESCENARIOS-ENCICLA.md)

```bash
node tools/build.js && node tools/assets.js   # construir
node tests/run.js --n=100                     # probar (100 partidas con el bot)
```

Demo no oficial presentada a EnCicla. Mapa estilizado y datos aproximados con fines didácticos.
