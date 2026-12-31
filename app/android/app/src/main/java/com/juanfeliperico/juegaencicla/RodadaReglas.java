package com.juanfeliperico.juegaencicla;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

/**
 * Las reglas de «La rodada» en las notificaciones: por turnos, sin nada corriendo en segundo plano. Cada aviso muestra lo que viene
 * en la vía y se responde con uno de tres botones. Acertar suma metros y racha; responder pronto suma más. Sin Android adentro,
 * para poder probarla en cualquier computador (RodadaReglasTest).
 */
public class RodadaReglas {

    public static final int PEDALEAR = 0;
    public static final int SALTAR = 1;
    public static final int TIMBRE = 2;

    public static final int LIBRE = 0;
    public static final int LOMA = 1;
    public static final int HUECO = 2;
    public static final int CHARCO = 3;
    public static final int GENTE = 4;
    public static final int PERRO = 5;
    public static final int ESTACION = 6;

    /** hasta aquí se acumula sin abrir el juego (es lo que el juego acepta de una vez) */
    public static final int TOPE_M = 60000;
    public static final int TOPE_HALLAZGOS = 60;

    /* lo que se comparte con el juego */
    public int estacion;
    public double metros;
    public int racha;
    public int mejorRacha;
    public int piernas;
    public int canasta;
    public int[] tramos = { 500 };
    public int hallazgosDistintos = 16;
    public int[] rarezas = {};

    /* lo ganado desde la última vez que se abrió el juego */
    public double ganados;
    public int bien;
    public final List<Integer> hallazgos = new ArrayList<>();

    /* el turno */
    public int via = LIBRE;
    public int figura;
    public long desde;
    public int turno;

    /* lo que pasó en la última respuesta */
    public boolean acerto;
    public boolean veloz;
    public int llego = -1;
    public int hallo = -1;

    private final Random azar;

    public RodadaReglas(long semilla) {
        azar = new Random(semilla);
    }

    public static int respuesta(int via) {
        switch (via) {
            case HUECO:
            case CHARCO:
                return SALTAR;
            case GENTE:
            case PERRO:
                return TIMBRE;
            default:
                return PEDALEAR;
        }
    }

    public int tramo() {
        return Math.max(100, tramos[Math.floorMod(estacion, tramos.length)]);
    }

    public int siguiente() {
        return (estacion + 1) % tramos.length;
    }

    /** Responde el turno con un botón. Lo que se ganó queda en ganados, bien y hallazgos. */
    public void responder(int boton, long ahora) {
        acerto = boton == respuesta(via);
        veloz = acerto && desde > 0 && ahora - desde < 3500;
        llego = -1;
        hallo = -1;
        double m;
        if (acerto) {
            racha++;
            bien++;
            mejorRacha = Math.max(mejorRacha, racha);
            m = (veloz ? 85 : 60) * (1 + 0.05 * Math.min(10, racha)) * (1 + 0.09 * piernas);
        } else {
            racha = 0;
            m = 20;
        }
        m = Math.min(m, Math.max(0, TOPE_M - ganados));
        ganados += m;
        metros += m;
        while (metros >= tramo()) {
            metros -= tramo();
            estacion = siguiente();
            llego = estacion;
        }
        if (acerto && rarezas.length > 0 && hallazgos.size() < TOPE_HALLAZGOS && azar.nextDouble() < 0.09 * (1 + 0.1 * canasta)) {
            hallo = sortear();
            hallazgos.add(hallo);
        }
        poner(ahora);
    }

    /** Lo que viene en la vía: nunca dos veces lo mismo seguido; después de llegar, la estación. */
    public void poner(long ahora) {
        int antes = via;
        if (llego >= 0) {
            via = ESTACION;
        } else {
            int[] bolsa = { LIBRE, LOMA, HUECO, HUECO, CHARCO, GENTE, GENTE, PERRO };
            do {
                via = bolsa[azar.nextInt(bolsa.length)];
            } while (via == antes);
        }
        figura = azar.nextInt(3);
        turno++;
        desde = ahora;
    }

    private int sortear() {
        double[] peso = { 70, 22, 7, 1 };
        double total = 0;
        for (int i = 0; i < 4; i++) {
            if (i > 0) peso[i] *= 1 + 0.12 * canasta;
            total += peso[i];
        }
        double x = azar.nextDouble() * total;
        int r = 0;
        while (r < 3 && x >= peso[r]) x -= peso[r++];
        List<Integer> de = new ArrayList<>();
        for (int i = 0; i < rarezas.length; i++) if (rarezas[i] == r) de.add(i);
        return de.isEmpty() ? azar.nextInt(rarezas.length) : de.get(azar.nextInt(de.size()));
    }

    /** El juego ya tomó lo ganado. */
    public void entregar() {
        ganados = 0;
        bien = 0;
        hallazgos.clear();
    }
}
