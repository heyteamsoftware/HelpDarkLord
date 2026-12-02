"""El encargo a Gemini de la hoja de un súbdito (una figura de contenido/npcs.js), con el estilo de los cuatro viejos.

Uso:  python -P tools/gemini_npc.py                 lista las figuras que aún no tienen hoja, con su nombre de hoja
      python -P tools/gemini_npc.py humano/pastor/f el encargo para esa figura (se pega en Gemini con la referencia
                                                    de estilo: el montaje de campesino, bruja, orco y esqueleto)
      python -P tools/gemini_npc.py --json           todas las pendientes con su encargo, en JSON
      python -P tools/gemini_npc.py --corto [desde] [cuántas]   solo lo que cambia de cada encargo

Nombre de hoja: raza_clase_sexo (humano_pastor_f). La plantilla de 12 fotogramas es la de tools/npc.py.
"""
import json
import pathlib
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent

# Cómo es cada raza (lo que Gemini tiene que dibujar siempre, sea cual sea el oficio)
RAZA = {
    "humano": "humano, de proporciones normales",
    "orco": "orco: piel verde oliva, colmillos inferiores, mandíbula ancha, hombros anchos y orejas puntiagudas pequeñas",
    "goblin": "goblin: MUY bajito y flaco, piel verde amarillenta, orejas enormes y puntiagudas, nariz larga y ojos amarillos",
    "enano": "enano: bajo, ancho y robusto, con barba larga y espesa (las enanas también llevan barba, trenzada), nariz grande",
    "elfo": "elfo: alto y esbelto, orejas largas y puntiagudas, rasgos finos y pelo largo y liso",
    "mediano": "mediano: muy bajito y regordete, cara redonda y sonrosada, pelo rizado y pies grandes, descalzos y peludos",
    "troll": "troll: enorme y encorvado, piel gris azulada con manchas, nariz grande y caída, brazos largos hasta las rodillas y manos grandes",
    "esqueleto": "esqueleto: todo huesos blanquecinos, cuencas de los ojos oscuras con un brillo, sin piel ni carne, con los restos de la ropa de su oficio",
    "zombi": "zombi: piel verde grisácea, ojos en blanco, un poco desmadejado, con remiendos y la ropa de su oficio rota",
}

# Qué lleva puesto cada oficio (sin nada en las manos: las manos van vacías para los objetos del juego)
ROPA = {
    "campesino": "ropa de labranza: camisa basta, chaleco, pantalón o falda de tela marrón y botas gastadas",
    "pastor": "capa corta con capucha, zurrón cruzado y ropa de lana",
    "lenador": "camisa de cuadros rojos, tirantes, gorro de lana y botas de trabajo",
    "molinero": "ropa blanca empolvada de harina, gorro de tela y delantal",
    "pescador": "chubasquero amarillento, sombrero de ala ancha impermeable y botas altas",
    "cazador": "jubón verde, capucha de piel, cinturón con bolsas y botas de caña alta",
    "herrero": "delantal de cuero grueso, brazos desnudos, guantes de cuero y cara tiznada",
    "panadero": "gorro de panadero, ropa blanca con harina y delantal",
    "tabernero": "delantal manchado, camisa remangada y un trapo al hombro",
    "mercader": "ropa de buen paño con colores vivos, sombrero de ala, bolsa de monedas al cinto",
    "buhonero": "mochila enorme cargada de cachivaches colgando, sombrero raído y ropa de viaje",
    "sastre": "chaleco elegante, cinta métrica al cuello y alfileres en la manga",
    "cocinero": "gorro de cocinero alto, chaquetilla blanca manchada y delantal",
    "barbero": "chaleco a rayas, bata corta y una toalla al hombro",
    "boticario": "túnica verde oscura, gafas redondas y frascos colgando del cinturón",
    "enterrador": "levita negra raída, sombrero de copa abollado y aire fúnebre",
    "minero": "casco con vela, ropa sucia de tierra, tirantes y botas",
    "cantero": "ropa de trabajo polvorienta, mandil de cuero y pañuelo en la cabeza",
    "cervecero": "delantal de cuero con manchas de cerveza, camisa remangada y gorro",
    "inventor": "gafas de aviador en la frente, bata con quemaduras y herramientas en el cinturón",
    "maestro": "túnica sobria, gafitas en la punta de la nariz y aire severo",
    "escribano": "túnica larga de oficina, manguitos, pluma en la oreja y tintero al cinto",
    "recaudador": "levita oscura con botones dorados, sombrero de funcionario y libro de cuentas al cinto",
    "inspector": "gabardina, gorra de inspector con placa y lupa al cinto",
    "abogado": "toga negra, peluca blanca rizada y cuello blanco",
    "gestor": "traje gris arrugado, maletín de cuero colgado al hombro y aire de prisa",
    "pregonero": "casaca de colores llamativos, sombrero con pluma y campana colgada al cinto",
    "mensajero": "gorra de cartero, chaqueta de mensajero y una cartera de cartas cruzada al pecho",
    "carcelero": "jubón de cuero, gran aro de llaves al cinto y capucha",
    "censista": "chaleco de funcionario, gorro con escarapela y un rollo de censo al cinto",
    "peajero": "chaleco de cobrador con insignia, gorra con visera y bolsa de peajes",
    "soldado": "armadura negra del ejército del Señor Oscuro con pinchos pequeños y casco",
    "veterano": "uniforme viejo y descolorido con medallas, parche en un ojo",
    "mercenario": "armadura desparejada de piezas sueltas, capa raída y cicatrices",
    "caballero": "armadura completa abollada con un penacho en el yelmo",
    "arquero": "jubón verde ajustado, carcaj a la espalda y brazal",
    "guardia": "casco con cresta, cota de malla y túnica con el escudo del Señor Oscuro",
    "heroe": "capa corta que cuelga recta a la espalda (no ondea ni sobresale por delante), armadura ligera reluciente y pose heroica",
    "escudero": "ropa sencilla con la librea de su señor, mochila enorme y un casco que le queda grande",
    "mago": "túnica larga con estrellas y sombrero puntiagudo",
    "bruja": "vestido oscuro, sombrero puntiagudo torcido y chal",
    "nigromante": "túnica negra con calaveras bordadas y capucha",
    "alquimista": "bata con manchas de colores, gafas protectoras y frascos al cinto",
    "vidente": "pañuelo en la cabeza, pendientes grandes, chal con flecos y collares",
    "druida": "túnica verde con hojas, corona de ramas y pies descalzos",
    "clerigo": "hábito blanco con capucha y un símbolo de luz escondido",
    "sacerdote": "túnica ceremonial roja y negra con huesos colgando",
    "aprendiz": "túnica de aprendiz demasiado grande, chamuscada, y sombrero pequeño",
    "noble": "ropa rica de terciopelo, gorguera, joyas y aire altivo",
    "principe": "capa corta de armiño, corona pequeña y ropa de seda",
    "mayordomo": "frac negro impecable, guantes blancos y postura muy recta",
    "embajador": "ropa de gala extranjera, banda cruzada al pecho y sombrero exótico",
    "bardo": "jubón de colores, sombrero con pluma y un laúd a la espalda",
    "ladron": "capucha oscura, antifaz, ropa ceñida y bolsas sospechosas",
    "contrabandista": "abrigo largo con muchos bolsillos abultados y sombrero calado",
    "estafador": "traje llamativo de cuadros, sombrero de copa baja y sonrisa falsa",
    "pirata": "tricornio, pañuelo, chaleco y una pata de palo",
    "mendigo": "harapos remendados, sin zapatos y una manta raída",
    "espia": "capa oscura con capucha, bigote falso y mirada desconfiada",
    "nino": "ropa sencilla de crío, remendada, y cara de curiosidad; es una criatura pequeña, mucho más baja que un adulto",
    "anciano": "ropa vieja de abrigo y zapatillas; es muy mayor, va encorvado y tiene el pelo blanco",
    "viudo": "ropa de luto negra, velo o sombrero negro y cara triste",
    "artista": "boina, blusón manchado de pintura y pañuelo al cuello",
    "feriante": "ropa de feria a rayas de colores, chaleco con lentejuelas y sombrero",
}
# Apodos de npcs.js que cambian el traje
APODO = {
    "repostero": "gorro de repostero alto, delantal rosa con manchas de nata",
    "tamborilero": "jubón de colores y un tambor colgado a la cadera",
    "la abuela": "chal de punto, moño blanco y gafas; es muy mayor y va encorvada",
    "chamán": "pieles, plumas, collar de huesos y pintura en la cara",
    "forzudo": "malla de forzudo a rayas, bigote enroscado y brazos enormes",
    "orco letrado": "túnica de oficina, gafitas redondas, pluma en la oreja",
    "sacamuelas": "bata corta, tenazas colgadas al cinto y collar de muelas",
    "condenado a talar": "camisa de leñador con aire triste y una venda en la frente",
    "hipotecado": "ropa elegante pero raída y remendada, con aire digno",
    "herbolario": "túnica verde, sombrero de ala con hierbas y bolsitas de hierbas al cinto",
    "de cabras": "pellizas de lana, cayado a la espalda y un cencerro al cinto",
}
SEXO = {"f": "mujer", "m": "hombre"}
GENTILICIO = {"humano": ("humano", "humana"), "orco": ("orco", "orca"), "goblin": ("goblin", "goblin"),
              "enano": ("enano", "enana"), "elfo": ("elfo", "elfa"), "mediano": ("mediano", "mediana"),
              "troll": ("troll", "troll"), "esqueleto": ("esqueleto", "esqueleto"), "zombi": ("zombi", "zombi")}


def reparto():
    s = (RAIZ / "contenido" / "npcs.js").read_text(encoding="utf-8")
    return json.loads(s[s.index("{", s.index("const NPCS")):s.rindex("}") + 1])


def pendientes(n):
    out = []
    for raza, lista in n["figuras"].items():
        if raza not in RAZA:
            continue
        for f in lista:
            trozos = f.split(":")
            clase, sexos, apodo = trozos[0], trozos[1], (trozos[2] if len(trozos) > 2 else "")
            for x in sexos:
                if f"{raza}/{clase}/{x}" not in n["hojas"]:
                    out.append((raza, clase, x, apodo))
    return out


def encargo(n, raza, clase, sexo, apodo=""):
    nombre = n["clases"][clase]["nombre"][0 if sexo == "m" else 1].upper()
    quien = f"{nombre} {GENTILICIO[raza][sexo == 'f'].upper()}" + (f" ({apodo})" if apodo else "")
    ropa = APODO.get(apodo) or ROPA[clase]
    genero = "o" if sexo == "m" else "a"
    return (
        "Genera una imagen NUEVA con el MISMO estilo que la imagen adjunta: pixel art de baja resolución, píxeles muy "
        "gruesos y visibles como bloques, cabeza grande, contorno negro, sombreado con pocos colores, paleta apagada y "
        "algo oscura, vista de tres cuartos girada a la derecha, mismo tamaño de píxel. NO realista, NO detallado. "
        f"UN SOLO personaje: un{'a' if sexo == 'f' else ''} {quien}, {SEXO[sexo] if clase != 'nino' else nombre.lower()}. Es {RAZA[raza]}. Lleva {ropa}. "
        "Las manos vacías, sin nada en ellas, y bien visibles. Fondo magenta liso #FF00FF, sin suelo, sin sombras, "
        f"sin texto, sin líneas. Rejilla de EXACTAMENTE 4 columnas y 3 filas: 12 fotogramas, ni uno más, del MISMO personaje en TODOS ellos "
        "(ningún otro personaje), bien separados y TODOS A LA MISMA ESCALA: el personaje mide lo mismo y tiene la "
        "misma cabeza en las tres filas (andando no es más grande que quieto). "
        f"Fila 1: quiet{genero}; respirando; con los ojos cerrados; mirando de reojo. "
        "Fila 2: cuatro fotogramas de andar hacia la derecha, alternando las piernas en cada uno. "
        f"Fila 3: a medio arrodillarse con una rodilla doblada; con una rodilla en el suelo mirando al frente; "
        f"con una rodilla en el suelo y la cabeza baja; levantándose."
    )


def main():
    n = reparto()
    p = pendientes(n)
    if len(sys.argv) > 1 and sys.argv[1] == "--json":
        print(json.dumps([{"figura": f"{r}/{c}/{x}", "hoja": f"{r}_{c}_{x}", "raza": r, "encargo": encargo(n, r, c, x, a)}
                          for r, c, x, a in p], ensure_ascii=False, indent=1))
    elif len(sys.argv) > 1 and sys.argv[1] == "--corto":
        # lo que cambia de un encargo a otro, para el navegador (la plantilla, con {P} y {Q}, se guarda en él una vez)
        desde, cuantos = (int(x) for x in (sys.argv[2:4] + ["0", "999"][len(sys.argv[2:4]):]))
        for r, c, x, a in p[desde:desde + cuantos]:
            e = encargo(n, r, c, x, a)
            i, j = e.index("UN SOLO personaje: ") + 19, e.index(" Las manos vacías")
            print(json.dumps([f"{r}_{c}_{x}", e[i:j], "quieto" if x == "m" else "quieta"], ensure_ascii=False) + ",")
    elif len(sys.argv) > 1:
        r, c, x = sys.argv[1].split("/")
        a = next((a for rr, cc, xx, a in p if (rr, cc, xx) == (r, c, x)), "")
        print(encargo(n, r, c, x, a))
    else:
        for r, c, x, a in p:
            print(f"{r}/{c}/{x}\t{r}_{c}_{x}" + (f"\t({a})" if a else ""))
        print(len(p), "pendientes")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
