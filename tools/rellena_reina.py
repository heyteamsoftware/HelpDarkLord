"""La Reina (sentada: reina.png, 12 fotogramas de 36 px; andando: reina_pie.png, 12 de 34 px) tiene rendijas y huecos
transparentes en la falda y entre las piernas, por los que se ve el rojo del trono (usuario, 04-12-2026). Por fotograma se
tapa lo transparente que queda dentro de la silueta: huecos cerrados, huecos casi cerrados (cierre morfológico) y las
rendijas verticales de las piernas (cierre vertical), de las filas 22 hacia abajo, con el color del píxel opaco más
cercano. Parte siempre del dibujo original de Gemini (git: 08c5cfa^). Uso: python -P tools/rellena_reina.py"""
import subprocess, io
import numpy as np
from PIL import Image
from scipy import ndimage as nd

for nombre, w in (("reina", 36), ("reina_pie", 34)):
    ruta = f"assets/iso/{nombre}.png"
    orig = subprocess.run(["git", "show", f"08c5cfa^:{ruta}"], capture_output=True, check=True).stdout
    im = Image.open(io.BytesIO(orig)).convert("RGBA"); a = np.array(im); total = 0
    for f in range(im.width // w):
        s = a[:, f * w:(f + 1) * w]; op = s[..., 3] > 0
        P = 8; o = np.pad(op, P)
        c = nd.binary_closing(o, structure=np.ones((3, 3)), iterations=2) | nd.binary_closing(o, structure=np.ones((9, 1))) | nd.binary_closing(o, structure=np.ones((1, 5)))
        c = nd.binary_fill_holes(c)[P:-P, P:-P]
        add = c & ~op; add[:22] = False
        _, (iy, ix) = nd.distance_transform_edt(~op, return_indices=True)
        ys, xs = np.nonzero(add)
        s[ys, xs] = s[iy[ys, xs], ix[ys, xs]]; s[ys, xs, 3] = 255; total += len(ys)
    Image.fromarray(a).save(ruta); print(nombre, "píxeles rellenados:", total)
