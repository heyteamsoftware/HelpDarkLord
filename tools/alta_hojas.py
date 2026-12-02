"""Da de alta en contenido/npcs.js («hojas») las figuras que ya tienen su hoja hecha con tools/npc.py.

Uso:  python -P tools/alta_hojas.py
Mira  las figuras de npcs.js sin hoja cuya assets/iso/<raza>_<clase>_<sexo>.png exista y esté en enteros.js, y las
      añade al final de «hojas». Lo demás del archivo no se toca.
"""
import json
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent.parent


def main():
    p = RAIZ / "contenido" / "npcs.js"
    b = p.read_bytes()
    crlf = b"\r\n" in b
    t = b.decode("utf-8").replace("\r\n", "\n")
    n = json.loads(t[t.index("{", t.index("const NPCS")):t.rindex("}") + 1])
    s = (RAIZ / "assets" / "iso" / "enteros.js").read_text(encoding="utf-8")
    ent = json.loads(s[s.index("{"):s.rindex("}") + 1])
    nuevas = []
    for raza, lista in n["figuras"].items():
        for f in lista:
            clase, sexos = f.split(":")[:2]
            for x in sexos:
                hoja = f"{raza}_{clase}_{x}"
                if f"{raza}/{clase}/{x}" not in n["hojas"] and hoja in ent and (RAIZ / "assets" / "iso" / f"{hoja}.png").exists():
                    nuevas.append((f"{raza}/{clase}/{x}", hoja))
    if not nuevas:
        print("nada que dar de alta")
        return
    m = re.search(r'"hojas":\s*\{', t)
    fin = t.index("}", m.end())                       # el cierre de «hojas» (sus valores no llevan llaves)
    antes = t[:fin].rstrip()
    coma = "" if antes.endswith(",") or antes.endswith("{") else ","
    t = antes + coma + "".join(f' "{k}": "{v}",' for k, v in nuevas).rstrip(",") + " " + t[fin:]
    json.loads(t[t.index("{", t.index("const NPCS")):t.rindex("}") + 1])      # que siga siendo JSON
    p.write_bytes((t.replace("\n", "\r\n") if crlf else t).encode("utf-8"))
    print(f"{len(nuevas)} hojas nuevas:", ", ".join(v for _, v in nuevas))


if __name__ == "__main__":
    main()
