package com.heyteamsoftware.senoroscuro;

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

    @PluginMethod
    public void salir(PluginCall call) {
        call.resolve();
        getActivity().runOnUiThread(() -> getActivity().finishAndRemoveTask());
    }
}
