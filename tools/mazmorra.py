# La mazmorra dibujada (usuario, 08-12-2026): el muro con cuatro celdas y la reja, de Gemini; la reja se recorta del verde.
from PIL import Image
Image.open("assets/raw/_mazmorra_gemini.webp").convert("RGB").resize((640, 1138), Image.LANCZOS).save("assets/iso/mazmorra.webp", quality=88, method=6)
reja = Image.open("assets/raw/_reja_gemini.webp").convert("RGBA")
def sin_verde(c):
    r, g, b, a = c
    sobra = g - max(r, b)
    if sobra > 90: return (0, 0, 0, 0)
    return (r, min(g, max(r, b) + 8), b, a if sobra < 30 else int(a * (90 - sobra) / 60))
reja.putdata([sin_verde(c) for c in reja.getdata()])
reja = reja.crop(reja.getbbox())
reja.resize((260, round(260 * reja.height / reja.width)), Image.LANCZOS).save("assets/iso/reja.webp", quality=90, method=6)
print(reja.size)
