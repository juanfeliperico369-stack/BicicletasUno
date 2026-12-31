/* =====================================================================
   LAS SEÑALES DEL VALLE, EN VECTOR
   Una sola fuente para todo lo que informa: qué vende un puesto, quién quiere conversar, dónde se juega. Cada señal es una lista de
   piezas [color, trazo SVG, alto] en una cuadrícula de 24 × 24 (solo M L H V C Q Z, en absoluto).
   - En el valle 3D (src/3d/hibrido.js) las piezas se vuelven volumen: se extruyen una vez, al abrir, y van en una malla por señal.
   - En el nivel de ahorro y en el plano se pintan con Path2D. Así una señal es la misma en todas partes.
   ===================================================================== */
const Signos = JE.signos = {
  /* un círculo con cuatro curvas, y un rectángulo de esquinas redondas */
  o(x, y, r) { const k = r * .5523; return `M${x} ${y - r}C${x + k} ${y - r} ${x + r} ${y - k} ${x + r} ${y}C${x + r} ${y + k} ${x + k} ${y + r} ${x} ${y + r}C${x - k} ${y + r} ${x - r} ${y + k} ${x - r} ${y}C${x - r} ${y - k} ${x - k} ${y - r} ${x} ${y - r}Z`; },
  r(x, y, w, h, q) { return `M${x + q} ${y}H${x + w - q}Q${x + w} ${y} ${x + w} ${y + q}V${y + h - q}Q${x + w} ${y + h} ${x + w - q} ${y + h}H${x + q}Q${x} ${y + h} ${x} ${y + h - q}V${y + q}Q${x} ${y} ${x + q} ${y}Z`; },
  L: null, _p: {},
  lista() {
    if (this.L) return this.L; const o = this.o, r = this.r, az = '#0a2342', cr = '#fff6df', placa = c => [[az, r(1, 1, 22, 22, 6), 1], [c, r(2.4, 2.4, 19.2, 19.2, 4.8), 1.5]];
    return (this.L = {
      jugos: [...placa('#ffc93c'), ['#e8582c', 'M12 7.2C17 6.4 19 10 18.300 13.800C17.500 18.400 13.200 20 10 18.900C6 17.500 5 13.400 6.700 10.400C7.900 8.300 9.700 7.500 12 7.200Z', 2.4], ['#4c9a3f', 'M12 7.600C12.300 4.900 15 3.600 18.300 4.400C17.500 7 15 8.500 12 7.600Z', 2.9], ['#ffd98a', 'M8.500 11.800C9.200 10.300 10.300 9.700 11.400 9.700C10 10.900 9.400 12.300 9.300 14.200C8.400 13.700 8.100 12.700 8.500 11.800Z', 2.8]],
      guarapo: [...placa('#9bd341'), [cr, 'M6.600 8H17.400L16.200 19.600H7.800Z', 2.4], ['#b5761f', 'M7.400 10.600H16.600L15.700 18.500H8.300Z', 2.8], [az, 'M12.600 10.600L14.700 3.600L16.100 4L14.100 10.600Z', 2.7], ['#ffe14a', o(8.4, 7.6, 2.6), 3]],
      arepas: [...placa('#e8582c'), ['#f3d9a0', o(12, 12.4, 7), 2.4], ['#7a4a1e', 'M7.200 9.200H16.800V10.500H7.200ZM6.600 12H17.400V13.300H6.600ZM7.200 14.800H16.800V16.100H7.200Z', 2.8], ['#ffc93c', 'M9 6.300H15L14 8.300H10Z', 3]],
      quiere: [[az, 'M4.500 2H19.500Q23 2 23 5.500V13.500Q23 17 19.500 17H12.500L6.500 22.500V17H4.500Q1 17 1 13.500V5.500Q1 2 4.500 2Z', 1.2], ['#ffc93c', 'M4.800 3.500H19.200Q21.500 3.500 21.500 5.800V13.200Q21.500 15.500 19.200 15.500H11.900L8 19.100V15.500H4.800Q2.500 15.500 2.500 13.200V5.800Q2.500 3.500 4.800 3.500Z', 1.8], [az, 'M10.600 5H13.400L12.900 10.600H11.100Z', 2.4], [az, o(12, 12.8, 1.4), 2.4]],
      charla: [[az, 'M4.500 2H19.500Q23 2 23 5.500V13.500Q23 17 19.500 17H12.500L6.500 22.500V17H4.500Q1 17 1 13.500V5.500Q1 2 4.500 2Z', 1.2], [cr, 'M4.800 3.500H19.200Q21.500 3.500 21.500 5.800V13.200Q21.500 15.500 19.200 15.500H11.900L8 19.100V15.500H4.800Q2.500 15.500 2.500 13.200V5.800Q2.500 3.500 4.800 3.500Z', 1.8], ['#d6409f', o(7.4, 9.5, 1.6) + o(12, 9.5, 1.6) + o(16.6, 9.5, 1.6), 2.4]],
      cancha: [[az, o(12, 12, 11), 1.2], [cr, o(12, 12, 9.6), 1.9], [az, 'M12 8L15.800 10.800L14.400 15.300H9.600L8.200 10.800ZM11 2.600H13V6L12 6.700L11 6ZM21 9.500L21.300 11.500L18 12L17.300 11ZM3 9.500L2.700 11.500L6 12L6.700 11ZM17.700 19.400L16 20.500L14.700 17.500L15.600 16.700ZM6.300 19.400L8 20.500L9.300 17.500L8.400 16.700Z', 2.4]],
      mirador: [...placa('#56c7ff'), [az, 'M5.200 8.200H9.600L10.600 10H13.400L14.400 8.200H18.800L20 16.200Q17.700 18.600 14.700 16.600L13.600 13H10.400L9.300 16.600Q6.300 18.600 4 16.200Z', 2.4], [cr, o(6.9, 14.6, 1.7) + o(17.1, 14.6, 1.7), 2.8]],
      radar: [...placa('#ffc93c'), [az, 'M5 8.500H8.500L10 6.500H14L15.500 8.500H19Q20 8.500 20 9.500V17Q20 18 19 18H5Q4 18 4 17V9.500Q4 8.500 5 8.500Z', 2.4], [cr, o(12, 13, 3.6), 2.8], ['#e8582c', o(12, 13, 1.7), 3.2]]
    });
  },
  trazos(id) { return this._p[id] || (this._p[id] = (this.lista()[id] || []).map(([c, d]) => [c, new Path2D(d)])); },
  /* la señal en un lienzo, con el centro en (x, y) y t de lado */
  dib(c, id, x, y, t) { const k = t / 24; c.save(); c.translate(x - t / 2, y - t / 2); c.scale(k, k); for (const [col, p] of this.trazos(id)) { c.fillStyle = col; c.fill(p); } c.restore(); }
};
