"""Trocea la hoja de UN súbdito (rejilla de fotogramas sobre magenta, de Gemini) y la mete en assets/iso/enteros.js.

Uso:  python -P tools/npc.py <hoja.jpg> <nombre> [alto|raza] [opciones JSON]
      alto: altura en píxeles del fotograma 0 (de pie) en el juego, o el nombre de la raza (ALTO_RAZA); por defecto
      humano. Las demás razas van más altas o más bajas: enanos, goblins y medianos, bastante menos.
      opciones: lo que cambie respecto a la plantilla, p. ej. '{"anda": [4, 6], "mano": [[22, 30], [6, 30]]}';
      "rejilla": [4, 3] trocea por la rejilla y no por los huecos (si un objeto suelto, como un hacha, sale aparte)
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


def ancho_cabeza(fr, banda):
    """Lo más ancho de la franja de arriba del dibujo (la cabeza, con su sombrero si lo lleva)."""
    a = fr.getchannel("A")
    caja = a.getbbox()
    if not caja:
        return 1
    mejor = 1
    for y in range(caja[1], min(caja[3], caja[1] + max(1, round(banda)))):
        xs = [x for x in range(caja[0], caja[2]) if a.getpixel((x, y)) > 110]
        if xs:
            mejor = max(mejor, xs[-1] - xs[0] + 1)
    return mejor


def iguala_filas(fotogramas, filas):
    """Gemini a veces dibuja cada fila a una escala: la de andar, un 20-50 % más grande que la de quieto, y la de
    arrodillarse, a la suya. La fila 2 se escala para que andando mida lo mismo que quieto; la 3, para que la cabeza
    (lo ancho de la franja de arriba) sea igual que la de quieto."""
    if [len(f) for f in filas] != [4, 4, 4]:
        return fotogramas
    h0 = fotogramas[0].size[1]
    andando = sorted(f.size[1] for f in fotogramas[4:8])
    f2 = h0 / ((andando[1] + andando[2]) / 2)
    # con varias franjas y la mediana: con una sola, un sombrero hacía medir el sombrero en una fila y las orejas en otra
    razones = []
    for banda in (0.14 * h0, 0.18 * h0, 0.22 * h0, 0.26 * h0, 0.30 * h0):
        quieto = sorted(ancho_cabeza(fr, banda) for fr in fotogramas[:4])[1:3]
        rodillas = sorted(ancho_cabeza(fr, banda / f2) for fr in (fotogramas[8], fotogramas[9], fotogramas[11]))[1]
        razones.append((sum(quieto) / 2) / rodillas)
    f3 = sorted(razones)[2]
    alto3 = (fotogramas[8].size[1] + fotogramas[9].size[1]) / 2 * f3
    if alto3 > 0.95 * h0:                         # de rodillas tan alto como de pie no puede ser: al 88 %
        f3 *= 0.88 * h0 / alto3
    elif alto3 < 0.6 * h0:                        # la cabeza no da una medida creíble: como la fila 2
        f3 = f2
    if abs(f2 - 1) < 0.06 and abs(f3 - 1) < 0.06:
        return fotogramas
    print(f"fila 2 a escala {f2:.2f} y fila 3 a {f3:.2f} (Gemini las dibujó a otro tamaño)")
    if not 0.75 <= f2 <= 1.25:
        sys.exit("MAL: demasiada diferencia de escala entre filas (las proporciones tampoco casan): pedirla otra vez")

    def a(fr, f):
        return fr.resize((max(1, round(fr.size[0] * f)), max(1, round(fr.size[1] * f))), Image.LANCZOS) if abs(f - 1) > 0.01 else fr
    return fotogramas[:4] + [a(fr, f2) for fr in fotogramas[4:8]] + [a(fr, f3) for fr in fotogramas[8:]]


def celdas(hoja, info):
    return [hoja.crop((i * info["w"], 0, (i + 1) * info["w"], info["h"])) for i in range(info["n"])]


def revisa(hoja, info, filas):
    """Lo que suele salir mal en las hojas de Gemini: filas que no son de 4, un fotograma de pie más alto o más bajo
    que los demás y, sobre todo, otro personaje colado en un fotograma (sus colores no se parecen a los del 0)."""
    avisos = []
    if [len(f) for f in filas] != [4, 4, 4]:
        avisos.append(f"la rejilla no es de 4x3: filas {[len(f) for f in filas]}")
    cs = celdas(hoja, info)
    altos = [(c.getbbox() or (0, 0, 0, 0)) for c in cs]
    altos = [b[3] - b[1] for b in altos]

    def colores(c):
        hist = {}
        for (r, g, b, a) in c.convert("RGBA").get_flattened_data():
            if a:
                k = (r // 32, g // 32, b // 32)
                hist[k] = hist.get(k, 0) + 1
        total = sum(hist.values()) or 1
        return {k: v / total for k, v in hist.items()}

    # parecido de colores de cada fotograma con la media de los cuatro quietos; uno que se queda 0,10 por debajo de lo
    # normal en la hoja es otro personaje colado (medido con las seis primeras: los malos daban 0,47 a 0,81 y los
    # buenos, de 0,82 arriba con medianas de 0,87 a 0,94)
    ref = {}
    for c in cs[:4]:
        for k, v in colores(c).items():
            ref[k] = ref.get(k, 0) + v / 4
    parecidos = [sum(min(v, ref.get(k, 0)) for k, v in colores(c).items()) for c in cs]
    normal = sorted(parecidos)[len(parecidos) // 2]
    for i, c in enumerate(cs[:12]):
        if parecidos[i] < normal - 0.10:
            avisos.append(f"fotograma {i}: colores distintos ({parecidos[i]:.2f}, lo normal {normal:.2f}): ¿otro personaje?")
        if i < 8 and not 0.88 <= altos[i] / altos[0] <= 1.12:
            avisos.append(f"fotograma {i}: de pie y mide {altos[i]} (el 0 mide {altos[0]})")
        if i in (8, 9, 10) and not 0.5 <= altos[i] / altos[0] <= 1.0:
            avisos.append(f"fotograma {i}: de rodillas y mide {altos[i]} (el 0 mide {altos[0]})")
    return avisos


def mano(hoja, info):
    """Dónde coge las cosas, si no se ha dicho: a un 70 % de la altura, en los bordes del cuerpo (los brazos caen a
    los lados en el fotograma quieto)."""
    c = celdas(hoja, info)[info["base"]]
    caja = c.getbbox()
    y = round(caja[1] + 0.7 * (caja[3] - caja[1]))
    xs = [x for x in range(c.size[0]) if c.getpixel((x, y))[3]]
    return [[xs[0] + 2, y], [xs[-1] - 2, y]] if xs else [[c.size[0] // 3, y], [2 * c.size[0] // 3, y]]


def vista(hoja, info, k=5):
    """La tira ampliada, con un hueco entre fotogramas, su número y las manos marcadas en el quieto (para revisar)."""
    from PIL import ImageDraw
    w, h, n = info["w"], info["h"], info["n"]
    out = Image.new("RGB", ((w + 3) * n * k, (h + 6) * k), (70, 62, 92))
    d = ImageDraw.Draw(out)
    for i, c in enumerate(celdas(hoja, info)):
        x0 = i * (w + 3) * k
        out.paste(c.resize((w * k, h * k), Image.NEAREST), (x0, 6 * k), c.resize((w * k, h * k), Image.NEAREST))
        d.text((x0 + 2, 2), str(i), fill=(255, 255, 255))
        if i == info["base"] and "mano" in info:
            for (mx, my), col in zip(info["mano"], ((255, 40, 40), (40, 255, 255))):
                d.rectangle((x0 + mx * k, (6 + my) * k, x0 + mx * k + k - 1, (6 + my) * k + k - 1), fill=col)
    return out


def main():
    archivo, nombre = pathlib.Path(sys.argv[1]), sys.argv[2]
    alto = sys.argv[3] if len(sys.argv) > 3 else "humano"          # un número, o una raza de ALTO_RAZA
    alto = ALTO_RAZA[alto] if alto in ALTO_RAZA else int(alto)
    if alto == ALTO_RAZA.get(sys.argv[3] if len(sys.argv) > 3 else "humano") and "_nino_" in nombre:
        alto = round(alto * 0.72)                    # los críos, bastante más bajos que los mayores de su raza
    anims = {**PLANTILLA, **(json.loads(sys.argv[4]) if len(sys.argv) > 4 else {})}

    im = Image.open(archivo).convert("RGB")
    rgba = im.copy()
    rgba.putalpha(ImageChops.invert(mascara_fondo(im)))
    if "rejilla" in anims:          # trocear por la rejilla (columnas, filas) en vez de por los huecos: para dibujos con
        cols, nf = anims.pop("rejilla")    # piezas sueltas (un hacha cuyo mango se pierde al reducir), sin igualar filas
        cw, ch = rgba.width / cols, rgba.height / nf
        filas = [[c.crop(c.getbbox()) for c in (rgba.crop((round(i * cw), round(j * ch), round((i + 1) * cw), round((j + 1) * ch)))
                                                for i in range(cols))] for j in range(nf)]
        anims["igualar"] = False
    else:
        filas = recortes(rgba)
    fotogramas = [f for fila in filas for f in fila]
    print(f"{len(fotogramas)} fotogramas en {len(filas)} filas: {[len(f) for f in filas]}")
    if len(sys.argv) <= 4 and [len(f) for f in filas] != [4, 4, 4]:       # con opciones propias se acepta otra rejilla
        if len(filas) == 3 and all(len(f) >= 4 for f in filas):
            print(f"REVISAR: rejilla {[len(f) for f in filas]}: se toman los 4 primeros de cada fila")
            filas = [f[:4] for f in filas]
            fotogramas = [f for fila in filas for f in fila]
        else:
            sys.exit(f"MAL: la rejilla no es de 4x3 (filas {[len(f) for f in filas]}): pedirla otra vez")
    usados = [anims["base"], anims["respira"], anims["parpadea"], anims["mira"], *anims["anda"], *anims.get("arrodilla", [])]
    if max(usados) >= len(fotogramas):
        sys.exit(f"las animaciones piden el fotograma {max(usados)} y la hoja solo tiene {len(fotogramas)}")

    if anims.pop("igualar", True):
        fotogramas = iguala_filas(fotogramas, filas)
    hoja, info = tira(fotogramas, alto, "arriba", colores=28)
    hoja.save(ISO / f"{nombre}.png")
    avisos = revisa(hoja, info, filas)
    if "arrodilla" not in json.loads(sys.argv[4] if len(sys.argv) > 4 else "{}") and any("fotograma 10" in a for a in avisos):
        anims["arrodilla"] = [8, 9]                 # la reverencia salió mal: se arrodilla con el 9, que mira al frente
        avisos.append("se arrodilla con 8 y 9")
    info.update(anims)
    if "mano" not in info:
        info["mano"] = mano(hoja, info)
    vista(hoja, info).save(ISO / f"_vista_{nombre}.png")

    js = ISO / "enteros.js"
    s = js.read_text(encoding="utf-8")
    ent = json.loads(s[s.index("{"):s.rindex("}") + 1])
    ent[nombre] = info
    js.write_text("const ENT = " + json.dumps(ent, indent=2) + ";\n", encoding="utf-8")
    print(nombre, info)
    for a in avisos:
        print("REVISAR:", a)


if __name__ == "__main__":
    main()
