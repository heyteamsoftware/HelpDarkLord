"""Recorta una hoja de personajes ENTEROS (una fila por personaje: reposo + andar) y la pasa a pixel art.

Uso:  python -P tools/enteros.py [alto] [carpeta] [borde]      (por defecto: 48 enteros 1)
Lee   assets/raw/enteros.jpg
Crea  assets/<carpeta>/<nombre>.png (tira con todos los fotogramas de la fila), enteros.js y _vista_<nombre>.png
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from PIL import Image, ImageChops  # noqa: E402
from pixelar import RAW, mascara_fondo, recortes, tira  # noqa: E402

ALTO = int(sys.argv[1]) if len(sys.argv) > 1 else 48      # altura final del primer personaje; el resto guarda su proporción
DESTINO = RAW.parent / (sys.argv[2] if len(sys.argv) > 2 else "enteros")

# nombre de cada fila y qué fotogramas valen para cada animación (los que no aparecen se descartan)
# arrodilla (opcional): [fotograma bajando, fotograma de rodillas] para arrodillarse ante el trono (sala.html,
#   deRodillas); levantarse es lo mismo al revés. La fila que no lo lleve no se arrodilla. Cuando Gemini dibuje los
#   fotogramas se añaden al final de la fila y se apuntan aquí, por ejemplo:
#   ("campesino", {"base": 0, "respira": 4, "parpadea": 3, "mira": 1, "anda": [5, 9, 8, 7], "arrodilla": [10, 11]}),
FILAS = [
    ("campesino", {"base": 0, "respira": 4, "parpadea": 3, "mira": 1, "anda": [5, 9, 8, 7]}),
    ("orco",      {"base": 0, "respira": 4, "parpadea": 2, "mira": 1, "anda": [7, 6, 8, 9]}),
    ("esqueleto", {"base": 0, "respira": 1, "parpadea": 4, "mira": 2, "anda": [6, 7, 8, 9]}),
    ("bruja",     {"base": 0, "respira": 1, "parpadea": 2, "mira": 3, "anda": [6, 7, 8, 9]}),
]


def main():
    im = Image.open(RAW / "enteros.jpg").convert("RGB")
    rgba = im.copy()
    rgba.putalpha(ImageChops.invert(mascara_fondo(im)))
    filas = recortes(rgba)
    escala = ALTO / filas[0][0].size[1]

    DESTINO.mkdir(parents=True, exist_ok=True)
    meta = {}
    for (nombre, anims), fotogramas in zip(FILAS, filas):
        hoja, info = tira(fotogramas, round(fotogramas[0].size[1] * escala), "arriba", colores=28, borde=len(sys.argv) <= 3 or sys.argv[3] != "0")
        hoja.save(DESTINO / f"{nombre}.png")
        rodillas = anims.get("arrodilla")
        if rodillas is not None and (len(rodillas) != 2 or any(not 0 <= f < info["n"] for f in rodillas)):
            sys.exit(f"{nombre}: «arrodilla» tiene que ser [bajando, de rodillas] con fotogramas de 0 a {info['n'] - 1}")
        info.update(anims)
        meta[nombre] = info
        print(nombre, info)
        lienzo = Image.new("RGB", hoja.size, (70, 62, 92))
        lienzo.paste(hoja, (0, 0), hoja)
        lienzo.resize((hoja.size[0] * 6, hoja.size[1] * 6), Image.NEAREST).save(DESTINO / f"_vista_{nombre}.png")

    (DESTINO / "enteros.js").write_text("const ENT = " + json.dumps(meta, indent=2) + ";\n", encoding="utf-8")


if __name__ == "__main__":
    main()
