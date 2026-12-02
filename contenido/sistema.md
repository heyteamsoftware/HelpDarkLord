# Hey King · el sistema de juego (v1)

Qué hace que ganes o pierdas. **Todo es propuesta** salvo lo marcado como «decidido»; los números son de partida y
se ajustarán con un simulador antes de tocar el juego.

## 0. Lo primero (manda sobre todo lo demás)

**Decidido (usuario, 01-12-2026):**

1. **Lo más importante es que haga reír.** Es un juego surrealista: tienen que darse situaciones absurdas todos
   los días, jugando con el lore y con la burocracia. Una variable, una crisis, un edicto o un informe que solo
   mueve números y no deja un chiste, se cambia o se quita. El sistema va detrás del chiste, nunca delante.
2. **Es un juego de chill.** No puede ser difícil. Las variables no están para castigar: están para que no dé
   igual pulsar siempre el mismo botón (el spam) y para que el reino conteste con algo gracioso.
3. **El jugador siempre sabe cómo va**, porque se lo dicen claro: una vez por semana el **consejo de ministros
   goblins** y, entre consejo y consejo, el goblin político de la sala, de vez en cuando y sin agobiar (punto 7).

Todo lo que sigue se lee con estas tres normas por delante. Donde algo de abajo suene a simulador exigente, gana
lo de aquí.

## 1. De qué va la partida

**Decidido (usuario, 01-12-2026):**

- El Señor Oscuro manda porque se impuso a sus enemigos en el campo de batalla, pero **quería ser un buen
  gobernante**.
- **Objetivo:** aguantar **365 días en el poder** y **ganar las elecciones**.
- El sistema tiene **muchas variables** (hasta 50) y no es simple: relación con las razas, con la Reina, con los
  funcionarios goblins, el tesoro, la popularidad, la usurpación del trono, las guerras…

De ahí sale el dilema que sostiene todo lo demás:

> **El miedo te mantiene en el trono; el cariño te gana las elecciones. No se pueden tener los dos a tope.**

Un tirano llega al día 365 y pierde la votación. Un blando gana todas las encuestas y no llega a votarlas: lo
derrocan antes. El buen gobernante es el que aguanta en medio.

## 2. Las reglas del sistema

1. **Solo hay cuatro botones.** Todo se mueve por lo que se decide en cada petición. No hay menús de gobierno.
2. **Las peticiones ya llevan lo que hace falta.** Quién pide (raza, clase y su estamento), de qué va (`asunto`) y
   lo que cuesta. Los efectos se calculan con tablas a partir de eso: las 7.300 no necesitan efectos escritos a
   mano. Solo las especiales (cadenas, crisis) llevan los suyos.
3. **Toda variable tiene dos maneras de ir mal:** por abajo y por arriba. Orcos enfadados se amotinan; orcos
   demasiado contentos se creen que mandan.
4. **Las variables tiran unas de otras cada noche** (punto 5). Lo que hoy es un gasto mañana es un motín.
5. **Nada te mata por sorpresa.** Toda amenaza avisa tres veces antes de estallar, y cuando estalla es una crisis
   de varios días que se puede salvar decidiendo bien.
6. **Las consecuencias llegan por lo que ya existe:** el pergamino de la mañana, peticiones que solo vienen si pasa
   algo, cortesanos que piden la palabra y los papeles de los secretarios. No hay eventos de sala nuevos.
7. **No hay barras ni números en pantalla.** El estado del reino se cuenta con palabras: claro en el consejo de
   ministros de cada semana y en los recordatorios del político, y con las cosillas de cada goblin en los papeles
   de diario (punto 7).

## 3. Las 50 variables

Todas van de 0 a 100 salvo el Tesoro (monedas) y la Mano (un eje). Entre paréntesis, el valor con el que empiezan.

### A. Los diez pueblos (relación con cada raza)

| # | Variable | Qué te da | Si baja | Si sube de más |
|---|---|---|---|---|
| 1 | Humanos (45) | Casi todos los impuestos y la siembra | Dejan de pagar; crece la Resistencia | Los orcos se ponen celosos |
| 2 | Orcos (55) | El ejército | Motín | Se creen que mandan: quieren guerra |
| 3 | Goblins (60) | El papeleo y el comercio | Todo se atasca | Enchufes: sube la Corrupción |
| 4 | Enanos (50) | Las minas: el oro del Tesoro | Huelga minera | Los elfos se ofenden |
| 5 | Elfos (25) | Cultura: te dan Legitimidad | Alimentan la Resistencia | Los orcos se ofenden |
| 6 | Medianos (50) | La Despensa | Acaparan; contrabando | Engordan los precios |
| 7 | Trolls (50) | Puentes y obras: por ellos pasa el comercio | Cortan los puentes | Suben el peaje a todo el reino |
| 8 | Esqueletos (45) | Mano de obra barata | El FLE para: descanso eterno | Los vivos piden morirse |
| 9 | Zombis (50) | La horda: hacen bulto en todo | Horda sin control: baja el Orden | Lo llenan todo |
| 10 | Fantasmas (40) | Memoria: lo cuentan todo | Encantan la Torre: la Reina no duerme | Asustan gratis: te quitan el Miedo |

- **Fricciones.** Lo que se concede a una raza le quita un tercio a su rival: orcos ↔ elfos, enanos ↔ elfos,
  humanos ↔ orcos, medianos ↔ trolls, vivos ↔ no-muertos.
- **Los zombis van con retraso:** todo lo que se les hace cuenta cinco días después.
- **Cada MATAR añade un fantasma resentido** (la muerte no cierra el expediente): baja la relación con los
  fantasmas y ese muerto puede volver a la cola.

### B. Los siete estamentos (relación con cada oficio, sea de la raza que sea)

| # | Variable | Quiénes | Si baja |
|---|---|---|---|
| 11 | El campo (50) | Campesinos, pastores, leñadores, pescadores | Baja la cosecha |
| 12 | La villa (50) | Artesanos, taberneros, mercaderes, mineros | Sube la Huelga |
| 13 | Los funcionarios (55) | Escribanos, recaudadores, inspectores, gestores | Sube el Papeleo |
| 14 | Las armas (55) | Soldados, veteranos, guardias, mercenarios | Baja el Ejército |
| 15 | La magia (45) | Brujas, magos, videntes, nigromantes | Maldiciones sin licencia; nadie levanta esqueletos |
| 16 | La nobleza (40) | Nobles, princesas, mayordomos, embajadores | Sube la Conspiración |
| 17 | La calle (50) | Mendigos, feriantes, bardos, niños, ladrones | Los bardos cantan contra ti: baja la Popularidad |

Cada petición mueve a la vez su raza y su estamento: una elfa noble cuenta para los elfos y para la nobleza.

### C. La Torre (los que están en la sala)

| # | Variable | Qué quiere | Si baja |
|---|---|---|---|
| 18 | La Reina Belladona (50) | No aburrirse. Odia las rachas y la sangre en la alfombra | Se levanta y se va; alimenta la Conspiración |
| 19 | La madre de la Reina (30) | Nada le parece bien. Pasa revista los jueves | Hunde el humor de la Reina toda la semana |
| 20 | Tachón, el escriba (60) | Orden y papel: que se cumpla el edicto | «Pierde» expedientes; sus papeles se vuelven vagos |
| 21 | El político (50) | Que le hagan caso y no hundir a un pueblo entero en un día | Te dice lo que quieres oír; apoya al rival |
| 22 | El tesorero (50) | El arca llena | Maquilla las cuentas; sube la Corrupción |
| 23 | El músico (50) | Que le guste su música a alguien | Toca mal: la Reina se aburre antes |
| 24 | Úrsulo, el verdugo (35) | Trabajo: cada rayo le quita el oficio | Descuida la mazmorra: fugas |
| 25 | Los guardias (60) | Cobrar y que no le toque siempre a Derecho | Miran para otro lado el día del golpe |

**La lealtad de un secretario es el humor de su papel.** En el consejo de ministros todos dicen la verdad y se
les entiende (punto 7); lo que cambia es cómo: con el tesorero contento lo cuenta con detalle y con consejo, con
el tesorero enfadado lo suelta de mala gana («el arca está vacía; no pienso añadir nada»). Lo mismo el político
con los pueblos, el escriba con el archivo y el verdugo con la mazmorra. Los cuatro son goblins y primos: la relación con los goblins (3) tira de
los cuatro.

### D. El Estado

| # | Variable | Qué es | Si se va de las manos |
|---|---|---|---|
| 26 | Tesoro | Las monedas del arca: lo que entra por los Impuestos menos lo que se gasta | Vacío: nadie cobra. Rebosante: Hacienda ahoga y baja la Popularidad |
| 27 | Compromisos | Gasto fijo de cada día: pensiones, pagas y subvenciones concedidas, sopa de presos | Se comen el Tesoro sin que hagas nada |
| 28 | Despensa (60) | Grano y sopa | Vacía: sube el Hambre |
| 29 | Impuestos (50) | Cuánto aprieta Hacienda: respiración, sombra, diezmo, multas y tasas. Lo sube y lo baja cada sentencia sobre impuestos | Flojos: el arca no se llena. Apretados: baja la Popularidad, los humanos dejan de pagar y crece la Resistencia |
| 30 | Ejército (60) | Su fuerza y si cobra (hoy, en vales de sopa) | Débil: te invaden. Sin cobrar: motín. Fuerte y parado: quiere guerra |
| 31 | Orden público (60) | Que el reino funcione sin que mires | Bajo: saqueos. Alto de más: sube el Miedo y baja la Popularidad |
| 32 | Mazmorra | Presos (ya existe: tiene aforo) | Llena: no cabe nadie y cuesta sopa |
| 33 | Papeleo (40) | Expedientes atascados | Todo tarda: los efectos buenos llegan tarde |
| 34 | Censo (100) | Súbditos vivos: contribuyentes y votantes | Cada muerto es un impuesto y un voto menos |
| 35 | Cementerio (50) | Sitio para los muertos | Lleno: los muertos vuelven a casa |

### E. La fama

| # | Variable | Qué mide | Por abajo | Por arriba |
|---|---|---|---|---|
| 36 | Popularidad (40) | Cuánto te quiere el pueblo | Revuelta | Te pierden el respeto: baja el Miedo |
| 37 | Miedo (60) | Cuánto te temen. Se olvida solo: baja cada noche | Conspiran sin esconderse | Nadie te vota |
| 38 | Fama de justo (50) | Que casos iguales tengan sentencias iguales | Impugnan todo | — |
| 39 | Palabra (50) | Edictos cumplidos | Nadie obedece los edictos | — |
| 40 | Legitimidad (30) | ¿Gobernante o usurpador? Empieza baja: ganaste una guerra, no una votación | El Elegido tiene público | — |
| 41 | Mano (0) | Eje de blando (−100) a de hierro (+100), según las últimas cien sentencias | Blando: te toman el pelo | De hierro: te odian |

### F. Las amenazas (empiezan dormidas, en 0 a 20)

| # | Variable | Qué la despierta | En qué acaba |
|---|---|---|---|
| 42 | Conspiración | Poco Miedo, Reina aburrida, nobleza y guardias descontentos, arca vacía | **Usurpación del trono** |
| 43 | La Resistencia del Bien | Humanos y elfos enfadados, héroes consentidos | Atentado o levantamiento |
| 44 | El Elegido | Poca Legitimidad, héroes matados (mártires), profecías concedidas | Tobías se despierta: batalla final |
| 45 | Los Nostálgicos | Orcos sin cobrar o demasiado mimados, ejército parado | La guerra pequeña |
| 46 | Tensión con el reino vecino | Ejército débil, elfos y enanos enfadados, poco Miedo | **Guerra** |
| 47 | Huelga | La villa, los enanos y los esqueletos enfadados | Huelga general: no entra una moneda |
| 48 | Hambre | Despensa vacía, campo y medianos enfadados | Hambruna y saqueos |
| 49 | Corrupción | Goblins muy contentos, tesorero enfadado, mucho Papeleo | El Tesoro tiene un agujero y nadie sabe de cuánto |
| 50 | El candidato rival | Sube con todo lo que haces mal; desde el mes 12 es la encuesta | Te gana las elecciones |

## 4. Qué mueve cada sentencia

Cada sentencia hace seis cosas, por este orden. Los números son de partida.

**1. A quién.** Relación con su raza y con su estamento.

| | Raza | Estamento | Miedo | Además |
|---|---|---|---|---|
| CONCEDER | +3 | +2 | −1 | Lo que cueste, y el asunto a su favor |
| DENEGAR | −1 | −1 | 0 | Papeleo +1 (recurrirá), y el asunto en contra |
| MAZMORRA | −3 | −2 | +2 | Un preso más (sopa cada día), Orden +1, guardias −1 |
| MATAR | −6 | −3 | +4 | Censo −1, un fantasma más, verdugo −2, Reina −1, Papeleo +1 (acta por triplicado) |

- **Repetir castiga.** La segunda vez en el día que se le hace lo mismo a una raza cuenta vez y media; desde la
  tercera, doble. (Son las frases de «insiste» que ya dice el político.)
- **Se acostumbran.** Por encima de 70, conceder suma la mitad. Por debajo de 30, denegar resta el doble.
- **Los personajes con nombre pesan doble:** Grumbak es los herreros; Thorda, el sindicato.

**2. De qué.** El asunto de la petición empuja una variable del Estado, a favor si se concede y en contra si no.

| Asuntos | Mueven |
|---|---|
| impuestos, multa, licencia, herencia, seguro, precios | Impuestos (conceder es perdonar: Hacienda afloja y mañana entra menos en el Tesoro) |
| subvención, pensión, paga | Compromisos: gasto que se queda para siempre |
| comida, animales | Despensa y Hambre |
| ejército | Ejército y Nostálgicos |
| héroes, profecías | Resistencia y el Elegido |
| justicia, vecindad, lindes, vivienda | Orden público |
| mazmorra, miedo | Miedo |
| trabajo, gremio, horario | Huelga |
| uniforme | Palabra (son leyes tuyas: la del negro, la de los pinchos) |
| censo, cola, objetos perdidos | Papeleo |
| cultura, fiestas, escuela, honor, familia | Popularidad y Legitimidad |
| comercio, transporte, obras | Tesoro a la larga, y Corrupción |
| muerte, almas | Cementerio y fantasmas |
| magia | La magia (estamento) |
| salud | Censo |
| la corte | La Reina y la Torre |

**3. Cuánto.** El coste en monedas, que ya existe (el papel del tesorero).

**4. Quién mira.** Cada uno de la Torre reacciona según lo que quiere (tabla C): el tesorero sufre con cada gasto,
Tachón con cada edicto roto, Úrsulo con cada rayo, la Reina con la cuarta sentencia igual seguida.

**5. La ley del día.** Cumplir el edicto sube la Palabra; saltárselo la baja y enfada al escriba.

**6. El precedente.** Si en los últimos diez días se le concedió a una raza lo que hoy se le niega a otra por el
mismo asunto, baja la Fama de justo. Si se mantiene el criterio, sube.

**Peticiones que cambian las reglas.** Unas pocas no mueven números: cambian cómo se cuenta. «El voto para los
muertos» hace que esqueletos y fantasmas voten el día 362; «tres goblins cuentan como un adulto» divide por tres
el censo goblin. Llevan su efecto escrito a mano.

## 5. El cierre del día

Cuando todos salen andando y la sala se queda vacía, el reino echa cuentas:

1. **Tesoro** = lo que había + recaudación (según los Impuestos, el Censo y la relación con humanos y enanos) − Compromisos −
   sopa de presos − lo que se lleve la Corrupción.
2. **Despensa** = + cosecha (el campo, los medianos y el mes del año) − lo que comen el Censo, el Ejército y los
   presos. Si llega a cero, sube el **Hambre**.
3. **El Ejército cobra:** si el Tesoro no llega, se le paga en vales y pierde fuerza; con él bajan los orcos y las armas.
   Y los **Impuestos** pasan factura: apretados, cada noche restan Popularidad y relación con los humanos; flojos, la suman.
4. **Miedo** pierde 2 cada noche: el miedo se olvida. Hay que alimentarlo o aprender a vivir sin él.
5. **Popularidad** se acerca un poco a la media de los diez pueblos, pesada por cuántos son.
6. **Conspiración** sube si el Miedo está por debajo de 40, si la Reina, la nobleza o los guardias están por
   debajo de 30 o si el Tesoro está vacío. Baja con el Miedo por encima de 60.
7. **Resistencia** y **el Elegido** suben con humanos y elfos enfadados y con poca Legitimidad.
8. **Nostálgicos** suben con el Ejército sin cobrar, o fuerte y parado.
9. **Tensión con el vecino** sube con el Ejército débil y baja con el Miedo.
10. **Huelga, Hambre y Corrupción** suben según la tabla F.
11. **Los jueves** pasa revista la madre de la Reina: mira la alfombra, el arca y la mazmorra, y su opinión fija
    el humor de la Reina hasta el jueves siguiente.
12. **El rival** suma un poco de todo lo que está en rojo.

Lo que más se ha movido sale al día siguiente en el pergamino de la mañana, debajo del edicto: una o dos líneas
(«Los enanos han dejado de cantar en la mina», «El arca suena a hueco»).

## 6. Avisos, crisis y maneras de caer

**Con el juego en chill (punto 0):** una crisis es sobre todo una semana de situaciones cómicas en la cola, no un
examen. Nadie cae por un despiste: para caer hay que haber desoído al consejo de ministros varias semanas
seguidas en lo mismo. Los umbrales de abajo se ajustarán en el simulador con esa idea: el jugador que varía sus
sentencias y hace un poco de caso a los goblins llega al día 365 sin sufrir.

Toda amenaza pasa por tres escalones:

| Nivel | Qué pasa |
|---|---|
| 60 · **rumor** | Lo dice el político o la Reina y sale en el pergamino de la mañana |
| 80 · **crisis** | Empieza una cadena de peticiones de tres a siete días: los implicados vienen a la cola |
| 100 · **desenlace** | Se resuelve según lo decidido en la crisis y cómo esté el reino |

Las crisis posibles:

| Crisis | La dispara | Si sale mal |
|---|---|---|
| **Golpe palaciego** | Conspiración. Lo encabeza quien peor esté: la Reina, la nobleza, el político o los guardias | **Usurpación: caes** |
| **Revuelta** | Popularidad por los suelos y poco Orden | **Caes** |
| **Bancarrota** | Tesoro a cero tres días seguidos | Motín de la tropa: **caes** si no hay guardias leales |
| **La guerra pequeña** | Nostálgicos | Ganes o pierdas, cuesta Tesoro, Despensa y Censo |
| **Guerra con el reino vecino** | Tensión | Dura de 10 a 20 días (ver abajo). Derrota: **caes** o pagas tributo |
| **La batalla final, esta vez sí** | El Elegido | Tobías llega despierto: **caes** si la Legitimidad es baja |
| **Huelga general** | Huelga | Días sin recaudación |
| **Hambruna** | Hambre | Baja el Censo; saqueos |
| **Los muertos vuelven a casa** | Cementerio lleno | Vivos y no-muertos enfrentados en cada casa |
| **La Reina hace las maletas** | La Reina a cero | Se va con su madre… y puede volver de candidata |

**Una guerra es un estado, no un botón.** Mientras dura, cambia quién viene a la cola (reclutas, viudas,
proveedores, desertores), el Tesoro y la Despensa bajan cada noche y el pergamino da el parte. Se gana con
Ejército, paga al día y aliados (los enanos ponen las armas, los trolls los puentes, los medianos el rancho).
Ganarla da Miedo y Legitimidad; perderla es caer o quedar tributario.

**Maneras de caer antes del día 365:** usurpación, revuelta, motín, derrota en guerra y la batalla final.

## 7. Qué ve el jugador

**Decidido:** nada de barras, números ni flechas: solo palabras. Y hay tres maneras de enterarse, de más clara a
más goblin:

**1. El consejo de ministros goblins, una vez por semana** (al amanecer de los días 8, 15, 22…, con lo de los
siete días anteriores; 52 en el año). Decidido por el
usuario el 01-12-2026: dan consejos sobre qué va bien y qué va mal en el reino, **con palabras y de forma clara**.

- Los ministros son los goblins de la sala, cada uno con su cartera: el tesorero (el arca, los impuestos y la
  despensa), el político (los pueblos, los oficios y la popularidad), el escriba (el censo, el papeleo, la
  palabra dada y lo que le cuenta el verdugo del orden y la mazmorra) y el músico (el ambiente de la Torre: la
  Reina, su madre y el miedo que dais). Son los mismos cuatro que presenta el manual del trono el día 1.
- Cada consejo dice **pocas cosas**: lo que mejor va, lo que peor va y un consejo para la semana. Nunca la lista
  entera de variables.
- **Primero la frase clara, después la cosilla del goblin.** «Los orcos están enfadados: lleváis ocho días sin
  darles nada. Yo les daría algo, aunque fuera una gallina.» La gracia va detrás del dato, no en su lugar.
- **Es el freno del spam.** Si la semana ha sido de un solo botón, el consejo lo dice con todas las letras y
  cuenta lo que ha pasado por ello: «Esta semana lo habéis concedido todo. El arca os lo agradece desde el
  fondo, que es donde está.» «Esta semana habéis fulminado a tantos que la cola viene con las botas ya quitadas,
  por ahorrar.»
- Cómo se presenta (hecho, v1): antes del pergamino de la mañana, en las mismas hojas que el manual del trono:
  una portada y un papel por ministro, con él iluminado en la sala y diciéndolo de viva voz. El título dice si lo
  suyo «va bien» o «va mal». Se puede levantar el consejo de un toque. Textos en `contenido/jornada.js`
  (`ministros`); qué mira cada uno, en `hazConsejo` de `sala.html`. En esta primera versión, con lo que el juego
  ya apunta: el escriba, si conceder o denegar pasan del 60 % (los rayos, del 35 %), si se pulsa la mazmorra
  llena más de 70 veces a la semana y si se rompe más de la mitad de lo que el edicto tocaba; el tesorero, si lo
  concedido pasa de 50 monedas al día o los rayos de 120; el político, el pueblo peor (o mejor) tratado; el músico,
  3 desalojos o más, si a la Reina no se le hace caso nunca (en la semana) y el miedo. Umbrales medidos con
  `node tools/simulador.js`: quien aporrea un botón lo oye la primera semana; al jugador normal le dicen «todo va
  bien» el 92 % de las semanas. Las variables de verdad llegarán con el sistema de las 50.

**2. El goblin político, en la sala, de vez en cuando.** Entre consejo y consejo recuerda los consejos de esa
semana: solo el más importante o los dos más importantes, como mucho un par de veces por jornada, nunca pisando a
otro personaje que esté hablando y nunca dos veces seguidas el mismo. Sin agobiar: si el jugador ya le está
haciendo caso, se calla o lo celebra.
*Hecho (v1):* hacia la sentencia 6 y la 14, de las dos cosas que peor iban (sin repetir tema); si ese día ya se
está corrigiendo, lo celebra una vez y de eso no vuelve a hablar hasta el consejo siguiente.

**3. Los papeles de diario,** que ya existen. Aquí sí caben las cosillas de los goblins: el tesorero no escribe
«el arca está vacía», escribe «he empezado a contar también los botones». Son el adorno y el chiste del día; lo
que hay que saber ya lo ha dicho claro el consejo.

| Quién | Su papel | Qué cuenta |
|---|---|---|
| El escriba | Hoy · Archivo (ya existen) | Además: Censo, Papeleo, Palabra y Fama de justo |
| El político | La corte (ya existe) | Los diez pueblos, los siete estamentos, Popularidad, rumores y, desde el mes 12, la encuesta |
| El tesorero | El arca (ya existe) | Tesoro, Impuestos, Compromisos, Despensa y lo que se le debe a la tropa |
| El verdugo | La mazmorra (ya existe) | Presos, Orden, Miedo y fugas |
| El músico | El ambiente (nuevo) | La Reina, su madre y cómo está cada uno de la Torre |
| Pergamino de la mañana | Parte del reino | Lo que cambió anoche y los avisos |

Y la voz: la Reina, el político y el tesorero ya comentan cada sentencia; el político, además, recuerda los
consejos de la semana.

## 8. Cómo se aprende: un bloque por mes

Cincuenta variables de golpe no se entienden. Empiezan activas catorce (los diez pueblos, el Tesoro, la Reina, el Miedo y la
Popularidad) y cada mes despierta un bloque, que es el tema del mes del calendario:

| Mes | Tema | Despierta |
|---|---|---|
| 1 | Se abren las audiencias | Los diez pueblos, Tesoro, la Reina, Miedo y Popularidad |
| 2 | La campaña de la renta | Impuestos, Compromisos, Corrupción, el tesorero |
| 3 | El censo | Censo, Papeleo, los estamentos, el escriba |
| 4 | La siembra | Despensa, Hambre, el campo |
| 5 | Las maniobras | Ejército, Nostálgicos, tensión con el vecino |
| 6 | El verano de la armadura negra | Palabra, Fama de justo, Mano |
| 7 | La feria | Huelga, la villa, la calle |
| 8 | La cosecha | Orden público, mazmorra, el verdugo, los guardias |
| 9 | El mes de los difuntos | Cementerio, Legitimidad, la Resistencia y el Elegido |
| 10 | Las obras de la Torre | Conspiración, la nobleza, la madre de la Reina |
| 11 | El invierno de la sopa | Todo a la vez: es el mes con más lío (más situaciones, no más castigo) |
| 12 | La campaña electoral | El rival y la encuesta |

Una variable dormida no puede hacerte caer. Las crisis graves no empiezan antes del mes 3.

## 9. Las elecciones

**Decidido (usuario, 02-12-2026):** las elecciones son un evento especial **al acabar las audiencias del día 365**
(no hay días sin cola). **Se gana de una sola manera:** ganando esas elecciones. Lo de abajo (los días 361 a 364 y los
ocho finales) queda como idea antigua; lo que hay hecho está en «Hecho (v1)», al final de este punto.


| Día | Qué pasa |
|---|---|
| 361 · Reflexión | El escriba lee el resumen del mandato. No hay cola |
| 362 · Votación | Vota cada pueblo según su relación contigo; pesa lo que quede de él en el Censo |
| 363 · Recuento | Cuenta Tachón. Con Corrupción alta el recuento se tuerce, y no siempre a tu favor |
| 364 · Impugnaciones | Con poca Fama de justo, te las impugnan todas |
| 365 · Resultado | Sale el final |

**Quién es el rival** lo decide la partida: es aquel a quien más has dado motivos. Puede ser la Reina, Tobías el
Elegido, Grumbak, Thorda la sindicalista, el visir… o la vaca Margarita, si se le fue concediendo todo.

**El voto por miedo cuenta la mitad.** Quien te teme te vota, pero se abstiene si puede.

**Finales** (al menos ocho; se detallarán):

- Reelegido por mayoría: el buen gobernante.
- Reelegido por la mínima, con los votos de los muertos.
- Reelegido por miedo: ganas, pero nadie te mira a la cara.
- Reelegido por pucherazo: lo sabe Tachón y lo sabrá todo el reino.
- Pierdes y entregas el trono con dignidad.
- Pierdes y te quedan los guardias: empieza otra cosa.
- Derrocado antes de tiempo (según quién: la Reina, los nobles, el Elegido, el reino vecino).

**Hecho (v1, 02-12-2026).** Una manera de ganar y **seis de perder**:

| | Cómo | Viene de |
|---|---|---|
| Ganar | Reelegido: más de la mitad de los votos al acabar las audiencias del día 365 | Lo que os quieren los siete pueblos vivos |
| Perder 1 | Golpe palaciego | Conspiración (poco miedo, la Reina, los nobles o los guardias hartos) |
| Perder 2 | La revuelta | La Resistencia del Bien (humanos y elfos hartos, poca popularidad, impuestos altos; el miedo la frena) |
| Perder 3 | El motín | Arca vacía y tropa sin cobrar |
| Perder 4 | La invasión | Tensión con el reino vecino (ejército flojo, nadie os teme) |
| Perder 5 | La batalla final, esta vez sí | El Elegido (poca legitimidad, héroes fulminados) |
| Perder 6 | Derrotado en las urnas | Las elecciones del día 365 |

El escrutinio lo lee el escriba en las hojas del manual: portada, cómo vota cada pueblo (en palabras), los muertos
que no votan y, si toca, la corrupción, las impugnaciones o el voto con miedo; y el resultado. Después, el acta.

## 10. Lo que hay que añadir al contenido

- **Nada en las 7.300 peticiones corrientes:** raza, clase, asunto y coste ya están.
- `efectos` en las especiales: lo que mueven a mano (`{"tension": 5}`) o la regla que cambian.
- `si` en las que solo vienen si pasa algo (`{"hambre": ">60"}`): las de crisis y los rumores. Es el mismo campo
  previsto en `lore.md` para las variantes de cadena.
- Las diez cadenas de crisis y el parte de guerra.
- Frases nuevas del pergamino de la mañana, del político y de la Reina, por variable y escalón.

## 11. Orden de trabajo

| Paso | Qué | Para qué |
|---|---|---|
| 1 | Validar este documento: la lista de 50 y las decisiones del punto 12 | Saber qué se construye |
| 2 | **Simulador** (`tools/simula.py`): juega mil mandatos con jugadores de prueba (el que concede todo, el que niega todo, el tirano, el que tira al azar, el prudente) | Que ninguna estrategia tonta gane y que el prudente pueda ganar |
| 3 | Motor en el juego con el bloque del mes 1 y los papeles en palabras | Probarlo jugando |
| 4 | El cierre del día y el parte en el pergamino de la mañana | Que el reino se mueva solo |
| 5 | Crisis como cadenas; después la guerra | Poder caer |
| 6 | Elecciones y finales | Poder ganar |

## 12. Decisiones

**Cerradas (usuario, 01-12-2026):**

- **Lo primero es que haga reír, y es un juego de chill:** no puede ser difícil (punto 0).
- **Consejo de ministros goblins cada semana,** que dice claro y con palabras qué va bien y qué va mal; el goblin
  político lo recuerda en la sala de vez en cuando, sin agobiar. Sirve también para que no valga el spam de un
  botón. (Corrige lo que se había apuntado antes de que los informes solo insinuaran: las cosillas de los goblins
  se quedan en los papeles de diario y en el tono.)
- **Solo palabras.** Ni números ni flechas (las monedas del arca, que ya se ven, aparte).
- **El reino vecino** es lo que queda del bando de la Luz al otro lado del río, que nunca firmó la rendición
  porque nadie llevó el formulario.
- **Ganar por miedo es ganar,** pero con un final de segunda. El final bueno pide mayoría de verdad.
- **La lista de 50 vale, con los Impuestos dentro** (variable 29). Para seguir siendo 50, la paga de la tropa ha
  pasado a formar parte del Ejército.

**Abiertas:**

1. **Qué pasa al caer antes del día 365.** *Decidido (usuario, 02-12-2026): se da a elegir.* Al amanecer tras la
   caída, el escriba cuenta lo que pasó y encuentra el defecto de forma, y el jugador elige con dos botones:
   **«Repetir desde el día 1 del mes»** (se guarda una copia de la partida al empezar cada mes; la amenaza que os
   tumbó se queda baja) o **«Empezar el mandato desde 0»** (día 1, el reino como al principio, sin el manual).
   Perder las elecciones da la misma elección (repetir el último mes o empezar de cero).
   Lo de abajo era la propuesta de antes: Con una jornada por día real, volver al día 1 es perder meses.
   Propuesta: el escriba encuentra un defecto de forma en el golpe (así se ganó la guerra) y **se repite el mes
   desde su primer día**, con el reino como estaba entonces; las jornadas perdidas se recuperan seguidas, porque
   los días se acumulan. Alternativas: empezar de cero, o seguir gobernando como títere del que te derrocó.

## 12 bis. El motor, hecho (v1, 02-12-2026)

- **El resumen del día (usuario, 02-12-2026):** al acabar las audiencias ya no sale el acta del escriba sino el
  pergamino del goblin político, simple y en letra grande: cómo ha ido (una frase), las sentencias contadas y
  **una sola cosa para mañana** (lo que más urge del reino o, si no, el botón del que se ha abusado). El político
  lo dice en voz alta. Al tocarlo, a dormir. El libro del escriba sigue a mano durante el día.

- **`juego/motor.js`**: las 50 variables (más un contador de bancarrota), lo que mueve cada sentencia (punto 4), el
  cierre de cada noche (punto 5), los bloques por mes (punto 8), los avisos y crisis (punto 6) y las elecciones. Sin
  pantalla ni textos.
- **`contenido/reino.js`**: todas las palabras: el parte de la mañana (una o dos líneas debajo del edicto), los
  rumores y las crisis, lo que dicen el consejo y el político, los papeles (la corte: cómo os quiere cada pueblo y
  cada oficio y la encuesta; el arca: el tesoro y Hacienda; la mazmorra: el miedo), las caídas y las elecciones.
- **El consejo de ministros** sigue mirando los botones, pero si algo del reino va mal en la cartera de un ministro
  lo dice él primero, con su remedio. Los rumores y las crisis entran también en lo que recuerda el político.
- **Nada estalla sin aviso:** rumor a 60; la crisis no empieza hasta una semana después del rumor; dura siete días
  y solo tumba si al acabar sigue a tope. Las crisis que tumban no empiezan antes del mes 3.
- **Simulador: `node tools/simula_reino.js [partidas]`.** Mandatos enteros con las peticiones de verdad. Con los
  números de ahora: el jugador «normal» (45 % conceder, 35 % denegar, 12 % mazmorra, 8 % rayo, sin leer nada) no
  cae nunca y gana la mitad de las veces; el que además hace caso al consejo gana trece de cada dieciséis; el
  cariñoso que hace caso, siempre. El que lo concede todo se arruina (motín hacia el día 93), el que lo niega todo
  cae por la revuelta y el tirano cae o pierde las elecciones.

## 13. Objetos en las manos

Los súbditos pueden traer **un objeto en las manos** mientras caminan hacia el trono y se arrodillan: comida,
armas, escudos, herramientas y cosas absurdas. No dice nada ni mueve variables: está para que el chiste se vea
antes de leerlo. El catálogo está en `contenido/objetos.js` (JSON estricto, lo valida `comprobar.py`):

- `objetos`: id → `nombre`, `tipo` (comida · arma · escudo · herramienta · absurdo), `manos` (1: cuelga a un lado;
  2: lo lleva delante, abrazado) y `gemini`, la descripción en inglés para pedir el dibujo (silueta clara a 10-14 px,
  sin letras). Los 16 primeros son los que más se ven y forman la primera hoja de prueba.
- `por_clase`: de una a cuatro cosas de su oficio para cada clase de `npcs.js` (soldado: espada, escudo, lanza).
- `absurdos`: lo que puede traer cualquiera (una tarta de boda, un pez enorme, un yunque, una silla…).
- `prob`: `{"clase": 0.45, "absurdo": 0.12}`.

**La regla**, por este orden:

1. Si la petición lleva `"lleva": "<id>"` (en `peticiones.js`), trae **siempre** ese objeto. Se pone solo donde el
   objeto refuerza el chiste: la oca de los huevos de oro trae la oca; el que se queja de su espada, la espada.
2. Si no, con probabilidad `prob.clase` trae uno de su clase, al azar.
3. Si no, con probabilidad `prob.absurdo` trae uno de los absurdos.
4. Si no, viene con las manos vacías.
