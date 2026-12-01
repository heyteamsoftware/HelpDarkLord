"""El rollo de pergamino que se desenrolla: los papeles de la corte y el pergamino de la mañana.

Parte del dibujo de Gemini (assets/raw/rollo.png: un pergamino abierto, de frente, sobre magenta liso; es una
captura de pantalla de la imagen, con el marco gris del visor alrededor, que aquí se descarta) y saca de
él assets/iso/rollo.png, una sola pieza de ANCHO px de ancho que el juego estira con border-image:

  arriba (ARRIBA px)   el rollo de arriba, con sus pomos de madera, y su sombra sobre la hoja
  centro (TRAMO px)    un tramo de hoja; se repite hacia abajo todo lo que haga falta
  abajo  (ABAJO px)    el rollo de abajo, lo que queda por desenrollar

Los lados miden LADO px (lo que sobresalen los pomos, hasta el canto de la hoja). En sala.html, `.rollo` lo usa
con border-image-slice: ARRIBA LADO ABAJO LADO, y el desenrollado es el alto de la caja creciendo: el rollo de
abajo baja solo. Si cambia alguna medida hay que cambiarla también allí (el programa las escribe al acabar).

El dibujo se reduce a la densidad del resto del juego (1 píxel gordo de Gemini = 1,5 px), se le quita el magenta
y se le acorta la paleta. El tramo que se repite es una franja de la hoja elegida a mano (DESDE) donde los cantos
van rectos, con el interior de un solo color para que no se note la junta.

Uso:  python -P tools/rollo.py     Crea assets/iso/rollo.png y assets/iso/_vista_rollo.png (montado, x4)
"""
import pathlib

import numpy as np
from PIL import Image

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ORIGEN, ISO = RAIZ / "assets" / "raw" / "rollo.png", RAIZ / "assets" / "iso"
ANCHO = 195                        # de pomo a pomo: el 97 % de los 201 px de ancho de la sala
COLORES = 56
CONTORNO = (40, 26, 30)
ARRIBA, ABAJO, LADO = 36, 36, 27   # filas del rollo de arriba (con su sombra) y del de abajo; columnas de cada lado
DESDE, TRAMO = 150, 18             # el tramo de hoja que se repite: fila donde empieza y cuántas filas


def recortado():
    """El pergamino solo, sin magenta, reducido a ANCHO px y con la paleta corta. Devuelve la imagen RGBA."""
    rgb = np.asarray(Image.open(ORIGEN).convert("RGB")).astype(int)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    magenta = (r - g > 100) & (b - g > 100)
    rgb[~magenta & (r - g > 25) & (b - g > 25)] = CONTORNO               # el halo morado entre el contorno y el magenta es contorno
    ys, xs = np.where(magenta)                                           # la caja del magenta: fuera queda el marco de la captura
    caja = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    im = Image.fromarray(rgb.astype(np.uint8)).crop(caja)
    fondo = Image.fromarray((magenta * 255).astype(np.uint8)).crop(caja)
    figura = fondo.point(lambda v: 255 - v)
    x0, y0, x1, y1 = figura.getbbox()
    im, figura = im.crop((x0, y0, x1, y1)), figura.crop((x0, y0, x1, y1))
    oscuro = Image.new("RGB", im.size, CONTORNO)                     # bajo lo transparente, contorno: que el borde no tire a rosa
    im = Image.composite(im, oscuro, figura)
    alto = round(im.height * ANCHO / im.width)
    im = im.resize((ANCHO, alto), Image.LANCZOS).quantize(COLORES, method=Image.MAXCOVERAGE, dither=Image.NONE).convert("RGB")
    alfa = figura.resize((ANCHO, alto), Image.LANCZOS).point(lambda v: 255 if v > 127 else 0)
    im.putalpha(alfa)
    return im


def main():
    im = recortado()
    alto = im.height
    a = np.asarray(im).copy()
    hoja = a[DESDE:DESDE + TRAMO].copy()
    papel = tuple(int(v) for v in np.median(a[alto // 2 - 20:alto // 2 + 20, ANCHO // 2 - 30:ANCHO // 2 + 30].reshape(-1, 4), axis=0))
    DENTRO = LADO + 8                                                    # de aquí hacia el centro la hoja es lisa (sin motas que corten la junta)
    for trozo in (hoja, a[ARRIBA - 6:ARRIBA], a[alto - ABAJO:alto - ABAJO + 4]):
        trozo[:, DENTRO:ANCHO - DENTRO] = papel
    pieza = np.concatenate([a[:ARRIBA], hoja, a[alto - ABAJO:]])
    Image.fromarray(pieza).save(ISO / "rollo.png")

    veces = 5                                                            # vista: montado con el centro repetido, sobre el gris de la sala
    vista = Image.new("RGBA", (ANCHO + 12, ARRIBA + TRAMO * veces + ABAJO + 12), (52, 46, 66, 255))
    vista.alpha_composite(Image.fromarray(np.concatenate([a[:ARRIBA]] + [hoja] * veces + [a[alto - ABAJO:]])), (6, 6))
    vista.resize((vista.width * 4, vista.height * 4), Image.NEAREST).save(ISO / "_vista_rollo.png")
    print(f"rollo.png {pieza.shape[1]}x{pieza.shape[0]} · el pergamino reducido mide {ANCHO}x{alto}")
    print(f"border-image-slice: {ARRIBA} {LADO} {ABAJO} {LADO} · border-width: {ARRIBA / 1.5:.2f}u {LADO / 1.5:.2f}u {ABAJO / 1.5:.2f}u")
    for y in list(range(0, 48)) + list(range(alto - 48, alto)):          # perfil, para elegir ARRIBA, ABAJO y LADO
        fila = np.where(a[y, :, 3] > 0)[0]
        print(y, fila.min() if len(fila) else "-", fila.max() if len(fila) else "-", end=" | " if y % 6 != 5 else "\n")


if __name__ == "__main__":
    main()
