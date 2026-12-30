#!/usr/bin/env node
/* La web publicada abre sin internet: se visita una vez, el service worker guarda el juego, se apaga el servidor y la página vuelve a abrir y a jugar.
   Uso: node tests/sin-internet.mjs   (antes: node tools/build.js) */
import { createRequire } from 'node:module'; import { servir } from './servidor-web.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'); let fallas = 0; const ok = (c, m, x) => { console.log((c ? '  ✓ ' : '  ✗ ') + m + (x !== undefined ? ' ' + JSON.stringify(x) : '')); if (!c) fallas++; };
const s = await servir(), b = await chromium.launch(), c = await b.newContext({ viewport: { width: 412, height: 860 }, isMobile: true, hasTouch: true }), p = await c.newPage(), err = []; p.on('pageerror', e => err.push(e.message));
await p.goto(s.url + '?mapa=2d&viaje=no'); await p.waitForFunction(() => window.JE && JE.ready, null, { timeout: 60000 });
const activo = await p.evaluate(() => Promise.race([navigator.serviceWorker.ready.then(r => !!r.active), new Promise(r => setTimeout(() => r(false), 40000))]));
ok(activo, 'el service worker queda instalado'); await p.reload(); await p.waitForFunction(() => window.JE && JE.ready && navigator.serviceWorker.controller, null, { timeout: 60000 }).catch(() => null);
s.cerrar(); await c.setOffline(true);
const abre = await p.reload({ timeout: 30000 }).then(() => p.waitForFunction(() => window.JE && JE.ready, null, { timeout: 40000 })).then(() => true).catch(e => String(e.message).slice(0, 160));
ok(abre === true, 'sin internet, la página abre otra vez', abre === true ? undefined : abre);
if (abre === true) { await p.click('#bPlay'); ok(await p.waitForFunction(() => Game.mode && Game.mode.t > 0.5, null, { timeout: 30000 }).then(() => true).catch(() => false), 'y se juega'); }
ok(!err.length, 'sin errores', err.length ? err.slice(0, 3) : undefined); await b.close(); console.log(fallas ? `\n✗ ${fallas} falla(s)` : '\n✓ SIN INTERNET: TODO BIEN'); process.exit(fallas ? 1 : 0);
