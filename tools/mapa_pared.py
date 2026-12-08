"""El mapa de los pueblos colgado en la pared del fondo, donde estaba el escudo (usuario, 08-12-2026): el mismo mapa de la
pantalla del reino (assets/iso/mapa_reino.webp, de Gemini), con su barra de hierro, en la perspectiva de ese muro (las
hiladas suben hacia la derecha) y apagado con la luz de la sala.

A la resolución de la sala (un píxel por píxel) el mapa era una mancha, así que va en una pieza aparte a ZOOM veces esa
resolución: assets/iso/mapa_pared.png, el trozo de pared CAJA de sala.png con el mapa encima. sala.html la pone debajo
del lienzo y borra ese rectángulo de la sala (MAPA_PARED), para que la luz, las llamas y la gente sigan pintándose encima.

Uso:  python tools/mapa_pared.py        (repetirlo si cambian sala.png o mapa_reino.webp)
"""
import pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance
from scipy import ndimage

ISO = pathlib.Path(__file__).resolve().parent.parent / "assets" / "iso"
ZOOM = 3
CAJA = (56, 19, 44, 81)                    # x, y, ancho y alto en sala.png (los mismos números que en sala.html)
X0, Y0 = 63, 43                            # esquina de arriba a la izquierda del mapa (en sala.png)
ANCHO, ALTO, PEND = 31, 46, -0.47      # (usuario: con 39x58 quedaba «un poco grande»)
ESCUDO = [(67, 43), (90, 33), (95, 35), (94, 69), (86, 86), (77, 86), (66, 75)]   # el que había, en sala.png
MAPA = (16, 188, 626, 1050)                # del mapa grande: barra y pergamino
PAPEL, BARRA = (22, 216, 620, 1050), (16, 188, 626, 216)
N = 4                                      # muestras por lado en cada píxel

m = Image.open(ISO / "mapa_reino.webp").convert("RGB")
m = np.asarray(ImageEnhance.Color(ImageEnhance.Contrast(m).enhance(1.12)).enhance(1.15)).astype(float)
dentro = np.zeros(m.shape[:2], bool)
for x0, y0, x1, y1 in (PAPEL, BARRA): dentro[y0:y1, x0:x1] = True

cx, cy, w, h = CAJA
sala = np.asarray(Image.open(ISO / "sala.png").convert("RGB")).astype(float)
# el escudo se borra con los ladrillos de más abajo del mismo muro: se baja de hilada en hilada (el salto que mejor casa
# en el trozo limpio de debajo, par por el grano) hasta salir del escudo; más abajo de unas 125 filas ya es suelo
tapa = Image.new("L", (sala.shape[1], sala.shape[0]), 0); ImageDraw.Draw(tapa).polygon(ESCUDO, fill=1)
tapa = np.asarray(tapa).astype(bool)
ys, xs = np.where(tapa)
salto = min(range(12, 33, 2), key=lambda d: np.abs(sala[88:104, 66:96] - sala[88 + d:104 + d, 66:96]).mean())
desde = ys + salto
while tapa[desde, xs].any(): desde = np.where(tapa[desde, xs], desde + salto, desde)
sala[ys, xs] = sala[desde, xs]
print("hiladas cada", salto, "filas; se copia hasta la fila", desde.max())
fondo = Image.fromarray(sala[cy:cy + h, cx:cx + w].astype(np.uint8))
fondo = np.asarray(fondo.resize((w * ZOOM, h * ZOOM), Image.NEAREST)).astype(float)

# cada píxel de la pieza, llevado al mapa grande: la media de las muestras que caen dentro
t = (np.arange(w * ZOOM * N) + 0.5) / (ZOOM * N) + cx
s = (np.arange(h * ZOOM * N) + 0.5) / (ZOOM * N) + cy
x, y = np.meshgrid(t, s)
u = (x - X0) / ANCHO
v = (y - (Y0 + PEND * (x - X0))) / ALTO
ok = (u >= 0) & (u < 1) & (v >= 0) & (v < 1)
sx = np.clip(MAPA[0] + u * (MAPA[2] - MAPA[0]), 0, m.shape[1] - 1).astype(int)
sy = np.clip(MAPA[1] + v * (MAPA[3] - MAPA[1]), 0, m.shape[0] - 1).astype(int)
ok &= dentro[sy, sx]
junta = lambda a: a.reshape(h * ZOOM, N, w * ZOOM, N, *a.shape[2:]).sum((1, 3))
n = junta(ok.astype(float))
color = junta(m[sy, sx] * ok[..., None]) / np.maximum(n, 1)[..., None]
cubre = n >= N * N / 2

# la luz de la sala: algo apagado y morado hacia la columna, más cálido hacia la antorcha
k = np.clip((np.arange(w * ZOOM) / ZOOM + cx - X0) / ANCHO, 0, 1)[None, :, None]
color *= np.array([0.72, 0.66, 0.74]) * (1 - k) + np.array([0.90, 0.76, 0.64]) * k
paleta = Image.fromarray(np.clip(color, 0, 255).astype(np.uint8)[cubre][None]).quantize(colors=64, dither=Image.Dither.NONE).convert("RGB")
color[cubre] = np.asarray(paleta)[0]

sombra = np.roll(np.roll(cubre, 2 * ZOOM, 0), -2 * ZOOM, 1) & ~cubre     # la antorcha está a la derecha
fondo[sombra] *= 0.6
fondo[cubre] = color[cubre]
fondo[ndimage.binary_dilation(cubre, iterations=ZOOM - 1) & ~cubre] = (26, 18, 38)
Image.fromarray(np.clip(fondo, 0, 255).astype(np.uint8)).save(ISO / "mapa_pared.png")
print("assets/iso/mapa_pared.png", fondo.shape[1], "x", fondo.shape[0])
