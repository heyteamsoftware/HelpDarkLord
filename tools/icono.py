"""El icono de la app (usuario, 08-12-2026: «solo el sr oscuro»), a partir del dibujo de Gemini assets/iso/_icono_senor.webp.
Hace los mipmaps de Android (el adaptable y los antiguos) y el icono de 512 de la ficha de Google Play (tienda/).
Uso:  python tools/icono.py"""
from pathlib import Path
from PIL import Image, ImageDraw

RAIZ = Path(__file__).resolve().parent.parent
RES = RAIZ / "app" / "android" / "app" / "src" / "main" / "res"
im = Image.open(RAIZ / "assets" / "iso" / "_icono_senor.webp").convert("RGB")     # 1024x1024

cuadrado = im.crop((167, 28, 857, 718))                       # cabeza, cuernos y hombreras
ancho = Image.new("RGB", (1024, 1300), im.getpixel((512, 6)))
ancho.paste(im, (0, 200))
adaptable = ancho.crop((12, 40, 1012, 1040))                   # el móvil solo enseña los 2/3 del centro

def mascara(tam, radio):
    m = Image.new("L", (tam * 4, tam * 4), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, tam * 4 - 1, tam * 4 - 1], radio * 4, fill=255)
    return m.resize((tam, tam), Image.LANCZOS)

def recortado(img, tam, radio):
    r = img.resize((tam, tam), Image.LANCZOS).convert("RGBA")
    r.putalpha(mascara(tam, radio))
    return r

redondo = adaptable.resize((1500, 1500), Image.LANCZOS).crop((250, 250, 1250, 1250))
for carpeta, tam in (("mdpi", 48), ("hdpi", 72), ("xhdpi", 96), ("xxhdpi", 144), ("xxxhdpi", 192)):
    d = RES / f"mipmap-{carpeta}"
    recortado(cuadrado, tam, tam // 6).save(d / "ic_launcher.png")
    recortado(redondo, tam, tam // 2).save(d / "ic_launcher_round.png")
    adaptable.resize((tam * 9 // 4, tam * 9 // 4), Image.LANCZOS).save(d / "ic_launcher_foreground.png")
cuadrado.resize((512, 512), Image.LANCZOS).save(RAIZ / "tienda" / "icono_512.png")
print("icono puesto")
