#!/usr/bin/env bash
# Prepara el juego tal como se publica: lo que sube tools/desplegar.sh al servidor y lo que lleva dentro el APK
# (tools/android.sh). Así los dos son idénticos archivo a archivo, y la app puede actualizarse sola bajando del
# servidor solo lo que ha cambiado (ver tools/manifiesto.py y Actualizador.java).
#
# Uso:  bash tools/paquete.sh <carpeta> <versión>
#   Deja en <carpeta>: index.html (sala.html con __VERSION__ cambiado por la versión), contenido/*.js, juego/*.js,
#   assets/iso (sin las vistas ni las copias), assets/audio, assets/fuentes y manifiesto.json (la lista con huellas).
#   FUENTE=<otra carpeta> lo saca de ahí en vez del repositorio (p. ej. de un `git archive`, para publicar lo del
#   último commit aunque haya cambios a medias).
set -euo pipefail
cd "$(dirname "$0")/.."
RAIZ=$(pwd)
D="$1"; V="$2"
case "$D" in /*|?:*) ;; *) D="$RAIZ/$D" ;; esac
rm -rf "$D" && mkdir -p "$D"
( cd "${FUENTE:-$RAIZ}" && tar cf - --exclude='assets/iso/_*' --exclude='assets/iso/sala_v*' sala.html contenido/*.js juego/*.js assets/iso assets/audio assets/fuentes ) | tar xf - -C "$D"
sed "s/__VERSION__/$V/g" "$D/sala.html" > "$D/index.html" && rm "$D/sala.html"
python -P "$RAIZ/tools/manifiesto.py" "$D" "$V"
