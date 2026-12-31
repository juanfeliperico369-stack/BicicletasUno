#!/usr/bin/env node
/* Imágenes para Google Play y para la página del juego (landing/), con Playwright.
   Requisitos: dist/web con el mapa 3D (node tools/build.js) y dist/web/icons/icon-512.png (node tools/assets.js).
   Uso: node tools/store.js
   Salida:
     dist/store/phone-1..8.png    capturas de teléfono 1080x1920 (360x640 CSS a 3x) para la ficha de Play
     dist/store/feature.png       gráfico de funciones 1024x500
     dist/store/icon-512.png      ícono 512x512 (copia de dist/web/icons/icon-512.png)
     landing/capturas/*.png       las mismas capturas a 540x960 (1.5x) para landing/pagina.html
     landing/arte/*.png           arte de portada (400x250) e íconos de los oficios (64x64)
     landing/fuentes/*            copia de las fuentes Titulos y Cuerpo (src/assets) */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..'), DIST = path.join(ROOT, 'dist'), STORE = path.join(DIST, 'store');
const LAND = path.join(ROOT, 'landing'), CAPS = path.join(LAND, 'capturas'), ARTE = path.join(LAND, 'arte'), FONTS = path.join(LAND, 'fuentes');
const WEB = path.join(DIST, 'web'), GAME = path.join(WEB, 'e3d', 'encicla3d.js'), ICON = path.join(DIST, 'web', 'icons', 'icon-512.png');
const ASSETS = path.join(ROOT, 'src', 'assets');

for (const f of [GAME, ICON]) if (!fs.existsSync(f)) { console.error('Falta ' + path.relative(ROOT, f) + ': corre node tools/build.js && node tools/assets.js'); process.exit(1); }
for (const d of [STORE, CAPS, ARTE, FONTS]) fs.mkdirSync(d, { recursive: true });

const PERFILES = [
  { dsf: 3, dir: STORE, name: (s, i) => `phone-${i + 1}.png` },   // 1080x1920 para Google Play
  { dsf: 1.5, dir: CAPS, name: (s, i) => `${i + 1}-${s.id}.png` }  // 540x960 para la página
];
const pausa = (p, ms) => p.waitForTimeout(ms);
const iniciar = (p, rol, turno) => p.evaluate(([r, t]) => { if (JE.game.mode) JE.game.stop(); JE.game.start(r, t, { seed: 7, nov: NOVEDADES[0] }); }, [rol, turno]);
async function saltarIntro(p) {
  for (let k = 0; k < 6; k++) {
    if (await p.isVisible('#inSkip')) await p.click('#inSkip');
    else if (await p.isVisible('#inNext')) await p.click('#inNext');
    else return;
    await pausa(p, 250);
  }
}
const libre = (p, h) => p.evaluate(h => { if (JE.game.mode) JE.game.stop(); Save.data.settings.hints = false; Object.assign(Save.data.settings.seen = Save.data.settings.seen || {}, { cam: 1, profile: 1, viaje1: 1 }); UI.go('sHome'); JE.game.start('usuario', 2, { seed: 7, nov: NOVEDADES[0], start: h }); }, h);
/* el valle en 3D a una hora, junto a una estación y con la cámara inclinada (cuánto: 0 desde arriba, 1 casi detrás) */
async function enElValle(p, hora, estacion, inclinada, lluvia) {
  await libre(p, 540); await p.evaluate(([e, t, l]) => {
    JE.game.stop(); JE.game.start('usuario', 1, { free: true, bici: 'encicla', nov: NOVEDADES[0] }); const M = Game.mode, st = JE.map.stations.find(q => q.name.includes(e)), p = M.ride.p; Object.assign(p, { x: st.x, y: st.y + 10, a: 0.9 }); M.ride.cam.x = p.x; M.ride.cam.y = p.y; M.mods.rain = l ? 1 : 0; M.loan0 = M.clock - 12; Save.data.stats.plays = 9; Mapa.poner('3d');
    clearInterval(window._cam); window._cam = setInterval(() => { const k = JE.cam.cfg(); k.t = t; k.z = 1; k.r = 0; if (Game.mode && Game.mode.ride) Game.mode.ride.til = t; }, 20);
  }, [estacion, inclinada, lluvia]);
  await p.waitForFunction(() => window.ENCICLA3D && ENCICLA3D.estado.capa === 'ciudad' && !Game.paused, null, { timeout: 90000 }); await p.evaluate(h => { ENCICLA3D.mundo.acabado._medir = () => {}; Game.mode.clock = h; Game.mode.loan0 = h - 12; }, hora); await pausa(p, 6000);
}
/* las capturas muestran el juego, no los avisos de la primera vez */
const LIMPIA = '#coach,#toast,.toast,#goalsMini{display:none!important}';
const ESCENAS = [
  { id: 'portada', run: async p => { await saltarIntro(p); await pausa(p, 900); } },
  {   // el valle en 3D, un poco de cerca; las demás, con el mapa dibujado
    id: 'recorrido', run: async p => {
      await enElValle(p, 1035, 'Laureles', 0.8);   // la tarde en Laureles
    }
  },
  { id: 'historia', run: async p => { await p.evaluate(() => { clearInterval(window._cam); Object.assign(JE.cam.cfg(), { t: 0, z: 1 }); JE.game.stop(); Mapa.poner('2d'); UI.go('sHome'); Campana.d().o = null; Campana.abrir(); }); await pausa(p, 1500); } },
  { id: 'red', run: async p => { await p.evaluate(() => { UI.closeModal(); UI.go('sHome'); PlanRed.abrir('red'); }); await pausa(p, 1500); await p.evaluate(() => UI.closeModal()); await pausa(p, 1200); } },
  {
    id: 'anfitrion', run: async p => {
      await p.evaluate(() => { PlanRed.cerrar(); UI.closeModal(); });
      await iniciar(p, 'anfitrion', 2); await pausa(p, 4000);
      // atiende al primero de la fila apenas llegue a la ventanilla (serve() no hace nada si aún camina)
      await p.waitForFunction(() => { const s = JE.game.mode && JE.game.mode.sub; return !s || s.cur || (s.queue.length && s.queue[0].st === 'wait'); }, null, { timeout: 15000 }).catch(() => { });
      await p.evaluate(() => JE.game.mode.sub && JE.game.mode.sub.serve()); await pausa(p, 400);
    }
  },
  { id: 'carrera', run: async p => { await p.evaluate(() => { if (Game.mode) Game.stop(); Pistas.correr(Marcas.BAJADAS[5]); }); await pausa(p, 6500); } },   // una bajada de barrio
  { id: 'noche', run: async p => { await enElValle(p, 1190, 'Laureles', 0.8, true); } },
  { id: 'rodada', run: async p => { await p.evaluate(() => { clearInterval(window._cam); Game.stop(); UI.go('sCover'); Object.assign(Rodada.d(), { m: 21400 }); Rodada.abrir(); }); await pausa(p, 2500); } }
];


async function abrirJuego(browser, dsf) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: dsf, isMobile: true, hasTouch: true, locale: 'es-CO', serviceWorkers: 'block' });
  await ctx.clock.install({ time: new Date('2026-10-06T10:00:00-05:00') });   // un día sin fiestas: la portada no cambia con la temporada
  const p = await ctx.newPage();
  await p.goto(sitio + '?mapa=2d&calidad=alta&viaje=no');
  await p.waitForFunction(() => window.JE && JE.ready, null, { timeout: 30000 });
  await p.addStyleTag({ content: LIMPIA });
  await p.evaluate(() => Promise.all([document.fonts.load('100px Titulos'), document.fonts.load('20px Cuerpo')]).then(() => document.fonts.ready));
  return { ctx, p };
}

const b64 = f => fs.readFileSync(path.join(ASSETS, f)).toString('base64');
const featureHTML = arte => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Titulos;font-weight:300 700;src:url(data:font/woff2;base64,${b64('titulos.woff2')}) format("woff2")}
@font-face{font-family:Cuerpo;font-weight:100 900;src:url(data:font/woff2;base64,${b64('cuerpo.woff2')}) format("woff2")}
*{box-sizing:border-box}html,body{margin:0;width:1024px;height:500px;overflow:hidden}
body{background:#0a2342;position:relative;color:#fff;font-family:Cuerpo,sans-serif}
.art{position:absolute;left:330px;right:0;top:0;bottom:0;background:url(${arte}) 12% 72%/900px auto}
.som{position:absolute;inset:0;background:linear-gradient(90deg,#0a2342 0 33%,#0a234200 52%)}
.t{position:absolute;left:52px;font-family:Titulos;line-height:.9}
.t1{top:74px;font-size:124px}.t2{top:178px;font-size:124px;color:#9bd341}
.kick{position:absolute;left:58px;top:320px;width:420px;font-size:29px;line-height:1.25;font-weight:600}
</style></head><body>
<div class="art"></div><div class="som"></div>
<div class="t t1">Juega</div><div class="t t2">EnCicla</div>
<div class="kick">Pedalea Medellín y descubre quién mueve cada bici.</div>
</body></html>`;

/* el juego se sirve desde dist/web: abierto del disco, el navegador no deja cargar el 3D */
let sitio = ''; const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const servidor = http.createServer((q, r) => { let u = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (u.endsWith('/')) u += 'index.html'; const f = path.join(WEB, path.normalize(u)); if (!f.startsWith(WEB) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });

(async () => {
  await new Promise(ok => servidor.listen(0, '127.0.0.1', ok)); sitio = 'http://127.0.0.1:' + servidor.address().port + '/';
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] }), hechos = [];
  const out = (f, buf) => { fs.writeFileSync(f, buf); hechos.push(path.relative(ROOT, f)); };

  // 1) capturas de teléfono (Play a 3x y página a 1.5x)
  for (const pf of PERFILES) {
    const { ctx, p } = await abrirJuego(browser, pf.dsf);
    for (const [i, s] of ESCENAS.entries()) { await s.run(p); out(path.join(pf.dir, pf.name(s, i)), await p.screenshot()); }
    const errs = await p.evaluate(() => { if (JE.game.mode) JE.game.stop(); return JE.errors.slice(); });
    if (errs.length) console.warn('Avisos del juego (' + pf.dsf + 'x):', errs.join(' | '));
    await ctx.close();
  }

  // 2) arte para la página y el gráfico de funciones (sale del mismo arte pixel del juego)
  const { ctx, p } = await abrirJuego(browser, 1);
  const arte = await p.evaluate(() => {
    const ids = ROLES.map(r => r.id).concat('carrera');
    const ico = {}; for (const id of ids) ico[id] = Art.iconURL(id === 'carrera' ? 'pin' : ROLE[id].icon, 4);
    const base = Art.mk(200, 125, x => Art.cover(x, 200, 125, 2.2));
    const portada = Art.mk(400, 250, x => { x.imageSmoothingEnabled = false; x.drawImage(base, 0, 0, 400, 250); });
    return { ico, portada: portada.toDataURL('image/png'), grande: Art.mk(1024, 640, x => Art.cover(x, 1024, 640, 2.2)).toDataURL('image/png'), app: Art.appIcon(96, false).toDataURL('image/png') };
  });
  await ctx.close();
  const dataPNG = d => Buffer.from(d.split(',')[1], 'base64');
  out(path.join(ARTE, 'portada.png'), dataPNG(arte.portada));
  out(path.join(ARTE, 'icono.png'), dataPNG(arte.app));
  for (const [id, d] of Object.entries(arte.ico)) out(path.join(ARTE, id + '.png'), dataPNG(d));

  // 3) gráfico de funciones 1024x500 (composición propia: Art.shareImage no cabe en ese formato)
  const fp = await browser.newPage({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 });
  await fp.setContent(featureHTML(arte.grande));
  await fp.evaluate(() => Promise.all([document.fonts.load('100px Titulos'), document.fonts.load('800 20px Cuerpo')]).then(() => document.fonts.ready));
  const des = await fp.evaluate(() => [...document.querySelectorAll('.t,.kick')].filter(e => { const r = e.getBoundingClientRect(); return r.right > 1024 || r.bottom > 500 || r.left < 0; }).map(e => e.className));
  if (des.length) console.warn('feature.png: elementos fuera del lienzo:', des.join(', '));
  out(path.join(STORE, 'feature.png'), await fp.screenshot());
  await fp.close();
  await browser.close(); servidor.close();

  // 4) ícono 512 y fuentes para la página
  fs.copyFileSync(ICON, path.join(STORE, 'icon-512.png')); hechos.push('dist/store/icon-512.png');
  for (const f of ['titulos.woff2', 'cuerpo.woff2']) { fs.copyFileSync(path.join(ASSETS, f), path.join(FONTS, f)); hechos.push('landing/fuentes/' + f); }

  const kb = f => (fs.statSync(path.join(ROOT, f)).size / 1024).toFixed(0) + ' KB';
  console.log(hechos.map(f => '  ' + f + ' · ' + kb(f)).join('\n'));
  console.log('Listo: ' + hechos.length + ' archivos (Play: dist/store/ · página: landing/)');
})().catch(e => { console.error(e); process.exit(1); });
