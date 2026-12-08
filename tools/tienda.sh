#!/usr/bin/env bash
# Hace el paquete para Google Play (AAB), SIN firmar: la variante «tienda» de app/android
# (com.heyteamsoftware.senoroscuroformulario), con el juego dentro y sin autoactualización.
#
# Uso:  bash tools/tienda.sh        y después, en PowerShell:  tools\firmar.ps1
# Para una versión nueva en la tienda: subir antes versionCode y versionName del canal «tienda» (app/android/app/build.gradle).
set -euo pipefail
cd "$(dirname "$0")/.."
export ANDROID_HOME="${ANDROID_HOME:-$LOCALAPPDATA/Android/Sdk}"
[ -x "${JAVA_HOME:-}/bin/java" ] || export JAVA_HOME="C:/Java/jdk-17.0.12+7"   # el de Android Studio puede estar a medias
bash tools/paquete.sh app/www "$(date +%Y%m%d%H%M%S)"      # sin actualiza.json: no mira ningún servidor
cd app
npx cap sync android
cd android
./gradlew bundleTiendaRelease -q "-Dorg.gradle.java.home=$JAVA_HOME"
mkdir -p ../apks && cp app/build/outputs/bundle/tiendaRelease/app-tienda-release.aab ../apks/SenorOscuro_tienda_sin_firmar.aab
ls -la ../apks/SenorOscuro_tienda_sin_firmar.aab
