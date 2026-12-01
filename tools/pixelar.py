"""Convierte las hojas de Gemini en pixel art real: rejilla baja, paleta corta y contorno de 1 px.

Uso:  python -P tools/pixelar.py
Lee   assets/raw/*.jpg
Crea  assets/px/sala.png, assets/px/<personaje>.png (tira de fotogramas) y assets/px/sprites.js
"""
import json
import math
import pathlib
from PIL import Image, ImageChops, ImageEnhance, ImageFilter

RAIZ = pathlib.Path(__file__).resolve().parent.parent
RAW = RAIZ / "assets" / "raw"
PX = RAIZ / "assets" / "px"
ANCHO, ALTO = 256, 459            # resolución lógica del juego (la imagen de Gemini es 768x1376)
CONTORNO = (18, 13, 24)

# Rejilla del juego. La sala de Gemini mide 134x240 "píxeles gordos"; K la amplía para ganar algo de definición.
# Todas las medidas de sprites se dan en unidades nativas (las de 134x240) y se multiplican por K al generar.
NATIVO = (134, 240)
K = 1.5

FONDO = ("sala.jpg", 96)          # archivo y número de colores

# archivo -> personajes que contiene: (nombre, fila o None = todas, alto en px del fotograma 0, ancla)
# ancla "arriba": alinea por cabeza y torso (personajes que andan) · "abajo": por pies o mueble (corte)
HOJAS = [
    ("campesino.jpg", [("campesino", 0, 54, "arriba")]),
]


def mascara_fondo(im):
    r, g, b = im.split()
    mr = r.point(lambda v: 255 if v > 150 else 0)
    mb = b.point(lambda v: 255 if v > 150 else 0)
    mg = g.point(lambda v: 255 if v < 130 else 0)
    fondo = ImageChops.multiply(ImageChops.multiply(mr, mb), mg)
    return fondo.filter(ImageFilter.MaxFilter(3))


def tramos(valores, hueco, minimo):
    out, ini, vacio = [], None, 0
    for i, v in enumerate(valores):
        if v:
            if ini is None:
                ini = i
            vacio = 0
        elif ini is not None:
            vacio += 1
            if vacio >= hueco:
                out.append((ini, i - vacio + 1))
                ini = None
    if ini is not None:
        out.append((ini, len(valores)))
    return [t for t in out if t[1] - t[0] >= minimo]


def recortes(rgba):
    """Devuelve una lista de filas; cada fila es una lista de fotogramas RGBA recortados."""
    alfa = rgba.getchannel("A")
    w, h = rgba.size
    filas = tramos([v > 2 for v in alfa.resize((1, h), Image.BOX).tobytes()], 6, 40)
    out = []
    for y0, y1 in filas:
        franja = rgba.crop((0, y0, w, y1))
        cols = tramos([v > 2 for v in franja.getchannel("A").resize((w, 1), Image.BOX).tobytes()], 4, 30)
        fila = []
        for x0, x1 in cols:
            trozo = franja.crop((x0, 0, x1, y1 - y0))
            caja = trozo.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox()
            fila.append(trozo.crop(caja))
        out.append(fila)
    return out


def ancla_x(alfa, modo):
    w, h = alfa.size
    if modo == "caja":              # alinea por el borde izquierdo del recorte (muebles que no deben moverse)
        return 0
    caja = (0, 0, w, max(1, int(h * 0.45))) if modo == "arriba" else (0, int(h * 0.6), w, h)
    cols = alfa.crop(caja).resize((w, 1), Image.BOX).tobytes()
    total = sum(cols)
    return sum(i * c for i, c in enumerate(cols)) / total if total else w / 2


def contorno(im):
    a = im.getchannel("A")
    w, h = im.size
    crecida = a.copy()
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        crecida = ImageChops.lighter(crecida, ImageChops.offset(a, dx, dy))
    borde = ImageChops.subtract(crecida, a)
    capa = Image.new("RGBA", (w, h), CONTORNO + (255,))
    im.paste(capa, (0, 0), borde)
    return im


def tira(fotogramas, alto, modo, colores=24, ref=0, borde=True):
    """Tira de celdas iguales. `alto` es la altura final en píxeles del fotograma `ref`."""
    f = alto / fotogramas[ref].size[1]
    peques, anclas = [], []
    for fr in fotogramas:
        nw, nh = max(1, round(fr.size[0] * f)), max(1, round(fr.size[1] * f))
        peques.append(fr.resize((nw, nh), Image.BOX))
        anclas.append(ancla_x(fr.getchannel("A"), modo) * f)
    pivote = math.ceil(max(anclas))
    derecha = math.ceil(max(p.size[0] - a for p, a in zip(peques, anclas)))
    cw, ch = pivote + derecha + 2, max(p.size[1] for p in peques) + 2
    hoja = Image.new("RGBA", (cw * len(peques), ch), (0, 0, 0, 0))
    for i, (p, a) in enumerate(zip(peques, anclas)):
        hoja.paste(p, (cw * i + 1 + round(pivote - a), ch - 1 - p.size[1]))

    alfa = hoja.getchannel("A").point(lambda v: 255 if v > 110 else 0)
    rgb = Image.new("RGB", hoja.size, (0, 0, 0))
    rgb.paste(hoja.convert("RGB"), (0, 0), alfa)
    rgb = ImageEnhance.Color(ImageEnhance.Contrast(rgb).enhance(1.08)).enhance(1.12)
    rgb = rgb.quantize(colors=colores, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB")
    out = rgb.convert("RGBA")
    out.putalpha(alfa)
    if borde:                       # a la rejilla real del dibujo el contorno ya viene pintado: no hace falta añadirlo
        out = contorno(out)
    # el contorno no debe invadir la celda vecina: limpia las columnas frontera
    return out, {"w": cw, "h": ch, "n": len(peques), "px": pivote + 1}


def main():
    PX.mkdir(parents=True, exist_ok=True)

    archivo, colores = FONDO
    sala = Image.open(RAW / archivo).convert("RGB").resize((ANCHO, ALTO), Image.BOX)
    sala = ImageEnhance.Contrast(sala).enhance(1.06)
    sala = sala.quantize(colors=colores, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB")
    sala.save(PX / "sala.png")

    meta = {}
    for archivo, personajes in HOJAS:
        im = Image.open(RAW / archivo).convert("RGB")
        rgba = im.copy()
        rgba.putalpha(ImageChops.invert(mascara_fondo(im)))
        filas = recortes(rgba)
        print(archivo, "filas:", [len(f) for f in filas])
        for nombre, fila, alto, modo in personajes:
            fotogramas = [fr for f in filas for fr in f] if fila is None else filas[fila]
            hoja, info = tira(fotogramas, alto, modo)
            hoja.save(PX / f"{nombre}.png")
            meta[nombre] = info
            print(" ", nombre, info)

    (PX / "sprites.js").write_text("const SPR = " + json.dumps(meta, indent=2) + ";\n", encoding="utf-8")

    # hoja de revisión ampliada x4
    vista = sala.resize((ANCHO * 3, ALTO * 3), Image.NEAREST)
    vista.save(PX / "_vista_sala.png")
    for nombre in meta:
        t = Image.open(PX / f"{nombre}.png")
        lienzo = Image.new("RGB", t.size, (58, 50, 78))
        lienzo.paste(t, (0, 0), t)
        lienzo.resize((t.size[0] * 4, t.size[1] * 4), Image.NEAREST).save(PX / f"_vista_{nombre}.png")


if __name__ == "__main__":
    main()
