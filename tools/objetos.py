"""Recorta una hoja de OBJETOS de Gemini (rejilla de objetos sueltos sobre magenta) y la pasa a pixel art.

Uso:  python -P tools/objetos.py assets/raw/objetos_1.jpg [desde] [ids…]
      Los objetos de la hoja se leen por filas, de izquierda a derecha, y se llaman como los de contenido/objetos.js
      en su orden a partir del número `desde` (por defecto 0), o como los ids que se den.
Crea  assets/iso/objetos/<id>.png (uno por objeto, se conservan entre hojas) y, con todos los que haya:
      assets/iso/objetos.png (tira) · assets/iso/objetos.js (OBJ_SPR: dónde está cada uno y por dónde se agarra)
      assets/iso/_vista_objetos.png (ampliada, para revisar)

Tamaño: el lado más largo de cada objeto, en píxeles del juego (un súbdito mide unos 47). Va por tipo (TAM_TIPO) salvo
que el objeto tenga "tam" en objetos.js. Agarre: por dónde lo coge la mano, en fracción del objeto ([0.5, 0.5] el
centro, por defecto); "agarre" en objetos.js lo cambia (una espada en vertical, por la empuñadura: [0.5, 0.8]).
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from PIL import Image, ImageChops, ImageEnhance  # noqa: E402
from pixelar import mascara_fondo, recortes, contorno  # noqa: E402

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SUELTOS = RAIZ / "assets" / "iso" / "objetos"
TAM_TIPO = {"comida": 10, "arma": 17, "escudo": 12, "herramienta": 15, "absurdo": 14}


def catalogo():
    s = (RAIZ / "contenido" / "objetos.js").read_text(encoding="utf-8")
    return json.loads(s[s.index("{", s.index("const OBJETOS")):s.rindex("}") + 1])


def pixel(trozo, lado):
    f = lado / max(trozo.size)
    p = trozo.resize((max(1, round(trozo.size[0] * f)), max(1, round(trozo.size[1] * f))), Image.BOX)
    alfa = p.getchannel("A").point(lambda v: 255 if v > 110 else 0)
    rgb = Image.new("RGB", p.size, (0, 0, 0))
    rgb.paste(p.convert("RGB"), (0, 0), alfa)
    rgb = ImageEnhance.Color(ImageEnhance.Contrast(rgb).enhance(1.08)).enhance(1.12)
    rgb = rgb.quantize(colors=12, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB")
    out = Image.new("RGBA", (p.size[0] + 2, p.size[1] + 2), (0, 0, 0, 0))   # 1 px de margen para el contorno
    q = rgb.convert("RGBA")
    q.putalpha(alfa)
    out.paste(q, (1, 1))
    return contorno(out)


def main():
    archivo = pathlib.Path(sys.argv[1])
    desde = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    O = catalogo()["objetos"]
    ids = sys.argv[3:] or list(O)[desde:]
    im = Image.open(archivo).convert("RGB")
    rgba = im.copy()
    rgba.putalpha(ImageChops.invert(mascara_fondo(im)))
    trozos = [t for fila in recortes(rgba) for t in fila]
    print(f"{len(trozos)} objetos en la hoja")
    SUELTOS.mkdir(parents=True, exist_ok=True)
    for t, i in zip(trozos, ids):
        lado = O[i].get("tam") or TAM_TIPO.get(O[i]["tipo"], 13)
        pixel(t, lado).save(SUELTOS / f"{i}.png")
        print(f"  {i}: {O[i]['nombre']} ({lado} px)")
    if len(trozos) > len(ids):
        print(f"OJO: hay {len(trozos)} objetos en la hoja y solo {len(ids)} ids: sobran los últimos")

    # la tira con todos los que hay (los de hojas anteriores también), en el orden del catálogo
    hay = [i for i in O if (SUELTOS / f"{i}.png").exists()]
    pngs = [Image.open(SUELTOS / f"{i}.png") for i in hay]
    tira = Image.new("RGBA", (sum(p.size[0] for p in pngs), max(p.size[1] for p in pngs)), (0, 0, 0, 0))
    meta, x = {}, 0
    for i, p in zip(hay, pngs):
        tira.paste(p, (x, 0))
        ax, ay = O[i].get("agarre", [0.5, 0.5])
        meta[i] = {"x": x, "w": p.size[0], "h": p.size[1], "ax": round(ax * p.size[0]), "ay": round(ay * p.size[1])}
        x += p.size[0]
    destino = RAIZ / "assets" / "iso"
    tira.save(destino / "objetos.png")
    (destino / "objetos.js").write_text("// Hecho por tools/objetos.py: dónde está cada objeto en objetos.png y por dónde lo agarra la mano\n"
                                        "const OBJ_SPR = " + json.dumps(meta, separators=(",", ":")) + ";\n", encoding="utf-8")
    vista = Image.new("RGB", tira.size, (70, 62, 92))
    vista.paste(tira, (0, 0), tira)
    vista.resize((tira.size[0] * 6, tira.size[1] * 6), Image.NEAREST).save(destino / "_vista_objetos.png")
    print(f"objetos.png: {len(hay)} objetos")


if __name__ == "__main__":
    main()
