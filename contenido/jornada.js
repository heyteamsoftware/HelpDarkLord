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
  { foco: "denegar", titulo: "Denegar", texto: "Decir que no. Es gratis y no mancha. El súbdito se va como vino, pero con peor cara." },
  { foco: "conceder", titulo: "Conceder", texto: "Decir que sí. El súbdito se va contento y el arca, un poco menos: casi todo lo que se concede cuesta monedas." },
  { foco: "matar", titulo: "Matar", texto: "Un rayo por los ojos. Del súbdito quedan las botas. La cola aprende mucho y la Reina se queja de la alfombra." },
  { foco: "mazmorra", titulo: "Mazmorra", texto: "A la sombra, con sopa. Solo hay {celdas} celdas y cada amanecer salen {sueltan}: mirad el número antes de mandar a nadie." },
  { foco: "escriba", titulo: "Tachón, el escriba", texto: "Mi señor, soy Tachón, vuestro escriba. Lo apunto todo por triplicado. Tocadme y os enseño lo que lleváis sentenciado hoy, y el archivo entero." },
  { foco: "tesorero", titulo: "El tesorero", texto: "Mi malignidad, soy el tesorero. Cuento las monedas y sufro con cada una. Tocadme para ver lo que ha salido hoy del arca." },
  { foco: "politico", titulo: "El político", texto: "Vuestra Oscuridad, soy el político. Sé quién os quiere y quién os la tiene guardada. Tocadme para ver cómo anda la corte." },
  { foco: "musico", titulo: "El músico", texto: "Mi tenebroso señor, soy el músico. Toco mientras gobernáis. Si os canso, tocadme y me callo. Si me echáis de menos, otra vez." },
  { titulo: "Y ya está", texto: "No se puede gobernar mal: se puede gobernar raro. Cada mañana habrá un edicto nuevo, que es ley aunque no lo parezca. Que pase el primero." },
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
      recuerda: ["Mi señor, el músico pide menos rayos. Que desafina", "Mi señor, con tanto rayo la cola tiembla a destiempo"] },
    reina_bien: { titulo: "El ambiente: va bien", texto: ["Mi tenebroso señor, la Reina tararea mis canciones. Eso no pasaba desde la boda. Lo que sea que hacéis, seguid haciéndolo."] },
    bien: { titulo: "El ambiente: va bien", texto: ["Mi tenebroso señor, el ambiente va bien: la cola tiembla lo justo y la Reina sonríe a ratos. Hasta su madre ha dicho algo amable. Casi."] },
  },
  mejora: ["Mi señor, lo que dijo el consejo ya se nota. Bien hecho", "Mi señor, el consejo estaría orgulloso. El tesorero no, pero él nunca", "Mi señor, así sí. Lo apunto para las elecciones"],
},

// RACHAS: lo que suelta el Señor Oscuro cuando lleva tres (o más) sentencias iguales seguidas.
rachas: {
  conceder: ["¿OTRA VEZ CONCEDIENDO? ME ESTOY ABLANDANDO.", "TRES FAVORES SEGUIDOS. ¿SIGO SIENDO MALVADO?", "A ESTE PASO ME PONEN UNA ESTATUA. QUÉ ASCO."],
  denegar:  ["NO, NO Y NO. HOY TENGO EL DÍA REDONDO.", "ME ENCANTA CÓMO SUENA LA PALABRA «NO».", "QUE ALGUIEN CUENTE LOS NOES. YO YA ME HE PERDIDO."],
  matar:    ["EL VERDUGO VA A PEDIR HORAS EXTRA.", "ME ESTOY QUEDANDO SIN SÚBDITOS. Y SIN ALFOMBRA.", "CON CALMA, QUE LUEGO NO HAY QUIEN PAGUE IMPUESTOS."],
  mazmorra: ["A ESTE PASO HABRÁ QUE AMPLIAR EL SÓTANO.", "LA MAZMORRA NO ES UN TRASTERO. BUENO, UN POCO SÍ.", "ABAJO VAN A TENER QUE HACER TURNOS PARA DORMIR."],
},

// MÚSICA: lo que pregunta el músico al Señor Oscuro cada vez que empieza una pieza. Si no le gusta, el jugador toca
// al músico y el Señor manda callar.
musica: ["Mi señor, ¿os gusta la música?", "Mi malignidad, ¿os agrada esta pieza?", "Vuestra Oscuridad, ¿va bien así la música?", "Mi señor, ¿es de vuestro gusto? La he compuesto yo"],

// LA NOCHE: al acabar la jornada la corte se va a dormir y el Señor Oscuro se queda dormido en el trono hasta la
// mañana (entre las 8 y las 10). Si el jugador entra antes, el goblin pregonero sale a decírselo ({cuando}: «42
// minutos», «7 horas y 5 minutos»). Por la mañana vuelve con la trompeta a proclamar el edicto (pregon).
// despedida: lo que dice algún secretario al irse.
noche: {
  // con voz: una grabación por cada {cuando} posible (ver cuantoFalta en sala.html y tools/voz_goblin.py)
  duerme: ["El Señor Oscuro todavía duerme. Despertará en {cuando}", "Chsss. El Señor Oscuro todavía duerme. Despertará en {cuando}",
           "El Señor Oscuro todavía duerme. Despertará en {cuando}, y de mal humor"],
  pregon: ["¡Oíd, oíd! ¡Se proclama el edicto del día!", "¡Oíd, oíd! ¡El Señor Oscuro ha despertado y trae edicto!", "¡Oíd, oíd! ¡Edicto nuevo, recién salido de la cama!"],
  // el escriba, en voz alta, al acabarse el día: a medianoche (se cortan las audiencias; las que quedan pasan a
  // mañana) o despachados todos
  medianoche: ["Las doce de la noche, mi señor. Se acabaron las audiencias"],
  cena: ["Fin de las audiencias por hoy. ¡Todos a cenar!"],
  despedida: ["Que descanséis, mi señor", "Buenas noches, Vuestra Oscuridad", "Mañana más, mi señor. Por desgracia", "Apago la vela del tintero. Hasta mañana"],
},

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
  quedan: ["Mi señor, quedan {n}", "Mi malignidad, {n}. Los he contado dos veces", "Mi señor, aún quedan {n}. Lo siento", "Vuestra Oscuridad, {n} más y a cenar", "Mi señor, quedan {n}. La cola llega hasta el foso"],
  pocos:  ["Mi señor, solo {n}. Ya huele a cena", "Mi malignidad, quedan {n}. Casi estamos"],
  uno:    ["Mi señor, queda uno", "Mi malignidad, el último. Lo juro por mi pluma"],
},

// RESPUESTAS: lo que le contestan al Señor Oscuro cuando suelta una de sus frases de viva voz (lista SUELTAS de
// sala.html: cada frase lleva la clave de aquí). Al acabar el audio contesta UNO, al azar entre los que estén en la
// sala: [quién, frase]. Quién: escriba · politico · teclista · tesorero · reina · guardias (uno de los dos del trono).
// Los goblins empiezan siempre por el tratamiento («Mi señor», «Mi malignidad», «Vuestra Oscuridad»…) y jamás dicen
// «Majestad». {n} son los súbditos que quedan por atender hoy. Delante de cada clave, lo que dice el Señor Oscuro.
respuestas: {
  // «¿Desde cuándo admitimos a sabandijas en el reino?»
  sabandijas: [["politico", "Mi señor, desde que votan. Fue idea vuestra"], ["escriba", "Mi malignidad, desde el edicto doce. Lo firmasteis"], ["tesorero", "Vuestra Oscuridad, las sabandijas también tributan"]],
  // «¿Alguien ha limpiado el trono esta mañana?»
  limpiado_trono: [["escriba", "Mi señor, yo no. Yo soy de letras"], ["tesorero", "Mi malignidad, despedimos al de la limpieza. Ahorro"], ["guardias", "¡MI SEÑOR, LE TOCABA AL OTRO GUARDIA!"], ["reina", "YO NO PIENSO TOCARLO, CARI"]],
  // «¿Quién ha dejado entrar a tanta gente?»
  tanta_gente: [["escriba", "Mi señor, vos. Firmasteis «puertas abiertas»"], ["politico", "Mi malignidad, cada uno de esos es un voto"], ["guardias", "¡MI SEÑOR, TRAÍAN TODOS CITA!"]],
  // «¡Recordadme por qué no los matamos a todos!»
  matamos_a_todos: [["tesorero", "Mi malignidad, porque los muertos no pagan impuestos"], ["politico", "Mi señor, porque los muertos no votan. Aún"], ["escriba", "Mi tenebroso señor, serían demasiadas actas de defunción"]],
  // «Este trono no se inventó para estar cómodo.»
  trono_incomodo: [["tesorero", "Mi señor, un cojín no entra en el presupuesto"], ["escriba", "Mi malignidad, son calaveras. No dan más de sí"], ["reina", "PUES EL MÍO ES COMODÍSIMO, CARI"]],
  // «¿Falta mucho para la cena?»
  la_cena: [["escriba", "Mi señor, faltan {n} súbditos. Y luego, la cena"], ["tesorero", "Mi malignidad, hoy hay sopa. Es lo que da el arca"], ["reina", "CENARÁS CUANDO ACABES CON TODOS, AMOR"]],
  // «En mis tiempos el pueblo temblaba. Ahora rellena formularios.»
  formularios: [["escriba", "Mi señor, tiemblan igual. Mirad qué letra traen"], ["politico", "Mi malignidad, el formulario asusta más que la maza"], ["tesorero", "Vuestra Oscuridad, cada formulario lleva tasa. Cobramos"]],
  // «Que alguien abra una ventana, huele a aldeano.»
  huele_a_aldeano: [["escriba", "Mi señor, las tapiasteis en el último asedio"], ["teclista", "Mi malignidad, yo creía que era el político"], ["guardias", "¡MI SEÑOR, LA TORRE NO TIENE VENTANAS!"]],
  // «¿Conquisté el reino para esto?»
  para_esto: [["politico", "Mi señor, conquistar es fácil. Lo difícil es gobernar"], ["escriba", "Mi malignidad, para esto y para {n} más"], ["reina", "TE DIJE QUE CONQUISTARAS UNO MÁS PEQUEÑO"]],
  // «¿A quién hay que fulminar para que me traigan vino?»
  vino: [["tesorero", "Mi señor, a mí no. El vino ya viene de camino"], ["teclista", "Mi malignidad, a mí tampoco: yo solo toco"], ["guardias", "¡MI SEÑOR, AL COPERO YA LO FULMINASTEIS AYER!"]],
  // «El siguiente que me llame Majestad va a la mazmorra.»
  majestad: [["politico", "Mi señor, ¿y «Alteza»? Pregunto por un amigo"], ["escriba", "Mi malignidad, apuntado: «Majestad», mazmorra"], ["guardias", "¡MI SEÑOR, YA HAY CELDA PREPARADA!"]],
  // «Yo quería ser un tirano, no un funcionario.»
  tirano_funcionario: [["politico", "Mi señor, hoy en día viene a ser lo mismo"], ["escriba", "Mi malignidad, el funcionario soy yo. Vos firmáis"], ["tesorero", "Vuestra Oscuridad, el funcionario al menos cobra"]],
  // «¿Alguien sabe dónde he puesto mi capa buena?»
  capa_buena: [["escriba", "Mi señor, la lleváis puesta"], ["tesorero", "Mi malignidad, la empeñamos. Era algo temporal"], ["reina", "EN LA TINTORERÍA, CARI. TENÍA SANGRE"]],
  // «Hoy me he levantado magnánimo. ¡Se me pasará!»
  magnanimo: [["politico", "Mi señor, aguantad así hasta las elecciones"], ["tesorero", "Mi malignidad, que se os pase pronto: sale caro"], ["escriba", "Vuestra Oscuridad, lo apunto por si no se repite"]],
  // «Escriba, apunta: mañana no viene nadie.»
  manana_nadie: [["escriba", "Mi señor, apuntado. Vendrán igual"], ["escriba", "Mi malignidad, eso mismo apunté ayer"], ["escriba", "Vuestra Oscuridad, lo apunto. No servirá de nada"]],
  // «¿Por qué todos empiezan con "Oh, Señor Oscuro"?»
  oh_senor_oscuro: [["escriba", "Mi señor, lo pone el formulario. Casilla uno"], ["politico", "Mi malignidad, probaron «Eh, tú» y acabó mal"], ["teclista", "Mi señor, porque «Oh» afina mejor que «Eh»"]],
  // «Me duele el yelmo.»
  duele_el_yelmo: [["escriba", "Mi señor, eso es la cabeza. El yelmo no duele"], ["teclista", "Mi malignidad, ¿toco más bajito?"], ["reina", "PUES QUÍTATELO, AMOR. AH, NO, QUE NO SALE"]],
  // «Que conste que yo avisé de que gobernar era aburrido.»
  gobernar_aburrido: [["escriba", "Mi señor, consta. Folio tres, con buena letra"], ["politico", "Mi malignidad, por eso lo llaman «legislatura»"], ["teclista", "Mi señor, para eso estoy yo. ¿Otra pieza?"]],
  // «¿Seguro que no se puede hacer esto por carta?»
  por_carta: [["escriba", "Mi señor, las cartas tendría que leerlas yo"], ["tesorero", "Mi malignidad, cada carta es un cuervo. Sale caro"], ["politico", "Vuestra Oscuridad, al votante le gusta veros el yelmo"]],
  // «El mal no descansa. Y por lo visto yo tampoco.»
  el_mal_no_descansa: [["escriba", "Mi señor, el mal no tiene vacaciones. Lo miré"], ["tesorero", "Mi malignidad, descansar no da monedas. Seguid"], ["reina", "DESCANSARÁS CUANDO SEAS UN ESPECTRO, CARI"]],
  // «A ver, el siguiente, que se me enfría la sopa.»
  la_sopa: [["tesorero", "Mi señor, la sopa fría alimenta igual y ahorra leña"], ["escriba", "Mi malignidad, quedan {n} súbditos y una sopa"], ["guardias", "¡MI SEÑOR, YA PASA EL SIGUIENTE!"]],
  // «No recuerdo haber prometido audiencias diarias.»
  audiencias_diarias: [["politico", "Mi señor, lo prometí yo en vuestro nombre. Campaña"], ["escriba", "Mi malignidad, lo firmasteis. Sin leerlo, como todo"], ["reina", "LO PROMETISTE EN LA BODA, CARI"]],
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
  las_guerras: [["tesorero", "Mi señor, y más caras. Mucho más caras"], ["politico", "Mi malignidad, una guerra antes de votar siempre ayuda"], ["guardias", "¡MI SEÑOR, CUANDO QUERÁIS INVADIMOS ALGO!"]],
  // «¡Guardias, más firmes! Que parezca que mando.»
  guardias_firmes: [["guardias", "¡MÁS FIRMES, MI SEÑOR!"], ["guardias", "¡FIRMÍSIMOS, MI SEÑOR!"], ["guardias", "¡MANDÁIS, MI SEÑOR! ¡SE NOTA!"]],
  // «Trescientos años de terror para acabar oyendo problemas de lindes.»
  lindes: [["escriba", "Mi señor, los de lindes son cuatro de cada diez"], ["politico", "Mi malignidad, el linde es el terror del campo"], ["tesorero", "Mi señor, cada linde paga tasa. Dejadlos reñir"]],
  // «Otro día sin que nadie intente derrocarme. ¡Qué desilusión!»
  derrocarme: [["politico", "Mi señor, paciencia. Las elecciones ya llegan"], ["escriba", "Mi malignidad, hay lista de espera. Va despacio"], ["guardias", "¡MI SEÑOR, SI QUERÉIS LO INTENTAMOS NOSOTROS!"], ["reina", "NO ME DES IDEAS, AMOR"]],
  // «¡Que pase el siguiente! Despacio. Sin prisa ninguna.»
  sin_prisa: [["escriba", "Mi señor, despacio vienen. Quedan {n}"], ["teclista", "Mi malignidad, les pongo una marcha lenta"], ["guardias", "¡MI SEÑOR, YA PASA! ¡DESPACITO!"]],
},

// ARCA: lo que le cuesta a la corte cada sentencia, en monedas. Lo apunta el tesorero y se ve tocándole.
//   conceder: solo cuesta conceder lo que se paga con dinero; el precio va por el asunto de la petición (`otro` si
//             habla de dinero sin ser de ninguno de esos asuntos). `concepto` es cómo lo apunta en su cuenta.
//   mazmorra: la sopa y la paja de un preso, cada día que pasa abajo (el día que entra y cada amanecer que sigue).
//   matar:    los impuestos que ese súbdito ya no va a pagar.
arca: {
  conceder: { subvención: 40, pensiones: 30, impuestos: 25, paga: 20, tesoro: 50, multas: 15, seguros: 30, herencia: 35, otro: 20 },
  concepto: { subvención: "Subvención concedida", pensiones: "Pensión concedida", impuestos: "Impuestos perdonados", paga: "Paga concedida",
              tesoro: "Pago a cuenta del tesoro", multas: "Multa perdonada", seguros: "Seguro pagado", herencia: "Herencia pagada", otro: "Gasto concedido" },
  mazmorra: 4,
  matar: 10,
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
