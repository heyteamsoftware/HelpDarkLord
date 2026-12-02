"""La mesa de un goblin secretario, vacía: lo que se queda en su sitio cuando se va a dormir (ver LA NOCHE en sala.html).

Gemini dibuja la mesa y el taburete sin el goblin (pidiéndolo con el fotograma 0 de su hoja como referencia). Aquí se
le quita el fondo magenta y se busca la escala y el sitio con los que sus patas y su canto caen encima de los de la
mesa del fotograma 0 (la mitad de abajo, donde casi nunca está el goblin); se iguala el tono al de la hoja y se
guarda como una hoja de un solo fotograma con las mismas medidas y el mismo punto de apoyo que la del goblin.

Uso:  python -P tools/mesa_vacia.py <imagen de Gemini> <hoja del goblin> <nombre>
        p. ej.  python -P tools/mesa_vacia.py assets/raw/escriba_mesa/escriba_mesa_vacia.png goblin_escriba goblin_escriba_vacia
Crea  assets/iso/<nombre>.png, _vista_<nombre>.png (la mesa sola y encima del goblin, para revisar) y su ficha en
      sprites.js (SPR)
"""
import json
import pathlib
import sys

import numpy as np
from scipy import ndimage

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from PIL import Image, ImageChops  # noqa: E402
from pixelar import mascara_fondo  # noqa: E402

ISO = pathlib.Path(__file__).resolve().parent.parent / "assets" / "iso"
OPACO = 110


def limpia(im):
    """Sin el magenta y sin motas sueltas, recortada a lo que hay dibujado."""
    rgb = im.convert("RGB")
    rgba = rgb.copy()
    rgba.putalpha(ImageChops.invert(mascara_fondo(rgb)))
    a = np.array(rgba)
    opaco = a[..., 3] > OPACO
    etiquetas, total = ndimage.label(opaco)
    if total > 1:
        areas = ndimage.sum(opaco, etiquetas, range(1, total + 1))
        for i, area in enumerate(areas):
            if area < areas.max() * 0.03:
                a[etiquetas == i + 1] = 0
    ys, xs = np.nonzero(a[..., 3] > OPACO)
    return Image.fromarray(a).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))


def main():
    archivo, hoja, nombre = sys.argv[1:4]
    spr_js = ISO / "sprites.js"
    SPR = json.loads(spr_js.read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";"))
    m = SPR[hoja]
    ref = np.array(Image.open(ISO / f"{hoja}.png").convert("RGBA").crop((0, 0, m["w"], m["h"])))
    ropaco = ref[..., 3] > OPACO
    ys, xs = np.nonzero(ropaco)
    zona = ropaco.copy()
    zona[:ys.min() + int((ys.max() - ys.min()) * 0.62)] = False      # patas y canto
    zx = np.nonzero(zona)[1]
    ancho_zona = zx.max() + 1 - zx.min()
    mesa = limpia(Image.open(archivo))

    mejor = None
    for ancho in range(int(ancho_zona * 0.75), int(ancho_zona * 1.3) + 1):
        alto = max(1, round(mesa.size[1] * ancho / mesa.size[0]))
        p = np.array(mesa.resize((ancho, alto), Image.LANCZOS))
        pop = p[..., 3] > OPACO
        for dy in range(ys.max() + 1 - alto - 3, ys.max() + 1 - alto + 4):         # las patas, abajo del todo
            for dx in range(zx.min() - 6, zx.min() + 7):
                lienzo = np.zeros_like(ropaco)
                col = np.zeros(ref.shape[:2] + (3,), int)
                y0, x0 = max(0, dy), max(0, dx)
                y1, x1 = min(ref.shape[0], dy + alto), min(ref.shape[1], dx + ancho)
                if y1 <= y0 or x1 <= x0:
                    continue
                lienzo[y0:y1, x0:x1] = pop[y0 - dy:y1 - dy, x0 - dx:x1 - dx]
                col[y0:y1, x0:x1] = p[y0 - dy:y1 - dy, x0 - dx:x1 - dx, :3]
                # en la zona de la mesa: que haya mesa donde la había (y del mismo color); fuera de la hoja nada
                falta = (zona & ~lienzo).sum()
                sobra = (lienzo & ~ropaco)[ys.min() + int((ys.max() - ys.min()) * 0.62):].sum()
                color = np.abs(col - ref[..., :3])[zona & lienzo].mean() if (zona & lienzo).any() else 255
                coste = falta * 3 + sobra * 2 + color * 0.15 * zona.sum() / 100
                if mejor is None or coste < mejor[0]:
                    mejor = (coste, ancho, alto, dx, dy)
    coste, ancho, alto, dx, dy = mejor
    print(f"mesa a {ancho}x{alto}, en ({dx}, {dy}); desajuste {coste:.0f}")
    p = np.array(mesa.resize((ancho, alto), Image.LANCZOS))
    p[..., 3] = np.where(p[..., 3] > OPACO, 255, 0)
    salida = Image.new("RGBA", (m["w"], m["h"]))
    salida.alpha_composite(Image.fromarray(p), (max(0, dx), max(0, dy)), (max(0, -dx), max(0, -dy)))
    s = np.array(salida)
    # el tono: el de la mesa de la hoja, en la zona donde coinciden
    ambas = zona & (s[..., 3] > 0)
    if ambas.any():
        factor = ref[..., :3][ambas].mean(axis=0) / np.maximum(1, s[..., :3][ambas].mean(axis=0))
        # solo a la madera (pardos y oscuros): los papeles, las teclas y las monedas se quedan con su color
        r, g, b_ = (s[..., i].astype(int) for i in range(3))
        madera = (s[..., 3] > 0) & (r >= g) & (g >= b_ - 10) & (r + g + b_ < 420)
        s[..., :3][madera] = np.clip(s[..., :3][madera] * factor, 0, 255).astype(np.uint8)
        print("tono x", factor.round(2))
    salida = Image.fromarray(s)
    salida.save(ISO / f"{nombre}.png")
    vista = Image.new("RGBA", (m["w"] * 2 + 4, m["h"]), (70, 62, 92, 255))
    vista.alpha_composite(salida, (0, 0))
    vista.alpha_composite(Image.fromarray(ref), (m["w"] + 4, 0))
    junta = Image.fromarray(ref).copy()
    vista.alpha_composite(salida, (m["w"] + 4, 0))
    vista.alpha_composite(junta, (m["w"] + 4, 0))
    vista.resize((vista.size[0] * 6, vista.size[1] * 6), Image.NEAREST).save(ISO / f"_vista_{nombre}.png")
    SPR[nombre] = {"w": m["w"], "h": m["h"], "n": 1, "px": m["px"], **({"py": m["py"]} if "py" in m else {})}
    spr_js.write_text("const SPR = " + json.dumps(SPR, indent=2) + ";" + chr(10), encoding="utf-8")
    print(nombre, SPR[nombre])


if __name__ == "__main__":
    main()
