#!/usr/bin/env bash
# Sube el juego (sala.html y lo que necesita para funcionar) al servidor de pruebas.
#
# Uso:  bash tools/desplegar.sh
#
# Los datos del servidor NO van en el repositorio (es público): se leen de tools/despliegue.env, que git ignora.
#   SERVIDOR=usuario@ip          CLAVE=/ruta/a/la/clave.key
#   CARPETA=/var/www/html/...    DIRECCION=https://dominio/carpeta/
# __VERSION__ (en sala.html) se cambia por la hora de la subida, para que el navegador no use dibujos ni datos antiguos
# de su caché. El paquete lo hace tools/paquete.sh (FUENTE=<carpeta> para publicar otra copia, p. ej. la del último
# commit), el mismo que lleva dentro el APK.
# Solo se sube lo que el juego carga: index.html (también como sala.html), contenido/*.js, juego/*.js, assets/iso (sin las
# vistas ni las copias de seguridad), assets/audio y assets/fuentes (la letra). Ni las hojas originales de Gemini ni las herramientas.
# Y la lista de archivos con sus huellas (app/manifiesto.json): con cada subida, la app de Android instalada se
# actualiza sola (ver tools/manifiesto.py y Actualizador.java).
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/despliegue.env
ssh_() { ssh -i "$CLAVE" -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=20 "$SERVIDOR" "$@"; }

VERSION=$(date +%Y%m%d%H%M%S)        # sello de esta subida: va en la dirección de cada archivo que carga sala.html
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
bash tools/paquete.sh "$TMP/www" "$VERSION"
ssh_ "mkdir -p '$CARPETA'"
# La lista se pone en app/ cuando ya están todos los archivos: la app la mira al abrirse y, si es más nueva que su
# copia, se baja lo que ha cambiado.
( cd "$TMP/www" && tar czf - * ) \
  | ssh_ "tar xzf - -C '$CARPETA' && cp '$CARPETA/index.html' '$CARPETA/sala.html' && mkdir -p '$CARPETA/app' && mv '$CARPETA/manifiesto.json' '$CARPETA/app/manifiesto.json' && chmod -R a+rX '$CARPETA' && du -sh '$CARPETA' | cut -f1"
echo "Desplegado en $DIRECCION (versión $VERSION)"
