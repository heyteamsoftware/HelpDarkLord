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
[ -x "${JAVA_HOME:-}/bin/java" ] || export JAVA_HOME="C:/Java/jdk-17.0.12+7"   # el de Android Studio puede estar a medias
ADB="$SDK/platform-tools/adb.exe"
VERSION=$(date +%Y%m%d%H%M%S)

bash tools/paquete.sh app/www "$VERSION"                    # lo mismo que se sube al servidor, con su lista de huellas
# dónde mira la app si hay versión nueva: la dirección del servidor (de tools/despliegue.env, que no va al repositorio)
if [ -f tools/despliegue.env ]; then source tools/despliegue.env; printf '{"url": "%s"}' "$DIRECCION" > app/www/actualiza.json; fi
du -sh app/www | cut -f1

# CADA APK, SU VERSIÓN CON NOMBRE DE CRIATURA (usuario, 03-12-2026: «llama a cada apk por un nombre diferente de
# versión, con nombres de criaturas»): 1 Aracne, 2 Basilisco… por orden alfabético (tools/criaturas.txt; al acabarse,
# vuelta a empezar). El número va en tools/apk_numero y el nombre, en la versión de la app (versionName: lo que se ve
# en Ajustes > Aplicaciones) y en el archivo, que se deja también en el Escritorio. versionCode = el número del APK:
# así la app instalada sabe si el que hay en el servidor es más nuevo (el APK se sube con tools/subir_apk.sh y la app lo
# ofrece en Opciones; ver Actualizador.java). El juego en sí se actualiza solo, sin APK.
NUM=$(( $(cat tools/apk_numero 2>/dev/null || echo 0) + 1 ))
CRIATURA=$(grep -v '^$' tools/criaturas.txt | sed -n "$(( (NUM - 1) % $(grep -vc '^$' tools/criaturas.txt) + 1 ))p" | tr -d '\r')
NOMBRE="SenorOscuro_${NUM}_${CRIATURA}.apk"
python -P - "$NUM $CRIATURA" <<'PY'
import re, sys
p = "app/android/app/build.gradle"
s = open(p, encoding="utf-8", newline="").read()
s = re.sub(r'versionName "[^"]*"', 'versionName "%s"' % sys.argv[1], s, count=1)
s = re.sub(r'versionCode \d+', 'versionCode %s' % sys.argv[1].split()[0], s, count=1)
open(p, "w", encoding="utf-8", newline="").write(s)
PY

cd app
npx cap sync android
cd android
./gradlew assemblePruebasDebug -q "-Dorg.gradle.java.home=$JAVA_HOME"
APK=app/build/outputs/apk/pruebas/debug/app-pruebas-debug.apk
ls -la "$APK"
APK="$(pwd -W)/$APK"                          # con la ruta entera: se vuelve a la raíz
cd ../..
echo "$NUM" > tools/apk_numero
mkdir -p app/apks && cp "$APK" "app/apks/$NOMBRE"   # (ignorados por git)
[ -d "$HOME/Desktop" ] && cp "$APK" "$HOME/Desktop/$NOMBRE" && echo "En el Escritorio: $NOMBRE"
# a la vez se sube al servidor, para que el APK llegue también por la propia app (y ya tiene el instalador la app que lo trae)
[ -f tools/despliegue.env ] && bash tools/subir_apk.sh "$APK" "$NUM" "$NUM $CRIATURA" || echo "(sin subir el APK al servidor)"
[ "${1:-}" = "--solo-apk" ] && exit 0
export MSYS_NO_PATHCONV=1                # que Git Bash no convierta las rutas del móvil (/sdcard/...) en rutas de Windows
if "$ADB" install -r "$APK"; then
  "$ADB" shell monkey -p com.heyteamsoftware.senoroscuro -c android.intent.category.LAUNCHER 1 > /dev/null
  echo "Instalada y abierta en el móvil"
else                                     # el POCO (HyperOS) no deja instalar por USB: se deja en Descargas y se instala a mano
  "$ADB" push "$APK" /sdcard/Download/$NOMBRE
  # que el móvil la vea (si no, el gestor de archivos no la enseña en Descargas) y abrirle el instalador
  "$ADB" shell content call --method scan_volume --uri content://media --arg external_primary > /dev/null
  ID=$("$ADB" shell content query --uri content://media/external/file --projection _id \
       --where "_display_name=\'$NOMBRE\'" | sed -n 's/.*_id=\([0-9]*\).*/\1/p' | head -1)
  [ -n "$ID" ] && "$ADB" shell am start -a android.intent.action.VIEW -t application/vnd.android.package-archive \
       -d "content://media/external/file/$ID" --grant-read-uri-permission > /dev/null
  echo "No se pudo instalar por USB: está en Descargas del móvil ($NOMBRE) y el instalador abierto en la pantalla"
fi
