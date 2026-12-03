"""La voz de la Reina: la «malvada grave» (edge-tts), cada frase que dice en el juego.

Desde el 03-12-2026 (usuario, entre cinco muestras de bocetos/voz_reina/reina_nueva_*: «reina_nueva_2_reina_malvada_grave»)
habla con es-ES-ElviraNeural algo lenta, bajada de tono sin conservar el timbre (asetrate, GRAVE) y con un poco de
eco de sala (ECO); las frases van entre exclamaciones. Antes era Ximena, aguda y altiva.

Recorre todo lo que dice la Reina (sus respuestas al Señor Oscuro, sus consejos y lo que contesta después, lo que
pide como cortesana, sus comentarios y lo que opina del que pide si se la toca, de contenido/rarezas.js), y para cada frase que aún no tenga audio:
  1. la pasa de MAYÚSCULAS a texto normal y la pone entre exclamaciones (las preguntas se quedan como están),
  2. la genera, le recorta los silencios y la iguala de volumen con las voces de los goblins,
  3. la deja en assets/audio/reina_<frase>.m4a y la apunta en contenido/dichos.txt.
Al final pasa tools/dichos.py, que mide la boca de cada clip. Las frases que ya tienen audio no se tocan: para
rehacer una, borrar su .m4a y su línea de dichos.txt.

Uso:  python -P tools/voz_reina.py            (necesita red, node y  pip install edge-tts)
"""
import asyncio
import hashlib
import json
import pathlib
import re
import subprocess
import unicodedata

import edge_tts

RAIZ = pathlib.Path(__file__).resolve().parent.parent
AUDIO, LISTA = RAIZ / "assets" / "audio", RAIZ / "contenido" / "dichos.txt"
VOZ, VELOCIDAD, TONO = "es-ES-ElviraNeural", "-6%", "+0Hz"
GRAVE = 0.89                       # asetrate: más grave y más lenta, como una villana de cuento
ECO = "aecho=0.85:0.5:70|140:0.22|0.12"
VOZ_MALVADA = f"asetrate=24000*{GRAVE},aresample=24000,atempo={1 / GRAVE:.4f},{ECO}"
VOLUMEN = -19.0                    # dB de media, como los clips de los goblins
RECORTE = "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse"

SACA = r"""
const fs = require("fs");
const J = new Function(fs.readFileSync("contenido/jornada.js", "utf8") + ";return JORNADA")();
const C = new Function(fs.readFileSync("contenido/comentarios.js", "utf8") + ";return COMENTARIOS")();
const todas = [];
for (const r of Object.values(J.respuestas || {})) for (const [q, f] of r) if (q === "reina") todas.push(f);
const K = J.consejos || {};
for (const l of Object.values(K.reina || {})) todas.push(...l);
for (const l of Object.values((K.respuesta || {}).reina || {})) todas.push(...l);
for (const l of Object.values(((J.descanso || {}).sale || {}).reina ? { a: J.descanso.sale.reina, b: (J.descanso.vuelve || {}).reina || [] } : {})) todas.push(...l);   // se va un rato y vuelve
for (const x of J.corte || []) if (x.actor === "reina") todas.push("¡CON LA VENIA!", ...Object.values(x.responde || {}));
for (const l of Object.values(C.reina || {})) todas.push(...l);
const RZ = fs.existsSync("contenido/rarezas.js") ? new Function(fs.readFileSync("contenido/rarezas.js", "utf8") + ";return RAREZAS")() : null;   // contenido/rarezas.js
if (RZ) { const O = RZ.reina; todas.push(...O.general, ...O.fantasma, ...O.grupo); for (const l of Object.values(O.raza)) todas.push(...l); }   // lo que opina si se la toca
console.log(JSON.stringify([...new Set(todas)]));
"""


def hablada(frase):
    """El texto que se le da a la voz: en minúsculas y con cada frase que no sea pregunta entre exclamaciones."""
    partes = re.split(r"(?<=[.!?…])\s+", frase.lower())
    salida = []
    for p in partes:
        if not re.search(r"[¿?¡!…]", p):
            p = "¡" + p.rstrip(".") + "!"
        inicio = re.search(r"[a-záéíóúüñ]", p)
        salida.append(p[:inicio.start()] + p[inicio.start()].upper() + p[inicio.start() + 1:] if inicio else p)
    return " ".join(salida)


def nombre(frase):
    llano = unicodedata.normalize("NFD", frase.lower())
    llano = re.sub(r"[^a-z0-9ñ ]", "", "".join(c for c in llano if unicodedata.category(c) != "Mn").replace("ñ", "n"))
    return "reina_" + "_".join(llano.split()[:5]) + "_" + hashlib.md5(frase.encode("utf-8")).hexdigest()[:4] + ".m4a"


async def genera(sem, frase):
    destino, mp3 = AUDIO / nombre(frase), AUDIO / (nombre(frase) + ".mp3")
    async with sem:
        for intento in range(4):
            try:
                await edge_tts.Communicate(hablada(frase), VOZ, rate=VELOCIDAD, pitch=TONO).save(str(mp3))
                break
            except Exception as e:                       # la red falla a veces: se reintenta
                print("  reintento:", frase, e)
                await asyncio.sleep(2)
        else:
            raise RuntimeError(f"no se pudo generar: {frase}")
    medida = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(mp3), "-af", RECORTE + "," + VOZ_MALVADA + ",volumedetect", "-f", "null", "-"],
                            capture_output=True, text=True).stderr
    media = float(re.search(r"mean_volume: (-?[0-9.]+) dB", medida).group(1))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-af", f"{RECORTE},{VOZ_MALVADA},volume={VOLUMEN - media:.1f}dB,alimiter=limit=0.89",
                    "-ar", "44100", "-ac", "1", "-c:a", "aac", "-b:a", "128k", str(destino)], check=True)
    mp3.unlink()
    return destino.name, frase


async def main():
    frases = json.loads(subprocess.run(["node", "-e", SACA], capture_output=True, text=True, encoding="utf-8", cwd=RAIZ, check=True).stdout)
    lista = LISTA.read_text(encoding="utf-8")
    hechas = {l.split(chr(9), 2)[2].strip() for l in lista.splitlines() if l.strip() and not l.startswith("#") and l.split(chr(9))[1] == "reina"}
    faltan = [f for f in frases if f not in hechas]
    print(f"La Reina dice {len(frases)} frases; con voz {len(frases) - len(faltan)}; por generar {len(faltan)}")
    if faltan:
        sem = asyncio.Semaphore(4)
        nuevas = await asyncio.gather(*[genera(sem, f) for f in faltan])
        with LISTA.open("a", encoding="utf-8", newline=chr(10)) as f:
            if not lista.endswith(chr(10)):
                f.write(chr(10))
            for archivo, frase in nuevas:
                f.write(chr(9).join([archivo, "reina", frase]) + chr(10))
        for archivo, frase in nuevas[:6]:
            print(f"  {archivo}  <-  {hablada(frase)}")
    subprocess.run(["python", "-P", str(RAIZ / "tools" / "dichos.py")], check=True)


if __name__ == "__main__":
    asyncio.run(main())
