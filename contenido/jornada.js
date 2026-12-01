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

// MÚSICA: lo que pregunta el músico al Señor Oscuro cada vez que empieza una pieza. Si no le gusta, el jugador toca
// al músico y el Señor manda callar.
musica: ["¿Os gusta la música, mi señor?", "¿Os agrada esta pieza, mi señor?", "¿Va bien así la música, mi señor?", "¿Es de vuestro gusto, mi señor? La he compuesto yo"],

// AMANECER: al quitar el pergamino de la mañana, mientras entran los primeros súbditos, dos de los goblins
// secretarios comentan el día, uno detrás de otro. {dia} es el día de mandato y {faltan} los días que quedan para
// las elecciones.
amanecer: {
  escriba:  ["Pluma mojada y hoja en blanco. Que pasen", "Edicto leído. El que lo incumpla va a mi lista", "Día {dia}. Lo apunto arriba, con buena letra", "Veinte súbditos y un solo tintero. Veremos", "Abrid la puerta: ya se les oye quejarse"],
  politico: ["Faltan {faltan} días para las elecciones. Sonreíd", "Quedan {faltan} días de campaña. Hoy toca caer bien", "Lo que se sentencie hoy se recordará en las urnas", "Buen edicto. Diré que fue idea de todos", "Hoy conviene no enfadar a nadie que vote"],
  teclista: ["¿Hoy toco algo alegre o algo de mazmorra?", "Traigo una melodía nueva. Dura veinte súbditos", "Si hoy hay ejecuciones, toco en menor", "Afinado. Más o menos"],
  tesorero: ["El arca amanece llena. A ver cuánto dura", "Hoy no se concede nada caro. Es una sugerencia", "He contado las monedas al alba. Están todas. De momento", "Otro día, otro agujero en las cuentas", "Cada edicto gasta un pergamino. Lo apunto"],
},

// CUENTA: lo que dice el escriba cada cuatro sentencias y cuando el Señor Oscuro pregunta «¿Cuántos quedan?». {n} es el número de
// súbditos que faltan por atender hoy (contando al que está delante). `pocos` es para cuando quedan 2 o 3.
cuenta: {
  quedan: ["Quedan {n}, mi señor", "{n}, mi señor. Los he contado dos veces", "Aún quedan {n}, mi señor. Lo siento", "{n} más, mi señor, y a cenar", "Quedan {n}. La cola llega hasta el foso"],
  pocos:  ["Solo {n}, mi señor. Ya huele a cena", "Quedan {n}, mi señor. Casi estamos"],
  uno:    ["Queda uno, mi señor", "El último, mi señor. Lo juro por mi pluma"],
},

// TESORO: lo que dice el tesorero cuando una sentencia le cuesta dinero al estado. Conceder algo que se paga
// (por tema de la petición, o `conceder` si no hay frases de ese tema), mantener a un preso más (`mazmorra`),
// perder a un contribuyente (`matar`) y, de vez en cuando, el alivio de denegar un gasto (`ahorro`).
tesoro: {
  "subvención": ["Esa subvención sale del arca, y el arca no es un pozo", "Otra subvención: apunto un agujero más en las cuentas", "Subvencionar es regalar con papeleo. Y lo pago yo."],
  pensiones:    ["Una pensión se paga todos los meses. Todos. He hecho la cuenta.", "Otra pensión: el arca adelgaza y yo con ella"],
  impuestos:    ["Si le perdonamos el impuesto, mañana viene el reino entero a por lo mismo", "Menos impuestos es menos arca. Me duele hasta apuntarlo."],
  multas:       ["Las multas eran lo único que entraba solo, y vamos y las perdonamos"],
  conceder:     ["Concedido… ¿y eso con qué monedas se paga?", "Eso le va a costar al arca más de lo que parece", "Lo apunto en la columna de pérdidas, que ya no cabe", "Cada «concedido» son monedas que no vuelvo a ver", "Si pagamos esto, este mes no hay para velas"],
  mazmorra:     ["Cada preso son dos sopas al día, y la sopa no es gratis", "Otro huésped abajo: más paja, más sopa, más gasto", "Encerrarlo sale más caro que soltarlo. Solo lo digo."],
  matar:        ["Ese pagaba impuestos. Ya no.", "Un contribuyente menos: lo descuento del presupuesto", "La ceniza no tributa, y barrerla la pagamos nosotros"],
  ahorro:       ["Denegado: el arca respira. Y yo también.", "Ni una moneda sale de aquí. Así da gusto contar."],
},

// POLÍTICA: lo que dice el político de cada sentencia, según la raza del que pedía (detrás de cada uno están los
// suyos). `insiste` es para cuando hoy ya se le ha hecho lo mismo a otro de esa raza: avisa de adónde lleva seguir.
// `general` vale para las razas que no tienen frases propias.
politica: {
  campesino: {
    conceder: ["Bien: un aldeano contento son seis vecinos tranquilos", "Las aldeas lo contarán en la taberna, y eso nos conviene"],
    denegar:  ["Las aldeas refunfuñarán, pero refunfuñar aún no es delito", "En las aldeas se acordarán de este «no» cuando toque pagar"],
    matar:    ["Cada aldeano muerto es un surco sin arar", "Los aldeanos son los que pagan los impuestos", "En las aldeas ya te llaman cosas, y ninguna es «justo»"],
    mazmorra: ["Un aldeano preso no siembra, y encima hay que darle sopa", "En su aldea preguntarán por él en la próxima romería"],
    insiste: {
      conceder: ["Si se lo concedemos todo, mañana las aldeas pedirán el doble", "Tanto mimar a los aldeanos pondrá celosos a los orcos"],
      denegar:  ["Con tantos noes, las aldeas dejarán de venir… y de pagar", "Si se lo negamos todo, echarán de menos al rey anterior"],
      matar:    ["Si sigues matando aldeanos podría costarnos la cosecha de este año", "Otro aldeano más y habrá que segar el trigo con los guardias", "A este paso, en invierno nos comeremos los discursos"],
      mazmorra: ["Si seguimos encerrando aldeanos, ¿quién recogerá la cosecha?", "Media aldea en la mazmorra: la otra media dejará de pagar"],
    },
  },
  orco: {
    conceder: ["Los clanes orcos recordarán el favor: nos conviene tenerlos de buenas", "Un orco satisfecho es un hacha de nuestro lado"],
    denegar:  ["El líder orco tomará nota de la negativa", "A los orcos un «no» les dura poco: luego vuelven con más orcos"],
    matar:    ["El líder orco no estará contento con eso", "Los clanes cuentan a sus muertos, y luego vienen a cobrarlos"],
    mazmorra: ["Encerrar a un orco es invitar a su clan a venir a buscarlo", "El líder orco preguntará por él. A gritos."],
    insiste: {
      conceder: ["Si los orcos lo consiguen todo, creerán que mandan ellos", "Tantos favores a los orcos pondrán nerviosas a las aldeas"],
      denegar:  ["Con tantas negativas, los orcos dejarán de pedir y empezarán a coger", "El líder orco ya tiene una lista de agravios. Es larga."],
      matar:    ["Si sigues matando orcos nos quedaremos sin ejército para la próxima guerra", "Otro orco más y los clanes cruzarán el río, y no de visita"],
      mazmorra: ["Con tantos orcos presos, la mazmorra ya parece un cuartel enemigo", "Si seguimos encerrando orcos, el clan vendrá a por todos a la vez"],
    },
  },
  esqueleto: {
    conceder: ["Los no-muertos son votantes muy fieles: llevan siglos en el censo", "El cementerio entero hablará bien de ti. Bajito, pero bien."],
    denegar:  ["Los no-muertos tienen toda la eternidad para guardárnosla", "El gremio de no-muertos protestará. Despacio, pero protestará."],
    matar:    ["Matar a un muerto queda muy feo en los pregones", "El gremio de no-muertos pedirá explicaciones por escrito"],
    mazmorra: ["Un esqueleto preso no come, pero el cementerio entero se entera", "Los nigromantes dirán que les encerramos la mano de obra"],
    insiste: {
      conceder: ["Si los muertos lo consiguen todo, los vivos pedirán morirse", "Tanto favor a los no-muertos enfadará a los que aún respiran"],
      denegar:  ["Con tantas negativas, los no-muertos volverán a sus tumbas… con nuestros impuestos", "El cementerio ya murmura, y son muchísimos más que nosotros"],
      matar:    ["Si sigues deshaciendo esqueletos, ¿quién hará el turno de noche?", "Los nigromantes cobran por cada uno que hay que volver a levantar"],
      mazmorra: ["Si seguimos encerrando esqueletos, nos quedamos sin quien trabaje gratis", "Otro esqueleto abajo y el gremio de no-muertos irá a la huelga. Eterna."],
    },
  },
  bruja: {
    conceder: ["Tener al aquelarre contento nos ahorra muchas plagas", "Las brujas devuelven los favores. A su manera, pero los devuelven."],
    denegar:  ["El aquelarre se lo tomará como algo personal. Siempre lo hace.", "Decirle que no a una bruja nunca sale gratis"],
    matar:    ["El aquelarre no perdona, y maldice con muy buena puntería", "Una bruja muerta son doce brujas enfadadas"],
    mazmorra: ["Las brujas presas maldicen desde dentro: la sopa ya sabe rara", "El aquelarre vendrá a pedirla. Volando y de noche."],
    insiste: {
      conceder: ["Si las brujas lo consiguen todo, mañana gobernará el aquelarre", "Tanto favor a las brujas asustará a las aldeas"],
      denegar:  ["Con tantas negativas, el aquelarre dejará de pedir permiso", "Otra bruja despechada y nos lloverán sapos hasta primavera"],
      matar:    ["Si sigues fulminando brujas, las cosechas nacerán malditas", "Otra bruja más y el aquelarre entero nos echará el mal de ojo"],
      mazmorra: ["Si seguimos encerrando brujas, la mazmorra acabará embrujada", "Con tantas brujas juntas ahí abajo, ya tienen aquelarre propio"],
    },
  },
  general: {
    conceder: ["Bien: los suyos hablarán bien de nosotros", "Un favor hoy es un apoyo mañana"],
    denegar:  ["Los suyos tomarán nota de la negativa"],
    matar:    ["Los suyos no estarán contentos con eso", "Eso no nos hará más queridos"],
    mazmorra: ["Los suyos preguntarán por él"],
    insiste: {
      matar:    ["Si sigues así nos quedaremos sin súbditos a los que gobernar"],
      mazmorra: ["Si seguimos así habrá más gente abajo que arriba"],
    },
  },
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
