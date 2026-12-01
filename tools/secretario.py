"""Goblin secretario (escriba, político, músico, tesorero) a partir de una hoja de Gemini en rejilla SIN rayas.

Cada fotograma trae al goblin sentado a su mesa. Gemini dibuja la mesa casi en el mismo sitio de cada celda, pero
no exactamente; aquí cada fotograma se desliza hasta que su mesa cae encima de la del fotograma 0 (se compara la
mitad de abajo, patas y canto, donde nunca está el goblin), y todos salen en celdas iguales: la mesa no baila
aunque el goblin levante los brazos o se agache.

Uso:  python -P tools/secretario.py <archivo en assets/raw> <nombre> <alto> [columnas] [filas] [fotogramas] [luz] [color] [colores] [espejo] [piel]
        alto        altura final en píxeles del fotograma 0 (goblin con su mesa)
        fotogramas  índices de celda a conservar, en el orden en que deben quedar ("todos" por defecto)
        luz, color  retoque de brillo y saturación para igualar el tono al resto de la sala (1 = como viene)
        colores     tamaño de la paleta (48 por defecto)
        espejo      1 = voltea la hoja (si Gemini lo dibujó mirando al otro lado que sus compañeros)
        piel        "r,g,b": color medio que debe tener la piel verde del goblin (para que los cuatro sean del mismo
                    verde aunque cada hoja haya salido de un tono)
Crea  assets/iso/<nombre>.png, _vista_<nombre>.png (x6) y actualiza sprites.js (const SPR); el punto de apoyo
      (px) es la esquina izquierda de la mesa del fotograma 0
"""
import json
import pathlib
import sys

import numpy as np
from scipy import ndimage

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from PIL import Image, ImageChops, ImageEnhance  # noqa: E402
from pixelar import RAW, mascara_fondo, tira  # noqa: E402

DESTINO = RAW.parent / "iso"
BUSCA = 60           # cuánto se busca alrededor del primer tanteo (píxeles de la hoja)
AIRE = 400           # margen del lienzo común: lo que puede estar corrida la mesa de una celda a otra


def celdas(rgba, columnas, filas):
    cw, ch = rgba.size[0] / columnas, rgba.size[1] / filas
    out = []
    for f in range(filas):
        for c in range(columnas):
            a = np.array(rgba.crop((round(c * cw), round(f * ch), round((c + 1) * cw), round((f + 1) * ch))))
            opaco = a[..., 3] > 110
            etiquetas, total = ndimage.label(opaco)
            if total > 1:                                    # fuera motas y destellos sueltos: solo el dibujo
                areas = ndimage.sum(opaco, etiquetas, range(1, total + 1))
                for i, area in enumerate(areas):
                    if area < areas.max() * 0.03:
                        a[etiquetas == i + 1] = 0
            out.append(a)
    return out


def encaja(a, ref, zona):
    """Desplazamiento (dx, dy) que mejor casa la mesa de `a` con la de `ref` dentro de `zona` (máscara).

    Primer tanteo: casar la esquina de abajo a la izquierda de los dos dibujos (la pata de la mesa); alrededor de
    ahí se busca el desplazamiento con el que patas y canto de la mesa coinciden mejor.
    """
    def caja(m):
        ys, xs = np.nonzero(m[..., 3] > 110)
        return xs.min(), ys.max()
    (rx, ry), (ax, ay) = caja(ref), caja(a)
    gx, gy = int(rx - ax), int(ry - ay)
    ys, xs = np.nonzero(zona)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    blanco = ref[y0:y1, x0:x1, :3].astype(int)
    m = zona[y0:y1, x0:x1]
    M = BUSCA + max(abs(gx), abs(gy)) + 4
    relleno = np.zeros((a.shape[0] + 2 * M, a.shape[1] + 2 * M, 4), a.dtype)
    relleno[..., :3] = (255, 0, 255)
    relleno[M:-M, M:-M] = np.where(a[..., 3:] > 110, a, relleno[M:-M, M:-M])

    def coste(dx, dy):
        trozo = relleno[y0 + M - dy:y1 + M - dy, x0 + M - dx:x1 + M - dx, :3].astype(int)
        return np.abs(trozo - blanco).sum(axis=2)[m].mean()

    _, bx, by = min(((coste(dx, dy), dx, dy) for dy in range(gy - BUSCA, gy + BUSCA + 1, 3) for dx in range(gx - BUSCA, gx + BUSCA + 1, 3)))
    c, bx, by = min(((coste(dx, dy), dx, dy) for dy in range(by - 3, by + 4) for dx in range(bx - 3, bx + 4)))
    return bx, by, c


def main():
    arg = lambda i, d: sys.argv[i] if len(sys.argv) > i else d
    archivo, nombre, alto = sys.argv[1], sys.argv[2], int(sys.argv[3])
    columnas, filas = int(arg(4, 4)), int(arg(5, 4))
    luz, color, colores = float(arg(7, 1)), float(arg(8, 1)), int(arg(9, 48))
    im = Image.open(RAW / archivo).convert("RGB")
    rgba = im.copy()
    rgba.putalpha(ImageChops.invert(mascara_fondo(im)))
    todas = celdas(rgba, columnas, filas)
    if arg(6, "todos") != "todos":
        todas = [todas[int(i)] for i in sys.argv[6].split(",")]
    if arg(10, "0") == "1":
        todas = [np.ascontiguousarray(a[:, ::-1]) for a in todas]

    ref = todas[0]
    ys, xs = np.nonzero(ref[..., 3] > 110)
    zona = ref[..., 3] > 110
    zona[:ys.min() + int((ys.max() - ys.min()) * 0.62)] = False     # solo patas y canto de la mesa
    h, w = ref.shape[:2]
    lienzos = []
    for i, a in enumerate(todas):
        dx, dy, c = (0, 0, 0) if i == 0 else encaja(a, ref, zona)
        print(f"  fotograma {i}: corrido {dx:+d},{dy:+d}  (desajuste {c:.0f})")
        lienzo = np.zeros((h + 2 * AIRE, w + 2 * AIRE, 4), np.uint8)
        lienzo[AIRE + dy:AIRE + dy + h, AIRE + dx:AIRE + dx + w] = a
        lienzos.append(lienzo)
    union = np.any([l[..., 3] > 110 for l in lienzos], axis=0)
    ys2, xs2 = np.nonzero(union)
    caja = (xs2.min(), ys2.min(), xs2.max() + 1, ys2.max() + 1)
    if arg(11, ""):                                          # la piel (lo verdoso), al verde común
        meta_piel = np.array([float(v) for v in sys.argv[11].split(",")])
        def verdoso(l):
            r, g, b = (l[..., i].astype(int) for i in range(3))
            return (l[..., 3] > 110) & (g > r + 4) & (g > b + 14)
        media = np.concatenate([l[verdoso(l)][:, :3] for l in lienzos]).mean(axis=0)
        print("  piel:", media.round(), "->", meta_piel)
        for l in lienzos:
            m = verdoso(l)
            l[m, :3] = np.clip(l[m, :3] * (meta_piel / media), 0, 255).astype(np.uint8)
    iguales = []
    for l in lienzos:
        fr = Image.fromarray(l).crop(caja)
        if luz != 1 or color != 1:
            rgb = ImageEnhance.Color(ImageEnhance.Brightness(fr.convert("RGB")).enhance(luz)).enhance(color)
            rgb.putalpha(fr.getchannel("A"))
            fr = rgb
        iguales.append(fr)
    alto_celda = round(alto * (caja[3] - caja[1]) / (ys.max() + 1 - ys.min()))
    hoja, info = tira(iguales, alto_celda, "caja", colores=colores, borde=True)      # con el reborde oscuro del resto de figuras
    # punto de apoyo: la esquina izquierda de la mesa en reposo (así los cuatro se colocan igual, tengan el aire
    # que tengan sus celdas para los brazos en alto)
    xs0 = np.nonzero(lienzos[0][..., 3] > 110)[1]
    info["px"] = 1 + round((xs0.min() - caja[0]) * alto_celda / (caja[3] - caja[1]))
    info["reposo"] = round((xs0.max() + 1 - xs0.min()) * alto_celda / (caja[3] - caja[1]))    # ancho del goblin con su mesa
    hoja.save(DESTINO / f"{nombre}.png")
    vista = Image.new("RGB", hoja.size, (70, 62, 92))
    vista.paste(hoja, (0, 0), hoja)
    vista.resize((hoja.size[0] * 6, hoja.size[1] * 6), Image.NEAREST).save(DESTINO / f"_vista_{nombre}.png")

    js = DESTINO / "sprites.js"
    meta = json.loads(js.read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";")) if js.exists() else {}
    meta[nombre] = info
    js.write_text("const SPR = " + json.dumps(meta, indent=2) + ";" + chr(10), encoding="utf-8")
    print(nombre, info)


if __name__ == "__main__":
    main()
