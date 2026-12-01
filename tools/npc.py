"""Trocea la hoja de UN súbdito (rejilla de fotogramas sobre magenta, de Gemini) y la mete en assets/iso/enteros.js.

Uso:  python -P tools/npc.py <hoja.jpg> <nombre> [alto] [opciones JSON]
      alto: altura en píxeles del fotograma 0 (de pie) en el juego; por defecto 47, como el campesino.
      opciones: lo que cambie respecto a la plantilla, p. ej. '{"anda": [4, 6], "mano": [[22, 30], [6, 30]]}'
Crea  assets/iso/<nombre>.png (tira), assets/iso/_vista_<nombre>.png (ampliada, para revisar) y su ficha en
      assets/iso/enteros.js, sin tocar las de los demás.

Plantilla (la hoja que se pide a Gemini, 4 columnas × 3 filas, leída por filas):
  0 quieto · 1 respirando · 2 ojos cerrados · 3 mirando de reojo
  4-7 andar
  8 arrodillándose · 9 de rodillas · 10 reverencia · 11 levantándose
Si la hoja trae otro número de fotogramas, hay que dar las animaciones en las opciones.
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from PIL import Image, ImageChops  # noqa: E402
from pixelar import mascara_fondo, recortes, tira  # noqa: E402

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ISO = RAIZ / "assets" / "iso"
PLANTILLA = {"base": 0, "respira": 1, "parpadea": 2, "mira": 3, "anda": [4, 5, 6, 7], "arrodilla": [8, 10]}


def main():
    archivo, nombre = pathlib.Path(sys.argv[1]), sys.argv[2]
    alto = int(sys.argv[3]) if len(sys.argv) > 3 else 47
    anims = {**PLANTILLA, **(json.loads(sys.argv[4]) if len(sys.argv) > 4 else {})}

    im = Image.open(archivo).convert("RGB")
    rgba = im.copy()
    rgba.putalpha(ImageChops.invert(mascara_fondo(im)))
    filas = recortes(rgba)
    fotogramas = [f for fila in filas for f in fila]
    print(f"{len(fotogramas)} fotogramas en {len(filas)} filas: {[len(f) for f in filas]}")
    usados = [anims["base"], anims["respira"], anims["parpadea"], anims["mira"], *anims["anda"], *anims.get("arrodilla", [])]
    if max(usados) >= len(fotogramas):
        sys.exit(f"las animaciones piden el fotograma {max(usados)} y la hoja solo tiene {len(fotogramas)}")

    hoja, info = tira(fotogramas, alto, "arriba", colores=28)
    hoja.save(ISO / f"{nombre}.png")
    info.update(anims)
    vista = Image.new("RGB", hoja.size, (70, 62, 92))
    vista.paste(hoja, (0, 0), hoja)
    vista.resize((hoja.size[0] * 6, hoja.size[1] * 6), Image.NEAREST).save(ISO / f"_vista_{nombre}.png")

    js = ISO / "enteros.js"
    s = js.read_text(encoding="utf-8")
    ent = json.loads(s[s.index("{"):s.rindex("}") + 1])
    ent[nombre] = info
    js.write_text("const ENT = " + json.dumps(ent, indent=2) + ";\n", encoding="utf-8")
    print(nombre, info)
    if "mano" not in info:
        print("FALTA la mano: mira _vista_" + nombre + ".png y vuelve a lanzarlo con '{\"mano\": [[x, y], [x, y]]}'")


if __name__ == "__main__":
    main()
