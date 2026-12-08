package com.heyteamsoftware.senoroscuro;

import android.app.Activity;
import android.content.Intent;
import android.os.Build;
import android.view.DisplayCutout;
import android.view.WindowInsets;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Lo que el juego le pide a la app (sala.html, window.Capacitor.registerPlugin("HeyKing")):
 *  hueco()  cuánto tapa la cámara por arriba, en píxeles CSS (la barra de arriba se pone justo debajo)
 *  salir()  cerrar el juego (la ✕ de la barra)
 *  version()       la versión del APK, la del juego y la nueva que espera, si hay (Actualizador.estado)
 *  buscaVersion()  mirar ya en el servidor si hay versión nueva y responder lo mismo que version()
 *  instalaApk()    bajar el APK nuevo del servidor y abrir el instalador de Android (Actualizador.instalaApk)
 *  reinicia()      cerrar y volver a abrir la app, para poner la versión nueva (solo desde el menú: no hay día a medias)
 */
@CapacitorPlugin(name = "HeyKing")
public class HeyKingPlugin extends Plugin {
    @PluginMethod
    public void hueco(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            float px = 0;
            WindowInsets w = getActivity().getWindow().getDecorView().getRootWindowInsets();
            if (w != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                DisplayCutout c = w.getDisplayCutout();
                if (c != null) px = c.getSafeInsetTop() / getActivity().getResources().getDisplayMetrics().density;
            }
            JSObject r = new JSObject();
            r.put("px", px);
            call.resolve(r);
        });
    }

    private Actualizador actualizador() {
        Activity a = getActivity();
        return a instanceof MainActivity ? ((MainActivity) a).actualizador : null;
    }

    @PluginMethod
    public void version(PluginCall call) {
        if (BuildConfig.TIENDA) {            // la de Google Play: solo su versión; el juego esconde «Buscar versión nueva»
            JSObject r = new JSObject();
            r.put("tienda", true);
            r.put("apk", BuildConfig.VERSION_NAME);
            call.resolve(r);
            return;
        }
        Actualizador u = actualizador();
        if (u == null) { call.reject("sin actualizador"); return; }
        call.resolve(u.estado());
    }

    @PluginMethod
    public void buscaVersion(PluginCall call) {
        Actualizador u = actualizador();
        if (u == null) { call.reject("sin actualizador"); return; }
        u.buscaYa(() -> call.resolve(u.estado()));
    }

    @PluginMethod
    public void instalaApk(PluginCall call) {
        Actualizador u = actualizador();
        if (u == null) { call.reject("sin actualizador"); return; }
        u.instalaApk(call);
    }

    @PluginMethod
    public void reinicia(PluginCall call) {
        call.resolve();
        Activity a = getActivity();
        a.runOnUiThread(() -> {
            Intent i = a.getPackageManager().getLaunchIntentForPackage(a.getPackageName());
            if (i == null || i.getComponent() == null) return;
            a.startActivity(Intent.makeRestartActivityTask(i.getComponent()));
            Runtime.getRuntime().exit(0);                 // al abrirse de nuevo, Actualizador.elige pone la bajada
        });
    }

    @PluginMethod
    public void salir(PluginCall call) {
        call.resolve();
        getActivity().runOnUiThread(() -> getActivity().finishAndRemoveTask());
    }
}
