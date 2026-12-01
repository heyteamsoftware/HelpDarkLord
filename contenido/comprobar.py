"""Valida el contenido escrito de Hey King.

Uso:  python -P contenido/comprobar.py
Mira  contenido/peticiones.js (const PETICIONES_BETA) y contenido/comentarios.js (const COMENTARIOS)
Sale con código 1 si algo no cumple.
"""
import collections
import json
import pathlib
import re
import sys
import unicodedata

AQUI = pathlib.Path(__file__).resolve().parent
TOTAL = 300
MAX_TEXTO = 140           # límite duro del pergamino
MAX_SALUDO = 60           # el saludo va aparte, en su renglón
# toda petición tiene que pedir algo que el Señor Oscuro pueda conceder o denegar
PIDE = re.compile(r"solicit|\bpid[oe]|\bpedimos|exij|exig|reclam|¿|permiso|\brecurre", re.I)
MAX_BOCADILLO = 22
MAX_REINA = 40
DISPONIBLES = ("campesino", "orco", "esqueleto", "bruja")      # razas con sprite ya hecho
RAZAS = DISPONIBLES + ("goblin", "enano", "mago", "vampiro", "troll", "fantasma", "elfo", "demonio", "humano")
DECISIONES = ("conceder", "denegar", "matar", "mazmorra")
CORTESANOS = ("bufon", "visir", "verdugo", "mago", "noble", "bardo")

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


def peticiones():
    ps = carga("peticiones.js", "[", "]")
    if len(ps) != TOTAL:
        mal(f"hay {len(ps)} peticiones y deben ser {TOTAL}")
    ids = collections.Counter(p["id"] for p in ps)
    for i, n in ids.items():
        if n > 1:
            mal(f"id repetido: {i}")
    vistos, saludos = {}, {}
    for p in ps:
        falta = [k for k in ("id", "raza", "quien", "saludo", "texto", "temas") if k not in p]
        if falta:
            mal(f"{p.get('id')}: faltan campos {falta}")
            continue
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
        if p["raza"] not in RAZAS:
            mal(f"{p['id']}: raza desconocida {p['raza']}")
        if not p["temas"] or not all(isinstance(x, str) and x for x in p["temas"]):
            mal(f"{p['id']}: temas vacíos")
        clave = " ".join(llano(t))
        if clave in vistos:
            mal(f"{p['id']}: mismo texto que {vistos[clave]}")
        vistos[clave] = p["id"]

    por_raza = collections.Counter(p["raza"] for p in ps)
    ya = sum(por_raza[r] for r in DISPONIBLES)
    if ya < 150:
        mal(f"solo {ya} peticiones con razas disponibles ya (mínimo 150)")
    for r in DISPONIBLES:
        if por_raza[r] < 30:
            mal(f"raza {r} mal repartida: {por_raza[r]}")

    cadenas = collections.defaultdict(list)
    for p in ps:
        if "cadena" in p:
            cadenas[p["cadena"]["nombre"]].append(p["cadena"]["orden"])
    for nombre, ordenes in cadenas.items():
        if sorted(ordenes) != list(range(1, len(ordenes) + 1)):
            mal(f"cadena {nombre}: órdenes {sorted(ordenes)}")
        if not 3 <= len(ordenes) <= 5:
            mal(f"cadena {nombre}: tiene {len(ordenes)} peticiones (deben ser de 3 a 5)")
    if len(cadenas) < 8:
        mal(f"solo hay {len(cadenas)} cadenas (mínimo 8)")

    largos = [len(p["texto"]) for p in ps]
    print(f"peticiones: {len(ps)} · letras: mín {min(largos)}, media {sum(largos) // len(largos)}, máx {max(largos)}"
          f" · cortas (<60): {sum(n < 60 for n in largos)} · al límite (>125): {sum(n > 125 for n in largos)}")
    print("por raza:", ", ".join(f"{r} {por_raza[r]}" for r in RAZAS), f"· disponibles ya: {ya}")
    print(f"cadenas ({len(cadenas)}):", ", ".join(f"{n} ×{len(o)}" for n, o in cadenas.items()))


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


def comentarios():
    c = carga("comentarios.js", "{", "}")
    n = lista("cola.general", c["cola"]["general"], 40, MAX_BOCADILLO)
    for r in RAZAS:
        if r not in c["cola"]["porRaza"]:
            mal(f"cola.porRaza: falta {r}")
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


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    peticiones()
    comentarios()
    if errores:
        print(f"\n{len(errores)} ERRORES")
        for e in errores:
            print(" -", e)
        sys.exit(1)
    print("\nTODO CORRECTO")


if __name__ == "__main__":
    main()
