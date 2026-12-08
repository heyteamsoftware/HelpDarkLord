// Hey King · lo que da forma al día de audiencias: consejos, rachas, cortesanos que piden la palabra y
// peticiones enfrentadas. No es JSON estricto.
//
// Los EDICTOS del día están en contenido/edictos.js (son datos: a quién tocan y qué sentencias prohíben).
const JORNADA = {
// TUTORIAL: el manual del trono. El día 1, antes del primer edicto, sale una hoja por paso y en la sala se ilumina de
// qué habla (`foco`: una de las cuatro sentencias o uno de los cuatro goblins; sin foco, la sala entera a oscuras).
// Las hojas de las sentencias son papel: no las dice nadie. La de cada goblin la dice ÉL, en primera persona y de
// viva voz (tools/voz_goblin.py le pone audio), y solo mientras está su hoja: el resto del manual los goblins callan.
// {celdas} y {sueltan} son los números de la mazmorra.
tutorial: [
  { titulo: "Manual del trono", texto: "Ganasteis la guerra, mi señor. Enhorabuena. Ahora viene lo peor: gobernar. Cada día hay veinte en la cola y cuatro maneras de quitároslos de encima." },
  { foco: "denegar", titulo: "Denegar", texto: "Decir que no es gratis.\nSe van con cara triste\ny disfrutamos haciéndolo." },
  { foco: "conceder", titulo: "Conceder", texto: "El súbdito se va contento,\nnosotros no mucho, pero\nnecesitamos votos." },
  { foco: "matar", titulo: "Matar", texto: "Para peticiones caprichosas.\nA la reina le encanta,\ny damos trabajo al limpiador." },
  { foco: "mazmorra", titulo: "Mazmorra", texto: "Para quién te cae mal,\npero prefieres que sufra el doble.\nLa sentencia es de 24h" },
  { foco: "escriba", titulo: "Tachón, el escriba", texto: "Mi señor, soy Tachón, vuestro escriba. Lo apunto todo por triplicado. Tocadme y os enseño lo que lleváis sentenciado hoy, y el archivo entero." },
  { foco: "tesorero", titulo: "El tesorero", texto: "Mi malignidad, soy el tesorero. Cuento las monedas y sufro con cada una. Tocadme para ver lo que ha salido hoy del arca." },
  { foco: "politico", titulo: "El político", texto: "Vuestra Oscuridad, soy el político. Sé quién os quiere y quién os la tiene guardada. Tocadme para ver cómo anda la corte." },
  { foco: "musico", titulo: "El músico", texto: "Mi tenebroso señor, soy el músico. Toco mientras gobernáis. Si os canso, tocadme y me callo. Si me echáis de menos, otra vez." },
  { titulo: "El edicto", texto: "A los goblins les encantan los formularios,\nEL EDICTO es la norma del día, cumplidla y el reino irá mejor.\nEso dicen." },
],

// MINISTROS: el consejo de ministros goblins. Al amanecer, tras cada siete días de mandato (días 8, 15, 22…), antes
// del edicto, cada goblin dice cómo ha ido la semana en lo suyo. Una cosa cada uno, y clara: el título dice si va
// bien o mal, la primera frase lo explica, luego su cosilla de goblin y un consejo. Lo dice él de viva voz (empieza
// tratándole de señor, así tools/voz_goblin.py le pone audio). Si hay varias variantes, cada semana sale una.
//   escriba:  las sentencias (si se abusa de un botón) y los edictos.
//   tesorero: el arca (lo gastado y en qué).
//   politico: los pueblos ({pueblo}: el de los suyos al que peor, o mejor, se trata; ver `pueblos`).
//   musico:   el ambiente de la sala (los desalojos, la Reina, el miedo).
// `recuerda`: lo que el político va recordando en la sala durante la semana siguiente (como mucho dos veces al día y
// solo de las dos cosas que peor van). `mejora`: lo que dice, una vez, si ve que ya se está corrigiendo.
ministros: {
  portada: { titulo: "Consejo de ministros", texto: "Semana {semana} de mandato. Los cuatro ministros goblins os traen el resumen: lo que va bien, lo que va mal y un consejo. Cortito, que hay cola." },
  pueblos: { campesino: "los aldeanos", orco: "los orcos", esqueleto: "los esqueletos", bruja: "las brujas" },
  escriba: {
    conceder: { titulo: "Las sentencias: van mal", texto: ["Mi señor, esta semana lo habéis concedido casi todo. La cola ya entra con la bolsa abierta. Probad a decir que no: es gratis y no mancha.", "Mi señor, casi todo ha sido «concedido». He gastado el sello. Literalmente: ya no tiene letras. Un «no» de vez en cuando, por variar."],
      recuerda: ["Mi señor, un «no» de vez en cuando. Por variar", "Mi señor, el sello de conceder pide vacaciones"] },
    denegar: { titulo: "Las sentencias: van mal", texto: ["Mi señor, esta semana lo habéis denegado casi todo. Gasto más tinta en «no» que en el resto junto. Conceded algo de vez en cuando: alegra.", "Mi señor, casi todo ha sido «denegado». La cola ya viene llorada de casa, para ahorrar tiempo. Algún «sí» suelto no os mataría."],
      recuerda: ["Mi señor, un «sí» de vez en cuando. Alegra mucho", "Mi señor, la cola ya ni pide. Solo suspira. Algún «sí»"] },
    matar: { titulo: "Las sentencias: van mal", texto: ["Mi señor, esta semana habéis fulminado a muchísimos. La cola viene con las botas ya quitadas, por ahorrar. Probad otro botón: hay cuatro.", "Mi señor, demasiados rayos. Ya no apunto nombres: apunto «botas, par». Y me quedan pocas hojas. Probad a denegar, que no deja ceniza."],
      recuerda: ["Mi señor, hay cuatro botones. Lo digo por el escriba", "Mi señor, el escriba ya solo apunta botas"] },
    mazmorra: { titulo: "Las sentencias: van mal", texto: ["Mi señor, esta semana habéis mandado gente a la mazmorra llena una y otra vez. Abajo ya hay bingo los jueves. Hay otros tres botones.", "Mi señor, la mazmorra está llena y vos seguís pulsando. Los presos ya se turnan para tumbarse. Mirad las celdas antes de mandar a nadie."],
      recuerda: ["Mi señor, la mazmorra no es el único botón. Ni el más barato", "Mi señor, mirad las celdas antes de mandar a nadie abajo", "Mi señor, abajo ya no cabe ni el bingo"] },
    edictos: { titulo: "Los edictos: van mal", texto: ["Mi señor, esta semana habéis roto más edictos de los que habéis cumplido. Y los firmáis vos. Leed bien el pergamino de la mañana."],
      recuerda: ["Mi señor, el edicto de hoy. Por si acaso", "Mi señor, el edicto. Lo firmasteis vos, os recuerdo"] },
    bien: { titulo: "Las sentencias: van bien", texto: ["Mi señor, las sentencias van bien: de todo un poco, como en botica. Lo he apuntado por triplicado y las tres copias aplauden.", "Mi señor, buena semana: síes, noes, algún rayo y su poquito de mazmorra. Gobernáis como quien hace un cocido. Seguid así."] },
  },
  tesorero: {
    mucho_conceder: { titulo: "El arca: va mal", texto: ["Mi malignidad, el arca va mal: concedéis mucho de lo que cuesta monedas. Ya pago a los guardias en botones. Denegad algún gasto, por piedad.", "Mi señor, el arca va mal: cada «concedido» que cuesta dinero es un agujero. Ya se le ve el fondo, y tiene telarañas. Denegad alguna paga."],
      recuerda: ["Mi señor, acordaos del tesorero: menos «sí» a lo que cuesta monedas", "Mi señor, el arca. Lo digo y me voy"] },
    mucho_matar: { titulo: "El arca: va mal", texto: ["Mi malignidad, el arca va mal: fulmináis a los que pagan impuestos. La ceniza no tributa, lo he comprobado. Menos rayos, más contribuyentes."],
      recuerda: ["Mi señor, el tesorero pide que no fulminéis a los que pagan impuestos", "Mi señor, la ceniza no paga impuestos. Lo dice el tesorero"] },
    ahorro: { titulo: "El arca: va de maravilla", texto: ["Mi malignidad, el arca va de maravilla: no ha salido ni una moneda. Me he comprado un candado nuevo. Con mis monedas, claro."] },
    bien: { titulo: "El arca: va bien", texto: ["Mi señor, el arca va bien. He contado las monedas once veces y salen todas. Seguid así: algún «sí» y algún «no».", "Mi malignidad, el arca va bien. Hasta me sobra para una vela más. No la encenderé, pero me gusta saberlo."] },
  },
  politico: {
    maltratada: { titulo: "Los pueblos: van mal", texto: ["Mi señor, {pueblo} están que trinan: rayo o mazmorra a casi todos los suyos. Ya ensayan pancartas. Dadles algún «sí»."],
      recuerda: ["Mi señor, {pueblo} siguen mirándoos mal. Un «sí» les vendría bien", "Mi señor, cuidado con {pueblo}. Ya tienen pancartas"] },
    ninguneada: { titulo: "Los pueblos: van mal", texto: ["Vuestra Oscuridad, a {pueblo} les habéis dicho que no a todo. Ya votan en contra por costumbre. Concededles algo pequeño."],
      recuerda: ["Mi señor, a {pueblo} no les vendría mal algún «sí»", "Mi señor, {pueblo} ya votan en contra por costumbre"] },
    mimada: { titulo: "Los pueblos: van mal", texto: ["Mi señor, a {pueblo} se lo concedéis todo y los demás pueblos tienen celos. Hay pucheros en la cola. Repartid el cariño."],
      recuerda: ["Mi señor, los demás pueblos siguen celosos de {pueblo}", "Mi señor, repartid el cariño. Hay pucheros en la cola"] },
    bien: { titulo: "Los pueblos: van bien", texto: ["Vuestra Oscuridad, los pueblos van bien: nadie os quiere del todo y nadie os odia del todo. En política, eso es amor. Seguid así."] },
  },
  musico: {
    desalojos: { titulo: "El ambiente: va mal", texto: ["Mi tenebroso señor, la sala se ha llenado tanto que los guardias la han vaciado varias veces. Sentenciad más ligero: yo os pongo ritmo."],
      recuerda: ["Mi señor, que no se os llene la sala. Ligerito", "Mi señor, la cola crece. El músico ya toca más rápido"] },
    reina_mal: { titulo: "El ambiente: va mal", texto: ["Mi tenebroso señor, la Reina está de morros: no le hacéis caso cuando opina. Su madre ya ha preguntado por vos. Escuchadla un poco."],
      recuerda: ["Mi señor, la Reina. Escuchadla un poquito", "Mi señor, cuando la Reina opine, haced como que la escucháis"] },
    miedo: { titulo: "El ambiente: va mal", texto: ["Mi tenebroso señor, en la sala hay mucho miedo: la cola tiembla tanto que me desafina. Menos rayos y os toco algo alegre."],
      recuerda: ["Mi señor, el músico pide menos rayos. Que desafina", "Mi señor, con tanto rayo, la cola tiembla a destiempo"] },
    reina_bien: { titulo: "El ambiente: va bien", texto: ["Mi tenebroso señor, la Reina tararea mis canciones. Eso no pasaba desde la boda. Lo que sea que hacéis, seguid haciéndolo."] },
    bien: { titulo: "El ambiente: va bien", texto: ["Mi tenebroso señor, el ambiente va bien: la cola tiembla lo justo y la Reina sonríe a ratos. Hasta su madre ha dicho algo amable. Casi."] },
  },
  mejora: ["Mi señor, lo que dijo el consejo ya se nota. Bien hecho", "Mi señor, el consejo estaría orgulloso. El tesorero no, pero él nunca", "Mi señor, así sí. Lo apunto para las elecciones"],
},

// RACHAS: lo que suelta el Señor Oscuro cuando lleva tres (o más) sentencias iguales seguidas.
rachas: {
  conceder: ["¿OTRA VEZ CONCEDIENDO? ME ESTOY ABLANDANDO.", "TRES FAVORES SEGUIDOS. ¿SIGO SIENDO MALVADO?", "A ESTE PASO ME PONEN UNA ESTATUA. ¡QUÉ ASCO!"],
  denegar:  ["NO, NO Y NO. HOY TENGO EL DÍA REDONDO.", "ME ENCANTA CÓMO SUENA LA PALABRA «NO».", "QUE ALGUIEN CUENTE LOS NOES. YO YA ME HE PERDIDO."],
  matar:    ["EL VERDUGO VA A PEDIR HORAS EXTRA.", "ME ESTOY QUEDANDO SIN SÚBDITOS. Y SIN ALFOMBRA.", "CON CALMA, QUE LUEGO NO HAY QUIEN PAGUE IMPUESTOS."],
  mazmorra: ["A ESTE PASO HABRÁ QUE AMPLIAR EL SÓTANO.", "LA MAZMORRA NO ES UN TRASTERO. BUENO, UN POCO SÍ.", "ABAJO VAN A TENER QUE HACER TURNOS PARA DORMIR."],
},

// MÚSICA: lo que pregunta el músico al Señor Oscuro cada vez que empieza una pieza. Si no le gusta, el jugador toca
// al músico y el Señor manda callar.
musica: ["Mi señor, ¿os gusta? Es un réquiem, pero con ritmo", "Mi malignidad, ¿os agrada? La compuse para un funeral que se suspendió", "Vuestra Oscuridad, ¿así está bien? Tengo otra más triste", "Mi señor, ¿es de vuestro gusto? La he compuesto yo", "Mi tenebroso señor, esta se llama Sentencia en re menor."],

// EL TELETRABAJO (usuario, 07-12-2026): un día a la semana la corte va por videollamada. «pregon» abre la conexión,
// «excusas» contestan al «¿Quién ha implantado el teletrabajo hoy?» (una por semana) y «ruido» es lo que se oye
// de vez en cuando en la llamada. Todo con voz (tools/voz_goblin.py).
// LOS GOBLINS SE PLANTAN (el golpe goblin; usuario, 07-12-2026). Cada semana que no se hace caso al consejo de
// ministros se va un goblin de la corte (primero el músico, luego el tesorero y el político). Si aún así no se les hace
// caso, empieza el MOTÍN GOBLIN: tres días de huelga (sala.html, cuentaPlanton).
// seVa: lo que explica otro al día siguiente · amenaza: el aviso · vuelve: lo que dice el que vuelve · falta: si se le toca
planton: {
  seVa: {
    teclista: ["Mi señor, el músico no ha venido. Dice que si no se hace caso al consejo, para qué tocar. Se ha llevado el laúd y el taburete.", "Mi señor, el músico se ha plantado. Ha dejado una nota: «Sin caso no hay música». La nota está desafinada."],
    tesorero: ["Mi señor, el tesorero no ha venido. Dice que el consejo habla y vos ni caso, y que él no cuenta monedas para nadie que no escucha.", "Mi señor, el tesorero se ha plantado. Se ha llevado la llave del arca. Bueno, la llave buena. La otra abre la despensa."],
    politico: ["Mi señor, el político no ha venido. Dice que lleva semanas recordando cosas a la pared y que la pared le hace más caso.", "Mi señor, el político se ha plantado. Ha convocado una rueda de prensa en la taberna. Ha ido el tabernero."],
  },
  amenaza: ["Y si seguís sin hacer caso al consejo, el siguiente me planto yo. Si nos plantamos todos, motín. Y en el motín os jugáis el trono.", "Avisamos, mi señor: si seguís así, motín goblin. Haced caso al consejo y vuelven.", "Hacedle caso al consejo una semana, mi señor, y vuelve. Si no, mañana falta otro, y luego, motín."],
  vuelve: {
    teclista: ["He vuelto, mi señor. Habéis hecho caso al consejo y eso suena mejor que cualquier canción.", "Vuelvo, mi señor. Me han dicho que ahora escucháis. Pues a tocar."],
    tesorero: ["He vuelto, mi señor. Habéis hecho caso al consejo. He contado las monedas desde la taberna y salían.", "Vuelvo, mi señor. Traigo la llave del arca. La buena."],
    politico: ["He vuelto, mi señor. Por fin alguien me escucha. Seguid así, que me emociono.", "Vuelvo, mi señor. La pared y yo lo hemos dejado. Me quedo con vos."],
  },
  falta: { teclista: "No hay músico, mi señor: se ha plantado. Haced caso al consejo y vuelve.", tesorero: "El tesorero no está, mi señor: se ha plantado. Con el arca no puedo ayudaros, solo sé contar hasta diez.", politico: "El político se ha plantado, mi señor. Las relaciones, sin él, ni idea." },
},
teletrabajo: {
  pregon: ["¿Se me oye? ¿Se me ve? ¡Pues allá voy!"],
  excusas: [
    "Mi señor, lo votasteis dormido y con la mano levantada",
    "Mi señor, lo ha pedido la Reina para no vernos",
    "Mi señor, fue el verdugo, que dice que cortar a distancia relaja",
    "Mi señor, el castillo huele a ceniza y hay que airear",
    "Mi señor, lo firmasteis creyendo que era la carta del desayuno",
    "Mi señor, un elfo de recursos goblins dijo que éramos más felices lejos",
    "Mi señor, hay huelga de escaleras y nadie puede subir",
    "Mi señor, se ahorra en velas, lo dijo el tesorero antes de irse a la playa",
    "Mi señor, la oposición lo prometió y nos adelantamos por si acaso",
    "Mi señor, el troll de la puerta está de baja y no abre nadie",
    "Mi señor, lo ha implantado un goblin que ya ha sido ascendido a otra cosa",
    "Mi señor, fumigan el trono contra las polillas del mal",
    "Mi señor, en el edicto ponía trabajo en casa del Tele, y Tele no aparece",
    "Mi señor, la bola de cristal nueva había que amortizarla",
    "Mi señor, es por conciliar: tengo tres mil hijos y una olla al fuego",
    "Mi señor, el abogado dice que presentarse en persona es anticonstitucional",
    "Mi señor, el limpiador barrió la hoja de asistencia y no consta nadie",
    "Mi señor, lo recomendó el médico, que también teletrabaja y no lo hemos visto",
    "Mi señor, se llama jornada oscura flexible y suena a que mandáis más",
    "Mi señor, nadie lo sabe, pero llegó un cuervo y todos nos fuimos corriendo",
  ],
  ruido: [
    "¿Se me oye? ¿Se me oye ahora?",
    "¡Alguien se ha dejado el micro abierto!",
    "Estás en silencio. Estás en silencio. ¡ESTÁS EN SILENCIO!",
    "Oigo un eco. Eco. Eco.",
    "¿Quién está comiendo patatas?",
    "Se te ha quedado la cara congelada. Mejor que antes.",
    "Compartid pantalla. Esa no. ¡Esa no!",
    "Perdón, ha pasado mi madre por detrás",
    "¿Esto se está grabando? Retiro lo de antes",
    "No te oigo, pero te noto equivocado",
    "Se corta. Sube a una torre más alta",
    "¿Alguien puede apagar a ese dragón?",
    "Llevo pantalón, por si preguntáis. Uno. Casi.",
    "Voy a salir y volver a entrar, a ver si mejoro",
    "¿Veis mi gato? No es un gato. No preguntéis.",
    "La conexión va con la velocidad del cuervo",
    "Quien tenga la olla puesta, que se silencie",
    "¿Quién ha puesto de fondo una playa? Descontado del sueldo",
    "Un momento, que llaman a la puerta de la cueva",
    "Yo opino que. Bzzz. Y por eso. Bzz. Dimito.",
  ],
},
// Los pies de las polaroid, como de redes sociales (usuario, 07-12-2026): solo se leen, no llevan voz. Uno por semana
// para la foto del pregón y unos cuantos sueltos para los selfies de noche.
piesFoto: [
  "POV: yo en el trabajo",
  "Yo y el jefe, relación estrictamente profesional #miedo",
  "Primer día de la semana, ya quiero vacaciones",
  "POV: tu jefe también es el Mal",
  "Outfit del día: la misma capucha de siempre",
  "No es postureo, es contrato",
  "Cuando el jefe accede a salir en la foto (no accedió)",
  "Equipazo #bendecido #maldito",
  "POV: pides un aumento y sonríes",
  "Aquí, sufriendo",
  "Modo trabajo: ON. Sueldo: OFF",
  "Un día más sin ser fulminado",
  "Mi jefe me quiere (cita requerida)",
  "#SinFiltro #SinSueldo",
  "POV: la reunión podía haber sido un pergamino",
  "Con el influencer del momento",
  "Nadie: ... Yo: SELFIE",
  "Haciendo contactos",
  "Foto casual, tres horas de preparación",
  "POV: eres el favorito (te lo has inventado)",
  "Vibes de oficina",
  "Lunes de mazmorra, viernes también",
  "Que no me vea el de recursos goblins",
  "Aquí mandando (mentira)",
  "Mi momento de gloria #goblinlife",
  "POV: llegas tarde pero con foto",
  "El jefe en su prime",
  "Etiqueta a quien deba formularios",
  "Sigue y comparte o mazmorra",
  "Trabajo en equipo (el equipo soy yo)",
  "POV: te piden que sonrías en la foto de empresa",
  "Rutina de mañana: edicto, selfie, pánico",
  "No sin mi trono (no es mío)",
  "Top 10 momentos antes del desastre",
  "POV: tu becario hace la foto",
  "Manifestando un ascenso",
  "Esto no sale en el currículum",
  "Cringe, pero con respeto, mi señor",
  "Contenido exclusivo del castillo",
  "#TeamOscuro desde antes de que fuera moda",
  "POV: sabes que te va a caer un rayo",
  "Dale like o te encuentran",
  "Behind the edicto",
  "El algoritmo exige sacrificios",
  "Hoy toca postureo institucional",
  "POV: tu jefe no sabe posar",
  "Un goblin, un sueño, cero vacaciones",
  "Colaboración pagada (en pan duro)",
  "Storytime: casi me desintegra",
  "La foto antes del drama",
  "POV: sigues vivo a media semana",
  "Resumen del año: yo, aquí, otra vez",
],
piesNoche: [
  "POV: el jefe dormido y tú trabajando",
  "Turno de noche #insomnio",
  "Que no se entere nadie",
  "POV: por fin mandas tú",
  "Bella durmiente edición Mal",
  "Subiendo esto antes de que despierte",
  "Mi jefe en modo avión",
  "Horas extra (de foto)",
],
// LA NOCHE: al acabar la jornada la corte se va a dormir y el Señor Oscuro se queda dormido en el trono hasta la
// mañana (entre las 8 y las 10). Si el jugador entra antes, el goblin pregonero sale a decírselo ({cuando}: «42
// minutos», «7 horas y 5 minutos»). Por la mañana vuelve con la trompeta a proclamar el edicto (pregon).
// despedida: lo que dice algún secretario al irse.
noche: {
  // con voz: una grabación por cada {cuando} posible (ver cuantoFalta en sala.html y tools/voz_goblin.py). Sin «chsss»:
  // la voz sintética no sabe leerlo (usuario, 02-12-2026)
  duerme: ["El Señor Oscuro todavía duerme. Despertará en {cuando}",
           "El Señor Oscuro todavía duerme. Despertará en {cuando}, y de mal humor"],
  // EL PREGÓN (usuario, 03-12-2026): cada mañana, tras la trompeta, el pregonero dice la llamada de ese día (una
  // distinta para cada uno de los 365: pregon[día - 1]; la del día 1, la del usuario tal cual) y luego «anuncia», y
  // lee el edicto. Las 365 salen de combinar a mano cómo pide atención, a qué corte, a qué ciudadanos y cómo llama
  // al Señor Oscuro (ninguna repetida y nada igual que el día anterior).
  // LA FOTO DE LA SEMANA (usuario, 07-12-2026): un día a la semana, antes del edicto, el pregonero se hace una foto
  // con el Señor Oscuro. Una frase distinta para cada semana del año.
  foto: [
    "¡Para la campaña, mi señor!",
    "¡Una para redes!",
    "¡Mi señor, sonreíd por dentro, que se nota fuera!",
    "¡Esta va para el calendario del reino!",
    "¡Una para mi madre, que no se cree que trabajo aquí!",
    "¡Mi señor, no miréis a la cámara, que ya sabemos cómo acaba!",
    "¡Para el cartel de «Se busca votante»!",
    "¡Una de cercanía con el pueblo, pero sin el pueblo!",
    "¡Mi señor, poned cara de bajar impuestos!",
    "¡Esta para el álbum de ministros!",
    "¡Una informal, de las que se preparan tres días!",
    "¡Para demostrar que seguís vivo, mi señor!",
    "¡Mi señor, el lado bueno! El otro. Bueno, el casco entero.",
    "¡Una para ligar, la mía!",
    "¡Para el sello de correos, mi señor!",
    "¡Que se vea que aquí hay buen ambiente!",
    "¡Mi señor, decid «patata»! O «mazmorra», lo que os salga.",
    "¡Esta para las monedas nuevas!",
    "¡Una antes de que me despidan!",
    "¡Para la memoria anual del terror!",
    "¡Mi señor, haced como que me apreciáis!",
    "¡Una espontánea, no os mováis en media hora!",
    "¡Para el periódico de la mañana, que es el único que hay!",
    "¡Esta la cuelgo en la taberna!",
    "¡Mi señor, así, como si supierais gobernar!",
    "¡Una de equipo! Yo soy el equipo.",
    "¡Para el expediente de ascenso!",
    "¡Que conste que hoy habéis venido a trabajar!",
    "¡Mi señor, menos ojos rojos, que sale movida!",
    "¡Una para el museo, sección de cosas que dan miedo!",
    "¡Para los elfos, para que rabien!",
    "¡Esta es para la felicitación de las fiestas oscuras!",
    "¡Mi señor, un gesto amable! Vale, era mucho pedir.",
    "¡Una para el concurso de goblin del mes!",
    "¡Para la portada de «Tiranos de hoy»!",
    "¡Que salga el trono, que costó un dineral!",
    "¡Mi señor, barbilla arriba! Si es que la tenéis ahí dentro.",
    "¡Una de lunes, aunque sea jueves!",
    "¡Para enseñársela a la oposición!",
    "¡Esta va al formulario de fotos obligatorias!",
    "¡Mi señor, quietos todos, hasta el verdugo!",
    "¡Una para el fondo de pantalla de la bola de cristal!",
    "¡Para que los niños se coman la sopa!",
    "¡Mi señor, naturalidad! Como la tenéis ensayada.",
    "¡Esta para el aniversario de la conquista!",
    "¡Una por si mañana no estamos ninguno!",
    "¡Para el libro de familia, que ya os considero un padre!",
    "¡Que se note que la campaña va en serio!",
    "¡Mi señor, otra, que he salido con los ojos cerrados!",
    "¡Una para el tablón de empleado del siglo!",
    "¡Para los enanos, en tamaño pequeño!",
    "¡La última, mi señor! Como las cincuenta y una anteriores.",
  ],
  pregon: [
    "Pido atención a toda la corte, ciudadanos y mi muy malvado Señor Oscuro",
    "Ruego silencio a la corte y a su Reina, ciudadanos de la cola y mi terrible Señor Oscuro",
    "Pido silencio a toda la corte, incluido el verdugo, ciudadanos con formulario y mi muy malvado y muy guapo Señor Oscuro",
    "Pido atención, sin empujar, a la corte entera, ciudadanos y mi perverso Señor Oscuro",
    "Exijo atención a la corte y a su Reina, orcos y aldeanos por igual y mi muy malvado y muy guapo Señor Oscuro",
    "Suplico atención a la corte, sentada o de pie, súbditos que han madrugado y mi espantoso Señor Oscuro",
    "Pido un minuto de atención a toda la corte y sus goblins, ciudadanos y mi oscurísimo Señor Oscuro",
    "Reclamo atención a la ilustrísima corte, ciudadanos con formulario y mi requetemalvado Señor Oscuro",
    "Solicito atención a toda la corte, súbditos de todas las razas y mi perverso Señor Oscuro",
    "Pido atención, sin empujar, a la ilustrísima corte, ciudadanos con formulario y mi requetemalvado Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la corte, por orden de antigüedad, súbditos de todas las razas y mi lúgubre Señor Oscuro",
    "Ruego silencio a toda la corte y sus goblins, orcos y aldeanos por igual y mi terrible Señor Oscuro",
    "Pido silencio a la corte, sentada o de pie, ciudadanos con formulario y mi muy malvado y muy ocupado Señor Oscuro",
    "Exijo atención a la muy noble corte, plebe en general y mi muy malvado y muy guapo Señor Oscuro",
    "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, ciudadanos del reino y mi malvado, pero justo, Señor Oscuro",
    "Pido un minuto de atención a la corte en pleno, orcos y aldeanos por igual y mi perverso Señor Oscuro",
    "Reclamo atención a toda la corte, incluido el verdugo, súbditos de todas las razas y mi terrible Señor Oscuro",
    "Pido silencio a la corte y a su Reina, ciudadanos vivos y muertos y mi maligno Señor Oscuro",
    "Pido, por favor, atención a la corte entera, súbditos que han madrugado y mi siniestro y puntual Señor Oscuro",
    "Suplico atención a la corte y a su Reina, orcos y aldeanos por igual y mi muy malvado y muy ocupado Señor Oscuro",
    "Exijo atención a toda la corte y sus goblins, súbditos con cita y sin ella y mi temible Señor Oscuro, ya despierto",
    "Pido, por favor, atención a la corte y a su Reina, súbditos que han madrugado y mi muy malvado y muy guapo Señor Oscuro",
    "Ruego atención a toda la corte y sus goblins, ciudadanos y mi malvado Señor Oscuro, que ha dormido fatal",
    "Reclamo atención a la corte, sentada o de pie, plebe en general y mi muy malvado y muy guapo Señor Oscuro",
    "Solicito atención a toda la corte que esté despierta, ciudadanos de la cola y mi malvado, pero justo, Señor Oscuro",
    "Imploro atención a toda la corte, ciudadanos con formulario y mi requetemalvado Señor Oscuro",
    "Exijo atención a la corte en pleno, plebe en general y mi oscurísimo Señor Oscuro",
    "Suplico atención a la corte y al músico, que no escucha, súbditos con cita y sin ella y mi muy malvado y muy guapo Señor Oscuro",
    "Exijo atención a la muy noble corte, ciudadanos con formulario y mi siniestro y puntual Señor Oscuro",
    "Pido atención a la corte, por orden de antigüedad, súbditos que han madrugado y mi malvado Señor Oscuro, que ha dormido fatal",
    "Reclamo atención a la corte, sentada o de pie, ciudadanos con formulario y mi lúgubre Señor Oscuro",
    "Pido un minuto de atención a toda la corte, ciudadanos del reino y mi oscurísimo Señor Oscuro",
    "Pido atención, sin empujar, a la corte, por orden de antigüedad, orcos y aldeanos por igual y mi maligno Señor Oscuro",
    "Ruego silencio a toda la corte, incluido el verdugo, súbditos que han madrugado y mi muy malvado Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la muy noble corte, súbditos de todas las razas y mi siniestro y puntual Señor Oscuro",
    "Imploro atención a la ilustrísima corte, súbditos que han madrugado y mi muy malvado Señor Oscuro",
    "Ruego atención a toda la corte, incluido el verdugo, súbditos y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido atención, sin empujar, a la corte, por orden de antigüedad, plebe en general y mi tenebroso Señor Oscuro",
    "Pido, por favor, atención a toda la corte, incluido el verdugo, orcos y aldeanos por igual y mi muy malvado y muy ocupado Señor Oscuro",
    "Pido un minuto de atención a la corte en pleno, ciudadanos vivos y muertos y mi muy malvado y muy guapo Señor Oscuro",
    "Suplico atención a la corte y a su Reina, plebe en general y mi malvadísimo Señor Oscuro",
    "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, ciudadanos del reino y mi siniestro y puntual Señor Oscuro",
    "Pido atención a la corte, sentada o de pie, ciudadanos con formulario y mi oscurísimo Señor Oscuro",
    "Pido, por favor, atención a la corte en pleno, plebe en general y mi perverso Señor Oscuro",
    "Pido atención, sin empujar, a la ilustrísima corte, súbditos que han madrugado y mi siniestro y puntual Señor Oscuro",
    "Pido atención a toda la corte y sus goblins, ciudadanos del reino y mi oscurísimo Señor Oscuro",
    "Pido atención, sin empujar, a toda la corte, incluido el verdugo, plebe en general y mi muy malvado y muy ocupado Señor Oscuro",
    "Solicito atención a la corte, sentada o de pie, súbditos de todas las razas y mi oscurísimo Señor Oscuro",
    "Pido, por favor, atención a la corte y a su Reina, ciudadanos vivos y muertos y mi temible Señor Oscuro, ya despierto",
    "Reclamo atención a toda la corte, súbditos que han madrugado y mi espantoso Señor Oscuro",
    "Suplico atención a la ilustrísima corte, ciudadanos vivos y muertos y mi requetemalvado Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la muy noble corte, súbditos con cita y sin ella y mi oscurísimo Señor Oscuro",
    "Pido silencio a toda la corte, súbditos que han madrugado y mi temible Señor Oscuro, ya despierto",
    "Reclamo atención a la corte en pleno, ciudadanos y mi perverso Señor Oscuro",
    "Ruego silencio a toda la corte, súbditos de todas las razas y mi terrible Señor Oscuro",
    "Pido atención, sin empujar, a la corte y a su Reina, ciudadanos del reino y mi siniestro y puntual Señor Oscuro",
    "Ruego silencio a la corte y al músico, que no escucha, ciudadanos con formulario y mi muy malvado Señor Oscuro",
    "Exijo atención a la corte entera, plebe en general y mi malvado, pero justo, Señor Oscuro",
    "Pido atención a la corte, sentada o de pie, súbditos y mi terrible Señor Oscuro",
    "Imploro atención a la corte entera, ciudadanos del reino y mi requetemalvado Señor Oscuro",
    "Pido atención, sin empujar, a toda la corte que esté despierta, orcos y aldeanos por igual y mi maligno Señor Oscuro",
    "Pido un minuto de atención a la corte en pleno, ciudadanos del reino y mi lúgubre Señor Oscuro",
    "Ruego atención a la corte y a su Reina, súbditos y mi temible Señor Oscuro, ya despierto",
    "Pido atención a toda la corte y sus goblins, ciudadanos de la cola y mi muy malvado y muy guapo Señor Oscuro",
    "Pido, por favor, atención a la corte y al músico, que no escucha, ciudadanos del reino y mi lúgubre Señor Oscuro",
    "Reclamo atención a toda la corte, ciudadanos y mi malvadísimo Señor Oscuro",
    "Pido silencio a toda la corte y sus goblins, ciudadanos vivos y muertos y mi tenebroso Señor Oscuro",
    "Pido, por favor, atención a toda la corte, plebe en general y mi siniestro y puntual Señor Oscuro",
    "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, súbditos con cita y sin ella y mi malvadísimo Señor Oscuro",
    "Solicito atención a la corte, por orden de antigüedad, ciudadanos de la cola y mi requetemalvado Señor Oscuro",
    "Pido, por favor, atención a la ilustrísima corte, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido atención, sin empujar, a la corte y a su Reina, súbditos de todas las razas y mi malvadísimo Señor Oscuro",
    "Imploro atención a la muy noble corte, ciudadanos vivos y muertos y mi tenebroso Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la corte, sentada o de pie, ciudadanos del reino y mi siniestro y puntual Señor Oscuro",
    "Exijo atención a la ilustrísima corte, súbditos con cita y sin ella y mi malvadísimo Señor Oscuro",
    "Ruego atención a toda la corte, incluido el verdugo, orcos y aldeanos por igual y mi requetemalvado Señor Oscuro",
    "Pido, por favor, atención a toda la corte y sus goblins, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal",
    "Solicito atención a toda la corte que esté despierta, súbditos de todas las razas y mi maligno Señor Oscuro",
    "Pido, por favor, atención a toda la corte, súbditos y mi temible Señor Oscuro, ya despierto",
    "Ruego atención a la corte en pleno, ciudadanos y mi malvadísimo Señor Oscuro",
    "Pido atención a la ilustrísima corte, súbditos con cita y sin ella y mi malvado Señor Oscuro, el de siempre",
    "Imploro atención a toda la corte, incluido el verdugo, ciudadanos del reino y mi maligno Señor Oscuro",
    "Ruego atención a la corte, por orden de antigüedad, orcos y aldeanos por igual y mi muy malvado y muy ocupado Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la corte, sentada o de pie, súbditos que han madrugado y mi requetemalvado Señor Oscuro",
    "Pido, por favor, atención a la corte y al músico, que no escucha, ciudadanos de la cola y mi temible Señor Oscuro, ya despierto",
    "Suplico atención a la corte entera, súbditos que han madrugado y mi oscurísimo Señor Oscuro",
    "Solicito atención a la ilustrísima corte, súbditos y mi malvado, pero justo, Señor Oscuro",
    "Reclamo atención a la corte, sentada o de pie, súbditos de todas las razas y mi perverso Señor Oscuro",
    "Ruego atención a la ilustrísima corte, plebe en general y mi muy malvado y muy guapo Señor Oscuro",
    "Imploro atención a toda la corte que esté despierta, ciudadanos del reino y mi lúgubre Señor Oscuro",
    "Reclamo atención a toda la corte y sus goblins, ciudadanos vivos y muertos y mi perverso Señor Oscuro",
    "Ruego atención a la corte, sentada o de pie, ciudadanos con formulario y mi muy malvado y muy ocupado Señor Oscuro",
    "Pido un minuto de atención a toda la corte que esté despierta, súbditos de todas las razas y mi siniestro y puntual Señor Oscuro",
    "Pido, por favor, atención a toda la corte y sus goblins, ciudadanos del reino y mi oscurísimo Señor Oscuro",
    "Ruego atención a la corte en pleno, ciudadanos con formulario y mi lúgubre Señor Oscuro",
    "Solicito atención a toda la corte y sus goblins, ciudadanos y mi siniestro y puntual Señor Oscuro",
    "Pido atención a la corte, sentada o de pie, súbditos con cita y sin ella y mi malvado Señor Oscuro, el de siempre",
    "Exijo atención a la muy noble corte, ciudadanos vivos y muertos y mi requetemalvado Señor Oscuro",
    "Pido un minuto de atención a toda la corte y sus goblins, súbditos que han madrugado y mi muy malvado y muy guapo Señor Oscuro",
    "Imploro atención a la corte y al músico, que no escucha, plebe en general y mi temible Señor Oscuro, ya despierto",
    "Pido, por favor, atención a la ilustrísima corte, súbditos y mi requetemalvado Señor Oscuro",
    "Imploro atención a la corte entera, ciudadanos del reino y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido, por favor, atención a toda la corte y sus goblins, súbditos de todas las razas y mi lúgubre Señor Oscuro",
    "Pido silencio a toda la corte, súbditos que han madrugado y mi malvado Señor Oscuro, el de siempre",
    "Pido atención, sin empujar, a la corte y a su Reina, orcos y aldeanos por igual y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido un minuto de atención a la ilustrísima corte, súbditos que han madrugado y mi maligno Señor Oscuro",
    "Ruego atención a la corte y al músico, que no escucha, ciudadanos con formulario y mi malvadísimo Señor Oscuro",
    "Solicito atención a la corte entera, súbditos que han madrugado y mi malvado, pero justo, Señor Oscuro",
    "Ruego atención a la corte en pleno, súbditos con cita y sin ella y mi espantoso Señor Oscuro",
    "Imploro atención a la corte, sentada o de pie, plebe en general y mi malvado, pero justo, Señor Oscuro",
    "Pido silencio a la corte entera, súbditos y mi siniestro y puntual Señor Oscuro",
    "Ruego silencio a la corte en pleno, ciudadanos con formulario y mi lúgubre Señor Oscuro",
    "Reclamo atención a toda la corte y sus goblins, ciudadanos y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido atención, con sello y por duplicado, a la corte, sentada o de pie, súbditos con cita y sin ella y mi maligno Señor Oscuro",
    "Reclamo atención a la corte y a su Reina, súbditos que han madrugado y mi muy malvado y muy guapo Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la corte en pleno, ciudadanos del reino y mi siniestro y puntual Señor Oscuro",
    "Suplico atención a toda la corte que esté despierta, ciudadanos y mi maligno Señor Oscuro",
    "Ruego silencio a toda la corte, orcos y aldeanos por igual y mi lúgubre Señor Oscuro",
    "Pido atención, con sello y por duplicado, a toda la corte que esté despierta, ciudadanos del reino y mi espantoso Señor Oscuro",
    "Exijo atención a la corte, sentada o de pie, plebe en general y mi oscurísimo Señor Oscuro",
    "Pido, por favor, atención a la corte entera, súbditos con cita y sin ella y mi tenebroso Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la ilustrísima corte, plebe en general y mi siniestro y puntual Señor Oscuro",
    "Ruego atención a la corte y al músico, que no escucha, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal",
    "Reclamo atención a toda la corte que esté despierta, súbditos y mi malvado Señor Oscuro, el de siempre",
    "Imploro atención a la corte, sentada o de pie, plebe en general y mi muy malvado Señor Oscuro",
    "Exijo atención a la corte en pleno, orcos y aldeanos por igual y mi lúgubre Señor Oscuro",
    "Pido, por favor, atención a toda la corte y sus goblins, ciudadanos del reino y mi malvado, pero justo, Señor Oscuro",
    "Exijo atención a la corte y al músico, que no escucha, ciudadanos con formulario y mi maligno Señor Oscuro",
    "Pido atención a la muy noble corte, ciudadanos y mi muy malvado y muy guapo Señor Oscuro",
    "Pido, por favor, atención a la corte en pleno, ciudadanos de la cola y mi temible Señor Oscuro, ya despierto",
    "Suplico atención a la corte entera, súbditos que han madrugado y mi malvadísimo Señor Oscuro",
    "Pido, por favor, atención a toda la corte que esté despierta, súbditos y mi requetemalvado Señor Oscuro",
    "Pido un minuto de atención a la corte, sentada o de pie, plebe en general y mi muy malvado y muy guapo Señor Oscuro",
    "Solicito atención a la corte, por orden de antigüedad, ciudadanos del reino y mi malvado Señor Oscuro, el de siempre",
    "Reclamo atención a la ilustrísima corte, súbditos con cita y sin ella y mi temible Señor Oscuro, ya despierto",
    "Suplico atención a la corte en pleno, plebe en general y mi oscurísimo Señor Oscuro",
    "Pido atención a la corte entera, súbditos con cita y sin ella y mi siniestro y puntual Señor Oscuro",
    "Reclamo atención a la corte y al músico, que no escucha, orcos y aldeanos por igual y mi malvado Señor Oscuro, el de siempre",
    "Solicito atención a la corte y a su Reina, ciudadanos con formulario y mi maligno Señor Oscuro",
    "Reclamo atención a toda la corte y sus goblins, súbditos y mi malvadísimo Señor Oscuro",
    "Pido atención a toda la corte, incluido el verdugo, ciudadanos con formulario y mi perverso Señor Oscuro",
    "Exijo atención a toda la corte y sus goblins, súbditos que han madrugado y mi malvadísimo Señor Oscuro",
    "Pido silencio a la corte entera, ciudadanos del reino y mi muy malvado y muy ocupado Señor Oscuro",
    "Ruego silencio a toda la corte que esté despierta, orcos y aldeanos por igual y mi requetemalvado Señor Oscuro",
    "Pido atención a la corte, sentada o de pie, súbditos con cita y sin ella y mi malvado, pero justo, Señor Oscuro",
    "Pido, por favor, atención a la muy noble corte, ciudadanos y mi muy malvado y muy ocupado Señor Oscuro",
    "Ruego silencio a la corte, sentada o de pie, orcos y aldeanos por igual y mi malvado Señor Oscuro, el de siempre",
    "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, ciudadanos con formulario y mi muy malvado y muy ocupado Señor Oscuro",
    "Pido silencio a la corte y a su Reina, plebe en general y mi tenebroso Señor Oscuro",
    "Solicito atención a la corte, por orden de antigüedad, ciudadanos del reino y mi oscurísimo Señor Oscuro",
    "Ruego atención a toda la corte, incluido el verdugo, ciudadanos vivos y muertos y mi temible Señor Oscuro, ya despierto",
    "Pido atención, sin empujar, a la corte en pleno, ciudadanos y mi lúgubre Señor Oscuro",
    "Exijo atención a la corte y a su Reina, súbditos y mi requetemalvado Señor Oscuro",
    "Suplico atención a la corte y al músico, que no escucha, ciudadanos vivos y muertos y mi malvadísimo Señor Oscuro",
    "Exijo atención a la corte y a su Reina, súbditos de todas las razas y mi muy malvado Señor Oscuro",
    "Pido atención a toda la corte, orcos y aldeanos por igual y mi malvado, pero justo, Señor Oscuro",
    "Exijo atención a la ilustrísima corte, plebe en general y mi terrible Señor Oscuro",
    "Pido atención, sin empujar, a toda la corte, incluido el verdugo, súbditos de todas las razas y mi malvado, pero justo, Señor Oscuro",
    "Ruego silencio a la muy noble corte, súbditos con cita y sin ella y mi maligno Señor Oscuro",
    "Pido, por favor, atención a la corte, por orden de antigüedad, ciudadanos con formulario y mi muy malvado y muy guapo Señor Oscuro",
    "Suplico atención a toda la corte y sus goblins, súbditos que han madrugado y mi siniestro y puntual Señor Oscuro",
    "Ruego silencio a la muy noble corte, súbditos con cita y sin ella y mi malvado, pero justo, Señor Oscuro",
    "Exijo atención a toda la corte que esté despierta, orcos y aldeanos por igual y mi muy malvado y muy guapo Señor Oscuro",
    "Reclamo atención a toda la corte, súbditos y mi tenebroso Señor Oscuro",
    "Solicito atención a la corte, sentada o de pie, ciudadanos vivos y muertos y mi oscurísimo Señor Oscuro",
    "Reclamo atención a la corte y a su Reina, ciudadanos del reino y mi muy malvado y muy guapo Señor Oscuro",
    "Pido atención a la corte, por orden de antigüedad, ciudadanos vivos y muertos y mi malvado Señor Oscuro, el de siempre",
    "Solicito atención a la muy noble corte, ciudadanos del reino y mi muy malvado Señor Oscuro",
    "Pido, por favor, atención a toda la corte, plebe en general y mi espantoso Señor Oscuro",
    "Imploro atención a la corte, sentada o de pie, súbditos de todas las razas y mi requetemalvado Señor Oscuro",
    "Pido atención, sin empujar, a la corte y a su Reina, ciudadanos de la cola y mi maligno Señor Oscuro",
    "Solicito atención a toda la corte y sus goblins, ciudadanos con formulario y mi requetemalvado Señor Oscuro",
    "Reclamo atención a la corte entera, ciudadanos del reino y mi maligno Señor Oscuro",
    "Ruego silencio a toda la corte, incluido el verdugo, ciudadanos con formulario y mi requetemalvado Señor Oscuro",
    "Pido atención, sin empujar, a la ilustrísima corte, orcos y aldeanos por igual y mi perverso Señor Oscuro",
    "Pido silencio a toda la corte, incluido el verdugo, ciudadanos con formulario y mi malvado, pero justo, Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la corte, sentada o de pie, ciudadanos y mi requetemalvado Señor Oscuro",
    "Pido silencio a toda la corte, incluido el verdugo, ciudadanos del reino y mi malvado Señor Oscuro, el de siempre",
    "Ruego atención a la muy noble corte, ciudadanos y mi oscurísimo Señor Oscuro",
    "Pido silencio a toda la corte, incluido el verdugo, ciudadanos de la cola y mi malvado Señor Oscuro, que ha dormido fatal",
    "Reclamo atención a la corte y al músico, que no escucha, súbditos que han madrugado y mi malvado Señor Oscuro, el de siempre",
    "Pido atención a toda la corte, incluido el verdugo, ciudadanos de la cola y mi muy malvado y muy guapo Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la muy noble corte, súbditos de todas las razas y mi malvado Señor Oscuro, el de siempre",
    "Pido un minuto de atención a la corte y a su Reina, súbditos y mi muy malvado y muy ocupado Señor Oscuro",
    "Pido atención a toda la corte, súbditos de todas las razas y mi malvadísimo Señor Oscuro",
    "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, ciudadanos vivos y muertos y mi lúgubre Señor Oscuro",
    "Pido silencio a toda la corte, súbditos de todas las razas y mi malvado Señor Oscuro, que ha dormido fatal",
    "Imploro atención a toda la corte y sus goblins, súbditos y mi muy malvado y muy guapo Señor Oscuro",
    "Pido un minuto de atención a la muy noble corte, súbditos con cita y sin ella y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido silencio a toda la corte que esté despierta, súbditos que han madrugado y mi tenebroso Señor Oscuro",
    "Pido atención a la corte y al músico, que no escucha, súbditos y mi malvado Señor Oscuro, el de siempre",
    "Pido silencio a la corte, por orden de antigüedad, súbditos que han madrugado y mi malvadísimo Señor Oscuro",
    "Pido atención, sin empujar, a la corte entera, ciudadanos vivos y muertos y mi muy malvado Señor Oscuro",
    "Ruego silencio a toda la corte y sus goblins, ciudadanos y mi perverso Señor Oscuro",
    "Imploro atención a la ilustrísima corte, plebe en general y mi temible Señor Oscuro, ya despierto",
    "Pido atención a toda la corte, ciudadanos del reino y mi siniestro y puntual Señor Oscuro",
    "Solicito atención a toda la corte y sus goblins, súbditos con cita y sin ella y mi malvadísimo Señor Oscuro",
    "Imploro atención a la corte y al músico, que no escucha, ciudadanos y mi muy malvado Señor Oscuro",
    "Pido atención, sin empujar, a toda la corte, incluido el verdugo, súbditos y mi perverso Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la ilustrísima corte, ciudadanos con formulario y mi malvado, pero justo, Señor Oscuro",
    "Exijo atención a la corte y a su Reina, ciudadanos y mi siniestro y puntual Señor Oscuro",
    "Pido, por favor, atención a la corte en pleno, orcos y aldeanos por igual y mi tenebroso Señor Oscuro",
    "Pido atención a la corte y al músico, que no escucha, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido, por favor, atención a la corte y a su Reina, súbditos y mi siniestro y puntual Señor Oscuro",
    "Solicito atención a la muy noble corte, ciudadanos con formulario y mi oscurísimo Señor Oscuro",
    "Pido atención a toda la corte que esté despierta, ciudadanos vivos y muertos y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido un minuto de atención a la ilustrísima corte, súbditos con cita y sin ella y mi terrible Señor Oscuro",
    "Imploro atención a la corte y al músico, que no escucha, súbditos de todas las razas y mi malvado Señor Oscuro, el de siempre",
    "Pido, por favor, atención a la corte entera, orcos y aldeanos por igual y mi terrible Señor Oscuro",
    "Pido un minuto de atención a la muy noble corte, súbditos de todas las razas y mi siniestro y puntual Señor Oscuro",
    "Imploro atención a la corte en pleno, súbditos y mi muy malvado y muy ocupado Señor Oscuro",
    "Reclamo atención a la corte y a su Reina, ciudadanos y mi malvadísimo Señor Oscuro",
    "Pido un minuto de atención a toda la corte, incluido el verdugo, orcos y aldeanos por igual y mi malvado Señor Oscuro, el de siempre",
    "Imploro atención a la ilustrísima corte, súbditos y mi muy malvado y muy guapo Señor Oscuro",
    "Pido un minuto de atención a toda la corte y sus goblins, ciudadanos de la cola y mi espantoso Señor Oscuro",
    "Solicito atención a la corte, sentada o de pie, súbditos con cita y sin ella y mi malvadísimo Señor Oscuro",
    "Pido un minuto de atención a toda la corte, incluido el verdugo, súbditos que han madrugado y mi perverso Señor Oscuro",
    "Pido atención a la corte y a su Reina, súbditos de todas las razas y mi terrible Señor Oscuro",
    "Pido atención, sin empujar, a la ilustrísima corte, súbditos y mi malvado, pero justo, Señor Oscuro",
    "Suplico atención a la muy noble corte, súbditos con cita y sin ella y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido silencio a la corte en pleno, ciudadanos vivos y muertos y mi muy malvado y muy guapo Señor Oscuro",
    "Imploro atención a toda la corte que esté despierta, súbditos que han madrugado y mi perverso Señor Oscuro",
    "Pido silencio a toda la corte y sus goblins, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido atención, sin empujar, a toda la corte, incluido el verdugo, súbditos y mi muy malvado Señor Oscuro",
    "Ruego silencio a toda la corte, plebe en general y mi malvadísimo Señor Oscuro",
    "Pido silencio a la corte en pleno, súbditos de todas las razas y mi perverso Señor Oscuro",
    "Reclamo atención a toda la corte, incluido el verdugo, súbditos y mi malvadísimo Señor Oscuro",
    "Pido silencio a la corte y a su Reina, plebe en general y mi temible Señor Oscuro, ya despierto",
    "Solicito atención a toda la corte y sus goblins, súbditos que han madrugado y mi malvado Señor Oscuro, el de siempre",
    "Pido silencio a la corte, sentada o de pie, plebe en general y mi terrible Señor Oscuro",
    "Pido atención a la corte y al músico, que no escucha, ciudadanos del reino y mi malvado Señor Oscuro, el de siempre",
    "Pido atención, con sello y por duplicado, a toda la corte, ciudadanos y mi maligno Señor Oscuro",
    "Imploro atención a toda la corte que esté despierta, ciudadanos vivos y muertos y mi malvado Señor Oscuro, que ha dormido fatal",
    "Solicito atención a la ilustrísima corte, súbditos y mi requetemalvado Señor Oscuro",
    "Ruego atención a toda la corte y sus goblins, ciudadanos de la cola y mi espantoso Señor Oscuro",
    "Suplico atención a la ilustrísima corte, ciudadanos vivos y muertos y mi terrible Señor Oscuro",
    "Pido atención a toda la corte que esté despierta, ciudadanos y mi siniestro y puntual Señor Oscuro",
    "Pido atención, sin empujar, a la corte y al músico, que no escucha, súbditos de todas las razas y mi muy malvado Señor Oscuro",
    "Pido un minuto de atención a la corte, por orden de antigüedad, ciudadanos con formulario y mi muy malvado y muy guapo Señor Oscuro",
    "Suplico atención a la corte en pleno, súbditos que han madrugado y mi terrible Señor Oscuro",
    "Pido silencio a la corte entera, súbditos con cita y sin ella y mi malvado Señor Oscuro, el de siempre",
    "Pido un minuto de atención a toda la corte, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal",
    "Suplico atención a la corte y al músico, que no escucha, orcos y aldeanos por igual y mi perverso Señor Oscuro",
    "Pido un minuto de atención a toda la corte que esté despierta, plebe en general y mi oscurísimo Señor Oscuro",
    "Reclamo atención a la corte y al músico, que no escucha, súbditos con cita y sin ella y mi espantoso Señor Oscuro",
    "Ruego silencio a toda la corte que esté despierta, ciudadanos con formulario y mi temible Señor Oscuro, ya despierto",
    "Solicito atención a la ilustrísima corte, súbditos de todas las razas y mi requetemalvado Señor Oscuro",
    "Ruego silencio a la muy noble corte, ciudadanos vivos y muertos y mi lúgubre Señor Oscuro",
    "Imploro atención a la corte, sentada o de pie, ciudadanos con formulario y mi siniestro y puntual Señor Oscuro",
    "Ruego silencio a la corte en pleno, súbditos que han madrugado y mi muy malvado y muy guapo Señor Oscuro",
    "Pido atención a toda la corte, incluido el verdugo, ciudadanos vivos y muertos y mi oscurísimo Señor Oscuro",
    "Pido atención, sin empujar, a la corte entera, ciudadanos del reino y mi malvadísimo Señor Oscuro",
    "Reclamo atención a toda la corte que esté despierta, súbditos que han madrugado y mi tenebroso Señor Oscuro",
    "Exijo atención a la corte, sentada o de pie, plebe en general y mi temible Señor Oscuro, ya despierto",
    "Solicito atención a toda la corte, súbditos con cita y sin ella y mi muy malvado Señor Oscuro",
    "Pido, por favor, atención a toda la corte y sus goblins, ciudadanos de la cola y mi lúgubre Señor Oscuro",
    "Pido atención a la muy noble corte, ciudadanos y mi espantoso Señor Oscuro",
    "Pido atención, sin empujar, a la corte entera, ciudadanos con formulario y mi malvadísimo Señor Oscuro",
    "Pido, por favor, atención a la muy noble corte, orcos y aldeanos por igual y mi lúgubre Señor Oscuro",
    "Reclamo atención a toda la corte y sus goblins, plebe en general y mi muy malvado Señor Oscuro",
    "Pido silencio a la corte, sentada o de pie, ciudadanos de la cola y mi muy malvado y muy guapo Señor Oscuro",
    "Pido, por favor, atención a la muy noble corte, ciudadanos vivos y muertos y mi malvado, pero justo, Señor Oscuro",
    "Suplico atención a toda la corte, incluido el verdugo, ciudadanos del reino y mi maligno Señor Oscuro",
    "Pido atención, sin empujar, a la corte y a su Reina, plebe en general y mi tenebroso Señor Oscuro",
    "Pido silencio a toda la corte, súbditos de todas las razas y mi temible Señor Oscuro, ya despierto",
    "Exijo atención a la corte en pleno, ciudadanos con formulario y mi tenebroso Señor Oscuro",
    "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, súbditos que han madrugado y mi malvado, pero justo, Señor Oscuro",
    "Suplico atención a la corte y a su Reina, ciudadanos del reino y mi perverso Señor Oscuro",
    "Ruego silencio a la corte entera, orcos y aldeanos por igual y mi espantoso Señor Oscuro",
    "Imploro atención a la muy noble corte, ciudadanos y mi muy malvado y muy guapo Señor Oscuro",
    "Ruego atención a toda la corte, incluido el verdugo, súbditos con cita y sin ella y mi temible Señor Oscuro, ya despierto",
    "Pido, por favor, atención a la muy noble corte, plebe en general y mi requetemalvado Señor Oscuro",
    "Suplico atención a la corte y a su Reina, ciudadanos y mi muy malvado Señor Oscuro",
    "Pido silencio a toda la corte y sus goblins, orcos y aldeanos por igual y mi maligno Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la corte en pleno, súbditos de todas las razas y mi tenebroso Señor Oscuro",
    "Solicito atención a toda la corte que esté despierta, ciudadanos con formulario y mi malvadísimo Señor Oscuro",
    "Pido un minuto de atención a la corte y a su Reina, orcos y aldeanos por igual y mi maligno Señor Oscuro",
    "Pido, por favor, atención a la muy noble corte, ciudadanos con formulario y mi malvado, pero justo, Señor Oscuro",
    "Pido un minuto de atención a la corte, por orden de antigüedad, ciudadanos y mi temible Señor Oscuro, ya despierto",
    "Pido atención, con sello y por duplicado, a la corte y a su Reina, súbditos con cita y sin ella y mi espantoso Señor Oscuro",
    "Solicito atención a la corte en pleno, orcos y aldeanos por igual y mi tenebroso Señor Oscuro",
    "Reclamo atención a toda la corte, súbditos de todas las razas y mi muy malvado y muy guapo Señor Oscuro",
    "Pido silencio a la corte entera, ciudadanos con formulario y mi perverso Señor Oscuro",
    "Pido, por favor, atención a toda la corte y sus goblins, ciudadanos vivos y muertos y mi siniestro y puntual Señor Oscuro",
    "Pido atención, sin empujar, a la corte y a su Reina, plebe en general y mi muy malvado y muy guapo Señor Oscuro",
    "Ruego silencio a la corte en pleno, orcos y aldeanos por igual y mi maligno Señor Oscuro",
    "Pido atención a la ilustrísima corte, ciudadanos del reino y mi perverso Señor Oscuro",
    "Pido silencio a la corte, por orden de antigüedad, ciudadanos de la cola y mi muy malvado y muy guapo Señor Oscuro",
    "Pido atención, sin empujar, a la muy noble corte, ciudadanos y mi siniestro y puntual Señor Oscuro",
    "Imploro atención a toda la corte y sus goblins, ciudadanos con formulario y mi lúgubre Señor Oscuro",
    "Exijo atención a toda la corte, plebe en general y mi oscurísimo Señor Oscuro",
    "Suplico atención a toda la corte, incluido el verdugo, ciudadanos de la cola y mi muy malvado Señor Oscuro",
    "Solicito atención a la corte y al músico, que no escucha, orcos y aldeanos por igual y mi tenebroso Señor Oscuro",
    "Exijo atención a la ilustrísima corte, ciudadanos de la cola y mi terrible Señor Oscuro",
    "Ruego silencio a toda la corte y sus goblins, ciudadanos y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido atención a toda la corte, súbditos con cita y sin ella y mi siniestro y puntual Señor Oscuro",
    "Ruego silencio a la corte, sentada o de pie, súbditos y mi requetemalvado Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la corte y al músico, que no escucha, súbditos de todas las razas y mi muy malvado y muy guapo Señor Oscuro",
    "Pido silencio a la muy noble corte, orcos y aldeanos por igual y mi terrible Señor Oscuro",
    "Pido atención, con sello y por duplicado, a toda la corte que esté despierta, súbditos y mi maligno Señor Oscuro",
    "Ruego atención a toda la corte, ciudadanos con formulario y mi perverso Señor Oscuro",
    "Imploro atención a la corte y al músico, que no escucha, plebe en general y mi terrible Señor Oscuro",
    "Exijo atención a toda la corte que esté despierta, súbditos de todas las razas y mi requetemalvado Señor Oscuro",
    "Pido silencio a la corte y a su Reina, ciudadanos con formulario y mi malvado Señor Oscuro, el de siempre",
    "Reclamo atención a la corte entera, ciudadanos vivos y muertos y mi terrible Señor Oscuro",
    "Solicito atención a toda la corte que esté despierta, ciudadanos y mi siniestro y puntual Señor Oscuro",
    "Suplico atención a toda la corte y sus goblins, orcos y aldeanos por igual y mi tenebroso Señor Oscuro",
    "Pido un minuto de atención a la ilustrísima corte, plebe en general y mi malvadísimo Señor Oscuro",
    "Reclamo atención a la corte, por orden de antigüedad, ciudadanos con formulario y mi malvado Señor Oscuro, el de siempre",
    "Exijo atención a toda la corte, incluido el verdugo, súbditos y mi oscurísimo Señor Oscuro",
    "Pido atención, sin empujar, a toda la corte que esté despierta, súbditos con cita y sin ella y mi maligno Señor Oscuro",
    "Ruego silencio a la corte, sentada o de pie, ciudadanos con formulario y mi temible Señor Oscuro, ya despierto",
    "Imploro atención a la corte, por orden de antigüedad, ciudadanos del reino y mi lúgubre Señor Oscuro",
    "Pido atención, sin empujar, a toda la corte y sus goblins, súbditos con cita y sin ella y mi malvadísimo Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la muy noble corte, ciudadanos y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido silencio a toda la corte y sus goblins, súbditos con cita y sin ella y mi requetemalvado Señor Oscuro",
    "Exijo atención a la corte y a su Reina, plebe en general y mi espantoso Señor Oscuro",
    "Reclamo atención a toda la corte, incluido el verdugo, orcos y aldeanos por igual y mi tenebroso Señor Oscuro",
    "Pido atención a la corte, sentada o de pie, ciudadanos y mi malvadísimo Señor Oscuro",
    "Pido silencio a la corte y al músico, que no escucha, ciudadanos de la cola y mi siniestro y puntual Señor Oscuro",
    "Suplico atención a la corte, sentada o de pie, ciudadanos del reino y mi malvadísimo Señor Oscuro",
    "Pido un minuto de atención a toda la corte, súbditos que han madrugado y mi oscurísimo Señor Oscuro",
    "Ruego atención a la corte, sentada o de pie, orcos y aldeanos por igual y mi tenebroso Señor Oscuro",
    "Pido atención a toda la corte y sus goblins, plebe en general y mi muy malvado y muy guapo Señor Oscuro",
    "Ruego atención a la corte, por orden de antigüedad, ciudadanos del reino y mi oscurísimo Señor Oscuro",
    "Pido silencio a la ilustrísima corte, súbditos de todas las razas y mi temible Señor Oscuro, ya despierto",
    "Pido atención, sin empujar, a toda la corte, orcos y aldeanos por igual y mi maligno Señor Oscuro",
    "Pido, por favor, atención a la ilustrísima corte, ciudadanos vivos y muertos y mi oscurísimo Señor Oscuro",
    "Pido atención a toda la corte que esté despierta, plebe en general y mi tenebroso Señor Oscuro",
    "Ruego silencio a toda la corte y sus goblins, ciudadanos de la cola y mi requetemalvado Señor Oscuro",
    "Ruego atención a toda la corte, súbditos con cita y sin ella y mi temible Señor Oscuro, ya despierto",
    "Exijo atención a la corte en pleno, súbditos que han madrugado y mi perverso Señor Oscuro",
    "Pido silencio a toda la corte, incluido el verdugo, súbditos con cita y sin ella y mi siniestro y puntual Señor Oscuro",
    "Reclamo atención a la muy noble corte, ciudadanos del reino y mi malvado Señor Oscuro, el de siempre",
    "Ruego atención a la corte entera, súbditos que han madrugado y mi requetemalvado Señor Oscuro",
    "Pido, por favor, atención a la corte, por orden de antigüedad, ciudadanos vivos y muertos y mi lúgubre Señor Oscuro",
    "Pido silencio a la corte, sentada o de pie, ciudadanos con formulario y mi maligno Señor Oscuro",
    "Exijo atención a la corte y al músico, que no escucha, súbditos con cita y sin ella y mi requetemalvado Señor Oscuro",
    "Pido atención a toda la corte, plebe en general y mi espantoso Señor Oscuro",
    "Exijo atención a toda la corte y sus goblins, súbditos con cita y sin ella y mi perverso Señor Oscuro",
    "Pido silencio a la corte, por orden de antigüedad, súbditos y mi malvado, pero justo, Señor Oscuro",
    "Pido atención, sin empujar, a la corte, sentada o de pie, ciudadanos y mi malvado Señor Oscuro, el de siempre",
    "Pido un minuto de atención a toda la corte, incluido el verdugo, ciudadanos vivos y muertos y mi espantoso Señor Oscuro",
    "Pido atención, sin empujar, a la corte, por orden de antigüedad, ciudadanos y mi lúgubre Señor Oscuro",
    "Pido atención, con sello y por duplicado, a toda la corte que esté despierta, plebe en general y mi requetemalvado Señor Oscuro",
    "Pido atención, sin empujar, a la ilustrísima corte, súbditos que han madrugado y mi muy malvado y muy guapo Señor Oscuro",
    "Ruego atención a toda la corte que esté despierta, súbditos y mi malvado, pero justo, Señor Oscuro",
    "Exijo atención a la corte y a su Reina, orcos y aldeanos por igual y mi oscurísimo Señor Oscuro",
    "Pido silencio a toda la corte, incluido el verdugo, súbditos y mi muy malvado y muy ocupado Señor Oscuro",
    "Ruego atención a la muy noble corte, ciudadanos con formulario y mi tenebroso Señor Oscuro",
    "Imploro atención a toda la corte y sus goblins, ciudadanos del reino y mi requetemalvado Señor Oscuro",
    "Pido silencio a la muy noble corte, plebe en general y mi temible Señor Oscuro, ya despierto",
    "Ruego atención a toda la corte, ciudadanos y mi muy malvado y muy guapo Señor Oscuro",
    "Ruego silencio a la muy noble corte, orcos y aldeanos por igual y mi malvado Señor Oscuro, el de siempre",
    "Pido atención, sin empujar, a la corte y al músico, que no escucha, súbditos y mi malvado Señor Oscuro, que ha dormido fatal",
    "Ruego atención a la ilustrísima corte, ciudadanos vivos y muertos y mi muy malvado y muy guapo Señor Oscuro",
    "Pido atención, con sello y por duplicado, a toda la corte que esté despierta, plebe en general y mi malvado Señor Oscuro, que ha dormido fatal",
    "Pido un minuto de atención a la muy noble corte, ciudadanos de la cola y mi temible Señor Oscuro, ya despierto",
    "Pido atención, sin empujar, a la corte y a su Reina, súbditos de todas las razas y mi perverso Señor Oscuro",
    "Pido atención a toda la corte que esté despierta, súbditos con cita y sin ella y mi malvado Señor Oscuro, el de siempre",
    "Suplico atención a la corte y al músico, que no escucha, orcos y aldeanos por igual y mi malvado, pero justo, Señor Oscuro",
    "Reclamo atención a la corte entera, ciudadanos de la cola y mi siniestro y puntual Señor Oscuro",
    "Pido atención, con sello y por duplicado, a la muy noble corte, súbditos de todas las razas y mi muy malvado y muy ocupado Señor Oscuro",
    "Pido atención a toda la corte, incluido el verdugo, orcos y aldeanos por igual y mi perverso Señor Oscuro",
    "Pido, por favor, atención a la muy noble corte, súbditos de todas las razas y mi muy malvado y muy guapo Señor Oscuro",
    "¡Oíd, oíd! Hoy queda prohibido oír. Ya podéis dejarlo."
  ],
  // Lo que dice el pregonero cada mañana tras la trompeta (usuario, 03-12-2026): «hoyEs» ({hoy}: el día, con voz para
  // cada uno de los 365), la llamada del día (pregon) y «anuncia»; luego lee el edicto. El día 1, en vez de la llamada,
  // la bienvenida, delante de todo. Pasadas las elecciones, «hoyMandato» (sin voz).
  bienvenida: ["¡Buenos días a la corte, súbditos y sabandijas!",
               "¡Bienvenidos al oscuro reinado del nuevo señor de estas tierras!",
               "Pasen y sufran la benevolencia de nuestro lord, el que no fue elegido."],
  hoyEs: "Hoy es el día {hoy} de 365 días para las elecciones.",
  hoyMandato: "Hoy es el día {dia} de vuestro mandato.",
  anuncia: "El edicto de hoy es:",
  // el escriba, en voz alta, al acabarse el día: a medianoche (se cortan las audiencias; las que quedan pasan a
  // mañana) o despachados todos
  medianoche: ["Las doce de la noche, mi señor. Se acabaron las audiencias"],
  cena: ["Fin de las audiencias por hoy. ¡Todos a cenar!"],
  despedida: ["Que tengáis pesadillas bonitas, mi señor", "Buenas noches, Vuestra Oscuridad. No os mordáis la capa", "Mañana más, mi señor. Por desgracia", "Apago la vela del tintero. Hasta mañana"],
},

// PORTADA: en el menú principal, el escriba de la mesa de primer plano le pide al Señor Oscuro, cada poco, que firme
// un formulario de nombre inventado (usuario, 03-12-2026). Sale en un bocadillo: «Firme el formulario {nombre}».
portada: ["27-B bis", "4-Z para respirar en la sala", "B-52 de quejas por las quejas", "X-1 para pedir formularios", "13-Ñ",
  "88-Q de permiso para dormir", "7-G de vacas que opinan", "W-0, en blanco", "1-A, el primero de todos", "666-B, copia del alma",
  "Z-Z-Z de siesta oficial", "P-1 de pedir perdón", "T-0 de tocar el trono", "F-5 de firmar formularios", "R-2 para rellenar el R-1",
  "S-0-S de socorro", "C-4 de catapultas", "V-8 de verdugo suplente", "M-7 de mirar mal", "Q-Q de dudas varias",
  "H-2O de beber agua", "3-M de mazmorra con vistas", "D-20 de echarlo a suertes", "L-0-L de risas autorizadas"],

// DESCANSOS (usuario, 03-12-2026: «que los miembros de la corte, de vez en cuando, salgan de escena diciendo "voy a
// tomar algo", "salgo a fumar"…»). Cada pocas peticiones uno de la corte dice una de «sale» (las suyas o las de
// «todos») y se va por su puerta; a las pocas vuelve y, a veces, dice una de «vuelve». Sin «Mi señor»: hablan para la
// sala, así que van en bocadillo sin voz grabada (la Reina sí tiene voz: tools/voz_reina.py). «todos» no vale para la
// Reina ni para el guardia, que hablan a su manera (en mayúsculas).
descanso: {
  sale: {
    todos: ["Voy a tomar algo. Que nadie toque mi silla", "Salgo a fumar. No fumo, pero el descanso es el mismo",
      "Cinco minutos de descanso. Lo dice el convenio", "Voy al baño. Si pregunta alguien, estoy en una reunión",
      "Bajo a por un café. ¿Alguien quiere uno? ¿Con murciélago?", "Voy a estirar las piernas. Las dos",
      "Salgo un momento. Si pasa algo, que no pase", "Me voy a por pipas. Esto se está poniendo interesante",
      "Pausa reglamentaria. Formulario 9-P, sellado y todo", "Voy a ver si han llegado los cuervos del correo",
      "Salgo a tomar el aire. Aquí huele a súbdito", "Voy a llamar a mi madre, que se preocupa",
      "Me acerco a la máquina de calaveras. ¿Alguien tiene suelto?", "Me han llamado de Recursos Inhumanos. Ahora vuelvo",
      "Voy a echar la quiniela de ejecuciones. Hoy llevo un pleno", "Voy a fingir que me necesitan en otra sala",
      "Voy a por un vaso de agua. Del foso, que es gratis", "Bajo a la taberna. Es por trabajo, lo juro",
      "Voy a mirar el horóscopo. Ayer decía «fulminación»", "Salgo a ver si llueve sangre. Lo anunciaron para hoy",
      "Voy a echarme una siesta de pie. En el pasillo", "Salgo a fumar. Con este humo, nadie lo nota",
      "Me voy a por un bocadillo. De lo que sobró del banquete. Del año pasado",
      "Voy a dar una vuelta a la torre. Por dentro, que fuera hay dragones"],
    escriba: ["Se me ha acabado la tinta. Voy a por más. O a por un café, lo que encuentre antes",
      "Voy a sacarle punta a la pluma. Y a mi paciencia", "Calambre en la mano de escribir. Voy a sacudirla fuera",
      "Bajo al archivo. Si no vuelvo, buscadme en la letra Z", "Voy a archivar esto. Se archiva solo, pero me gusta mirarlo"],
    politico: ["Voy a hacer unas llamadas. A la puerta. Con los nudillos", "Salgo a darle la mano a alguien. A quien sea, por los votos",
      "Voy a tomar algo con la oposición. Para espiarla, claro", "Voy a hacerme una foto con un niño. Cualquiera me vale",
      "Salgo a desmentir algo. Todavía no sé qué"],
    tesorero: ["Voy a contar las monedas otra vez. Me relaja", "Salgo a tomar algo. Invita el arca. No se lo digáis al arca",
      "Voy al banco. A sentarme en él, que es de piedra y está fresquito", "Voy a esconder un cofre. No miréis adónde",
      "Me voy a cobrarle a un moroso. Vuelvo con el dinero o con su sombrero"],
    abogado: ["Receso de cinco minutos. Lo pido yo, lo concedo yo", "Voy a consultar con mi cliente. Ah, no, que lo fulminaron",
      "Salgo a recurrir algo. Lo que sea, me da igual", "Voy a por un café. Sin protestar. Bueno, protestando un poco"],
    reina: ["VOY A TOMAR ALGO. NO ME ESPERES, QUERIDO", "ME VOY A EMPOLVAR LA NARIZ. Y A CRITICAR A ALGUIEN",
      "SALGO A QUE ME DÉ EL AIRE. AQUÍ HUELE A PLEBE", "VOY A CAMBIARME DE CORONA. ESTA NO PEGA CON EL DÍA",
      "ME HA LLAMADO MI MADRE. SÍ, LA DEL VOLCÁN", "VOY A MIRARME AL ESPEJO, A VER QUÉ OPINA",
      "ME ABURRO. VOY A ABURRIRME A OTRA SALA"],
    guardiaIzq: ["¡VOY AL BAÑO! ¡VIGILAD VOSOTROS!", "¡CAMBIO DE GUARDIA! ¡ME CAMBIO POR NADIE!",
      "¡SALGO A FUMAR! ¡CON EL CASCO PUESTO!", "¡VOY A ENGRASAR LA ARMADURA! ¡CHIRRÍA!",
      "¡VOY A POR UN BOCADILLO! ¡QUE NADIE ASALTE EL TRONO HASTA QUE VUELVA!", "¡ME VOY A HACER LA RONDA! ¡LA RONDA DE CERVEZAS!"],
  },
  vuelve: {
    todos: ["Ya estoy. ¿Me he perdido algo?", "Ya he vuelto. Había cola en la máquina", "Ya estoy aquí. No he tardado nada. Bueno, algo",
      "¿Qué ha pasado aquí? Hay una mancha nueva", "Ya estoy. El café estaba frío. Como mi corazón",
      "Perdón, perdón. Me entretuvo un fantasma", "Ya estoy. Traigo pipas para todos. Para mí, quiero decir",
      "Ya estoy. ¿Quién se ha sentado en mi silla? Está calentita"],
    escriba: ["Ya estoy. He traído tinta. Y un bollo", "Ya estoy. El archivo sigue en su sitio. Por desgracia"],
    politico: ["Ya estoy. Me han votado dos. Uno era yo", "Ya estoy. He desmentido tres cosas y una era verdad"],
    tesorero: ["Ya estoy. Las cuentas siguen cuadrando. De milagro", "Ya estoy. El moroso no estaba. Su sombrero, sí"],
    abogado: ["Se reanuda la sesión. Protesto por el café", "Ya estoy. He perdido otro caso por el camino"],
    reina: ["YA ESTOY, AMOR. ¿HAS FULMINADO A ALGUIEN SIN MÍ?", "YA VOLVÍ. ¿ME HAS ECHADO DE MENOS? DI QUE SÍ",
      "¡QUÉ ABURRIDO ES AHÍ FUERA! COMO AQUÍ, PERO CON VIENTO"],
    guardiaIzq: ["¡YA ESTOY! ¡SIN NOVEDAD! ¡CREO!", "¡DE VUELTA EN MI PUESTO! ¡QUÉ PUESTO TAN BONITO!"],
  },
},

// AMANECER: al quitar el pergamino de la mañana, mientras entran los primeros súbditos, dos de los goblins
// secretarios comentan el día, uno detrás de otro. {dia} es el día de mandato y {faltan} los días que quedan para
// las elecciones.
amanecer: {
  escriba:  ["Pluma mojada y hoja en blanco. Que pasen", "Edicto leído. El que lo incumpla va a mi lista", "Día {dia}. Lo apunto arriba, con buena letra", "Veinte súbditos y un solo tintero. Veremos", "Abrid la puerta: ya se les oye quejarse", "Mi señor, he apuntado vuestro suspiro. Por triplicado."],
  politico: ["Faltan {faltan} días para las elecciones. Sonreíd", "Quedan {faltan} días de campaña. Hoy toca caer bien", "Lo que se sentencie hoy se recordará en las urnas", "Buen edicto. Diré que fue idea de todos", "Hoy conviene no fulminar a nadie que vote. O sea, a nadie", "Vuestra Oscuridad, los esqueletos os apoyan. No tienen lengua para decir lo contrario."],
  teclista: ["¿Hoy toco algo alegre o algo de mazmorra?", "Traigo una melodía nueva. Dura veinte súbditos", "Si hoy hay ejecuciones, toco en menor", "Afinado. Más o menos. Más menos que más"],
  tesorero: ["El arca amanece llena. A ver cuánto dura", "Hoy no se concede nada caro. Es una sugerencia", "He contado las monedas al alba. Están todas. De momento", "Otro día, otro agujero en las cuentas", "Cada edicto gasta un pergamino. Lo apunto en otro pergamino"],
},

// CUENTA: lo que dice el escriba cada cuatro sentencias y cuando el Señor Oscuro pregunta «¿Cuántos quedan?». {n} es el número de
// súbditos que faltan por atender hoy (contando al que está delante). `pocos` es para cuando quedan 2 o 3.
cuenta: {
  quedan: ["Mi señor, quedan {n}", "Mi malignidad, {n}. Los he contado dos veces", "Mi señor, aún quedan {n}. Lo siento", "Vuestra Oscuridad, {n} más y a cenar", "Mi señor, quedan {n}. La cola llega hasta el foso"],
  pocos:  ["Mi señor, solo {n}. Ya huele a cena", "Mi malignidad, quedan {n}. Casi estamos"],
  uno:    ["Mi señor, queda uno", "Mi malignidad, el último. Lo juro por mi pluma"],
},

// RESPUESTAS: lo que le contestan al Señor Oscuro cuando suelta una de sus frases de viva voz (SENOR.sueltas, en
// contenido/senor.js: cada frase lleva la clave de aquí). Al acabar el audio contesta UNO, al azar entre los que estén en la
// sala: [quién, frase]. Quién: escriba · politico · teclista · tesorero · reina · guardias (uno de los dos del trono).
// Los goblins empiezan siempre por el tratamiento («Mi señor», «Mi malignidad», «Vuestra Oscuridad»…) y jamás dicen
// «Majestad». {n} son los súbditos que quedan por atender hoy. Delante de cada clave, lo que dice el Señor Oscuro.
respuestas: {
  // «¿Desde cuándo admitimos a sabandijas en el reino?»
  sabandijas: [["politico", "Mi señor, desde que votan. Fue idea vuestra"], ["escriba", "Mi malignidad, desde el edicto doce. Lo firmasteis"], ["tesorero", "Vuestra Oscuridad, las sabandijas también tributan"]],
  // «¿Alguien ha limpiado el trono esta mañana?»
  limpiado_trono: [["escriba", "Mi señor, yo no. Yo soy de letras"], ["tesorero", "Mi malignidad, despedimos al de la limpieza. Ahorro"], ["guardias", "¡MI SEÑOR, LE TOCABA AL OTRO GUARDIA!"], ["reina", "NO PREGUNTES DE QUÉ, QUERIDO"]],
  // «¿Quién ha dejado entrar a tanta gente?»
  tanta_gente: [["escriba", "Mi señor, vos. Firmasteis «puertas abiertas»"], ["politico", "Mi malignidad, cada uno de esos es un voto"], ["guardias", "¡MI SEÑOR, TRAÍAN TODOS CITA!"]],
  // «¡Recordadme por qué no los matamos a todos!»
  matamos_a_todos: [["tesorero", "Mi malignidad, porque los muertos no pagan impuestos"], ["politico", "Mi señor, porque los muertos no votan. Aún"], ["escriba", "Mi tenebroso señor, serían demasiadas actas de defunción"]],
  // «Este trono no se inventó para estar cómodo.»
  trono_incomodo: [["tesorero", "Mi señor, un cojín no entra en el presupuesto"], ["escriba", "Mi malignidad, son calaveras. No dan más de sí"], ["reina", "EL MÍO ES COMODÍSIMO. LO ELEGÍ YO"]],
  // «¿Falta mucho para la cena?»
  la_cena: [["escriba", "Mi señor, faltan {n} súbditos. Y luego, la cena"], ["tesorero", "Mi malignidad, hoy hay sopa. Es lo que da el arca"], ["reina", "CENARÁS CUANDO ACABES CON TODOS, AMOR"]],
  // «En mis tiempos el pueblo temblaba. Ahora rellena formularios.»
  formularios: [["escriba", "Mi señor, tiemblan igual. Mirad qué letra traen"], ["politico", "Mi malignidad, el formulario asusta más que la maza"], ["tesorero", "Vuestra Oscuridad, cada formulario lleva tasa. Cobramos"]],
  // «Que alguien abra una ventana, huele a aldeano.»
  huele_a_aldeano: [["escriba", "Mi señor, las ventanas las tapiasteis en el último asedio"], ["teclista", "Mi malignidad, yo creía que era el político"], ["guardias", "¡MI SEÑOR, LA TORRE NO TIENE VENTANAS!"]],
  // «¿Conquisté el reino para esto?»
  para_esto: [["politico", "Mi señor, conquistar es fácil. Lo difícil es gobernar"], ["escriba", "Mi malignidad, para esto y para {n} más"], ["reina", "TE DIJE QUE CONQUISTARAS UNO MÁS PEQUEÑO"]],
  // «¿A quién hay que fulminar para que me traigan vino?»
  vino: [["tesorero", "Mi señor, a nadie. El vino viene de camino. Andando"], ["teclista", "Mi malignidad, a mí no, por favor. Os toco algo para brindar"], ["guardias", "¡MI SEÑOR, AL COPERO YA LO FULMINASTEIS AYER!"]],
  // «El siguiente que me llame Majestad va a la mazmorra.»
  majestad: [["politico", "Mi señor, ¿y «Alteza»? Pregunto por un amigo"], ["escriba", "Mi malignidad, apuntado: «Majestad», mazmorra"], ["guardias", "¡MI SEÑOR, YA HAY CELDA PREPARADA!"]],
  // «Yo quería ser un tirano, no un funcionario.»
  tirano_funcionario: [["politico", "Mi señor, hoy en día viene a ser lo mismo"], ["escriba", "Mi malignidad, el funcionario soy yo. Vos firmáis"], ["tesorero", "Vuestra Oscuridad, el funcionario al menos cobra"]],
  // «¿Alguien sabe dónde he puesto mi capa buena?»
  capa_buena: [["escriba", "Mi señor, la lleváis puesta"], ["tesorero", "Mi malignidad, la empeñamos. Era algo temporal"], ["reina", "EN LA TINTORERÍA. TENÍA SANGRE. DE OTRO"]],
  // «Hoy me he levantado magnánimo. ¡Se me pasará!»
  magnanimo: [["politico", "Mi señor, aguantad así hasta las elecciones"], ["tesorero", "Mi malignidad, que se os pase pronto: sale caro"], ["escriba", "Vuestra Oscuridad, lo apunto por si no se repite"]],
  // «Escriba, apunta: mañana no viene nadie.»
  manana_nadie: [["escriba", "Mi señor, apuntado. Vendrán igual"], ["escriba", "Mi malignidad, eso mismo apunté ayer"], ["escriba", "Vuestra Oscuridad, lo apunto. No servirá de nada"]],
  // «¿Por qué todos empiezan con "Oh, Señor Oscuro"?»
  oh_senor_oscuro: [["escriba", "Mi señor, lo pone el formulario. Casilla uno"], ["politico", "Mi malignidad, probaron «Eh, tú» y acabó mal"], ["teclista", "Mi señor, porque «Oh» afina mejor que «Eh»"]],
  // «Me duele el yelmo.»
  duele_el_yelmo: [["escriba", "Mi señor, eso es la cabeza. El yelmo no duele"], ["teclista", "Mi malignidad, ¿toco más bajito?"], ["reina", "PUES QUÍTATELO, AMOR. AH, NO, QUE NO SALE"]],
  // «Que conste que yo avisé de que gobernar era aburrido.»
  gobernar_aburrido: [["escriba", "Mi señor, consta. Folio tres, con buena letra"], ["politico", "Mi malignidad, aburrido, pero vitalicio. Si ganamos"], ["teclista", "Mi señor, para eso estoy yo. ¿Otra pieza?"]],
  // «¿Seguro que no se puede hacer esto por carta?»
  por_carta: [["escriba", "Mi señor, las cartas tendría que leerlas yo"], ["tesorero", "Mi malignidad, cada carta es un cuervo. Sale caro"], ["politico", "Vuestra Oscuridad, al votante le gusta veros el yelmo"]],
  // «El mal no descansa. Y por lo visto yo tampoco.»
  el_mal_no_descansa: [["escriba", "Mi señor, el mal no tiene vacaciones. Lo miré"], ["tesorero", "Mi malignidad, descansar no da monedas. Seguid"], ["reina", "DESCANSARÁS CUANDO SEAS UN ESPECTRO, QUERIDO"]],
  // «A ver, el siguiente, que se me enfría la sopa.»
  la_sopa: [["tesorero", "Mi señor, la sopa fría alimenta igual y ahorra leña"], ["escriba", "Mi malignidad, quedan {n} súbditos y una sopa"], ["guardias", "¡MI SEÑOR, YA PASA EL SIGUIENTE!"]],
  // «No recuerdo haber prometido audiencias diarias.»
  audiencias_diarias: [["politico", "Mi señor, lo prometí yo en vuestro nombre. Campaña"], ["escriba", "Mi malignidad, lo firmasteis. Sin leerlo, como todo"], ["reina", "LO PROMETISTE EN LA BODA. YO LO OÍ"]],
  // «Si vuelvo a oír la palabra "vaca", arraso una aldea.»
  vaca: [["escriba", "Mi señor, ¿y «res»? Lo pregunto por el registro"], ["tesorero", "Mi malignidad, arrasar aldeas baja la recaudación"], ["politico", "Mi señor, lo llamaremos «incidente bovino»"]],
  // «¿Desde cuándo los esqueletos tienen quejas?»
  esqueletos_quejas: [["politico", "Mi señor, desde que tienen gremio. Y abogado"], ["escriba", "Mi malignidad, desde que aprendieron a escribir"], ["tesorero", "Vuestra Oscuridad, al menos no piden de comer"]],
  // «Reina mía, no me mires así.»
  reina_mia: [["reina", "TE MIRO COMO ME DA LA GANA, CARI"], ["reina", "NO TE MIRO A TI. MIRO LA COLA QUE QUEDA"], ["reina", "ASÍ MIRABA MI MADRE. Y CONQUISTÓ TRES REINOS"]],
  // «Tengo un ejército de sombras y me paso el día sellando papeles.»
  ejercito_de_sombras: [["escriba", "Mi señor, las sombras no saben sellar. Se probó"], ["tesorero", "Mi malignidad, las sombras al menos no cobran"], ["guardias", "¡MI SEÑOR, LAS SOMBRAS ESTÁN DE PERMISO!"]],
  // «¿Quién ha tocado mi maza?»
  mi_maza: [["guardias", "¡MI SEÑOR, YO NO! ¡HA SIDO EL OTRO!"], ["teclista", "Mi malignidad, solo la usé de metrónomo"], ["escriba", "Mi señor, la limpié yo. Tenía… restos"]],
  // «Echo de menos las guerras. Eran más cortas.»
  las_guerras: [["tesorero", "Mi señor, y más caras. Mucho más caras"], ["politico", "Mi malignidad, una guerra antes de votar siempre ayuda"], ["guardias", "¡MI SEÑOR, CUANDO QUERÁIS, INVADIMOS ALGO!"]],
  // «¡Guardias, más firmes! Que parezca que mando.»
  guardias_firmes: [["guardias", "¡MÁS FIRMES, MI SEÑOR!"], ["guardias", "¡FIRMÍSIMOS, MI SEÑOR!"], ["guardias", "¡MANDÁIS, MI SEÑOR! ¡SE NOTA!"]],
  // «Trescientos años de terror para acabar oyendo problemas de lindes.»
  lindes: [["escriba", "Mi señor, los de lindes son cuatro de cada diez"], ["politico", "Mi malignidad, el linde es el terror del campo"], ["tesorero", "Mi señor, cada linde paga tasa. Dejadlos reñir"]],
  // «Otro día sin que nadie intente derrocarme. ¡Qué desilusión!»
  derrocarme: [["politico", "Mi señor, paciencia. Las elecciones ya llegan"], ["escriba", "Mi malignidad, hay lista de espera. Va despacio"], ["guardias", "¡MI SEÑOR, SI QUERÉIS, LO INTENTAMOS NOSOTROS!"], ["reina", "NO ME DES IDEAS, AMOR"]],
  // «¡Que pase el siguiente! Despacio. Sin prisa ninguna.»
  sin_prisa: [["escriba", "Mi señor, despacio vienen. Quedan {n}"], ["teclista", "Mi malignidad, les pongo una marcha lenta"], ["guardias", "¡MI SEÑOR, YA PASA! ¡DESPACITO!"]],
  // «¿Quién se ha bebido mi poción de la eternidad? Estaba en la despensa.»
  pocion: [["escriba", "Mi señor, yo creí que era zumo"], ["tesorero", "Mi malignidad, la vendí. Daban muy buen precio"], ["politico", "Vuestra Oscuridad, la repartí en campaña. Arrasamos"]],
  // «¿Alguien ha dado de comer al dragón?»
  dragon: [["escriba", "Mi señor, le dimos al recaudador. Cuenta como comida"], ["tesorero", "Mi malignidad, el dragón come más que la corte entera"], ["politico", "Vuestra Oscuridad, lo alimenta el pueblo. Voluntariamente"]],
  // «Me duele la mano de tanto firmar.»
  firmar: [["escriba", "Mi señor, y solo es la primera página"], ["politico", "Mi malignidad, una firma vuestra vale más que mil votos"], ["tesorero", "Vuestra Oscuridad, firmad con menos tinta. Es cara"]],
  // «Construí la torre más alta del reino y subo andando.»
  torre_alta: [["tesorero", "Mi señor, las escaleras no piden sueldo"], ["escriba", "Mi malignidad, son seiscientos escalones. Los conté"], ["politico", "Vuestra Oscuridad, al pueblo le gusta veros sudar"]],
  // «Según la profecía, a estas horas yo ya dominaba el mundo.»
  profecia: [["escriba", "Mi señor, la profecía tenía erratas. La copié yo"], ["politico", "Mi malignidad, el mundo lo dejamos para el segundo mandato"], ["tesorero", "Vuestra Oscuridad, el mundo sale carísimo"]],
  // «¿No venía hoy un héroe a matarme? Me había arreglado.»
  heroe: [["escriba", "Mi señor, ha pedido cita. Para dentro de un año"], ["politico", "Mi malignidad, los héroes ya no salen en las encuestas"], ["teclista", "Mi señor, le tenía preparada una música épica"]],
  // «Llevo semanas sin practicar mi risa malvada.»
  risa_malvada: [["teclista", "Mi señor, yo os acompaño. ¿En re menor?"], ["escriba", "Mi malignidad, apunto «risa» en vuestra agenda"], ["politico", "Vuestra Oscuridad, mejor no. Baja la intención de voto"]],
  // «Mi capa arrastra todo lo que pisa. Hoy, un mediano.»
  capa_arrastra: [["escriba", "Mi señor, ya lo hemos devuelto a su aldea"], ["tesorero", "Mi malignidad, el mediano reclama daños"], ["politico", "Vuestra Oscuridad, los medianos votan poco. No pasa nada"]],
  // «¿Por qué hay tantos cuervos en las almenas?»
  cuervos: [["tesorero", "Mi señor, cada uno trae una factura"], ["escriba", "Mi malignidad, es el correo. Traen todas las quejas"], ["politico", "Vuestra Oscuridad, son espías. Míos"]],
  // «Alguien ha movido mi calavera favorita.»
  calavera: [["escriba", "Mi señor, la puse en el archivo. Por orden alfabético"], ["teclista", "Mi malignidad, la usé de tambor. Suena preciosa"], ["tesorero", "Vuestra Oscuridad, la tasaron. Vale muy poco"]],
  // «¿Está prohibida la siesta para los señores del mal?»
  siesta: [["escriba", "Mi señor, desde el edicto cuarenta. Lo firmasteis dormido"], ["politico", "Mi malignidad, el que duerme no sale en los cuadros"], ["teclista", "Mi señor, os toco una nana. Muy oscura"]],
  // «La oscuridad eterna sale carísima en velas.»
  velas: [["tesorero", "Mi señor, por fin lo entendéis"], ["escriba", "Mi malignidad, hoy llevamos cuarenta velas"], ["politico", "Vuestra Oscuridad, la llamaremos «penumbra sostenible»"]],
  // «El reino vecino tiene un señor oscuro más alto. Lo sé.»
  reino_vecino: [["politico", "Mi señor, pero vos tenéis más cuernos"], ["escriba", "Mi malignidad, mide lo mismo. Con alzas"], ["tesorero", "Vuestra Oscuridad, y tiene más deudas. Lo comprobé"]],
  // «¿Quién ha contratado a un ogro de cocinero?»
  ogro_cocinero: [["tesorero", "Mi señor, cobraba menos. Mucho menos"], ["escriba", "Mi malignidad, traía buenas referencias. De otros ogros"], ["politico", "Vuestra Oscuridad, los ogros son un colectivo importante"]],
  // «Estos cuernos se enganchan en todas las puertas.»
  cuernos: [["escriba", "Mi señor, ya medimos las puertas. Faltan dos palmos"], ["tesorero", "Mi malignidad, agrandarlas cuesta un dineral"], ["teclista", "Mi señor, al menos suenan bonito al rozar"]],
  // «Cuando entro en la sala, ¿no debería aplaudir alguien?»
  aplausos: [["politico", "Mi señor, los aplausos los guardo para el mitin"], ["teclista", "Mi malignidad, os toco una fanfarria. Sale más barata"], ["tesorero", "Vuestra Oscuridad, los aplaudidores cobran por palmada"]],
  // «Espejito, espejito… Ah, no, que lo rompí.»
  espejo: [["escriba", "Mi señor, siete años de mala suerte. Lo apunté"], ["tesorero", "Mi malignidad, y el espejo no estaba pagado"], ["teclista", "Mi señor, yo sigo diciendo que sois el más oscuro"]],
  // «Lo peor de ganar la guerra es el papeleo.»
  papeleo: [["escriba", "Mi señor, y lo peor del papeleo es que no se acaba"], ["politico", "Mi malignidad, perderla llevaba aún más papeleo"], ["tesorero", "Vuestra Oscuridad, y aún llegan facturas de la guerra"]],
  // «Llamad al nigromante. Quiero un consejero que no hable.»
  nigromante: [["escriba", "Mi señor, el nigromante está de baja. Se le murió alguien"], ["politico", "Mi malignidad, un consejero callado no da votos"], ["tesorero", "Vuestra Oscuridad, el nigromante cobra por cadáver"]],
  // «¿Hace frío o es mi alma?»
  frio: [["escriba", "Mi señor, es la torre. Sin chimenea, por ahorro"], ["tesorero", "Mi malignidad, el alma no gasta leña. Mejor así"], ["teclista", "Mi señor, os toco algo que caliente. Un bolero"]],
  // «¿Se me ven bien los ojos hoy? Brillan poco.»
  ojos_rojos: [["escriba", "Mi señor, brillan como dos brasas"], ["politico", "Mi malignidad, más brillo asusta al votante"], ["tesorero", "Vuestra Oscuridad, a menos brillo, menos gasto"]],
  // «¿Quién ha llenado el foso de patos?»
  foso: [["tesorero", "Mi señor, los cocodrilos salían carísimos"], ["escriba", "Mi malignidad, vinieron solos. Traen una petición"], ["politico", "Vuestra Oscuridad, los patos dan muy buena imagen"]],
  // «¿Cuándo me tocan vacaciones?»
  vacaciones: [["escriba", "Mi señor, cuando acabe el mandato. Si lo acabáis"], ["politico", "Mi malignidad, después de las elecciones. Si ganamos"], ["tesorero", "Vuestra Oscuridad, las vacaciones no están presupuestadas"]],
  // «Lancé una maldición esta mañana y aún no ha hecho efecto.»
  maldicion: [["escriba", "Mi señor, las maldiciones tardan tres días hábiles"], ["politico", "Mi malignidad, mejor así. El maldito tenía familia votante"], ["teclista", "Mi señor, quizá fui yo. Desafiné justo al final"]],
  // «He leído que los señores oscuros siempre caen ante un granjero.»
  granjero: [["politico", "Mi señor, por eso subimos el impuesto al granjero"], ["escriba", "Mi malignidad, ese libro lo prohibimos. ¿Dónde lo leísteis?"], ["tesorero", "Vuestra Oscuridad, los granjeros no pueden permitírselo"]],
  // «¿Por qué burbujea solo el caldero?»
  caldero: [["escriba", "Mi señor, es la sopa de anoche. Tiene vida propia"], ["tesorero", "Mi malignidad, no gasta leña. Lo considero un avance"], ["teclista", "Mi señor, burbujea a ritmo. Me gusta"]],
  // «¿Dónde está mi ejército? Hoy no he oído ni un grito.»
  ejercito: [["escriba", "Mi señor, hoy libran. Es el día del orco"], ["tesorero", "Mi malignidad, los mandé a casa. Ahorro en rancho"], ["politico", "Vuestra Oscuridad, están repartiendo panfletos"]],
  // «Si me hago un hechizo de olvido, ¿se me olvida el día de hoy?»
  olvido: [["escriba", "Mi señor, yo lo recordaré por vos. Todo"], ["politico", "Mi malignidad, se os olvidarían las promesas. Mejor"], ["teclista", "Mi señor, a mí las partituras se me olvidan solas"]],
  // «Firmo con sangre por tradición. Me estoy quedando pálido.»
  sangre: [["escriba", "Mi señor, os traje tinta roja. Nadie lo notará"], ["tesorero", "Mi malignidad, la tinta es más barata. Por poco"], ["politico", "Vuestra Oscuridad, pálido estáis muy interesante"]],
  // «¿Y qué quiere el pueblo, exactamente?»
  pueblo_quiere: [["politico", "Mi señor, todo. Y gratis"], ["tesorero", "Mi malignidad, dinero. Siempre es dinero"], ["escriba", "Vuestra Oscuridad, lo tengo apuntado. En doce tomos"]],
  // «Hay murciélagos en la sala del trono. Por fin algo de ambiente.»
  murcielagos: [["teclista", "Mi señor, y chillan afinados. Mejor que el coro"], ["tesorero", "Mi malignidad, no pagan alquiler"], ["escriba", "Vuestra Oscuridad, ya los censé. Son cuarenta"]],
  // «Creo que esta mañana he sonreído. Que no vuelva a pasar.»
  sonrisa: [["escriba", "Mi señor, no consta. Nadie lo vio"], ["politico", "Mi malignidad, lástima. Queda muy bien en los retratos"], ["teclista", "Mi señor, fue mi música. Lo sabía"]],
  // «Quiero un retrato mío. Más alto. Y con más rayos.»
  retrato: [["tesorero", "Mi señor, los rayos se cobran aparte"], ["politico", "Mi malignidad, lo colgaremos en cada aldea"], ["escriba", "Vuestra Oscuridad, el pintor huyó. Dejó la tela"]],
  // «¿Me darán este año el premio al malvado del mes?»
  malvado_del_mes: [["politico", "Mi señor, quedasteis segundo. Detrás del recaudador"], ["escriba", "Mi malignidad, el jurado está en la mazmorra"], ["tesorero", "Vuestra Oscuridad, el premio no trae dinero. No merece la pena"]],
  // «Si llueve, ¿también es culpa mía?»
  lluvia: [["politico", "Mi señor, según el pueblo, sí"], ["escriba", "Mi malignidad, hay doce quejas por la lluvia. Firmadas"], ["tesorero", "Vuestra Oscuridad, la lluvia no tributa. Una pena"]],
  // «Esta torre tiene humedades. Y eso que es de pura maldad.»
  humedades: [["tesorero", "Mi señor, el albañil también era malvado"], ["escriba", "Mi malignidad, la maldad no impermeabiliza. Lo miré"], ["teclista", "Mi señor, la humedad me desafina las teclas"]],
  // «Tengo poder absoluto y no puedo cerrar antes la ventanilla.»
  poder_absoluto: [["escriba", "Mi señor, el horario lo marca el reglamento"], ["politico", "Mi malignidad, el poder absoluto también tiene horario"], ["tesorero", "Vuestra Oscuridad, cerrar antes ahorra una vela. Lo apruebo"]],
  // «¿Dónde está mi cartel de "no molestar"?»
  no_molestar: [["escriba", "Mi señor, lo usamos de formulario. Faltaba papel"], ["tesorero", "Mi malignidad, era de pergamino del caro"], ["politico", "Vuestra Oscuridad, la mitad no sabe leer. Da igual"]],
  // «En el infierno, al menos, había calefacción.»
  infierno: [["tesorero", "Mi señor, y no pagabais la leña"], ["escriba", "Mi malignidad, el infierno también tenía colas"], ["teclista", "Mi señor, y la música era mejor. Lo reconozco"]],
  // «Mi horóscopo dice que hoy conoceré a alguien. Que no venga.»
  horoscopo: [["escriba", "Mi señor, vendrán veinte. Como todos los días"], ["politico", "Mi malignidad, quizá sea un votante indeciso"], ["teclista", "Mi señor, quizá sea yo. Llevo aquí todo el rato"]],
  // «¿Por qué todos mis secuaces son goblins?»
  secuaces: [["tesorero", "Mi señor, porque salimos baratos"], ["escriba", "Mi malignidad, porque sabemos escribir. Algunos"], ["politico", "Vuestra Oscuridad, porque nadie más se presentó"]],
  // «Se me ha roto el sello. ¿Puedo seguir sellando con el puño?»
  sello_roto: [["escriba", "Mi señor, vale con el puño. Lo dice el reglamento"], ["tesorero", "Mi malignidad, el sello nuevo tarda una semana"], ["teclista", "Mi señor, el puño marca un ritmo estupendo"]],
  // «¿Por qué los elfos me hablan como si yo fuera tonto?»
  elfos: [["politico", "Mi señor, hablan así a todo el mundo. Es su acento"], ["escriba", "Mi malignidad, es que hablan muy despacio"], ["tesorero", "Vuestra Oscuridad, y luego no pagan"]],
  // «Los medianos piden que baje el trono. Dicen que no me ven.»
  medianos: [["escriba", "Mi señor, hay petición formal. Con escalera"], ["politico", "Mi malignidad, son un voto bajito pero fiel"], ["tesorero", "Vuestra Oscuridad, bajar el trono cuesta. Subirlos a ellos, no"]],
  // «Los zombis huelen. Lo digo con todo el respeto.»
  zombis: [["politico", "Mi señor, decidlo más bajo. Son mucho censo"], ["escriba", "Mi malignidad, se les cae algo. Lo voy recogiendo"], ["tesorero", "Vuestra Oscuridad, no comen. Eso me gusta"]],
  // «¿Ese troll de la cola lleva ahí desde ayer?»
  troll: [["escriba", "Mi señor, desde el martes. Le da miedo pasar"], ["politico", "Mi malignidad, es un troll de los nuestros. Votará"], ["teclista", "Mi señor, se duerme con mi música. Lo siento"]],
  // «Los orcos me piden más guerras. Y yo, menos orcos.»
  orcos: [["politico", "Mi señor, una guerra pequeñita y tan contentos"], ["tesorero", "Mi malignidad, no hay guerras pequeñitas. Todas son caras"], ["escriba", "Vuestra Oscuridad, apunto «menos orcos». Para el censo"]],
  // «Los humanos son tan… húmedos.»
  humanos: [["escriba", "Mi señor, sudan cuando os ven. Es buena señal"], ["politico", "Mi malignidad, húmedos pero numerosos"], ["teclista", "Mi señor, y desafinan al llorar"]],
  // «Ayer vino la Muerte a tomar el té. Y no dejó ni una galleta.»
  la_muerte: [["escriba", "Mi señor, firmó en el libro de visitas"], ["tesorero", "Mi malignidad, las galletas os las cargué en la cuenta"], ["teclista", "Mi señor, y la Muerte tararea fatal"]],
  // «¿Qué hora es? Y no me digáis "la hora del mal".»
  que_hora: [["escriba", "Mi señor, la hora del papeleo"], ["teclista", "Mi malignidad, la hora de un vals. ¿Os animáis?"], ["politico", "Vuestra Oscuridad, la hora de salir en los retratos"]],
  // «¿Los goblins pedís paga extra? ¿Extra de qué?»
  paga_extra: [["tesorero", "Mi señor, de aguantaros. Con todo respeto"], ["escriba", "Mi malignidad, de horas. Llevo ciento doce"], ["teclista", "Mi señor, de música. Cada nota cuesta lo suyo"]],
  // «Esta noche hay luna llena. Mis enemigos se esconderán.»
  luna_llena: [["escriba", "Mi señor, apunto «aullar» en la agenda. Después de cenar"], ["politico", "Mi malignidad, aullad bajito. Los lobos también votan"], ["teclista", "Mi señor, la luna llena me inspira. Compondré algo"]],
  // «¿Me huele el aliento a azufre? Sinceramente.»
  azufre: [["escriba", "Mi señor, un poquito. Lo justo para imponer"], ["tesorero", "Mi malignidad, el azufre está carísimo este año"], ["politico", "Vuestra Oscuridad, con un toque de menta ganáis votos"]],
  // «Echo de menos cabalgar a lomos de una pesadilla.»
  pesadilla: [["tesorero", "Mi señor, la pesadilla comía demasiado heno"], ["escriba", "Mi malignidad, la vendimos. Ahora tira de un carro"], ["teclista", "Mi señor, os toco un galope. Cerrad los ojos"]],
  // «Este pergamino llega hasta el suelo. Y sigue.»
  pergamino_largo: [["escriba", "Mi señor, y solo es el índice"], ["politico", "Mi malignidad, es el programa electoral. Resumido"], ["tesorero", "Vuestra Oscuridad, el pergamino lo pagó el súbdito"]],
  // «Nací para destruir. Y aquí estoy, contando ovejas.»
  ovejas: [["escriba", "Mi señor, trescientas doce. Las conté yo"], ["tesorero", "Mi malignidad, cada oveja paga diezmo. Contadlas bien"], ["politico", "Vuestra Oscuridad, los pastores lo agradecen mucho"]],
  // «Mi espada maldita lleva un año sin salir de la vaina.»
  espada: [["tesorero", "Mi señor, así no se mella. Ahorro"], ["teclista", "Mi malignidad, la usé para abrir una carta. Perdón"], ["escriba", "Vuestra Oscuridad, la vaina está en el archivo"]],
  // «La Reina dice que mi corona es pequeña. No tengo corona.»
  corona: [["escriba", "Mi señor, por eso lo dice"], ["politico", "Mi malignidad, los cuernos cuentan como corona"], ["tesorero", "Vuestra Oscuridad, una corona no entra en el presupuesto"]],
  // «Hoy no me ha llegado ni una amenaza de muerte. ¿Me estoy ablandando?»
  amenazas: [["escriba", "Mi señor, llegaron tres. Las archivé"], ["politico", "Mi malignidad, es buena señal. Subís en las encuestas"], ["teclista", "Mi señor, una era mía. Era una canción"]],
  // «Quiero más telarañas en el techo. Esto parece una biblioteca.»
  telaranas: [["escriba", "Mi señor, las bibliotecas tienen más telarañas"], ["tesorero", "Mi malignidad, las arañas trabajan gratis. Me gustan"], ["teclista", "Mi señor, las arañas no se quejan de mi música"]],
  // «¿Con quién firmé el pacto de sangre? No me acuerdo.»
  pacto: [["escriba", "Mi señor, con un tal Belcebú. Firmó con una cruz"], ["tesorero", "Mi malignidad, con el banco. Vence el viernes"], ["politico", "Vuestra Oscuridad, conmigo. Era para la campaña"]],
  // «¿A qué hora era el ritual de medianoche? Ah, a medianoche.»
  ritual: [["escriba", "Mi señor, lo apunté a medianoche, para no equivocarme"], ["teclista", "Mi malignidad, llevo toda la semana ensayando el cántico"], ["tesorero", "Vuestra Oscuridad, las velas del ritual corren de vuestra cuenta"]],
  // «Algo se mueve en el sótano. Algo mío.»
  sotano: [["escriba", "Mi señor, son los presos. Se están mudando de celda"], ["tesorero", "Mi malignidad, es el sótano. Ya cobramos alquiler"], ["teclista", "Mi señor, era yo. Buscaba el atril"]],
  // «Recé a los dioses oscuros y no contestan.»
  dioses: [["escriba", "Mi señor, tienen cola. Como nosotros"], ["politico", "Mi malignidad, los dioses no votan. No les hagáis caso"], ["teclista", "Mi señor, quizá falta música. Os toco algo de culto"]],
  // «Tengo hambre de poder. Y de algo con queso.»
  queso: [["tesorero", "Mi señor, el queso está racionado"], ["escriba", "Mi malignidad, apunto: poder y queso"], ["politico", "Vuestra Oscuridad, el poder engorda menos"]],
  // «Cuando hablo deberían sonar truenos. Que alguien se encargue.»
  truenos: [["teclista", "Mi señor, ¡bum! ¿Así?"], ["tesorero", "Mi malignidad, un trueno de alquiler vale un ojo"], ["escriba", "Vuestra Oscuridad, el mago del tiempo está de baja"]],
  // «¿Ha venido la bruja con mis pociones? Las de dormir.»
  bruja: [["escriba", "Mi señor, viene mañana. Con factura"], ["tesorero", "Mi malignidad, las de dormir no hacen falta. Dormís en las audiencias"], ["politico", "Vuestra Oscuridad, la bruja quiere un ministerio"]],
  // «Estoy contando hasta diez. Por el bien de todos.»
  hasta_diez: [["escriba", "Mi señor, vais por el siete. Lo llevo yo"], ["teclista", "Mi malignidad, os marco el ritmo. Uno, dos…"], ["politico", "Vuestra Oscuridad, contad hasta cien. Hay elecciones"]],
  // «Mi abuela fue la primera Señora Oscura. Ella sí que daba miedo.»
  abuela: [["escriba", "Mi señor, su retrato aún asusta al servicio"], ["tesorero", "Mi malignidad, y lo dejó todo pagado. ¡Qué mujer!"], ["teclista", "Mi señor, le tocaba nanas. Y lloraba de rabia"]],
  // «Mi tutor de maldad estaría orgulloso. O avergonzado. No sé.»
  tutor: [["escriba", "Mi señor, avergonzado. Me escribió una carta"], ["politico", "Mi malignidad, orgulloso. Lo diremos así"], ["teclista", "Mi señor, yo estoy orgulloso. Por si sirve de algo"]],
},

// ARCA: lo que le cuesta a la corte cada sentencia, en monedas. Lo apunta el tesorero y se ve tocándole.
//   conceder: solo cuesta conceder lo que se paga con dinero; el precio va por el asunto de la petición (`otro` si
//             habla de dinero sin ser de ninguno de esos asuntos). `concepto` es cómo lo apunta en su cuenta.
//   mazmorra: la sopa y la paja de un preso, cada día que pasa abajo (el día que entra y cada amanecer que sigue).
//   matar:    los impuestos que ese súbdito ya no va a pagar.
arca: {
  conceder: { subvención: 5250, pensiones: 3900, impuestos: 3250, paga: 2400, tesoro: 6500, multas: 1800, seguros: 3750, herencia: 4500, otro: 2600 },   // ×1,25 el 07-12-2026: conceder lo que cuesta dinero, que se note
  concepto: { subvención: "Subvención concedida", pensiones: "Pensión concedida", impuestos: "Impuestos perdonados", paga: "Paga concedida",
              tesoro: "Pago a cuenta del tesoro", multas: "Multa perdonada", seguros: "Seguro pagado", herencia: "Herencia pagada", otro: "Gasto concedido" },
  mazmorra: 400,
  matar: 1000,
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
  ahorro:       ["Denegado: el arca respira. Y yo también.", "Ni una moneda sale de aquí. Así da gusto contar.", "Mi malignidad, hoy no hemos gastado nada. Me tiemblan las manos."],
},

// POLÍTICA: lo que dice el político de cada sentencia, según la raza del que pedía (detrás de cada uno están los
// suyos). `insiste` es para cuando hoy ya se le ha hecho lo mismo a otro de esa raza: avisa de adónde lleva seguir.
// `general` vale para las razas que no tienen frases propias.
politica: {
  campesino: {
    conceder: ["Bien: un aldeano contento son seis vecinos tranquilos", "Las aldeas lo contarán en la taberna, y eso nos conviene"],
    denegar:  ["Las aldeas refunfuñarán, pero refunfuñar aún no es delito", "En las aldeas se acordarán de este «no» cuando toque pagar"],
    matar:    ["Cada aldeano muerto es un surco sin arar", "Los aldeanos son los que pagan los impuestos", "En las aldeas ya os llaman cosas, y ninguna es «justo»"],
    mazmorra: ["Un aldeano preso no siembra, y encima hay que darle sopa", "En su aldea preguntarán por él en la próxima romería"],
    insiste: {
      conceder: ["Si se lo concedemos todo, mañana las aldeas pedirán el doble", "Tanto mimar a los aldeanos pondrá celosos a los orcos"],
      denegar:  ["Con tantos noes, las aldeas dejarán de venir… y de pagar", "Si se lo negamos todo, echarán de menos al rey anterior"],
      matar:    ["Si seguís matando aldeanos, este año la cosecha la recogerán los cuervos", "Otro aldeano más y habrá que segar el trigo con los guardias", "A este paso, en invierno nos comeremos los discursos"],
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
      matar:    ["Si seguís matando orcos, nos quedaremos sin ejército para la próxima guerra", "Otro orco más y los clanes cruzarán el río, y no de visita"],
      mazmorra: ["Con tantos orcos presos, la mazmorra ya parece un cuartel enemigo", "Si seguimos encerrando orcos, el clan vendrá a por todos a la vez"],
    },
  },
  esqueleto: {
    conceder: ["Los no-muertos son votantes muy fieles: llevan siglos en el censo", "El cementerio entero hablará bien de vos. Bajito, pero bien."],
    denegar:  ["Los no-muertos tienen toda la eternidad para guardárnosla", "El gremio de no-muertos protestará. Despacio, pero protestará."],
    matar:    ["Matar a un muerto queda muy feo en los pregones", "El gremio de no-muertos pedirá explicaciones por escrito"],
    mazmorra: ["Un esqueleto preso no come, pero el cementerio entero se entera", "Los nigromantes dirán que les encerramos la mano de obra"],
    insiste: {
      conceder: ["Si los muertos lo consiguen todo, los vivos pedirán morirse", "Tanto favor a los no-muertos enfadará a los que aún respiran"],
      denegar:  ["Con tantas negativas, los no-muertos volverán a sus tumbas… con nuestros impuestos", "El cementerio ya murmura, y son muchísimos más que nosotros"],
      matar:    ["Si seguís deshaciendo esqueletos, ¿quién hará el turno de noche?", "Los nigromantes cobran por cada uno que hay que volver a levantar"],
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
      matar:    ["Si seguís fulminando brujas, las cosechas nacerán malditas", "Otra bruja más y el aquelarre entero nos echará el mal de ojo"],
      mazmorra: ["Si seguimos encerrando brujas, la mazmorra acabará embrujada", "Con tantas brujas juntas ahí abajo, ya tienen aquelarre propio"],
    },
  },
  general: {
    conceder: ["Bien: los suyos hablarán bien de nosotros", "Un favor hoy es un apoyo mañana"],
    denegar:  ["Los suyos apuntarán este «no». Tienen muy buena memoria"],
    matar:    ["Los suyos no estarán contentos con eso", "Esto no sale en ningún manual de campaña"],
    mazmorra: ["Los suyos preguntarán por él. Diremos que está de retiro"],
    insiste: {
      matar:    ["Si seguís así, nos quedaremos sin súbditos a los que gobernar"],
      mazmorra: ["Si seguimos así, habrá más gente abajo que arriba"],
    },
  },
},

// CONSEJOS: a veces la Reina o el visir opinan antes de que decidas. Hacerles caso (o no) mueve su lealtad.
consejos: {
  reina: {
    conceder: ["DÁSELO, QUE ME DA PENA", "DÁSELO. ES TAN POCA COSA COMO ÉL"],
    denegar:  ["NI SE TE OCURRA, AMOR", "DILE QUE NO Y YA ESTÁ"],
    matar:    ["ME CAE MAL. FULMÍNALO", "ESE SOMBRERO MERECE UN RAYO"],
    mazmorra: ["AL SÓTANO, Y QUE PIENSE", "ENCIÉRRALO UN RATITO"],
  },
  visir: {
    conceder: ["CONCEDED, NOS CONVIENE", "DADLE ESO. ES BARATO"],
    denegar:  ["DENEGAD, MI SEÑOR", "YO NO LO FIRMARÍA"],
    matar:    ["UN ESCARMIENTO VENDRÍA BIEN", "ESTE SABE DEMASIADO"],
    mazmorra: ["A LA MAZMORRA, POR SI ACASO", "QUE LO PIENSE A OSCURAS"],
  },
  respuesta: {
    reina: { seguido: ["ASÍ ME GUSTA", "¡QUÉ BIEN ME ESCUCHAS!"], desoido: ["YA NO ME ESCUCHAS", "LUEGO HABLAMOS. EN PRIVADO"] },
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
    texto: "Con tanto NO, la sala parece un entierro. Solicito permiso para contar el chiste del orco y la escalera.",
    efecto: { conceder: "chiste" }, responde: { conceder: "¡ERA UNA ESCALERA DE MANO!", denegar: "PUES ERA BUENÍSIMO" } },
],

// LOS CAPRICHOS DE LA REINA (usuario, 08-12-2026: «que sean caras, muy caras»): cada MOTOR.CAPRICHO_CADA días pide uno.
// Concederlo cuesta su precio ({coste} en el texto) y la deja feliz; denegarlo es gratis, pero se ofende. Sin voz: texto.
caprichos: [
  { id: "dragon", precio: 45000, texto: "Quiero un dragón pequeño. Con establo, montura y seguro de incendios. Son {coste} monedas, y el heno aparte.",
    responde: { conceder: "LO QUIERO VERDE", denegar: "DUERMES EN LA TORRE" } },
  { id: "torre", precio: 80000, texto: "Quiero una torre nueva. La vieja ya la ha visto todo el mundo. El albañil pide {coste} monedas y un bocadillo.",
    responde: { conceder: "CON BALCÓN PARA ASOMARME ENFADADA", denegar: "PUES ME ENCIERRO EN LA VIEJA" } },
  { id: "estatua", precio: 60000, texto: "Quiero una estatua mía de oro, a tamaño natural. Con un natural algo mejorado. Son {coste} monedas.",
    responde: { conceder: "QUE LA NARIZ SEA PEQUEÑA", denegar: "NI DE CHOCOLATE ME QUIERES" } },
  { id: "madre", precio: 55000, texto: "Mi madre viene a pasar el fin de semana. Solicito construirle un ala del castillo, muy lejos de la nuestra: {coste} monedas.",
    responde: { conceder: "LE ENCANTARÁ NO VERTE", denegar: "PUES DUERME CONTIGO" } },
  { id: "corona", precio: 30000, texto: "Necesito una corona de entretiempo. La de invierno me da calor y la de verano me hace cabezona. {coste} monedas, sin las piedras.",
    responde: { conceder: "AHORA, UN ZAPATO A JUEGO", denegar: "IRÉ EN CABEZA. COMO UNA CUALQUIERA" } },
  { id: "cisnes", precio: 40000, texto: "Quiero un lago con cisnes negros, y alguien que les recuerde ser negros todo el año. Presupuesto: {coste} monedas.",
    responde: { conceder: "UNO SE LLAMARÁ COMO TÚ", denegar: "PUES SERÁN PATOS TRISTES" } },
  { id: "baile", precio: 35000, texto: "Voy a dar un baile para quinientos y no invitar a ninguno, para que sepan lo que se pierden. Son {coste} monedas en canapés.",
    responde: { conceder: "QUE SE MUERAN DE ENVIDIA", denegar: "BAILARÉ SOLA. HACIENDO RUIDO" } },
  { id: "negro", precio: 50000, texto: "Hay que repintar el castillo. Está en negro, y yo quería negro, pero otro. El pintor pide {coste} monedas.",
    responde: { conceder: "AHORA SÍ ES UN NEGRO ALEGRE", denegar: "VIVO EN UN NEGRO PASADO DE MODA" } },
  { id: "luna", precio: 90000, texto: "Quiero mi retrato en la luna. En la de verdad. Hay un mago que lo hace por {coste} monedas y no admite devoluciones.",
    responde: { conceder: "QUE SE ME VEA EL PERFIL BUENO", denegar: "NUNCA ME HAS BAJADO NI UNA ESTRELLA" } },
],
// lo que dice el tesorero cuando se paga un capricho ({monedas})
caprichoPagado: ["Mi señor, {monedas}. Me voy a tumbar un momento", "Mi malignidad, {monedas}. He oído llorar al arca",
  "Vuestra Oscuridad, {monedas}. Con eso se pagaba a la tropa hasta que se jubilara", "Mi señor, apunto {monedas} en «amor». No tenemos otra columna"],

// lo que se apunta en el arca cada vez que come el dragón
comidaDragon: ["Heno del dragón (no lo quiere)", "Un carro de chuletas", "Pienso ignífugo, saco grande", "La cena del dragón y la del que se la llevó"],

// LAS OFERTAS DEL TESORERO: solo cuando el arca rebosa (MOTOR.RICO). Conceder paga el precio y mueve el reino (efectos);
// denegar no hace nada. «desde»: lo que tiene que estar despierto para que tenga sentido ofrecerla.
ofertas: [
  { id: "cestas", precio: 60000, efectos: [["pueblos", 7]], texto: "El arca no cierra, mi señor. Propongo regalar una cesta a cada súbdito, con su nabo. Cuesta {coste} monedas y os querrán más.",
    responde: { conceder: "VOY A BUSCAR NABOS", denegar: "PUES COMERÁN SU CARIÑO" } },
  { id: "fiestas", precio: 80000, efectos: [["popularidad", 12], ["legitimidad", 6]], texto: "Mi señor, nos sobra tanto oro que propongo tres días de fiestas en vuestro honor, con aplauso obligatorio: {coste} monedas.",
    responde: { conceder: "ENSAYARÉ EL APLAUSO", denegar: "APLAUDIRÉ YO SOLO" } },
  { id: "tropa", precio: 50000, efectos: [["ejercito", 12], ["amenazas.tension", -15], ["amenazas.nostalgicos", -10]], texto: "Mi señor, con una paga extra de {coste} monedas la tropa desfilaría mirando al frente. Al frente de verdad.",
    responde: { conceder: "YA SE ESTÁN PEINANDO", denegar: "DESFILARÁN DE ESPALDAS" } },
  { id: "campana", precio: 100000, efectos: [["amenazas.rival", -30]], desde: "rival", texto: "Mi señor, por {coste} monedas empapelo el reino con vuestra cara. Vuestro rival no tendrá dónde pegar la suya.",
    responde: { conceder: "OS PONGO SONRIENDO. MAL, PERO SONRIENDO", denegar: "PUES QUE SE VEA LA SUYA" } },
],
ofertaPagada: ["Mi señor, {monedas} bien gastadas. Creo. Es la primera vez que lo digo", "Mi malignidad, {monedas} menos. Ya cierra la tapa del arca"],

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

// ASUNTOS: el rótulo de cada asunto (la lista cerrada de 40 de contenido/comprobar.py) en la cabecera del pergamino,
// «Asunto: subvenciones». Lo que no esté aquí sale tal cual viene en la petición.
asuntos: {
  impuestos: "impuestos", subvencion: "subvenciones", pension: "pensiones", paga: "la paga", multa: "multas",
  licencia: "licencias", censo: "el censo", herencia: "herencias", seguro: "seguros", vivienda: "vivienda",
  vecindad: "vecinos", lindes: "lindes", trabajo: "trabajo", gremio: "gremios", horario: "horarios",
  uniforme: "uniformes", comercio: "comercio", precios: "precios", comida: "comida", salud: "salud",
  escuela: "la escuela", familia: "familia", honor: "honor", justicia: "justicia", mazmorra: "la mazmorra",
  ejercito: "el ejército", heroes: "héroes", magia: "magia", profecias: "profecías", almas: "almas",
  muerte: "la muerte", miedo: "el miedo", cultura: "cultura", fiestas: "fiestas", obras: "obras",
  transporte: "transporte", animales: "animales", perdidos: "objetos perdidos", cola: "la cola", corte: "la corte",
},
};
