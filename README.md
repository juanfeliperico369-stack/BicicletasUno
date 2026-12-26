# Juega EnCicla

Videojuego arcade, gratuito y sin internet, sobre el sistema de bicicletas públicas **EnCicla** (Valle de Aburrá).
Recorre el camino del Usuario al Supervisor: 9 oficios y 19 turnos principales, mundo libre, campaña con decisiones, 100 niveles y un simulador para proponer estaciones. Tiene una edición original en 2D y otra en 3D.

- **Jugar en la web:** https://juanfeliperico369-stack.github.io/BicicletasUno/
- **Edición 3D:** https://juanfeliperico369-stack.github.io/BicicletasUno/3d/
- **APK para Android y paquete para computador:** [última publicación](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/latest)
- **Archivo único sin internet:** `dist/juega-encicla.html` (ábrelo en cualquier navegador)
- **Documentos:** [ficha técnica](docs/FICHA-TECNICA-ENCICLA.md) · [la historia](docs/HISTORIA-LA-LIBRETA-DE-AMPARO.md) · [propuesta institucional](docs/PROPUESTA-INSTITUCIONAL-ENCICLA.md) · [la biblia](docs/BIBLIA-ENCICLA.md)
- **Para continuar el proyecto:** [la biblia](docs/BIBLIA-ENCICLA.md) (reglas y pendientes) · [guía del código](docs/GUIA.md) · [bitácora](docs/BITACORA.md) · [seguridad](SECURITY.md)

```bash
node tools/build.js && node tools/assets.js   # construir
node tests/run.js --n=100                     # probar (100 partidas con el bot)
```

Demo no oficial presentada a EnCicla. Mapa estilizado y datos aproximados con fines didácticos.
