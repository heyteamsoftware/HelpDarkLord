"""Rellena los agujeros transparentes del interior de la silueta de los sprites (el Señor Oscuro y la Reina), por los
que se veía el trono a través (usuario, 04-12-2026). Por fotograma: hueco = lo transparente que queda dentro de la
silueta tras un cierre morfológico (se cierran también los huecos casi cerrados) y un relleno; se pinta con el color del
píxel opaco más cercano. Lo de fuera no se toca. Uso: python -P tools/rellena_huecos.py [--vista]"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

HOJAS = [("senor", 64), ("reina", 54), ("reina_pie", 51)]
for nombre, w in HOJAS:
    ruta = f"assets/iso/{nombre}.png"
    im = Image.open(ruta).convert("RGBA"); a = np.array(im)
    orig = a.copy()
    total = 0
    for f in range(im.width // w):
        s = a[:, f * w:(f + 1) * w]
        op = s[..., 3] > 0
        c = nd.binary_closing(np.pad(op, 4), structure=np.ones((3, 3)), iterations=2)[4:-4, 4:-4]
        hueco = nd.binary_fill_holes(c | op) & ~op
        lab, k = nd.label(hueco)
        _, (iy, ix) = nd.distance_transform_edt(~op, return_indices=True)
        for i in range(1, k + 1):
            r = lab == i; ys, xs = np.nonzero(r)
            if len(ys) <= 12:                         # pequeño: el color del vecino más cercano
                s[ys, xs] = s[iy[ys, xs], ix[ys, xs]]
            else:                                     # grande (el interior de un vestido): el color más común de su borde, sin el contorno oscuro
                anillo = nd.binary_dilation(r, iterations=3) & op
                cols = s[anillo][:, :3].astype(int); lum = cols.sum(1)
                claro = cols[lum >= np.percentile(lum, 70)]
                vals, n = np.unique(claro, axis=0, return_counts=True)
                s[ys, xs, :3] = vals[n.argmax()]
            s[ys, xs, 3] = 255
            total += len(ys)
    print(nombre, "píxeles rellenados:", total)
    Image.fromarray(a).save(ruta)
    if "--vista" in sys.argv:
        for tag, arr in (("antes", orig), ("despues", a)):
            bg = Image.new("RGBA", im.size, (255, 0, 255, 255)); bg.alpha_composite(Image.fromarray(arr))
            bg.resize((im.width * 4, im.height * 4), Image.NEAREST).save(f"assets/raw/_hueco_{nombre}_{tag}.png")
