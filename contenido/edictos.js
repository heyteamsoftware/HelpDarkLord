// Hey King · edictos: uno al día, lo lee el pergamino de la mañana. Tienen que ser totalmente surrealistas… y comprobables.
// Lo de dentro del corchete es JSON estricto (lo lee contenido/comprobar.py); el juego los aplica solo (ver sala.html, cumpleEdicto).
//   dia     el día del mandato que le toca (1 a 365). Los que no lo llevan son reserva: salen los días que aún no tienen edicto.
//   tipo    de qué va: raza · clase · asunto · forma (el orden, la música, cómo viene escrita la petición) · mixto
//   texto   140 caracteres como mucho. Tiene que dejar claro a quién toca y qué sentencia queda prohibida u obligada.
//   reglas  lista de { si, prohibe } o { si, solo }. El edicto se cumple si toda regla cuyo «si» casa con la petición se respeta.
//     si       condiciones que tienen que darse todas (sin «si», la regla vale para todo el mundo):
//                raza, clase, estamento, grupo (pueblos · no-muertos), sexo (f · m), de (la raza del vivo, en fantasmas), asunto: listas
//                n: "par" · "impar" · [1, 10] · {"de": 15} · {"a": 9}      puesto de la petición en el día (1 a 20)
//                musica: true/false · pregunta: true (la petición trae interrogante) · saludo: ["Ave"] (cómo empieza el saludo)
//                frases: {"max": 1} · letras: {"max": 60}                    cómo viene de larga
//     prohibe  sentencias que hoy no valen para esos: conceder · denegar · matar · mazmorra · «anterior» (repetir la de antes)
//     solo     las únicas que valen. Nunca «solo mazmorra»: la mazmorra tiene aforo y el edicto sería imposible de cumplir.
const EDICTOS = [
{"id":"gallinas","dia":1,"tipo":"raza","texto":"Hasta medianoche los orcos son legalmente gallinas. A una gallina no se la encierra: se la despluma o se la deja.","reglas":[{"si":{"raza":["orco"]},"prohibe":["mazmorra"]}]},
{"id":"eco","dia":2,"tipo":"forma","texto":"La justicia no tiene eco. Ninguna sentencia puede repetir la anterior, ni aunque le haga ilusión.","reglas":[{"prohibe":["anterior"]}]},
{"id":"paja","dia":3,"tipo":"clase","texto":"El oro es alérgico a la paja. Hoy no se concede nada a la gente del campo, pero se le sonríe.","reglas":[{"si":{"estamento":["campo"]},"prohibe":["conceder"]}]},
{"id":"muertos","dia":4,"tipo":"raza","texto":"Los muertos no pueden morir en horario de oficina. Hoy no se ejecuta a ningún esqueleto, por redundante.","reglas":[{"si":{"raza":["esqueleto"]},"prohibe":["matar"]}]},
{"id":"sagrados","dia":5,"tipo":"asunto","texto":"Los impuestos son hoy sagrados, y lo sagrado no se toca. Toda petición sobre impuestos se deniega con reverencia.","reglas":[{"si":{"asunto":["impuestos"]},"solo":["denegar"]}]},
{"id":"turistas","dia":6,"tipo":"raza","texto":"Los humanos son hoy turistas en su propio reino. A un turista no se le mata ni se le encierra: da mala fama.","reglas":[{"si":{"raza":["humano"]},"prohibe":["matar","mazmorra"]}]},
{"id":"desafina","dia":7,"tipo":"forma","texto":"La generosidad desafina. Queda prohibido conceder nada mientras suene la música.","reglas":[{"si":{"musica":true},"prohibe":["conceder"]}]},
{"id":"luna","dia":8,"tipo":"clase","texto":"Las brujas son hoy testigos de la luna, y la luna no declara. Toda bruja queda denegada por incomparecencia lunar.","reglas":[{"si":{"clase":["bruja"]},"solo":["denegar"]}]},
{"id":"triples","dia":9,"tipo":"raza","texto":"Por una errata, hoy cada goblin cuenta como tres. A tres a la vez no se les dice que no ni se les ejecuta: no hay rayos para tanto.","reglas":[{"si":{"raza":["goblin"]},"prohibe":["denegar","matar"]}]},
{"id":"privado","dia":10,"tipo":"asunto","texto":"La familia es un asunto privado del Estado. Hoy no se concede nada que lleve dentro suegra, cuñado, marido o hijo.","reglas":[{"si":{"asunto":["familia"]},"prohibe":["conceder"]}]},
{"id":"subsuelo","dia":11,"tipo":"raza","texto":"Lo que está bajo tierra no existe hasta que sube. Hoy los enanos constan como no venidos: no se les puede conceder nada.","reglas":[{"si":{"raza":["enano"]},"prohibe":["conceder"]}]},
{"id":"pares","dia":12,"tipo":"forma","texto":"Las peticiones pares pertenecen a ayer, y lo de ayer no se concede. Las impares son de quien las encuentre.","reglas":[{"si":{"n":"par"},"prohibe":["conceder"]}]},
{"id":"maniobras","dia":13,"tipo":"clase","texto":"El ejército está de maniobras imaginarias. Hoy la gente de armas consta en otro sitio y no se la puede encerrar aquí.","reglas":[{"si":{"estamento":["armas"]},"prohibe":["mazmorra"]}]},
{"id":"despacio","dia":14,"tipo":"raza","texto":"Los elfos hablan tan despacio que su petición acaba mañana. Hoy no se les puede denegar: todavía no han terminado.","reglas":[{"si":{"raza":["elfo"]},"prohibe":["denegar"]}]},
{"id":"interrogante","dia":15,"tipo":"forma","texto":"Las preguntas no se contestan: se archivan. Toda petición que traiga una pregunta queda denegada hasta que afirme algo.","reglas":[{"si":{"pregunta":true},"solo":["denegar"]}]},
{"id":"mobiliario","dia":16,"tipo":"clase","texto":"Los funcionarios son hoy mobiliario de oficina. Al mobiliario no se le ejecuta ni se le encierra: se inventaría.","reglas":[{"si":{"estamento":["papeleo"]},"prohibe":["matar","mazmorra"]}]},
{"id":"invitados","dia":17,"tipo":"raza","texto":"Los medianos son hoy invitados de honor. Al invitado se le concede todo, por si acaso se queda a cenar.","reglas":[{"si":{"raza":["mediano"]},"solo":["conceder"]}]},
{"id":"deporte","dia":18,"tipo":"asunto","texto":"Quejarse de la cola es hoy deporte oficial. Al deportista no se le dice que no: se le premia o se le retira.","reglas":[{"si":{"asunto":["cola"]},"prohibe":["denegar"]}]},
{"id":"piedra","dia":19,"tipo":"raza","texto":"Hoy los trolls son piedra a efectos legales, también de noche. A una piedra no se le concede nada ni se la ejecuta.","reglas":[{"si":{"raza":["troll"]},"prohibe":["conceder","matar"]}]},
{"id":"primero","dia":20,"tipo":"forma","texto":"El primero del día siempre tiene razón. El décimo, nunca. Los demás, según sople el sótano.","reglas":[{"si":{"n":[1]},"solo":["conceder"]},{"si":{"n":[10]},"prohibe":["conceder"]}]},
{"id":"mayores","dia":21,"tipo":"clase","texto":"Los niños son hoy mayores de edad hasta la merienda. A un adulto de esa talla no se le concede nada.","reglas":[{"si":{"clase":["nino"]},"prohibe":["conceder"]}]},
{"id":"publico","dia":22,"tipo":"raza","texto":"Desde hoy los zombis cuentan como público. Al público no se le encierra ni se le ejecuta: se le deja mirar.","reglas":[{"si":{"raza":["zombi"]},"prohibe":["mazmorra","matar"]}]},
{"id":"descanso","dia":23,"tipo":"asunto","texto":"Hoy la magia no existe, por descanso del personal. Lo que no existe no se castiga: ni mazmorra ni rayo en asuntos de magia.","reglas":[{"si":{"asunto":["magia"]},"prohibe":["matar","mazmorra"]}]},
{"id":"pajaros","dia":24,"tipo":"forma","texto":"Quien salude con un Ave es hoy legalmente un pájaro. A un pájaro no se le concede nada: se le enjaula o se le suelta.","reglas":[{"si":{"saludo":["Ave"]},"solo":["mazmorra","denegar"]}]},
{"id":"protegidos","dia":25,"tipo":"clase","texto":"La nobleza ha sido declarada especie protegida. Hoy no se ejecuta ni se encierra a ningún noble: se le aguanta.","reglas":[{"si":{"clase":["noble","principe"]},"prohibe":["matar","mazmorra"]}]},
{"id":"bulto","dia":26,"tipo":"raza","texto":"Lo que no se ve no se sentencia. Hoy los fantasmas quedan denegados por falta de bulto.","reglas":[{"si":{"raza":["fantasma"]},"solo":["denegar"]}]},
{"id":"plato","dia":27,"tipo":"asunto","texto":"El hambre es hoy de mala educación. A quien venga por asuntos de comida se le concede sin mirarle el plato.","reglas":[{"si":{"asunto":["comida"]},"solo":["conceder"]}]},
{"id":"pobreza","dia":28,"tipo":"clase","texto":"Hoy la pobreza tributa. Al mendigo se le concede algo, lo que sea, para poder cobrárselo.","reglas":[{"si":{"clase":["mendigo"]},"solo":["conceder"]}]},
{"id":"baile","dia":29,"tipo":"mixto","texto":"Los muertos no bailan. Mientras suene la música, a esqueletos, zombis y fantasmas solo se les puede decir que no.","reglas":[{"si":{"grupo":["no-muertos"],"musica":true},"solo":["denegar"]}]},
{"id":"recuento","dia":30,"tipo":"forma","texto":"Fin de mes: el arca cierra por recuento. Desde la petición quince no se concede nada a nadie, ni las gracias.","reglas":[{"si":{"n":{"de":15}},"prohibe":["conceder"]}]},
{"id":"martes","tipo":"forma","texto":"Se declara martes eterno. Los martes no se madruga: nada de ejecuciones antes de la décima petición.","reglas":[{"si":{"n":{"a":9}},"prohibe":["matar"]}]},
{"id":"sueno","tipo":"forma","texto":"Las mazmorras tienen el sueño ligero. Solo se encierra a alguien con la sala en silencio.","reglas":[{"si":{"musica":true},"prohibe":["mazmorra"]}]},
{"id":"luto","tipo":"clase","texto":"El hierro está de luto. Hoy a ningún herrero se le concede nada que haga ruido, que es todo.","reglas":[{"si":{"clase":["herrero"]},"prohibe":["conceder"]}]},
{"id":"prosa","tipo":"clase","texto":"Hoy rimar es delito. Como los bardos no saben evitarlo, no se les concede nada ni en verso ni en prosa.","reglas":[{"si":{"clase":["bardo"]},"prohibe":["conceder"]}]},
{"id":"malvisto","tipo":"asunto","texto":"Trabajar está mal visto hasta nuevo aviso. Quien venga por asuntos de trabajo no puede salir de aquí con un sí.","reglas":[{"si":{"asunto":["trabajo","gremio"]},"prohibe":["conceder"]}]},
{"id":"escueto","tipo":"forma","texto":"Quien pide en pocas palabras algo esconde. Hoy las peticiones de una sola frase no se conceden.","reglas":[{"si":{"frases":{"max":1}},"prohibe":["conceder"]}]}
];
