"""El reparto de súbditos: comprueba contenido/npcs.js, lo cuenta y lo pinta en tablas.

Comprueba que cada figura usa una clase que existe, que no hay figuras repetidas y que toda raza con sexos tiene
al menos una figura de cada uno. Las razas con «version» (los fantasmas) no tienen figuras propias: son la versión
fantasma de las figuras de los pueblos, sacada por código de la misma hoja. Escribe las tablas (razas, clases y figuras) en contenido/planificacion.md, entre
las marcas  <!-- reparto:inicio -->  y  <!-- reparto:fin -->, y saca las cuentas por pantalla.

Uso:  python -P tools/reparto.py
"""
import json
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
DATOS, PLAN = RAIZ / "contenido" / "npcs.js", RAIZ / "contenido" / "planificacion.md"
POR_IMAGEN = 4                     # personajes por imagen de Gemini (reposo + andar)
PETICIONES = 365 * 20
SIGNO = {"f": "♀", "m": "♂", "x": ""}
GRUPOS = {"pueblos": "Pueblos del reino", "no-muertos": "No-muertos"}


def lee():
    texto = DATOS.read_text(encoding="utf-8")
    return json.loads(texto[texto.index("{", texto.index("const NPCS")):texto.rindex("}") + 1])


def figuras(n):
    """Lista de (raza, clase, sexo, apodo), una por figura."""
    out, fallos = [], []
    for raza, lista in n["figuras"].items():
        if raza not in n["razas"]:
            fallos.append(f"raza sin ficha: {raza}")
        for f in lista:
            clase, sexos, *apodo = f.split(":")
            if clase not in n["clases"]:
                fallos.append(f"{raza}: clase desconocida «{clase}»")
            for s in sexos:
                if s not in SIGNO:
                    fallos.append(f"{raza}: sexo raro en «{f}»")
                out.append((raza, clase, s, apodo[0] if apodo else ""))
    vistas = set()
    for f in out:
        if f[:3] in vistas:
            fallos.append(f"figura repetida: {f[:3]}")
        vistas.add(f[:3])
    for raza in n["razas"]:
        sexos = {f[2] for f in out if f[0] == raza}
        if n["razas"][raza].get("version"):
            if sexos:
                fallos.append(f"{raza} es una versión: no lleva figuras propias")
        elif not sexos:
            fallos.append(f"raza sin figuras: {raza}")
        elif "x" not in sexos and sexos != {"f", "m"}:
            fallos.append(f"{raza}: le falta un sexo")
    usadas = {f[1] for f in out}
    fallos += [f"clase sin ninguna figura: {c}" for c in n["clases"] if c not in usadas]
    return out, fallos


def nombre(n, clase, sexo, apodo):
    c = n["clases"][clase]["nombre"]
    base = c[1] if sexo == "f" else c[0]
    if sexo == "x":                                  # sin sexo: el apodo es lo que es (espantapájaros), o la clase a secas
        return apodo or base
    return f"{base} {SIGNO[sexo]}" + (f" ({apodo})" if apodo else "")


def tablas(n, figs):
    L = []
    total = len(figs)
    miles = f"{PETICIONES:,}".replace(",", ".")
    vivas = sum(n["razas"][f[0]]["grupo"] == "pueblos" for f in figs)
    L.append(f"**{len(n['razas'])} razas · {len(n['clases'])} clases · {total} figuras** ({sum(f[2] == 'f' for f in figs)} ♀, {sum(f[2] == 'm' for f in figs)} ♂) "
             f"→ {-(-total // POR_IMAGEN)} imágenes de Gemini a {POR_IMAGEN} figuras por imagen, más {vivas} versiones fantasma que no necesitan imagen. "
             f"Con {miles} peticiones, cada figura viene unas {round(PETICIONES / total)} veces al año: una vez cada {round(total / 20)} días.")
    L.append("")
    L.append("### Razas y sus figuras")
    for g, titulo in GRUPOS.items():
        L += ["", f"**{titulo}**", "", "| Raza | Problema de fondo | Figuras | nº |", "|---|---|---|---|"]
        for raza, r in n["razas"].items():
            if r["grupo"] != g:
                continue
            if r.get("version"):
                L.append(f"| **{r['nombre']}** | {r['fondo']} | La versión fantasma de cualquier figura de los pueblos: la misma hoja, tratada por código | ({vivas}) |")
                continue
            suyas = [f for f in figs if f[0] == raza]
            L.append(f"| **{r['nombre']}** | {r['fondo']} | {' · '.join(nombre(n, *f[1:]) for f in suyas)} | {len(suyas)} |")
    L += ["", "### Clases", "", "| Estamento | Clase | De qué se queja en ventanilla | Razas que la tienen |", "|---|---|---|---|"]
    antes = None
    for clave, c in n["clases"].items():
        razas = list(dict.fromkeys(n["razas"][f[0]]["nombre"].lower() for f in figs if f[1] == clave))
        ella = "" if c["nombre"][0] == c["nombre"][1] else f" / {c['nombre'][1]}"
        L.append(f"| {c['estamento'] if c['estamento'] != antes else ''} | {c['nombre'][0]}{ella} | {c['angulo']} | {', '.join(razas)} |")
        antes = c["estamento"]
    return "\n".join(L)


def main():
    n = lee()
    figs, fallos = figuras(n)
    for f in fallos:
        print("  OJO:", f)
    print(f"{len(n['razas'])} razas, {len(n['clases'])} clases, {len(figs)} figuras, {-(-len(figs) // POR_IMAGEN)} imágenes")
    for g in GRUPOS:
        print(f"  {g}: " + ", ".join(f"{r} {sum(f[0] == r for f in figs)}" for r in n["razas"] if n["razas"][r]["grupo"] == g))
    if PLAN.exists():
        plan = PLAN.read_text(encoding="utf-8")
        marca = re.compile(r"(<!-- reparto:inicio -->)\r?\n.*?(<!-- reparto:fin -->)", re.S)
        if marca.search(plan):
            PLAN.write_text(marca.sub(lambda m: m.group(1) + "\n" + tablas(n, figs) + "\n" + m.group(2), plan), encoding="utf-8", newline="\n")
            print("tablas escritas en", PLAN.name)
    print("SIN FALLOS" if not fallos else f"{len(fallos)} FALLOS")


if __name__ == "__main__":
    main()
