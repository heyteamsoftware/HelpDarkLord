"""Escriba goblin a partir de una hoja en la que cada fotograma trae el goblin CON su mesa entera.

Gemini dibuja la mesa casi igual en todos los fotogramas, pero no idéntica ni en el mismo sitio. Aquí se encaja:
  1. cada fotograma se desliza hasta que su mesa coincide con la de referencia (el fotograma de la mesa sola): se
     busca el desplazamiento que mejor casa la mitad de abajo, patas y canto delantero, donde nunca está el goblin;
  2. de cada fotograma solo se conserva lo que es DISTINTO de la mesa de referencia (el goblin, la pluma, la
     hoja en la mano...). Lo que coincide con la mesa se descarta: en el juego la mesa es siempre la misma.
     El tintero y las hojas de encima de la mesa son de la mesa fija, no de cada fotograma (si no, se duplican).
Así la mesa no puede moverse ni cambiar, y el goblin queda respecto a ella tal como lo dibujó Gemini.

Uso:  python -P tools/escriba_entero.py [archivo en assets/raw] [ancho de mesa en unidades nativas] [espejo 0/1]
Crea  assets/iso/escriba_mesa.png, escriba.png (tira del goblin), _vista_escriba.png y actualiza sprites.js
"""
import json
import pathlib
import sys

import numpy as np
from scipy import ndimage

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from PIL import Image, ImageFilter  # noqa: E402
from pixelar import K, RAW, recortes  # noqa: E402

DESTINO = RAW.parent / "iso"
MARGEN = 60          # aire alrededor de la mesa de referencia, para brazos en alto y plumas
CON_HOJA = {5}       # fotogramas en los que el goblin tiene una hoja en las manos (cuando la levanta)


def sin_fondo(im):
    a = np.asarray(im).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    fondo = (g < 90) & (r > 150) & (b > 150)
    m = Image.fromarray((fondo * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))
    out = im.copy()
    out.putalpha(m.point(lambda v: 255 - v))
    return out


def verde(fr):
    a = np.asarray(fr).astype(int)
    return (a[..., 3] > 110) & (a[..., 1] > a[..., 0] + 22) & (a[..., 1] > a[..., 2] + 22)


def lienzo(fr, x, y, tam):
    out = Image.new("RGBA", tam, (0, 0, 0, 0))
    out.alpha_composite(fr, (x, y)) if x >= 0 and y >= 0 else out.paste(fr, (x, y))
    return out


def encaja(fr, ref):
    """Dónde hay que poner el fotograma sobre el lienzo de la referencia para que su mesa caiga encima de la de ella.

    Gemini dibuja todas las celdas a la misma escala, así que no se reescala: solo se desliza. Primer tanteo: casar
    la esquina inferior izquierda (el extremo de la mesa donde no está el goblin y la pata de delante); después se
    afina buscando el desplazamiento que mejor casa la mitad de abajo de la mesa.
    """
    w, h = ref.size
    bx, by, bx1, by1 = ref.getbbox()
    ox, oy = bx, by1 - fr.size[1]
    R = np.asarray(ref).astype(int)
    abajo = np.zeros((h, w), bool)
    abajo[by + int((by1 - by) * 0.5):] = True
    zona = abajo & (R[..., 3] > 110)
    mejor = None
    for paso, radio in ((4, 28), (1, 4)):
        cx, cy = (ox, oy) if mejor is None else mejor[1:]
        for dy in range(-radio, radio + 1, paso):
            for dx in range(-radio, radio + 1, paso):
                F = np.asarray(lienzo(fr, cx + dx, cy + dy, (w, h))).astype(int)
                dif = np.abs(F[..., :3] - R[..., :3]).sum(axis=-1) + (F[..., 3] < 110) * 300
                coste = dif[zona].mean()
                if mejor is None or coste < mejor[0]:
                    mejor = (coste, cx + dx, cy + dy)
    return int(mejor[1]), int(mejor[2]), float(mejor[0])


def tinta(f):
    """Píxeles azul marino del tintero (el contorno negro tira a azul, pero es mucho más oscuro: no entra)."""
    r, g, b = f[..., 0], f[..., 1], f[..., 2]
    return (f[..., 3] > 110) & (b >= 55) & (b > r + 25) & (b > g + 20)


def papel(f):
    """Píxeles crema de las hojas (la pluma es blanca, sin tono: no entra)."""
    r, g, b = f[..., 0], f[..., 1], f[..., 2]
    return (f[..., 3] > 110) & (r > 185) & (g > 150) & (r - b > 35)


def madera(f):
    """Píxeles de la madera clara del tablero."""
    r, g, b = f[..., 0], f[..., 1], f[..., 2]
    return (f[..., 3] > 110) & (r >= 128) & (r <= 205) & (g >= 62) & (g <= 125) & (b <= 95) & (r - g > 45)


def con_tintero(ref, F):
    """La mesa sola no trae tintero: se le pone el del primer fotograma, y ya es un mueble fijo más."""
    f, r = np.asarray(F).astype(int), np.array(ref)
    bote = tinta(f) & (r[..., 3] > 110)
    etiquetas, total = ndimage.label(bote)
    if not total:
        return ref
    areas = ndimage.sum(bote, etiquetas, range(1, total + 1))
    bote = etiquetas == int(np.argmax(areas)) + 1                      # uno solo: el más grande
    cerca = ndimage.binary_dilation(bote, iterations=9)
    copia = cerca & (bote | (f[..., :3].sum(axis=-1) < 150)) & (f[..., 3] > 110)   # el bote y su contorno negro
    r[copia] = np.asarray(F)[copia]
    return Image.fromarray(r)


def distinto(F, R, con_hojas=False, mesa=None):
    """Máscara de lo que en el fotograma no es la mesa de referencia.

    Lo que hay SOBRE la mesa (tintero, hoja, montón) lo pone siempre la mesa fija: Gemini lo dibuja en cada
    fotograma un poco movido, o dos veces, y sumado al de la mesa salía duplicado. Así que del fotograma se
    descarta todo lo que sea tinta o papel encima del tablero. Excepción (`con_hojas`): los fotogramas en los
    que el goblin tiene una hoja en las manos.
    """
    f, r = np.asarray(F).astype(int), np.asarray(R).astype(int)
    opaco = f[..., 3] > 110
    tablero = r[..., 3] > 110
    oscuro = f[..., :3].sum(axis=-1) < 150
    bote = tinta(f) & tablero
    fuera = bote | (ndimage.binary_dilation(bote, iterations=9) & oscuro)        # el bote con su contorno
    if not con_hojas:
        hojas = papel(f) & tablero
        # la pluma es blanca con sombras crema: los trozos de "papel" pegados a blanco puro son pluma y se quedan
        fr, fg, fb = f[..., 0], f[..., 1], f[..., 2]
        blanco = opaco & (fr > 215) & (fg > 215) & (fb > 205)
        et, total = ndimage.label(hojas | blanco)
        if total:
            cuanto = ndimage.sum(blanco, et, range(1, total + 1)) / np.maximum(1, ndimage.sum(et > 0, et, range(1, total + 1)))
            hojas &= ~np.isin(et, [k + 1 for k, c in enumerate(cuanto) if c > 0.25])
        fuera |= ndimage.binary_dilation(hojas, iterations=4)
    elif mesa is not None:
        # con una hoja en las manos, la de la mano se queda; la que sigue sobre la mesa es de la mesa fija
        en_mesa = ndimage.binary_dilation(papel(np.asarray(mesa).astype(int)), iterations=12)
        fuera |= ndimage.binary_dilation(papel(f) & en_mesa, iterations=4)
    dif = np.abs(f[..., :3] - r[..., :3]).sum(axis=-1)
    m = opaco & ((dif > 95) | ~tablero) & ~fuera
    m = ndimage.binary_opening(m, iterations=4)              # fuera las rayas finas de los cantos que no casan del todo
    m = ndimage.binary_dilation(m, iterations=5) & opaco & ~fuera     # y recupera el contorno de lo que queda
    # En la capa del goblin no puede quedar NADA de mesa (si no, al cambiar de fotograma asoma una pata de más o un
    # canto). La madera clara del tablero no es de ningún color del goblin: fuera. La madera oscura de patas y
    # cantos se parece a la túnica, pero queda en trozos sueltos: solo se conservan los trozos que tienen piel verde.
    m &= ~madera(f)
    m = ndimage.binary_opening(m, iterations=2)
    piel = opaco & (f[..., 1] > f[..., 0] + 22) & (f[..., 1] > f[..., 2] + 22)
    etiquetas, total = ndimage.label(m)
    if total:
        verdes = ndimage.sum(piel, etiquetas, range(1, total + 1))
        m = np.isin(etiquetas, [k + 1 for k, v in enumerate(verdes) if v > 200])
    # Astillas: cantos de la mesa que quedan pegados al goblin como rayitas finas marrones o negras. Se corta todo lo
    # que sea fino y se aleje del cuerpo. Lo fino de verdad del goblin (dedos, pluma, llaves, la hoja) está a salvo.
    fr, fg, fb = f[..., 0], f[..., 1], f[..., 2]
    gris = opaco & (abs(fr - fg) < 22) & (abs(fg - fb) < 30) & (fr > 55)             # pluma, llaves, dientes
    salvo = piel | gris | (papel(f) if con_hojas else False)
    grueso = ndimage.binary_dilation(ndimage.binary_opening(m, iterations=7), iterations=10)
    m &= grueso | ndimage.binary_dilation(salvo & m, iterations=8)
    m |= ndimage.binary_fill_holes(m) & opaco & ~madera(f)   # los agujeritos de dentro del goblin se rellenan (salvo si son mesa)
    etiquetas, total = ndimage.label(m)
    if total:
        verdes = ndimage.sum(piel, etiquetas, range(1, total + 1))
        m = np.isin(etiquetas, [k + 1 for k, v in enumerate(verdes) if v > 200])
    return m


def reduce(im, f):
    pre = im.convert("RGBa").resize((max(1, round(im.size[0] * f)), max(1, round(im.size[1] * f))), Image.BOX)
    return pre.convert("RGBA")


def main():
    archivo = sys.argv[1] if len(sys.argv) > 1 else "escriba3.jpg"
    ancho_mesa = round(float(sys.argv[2] if len(sys.argv) > 2 else 44) * K)
    espejo = len(sys.argv) > 3 and sys.argv[3] == "1"
    rgba = sin_fondo(Image.open(RAW / archivo).convert("RGB"))
    todos = [fr for fila in recortes(rgba) for fr in fila]
    if espejo:
        todos = [fr.transpose(Image.FLIP_LEFT_RIGHT) for fr in todos]
    vacias = [fr for fr in todos if verde(fr).sum() < 200]
    fotos = [fr for fr in todos if verde(fr).sum() >= 200]
    print(f"{len(todos)} recortes: {len(vacias)} mesas solas y {len(fotos)} fotogramas con goblin")

    mesa = vacias[0]
    ref = Image.new("RGBA", (mesa.size[0] + 2 * MARGEN, mesa.size[1] + 3 * MARGEN), (0, 0, 0, 0))
    ref.paste(mesa, (MARGEN, 3 * MARGEN - MARGEN))
    guardado = RAW / f"_encaje_{pathlib.Path(archivo).stem}{'_espejo' if espejo else ''}.json"   # la búsqueda tarda: se guarda
    sitios = json.loads(guardado.read_text(encoding="utf-8")) if guardado.exists() else []
    if len(sitios) != len(fotos):
        sitios = [encaja(fr, ref) for fr in fotos]
        guardado.write_text(json.dumps(sitios), encoding="utf-8")
    encajados = [(lienzo(fr, x, y, ref.size), coste) for fr, (x, y, coste) in zip(fotos, sitios)]
    mesa_sola = ref
    ref = con_tintero(ref, encajados[0][0])
    capas = []
    for n, (F, coste) in enumerate(encajados):
        capa = F.copy()
        capa.putalpha(Image.fromarray((distinto(F, ref, n in CON_HOJA, mesa_sola) * 255).astype(np.uint8)))
        capas.append(capa)
        print(f"  fotograma {n}: encaje {coste:.0f}")

    f = ancho_mesa / mesa.size[0]
    piezas = [reduce(ref, f)] + [reduce(c, f) for c in capas]
    cajas = [p.getbbox() for p in piezas if p.getbbox()]
    x0, y0 = min(c[0] for c in cajas) - 1, min(c[1] for c in cajas) - 1
    x1, y1 = max(c[2] for c in cajas) + 1, max(c[3] for c in cajas) + 1
    w, h = x1 - x0, y1 - y0
    tira = Image.new("RGBA", (w * len(piezas), h), (0, 0, 0, 0))
    for i, p in enumerate(piezas):
        tira.paste(p.crop((x0, y0, x1, y1)), (w * i, 0))

    alfa = tira.getchannel("A").point(lambda v: 255 if v > 120 else 0)
    rgb = Image.new("RGB", tira.size, (0, 0, 0))
    rgb.paste(tira.convert("RGB"), (0, 0), alfa)
    q = rgb.quantize(colors=80, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGBA")
    q.putalpha(alfa)
    mesa_p = q.crop((0, 0, w, h))
    mesa_p.save(DESTINO / "escriba_mesa.png")
    q.crop((w, 0, q.size[0], h)).save(DESTINO / "escriba.png")

    n = len(capas)
    filas = (n + 4) // 5
    vista = Image.new("RGB", (w * 5, h * filas), (70, 62, 92))
    for i in range(n):
        celda = mesa_p.copy()
        celda.alpha_composite(q.crop((w * (i + 1), 0, w * (i + 2), h)))
        vista.paste(celda, (w * (i % 5), h * (i // 5)), celda)
    vista.resize((vista.size[0] * 4, vista.size[1] * 4), Image.NEAREST).save(DESTINO / "_vista_escriba.png")

    caja = mesa_p.getbbox()
    info = {"w": w, "h": h, "n": n, "px": caja[0], "py": caja[3]}
    js = DESTINO / "sprites.js"
    meta = json.loads(js.read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";")) if js.exists() else {}
    meta["escriba"] = info
    js.write_text("const SPR = " + json.dumps(meta, indent=2) + ";" + chr(10), encoding="utf-8")
    print("escriba", info)


if __name__ == "__main__":
    main()
