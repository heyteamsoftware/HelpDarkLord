"""Pixela una hoja de sprites de Gemini (fondo magenta) y la añade a assets/iso/sprites.js.

Uso:  python -P tools/hoja.py <archivo en assets/raw> <nombre> <alto> [ancla] [colores] [fotogramas] [borde] [igualar]
        alto        altura final en píxeles del primer fotograma elegido
        ancla       "abajo" (por defecto: alinea por la base), "arriba" (por cabeza y torso) o "caja" (borde izquierdo)
        colores     tamaño de la paleta (por defecto 24)
        fotogramas  índices a conservar, separados por comas, contando todas las filas seguidas ("todos" por defecto)
        borde       1 añade contorno oscuro de 1 px (por defecto), 0 no lo añade
        igualar     1 lleva todos los fotogramas al ancho del primero (personaje con mueble: Gemini no dibuja
                    todas las filas exactamente al mismo tamaño y el mueble bailaría); 0 por defecto
Crea  assets/iso/<nombre>.png, _vista_<nombre>.png (x4) y actualiza sprites.js (const SPR)
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from PIL import Image, ImageChops  # noqa: E402
from pixelar import RAW, mascara_fondo, recortes, tira  # noqa: E402

DESTINO = RAW.parent / "iso"


def main():
    archivo, nombre, alto = sys.argv[1], sys.argv[2], int(sys.argv[3])
    ancla = sys.argv[4] if len(sys.argv) > 4 else "abajo"
    colores = int(sys.argv[5]) if len(sys.argv) > 5 else 24
    im = Image.open(RAW / archivo).convert("RGB")
    rgba = im.copy()
    rgba.putalpha(ImageChops.invert(mascara_fondo(im)))
    filas = recortes(rgba)
    todos = [fr for fila in filas for fr in fila]
    print("filas:", [len(f) for f in filas], "· tamaños:", [fr.size for fr in todos])
    if len(sys.argv) > 6 and sys.argv[6] != "todos":
        todos = [todos[int(i)] for i in sys.argv[6].split(",")]
    borde = len(sys.argv) <= 7 or sys.argv[7] != "0"
    if len(sys.argv) > 8 and sys.argv[8] == "1":
        w0 = todos[0].size[0]
        todos = [fr if fr.size[0] == w0 else fr.resize((w0, round(fr.size[1] * w0 / fr.size[0])), Image.LANCZOS) for fr in todos]

    hoja, info = tira(todos, alto, ancla, colores=colores, borde=borde)
    hoja.save(DESTINO / f"{nombre}.png")
    lienzo = Image.new("RGB", hoja.size, (70, 62, 92))
    lienzo.paste(hoja, (0, 0), hoja)
    lienzo.resize((hoja.size[0] * 6, hoja.size[1] * 6), Image.NEAREST).save(DESTINO / f"_vista_{nombre}.png")

    js = DESTINO / "sprites.js"
    meta = json.loads(js.read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";")) if js.exists() else {}
    meta[nombre] = info
    js.write_text("const SPR = " + json.dumps(meta, indent=2) + ";\n", encoding="utf-8")
    print(nombre, info)


if __name__ == "__main__":
    main()
