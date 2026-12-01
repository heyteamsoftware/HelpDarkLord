"""Botón pequeño de música (encendida / apagada), sacado del arte de los botones que ya hay en la sala.

Los cuatro botones grandes vienen pintados dentro de sala.png. Para que el de música tenga el mismo aspecto no se
dibuja un marco nuevo: se toman las esquinas y los bordes del botón DENEGAR, se encogen a un cuadrado y se
recolorean (morado encendido, gris apagado). Encima va una nota musical en el crema de los rótulos.

Uso:  python -P tools/boton_musica.py
Crea  assets/iso/musica.png (dos fotogramas seguidos: encendida, apagada) y _vista_musica.png
"""
import colorsys
import pathlib

from PIL import Image

ISO = pathlib.Path(__file__).resolve().parent.parent / "assets" / "iso"
LADO = 19                     # píxeles del lienzo del juego (201x360)
ESQ = 6                       # tamaño de cada esquina copiada
ZONA = (6, 298, 100, 326)     # dónde buscar el botón DENEGAR dentro de sala.png
FONDO_PANEL = (26, 24, 38)

NOTA = [
    "..#######",
    "..#######",
    "..#.....#",
    "..#.....#",
    "..#.....#",
    ".##....##",
    "###...###",
    "###...###",
    ".#.....#.",
]
CREMA, SOMBRA, TINTA = (246, 231, 189), (196, 168, 120), (26, 16, 32)


def caja_boton(sala):
    """Caja del botón: lo que dentro de la zona es claramente rojo."""
    x0, y0, x1, y1 = ZONA
    xs, ys = [], []
    for y in range(y0, y1):
        for x in range(x0, x1):
            r, g, b = sala.getpixel((x, y))[:3]
            if r > 110 and r > g * 2 and r > b * 2:
                xs.append(x); ys.append(y)
    return min(xs) - 1, min(ys) - 1, max(xs) + 2, max(ys) + 2      # con su contorno oscuro


def recolorea(im, tono, saturacion, brillo):
    out = im.copy()
    px = out.load()
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = px[x, y]
            h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
            if s > 0.35 and v > 0.2:                                # solo el rojo del botón; el contorno se queda
                r, g, b = colorsys.hsv_to_rgb(tono, s * saturacion, min(1, v * brillo))
                px[x, y] = (round(r * 255), round(g * 255), round(b * 255), a)
    return out


def icono(im, color, sombra, tachada):
    px = im.load()
    ox, oy = (LADO - len(NOTA[0])) // 2, (LADO - len(NOTA)) // 2
    puntos = [(ox + x, oy + y) for y, fila in enumerate(NOTA) for x, c in enumerate(fila) if c == "#"]
    for x, y in puntos:                                             # contorno oscuro, como el de los rótulos
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                px[x + dx, y + dy] = TINTA + (255,)
    for x, y in puntos:
        px[x, y] = (sombra if y - oy >= 7 else color) + (255,)
    if tachada:                                                     # aspa roja de esquina a esquina
        for i in range(4, LADO - 4):
            for dx in (-1, 0, 1, 2):
                px[i + dx, LADO - 1 - i] = TINTA + (255,)
        for i in range(5, LADO - 5):
            for dx in (0, 1):
                px[i + dx, LADO - 1 - i] = (214, 40, 52, 255)


def main():
    sala = Image.open(ISO / "sala.png").convert("RGBA")
    x0, y0, x1, y1 = caja_boton(sala)
    boton = sala.crop((x0, y0, x1, y1))
    w, h = boton.size
    base = Image.new("RGBA", (LADO, LADO), (0, 0, 0, 0))
    medio = LADO - 2 * ESQ
    # relleno y bordes: franjas limpias del botón (pegadas a la esquina izquierda, antes del rótulo)
    base.paste(boton.crop((ESQ, ESQ, ESQ + 1, h - ESQ)).resize((medio, medio), Image.NEAREST), (ESQ, ESQ))
    base.paste(boton.crop((ESQ, 0, ESQ + 1, ESQ)).resize((medio, ESQ), Image.NEAREST), (ESQ, 0))
    base.paste(boton.crop((ESQ, h - ESQ, ESQ + 1, h)).resize((medio, ESQ), Image.NEAREST), (ESQ, LADO - ESQ))
    base.paste(boton.crop((0, ESQ, ESQ, ESQ + 1)).resize((ESQ, medio), Image.NEAREST), (0, ESQ))
    base.paste(boton.crop((w - ESQ, ESQ, w, ESQ + 1)).resize((ESQ, medio), Image.NEAREST), (LADO - ESQ, ESQ))
    for (sx, sy), (dx, dy) in (((0, 0), (0, 0)), ((w - ESQ, 0), (LADO - ESQ, 0)), ((0, h - ESQ), (0, LADO - ESQ)), ((w - ESQ, h - ESQ), (LADO - ESQ, LADO - ESQ))):
        base.paste(boton.crop((sx, sy, sx + ESQ, sy + ESQ)), (dx, dy))

    encendida = recolorea(base, 0.76, 0.85, 1.0)                    # morado
    apagada = recolorea(base, 0.72, 0.25, 0.62)                     # gris apagado
    icono(encendida, CREMA, SOMBRA, False)
    icono(apagada, (150, 142, 160), (112, 104, 124), True)
    tira = Image.new("RGBA", (LADO * 2, LADO), (0, 0, 0, 0))
    tira.paste(encendida, (0, 0)); tira.paste(apagada, (LADO, 0))
    tira.save(ISO / "musica.png")

    # vista: los dos estados colocados abajo, en el centro, sobre los botones de la sala
    vista = Image.new("RGB", (201 * 2 + 4, 75), (0, 0, 0))
    for i in (0, 1):
        trozo = sala.crop((0, 285, 201, 360))
        trozo.alpha_composite(tira.crop((LADO * i, 0, LADO * (i + 1), LADO)), ((201 - LADO) // 2, 75 - LADO - 1))
        vista.paste(trozo, (i * 205, 0))
    vista.resize((vista.width * 4, vista.height * 4), Image.NEAREST).save(ISO / "_vista_musica.png")
    print("botón", (x0, y0, x1, y1), "->", tira.size)


if __name__ == "__main__":
    main()
