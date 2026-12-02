"""La sala alta del usuario (02-12-2026): assets/raw/sala_alta/sala_alta_usuario.jpg, de 840x2000, con techo, lámpara,
antorcha y ventanas. La deja a la escala del juego (201 de ancho) y la parte en dos:

  assets/iso/techo.png   las 120 filas de arriba (lo que se ve por encima de la sala en los móviles alargados)
  assets/iso/sala.png    las 360 de abajo, como la sala de antes (el suelo, el trono y la alfombra caen donde caían);
                         el panel de los botones se queda el de la sala vieja (assets/raw/sala_alta/sala_vieja.png), que
                         es donde están medidos los rótulos y las zonas pulsables
  assets/iso/delante.png los trozos de la sala que van por delante de quien se sienta, con la forma de los de antes
  assets/iso/llamas.png  las llamas (las ocho velas de la lámpara y la antorcha) recortadas de la imagen, en una tira;
  assets/iso/llamas.js   LLAMAS = [{x, y, w, h, sx}] dónde va cada una (en píxeles de la imagen alta) y dónde está en la tira.
                         En techo.png y sala.png las llamas se borran (se rellenan con lo que las rodea): el juego las
                         pinta encima, moviéndose.

Grano (usuario, 02-12-2026: «la resolución del fondo y los personajes contrasta mucho»): la imagen del usuario, bajada a
201 de ancho con suavizado, tiene degradados y ruido de 1 píxel; los personajes son pixel art de colores planos. Así que la
sala (sin el panel de los botones) se baja a la mitad (GRANO), con algo más de contraste y color (al promediar, las rayas
oscuras se agrisan), una paleta de COLORES colores sin tramado, y se vuelve a subir con píxeles cuadrados de 2x2. Las llamas
se recortan antes, a 1 píxel. (Probado: con 48 colores por corte de mediana se perdía la luz cálida de la antorcha.)

Uso:  python -P tools/sala_alta.py [grano, 1 = sin grano] [colores]
"""
import sys
import json
import pathlib
import numpy as np
from PIL import Image, ImageEnhance
from scipy import ndimage

RAIZ = pathlib.Path(__file__).resolve().parent.parent
RAW, ISO = RAIZ / "assets" / "raw" / "sala_alta", RAIZ / "assets" / "iso"
ALTO, RECORTE, ARRIBA, PANEL = 482, 2, 120, 292        # a 201 de ancho mide 482: sobran 2 filas arriba · el panel empieza en la 292 de la sala
GRANO = int(sys.argv[1]) if len(sys.argv) > 1 else 2
COLORES = int(sys.argv[2]) if len(sys.argv) > 2 else 64

n = Image.open(RAW / "sala_alta_usuario.jpg").convert("RGB").resize((201, ALTO), Image.LANCZOS)
a = np.asarray(n).astype(int)[RECORTE:]                 # 480 filas: 0..119 techo, 120..479 sala
vieja = np.asarray(Image.open(RAW / "sala_vieja.png").convert("RGB")).astype(int)
a[ARRIBA + PANEL:] = vieja[PANEL:]

# las llamas: las de las velas (naranja/amarillo, sin la cera) y la de la antorcha (con su centro blanco)
R, G, B = a[..., 0], a[..., 1], a[..., 2]
vela = (R > 150) & (R - B > 70) & (B < 140) & (G < R)
lab, k = ndimage.label(vela, structure=np.ones((3, 3)))
cajas = []
for i, (ys, xs) in enumerate(ndimage.find_objects(lab), 1):
    if 108 <= ys.start <= 150 and 90 <= xs.start <= 160 and (lab[ys, xs] == i).sum() >= 3 and ys.stop - ys.start <= 5:    # la lámpara (lo más alto es la cera iluminada de la vela de la derecha)
        cajas.append((xs.start, ys.start, xs.stop, ys.stop, lab == i))
ty, tx = slice(170, 186), slice(103, 115)                               # la antorcha
tor = np.zeros_like(vela); tor[ty, tx] = (R[ty, tx] > 140) & ((R[ty, tx] - B[ty, tx] > 50) | (G[ty, tx] > 200))
ys, xs = np.where(tor)
cajas.append((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1, tor))
# con un píxel de margen: el halo de cada llama va con ella (si no, al moverse quedaría su resplandor quieto detrás)
cajas = [(x0, y0, x1, y1, ndimage.binary_dilation(m)) for x0, y0, x1, y1, m in cajas]
cajas = [(xs.min(), ys.min(), xs.max() + 1, ys.max() + 1, m) for *_, m in cajas for ys, xs in [np.where(m)]]
mascara = np.zeros_like(vela)
for *_, m in cajas: mascara |= m

# tira de llamas (RGBA, solo los píxeles de llama) y la lista
ancho = sum(x1 - x0 + 1 for x0, y0, x1, y1, m in cajas)
alto = max(y1 - y0 for x0, y0, x1, y1, m in cajas)
tira = np.zeros((alto, ancho, 4), np.uint8); sx = 0; lista = []
for x0, y0, x1, y1, m in sorted(cajas, key=lambda c: (c[1], c[0])):
    w, h = x1 - x0, y1 - y0
    tira[:h, sx:sx + w, :3] = a[y0:y1, x0:x1]
    tira[:h, sx:sx + w, 3] = np.where(m[y0:y1, x0:x1], 255, 0)
    lista.append({"x": int(x0), "y": int(y0), "w": int(w), "h": int(h), "sx": sx, "antorcha": bool(w > 6)})
    sx += int(w) + 1
Image.fromarray(tira, "RGBA").save(ISO / "llamas.png")
(ISO / "llamas.js").write_text("// tools/sala_alta.py: las llamas de la lámpara y la antorcha (píxeles de la sala alta: el techo son las filas 0-119)\n"
                               f"const LLAMAS = {json.dumps(lista)};\n", encoding="utf8")

# se borran de la imagen: cada píxel de llama toma la media de sus vecinos que no lo son (de fuera hacia dentro)
b = a.astype(float); falta = mascara.copy()
while falta.any():
    hay = ~falta; suma = np.zeros_like(b); cuenta = np.zeros(falta.shape)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            if dy == dx == 0: continue
            v = np.roll(np.roll(b * hay[..., None], dy, 0), dx, 1); c = np.roll(np.roll(hay, dy, 0), dx, 1)
            suma += v; cuenta += c
    borde = falta & (cuenta > 0)
    b[borde] = suma[borde] / cuenta[borde, None]; falta &= ~borde
b = np.clip(b, 0, 255).astype(np.uint8)

# el grano: techo y sala hasta el panel, a 1/GRANO con pocos colores y de vuelta con píxeles de GRANOxGRANO
if GRANO > 1:
    hasta = ARRIBA + PANEL
    trozo = Image.fromarray(b[:hasta])
    w, h = -(-trozo.width // GRANO), hasta // GRANO
    chico = trozo.resize((w, h), Image.BOX)
    chico = ImageEnhance.Color(ImageEnhance.Contrast(chico).enhance(1.15)).enhance(1.1)
    chico = chico.quantize(colors=COLORES, method=Image.Quantize.MAXCOVERAGE, kmeans=3, dither=Image.Dither.NONE).convert("RGB")
    b[:h * GRANO] = np.asarray(chico.resize((w * GRANO, h * GRANO), Image.NEAREST))[:, :b.shape[1]]
Image.fromarray(b[:ARRIBA]).save(ISO / "techo.png")
Image.fromarray(b[ARRIBA:]).save(ISO / "sala.png")

# delante: los mismos trozos que antes (su forma), con los píxeles de la sala nueva
dv = np.asarray(Image.open(RAW / "delante_viejo.png").convert("RGBA"))
d = np.zeros_like(dv); d[..., :3] = b[ARRIBA:]; d[..., 3] = dv[..., 3]
Image.fromarray(d, "RGBA").save(ISO / "delante.png")
print(len(lista), "llamas:", [(l["x"], l["y"], l["w"], l["h"]) for l in lista])
