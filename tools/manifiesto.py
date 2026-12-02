"""La lista de archivos del juego con su huella, para que la app de Android se actualice sola (ver tools/paquete.sh).

Uso:  python -P tools/manifiesto.py <carpeta del juego> <versión>
Escribe <carpeta>/manifiesto.json:  {"version": "20261202213000", "archivos": {"index.html": "<sha1>", …}}
La app compara esta lista con la de la copia que tiene y baja del servidor solo los archivos cuya huella ha cambiado
(ver app/android/.../Actualizador.java). La versión es la hora de la subida: la más alta es la más nueva.
"""
import hashlib
import json
import pathlib
import sys

FUERA = {"manifiesto.json", "actualiza.json"}      # la lista misma y la dirección del servidor (solo va en el APK)


def main():
    carpeta, version = pathlib.Path(sys.argv[1]), sys.argv[2]
    archivos = {}
    for f in sorted(carpeta.rglob("*")):
        ruta = f.relative_to(carpeta).as_posix()
        if f.is_file() and ruta not in FUERA:
            archivos[ruta] = hashlib.sha1(f.read_bytes()).hexdigest()
    (carpeta / "manifiesto.json").write_text(json.dumps({"version": version, "archivos": archivos}, ensure_ascii=False, separators=(",", ":")),
                                             encoding="utf-8")
    print(f"manifiesto: {len(archivos)} archivos, versión {version}")


if __name__ == "__main__":
    main()
