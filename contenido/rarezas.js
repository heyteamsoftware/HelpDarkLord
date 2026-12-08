// Hey King · RAREZAS (usuario, 02-12-2026: «implementa todo»). Lo que pasa de vez en cuando en la sala y no es una
// petición de las de siempre: los rayos según a quién le dan, el día que se averían, los fantasmas que recurren, los
// herederos, los que vienen a vaciar la mazmorra, los gremios, las parejas, el troll con su intérprete, lo que opina la
// Reina si se la toca, los guardias, los sueños del Señor Oscuro, la hora del día en la cola y el formulario absurdo
// que el escriba descubre cada día. Lo usa sala.html (ver RAREZAS ahí).
//
// Voces: las frases de los goblins que van dirigidas al Señor Oscuro («Mi señor, …») tienen voz (tools/voz_goblin.py);
// todo lo de la Reina, con la de Ximena (tools/voz_reina.py). Lo de los súbditos y los guardias es solo bocadillo.
// Las peticiones (texto) no pasan de 140 letras.
"use strict";
const RAREZAS = (() => {
  // --- Los formularios absurdos: uno nuevo cada día, que el escriba descubre y guarda en su libro (el álbum)
  const FORMULARIOS = [
    ["4-Z bis", "respirar en la sala"], ["27-B", "quejarse de las quejas"], ["0-0", "solicitar un formulario"],
    ["13-Ñ", "estornudar en presencia del trono"], ["88-Q", "pedir perdón por pedir permiso"], ["5-X triplicado", "tener sombra en horario de audiencias"],
    ["12-Bis-Bis", "mirar al techo sin motivo"], ["71-K", "declarar que no se tiene nada que declarar"], ["3-Ω", "existir los martes"],
    ["40-F", "devolver un sí que no se quería"], ["9-Y", "esperar en la cola de esperar"], ["66-M", "renunciar a renunciar"],
    ["2-P", "tener un pariente sospechoso"], ["101-A", "ser fulminado con preaviso"], ["17-L", "llevar sombrero en la mazmorra"],
    ["55-H", "pensar en voz alta"], ["8-G", "que un fantasma cambie de domicilio"], ["30-C", "pedir prestada una vaca a un muerto"],
    ["14-T", "hacer cola para entrar en la cola"], ["62-R", "rellenar el formulario 62-R"], ["7-W", "llorar con permiso"],
    ["19-S", "saludar al verdugo sin segundas"], ["44-D", "que la Reina no se entere"], ["99-Z", "abrir el formulario 98-Z"],
    ["21-V", "tener frío en la torre"], ["36-J", "tropezar en la alfombra real"], ["50-N", "cambiar de raza por motivos laborales"],
    ["11-E", "solicitar un apellido más malvado"], ["73-U", "dormir en la cola"], ["6-I", "pedir que se lea en voz baja"],
  ];
  const formularios = FORMULARIOS.map(([codigo, para]) => ({ codigo, para,
    dice: `Mi señor, ¡un formulario nuevo! El ${codigo}, para ${para}. Lo guardo en el álbum` }));

  return {
    formularios,
    // --- Los rayos según a quién le dan
    rayos: {
      fantasma: ["Ya estoy muerto, mi señor, pero gracias", "Me ha hecho cosquillas, mi señor", "Lo siento, mi señor: ya lo estaba"],
      fantasmaCola: ["¡LE HA ATRAVESADO!", "NI SE HA DESPEINADO", "¿ESO VALE?"],
      esqueleto: ["CLAC… ¿QUÉ ME HE PERDIDO?", "UN MOMENTO… ¿Y MI RÓTULA?", "YA ESTOY. CREO. FALTA UN DEDO", "¿ME HE MONTADO AL REVÉS?"],
      esqueletoCola: ["SE HA DESMONTADO", "¡SE HA VUELTO A MONTAR!", "QUÉ ENVIDIA DE HUESOS"],
      zombi: ["¿Eso cuenta como denegado?", "¿Me lo devolvéis o lo dejo en depósito?", "No pasa nada, tengo otro. Bueno, tenía"],
      zombiCola: ["SE LE HA CAÍDO UN BRAZO", "¿DE QUIÉN ES ESTE BRAZO?", "¡QUE NADIE LO PISE!"],
      // el día que se averían los ojos
      averia: ["¿Esto es un sí o un no?", "¿Ya está? ¿Era esto?", "Huele a chamuscado. ¿Es bueno?"],
      averiaEscriba: ["Mi señor, los ojos están en garantía. Que vaya el verdugo", "Mi señor, hoy los rayos vienen flojos. Llamo al verdugo",
        "Mi señor, se os ha fundido un ojo. Tengo el formulario de reparación"],
      averiaCola: ["SOLO LO HA TOSTADO", "¿SE HA QUEDADO SIN PILAS?", "QUÉ RAYO MÁS TRISTE"],
    },
    // --- El fantasma del que ejecutasteis ayer vuelve a recurrir
    difunto: {
      saludo: ["Buuu… digo, buenos días, mi señor", "Con permiso, mi señor, y sin cuerpo", "Mi señor, ¡cuánto tiempo! Desde ayer"],
      texto: [
        "Vengo a recurrir lo de ayer. Traigo el formulario de defunción, pero me falta la firma del difunto.",
        "Recurro mi ejecución. El plazo es de un día y yo ya tengo todo el tiempo del mundo.",
        "Ayer me fulminasteis. Pido que conste que yo no había terminado de hablar.",
        "Solicito que me devolváis el cuerpo. Lo tenía a medio pagar.",
      ],
      despues: {
        conceder: ["¡CONCEDIDO! ¿Y AHORA QUÉ HAGO?", "¡VUELVO A ESTAR VIVO! …¿NO? BUENO, CONTENTO IGUAL"],
        denegar: ["PUES ME QUEDO A VIVIR AQUÍ. BUENO, A MORIR", "VOLVERÉ. LITERALMENTE"],
        mazmorra: ["ATRAVIESO PAREDES, PERO SI INSISTÍS…", "¿UNA CELDA? PARA MÍ ES UN PASILLO"],
      },
      cola: ["¡UN FANTASMA!", "ESE ES EL DE AYER", "YO NO LE DEBO NADA"],
    },
    // --- Viudas y herederos, días después de una ejecución
    herederos: {
      pariente: { m: ["el heredero", "el sobrino", "el viudo", "el primo segundo", "el hijo mayor"], f: ["la viuda", "la heredera", "la sobrina", "la hija mayor", "la prima segunda"] },
      saludo: ["Mi señor, con el debido luto", "Mi señor, traigo el testamento", "Mi señor, vengo de negro, que se vea"],
      texto: [
        "Soy {pariente} de {quien}. Ya no necesita la vaca. Yo sí.",
        "Soy {pariente} de {quien}. Reclamo su casa, su vaca y su sitio en la cola.",
        "Soy {pariente} de {quien}. Me dejó en herencia su turno. Vengo a usarlo.",
        "Soy {pariente} de {quien}. Pido sus zapatos. Ya que no los va a usar, que no se pierdan.",
        "Soy {pariente} de {quien}. Dejó dicho que su silla de la taberna es para mí.",
      ],
      despues: {
        conceder: ["¡LA VACA ES MÍA!", "GRACIAS. Y SIN RENCOR. POCO", "ME LO QUEDO TODO. HASTA LAS DEUDAS, QUÉ REMEDIO"],
        denegar: ["PUES ME QUEDO CON EL LUTO", "ESTO SE LO CUENTO A SU FANTASMA"],
        mazmorra: ["¡ESTO NO VENÍA EN EL TESTAMENTO!"],
      },
    },
    // --- Los que vienen a por los presos: si se les concede, se llevan a los de la mazmorra
    vaciar: [
      { raza: "humano", clase: "campesino", saludo: "Mi señor, vengo de la cosecha", texto: "Necesito brazos para la cosecha. ¿Me prestáis a los de la mazmorra? Los devuelvo… en principio.", lleva: 2,
        gracias: "¡VAMOS, QUE LOS NABOS NO SE ARRANCAN SOLOS!", sale: "¿HAY SOPA EN EL CAMPO?" },
      { raza: "esqueleto", clase: "pirata", saludo: "¡Ah del trono!", texto: "Mi barco necesita remeros. Los míos se me desmontan con la humedad. ¿Me dais a los presos?", lleva: 3,
        gracias: "¡TODOS A BORDO! EL MAR ESTÁ A DOS SEMANAS", sale: "YO NO SÉ REMAR" },
      { raza: "humano", clase: "feriante", saludo: "¡Pasen y vean, mi señor!", texto: "Busco un hombre bala para la feria. Bueno, uno o dos. Sin experiencia, que no vuelven.", lleva: 2,
        gracias: "¡AL CAÑÓN, ARTISTAS!", sale: "¿ESTO ES UNA MEJORA?" },
      { raza: "humano", clase: "nigromante", saludo: "Mi señor, saludos de ultratumba", texto: "Necesito voluntarios para un experimento. Vivos, a ser posible. ¿Me dais los de la mazmorra?", lleva: 2,
        gracias: "PERFECTO. NO DUELE. CASI", sale: "¿VOLUNTARIOS? ¿QUIÉN HA DICHO VOLUNTARIOS?" },
      { raza: "goblin", clase: "gestor", saludo: "Mi señor, vengo de una empresa seria", texto: "Busco esclavos. Bueno, «becarios». Pago en experiencia y una galleta al mes.", lleva: 3,
        gracias: "¡BIENVENIDOS A LA FAMILIA! TRAED VUESTRA SILLA", sale: "¿LA GALLETA ES ENTERA?" },
      { raza: "enano", clase: "minero", saludo: "Mi señor, desde el fondo de la mina", texto: "En la mina falta gente. Los presos ya están acostumbrados a la oscuridad. ¿Me los dejáis?", lleva: 2,
        gracias: "¡ABAJO SE ESTÁ FRESQUITO!", sale: "AL MENOS LA MINA TIENE VENTANAS. ¿NO?" },
      { raza: "troll", clase: "peajero", saludo: "Señor grande", texto: "Troll necesita gente para cobrar peaje del puente. Gente lista. O presos. Lo que sobre.", lleva: 1,
        gracias: "¡AL PUENTE! UNA MONEDA POR CABEZA", sale: "¿Y SI NO PAGAN?" },
      { raza: "humano", clase: "bruja", saludo: "Oh, oscuro señor", texto: "Me faltan ingredientes vivos para el caldero. Nada grave: un pelo, un diente, un preso entero.", lleva: 1,
        gracias: "¡AL CALDERO, PRECIOSO!", sale: "¿ENTERO ENTERO?" },
      { raza: "humano", clase: "bardo", saludo: "Mi señor, mi público os saluda", texto: "Monto un coro de mazmorra. Los presos cantan con mucho sentimiento. ¿Me los prestáis para la gira?", lleva: 3,
        gracias: "¡DO, RE, MI, Y A LA CALLE!", sale: "YO SOLO SÉ CANTAR LAS CUARENTA" },
      { raza: "orco", clase: "mercenario", saludo: "Mi señor, vengo a reclutar", texto: "Me falta tropa para una guerra pequeñita. Los presos ya tienen cara de malos. ¿Me los dais?", lleva: 2,
        gracias: "¡FIRMES! YA SOIS EJÉRCITO", sale: "¿HAY PAGA O SOLO GLORIA?" },
    ],
    vaciarEscriba: ["Mi señor, se los llevan atados con un lazo", "Mi señor, celdas libres. Las ventilo", "Mi señor, la mazmorra respira. Por fin"],
    vaciarNadie: ["¿NO HAY NADIE? PUES VAYA MAZMORRA", "VUELVO CUANDO TENGÁIS STOCK"],
    vaciarDenegar: ["PUES CONTRATARÉ A MI CUÑADO", "OTRA VEZ A HACERLO YO SOLO"],
    // --- Protesta de un pueblo que os odia (juego/motor.js, R.boicot): entran en masa, no pagan impuestos unos días; si se les concede, vuelven a pagar
    boicot: {
      saludo: ["¡Señor Oscuro, escuchadnos!", "Mi señor, venimos todos. TODOS", "¡Abrid, que traemos pancartas!"],
      texto: [
        "{pueblo} venimos en masa a protestar. No pagaremos ni una moneda hasta que nos escuchéis. Y ya estamos todos aquí, escuchad. Contentarnos os costará {coste} monedas.",
        "Nos tratáis fatal. {pueblo} hemos decidido dejar de pagar impuestos. Es una protesta. Traemos pancartas. O nos pagáis {coste} monedas, o nos vamos. Y volvemos.",
        "{pueblo} nos declaramos en huelga de impuestos. Pagadnos {coste} monedas y volvemos a pagar. Quizá. Si no, nos vamos. Y volvemos.",
      ],
      quien: "{pueblo}, en protesta",
      mazmorra: ["¡Mi señor, no caben! La mazmorra es para diez y aquí hay cien", "Mi señor, no hay celdas para tanta gente. Se queda en denegar", "¿Todos a la mazmorra? Mi señor, ni apretando. Lo apunto como denegar"],
      despues: {
        conceder: ["¡VICTORIA! VOLVEMOS A PAGAR. EN CUANTO ENCONTREMOS LA BOLSA", "¡HEMOS GANADO! DEJAMOS LAS PANCARTAS EN LA ENTRADA", "ESTÁ BIEN. SEGUIREMOS PAGANDO. QUEJÁNDONOS, PERO PAGANDO"],
        denegar: ["NOS VAMOS. PERO VOLVEREMOS. CON MÁS PANCARTAS", "¡PUES NOS VAMOS! ¡EN UNA SEMANA, OTRA VEZ!", "NOS VAMOS, SÍ. PERO SE APUNTA: VOLVEMOS EN SIETE DÍAS"],
        mazmorra: ["¡REPRESIÓN! ¡HAY QUE ANOTARLO!", "¡SE LLEVAN A UNO! ¡EL RESTO SEGUIMOS SIN PAGAR!"],
      },
      escriba: ["Mi señor, la huelga de impuestos sigue. Han traído bocadillos", "Mi malignidad, siguen sin pagar. Con muy buena letra, eso sí"],
    },
    // --- Gremios: entran todos juntos, habla el que manda; si se lo llevan, los demás corren
    gremios: [
      { raza: "humano", clase: "panadero", n: 4, quien: "El gremio de panaderos", saludo: "Mi señor, en nombre del gremio", texto: "Pedimos que el pan duro deje de usarse como munición. Ya nos encargan barras de asedio y hogazas de dos manos." },
      { raza: "enano", clase: "minero", n: 4, quien: "La hermandad de mineros", saludo: "Mi señor, hablo por todos", texto: "Exigimos que la mina tenga ventanas. Hacia fuera. Las de hacia dentro no sirven." },
      { raza: "esqueleto", clase: "soldado", n: 3, quien: "El sindicato de esqueletos", saludo: "Mi señor, en nombre del sindicato", texto: "Pedimos un plus de peligrosidad. Ya no tenemos carne, pero los perros nos siguen mordiendo." },
      { raza: "zombi", clase: "campesino", n: 4, quien: "La asociación de zombis", saludo: "Mi… señor… hablo… por todos", texto: "Pedimos… que las audiencias… vayan… más despacio. No llegamos… a la sentencia." },
      { raza: "goblin", clase: "inspector", n: 3, quien: "El colegio de inspectores", saludo: "Mi señor, venimos a inspeccionar", texto: "Inspeccionamos la sala del trono. Falta un formulario. Y sobra un dragón en algún sitio." },
      { raza: "orco", clase: "soldado", n: 4, quien: "La compañía de orcos", saludo: "Mi señor, a la orden", texto: "La compañía pide armaduras con agujeros para las orejas. Nos las aplastan desde hace tres guerras." },
      { raza: "elfo", clase: "bardo", n: 3, quien: "La cofradía de bardos élficos", saludo: "Oh, señor, os saludamos a cuatro voces", texto: "Pedimos permiso para cantar las sentencias. Ya tenemos la melodía del «denegado»." },
      { raza: "mediano", clase: "cocinero", n: 4, quien: "La cofradía de cocineros medianos", saludo: "Mi señor, de parte de la cocina", texto: "Pedimos un segundo desayuno oficial en el calendario del reino. Y un tercero, si os sobra." },
      { raza: "troll", clase: "peajero", n: 3, quien: "Los peajeros de los puentes", saludo: "Señor grande, hablamos todos", texto: "Pedimos más puentes. Hay más trolls que puentes. Y debajo de un puente no caben dos." },
      { raza: "humano", clase: "noble", n: 3, quien: "La nobleza ofendida", saludo: "Mi señor, en nombre de la sangre azul", texto: "Pedimos que la cola tenga un carril para nobles. No es por nada: es por todo." },
    ],
    huyen: ["¡CORRED!", "¡SÁLVESE QUIEN PUEDA!", "¡YO NO LE CONOCÍA!", "¡EL GREMIO SE DISUELVE!"],
    // --- Parejas y cosas raras: la sentencia vale para los dos (y en la mazmorra ocupan dos celdas)
    parejas: [
      { raza: "humano", clase: "campesino", sexo: "f", raza2: "humano", clase2: "campesino", sexo2: "m", quien: "Un matrimonio de campesinos", saludo: "Mi señor, venimos los dos",
        texto: "Nos queremos divorciar, pero los dos queremos quedarnos con la vaca. Decidid vos: ¿es de ella o de él?", responde: "uno",
        segundo: ["¡ES MÍA!", "LA VACA ME PREFIERE A MÍ"] },
      { raza: "elfo", clase: "bardo", sexo: "f", raza2: "elfo", clase2: "bardo", sexo2: "m", quien: "Dos bardos gemelos", saludo: "Mi señor, a dúo",
        texto: "Somos gemelos y nadie nos distingue. Pedimos un edicto que obligue a uno de los dos a llevar sombrero.",
        segundo: ["YO NO ME PONGO SOMBRERO", "QUE SE LO PONGA ÉL"] },
      { raza: "orco", clase: "soldado", sexo: "m", raza2: "orco", clase2: "anciano", sexo2: "f", quien: "Un orco y su madre", saludo: "Mi señor, vengo con mi madre",
        texto: "Mi madre dice que la guerra es muy peligrosa y que vuelva a casa antes de las nueve. ¿Puedo?",
        segundo: ["Y QUE SE ABRIGUE", "ES QUE ES MUY BUENO"] },
      { raza: "goblin", clase: "estafador", sexo: "m", raza2: "goblin", clase2: "estafador", sexo2: "f", quien: "Dos socios de confianza", saludo: "Mi señor, una oferta única",
        texto: "Os vendemos el puente de la capital. Sí, el vuestro. A mitad de precio, porque somos dos.",
        segundo: ["OFERTA POR TIEMPO LIMITADO", "SIN PREGUNTAS"] },
      { raza: "esqueleto", clase: "soldado", sexo: "m", raza2: "zombi", clase2: "soldado", sexo2: "f", quien: "Una pareja de no-muertos", saludo: "Mi señor, venimos juntos",
        texto: "Nos queremos casar. Pedimos que el «hasta que la muerte os separe» se cambie por algo más largo.",
        segundo: ["ES QUE YA ESTAMOS MUERTOS", "LA FIESTA ES EN EL CEMENTERIO"] },
      { raza: "enano", clase: "cervecero", sexo: "m", raza2: "enano", clase2: "cervecero", sexo2: "f", quien: "Dos cerveceros rivales", saludo: "Mi señor, uno de los dos miente",
        texto: "Los dos decimos que inventamos la cerveza negra. ¿Quién la inventó: él o ella?", responde: "uno",
        segundo: ["¡FUI YO!", "ÉL SOLO LA BEBE"] },
      // la torre: un mediano a hombros de otro, para parecer alto
      { tipo: "torre", raza: "mediano", clase: "campesino", sexo: "f", raza2: "mediano", clase2: "nino", sexo2: "m", quien: "Un mediano muy alto", saludo: "Mi señor, soy un humano normal",
        texto: "Soy humano y alto, como se ve. Pido entrar en la guardia real, que piden metro ochenta.",
        segundo: ["NO MIRÉIS ABAJO", "SOY SU… RODILLA"] },
      { tipo: "torre", raza: "goblin", clase: "buhonero", sexo: "m", raza2: "goblin", clase2: "nino", sexo2: "m", quien: "Un señor muy serio", saludo: "Mi señor, buenas tardes, soy un adulto",
        texto: "Soy un adulto de estatura normal y vengo a pedir un préstamo de adulto. Sin preguntas.",
        segundo: ["SÍ, SÍ, ADULTO", "ME PICA LA NARIZ"] },
    ],
    // --- El troll y su intérprete: gruñe y el goblin lo traduce mal y a su favor
    troll: {
      grunidos: ["GRRR. GRAAAH. UGH.", "UGH. UGH. GRRRAAAH.", "MRRRF. GRUH.", "AAARGH. GRRR. UGH, UGH."],
      saludo: ["Traduzco, mi señor", "Mi señor, os lo traduzco", "Con permiso, mi señor: traduzco yo"],
      peticiones: [
        { texto: "Dice que os adora y que le regaléis un puente. A mi nombre, por los papeles.",
          despues: { conceder: "DICE QUE GRACIAS Y QUE EL PUENTE ME LO QUEDO YO", denegar: "DICE QUE… MEJOR NO LO TRADUZCO", mazmorra: "DICE QUE ME DEJA SU CUEVA. QUÉ DETALLE", matar: "¡YO SOLO TRADUCÍA!" } },
        { texto: "Dice que tiene hambre y que le deis una vaca. O dos. Y que el intérprete coma gratis.",
          despues: { conceder: "DICE QUE LA VACA PARA MÍ, POR LAS MOLESTIAS", denegar: "DICE QUE OS RESPETA MUCHO. MÁS O MENOS", mazmorra: "DICE QUE SUS MONEDAS ME LAS GUARDE YO", matar: "¡NO MATÉIS AL MENSAJERO! NI AL TRADUCTOR" } },
        { texto: "Dice que sois el señor más guapo del reino y que me subáis el sueldo a mí.",
          despues: { conceder: "DICE QUE OS QUIERE. Y YO MÁS", denegar: "DICE QUE ES BROMA. LO DEL SUELDO NO", mazmorra: "DICE QUE NO ESTÁ DE ACUERDO. YO SÍ", matar: "¡LO HA DICHO ÉL, YO NO!" } },
        { texto: "Dice que quiere ser consejero real. Bueno, que el consejero sea yo y él me lleve en brazos.",
          despues: { conceder: "DICE QUE EMPIEZO MAÑANA", denegar: "DICE QUE VUELVE MAÑANA. CONMIGO", mazmorra: "DICE QUE ME NOMBRA HEREDERO", matar: "¡ACEPTO EL PUESTO, MI SEÑOR!" } },
      ],
      cola: ["¿QUÉ HA DICHO?", "ESE TRADUCE LO QUE LE DA LA GANA", "YO HABLO TROLL Y NO HA DICHO ESO"],
    },
    // --- La Reina, si se la toca: lo que opina del que está pidiendo (voz de Ximena)
    reina: {
      general: ["ESTE ME DA MALA ESPINA, AMOR", "QUÉ ZAPATOS LLEVA. DENIÉGASELO POR LOS ZAPATOS", "A MÍ ME CAE BIEN. NO SÉ POR QUÉ, PERO BIEN",
        "HABLA MUCHO. YO LO MANDARÍA ABAJO", "ESTE VIENE A POR TU TRONO, CARI. SE LE NOTA", "PRECIOSO. DALE LO QUE PIDA, QUE HOY ESTOY DE BUENAS",
        "MÍRALE LAS MANOS. ESTE ROBA", "ME RECUERDA A MI PRIMER MARIDO. RAYO", "QUÉ ABURRIDO. SIGUIENTE, AMOR", "ESE PEINADO ES UNA PROVOCACIÓN",
        "CARIÑO, SI HOY NO FULMINAS A NADIE, ME ABURRO"],
      raza: {
        orco: ["LOS ORCOS HUELEN A GUERRA, CARI", "ESTE ORCO ME HA GUIÑADO UN OJO"],
        esqueleto: ["NO LE VEO LA CARA. BUENO, SÍ: ES TODO CARA", "ESTE NECESITA COMER, AMOR"],
        zombi: ["QUE NO TOQUE LA ALFOMBRA, QUE SE LE CAEN COSAS", "ESTE YA VIENE ENTERRADO DE CASA"],
        goblin: ["LOS GOBLINS SIEMPRE PIDEN ALGO MÁS. VIGÍLALO", "ESTE ES PRIMO DE TU ESCRIBA. NO TE FÍES"],
        troll: ["NO CABE POR LA PUERTA Y AUN ASÍ PIDE", "QUÉ GRANDOTE. ME LO QUEDO DE MUEBLE"],
        elfo: ["LOS ELFOS SE CREEN MÁS GUAPOS QUE TÚ. NI CASO", "ESTE CANTA. LO SÉ. NO LE DEJES"],
        enano: ["HABLA CON LA BARBA, AMOR. NO SE LE ENTIENDE", "ESTE TRAE ORO EN LOS BOLSILLOS. ME LO HUELO"],
        mediano: ["QUÉ MONO. NO LE VEO DESDE AQUÍ, PERO QUÉ MONO", "ESTE YA HA DESAYUNADO DOS VECES"],
      },
      fantasma: ["UN FANTASMA EN MI SALÓN. QUÉ VERGÜENZA, AMOR", "ESE ES EL DE AYER. QUÉ INSISTENTE"],
      grupo: ["VIENEN TODOS JUNTOS PARA QUE NO LOS FULMINES. LISTOS", "A ESTOS LOS MANDABA ABAJO A TODOS, CARI"],
    },
    // --- Los guardias, si se les toca: firmes (o bostezando, por la tarde)
    guardias: {
      firmes: ["¡SIN NOVEDAD!", "¡YO SOLO VIGILO! ¡OPINAR ES OTRO SUELDO!", "¡SIN NOVEDAD, MI SEÑOR!", "¡TODO EN ORDEN!", "¡FIRMES Y ATENTOS!"],
      bostezo: ["AAAAH… SIN NOVEDAD", "¿EH? ¡SIN NOVEDAD! CREO", "NO DORMÍA. VIGILABA CON LOS OJOS CERRADOS"],
    },
    // --- Los sueños del Señor Oscuro: de noche, tocando las zetas
    suenos: ["Sueña con un formulario sin casillas", "Sueña que le conceden algo", "Sueña que la cola se acaba", "Sueña que el escriba no encuentra el sello",
      "Sueña que gana las elecciones por un voto. El suyo", "Sueña con una vaca que pide audiencia", "Sueña que los rayos le salen de colores",
      "Sueña que la Reina le da la razón", "Sueña con un mundo entero que dominar. Con formulario", "Sueña que tiene vacaciones. Se despierta un poco",
      "Sueña que el tesorero sonríe", "Sueña que un esqueleto le pide la mano. La suya", "Sueña que el verdugo se jubila", "Sueña que nadie se queja de nada. Pesadilla",
      "Sueña que el músico toca algo alegre", "Sueña que firma sin leer. Qué miedo"],
    // --- La hora del día en la cola
    hora: {
      comer: ["¿HACEMOS UNA PAUSA PARA COMER?", "ES MEDIODÍA. ¿SE PUEDE IR A COMER Y GUARDAR EL SITIO?", "¡LLEVO TRES HORAS Y ME RUGE LA TRIPA!", "¿ALGUIEN TIENE UN BOCADILLO?"],
      tarde: ["Mi señor, ¿queda mucho?", "Mi señor, ¿cuántos quedan? Pregunto por la cena", "Mi señor, se me cierran los ojos. Bueno, el tintero"],
      ultimo: ["PERDONAD LA HORA, MI SEÑOR", "SIENTO VENIR TAN TARDE. HABÍA COLA", "YA SÉ QUE ES DE NOCHE. SERÉ BREVE. MÁS O MENOS"],
    },
    // --- El abogado de oficio de los condenados (usuario, 02-12-2026): un goblin con una toga que le viene grande. Al
    // MATAR o MAZMORRA, a veces se levanta y protesta (con voz)... y al rato retira la protesta (con voz). Nunca gana
    // un caso: lleva el marcador en su libro (se ve tocándolo). {perdidos} = casos perdidos.
    abogado: {
      protesta: ["¡Protesto!", "¡Protesto, mi señor!", "¡Protesto, Vuestra Oscuridad!", "¡Mi señor, protesto!"],
      // sus alegatos (usuario, 03-12-2026: «50 frases nuevas para el abogado»): al MATAR, uno de «muerte»; a la
      // MAZMORRA, uno de «mazmorra». Con voz, como «¡Protesto!», y luego retira la protesta igual
      muerte: [
        "¡Protesto! Mi cliente ya estaba muerto por dentro.",
        "¡Protesto! Mi cliente tiene una cita mañana. Con el dentista.",
        "¡Protesto! No se puede fulminar a nadie sin el formulario de fulminación sellado.",
        "¡Protesto! Mi cliente aún no ha terminado de pagar la hipoteca.",
        "¡Protesto! La ceniza no puede recurrir la sentencia.",
        "¡Protesto! Mi cliente es alérgico a los rayos.",
        "¡Protesto, mi señor! Muerto, no podrá pagar los impuestos.",
        "¡Protesto! Mi cliente estaba a punto de arrepentirse. Lo tenía en la punta de la lengua.",
        "¡Protesto! Según el artículo tres, eso es desproporcionado. El artículo tres lo acabo de escribir yo.",
        "¡Protesto! Mi cliente tiene siete hijos. O siete gatos. No me ha quedado claro.",
        "¡Protesto! Ejecutar en martes da mala suerte.",
        "¡Protesto! El verdugo no se ha lavado las manos.",
        "¡Protesto! Mi cliente quería morir de viejo. Lo pone en su instancia.",
        "¡Protesto! Esto no tiene vuelta atrás, mi señor. Y yo no tengo goma de borrar.",
        "¡Protesto! Pido clemencia. O, por lo menos, un rayo pequeñito.",
        "¡Protesto! Mi cliente no ha firmado el consentimiento para ser ceniza.",
        "¡Protesto! ¿Y quién barre luego? El limpiador ya va con retraso.",
        "¡Protesto! Mi cliente es inocente. De algo. Seguro que de algo.",
        "¡Protesto! Mi cliente no puede morir hoy: tiene la agenda llena.",
        "¡Protesto! Es la primera vez que viene. Por lo menos, una advertencia.",
        "¡Protesto! Esa pena no aparece en el reglamento. Bueno, sí aparece. En negrita.",
        "¡Protesto! Muerto, mi cliente no podrá votaros en las elecciones.",
        "¡Protesto! Mi cliente tiene la tensión alta. Un rayo no le conviene.",
        "¡Protesto! Solicito un aplazamiento. De unos cuarenta años.",
        "¡Protesto! El acusado aún no ha dicho sus últimas palabras. Ni las primeras.",
        "¡Protesto! Mi cliente se ofrece a rellenar formularios gratis. De por vida. Bueno, de lo que le quede.",
      ],
      mazmorra: [
        "¡Protesto! Mi cliente tiene claustrofobia.",
        "¡Protesto! En la mazmorra no hay cobertura.",
        "¡Protesto! Mi cliente se ha dejado el puchero al fuego.",
        "¡Protesto! La mazmorra no cumple la normativa de humedades.",
        "¡Protesto! Mi cliente es vegetariano, y allí abajo solo dan ratas.",
        "¡Protesto! Mi cliente tiene que sacar al perro. Tres veces al día.",
        "¡Protesto! La mazmorra está llena. Lo sé porque mi último cliente sigue allí.",
        "¡Protesto! Mi cliente le tiene miedo a la oscuridad. Y a las ratas. Y a vos.",
        "¡Protesto! ¿Para siempre? Mi cliente no tiene tanta paciencia.",
        "¡Protesto! Mi cliente propone arresto domiciliario. En vuestro castillo. En la habitación de invitados.",
        "¡Protesto! La celda no tiene vistas.",
        "¡Protesto! Mi cliente es inocente hasta que se demuestre lo contrario. Que es ahora, ya lo sé.",
        "¡Protesto! El carcelero ronca. Eso es una tortura no autorizada.",
        "¡Protesto! Mi cliente pide, al menos, una celda con ventana.",
        "¡Protesto! Mi cliente tiene que trabajar mañana. Es el carcelero.",
        "¡Protesto! Encerrarlo no arregla nada. Bueno, arregla que no esté aquí.",
        "¡Protesto! Mi cliente solicita la libertad condicional. Ya. Antes de entrar.",
        "¡Protesto! Mi cliente es alérgico al moho.",
        "¡Protesto! La comida de la mazmorra atenta contra los derechos del paladar.",
        "¡Protesto! Mi cliente no ha traído pijama.",
        "¡Protesto! Mi cliente promete portarse bien. Lo jura por su madre. Que también está en la mazmorra.",
        "¡Protesto! Ese calabozo tiene goteras desde el reinado anterior.",
        "¡Protesto! Mi cliente exige visitas. Las de su suegra, no.",
        "¡Protesto! Mi cliente no sabe jugar a las cartas. Allí abajo se va a aburrir.",
        "¡Protesto! Mi cliente es demasiado guapo para la mazmorra.",
      ],
      retira: ["Retiro la protesta.", "Retiro la protesta, mi señor.", "Mi señor, retiro la protesta. Perdón.", "…Retiro la protesta."],
      marcador: ["{perdidos} PERDIDOS, 0 GANADOS. VAMOS BIEN", "LLEVO {perdidos} CASOS. NINGUNO GANADO. AÚN", "{perdidos} A CERO. LA TEMPORADA QUE VIENE, SEGURO",
        "MI MARCADOR: {perdidos} PERDIDOS. LOS GANADOS LOS APUNTO EN OTRA HOJA. EN BLANCO", "CASO {perdidos}: PERDIDO. COMO LOS OTROS {antes}"],
      primero: ["NI UN CASO DEFENDIDO. QUÉ PAZ", "TODAVÍA INVICTO. NO ME HAN DEJADO JUGAR"],
      concede: ["¿ESO CUENTA COMO GANADO? … NO, NO ERA MÍO", "¡GANADO! AH, NO. ERA DE OTRO"],
    },
    // --- El limpiador de ceniza (usuario, 02-12-2026): un esqueleto con escoba que entra a barrer después de cada rayo.
    // A veces barre a quien no debe: los pies del siguiente o la calavera del esqueleto que se estaba recomponiendo.
    limpiador: {
      barre: ["BARRO, BARRO", "LA CENIZA NO SE VA SOLA", "OTRO PARA EL CUBO", "SIEMPRE EN LA ALFOMBRA, ¿EH?", "ESTE ERA DE LOS QUE MANCHAN"],
      pies: ["¡EH, QUE YO ESTOY VIVO!", "¡QUE ME BARRE LOS PIES!", "¡OIGA, QUE A MÍ TODAVÍA NO ME HAN FULMINADO!", "¡CUIDADO, QUE TENGO COSQUILLAS!"],
      perdon: ["PERDÓN. LA COSTUMBRE", "AH, TODAVÍA NO. LUEGO VUELVO", "UY. USTED AÚN NO TOCA"],
      cabeza: ["¡EH! ¡QUE ESA ES MI CABEZA!", "¡SUELTE ESO, QUE NO SOY CENIZA!", "¡MI CALAVERA! ¡QUE SE LA LLEVA!"],
      uy: ["UY. ¿ES SUYA?", "PERDÓN, PARECÍA UN HUESO SUELTO", "AH, QUE ESO ERA USTED"],
      gracias: ["GRACIAS. CREO", "ASÍ MEJOR. VEO OTRA VEZ", "QUE NO SE REPITA"],
      brazo: ["¿Y ESTE BRAZO? AL CUBO DE LO ORGÁNICO", "SE HAN DEJADO UN BRAZO. A OBJETOS PERDIDOS", "UN BRAZO. YA VAN TRES ESTA SEMANA"],
    },
    // --- EL HÉROE QUE VIENE A MATARLO (usuario, 05-12-2026): de vez en cuando (nunca el día 1, y como mucho una vez
    // cada pocos días) entra en la cola un héroe con espada que viene a acabar con el Señor Oscuro... y se atasca en la
    // burocracia. La figura: la heroína o el caballero de contenido/npcs.js. Lo del escriba al Señor («Mi señor, …»)
    // tiene voz (tools/voz_goblin.py); lo de la Reina, solo texto; lo del héroe y la cola, bocadillo.
    // --- LOS FAVORES DEVUELTOS (usuario, 08-12-2026): a quien se le concedió algo vuelve días después con un regalo.
    // CONCEDER es aceptarlo (efectos: lo que mueve en el reino); lo demás, no. Texto y bocadillo, sin voz.
    favor: {
      saludo: ["Señor Oscuro, ¿os acordáis de mí? Yo de vos, todas las noches.", "Oh, Señor Oscuro, el único que un día me dijo que sí.",
        "Señor Oscuro, vengo agradecido. Es la primera vez, perdonad si me sale raro."],
      regalos: [
        { texto: "Os traigo una cabra. Muerde, pero con cariño.", efectos: [["despensa", 10]], aceptado: "SE LLAMA ENRIQUETA", rechazado: "NO SE LO DIGÁIS A ELLA" },
        { texto: "Os regalo a mi hijo para el ejército. Come poco y obedece menos.", efectos: [["ejercito", 8]], aceptado: "HIJO, DEVUELVE LA CUCHARA", rechazado: "PUES A CASA NO VUELVE" },
        { texto: "He tejido una bufanda para vuestro yelmo. Mide catorce metros.", efectos: [["popularidad", 5]], aceptado: "ABRIGA TAMBIÉN A LA REINA", rechazado: "ME LA PONDRÉ YO. ENTERA" },
        { texto: "Os traigo mermelada de ortigas. Quien la prueba os teme para siempre.", efectos: [["miedo", 9]], aceptado: "UNTADLA SIN MIRAR", rechazado: "SE LA DOY A MI SUEGRO" },
        { texto: "He bordado vuestro nombre en cuarenta calzoncillos del pueblo.", efectos: [["popularidad", 5], ["legitimidad", 4]], aceptado: "OS LLEVAMOS MUY CERCA", rechazado: "YA ESTÁN PUESTOS" },
        { texto: "Os regalo el nabo más grande de la comarca. Ha costado tres vecinos arrancarlo.", efectos: [["despensa", 12]], aceptado: "LOS VECINOS VAN DENTRO", rechazado: "¿Y AHORA DÓNDE LO PONGO?" },
        { texto: "Os he compuesto una oda que dura tres días. He empezado ya, hace dos.", efectos: [["legitimidad", 7]], aceptado: "ESTROFA CUATROCIENTAS UNA…", rechazado: "LA ACABO EN VUESTRA PUERTA" },
        { texto: "Mi cuñado vigilará la mazmorra gratis. Yo pago por no verlo.", efectos: [["orden", 10]], aceptado: "NO LE DEIS CONVERSACIÓN", rechazado: "POR FAVOR. POR FAVOR" },
      ],
    },
    // --- LAS VISITAS ILUSTRES (usuario, 08-12-2026): una vez al mes viene en persona alguien del reino vecino. Pesa el
    // doble y valen los cuatro botones: cada uno mueve la frontera (efectos). Conceder cuesta `precio`.
    visita: {
      escriba: ["Mi señor, visita ilustre. Sentaos derecho", "Mi señor, el reino vecino en persona. Disimulad la alfombra", "Mi señor, viene alguien importante. No lo fulminéis sin pensarlo dos veces"],
      cola: ["¡ES DE LA REALEZA!", "SE HA COLADO. PERO CON CORONA", "HUELE A JABÓN"],
      efectos: {
        conceder: [["amenazas.tension", -22], ["legitimidad", 3]], denegar: [["amenazas.tension", 12], ["miedo", 4]],
        mazmorra: [["amenazas.tension", 22], ["miedo", 8]], matar: [["amenazas.tension", 35], ["miedo", 14], ["legitimidad", -6]],
      },
      escribaDespues: {
        conceder: ["Mi señor, el vecino se va contento. Es rarísimo"], denegar: ["Mi señor, se va ofendido. Contad con una carta"],
        mazmorra: ["Mi señor, habéis encarcelado a la realeza. Preparo el rescate y las excusas"], matar: ["Mi señor, eso en diplomacia se llama «incidente»"],
      },
      quienes: [
        { raza: "humano", clase: "noble", sexo: "m", quien: "El rey del reino vecino", saludo: "Primo Señor Oscuro, vengo en persona porque las cartas me las contestáis fatal.", precio: 18000,
          texto: "Quiero que me prestéis vuestro trono los fines de semana. El mío tiene una astilla.",
          despues: { conceder: "LO TRAERÉ BARRIDO", denegar: "MI ASTILLA OS RECORDARÁ" } },
        { raza: "humano", clase: "noble", sexo: "f", quien: "La reina del reino vecino", saludo: "Querido Señor Oscuro, qué castillo tan… castillo.", precio: 22000,
          texto: "Vuestra esposa lleva el mismo vestido que yo. Solicito que uno de los dos reinos cambie de color, y pagáis vos.",
          despues: { conceder: "EL MÍO ERA PRIMERO IGUAL", denegar: "HABRÁ GUERRA DE MODISTAS" } },
        { raza: "humano", clase: "principe", sexo: "m", quien: "El príncipe heredero vecino", saludo: "Señor Oscuro, mi padre dice que aprenda de vos. No sabe lo que dice.", precio: 12000,
          texto: "Quiero hacer las prácticas de tirano aquí. Tres semanas, con merienda y un rayo de aprendiz.",
          despues: { conceder: "¡MAMÁ, YA SOY MALO!", denegar: "SERÉ BUENO. POR VUESTRA CULPA" } },
        { raza: "elfo", clase: "embajador", sexo: "f", quien: "La embajadora de los elfos del otro lado", saludo: "Señor Oscuro, vengo con mil años de educación y un enfado reciente.", precio: 15000,
          texto: "Vuestro humo cruza la frontera y nos ahúma las canciones. Solicitamos indemnización por cada estribillo.",
          despues: { conceder: "CANTAREMOS EN VUESTRO HONOR", denegar: "CANTAREMOS EN VUESTRA CONTRA" } },
        { raza: "enano", clase: "embajador", sexo: "m", quien: "El embajador de los enanos del otro lado", saludo: "Señor Oscuro, traigo saludos de mi rey. Cortos, como él.", precio: 16000,
          texto: "Hemos cavado un túnel hasta vuestra despensa sin querer. Solicitamos quedárnoslo, con lo que pille por delante.",
          despues: { conceder: "GRACIAS POR EL QUESO", denegar: "EL QUESO YA NO VUELVE" } },
      ],
    },
    heroe: {
      quien: { m: ["El caballero de la profecía", "Un héroe con espada", "El elegido, según él"], f: ["La heroína de la profecía", "Una heroína con espada", "La elegida, según ella"] },
      saludo: ["¡Tiembla, Señor Oscuro!", "¡Tu reinado de terror acaba hoy!", "¡En guardia, tirano!", "¡Ha llegado tu hora, Señor Oscuro!"],
      texto: [
        "Vengo a mataros. Solicito el formulario de duelo.",
        "La profecía dice que hoy os derroto. ¿Dónde me sellan la profecía?",
        "He venido a acabar con vos. En la puerta me han dicho que antes tengo que coger número.",
        "Vengo a mataros, pero me piden el impreso de intenciones hostiles. ¿Me dais uno?",
        "Solicito un duelo a muerte. Antes de comer, si puede ser: he dejado el caballo mal aparcado.",
        "He cruzado siete reinos para mataros. Pido que me sellen el pasaporte de héroe, que lo llevo vacío.",
        "Me ha elegido la profecía para mataros. ¿Hace falta cita previa o vale con la espada?",
        "Desafío al Señor Oscuro a combate singular. Traigo la espada. El certificado de héroe, no.",
      ],
      // al llegar al pie del trono
      cola: ["¡UN HÉROE!", "¿ESE NO ES EL DE LOS CARTELES?", "YO SOLO VENÍA POR UNA LICENCIA DE PESCA", "QUE ESPERE SU TURNO, COMO TODOS"],
      reina: ["OTRO ELEGIDO, AMOR. ESTE MES VAN TRES", "QUÉ ESPADA MÁS PEQUEÑA. ME DA HASTA PENA", "AMOR, NI TE LEVANTES. NO LO MERECE",
        "EL DEL MES PASADO POR LO MENOS TRAÍA CABALLO", "QUÉ CAPA MÁS VULGAR. SE LA HABRÁ PRESTADO SU MADRE"],
      escribaLlega: ["Mi señor, ¿tiene cita previa para mataros?", "Mi señor, otro elegido. Voy buscando el impreso", "Mi señor, este viene a mataros. Lo apunto en «varios»"],
      // tras la sentencia: lo que dice el héroe (bocadillo) y lo que dice el escriba (con voz)
      despues: {
        conceder: ["¿CUARENTA PÁGINAS? …VUELVO EN UN AÑO", "¿POR TRIPLICADO? ¡LA PROFECÍA NO DECÍA NADA DE ESTO!", "VALE. LO RELLENO Y OS MATO. EN ESE ORDEN"],
        denegar: ["¡ESTO NO QUEDA ASÍ! ¡VOLVERÉ CON MÁS ESPADA!", "¡ME QUEJARÉ A LA PROFECÍA!", "¿DENEGADO? ¡PERO SI SOY EL ELEGIDO!"],
        mazmorra: ["¿TAMBIÉN HAY COLA EN LA MAZMORRA?", "¡UN HÉROE NO HACE COLA! …¿QUÉ NÚMERO TENGO?"],
      },
      escriba: {
        conceder: ["Mi señor, le he dado el formulario de duelo. Cuarenta páginas, por triplicado", "Mi señor, el formulario de duelo. Que lo traiga firmado por su madre"],
        mazmorra: ["Mi señor, a la cola de la mazmorra. Tiene el número cuarenta y tres", "Mi señor, a la mazmorra. Allí abajo hay otros tres elegidos"],
        matar: ["Mi señor, apunto: profecía no cumplida. Otra más"],
      },
      colaMatar: ["PUES VAYA PROFECÍA", "ERA EL ELEGIDO… ¿Y AHORA QUÉ?", "YO SABÍA QUE NO ERA ESE"],
      reinaDespues: ["NI UN RASGUÑO. QUÉ DECEPCIÓN DE HÉROE", "LOS HÉROES DE AHORA YA NO SON LO QUE ERAN, AMOR"],
    },
    // --- LOS QUE SE CUELAN (usuario, 05-12-2026): un goblin bajito o un mediano se mete delante en la cola, los de
    // detrás protestan, el guardia va, lo señala y lo manda al final. Solo bocadillos: no cambia nada de la partida.
    colado: {
      cuela: ["PERDÓN, SOLO ES UNA PREGUNTA", "VENGO CON ESE", "ES QUE TENGO PRISA", "YO ESTABA AQUÍ ANTES. EN ESPÍRITU", "NO ME VEIS, SOY MUY BAJITO"],
      protesta: ["¡EH, A LA COLA!", "¡OIGA, QUE HAY COLA!", "¡QUE YO ESTABA ANTES!", "¡LISTILLO!", "¡GUARDIA, QUE SE HA COLADO!"],
      otra: ["¡TODOS A LA COLA!", "¡SIEMPRE LOS MISMOS!", "¡Y ENCIMA SONRÍE!"],
      guardia: ["¡AL FINAL, LISTILLO!", "¡A LA COLA, COMO TODOS!", "¡CIRCULE HACIA ATRÁS!"],
      vuelve: ["PUES NADA, AL FINAL", "MERECÍA LA PENA INTENTARLO", "LA PRÓXIMA VEZ ME DISFRAZO"],
      suerte: ["¡ME HA SALIDO BIEN!", "¡LO HE CONSEGUIDO! ¿Y AHORA QUÉ PIDO?"],   // despachan al de delante antes de que llegue el guardia
    },
  };
})();
if (typeof module !== "undefined") module.exports = RAREZAS;
