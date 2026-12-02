#!/usr/bin/env bash
# Sube el juego (sala.html y lo que necesita para funcionar) al servidor de pruebas.
#
# Uso:  bash tools/desplegar.sh
#
# Los datos del servidor NO van en el repositorio (es público): se leen de tools/despliegue.env, que git ignora.
#   SERVIDOR=usuario@ip          CLAVE=/ruta/a/la/clave.key
#   CARPETA=/var/www/html/...    DIRECCION=https://dominio/carpeta/
# En el servidor, __VERSION__ (en sala.html) se cambia por la hora de la subida, para que el navegador no use
# dibujos ni datos antiguos de su caché.
# Solo se sube lo que el juego carga: sala.html (también como index.html), contenido/*.js, juego/*.js, assets/iso (sin las
# vistas ni las copias de seguridad), assets/audio y assets/fuentes (la letra). Ni las hojas originales de Gemini ni las herramientas.
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/despliegue.env
ssh_() { ssh -i "$CLAVE" -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=20 "$SERVIDOR" "$@"; }

VERSION=$(date +%Y%m%d%H%M%S)        # sello de esta subida: va en la dirección de cada archivo que carga sala.html
ssh_ "mkdir -p '$CARPETA'"
tar czf - --exclude='assets/iso/_*' --exclude='assets/iso/sala_v*' sala.html contenido/*.js juego/*.js assets/iso assets/audio assets/fuentes \
  | ssh_ "tar xzf - -C '$CARPETA' && sed -i 's/__VERSION__/$VERSION/g' '$CARPETA/sala.html' && cp '$CARPETA/sala.html' '$CARPETA/index.html' && chmod -R a+rX '$CARPETA' && du -sh '$CARPETA' | cut -f1"
echo "Desplegado en $DIRECCION"
