#!/usr/bin/env bash
# Sube un APK al servidor para que la app instalada lo ofrezca en Opciones («¡Instalar el APK nuevo!»; Actualizador.java).
#
# Uso:  bash tools/subir_apk.sh <apk> <número> "<nombre>"      (lo llama tools/android.sh)
#
# Deja en <CARPETA>/app/ el APK (SenorOscuro.apk) y apk.json ({codigo, nombre, archivo}): el código es el versionCode del
# APK (= su número), y la app solo lo ofrece si es mayor que el suyo. Primero se sube el APK con otro nombre y se
# renombra, y apk.json va el último: así nadie ve un apk.json que apunte a un APK a medias. Solo toca <CARPETA>/app/.
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/despliegue.env
APK="$1"; NUM="$2"; NOMBRE="$3"
OPC=(-i "$CLAVE" -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=20)
ssh "${OPC[@]}" "$SERVIDOR" "mkdir -p '$CARPETA/app'"
scp "${OPC[@]}" -q "$APK" "$SERVIDOR:$CARPETA/app/SenorOscuro.apk.tmp"
printf '{"codigo": %s, "nombre": "%s", "archivo": "SenorOscuro.apk"}' "$NUM" "$NOMBRE" \
  | ssh "${OPC[@]}" "$SERVIDOR" "cd '$CARPETA/app' && mv SenorOscuro.apk.tmp SenorOscuro.apk && cat > apk.json.tmp && mv apk.json.tmp apk.json && chmod a+r SenorOscuro.apk apk.json"
echo "APK $NOMBRE subido al servidor: la app lo ofrece en Opciones"
