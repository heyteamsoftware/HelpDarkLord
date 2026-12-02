package com.heyteamsoftware.senoroscuro;

import android.app.Activity;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.SystemClock;
import android.util.Log;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Iterator;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * EL JUEGO SE ACTUALIZA SOLO, sin reinstalar el APK (usuario, 02-12-2026).
 *
 * El APK lleva dentro una copia del juego (assets/public) con su lista de archivos y huellas (manifiesto.json, de
 * tools/manifiesto.py) y la dirección del servidor (actualiza.json). Cada vez que se despliega (tools/desplegar.sh), el
 * servidor publica la lista nueva en <dirección>/app/manifiesto.json. Al abrir la app (y al volver a ella, como mucho
 * cada CADA ms) se mira esa lista y, si es más nueva:
 *   1. se arma la versión nueva en files/juego/<versión>: lo que no ha cambiado se copia de la copia actual y lo que
 *      ha cambiado se baja del servidor (comprobando su huella), así que cada subida solo baja unos pocos archivos;
 *   2. se apunta como la buena y se avisa con un mensaje.
 * La siguiente vez que se abre la app (elige, antes de arrancar Capacitor), Capacitor sirve el juego desde esa carpeta
 * (serverBasePath) en vez de desde el APK. No se cambia en mitad de una partida: se perdería el día a medias.
 * Las partidas no se tocan: el juego sigue en la misma dirección (https://localhost) y su localStorage es el mismo.
 * Si se instala un APK más nuevo que lo bajado, manda el APK y lo bajado se borra. Sin red, no pasa nada.
 */
final class Actualizador {
    private static final String TAG = "HeyKing";
    private static final String PREFS = "HeyKingActualiza", CARPETA = "carpeta";
    private static final String CAP_PREFS = "CapWebViewSettings", CAP_RUTA = "serverBasePath";   // los de com.getcapacitor.plugin.WebView
    private static final long CADA = 20 * 60 * 1000;    // ms entre una consulta al servidor y la siguiente
    private static String enUso = "";                    // la carpeta que está sirviendo el juego ahora ("" = la del APK)

    private final Activity actividad;
    private final AtomicBoolean ocupado = new AtomicBoolean(false);
    private long ultima = -CADA;

    Actualizador(Activity a) { actividad = a; }

    /** Antes de arrancar Capacitor: qué copia del juego se abre (la bajada, si es más nueva que la del APK). */
    static void elige(Context c) {
        String delApk = version(asset(c, "public/manifiesto.json"));
        SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String carpeta = p.getString(CARPETA, null), usar = "";
        if (carpeta != null) {
            File f = new File(carpeta);
            String v = version(archivo(new File(f, "manifiesto.json")));
            if (v != null && (delApk == null || v.compareTo(delApk) > 0)) usar = f.getAbsolutePath();
            else p.edit().remove(CARPETA).commit();
        }
        c.getSharedPreferences(CAP_PREFS, Context.MODE_PRIVATE).edit().putString(CAP_RUTA, usar).commit();
        enUso = usar;
        File[] viejas = new File(c.getFilesDir(), "juego").listFiles();   // las demás copias (y las que se quedaron a medias), fuera
        if (viejas != null) for (File f : viejas) if (!f.getAbsolutePath().equals(usar)) borra(f);
        Log.i(TAG, "juego: " + (usar.isEmpty() ? "el del APK " + delApk : usar));
    }

    /** Mira en segundo plano si hay versión nueva (no más de una vez cada CADA ms). */
    void busca() {
        long ahora = SystemClock.elapsedRealtime();
        if (ahora - ultima < CADA || !ocupado.compareAndSet(false, true)) return;
        ultima = ahora;
        new Thread(() -> {
            try { actualiza(); } catch (Exception e) { Log.w(TAG, "sin actualizar: " + e); } finally { ocupado.set(false); }
        }, "actualizador").start();
    }

    private void actualiza() throws Exception {
        String conf = asset(actividad, "public/actualiza.json");
        if (conf == null) return;
        String url = new JSONObject(conf).optString("url", "");
        if (url.isEmpty()) return;
        if (!url.endsWith("/")) url += "/";
        SharedPreferences p = actividad.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String guardada = p.getString(CARPETA, null);
        File actual = guardada != null && new File(guardada, "manifiesto.json").isFile() ? new File(guardada) : null;   // la más nueva que hay (puesta o por poner)
        JSONObject local = new JSONObject(actual != null ? archivo(new File(actual, "manifiesto.json")) : asset(actividad, "public/manifiesto.json"));
        String textoRemoto = texto(url + "app/manifiesto.json?t=" + System.currentTimeMillis());
        JSONObject remoto = new JSONObject(textoRemoto);
        String v = remoto.getString("version");
        if (!v.matches("[0-9]{8,20}") || v.compareTo(local.getString("version")) <= 0) return;   // ya la tenemos

        File raiz = new File(actividad.getFilesDir(), "juego"), nueva = new File(raiz, v + ".tmp");
        borra(nueva);
        String base = nueva.getCanonicalPath() + File.separator;
        JSONObject quiere = remoto.getJSONObject("archivos"), tiene = local.getJSONObject("archivos");
        int bajados = 0;
        for (Iterator<String> it = quiere.keys(); it.hasNext(); ) {
            String ruta = it.next(), huella = quiere.getString(ruta);
            File destino = new File(nueva, ruta);
            if (ruta.startsWith("/") || ruta.contains("..") || ruta.contains("\\") || !destino.getCanonicalPath().startsWith(base))
                throw new IOException("ruta rara: " + ruta);
            destino.getParentFile().mkdirs();
            if (huella.equals(tiene.optString(ruta, null))) {          // no ha cambiado: de la copia que hay
                try (InputStream in = actual != null ? new FileInputStream(new File(actual, ruta)) : actividad.getAssets().open("public/" + ruta);
                     OutputStream out = new FileOutputStream(destino)) { copia(in, out); }
            } else {                                                   // nuevo o cambiado: del servidor
                baja(url + codifica(ruta) + "?v=" + v, destino);
                if (!huella.equals(sha1(destino))) throw new IOException("huella distinta: " + ruta);
                bajados++;
            }
        }
        try (OutputStream out = new FileOutputStream(new File(nueva, "manifiesto.json"))) { out.write(textoRemoto.getBytes(StandardCharsets.UTF_8)); }
        File lista = new File(raiz, v);
        borra(lista);
        if (!nueva.renameTo(lista)) throw new IOException("no se pudo dejar en " + lista);
        p.edit().putString(CARPETA, lista.getAbsolutePath()).commit();
        if (actual != null && !actual.getAbsolutePath().equals(enUso)) borra(actual);   // la que se bajó antes y no llegó a ponerse
        Log.i(TAG, "versión " + v + " lista (" + bajados + " archivos bajados)");
        actividad.runOnUiThread(() -> Toast.makeText(actividad,
            "El escriba trae formularios nuevos: el juego se actualizará la próxima vez que lo abras", Toast.LENGTH_LONG).show());
    }

    // --- utilidades ---
    private static String version(String manifiesto) {
        try { return manifiesto == null ? null : new JSONObject(manifiesto).getString("version"); } catch (Exception e) { return null; }
    }

    private static String asset(Context c, String ruta) {
        try (InputStream in = c.getAssets().open(ruta)) { return lee(in); } catch (IOException e) { return null; }
    }

    private static String archivo(File f) {
        try (InputStream in = new FileInputStream(f)) { return lee(in); } catch (IOException e) { return null; }
    }

    private static String lee(InputStream in) throws IOException {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        copia(in, b);
        return b.toString("UTF-8");
    }

    private static void copia(InputStream in, OutputStream out) throws IOException {
        byte[] buf = new byte[64 * 1024];
        for (int n; (n = in.read(buf)) > 0; ) out.write(buf, 0, n);
    }

    private static HttpURLConnection abre(String url) throws IOException {
        HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
        h.setConnectTimeout(10000); h.setReadTimeout(20000); h.setUseCaches(false);
        if (h.getResponseCode() != 200) { h.disconnect(); throw new IOException(h.getResponseCode() + " " + url); }
        return h;
    }

    private static String texto(String url) throws IOException {
        HttpURLConnection h = abre(url);
        try (InputStream in = h.getInputStream()) { return lee(in); } finally { h.disconnect(); }
    }

    private static void baja(String url, File destino) throws IOException {
        HttpURLConnection h = abre(url);
        try (InputStream in = h.getInputStream(); OutputStream out = new FileOutputStream(destino)) { copia(in, out); } finally { h.disconnect(); }
    }

    private static String codifica(String ruta) throws IOException {
        StringBuilder s = new StringBuilder();
        for (String trozo : ruta.split("/")) s.append(s.length() > 0 ? "/" : "").append(URLEncoder.encode(trozo, "UTF-8").replace("+", "%20"));
        return s.toString();
    }

    private static String sha1(File f) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-1");
        try (InputStream in = new FileInputStream(f)) {
            byte[] buf = new byte[64 * 1024];
            for (int n; (n = in.read(buf)) > 0; ) md.update(buf, 0, n);
        }
        StringBuilder s = new StringBuilder();
        for (byte b : md.digest()) s.append(String.format("%02x", b));
        return s.toString();
    }

    private static void borra(File f) {
        File[] hijos = f.listFiles();
        if (hijos != null) for (File h : hijos) borra(h);
        f.delete();
    }
}
