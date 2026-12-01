"""Recorta la hoja de piezas modulares (cuerpo animado, cabezas, objetos) y la pasa a pixel art.

Uso:  python -P tools/piezas.py
Lee   assets/raw/piezas.jpg   (fila 1: cuerpo sin cabeza en 5 fotogramas · fila 2: cabezas · fila 3: objetos)
Crea  assets/piezas/cuerpo.png, cabezas.png, objetos.png y piezas.js
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from PIL import Image, ImageChops  # noqa: E402
from pixelar import RAW, mascara_fondo, recortes, tira  # noqa: E402

DESTINO = RAW.parent / "piezas"

ALTO_CUERPO = 30      # del cuello a los pies, en píxeles finales
ALTO_CABEZA = 17      # altura de la cabeza de referencia (la calavera, sin sombrero)
CABEZA_REF = 3
ALTO_OBJETO = 14      # altura del primer objeto (la gallina)


def topes(hoja, info):
    """y de la primera fila con dibujo en cada celda (para apoyar la cabeza en el cuello)."""
    out = []
    for i in range(info["n"]):
        celda = hoja.crop((i * info["w"], 0, (i + 1) * info["w"], info["h"]))
        out.append(celda.getchannel("A").getbbox()[1])
    return out


def es_ropa(c):
    return c[2] > c[0] + 25 and c[2] >= c[1]


def es_calido(c):
    return c[0] > 70 and c[0] > c[2] + 30


def mapa_cuerpo(hoja, info):
    """Máscara para recolorear: rojo = camisa, verde = piel (cuello, brazos y manos).

    La piel y el pantalón comparten colores, así que la piel se saca por relleno:
    se siembra en los píxeles cálidos por encima de la cintura y se extiende solo
    por píxeles cálidos (los tonos oscuros del contorno interior hacen de frontera).
    """
    w, h = info["w"], info["h"]
    px = hoja.load()
    mapa = Image.new("RGBA", hoja.size, (0, 0, 0, 0))
    mp = mapa.load()
    for i in range(info["n"]):
        x0 = i * w
        ropa = {(x, y) for x in range(w) for y in range(h) if px[x0 + x, y][3] and es_ropa(px[x0 + x, y])}
        cintura = max(y for _, y in ropa)
        calido = {(x, y) for x in range(w) for y in range(h) if px[x0 + x, y][3] and es_calido(px[x0 + x, y])}
        piel = {q for q in calido if q[1] <= cintura - 4}
        cola = list(piel)
        while cola:
            x, y = cola.pop()
            for q in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if q in calido and q not in piel and q[1] <= cintura + 3:
                    piel.add(q); cola.append(q)
        for x, y in ropa:
            mp[x0 + x, y] = (255, 0, 0, 255)
        for x, y in piel:
            mp[x0 + x, y] = (0, 255, 0, 255)
    return mapa


def main():
    im = Image.open(RAW / "piezas.jpg").convert("RGB")
    rgba = im.copy()
    rgba.putalpha(ImageChops.invert(mascara_fondo(im)))
    filas = recortes(rgba)
    print("filas:", [len(f) for f in filas], "· alturas originales:", [[fr.size[1] for fr in f] for f in filas])
    cuerpo, cabezas, objetos = filas[0], filas[1], filas[2]

    DESTINO.mkdir(parents=True, exist_ok=True)
    meta = {}

    hoja, info = tira(cuerpo, ALTO_CUERPO, "arriba", colores=16)
    info["tops"] = topes(hoja, info)
    hoja.save(DESTINO / "cuerpo.png"); meta["cuerpo"] = info
    mapa = mapa_cuerpo(hoja, info)
    mapa.save(DESTINO / "cuerpo_mapa.png")
    vista = hoja.copy()
    vista.alpha_composite(Image.eval(mapa, lambda v: v).convert("RGBA"))
    vista.resize((vista.size[0] * 6, vista.size[1] * 6), Image.NEAREST).save(DESTINO / "_vista_mapa.png")

    hoja, info = tira(cabezas, ALTO_CABEZA, "abajo", colores=40, ref=CABEZA_REF)
    hoja.save(DESTINO / "cabezas.png"); meta["cabezas"] = info

    hoja, info = tira(objetos, ALTO_OBJETO, "abajo", colores=32)
    info["tops"] = topes(hoja, info)
    hoja.save(DESTINO / "objetos.png"); meta["objetos"] = info

    (DESTINO / "piezas.js").write_text("const PZ = " + json.dumps(meta, indent=2) + ";\n", encoding="utf-8")
    print(json.dumps(meta))

    # hoja de revisión ampliada x6
    for nombre in ("cuerpo", "cabezas", "objetos"):
        t = Image.open(DESTINO / f"{nombre}.png")
        lienzo = Image.new("RGB", t.size, (70, 62, 92))
        lienzo.paste(t, (0, 0), t)
        lienzo.resize((t.size[0] * 6, t.size[1] * 6), Image.NEAREST).save(DESTINO / f"_vista_{nombre}.png")


if __name__ == "__main__":
    main()
