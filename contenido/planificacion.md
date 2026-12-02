# Hey King · planificación del año (v1)

Primera planificación del contenido de un mandato entero: cuánto hay que escribir, quién viene a la cola y cómo se
reparte en el calendario. **Validada por el usuario el 01-12-2026 («sí a todo»)**: las decisiones están en el punto 8
y las fases 1 y 2 (las 300 pasadas al modelo nuevo y el día 1 escrito) ya están hechas. El reparto de súbditos sale de `contenido/npcs.js` (se comprueba y se cuenta con
`python -P tools/reparto.py`, que además reescribe las tablas del punto 3).

## 1. Las cuentas

| | Año entero | Hoy | Falta |
|---|---|---|---|
| Días de mandato | 365 | — | — |
| Peticiones (20 al día) | **7.300** | 300 | 7.000 |
| Saludos al Señor Oscuro (uno por petición, sin repetir) | 7.300 | 300 | 7.000 |
| Edictos del día (uno por día) | 365 | 10 | 355 |
| Cadenas de peticiones | unas 200 (1.095 eslabones) | 12 (45 eslabones) | unas 190 |
| Personajes con nombre | 100–150 | 28 | unos 100 |
| Razas | **10, definitivas** | 4 con sprite | 5 con sprite (los fantasmas no lo necesitan) |
| Figuras con sprite (raza + clase + sexo) | 206 | 4 | 202 |

**¿20 al día?** Sí. Es la jornada que ya funciona en el juego, da una partida diaria de unos 5 minutos (estimado, sin
cronometrar) y deja el año en 7.300 peticiones. Con 30 serían 10.950, un 50 % más de texto y de figuras para que no
se repitan caras; con 15 la partida se queda corta. El número va en un solo sitio (`POR_DIA`), así que se puede
probar otro sin rehacer nada, pero el calendario de abajo está hecho para 20.

## 2. El día real

**Decidido (01-12-2026):** el mandato son 365 días reales; cada día se juega solo hasta que se acaban las
peticiones de ese día; y cuando se acaban, todo el mundo sale de la sala andando.

Cómo se concreta (propuesta):

- **Una jornada por día real.** Cada día real (cambio a medianoche, hora del móvil) abre una jornada nueva. Al
  acabar las 20, la sala se vacía. El libro del escriba y los papeles se pueden seguir consultando.
- **Los días no jugados se acumulan** (decidido, 01-12-2026). Quien falta tres días se encuentra tres jornadas
  pendientes y las juega una detrás de otra, en su orden, hasta ponerse al día; entre una y otra la sala se vacía
  y vuelve a llenarse. Nunca se puede jugar por adelantado: la jornada de mañana no existe hasta mañana.
- **El día N es igual para todos.** Las 20 peticiones de cada día están fijadas de antemano, en orden. Así «todas
  diferentes» se cumple por construcción (cada petición vive en un solo día) y las cadenas caen donde deben.
- **Fin de jornada.** Hoy los guardias desalojan a los que quedan y sale el acta. Pasa a ser: sale el acta y **se
  van todos andando**, primero la gente que quedara en la sala y después la corte, hasta dejar la sala vacía.
  Para eso faltan hojas de andar del Señor Oscuro y de los cuatro goblins (hoy solo existen sentados); la Reina ya
  tiene cuatro fotogramas de andar sin usar, y guardias y verdugo ya andan.
- **Sin sprite no hay petición.** Una petición solo se programa en un día si su figura ya tiene hoja.

## 3. Quién viene a la cola

Hasta ahora `raza` mezclaba raza y oficio (campesino, bruja y mago eran «razas»). Pasa a ser:

> **figura = raza + clase + sexo.** Cada figura es un personaje entero con su hoja de sprites (reposo + andar),
> como los cuatro que ya hay. No se combinan piezas: el creador por piezas quedó descartado.

- **Raza** es de dónde viene el problema: cada raza tiene un problema de fondo que le creó la victoria del mal.
- **Clase** es el ángulo desde el que se queja: el mismo impuesto no lo sufre igual un herrero que un fantasma noble.
- **Sexo:** todas las razas salen con ellas y con ellos.
- **No todas las razas tienen todas las clases** (serían más de 1.000 figuras): cada una tiene las que le dan más
  juego. El orco repostero, la goblin recaudadora, el elfo condenado a talar su bosque, el zombi mensajero.

**Decidido (01-12-2026): las razas son diez y no hay más.** Pueblos: humanos, orcos, goblins, enanos, elfos,
medianos y trolls. No-muertos: esqueletos, zombis y fantasmas. Las clases de cada raza siguen siendo propuesta.

<!-- reparto:inicio -->
**10 razas · 64 clases · 206 figuras** (99 ♀, 107 ♂) → 52 imágenes de Gemini a 4 figuras por imagen, más 170 versiones fantasma que no necesitan imagen. Con 7.300 peticiones, cada figura viene unas 35 veces al año: una vez cada 10 días.

### Razas y sus figuras

**Pueblos del reino**

| Raza | Problema de fondo | Figuras | nº |
|---|---|---|---|
| **Humanos** | Estaban en el bando que perdió, o les da igual quién mande: lo sobrenatural les estropea la vida. | campesina ♀ · campesino ♂ · pastora ♀ · pastor ♂ · leñador ♂ · molinera ♀ · pescador ♂ · cazadora ♀ · herrero ♂ · panadero ♂ · tabernera ♀ · mercadera ♀ · mercader ♂ · sastra ♀ · cocinera ♀ · barbero ♂ · boticaria ♀ · enterradora ♀ · maestra ♀ · recaudadora ♀ · abogado ♂ · pregonera ♀ · carcelero ♂ · soldado ♂ · veterana ♀ · caballero ♂ · heroína ♀ · escudera ♀ · mago ♂ · bruja ♀ · nigromante ♀ · alquimista ♂ · vidente ♀ · clérigo ♂ · aprendiza ♀ · aprendiz ♂ · noble ♀ · noble ♂ · princesa ♀ · príncipe ♂ · ama de llaves ♀ · mayordomo ♂ · bardo ♂ · ladrona ♀ · contrabandista ♂ · mendigo ♂ · espía ♀ · espía ♂ · niña ♀ · niño ♂ · anciana ♀ · anciano ♂ · viuda ♀ · feriante ♀ · feriante ♂ | 55 |
| **Orcos** | La paz. Ganaron la guerra y se quedaron sin trabajo. | soldado ♀ · soldado ♂ · veterano ♂ · herrera ♀ · herrero ♂ · cocinero ♂ (repostero) · bardo ♂ (tamborilero) · pastora ♀ · mercenaria ♀ · mercenario ♂ · carcelero ♂ · anciana ♀ (la abuela) · niño ♂ · campesino ♂ · tabernera ♀ · sacerdote ♂ (chamán) · cazadora ♀ · guardia ♂ · feriante ♂ (forzudo) · escribano ♂ (orco letrado) · barbera ♀ (sacamuelas) | 21 |
| **Goblins** | Son pequeños y son muchos; todo está hecho a otra altura. | gestora ♀ · gestor ♂ · inspectora ♀ · inspector ♂ · buhonera ♀ · buhonero ♂ · inventor ♂ · escribano ♂ · estafadora ♀ · estafador ♂ · mensajera ♀ · minera ♀ · ladrón ♂ · cocinera ♀ · niño ♂ · abogada ♀ · boticario ♂ · contrabandista ♀ · alquimista ♀ · censista ♂ · feriante ♂ · recaudadora ♀ · pregonero ♂ | 23 |
| **Enanos** | Viven debajo de todo y cada vez que cavan aparece algo. | minera ♀ · minero ♂ · herrera ♀ · herrero ♂ · cervecera ♀ · cervecero ♂ · cantera ♀ · mercadera ♀ · soldado ♂ · anciano ♂ · inventora ♀ · noble ♂ · escribana ♀ · niño ♂ · embajador ♂ · tabernera ♀ · guardia ♀ · veterano ♂ · abogado ♂ | 19 |
| **Elfos** | Inmortales y vencidos: esto va para largo. | noble ♀ · noble ♂ · barda ♀ · bardo ♂ · arquera ♀ · arquero ♂ · druida ♀ · leñador ♂ (condenado a talar) · panadero ♂ · sastra ♀ · escribano ♂ · artista ♀ · mendigo ♂ (hipotecado) · dama de armas ♀ · anciano ♂ · embajadora ♀ · mayordomo ♂ · maga ♀ · vidente ♂ · maestra ♀ | 20 |
| **Medianos** | Seis comidas al día en un reino que paga en vales de sopa. | cocinera ♀ · cocinero ♂ · tabernero ♂ · campesina ♀ · ladrón ♂ · mercadera ♀ · panadera ♀ · anciano ♂ · boticario ♂ (herbolario) · contrabandista ♀ · feriante ♀ · pastor ♂ · molinera ♀ · cervecero ♂ · niña ♀ · niño ♂ · mensajera ♀ · sastre ♂ | 18 |
| **Trolls** | De día son piedra y de noche tienen hambre. | peajera ♀ · peajero ♂ · cantero ♂ · cocinera ♀ · soldado ♀ · pastor ♂ (de cabras) · niño ♂ · anciana ♀ · guardia ♂ · leñadora ♀ · minero ♂ · pescador ♂ · herrera ♀ · carcelera ♀ | 14 |

**No-muertos**

| Raza | Problema de fondo | Figuras | nº |
|---|---|---|---|
| **Esqueletos** | Están muertos y siguen teniendo obligaciones. | soldado ♀ · soldado ♂ · escribano ♂ · guardia ♀ · minera ♀ · bardo ♂ · noble ♀ · mensajero ♂ · carcelera ♀ · veterano ♂ · mendigo ♂ · pirata ♀ · pirata ♂ · anciana ♀ · mayordomo ♂ · censista ♀ · campesina ♀ · campesino ♂ · cocinero ♂ · herrero ♂ · maestra ♀ | 21 |
| **Zombis** | Van despacio y pierden partes en un reino lleno de plazos. | mensajero ♂ · campesina ♀ · campesino ♂ · cocinero ♂ · escribana ♀ · soldado ♀ · enterrador ♂ · noble ♀ · mayordomo ♂ · pastora ♀ · minero ♂ · guardia ♂ · tabernera ♀ · pescador ♂ · niño ♂ | 15 |
| **Fantasmas** | Ya nadie se asusta. | La versión fantasma de cualquier figura de los pueblos: la misma hoja, tratada por código | (170) |

### Clases

| Estamento | Clase | De qué se queja en ventanilla | Razas que la tienen |
|---|---|---|---|
| campo | campesino / campesina | La cosecha, los animales y lo sobrenatural contado como una avería. | humanos, orcos, medianos, esqueletos, zombis |
|  | pastor / pastora | El rebaño: lo que se lo come, lo que se le escapa y lo que opina. | humanos, orcos, medianos, trolls, zombis |
|  | leñador / leñadora | El aserradero estatal y los árboles que protestan. | humanos, elfos, trolls |
|  | molinero / molinera | La harina, el viento y sus tasas. | humanos, medianos |
|  | pescador / pescadora | El río y el pantano: lo que pica y lo que reclama. | humanos, trolls, zombis |
|  | cazador / cazadora | Licencias, vedas y piezas con abogado. | humanos, orcos |
| villa | herrero / herrera | Sin guerra no se venden espadas. | humanos, orcos, enanos, trolls, esqueletos |
|  | panadero / panadera | El pan, el horno y madrugar en un reino nocturno. | humanos, elfos, medianos |
|  | tabernero / tabernera | Clientela imposible, peleas con factura y licencias. | humanos, orcos, enanos, medianos, zombis |
|  | mercader / mercadera | Aranceles, pesos y género de procedencia dudosa. | humanos, enanos, medianos |
|  | buhonero / buhonera | Vende de puerta en puerta lo que nadie ha pedido. | goblins |
|  | sastre / sastra | La ley del negro, los uniformes y las tallas de cada raza. | humanos, elfos, medianos |
|  | cocinero / cocinera | La sopa oficial, los ingredientes y los comensales. | humanos, orcos, goblins, medianos, trolls, esqueletos, zombis |
|  | barbero / barbera | Corta, afeita y cura: sangrías, muelas y barbas ajenas. | humanos, orcos |
|  | boticario / boticaria | Remedios, venenos y la raya fina que los separa. | humanos, goblins, medianos |
|  | enterrador / enterradora | El cementerio está lleno y los clientes vuelven. | humanos, zombis |
|  | minero / minera | Túneles, vetas y de quién es lo que aparece. | goblins, enanos, trolls, esqueletos, zombis |
|  | cantero / cantera | Las obras de la Torre, que nunca se acaban. | enanos, trolls |
|  | cervecero / cervecera | La cerveza como derecho laboral. | enanos, medianos |
|  | inventor / inventora | Patentes de ideas pésimas con lógica impecable. | goblins, enanos |
|  | maestro / maestra | La escuela: qué se enseña ahora que ganó el mal. | humanos, elfos, esqueletos |
| papeleo | escribano / escribana | Sellos, copias por triplicado y el formulario 27-B. | orcos, goblins, enanos, elfos, esqueletos, zombis |
|  | recaudador / recaudadora | Hacienda: siempre hay un motivo para cobrar. | humanos, goblins |
|  | inspector / inspectora | Normas que solo conoce quien las inspecciona. | goblins |
|  | abogado / abogada | Pleitos, cláusulas y clientes imposibles. | humanos, goblins, enanos |
|  | gestor / gestora | Viene en nombre de otro que no ha podido venir. | goblins |
|  | pregonero / pregonera | Las noticias a gritos y las quejas por las noticias. | humanos, goblins |
|  | mensajero / mensajera | El correo: plazos, extravíos y cuervos afiliados. | goblins, medianos, esqueletos, zombis |
|  | carcelero / carcelera | La mazmorra llena, la sopa y la lista de espera. | humanos, orcos, trolls, esqueletos |
|  | censista | Contar al reino: quién vive, quién respira y quién cuenta. | goblins, esqueletos |
|  | peajero / peajera | Puentes, caminos y quién paga por pasar. | trolls |
| armas | soldado | El ejército en paz: uniforme, paga en vales y aburrimiento. | humanos, orcos, enanos, trolls, esqueletos, zombis |
|  | veterano / veterana | La guerra de antes, la pensión y las batallitas. | humanos, orcos, enanos, esqueletos |
|  | mercenario / mercenaria | Cobra por pelear y no hay con quién. | orcos |
|  | caballero / dama de armas | El honor, la gesta y el cauce reglamentario. | humanos, elfos |
|  | arquero / arquera | La puntería y sus daños colaterales. | elfos |
|  | guardia | Turnos, puertas y lo que se ve cuando no pasa nada. | orcos, enanos, trolls, esqueletos, zombis |
|  | héroe / heroína | Viene a derrotar al mal y necesita un testigo que firme. | humanos |
|  | escudero / escudera | Carga con las consecuencias de las gestas de otro. | humanos |
| magia | mago / maga | La incompetencia solemne: «un pequeño efecto secundario». | humanos, elfos |
|  | brujo / bruja | La autónoma de lo oculto, harta de licencias. | humanos |
|  | nigromante | Levanta muertos sin avisar y luego no los quiere mantener. | humanos |
|  | alquimista | Convierte cosas en otras cosas, nunca en la que quería. | humanos, goblins |
|  | vidente | Profecías con fecha de caducidad y reclamaciones. | humanos, elfos |
|  | druida | Habla por el bosque, que tiene muchas quejas. | elfos |
|  | clérigo / clériga | La luz, clandestina: reza a escondidas pero brilla. | humanos |
|  | sacerdote / sacerdotisa | El culto oficial: sacrificios con horario y presupuesto. | orcos |
|  | aprendiz / aprendiza | Lo ha roto todo y viene antes de que se entere el maestro. | humanos |
| corte | noble | Castillo, apellido y deudas. | humanos, enanos, elfos, esqueletos, zombis |
|  | príncipe / princesa | Rescates no pedidos, bodas concertadas y herencias. | humanos |
|  | mayordomo / ama de llaves | Lo que pasa en casa de los señores y quién lo limpia. | humanos, elfos, esqueletos, zombis |
|  | embajador / embajadora | Habla por un lugar lejano con costumbres peores. | enanos, elfos |
|  | bardo / barda | Canciones, rimas imposibles y derechos de autor. | humanos, orcos, elfos, esqueletos |
| mala vida | ladrón / ladrona | Se delata dentro de su propia petición. | humanos, goblins, medianos |
|  | contrabandista | Quiere legalizar un género que no puede nombrar. | humanos, goblins, medianos |
|  | estafador / estafadora | La honradez del timador: lo confiesa con factura. | goblins |
|  | pirata | Abordajes en un reino que casi no tiene mar. | esqueletos |
|  | mendigo / mendiga | No tiene nada y aun así le llega la tasa. | humanos, elfos, esqueletos |
|  | espía | La Resistencia: pide permiso hasta para conspirar. | humanos |
| gente | niño / niña | La pregunta directa que nadie se atreve a hacer. | humanos, orcos, goblins, enanos, medianos, trolls, zombis |
|  | anciano / anciana | Recuerda cómo era todo antes y lo cuenta. | humanos, orcos, enanos, elfos, medianos, trolls, esqueletos |
|  | viudo / viuda | Herencias, lutos y difuntos que no acaban de irse. | humanos |
|  | artista | Retratos, estatuas y poemas que nadie encargó. | elfos |
|  | feriante | La feria: titiriteros, domadores y fenómenos. | humanos, orcos, goblins, medianos |
<!-- reparto:fin -->

### Los fantasmas

**Decidido (01-12-2026):** un fantasma es la versión fantasma de una figura de otra raza: el fantasma de un orco
herrero, de una mediana panadera, de un elfo noble. No tienen hojas propias; salen de la misma hoja de la figura
viva, tratada por código (pálida, translúcida y sin pies). Consecuencias:

- No cuestan imágenes: las 170 figuras de los pueblos tienen versión fantasma gratis.
- Encajan con la regla del lore «la muerte no cierra el expediente»: a quien el jugador mata puede volver como su
  propio fantasma, con la misma cara.
- Un fantasma tiene dos fuentes de peticiones: el problema de los fantasmas (ya nadie se asusta) y el oficio que
  tenía en vida y no ha soltado.
- Esqueletos y zombis no tienen versión fantasma: ya son otra forma de estar muerto.

### Los que no vienen a la cola

- **Vampiros, demonios, ogros, hadas y demás:** existen en Penumbria y se les puede
  nombrar en una petición, pero nunca vienen a la cola.

- **El dragón Escaldo** no cabe por la puerta: manda a su gestor goblin. **Los gigantes**, tampoco.
- **Animales con criterio** (la vaca Margarita, el burro sindicalista): hablan a través del dueño.
- **La corte fija** (Señor Oscuro, Reina, guardias, verdugo, los cuatro goblins) no pide: opina.

### Entrada escalonada

**Dobles provisionales.** Mientras solo haya cuatro hojas dibujadas (campesino, bruja, orco y esqueleto), el juego
saca a cada figura con la suya o con la de un doble de su raza (`hojas` y `dobles` en `npcs.js`): cualquier orco
sale con el orco, la gente del campo con el campesino. Quien no tiene hoja ni doble no viene todavía. Según se
dibuje cada figura, pasa de `dobles` a `hojas`.

No hace falta tener las 206 figuras el primer día. Propuesta: **unas 60 figuras en el mes 1** (15 imágenes) y
**unas 13 nuevas cada mes** (3 o 4 imágenes). El primer mes presenta las diez razas con sus clases más claras; los
oficios raros van llegando a lo largo del año y cada llegada es una novedad (y un edicto: «desde hoy los zombis
cuentan como público»).

## 4. Cómo se escriben 7.300 peticiones distintas

Lo que ya manda y se mantiene: `humor.md` (el personaje habla en serio), `lore.md` (canon y reglas de coherencia),
texto ≤140 letras que pide algo concreto, saludo rimbombante ≤60 y único.

### La ficha de cada petición

A los campos de hoy (`id, quien, saludo, texto, temas, cadena`) se añaden:

| Campo | Qué es | Para qué |
|---|---|---|
| `dia`, `orden` | En qué día del mandato sale y en qué puesto de los 20 | Calendario fijo |
| `raza`, `clase`, `sexo` | La figura que la trae | Sprite y voz del texto (ella/él) |
| `de` | Solo en los fantasmas: la raza del vivo que fue (`clase` y `sexo` son los suyos) | Sacar al fantasma de la hoja del vivo |
| `tanda` | `mes` o `edicto`, en las que van con el tema del mes o con el edicto del día | Comprobar el reparto del día |
| `asunto` | Uno de los asuntos de ventanilla de la lista de abajo | Repartir y no repetir |
| `mecanismo` | Cuál de los 10 mecanismos de `humor.md` usa | Variar el ritmo |
| `gancho` | El corazón del chiste en dos o tres palabras («vaca que opina», «nabos con tentáculos») | Que ninguna idea salga dos veces |

### Reglas que vigilará `comprobar.py`

1. Texto y saludo únicos (ya lo hace).
2. **Gancho único** en todo el año, salvo dentro de una misma cadena.
3. Ninguna pareja de textos comparte más de la mitad de sus tríos de palabras (parecido automático).
4. La combinación figura + asunto + mecanismo no se repite en 14 días (en todo el año no se puede: cada figura tiene sus asuntos naturales, y los carceleros van de la mazmorra).
5. En un mismo día: ninguna figura dos veces, como mucho tres de la misma raza, y nunca el mismo mecanismo dos
   veces seguidas.
6. Un hecho nuevo del mundo (un impuesto, un lugar, un nombre) se apunta en `lore.md` antes de usarse por segunda vez.

### Asuntos de ventanilla (lista cerrada, 40)

impuestos · subvención · pensión · paga · multa · licencia · censo y registro · herencia · seguro · vivienda ·
vecindad · lindes · trabajo y paro · gremio y sindicato · horario · uniforme · comercio · precios · comida y
racionamiento · salud · escuela · familia y bodas · honor y agravios · justicia y denuncias · mazmorra e indultos ·
ejército y guerra · héroes y Resistencia · magia y maldiciones · profecías · almas · muerte y entierros · miedo y
sustos · cultura e himno · fiestas · obras, caminos y puentes · transporte · animales · objetos perdidos · la cola
y la ventanilla · la corte

### Un día de 20

| Tipo | Al día | Al año | Qué es |
|---|---|---|---|
| Sueltas | 12 | 4.380 | Una idea única, se entiende sola |
| De cadena | 3 | 1.095 | Eslabones de arcos en marcha (unas 200 cadenas de 4 a 8 eslabones) |
| Del mes | 2 | 730 | Tocan el tema del mes |
| Del edicto | 2 | 730 | Llegan sabiendo el edicto del día: le sacan partido o lo sufren |
| Mínima | 1 | 365 | 60 letras como mucho, entre dos largas («¿Puedo ir al baño?») |

Aparte, una **reserva de unas 150 peticiones sin fecha** para cubrir huecos: cuando a un eslabón de cadena le
tocaba venir a alguien que el jugador mató o tiene en la mazmorra y no hay variante escrita.

Las variantes según lo que se decidió antes (la regla 6 de `lore.md`: concedido, denegado, mazmorra, matado) se
escriben solo en las cadenas largas y ocupan el mismo puesto del día: no cuentan para las 7.300.

## 5. El calendario del mandato

Doce meses de 30 días y cinco días finales de elecciones. Cada mes tiene un tema que tiñe sus 60 peticiones «del
mes», buena parte de sus edictos y dos o tres cadenas largas. Los nombres son propuesta.

| Días | Mes | De qué va |
|---|---|---|
| 1–30 | Se abren las audiencias | Tras cinco años mandando, el Señor Oscuro abre ventanilla: cada raza trae su problema de fondo |
| 31–60 | La campaña de la renta | Hacienda Tenebrosa cobra a vivos, muertos y dudosos |
| 61–90 | El censo | Quién cuenta como persona, como vivo y como uno solo |
| 91–120 | La siembra | El campo, la lluvia de sangre y lo que brota |
| 121–150 | Las maniobras | Los orcos quieren una guerra, aunque sea pequeña |
| 151–180 | El verano de la armadura negra | Calor, ley del negro y vacaciones |
| 181–210 | La feria | Gremios, mercaderes, feriantes y fenómenos |
| 211–240 | La cosecha | Diezmos, plagas con papeles y graneros |
| 241–270 | El mes de los difuntos | Cementerio lleno, esqueletos sindicados, zombis y fantasmas |
| 271–300 | Las obras de la Torre | La Torre crece: canteros, trolls, enanos y vecinos a la sombra |
| 301–330 | El invierno de la sopa | Racionamiento, vales y mazmorras con lista de espera |
| 331–360 | La campaña electoral | Candidatos, promesas y encuestas a garrotazos |
| 361–365 | Las elecciones | Reflexión, votación, recuento, impugnaciones y resultado |

- **Edictos:** uno por día, 365, todos surrealistas. Ver «Los 365 edictos», aquí abajo.
- **Elecciones:** el resultado del día 365 depende de cómo se ha gobernado. El sistema (50 variables, crisis,
  maneras de caer y los cinco días de elecciones) está en `sistema.md`. Cada mes del calendario despierta un
  bloque de variables.

### Los 365 edictos

Están en `contenido/edictos.js` y son **datos**: cada uno dice a quién toca (raza, clase, estamento, asunto, puesto
en la cola, música, cómo viene escrita la petición) y qué sentencias prohíbe o deja. El juego los aplica solo y
`comprobar.py` los vigila. **Escritos los 365** (uno por día, del 1 al 365) y 6 de reserva: nombran las diez razas,
las 64 clases, los ocho estamentos y los 40 asuntos.

**Receta de un edicto:** una premisa absurda dicha como ley («hoy los orcos son legalmente gallinas») y una
consecuencia que se pueda comprobar («a una gallina no se la encierra»). El texto tiene que dejar claro a quién
toca y qué queda prohibido.

**Reparto de cada mes (30):**

| Tipo | Al mes | Al año | De qué va | Cobertura |
|---|---|---|---|---|
| De raza | 10 | 120 | Uno por raza | Cada raza es protagonista una vez al mes |
| De clase | 8 | 96 | Un oficio o un estamento entero | Las 64 clases salen al menos una vez en el año |
| De asunto | 5 | 60 | Un asunto de ventanilla | Los 40 asuntos salen al menos una vez |
| De forma | 5 | 60 | El puesto en la cola, la sentencia anterior, la música, el saludo, si pregunta, lo larga que es | — |
| Mixto | 2 | 24 | Dos condiciones a la vez | — |

Más los cinco de las elecciones (días 361 a 365). Unos 12 de cada mes van con el tema del mes.

**Reglas:**

1. Ningún edicto repite la regla de otro (misma condición y misma consecuencia), aunque cambie el chiste.
2. Nunca «solo mazmorra»: tiene aforo y sería imposible de cumplir.
3. Siempre queda al menos una sentencia permitida para cada petición.
4. El edicto de un día tiene que tocarle al menos a dos de los veinte que vienen ese día (lo mira `comprobar.py`),
   y dos peticiones de ese día llegan sabiéndolo (las «del edicto»).
5. **Fáciles de entender todo el año** (el juego es de chill, no puede ser difícil): un edicto es una sola regla
   que se pilla a la primera. Lo que cambia de un mes a otro es el chiste y el tema, no la dificultad.
6. Mientras una raza no tenga quien venga a la cola, su edicto no sale: el juego pone otro que sí pueda tocarle a
   alguien.

**Pendiente de decidir:** para que los edictos de oficio y de asunto sean justos, el pergamino debería decir quién
habla y de qué va (un encabezado de expediente: «Pastora de jabalíes · orca · asunto: animales»). Hoy solo enseña
el saludo y el texto.

## 6. Orden de trabajo

Código y datos primero; las imágenes de Gemini, al final de cada fase. Y siempre una muestra antes del lote.

| Fase | Qué se hace | Sale |
|---|---|---|
| 0 ✔ | Validar este documento: 20 al día, día real y las clases de cada raza (las razas ya están decididas) | El reparto cerrado |
| 1 ✔ | Pasar las 300 peticiones actuales al modelo nuevo (raza, clase, sexo, asunto, mecanismo, gancho), reescribir las 30 de vampiros y demonios para otras razas y ampliar `comprobar.py` con las reglas del punto 4 | Base limpia y vigilada |
| 2 ✔ | **Día 1 completo** (20 peticiones, edicto, saludos) como muestra de tono. Se ve con `python -P contenido/comprobar.py --dia 1` | Un día para probar (falta validar el tono) |
| 3 | Semana 1 (140) y las primeras 60 figuras en Gemini (15 imágenes) | Una semana jugable |
| 4 | Mes 1 (600) con sus cadenas y sus 30 edictos; calendario real y salida andando en el juego | **La beta** |
| 5 | Meses 2 a 12, a 600 peticiones y unas 13 figuras por mes; los cinco días de elecciones | El año |

## 7. Lo que cambia respecto a lo ya decidido

- **Fin de jornada:** era «los guardias desalojan a todos»; ahora todos se van andando.
- **`raza`:** campesino, bruja y mago dejan de ser razas y pasan a ser clases (casi siempre de humanos). `razas.md`
  ya está reescrito con las diez.
- **Vampiros y demonios salen de la cola.** Afecta a 30 de las 300 peticiones y a tres cadenas (el conde Vladimiro
  en `impuesto-respiración`, Baldomero en `monstruo` y el comprador de almas en `alma-defectuosa`). Hecho: no se
  han tirado, se han pasado a quien encajaba (el conde que no respira desde 1200 es ahora un fantasma noble,
  Baldomero es un orco reconvertido y las almas las compran los goblins). En `lore.md` el Consulado del Infierno
  queda como sitio del que se habla y del que nadie viene.
- **Elección de peticiones:** hoy salen al azar entre las que tienen sprite; pasan a ir fijadas por día.
- **Beta:** eran 300 peticiones (15 días); se propone que la beta sea el mes 1 entero (600).

## 8. Decisiones cerradas (usuario, 01-12-2026: «sí a todo»)

1. **Si un día no se juega, se acumula.** Las jornadas pendientes se juegan seguidas, en su orden, hasta ponerse
   al día (que se puedan jugar varias el mismo día es como lo he entendido). No se pierde ninguna petición.
2. **Al acabar salen todos andando,** corte incluida, y la sala queda vacía. Hacen falta hojas de andar del
   Señor Oscuro y de los cuatro goblins. La sala vacía se aprovechará más adelante (idea del usuario, sin concretar).
3. **Las clases de cada raza** son las de la tabla del punto 3: 206 figuras, 52 imágenes de Gemini.
4. **Los fantasmas** son la versión, hecha por código, de las figuras de los pueblos, y salen poco: uno al día como
   mucho.
5. **Las 30 peticiones de vampiros y demonios** no se tiran: se han reescrito para otras razas.
6. **Mes 1:** el Señor Oscuro lleva cinco años mandando, así que el mes no es «la toma de posesión» sino «Se abren
   las audiencias».

Queda por validar el **tono del día 1** antes de escribir la semana 1.
