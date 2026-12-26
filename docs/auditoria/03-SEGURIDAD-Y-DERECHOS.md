# Seguridad, privacidad y derechos

No soy abogado: lo de derechos es una lista para revisar con uno.

## Seguridad y privacidad
| Tema | Estado | Base |
|---|---|---|
| Llaves o contraseñas en el repositorio | No encontré (búsqueda por patrones y archivos de llave) | Comprobado, búsqueda no exhaustiva |
| Importar una partida | **Hay una falla de validación. Detalle entregado en privado.** | Comprobado |
| Mensajes de otros jugadores | Se leen con filtro de claves, tope de 64 KB y nombres limpiados. El anfitrión reenvía sin revisar el tipo (riesgo bajo) | Deducido |
| Códigos de carreras | Se revisan campo por campo (`99zz7-pistas.js:20-22`) | Deducido |
| Qué expone el multijugador | Los códigos llevan direcciones IP y se usa un STUN de Google; la política de privacidad lo dice | Comprobado por lectura |
| Permisos Android | Internet, cámara, Bluetooth; sin copia automática (`allowBackup=false`) | Comprobado por lectura |
| APK | Firmadas como prueba; al cambiar la firma hay que desinstalar. Ya está documentado | Deducido |
| Datos que pide el personaje | Edad, municipio, colegio o universidad. Quedan en el aparato. Si juegan niños y se publica en tienda, revisar la declaración de público y datos | Deducido |

## Derechos y licencias
- **Marca EnCicla:** sigue faltando autorización escrita (brecha ya conocida). Es el mayor riesgo para publicar en tienda: nombre, ícono y el aviso de donaciones (E-006). Gravedad **Alta**.
- **OpenStreetMap y Overture (ODbL), SRTM, fuentes OFL:** están en `AVISO-LEGAL.md`; los créditos del juego muestran la fuente del mapa. Revisar que se lea «© colaboradores de OpenStreetMap».
- **Three.js (MIT):** el archivo incluido conserva su licencia; falta nombrarlo en `AVISO-LEGAL.md` (Bajo).
- **Catastro y datos abiertos de entidades:** no verifiqué sus condiciones.
- **La política de privacidad** se titula «Web · Android · iPhone» (`landing/privacidad.html:67`); no hay app de iPhone (Bajo).
- **Material hecho con IA:** el repositorio tiene entregas de arte de Gemini y ChatGPT y publicaciones firmadas por agentes. Conviene declararlo y preguntar al abogado qué protege el derecho de autor en esas piezas (**Opinión**).
- `AVISO-LEGAL.md` reserva todos los derechos: ver el repositorio no permite usarlo. Está bien escrito.
