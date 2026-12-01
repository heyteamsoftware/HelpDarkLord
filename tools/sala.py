"""Pasa la pantalla de la sala (imagen vertical de Gemini) a la resolución lógica del juego.

Uso:  python -P tools/sala.py <archivo en assets/raw>
Crea  assets/iso/sala.png (134x240 por K), pergamino.png (franja superior, para el marco elástico), delante.png (reposabrazos que tapan al sentado) y _vista_sala.png (x3)
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from PIL import Image, ImageEnhance  # noqa: E402
from pixelar import K, NATIVO  # noqa: E402

RAIZ = pathlib.Path(__file__).resolve().parent.parent
# Rejilla real del dibujo: Gemini pinta cada "píxel gordo" de 5,74 px en una imagen de 768 de ancho (134x240).
# K (en pixelar.py) la amplía un poco para ganar definición.
ANCHO, ALTO = round(NATIVO[0] * K), round(NATIVO[1] * K)
ALTO_PERGAMINO = round(50 * K)
# rectángulos (x, y, ancho, alto, en píxeles de la sala ya ampliada) con los reposabrazos cercanos: trono grande y trono pequeño
DELANTE = [(145, 143, 22, 30), (176, 157, 17, 13), (177, 170, 6, 9)]


def main():
    im = Image.open(RAIZ / "assets" / "raw" / sys.argv[1]).convert("RGB")
    s = im.resize((ANCHO, ALTO), Image.BOX)
    s = ImageEnhance.Contrast(s).enhance(1.06)
    s = s.quantize(colors=96, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB")
    destino = RAIZ / "assets" / "iso"
    s.save(destino / "sala.png")
    s.crop((0, 0, ANCHO, ALTO_PERGAMINO)).save(destino / "pergamino.png")
    # Lo que va POR DELANTE de quien se sienta: reposabrazos y pata cercanos de cada trono (todo lo que no es rojo).
    delante = Image.new("RGBA", s.size, (0, 0, 0, 0))
    for x, y, w, h in DELANTE:
        for j in range(y, y + h):
            for i in range(x, x + w):
                r, g, b = s.getpixel((i, j))
                if not (r > 70 and r > 1.8 * g and r > 1.8 * b):
                    delante.putpixel((i, j), (r, g, b, 255))
    delante.save(destino / "delante.png")
    s.resize((ANCHO * 3, ALTO * 3), Image.NEAREST).save(destino / "_vista_sala.png")
    print(im.size, "->", s.size)


if __name__ == "__main__":
    main()
