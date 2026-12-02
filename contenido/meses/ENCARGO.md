# Encargo: las peticiones de un mes de Hey King

Hey King es un juego chill y surrealista para Android: un Señor Oscuro burócrata atiende cada día una cola de 20
súbditos y a cada uno le dice DENEGAR, CONCEDER, MATAR o MAZMORRA. Ya están escritos los días 1 a 30
(`contenido/peticiones.js`, 656 peticiones). Faltan los días 31 a 365, a 20 por día. Cada agente escribe **un mes**.

**Lo primero es que haga reír** (manda sobre todo): cada petición, un chiste. El súbdito habla en serio de algo
absurdo. Mejor raro y concreto que ingenioso y genérico. Nada de chistes de relleno, ni de repetir ideas del año con
otras palabras.

## Lee antes de escribir

- `contenido/humor.md` entero: la regla madre, los 10 mecanismos, qué evitar y la lista de comprobación.
- `contenido/lore.md` (canon, personajes con nombre, gags, reglas de coherencia) y `contenido/razas.md`.
- `contenido/npcs.js`: razas, clases (con su ángulo) y las 206 figuras (raza + clase + sexo) que pueden venir.
- `contenido/planificacion.md`, puntos 4 y 5: la ficha, las reglas, «Un día de 20» y el tema de cada mes.
- `contenido/edictos.js`: el edicto de cada uno de tus días (`"dia": N`). Fíjate en sus `reglas.si` (a quién toca).
- Ejemplos de tono: `python -P contenido/comprobar.py --dia 12` (y otros días del 1 al 30).

## Qué entregas

1. `contenido/meses/mesNN.json`: una lista JSON (UTF-8, sin comentarios) con las 600 peticiones de tus 30 días
   (700 si te tocan también las elecciones). Mismo formato que `peticiones.js`, con `dia` y `orden` (1 a 20).
   - `id`: `"dDDD-OO"`, por ejemplo `"d031-01"` (día con tres cifras, puesto con dos).
   - Campos: los de `peticiones.js` (`id, raza, clase, sexo, quien, saludo, texto, asunto, mecanismo, gancho,
     temas`, más `dia, orden` y, según toque, `tanda`, `cadena`, `de` en los fantasmas, `lleva`).
   - `lleva` (opcional, en una de cada seis o así): un objeto de `contenido/objetos.js` que el súbdito traiga en las
     manos porque la petición va de él. Solo ids que existan en ese catálogo.
2. `contenido/meses/loreNN.md`: los hechos nuevos del mundo que hayas inventado y repitas (personajes con nombre de
   tus cadenas, lugares, impuestos, leyes), en el formato de `lore.md`. **No edites `lore.md`** ni ningún otro
   archivo: hay otros agentes escribiendo otros meses a la vez. Yo lo junto todo al final.

## Las reglas de cada día (las vigila `comprobar.py`)

- 20 peticiones, puestos 1 a 20; ninguna figura dos veces; 3 de la misma raza como mucho; 1 fantasma como mucho;
  nunca el mismo mecanismo dos veces seguidas.
- Reparto exacto: **3 de cadena, 2 de `"tanda":"mes"`, 2 de `"tanda":"edicto"`**, al menos **1 mínima**
  (`"mecanismo":"minima"`, 60 letras como mucho) y el resto sueltas.
- El edicto del día (en `edictos.js`) tiene que **tocarle al menos a 2** de los 20 (que case con sus `reglas.si`:
  raza, clase, asunto, saludo, si pregunta, el verbo con que pide, cuántas frases…). Las 2 de tanda «edicto»
  llegan sabiendo el edicto y le sacan partido o lo sufren (y le tocan, si puede ser).
- Las 2 de tanda «mes» van con el tema del mes (planificacion.md, punto 5).
- Cadenas: arcos de **3 a 5** eslabones con `"cadena":{"nombre":"…","orden":n}`, repartidos en días distintos de
  tu mes, en orden. Unas 20 cadenas nuevas por mes. **Los nombres de cadena empiezan por tu prefijo** (`m02-…`) para
  no chocar con otros meses. Todas tus cadenas empiezan y acaban dentro de tu mes.
- Que salgan todas las razas y muchas figuras distintas, ellas y ellos a partes parecidas (mira cuántas lleva cada
  figura en el año y tira de las que menos).

## Las reglas de cada petición

- `texto` ≤ 140 caracteres, siempre pide algo que se pueda conceder o denegar (que case con
  `solicit|pido|pide|pedimos|exijo|exige|reclam|¿|permiso|recurre`), sin comillas de ningún tipo, sin «mi señor» ni
  «majestad» (el tratamiento va en el saludo).
- `saludo` ≤ 60 caracteres, empieza por Oh, Salve, Ave, Loado seáis o Saludos, nombra al «Señor Oscuro» y su
  epíteto **no se repite en todo el año** (7.300 epítetos distintos: sé específico y raro, que tengan que ver con
  quien saluda o con su problema).
- `gancho`: el corazón del chiste en dos a cuatro palabras; único en todo el año salvo dentro de una cadena.
- Ningún par de textos comparte más de la mitad de sus tríos de palabras.
- figura + asunto + mecanismo no se repite en todo el año.
- `asunto` y `mecanismo` de sus listas cerradas (las de `comprobar.py`). Varía los mecanismos: no abuses de
  `remate` ni de `logica`.

## Cómo comprobarlo

```
python -P contenido/comprobar.py --con contenido/meses/mesNN.json
```

Escribe por tandas (un día o unos pocos cada vez, con un script que vaya añadiendo al JSON) y comprueba según
avanzas. Al acabar, **ningún error puede nombrar tus ids ni tus días**. Si choca con algo de peticiones.js (un
saludo, un gancho), cámbialo en lo tuyo. Los demás meses no los ves: los choques entre meses los arreglo yo.

Usa `python -P` (con `-I` no hay PIL ni las librerías del usuario). No hagas commit ni push ni toques git.

## Al acabar

Responde con: cuántas peticiones y cadenas, la salida final de comprobar (las últimas líneas), y **tus cinco
peticiones más graciosas** (texto entero), que se las enseño al usuario.
