// Hey King · lo que da forma al día de audiencias: edictos, consejos, rachas, cortesanos que piden la palabra y
// peticiones enfrentadas. No es JSON estricto (los edictos llevan su regla como función).
//
// EDICTOS: uno al día, lo lee el escriba al empezar. Tienen que ser totalmente surrealistas... y comprobables.
//   regla(c) devuelve true si la decisión CUMPLE el edicto.  c = { raza, d, n, anterior, musica }
//     raza      campesino · orco · esqueleto · bruja
//     d         conceder · denegar · matar · mazmorra
//     n         número de la petición en el día (1 a 20)
//     anterior  la decisión de la petición de antes (null en la primera)
//     musica    true si el músico está tocando
// Texto: 140 caracteres como mucho (va en el pergamino).
const JORNADA = {
edictos: [
  { id: "gallinas",  texto: "Hasta medianoche los orcos son legalmente gallinas. A una gallina no se la encierra: se la despluma o se la deja.",
    regla: c => !(c.raza === "orco" && c.d === "mazmorra") },
  { id: "muertos",   texto: "Los muertos no pueden morir en horario de oficina. Hoy no se ejecuta a ningún esqueleto, por redundante.",
    regla: c => !(c.raza === "esqueleto" && c.d === "matar") },
  { id: "desafina",  texto: "La generosidad desafina. Queda prohibido conceder nada mientras suene la música.",
    regla: c => !(c.d === "conceder" && c.musica) },
  { id: "eco",       texto: "La justicia no tiene eco. Ninguna sentencia puede repetir la anterior, ni aunque le haga ilusión.",
    regla: c => c.d !== c.anterior },
  { id: "pares",     texto: "Las peticiones pares pertenecen a ayer, y lo de ayer no se concede. Las impares son de quien las encuentre.",
    regla: c => !(c.n % 2 === 0 && c.d === "conceder") },
  { id: "martes",    texto: "Se declara martes eterno. Los martes no se madruga: nada de ejecuciones antes de la décima petición.",
    regla: c => !(c.d === "matar" && c.n < 10) },
  { id: "luna",      texto: "Las brujas son hoy testigos de la luna, y la luna no declara. Toda bruja queda denegada por incomparecencia lunar.",
    regla: c => c.raza !== "bruja" || c.d === "denegar" },
  { id: "paja",      texto: "El oro es alérgico a la paja. Hoy no se concede nada a los campesinos, pero se les sonríe.",
    regla: c => !(c.raza === "campesino" && c.d === "conceder") },
  { id: "sueno",     texto: "Las mazmorras tienen el sueño ligero. Solo se encierra a alguien con la sala en silencio.",
    regla: c => !(c.d === "mazmorra" && c.musica) },
  { id: "primero",   texto: "El primero del día siempre tiene razón. El décimo, nunca. Los demás, según sople el sótano.",
    regla: c => c.n === 1 ? c.d === "conceder" : c.n === 10 ? c.d !== "conceder" : true },
],

// RACHAS: lo que suelta el Señor Oscuro cuando lleva tres (o más) sentencias iguales seguidas.
rachas: {
  conceder: ["¿OTRA VEZ CONCEDIENDO? ME ESTOY ABLANDANDO.", "TRES FAVORES SEGUIDOS. ¿SIGO SIENDO MALVADO?", "A ESTE PASO ME PONEN UNA ESTATUA. QUÉ ASCO."],
  denegar:  ["NO, NO Y NO. HOY TENGO EL DÍA REDONDO.", "ME ENCANTA CÓMO SUENA LA PALABRA «NO».", "QUE ALGUIEN CUENTE LOS NOES. YO YA ME HE PERDIDO."],
  matar:    ["EL VERDUGO VA A PEDIR HORAS EXTRA.", "ME ESTOY QUEDANDO SIN SÚBDITOS. Y SIN ALFOMBRA.", "CON CALMA, QUE LUEGO NO HAY QUIEN PAGUE IMPUESTOS."],
  mazmorra: ["A ESTE PASO HABRÁ QUE AMPLIAR EL SÓTANO.", "LA MAZMORRA NO ES UN TRASTERO. BUENO, UN POCO SÍ.", "ABAJO VAN A TENER QUE HACER TURNOS PARA DORMIR."],
},

// CONSEJOS: a veces la Reina o el visir opinan antes de que decidas. Hacerles caso (o no) mueve su lealtad.
consejos: {
  reina: {
    conceder: ["DÁSELO, QUE ME DA PENA", "YO SE LO DARÍA, CARI"],
    denegar:  ["NI SE TE OCURRA, AMOR", "DILE QUE NO Y YA ESTÁ"],
    matar:    ["ME CAE MAL. FULMÍNALO", "A ESTE, RAYO, CARI"],
    mazmorra: ["AL SÓTANO, Y QUE PIENSE", "ENCIÉRRALO UN RATITO"],
  },
  visir: {
    conceder: ["CONCEDED, NOS CONVIENE", "DADLE ESO. ES BARATO"],
    denegar:  ["DENEGAD, MI SEÑOR", "YO NO LO FIRMARÍA"],
    matar:    ["UN ESCARMIENTO VENDRÍA BIEN", "ESTE SABE DEMASIADO"],
    mazmorra: ["A LA MAZMORRA, POR SI ACASO", "QUE LO PIENSE A OSCURAS"],
  },
  respuesta: {
    reina: { seguido: ["ASÍ ME GUSTA", "QUÉ BIEN ME ESCUCHAS"], desoido: ["YA NO ME ESCUCHAS", "LUEGO HABLAMOS, CARI"] },
    visir: { seguido: ["SABIA DECISIÓN", "COMO DEBE SER"], desoido: ["COMO GUSTÉIS…", "LO APUNTO. POR NADA"] },
  },
},

// LA CORTE PIDE LA PALABRA: un cortesano interrumpe entre dos súbditos con su propia petición. Solo se le puede
// conceder o denegar. cuando(h) mira cómo va el día:  h = { n, conceder, denegar, matar, mazmorra }
// efecto: lo que pasa según la respuesta (lo ejecuta sala.html): verdugoLibra · hachaSegura · chiste · reinaContenta · reinaDolida
corte: [
  { id: "vacaciones", actor: "verdugo", quien: "El verdugo", cuando: h => h.matar >= 3,
    saludo: "Oh, Señor Oscuro, patrón de los filos bien afilados.",
    texto: "Llevo tres cabezas hoy y el hombro me cruje. Solicito la tarde libre y un masaje pagado por la Corona.",
    efecto: { conceder: "verdugoLibra" }, responde: { conceder: "¡VIVA EL CONVENIO!", denegar: "PUES ME CRUJE" } },
  { id: "aburrido", actor: "verdugo", quien: "El verdugo", cuando: h => h.n >= 10 && h.matar === 0,
    saludo: "Oh, Señor Oscuro, el que tiene mi hacha criando telarañas.",
    texto: "Diez súbditos y ninguna cabeza. Solicito ejecutar a alguien pequeño, aunque sea para no perder la mano.",
    efecto: { conceder: "hachaSegura" }, responde: { conceder: "EL PRÓXIMO ES MÍO", denegar: "SE ME OXIDA EL OFICIO" } },
  { id: "chiste", actor: "bufon", quien: "El bufón", cuando: h => h.denegar >= 5,
    saludo: "Oh, Señor Oscuro, público difícil donde los haya.",
    texto: "Con tanto NO la sala parece un entierro. Solicito permiso para contar el chiste del orco y la escalera.",
    efecto: { conceder: "chiste" }, responde: { conceder: "¡ERA UNA ESCALERA DE MANO!", denegar: "PUES ERA BUENÍSIMO" } },
  { id: "favor", actor: "reina", quien: "La Reina", cuando: h => h.conceder >= 6,
    saludo: "Querido Señor Oscuro, esposo y sin embargo amo.",
    texto: "Hoy lo regalas todo. Solicito que el próximo favor sea para mí: un dragón pequeño o, al menos, el trono bueno.",
    efecto: { conceder: "reinaContenta", denegar: "reinaDolida" }, responde: { conceder: "LO QUIERO VERDE", denegar: "DUERMES EN LA TORRE" } },
],

// PETICIONES ENFRENTADAS: el segundo de la fila protesta. Conceder al primero es denegar al segundo, y al revés;
// si al primero se lo llevan (matar o mazmorra), el segundo gana por incomparecencia. Los dos se van juntos.
enfrentadas: [
  { id: "x001", raza: "campesino", quien: "Dueño de medio corral",
    saludo: "Oh, Señor Oscuro, juez de lindes y de gallinas.",
    texto: "La gallina Paca pone los huevos en mi corral y duerme en el del vecino. Solicito que se declare mía entera.",
    rival: { raza: "campesino", frase: "¡PROTESTO! ¡PACA ES MÍA!" } },
  { id: "x002", raza: "bruja", quien: "Bruja con caldero cojo",
    saludo: "Oh, Señor Oscuro, casero de todos los cementerios.",
    texto: "Mi caldero necesita un fémur de alquiler. Solicito el de este caballero de atrás, que lo tiene de sobra.",
    rival: { raza: "esqueleto", frase: "¡PROTESTO! ¡ES MI PIERNA BUENA!" } },
  { id: "x003", raza: "orco", quien: "Vecino del segundo",
    saludo: "Oh, Señor Oscuro, árbitro de vecinos insufribles.",
    texto: "La bruja de arriba cocina a medianoche y huele a sapo. Solicito que se le prohíba el caldero.",
    rival: { raza: "bruja", frase: "¡PROTESTO! ¡ES ÉL QUIEN RONCA!" } },
],
};
