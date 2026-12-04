"""Dónde tiene la boca cada personaje, para moverla mientras habla.

Los dibujos no traen fotogramas de hablar: la boca abierta son dos o tres píxeles oscuros que el juego pinta encima
del fotograma en reposo y quita, al compás de las letras del bocadillo. Aquí se apunta, por hoja, qué píxeles son
(sobre el fotograma 0) y esta herramienta busca en qué otros fotogramas la cara está igual (quieto, respirando,
parpadeando…) y cuánto se ha corrido, para pintar la boca también en esos. En los gestos en que la cara cambia
(se tapa los ojos, se agacha) no hay boca: ahí no se pinta.

El Señor Oscuro lleva yelmo y sus ojos son siempre rojos: no se le pinta nada (mueve la cabeza, ver tools/senor.py).
Guardias y verdugo no tienen nada que mover.

Uso:  python -P tools/bocas.py
Crea  assets/iso/bocas.js (const BOCAS) y assets/iso/_vista_bocas.png (cada cara cerrada y abierta, x10)
"""
import json
import pathlib

import numpy as np
from PIL import Image

ISO = pathlib.Path(__file__).resolve().parent.parent / "assets" / "iso"

# hoja: píxeles de la boca abierta sobre el fotograma 0  [x, y, ancho, alto, color]
PIXELES = {
    "campesino":       [[16, 17, 3, 1, "#3a1a12"]],
    "orco":            [[20, 14, 4, 1, "#10160c"]],
    "esqueleto":       [[14, 17, 4, 1, "#0c0a10"]],
    "bruja":           [[16, 20, 2, 1, "#4a1f24"]],
    "reina":           [[17, 21, 2, 1, "#2a0a2a"]],
    "goblin_escriba":  [[26, 13, 2, 1, "#22300f"]],
    "goblin_politico": [[23, 13, 3, 1, "#1a240c"]],
    "goblin_musico":   [[22, 14, 2, 1, "#22300f"]],
    "goblin_tesorero": [[28, 11, 2, 1, "#22300f"]],
    "abogado":         [[19, 14, 2, 1, "#22300f"]],
    "limpiador":       [[19, 15, 3, 1, "#0c0a10"]],
}
MARGEN = 4           # píxeles de cara alrededor de la boca que se comparan entre fotogramas
CORRE = 3            # lo más que puede haberse corrido la cara de un fotograma a otro
PARECIDO = 24        # diferencia media de color (0-255) por debajo de la cual es «la misma cara»


def lee(nombre):
    return json.loads((ISO / nombre).read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";"))


def main():
    metas = {**lee("sprites.js"), **lee("enteros.js")}
    bocas, vistas = {}, []
    for hoja, pix in PIXELES.items():
        meta = metas[hoja]
        w, h, n = meta["w"], meta["h"], meta["n"]
        im = Image.open(ISO / f"{hoja}.png").convert("RGBA")
        a = np.array(im).astype(int)
        a[a[..., 3] < 128] = (70, 62, 92, 0)                 # lo transparente, de un color fijo
        cuadros = [a[:, f * w:(f + 1) * w, :3] for f in range(n)]
        x0 = max(CORRE, min(p[0] for p in pix) - MARGEN); x1 = min(w - CORRE, max(p[0] + p[2] for p in pix) + MARGEN)
        y0 = max(CORRE, min(p[1] for p in pix) - MARGEN); y1 = min(h - CORRE, max(p[1] + p[3] for p in pix) + MARGEN)
        ref = cuadros[0][y0:y1, x0:x1]
        donde = {}
        for f, c in enumerate(cuadros):
            mejor = min((np.abs(c[y0 + dy:y1 + dy, x0 + dx:x1 + dx] - ref).mean(), abs(dx) + abs(dy), dx, dy)
                        for dy in range(-CORRE, CORRE + 1) for dx in range(-CORRE, CORRE + 1))
            if mejor[0] < PARECIDO:
                donde[str(f)] = [mejor[2], mejor[3]]
        print(f"{hoja}: {len(donde)} de {n} fotogramas con boca  {donde}")
        bocas[hoja] = {"pix": pix, "f": donde}

        # vista: fotograma 0 cerrado y abierto
        cara = im.crop((0, 0, w, h))
        abierta = cara.copy()
        for x, y, pw, ph, color in pix:
            abierta.paste(Image.new("RGBA", (pw, ph), color), (x, y))
        caja = (max(0, x0 - 6), max(0, y0 - 8), min(w, x1 + 6), min(h, y1 + 6))
        for v in (cara, abierta):
            fondo = Image.new("RGBA", v.size, (70, 62, 92, 255)); fondo.alpha_composite(v)
            r = fondo.crop(caja)
            vistas.append(r.resize((r.width * 10, r.height * 10), Image.NEAREST))
    alto = max(v.height for v in vistas)
    filas = [vistas[i:i + 6] for i in range(0, len(vistas), 6)]
    lienzo = Image.new("RGB", (max(sum(v.width + 6 for v in f) for f in filas), (alto + 6) * len(filas)), (20, 20, 20))
    for j, fila in enumerate(filas):
        x = 0
        for v in fila:
            lienzo.paste(v, (x, j * (alto + 6))); x += v.width + 6
    lienzo.save(ISO / "_vista_bocas.png")
    (ISO / "bocas.js").write_text("const BOCAS = " + json.dumps(bocas, indent=1) + ";" + chr(10), encoding="utf-8")


if __name__ == "__main__":
    main()
