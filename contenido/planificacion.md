# Hey King · planificación del año (v1)

Primera planificación del contenido de un mandato entero: cuánto hay que escribir, quién viene a la cola y cómo se
reparte en el calendario. **Todo lo que no esté marcado como «decidido» es propuesta** y se cambia aquí antes de
escribir una sola petición nueva. El reparto de súbditos sale de `contenido/npcs.js` (se comprueba y se cuenta con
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
| Razas | 31 | 13 | 18 |
| Figuras con sprite (raza + clase + sexo) | 273 | 4 | 269 |

**¿20 al día?** Sí. Es la jornada que ya funciona en el juego, da una partida diaria de unos 5 minutos (estimado, sin
cronometrar) y deja el año en 7.300 peticiones. Con 30 serían 10.950, un 50 % más de texto y de figuras para que no
se repitan caras; con 15 la partida se queda corta. El número va en un solo sitio (`POR_DIA`), así que se puede
probar otro sin rehacer nada, pero el calendario de abajo está hecho para 20.

## 2. El día real

**Decidido (01-12-2026):** el mandato son 365 días reales; cada día se juega solo hasta que se acaban las
peticiones de ese día; y cuando se acaban, todo el mundo sale de la sala andando.

Cómo se concreta (propuesta):

- **Una jornada por día real.** Al acabar las 20, la sala se vacía y no hay más audiencia hasta el día siguiente
  (cambio a medianoche, hora del móvil). El libro del escriba y los papeles se pueden seguir consultando.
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
- **Sexo:** toda raza que lo tiene sale con ellas y con ellos. Gólems, limos y cosas animadas no tienen.
- No están todas las combinaciones (serían casi 4.000), sino las que dan más juego: el orco repostero, la vampira
  recaudadora, el elfo condenado a talar su bosque, el minotauro mensajero que se pierde.

<!-- reparto:inicio -->
**31 razas · 64 clases · 273 figuras** (129 ♀, 130 ♂, 14 sin sexo) → 69 imágenes de Gemini a 4 figuras por imagen. Con 7.300 peticiones, cada figura viene unas 27 veces al año: una vez cada 14 días.

### Razas y sus figuras

**Pueblos del reino**

| Raza | Problema de fondo | Figuras | nº |
|---|---|---|---|
| **Humanos** | Estaban en el bando que perdió, o les da igual quién mande: lo sobrenatural les estropea la vida. | campesina ♀ · campesino ♂ · pastora ♀ · pastor ♂ · leñador ♂ · molinera ♀ · pescador ♂ · cazadora ♀ · herrero ♂ · panadero ♂ · tabernera ♀ · mercadera ♀ · mercader ♂ · sastra ♀ · cocinera ♀ · barbero ♂ · enterradora ♀ · maestra ♀ · recaudadora ♀ · abogado ♂ · pregonera ♀ · carcelero ♂ · soldado ♂ · veterana ♀ · caballero ♂ · heroína ♀ · escudera ♀ · mago ♂ · bruja ♀ · nigromante ♀ · vidente ♀ · clérigo ♂ · aprendiza ♀ · aprendiz ♂ · noble ♀ · noble ♂ · princesa ♀ · príncipe ♂ · bardo ♂ · ladrona ♀ · mendigo ♂ · espía ♀ · espía ♂ · niña ♀ · niño ♂ · anciana ♀ · anciano ♂ · viuda ♀ | 48 |
| **Orcos** | La paz. Ganaron la guerra y se quedaron sin trabajo. | soldado ♀ · soldado ♂ · veterano ♂ · herrera ♀ · herrero ♂ · cocinero ♂ (repostero) · bardo ♂ (tamborilero) · pastora ♀ · mercenaria ♀ · mercenario ♂ · carcelero ♂ · anciana ♀ (la abuela) · niño ♂ · campesino ♂ · tabernera ♀ · sacerdote ♂ (chamán) | 16 |
| **Goblins** | Son pequeños y son muchos; todo está hecho a otra altura. | gestora ♀ · gestor ♂ · inspectora ♀ · inspector ♂ · buhonera ♀ · buhonero ♂ · inventor ♂ · escribano ♂ · estafadora ♀ · estafador ♂ · mensajera ♀ · minera ♀ · ladrón ♂ · cocinera ♀ · niño ♂ · abogada ♀ | 16 |
| **Enanos** | Viven debajo de todo y cada vez que cavan aparece algo. | minera ♀ · minero ♂ · herrera ♀ · herrero ♂ · cervecera ♀ · cervecero ♂ · cantera ♀ · mercadera ♀ · soldado ♂ · anciano ♂ · inventora ♀ · noble ♂ · escribana ♀ · niño ♂ | 14 |
| **Elfos** | Inmortales y vencidos: esto va para largo. | noble ♀ · noble ♂ · barda ♀ · bardo ♂ · arquera ♀ · arquero ♂ · druida ♀ · leñador ♂ (condenado a talar) · panadero ♂ · sastra ♀ · escribano ♂ · artista ♀ · mendigo ♂ (hipotecado) · dama de armas ♀ · anciano ♂ | 15 |
| **Medianos** | Seis comidas al día en un reino que paga en vales de sopa. | cocinera ♀ · cocinero ♂ · tabernero ♂ · campesina ♀ · ladrón ♂ · mercadera ♀ · panadera ♀ · anciano ♂ | 8 |
| **Gnomos** | Los confunden con adornos de jardín y los dejan en la entrada. | inventora ♀ · inventor ♂ · alquimista ♀ · minero ♂ · maestro ♂ · buhonera ♀ · artista ♂ (escultor) · censista ♀ | 8 |
| **Trolls** | De día son piedra y de noche tienen hambre. | peajera ♀ · peajero ♂ · cantero ♂ · cocinera ♀ · soldado ♀ · pastor ♂ (de cabras) · niño ♂ · anciana ♀ | 8 |
| **Ogros** | Tienen fama de comerse a la gente y casi nunca es verdad. | cocinera ♀ · cocinero ♂ · anciana ♀ (la suegra) · carcelero ♂ · tabernera ♀ · leñador ♂ · mercenario ♂ · niña ♀ | 8 |
| **Cíclopes** | Ven la mitad y se lo cobran entero. | pastor ♂ · herrera ♀ · guardia ♂ (vigía) · vidente ♀ · artista ♂ (pintor) · escribana ♀ | 6 |

**No-muertos**

| Raza | Problema de fondo | Figuras | nº |
|---|---|---|---|
| **Esqueletos** | Están muertos y siguen teniendo obligaciones. | soldado ♀ · soldado ♂ · escribano ♂ · guardia ♀ · minera ♀ · bardo ♂ · noble ♀ · mensajero ♂ · carcelera ♀ · veterano ♂ · mendigo ♂ · pirata ♀ · pirata ♂ · anciana ♀ | 14 |
| **Zombis** | Van despacio y pierden partes en un reino lleno de plazos. | mensajero ♂ · campesina ♀ · campesino ♂ · cocinero ♂ · escribana ♀ · soldado ♀ · enterrador ♂ · noble ♀ | 8 |
| **Fantasmas** | Ya nadie se asusta. | noble ♀ · noble ♂ · mayordomo ♂ · niña ♀ · caballero ♂ (sin cabeza) · viuda ♀ (viuda de sí misma) · maestro ♂ · tabernera ♀ | 8 |
| **Vampiros** | Todo el reino funciona de día. | noble ♀ · noble ♂ · mayordomo ♂ · recaudadora ♀ · barbero ♂ · sastra ♀ · abogado ♂ · anciana ♀ | 8 |
| **Momias** | Traen deudas de hace tres mil años y todo el papeleo encima, literalmente. | noble ♀ · noble ♂ · escribano ♂ · mercadera ♀ · embajador ♂ · sacerdotisa ♀ | 6 |

**Infernales, hechizados y fabricados**

| Raza | Problema de fondo | Figuras | nº |
|---|---|---|---|
| **Demonios** | Con el mal en el poder, su trabajo sobra. | escribano ♂ (notario) · abogada ♀ · abogado ♂ · recaudador ♂ (de almas) · estafadora ♀ (tentadora) · mensajero ♂ · cocinero ♂ · niño ♂ (monstruo de debajo de la cama) · embajadora ♀ · carcelera ♀ | 10 |
| **Sombras** | Se han soltado de su dueño y ahora pagan la tasa de sombra por sí mismas. | espía ♀ · espía ♂ · ladrón ♂ · ama de llaves ♀ | 4 |
| **Gólems** | Hacen exactamente lo que se les mandó. El problema es lo que se les mandó. | guardia · cantero · mayordomo · censista | 4 |
| **Cosas animadas** | Alguien las maldijo y ahora tienen opiniones, hambre o derechos. | espantapájaros · armadura vacía · cofre con dientes · escoba · maniquí · marioneta | 6 |
| **Gárgolas** | Trabajan de fachada: frío, palomas y nadie mira hacia arriba. | guardia ♀ · guardia ♂ · pregonero ♂ · anciana ♀ | 4 |
| **Hadas** | Eran del bando del bien. Hoy son ilegales, multadas o reconvertidas. | recaudadora ♀ (de dientes) · espía ♂ · contrabandista ♀ · ladrón ♂ · maestra ♀ (madrina) · mensajero ♂ | 6 |

**Bestias con papeles**

| Raza | Problema de fondo | Figuras | nº |
|---|---|---|---|
| **Licántropos** | Una noche al mes son otro contribuyente. | pastora ♀ · pastor ♂ · barbero ♂ · guardia ♀ · cazador ♂ · niña ♀ | 6 |
| **Minotauros** | Los sacaron del laberinto y desde entonces no encuentran nada. | mensajero ♂ · cantera ♀ · guardia ♂ · tabernera ♀ | 4 |
| **Centauros** | Nadie sabe si cuentan como jinete o como montura. | mensajera ♀ · mensajero ♂ · arquera ♀ · caballero ♂ · campesino ♂ · maestra ♀ | 6 |
| **Saurios** | Sangre fría: solo funcionan al sol, y la Torre da sombra. | pescadora ♀ · pescador ♂ · soldado ♂ · boticaria ♀ · cazador ♂ · mercadera ♀ | 6 |
| **Sirenas y tritones** | Viven en el río y la ventanilla está en seco. Vienen en tonel. | pescadora ♀ (pescadera) · barda ♀ · bardo ♂ · pirata ♂ | 4 |
| **Arpías** | Reparten el correo a gritos y los cuervos les hacen la competencia. | mensajera ♀ · mensajero ♂ · pregonera ♀ · ladrona ♀ | 4 |
| **Hombres rata** | Viven en las alcantarillas. Los llaman rateros y a veces es verdad. | ladrona ♀ · ladrón ♂ · contrabandista ♀ · mendigo ♂ · mensajero ♂ · boticaria ♀ | 6 |
| **Faunos** | La fiesta era su oficio y ahora el himno dura catorce minutos. | barda ♀ · bardo ♂ · tabernero ♂ · pastora ♀ | 4 |
| **Arbóreos** | Con medio bosque talado, tienen primos convertidos en mesa. | druida ♀ · anciano ♂ (roble de novecientos años) · guardia ♂ · maestra ♀ | 4 |
| **Limos** | No tienen forma, y todos los formularios piden firma, estatura y domicilio. | fregasuelos · boticario · niño · cocinero | 4 |

### Clases

| Estamento | Clase | De qué se queja en ventanilla | Razas que la tienen |
|---|---|---|---|
| campo | campesino / campesina | La cosecha, los animales y lo sobrenatural contado como una avería. | humanos, orcos, medianos, zombis, cosas animadas, centauros |
|  | pastor / pastora | El rebaño: lo que se lo come, lo que se le escapa y lo que opina. | humanos, orcos, trolls, cíclopes, licántropos, faunos |
|  | leñador / leñadora | El aserradero estatal y los árboles que protestan. | humanos, elfos, ogros |
|  | molinero / molinera | La harina, el viento y sus tasas. | humanos |
|  | pescador / pescadora | El río y el pantano: lo que pica y lo que reclama. | humanos, saurios, sirenas y tritones |
|  | cazador / cazadora | Licencias, vedas y piezas con abogado. | humanos, licántropos, saurios |
| villa | herrero / herrera | Sin guerra no se venden espadas. | humanos, orcos, enanos, cíclopes |
|  | panadero / panadera | El pan, el horno y madrugar en un reino nocturno. | humanos, elfos, medianos |
|  | tabernero / tabernera | Clientela imposible, peleas con factura y licencias. | humanos, orcos, medianos, ogros, fantasmas, minotauros, faunos |
|  | mercader / mercadera | Aranceles, pesos y género de procedencia dudosa. | humanos, enanos, medianos, momias, cosas animadas, saurios |
|  | buhonero / buhonera | Vende de puerta en puerta lo que nadie ha pedido. | goblins, gnomos |
|  | sastre / sastra | La ley del negro, los uniformes y las tallas de cada raza. | humanos, elfos, vampiros, cosas animadas |
|  | cocinero / cocinera | La sopa oficial, los ingredientes y los comensales. | humanos, orcos, goblins, medianos, trolls, ogros, zombis, demonios, limos |
|  | barbero / barbera | Corta, afeita y cura: sangrías, muelas y barbas ajenas. | humanos, vampiros, licántropos |
|  | boticario / boticaria | Remedios, venenos y la raya fina que los separa. | saurios, hombres rata, limos |
|  | enterrador / enterradora | El cementerio está lleno y los clientes vuelven. | humanos, zombis |
|  | minero / minera | Túneles, vetas y de quién es lo que aparece. | goblins, enanos, gnomos, esqueletos |
|  | cantero / cantera | Las obras de la Torre, que nunca se acaban. | enanos, trolls, gólems, minotauros |
|  | cervecero / cervecera | La cerveza como derecho laboral. | enanos |
|  | inventor / inventora | Patentes de ideas pésimas con lógica impecable. | goblins, enanos, gnomos |
|  | maestro / maestra | La escuela: qué se enseña ahora que ganó el mal. | humanos, gnomos, fantasmas, hadas, centauros, arbóreos |
| papeleo | escribano / escribana | Sellos, copias por triplicado y el formulario 27-B. | goblins, enanos, elfos, cíclopes, esqueletos, zombis, momias, demonios |
|  | recaudador / recaudadora | Hacienda: siempre hay un motivo para cobrar. | humanos, vampiros, demonios, hadas |
|  | inspector / inspectora | Normas que solo conoce quien las inspecciona. | goblins |
|  | abogado / abogada | Pleitos, cláusulas y clientes imposibles. | humanos, goblins, vampiros, demonios |
|  | gestor / gestora | Viene en nombre de otro que no ha podido venir. | goblins |
|  | pregonero / pregonera | Las noticias a gritos y las quejas por las noticias. | humanos, gárgolas, arpías |
|  | mensajero / mensajera | El correo: plazos, extravíos y cuervos afiliados. | goblins, esqueletos, zombis, demonios, cosas animadas, hadas, minotauros, centauros, arpías, hombres rata |
|  | carcelero / carcelera | La mazmorra llena, la sopa y la lista de espera. | humanos, orcos, ogros, esqueletos, demonios |
|  | censista | Contar al reino: quién vive, quién respira y quién cuenta. | gnomos, gólems |
|  | peajero / peajera | Puentes, caminos y quién paga por pasar. | trolls |
| armas | soldado | El ejército en paz: uniforme, paga en vales y aburrimiento. | humanos, orcos, enanos, trolls, esqueletos, zombis, saurios |
|  | veterano / veterana | La guerra de antes, la pensión y las batallitas. | humanos, orcos, esqueletos |
|  | mercenario / mercenaria | Cobra por pelear y no hay con quién. | orcos, ogros |
|  | caballero / dama de armas | El honor, la gesta y el cauce reglamentario. | humanos, elfos, fantasmas, cosas animadas, centauros |
|  | arquero / arquera | La puntería y sus daños colaterales. | elfos, centauros |
|  | guardia | Turnos, puertas y lo que se ve cuando no pasa nada. | cíclopes, esqueletos, gólems, gárgolas, licántropos, minotauros, arbóreos |
|  | héroe / heroína | Viene a derrotar al mal y necesita un testigo que firme. | humanos |
|  | escudero / escudera | Carga con las consecuencias de las gestas de otro. | humanos |
| magia | mago / maga | La incompetencia solemne: «un pequeño efecto secundario». | humanos |
|  | brujo / bruja | La autónoma de lo oculto, harta de licencias. | humanos |
|  | nigromante | Levanta muertos sin avisar y luego no los quiere mantener. | humanos |
|  | alquimista | Convierte cosas en otras cosas, nunca en la que quería. | gnomos |
|  | vidente | Profecías con fecha de caducidad y reclamaciones. | humanos, cíclopes |
|  | druida | Habla por el bosque, que tiene muchas quejas. | elfos, arbóreos |
|  | clérigo / clériga | La luz, clandestina: reza a escondidas pero brilla. | humanos |
|  | sacerdote / sacerdotisa | El culto oficial: sacrificios con horario y presupuesto. | orcos, momias |
|  | aprendiz / aprendiza | Lo ha roto todo y viene antes de que se entere el maestro. | humanos |
| corte | noble | Castillo, apellido y deudas. | humanos, enanos, elfos, esqueletos, zombis, fantasmas, vampiros, momias |
|  | príncipe / princesa | Rescates no pedidos, bodas concertadas y herencias. | humanos |
|  | mayordomo / ama de llaves | Lo que pasa en casa de los señores y quién lo limpia. | fantasmas, vampiros, sombras, gólems, limos |
|  | embajador / embajadora | Habla por un lugar lejano con costumbres peores. | momias, demonios |
|  | bardo / barda | Canciones, rimas imposibles y derechos de autor. | humanos, orcos, elfos, esqueletos, sirenas y tritones, faunos |
| mala vida | ladrón / ladrona | Se delata dentro de su propia petición. | humanos, goblins, medianos, sombras, hadas, arpías, hombres rata |
|  | contrabandista | Quiere legalizar un género que no puede nombrar. | hadas, hombres rata |
|  | estafador / estafadora | La honradez del timador: lo confiesa con factura. | goblins, demonios |
|  | pirata | Abordajes en un reino que casi no tiene mar. | esqueletos, sirenas y tritones |
|  | mendigo / mendiga | No tiene nada y aun así le llega la tasa. | humanos, elfos, esqueletos, hombres rata |
|  | espía | La Resistencia: pide permiso hasta para conspirar. | humanos, sombras, hadas |
| gente | niño / niña | La pregunta directa que nadie se atreve a hacer. | humanos, orcos, goblins, enanos, trolls, ogros, fantasmas, demonios, licántropos, limos |
|  | anciano / anciana | Recuerda cómo era todo antes y lo cuenta. | humanos, orcos, enanos, elfos, medianos, trolls, ogros, esqueletos, vampiros, gárgolas, arbóreos |
|  | viudo / viuda | Herencias, lutos y difuntos que no acaban de irse. | humanos, fantasmas |
|  | artista | Retratos, estatuas y poemas que nadie encargó. | elfos, gnomos, cíclopes |
|  | feriante | La feria: titiriteros, domadores y fenómenos. | cosas animadas |
<!-- reparto:fin -->

### Los que no vienen a la cola

- **El dragón Escaldo** no cabe por la puerta: manda a su gestor goblin. **Los gigantes**, tampoco.
- **Animales con criterio** (la vaca Margarita, el burro sindicalista): hablan a través del dueño.
- **La corte fija** (Señor Oscuro, Reina, guardias, verdugo, los cuatro goblins) no pide: opina.

### Entrada escalonada

No hace falta tener las 273 figuras el primer día. Propuesta: **unas 60 figuras en el mes 1** (15 imágenes) y
**unas 19 nuevas cada mes** (5 imágenes). El primer mes presenta las razas de siempre; las raras van llegando a lo
largo del año y cada llegada es una novedad (y un edicto: «desde hoy los limos cuentan como personas a efectos de
cola»).

## 4. Cómo se escriben 7.300 peticiones distintas

Lo que ya manda y se mantiene: `humor.md` (el personaje habla en serio), `lore.md` (canon y reglas de coherencia),
texto ≤140 letras que pide algo concreto, saludo rimbombante ≤60 y único.

### La ficha de cada petición

A los campos de hoy (`id, quien, saludo, texto, temas, cadena`) se añaden:

| Campo | Qué es | Para qué |
|---|---|---|
| `dia`, `orden` | En qué día del mandato sale y en qué puesto de los 20 | Calendario fijo |
| `raza`, `clase`, `sexo` | La figura que la trae | Sprite y voz del texto (ella/él) |
| `asunto` | Uno de los asuntos de ventanilla de la lista de abajo | Repartir y no repetir |
| `mecanismo` | Cuál de los 10 mecanismos de `humor.md` usa | Variar el ritmo |
| `gancho` | El corazón del chiste en dos o tres palabras («vaca que opina», «nabos con tentáculos») | Que ninguna idea salga dos veces |

### Reglas que vigilará `comprobar.py`

1. Texto y saludo únicos (ya lo hace).
2. **Gancho único** en todo el año, salvo dentro de una misma cadena.
3. Ninguna pareja de textos comparte más de la mitad de sus tríos de palabras (parecido automático).
4. La combinación figura + asunto + mecanismo no se repite: hay 273 × 40 × 10 = 109.200 huecos para 7.300 peticiones.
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
| Mínima | 1 | 365 | Menos de 40 letras, entre dos largas («¿Puedo ir al baño?») |

Aparte, una **reserva de unas 150 peticiones sin fecha** para cubrir huecos: cuando a un eslabón de cadena le
tocaba venir a alguien que el jugador mató o tiene en la mazmorra y no hay variante escrita.

Las variantes según lo que se decidió antes (la regla 6 de `lore.md`: concedido, denegado, mazmorra, matado) se
escriben solo en las cadenas largas y ocupan el mismo puesto del día: no cuentan para las 7.300.

## 5. El calendario del mandato

Doce meses de 30 días y cinco días finales de elecciones. Cada mes tiene un tema que tiñe sus 60 peticiones «del
mes», buena parte de sus edictos y dos o tres cadenas largas. Los nombres son propuesta.

| Días | Mes | De qué va |
|---|---|---|
| 1–30 | La toma de posesión | Presentación del reino: cada raza trae su problema de fondo |
| 31–60 | La campaña de la renta | Hacienda Tenebrosa cobra a vivos, muertos y dudosos |
| 61–90 | El censo | Quién cuenta como persona, como vivo y como uno solo |
| 91–120 | La siembra | El campo, la lluvia de sangre y lo que brota |
| 121–150 | Las maniobras | Los orcos quieren una guerra, aunque sea pequeña |
| 151–180 | El verano de la armadura negra | Calor, ley del negro y vacaciones |
| 181–210 | La feria | Gremios, mercaderes, feriantes y fenómenos |
| 211–240 | La cosecha | Diezmos, plagas con papeles y graneros |
| 241–270 | El mes de los difuntos | Cementerio lleno, esqueletos sindicados y fantasmas |
| 271–300 | La inspección del Infierno | Auditoría de almas: los demonios revisan las cuentas |
| 301–330 | El invierno de la sopa | Racionamiento, vales y mazmorras con lista de espera |
| 331–360 | La campaña electoral | Candidatos, promesas y encuestas a garrotazos |
| 361–365 | Las elecciones | Reflexión, votación, recuento, impugnaciones y resultado |

- **Edictos:** uno por día, 365, todos surrealistas (regla ya decidida). Unos 12 de cada mes van con su tema.
- **Elecciones (idea ya apuntada, sin decidir el detalle):** el resultado del día 365 depende de cómo se ha
  gobernado; los stats ocultos siguen pendientes de decidir.

## 6. Orden de trabajo

Código y datos primero; las imágenes de Gemini, al final de cada fase. Y siempre una muestra antes del lote.

| Fase | Qué se hace | Sale |
|---|---|---|
| 0 | Validar este documento: 20 al día, día real, reparto de razas y clases | El reparto cerrado |
| 1 | Pasar las 300 peticiones actuales al modelo nuevo (raza, clase, sexo, asunto, mecanismo, gancho) y ampliar `comprobar.py` con las reglas del punto 4 | Base limpia y vigilada |
| 2 | **Día 1 completo** (20 peticiones, edicto, saludos) como muestra de tono | Un día para probar |
| 3 | Semana 1 (140) y las primeras 60 figuras en Gemini (15 imágenes) | Una semana jugable |
| 4 | Mes 1 (600) con sus cadenas y sus 30 edictos; calendario real y salida andando en el juego | **La beta** |
| 5 | Meses 2 a 12, a 600 peticiones y unas 19 figuras por mes; los cinco días de elecciones | El año |

## 7. Lo que cambia respecto a lo ya decidido

- **Fin de jornada:** era «los guardias desalojan a todos»; ahora todos se van andando.
- **`raza`:** campesino, bruja y mago dejan de ser razas y pasan a ser clases (casi siempre de humanos). `razas.md`
  se reescribirá con las 31 cuando el reparto esté validado.
- **Lore:** ogros, cíclopes, licántropos y hadas «se mencionaban pero no venían a la cola»; ahora vienen.
- **Elección de peticiones:** hoy salen al azar entre las que tienen sprite; pasan a ir fijadas por día.
- **Beta:** eran 300 peticiones (15 días); se propone que la beta sea el mes 1 entero (600).

## 8. Decisiones abiertas

1. **Si un día no se juega.** Propuesta: no se pierde nada; la jornada espera y el mandato dura 365 jornadas
   jugadas, una por día real como mucho. Alternativas: que el día perdido se pierda (rompe cadenas y el «todas
   diferentes» deja de verse entero) o que las atrasadas se puedan jugar seguidas.
2. **Quién sale andando al acabar.** Lo he entendido como todos, corte incluida, y la sala vacía hasta mañana. Si
   es solo la gente de la cola, no hacen falta hojas nuevas del Señor Oscuro ni de los goblins.
3. **Tamaño del reparto.** 273 figuras son 69 imágenes de Gemini. Se puede bajar (menos clases por raza) o
   estirar sin más imágenes sacando por código una segunda versión de cada figura con otros colores de ropa.
4. **Razas que sobran o faltan** en la lista del punto 3.
