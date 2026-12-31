package com.juanfeliperico.juegaencicla;

import android.app.PendingIntent;
import android.app.PictureInPictureParams;
import android.app.RemoteAction;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.graphics.drawable.Icon;
import android.os.Build;
import android.util.Rational;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.util.Arrays;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** «La rodada» fuera del juego: la notificación con botones y la ventana flotante. Lo llama src/js/99zz9c-rodada-ventanas.js. */
@CapacitorPlugin(name = "JERodada", permissions = { @Permission(alias = "avisos", strings = { "android.permission.POST_NOTIFICATIONS" }) })
public class RodadaPlugin extends Plugin {

    private static final String VENTANA = "com.juanfeliperico.juegaencicla.VENTANA";
    private BroadcastReceiver oye;

    @Override
    public void load() {
        oye = new BroadcastReceiver() {
            @Override
            public void onReceive(Context c, Intent i) {
                String k = i.getStringExtra("k");
                if ("salta".equals(k) || "timbra".equals(k)) avisar("app:accion", "{k:'" + k + "'}");
            }
        };
        ContextCompat.registerReceiver(getContext(), oye, new IntentFilter(VENTANA), ContextCompat.RECEIVER_NOT_EXPORTED);
    }

    @Override
    protected void handleOnDestroy() {
        if (oye != null) getContext().unregisterReceiver(oye);
        oye = null;
    }

    void avisar(String evento, String detalle) {
        getActivity().runOnUiThread(() -> getBridge().getWebView().evaluateJavascript("window.dispatchEvent(new CustomEvent('" + evento + "',{detail:" + detalle + "}))", null));
    }

    @PluginMethod
    public void permiso(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("avisos") != PermissionState.GRANTED) requestPermissionForAlias("avisos", call, "permisoDado");
        else responder(call);
    }

    @PermissionCallback
    private void permisoDado(PluginCall call) {
        responder(call);
    }

    private void responder(PluginCall call) {
        call.resolve(new JSObject().put("ok", RodadaAviso.permitido(getContext())));
    }

    /** El juego deja aquí cómo va: la estación, las mejoras y los textos en el idioma de quien juega. */
    @PluginMethod
    public void sincronizar(PluginCall call) {
        try {
            JSONObject e = new JSONObject(call.getString("estado", "{}"));
            JSONObject t = RodadaAviso.leer(getContext(), "turno");
            if (t.optDouble("m", 0) <= 0) t.put("i", e.optInt("i")).put("d", e.optDouble("d", 0)).put("racha", e.optInt("racha"));
            RodadaAviso.prefs(getContext()).edit().putString("estado", e.toString()).putString("turno", t.toString()).apply();
            if (!e.optBoolean("avisos")) RodadaAviso.quitar(getContext());
            call.resolve();
        } catch (JSONException x) {
            call.reject("estado");
        }
    }

    /** Lo que se rodó en la notificación, una sola vez. */
    @PluginMethod
    public void recoger(PluginCall call) {
        Context c = getContext();
        RodadaReglas r = RodadaAviso.cargar(c);
        JSObject out = new JSObject();
        if (r.ganados > 0) {
            try {
                JSONArray h = new JSONArray(), hs = RodadaAviso.leer(c, "estado").optJSONArray("hall");
                for (int i : r.hallazgos) if (hs != null && hs.optJSONArray(i) != null) h.put(hs.optJSONArray(i).optString(0));
                out.put("dato", new JSONObject().put("m", Math.round(r.ganados)).put("bien", r.bien).put("racha", r.mejorRacha).put("h", h).toString());
            } catch (JSONException x) {
                /* valores simples: no pasa */
            }
            r.entregar();
            RodadaAviso.guardar(c, r);
        }
        call.resolve(out);
    }

    /** La franja en una ventana flotante sobre las demás apps, con sus dos botones. */
    @PluginMethod
    public void flotar(PluginCall call) {
        if (Build.VERSION.SDK_INT < 26 || !getContext().getPackageManager().hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE)) {
            call.resolve(new JSObject().put("ok", false));
            return;
        }
        getActivity().runOnUiThread(() -> {
            boolean ok;
            try {
                PictureInPictureParams p = new PictureInPictureParams.Builder()
                    .setAspectRatio(new Rational(235, 100))
                    .setActions(Arrays.asList(accion("salta", "Saltar", R.drawable.rodada_salta, 1), accion("timbra", "Timbre", R.drawable.rodada_timbra, 2)))
                    .build();
                ok = getActivity().enterPictureInPictureMode(p);
            } catch (IllegalStateException | IllegalArgumentException e) {
                ok = false;
            }
            call.resolve(new JSObject().put("ok", ok));
        });
    }

    @androidx.annotation.RequiresApi(26)
    private RemoteAction accion(String k, String nombre, int icono, int n) {
        Intent i = new Intent(VENTANA).setPackage(getContext().getPackageName()).putExtra("k", k);
        PendingIntent p = PendingIntent.getBroadcast(getContext(), 30 + n, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        return new RemoteAction(Icon.createWithResource(getContext(), icono), nombre, nombre, p);
    }
}
