/* =====================================================================
   IDIOMAS
   El juego está escrito en español y así se queda: esta capa traduce lo que se ve, sin tocar los textos de los demás archivos.
   - contenido/idiomas/interfaz.txt: la interfaz en nueve idiomas. contenido/idiomas/historia.txt: la campaña y las historias con
     amigos en inglés y portugués. contenido/idiomas/largo.txt: los textos largos, en inglés. En los demás idiomas, lo que falta se muestra en inglés; y si tampoco está, en español.
   - Los números se guardan como #, los huecos como {0} {1}, lo que termina en «en», «de», «a»… sirve de comienzo de frase, y las frases armadas con « · » o «: » se traducen por partes.
   - Con el español puesto no se instala nada: no cuesta rendimiento.
   Se cambia en la portada (🌐) o en Más › Lectura. Guarda en Save.data.settings.idioma.
   ===================================================================== */
const Idioma = JE.idioma = {
  L: { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', de: 'Deutsch', it: 'Italiano', ja: '日本語', zh: '简体中文', ru: 'Русский', ko: '한국어' },
  id: 'es', D: null, memo: new Map(),
  cargar(id) {
    this.id = this.L[id] ? id : 'es'; this.memo.clear(); this.D = null; if (this.id === 'es') return; const D = this.D = new Map();
    for (const t of Object.values(IDIOMAS)) { const F = t.split('\n'), cab = F[0].split('|'), a = cab.indexOf(this.id), b = cab.indexOf('en'); for (const f of F.slice(1)) { const c = f.split('|'), v = c[a] || c[b]; if (v) { D.set(c[0], v); const k = c[0].toLowerCase(); if (!D.has(k)) D.set(k, v); } } }
    this.H = []; for (const [k, v] of D) if (/\{\d\}/.test(k) && k.replace(/\{\d\}/g, '').length > 9) this.H.push([new RegExp('^' + k.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d\}/g, '(.+?)') + '$'), v]);
    this.Pre = [...D.keys()].filter(k => k === 'Abrir' || k.length > 6 && / (en|a|al|de|del|la|las|los|el|con|desde|hasta|por|tu|nivel)$/.test(k) && !/[{#]/.test(k)).sort((a, b) => b.length - a.length);
  },
  /* una frase suelta: exacta, sin mayúsculas, o con los números cambiados por # */
  una(s) {
    const D = this.D, May = t => (s.length > 3 && s === s.toUpperCase() && s !== s.toLowerCase() ? t.toUpperCase() : t); let v = D.get(s); if (v) return v; v = D.get(s.toLowerCase()); if (v) return May(v);
    const N = []; const k = s.replace(/\d+(?:[.,:]\d+)*/g, n => (N.push(n), '#')); if (!N.length) return null; v = D.get(k) || D.get(k.toLowerCase()); if (!v) return null; let i = 0; return May(v.replace(/#/g, () => N[i++] ?? ''));
  },
  t(s) {
    if (!this.D || !s) return s; const m = this.memo.get(s); if (m !== undefined) return m; let r = this.parte(String(s)); if (this.memo.size > 4000) this.memo.clear(); this.memo.set(s, r); return r;
  },
  parte(s) {
    const x = s.match(/^(\d+[.)] |[^\p{L}\p{N}¿¡«+]*)([\s\S]*?)(\s*)$/u), a = x[1], c = x[2], z = x[3]; if (!/\p{L}{2}/u.test(c)) return s; let v = this.una(c) || this.una(c.replace(/\s+/g, ' ')); if (v) return a + v + z;
    const q = c.match(/^«([\s\S]+)»([\s.]*)$/u); if (q) { const w = this.parte(q[1]); if (w !== q[1]) return a + '«' + w + '»' + q[2] + z; }
    const y = c.match(/^([\s\S]*?)([\s.…:!›▶✓·]+)$/u); if (y && (v = this.una(y[1]))) return a + v + y[2] + z;
    /* una frase recortada con «…»: se busca la completa y se recorta igual */
    if (c.endsWith('…') && c.length > 12) { const i = c.slice(0, -1).trimEnd(); for (const [k, w] of this.D) if (k.length > i.length && k.startsWith(i)) return a + (w.length > c.length ? w.slice(0, c.length - 1).trimEnd() + '…' : w) + z; }
    for (const [re, v] of this.H) { const m = c.match(re); if (m) return a + v.replace(/\{(\d)\}/g, (_, i) => this.t(m[+i + 1])) + z; }
    for (const k of this.Pre) if (c.startsWith(k + ' ')) return a + this.D.get(k) + ' ' + this.t(c.slice(k.length + 1)) + z;
    for (const sep of [' · ', ': ', ' (']) { const i = c.indexOf(sep); if (i > 0) { const p = this.parte(c.slice(0, i)), q = this.parte(c.slice(i + sep.length)); if (p !== c.slice(0, i) || q !== c.slice(i + sep.length)) return a + p + sep + q + z; } }
    return s;
  },
  /* frase con huecos: Idioma.f('En {0} te espera {1}.', lugar, quien) */
  f(t, ...A) { return this.t(t).replace(/\{(\d)\}/g, (m, i) => this.t(String(A[i]))); },
  instalar() {
    document.documentElement.lang = this.id === 'zh' ? 'zh-CN' : this.id === 'pt' ? 'pt-BR' : this.id; if (this.id === 'es') return; const app = document.getElementById('app'), puesto = new WeakMap(), fuera = ['SCRIPT', 'STYLE', 'TEXTAREA'];
    const nodo = n => { const v = n.nodeValue; if (!v || puesto.get(n) === v || fuera.includes(n.parentNode ? n.parentNode.nodeName : '')) return; const t = this.t(v); puesto.set(n, t); if (t !== v) n.nodeValue = t; };
    const attr = e => { for (const k of ['placeholder', 'aria-label', 'title']) { const v = e.getAttribute(k); if (v) { const t = this.t(v); if (t !== v) e.setAttribute(k, t); } } };
    const todo = r => { if (r.nodeType === 3) return nodo(r); if (r.nodeType !== 1) return; attr(r); const w = document.createTreeWalker(r, 5); let n; while ((n = w.nextNode())) n.nodeType === 3 ? nodo(n) : attr(n); };
    todo(app); new MutationObserver(L => { for (const m of L) { if (m.type === 'characterData') nodo(m.target); else for (const n of m.addedNodes) todo(n); } }).observe(app, { subtree: true, childList: true, characterData: true });
    const _tx = View.text; View.text = function (t, ...r) { return _tx.call(this, Idioma.t(String(t)), ...r); };
  },
  elegir() {
    UI.modal(`<h2>🌐 ${esc(this.t('Idioma'))}</h2><div class="idG">${Object.entries(this.L).map(([k, n]) => `<button data-id="${k}" lang="${k}" class="${k === this.id ? 'on' : ''}">${n}</button>`).join('')}</div>${this.id === 'es' ? '' : `<p class="m" style="font-size:13px;margin-top:10px">${this.id === 'en' ? 'Interface, story and city talk in English. Street and place names stay in Spanish.' : this.id === 'pt' ? 'Interface e campanha em português. As conversas da cidade aparecem em inglês.' : 'Interface translated. The story and the city talk are shown in English.'}</p>`}<div class="col" style="margin-top:12px"><button class="btn gh" id="idX">Cerrar</button></div>`, () => {
      $('#idX').onclick = () => UI.closeModal(); $$('[data-id]').forEach(b => b.onclick = () => { if (b.dataset.id === this.id) return UI.closeModal(); Save.data.settings.idioma = b.dataset.id; Save.save(); location.reload(); });
    });
  }
};
(function () {
  const montar = () => {
    if ($('#bIdioma')) return; const v = $('#ver'); if (!v) return; const n = (navigator.language || 'es').slice(0, 2), b = document.createElement('button'); b.id = 'bIdioma'; b.className = 'btn sm'; b.setAttribute('aria-label', 'Language'); b.textContent = '🌐 ' + (Idioma.id === 'es' && Idioma.L[n] ? Idioma.L[n] : Idioma.L[Idioma.id]); b.onclick = () => { Snd.init(); Snd.sfx('tap'); Idioma.elegir(); }; const f = $('#bHow'); if (f) f.parentNode.append(b); else v.before(b);
  };
  const _mas = UI.renderMas; UI.renderMas = function () {
    _mas.apply(this, arguments); const v = $('#tab-mas [data-tamopt]'); if (!v || $('#masIdioma')) return; const d = document.createElement('div'); d.className = 'opt';
    d.innerHTML = `<span>🌐 Idioma · Language<br><small class="m">${Idioma.L[Idioma.id]}</small></span><button class="btn sm" id="masIdioma" aria-label="Language">🌐</button>`; (v.closest('.opt') || v).before(d); $('#masIdioma').onclick = () => { Snd.sfx('tap'); Idioma.elegir(); };
  };
  const _in = UI.init; UI.init = function () { Idioma.cargar(Save.data.settings.idioma); const r = _in.apply(this, arguments); try { Idioma.instalar(); montar(); } catch (e) { JE.errors.push('idioma: ' + e.message); } return r; };
})();
