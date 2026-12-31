package com.juanfeliperico.juegaencicla;

import static org.junit.Assert.*;

import org.junit.Test;

/** Las reglas de La rodada en las notificaciones. */
public class RodadaReglasTest {

    private RodadaReglas nueva() {
        RodadaReglas r = new RodadaReglas(7);
        r.tramos = new int[] { 400, 500, 600 };
        r.rarezas = new int[] { 0, 0, 1, 2, 3 };
        r.poner(1000);
        return r;
    }

    @Test
    public void acertarSumaYFallarCortaLaRacha() {
        RodadaReglas r = nueva();
        r.responder(RodadaReglas.respuesta(r.via), 2000);
        assertTrue(r.acerto && r.veloz);
        assertEquals(1, r.racha);
        double m = r.ganados;
        r.responder((RodadaReglas.respuesta(r.via) + 1) % 3, 9000);
        assertFalse(r.acerto);
        assertEquals(0, r.racha);
        assertEquals(m + 20, r.ganados, 1e-6);
    }

    @Test
    public void recorreLasEstacionesYDaLaVuelta() {
        RodadaReglas r = nueva();
        int llegadas = 0;
        long t = 1000;
        for (int i = 0; i < 200; i++) {
            r.responder(RodadaReglas.respuesta(r.via), t += 5000);
            if (r.llego >= 0) {
                llegadas++;
                assertEquals(RodadaReglas.ESTACION, r.via);
            }
            assertTrue(r.metros < r.tramo());
        }
        assertTrue("llegadas " + llegadas, llegadas > 6);
        assertTrue(r.hallazgos.size() > 3 && r.hallazgos.size() <= RodadaReglas.TOPE_HALLAZGOS);
    }

    @Test
    public void tieneTopeYSeEntregaUnaVez() {
        RodadaReglas r = nueva();
        for (int i = 0; i < 3000; i++) r.responder(RodadaReglas.respuesta(r.via), 1000 + i * 100L);
        assertEquals(RodadaReglas.TOPE_M, r.ganados, 1e-6);
        r.entregar();
        assertEquals(0, r.ganados, 0);
        assertTrue(r.hallazgos.isEmpty());
    }

    @Test
    public void noRepiteLoMismoDosVecesSeguidas() {
        RodadaReglas r = nueva();
        for (int i = 0; i < 300; i++) {
            int antes = r.via;
            r.poner(i);
            assertNotEquals(antes, r.via);
        }
    }
}
