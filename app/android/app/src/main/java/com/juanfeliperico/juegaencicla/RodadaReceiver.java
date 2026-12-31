package com.juanfeliperico.juegaencicla;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import org.json.JSONException;
import org.json.JSONObject;

/** Un botón de la notificación de «La rodada»: resuelve el turno y la vuelve a mostrar. */
public class RodadaReceiver extends BroadcastReceiver {

    @Override
    public void onReceive(Context c, Intent i) {
        if (i == null || !RodadaAviso.ACCION.equals(i.getAction())) return;
        int boton = i.getIntExtra(RodadaAviso.BOTON, -1);
        if (boton < 0 || boton > 2) return;
        RodadaReglas r = RodadaAviso.cargar(c);
        if (i.getIntExtra("turno", -1) == r.turno) {
            r.responder(boton, System.currentTimeMillis());
            RodadaAviso.guardar(c, r);
            try {
                JSONObject u = new JSONObject().put("ok", r.acerto).put("veloz", r.veloz).put("hallo", r.hallo);
                RodadaAviso.prefs(c).edit().putString("ultimo", u.toString()).commit();
            } catch (JSONException e) {
                /* valores simples: no pasa */
            }
        }
        RodadaAviso.mostrar(c);
    }
}
