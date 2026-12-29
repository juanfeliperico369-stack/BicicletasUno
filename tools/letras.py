#!/usr/bin/env python3
"""Las letras del juego, recortadas al alfabeto latino. Salen en src/assets/: titulos (Sansita ExtraBold), rotulo (Sansita Swashed, para
el nombre y los títulos grandes), cuerpo (Asap, de 400 a 900) y libreta (Shantell Sans, la letra de Amparo). Todas con licencia OFL.

Uso: python3 tools/letras.py <carpeta con los .woff2 originales de Fontsource>   (necesita fonttools y brotli)"""
import os, sys, glob
from fontTools.ttLib import TTFont
from fontTools.subset import Subsetter, Options
from fontTools.varLib.instancer import instantiateVariableFont
d, sal = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'assets')
latin = [*range(0x20, 0x7f), *range(0xa0, 0x180), 0x2010, 0x2011, 0x2013, 0x2014, 0x2018, 0x2019, 0x201a, 0x201c, 0x201d, 0x201e, 0x2022, 0x2026, 0x2039, 0x203a, 0x20ac, 0x2212, 0x2248, 0x2264, 0x2265]
def hacer(pat, nombre, ejes=None):
    f = TTFont(glob.glob(os.path.join(d, '**', pat), recursive=True)[0])
    for t in f['cmap'].tables:
        if 0x2d in t.cmap: t.cmap.setdefault(0x2011, t.cmap[0x2d])   # el guion que no parte la línea: es el mismo guion
    o = Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'liga', 'calt', 'mark', 'mkmk', 'ccmp', 'locl', 'tnum', 'swsh']; o.hinting = False
    s = Subsetter(o); s.populate(unicodes=latin); s.subset(f)
    if ejes: f = instantiateVariableFont(f, ejes)
    for n in list(f['name'].names):
        if n.nameID in (1, 3, 4, 6, 16): f['name'].setName('EnCicla ' + nombre.capitalize() if n.nameID != 6 else 'EnCicla-' + nombre, n.nameID, n.platformID, n.platEncID, n.langID)
    f.flavor = 'woff2'; r = os.path.join(sal, nombre + '.woff2'); f.save(r); print(nombre, os.path.getsize(r) // 1024, 'KB', len(f.getBestCmap()))
hacer('sansita-latin-800-normal.woff2', 'titulos')
hacer('sansita-swashed-latin-wght-normal.woff2', 'rotulo', dict(wght=800))
hacer('asap-latin-wght-normal.woff2', 'cuerpo', dict(wght=(400, 900)))
hacer('shantell-sans-latin-wght-normal.woff2', 'libreta', dict(wght=(400, 700)))
