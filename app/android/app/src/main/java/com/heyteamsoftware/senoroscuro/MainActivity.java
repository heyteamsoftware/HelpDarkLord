package com.heyteamsoftware.senoroscuro;

import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;

import androidx.activity.OnBackPressedCallback;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

/**
 * Señor Oscuro: el juego (index.html) a pantalla completa, sin barras, y con la pantalla siempre encendida mientras se juega.
 * El gesto de «atrás» no hace nada (cerraría la app y el día a medias no se guarda); para salir, el de ir a inicio.
 * Al irse a otra app se avisa al juego («hk-pausa») para que calle la música y las voces, y al volver («hk-sigue»).
 */
public class MainActivity extends BridgeActivity {
    Actualizador actualizador;              // (el plugin lo usa para la versión de Opciones)

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(HeyKingPlugin.class);    // la cámara de arriba y cerrar el juego (ver HeyKingPlugin)
        if (!BuildConfig.TIENDA) Actualizador.elige(this);   // el juego bajado del servidor, si es más nuevo que el del APK (ver Actualizador)
        super.onCreate(savedInstanceState);
        if (!BuildConfig.TIENDA) actualizador = new Actualizador(this);   // en la de Google Play solo actualiza la tienda
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        pantallaCompleta();
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() { }
        });
    }

    @Override
    public void onPause() {
        super.onPause();
        avisa("hk-pausa");
        if (getBridge() != null && getBridge().getWebView() != null) {      // y el navegador de dentro se para del todo (temporizadores y audio), por si el aviso llega tarde
            android.webkit.WebView w = getBridge().getWebView();
            w.postDelayed(() -> { w.onPause(); w.pauseTimers(); }, 400);
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        if (getBridge() != null && getBridge().getWebView() != null) { getBridge().getWebView().resumeTimers(); getBridge().getWebView().onResume(); }
        avisa("hk-sigue");
        if (actualizador != null) actualizador.busca();   // ¿hay versión nueva en el servidor? (en segundo plano)
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) pantallaCompleta();       // al volver de otra app o tras sacar las barras con el dedo
    }

    void avisa(String evento) {
        if (getBridge() != null && getBridge().getWebView() != null)
            getBridge().getWebView().post(() -> getBridge().getWebView().evaluateJavascript("dispatchEvent(new Event('" + evento + "'))", null));
    }

    private void pantallaCompleta() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {   // el juego llega hasta arriba, también junto a la cámara
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.hide(WindowInsetsCompat.Type.systemBars());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }
}
