// Hey King · reparto de súbditos: quién puede venir a la cola (ver contenido/planificacion.md).
// Razas, clases y figuras de cada raza: validadas por el usuario (01-12-2026).
// Lo de dentro de las llaves es JSON estricto (lo lee tools/reparto.py).
// Un súbdito es una FIGURA = raza + clase + sexo, y cada figura es un personaje entero con su hoja de sprites.
//   razas:   grupo (pueblos · no-muertos), nombre y el problema de fondo del que salen sus peticiones. DEFINITIVAS (usuario, 01-12-2026).
//            version: true = no tiene figuras propias: es la versión fantasma de las figuras de los pueblos (misma hoja, tratada por código).
//   clases:  estamento, nombre en masculino y femenino, y el ángulo: de qué se queja esa clase en ventanilla.
//   figuras: por raza, "clase:sexos" o "clase:sexos:apodo". Sexos: f (ella), m (él), fm (las dos figuras), x (sin sexo).
//   hojas:   las figuras que ya tienen hoja de sprites: "raza/clase/sexo" → nombre de la hoja (assets/iso).
//   dobles:  PROVISIONAL, mientras se dibujan las demás: qué hoja hace de doble de quién ("raza", "raza/clase" o
//            "raza/clase/sexo", gana lo más concreto). Quien no tiene hoja ni doble no viene a la cola todavía.
const NPCS = {
"razas": {
  "humano":    {"grupo": "pueblos", "nombre": "Humanos", "fondo": "Estaban en el bando que perdió, o les da igual quién mande: lo sobrenatural les estropea la vida."},
  "orco":      {"grupo": "pueblos", "nombre": "Orcos", "fondo": "La paz. Ganaron la guerra y se quedaron sin trabajo."},
  "goblin":    {"grupo": "pueblos", "nombre": "Goblins", "fondo": "Son pequeños y son muchos; todo está hecho a otra altura."},
  "enano":     {"grupo": "pueblos", "nombre": "Enanos", "fondo": "Viven debajo de todo y cada vez que cavan aparece algo."},
  "elfo":      {"grupo": "pueblos", "nombre": "Elfos", "fondo": "Inmortales y vencidos: esto va para largo."},
  "mediano":   {"grupo": "pueblos", "nombre": "Medianos", "fondo": "Seis comidas al día en un reino que paga en vales de sopa."},
  "troll":     {"grupo": "pueblos", "nombre": "Trolls", "fondo": "De día son piedra y de noche tienen hambre."},
  "esqueleto": {"grupo": "no-muertos", "nombre": "Esqueletos", "fondo": "Están muertos y siguen teniendo obligaciones."},
  "zombi":     {"grupo": "no-muertos", "nombre": "Zombis", "fondo": "Van despacio y pierden partes en un reino lleno de plazos."},
  "fantasma":  {"grupo": "no-muertos", "nombre": "Fantasmas", "fondo": "Ya nadie se asusta.", "version": true}
},
"clases": {
  "campesino":      {"estamento": "campo", "nombre": ["campesino", "campesina"], "angulo": "La cosecha, los animales y lo sobrenatural contado como una avería."},
  "pastor":         {"estamento": "campo", "nombre": ["pastor", "pastora"], "angulo": "El rebaño: lo que se lo come, lo que se le escapa y lo que opina."},
  "lenador":        {"estamento": "campo", "nombre": ["leñador", "leñadora"], "angulo": "El aserradero estatal y los árboles que protestan."},
  "molinero":       {"estamento": "campo", "nombre": ["molinero", "molinera"], "angulo": "La harina, el viento y sus tasas."},
  "pescador":       {"estamento": "campo", "nombre": ["pescador", "pescadora"], "angulo": "El río y el pantano: lo que pica y lo que reclama."},
  "cazador":        {"estamento": "campo", "nombre": ["cazador", "cazadora"], "angulo": "Licencias, vedas y piezas con abogado."},
  "herrero":        {"estamento": "villa", "nombre": ["herrero", "herrera"], "angulo": "Sin guerra no se venden espadas."},
  "panadero":       {"estamento": "villa", "nombre": ["panadero", "panadera"], "angulo": "El pan, el horno y madrugar en un reino nocturno."},
  "tabernero":      {"estamento": "villa", "nombre": ["tabernero", "tabernera"], "angulo": "Clientela imposible, peleas con factura y licencias."},
  "mercader":       {"estamento": "villa", "nombre": ["mercader", "mercadera"], "angulo": "Aranceles, pesos y género de procedencia dudosa."},
  "buhonero":       {"estamento": "villa", "nombre": ["buhonero", "buhonera"], "angulo": "Vende de puerta en puerta lo que nadie ha pedido."},
  "sastre":         {"estamento": "villa", "nombre": ["sastre", "sastra"], "angulo": "La ley del negro, los uniformes y las tallas de cada raza."},
  "cocinero":       {"estamento": "villa", "nombre": ["cocinero", "cocinera"], "angulo": "La sopa oficial, los ingredientes y los comensales."},
  "barbero":        {"estamento": "villa", "nombre": ["barbero", "barbera"], "angulo": "Corta, afeita y cura: sangrías, muelas y barbas ajenas."},
  "boticario":      {"estamento": "villa", "nombre": ["boticario", "boticaria"], "angulo": "Remedios, venenos y la raya fina que los separa."},
  "enterrador":     {"estamento": "villa", "nombre": ["enterrador", "enterradora"], "angulo": "El cementerio está lleno y los clientes vuelven."},
  "minero":         {"estamento": "villa", "nombre": ["minero", "minera"], "angulo": "Túneles, vetas y de quién es lo que aparece."},
  "cantero":        {"estamento": "villa", "nombre": ["cantero", "cantera"], "angulo": "Las obras de la Torre, que nunca se acaban."},
  "cervecero":      {"estamento": "villa", "nombre": ["cervecero", "cervecera"], "angulo": "La cerveza como derecho laboral."},
  "inventor":       {"estamento": "villa", "nombre": ["inventor", "inventora"], "angulo": "Patentes de ideas pésimas con lógica impecable."},
  "maestro":        {"estamento": "villa", "nombre": ["maestro", "maestra"], "angulo": "La escuela: qué se enseña ahora que ganó el mal."},
  "escribano":      {"estamento": "papeleo", "nombre": ["escribano", "escribana"], "angulo": "Sellos, copias por triplicado y el formulario 27-B."},
  "recaudador":     {"estamento": "papeleo", "nombre": ["recaudador", "recaudadora"], "angulo": "Hacienda: siempre hay un motivo para cobrar."},
  "inspector":      {"estamento": "papeleo", "nombre": ["inspector", "inspectora"], "angulo": "Normas que solo conoce quien las inspecciona."},
  "abogado":        {"estamento": "papeleo", "nombre": ["abogado", "abogada"], "angulo": "Pleitos, cláusulas y clientes imposibles."},
  "gestor":         {"estamento": "papeleo", "nombre": ["gestor", "gestora"], "angulo": "Viene en nombre de otro que no ha podido venir."},
  "pregonero":      {"estamento": "papeleo", "nombre": ["pregonero", "pregonera"], "angulo": "Las noticias a gritos y las quejas por las noticias."},
  "mensajero":      {"estamento": "papeleo", "nombre": ["mensajero", "mensajera"], "angulo": "El correo: plazos, extravíos y cuervos afiliados."},
  "carcelero":      {"estamento": "papeleo", "nombre": ["carcelero", "carcelera"], "angulo": "La mazmorra llena, la sopa y la lista de espera."},
  "censista":       {"estamento": "papeleo", "nombre": ["censista", "censista"], "angulo": "Contar al reino: quién vive, quién respira y quién cuenta."},
  "peajero":        {"estamento": "papeleo", "nombre": ["peajero", "peajera"], "angulo": "Puentes, caminos y quién paga por pasar."},
  "soldado":        {"estamento": "armas", "nombre": ["soldado", "soldado"], "angulo": "El ejército en paz: uniforme, paga en vales y aburrimiento."},
  "veterano":       {"estamento": "armas", "nombre": ["veterano", "veterana"], "angulo": "La guerra de antes, la pensión y las batallitas."},
  "mercenario":     {"estamento": "armas", "nombre": ["mercenario", "mercenaria"], "angulo": "Cobra por pelear y no hay con quién."},
  "caballero":      {"estamento": "armas", "nombre": ["caballero", "dama de armas"], "angulo": "El honor, la gesta y el cauce reglamentario."},
  "arquero":        {"estamento": "armas", "nombre": ["arquero", "arquera"], "angulo": "La puntería y sus daños colaterales."},
  "guardia":        {"estamento": "armas", "nombre": ["guardia", "guardia"], "angulo": "Turnos, puertas y lo que se ve cuando no pasa nada."},
  "heroe":          {"estamento": "armas", "nombre": ["héroe", "heroína"], "angulo": "Viene a derrotar al mal y necesita un testigo que firme."},
  "escudero":       {"estamento": "armas", "nombre": ["escudero", "escudera"], "angulo": "Carga con las consecuencias de las gestas de otro."},
  "mago":           {"estamento": "magia", "nombre": ["mago", "maga"], "angulo": "La incompetencia solemne: «un pequeño efecto secundario»."},
  "bruja":          {"estamento": "magia", "nombre": ["brujo", "bruja"], "angulo": "La autónoma de lo oculto, harta de licencias."},
  "nigromante":     {"estamento": "magia", "nombre": ["nigromante", "nigromante"], "angulo": "Levanta muertos sin avisar y luego no los quiere mantener."},
  "alquimista":     {"estamento": "magia", "nombre": ["alquimista", "alquimista"], "angulo": "Convierte cosas en otras cosas, nunca en la que quería."},
  "vidente":        {"estamento": "magia", "nombre": ["vidente", "vidente"], "angulo": "Profecías con fecha de caducidad y reclamaciones."},
  "druida":         {"estamento": "magia", "nombre": ["druida", "druida"], "angulo": "Habla por el bosque, que tiene muchas quejas."},
  "clerigo":        {"estamento": "magia", "nombre": ["clérigo", "clériga"], "angulo": "La luz, clandestina: reza a escondidas pero brilla."},
  "sacerdote":      {"estamento": "magia", "nombre": ["sacerdote", "sacerdotisa"], "angulo": "El culto oficial: sacrificios con horario y presupuesto."},
  "aprendiz":       {"estamento": "magia", "nombre": ["aprendiz", "aprendiza"], "angulo": "Lo ha roto todo y viene antes de que se entere el maestro."},
  "noble":          {"estamento": "corte", "nombre": ["noble", "noble"], "angulo": "Castillo, apellido y deudas."},
  "principe":       {"estamento": "corte", "nombre": ["príncipe", "princesa"], "angulo": "Rescates no pedidos, bodas concertadas y herencias."},
  "mayordomo":      {"estamento": "corte", "nombre": ["mayordomo", "ama de llaves"], "angulo": "Lo que pasa en casa de los señores y quién lo limpia."},
  "embajador":      {"estamento": "corte", "nombre": ["embajador", "embajadora"], "angulo": "Habla por un lugar lejano con costumbres peores."},
  "bardo":          {"estamento": "corte", "nombre": ["bardo", "barda"], "angulo": "Canciones, rimas imposibles y derechos de autor."},
  "ladron":         {"estamento": "mala vida", "nombre": ["ladrón", "ladrona"], "angulo": "Se delata dentro de su propia petición."},
  "contrabandista": {"estamento": "mala vida", "nombre": ["contrabandista", "contrabandista"], "angulo": "Quiere legalizar un género que no puede nombrar."},
  "estafador":      {"estamento": "mala vida", "nombre": ["estafador", "estafadora"], "angulo": "La honradez del timador: lo confiesa con factura."},
  "pirata":         {"estamento": "mala vida", "nombre": ["pirata", "pirata"], "angulo": "Abordajes en un reino que casi no tiene mar."},
  "mendigo":        {"estamento": "mala vida", "nombre": ["mendigo", "mendiga"], "angulo": "No tiene nada y aun así le llega la tasa."},
  "espia":          {"estamento": "mala vida", "nombre": ["espía", "espía"], "angulo": "La Resistencia: pide permiso hasta para conspirar."},
  "nino":           {"estamento": "gente", "nombre": ["niño", "niña"], "angulo": "La pregunta directa que nadie se atreve a hacer."},
  "anciano":        {"estamento": "gente", "nombre": ["anciano", "anciana"], "angulo": "Recuerda cómo era todo antes y lo cuenta."},
  "viudo":          {"estamento": "gente", "nombre": ["viudo", "viuda"], "angulo": "Herencias, lutos y difuntos que no acaban de irse."},
  "artista":        {"estamento": "gente", "nombre": ["artista", "artista"], "angulo": "Retratos, estatuas y poemas que nadie encargó."},
  "feriante":       {"estamento": "gente", "nombre": ["feriante", "feriante"], "angulo": "La feria: titiriteros, domadores y fenómenos."}
},
"figuras": {
  "humano":    ["campesino:fm", "pastor:fm", "lenador:m", "molinero:f", "pescador:m", "cazador:f", "herrero:m", "panadero:m", "tabernero:f", "mercader:fm", "sastre:f", "cocinero:f", "barbero:m", "boticario:f", "enterrador:f", "maestro:f", "recaudador:f", "abogado:m", "pregonero:f", "carcelero:m", "soldado:m", "veterano:f", "caballero:m", "heroe:f", "escudero:f", "mago:m", "bruja:f", "nigromante:f", "alquimista:m", "vidente:f", "clerigo:m", "aprendiz:fm", "noble:fm", "principe:fm", "mayordomo:fm", "bardo:m", "ladron:f", "contrabandista:m", "mendigo:m", "espia:fm", "nino:fm", "anciano:fm", "viudo:f", "feriante:fm"],
  "orco":      ["soldado:fm", "veterano:m", "herrero:fm", "cocinero:m:repostero", "bardo:m:tamborilero", "pastor:f", "mercenario:fm", "carcelero:m", "anciano:f:la abuela", "nino:m", "campesino:m", "tabernero:f", "sacerdote:m:chamán", "cazador:f", "guardia:m", "feriante:m:forzudo", "escribano:m:orco letrado", "barbero:f:sacamuelas"],
  "goblin":    ["gestor:fm", "inspector:fm", "buhonero:fm", "inventor:m", "escribano:m", "estafador:fm", "mensajero:f", "minero:f", "ladron:m", "cocinero:f", "nino:m", "abogado:f", "boticario:m", "contrabandista:f", "alquimista:f", "censista:m", "feriante:m", "recaudador:f", "pregonero:m"],
  "enano":     ["minero:fm", "herrero:fm", "cervecero:fm", "cantero:f", "mercader:f", "soldado:m", "anciano:m", "inventor:f", "noble:m", "escribano:f", "nino:m", "embajador:m", "tabernero:f", "guardia:f", "veterano:m", "abogado:m"],
  "elfo":      ["noble:fm", "bardo:fm", "arquero:fm", "druida:f", "lenador:m:condenado a talar", "panadero:m", "sastre:f", "escribano:m", "artista:f", "mendigo:m:hipotecado", "caballero:f", "anciano:m", "embajador:f", "mayordomo:m", "mago:f", "vidente:m", "maestro:f"],
  "mediano":   ["cocinero:fm", "tabernero:m", "campesino:f", "ladron:m", "mercader:f", "panadero:f", "anciano:m", "boticario:m:herbolario", "contrabandista:f", "feriante:f", "pastor:m", "molinero:f", "cervecero:m", "nino:fm", "mensajero:f", "sastre:m"],
  "troll":     ["peajero:fm", "cantero:m", "cocinero:f", "soldado:f", "pastor:m:de cabras", "nino:m", "anciano:f", "guardia:m", "lenador:f", "minero:m", "pescador:m", "herrero:f", "carcelero:f"],
  "esqueleto": ["soldado:fm", "escribano:m", "guardia:f", "minero:f", "bardo:m", "noble:f", "mensajero:m", "carcelero:f", "veterano:m", "mendigo:m", "pirata:fm", "anciano:f", "mayordomo:m", "censista:f", "campesino:fm", "cocinero:m", "herrero:m", "maestro:f"],
  "zombi":     ["mensajero:m", "campesino:fm", "cocinero:m", "escribano:f", "soldado:f", "enterrador:m", "noble:f", "mayordomo:m", "pastor:f", "minero:m", "guardia:m", "tabernero:f", "pescador:m", "nino:m"]
},
"hojas": {"humano/campesino/m": "campesino", "humano/campesino/f": "campesina", "enano/minero/m": "enano_minero", "elfo/noble/m": "elfo_noble", "goblin/buhonero/m": "goblin_buhonero", "mediano/campesino/f": "mediana_campesina", "troll/peajero/m": "troll_peajero", "zombi/mensajero/m": "zombi_mensajero", "humano/bruja/f": "bruja", "orco/herrero/m": "orco", "esqueleto/soldado/m": "esqueleto"},
"dobles": {"orco": "orco", "esqueleto": "esqueleto", "enano": "enano_minero", "elfo": "elfo_noble", "goblin": "goblin_buhonero", "mediano": "mediana_campesina", "troll": "troll_peajero", "zombi": "zombi_mensajero", "humano/campesino": "campesino", "humano/pastor": "campesino", "humano/lenador": "campesino", "humano/molinero": "campesino", "humano/pescador": "campesino", "humano/cazador": "campesino", "humano/anciano": "campesino", "humano/mendigo": "campesino", "humano/viudo": "campesino", "humano/vidente/f": "bruja", "humano/boticario/f": "bruja", "humano/nigromante/f": "bruja", "humano/aprendiz/f": "bruja"}
};
