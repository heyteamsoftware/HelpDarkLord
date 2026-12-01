"""El rollo de pergamino que se desenrolla: los papeles de la corte y el pergamino de la mañana.

Dibuja assets/iso/rollo.png, una sola pieza de 189 x 52 píxeles que el juego estira con border-image:

  arriba (18 px)   el rollo de arriba: el papel enrollado entre dos pomos de madera, y debajo su sombra en la hoja
  centro (16 px)   un tramo de hoja con los bordes mordidos; se repite hacia abajo todo lo que haga falta
  abajo  (18 px)   el rollo de abajo, lo que queda por desenrollar

Los lados son de 13 px (el pomo sobresale de la hoja). En sala.html, `.rollo` lo usa con
border-image-slice: 18 13 18 13, y el desenrollado es el alto de la caja creciendo: el rollo de abajo baja solo.

DIBUJO PROVISIONAL hecho por código para montar el mecanismo. El definitivo se pide a Gemini con estas mismas
medidas (o se recorta a ellas) y se guarda encima.

Uso:  python -P tools/rollo.py     Crea assets/iso/rollo.png y assets/iso/_vista_rollo.png (montado, x4)
"""
import pathlib
import random

from PIL import Image

ISO = pathlib.Path(__file__).resolve().parent.parent / "assets" / "iso"
W, ROLLO, TRAMO, LADO = 189, 18, 16, 13

NEGRO = (30, 20, 16, 255)
PAPEL, PAPEL_CLARO, PAPEL_SOMBRA, PAPEL_OSCURO, CANTO = (246, 224, 170, 255), (255, 240, 198, 255), (226, 196, 136, 255), (196, 160, 100, 255), (168, 128, 74, 255)
MADERA = [(72, 40, 22, 255), (112, 66, 32, 255), (156, 98, 46, 255), (198, 138, 70, 255)]     # de sombra a brillo
HOJA_X0, HOJA_X1 = 7, W - 8            # entre qué columnas va la hoja (dentro de los lados)


def cilindro(im, x0, x1, y0, y1, tonos, brillo):
    """Un cilindro tumbado: contorno negro y bandas de sombra a brillo y otra vez a sombra."""
    alto = y1 - y0 + 1
    for y in range(y0, y1 + 1):
        k = (y - y0) / (alto - 1)                        # 0 arriba, 1 abajo
        if y in (y0, y1):
            color = NEGRO
        elif k < 0.2:
            color = tonos[2]
        elif k < 0.38:
            color = brillo
        elif k < 0.6:
            color = tonos[2]
        elif k < 0.82:
            color = tonos[1]
        else:
            color = tonos[0]
        for x in range(x0, x1 + 1):
            im.putpixel((x, y), NEGRO if x in (x0, x1) else color)


def pomo(im, x0, y0):
    """El pomo de madera de un extremo: 9 px de ancho, 16 de alto, con las esquinas redondeadas."""
    cilindro(im, x0, x0 + 8, y0, y0 + 15, MADERA, MADERA[3])
    for dx, dy in ((0, 0), (8, 0), (0, 15), (8, 15)):
        im.putpixel((x0 + dx, y0 + dy), (0, 0, 0, 0))
    for dx, dy in ((1, 1), (7, 1), (1, 14), (7, 14)):
        im.putpixel((x0 + dx, y0 + dy), NEGRO)
    for y in range(y0 + 2, y0 + 14):                     # el anillo: una raya oscura cerca del papel
        im.putpixel((x0 + 6 if x0 == 0 else x0 + 2, y), MADERA[0])


def rollo(im, y0):
    """Un rollo: el papel enrollado (un cilindro claro) con un pomo a cada lado. Ocupa de y0+1 a y0+16."""
    cilindro(im, 6, W - 7, y0 + 3, y0 + 14, [PAPEL_OSCURO, PAPEL_SOMBRA, PAPEL], PAPEL_CLARO)
    for x in range(20, W - 20, 23):                      # vetas del papel enrollado
        for y in range(y0 + 10, y0 + 14):
            im.putpixel((x + (y % 2), y), PAPEL_OSCURO)
    pomo(im, 0, y0 + 1)
    pomo(im, W - 9, y0 + 1)


def hoja(im, y0, y1, azar):
    """Un tramo de hoja entre las filas y0 e y1, con los cantos mordidos."""
    for y in range(y0, y1 + 1):
        entra = azar.choice([0, 0, 0, 1, 1, 2])
        sale = azar.choice([0, 0, 0, 1, 1, 2])
        a, b = HOJA_X0 + entra, HOJA_X1 - sale
        for x in range(a, b + 1):
            d = min(x - a, b - x)
            im.putpixel((x, y), NEGRO if d == 0 else CANTO if d == 1 else PAPEL_SOMBRA if d < 4 else PAPEL)


def main():
    azar = random.Random(7)
    im = Image.new("RGBA", (W, ROLLO + TRAMO + ROLLO), (0, 0, 0, 0))
    hoja(im, ROLLO - 4, ROLLO + TRAMO + 3, azar)         # la hoja asoma bajo el rollo de arriba y entra en el de abajo
    for y, tono in ((ROLLO - 3, PAPEL_OSCURO), (ROLLO - 2, PAPEL_SOMBRA)):          # sombra del rollo de arriba sobre la hoja
        for x in range(HOJA_X0 + 3, HOJA_X1 - 2):
            im.putpixel((x, y), tono)
    for x in range(HOJA_X0 + 3, HOJA_X1 - 2):                                       # y la hoja se oscurece al meterse en el de abajo
        im.putpixel((x, ROLLO + TRAMO + 2), PAPEL_SOMBRA)
    rollo(im, -1)                                        # el de arriba, pegado al borde
    rollo(im, ROLLO + TRAMO + 1)                         # el de abajo
    im.save(ISO / "rollo.png")

    # vista: montado con el centro repetido, sobre el gris de la sala
    veces = 5
    vista = Image.new("RGBA", (W + 12, ROLLO * 2 + TRAMO * veces + 12), (52, 46, 66, 255))
    vista.alpha_composite(im.crop((0, 0, W, ROLLO)), (6, 6))
    for k in range(veces):
        vista.alpha_composite(im.crop((0, ROLLO, W, ROLLO + TRAMO)), (6, 6 + ROLLO + TRAMO * k))
    vista.alpha_composite(im.crop((0, ROLLO + TRAMO, W, ROLLO * 2 + TRAMO)), (6, 6 + ROLLO + TRAMO * veces))
    vista.resize((vista.width * 4, vista.height * 4), Image.NEAREST).save(ISO / "_vista_rollo.png")
    print("rollo.png", im.size)


if __name__ == "__main__":
    main()
