"""Hoja del Señor Oscuro: arregla los ojos y le añade fotogramas de cabeceo para cuando habla.

Parte de la hoja de 16 fotogramas tal como salió de Gemini y de tools/hoja.py (guardada en
assets/raw/senor_hoja_v1.png) y deja en assets/iso/senor.png:

  0-15   los mismos gestos, con los ojos SIEMPRE rojos: en «escucha» y «mira a un lado» venían blancos, y al matar
         el destello traía el centro rosa pálido. Aquí lo claro del yelmo se pasa a rojo, y después cada ojo se
         sombrea para que brille en vez de ser una mancha plana: borde granate, rojo en medio, centro rojo vivo con
         un punto de ascua, y un halo granate tenue en el yelmo de alrededor.
  16-31  cabeceo: los fotogramas en que habla (quieto, parpadeo, conceder, denegar, mazmorra) con la cabeza bajada 1 y 2
         píxeles. Alternándolos con el original mientras suena su voz, mueve la cabeza al hablar.

Uso:  python -P tools/senor.py      (y después  python -P tools/bocas.py, que busca dónde destellan los ojos)
Crea  assets/iso/senor.png, _vista_senor.png (x4, en filas de 10) y actualiza sprites.js; escribe por pantalla la
      tabla `cabeza` que va en la ficha del Señor Oscuro en sala.html
"""
import json
import pathlib
import shutil

import numpy as np
from PIL import Image
from scipy import ndimage

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ISO, ORIGEN = RAIZ / "assets" / "iso", RAIZ / "assets" / "raw" / "senor_hoja_v1.png"
W, H, N = 84, 65, 16

ROJO, VIVO = (184, 20, 34), (240, 58, 52)
# fotograma: (caja x0, y0, x1, y1 donde están los ojos, color al que pasa lo claro)
OJOS = {
    4: ((38, 19, 53, 25), ROJO),             # escucha: dos puntitos blancos
    5: ((38, 15, 47, 21), ROJO),             # mira a un lado: un ojo blanco
    12: ((38, 14, 59, 26), VIVO),            # mata: ojos encendidos, el centro venía rosa
    13: ((28, 0, 66, 36), VIVO),             # el destello entero
}
# fotograma que cabecea: cuánto está corrida su cabeza respecto a la del fotograma 0
CABECEA = {0: (0, 0), 1: (0, 0), 8: (0, -2), 9: (0, -2), 10: (0, -2), 11: (0, -2), 14: (2, -2), 15: (2, -2)}
# la cabeza en el fotograma 0: columnas del centro (yelmo y barbilla) y de los lados (cuernos), con su última fila
CENTRO, LADOS = (33, 47, 26), ((26, 32, 20), (48, 49, 20))


# De fuera adentro: borde, medio, centro y ascua (el punto más hondo del ojo). El destello grande lleva su escala.
BORDE, MEDIO, CENTRO_OJO, ASCUA = (122, 12, 30), (198, 24, 36), (242, 60, 48), (255, 122, 78)
DESTELLO = [(170, 16, 34), (222, 40, 44), (250, 84, 58), (255, 146, 104)]
HALO, FUERZA_HALO = (150, 18, 40), 0.3
SIN_OJOS = (7,)                              # el bostezo: lo rojo es la boca
ALTURA_OJOS = 30                             # los ojos nunca están por debajo de esta fila


def sombrea(cuadro, f):
    """Da volumen a cada ojo rojo del fotograma."""
    c = cuadro.astype(int)
    r, g, b = c[..., 0], c[..., 1], c[..., 2]
    rojo = (c[..., 3] > 128) & (r > 110) & (r > 2 * g) & (r > 1.5 * b)
    rojo[ALTURA_OJOS:] = False if f != 13 else rojo[ALTURA_OJOS:]
    if f in SIN_OJOS or not rojo.any():
        return 0
    hondo = ndimage.distance_transform_cdt(rojo, metric="taxicab")      # 1 en el borde, más cuanto más adentro
    ojos, total = ndimage.label(rojo, structure=np.ones((3, 3)))
    for i in range(1, total + 1):
        ojo = ojos == i
        area, fondo = int(ojo.sum()), int(hondo[ojo].max())
        if area > 100:                           # el destello de matar
            for nivel, color in enumerate(DESTELLO, start=1):
                cuadro[ojo & (hondo >= nivel), :3] = color
            continue
        cuadro[ojo, :3] = MEDIO
        if area >= 12:
            cuadro[ojo & (hondo == 1), :3] = BORDE
            cuadro[ojo & (hondo >= 3), :3] = CENTRO_OJO
        if area >= 3:                            # el punto más hondo (y más centrado): ascua en los grandes, rojo vivo en los pequeños
            ys, xs = np.nonzero(ojo & (hondo == fondo))
            k = np.argmin((ys - ys.mean()) ** 2 + (xs - xs.mean()) ** 2)
            cuadro[ys[k], xs[k], :3] = ASCUA if area >= 12 else CENTRO_OJO
    halo = ndimage.binary_dilation(rojo) & ~rojo & (cuadro[..., 3] > 128)
    cuadro[halo, :3] = (cuadro[halo, :3] * (1 - FUERZA_HALO) + np.array(HALO) * FUERZA_HALO).astype(np.uint8)
    return total


def baja(cuadro, dx, dy, k):
    """El fotograma con la cabeza k píxeles más abajo: se hunde en el cuello, el cuerpo no se mueve."""
    out = cuadro.copy()
    for x0, x1, fondo in (CENTRO,) + LADOS:
        fondo += dy
        for x in range(x0 + dx, x1 + dx + 1):
            col = cuadro[:fondo + 1, x].copy()
            out[k:fondo + 1, x] = col[:fondo + 1 - k]
            out[:k, x] = 0
    return out


def main():
    if not ORIGEN.exists():
        shutil.copy(ISO / "senor.png", ORIGEN)
    hoja = np.array(Image.open(ORIGEN).convert("RGBA"))
    assert hoja.shape[1] == W * N and hoja.shape[0] == H, hoja.shape
    cuadros = [hoja[:, f * W:(f + 1) * W].copy() for f in range(N)]

    for f, ((x0, y0, x1, y1), color) in OJOS.items():
        c = cuadros[f][y0:y1, x0:x1]
        claro = (c[..., 3] > 128) & (c[..., :3].min(axis=2) > 140)       # blanco o rosa pálido: nunca es yelmo
        c[claro, :3] = color
        print(f"  fotograma {f}: {int(claro.sum())} píxeles de ojo pasados a rojo")
    print("  ojos sombreados por fotograma:", [sombrea(c, f) for f, c in enumerate(cuadros)])

    tabla = {}
    for f, (dx, dy) in CABECEA.items():
        tabla[f] = [len(cuadros), len(cuadros) + 1]
        cuadros += [baja(cuadros[f], dx, dy, 1), baja(cuadros[f], dx, dy, 2)]

    nueva = np.concatenate(cuadros, axis=1)
    Image.fromarray(nueva).save(ISO / "senor.png")
    por_fila = 10
    filas = [cuadros[i:i + por_fila] for i in range(0, len(cuadros), por_fila)]
    vista = Image.new("RGB", (W * por_fila, H * len(filas)), (70, 62, 92))
    for j, fila in enumerate(filas):
        for i, c in enumerate(fila):
            im = Image.fromarray(c)
            vista.paste(im, (i * W, j * H), im)
    vista.resize((vista.width * 4, vista.height * 4), Image.NEAREST).save(ISO / "_vista_senor.png")

    js = ISO / "sprites.js"
    meta = json.loads(js.read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";"))
    meta["senor"]["n"] = len(cuadros)
    js.write_text("const SPR = " + json.dumps(meta, indent=2) + ";" + chr(10), encoding="utf-8")
    print(f"senor: {len(cuadros)} fotogramas")
    print("cabeza:", json.dumps(tabla).replace('"', ""))


if __name__ == "__main__":
    main()
