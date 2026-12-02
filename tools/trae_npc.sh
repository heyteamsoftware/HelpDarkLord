#!/bin/bash
# Trae de Descargas las hojas de súbditos bajadas de Gemini (hk_<raza>_<clase>_<sexo>.png), las trocea con
# tools/npc.py (altura de su raza, revisión de fotogramas y manos) y las apunta en assets/raw/_importadas.txt.
# Uso: bash tools/trae_npc.sh humano_pastor_f [otra…]
cd "$(dirname "$0")/.."
for n in "$@"; do
  f="$HOME/Downloads/hk_$n.png"
  # el navegador de la app las guarda como <uuid>.tmp: se toma la más antigua de esas (se bajan en el orden dado)
  [ -f "$f" ] || f="$(ls -tr "$HOME"/Downloads/*.tmp 2>/dev/null | head -1)"
  [ -n "$f" ] && [ -f "$f" ] || { echo "$n: no está en Descargas"; continue; }
  mkdir -p "assets/raw/$n" && mv "$f" "assets/raw/$n/$n.png"
  python -P tools/npc.py "assets/raw/$n/$n.png" "$n" "${n%%_*}" 2>&1 | grep -v "^12 fotogramas en 3 filas: \[4, 4, 4\]"
  grep -q "^$n/" assets/raw/_importadas.txt || echo "$n/$n.png  <- Gemini (chat nuevo de /u/1 con el montaje de los 4 NPC; encargo de tools/gemini_npc.py), 12 fotogramas en 4x3, $(date +%F)" >> assets/raw/_importadas.txt
done
