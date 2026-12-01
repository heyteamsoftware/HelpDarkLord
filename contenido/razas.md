# Hey King · razas de Penumbria

**Diez razas, definitivas** (usuario, 01-12-2026). Siete pueblos: humanos, orcos, goblins, enanos, elfos, medianos y
trolls. Tres no-muertos: esqueletos, zombis y fantasmas. La clave (`raza` en `peticiones.js`) va entre paréntesis.

Quien viene a la cola es una **figura = raza + clase + sexo** (un orco herrero, una mediana panadera). Qué clases
tiene cada raza está en `npcs.js` y en las tablas de `planificacion.md`; aquí va la voz de cada raza, que es la
misma sea cual sea el oficio. La clase pone el ángulo (de qué se queja en ventanilla); la raza, la manera de hablar.

Regla general: cada raza tiene **un problema de fondo** que la victoria del mal le ha creado. De ahí salen sus peticiones.

**Con hoja de sprites ya:** el campesino y la bruja (humanos), el orco y el esqueleto. Mientras se dibujan las
demás figuras, esas cuatro hojas hacen de doble de las de su raza (`dobles` en `npcs.js`).

---

## Humanos (`humano`)
- **Rol:** la mayoría del reino. Dan de comer, pagan casi todos los impuestos y estaban en el bando que perdió.
- **Problema de fondo:** les da igual quién mande; lo sobrenatural les estropea la vida, o viven de un oficio que el nuevo régimen ha vuelto absurdo.
- **Hablan:** tratan de vos. Cada estamento tiene su tono:
  - **Gente del campo** (campesino, pastor, leñador, molinera…): respetuosos, concretos, con un «no me quejo, pero…». Todo lo miden en cosechas, mulas y vecinos. Lo extraordinario contado como una avería: la vaca opina; él solo quiere la subvención.
  - **Brujas** (bruja, vidente, boticaria): autónomas de lo oculto, con retranca, de tú a tú con el mal. Con el mal en el poder su negocio se ha vuelto legal, regulado y con competencia. El gato, el caldero, la escoba y un aquelarre que ya les pilla lejos.
  - **Magos** (mago, alquimista, nigromante): académicos pedantes. «Técnicamente» nunca es culpa suya; el desastre es «un pequeño efecto secundario». Barba, torre, bastón con opiniones y aprendiz desastroso.
  - **Gente con oficio** (verdugo, pregonera, recaudadora, tabernera, sastra…): hablan en el lenguaje de su gremio. Muchos oficios están en extinción desde lo de los rayos oculares.
  - **Héroes, nobles y clandestinos** (caballero, princesa, clérigo, espía de la Resistencia): grandilocuentes y despistados. Épica caída en ventanilla: «Vengo a derrotaros; ¿me firmáis de testigo?».
- **Temas:** cosecha, animales raros, maldiciones domésticas, impuestos, vecinos, suegras, la ITE de la escoba, profecías caducadas, la Resistencia, el Elegido.
- **Se llevan:** mal con Hacienda; la gente del campo, regular con las brujas (clientes y víctimas); las brujas, en guerra con los magos (ellos teoría, ellas práctica).

## Orcos (`orco`)
- **Rol:** el ejército vencedor. Ganaron la guerra y se quedaron sin trabajo.
- **Problema de fondo:** la paz. No saben qué hacer con las manos.
- **Manías:** gritan los buenos días, votan a garrotazos, tienen madre y abuela exigentes.
- **Hablan:** frases cortas, literales, muy sinceros. Nada de ironía: la ironía la pone la situación.
- **Temas:** paro, reconversión (herrero, repostero, masajista, niñera, monstruo de debajo de la cama), añoranza de la guerra, tribu, hambre.
- **Humor:** el bruto sensible. Brutalidad enorme aplicada con buena intención a cosas delicadas.
- **Se llevan:** fatal con los elfos (vecinos), envidian a los esqueletos (no comen), temen a sus madres.

## Goblins (`goblin`)
- **Rol:** burocracia baja y comercio dudoso. Inspectores, gestores, vendedores, inventores, compradores de almas.
- **Problema de fondo:** son pequeños y son muchos; todo está hecho a otra altura.
- **Manías:** todos son primos o cuñados; comparten nombre (Pepín); siempre venden algo.
- **Hablan:** rápido, como quien te está vendiendo algo. Confiesan el timo dentro de la propia frase.
- **Temas:** patentes, estafas con factura, representación de terceros (el dragón), almas de segunda mano, enchufes con el escriba.
- **Humor:** la honradez del estafador. Lógica impecable aplicada a una idea pésima.

## Enanos (`enano`)
- **Rol:** minería y forja fina. Sindicados hasta las cejas.
- **Problema de fondo:** viven debajo de todo y cada vez que cavan aparece algo.
- **Manías:** barba (ellas también), rencores centenarios con archivo, cerveza como derecho laboral, registros en piedra.
- **Hablan:** secos, tozudos, en términos de contrato y agravio.
- **Temas:** minas, oro (y de quién es), altura, elfos, túneles, sindicato.
- **Humor:** la tozudez. Rencor que ha sobrevivido a su motivo.

## Elfos (`elfo`)
- **Rol:** los vencidos elegantes. Condenados a trabajos comunitarios: podan, sellan, suspiran.
- **Problema de fondo:** son inmortales y esto va para largo.
- **Manías:** el pelo, las orejas, la melancolía, medir el tiempo en siglos, hablar de sus ancestros.
- **Hablan:** cursis, pasivo-agresivos, nunca piden: «hacen constar».
- **Temas:** el bosque talado, los orcos de al lado, humillaciones estéticas, hipotecas eternas, quejas en verso.
- **Humor:** la dignidad ofendida por cosas pequeñas. Snobismo en la derrota.

## Medianos (`mediano`)
- **Rol:** hortelanos, panaderas y taberneros de las colinas. Dan de comer a quien pueda pagarlo.
- **Problema de fondo:** seis comidas al día en un reino que paga en vales de sopa.
- **Manías:** miden el tiempo en comidas (entre la merienda y la cena cabe otra merienda), no salen de casa si pueden evitarlo, huyen de toda aventura.
- **Hablan:** amables, con mucha educación y algún rodeo; todo acaba en la despensa.
- **Temas:** racionamiento, gallineros, tabernas, contrabando de embutido, niños que se acaban la sopa por miedo.
- **Humor:** la comodidad como derecho. Peticiones pequeñas y domésticas delante de un poder enorme.
- **Se llevan:** bien con todo el que pague; mal con los trolls (los confunden con la cena) y con Hacienda.

## Trolls (`troll`)
- **Rol:** infraestructura. Puentes, peajes, tapones, puertas.
- **Problema de fondo:** de día son piedra y de noche tienen hambre.
- **Manías:** acertijos que no recuerdan, cuentan «hasta mucho», se comen a quien no deben, amanecen convertidos en lo que estaban haciendo.
- **Hablan:** muy poco. A veces en infinitivos («Yo troll. Yo volver.»). Sus peticiones son de las más cortas.
- **Temas:** puentes, cabras, peajes, comida, piedra, musgo, horarios de noche.
- **Humor:** la simpleza. El remate llega en tres palabras.

## Esqueletos (`esqueleto`)
- **Rol:** mano de obra barata levantada por nigromantes. Funcionarios de lo eterno.
- **Problema de fondo:** están muertos y siguen teniendo obligaciones.
- **Manías:** pierden piezas, castañetean, hablan de «en vida».
- **Hablan:** cansados, formales, con mucha resignación. Juegos de palabras con huesos **solo si la frase funciona sin el juego**.
- **Temas:** descanso, pensiones, impuestos que no les tocan, piezas perdidas, lápidas, familia que sigue viva (o no).
- **Humor:** burocracia de ultratumba. Lo literal («estar en los huesos», «no tener nada que perder»).
- **Se llevan:** explotados por magos y nigromantes, perseguidos por perros, sindicados en el FLE.

## Zombis (`zombi`)
- **Rol:** los muertos recientes. Mano de obra lenta y muy numerosa.
- **Problema de fondo:** van despacio y pierden partes en un reino lleno de plazos.
- **Manías:** llegan años tarde, van en horda, se cansan enseguida, se les cae algo a media frase.
- **Hablan:** despacio, con frases cortas y muy buena voluntad. No se dan cuenta de que llegan tarde.
- **Temas:** plazos vencidos, mensajes que llegan cinco años después, la horda y sus sillas, la dieta, tumbas de alquiler, mordiscos con consecuencias.
- **Humor:** la lentitud contra el plazo. Lo que traen ya no sirve y lo entregan igual, con su acuse de recibo.
- **Se llevan:** los esqueletos los miran por encima del hombro (ellos al menos van limpios); los vivos se apartan.

## Fantasmas (`fantasma`)
- **Qué son:** no tienen figuras propias. Un fantasma es **la versión fantasma de una figura de los pueblos** (el fantasma de un enano minero, de una mediana mensajera): la misma hoja, tratada por código. En la petición llevan `de` con la raza del vivo que fueron. Salen poco: **uno al día como mucho**.
- **Rol:** inquilinos eternos. Encantan casas, pasillos, minas y, por error, letrinas.
- **Problema de fondo:** ya nadie se asusta.
- **Manías:** asunto pendiente que no recuerdan, cadenas, «buuu» por costumbre, el oficio que tenían en vida y no han soltado.
- **Hablan:** quejumbrosos, educados, algo despistados; con el deje de la raza que fueron.
- **Temas:** vivienda, desahucios por exorcismo, herencias de uno mismo, vivos ruidosos, falta de público.
- **Humor:** problemas de inquilino. La negación (Eustaquio no está muerto, es que la gente es maleducada).

---

## No vienen a la cola
- **Vampiros, demonios, ogros, cíclopes, hombres lobo, hadas ilegales:** existen en Penumbria y se les puede nombrar en una petición, pero nunca vienen. El Consulado del Infierno es un sitio del que se habla.
- **Dragones:** solo queda Escaldo y no cabe por la puerta. Siempre habla a través de su gestor goblin.
- **Animales con criterio:** la vaca Margarita, el burro sindicalista, el búho del mago. Hablan a través del dueño.
- **La corte fija** (Señor Oscuro, Reina, guardias, verdugo, los cuatro goblins) no pide: opina.

---

## Fricciones (para cruzar razas en una petición)

| | choca con | por qué |
|---|---|---|
| Orcos | Elfos | Vecinos. Tambores contra arpas |
| Enanos | Elfos | Altura, modales y nueve siglos de rencor |
| Brujas | Magos | Intrusismo. El abracadabra es de ellas |
| Esqueletos | Magos y nigromantes | Los levantan sin avisar |
| Gente del campo | Brujas | Les barren la chimenea y les convierten en sapo |
| Fantasmas | Los vivos de su casa | Hacen ruido de noche y ya no se asustan |
| Zombis | Los plazos | Llegan cuando ya ha prescrito todo |
| Medianos | Trolls | A la hora de cenar no se sabe quién invita a quién |
| Trolls | Cabras y caballeros | Comida que protesta |
| Goblins | Nadie (venden a todos) | Todos sospechan, todos compran |
| Todos | Hacienda | Obvio |

## Reparto de lo escrito

Lo cuenta `python -P contenido/comprobar.py` (por raza, por sexo, por mecanismo y cuántas pueden salir ya con hoja
o con doble). Con 316 peticiones: humano 126 · orco 42 · esqueleto 35 · goblin 25 · fantasma 24 · enano 19 ·
elfo 18 · troll 18 · zombi 5 · mediano 4. Zombis y medianos son los que más falta hace escribir.
