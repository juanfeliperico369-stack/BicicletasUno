/* La firma de la APK: node tools/firma-apk.mjs <archivo.apk>
   Android solo instala una versión encima de otra si las firma la misma llave. app/firma.json guarda la huella pública (SHA-256 del
   certificado; no es secreta) de la llave del autor. Con la huella anotada, una APK firmada con otra llave, o la de prueba, detiene la
   publicación. Mientras esté vacía (aún no hay llave), avisa y deja pasar la APK de prueba.
   Al crear los secretos ENCICLA_FIRMA_CLAVE y ENCICLA_FIRMA_PASS, la primera APK firmada dice aquí su huella: se copia a app/firma.json. */
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), limpia = t => String(t || '').replace(/[^0-9a-f]/gi, '').toLowerCase();
export function revisar(salida, esperada) {
  const h = [...salida.matchAll(/certificate SHA-256 digest:\s*([0-9a-f:]+)/gi)].map(m => limpia(m[1])), hay = [...new Set(h)], q = limpia(esperada), prueba = /CN=Android Debug/i.test(salida);
  if (hay.length !== 1) return { ok: false, msg: 'la APK no tiene una firma única y legible' };
  if (q) return hay[0] === q ? { ok: true, msg: 'la firma es la del autor: se instala encima de la anterior' } : { ok: false, msg: 'la firma NO es la del autor (' + hay[0] + '): no se publica' };
  return { ok: true, msg: prueba ? 'APK de prueba: todavía no hay llave del autor; no se instala encima de otra versión' : 'primera APK firmada. Copia esta huella en app/firma.json: ' + hay[0] };
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const apk = process.argv[2]; if (!apk || !fs.existsSync(apk)) { console.error('uso: node tools/firma-apk.mjs <archivo.apk>'); process.exit(2); }
  const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || '', bt = path.join(sdk, 'build-tools'), v = sdk && fs.existsSync(bt) ? fs.readdirSync(bt).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).pop() : null;
  const r = revisar(execFileSync(v ? path.join(bt, v, 'apksigner') : 'apksigner', ['verify', '--print-certs', apk], { encoding: 'utf8' }), JSON.parse(fs.readFileSync(path.join(ROOT, 'app', 'firma.json'), 'utf8')).sha256);
  console.log((r.ok ? '✓ ' : '✗ ') + r.msg); process.exit(r.ok ? 0 : 1);
}
