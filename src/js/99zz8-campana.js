/* =====================================================================
   LA CAMPAÑA: «LA LIBRETA DE AMPARO»
   La historia del juego, contada en viñetas (contenido/guion/campana.json). Quien juega dice al empezar si viene de visita, si
   acaba de mudarse o si es de aquí, y eso cambia lo que se cuenta. Doce capítulos: viñetas, una decisión y algo para jugar con
   los oficios, las rutas y el simulador que ya existen. Las decisiones suman a tres formas de ser (gente, cuidado, curiosidad)
   y la más fuerte escribe el final.
   «Una esquina más» arma encuentros distintos cada vez: una persona, un lugar y lo que le hace falta.
   La historia nunca encierra: se sale en cualquier viñeta, y si una prueba no sale se puede seguir leyendo.
   Aquí también se ordena la entrada del juego: Mundo libre, Campaña, El gran viaje, Crear y Con amigos.
   Guarda en Save.data.campana: o (origen), n (capítulos hechos), e (decisiones), v (lo que suman) y s (esquinas).
   ===================================================================== */
const Campana = JE.campana = {
  g() { return GUION.campana; },
  d() { const S = Save.data; if (!S.campana || typeof S.campana !== 'object' || Array.isArray(S.campana)) S.campana = {}; const C = S.campana; C.n = clamp(C.n | 0, 0, this.g().caps.length); C.s = C.s | 0; if (!C.e || typeof C.e !== 'object') C.e = {}; if (!C.v || typeof C.v !== 'object') C.v = {}; for (const k of ['gente', 'cuidado', 'curiosidad']) C.v[k] = C.v[k] | 0; return C; },
  ACTO: [['#ffc93c', '#22304f'], ['#56c7ff', '#1d2147'], ['#ff8a5c', '#2b1836']],
  VIRTUD: { gente: '🤝 La gente', cuidado: '🔧 El cuidado', curiosidad: '🔍 La curiosidad' },
  mejor() { const v = this.d().v; return Object.keys(v).sort((a, b) => v[b] - v[a])[0]; },
  abrir() {
    const G = this.g(), C = this.d(); if (!C.o) return this.origen(); const n = C.n, fin = n >= G.caps.length, sig = G.caps[n], tot = Math.max(1, C.v.gente + C.v.cuidado + C.v.curiosidad);
    UI.modal(`<h2>📖 ${esc(G.titulo)}</h2><p class="m">${fin ? 'Historia terminada. El valle sigue teniendo esquinas.' : 'Capítulo ' + (n + 1) + ' de ' + G.caps.length}</p><div class="col">${fin ? '<button class="btn pri" id="cmF">✨ Volver a ver el final</button>' : `<button class="btn pri" id="cmS">▶ ${esc(sig.t)}</button>`}${n ? `<button class="btn amb" id="cmE">✍️ Una esquina más <small>· ${C.s} en la libreta</small></button>` : ''}</div>
      ${n ? `<div class="cmV">${Object.entries(this.VIRTUD).map(([k, t]) => `<div><span>${t}</span><i style="width:${Math.round(C.v[k] / tot * 100)}%"></i></div>`).join('')}</div>` : ''}<div class="cmL">${G.caps.map((c, i) => `${i === 0 || G.caps[i - 1].acto !== c.acto ? `<p class="pag">${esc(G.actos[c.acto])}</p>` : ''}<button data-cc="${i}" ${i > n ? 'disabled' : ''} class="${i < n ? 'h' : i === n ? 'a' : 'c'}"><b>${i + 1}</b><span>${i > n ? '· · ·' : esc(c.t)}</span><small>${i < n ? '✓' : i === n ? '▶' : ''}</small></button>`).join('')}</div>
      <div class="row" style="gap:8px;margin-top:12px"><button class="btn sm gh" id="cmO">Empezar otra vez</button><button class="btn sm gh" id="cmX">Cerrar</button></div>`, () => {
      const a = $('#cmS'); if (a) a.onclick = () => this.leer(n); const f = $('#cmF'); if (f) f.onclick = () => this.final(); const e = $('#cmE'); if (e) e.onclick = () => this.esquina(); $$('[data-cc]').forEach(b => b.onclick = () => this.leer(+b.dataset.cc)); $('#cmX').onclick = () => UI.closeModal();
      $('#cmO').onclick = () => UI.confirm('La historia vuelve a la primera página. Lo demás que ganaste se queda. ¿Empezar otra vez?', () => { Save.data.campana = {}; Save.save(); this.origen(); });
    });
  },
  origen() {
    const G = this.g(); UI.modal(`<h2>📖 ${esc(G.titulo)}</h2><p>¿Quién eres en esta historia?</p><div class="cmO">${G.origenes.map(([id, ic, t, d]) => `<button data-co="${id}"><i>${ic}</i><b>${esc(t)}</b><small>${esc(d)}</small></button>`).join('')}</div><div class="col" style="margin-top:12px"><button class="btn gh" id="coX">Ahora no</button></div>`, () => { $('#coX').onclick = () => UI.closeModal(); $$('[data-co]').forEach(b => b.onclick = () => { this.d().o = b.dataset.co; Save.save(); Snd.sfx('star'); this.leer(0); }); });
  },
  /* las viñetas de un capítulo */
  leer(i) {
    const c = this.g().caps[i], C = this.d(), V = []; UI.closeModal(); if (c.abre) V.push(['', c.abre[C.o] || c.abre.local]); for (const x of c.dice) V.push(x);
    this.vinetas({ t: c.t, num: i + 1, acto: c.acto, hora: c.hora, lugar: c.lugar, V, op: c.op, elegir: k => { const [, v, r] = c.op[k]; if (C.e[c.id] == null) { C.e[c.id] = k; C.v[v]++; Save.save(); } return r; }, fin: () => this.jugar(i) });
  },
  vinetas(o) {
    const el = $('#comic') || (() => { const d = document.createElement('div'); d.id = 'comic'; d.setAttribute('role', 'dialog'); $('#app').append(d); return d; })(), [a, b] = this.ACTO[o.acto | 0], nom = (LM[o.lugar] || { name: '' }).name.split(' · ')[0]; let n = 0, res = null; el.hidden = false; el.style.cssText = `--a:${a};--b:${b}`;
    el.innerHTML = `<div class="cmT"><button id="ccX" aria-label="Salir de la historia">✕</button><b>${o.num ? o.num + '. ' : ''}${esc(o.t)}</b></div><div class="cmP" id="ccP"><figure class="cmE"><canvas width="360" height="150" id="ccE"></canvas><figcaption>${esc(nom)}</figcaption></figure></div><div class="cmB" id="ccB"></div>`;
    this.escena($('#ccE'), o.lugar, o.hora || 600, a, b); const P = $('#ccP'), B = $('#ccB'), sale = () => { el.hidden = true; el.innerHTML = ''; }; $('#ccX').onclick = () => { sale(); UI.go('sHome'); this.abrir(); };
    const pon = ([q, t]) => { const f = document.createElement('div'); f.className = q ? 'cmD' + (n % 2 ? ' r' : '') : 'cmN'; f.innerHTML = q ? `<img src="${Caras.url(q, 128)}" alt=""><p><b>${esc(q)}</b>${esc(t)}</p>` : `<p>${esc(t)}</p>`; P.append(f); f.scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
    const paso = () => {
      if (n < o.V.length) { pon(o.V[n++]); Snd.sfx('tap'); B.innerHTML = '<button class="btn pri" id="ccS">Seguir</button>'; $('#ccS').onclick = paso; return; }
      if (res == null && o.op) { B.innerHTML = o.op.map((x, k) => `<button class="btn ${k ? '' : 'amb'}" data-ck="${k}">${esc(x[0])}</button>`).join(''); $$('[data-ck]', B).forEach(x => x.onclick = () => { const k = +x.dataset.ck; res = o.elegir(k) || ''; pon(['', o.op[k][0] + '.']); P.lastChild.classList.add('tu'); if (res) pon(['', res]); Snd.sfx('ok'); B.innerHTML = '<button class="btn pri" id="ccS">Seguir</button>'; $('#ccS').onclick = paso; }); return; }
      sale(); o.fin();
    }; paso();
  },
  /* la escena de arriba: el valle a esa hora, en tinta y trama, con el perfil del lugar */
  escena(cv, lugar, hora, a, b) {
    const c = cv.getContext('2d'), W = 360, H = 150, n = Art.night(hora), R = (i, s) => h2(Caras.hash(lugar || 'x') % 997, i, s), cielo = n > .5 ? '#101a3c' : n > .05 ? a : '#8fd3ee'; c.fillStyle = cielo; c.fillRect(0, 0, W, H); c.fillStyle = n > .5 ? '#f3ecd2' : '#fff6cf'; c.beginPath(); c.arc(70 + R(1, 1) * 220, 38, 19, 0, TAU); c.fill();
    c.fillStyle = '#ffffff40'; for (let y = 0; y < 90; y += 7) for (let x = (y / 7 % 2) * 4; x < W; x += 8) { const r = 2.6 * (y / 90); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
    const loma = (y0, am, col, s) => { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 12) c.lineTo(x, y0 - am * (Math.sin(x / 53 + R(2, s) * 9) + .6 * Math.sin(x / 23 + R(3, s) * 9))); c.lineTo(W, H); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = '#081327'; c.lineWidth = 3; c.stroke(); }; loma(72, 14, hexLerp(b, '#3e7c5a', n > .5 ? .15 : .55), 1); loma(96, 9, hexLerp(b, '#4f9a5b', n > .5 ? .2 : .75), 2);
    for (let i = 0, x = 4; x < W - 20; i++) { const w = 16 + R(i, 5) * 22, h = 22 + R(i, 6) * 46, y = 132 - h; c.fillStyle = ['#c86b4a', '#e8d9bd', '#b8543a', '#d9a066', b][Math.floor(R(i, 7) * 5)]; c.fillRect(x, y, w, h); c.strokeStyle = '#081327'; c.lineWidth = 2.5; c.strokeRect(x, y, w, h); for (let wy = y + 6; wy < 124; wy += 10) for (let wx = x + 4; wx < x + w - 5; wx += 8) { c.fillStyle = R(wx, wy) > (n > .3 ? .45 : .8) ? '#ffd84a' : '#08132799'; c.fillRect(wx, wy, 4, 5); } x += w + (R(i, 8) > .7 ? 14 : 2); }
    c.fillStyle = '#26304a'; c.fillRect(0, 131, W, 19); c.fillStyle = '#081327'; c.fillRect(0, 129, W, 3); c.fillStyle = '#9bd341'; c.fillRect(0, 139, W, 3); const bx = 190, by = 136; c.strokeStyle = '#081327'; c.lineWidth = 3; for (const x of [bx - 11, bx + 11]) { c.beginPath(); c.arc(x, by, 7, 0, TAU); c.fillStyle = '#ffffff'; c.fill(); c.stroke(); } c.strokeStyle = '#9bd341'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(bx - 11, by); c.lineTo(bx - 4, by - 13); c.lineTo(bx + 8, by - 13); c.lineTo(bx + 11, by); c.moveTo(bx - 4, by - 13); c.lineTo(bx + 1, by); c.lineTo(bx + 8, by - 13); c.stroke();
  },
  /* lo que se juega al cerrar el capítulo */
  jugar(i) {
    const c = this.g().caps[i], [k, x, t] = c.jugar; this._cap = i; if (k === 'ir') return this.ruta(x, (this.g().caps[i - 1] || c).lugar, c.t, c.hora);
    if (k === 'planear' || k === 'propon') { const listo = i; UI.go('sHome'); UI.toast(k === 'planear' ? 'Construye una estación donde haga falta. Al salir, la historia sigue.' : 'Marca la esquina que te hace falta. Al salir, la historia sigue.'); PlanRed.abrir(k === 'planear' ? 'red' : 'propon'); this._plan = listo; this._plan0 = this.obra(); return; }
    Game.start(x, t || 1, { seed: 4000 + i * 77, nov: NOVEDADES[0] });
  },
  ruta(a, de, n, hora) { const ll = id => { const L = LM[id], o = JE.map.nearestOpen(Math.floor(L.x + L.w / 2), Math.floor(L.y + L.h) + 3, false); return [VM.latN - o.y / VM.ky, VM.lon0 + o.x / VM.kx]; }, A = ll(de), B = ll(a); Snd.init(); Snd.resume(); Game.start('pista', 1, { seed: (Date.now() ^ 0x71ab) >>> 0, nov: NOVEDADES[0], comp: { pista: { n, p: [A, B], v: 1, veh: 'bike', r: 0, h: hora || 600, c: 'normal' } } }); },
  hecho(i) { const C = this.d(); if (i === C.n) { C.n++; Save.data.xp += 40; Save.data.stats.leaves += 8; Save.save(); } return C.n; },
  seguir(i) { const G = this.g(); this._cap = null; UI.go('sHome'); if (i === G.caps.length - 1) this.final(); else this.abrir(); },
  final() { const G = this.g(), k = this.mejor(); confetti(2); UI.modal(`<div class="cmFin"><h2>✨ ${esc(G.titulo)}</h2><p>${esc(G.finales[k])}</p><p class="pag">Lo que te movió: ${this.VIRTUD[k]}</p></div><div class="col"><button class="btn pri" id="cfE">✍️ Una esquina más</button><button class="btn gh" id="cfX">Volver a rodar</button></div>`, () => { $('#cfE').onclick = () => this.esquina(); $('#cfX').onclick = () => UI.closeModal(); }); },
  /* una esquina más: la libreta nunca se acaba */
  esquina() {
    const S = this.g().sueltas, C = this.d(), r = new RNG((Date.now() ^ (C.s * 7919)) >>> 0), L = PUBLIC_LM(), a = r.pick(L), km = l => dist(l.x, l.y, a.x, a.y) * TS * M_PER_PX, cerca = L.filter(l => l !== a && km(l) > 500 && km(l) < 2600), b = cerca.length ? r.pick(cerca) : r.pick(L.filter(l => l !== a)), quien = r.pick(S.quien), pide = r.pick(S.pide), cierra = r.pick(S.cierra); UI.closeModal();
    this.vinetas({ t: 'Una esquina más', num: 0, acto: C.s % 3, hora: r.pick([330, 480, 720, 1050, 1200]), lugar: a.id, V: [['', Idioma.f('En {0} te espera {1}.', a.name.split(' · ')[0], quien)], ['', Idioma.f('Te cuenta que {0}. Va para {1}.', pide, b.name.split(' · ')[0])]], op: S.op, elegir: k => { C.v[S.op[k][1]]++; C.s++; Save.save(); return cierra; }, fin: () => { this._cap = null; this._esq = 1; this.ruta(b.id, a.id, 'Una esquina más', 600); } });
  }
};

(function () {
  Save.registrar('campana', 'objeto', '99zz8-campana.js');
  /* al empezar otra cosa, la historia queda suelta donde iba */
  const _st = Game.start; Game.start = function (id) { const c = Campana, i = c._cap; if (i != null) { const j = c.g().caps[i].jugar; if (!(j[0] === 'modo' && j[1] === id) && !(j[0] === 'ir' && id === 'pista')) c._cap = null; } if (id !== 'pista') c._esq = 0; return _st.apply(this, arguments); };
  const _res = UI.result; UI.result = function (res) {
    const r = _res.apply(this, arguments), i = Campana._cap, b = $('#resBody'); if (i == null && !Campana._esq) return r; const d = document.createElement('div'); d.className = 'vjR'; const [a, z] = Campana.ACTO[i == null ? 0 : Campana.g().caps[i].acto]; d.style.cssText = `--a:${a};--b:${z}`;
    if (i == null) { d.innerHTML = '<div class="pag">✍️ Una esquina más en la libreta</div><div class="row" style="gap:8px"><button class="btn pri" id="crS">Otra esquina</button><button class="btn gh" id="crV">La libreta</button></div>'; b.prepend(d); $('#crS').onclick = () => Campana.esquina(); $('#crV').onclick = () => Campana.seguir(-1); return r; }
    if (res.pass) Campana.hecho(i); d.innerHTML = `<div class="pag">📖 ${esc(Campana.g().caps[i].t)}</div>${res.pass ? '' : '<p>No salió como querías, y no pasa nada: la historia puede seguir.</p>'}<div class="row" style="gap:8px"><button class="btn pri" id="crS">Seguir la historia</button>${res.pass ? '' : '<button class="btn gh" id="crR">↻ Intentar otra vez</button>'}</div>`; b.prepend(d); $('#crS').onclick = () => { Campana.hecho(i); Campana.seguir(i); }; const q = $('#crR'); if (q) q.onclick = () => Campana.jugar(i); return r;
  };
  const _ce = PlanRed.cerrar; PlanRed.cerrar = function () { const r = _ce.apply(this, arguments), i = Campana._plan; if (i != null) { Campana._plan = null; if (Campana.obra() === Campana._plan0) { UI.toast('La historia te espera en este capítulo'); Campana.abrir(); } else { Campana.hecho(i); Campana.seguir(i); } } return r; };
  /* lo construido y lo propuesto hasta ahora: el capítulo se cumple si algo cambió */
  Campana.obra = () => { const P = PlanRed.d(), Q = PlanRed.mias(); return [P.est.length, P.cr.length, P.mes, P.cam, P.eq, Q && Q.L ? Q.L.map(p => p.m + '' + p.la).join() : ''].join('|'); };

  /* ---------- la entrada: cada cosa en su sitio ---------- */
  const MENU = [
    ['campana', '📖', 'Campaña', () => { const C = Campana.d(); return C.o ? 'Capítulo ' + Math.min(12, C.n + 1) + ' de 12' : 'La libreta de Amparo'; }, () => Campana.abrir()],
    ['viaje', '🏅', 'El gran viaje', () => Math.min(100, Viaje.d().n) + ' de 100 niveles', () => Viaje.abrir()],
    ['red', '🏗️', 'Planea la red', () => 'Construye y administra', () => { UI.closeModal(); PlanRed.abrir('red'); }],
    ['propon', '📍', 'Propón tu estación', () => '¿Dónde te hace falta?', () => { UI.closeModal(); PlanRed.abrir('propon'); }],
    ['pistas', '🏁', 'Tus carreras', () => 'Créalas y compártelas', () => Pistas.menu()],
    ['amigos', '👥', 'Con amigos', () => 'Historias en equipo', () => Pistas.historias()]
  ];
  Campana.MENU = MENU;
  const pinta = (d, pre) => { d.innerHTML = MENU.map(([k, ic, n, s]) => `<button data-${pre}="${k}"><i>${ic}</i><b>${n}</b><small>${esc(s())}</small></button>`).join(''); $$(`[data-${pre}]`, d).forEach(b => b.onclick = () => { Snd.init(); Snd.sfx('tap'); MENU.find(m => m[0] === b.dataset[pre])[4](); }); };
  const _ruta = UI.renderRuta; UI.renderRuta = function () { const r = _ruta.apply(this, arguments), q = $('#tab-ruta .quick'); if (q && !$('#menuJ')) { const d = document.createElement('div'); d.id = 'menuJ'; d.className = 'menuJ'; pinta(d, 'mj'); q.before(d); } return r; };
  const _hm = UI.renderHome; if (_hm) UI.renderHome = function () { const r = _hm.apply(this, arguments), d = $('#menuJ'); if (d) pinta(d, 'mj'); return r; };
  const montar = () => { if ($('#bJuegos')) return; const ref = $('#bOficios') || $('#bPlay'); if (!ref) return; const b = document.createElement('button'); b.className = 'btn amb'; b.id = 'bJuegos'; b.innerHTML = '📖 Campaña, niveles y más <small style="display:block;font-size:12px;font-weight:600;opacity:.85">La historia, 100 niveles, tus carreras y tu red</small>'; b.onclick = () => { Snd.init(); Snd.sfx('tap'); UI.modal('<h2>¿Qué quieres jugar?</h2><div class="menuJ" id="menuM"></div><div class="col" style="margin-top:12px"><button class="btn gh" id="mjX">Cerrar</button></div>', () => { pinta($('#menuM'), 'mm'); $('#mjX').onclick = () => UI.closeModal(); }); }; ref.before(b); const o = $('#bOficios'), t = $('#bTurismo'); if (o && t) { const f = document.createElement('div'); f.className = 'cvF'; o.before(f); f.append(o, t); } };
  /* quien empieza hoy arranca con lo básico y lo gana todo jugando; a quien ya tenía partida se le respeta lo que tenía abierto */
  const _in = UI.init; UI.init = function () { const S = Save.data; if (S.settings.todo == null) { S.settings.todo = S.xp > 0 || S.history.length > 0; Save.save(); } const r = _in.apply(this, arguments); try { setTimeout(montar, 0); } catch (e) { JE.errors.push('menú: ' + e.message); } return r; };
  LOGROS.push({ id: 'libreta', name: 'La novena esquina', desc: 'Termina la campaña', icon: 'estrella', test: S => !!(S.campana && S.campana.n >= 12) }, { id: 'esquinas10', name: 'Diez nombres', desc: 'Escribe diez esquinas en la libreta', icon: 'hoja', test: S => !!(S.campana && S.campana.s >= 10) });
})();
