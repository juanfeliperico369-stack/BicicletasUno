# Juega EnCicla

Videojuego arcade, gratuito y sin internet, sobre el sistema de bicicletas públicas **EnCicla** (Valle de Aburrá).
Recorre el camino del Usuario al Supervisor: 12 oficios y 22 turnos, mundo libre, campaña con decisiones, 100 niveles y un simulador para proponer estaciones. Un solo valle donde conviven el 3D, el dibujo, el vector, el pixel y conversaciones que cambian el barrio.

- **Jugar en la web:** https://juanfeliperico369-stack.github.io/BicicletasUno/
- **APK para Android y paquete para computador:** [última publicación](https://github.com/juanfeliperico369-stack/BicicletasUno/releases/latest)
- **Archivo único sin internet:** `dist/juega-encicla.html` (ábrelo en cualquier navegador; trae el valle en plano; el 3D está en la web, la app y el paquete de computador)
- **Documentos:** [ficha técnica](docs/FICHA-TECNICA-ENCICLA.md) · [la historia](docs/HISTORIA-LA-LIBRETA-DE-AMPARO.md) · [propuesta institucional](docs/PROPUESTA-INSTITUCIONAL-ENCICLA.md) · [la biblia](docs/BIBLIA-ENCICLA.md)
- **Para continuar el proyecto:** [la biblia](docs/BIBLIA-ENCICLA.md) (reglas y pendientes) · [guía del código](docs/GUIA.md) · [bitácora](docs/BITACORA.md) · [seguridad](SECURITY.md)

```bash
node tools/build.js && node tools/assets.js   # construir
node tests/run.js --n=100                     # probar (100 partidas con el bot)
```

Demo no oficial presentada a EnCicla. Mapa estilizado y datos aproximados con fines didácticos.
