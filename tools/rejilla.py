"""Pixela una hoja de sprites de Gemini que viene con RAYAS DE REJILLA entre los fotogramas.

tools/hoja.py separa los fotogramas buscando el fondo magenta que hay entre ellos; si Gemini dibuja rayas negras
entre celdas, no puede. Aquí se corta por una rejilla fija (columnas x filas iguales), se recorta un margen de cada
celda para dejar fuera las rayas y se tira lo que no esté pegado al dibujo principal.

Uso:  python -P tools/rejilla.py <archivo en assets/raw> <nombre> <alto> <columnas> <filas> [colores] [fotogramas] [ancla]
        alto        altura final en píxeles del primer fotograma elegido
        colores     tamaño de la paleta (por defecto 64)
        fotogramas  índices a conservar, separados por comas ("todos" por defecto)
        ancla       "abajo" (por defecto: centra por la base) o "derecha" (personaje con mueble a su derecha: casa
                    todos los fotogramas por la esquina de abajo a la derecha, que es del mueble y no se mueve,
                    aunque el personaje saque un brazo o una pierna por el otro lado)
Crea  assets/iso/<nombre>.png, _vista_<nombre>.png (x6) y actualiza sprites.js (const SPR)
"""
import json
import pathlib
import sys

import numpy as np
from scipy import ndimage

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from PIL import Image, ImageChops  # noqa: E402
from pixelar import RAW, mascara_fondo, tira  # noqa: E402

DESTINO = RAW.parent / "iso"
MARGEN = 0.035       # parte de cada celda que se descarta por cada lado (ahí están las rayas)


def main():
    archivo, nombre, alto = sys.argv[1], sys.argv[2], int(sys.argv[3])
    columnas, filas = int(sys.argv[4]), int(sys.argv[5])
    colores = int(sys.argv[6]) if len(sys.argv) > 6 else 64
    im = Image.open(RAW / archivo).convert("RGB")
    rgba = im.copy()
    rgba.putalpha(ImageChops.invert(mascara_fondo(im)))
    cw, ch = im.size[0] / columnas, im.size[1] / filas
    todos = []
    for f in range(filas):
        for c in range(columnas):
            celda = rgba.crop((round(c * cw + cw * MARGEN), round(f * ch + ch * MARGEN),
                               round((c + 1) * cw - cw * MARGEN), round((f + 1) * ch - ch * MARGEN)))
            a = np.array(celda)
            etiquetas, total = ndimage.label(a[..., 3] > 110)
            if total > 1:                                    # solo el dibujo: fuera restos de raya y motas
                areas = ndimage.sum(a[..., 3] > 110, etiquetas, range(1, total + 1))
                a[~(etiquetas == int(np.argmax(areas)) + 1)] = 0
            celda = Image.fromarray(a)
            todos.append(celda.crop(celda.getbbox()))
    print("tamaños:", [fr.size for fr in todos])
    if len(sys.argv) > 7 and sys.argv[7] != "todos":
        todos = [todos[int(i)] for i in sys.argv[7].split(",")]

    if len(sys.argv) > 8 and sys.argv[8] == "derecha":
        alto = round(alto * max(fr.size[1] for fr in todos) / todos[0].size[1])    # `alto` sigue siendo el del primero
        w, h = max(fr.size[0] for fr in todos), max(fr.size[1] for fr in todos)
        iguales = []
        for fr in todos:
            lienzo = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            lienzo.paste(fr, (w - fr.size[0], h - fr.size[1]))
            iguales.append(lienzo)
        hoja, info = tira(iguales, alto, "caja", colores=colores, borde=False)
    else:
        hoja, info = tira(todos, alto, "abajo", colores=colores, borde=False)
    hoja.save(DESTINO / f"{nombre}.png")
    lienzo = Image.new("RGB", hoja.size, (70, 62, 92))
    lienzo.paste(hoja, (0, 0), hoja)
    lienzo.resize((hoja.size[0] * 6, hoja.size[1] * 6), Image.NEAREST).save(DESTINO / f"_vista_{nombre}.png")

    js = DESTINO / "sprites.js"
    meta = json.loads(js.read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";")) if js.exists() else {}
    meta[nombre] = info
    js.write_text("const SPR = " + json.dumps(meta, indent=2) + ";" + chr(10), encoding="utf-8")
    print(nombre, info)


if __name__ == "__main__":
    main()
