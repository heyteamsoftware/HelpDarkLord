"""El Señor Oscuro tenía, entre el antebrazo apoyado y la espinilla (abajo a la derecha del dibujo, abajo a la izquierda en
la sala porque va en espejo), un hueco abierto por el lado por el que se veía el rojo del trono (usuario, 04-12-2026).
tools/rellena_huecos.py solo cerraba huecos rodeados; este tapa ese bolsillo: por fotograma, el cierre convexo de lo opaco
de la parte baja derecha (filas 38-59, desde la columna 46: no llega a los brazos extendidos de los gestos) menos lo ya
opaco, pintado con el oscuro del contorno. Uso: python -P tools/rellena_senor_bolsillo.py"""
import numpy as np
from PIL import Image, ImageDraw
from scipy.spatial import ConvexHull

RUTA, W, X0, Y0, Y1, OSCURO = "assets/iso/senor.png", 64, 46, 38, 60, (24, 20, 42, 255)
im = Image.open(RUTA).convert("RGBA"); a = np.array(im); total = 0
for f in range(im.width // W):
    s = a[:, f * W:(f + 1) * W]; op = s[..., 3] > 0
    r = np.zeros_like(op); r[Y0:Y1, X0:] = op[Y0:Y1, X0:]
    ys, xs = np.nonzero(r)
    if len(xs) < 5: continue
    pts = np.c_[xs, ys]; poly = [tuple(pts[i]) for i in ConvexHull(pts).vertices]
    m = Image.new("L", (W, im.height), 0); ImageDraw.Draw(m).polygon(poly, fill=1, outline=1)
    add = (np.array(m) > 0) & ~op; add[:Y0] = False
    s[add] = OSCURO; total += int(add.sum())
Image.fromarray(a).save(RUTA); print("píxeles rellenados:", total)
