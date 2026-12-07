"""La voz de los goblins: genera con voz sintética (edge-tts) cada frase que dicen, chillona y con retintín.

Los cuatro secretarios comparten voz: la «A2 sarcástico» que eligió el usuario (muestras en bocetos/voz_goblin).
Parte de es-ES-AlvaroNeural y se hace goblin subiéndole tono y timbre (CHILLON). El sarcasmo sale del tratamiento
con que empiezan sus frases al Señor Oscuro («Mi señor,», «Mi malignidad,»…): se dice aparte, arrastrado y más
agudo, se deja una pausa y el resto de la frase va seco y algo más grave. Las frases que no empiezan por un
tratamiento se dicen enteras con la voz seca.

SOLO TIENEN VOZ LAS FRASES DIRIGIDAS AL SEÑOR OSCURO (usuario, 01-12-2026): las que llevan su tratamiento (AL_SENOR).
Y las que se anuncian en voz alta a toda la sala (las de la noche, J.noche: el pregonero, la medianoche, «todos a cenar»;
y los edictos de contenido/edictos.js, que el pregonero lee enteros cada mañana).
Cuando los goblins hablan de sus cosas (comentan una sentencia, cuentan monedas, refunfuñan) es solo texto: el
bocadillo, con su soniquete. Las que tuvieran audio de antes y ya no les toque, aquí se retiran (línea y archivo).

Recorre lo que dicen los goblins (respuestas al Señor Oscuro, la cuenta del escriba, la pregunta del músico, el
amanecer, el tesorero, el político, sus comentarios, su hoja del manual del trono, las frases sueltas del escriba que
están en sala.html y lo del reino de contenido/reino.js: consejo, avisos, caídas y elecciones) y genera
las que aún no tengan audio: assets/audio/goblin_<frase>.m4a, apuntadas en contenido/dichos.txt. Las frases con {n}
(súbditos que quedan) se generan una vez por cada número posible; las que llevan {dia} o {faltan} no tienen voz.
Al final pasa tools/dichos.py. Para rehacer una frase: borrar su .m4a y su línea de dichos.txt.

Uso:  python -P tools/voz_goblin.py            (necesita red, node y  pip install edge-tts)
"""
import asyncio
import hashlib
import json
import pathlib
import re
import subprocess
import tempfile
import unicodedata

import edge_tts

RAIZ = pathlib.Path(__file__).resolve().parent.parent
AUDIO, LISTA = RAIZ / "assets" / "audio", RAIZ / "contenido" / "dichos.txt"
VOZ = "es-ES-AlvaroNeural"
TRATAMIENTO = ("-24%", "+14Hz")    # velocidad y tono del «Mi señor,»: arrastrado y agudo
RESTO = ("-6%", "-4Hz")            # y del resto de la frase: seco
PAUSA = 0.22                       # segundos entre el tratamiento y el resto
VOLUMEN = -19.0                    # dB de media, como las demás voces
POR_DIA = 20                       # súbditos de una jornada
DIAS = 365                         # días del mandato (para «Hoy es el día {hoy}…» del pregonero)
MAX_DIA = 2 * POR_DIA              # con las audiencias que se quedan sin hacer a medianoche (se acumulan, hasta el doble): para las frases con {n}
RECORTE = "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse"
CHILLON = "asetrate=48000*1.33,aresample=44100,atempo=0.86,highpass=f=220,equalizer=f=1800:t=q:w=1.2:g=6,equalizer=f=4500:t=q:w=1:g=3"
EMPIEZA = re.compile(r"^((?:Mi señor|Mi malignidad|Vuestra Oscuridad|Mi tenebroso señor)[,.:]?)\s+(.+)$")
# se dirige al Señor Oscuro quien le da tratamiento, al principio o en medio de la frase
AL_SENOR = re.compile(r"\b(mi señor|mi malignidad|vuestra oscuridad|mi tenebroso señor|su tenebrosidad|majestad tenebrosa|oscuro señor|señor oscuro)\b", re.I)
GOBLINS = ["escriba", "politico", "teclista", "tesorero"]
SUELTAS = ["¡CONTRA EL EDICTO!", "¡SE LEVANTA LA SESIÓN!", "A la corte no se la toca, mi señor. Aún.",
           "Señor Oscuro, nos falta un formulario."]    # las dice el escriba (sala.html)

SACA = r"""
const fs = require("fs");
const J = new Function(fs.readFileSync("contenido/jornada.js", "utf8") + ";return JORNADA")();
const C = new Function(fs.readFileSync("contenido/comentarios.js", "utf8") + ";return COMENTARIOS")();
const G = %s, todas = [];
const hondo = o => Array.isArray(o) ? o.forEach(hondo) : o && typeof o === "object" ? Object.values(o).forEach(hondo) : typeof o === "string" && todas.push(o);
for (const r of Object.values(J.respuestas || {})) for (const [q, f] of r) if (G.includes(q)) todas.push(f);
hondo(J.cuenta); hondo(J.musica); hondo(J.tesoro); hondo(J.politica); hondo(J.noche);   // la noche: lo del pregonero y las despedidas
hondo(J.teletrabajo); hondo(J.planton);
for (const p of J.tutorial || []) if (["escriba", "tesorero", "politico", "musico"].includes(p.foco)) todas.push(p.texto);   // el manual del trono: cada goblin dice su hoja
const M = J.ministros || {}, pueblos = Object.values(M.pueblos || {});   // el consejo de ministros: cada goblin su hoja, y lo que recuerda el político
const conPueblo = f => f.includes("{pueblo}") ? pueblos.map(x => f.replace("{pueblo}", x)) : [f];
for (const g of ["escriba", "tesorero", "politico", "musico"]) for (const h of Object.values(M[g] || {})) for (const f of [].concat(h.texto || [], h.recuerda || [])) todas.push(...conPueblo(f));
todas.push(...(M.mejora || []));
// el reino (contenido/reino.js): las hojas del consejo y lo que recuerda el político, las caídas y las elecciones
const RE = fs.existsSync("contenido/reino.js") ? new Function(fs.readFileSync("contenido/reino.js", "utf8") + ";return REINO")() : null;
if (RE) {
  const pr = Object.values(RE.pueblos), conP = f => f.includes("{pueblo}") ? pr.map(x => f.replace("{pueblo}", x)) : [f];
  for (const h of Object.values(RE.consejo)) for (const f of [h.texto, ...h.recuerda]) todas.push(...conP(f));
  for (const h of [...Object.values(RE.caidas), RE.deCero, RE.elecciones.portada, RE.elecciones.gana, RE.elecciones.premio, RE.elecciones.pierde]) todas.push(h.texto);
for (const l of Object.values(RE.finales || {})) for (const v of l) todas.push(v.texto);   // los finales en cómic
}
for (const g of G) { hondo((J.amanecer || {})[g]); hondo(C[g]); }
const RZ = fs.existsSync("contenido/rarezas.js") ? new Function(fs.readFileSync("contenido/rarezas.js", "utf8") + ";return RAREZAS")() : null;   // contenido/rarezas.js
if (RZ) todas.push(...RZ.formularios.map(f => f.dice), ...RZ.rayos.averiaEscriba, ...RZ.vaciarEscriba, ...RZ.hora.tarde);   // el álbum, la avería, la mazmorra vacía, la tarde
if (RZ && RZ.heroe) { hondo(RZ.heroe.escribaLlega); hondo(RZ.heroe.escriba); }   // el héroe que viene a matarlo (05-12-2026): lo del escriba
// las cartas del reino vecino (contenido/cartas.js, 05-12-2026): lo que dice el escriba al llegar, al contestar y otro día, la vuelta
const CA = fs.existsSync("contenido/cartas.js") ? new Function(fs.readFileSync("contenido/cartas.js", "utf8") + ";return CARTAS")() : null;
if (CA) { hondo(CA.llega); hondo(CA.responde); hondo(CA.vuelta); for (const x of CA.cartas) todas.push(x.si, x.no); }
const alto = []; (function h(o) { Array.isArray(o) ? o.forEach(h) : o && typeof o === "object" ? Object.values(o).forEach(h) : typeof o === "string" && alto.push(o); })([J.noche, J.teletrabajo]);
// los edictos (contenido/edictos.js): el pregonero los lee enteros a toda la sala
const E = fs.existsSync("contenido/edictos.js") ? new Function(fs.readFileSync("contenido/edictos.js", "utf8") + ";return EDICTOS")() : [];
for (const e of E) { todas.push(e.texto); alto.push(e.texto); }
// el abogado de oficio: «¡Protesto!» y «Retiro la protesta» van con voz aunque no lleven tratamiento (usuario, 02-12-2026)
if (RZ && RZ.abogado) for (const f of [...RZ.abogado.protesta, ...RZ.abogado.retira, ...(RZ.abogado.muerte || []), ...(RZ.abogado.mazmorra || [])]) { todas.push(f); alto.push(f); }
console.log(JSON.stringify({ todas: [...new Set(todas)], alto }));
""" % json.dumps(GOBLINS)


# Lo que puede faltar para que despierte el Señor Oscuro, tal como lo redondea cuantoFalta() en sala.html
CUANDO = ([f"{m} {'minuto' if m == 1 else 'minutos'}" for m in range(1, 10)] + [f"{m} minutos" for m in range(10, 60, 5)]
          + ["una hora"] + [f"unas {h} horas" for h in range(2, 31)])


def con_numero(frase):
    """Las frases con {n}: una por cada número de súbditos con que puede decirse. Las de {cuando} (el pregonero de
    noche), una por cada tiempo que puede faltar. Las de {hoy} (el pregón de la mañana), una por cada día."""
    if "{dia}" in frase or "{faltan}" in frase:
        return []
    if "{hoy}" in frase:                       # el pregonero: «Hoy es el día {hoy} de 365…», una por cada día del mandato
        return [frase.replace("{hoy}", str(d)) for d in range(1, DIAS + 1)]
    if "{cuando}" in frase:
        return [frase.replace("{cuando}", c) for c in CUANDO]
    if "{n}" not in frase:
        return [frase]
    return [frase.replace("{n}", str(n)) for n in range(2, MAX_DIA)]


def hablada(texto):
    """El texto que se le da a la voz: las frases en MAYÚSCULAS, en minúsculas (si no, las deletrea). Y el 365 con
    letras: «el día 1 de 365» lo leía como una fecha («1 de marzo del 65»; usuario, 04-12-2026)."""
    texto = texto.replace("365", "trescientos sesenta y cinco")
    return texto.lower().capitalize() if texto == texto.upper() else texto


def nombre(frase):
    llano = unicodedata.normalize("NFD", frase.lower())
    llano = re.sub(r"[^a-z0-9ñ ]", "", "".join(c for c in llano if unicodedata.category(c) != "Mn").replace("ñ", "n"))
    return "goblin_" + "_".join(llano.split()[:5]) + "_" + hashlib.md5(frase.encode("utf-8")).hexdigest()[:4] + ".m4a"


async def trozo(sem, texto, ajuste, wav):
    """Un trozo de voz recortado, en WAV. Los tratamientos se repiten mucho: se generan una vez."""
    if wav.exists():
        return wav
    mp3 = wav.with_suffix(".mp3")
    async with sem:
        for intento in range(4):
            try:
                await edge_tts.Communicate(texto, VOZ, rate=ajuste[0], pitch=ajuste[1]).save(str(mp3))
                break
            except Exception as e:                       # la red falla a veces: se reintenta
                print("  reintento:", texto, e)
                await asyncio.sleep(2)
        else:
            raise RuntimeError(f"no se pudo generar: {texto}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-af", RECORTE, "-ar", "48000", "-ac", "1", str(wav)], check=True)
    return wav


async def genera(sem, candados, frase, tmp):
    destino, clave = AUDIO / nombre(frase), hashlib.md5(frase.encode("utf-8")).hexdigest()[:10]
    parte = EMPIEZA.match(frase)
    if parte:
        trat = tmp / ("trat_" + hashlib.md5(parte.group(1).encode("utf-8")).hexdigest()[:8] + ".wav")
        async with candados.setdefault(trat, asyncio.Lock()):
            await trozo(sem, parte.group(1), TRATAMIENTO, trat)
        resto = await trozo(sem, hablada(parte.group(2)), RESTO, tmp / (clave + "_b.wav"))
        entradas = ["-i", str(trat), "-i", str(resto)]
        mezcla = f"[0:a]apad=pad_dur={PAUSA}[a];[a][1:a]concat=n=2:v=0:a=1,{CHILLON}"
    else:
        entera = await trozo(sem, hablada(frase), RESTO, tmp / (clave + "_e.wav"))
        entradas, mezcla = ["-i", str(entera)], f"[0:a]{CHILLON}"
    junto = tmp / (clave + ".wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *entradas, "-filter_complex", mezcla + "[m]", "-map", "[m]", str(junto)], check=True)
    medida = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(junto), "-af", RECORTE + ",volumedetect", "-f", "null", "-"],
                            capture_output=True, text=True).stderr
    media = float(re.search(r"mean_volume: (-?[0-9.]+) dB", medida).group(1))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(junto), "-af", f"{RECORTE},volume={VOLUMEN - media:.1f}dB,alimiter=limit=0.89",
                    "-ar", "44100", "-ac", "1", "-c:a", "aac", "-b:a", "56k", str(destino)], check=True)
    return destino.name, frase


async def main():
    sacado = json.loads(subprocess.run(["node", "-e", SACA], capture_output=True, text=True, encoding="utf-8", cwd=RAIZ, check=True).stdout)
    todas = list(dict.fromkeys(f for p in sacado["todas"] + SUELTAS for f in con_numero(p)))
    alto = {f for p in sacado["alto"] for f in con_numero(p)}
    con_voz = lambda f: bool(AL_SENOR.search(f)) or f in alto
    frases = [f for f in todas if con_voz(f)]
    print(f"De {len(todas)} frases de goblin, {len(frases)} van dirigidas al Señor Oscuro: solo esas llevan voz")
    if len(frases) < len(todas) // 4:          # el filtro no casa con casi nada: algo va mal, mejor no retirar ninguna voz
        raise SystemExit("Demasiado pocas frases al Señor Oscuro: no se toca nada. Revisar AL_SENOR.")
    lista = LISTA.read_text(encoding="utf-8")
    quedan, fuera = [], 0                      # las de goblin que tenían voz y no van al Señor Oscuro: fuera línea y archivo
    for l in lista.splitlines():
        c = l.split(chr(9), 2)
        if l.strip() and not l.startswith("#") and len(c) == 3 and c[1] == "goblin" and not con_voz(c[2]):
            (AUDIO / c[0]).unlink(missing_ok=True); fuera += 1
        else:
            quedan.append(l)
    if fuera:
        lista = chr(10).join(quedan) + chr(10)
        LISTA.write_text(lista, encoding="utf-8", newline=chr(10))
        print(f"Retiradas {fuera} voces de frases que no van al Señor Oscuro")
    hechas = {l.split(chr(9), 2)[2].strip() for l in lista.splitlines() if l.strip() and not l.startswith("#") and l.split(chr(9))[1] == "goblin"}
    faltan = [f for f in frases if f not in hechas]
    print(f"Los goblins dicen {len(frases)} frases (contando cada número); con voz {len(frases) - len(faltan)}; por generar {len(faltan)}")
    if faltan:
        with tempfile.TemporaryDirectory() as carpeta:
            sem, candados = asyncio.Semaphore(4), {}
            nuevas = await asyncio.gather(*[genera(sem, candados, f, pathlib.Path(carpeta)) for f in faltan])
        with LISTA.open("a", encoding="utf-8", newline=chr(10)) as f:
            if not lista.endswith(chr(10)):
                f.write(chr(10))
            for archivo, frase in nuevas:
                f.write(chr(9).join([archivo, "goblin", frase]) + chr(10))
    subprocess.run(["python", "-P", str(RAIZ / "tools" / "dichos.py")], check=True)


if __name__ == "__main__":
    asyncio.run(main())
