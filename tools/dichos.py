"""Frases de la corte con voz grabada: a cada clip le saca cuándo abre la boca quien la dice.

Los goblins (y quien venga detrás) dicen sus frases en un bocadillo. Si la frase tiene audio grabado, además suena,
y la boca del personaje se mueve con el audio: abierta mientras hay voz, cerrada en los silencios entre sílabas y
palabras. Aquí se mide eso de cada clip (el volumen cada PASO milisegundos) y se deja apuntado para el juego.

Qué frase dice cada clip está en contenido/dichos.txt: una línea por clip, «archivo<TAB>voz<TAB>frase». La voz es de
quién es (goblin: los cuatro secretarios comparten voz; reina). La frase tiene que ser exactamente la del bocadillo
(la de contenido/jornada.js o comentarios.js, con el número ya puesto si lleva {n}): el juego busca el audio por
quién habla y qué va a decir. Para añadir voces: dejar el .m4a en assets/audio, apuntar la línea y volver a pasar
esta herramienta. (Las de la Reina las hace tools/voz_reina.py, que también apunta la línea.)

Uso:  python -P tools/dichos.py
Crea  assets/audio/dichos.js  (const DICHOS = { voz: { frase: { a: audio, ms: duración, boca: "0110…" } } }, PASO_BOCA)
"""
import json
import pathlib
import subprocess

import numpy as np

RAIZ = pathlib.Path(__file__).resolve().parent.parent
AUDIO, LISTA = RAIZ / "assets" / "audio", RAIZ / "contenido" / "dichos.txt"
PASO = 50            # milisegundos de cada tramo de boca
UMBRAL = 0.28        # la boca se abre cuando el tramo suena más que esta parte de lo fuerte del clip
LARGO = 4            # tramos seguidos con la boca abierta antes de cerrarla un instante (una vocal larga no la deja fija)
HZ = 16000


def boca(ruta):
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(ruta), "-f", "s16le", "-ac", "1", "-ar", str(HZ), "-"],
                         capture_output=True, check=True).stdout
    a = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
    n = HZ * PASO // 1000
    tramos = [a[i:i + n] for i in range(0, len(a), n)]
    fuerza = np.array([float(np.sqrt((t ** 2).mean())) for t in tramos])
    tope = np.percentile(fuerza, 90)
    bits, seguidos = [], 0
    for f in fuerza:
        abre = f > tope * UMBRAL
        seguidos = seguidos + 1 if abre else 0
        if seguidos > LARGO:                     # lleva mucho abierta: la cierra un tramo, como al cambiar de sílaba
            abre, seguidos = False, 0
        bits.append("1" if abre else "0")
    return round(len(a) * 1000 / HZ), "".join(bits)


def main():
    textos = "".join((RAIZ / "contenido" / n).read_text(encoding="utf-8") for n in ("jornada.js", "comentarios.js"))
    dichos, avisos = {}, []
    for linea in LISTA.read_text(encoding="utf-8").splitlines():
        if not linea.strip() or linea.startswith("#"):
            continue
        archivo, voz, frase = [x.strip() for x in linea.split(chr(9), 2)]
        ruta = AUDIO / archivo
        assert ruta.exists(), f"falta {archivo}"
        assert frase not in dichos.setdefault(voz, {}), f"frase repetida: {frase}"
        ms, bits = boca(ruta)
        dichos[voz][frase] = {"a": f"assets/audio/{archivo}", "ms": ms, "boca": bits}
        if f'"{frase}"' not in textos:
            avisos.append(frase)
    salida = "const PASO_BOCA = " + str(PASO) + ";" + chr(10) + "const DICHOS = " + json.dumps(dichos, ensure_ascii=False, indent=1) + ";" + chr(10)
    (AUDIO / "dichos.js").write_text(salida, encoding="utf-8")
    todos = [d for v in dichos.values() for d in v.values()]
    abiertas = [d["boca"].count("1") / len(d["boca"]) for d in todos]
    cambios = [sum(a != b for a, b in zip(d["boca"], d["boca"][1:])) / (d["ms"] / 1000) for d in todos]
    print(", ".join(f"{v}: {len(f)}" for v, f in dichos.items()), end=" · ")
    print(f"{len(todos)} frases con voz · boca abierta el {100 * np.mean(abiertas):.0f} % del tiempo · {np.mean(cambios):.1f} cambios por segundo")
    for f in avisos:
        print("  OJO, no está tal cual en jornada.js ni comentarios.js (con número fijo es normal):", f)


if __name__ == "__main__":
    main()
