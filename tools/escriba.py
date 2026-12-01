"""Escriba goblin: hoja de Gemini (mesa isométrica + goblin, fondo magenta) -> MESA FIJA + goblin aparte.

Gemini redibuja la mesa en cada fotograma (cambia de tamaño y de sitio), así que no se puede usar tal cual.
Aquí se separan las dos cosas:
  - la mesa sale UNA sola vez, del primer fotograma (mesa vacía), con la hoja en blanco de otro fotograma;
  - de los demás fotogramas se recorta solo el goblin (piel, túnica, pluma, hoja en alto, llaves) y se coloca
    respecto a la esquina derecha del tablero, que es el punto de la mesa que Gemini repite mejor.
En el juego se pinta la mesa quieta y encima el goblin: la mesa no puede moverse.

Uso:  python -P tools/escriba.py [archivo en assets/raw] [ancho de mesa en unidades nativas]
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
# fotogramas del goblin (sin contar la mesa vacía) con algo en la mano que no es piel ni túnica
CON_HOJA = {5}       # levanta la hoja escrita
CON_LLAVES = {13, 14}
SE_ESCONDE = {11, 12}
SUBE = 5                       # píxeles que sube el cuerpo del goblin para asomar por detrás de la mesa
QUEDA_X = 0.15                 # parte del movimiento lateral de la cabeza que se conserva entre fotogramas


def sin_fondo(im):
    """Magenta y también la sombra magenta oscura que Gemini pinta bajo la mesa."""
    a = np.asarray(im).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    fondo = (g < 70) & (r > 95) & (b > 95) & (np.abs(r - b) < 80)
    m = Image.fromarray((fondo * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))
    out = im.copy()
    out.putalpha(m.point(lambda v: 255 - v))
    return out


def esquina(fr):
    """Extremos de la mesa (x0, x1) y altura de su esquina derecha (yc), en píxeles del recorte."""
    al = np.asarray(fr.getchannel("A")) > 40
    h = al.shape[0]
    cols = np.nonzero(al[-120:].any(axis=0))[0]
    x0, x1 = int(cols.min()), int(cols.max())
    filas = np.nonzero(al[h - 190:, x1 - 8:x1 + 1].any(axis=1))[0]
    return x0, x1, h - 190 + int(filas.min())


def crece(m, px):
    return np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2 * px + 1))) > 0


def goblin(fr, n):
    """Máscara de lo que es goblin (y lo que lleva en la mano) dentro de un fotograma.

    La túnica es del mismo marrón que la madera, así que no se distingue por color sino por regiones:
    Gemini lo rodea todo de contorno negro, de modo que el tablero es la mancha marrón más grande y
    la túnica son las manchas marrones pegadas a la piel verde.
    """
    a = np.asarray(fr).astype(int)
    r, g, b, al = [a[..., k] for k in range(4)]
    h, w = al.shape
    x0, x1, yc = esquina(fr)
    yy, xx = np.mgrid[0:h, 0:w]
    opaco = al > 110
    suma = r + g + b
    verde = opaco & (g > r + 22) & (g > b + 22)
    blanco = opaco & (r > 175) & (g > 175) & (b > 200) & (r - b < 30)  # pluma, ojos, dientes
    marron = opaco & (r > g + 20) & (r > b + 15) & (suma >= 115) & ~((r > 200) & (g > 170))
    etiquetas, total = ndimage.label(marron)
    piel = crece(verde, 9)
    tunica = np.zeros_like(opaco)
    if total:
        areas = ndimage.sum(marron, etiquetas, range(1, total + 1))
        tablero = int(np.argmax(areas)) + 1
        for k in range(1, total + 1):
            trozo = etiquetas == k
            if k != tablero and areas[k - 1] > 40 and (trozo & piel).sum() > 12 and yy[trozo].mean() < yc + 25:
                tunica |= trozo
    semilla = verde | blanco | tunica
    if n in CON_HOJA:                                                   # la hoja que sostiene en alto
        semilla |= opaco & (r > 200) & (g > 170) & (b > 110) & (yy < yc - 30)
    if n in CON_LLAVES:
        semilla |= opaco & (b > r + 12) & (suma > 115) & (xx < x0 + 130) & (yy < yc - 10)
    negro = opaco & (suma < 115)
    return semilla | (crece(semilla, 6) & negro)                        # con su contorno negro


def detras(celda, tablero):
    """Deja al goblin sentado DETRÁS de la mesa. Gemini lo pinta echado sobre el tablero, con la túnica por
    encima de la madera, y con la mesa fija parece que brota de su centro. Se sube entero SUBE píxeles, para
    que cabeza y hombros asomen por detrás del canto trasero, y se le quita la túnica que aún pise el
    tablero: sobre la madera solo quedan piel, pluma, hoja y llaves, con su contorno."""
    subido = Image.new("RGBA", celda.size, (0, 0, 0, 0))
    subido.paste(celda, (0, -SUBE))
    a = np.asarray(subido).astype(int)
    r, g, b, al = [a[..., k] for k in range(4)]
    opaco = al > 120
    suma = r + g + b
    oscuro = opaco & (suma < 150)
    tela = opaco & ~oscuro & (r > g + 12) & (r > b + 8) & (suma < 480)
    claro = opaco & ~oscuro & ~tela
    fuera = tablero & (tela | (oscuro & ~crece(claro, 1)))
    subido.putalpha(Image.fromarray(((opaco & ~fuera) * 255).astype(np.uint8)))
    return subido


def reduce(im, f):
    """Reduce con BOX sin que el color del fondo transparente manche los bordes."""
    pre = im.convert("RGBa").resize((max(1, round(im.size[0] * f)), max(1, round(im.size[1] * f))), Image.BOX)
    return pre.convert("RGBA")


def main():
    archivo = sys.argv[1] if len(sys.argv) > 1 else "escriba2.jpg"
    ancho_mesa = round(float(sys.argv[2] if len(sys.argv) > 2 else 44) * K)
    rgba = sin_fondo(Image.open(RAW / archivo).convert("RGB"))
    todos = [fr for fila in recortes(rgba) for fr in fila]
    vacia, fotos = todos[0], todos[1:]

    # --- la mesa, una sola vez, con la hoja en blanco del primer fotograma del goblin ---
    x0, x1, yc = esquina(vacia)
    f0 = ancho_mesa / (x1 - x0 + 1)
    mesa = vacia.copy()
    a = np.asarray(fotos[0]).astype(int)
    ax0, ax1, ayc = esquina(fotos[0])
    crema = (a[..., 3] > 110) & (a[..., 0] > 200) & (a[..., 1] > 170) & (a[..., 2] > 110) & (a[..., 2] < 215)
    etiquetas, total = ndimage.label(crema)
    papel = etiquetas == (int(np.argmax(ndimage.sum(crema, etiquetas, range(1, total + 1)))) + 1)
    papel |= crece(papel, 6) & (a[..., :3].sum(axis=-1) < 115) & (a[..., 3] > 110) & ~crece(goblin(fotos[0], 0), 2)
    hoja = fotos[0].copy()
    hoja.putalpha(Image.fromarray((papel * 255).astype(np.uint8)))
    caja = hoja.getbbox()
    escala = (x1 - x0 + 1) / (ax1 - ax0 + 1)           # de las medidas de ese fotograma a las de la mesa vacía
    hoja = hoja.crop(caja)
    hoja = hoja.resize((round(hoja.size[0] * escala), round(hoja.size[1] * escala)), Image.BOX)
    # la hoja sube lo mismo que el goblin (SUBE), para que la pluma siga cayendo sobre ella
    mesa.alpha_composite(hoja, (round(x1 + (caja[0] - ax1) * escala), round(yc + (caja[1] - ayc) * escala - SUBE / f0)))
    mesa_p = reduce(mesa, f0)
    ancla_mesa = (x1 * f0, yc * f0)

    # --- el goblin de cada fotograma, colocado respecto a la esquina derecha del tablero ---
    piezas = []
    for n, fr in enumerate(fotos):
        gx0, gx1, gyc = esquina(fr)
        f = ancho_mesa / (gx1 - gx0 + 1)
        solo = fr.copy()
        solo.putalpha(Image.fromarray((goblin(fr, n) * 255).astype(np.uint8)))
        piezas.append((reduce(solo, f), gx1 * f, gyc * f))

    # Gemini sienta al goblin en un sitio distinto de la mesa en cada fotograma. Se corrige con la cabeza:
    # se mide dónde cae en cada uno y se acerca al sitio habitual, dejando solo una parte del movimiento
    # (inclinarse a escribir, estirarse). Al esconderse sí baja del todo.
    cabezas = []
    for p_, ax, ay in piezas:
        a = np.asarray(p_).astype(int)
        verde = (a[..., 3] > 120) & (a[..., 1] > a[..., 0] + 22) & (a[..., 1] > a[..., 2] + 22)
        etiquetas, total = ndimage.label(verde)
        mayor = int(np.argmax(ndimage.sum(verde, etiquetas, range(1, total + 1)))) + 1
        cy_, cx_ = ndimage.center_of_mass(etiquetas == mayor)
        cabezas.append((cx_ - ax, cy_ - ay))
    quietos = [c for n, c in enumerate(cabezas) if n not in SE_ESCONDE]
    ref = (float(np.median([c[0] for c in quietos])), float(np.median([c[1] for c in quietos])))
    # El goblin está sentado DETRÁS de la mesa: su cuerpo acaba justo en el canto trasero del tablero, que va
    # en diagonal. Si se le mueve solo en horizontal se sale de ese canto y parece que brota del centro de la
    # mesa; por eso se le desliza a lo largo del canto (dy = pendiente * dx) y no se le toca la altura.
    perfil = np.asarray(mesa_p.getchannel("A")) > 120
    cols = np.nonzero(perfil.any(axis=0))[0]
    techo = np.array([np.argmax(perfil[:, c]) for c in cols])
    pico = int(np.argmin(techo))
    tramo = slice(pico + 4, len(cols) - 6)                 # del pico trasero a la esquina derecha
    pend = float(np.polyfit(cols[tramo], techo[tramo], 1)[0])
    print(f"  canto trasero de la mesa: pendiente {pend:.2f}")
    corregidas = []
    for n, ((p_, ax, ay), (hx, hy)) in enumerate(zip(piezas, cabezas)):
        dx = (hx - ref[0]) * (1 - QUEDA_X)
        corregidas.append((p_, ax + dx, ay + pend * dx))
        print(f"  fotograma {n}: cabeza a ({hx - ref[0]:+.1f}, {hy - ref[1]:+.1f}) px de su sitio")
    piezas = corregidas

    izq = max([ancla_mesa[0]] + [ax for _, ax, _ in piezas])
    arr = max([ancla_mesa[1]] + [ay for _, _, ay in piezas]) + SUBE
    der = max([mesa_p.size[0] - ancla_mesa[0]] + [p.size[0] - ax for p, ax, _ in piezas])
    aba = max([mesa_p.size[1] - ancla_mesa[1]] + [p.size[1] - ay for p, _, ay in piezas])
    w, h = round(izq + der) + 2, round(arr + aba) + 2
    cx, cy = round(izq) + 1, round(arr) + 1
    lienzo = Image.new("RGBA", (w * (len(piezas) + 1), h), (0, 0, 0, 0))
    lienzo.paste(mesa_p, (cx - round(ancla_mesa[0]), cy - round(ancla_mesa[1])))
    tablero = np.asarray(lienzo.crop((0, 0, w, h)).getchannel("A")) > 120
    for n, (p, ax, ay) in enumerate(piezas):
        celda = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        celda.paste(p, (cx - round(ax), cy - round(ay)))
        lienzo.paste(detras(celda, tablero), (w * (n + 1), 0))

    # --- paleta única para mesa y goblin ---
    alfa = lienzo.getchannel("A").point(lambda v: 255 if v > 120 else 0)
    rgb = Image.new("RGB", lienzo.size, (0, 0, 0))
    rgb.paste(lienzo.convert("RGB"), (0, 0), alfa)
    q = rgb.quantize(colors=40, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGBA")
    q.putalpha(alfa)
    caja = q.crop((0, 0, w, h)).getbbox()              # base de la mesa: de ahí sale el punto de apoyo
    q.crop((0, 0, w, h)).save(DESTINO / "escriba_mesa.png")
    q.crop((w, 0, q.size[0], h)).save(DESTINO / "escriba.png")

    vista = Image.new("RGB", (w * len(piezas), h * 2), (70, 62, 92))
    for n in range(len(piezas)):
        vista.paste(q.crop((0, 0, w, h)), (w * n, h), q.crop((0, 0, w, h)))
        vista.paste(q.crop((0, 0, w, h)), (w * n, 0), q.crop((0, 0, w, h)))
        trozo = q.crop((w * (n + 1), 0, w * (n + 2), h))
        vista.paste(trozo, (w * n, 0), trozo)
    vista = vista.crop((0, 0, vista.size[0], h))
    filas = [vista.crop((w * i, 0, w * min(i + 5, len(piezas)), h)) for i in range(0, len(piezas), 5)]
    hoja_vista = Image.new("RGB", (w * 5, h * len(filas)), (70, 62, 92))
    for i, fila in enumerate(filas):
        hoja_vista.paste(fila, (0, h * i))
    hoja_vista.resize((hoja_vista.size[0] * 4, hoja_vista.size[1] * 4), Image.NEAREST).save(DESTINO / "_vista_escriba.png")

    info = {"w": w, "h": h, "n": len(piezas), "px": caja[0], "py": caja[3]}
    js = DESTINO / "sprites.js"
    meta = json.loads(js.read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";")) if js.exists() else {}
    meta["escriba"] = info
    js.write_text("const SPR = " + json.dumps(meta, indent=2) + ";" + chr(10), encoding="utf-8")
    print("escriba", info)


if __name__ == "__main__":
    main()
