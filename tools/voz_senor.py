"""La voz del Señor Oscuro: genera con voz sintética (edge-tts) todo lo que dice (contenido/senor.js).

Es la «ultratumba» que eligió el usuario (02-12-2026) entre cinco muestras, con menos reverberación de la que tenía
la muestra: es-ES-AlvaroNeural despacio, bajada 6 semitonos sin conservar el timbre (asetrate: suena a bicho grande),
con una segunda voz una octava por debajo que retumba, un paso bajo y la sala de piedra (reverberación por
convolución con una respuesta de sala hecha aquí: ruido que se apaga más unas primeras reflexiones).

Deja cada frase en assets/audio/senor_<grupo>_<nn>.m4a (las sueltas: senor_suelta_<clave>.m4a) y apunta en
contenido/senor_voces.txt qué dice cada archivo: solo rehace las que faltan o han cambiado de texto, y borra los
senor_*.m4a que ya no están en la lista.

Uso:  python -P tools/voz_senor.py            (necesita red, node, ffmpeg con rubberband y  pip install edge-tts numpy)
"""
import asyncio
import json
import pathlib
import subprocess
import tempfile

import edge_tts
import numpy as np

RAIZ = pathlib.Path(__file__).resolve().parent.parent
AUDIO, LISTA = RAIZ / "assets" / "audio", RAIZ / "contenido" / "senor_voces.txt"
SR = 48000
VOZ, VELOCIDAD = "es-ES-AlvaroNeural", "-12%"
SEMITONOS = -6
CAPA = 0.25            # cuánto suena la voz de una octava más abajo
SALA = 1.5             # segundos que tarda en apagarse la reverberación (la muestra tenía 2,6)
MEZCLA = 0.2           # cuánto de sala (la muestra tenía 0,38)
FILTRO = 5000          # Hz: el paso bajo, lo oscuro
VOLUMEN = -20.0        # dB de media, como las voces que tenía antes
GRUPOS = ["conceder", "denegar", "si", "no", "uno", "otro", "mazmorra", "verdugo", "silencio", "musica", "reflexion", "trabajo", "teletrabajo"]


def ffmpeg(args, entrada=None):
    return subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *args], input=entrada,
                          capture_output=True, check=True).stdout


def lee(mp3, st):
    k = 2 ** (st / 12)
    raw = ffmpeg(["-i", str(mp3), "-af", f"asetrate=24000*{k:.4f},aresample=24000,atempo={1 / k:.4f}",
                  "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"])
    return np.frombuffer(raw, np.float32).copy()


def paso_bajo(x, hz):
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(np.fft.rfft(x) / np.sqrt(1 + (f / hz) ** 4), len(x))


def sala():
    rng = np.random.default_rng(7)
    t = np.arange(int(SR * SALA)) / SR
    ir = rng.standard_normal(len(t)) * np.exp(-6.9 * t / SALA)
    for d, g in [(0.013, .6), (0.029, .45), (0.041, .35), (0.067, .3)]:      # primeras reflexiones: paredes de piedra
        ir[int(d * SR)] += g * 4
    ir[: int(0.008 * SR)] = 0
    ir = paso_bajo(ir, FILTRO)
    return ir / np.sqrt((ir ** 2).sum())


def convoluciona(x, ir):
    n = len(x) + len(ir)
    m = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(ir, m), m)[:n]


def recorta(x, umbral=0.01):
    i = np.where(np.abs(x) > umbral)[0]
    return x[max(0, i[0] - 800): i[-1] + 800] if len(i) else x


def cola(x, umbral=0.003):        # quita el final que ya no se oye (la sala se apaga sola)
    i = np.where(np.abs(x) > umbral)[0]
    return x[: i[-1] + 2400] if len(i) else x


IR = sala()


def voz(texto, destino):
    with tempfile.TemporaryDirectory() as tmp:
        mp3 = pathlib.Path(tmp) / "v.mp3"
        asyncio.run(edge_tts.Communicate(texto, VOZ, rate=VELOCIDAD).save(str(mp3)))
        x = recorta(lee(mp3, SEMITONOS))
        y = recorta(lee(mp3, SEMITONOS - 12))
        y = np.pad(y, (0, max(0, len(x) - len(y))))[: len(x)]
        x = paso_bajo(x + CAPA * paso_bajo(y, 900), FILTRO * 1.6)
        x = x / (np.abs(x).max() + 1e-9)
        h = convoluciona(x, IR)
        out = cola((1 - MEZCLA) * np.pad(x, (0, len(h) - len(x))) + MEZCLA * h * 0.6)
        rms = np.sqrt((out ** 2).mean()) + 1e-9
        out = out * (10 ** (VOLUMEN / 20) / rms)
        pico = np.abs(out).max()
        if pico > 0.89:                                        # sin pasarse: como mucho a -1 dB
            out = out * 0.89 / pico
        pcm = (out * 32767).astype(np.int16).tobytes()
        ffmpeg(["-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "aac", "-b:a", "96k", str(destino)], pcm)


def main():
    S = json.loads(subprocess.run(["node", "-e", 'const fs=require("fs");console.log(JSON.stringify(new Function('
                                   'fs.readFileSync("contenido/senor.js","utf8")+";return SENOR")()))'],
                                  cwd=RAIZ, capture_output=True, check=True, encoding="utf8").stdout)
    quiero = {}
    for g in GRUPOS:
        for i, t in enumerate(S[g]):
            quiero[f"senor_{g}_{i + 1:02d}.m4a"] = t
    for clave, t in S["sueltas"]:
        quiero[f"senor_suelta_{clave}.m4a"] = t
    for clave, t in S.get("finales", {}).items():            # la locución final de cada derrota: senor_final_<clave>.m4a
        quiero[f"senor_final_{clave}.m4a"] = t
    for asunto, frases in S.get("reacciones", {}).items():   # al oír una petición: senor_reaccion_<asunto>_<nn>.m4a
        for i, t in enumerate(frases):
            quiero[f"senor_reaccion_{asunto}_{i + 1:02d}.m4a"] = t
    hecho = {}
    if LISTA.exists():
        for linea in LISTA.read_text(encoding="utf8").splitlines():
            if "\t" in linea:
                a, t = linea.split("\t", 1)
                hecho[a] = t
    nuevas = 0
    for a, t in quiero.items():
        if hecho.get(a) == t and (AUDIO / a).exists():
            continue
        voz(t, AUDIO / a)
        hecho[a] = t
        nuevas += 1
        print("ok", a, t)
    for f in AUDIO.glob("senor_*.m4a"):                          # las que ya no se dicen
        if f.name not in quiero:
            f.unlink()
            print("fuera", f.name)
    LISTA.write_text("".join(f"{a}\t{quiero[a]}\n" for a in quiero), encoding="utf8")
    print(f"{nuevas} nuevas, {len(quiero)} en total")


if __name__ == "__main__":
    main()
