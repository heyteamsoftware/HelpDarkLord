"""Trocea la hoja de UN súbdito (rejilla de fotogramas sobre magenta, de Gemini) y la mete en assets/iso/enteros.js.

Uso:  python -P tools/npc.py <hoja.jpg> <nombre> [alto|raza] [opciones JSON]
      alto: altura en píxeles del fotograma 0 (de pie) en el juego, o el nombre de la raza (ALTO_RAZA); por defecto
      humano. Las demás razas van más altas o más bajas: enanos, goblins y medianos, bastante menos.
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
# Altura de pie en el juego según la raza (Gemini dibuja a todos llenando la casilla: el enano sale tan alto como el
# elfo). Referencia: el campesino mide 45 (+2 de margen); los de la corte no cuentan. Usuario (01-12-2026): «los enanos
# y goblins son más bajos».
ALTO_RAZA = {"humano": 45, "orco": 46, "elfo": 50, "enano": 35, "goblin": 32, "mediano": 31, "troll": 56,
             "esqueleto": 46, "zombi": 44}


def main():
    archivo, nombre = pathlib.Path(sys.argv[1]), sys.argv[2]
    alto = sys.argv[3] if len(sys.argv) > 3 else "humano"          # un número, o una raza de ALTO_RAZA
    alto = ALTO_RAZA[alto] if alto in ALTO_RAZA else int(alto)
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
