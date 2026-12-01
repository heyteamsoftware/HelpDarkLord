"""Cortesanos: hoja de Gemini con 4 personajes (una fila cada uno) -> una tira por personaje.

Gemini mezcla personajes en algunos fotogramas (dibuja a otro donde tocaba una reacción), así que aquí
se elige a mano qué columnas valen para cada uno. Lo que falta se suple en sala.html con otro fotograma.

Uso:  python -P tools/cortesanos.py
Crea  assets/iso/<nombre>.png, _vista_cortesanos.png y añade cada uno a sprites.js
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from PIL import Image, ImageChops  # noqa: E402
from pixelar import RAW, mascara_fondo, tira, tramos  # noqa: E402

DESTINO = RAW.parent / "iso"
ARCHIVO = "cortesanos.jpg"
ESCALA = 0.142                     # misma estatura en pantalla que los súbditos de la cola
# fila: (nombre, franja vertical en la imagen, columnas que valen y en qué orden quedan en la tira)
FILAS = [
    ("bufon",   (0, 385),     [0, 1, 2, 3, 4, 6]),         # 0-1 quieto · 2 ojos cerrados · 3 aplaude · 4 brazos cruzados · 5 se tapa los ojos
    ("visir",   (385, 752),   [0, 1, 2, 3, 4, 5, 6, 7]),   # 0-1 quieto · 2 ojos cerrados · 3 aplaude · 4 brazos cruzados · 5-6 se tapa los ojos · 7 se frota las manos
    ("verdugo", (752, 1138),  [0, 1, 2, 4, 7]),            # 0-2 quieto · 3 brazos cruzados · 4 levanta el hacha
    ("noble",   (1138, 1536), [0, 1, 2, 3, 6, 7]),         # 0-1 quieta · 2 ojos cerrados · 3 aplaude · 4-5 bebe
]


def main():
    im = Image.open(RAW / ARCHIVO).convert("RGB")
    rgba = im.copy()
    rgba.putalpha(ImageChops.invert(mascara_fondo(im)))
    js = DESTINO / "sprites.js"
    meta = json.loads(js.read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";"))
    vistas = []
    for nombre, (y0, y1), columnas in FILAS:
        franja = rgba.crop((0, y0, im.size[0], y1))
        cols = tramos([v > 2 for v in franja.getchannel("A").resize((im.size[0], 1), Image.BOX).tobytes()], 20, 60)
        fotos = []
        for x0, x1 in cols:
            trozo = franja.crop((x0, 0, x1, y1 - y0))
            fotos.append(trozo.crop(trozo.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox()))
        print(nombre, len(fotos), "columnas")
        elegidos = [fotos[c] for c in columnas]
        hoja, info = tira(elegidos, round(elegidos[0].size[1] * ESCALA), "abajo", colores=28, borde=False)
        hoja.save(DESTINO / f"{nombre}.png")
        meta[nombre] = info
        vistas.append(hoja)
        print(" ", info)
    js.write_text("const SPR = " + json.dumps(meta, indent=2) + ";\n", encoding="utf-8")
    lienzo = Image.new("RGB", (max(v.size[0] for v in vistas), sum(v.size[1] for v in vistas)), (70, 62, 92))
    y = 0
    for v in vistas:
        lienzo.paste(v, (0, y), v)
        y += v.size[1]
    lienzo.resize((lienzo.size[0] * 3, lienzo.size[1] * 3), Image.NEAREST).save(DESTINO / "_vista_cortesanos.png")


if __name__ == "__main__":
    main()
