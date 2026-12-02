#!/usr/bin/env bash
# Hace la app de Android (Capacitor, carpeta app/) con el juego dentro y, si hay un móvil conectado, la instala y la abre
# (o, si el móvil no deja instalar por USB, la deja en su carpeta de Descargas).
#
# Uso:  bash tools/android.sh            (compila e instala en el móvil conectado por USB)
#       bash tools/android.sh --solo-apk  (solo compila)
#
# Copia a app/www lo mismo que se sube al servidor (tools/paquete.sh: sala.html como index.html, con __VERSION__
# cambiado por la hora, el contenido, los dibujos, el audio, la letra y la lista de huellas) y la dirección del servidor.
# Con eso la app SE ACTUALIZA SOLA: cada vez que se despliega (tools/desplegar.sh), al abrirla se baja lo que ha
# cambiado y lo pone la siguiente vez que se abre (Actualizador.java). Reinstalar solo hace falta si cambia la parte
# de Android (app/android). FUENTE=<carpeta> empaqueta otra copia del juego (ver tools/paquete.sh).
# Luego `npx cap sync android` y gradle. El APK queda en app/android/app/build/outputs/apk/debug/app-debug.apk.
# Necesita el SDK de Android (en %LOCALAPPDATA%/Android/Sdk) y un JDK 17.
set -euo pipefail
cd "$(dirname "$0")/.."
SDK="${ANDROID_HOME:-$LOCALAPPDATA/Android/Sdk}"
export ANDROID_HOME="$SDK"
[ -n "${JAVA_HOME:-}" ] || export JAVA_HOME="C:/Java/jdk-17.0.12+7"
ADB="$SDK/platform-tools/adb.exe"
VERSION=$(date +%Y%m%d%H%M%S)

bash tools/paquete.sh app/www "$VERSION"                    # lo mismo que se sube al servidor, con su lista de huellas
# dónde mira la app si hay versión nueva: la dirección del servidor (de tools/despliegue.env, que no va al repositorio)
if [ -f tools/despliegue.env ]; then source tools/despliegue.env; printf '{"url": "%s"}' "$DIRECCION" > app/www/actualiza.json; fi
du -sh app/www | cut -f1

cd app
npx cap sync android
cd android
./gradlew assembleDebug -q
APK=app/build/outputs/apk/debug/app-debug.apk
ls -la "$APK"
[ "${1:-}" = "--solo-apk" ] && exit 0
export MSYS_NO_PATHCONV=1                # que Git Bash no convierta las rutas del móvil (/sdcard/...) en rutas de Windows
if "$ADB" install -r "$APK"; then
  "$ADB" shell monkey -p com.heyteamsoftware.senoroscuro -c android.intent.category.LAUNCHER 1 > /dev/null
  echo "Instalada y abierta en el móvil"
else                                     # el POCO (HyperOS) no deja instalar por USB: se deja en Descargas y se instala a mano
  "$ADB" push "$APK" /sdcard/Download/SenorOscuro.apk
  # que el móvil la vea (si no, el gestor de archivos no la enseña en Descargas) y abrirle el instalador
  "$ADB" shell content call --method scan_volume --uri content://media --arg external_primary > /dev/null
  ID=$("$ADB" shell content query --uri content://media/external/file --projection _id \
       --where "_display_name=\'SenorOscuro.apk\'" | sed -n 's/.*_id=\([0-9]*\).*/\1/p' | head -1)
  [ -n "$ID" ] && "$ADB" shell am start -a android.intent.action.VIEW -t application/vnd.android.package-archive \
       -d "content://media/external/file/$ID" --grant-read-uri-permission > /dev/null
  echo "No se pudo instalar por USB: está en Descargas del móvil (SenorOscuro.apk) y el instalador abierto en la pantalla"
fi
