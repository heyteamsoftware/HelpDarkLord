"""Portada alargada para móviles 20:9 (la del usuario: assets/raw/portadas/portada_movil_usuario.png, 688x1536).

Igual que con la portada normal (assets/iso/portada.webp): se borra «DÍA 1» del cuaderno que el goblin enseña (el
juego escribe encima el día de verdad, #menuDia) y se recortan los dos botones para ponerlos encima y que se hundan al
pulsarlos. Las cajas, en píxeles de la portada; en sala.html van en % (ver #menu.alta).

Salida: assets/iso/portada_alta.webp, menu_iniciar_alta.png, menu_opciones_alta.png

Uso:  python -P tools/portada_alta.py
"""
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
ORIGEN = RAIZ / "assets/raw/portadas/portada_movil_usuario.png"
ISO = RAIZ / "assets/iso"

PAPEL = (262, 1126, 304, 1181)            # lo escrito en el cuaderno (DÍA 1), se tapa con el color del papel
INICIAR = (155, 1324, 534, 1403)
OPCIONES = (155, 1404, 534, 1483)

im = Image.open(ORIGEN).convert("RGB")
print("portada", im.size)

# el color del papel: el más repetido en una franja limpia a la izquierda del texto
x0, y0, x1, y1 = PAPEL
muestra = im.crop((x0 - 2, y0, x0 + 4, y1)).getcolors(4096)
papel = max(muestra)[1]
im.paste(papel, PAPEL)

im.save(ISO / "portada_alta.webp", quality=92, method=6)
im.crop(INICIAR).save(ISO / "menu_iniciar_alta.png", optimize=True)
im.crop(OPCIONES).save(ISO / "menu_opciones_alta.png", optimize=True)

W, H = im.size
pc = lambda v, t: f"{100 * v / t:.3f}%"
print("papel", papel)
print("cuaderno: left", pc(x0, W), "top", pc(y0, H), "width", pc(x1 - x0, W), "height", pc(y1 - y0, H))
for nombre, (a, b, c, d) in (("iniciar", INICIAR), ("opciones", OPCIONES)):
    print(nombre, "left", pc(a, W), "top", pc(b, H), "width", pc(c - a, W), "height", pc(d - b, H))
