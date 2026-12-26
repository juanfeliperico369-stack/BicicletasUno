/* =====================================================================
   ARTE PIXEL procedural (sin imágenes externas)
   ===================================================================== */
const PAL = {
  az: '#0a2342', az1: '#0e2d55', az2: '#143a6b', az3: '#2a5a92', vd: '#9bd341', vd1: '#c4ec7c', vd2: '#5e9a1e',
  bl: '#ffffff', crema: '#f4efd8', amb: '#ffc93c', cor: '#ff6b5a', cie: '#56c7ff', lad: '#c0623b', k: '#0a1424', gris: '#9aa7b8', plata: '#d6dde6'
};
const SKINS = ['#f6d2b4', '#e0ac83', '#c68a5e', '#9a6440', '#6b4128'];
const SHIRTS = ['#9bd341', '#56c7ff', '#ff6b5a', '#ffc93c', '#ffffff', '#b07cff', '#ff8fc7', '#0a2342', '#ffd84a', '#f08a4b', '#2ec4b6', '#23272f', '#c0392b'];
const HELMETS = ['#ffffff', '#9bd341', '#ff6b5a', '#0e2d55', '#ffc93c', '#ffd84a', '#56c7ff', '#ff8a3d', '#b07cff', '#ff8fc7', '#2ec4b6', '#23272f'];
const BIKES = ['#9bd341', '#56c7ff', '#ff6b5a', '#b07cff', '#ff8fc7', '#ffffff'];
const BELLS = ['🔔', '📯', '🛎️', '🦆'];
/* tienda: se compra con hojas verdes. clave -> índice -> [precio, nombre] */
const SHOP = {
  shirt: { 10: [20, 'Camiseta turquesa'], 11: [20, 'Camiseta negra'], 12: [25, 'Camiseta roja paisa'] },
  helmet: { 9: [15, 'Casco rosado'], 10: [15, 'Casco turquesa'], 11: [20, 'Casco negro'] },
  bike: { 1: [30, 'Bici azul cielo'], 2: [30, 'Bici coral'], 3: [35, 'Bici morada'], 4: [35, 'Bici rosada'], 5: [40, 'Bici blanca'] },
  bell: { 1: [25, 'Corneta'], 2: [25, 'Campanita'], 3: [30, 'Pato de hule'] }
};
const hojas = () => Math.max(0, (Save.data.stats.leaves | 0) - (Save.data.spent | 0));
const bikeCol = () => (JE.ownBike || !(JE.game && JE.game.mode)) ? (Save.data.flags.gold ? '#ffd84a' : BIKES[Save.data.profile.bike | 0] || PAL.vd) : PAL.vd;   // las bicis de EnCicla son verdes; tu bici propia, del color que quieras
/* ropa que se gana con logros: índice -> [logro, nombre] */
const COSMETIC_REQ = { shirt: { 7: ['aprobado', 'Uniforme EnCicla'], 8: ['dorada', 'Camiseta dorada'], 9: ['postal15', 'Camiseta silletera'] }, helmet: { 5: ['perfecto', 'Casco dorado'], 6: ['maquinista', 'Casco del Metro'], 7: ['ciclorruta', 'Casco cono de ciclovía'], 8: ['oficios', 'Casco todero'] } };
const HAIRS = ['#2a1a10', '#4a2c18', '#7a4a22', '#c9a25a', '#d9d9d9', '#151515'];
const PANTS = ['#2a3b5c', '#3d4a5a', '#5a4632', '#1f2a3a', '#6a7a8a', '#7a3b3b'];

function prect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); }
function pline(c, x0, y0, x1, y1, col) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); c.fillStyle = col;
  const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1, dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1; let e = dx + dy, n = 0;
  while (n++ < 4000) { c.fillRect(x0, y0, 1, 1); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}
function pdisc(c, cx, cy, r, col) { c.fillStyle = col; cx = Math.round(cx); cy = Math.round(cy); for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y) + .5); c.fillRect(cx - w, cy + y, w * 2 + 1, 1); } }
function pring(c, cx, cy, r, col) {
  c.fillStyle = col; cx = Math.round(cx); cy = Math.round(cy); let x = r, y = 0, e = 1 - r;
  while (x >= y) { for (const [a, b] of [[x, y], [y, x], [-y, x], [-x, y], [-x, -y], [-y, -x], [y, -x], [x, -y]]) c.fillRect(cx + a, cy + b, 1, 1); y++; if (e < 0) e += 2 * y + 1; else { x--; e += 2 * (y - x) + 1; } }
}
function hexLerp(a, b, t) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const r = Math.round(lerp(pa >> 16, pb >> 16, t)), g = Math.round(lerp(pa >> 8 & 255, pb >> 8 & 255, t)), bl = Math.round(lerp(pa & 255, pb & 255, t));
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
}
function shade(hex, f) { return f < 0 ? hexLerp(hex, '#000000', -f) : hexLerp(hex, '#ffffff', f); }

const Art = JE.art = {
  cache: new Map(),
  mk(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; fn(x, c); return c; },
  get(key, w, h, fn) { let c = this.cache.get(key); if (!c) { c = this.mk(w, h, fn); this.cache.set(key, c); } return c; },
  map(rows, pal) { const h = rows.length, w = rows[0].length; return this.mk(w, h, x => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const col = pal[rows[j][i]]; if (col) { x.fillStyle = col; x.fillRect(i, j, 1, 1); } } }); },

  /* ---- vista cenital: ciclista mirando al norte (7x12) ---- */
  hand() {
    return this.cache.get('hand') || this.cache.set('hand', this.map([
      '.....kk.........', '....kwwk........', '....kwwk........', '....kwwk........', '....kwwkkk.kk...', '....kwwkwwkwwk..', '.kk.kwwkwwkwwkk.',
      'kwwkkwwwwwwwwwwk', 'kwwwkwwwwwwwwwwk', '.kwwwwwwwwwwwwwk', '..kwwwwwwwwwwwk.', '...kwwwwwwwwwwk.', '....kwwwwwwwwk..', '.....kwwwwwwwk..', '.....kkkkkkkkk..'
    ], { k: '#0a2342', w: '#ffffff' })).get('hand');
  },
  /* el ciclista del jugador según su perfil */
  rider(shirt) { const pr = Save.data.profile; return this.riderTop(shirt || SHIRTS[pr.shirt] || PAL.vd, HELMETS[pr.helmet] || '#fff', SKINS[pr.skin] || SKINS[1], bikeCol()); },
  riderTop(shirt, helmet, skin, frame) {
    frame = frame || PAL.vd; const k = 'rt' + shirt + helmet + skin + frame; let c = this.cache.get(k); if (c) return c;
    c = this.map([
      '..bbb..', '..bbb..', '...t...', 'kkkfkkk', '.s.f.s.', '.sCCCs.', '.CHHHC.', '..HHH..', '..CCC..', '...f...', '...t...', '...t...'
    ], { b: frame === PAL.vd ? '#dfe5ec' : '#fff3a0', t: '#141821', k: '#2b2f38', f: frame, s: skin, C: shirt, H: helmet });
    this.cache.set(k, c); return c;
  },
  bikeTop() { return this.get('bt', 3, 8, x => { prect(x, 1, 0, 1, 2, '#141821'); prect(x, 0, 2, 3, 1, '#2b2f38'); prect(x, 1, 3, 1, 3, PAL.vd); prect(x, 1, 6, 1, 2, '#141821'); }); },
  carTop(col, kind) {
    const k = 'ct' + col + kind; let c = this.cache.get(k); if (c) return c;
    if (kind === 'bus') {
      c = this.mk(8, 26, x => {
        prect(x, 0, 0, 8, 26, col); prect(x, 1, 1, 6, 2, '#1d2c44'); prect(x, 1, 4, 6, 20, shade(col, .25));
        for (let i = 0; i < 6; i++) prect(x, 0, 5 + i * 3, 1, 2, '#1d2c44'), prect(x, 7, 5 + i * 3, 1, 2, '#1d2c44');
        prect(x, 0, 13, 8, 1, '#222'); prect(x, 1, 24, 6, 1, PAL.cor);
      });
    } else {
      c = this.mk(6, 11, x => {
        prect(x, 1, 0, 4, 1, col); prect(x, 0, 1, 6, 9, col); prect(x, 1, 10, 4, 1, col);
        prect(x, 1, 2, 4, 2, '#1d2c44'); prect(x, 1, 4, 4, 3, shade(col, .22)); prect(x, 1, 7, 4, 1, '#1d2c44');
        prect(x, 0, 0, 1, 1, '#fff6c0'); prect(x, 5, 0, 1, 1, '#fff6c0'); prect(x, 0, 10, 1, 1, PAL.cor); prect(x, 5, 10, 1, 1, PAL.cor);
        if (kind === 'taxi') { prect(x, 2, 5, 2, 1, '#222'); }
      });
    }
    this.cache.set(k, c); return c;
  },
  truckTop(load, cap) {
    const lv = Math.round(clamp(load / Math.max(1, cap), 0, 1) * 6); const k = 'tt' + lv; let c = this.cache.get(k); if (c) return c;
    c = this.mk(11, 24, x => {
      prect(x, 1, 0, 9, 1, '#e8eef4'); prect(x, 0, 1, 11, 6, '#f4f7fa'); prect(x, 1, 2, 9, 2, '#1d2c44'); prect(x, 0, 5, 11, 1, PAL.vd);
      prect(x, 0, 7, 11, 1, '#2b2f38'); prect(x, 0, 8, 11, 16, '#cfd8e2'); prect(x, 1, 9, 9, 14, '#8d99a8');
      for (let i = 0; i < lv; i++) { prect(x, 2, 10 + i * 2, 7, 1, PAL.vd); prect(x, 2, 10 + i * 2, 1, 1, '#141821'); prect(x, 8, 10 + i * 2, 1, 1, '#141821'); }
      prect(x, 0, 8, 1, 16, PAL.vd); prect(x, 10, 8, 1, 16, PAL.vd); prect(x, 0, 23, 11, 1, PAL.cor);
    });
    this.cache.set(k, c); return c;
  },
  trainCar() { return this.get('train', 6, 16, x => { prect(x, 0, 0, 6, 16, '#e6e9ee'); prect(x, 1, 1, 4, 14, '#c3c9d2'); for (let i = 0; i < 4; i++) prect(x, 0, 2 + i * 4, 6, 1, '#1d2c44'); prect(x, 0, 0, 6, 1, PAL.vd); prect(x, 0, 15, 6, 1, PAL.vd); }); },

  /* ---- vista lateral ---- */
  person(c, x, y, p, ph = 0, face = -1) {
    c.save(); c.translate(Math.round(x), Math.round(y)); if (face > 0) c.scale(-1, 1);
    const kid = p.kid, H = kid ? .72 : 1, legH = Math.round(6 * H), torso = Math.round(7 * H), headY = -legH - torso - 5;
    const step = Math.floor(ph * 4) % 2;
    // piernas
    prect(c, -2 + (step ? -1 : 0), -legH, 2, legH, p.pants); prect(c, 0 + (step ? 1 : 0), -legH, 2, legH, shade(p.pants, -.18));
    prect(c, -2 + (step ? -1 : 0), -1, 2, 1, '#111'); prect(c, 0 + (step ? 1 : 0), -1, 2, 1, '#111');
    // mochila
    if (p.bag) prect(c, 2, -legH - torso + 1, 2, torso - 2, p.bag);
    // torso + brazo
    prect(c, -3, -legH - torso, 5, torso, p.shirt); prect(c, -4, -legH - torso + 2, 1, torso - 3, p.shirt); prect(c, -4, -legH - 2, 1, 1, p.skin);
    if (p.vest) { prect(c, -3, -legH - torso + 1, 5, 1, PAL.vd); prect(c, -3, -legH - 3, 5, 1, PAL.vd); }
    // cabeza
    prect(c, -3, headY, 5, 5, p.skin); prect(c, -3, headY + 2, 1, 1, '#141414');
    if (p.hairStyle === 0) prect(c, -2, headY - 1, 5, 2, p.hair), prect(c, 1, headY, 1, 3, p.hair);
    else if (p.hairStyle === 1) prect(c, -2, headY - 1, 5, 2, p.hair), prect(c, 1, headY, 2, 6, p.hair);
    else if (p.hairStyle === 2) prect(c, -3, headY - 1, 6, 2, p.cap || PAL.az2), prect(c, -5, headY, 3, 1, p.cap || PAL.az2);
    else prect(c, 0, headY - 1, 3, 1, p.hair);
    if (p.glasses) prect(c, -3, headY + 2, 2, 1, '#333');
    if (p.cane) pline(c, -6, 0, -5, -legH - 2, '#7a5230');
    c.restore();
  },
  bikeSide(c, x, y, o = {}) {
    const r = o.r || 4, s = r / 4; x = Math.round(x); y = Math.round(y);
    c.save(); c.translate(x, y); if (o.face > 0) c.scale(-1, 1);
    const fx = Math.round(-7 * s), rx = Math.round(7 * s), hy = -r, fr = o.col || PAL.vd, d = o.dmg || {};
    const wheel = (wx, flat) => { pring(c, wx, hy, r, '#151a22'); if (r > 3) pring(c, wx, hy, r - 1, '#3b4250'); prect(c, wx, hy, 1, 1, '#aab'); if (flat) prect(c, wx - r + 1, -1, r * 2 - 1, 1, '#151a22'); };
    wheel(fx, d.llanta === 'f' || d.desinflada === 'f'); wheel(rx, d.llanta === 'r' || d.desinflada === 'r');
    const seatX = Math.round(2 * s), seatY = Math.round(-9 * s - (r > 6 ? 2 : 0)), headX = Math.round(-5 * s), bb = 0;
    pline(c, rx, hy, seatX, seatY + 1, fr); pline(c, seatX, seatY + 1, bb, hy, fr); pline(c, bb, hy, rx, hy, fr);
    pline(c, seatX, seatY + 1, headX, seatY + 1, fr); pline(c, headX, seatY + 1, bb, hy, fr); pline(c, headX, seatY + 1, fx, hy, '#c9d1da');
    // sillín, manubrio, canasta, guardabarros
    if (d.sillin) pline(c, seatX - 2 * s, seatY - 2 * s, seatX + 2 * s, seatY, '#222'); else prect(c, seatX - Math.round(2 * s), seatY, Math.round(5 * s), Math.max(1, Math.round(s)), '#222');
    prect(c, headX - 1, seatY - Math.round(2 * s), Math.max(2, Math.round(3 * s)), Math.max(1, Math.round(s)), '#2b2f38');
    prect(c, fx - Math.round(3 * s), seatY - Math.round(1 * s), Math.round(5 * s), Math.round(3 * s), '#dfe5ec');
    if (s >= 1.5) for (let i = 0; i < 3; i++) prect(c, fx - Math.round(3 * s) + 1 + i * Math.round(1.6 * s), seatY - Math.round(s) + 1, 1, Math.round(3 * s) - 1, '#9aa7b8');
    prect(c, fx - Math.round(4 * s), seatY + Math.round(1 * s), 1, 1, d.luz ? '#552' : '#fff3a0');
    // cadena
    if (d.cadena) { for (let i = 0; i < 6 * s; i += 2) prect(c, bb + i, hy + 2 + (i % 4 ? 1 : 0), 1, 1, PAL.amb); }
    else pline(c, bb, hy + 1, rx, hy + 1, '#59606c');
    if (d.freno) prect(c, headX - 2, seatY - 2 * s, 1, 3, PAL.cor);
    c.restore();
  },
  bikeFront(c, x, y, st = 'ok', lean = 0) {
    x = Math.round(x + lean); y = Math.round(y);
    prect(c, x, y - 9, 1, 9, '#151a22'); prect(c, x - 1, y - 5, 1, 1, '#151a22'); prect(c, x + 1, y - 5, 1, 1, '#151a22');
    pline(c, x - 1, y - 11, x, y - 6, PAL.vd); pline(c, x + 1, y - 11, x, y - 6, PAL.vd);
    prect(c, x - 3 + Math.round(lean / 2), y - 12, 7, 1, '#2b2f38'); prect(c, x - 2 + Math.round(lean / 2), y - 15, 5, 3, '#dfe5ec'); prect(c, x - 1 + Math.round(lean / 2), y - 14, 1, 1, '#9aa7b8'); prect(c, x + 1 + Math.round(lean / 2), y - 14, 1, 1, '#9aa7b8');
    prect(c, x, y - 11, 1, 1, st === 'bad' ? '#552' : '#fff3a0');
  },
  truckSide(c, x, y, load = 0, face = 1) {
    c.save(); c.translate(Math.round(x), Math.round(y)); if (face < 0) c.scale(-1, 1);
    prect(c, -24, -16, 34, 13, '#e9eef3'); prect(c, -24, -9, 34, 2, PAL.vd); prect(c, -24, -16, 34, 1, '#cfd8e2');
    for (let i = 0; i < Math.min(8, load); i++) prect(c, -22 + i * 4, -14, 1, 4, '#2b2f38'), prect(c, -23 + i * 4, -12, 3, 1, PAL.vd);
    prect(c, 10, -14, 11, 11, '#f4f7fa'); prect(c, 15, -12, 5, 4, '#1d2c44'); prect(c, 10, -8, 11, 2, PAL.vd); prect(c, 20, -5, 2, 1, '#fff3a0');
    prect(c, -24, -4, 46, 1, '#59606c');
    for (const wx of [-16, 14]) { pdisc(c, wx, -2, 3, '#151a22'); prect(c, wx, -2, 1, 1, '#aab'); }
    c.restore();
  },
  booth(c, x, y, w, h) {
    prect(c, x, y - h, w, h, '#e9eef3'); prect(c, x - 2, y - h - 4, w + 4, 5, PAL.vd); prect(c, x - 2, y - h - 4, w + 4, 1, PAL.vd1);
    prect(c, x + 3, y - h + 4, w - 6, Math.round(h * .42), '#1d2c44'); prect(c, x, y - Math.round(h * .45), w, 2, PAL.az2);
    prect(c, x + 2, y - h - 3, w - 4, 3, PAL.az);
  },
  mood(c, x, y, f) {
    const col = f > .55 ? PAL.vd : f > .25 ? PAL.amb : PAL.cor;
    pdisc(c, x, y, 3, col); prect(c, x - 1, y - 1, 1, 1, '#1a1a1a'); prect(c, x + 1, y - 1, 1, 1, '#1a1a1a');
    if (f > .55) { prect(c, x - 1, y + 1, 3, 1, '#1a1a1a'); prect(c, x - 2, y, 1, 1, '#1a1a1a'); prect(c, x + 2, y, 1, 1, '#1a1a1a'); }
    else if (f > .25) prect(c, x - 1, y + 1, 3, 1, '#1a1a1a');
    else { prect(c, x - 1, y + 2, 3, 1, '#1a1a1a'); prect(c, x - 2, y + 1, 1, 1, '#1a1a1a'); prect(c, x + 2, y + 1, 1, 1, '#1a1a1a'); }
  },
  randPerson(rng) {
    const kid = rng.chance(.15), old = !kid && rng.chance(.18);
    return {
      kid, skin: rng.pick(SKINS), hair: old ? '#d9d9d9' : rng.pick(HAIRS), hairStyle: rng.i(0, 3), cap: rng.pick([PAL.cor, PAL.az2, PAL.amb, '#fff']),
      shirt: rng.pick(['#ff6b5a', '#56c7ff', '#ffc93c', '#ffffff', '#b07cff', '#ff8fc7', '#7fd1b9', '#f08a4b', '#6a7cff']), pants: rng.pick(PANTS),
      bag: !old && rng.chance(.35) ? rng.pick(['#2a5a92', '#7a3b3b', '#3d6b3a', '#222']) : null, cane: old && rng.chance(.5), glasses: old || rng.chance(.12)
    };
  },

  /* ---- cielo según la hora ---- */
  sky(min) {
    const K = [[0, '#061733', '#13325e'], [330, '#061733', '#13325e'], [400, '#3a5b96', '#f6b27a'], [470, '#4fb0e8', '#cdeeff'], [1020, '#4fb0e8', '#cdeeff'], [1100, '#3b4c8a', '#ff9a5a'], [1170, '#0b2047', '#2b3f74'], [1440, '#061733', '#13325e']];
    min = ((min % 1440) + 1440) % 1440;
    for (let i = 0; i < K.length - 1; i++) if (min >= K[i][0] && min <= K[i + 1][0]) { const t = (min - K[i][0]) / (K[i + 1][0] - K[i][0]); return [hexLerp(K[i][1], K[i + 1][1], t), hexLerp(K[i][2], K[i + 1][2], t)]; }
    return ['#061733', '#13325e'];
  },
  night(min) { min = ((min % 1440) + 1440) % 1440; if (min < 330 || min > 1170) return 1; if (min < 420) return 1 - (min - 330) / 90; if (min > 1080) return (min - 1080) / 90; return 0; },
  /* panorámica del valle: cielo, montañas, comunas, metro */
  panorama(vw, vh, min, horizon) {
    const bucket = Math.floor(min / 20); const key = 'pano' + vw + 'x' + vh + ':' + bucket + ':' + horizon;
    let c = this.cache.get(key); if (c) return c;
    for (const k of this.cache.keys()) if (k.startsWith('pano')) this.cache.delete(k);
    c = this.mk(vw, vh, x => {
      const [t, b] = this.sky(min), n = this.night(min);
      for (let y = 0; y < horizon; y++) prect(x, 0, y, vw, 1, hexLerp(t, b, y / horizon));
      if (n > .5) for (let i = 0; i < 40; i++) prect(x, Math.floor(h2(i, 1) * vw), Math.floor(h2(i, 2) * horizon * .6), 1, 1, '#ffffff' + (h2(i, 3) > .5 ? 'cc' : '66'));
      else { const sx = vw * (.15 + .7 * clamp((min - 360) / 720, 0, 1)); pdisc(x, sx, horizon * .28, 5, '#fff3c4'); }
      // montañas lejanas y cercanas
      const far = hexLerp('#3c6e8f', '#13284a', n), near = hexLerp('#3f7d4a', '#10233d', n);
      for (let i = 0; i < vw; i++) {
        const hf = horizon * (.42 + .16 * Math.sin(i / 23) + .07 * Math.sin(i / 7.3 + 1)); prect(x, i, hf, 1, horizon - hf, far);
        const hn = horizon * (.62 + .1 * Math.sin(i / 23 + 2) + .035 * Math.sin(i / 9.1)); prect(x, i, hn, 1, horizon - hn + 1, near);
        // casitas de ladrillo de las comunas
        for (let j = Math.ceil(hn) + 3; j < horizon - 2; j += 2) if (i % 2 === 0 && h2(i, j, 7) < .55 * (j - hn) / (horizon - hn)) {
          prect(x, i, j, 2, 1, n > .45 ? (h2(i, j, 9) < .3 ? '#ffd76a' : '#1b2a44') : (h2(i, j, 8) < .7 ? '#b9653f' : '#d8d2c4'));
        }
      }
      // skyline con la aguja del Coltejer
      const sk = hexLerp('#6f8fae', '#1b2c4a', n);
      for (let i = 0; i < vw; i += 5) { const hh = 4 + Math.floor(h2(i, 4) * 10); prect(x, i, horizon - hh, 4, hh, sk); if (n > .45) prect(x, i + 1, horizon - hh + 2, 1, 1, '#ffe08a'); }
      const cx = Math.floor(vw * .62); prect(x, cx, horizon - 22, 4, 22, sk); pline(x, cx, horizon - 22, cx + 2, horizon - 30, sk); pline(x, cx + 3, horizon - 22, cx + 2, horizon - 30, sk);
      // viaducto del metro
      prect(x, 0, horizon - 8, vw, 3, hexLerp('#c9ccd1', '#4a5468', n)); prect(x, 0, horizon - 5, vw, 1, '#0004');
      for (let i = 6; i < vw; i += 22) prect(x, i, horizon - 5, 3, 5, hexLerp('#aab0b8', '#36405a', n));
    });
    this.cache.set(key, c); return c;
  },

  /* ---- íconos 16x16 ---- */
  icon(name) {
    return this.get('ic_' + name, 16, 16, x => {
      const L = (a, b, c2, d, col) => pline(x, a, b, c2, d, col), R = (a, b, w, h, col) => prect(x, a, b, w, h, col);
      switch (name) {
        case 'usuario': pring(x, 4, 11, 3, '#fff'); pring(x, 12, 11, 3, '#fff'); L(4, 11, 8, 7, PAL.vd); L(8, 7, 12, 11, PAL.vd); L(6, 7, 11, 7, PAL.vd); L(8, 7, 4, 11, PAL.vd); R(5, 6, 3, 1, '#fff'); R(11, 5, 3, 2, '#dfe5ec'); R(7, 1, 3, 3, PAL.amb); R(7, 4, 2, 2, PAL.vd); break;
        case 'anfitrion': R(1, 4, 14, 9, '#fff'); R(1, 4, 14, 2, PAL.vd); R(3, 8, 3, 2, PAL.amb); R(8, 8, 5, 1, PAL.az3); R(8, 10, 4, 1, PAL.az3); break;
        case 'mecanico': L(3, 13, 11, 5, '#d6dde6'); L(4, 13, 12, 5, '#d6dde6'); R(10, 2, 2, 2, '#d6dde6'); R(13, 4, 2, 2, '#d6dde6'); R(12, 3, 1, 1, '#d6dde6'); R(2, 12, 3, 3, PAL.vd); break;
        case 'bodega': R(2, 5, 12, 9, '#b07a46'); R(2, 5, 12, 2, '#d39a5c'); R(7, 5, 2, 9, '#e8d9b0'); L(5, 2, 8, 0, PAL.vd); L(8, 0, 11, 2, PAL.vd); R(8, 0, 1, 4, PAL.vd); break;
        case 'apoyo': R(5, 4, 7, 11, '#2b2f38'); R(6, 6, 5, 3, PAL.vd); R(10, 0, 1, 4, '#2b2f38'); R(6, 10, 1, 1, '#fff'); R(8, 10, 1, 1, '#fff'); R(6, 12, 1, 1, '#fff'); R(8, 12, 1, 1, '#fff'); R(1, 6, 2, 1, PAL.cie); R(0, 8, 2, 1, PAL.cie); break;
        case 'tecnico': L(9, 1, 5, 8, PAL.amb); L(5, 8, 10, 8, PAL.amb); L(10, 8, 6, 15, PAL.amb); L(10, 1, 6, 8, PAL.amb); R(1, 12, 5, 2, '#d6dde6'); R(0, 12, 1, 2, PAL.cor); break;
        case 'balance': this.truckSide(x, 13, 14, 3, 1); break;
        case 'monitoreo': R(1, 2, 14, 10, '#d6dde6'); R(2, 3, 12, 8, PAL.az2); R(4, 5, 2, 2, PAL.vd); R(9, 4, 2, 2, PAL.cor); R(7, 8, 2, 2, PAL.amb); R(6, 12, 4, 2, '#9aa7b8'); R(4, 14, 8, 1, '#9aa7b8'); break;
        case 'supervisor': pdisc(x, 8, 8, 6, PAL.amb); pdisc(x, 8, 8, 4, PAL.az2); R(7, 4, 2, 8, PAL.amb); R(4, 7, 8, 2, PAL.amb); R(7, 7, 2, 2, '#fff'); break;
        case 'parche': R(3, 3, 10, 10, PAL.cor); R(4, 4, 8, 8, '#ff9488'); R(5, 7, 6, 2, '#fff'); R(7, 5, 2, 6, '#fff'); break;
        case 'bomba': R(6, 4, 4, 11, PAL.cie); R(7, 5, 2, 9, '#a6e3ff'); R(3, 2, 10, 2, '#2b2f38'); R(7, 1, 2, 2, '#2b2f38'); R(10, 12, 4, 1, '#2b2f38'); break;
        case 'cadena': for (let i = 0; i < 4; i++) { pring(x, 3 + i * 3, 8 + (i % 2 ? -1 : 1), 2, PAL.amb); } break;
        case 'llave': L(3, 13, 10, 6, '#fff'); L(4, 13, 11, 6, '#fff'); R(10, 3, 4, 4, '#fff'); R(11, 4, 2, 2, PAL.az1); break;
        case 'allen': R(4, 2, 3, 10, PAL.vd); R(4, 10, 9, 3, PAL.vd); R(5, 3, 1, 8, PAL.vd1); break;
        case 'luz': pdisc(x, 8, 6, 4, PAL.amb); R(6, 10, 4, 3, '#9aa7b8'); R(7, 13, 2, 1, '#9aa7b8'); R(7, 4, 1, 2, '#fff'); break;
        case 'llanta': pring(x, 8, 8, 6, '#151a22'); pring(x, 8, 8, 5, '#3b4250'); pring(x, 8, 8, 4, '#151a22'); R(8, 8, 1, 1, '#d6dde6'); L(8, 3, 8, 13, '#9aa7b8'); L(3, 8, 13, 8, '#9aa7b8'); break;
        case 'sillin': R(2, 5, 12, 3, '#2b2f38'); R(3, 4, 7, 1, '#2b2f38'); R(7, 8, 2, 6, '#9aa7b8'); break;
        case 'freno': R(3, 3, 3, 10, PAL.cor); R(10, 3, 3, 10, PAL.cor); R(5, 7, 6, 2, '#d6dde6'); break;
        case 'caja': R(1, 4, 14, 10, '#c48a52'); R(1, 4, 14, 2, '#e0aa6c'); pring(x, 5, 10, 2, '#5a3a1a'); pring(x, 11, 10, 2, '#5a3a1a'); L(5, 10, 8, 8, PAL.vd); L(8, 8, 11, 10, PAL.vd); break;
        case 'malo': R(2, 2, 12, 12, '#3a1f22'); L(4, 4, 11, 11, PAL.cor); L(4, 11, 11, 4, PAL.cor); L(5, 4, 12, 11, PAL.cor); L(5, 11, 12, 4, PAL.cor); break;
        case 'hoja': L(3, 13, 12, 3, PAL.vd2); pdisc(x, 8, 8, 4, PAL.vd); L(4, 12, 11, 4, PAL.vd2); R(9, 5, 2, 1, PAL.vd1); break;
        case 'estrella': R(7, 1, 2, 14, PAL.amb); R(1, 6, 14, 3, PAL.amb); R(4, 4, 8, 8, PAL.amb); R(3, 11, 3, 3, PAL.amb); R(10, 11, 3, 3, PAL.amb); break;
        case 'timbre': pdisc(x, 8, 8, 5, '#d6dde6'); pdisc(x, 8, 8, 3, '#aab4c0'); R(7, 2, 2, 2, '#9aa7b8'); R(12, 8, 3, 2, '#2b2f38'); break;
        case 'pin': pdisc(x, 8, 6, 5, PAL.vd); pdisc(x, 8, 6, 2, PAL.az); L(5, 9, 8, 15, PAL.vd); L(11, 9, 8, 15, PAL.vd); R(7, 10, 3, 3, PAL.vd); break;
        case 'estacion': R(1, 3, 14, 3, PAL.vd); for (let i = 0; i < 4; i++) { R(3 + i * 3, 7, 1, 7, '#fff'); } R(1, 14, 14, 1, '#9aa7b8'); break;
      }
    });
  },
  iconURL(name, scale = 3) { const k = 'url' + name + scale; let u = this.cache.get(k); if (u) return u; const ic = this.icon(name); const c = this.mk(16 * scale, 16 * scale, x => { x.imageSmoothingEnabled = false; x.drawImage(ic, 0, 0, 16 * scale, 16 * scale); }); u = c.toDataURL(); this.cache.set(k, u); return u; },

  /* ---- escena de portada (animada) ---- */
  /* la portada, en unidades de 400 × 250: tinta y colores planos, como un aviso pintado. El atardecer va en anillos detrás de las
     lomas, el Centro con el Coltejer, el Metro por el viaducto, el cable subiendo, los guayacanes y, abajo, la cenefa de las chivas.
     El fondo no cambia: se dibuja una vez y se guarda; encima solo se mueven el tren, las cabinas, la vía y quien pedalea */
  coverFondo(w, h) {
    return this._cvF && this._cvF.width === w && this._cvF.height === h ? this._cvF : this._cvF = this.mk(w, h, c => {
      const T = '#081327', f = (p, col, g = 2) => { c.beginPath(); p(); c.fillStyle = col; c.fill(); if (g) { c.lineWidth = g; c.strokeStyle = T; c.stroke(); } }, R = (x, y, a, b, col, g) => f(() => c.rect(x, y, a, b), col, g), O = (x, y, r, col, g) => f(() => c.arc(x, y, r, 0, TAU), col, g);
      c.scale(w / 400, h / 250); c.lineJoin = c.lineCap = 'round';
      c.fillStyle = '#0a2342'; c.fillRect(0, 0, 400, 250);
      for (const [r, col] of [[172, '#15386a'], [142, '#34487f'], [114, '#7a4f86'], [88, '#c95f6e'], [64, '#f08a4b'], [42, '#ffc93c']]) O(262, 122, r, col, 0);
      O(262, 122, 23, '#fff3c4', 0);
      for (const [x, y, r] of [[34, 22, 1.5], [78, 44, 1], [120, 16, 1.2], [58, 74, 1], [24, 58, 1.1], [372, 18, 1.2], [160, 34, .9], [98, 88, .9]]) O(x, y, r, '#fff3c4', 0);
      /* las lomas: la de atrás, y la de adelante con sus barrios prendidos */
      const loma = (P, col) => f(() => { c.moveTo(-5, 260); c.lineTo(-5, P[0][1]); for (let i = 0; i < P.length - 1; i++) { const [a, b] = P[i], [d, e] = P[i + 1]; c.quadraticCurveTo(a, b, (a + d) / 2, (b + e) / 2); } c.lineTo(405, P[P.length - 1][1]); c.lineTo(405, 260); }, col, 2.4);
      loma([[0, 104], [40, 92], [84, 66], [118, 84], [158, 112], [206, 118], [250, 128], [300, 112], [338, 78], [368, 92], [400, 84]], '#2c4a78');
      loma([[0, 112], [36, 118], [80, 104], [126, 132], [176, 146], [230, 150], [292, 140], [334, 116], [372, 122], [400, 106]], '#1f5a4a');
      for (let i = 0; i < 95; i++) { const iz = i % 2, u = h2(i, 1, 4), x = iz ? u * 128 : 296 + u * 104, y0 = iz ? 114 + Math.max(0, x - 80) * .5 + Math.abs(x - 80) * .06 : 150 - (x - 296) * .33, y = y0 + 6 + h2(i, 2, 4) * 40; if (y > 164) continue; R(x, y, 5, 4, ['#c86b4a', '#d9a066', '#b8543a', '#8c4a3a'][i % 4], .8); if (h2(i, 3, 4) > .4) R(x + 1.4, y + 1.2, 1.6, 1.6, '#ffe08a', 0); }
      /* el cable: la torre y los hilos hacia la loma */
      c.strokeStyle = T; c.lineWidth = 1.3; c.beginPath(); c.moveTo(136, 160); c.lineTo(72, 112); c.lineTo(-4, 92); c.stroke(); R(70, 112, 4, 22, '#c9d1db', 1.2);
      /* el Centro, con el Coltejer y su aguja */
      const ed = (x, y, a, col, luz) => { R(x, y, a, 176 - y, col, 1.8); for (let j = y + 5; j < 170; j += 7) for (let i = x + 4; i < x + a - 4; i += 6) if (h2(i, j, 3) > .42) R(i, j, 3, 3.6, luz, 0); };
      ed(150, 132, 20, '#c86b4a', '#ffe08a'); ed(168, 116, 17, '#e8d9bd', '#8a5a3b'); ed(220, 124, 22, '#6d8fa8', '#fff3c4'); ed(240, 108, 16, '#d9a066', '#7a3b22'); ed(255, 134, 26, '#b8543a', '#ffe08a'); ed(280, 122, 15, '#e8d9bd', '#8a5a3b'); ed(294, 146, 24, '#4f6f95', '#ffe08a'); ed(132, 148, 20, '#8a9bb5', '#fff3c4');
      f(() => { c.moveTo(186, 178); c.lineTo(186, 92); c.lineTo(194, 80); c.lineTo(202, 56); c.lineTo(210, 80); c.lineTo(218, 92); c.lineTo(218, 178); }, '#efe6cf', 2.2); f(() => { c.moveTo(199, 92); c.lineTo(202, 72); c.lineTo(205, 92); }, '#f08a4b', 1.4);
      for (let y = 98; y < 170; y += 6) R(190, y, 24, 2.6, y % 4 ? '#3a4a66' : '#56657f', 0);
      /* el viaducto, con sus columnas */
      for (let x = 14; x < 400; x += 52) f(() => { c.moveTo(x, 190); c.lineTo(x + 2, 172); c.lineTo(x - 5, 166); c.lineTo(x + 15, 166); c.lineTo(x + 8, 172); c.lineTo(x + 10, 190); }, '#aeb6bf', 1.6);
      R(-4, 160, 410, 7, '#dfe5ec', 1.8); R(-4, 163.4, 410, 1.6, '#9bd341', 0);
      /* los guayacanes y las matas de la orilla */
      f(() => { c.moveTo(-5, 192); for (let x = 0; x <= 405; x += 15) c.quadraticCurveTo(x - 7.5, 176 + h2(x, 1, 7) * 6, x, 186); c.lineTo(405, 200); c.lineTo(-5, 200); }, '#2f7a45', 1.8);
      for (const [x, k] of [[44, 1], [352, 1.16]]) { f(() => { c.moveTo(x - 3 * k, 194); c.quadraticCurveTo(x - k, 176, x - 9 * k, 158); c.lineTo(x - 5 * k, 156); c.lineTo(x + k, 170); c.lineTo(x + 9 * k, 154); c.lineTo(x + 12 * k, 157); c.quadraticCurveTo(x + 3 * k, 178, x + 5 * k, 194); }, '#6e4a2a', 1.8); const B = [[-14, 148, 13], [12, 146, 14], [-2, 134, 15], [22, 156, 9], [-24, 157, 9]]; for (const [a, b, r] of B) O(x + a * k, 194 - (194 - b) * k, r * k, '#ffc93c', 2); for (const [a, b, r] of B) O(x + a * k, 194 - (194 - b) * k, (r - 1.4) * k, '#ffc93c', 0); for (let i = 0; i < 16; i++) O(x + (h2(i, 1, 9) - .5) * 46 * k, 194 - (62 - h2(i, 2, 9) * 30) * k, 2 * k, i % 3 ? '#f0a52c' : '#fff3c4', 0); }
      /* la ciclorruta y la calle */
      R(-4, 191, 410, 6, '#c9c2ae', 1.8); R(-4, 197, 410, 19, '#5e9a1e', 1.8); R(-4, 216, 410, 16, '#34415c', 1.8);
      /* la cenefa: rombos, soles y arcos, como en la carrocería de una chiva */
      R(-4, 226, 410, 26, '#c0392b', 2.4); for (let x = 0; x <= 400; x += 40) { for (const s of [-1, 1]) f(() => { c.moveTo(x + 20 + s * 20, 229); c.quadraticCurveTo(x + 20 + s * 4, 239, x + 20 + s * 20, 249); }, '#1c5c9c', 1.2); const q = (r, col, g) => f(() => { c.moveTo(x, 239 - r); c.lineTo(x + r * 1.35, 239); c.lineTo(x, 239 + r); c.lineTo(x - r * 1.35, 239); c.closePath(); }, col, g); q(10, '#ffc93c', 1.4); q(6.4, '#1e8449', 0); q(3, '#fff3c4', 0); for (let i = 0; i < 6; i++) O(x + 20 + Math.cos(i * TAU / 6) * 4.6, 239 + Math.sin(i * TAU / 6) * 4.6, 2.5, '#fff3c4', 0); O(x + 20, 239, 2.8, '#ffc93c', 0); }
      R(-4, 225, 410, 2.2, '#ffc93c', 0);
    });
  },
  cover(x, w, h, t) {
    x.drawImage(this.coverFondo(w, h), 0, 0); const c = x, T = '#081327', k = w / 400; c.save(); c.scale(k, h / 250); c.lineJoin = c.lineCap = 'round';
    const R = (a, b, d, e, col, g) => { c.beginPath(); c.rect(a, b, d, e); c.fillStyle = col; c.fill(); if (g) { c.lineWidth = g; c.strokeStyle = T; c.stroke(); } }, O = (a, b, r, col, g) => { c.beginPath(); c.arc(a, b, r, 0, TAU); if (col) { c.fillStyle = col; c.fill(); } if (g) { c.lineWidth = g; c.strokeStyle = T; c.stroke(); } };
    const L = (P, col, g) => { for (const [co, an] of [[T, g + 3.6], [col, g]]) { c.strokeStyle = co; c.lineWidth = an; c.beginPath(); P.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.stroke(); } };
    /* las cabinas del cable y el tren del metro */
    for (let i = 0; i < 3; i++) { const u = (.12 + i / 3 + t * .012) % 1, d = u < .5, a = d ? 136 - 128 * u : 72 - 152 * (u - .5), b = d ? 160 - 96 * u : 112 - 40 * (u - .5); if (a > -8) { R(a - .6, b, 1.2, 5, T); R(a - 5, b + 4.5, 10, 8, '#9bd341', 1.4); R(a - 3, b + 6.4, 6, 3, '#dff4ff'); } }
    const tx = ((t * 36) % 560) - 150; if (tx > -148) for (let i = 0; i < 3; i++) { const a = tx + i * 48; R(a, 146, 46, 14, '#f4f8fb', 1.8); R(a + 1, 155, 44, 2.6, '#5e9a1e'); for (let j = 0; j < 4; j++) R(a + 4 + j * 10.4, 148.6, 7, 4.6, '#26344f'); }
    /* la vía corre: rayas y bolardos completan su vuelta en medio segundo (la tira de 98z-portada-viva.js) */
    c.fillStyle = '#e8f5d0'; for (let i = -(t * 80 % 20) - 20; i < 400; i += 20) c.fillRect(i, 205.4, 11, 2);
    for (let i = -(t * 160 % 40) - 40; i < 440; i += 40) { R(i, 209, 5, 9, '#ffc93c', 1.4); R(i + .7, 211.6, 3.6, 2, '#26344f'); }
    /* quien pedalea eres tú: tu piel, tu camiseta, tu casco y tu bici, con la canasta de EnCicla */
    const P = Save.data ? Save.data.profile : { skin: 1, shirt: 0, helmet: 0 }, piel = SKINS[P.skin] || SKINS[1], ropa = SHIRTS[P.shirt] || PAL.vd, casco = HELMETS[P.helmet] || '#fff', bici = Save.data ? bikeCol() : PAL.vd;
    c.translate(134, 210 + Math.sin(t * 4 * Math.PI) * .5); c.scale(1.18, 1.18); const g = t * 4 * Math.PI, S = [-9, -37], pie = f => [Math.cos(g + f) * 6 - 2, Math.sin(g + f) * 6 - 14], rod = p => { const dx = p[0] - S[0], dy = p[1] - S[1], D = Math.hypot(dx, dy), q = Math.sqrt(Math.max(4, 190 - D * D / 4)); return [S[0] + dx / 2 + dy / D * q, S[1] + dy / 2 - dx / D * q]; };
    c.fillStyle = '#0813274d'; c.beginPath(); c.ellipse(0, 1.5, 40, 2.6, 0, 0, TAU); c.fill();
    for (const wx of [-23, 23]) { O(wx, -14, 14, '#dfe5ec', 2); O(wx, -14, 10.4, '#1b2c4a'); c.strokeStyle = '#aeb6bf'; c.lineWidth = .9; for (let i = 0; i < 6; i++) { const a = g + i * TAU / 6; c.beginPath(); c.moveTo(wx, -14); c.lineTo(wx + Math.cos(a) * 10.4, -14 + Math.sin(a) * 10.4); c.stroke(); } O(wx, -14, 2, '#dfe5ec'); }
    const p2 = pie(Math.PI); L([S, rod(p2), p2], '#22304f', 5); L([p2, [p2[0] + 5, p2[1]]], '#ffffff', 2.6);
    L([[-23, -14], [-2, -14], [16, -32], [-11, -31], [-2, -14]], bici, 3.2); L([[-23, -14], [-11, -31], [-12, -36]], bici, 2.8); L([[23, -14], [15, -41], [20, -43]], bici, 2.8); L([[-17, -37.6], [-6, -37.6]], '#26304a', 2.6);
    c.beginPath(); c.moveTo(19, -46); c.lineTo(38, -46); c.lineTo(35.5, -33); c.lineTo(21.5, -33); c.closePath(); c.fillStyle = '#f4f8fb'; c.fill(); c.lineWidth = 2; c.strokeStyle = T; c.stroke(); c.lineWidth = .9; c.beginPath(); for (const a of [24, 28.5, 33]) { c.moveTo(a, -45); c.lineTo(a, -34); } c.moveTo(20.6, -39.6); c.lineTo(36.6, -39.6); c.stroke();
    const p1 = pie(0); L([S, rod(p1), p1], '#2f4373', 5); L([p1, [p1[0] + 5, p1[1]]], '#ffffff', 2.6); O(-2, -14, 2.6, '#ffc93c', 1.2);
    L([[-8, -39], [-1, -56]], ropa, 11.5); c.strokeStyle = '#ffffff'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-9, -46.5); c.lineTo(1.4, -42.4); c.stroke(); L([[0, -55], [8, -47], [18, -43.5]], piel, 3.8); L([[0, -55.6], [4.6, -51]], ropa, 5.4);
    O(5, -67, 7.8, piel, 2); c.fillStyle = casco; c.strokeStyle = T; c.lineWidth = 2; c.beginPath(); c.moveTo(-4.6, -67); c.quadraticCurveTo(-5.4, -78.6, 5, -78.4); c.quadraticCurveTo(14, -78, 14.6, -69.6); c.quadraticCurveTo(5, -71.4, -4.6, -67); c.closePath(); c.fill(); c.stroke(); c.lineWidth = 1.2; c.beginPath(); c.moveTo(1, -77); c.lineTo(.6, -72.4); c.moveTo(6, -77.6); c.lineTo(6.4, -72.6); c.stroke();
    O(9.4, -66, 1.1, T); c.lineWidth = 1.3; c.beginPath(); c.arc(8.6, -64.4, 3, .3, 1.5); c.stroke(); c.restore();
  }
};
