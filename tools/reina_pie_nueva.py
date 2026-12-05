"""La Reina de pie nueva (usuario, 05-12-2026: la de pie no se parecía a la sentada). Monta assets/iso/reina_pie.png
(12 fotogramas de 34x46, el mismo orden que la hoja vieja, ver enteros.js) a partir de las imágenes de Gemini:
  assets/raw/_caras_reina_pie2_gemini.png  de pie, de frente, ojos abiertos  -> base, respira, mira y los gestos
  assets/raw/_caras_reina_pie_gemini.png   la misma con los ojos cerrados    -> parpadea
  assets/raw/_caras_reina_anda_gemini.png  cuatro pasos andando a la derecha -> anda (4-7)
Cada figura se recorta del fondo blanco, se reduce a 46 px de alto promediando solo los píxeles de la figura (sin
halo blanco), se le pone un contorno oscuro de 1 px y se coloca con los pies centrados en x=18.
Uso: python -P tools/reina_pie_nueva.py [--vista]"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

W, H, CX = 34, 46, 18
CONTORNO = (28, 14, 40, 255)


def figuras(ruta):
    """Las figuras de la imagen, de izquierda a derecha: [(rgb, máscara)] recortadas."""
    a = np.array(Image.open(ruta).convert("RGB")).astype(float)
    fg = ~(a.min(2) >= 238)
    fg = nd.binary_fill_holes(nd.binary_opening(fg, iterations=2))
    lab, n = nd.label(fg)
    trozos = []
    for i, sl in enumerate(nd.find_objects(lab), 1):
        m = lab[sl] == i
        if m.sum() > 2000:
            trozos.append((sl[1].start, a[sl], m))
    return [(rgb, m) for _, rgb, m in sorted(trozos, key=lambda t: t[0])]


def reduce(rgb, m):
    h = H - 1                                        # deja 1 px para el contorno de arriba
    w = max(1, round(m.shape[1] * h / m.shape[0]))
    mf = Image.fromarray((m * 255).astype("uint8")).resize((w, h), Image.BOX)
    pm = np.array(mf).astype(float) / 255
    canales = [np.array(Image.fromarray((rgb[..., c] * m).astype("float32"), "F").resize((w, h), Image.BOX)) for c in range(3)]
    col = np.stack(canales, 2) / np.maximum(pm[..., None], 1e-6)
    alfa = pm > 0.5
    out = np.zeros((h, w, 4), np.uint8)
    out[..., :3] = np.clip(col, 0, 255).astype(np.uint8)
    out[..., 3] = np.where(alfa, 255, 0)
    return out


def coloca(fig):
    hoja = np.zeros((H, W, 4), np.uint8)
    h, w = fig.shape[:2]
    x0 = CX - w // 2
    y0 = H - h
    for y in range(h):
        for x in range(w):
            if fig[y, x, 3] and 0 <= x0 + x < W:
                hoja[y0 + y, x0 + x] = fig[y, x]
    op = hoja[..., 3] > 0
    hoja[nd.binary_dilation(op) & ~op] = CONTORNO
    return hoja


pie = coloca(reduce(*figuras("assets/raw/_caras_reina_pie2_gemini.png")[0]))
cerrados = coloca(reduce(*figuras("assets/raw/_caras_reina_pie_gemini.png")[0]))
pasos = [coloca(reduce(*f)) for f in figuras("assets/raw/_caras_reina_anda_gemini.png")]
assert len(pasos) == 4, f"esperaba 4 pasos y hay {len(pasos)}"
orden = [pie, pie, cerrados, pasos[0], *pasos, pie, pie, pie, pie]
Image.fromarray(np.concatenate(orden, 1)).save("assets/iso/reina_pie.png")
print("assets/iso/reina_pie.png", W * len(orden), "x", H)
if "--vista" in sys.argv:
    im = Image.open("assets/iso/reina_pie.png")
    bg = Image.new("RGBA", im.size, (120, 200, 120, 255)); bg.alpha_composite(im)
    bg.resize((im.width * 6, im.height * 6), Image.NEAREST).save("assets/raw/_reina_pie_hoja.png")
