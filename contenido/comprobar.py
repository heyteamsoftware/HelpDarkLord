"""Valida el contenido escrito de Hey King.

Uso:  python -P contenido/comprobar.py            comprueba todo
      python -P contenido/comprobar.py --dia 1    además enseña ese día entero, en su orden
      python -P contenido/comprobar.py --con contenido/meses/mes02.json [otro.json…]
                                                  suma las peticiones de esos JSON (listas, mismo formato) a las de
                                                  peticiones.js: para escribir un mes aparte antes de juntarlo
Mira  contenido/peticiones.js (const PETICIONES_BETA), contenido/npcs.js (const NPCS: quién puede venir),
      contenido/comentarios.js (const COMENTARIOS), contenido/edictos.js (const EDICTOS) y
      contenido/objetos.js (const OBJETOS: lo que traen en las manos).
Sale con código 1 si algo no cumple.

Lo que vigila de las peticiones (ver contenido/planificacion.md, punto 4):
  · solo campos conocidos (los obligatorios y CAMPOS_OPCIONALES)
  · quien viene es una figura del reparto: raza + clase + sexo; un fantasma lo es de una figura de los pueblos (`de`)
  · texto y saludo únicos, dentro de su largo, y siempre se pide algo
  · asunto y mecanismo de sus listas cerradas; una «mínima» no pasa de MAX_MINIMA letras
  · gancho único en todo el año, salvo dentro de una misma cadena
  · ningún par de textos comparte más de la mitad de sus tríos de palabras
  · figura + asunto + mecanismo no se repite
  · cada día con fecha: 20 peticiones en orden, ninguna figura dos veces, tres de una raza como mucho, un fantasma
    como mucho, nunca el mismo mecanismo dos veces seguidas, y su reparto (3 de cadena, 2 del mes, 2 del edicto,
    alguna mínima) con su edicto del día, que tiene que tocarle al menos a dos de los que vienen

Y de los edictos: texto único y dentro de su largo, condiciones que existan (razas, clases, asuntos…) y que ninguna
regla deje al jugador sin sentencia posible.

Y de los objetos: tipo de su lista, una o dos manos, todas las clases de npcs.js en por_clase, y que todo lo que
nombran por_clase, absurdos y el «lleva» de las peticiones exista en el catálogo.
"""
import collections
import json
import pathlib
import re
import sys
import unicodedata

AQUI = pathlib.Path(__file__).resolve().parent
TOTAL = 7356
POR_DIA = 20
MAX_TEXTO = 140           # límite duro del pergamino
MAX_SALUDO = 60           # el saludo va aparte, en su renglón
MAX_MINIMA = 60           # la petición mínima: muy corta, entre dos largas
MAX_PARECIDO = 0.5        # parte de los tríos de palabras que dos textos pueden compartir
VENTANA_HUECO = 14       # días en que no se repiten figura, asunto y mecanismo
# toda petición tiene que pedir algo que el Señor Oscuro pueda conceder o denegar
PIDE = re.compile(r"solicit|\bpid[oe]|\bpedimos|exij|exig|reclam|¿|permiso|\brecurre", re.I)
MAX_BOCADILLO = 22
MAX_REINA = 40
ASUNTOS = ("impuestos subvencion pension paga multa licencia censo herencia seguro vivienda vecindad lindes trabajo gremio "
           "horario uniforme comercio precios comida salud escuela familia honor justicia mazmorra ejercito heroes magia "
           "profecias almas muerte miedo cultura fiestas obras transporte animales perdidos cola corte").split()
MECANISMOS = "papeleo desproporcion literal remate logica oficina cuento confesion escalada minima".split()
TANDAS = ("mes", "edicto")
REPARTO_DIA = {"cadena": 3, "mes": 2, "edicto": 2}          # lo demás, sueltas; y al menos una mínima
DECISIONES = ("conceder", "denegar", "matar", "mazmorra")
VERBOS = (("exigir", r"exij|exig"), ("reclamar", r"reclam"), ("solicitar", r"solicit"), ("pedir", r"\bpid[oe]|\bpedimos"))   # cómo pide, por este orden
SALUDOS = ("Oh", "Salve", "Ave", "Loado", "Saludos")
TIPOS_EDICTO = ("raza", "clase", "asunto", "forma", "mixto")
MIN_TOCADOS = 2            # a cuántos de los veinte tiene que poder tocarle el edicto de su día
CORTESANOS = ("bufon", "visir", "verdugo", "mago", "noble", "bardo")
CAMPOS = ("id", "raza", "clase", "sexo", "quien", "saludo", "texto", "asunto", "mecanismo", "gancho", "temas")
CAMPOS_OPCIONALES = ("dia", "orden", "tanda", "cadena", "de", "lleva", "responde", "vacia")   # lleva: el objeto que trae en las manos · vacia: se lleva presos si se concede
RESPONDE = ("conceder", "si", "uno")    # qué dicen los botones (CONCEDER/DENEGAR, SÍ/NO, LO UNO/LO OTRO): solo si la cuenta de sala.html falla
TIPOS_OBJETO = ("comida", "arma", "escudo", "herramienta", "absurdo")
OBJETOS_MIN, OBJETOS_MAX = 40, 60

errores = []


def mal(texto):
    errores.append(texto)


def carga(archivo, abre, cierra):
    """Lee el literal JSON que hay tras `const X =` en un .js."""
    s = (AQUI / archivo).read_text(encoding="utf-8")
    s = s[s.index("const "):]
    return json.loads(s[s.index(abre): s.rindex(cierra) + 1])


def llano(t):
    """Texto sin tildes, signos ni mayúsculas, para cazar duplicados casi iguales."""
    t = unicodedata.normalize("NFD", t.lower())
    return "".join(c for c in t if c.isalnum() or c == " ").split()


def reparto():
    """El reparto de contenido/npcs.js: razas, figuras (raza, clase, sexo) y qué hoja de sprites lleva cada una."""
    n = carga("npcs.js", "{", "}")
    figuras = set()
    for raza, lista in n["figuras"].items():
        for f in lista:
            clase, sexos = f.split(":")[:2]
            figuras.update((raza, clase, s) for s in sexos)
    for clave in list(n["hojas"]) + list(n["dobles"]):
        trozos = clave.split("/")
        if trozos[0] not in n["razas"] or (len(trozos) > 1 and trozos[1] not in n["clases"]) or (len(trozos) == 3 and tuple(trozos) not in figuras):
            mal(f"npcs.js: hoja o doble de algo que no existe: {clave}")
    return n, figuras


def hoja(n, raza, clase, sexo):
    """La hoja de sprites con la que sale hoy esa figura (la suya o la de su doble), o None si aún no puede venir."""
    for clave in (f"{raza}/{clase}/{sexo}", ):
        if clave in n["hojas"]:
            return n["hojas"][clave]
    for clave in (f"{raza}/{clase}/{sexo}", f"{raza}/{clase}", raza):
        if clave in n["dobles"]:
            return n["dobles"][clave]
    return None


def trios(t):
    w = llano(t)
    return {" ".join(w[i:i + 3]) for i in range(len(w) - 2)}


def extras():
    """Las peticiones de los JSON de --con (un mes escrito aparte, antes de juntarlo en peticiones.js)."""
    if "--con" not in sys.argv:
        return []
    archivos = [a for a in sys.argv[sys.argv.index("--con") + 1:] if a.endswith(".json")]
    return [p for a in archivos for p in json.loads(pathlib.Path(a).read_text(encoding="utf-8"))]


def peticiones():
    ps = carga("peticiones.js", "[", "]")
    if len(ps) != TOTAL:
        mal(f"hay {len(ps)} peticiones en peticiones.js y deben ser {TOTAL}")
    ps += extras()
    n, figuras = reparto()
    razas = list(n["razas"])
    pueblos = [r for r in razas if n["razas"][r]["grupo"] == "pueblos"]
    ids = collections.Counter(p["id"] for p in ps)
    for i, veces in ids.items():
        if veces > 1:
            mal(f"id repetido: {i}")
    vistos, saludos, ganchos, huecos, buenas = {}, {}, {}, collections.defaultdict(list), []
    for p in ps:
        sobra = [k for k in p if k not in CAMPOS + CAMPOS_OPCIONALES]
        if sobra:
            mal(f"{p.get('id')}: campos desconocidos {sobra}")
        falta = [k for k in CAMPOS if k not in p]
        if falta:
            mal(f"{p.get('id')}: faltan campos {falta}")
            continue
        buenas.append(p)
        t = p["texto"]
        if len(t) > MAX_TEXTO:
            mal(f"{p['id']}: {len(t)} caracteres (máximo {MAX_TEXTO}): {t}")
        sal = p["saludo"]
        if "Señor Oscuro" not in sal:
            mal(f"{p['id']}: el saludo no nombra al Señor Oscuro: {sal}")
        if len(sal) > MAX_SALUDO:
            mal(f"{p['id']}: saludo de {len(sal)} caracteres (máximo {MAX_SALUDO}): {sal}")
        epiteto = " ".join(llano(sal.split("Señor Oscuro", 1)[-1]))
        if epiteto in saludos:
            mal(f"{p['id']}: mismo saludo que {saludos[epiteto]}: {sal}")
        saludos[epiteto] = p["id"]
        if not PIDE.search(t):
            mal(f"{p['id']}: no pide nada: {t}")
        if re.search(r"mi señor|majestad|oscuro señor", t, re.I):
            mal(f"{p['id']}: el tratamiento va en el saludo, no en el texto: {t}")
        if "«" in t or "»" in t or '"' in t:
            mal(f"{p['id']}: lleva comillas, y las pone el juego")
        if t != t.strip() or "  " in t:
            mal(f"{p['id']}: espacios de sobra")
        if not p["temas"] or not all(isinstance(x, str) and x for x in p["temas"]):
            mal(f"{p['id']}: temas vacíos")
        clave = " ".join(llano(t))
        if clave in vistos:
            mal(f"{p['id']}: mismo texto que {vistos[clave]}")
        vistos[clave] = p["id"]

        # quién viene: una figura del reparto; el fantasma, la versión de una figura de los pueblos
        if p["raza"] not in razas:
            mal(f"{p['id']}: raza desconocida {p['raza']}")
            continue
        version = n["razas"][p["raza"]].get("version")
        viva = p.get("de") if version else p["raza"]
        if version and viva not in pueblos:
            mal(f"{p['id']}: un {p['raza']} tiene que serlo de alguien de los pueblos (de: {viva})")
        if not version and "de" in p:
            mal(f"{p['id']}: «de» solo lo llevan los fantasmas")
        if (viva, p["clase"], p["sexo"]) not in figuras:
            mal(f"{p['id']}: la figura {viva}/{p['clase']}/{p['sexo']} no está en el reparto")
        p["_figura"] = (p["raza"] + "<" if version else "") + f"{viva}/{p['clase']}/{p['sexo']}"
        p["_hoja"] = None if version else hoja(n, p["raza"], p["clase"], p["sexo"])

        # de qué va y cómo hace gracia
        if p["asunto"] not in ASUNTOS:
            mal(f"{p['id']}: asunto desconocido {p['asunto']}")
        if p["mecanismo"] not in MECANISMOS:
            mal(f"{p['id']}: mecanismo desconocido {p['mecanismo']}")
        if p["mecanismo"] == "minima" and len(t) > MAX_MINIMA:
            mal(f"{p['id']}: es mínima y tiene {len(t)} letras (máximo {MAX_MINIMA})")
        cadena = p["cadena"]["nombre"] if "cadena" in p else None
        g = " ".join(llano(p["gancho"]))
        if not g:
            mal(f"{p['id']}: gancho vacío")
        elif g in ganchos and (cadena is None or ganchos[g][1] != cadena):
            mal(f"{p['id']}: mismo gancho que {ganchos[g][0]}: {p['gancho']}")
        ganchos.setdefault(g, (p["id"], cadena))
        # misma figura con el mismo asunto y el mismo chiste: no en dos semanas (las de reserva, sin día, cuentan como
        # del día 0). En todo el año no se puede: 206 figuras y 7.300 peticiones, y los carceleros van de la mazmorra.
        hueco = (p["_figura"], p["asunto"], p["mecanismo"])
        cerca = [i for i, d in huecos[hueco] if abs(d - (p.get("dia") or 0)) < VENTANA_HUECO]
        if cerca:
            mal(f"{p['id']}: misma figura, asunto y mecanismo que {cerca[0]} (menos de {VENTANA_HUECO} días): {' · '.join(hueco)}")
        huecos[hueco].append((p["id"], p.get("dia") or 0))
        if "tanda" in p and p["tanda"] not in TANDAS:
            mal(f"{p['id']}: tanda desconocida {p['tanda']}")
        if "responde" in p and p["responde"] not in RESPONDE:
            mal(f"{p['id']}: responde desconocido {p['responde']} (vale {', '.join(RESPONDE)})")

    # parecido: tríos de palabras compartidos (con índice, para que aguante las 7.300)
    de_quien, juntos, mios = collections.defaultdict(list), collections.Counter(), {}
    for p in buenas:
        mios[p["id"]] = trios(p["texto"])
        for tr in mios[p["id"]]:
            for otro in de_quien[tr]:
                juntos[otro, p["id"]] += 1
            de_quien[tr].append(p["id"])
    for (a, b), comunes in juntos.items():
        if comunes / min(len(mios[a]), len(mios[b])) > MAX_PARECIDO:
            mal(f"{b} se parece demasiado a {a}: comparten {comunes} tríos de palabras")

    por_hoja = collections.Counter(p.get("_hoja") for p in buenas)
    hojas = sorted(set(n["hojas"].values()) | set(n["dobles"].values()))
    ya = sum(por_hoja[h] for h in hojas)
    if ya < 150:
        mal(f"solo {ya} peticiones pueden salir ya, con hoja o doble (mínimo 150)")

    cadenas = collections.defaultdict(list)
    for p in buenas:
        if "cadena" in p:
            cadenas[p["cadena"]["nombre"]].append(p["cadena"]["orden"])
    for nombre, ordenes in cadenas.items():
        if sorted(ordenes) != list(range(1, len(ordenes) + 1)):
            mal(f"cadena {nombre}: órdenes {sorted(ordenes)}")
        if not 3 <= len(ordenes) <= 5:
            mal(f"cadena {nombre}: tiene {len(ordenes)} peticiones (deben ser de 3 a 5)")
    if len(cadenas) < 8:
        mal(f"solo hay {len(cadenas)} cadenas (mínimo 8)")

    dias = calendario(buenas, n)
    if "--dia" in sys.argv:                            # enseña un día entero, en su orden
        for p in dias.get(int(sys.argv[sys.argv.index("--dia") + 1]), []):
            print(f"{p['orden']:>2}. {p['quien']} ({p['_figura']}) · {p['asunto']}, {p['mecanismo']}"
                  + (f" · cadena {p['cadena']['nombre']} {p['cadena']['orden']}" if "cadena" in p else "") + (f" · {p['tanda']}" if "tanda" in p else ""))
            print(f"    {p['saludo']}\n    {p['texto']}")

    largos = [len(p["texto"]) for p in buenas]
    por_raza = collections.Counter(p["raza"] for p in buenas)
    por_mec = collections.Counter(p["mecanismo"] for p in buenas)
    usados = {p["asunto"] for p in buenas}
    print(f"peticiones: {len(ps)} · letras: mín {min(largos)}, media {sum(largos) // len(largos)}, máx {max(largos)}"
          f" · cortas (<60): {sum(x < 60 for x in largos)} · al límite (>125): {sum(x > 125 for x in largos)}")
    print("por raza:", ", ".join(f"{r} {por_raza[r]}" for r in razas),
          f"· ella {sum(p['sexo'] == 'f' for p in buenas)}, él {sum(p['sexo'] == 'm' for p in buenas)}")
    print(f"figuras con alguna petición: {len({p['_figura'] for p in buenas if '<' not in p.get('_figura', '<')})} de {len(figuras)}"
          f" · pueden salir ya: {ya} (" + ", ".join(f"{h} {por_hoja[h]}" for h in hojas) + ")")
    print("por mecanismo:", ", ".join(f"{m} {por_mec[m]}" for m in MECANISMOS))
    print("asuntos sin estrenar:", ", ".join(a for a in ASUNTOS if a not in usados) or "ninguno")
    print(f"cadenas ({len(cadenas)}):", ", ".join(f"{c} ×{len(o)}" for c, o in cadenas.items()))
    print(f"días con fecha: {len(dias)} ({', '.join(map(str, sorted(dias)))}) · en la reserva: {sum('dia' not in p for p in buenas)}")
    return hojas


def expediente(n, p):
    """Lo que un edicto puede mirar de quien pide (lo mismo que `expediente` en sala.html, sin lo del momento)."""
    t, clase = p["texto"], p["clase"]
    return {"raza": p["raza"], "clase": clase, "sexo": p["sexo"], "de": p.get("de"), "asunto": p["asunto"],
            "estamento": n["clases"][clase]["estamento"] if clase in n["clases"] else None,
            "grupo": n["razas"][p["raza"]]["grupo"] if p["raza"] in n["razas"] else None,
            "saludo": re.split(r"[\s,]", p["saludo"])[0], "pregunta": "¿" in t,
            "verbo": next((v for v, r in VERBOS if re.search(r, t, re.I)), "otro"),
            "frases": len(re.findall(r"[.!?…]+(?=\s|$)", t)), "letras": len(t)}


def casa(si, x):
    """¿Le toca la regla a este expediente? Lo del momento (el puesto, la música) no se mira: puede darse."""
    for k, v in (si or {}).items():
        if k in ("n", "musica", "anterior"):
            continue
        y = x[k]
        if isinstance(v, bool):
            if bool(y) != v:
                return False
        elif isinstance(v, list):
            if y not in v:
                return False
        elif not v.get("min", 0) <= y <= v.get("max", 10 ** 9):
            return False
    return True


def edictos(n):
    """Los edictos de contenido/edictos.js: que estén bien escritos y que sus condiciones existan."""
    es = carga("edictos.js", "[", "]")
    listas = {"raza": list(n["razas"]), "de": list(n["razas"]), "clase": list(n["clases"]), "sexo": ["f", "m"],
              "estamento": sorted({c["estamento"] for c in n["clases"].values()}), "grupo": ["pueblos", "no-muertos"], "asunto": ASUNTOS,
              "anterior": list(DECISIONES), "verbo": [v for v, _ in VERBOS] + ["otro"], "saludo": list(SALUDOS)}
    ids, dias, textos, nombrado = set(), {}, {}, collections.defaultdict(set)
    for e in es:
        i = e.get("id")
        falta = [k for k in ("id", "tipo", "texto", "reglas") if k not in e]
        if falta:
            mal(f"edicto {i}: faltan campos {falta}")
            continue
        if i in ids:
            mal(f"edicto repetido: {i}")
        ids.add(i)
        if e["tipo"] not in TIPOS_EDICTO:
            mal(f"edicto {i}: tipo desconocido {e['tipo']}")
        if len(e["texto"]) > MAX_TEXTO:
            mal(f"edicto {i}: {len(e['texto'])} caracteres (máximo {MAX_TEXTO})")
        clave = " ".join(llano(e["texto"]))
        if clave in textos:
            mal(f"edicto {i}: mismo texto que {textos[clave]}")
        textos[clave] = i
        if "dia" in e:
            if not 1 <= e["dia"] <= 365:
                mal(f"edicto {i}: día {e['dia']} fuera del año")
            if e["dia"] in dias:
                mal(f"edictos {dias[e['dia']]} y {i}: los dos son del día {e['dia']}")
            dias[e["dia"]] = i
        if not e["reglas"]:
            mal(f"edicto {i}: sin reglas")
        for r in e["reglas"]:
            if ("solo" in r) == ("prohibe" in r):
                mal(f"edicto {i}: cada regla lleva «solo» o «prohibe», una de las dos")
                continue
            for s in r.get("solo", []) + r.get("prohibe", []):
                if s not in DECISIONES and not (s == "anterior" and "prohibe" in r):
                    mal(f"edicto {i}: sentencia desconocida {s}")
            if "solo" in r and (not r["solo"] or r["solo"] == ["mazmorra"]):
                mal(f"edicto {i}: «solo» vacío o solo mazmorra (tiene aforo: sería imposible de cumplir)")
            if "prohibe" in r and all(d in r["prohibe"] for d in DECISIONES):
                mal(f"edicto {i}: lo prohíbe todo")
            for k, v in r.get("si", {}).items():
                if k in listas:
                    for x in v if isinstance(v, list) else [None]:
                        if x not in listas[k]:
                            mal(f"edicto {i}: {k} desconocido {x}")
                        nombrado[k].add(x)
                elif k == "n":
                    if not (v in ("par", "impar") or (isinstance(v, list) and all(1 <= x <= POR_DIA for x in v))
                            or (isinstance(v, dict) and set(v) <= {"de", "a"} and all(1 <= x <= POR_DIA for x in v.values()))):
                        mal(f"edicto {i}: puesto mal escrito {v}")
                elif k in ("musica", "pregunta"):
                    if not isinstance(v, bool):
                        mal(f"edicto {i}: {k} es true o false")
                elif k in ("frases", "letras"):
                    if not (isinstance(v, dict) and v and set(v) <= {"min", "max"}):
                        mal(f"edicto {i}: {k} lleva min o max")
                else:
                    mal(f"edicto {i}: condición desconocida {k}")
        for a, b in ((a, b) for a in e["reglas"] for b in e["reglas"] if a is not b and a.get("si") == b.get("si")):
            mal(f"edicto {i}: dos reglas con la misma condición")
            break
    firmas = {}                                        # ninguna regla dos veces: misma condición y misma consecuencia
    for e in es:
        for r in e.get("reglas", []):
            permitidas = r["solo"] if "solo" in r else [d for d in DECISIONES + ("anterior",) if d not in r.get("prohibe", [])]
            firma = json.dumps([r.get("si", {}), sorted(permitidas)], sort_keys=True, ensure_ascii=False)
            if firma in firmas and firmas[firma] != e.get("id"):
                mal(f"edicto {e.get('id')}: misma regla que {firmas[firma]}")
            firmas[firma] = e.get("id")
    por_tipo = collections.Counter(e.get("tipo") for e in es)
    print(f"edictos: {len(es)} · con día: {len(dias)} de 365 · " + ", ".join(f"{t} {por_tipo[t]}" for t in TIPOS_EDICTO))
    print(f"  nombran {len(nombrado['raza'])} de {len(n['razas'])} razas, {len(nombrado['clase'])} de {len(n['clases'])} clases, "
          f"{len(nombrado['estamento'])} de {len(listas['estamento'])} estamentos y {len(nombrado['asunto'])} de {len(ASUNTOS)} asuntos")
    return {e["dia"]: e for e in es if "dia" in e and "reglas" in e}


def calendario(ps, n):
    """Los días que ya tienen sus veinte: orden, variedad y reparto. Devuelve los días con fecha."""
    del_dia = edictos(n)
    dias = collections.defaultdict(list)
    for p in ps:
        if ("dia" in p) != ("orden" in p):
            mal(f"{p['id']}: dia y orden van juntos")
        elif "dia" in p:
            dias[p["dia"]].append(p)
        elif "tanda" in p:
            mal(f"{p['id']}: tiene tanda y no tiene día")
    for d, suyas in sorted(dias.items()):
        suyas.sort(key=lambda p: p["orden"])
        if not 1 <= d <= 365:
            mal(f"día {d}: fuera del año")
        if [p["orden"] for p in suyas] != list(range(1, POR_DIA + 1)):
            mal(f"día {d}: los puestos no van del 1 al {POR_DIA}: {[p['orden'] for p in suyas]}")
        if d not in del_dia:
            mal(f"día {d}: no tiene edicto con ese día en edictos.js")
        else:
            tocados = sum(any(casa(r.get("si"), expediente(n, p)) for r in del_dia[d]["reglas"]) for p in suyas)
            # un edicto que solo puede tocar a fantasmas toca a uno como mucho: no viene más de un fantasma al día
            solo_fantasmas = all(r.get("si", {}).get("raza") == ["fantasma"] for r in del_dia[d]["reglas"])
            minimo = 1 if solo_fantasmas else MIN_TOCADOS
            if tocados < minimo:
                mal(f"día {d}: el edicto «{del_dia[d]['id']}» solo le toca a {tocados} de los que vienen (mínimo {minimo})")
        vistas = {}
        for p in suyas:
            if p.get("_figura") in vistas:
                mal(f"día {d}: {p['id']} y {vistas[p['_figura']]} son la misma figura ({p['_figura']})")
            vistas[p.get("_figura")] = p["id"]
        for raza, veces in collections.Counter(p["raza"] for p in suyas).items():
            if veces > 3:
                mal(f"día {d}: {veces} de la raza {raza} (máximo 3)")
            if raza == "fantasma" and veces > 1:
                mal(f"día {d}: {veces} fantasmas (máximo 1)")
        for a, b in zip(suyas, suyas[1:]):
            if a["mecanismo"] == b["mecanismo"]:
                mal(f"día {d}: {a['id']} y {b['id']} van seguidas con el mismo mecanismo ({a['mecanismo']})")
        cuenta = {"cadena": sum("cadena" in p for p in suyas), **{t: sum(p.get("tanda") == t for p in suyas) for t in TANDAS}}
        if cuenta != REPARTO_DIA:
            mal(f"día {d}: reparto {cuenta} y debe ser {REPARTO_DIA}")
        if not any(p["mecanismo"] == "minima" for p in suyas):
            mal(f"día {d}: le falta una petición mínima")
    return dias


def lista(nombre, frases, minimo, maximo):
    if len(frases) < minimo:
        mal(f"{nombre}: {len(frases)} frases (mínimo {minimo})")
    if len(set(frases)) != len(frases):
        mal(f"{nombre}: frases repetidas {[f for f, n in collections.Counter(frases).items() if n > 1]}")
    for f in frases:
        if len(f) > maximo:
            mal(f"{nombre}: {len(f)} caracteres (máximo {maximo}): {f}")
        if f != f.upper():
            mal(f"{nombre}: no está en mayúsculas: {f}")
    return len(frases)


def comentarios(hojas):
    c = carga("comentarios.js", "{", "}")
    n = lista("cola.general", c["cola"]["general"], 40, MAX_BOCADILLO)
    for r in hojas:                                    # los bocadillos de la cola van por hoja de sprites (ver sala.html)
        if r not in c["cola"]["porRaza"]:              # las hojas nuevas de una sola figura usan las generales hasta tener las suyas
            continue
        n += lista(f"cola.porRaza.{r}", c["cola"]["porRaza"][r], 8, MAX_BOCADILLO)
    for d in DECISIONES:
        n += lista(f"cola.{d}", c["cola"][d], 15, MAX_BOCADILLO)
        n += lista(f"reina.{d}", c["reina"][d], 20, MAX_REINA)
        n += lista(f"escriba.{d}", c["escriba"][d], 10, MAX_BOCADILLO)
    n += lista("reina.reposo", c["reina"]["reposo"], 10, MAX_REINA)
    n += lista("escriba.reposo", c["escriba"]["reposo"], 10, MAX_BOCADILLO)
    for clave, minimo in (("reposo", 10), ("matar", 10), ("mazmorraDerecho", 10), ("mazmorraIzquierdo", 3), ("conceder", 5), ("denegar", 5)):
        n += lista(f"guardias.{clave}", c["guardias"][clave], minimo, MAX_BOCADILLO)
    for quien in CORTESANOS:
        if quien not in c["corte"]:
            mal(f"corte: falta {quien}")
            continue
        n += lista(f"corte.{quien}.reposo", c["corte"][quien]["reposo"], 5, MAX_BOCADILLO)
        for d in DECISIONES:
            n += lista(f"corte.{quien}.{d}", c["corte"][quien][d], 3, MAX_BOCADILLO)
    print(f"comentarios: {n} frases")


def objetos():
    """El catálogo de contenido/objetos.js: tipos, manos, por_clase de todas las clases y los «lleva» de las peticiones."""
    o = carga("objetos.js", "{", "}")
    n = carga("npcs.js", "{", "}")
    ps = carga("peticiones.js", "[", "]") + extras()
    cat = o.get("objetos", {})
    if not OBJETOS_MIN <= len(cat) <= OBJETOS_MAX:
        mal(f"objetos: hay {len(cat)} y deben ser de {OBJETOS_MIN} a {OBJETOS_MAX}")
    for i, x in cat.items():
        if not re.fullmatch(r"[a-z0-9_]+", i):
            mal(f"objeto {i}: id en minúscula, sin tildes ni espacios")
        falta = [k for k in ("nombre", "tipo", "manos", "gemini") if not x.get(k)]
        if falta:
            mal(f"objeto {i}: faltan campos {falta}")
        if x.get("tipo") not in TIPOS_OBJETO:
            mal(f"objeto {i}: tipo desconocido {x.get('tipo')}")
        if x.get("manos") not in (1, 2):
            mal(f"objeto {i}: manos {x.get('manos')} (1 o 2)")
    for c in n["clases"]:
        if c not in o.get("por_clase", {}):
            mal(f"objetos.por_clase: falta la clase {c}")
    for c, lista_c in o.get("por_clase", {}).items():
        if c not in n["clases"]:
            mal(f"objetos.por_clase: clase desconocida {c}")
        if len(lista_c) > 4:
            mal(f"objetos.por_clase.{c}: {len(lista_c)} objetos (máximo 4)")
        for i in lista_c:
            if i not in cat:
                mal(f"objetos.por_clase.{c}: objeto desconocido {i}")
    absurdos = o.get("absurdos", [])
    if not 12 <= len(absurdos) <= 20:
        mal(f"objetos.absurdos: {len(absurdos)} (deben ser de 12 a 20)")
    for i in absurdos:
        if i not in cat:
            mal(f"objetos.absurdos: objeto desconocido {i}")
    prob = o.get("prob", {})
    if set(prob) != {"clase", "absurdo"} or not all(isinstance(v, (int, float)) and 0 <= v <= 1 for v in prob.values()):
        mal(f"objetos.prob: lleva clase y absurdo, entre 0 y 1: {prob}")
    llevan = [p for p in ps if "lleva" in p]
    for p in llevan:
        if p["lleva"] not in cat:
            mal(f"{p.get('id')}: lleva un objeto que no está en objetos.js: {p['lleva']}")
    por_tipo = collections.Counter(x.get("tipo") for x in cat.values())
    print(f"objetos: {len(cat)} (" + ", ".join(f"{t} {por_tipo[t]}" for t in TIPOS_OBJETO) + ")"
          f" · absurdos: {len(absurdos)} · peticiones que llevan algo: {len(llevan)}")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    comentarios(peticiones())
    objetos()
    if errores:
        print(f"\n{len(errores)} ERRORES")
        for e in errores:
            print(" -", e)
        sys.exit(1)
    print("\nTODO CORRECTO")


if __name__ == "__main__":
    main()
