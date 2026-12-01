"""Recorta la hoja de sprites de Gemini (fondo magenta) en PNGs con transparencia.

Uso:  python -P tools/cortar_sprites.py
Lee   assets/raw/sprites.jpg
Crea  assets/sprites/<nombre>.png  y  assets/sprites/_vista.png (para revisar)
"""
import json
import pathlib
from PIL import Image, ImageChops, ImageFilter

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ORIGEN = RAIZ / "assets" / "raw" / "sprites.jpg"
DESTINO = RAIZ / "assets" / "sprites"
NOMBRES = ["campesino", "esqueleto", "goblin", "paladin", "bruja", "guardia"]


def mascara_fondo(im):
    r, g, b = im.split()
    mr = r.point(lambda v: 255 if v > 150 else 0)
    mb = b.point(lambda v: 255 if v > 150 else 0)
    mg = g.point(lambda v: 255 if v < 130 else 0)
    fondo = ImageChops.multiply(ImageChops.multiply(mr, mb), mg)
    # come 1 px de borde para quitar el halo rosa del JPEG
    return fondo.filter(ImageFilter.MaxFilter(3))


def tramos(valores, hueco=4, minimo=40):
    out, ini, vacio = [], None, 0
    for x, v in enumerate(valores):
        if v:
            if ini is None:
                ini = x
            vacio = 0
        elif ini is not None:
            vacio += 1
            if vacio >= hueco:
                out.append((ini, x - vacio + 1))
                ini = None
    if ini is not None:
        out.append((ini, len(valores)))
    return [t for t in out if t[1] - t[0] >= minimo]


def main():
    im = Image.open(ORIGEN).convert("RGB")
    alfa = ImageChops.invert(mascara_fondo(im))
    rgba = im.copy()
    rgba.putalpha(alfa)

    w, h = im.size
    columnas = alfa.resize((w, 1), Image.BOX).tobytes()
    cortes = tramos([c > 2 for c in columnas])
    print("tramos:", cortes)

    DESTINO.mkdir(parents=True, exist_ok=True)
    info = {}
    for i, (x0, x1) in enumerate(cortes):
        nombre = NOMBRES[i] if i < len(NOMBRES) else f"extra{i}"
        trozo = rgba.crop((x0, 0, x1, h))
        caja = trozo.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox()
        trozo = trozo.crop(caja)
        trozo.save(DESTINO / f"{nombre}.png")
        info[nombre] = trozo.size
    print(json.dumps(info))

    # hoja de revisión sobre fondo oscuro
    vista = Image.new("RGB", (w, h), (40, 34, 56))
    vista.paste(rgba, (0, 0), rgba)
    vista.save(DESTINO / "_vista.png")


if __name__ == "__main__":
    main()
