# El pergamino de otro color según quién habla (usuario, 08-12-2026): se tiñe solo el papel; el marco de piedra, igual.
from PIL import Image
PAPEL = (251, 217, 152)
TINTAS = {"reina": (253, 196, 214), "vecino": (240, 152, 132), "huelga": (170, 204, 246), "corte": (198, 228, 166)}
base = Image.open("assets/iso/pergamino.png").convert("RGB")
for nombre, tinta in TINTAS.items():
    im = base.copy()
    im.putdata([tuple(min(255, round(v * t / p)) for v, t, p in zip(c, tinta, PAPEL)) if c[0] > 150 and c[0] > c[2] + 20 else c
                for c in base.getdata()])
    im.save(f"assets/iso/pergamino_{nombre}.png")
    print(nombre, "#%02x%02x%02x" % tinta)
