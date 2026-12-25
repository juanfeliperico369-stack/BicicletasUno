/* =====================================================================
   EL GRAN VIAJE: CIEN NIVELES EN CINCO TEMPORADAS
   La parte arcade del juego, separada del mundo libre y de la campaña: cien paradas, cada una en una estación de verdad, de sur a
   norte. Cada nivel usa un oficio o un juego que ya existe, con su turno y su clima; al superarlo se abre el siguiente y se gana
   un premio que no se repite. Se empieza con lo básico y, jugando, se llega a tenerlo todo: aquí no hay compras ni anuncios.
   - Cada temporada tiene su color y su clima. Los niveles 10, 20, 30… son especiales.
   - El nivel del jugador (NIV) también llega a 100, por experiencia.
   - Premios: camisetas, cascos, bicis, timbres, pantalones, zapatos, estelas, títulos y marcos del carnet.
   «Todo abierto» (Más) abre también los cien niveles y todos los premios.
   Guarda en Save.data.viaje: n (niveles superados), e (estrellas por nivel), est, tit y mar (lo que se lleva puesto).
   ===================================================================== */
const Viaje = JE.viaje = {
  T: [
    { n: 'Amanecer', ic: '🌅', d: 'La ciudad se despierta y tú apenas te aprendes las calles.', nov: 'normal', col: ['#9bd341', '#143a6b'], L: ['usuario', 'anfitrion', 'mecanico', 'ciclovia', 'bodega', 'circuito', 'usuario', 'moravia', 'traffix', 'run3d'] },
    { n: 'Aguacero', ic: '🌧️', d: 'Llueve sobre el valle, y la red no puede parar.', nov: 'lluvia', col: ['#56c7ff', '#1b3557'], L: ['anfitrion', 'apoyo', 'ciclovia', 'mecanico', 'despacho', 'usuario', 'tecnico', 'maquinista', 'bodega', 'copa'] },
    { n: 'Feria', ic: '🌸', d: 'Flores, turistas y filas largas: todo el mundo quiere una bici.', nov: 'flores', col: ['#ff8fc7', '#4a1f4f'], L: ['anfitrion', 'domicilio', 'balance', 'freerun', 'moravia', 'monitoreo911', 'apoyo', 'run3d', 'traffix', 'palmas'] },
    { n: 'Montaña', ic: '⛰️', d: 'El valle termina arriba. Hoy toca subir.', nov: 'pico', col: ['#ffc93c', '#5a3a1c'], L: ['balance', 'guatape', 'tecnico', 'copa', 'mecanico', 'usuario', 'metro2d', 'freerun', 'monitoreo', 'palmas'] },
    { n: 'Alumbrados', ic: '✨', d: 'El río se llena de luces y el viaje llega a su última estación.', nov: 'alumbrados', col: ['#b07cff', '#1c1440'], L: ['anfitrion', 'domicilio', 'supervisor', 'ciclovia', 'balance', 'despacho', 'run3d', 'monitoreo911', 'copa', 'guatape'] }
  ],
  d() { const S = Save.data; if (!S.viaje || typeof S.viaje !== 'object' || Array.isArray(S.viaje)) S.viaje = {}; const V = S.viaje; V.n = clamp(V.n | 0, 0, 100); if (!Array.isArray(V.e)) V.e = []; for (const k of ['est', 'tit', 'mar']) V[k] = V[k] | 0; return V; },
  hechos() { return JE.debugUnlock ? 100 : this.d().n; },
  /* el nivel n (1 a 100): siempre el mismo para todos */
  nivel(n) {
    const t = Math.floor((n - 1) / 20), k = (n - 1) % 20, T = this.T[t]; let id = T.L[k % 10]; if (!ROLE[id] || !MODE_CLASS[id]) id = 'usuario'; const turno = clamp(1 + Math.floor((t + (k >= 10 ? 1 : 0)) / 2), 1, nShifts(id));
    if (!this._es) { const L = JE.map.stations.slice().sort((a, b) => b.y - a.y); this._es = Array.from({ length: 100 }, (_, i) => L[Math.floor(i * (L.length - 1) / 99)]); }
    const nov = NOVEDADES.concat(NOV_EXTRA).find(x => x.id === (k % 5 === 4 || k < 2 ? T.nov : k % 7 === 3 ? 'sincarro' : t === 0 ? 'normal' : T.nov)) || NOVEDADES[0];
    return { n, t, id, turno, nov, est: this._es[n - 1], esp: n % 10 === 0, premio: this.PREMIOS[n - 1], seed: (n * 2654435761 ^ 0x5eed) >>> 0 };
  },
  jugar(n) { const L = this.nivel(n); this._cur = L; UI.closeModal(); Snd.init(); Snd.resume(); Game.start(L.id, L.turno, { seed: L.seed, nov: L.nov }); },
  ficha(n) {
    const L = this.nivel(n), r = ROLE[L.id], e = this.d().e[n - 1] | 0, T = this.T[L.t];
    UI.modal(`<div class="vjF" style="--a:${T.col[0]};--b:${T.col[1]}"><div class="vjN">${n}</div><div><div class="pag">${T.ic} ${esc(T.n)}${L.esp ? ' · Especial' : ''}</div><h2>${esc(L.est.name)}</h2></div></div>
      <p><b>${esc(r.name)}</b> · ${esc(shiftName(L.id, L.turno))} · ${esc(L.nov.name)}</p><ul class="goals">${(r.how || []).slice(0, 3).map(h => `<li><b>›</b><span>${esc(h)}</span></li>`).join('')}</ul>
      <div class="vjP">${this.dibujaPremio(L.premio)}<div><small>${this.d().n >= n ? 'Ya es tuyo' : 'Premio'}</small><b>${esc(L.premio[2])}</b></div><span class="stars" style="font-size:22px">${UI.starStr(e)}</span></div><div class="col"><button class="btn pri" id="vjJ">▶ Jugar</button><button class="btn gh" id="vjV">Volver</button></div>`, () => { $('#vjJ').onclick = () => this.jugar(n); $('#vjV').onclick = () => this.abrir(L.t); });
  },
  abrir(t) {
    const N = this.hechos(), D = this.d(); t = t == null ? Math.min(4, Math.floor(Math.min(99, N) / 20)) : t; const T = this.T[t], tot = D.e.reduce((a, b) => a + (b | 0), 0);
    UI.modal(`<div class="vj" style="--a:${T.col[0]};--b:${T.col[1]}"><h2>El gran viaje</h2><p class="m" style="margin:2px 0 8px">${Math.min(100, D.n)} de 100 niveles · ${tot} ★</p><div class="seg wrap">${this.T.map((x, i) => `<button data-vt="${i}" class="${i === t ? 'on' : ''}">${x.ic} ${esc(x.n)}</button>`).join('')}</div><p class="vjD">${esc(T.d)}</p>
      <div class="vjG">${Array.from({ length: 20 }, (_, i) => { const n = t * 20 + i + 1, ok = n <= N + 1, h = n <= N, e = D.e[n - 1] | 0; return `<button data-vn="${n}" class="${h ? 'h' : ok ? 'a' : 'c'}${n % 10 === 0 ? ' esp' : ''}" ${ok ? '' : 'disabled'} aria-label="Nivel ${n}"><b>${n}</b><small>${h ? '★'.repeat(e) || '✓' : ok ? '▶' : '🔒'}</small></button>`; }).join('')}</div>
      <div class="row" style="gap:8px;margin-top:12px"><button class="btn sm" id="vjC">🎁 Mi colección</button><button class="btn sm gh" id="vjX">Cerrar</button></div></div>`, () => {
      $$('[data-vt]').forEach(b => b.onclick = () => { Snd.sfx('tap'); this.abrir(+b.dataset.vt); }); $$('[data-vn]').forEach(b => b.onclick = () => { Snd.sfx('tap'); this.ficha(+b.dataset.vn); }); $('#vjC').onclick = () => this.coleccion(); $('#vjX').onclick = () => UI.closeModal();
    });
  },

  /* ---------- los cien premios ---------- */
  ROPA: { shirt: SHIRTS, helmet: HELMETS, bike: BIKES, bell: BELLS, pants: PANTALON, shoes: ZAPATOS },
  NUEVO: {
    shirt: [['#e84a8a', 'Camiseta fucsia'], ['#3f6fd8', 'Camiseta azul rey'], ['#7a5230', 'Camiseta café de la mañana'], ['#1e8449', 'Camiseta verde monte'], ['#f4e6c8', 'Camiseta de lino'], ['#8e44ad', 'Camiseta orquídea'], ['#d35400', 'Camiseta ladrillo'], ['#5dade2', 'Camiseta cielo limpio'], ['#c8e66e', 'Camiseta limón mandarino'], ['#4d5656', 'Camiseta asfalto'], ['#f5b7b1', 'Camiseta guayaba'], ['#117a65', 'Camiseta helecho'], ['#f7dc6f', 'Camiseta guayacán'], ['#922b21', 'Camiseta teja vieja'], ['#aeb6bf', 'Camiseta niebla'], ['#2e1a47', 'Camiseta noche de alumbrados']],
    helmet: [['#e84a8a', 'Casco fucsia'], ['#3f6fd8', 'Casco azul rey'], ['#1e8449', 'Casco verde monte'], ['#f7dc6f', 'Casco guayacán'], ['#d35400', 'Casco ladrillo'], ['#8e44ad', 'Casco orquídea'], ['#aeb6bf', 'Casco plateado'], ['#f5b7b1', 'Casco guayaba'], ['#117a65', 'Casco helecho'], ['#7a5230', 'Casco de madera'], ['#5dade2', 'Casco cielo limpio'], ['#c9a227', 'Casco de bronce']],
    bike: [['#e84a8a', 'Bici fucsia'], ['#3f6fd8', 'Bici azul rey'], ['#f7dc6f', 'Bici guayacán'], ['#23272f', 'Bici noche'], ['#d35400', 'Bici ladrillo'], ['#1e8449', 'Bici monte'], ['#aeb6bf', 'Bici cromada'], ['#8e44ad', 'Bici orquídea'], ['#2ec4b6', 'Bici quebrada'], ['#c9a227', 'Bici de bronce']],
    bell: [['🎺', 'Trompeta de banda'], ['🥁', 'Tambor de la comparsa'], ['🐓', 'Gallo madrugador'], ['🦜', 'Guacamaya'], ['🚋', 'Campana del tranvía'], ['🎷', 'Saxofón de la 33']],
    pants: [['#e8e2d0', 'Pantalón claro'], ['#4b2e5e', 'Pantalón uva'], ['#1b4d5c', 'Pantalón petróleo'], ['#8a3b1f', 'Pantalón terracota'], ['#101418', 'Pantalón negro'], ['#4f6d2f', 'Pantalón campo'], ['#b5651d', 'Pantalón miel'], ['#2f3f9e', 'Pantalón índigo']],
    shoes: [['#e84a8a', 'Tenis fucsia'], ['#ffd84a', 'Tenis dorados'], ['#8e44ad', 'Tenis orquídea'], ['#f08a4b', 'Tenis naranja'], ['#1e8449', 'Tenis monte'], ['#7a5230', 'Botas de cuero'], ['#2ec4b6', 'Tenis turquesa'], ['#c0392b', 'Tenis rojos']]
  },
  ESTELAS: [null, ['Hojas al viento', ['#9bd341', '#5e9a1e']], ['Gotas de lluvia', ['#56c7ff', '#dff4ff']], ['Pétalos', ['#ff8fc7', '#ffd1e6']], ['Chispas', ['#ffc93c', '#ff6b5a']], ['Papel picado', ['#ff6b5a', '#56c7ff', '#ffc93c', '#9bd341']], ['Polvo de monte', ['#c9a27a', '#e8d9bd']], ['Luciérnagas', ['#e8ff6a', '#9bd341']], ['Tinta azul', ['#1c5c9c', '#0a2342']], ['Humo de tinto', ['#ffffff', '#c9c5bf']], ['Arcoíris', ['#ff6b5a', '#ffc93c', '#9bd341', '#56c7ff', '#b07cff']], ['Nieve de nevado', ['#ffffff', '#dfe9f5']], ['Brasas', ['#ff6b5a', '#c0392b']], ['Alumbrados', ['#ffd84a', '#ff2fb3', '#56c7ff']], ['Estela dorada', ['#ffd84a', '#fff3a0']]],
  TITULOS: ['', 'Primeras ruedas', 'Gente del barrio', 'Pie firme', 'Sin miedo al agua', 'Realeza del charco', 'Espíritu silletero', 'Alma de feria', 'Corazón de taller', 'Pulmón de acero', 'Piernas de montaña', 'La loma es mía', 'Voz de la ciclorruta', 'Guardia de la red', 'Faro del río', 'Sabiduría del valle', 'Leyenda de las cien estaciones'],
  MARCOS: [null, ['Marco de hojas', '#9bd341'], ['Marco de lluvia', '#56c7ff'], ['Marco de flores', '#ff8fc7'], ['Marco de montaña', '#c9a27a'], ['Marco de luces', '#b07cff'], ['Marco de rieles', '#1C5C9C'], ['Marco de ladrillo', '#d35400'], ['Marco de plata', '#dfe5ec'], ['Marco de bronce', '#c9a227'], ['Marco de oro', '#ffd84a']],
  armar() {   // [clase, índice, nombre]: se intercalan las clases y lo más vistoso queda para los niveles especiales y el final
    const cola = {}; for (const k in this.NUEVO) { const A = this.ROPA[k]; cola[k] = this.NUEVO[k].map(([v, n]) => [k, A.push(v) - 1, n]); }
    cola.est = this.ESTELAS.map((e, i) => e && ['est', i, 'Estela: ' + e[0]]).filter(Boolean); cola.tit = this.TITULOS.map((t, i) => t && ['tit', i, 'Título: ' + t]).filter(Boolean); cola.mar = this.MARCOS.map((m, i) => m && ['mar', i, m[0]]).filter(Boolean);
    const P = Array(100).fill(null), ult = cola.tit.pop(); for (let i = 0; i < 10; i++) P[i * 10 + 9] = cola.mar.shift(); P[99] = ult; cola.tit.push(['mar', 10, this.MARCOS[10][0]]);
    const orden = ['shirt', 'est', 'shoes', 'tit', 'helmet', 'shirt', 'bike', 'pants', 'tit', 'est', 'helmet', 'bell']; let q = 0; for (let i = 0; i < 100; i++) { if (P[i]) continue; for (let g = 0; g < 40; g++) { const k = orden[q++ % orden.length]; if (cola[k].length) { P[i] = cola[k].shift(); break; } } if (!P[i]) for (const k in cola) if (cola[k].length) { P[i] = cola[k].shift(); break; } }
    this.PREMIOS = P; this.en = new Map(P.map((p, i) => [p[0] + p[1], i + 1])); for (const k in this.NUEVO) this.base = Object.assign(this.base || {}, { [k]: this.ROPA[k].length - this.NUEVO[k].length });
  },
  tiene(k, i) { const n = this.en.get(k + i); return !n || n <= this.hechos(); },
  dibujaPremio(p) { const [k, i] = p, c = k === 'est' ? `linear-gradient(90deg,${this.ESTELAS[i][1].concat(this.ESTELAS[i][1][0]).join(',')})` : k === 'mar' ? 'transparent;box-shadow:inset 0 0 0 7px ' + this.MARCOS[i][1] : k === 'tit' || k === 'bell' ? 'var(--az1)' : this.ROPA[k][i]; return `<i class="vjI" style="background:${c}">${{ shirt: '👕', helmet: '⛑️', bike: '🚲', pants: '👖', shoes: '👟', tit: '🏷️', mar: '', est: '💨' }[k] || (k === 'bell' ? BELLS[i] : '')}</i>`; },
  poner(p) { const [k, i] = p, V = this.d(); if (this.ROPA[k]) { Save.data.profile[k] = i; if (JE.onProfile) JE.onProfile(k, i); } else V[k] = i; Save.save(); },
  puesto(p) { const [k, i] = p; return (this.ROPA[k] ? Save.data.profile[k] | 0 : this.d()[k]) === i; },
  coleccion() {
    const N = this.hechos(); UI.modal(`<h2>🎁 Mi colección</h2><p class="m">${Math.min(100, N)} de 100. Toca un premio para ponértelo o quitártelo.</p><div class="vjK">${this.PREMIOS.map((p, i) => `<button data-vp="${i}" class="${i >= N ? 'c' : this.puesto(p) ? 'on' : ''}">${i >= N ? '<i class="vjI">🔒</i>' : this.dibujaPremio(p)}<small>${i >= N ? 'Nivel ' + (i + 1) : esc(p[2].replace(/^(Estela|Título): /, ''))}</small></button>`).join('')}</div><div class="col" style="margin-top:12px"><button class="btn gh" id="vkX">Volver</button></div>`, () => {
      $('#vkX').onclick = () => this.abrir(); $$('[data-vp]').forEach(b => b.onclick = () => { const i = +b.dataset.vp, p = this.PREMIOS[i]; if (i >= N) { Snd.sfx('bad'); return UI.toast('🔒 Se gana al superar el nivel ' + (i + 1)); } if (this.puesto(p)) { if (this.ROPA[p[0]]) Save.data.profile[p[0]] = 0; else this.d()[p[0]] = 0; Save.save(); } else this.poner(p); Snd.sfx(p[0] === 'bell' ? 'bell' : 'star'); const y = $('#mBody').scrollTop; this.coleccion(); $('#mBody').scrollTop = y; });
    });
  },
  /* al terminar una partida del viaje */
  cerrar(res) {
    const L = this._cur; this._cur = null; if (!L) return null; const V = this.d(), nuevo = res.pass && L.n === V.n + 1 && !JE.debugUnlock; if (res.pass) { V.e[L.n - 1] = Math.max(V.e[L.n - 1] | 0, res.stars); for (let i = 0; i < L.n; i++) V.e[i] = V.e[i] | 0; }
    if (nuevo) { V.n = L.n; Save.data.stats.leaves += L.esp ? 15 : 4; Save.data.xp += L.esp ? 60 : 25; } Save.save(); return { L, nuevo, pass: res.pass };
  },
  /* experiencia para llegar al nivel l del jugador: 100 llega con unos 35.300 puntos */
  xp(l) { const n = l - 1; return Math.ceil(40 * n + 3.2 * n * n - 1e-6); }
};
Viaje.armar();

(function () {
  Save.registrar('viaje', 'objeto', '99zz6-viaje.js');
  UI.level = function (x) { x = x == null ? Save.data.xp : x; return clamp(1 + Math.floor((-40 + Math.sqrt(1600 + 12.8 * Math.max(0, x))) / 6.4 + 1e-6), 1, 100); };
  const _ap = Progress.apply; Progress.apply = function () { const a = UI.level(), r = _ap.apply(this, arguments), b = UI.level(); if (b > a && !JE.headless) { Save.data.stats.leaves += (b - a) * 3; Save.save(); setTimeout(() => { Snd.sfx('star'); UI.toast('⬆️ ¡Subiste al nivel ' + b + '! +' + (b - a) * 3 + ' 🍃'); }, 900); } return r; };
  /* si se sale de la partida o empieza otra, el nivel queda suelto */
  const _st = Game.start; Game.start = function (id, t) { const c = Viaje._cur; if (c && (c.id !== id || c.turno !== t)) Viaje._cur = null; return _st.apply(this, arguments); };
  const _res = UI.result; UI.result = function (res, meta, prog) {
    const v = Viaje.cerrar(res, meta), r = _res.apply(this, arguments); if (!v) return r; const b = $('#resBody'), { L } = v, d = document.createElement('div'); d.className = 'vjR'; const T = Viaje.T[L.t]; d.style.cssText = `--a:${T.col[0]};--b:${T.col[1]}`;
    d.innerHTML = `<div class="pag">${T.ic} Nivel ${L.n} · ${esc(L.est.name)}</div>${v.nuevo ? `<div class="vjP">${Viaje.dibujaPremio(L.premio)}<div><small>¡Premio nuevo!</small><b>${esc(L.premio[2])}</b></div><button class="btn sm" id="vrP">Ponérmelo</button></div>` : v.pass ? '' : '<p>Te faltó poco. Inténtalo de nuevo, sin afán.</p>'}<div class="row" style="gap:8px;flex-wrap:wrap">${v.pass && L.n < 100 ? `<button class="btn pri" id="vrS">▶ Nivel ${L.n + 1}</button>` : ''}<button class="btn ${v.pass ? 'gh' : 'pri'}" id="vrR">↻ Repetir</button><button class="btn gh" id="vrM">Ver el viaje</button></div>`;
    b.prepend(d); const q = $('#vrP'); if (q) q.onclick = () => { Viaje.poner(L.premio); q.textContent = '✓ Puesto'; Snd.sfx('star'); }; const s = $('#vrS'); if (s) s.onclick = () => Viaje.ficha(L.n + 1); $('#vrR').onclick = () => Viaje.jugar(L.n); $('#vrM').onclick = () => { UI.go('sHome'); Viaje.abrir(L.t); }; if (v.nuevo && L.n === 100 && !JE.headless) setTimeout(() => Viaje.final(), 900); return r;
  };
  Viaje.final = function () { confetti(3); UI.modal(`<h2>✨ La última estación</h2><p>Cien estaciones, de sur a norte. Saliste con lo puesto y llegaste con todo.</p><p>El valle sigue ahí, y ahora lo conoces de memoria.</p><div class="col"><button class="btn pri" id="vfX">Seguir rodando</button></div>`, () => { $('#vfX').onclick = () => UI.closeModal(); }); };
  /* en Mi ciclista, lo que aún no se gana sale con candado */
  const _av = UI.avatar; UI.avatar = function () { const r = _av.apply(this, arguments); $$('#mBody [data-k]').forEach(b => { const k = b.dataset.k, i = +b.dataset.i, n = Viaje.en.get(k + i); if (!n || Viaje.tiene(k, i)) return; b.classList.add('lock'); b.textContent = '🔒'; b.onclick = () => { Snd.sfx('bad'); UI.toast('🔒 Se gana en el nivel ' + n + ' de El gran viaje'); }; }); return r; };
  /* el carnet lleva el título y el marco */
  const _cn = UI.carnet; UI.carnet = function () { const V = Viaje.d(), m = Viaje.MARCOS[V.mar], t = Viaje.TITULOS[V.tit]; let h = _cn.apply(this, arguments); if (m) h = h.replace('class="carnet"', `class="carnet" style="border:7px solid ${m[1]}"`); if (t) h = h.replace('<div class="cr">', `<div class="kick" style="font-size:15px">${esc(t)}</div><div class="cr">`); return h; };
  /* la estela: partículas en el aire detrás de la bici */
  const _dg = Ride.prototype.drawGround; Ride.prototype.drawGround = function (b, ox, oy, inV) {
    _dg.call(this, b, ox, oy, inV); const e = Viaje.ESTELAS[Viaje.d().est]; if (!e || this.p.veh === 'truck' || JE.headless) return; const P = this.p, L = this._est || (this._est = []), t = performance.now() / 1000;
    if (P.v > 12 && t - (this._estT || 0) > .05) { this._estT = t; L.push({ x: P.x - Math.cos(P.a) * 8 + (Math.random() - .5) * 5, y: P.y - Math.sin(P.a) * 8 + (Math.random() - .5) * 5, t, c: e[1][Math.floor(Math.random() * e[1].length)], vx: (Math.random() - .5) * 8, vy: (Math.random() - .5) * 8 - 3 }); if (L.length > 40) L.shift(); }
    for (const q of L) { const k = (t - q.t) / 1.1; if (k >= 1) continue; b.globalAlpha = 1 - k; b.fillStyle = q.c; const s = 2.6 * (1 - k * .5); b.fillRect(q.x + q.vx * k - ox - s / 2, q.y + q.vy * k - oy - s / 2, s, s); } b.globalAlpha = 1;
  };
  LOGROS.push(
    { id: 'viaje20', name: 'Primera temporada', desc: 'Supera los 20 niveles de Amanecer', icon: 'estrella', test: S => !!(S.viaje && S.viaje.n >= 20) },
    { id: 'viaje50', name: 'Medio valle', desc: 'Llega al nivel 50 de El gran viaje', icon: 'estrella', test: S => !!(S.viaje && S.viaje.n >= 50) },
    { id: 'viaje100', name: 'Las cien estaciones', desc: 'Supera los 100 niveles de El gran viaje', icon: 'estrella', test: S => !!(S.viaje && S.viaje.n >= 100) }
  );
})();
