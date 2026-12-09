#!/usr/bin/env node
/* La app de Android de EnCicla 3D: la misma app de Juega EnCicla (app/: Capacitor, su ícono, su pantalla de inicio y sus
   permisos), copiada a dist/app-3d/ con su propio id y su nombre, para que se instale al lado de Juega EnCicla:
     id   com.juanfeliperico.juegaencicla3d      nombre   EnCicla 3D      www   dist/3d (sin sw.js: en la app no se usa)
   Nunca copia llaves ni la firma (keystore.properties, *.jks): la APK que sale es de depuración, como la de Juega EnCicla.
   Uso: node tools/build.js && node tools/build-3d.mjs && node tools/app-3d.mjs
        cd dist/app-3d && npm ci && npx cap sync android && cd android && ./gradlew assembleDebug */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = path.join(ROOT, 'app'), OUT = path.join(ROOT, 'dist', 'app-3d'), WEB3 = path.join(ROOT, 'dist', '3d');
const ID0 = 'com.juanfeliperico.juegaencicla', ID = ID0 + '3d', NOMBRE = 'EnCicla 3D';
const falla = m => { console.error('✗ ' + m); process.exit(1); };
if (!fs.existsSync(path.join(WEB3, 'index.html'))) falla('falta dist/3d: node tools/build.js && node tools/build-3d.mjs');

/* 1 · la app de EnCicla, sin lo que se genera ni lo secreto */
const FUERA = [/^node_modules$/, /^www$/, /(^|\/)build$/, /(^|\/)\.gradle$/, /^android\/app\/src\/main\/assets\/public$/, /(^|\/)local\.properties$/, /(^|\/)keystore\.properties$/, /\.(jks|keystore|aab|apk)$/];
fs.rmSync(OUT, { recursive: true, force: true });
const copiar = (rel = '') => {
  for (const e of fs.readdirSync(path.join(APP, rel), { withFileTypes: true })) {
    const r = rel ? rel + '/' + e.name : e.name; if (FUERA.some(x => x.test(r))) continue;
    if (e.isDirectory()) { fs.mkdirSync(path.join(OUT, r), { recursive: true }); copiar(r); } else fs.copyFileSync(path.join(APP, r), path.join(OUT, r));
  }
};
fs.mkdirSync(OUT, { recursive: true }); copiar();

/* 2 · su id y su nombre (el paquete de Java sigue igual: solo cambia el id con el que se instala) */
const cambiar = (rel, de, a, que) => { const f = path.join(OUT, rel), s = fs.readFileSync(f, 'utf8'); if (!s.includes(de)) falla(rel + ' ya no tiene ' + que + ': revisa tools/app-3d.mjs'); fs.writeFileSync(f, s.split(de).join(a)); };
const cfg = JSON.parse(fs.readFileSync(path.join(OUT, 'capacitor.config.json'), 'utf8'));
if (cfg.appId !== ID0) falla('capacitor.config.json tiene otro appId: ' + cfg.appId);
cfg.appId = ID; cfg.appName = NOMBRE; fs.writeFileSync(path.join(OUT, 'capacitor.config.json'), JSON.stringify(cfg, null, 2) + '\n');
cambiar('android/app/build.gradle', `applicationId "${ID0}"`, `applicationId "${ID}"`, 'su applicationId');
const STR = 'android/app/src/main/res/values/strings.xml';
cambiar(STR, '<string name="app_name">Juega EnCicla</string>', `<string name="app_name">${NOMBRE}</string>`, 'app_name');
cambiar(STR, '<string name="title_activity_main">Juega EnCicla</string>', `<string name="title_activity_main">${NOMBRE}</string>`, 'title_activity_main');
cambiar(STR, `<string name="package_name">${ID0}</string>`, `<string name="package_name">${ID}</string>`, 'package_name');
cambiar(STR, `<string name="custom_url_scheme">${ID0}</string>`, `<string name="custom_url_scheme">${ID}</string>`, 'custom_url_scheme');

/* 3 · el juego: dist/3d (los archivos de Run City van enlazados si se puede, sin duplicar espacio) */
let n = 0, bytes = 0;
const web = (rel = '') => {
  for (const e of fs.readdirSync(path.join(WEB3, rel), { withFileTypes: true })) {
    const r = rel ? rel + '/' + e.name : e.name; if (r === 'sw.js') continue;
    const de = path.join(WEB3, r), a = path.join(OUT, 'www', r);
    if (e.isDirectory()) { fs.mkdirSync(a, { recursive: true }); web(r); } else { try { fs.linkSync(de, a); } catch { fs.copyFileSync(de, a); } n++; bytes += fs.statSync(a).size; }
  }
};
fs.mkdirSync(path.join(OUT, 'www'), { recursive: true }); web();
const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'build.json'), 'utf8')).version;
console.log(`OK app de EnCicla 3D v${v} · ${ID} · «${NOMBRE}» · www con ${n} archivos (${(bytes / 1048576).toFixed(1)} MB) → dist/app-3d/`);
