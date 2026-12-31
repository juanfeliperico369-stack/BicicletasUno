package com.juanfeliperico.juegaencicla;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.res.Resources;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Rect;
import android.os.Build;
import android.widget.RemoteViews;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import java.util.Calendar;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * La notificación de «La rodada»: el dibujo, los botones y lo que se guarda entre un toque y el siguiente. No hay servicio: cada
 * botón despierta la app un instante (RodadaReceiver), se resuelve el turno y se vuelve a mostrar. No suena ni vibra.
 */
public final class RodadaAviso {

    static final String CANAL = "rodada";
    static final int ID = 4101;
    static final String ACCION = "com.juanfeliperico.juegaencicla.RODADA";
    static final String BOTON = "boton";
    static final int CERRAR = 9;

    private static final int W = 240;
    private static final int H = 60;
    private static final int ESCALA = 4;

    private RodadaAviso() {}

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("rodada", Context.MODE_PRIVATE);
    }

    static JSONObject leer(Context c, String k) {
        try {
            return new JSONObject(prefs(c).getString(k, "{}"));
        } catch (JSONException e) {
            return new JSONObject();
        }
    }

    static boolean permitido(Context c) {
        boolean ok = Build.VERSION.SDK_INT < 33 || ContextCompat.checkSelfPermission(c, Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
        return ok && NotificationManagerCompat.from(c).areNotificationsEnabled();
    }

    /** Las reglas con lo que el juego dejó (estado) y lo que se ha rodado aquí (turno). */
    static RodadaReglas cargar(Context c) {
        JSONObject e = leer(c, "estado");
        JSONObject t = leer(c, "turno");
        RodadaReglas r = new RodadaReglas(System.nanoTime());
        r.estacion = t.optInt("i", e.optInt("i"));
        r.metros = t.optDouble("d", e.optDouble("d", 0));
        r.racha = t.optInt("racha", e.optInt("racha"));
        r.mejorRacha = t.optInt("mejor", 0);
        r.piernas = e.optInt("piernas");
        r.canasta = e.optInt("canasta");
        JSONArray tr = e.optJSONArray("tr");
        if (tr != null && tr.length() > 0) {
            r.tramos = new int[tr.length()];
            for (int i = 0; i < r.tramos.length; i++) r.tramos[i] = tr.optInt(i, 500);
        }
        JSONArray h = e.optJSONArray("hall");
        if (h != null) {
            r.rarezas = new int[h.length()];
            for (int i = 0; i < r.rarezas.length; i++) r.rarezas[i] = h.optJSONArray(i) == null ? 0 : h.optJSONArray(i).optInt(2);
        }
        r.ganados = t.optDouble("m", 0);
        r.bien = t.optInt("bien");
        JSONArray hs = t.optJSONArray("h");
        for (int i = 0; hs != null && i < hs.length(); i++) r.hallazgos.add(hs.optInt(i));
        r.via = t.optInt("via", RodadaReglas.LIBRE);
        r.figura = t.optInt("fig");
        r.desde = t.optLong("desde");
        r.turno = t.optInt("n");
        return r;
    }

    static void guardar(Context c, RodadaReglas r) {
        try {
            JSONObject t = new JSONObject();
            t.put("i", r.estacion).put("d", r.metros).put("racha", r.racha).put("mejor", r.mejorRacha).put("m", r.ganados).put("bien", r.bien);
            t.put("h", new JSONArray(r.hallazgos)).put("via", r.via).put("fig", r.figura).put("desde", r.desde).put("n", r.turno);
            prefs(c).edit().putString("turno", t.toString()).commit();
        } catch (JSONException e) {
            /* todos los valores son números: no pasa */
        }
    }

    private static String txt(JSONObject e, String k) {
        JSONObject t = e.optJSONObject("txt");
        return t == null ? k : t.optString(k, k);
    }

    @SuppressLint("MissingPermission")
    static void mostrar(Context c) {
        JSONObject e = leer(c, "estado");
        if (!e.optBoolean("avisos") || !permitido(c)) return;
        RodadaReglas r = cargar(c);
        if (r.turno == 0) {
            r.poner(0);
            guardar(c, r);
        }
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (Build.VERSION.SDK_INT >= 26 && nm.getNotificationChannel(CANAL) == null) {
            NotificationChannel ch = new NotificationChannel(CANAL, txt(e, "La rodada"), NotificationManager.IMPORTANCE_LOW);
            ch.setSound(null, null);
            ch.enableVibration(false);
            ch.setShowBadge(false);
            nm.createNotificationChannel(ch);
        }
        String[] via = { "Vía libre", "Empieza la loma", "Viene un hueco", "Hay un charco adelante", "Alguien va a cruzar", "Un perro en la vía", "" };
        JSONArray est = e.optJSONArray("est");
        String aqui = est == null ? "" : est.optString(r.estacion), sig = est == null ? "" : est.optString(r.siguiente());
        String titulo = r.via == RodadaReglas.ESTACION ? txt(e, "Llegaste a #").replace("#", aqui) : txt(e, via[r.via]);
        String paso = "";
        JSONObject u = leer(c, "ultimo");
        if (u.optInt("hallo", -1) >= 0 && e.optJSONArray("hall") != null && e.optJSONArray("hall").optJSONArray(u.optInt("hallo")) != null) {
            paso = txt(e, "Encontraste: #").replace("#", e.optJSONArray("hall").optJSONArray(u.optInt("hallo")).optString(1)) + " · ";
        } else if (u.has("ok")) {
            paso = u.optBoolean("ok") ? (u.optBoolean("veloz") ? txt(e, "¡A tiempo!") + " · " : "") : txt(e, "Vas despacio") + " · ";
        }
        int falta = Math.max(10, (int) Math.round((r.tramo() - r.metros) / 10) * 10);
        String sub = paso + txt(e, "Siguiente: #").replace("#", sig) + " · " + falta + " m" + (r.racha > 1 ? " · " + txt(e, "racha") + " " + r.racha : "");

        Bitmap escena = escena(c, r, e, u);
        RemoteViews chica = new RemoteViews(c.getPackageName(), R.layout.rodada_chica);
        chica.setTextViewText(R.id.rodada_titulo, titulo);
        chica.setTextViewText(R.id.rodada_sub, sub);
        chica.setImageViewBitmap(R.id.rodada_escena, recorte(escena));
        RemoteViews grande = new RemoteViews(c.getPackageName(), R.layout.rodada_grande);
        grande.setTextViewText(R.id.rodada_titulo, titulo);
        grande.setTextViewText(R.id.rodada_sub, sub);
        grande.setImageViewBitmap(R.id.rodada_escena, escena);
        grande.setContentDescription(R.id.rodada_escena, titulo);

        Intent abrir = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        NotificationCompat.Builder b = new NotificationCompat.Builder(c, CANAL)
            .setSmallIcon(R.drawable.rodada_icono)
            .setColor(0xFF5E9A1E)
            .setContentTitle(titulo)
            .setContentText(sub)
            .setCustomContentView(chica)
            .setCustomBigContentView(grande)
            .setStyle(new NotificationCompat.DecoratedCustomViewStyle())
            .setContentIntent(PendingIntent.getActivity(c, 0, abrir, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE))
            .setDeleteIntent(toque(c, CERRAR, r.turno))
            .setOnlyAlertOnce(true)
            .setSilent(true)
            .setShowWhen(false)
            .setCategory(Notification.CATEGORY_STATUS)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .addAction(0, txt(e, "Pedalear"), toque(c, RodadaReglas.PEDALEAR, r.turno))
            .addAction(0, txt(e, "Saltar"), toque(c, RodadaReglas.SALTAR, r.turno))
            .addAction(0, txt(e, "Timbre"), toque(c, RodadaReglas.TIMBRE, r.turno));
        NotificationManagerCompat.from(c).notify(ID, b.build());
    }

    static void quitar(Context c) {
        NotificationManagerCompat.from(c).cancel(ID);
    }

    /** Cada botón lleva el número del turno: un toque repetido sobre un aviso viejo no cuenta dos veces. */
    private static PendingIntent toque(Context c, int boton, int turno) {
        Intent i = new Intent(c, RodadaReceiver.class).setAction(ACCION).putExtra(BOTON, boton).putExtra("turno", turno);
        return PendingIntent.getBroadcast(c, 10 + boton, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /* ---------- el dibujo ---------- */
    private static Bitmap img(Context c, String n) {
        Resources rs = c.getResources();
        @SuppressLint("DiscouragedApi")
        int id = rs.getIdentifier(n, "drawable", c.getPackageName());
        BitmapFactory.Options o = new BitmapFactory.Options();
        o.inScaled = false;
        return id == 0 ? null : BitmapFactory.decodeResource(rs, id, o);
    }

    private static void pon(Canvas k, Bitmap b, int x, int y, int zoom) {
        if (b == null) return;
        Paint p = new Paint();
        p.setFilterBitmap(false);
        k.drawBitmap(b, null, new Rect(x * ESCALA, y * ESCALA, (x + b.getWidth() * zoom) * ESCALA, (y + b.getHeight() * zoom) * ESCALA), p);
    }

    private static Bitmap escena(Context c, RodadaReglas r, JSONObject e, JSONObject u) {
        int h = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
        String luz = h >= 6 && h < 17 ? "dia" : h >= 17 && h < 19 ? "tarde" : "noche";
        Bitmap b = Bitmap.createBitmap(W * ESCALA, H * ESCALA, Bitmap.Config.ARGB_8888);
        Canvas k = new Canvas(b);
        pon(k, img(c, "rodada_fondo_" + luz + "_" + Math.floorMod(r.turno, 3)), 0, 0, 1);
        int suelo = H - 5;
        boolean cerca = r.via == RodadaReglas.ESTACION;
        if (cerca) pon(k, img(c, "rodada_estacion"), 104, suelo - 34, 1);
        String[] cosa = { null, "rodada_loma", "rodada_hueco", "rodada_charco", "rodada_gente_" + r.figura, "rodada_perro", null };
        if (cosa[r.via] != null) pon(k, img(c, cosa[r.via]), 146, suelo - 29, 1);
        Bitmap bici = img(c, "rodada_bici_" + Math.floorMod(r.turno, 4));
        if (bici != null) pon(k, camiseta(bici, e.optString("camisa", "#7ab800")), cerca ? 78 : 88, suelo - 29, 1);
        int ha = u.optInt("hallo", -1);
        JSONArray hs = e.optJSONArray("hall");
        if (ha >= 0 && hs != null && hs.optJSONArray(ha) != null) {
            Paint p = new Paint();
            p.setColor(0xFFFDF7E6);
            p.setAntiAlias(true);
            k.drawRoundRect((W - 34) * ESCALA, 4 * ESCALA, (W - 4) * ESCALA, 34 * ESCALA, 5 * ESCALA, 5 * ESCALA, p);
            pon(k, img(c, "rodada_h_" + hs.optJSONArray(ha).optString(0)), W - 28, 10, 2);
        }
        return b;
    }

    /** La camiseta de cada quien: el magenta del dibujo se cambia por su color. */
    private static Bitmap camiseta(Bitmap b, String color) {
        int col;
        try {
            col = Color.parseColor(color);
        } catch (IllegalArgumentException x) {
            col = 0xFF7AB800;
        }
        Bitmap m = b.copy(Bitmap.Config.ARGB_8888, true);
        for (int y = 0; y < m.getHeight(); y++) for (int x = 0; x < m.getWidth(); x++) if (m.getPixel(x, y) == 0xFFFF00FF) m.setPixel(x, y, col);
        return m;
    }

    /** En la notificación plegada va solo lo que importa: el ciclista y lo que viene. */
    private static Bitmap recorte(Bitmap b) {
        return Bitmap.createBitmap(b, 84 * ESCALA, 12 * ESCALA, 96 * ESCALA, 48 * ESCALA);
    }
}
