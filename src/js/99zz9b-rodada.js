/* =====================================================================
   LA RODADA · EnCicla mientras haces otra cosa
   Tu ciclista recorre solo las estaciones del valle, de sur a norte y de vuelta, en una franja delgada: encima de la barra de
   tareas del computador, en una ventana flotante del celular o en la barra de notificaciones de Android.
   Si no la tocas, va despacio y con cuidado. Con un solo toque a tiempo salta los huecos y avisa con el timbre a quien cruza:
   cada acierto sube la racha y el paso. Lo que se gana son las mismas hojas del juego, y lo que se encuentra va a la canasta.

   Este archivo tiene las reglas (RodadaPartida) y el dibujo (RodadaArte). Las ventanas están en 99zz9c-rodada-ventanas.js.
   Guarda en Save.data.rodada: m (metros en total), i (estación), d (metros del tramo), racha y mejor, h (hallazgos por id),
   mej (mejoras), dia y hd (hojas ganadas hoy), sm (metros que siguen con sorpresa), t (cuándo se guardó) y avisos (Android).
   ===================================================================== */
Save.registrar('rodada', 'objeto', 'La rodada: la franja del computador y de las notificaciones (99zz9b-rodada.js)');

const Rodada = JE.rodada = {
  TOPE_DIA: 60,   // hojas al día: complemento del juego, no un atajo
  MEJ: [
    { id: 'piernas', n: 'Piernas', d: 'Más rapidez', max: 10, base: 8, k: 1.55 },
    { id: 'canasta', n: 'Canasta', d: 'Más hallazgos', max: 8, base: 10, k: 1.6 },
    { id: 'termo', n: 'Termo', d: 'Rueda más rato sin ti', max: 6, base: 12, k: 1.7 },
    { id: 'parche', n: 'Parche', d: 'Alguien más rueda contigo', max: 4, base: 25, k: 2.1 }
  ],
  /* [id, nombre, rareza 0-3, hojas] */
  HALL: [
    ['guayaba', 'Guayaba', 0, 1], ['mango', 'Mango biche', 0, 1], ['bunuelo', 'Buñuelo', 0, 1], ['yarumo', 'Hoja de yarumo', 0, 1], ['botella', 'Botella para reciclar', 0, 1], ['guayacan', 'Flor de guayacán', 0, 1],
    ['cometa', 'Cometa', 1, 2], ['trompo', 'Trompo', 1, 2], ['sombrilla', 'Sombrilla', 1, 2], ['poemas', 'Libro de poemas', 1, 2], ['balon', 'Balón de barrio', 1, 2],
    ['silleta', 'Silleta en miniatura', 2, 5], ['disco', 'Disco de salsa', 2, 5], ['mapa', 'Mapa hecho a mano', 2, 5],
    ['casete', 'Casete de Amparo', 3, 12], ['campana', 'Campana de tranvía', 3, 12]
  ],
  RAREZA: ['Común', 'Poco común', 'Raro', 'Único'], PESO: [70, 22, 7, 1],
  d() {
    const S = Save.data; if (!S.rodada || typeof S.rodada !== 'object' || Array.isArray(S.rodada)) S.rodada = {}; const R = S.rodada, ob = v => v && typeof v === 'object' && !Array.isArray(v);
    for (const k of ['m', 'd', 'sm', 't']) R[k] = Math.max(0, +R[k] || 0); for (const k of ['i', 'racha', 'mejor', 'hd']) R[k] = Math.max(0, R[k] | 0);
    if (!ob(R.h)) R.h = {}; if (!ob(R.mej)) R.mej = {}; return R;
  },
  nivel(id) { return clamp(this.d().mej[id] | 0, 0, this.MEJ.find(x => x.id === id).max); },
  precio(id) { const x = this.MEJ.find(y => y.id === id), n = this.nivel(id); return n >= x.max ? 0 : Math.round(x.base * Math.pow(x.k, n)); },
  comprar(id) { const p = this.precio(id), S = Save.data; if (!p || hojas() < p) return false; S.spent = (S.spent | 0) + p; this.d().mej[id] = this.nivel(id) + 1; Save.save(); return true; },
  /* la ruta: todas las estaciones, del sur al norte, siempre a la más cercana que falte (el norte pesa un poco para no devolverse) */
  ruta() {
    if (this._ruta) return this._ruta; const F = ESTACIONES.map(e => ({ id: e[0], n: e[1], mu: e[2], la: e[3], lo: e[4] })), out = [], km = (a, b) => Math.hypot((a.la - b.la) * 110.6, (a.lo - b.lo) * 110);
    let a = F.reduce((p, q) => q.la < p.la ? q : p); F.splice(F.indexOf(a), 1); out.push(a);
    while (F.length) { let b = null, bd = 1e9; for (const q of F) { const w = km(a, q) + (q.la - a.la) * 14; if (w < bd) { bd = w; b = q; } } b.km = km(a, b); F.splice(F.indexOf(b), 1); out.push(b); a = b; }
    a = out[0]; a.km = 1; return (this._ruta = out);
  },
  /* metros de juego entre una estación y la siguiente: entre uno y tres minutos de franja */
  tramo(i) { const L = this.ruta(); return Math.round(clamp(L[(i + 1) % L.length].km * 420, 320, 900)); },
  hoy() { const f = new Date(); return f.getFullYear() * 1e4 + (f.getMonth() + 1) * 100 + f.getDate(); },
  /* las hojas entran a la misma bolsa del juego, con un tope al día */
  hojas(n) { const R = this.d(), h = this.hoy(); if (R.dia !== h) { R.dia = h; R.hd = 0; } const g = Math.min(n | 0, Math.max(0, this.TOPE_DIA - R.hd)); if (g > 0) { R.hd += g; Save.data.stats.leaves = (Save.data.stats.leaves | 0) + g; } return Math.max(0, g); },
  sorteo(r = Math.random()) { const pes = this.PESO.map((p, i) => i ? p * (1 + .12 * this.nivel('canasta')) : p), T = pes.reduce((a, b) => a + b, 0); let x = r * T, k = 0; while (k < 3 && x >= pes[k]) x -= pes[k++]; const L = this.HALL.filter(h => h[2] === k); return L[Math.floor(Math.random() * L.length)]; },
  hallar(id) { const h = this.HALL.find(x => x[0] === id) || this.sorteo(), R = this.d(), nuevo = !R.h[h[0]]; R.h[h[0]] = Math.min(9999, (R.h[h[0]] | 0) + 1); const g = this.hojas(nuevo ? h[3] * 2 : h[3]); if (nuevo && typeof Diario !== 'undefined') Diario.anotar('Hallazgo de La rodada: ' + h[1], '🧺'); return { id: h[0], n: h[1], r: h[2], nuevo, g }; },
  distintos() { const H = this.d().h; return this.HALL.filter(h => H[h[0]]).length; },
  paso() { return 5.2 * (1 + .09 * this.nivel('piernas') + .05 * this.nivel('parche') + .01 * this.distintos()); },   // m/s
  /* suma metros y pasa de estación en estación; devuelve las estaciones a las que llegó */
  avanzar(m) { const R = this.d(), L = this.ruta(), out = []; R.m += m; R.d += m; let t; while (R.d >= (t = this.tramo(R.i))) { R.d -= t; R.i = (R.i + 1) % L.length; out.push(L[R.i]); if (out.length > 400) { R.d = 0; break; } } return out; },
  /* lo que rodó mientras no estabas: a un tercio del paso y hasta donde alcance el termo */
  ausente(ahora = Date.now()) {
    const R = this.d(), s = R.t ? clamp((ahora - R.t) / 1000, 0, (2 + this.nivel('termo')) * 3600) : 0; R.t = ahora; if (s < 120) return null;
    const m = this.paso() * .33 * s, est = this.avanzar(m), n = Math.min(12, Math.floor(m / 1400 * (1 + .1 * this.nivel('canasta')))), hall = []; let g = this.hojas(Math.min(20, est.length)); for (let i = 0; i < n; i++) { const h = this.hallar(this.sorteo()[0]); g += h.g; hall.push(h); }
    Save.save(); return { s, m, est: est.length, hall, g };
  },
  /* lo que se jugó en las notificaciones o en la ventana nativa: {m, bien, racha, h: [ids]} */
  traer(o) {
    if (!o || typeof o !== 'object') return null; const m = clamp(+o.m || 0, 0, 60000), H = Array.isArray(o.h) ? o.h.slice(0, 60) : [], R = this.d(); if (!m && !H.length) return null;
    const est = this.avanzar(m); let g = this.hojas(Math.min(40, est.length + Math.floor(clamp(o.bien | 0, 0, 2000) / 5))); const hall = H.filter(id => this.HALL.some(h => h[0] === id)).map(id => { const h = this.hallar(id); g += h.g; return h; });
    R.mejor = Math.max(R.mejor, clamp(o.racha | 0, 0, 9999)); R.t = Date.now(); Save.save(); return { m, est: est.length, hall, g };
  },
  km(m) { return m < 1000 ? Math.round(m / 10) * 10 + ' m' : (m / 1000).toFixed(m < 1e4 ? 1 : 0).replace('.', ',') + ' km'; }
};

/* ---------- la partida en tiempo real ---------- */
class RodadaPartida {
  constructor() { this.t = 0; this.x = 0; this.v = 0; this.y = 0; this.vy = 0; this.f = 0; this.obs = []; this.sig = 60; this.solo = 9; this.freno = 0; this.luz = 0; this.aviso = null; this.parada = 0; this.timbre = 0; this.gana = 0; this.part = []; this.tren = -80; this.hall = null; }
  /* lo que hace el toque: salta si lo que viene es un hueco o un charco, y timbra si es alguien */
  tocar(que) {
    this.solo = 0; if (this.parada > 0) { this.parada = Math.min(this.parada, .15); return 'sigue'; }
    const o = this.obs.find(q => !q.ok && q.x > this.x + 2 && q.x < this.x + 60), a = que || (o ? (o.k === 'hueco' || o.k === 'charco' ? 'salta' : 'timbra') : 'salta');
    if (a === 'salta') { if (this.y > 0) return null; this.vy = 74; this.y = .1; this.son('salta'); return 'salta'; }
    this.timbre = .5; this.son('timbra'); if (o && (o.k === 'gente' || o.k === 'perro')) { const d = o.x - this.x; if (d < 46) this.bien(o, d > 18); } return 'timbra';
  }
  bien(o, fino) { o.ok = 1; const R = Rodada.d(); R.racha++; R.mejor = Math.max(R.mejor, R.racha); this.luz = fino ? 1 : .6; this.gana++; const h = R.racha % 5 === 0 ? Rodada.hojas(1) : 0; this.decir(h ? '+1 🍃' : fino ? '¡A tiempo!' : '¡Bien!', '#c4ec7c'); this.son('bien', R.racha); }
  mal(o) { o.ok = 2; const R = Rodada.d(); R.racha = 0; this.freno = 1.1; this.decir(o.k === 'hueco' ? '¡Uy, el hueco!' : o.k === 'charco' ? '¡Salpicó!' : 'Timbra antes', '#ffb3a8'); this.son('mal'); }
  decir(t, c) { this.aviso = { t, c: c || '#fff', s: 1.5 }; }
  son() { }   // la ventana pone el sonido
  rapidez() { const R = Rodada.d(); return Rodada.paso() * (this.solo < 8 ? 1.35 + Math.min(12, R.racha) * .05 : 1); }
  paso(dt) {
    const R = Rodada.d(); this.t += dt; this.solo += dt; this.timbre = Math.max(0, this.timbre - dt); this.luz = Math.max(0, this.luz - dt * 1.6); if (this.aviso && (this.aviso.s -= dt) <= 0) this.aviso = null; if (this.hall && (this.hall.s -= dt) <= 0) this.hall = null;
    if ((this.tren += dt * 34) > 900) this.tren = -260;
    if (this.parada > 0) { this.parada -= dt; this.v = 0; this.y = 0; return; }
    let v = this.rapidez(); if (this.freno > 0) { this.freno -= dt; v *= .4; }
    const auto = this.solo >= 8; if (auto) for (const o of this.obs) if (!o.ok && o.x - this.x < 34 && o.x > this.x) { v *= .45; if (o.x - this.x < 13) { if (o.k === 'hueco' || o.k === 'charco') { if (this.y <= 0) { this.vy = 74; this.y = .1; } } else { this.timbre = .4; } o.ok = 3; } }
    this.v += (v - this.v) * Math.min(1, dt * 3); const m = this.v * dt; this.x += m * 6; this.f += m * 1.15;   // 6 px por metro
    if (this.y > 0 || this.vy > 0) { this.y += this.vy * dt; this.vy -= 250 * dt; if (this.y <= 0) { this.y = 0; this.vy = 0; } }
    for (const o of this.obs) if (!o.ok && o.x <= this.x + 3) { if (o.k === 'hueco' || o.k === 'charco') { if (this.y > 1.5) this.bien(o, this.y > 5); else this.mal(o); } else this.mal(o); }
    while (this.obs.length && this.obs[0].x < this.x - 160) this.obs.shift();
    this.sig -= m; if (this.sig <= 0) { const q = Math.random(); this.obs.push({ k: q < .36 ? 'hueco' : q < .5 ? 'charco' : q < .84 ? 'gente' : 'perro', x: this.x + 420, s: Math.random() * 1e6 | 0, ok: 0 }); this.sig = 16 + Math.random() * 22; }
    R.sm -= m; if (!(R.sm > 0)) { if (R.sm < 0 && R.m > 0) { const h = Rodada.hallar(Rodada.sorteo()[0]); this.hall = { h, s: 5 }; this.son('halla', h.r); } R.sm = (260 + Math.random() * 260) / (1 + .1 * Rodada.nivel('canasta')); }
    for (const e of Rodada.avanzar(m)) { this.parada = 3.2; const g = Rodada.hojas(1); this.decir('Estación ' + e.n + (g ? ' · +1 🍃' : ''), '#c4ec7c'); this.son('llega'); this.estacion = e; }
  }
}

/* ---------- el dibujo: una franja en píxeles, hecha para verse de reojo ---------- */
const RodadaArte = JE.rodadaArte = {
  /* hallazgos de 9 × 9: cada letra es un color de la paleta */
  PAL: { a: '#ffc93c', b: '#2f6fd6', c: '#f6f1e4', d: '#7a4a2a', g: '#7ab800', h: '#3f7d2a', k: '#1a2233', n: '#f08a4b', o: '#c98a3c', p: '#ff8fc7', r: '#e2503f', s: '#8fb4c9', v: '#8a5bd6', w: '#ffffff' },
  SPR: {
    guayaba: '....h....|...hh....|..aaaaa..|.aagggaa.|.agggaga.|.aggggga.|.aagggaa.|..aaaaa..|.........', mango: '.....d...|....hh...|...gga...|..gggaa..|.gggaaa..|.ggaaaa..|.gaaaa...|..aaa....|.........',
    bunuelo: '.........|..ooooo..|.onnnnoo.|.onnnnno.|oonnonnoo|.onnnnno.|.oonnnoo.|..ooooo..|.........', yarumo: '....h....|.h..h..h.|.hh.h.hh.|..hhghh..|hhhgggghh|..hhghh..|.hh.h.hh.|....d....|....d....',
    botella: '....b....|...sss...|...sws...|..sssss..|..sbbbs..|..sbbbs..|..swsss..|..sssss..|.........', guayacan: '...a.a...|..aaaaa..|.aaaoaaa.|..aooa...|.aaaoaaa.|..aaaaa..|...aga...|....g....|....g....',
    cometa: '....r....|...rra...|..rraaa..|.rrraaaa.|..bbbvv..|...bbv...|....b....|...k.....|....k....', trompo: '....d....|....d....|..rrrrr..|.raaaaar.|.rrrrrrr.|..bbbbb..|...bbb...|....k....|....k....',
    sombrilla: '....k....|..rrrrr..|.rrwrwrr.|rrwwrwwrr|r.r.k.r.r|....k....|....k....|..k.k....|...k.....', poemas: '.........|.vvvvvvv.|.vccccwv.|.vcaaacv.|.vccrccv.|.vcaaacv.|.vccccwv.|.vvvvvvv.|.........',
    balon: '..wwwww..|.wwkkkww.|wwwkkkwww|wkwwkwwkw|wkkwwwkkw|wwwwwwwww|.wwkkkww.|..wwwww..|.........', silleta: '..p.a.r..|.parpapa.|.rpaapra.|parrpaarp|.ddddddd.|.d.....d.|.ddddddd.|.d.....d.|.d.....d.',
    disco: '..kkkkk..|.kkkkkkk.|kkskkkskk|kkkaaakkk|kkkawakkk|kkkaaakkk|kkskkkskk|.kkkkkkk.|..kkkkk..', mapa: '.........|cc.ccc.cc|cgcccscrc|cggcscccc|cccgsccrc|crccsggcc|ccccscgcc|cc.ccc.cc|.........',
    casete: '.........|kkkkkkkkk|kaaaaaaak|kawwwwwak|kwkwwwkwk|kawwwwwak|kaakkkaak|kkkkkkkkk|.........', campana: '....o....|...aaa...|..aawaa..|..aawaa..|..aaaaa..|.aaaaaaa.|ooooooooo|....d....|.........'
  },
  hallazgo(id) { this._h = this._h || {}; if (this._h[id]) return this._h[id]; const c = document.createElement('canvas'); c.width = c.height = 9; const x = c.getContext('2d'); (this.SPR[id] || '').split('|').forEach((f, j) => [...f].forEach((q, i) => { if (this.PAL[q]) { x.fillStyle = this.PAL[q]; x.fillRect(i, j, 1, 1); } })); return (this._h[id] = c); },
  _r(s) { s = Math.imul(s ^ 0x9e3779b9, 0x85ebca6b); s ^= s >>> 13; s = Math.imul(s, 0xc2b2ae35); return ((s ^ s >>> 16) >>> 0) / 4294967296; },
  /* la luz del día: de la hora de verdad */
  cielo(h) {
    const K = [[0, '#0b1636', '#1c2b5c', 1], [5, '#14204a', '#5a4a78', 1], [6.2, '#5b7fc0', '#ffc28a', .35], [8, '#5aa9e6', '#cdeaf7', 0], [15.5, '#4c9be0', '#d5eef8', 0], [17.4, '#5d78c4', '#ffb36b', .1], [18.6, '#39316f', '#f0785a', .6], [19.6, '#111c47', '#3a3570', 1], [24, '#0b1636', '#1c2b5c', 1]];
    let i = 0; while (i < K.length - 2 && h >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], f = clamp((h - a[0]) / (b[0] - a[0]), 0, 1); return { a: hexLerp(a[1], b[1], f), b: hexLerp(a[2], b[2], f), n: a[3] + (b[3] - a[3]) * f };
  },
  noche(col, n) { return n > 0 ? hexLerp(col, '#101a40', n * .62) : col; },
  /* el fondo: W × H lógicos, con el piso en la fila G */
  fondo(c, W, H, x, h, tren) {
    const S = this.cielo(h), n = S.n, N = q => this.noche(q, n), G = H - 9, r = (s) => this._r(s), B = 7;
    for (let i = 0; i < B; i++) prect(c, 0, Math.floor(G * i / B), W, Math.ceil(G / B) + 1, hexLerp(S.a, S.b, i / (B - 1)));
    if (n > .5) for (let i = 0; i < W / 9; i++) { const a = r(i + 71); if (a < n) prect(c, r(i * 3 + 5) * W, r(i * 7 + 2) * G * .45, 1, 1, a < .3 ? '#ffffff' : '#9db2e8'); }
    const sx = W * .62, sy = Math.round(G * .2); pdisc(c, sx, sy, 4, n > .5 ? '#f3efd9' : '#fff2b8'); if (n > .5) pdisc(c, sx + 2, sy - 1, 3, hexLerp(S.a, S.b, .2));
    /* las montañas del oriente y, en la ladera, los barrios (de noche, sus luces) */
    const cerro = (px, base, alto, col, s) => { c.fillStyle = col; for (let i = 0; i < W; i++) { const u = (i + px) / 46; const y = base - alto * (.55 + .28 * Math.sin(u + s) + .17 * Math.sin(u * 2.3 + s * 3)); c.fillRect(i, Math.round(y), 1, G - Math.round(y)); } };
    cerro(x * .02, G, G * .74, N(hexLerp('#5f86b5', S.b, .45)), 1.2); cerro(x * .045, G, G * .56, N('#4f8a63'), 4.1);
    const p2 = x * .045, c0 = Math.floor(p2 / 5); for (let k = c0; k < c0 + W / 5 + 2; k++) for (let j = 0; j < 3; j++) { const q = r(k * 31 + j * 977); if (q > .62) continue; const X = Math.round(k * 5 - p2 + q * 3), u = (X + p2) / 46, tope = G - G * .56 * (.55 + .28 * Math.sin(u + 4.1) + .17 * Math.sin(u * 2.3 + 12.3)), Y = Math.round(tope + (G - tope) * (.3 + j * .22)); prect(c, X, Y, 3, 2, N(['#d98c5f', '#e6d3b1', '#c96f4a', '#b9c4cf'][q * 40 & 3])); if (n > .4 && q < .4) prect(c, X + 1, Y, 1, 1, '#ffd977'); }
    /* la ciudad de ladrillo */
    const p3 = x * .16, b0 = Math.floor(p3 / 22); for (let k = b0; k < b0 + W / 22 + 2; k++) { const a = r(k * 13 + 3), w = 11 + Math.round(a * 9), al = Math.round(G * (.16 + r(k * 17) * .24)), X = Math.round(k * 22 - p3), Y = G - al, col = N(['#c4673f', '#b5573a', '#d68a5c', '#dcd3c2', '#a94f38'][r(k * 5 + 9) * 5 | 0]); prect(c, X, Y, w, al, col); prect(c, X, Y, w, 1, shade(col, .2)); prect(c, X + w - 2, Y + 1, 2, al, shade(col, -.16)); if (a > .7) prect(c, X + 3, Y - 2, 3, 2, N('#3d6fa8')); for (let i = 2; i < w - 3; i += 3) for (let j = 3; j < al - 2; j += 4) prect(c, X + i, Y + j, 1, 2, n > .4 ? (r(k * 97 + i * 11 + j) < .45 ? '#ffd977' : '#26304f') : '#5b3a35'); }
    /* el viaducto y el tren, de vez en cuando */
    const vy = G - Math.round(G * .3), p4 = x * .32; prect(c, 0, vy, W, 3, N('#b9bec7')); prect(c, 0, vy, W, 1, N('#dfe3ea')); for (let i = -Math.round(p4 % 44); i < W; i += 44) prect(c, i, vy + 3, 4, G - vy - 3, N('#9aa1ad')); 
    if (tren != null && tren > -90 && tren < W) { const X = Math.round(tren); for (let q = 0; q < 3; q++) { prect(c, X + q * 28, vy - 7, 27, 7, N('#eef1f5')); prect(c, X + q * 28, vy - 3, 27, 1, N(PAL.vd)); for (let i = 2; i < 25; i += 5) prect(c, X + q * 28 + i, vy - 6, 3, 2, n > .4 ? '#ffe9a6' : '#22344f'); } if (n > .3) prect(c, X + 83, vy - 3, 2, 1, '#fff6c8'); }
    /* árboles, postes y la ciclorruta */
    const p5 = x * .62, a0 = Math.floor(p5 / 34); for (let k = a0 - 1; k < a0 + W / 34 + 2; k++) { const q = r(k * 41 + 7), X = Math.round(k * 34 - p5 + q * 14), al = 9 + Math.round(q * 5), col = N(q < .2 ? '#ffcf3d' : q < .34 ? '#f08fc0' : q < .7 ? '#4d9a3a' : '#2f7d45'); prect(c, X, G - al, 2, al, N('#6b4a33')); pdisc(c, X + 1, G - al - 2, 5, shade(col, -.14)); pdisc(c, X, G - al - 3, 4, col); prect(c, X - 2, G - al - 5, 2, 1, shade(col, .25)); }
    prect(c, 0, G - 2, W, 2, N('#5d9a35')); for (let i = -Math.round(x * .9 % 7); i < W; i += 7) prect(c, i, G - 3, 1, 1, N('#7ab84a'));
    prect(c, 0, G, W, 1, N('#e8e2d0')); prect(c, 0, G + 1, W, H - G - 1, N('#3f8f7f')); prect(c, 0, H - 1, W, 1, N('#2c6a5e')); c.fillStyle = N('#f4f1e4'); for (let i = -Math.round(x % 22); i < W; i += 22) c.fillRect(i, G + 5, 10, 1); return { G, n, N };
  },
  /* un ciclista de lado, mirando a la derecha: rodilla de verdad y la canasta blanca adelante */
  ciclista(c, X, Y, f, p, o = {}) {
    X = Math.round(X); Y = Math.round(Y); const L = o.veh || PAL.vd, rueda = x0 => { pring(c, x0, Y - 5, 5, '#171d29'); prect(c, x0, Y - 5, 1, 1, '#c9d1da'); const a = f * 1.6; prect(c, x0 + Math.round(Math.cos(a) * 3), Y - 5 + Math.round(Math.sin(a) * 3), 1, 1, '#8d97a6'); };
    const ca = Math.cos(f), sa = Math.sin(f), by = Y - 5, pierna = (s, col) => { const px = X + s * ca * 2.4, py = by + s * sa * 2.4, hx = X - 3, hy = Y - 14, dx = px - hx, dy = py - hy, d = Math.min(11.6, Math.hypot(dx, dy)), h = Math.sqrt(Math.max(0, 34 - d * d / 4)), kx = (hx + px) / 2 + h * dy / d, ky = (hy + py) / 2 - h * dx / d * .7; pline(c, hx, hy, kx, ky, col); pline(c, hx, hy + 1, kx, ky + 1, col); pline(c, kx, ky, px, py, col); prect(c, px - 1, py, 3, 1, p.shoes || '#141820'); };
    pierna(-1, shade(p.pants, -.3)); rueda(X - 8); rueda(X + 8);
    pline(c, X - 8, by, X - 3, Y - 11, L); pline(c, X - 3, Y - 11, X, by, L); pline(c, X - 8, by, X, by, L); pline(c, X, by, X + 6, Y - 11, L); pline(c, X - 3, Y - 11, X + 6, Y - 11, L); pline(c, X + 6, Y - 13, X + 8, by, '#c9d1da');
    prect(c, X - 5, Y - 13, 4, 1, '#1b1f29'); prect(c, X + 5, Y - 14, 3, 1, '#1b1f29'); prect(c, X + 8, Y - 13, 4, 4, '#eef2f6'); prect(c, X + 9, Y - 12, 1, 2, '#9aa7b8'); prect(c, X + 11, Y - 12, 1, 2, '#9aa7b8'); if (o.luz) prect(c, X + 12, Y - 9, 1, 1, '#fff3a0');
    pierna(1, p.pants);
    for (let i = 0; i < 7; i++) prect(c, X - 4 + Math.round(i * .42), Y - 14 - i, 4, 1, i === 3 && p.vest ? PAL.vd1 : p.shirt); if (p.bag) { prect(c, X - 6, Y - 20, 3, 5, p.bag); }
    pline(c, X + 1, Y - 19, X + 3, Y - 16, p.skin); pline(c, X + 3, Y - 16, X + 6, Y - 15, p.skin);
    prect(c, X - 1, Y - 25, 5, 4, p.skin); prect(c, X + 3, Y - 24, 1, 1, '#141414'); prect(c, X - 2, Y - 24, 2, p.hairStyle === 1 ? 6 : 2, p.hair || '#2a1c14'); prect(c, X - 2, Y - 27, 6, 2, p.casco || '#fff'); prect(c, X - 1, Y - 28, 4, 1, p.casco || '#fff');
  },
  yo() { const P = Save.data.profile, m = Art.me(); return Object.assign({}, m, { casco: HELMETS[P.helmet] || '#fff', hairStyle: [1, 5, 7].includes(P.hair | 0) ? 1 : 0 }); },
  PARCHE: [{ shirt: '#ff6b5a', pants: '#22304f', skin: '#c98e62', hair: '#241812', casco: '#ffc93c' }, { shirt: '#f6f1e4', pants: '#5a3d6b', skin: '#8a5a3a', hair: '#d9d9d9', hairStyle: 1, casco: '#ff8fc7' }, { shirt: '#56c7ff', pants: '#2b2b2b', skin: '#e2b48c', hair: '#5a3420', casco: '#ffffff', bag: '#7a3b3b' }, { shirt: '#b07cff', pants: '#35523f', skin: '#a8714a', hair: '#141414', hairStyle: 1, casco: '#7ab800' }],
  objeto(c, k, X, Y, s, ok, t) {
    X = Math.round(X); if (k === 'hueco') { prect(c, X - 6, Y + 2, 13, 3, '#1c2a33'); prect(c, X - 5, Y + 1, 10, 1, '#22333c'); prect(c, X - 4, Y + 3, 8, 1, '#0d151b'); prect(c, X - 9, Y - 6, 1, 7, '#e2503f'); prect(c, X - 11, Y - 7, 5, 3, '#ffc93c'); }
    else if (k === 'charco') { prect(c, X - 7, Y + 2, 15, 2, '#7cc4e8'); prect(c, X - 5, Y + 1, 10, 1, '#9ad7f2'); prect(c, X - 3 + (t * 3 & 3), Y + 2, 3, 1, '#e4f7ff'); }
    else if (k === 'perro') { const y = Y + (ok ? -1 : 2), q = t * 8 & 1; prect(c, X - 4, y - 5, 8, 3, '#b8793f'); prect(c, X + (ok ? 3 : -7), y - 8, 4, 4, '#b8793f'); prect(c, X + (ok ? 6 : -8), y - 6, 2, 2, '#7a4a2a'); prect(c, X + (ok ? -5 : 4), y - 7 + q, 1, 3, '#b8793f'); prect(c, X - 4 + q, y - 2, 1, 3, '#7a4a2a'); prect(c, X + 3 - q, y - 2, 1, 3, '#7a4a2a'); }
    else if (k === 'gente') { const g = this._g || (this._g = Array.from({ length: 6 }, (_, i) => Art.randPerson(new RNG(i * 91 + 17)))); Art.person(c, X, Y + (ok ? -2 : 3), g[s % 6], ok ? 0 : t, ok ? 1 : -1); if (ok === 1) prect(c, X - 1, Y - 25, 2, 2, '#c4ec7c'); }
  },
  estacion(c, X, Y, N) { X = Math.round(X); prect(c, X - 22, Y - 2, 60, 2, N('#cdd3da')); prect(c, X - 20, Y - 24, 17, 22, N('#eef2f6')); prect(c, X - 22, Y - 27, 21, 4, N(PAL.vd)); prect(c, X - 22, Y - 27, 21, 1, N(PAL.vd1)); prect(c, X - 17, Y - 20, 11, 9, '#1d2c44'); prect(c, X - 16, Y - 19, 4, 1, '#4f6f9d'); prect(c, X - 20, Y - 9, 17, 1, N('#2f6fd6')); for (let i = 0; i < 4; i++) { const x = X + 3 + i * 9; prect(c, x, Y - 8, 2, 7, N('#5d6675')); pring(c, x + 4, Y - 5, 3, '#171d29'); prect(c, x + 1, Y - 9, 5, 1, N(PAL.vd)); } },
  /* un cuadro completo de la franja */
  cuadro(c, W, H, P, h) {
    const F = this.fondo(c, W, H, P.x, h, P.tren), px = Math.round(W * .4), Y = F.G + 4, ox = P.x - px, R = Rodada.d(), L = Rodada.tramo(R.i);
    if (P.parada > 0) this.estacion(c, px + 26, F.G, F.N); else { const falta = (L - R.d) * 6; if (falta < W) this.estacion(c, px + 26 + falta, F.G, F.N); const pas = R.d * 6; if (pas < px + 70) this.estacion(c, px + 26 - pas, F.G, F.N); }
    for (const o of P.obs) if (o.k !== 'gente' && o.k !== 'perro') this.objeto(c, o.k, o.x - ox, Y - 2, o.s, o.ok, P.t);
    if (F.n > .4) { c.fillStyle = 'rgba(255,240,170,.2)'; c.beginPath(); c.moveTo(px + 12, Y - 9); c.lineTo(px + 60, Y - 14); c.lineTo(px + 60, Y + 5); c.fill(); }
    const np = Rodada.nivel('parche'); for (let i = np; i > 0; i--) this.ciclista(c, px - i * 25 - Math.sin(P.t * .7 + i) * 2, Y, P.f + i * 1.9, this.PARCHE[i - 1]);
    if (P.y > 0) prect(c, px - 9, Y, 19, 1, 'rgba(10,25,40,.35)'); this.ciclista(c, px, Y - P.y, P.y > 0 ? 0 : P.f, this.yo(), { luz: F.n > .4 });
    if (P.timbre > 0) for (let i = 0; i < 3; i++) { const q = (1 - P.timbre * 2) * 8 + i * 3; prect(c, px + 14 + q, Y - 18 - i, 1, 3 + i, '#fff6c8'); }
    if (P.v > 7) for (let i = 0; i < 4; i++) { const q = (P.x * 1.7 + i * 61) % 60; prect(c, px - 14 - q, Y - 4 - i * 6, 7, 1, 'rgba(255,255,255,.45)'); }
    for (const o of P.obs) if (o.k === 'gente' || o.k === 'perro') this.objeto(c, o.k, o.x - ox, Y, o.s, o.ok, P.t);
    /* la seña de lo que viene: aparece cuando el toque ya sirve */
    const o = P.obs.find(q => !q.ok && q.x > P.x + 2 && q.x < P.x + 60); if (o && P.parada <= 0) { const X = Math.round(o.x - ox), y = F.G - 25 + Math.round(Math.sin(P.t * 9)), salta = o.k === 'hueco' || o.k === 'charco'; pdisc(c, X, y, 5, '#0a2342'); if (salta) { prect(c, X, y - 3, 1, 6, '#ffc93c'); prect(c, X - 1, y - 2, 3, 1, '#ffc93c'); prect(c, X - 2, y - 1, 5, 1, '#ffc93c'); } else { prect(c, X - 2, y - 1, 5, 3, '#ffc93c'); prect(c, X - 1, y - 2, 3, 1, '#ffc93c'); prect(c, X - 3, y + 2, 7, 1, '#ffc93c'); } }
    return px;
  }
};
