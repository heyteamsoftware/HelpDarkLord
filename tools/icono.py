"""Icono de la app de Android a partir de un dibujo (de Gemini o del usuario), sin tocarlo más que para encajarlo.

Uso:  python -P tools/icono.py assets/raw/portadas/icono_casco.png [color de fondo, p. ej. 130D1A]

Deja el dibujo cuadrado (tal cual viene, con su margen) y crea, para cada
densidad (mdpi … xxxhdpi), en app/android/app/src/main/res/mipmap-*/:
  ic_launcher.png             (48…192 px, cuadrado con las esquinas un poco redondeadas)
  ic_launcher_round.png       (el mismo, en círculo)
  ic_launcher_foreground.png  (108…432 px: el icono adaptativo de Android 8+, con el dibujo dentro de la zona segura
                               del 66 % para que el móvil pueda recortarlo en círculo, gota o cuadrado sin comérselo)
El fondo del icono adaptativo es el color de values/ic_launcher_background.xml: el de la esquina del dibujo (o el que se
dé), para que no se note dónde acaba el dibujo.
Escala con NEAREST si el dibujo es pixel art pequeño (para que no se emborrone) y con LANCZOS si es grande.
"""
import pathlib
import sys

from PIL import Image, ImageDraw

RAIZ = pathlib.Path(__file__).resolve().parent.parent
RES = RAIZ / "app/android/app/src/main/res"
DENSIDADES = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}


def util(im):
    """Lo deja cuadrado y centrado, rellenando con el color de la esquina."""
    lado = max(im.size)
    out = Image.new("RGBA", (lado, lado), im.convert("RGBA").getpixel((0, 0)))
    out.paste(im.convert("RGBA"), ((lado - im.size[0]) // 2, (lado - im.size[1]) // 2))
    return out


def recorte(im):
    """El dibujo sin su fondo (lo del color de la esquina que toca el borde se vuelve transparente), ceñido."""
    rgb = im.convert("RGB")
    w, h = rgb.size
    fondo = rgb.getpixel((0, 0))
    cerca = lambda p: sum(abs(a - b) for a, b in zip(p, fondo)) < 40
    px = rgb.load()
    visto, pila = set(), [(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)]
    while pila:
        x, y = pila.pop()
        if (x, y) in visto or not (0 <= x < w and 0 <= y < h) or not cerca(px[x, y]):
            continue
        visto.add((x, y))
        pila += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
    out = im.convert("RGBA")
    a = out.load()
    for x, y in visto:
        a[x, y] = (0, 0, 0, 0)
    return out.crop(out.getbbox())


def escala(im, lado):
    filtro = Image.NEAREST if max(im.size) <= 256 else Image.LANCZOS
    return im.resize((lado, lado), filtro)


def mascara(lado, redondo):
    m = Image.new("L", (lado * 4, lado * 4), 0)
    d = ImageDraw.Draw(m)
    if redondo:
        d.ellipse((0, 0, lado * 4 - 1, lado * 4 - 1), fill=255)
    else:
        d.rounded_rectangle((0, 0, lado * 4 - 1, lado * 4 - 1), radius=lado * 4 // 8, fill=255)
    return m.resize((lado, lado), Image.LANCZOS)


def main():
    dibujo = util(Image.open(sys.argv[1]))
    suelto = recorte(dibujo)
    color = "#" + (sys.argv[2].lstrip("#").upper() if len(sys.argv) > 2 else "%02X%02X%02X" % dibujo.getpixel((0, 0))[:3])
    for d, lado in DENSIDADES.items():
        carpeta = RES / f"mipmap-{d}"
        base = escala(dibujo, lado)
        for nombre, redondo in (("ic_launcher.png", False), ("ic_launcher_round.png", True)):
            o = Image.new("RGBA", (lado, lado), (0, 0, 0, 0))
            o.paste(base, (0, 0), mascara(lado, redondo))
            o.save(carpeta / nombre, optimize=True)
        # adaptativo: lienzo de 108/48 del icono; el dibujo sin fondo, en el 56 % central (dentro del círculo de 66 que
        # nunca se recorta), sobre el color de fondo
        total = round(lado * 108 / 48)
        f = total * 0.56 / max(suelto.size)
        tam = (max(1, round(suelto.size[0] * f)), max(1, round(suelto.size[1] * f)))
        fg = Image.new("RGBA", (total, total), (0, 0, 0, 0))
        fg.paste(suelto.resize(tam, Image.LANCZOS), ((total - tam[0]) // 2, (total - tam[1]) // 2))
        fg.save(carpeta / "ic_launcher_foreground.png", optimize=True)
        print(d, lado, total)
    (RES / "values/ic_launcher_background.xml").write_text(
        '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'
        f'    <color name="ic_launcher_background">{color}</color>\n</resources>', encoding="utf-8")
    vista = Image.new("RGBA", (192 * 3 + 40, 212), (40, 40, 40, 255))
    for i, n in enumerate(("ic_launcher.png", "ic_launcher_round.png")):
        vista.paste(Image.open(RES / "mipmap-xxxhdpi" / n), (10 + i * 202, 10), Image.open(RES / "mipmap-xxxhdpi" / n))
    fg = Image.open(RES / "mipmap-xxxhdpi/ic_launcher_foreground.png")   # el móvil enseña solo los 72 centrales de 108
    fg = fg.crop((fg.width // 6, fg.height // 6, fg.width * 5 // 6, fg.height * 5 // 6)).resize((192, 192), Image.LANCZOS)
    fondo = Image.new("RGBA", (192, 192), color)
    fondo.paste(fg, (0, 0), fg)
    vista.paste(fondo, (10 + 2 * 202, 10), mascara(192, True))
    vista.save(RAIZ / "assets/raw/portadas/_vista_icono.png")
    print("vista: assets/raw/portadas/_vista_icono.png")


if __name__ == "__main__":
    main()
