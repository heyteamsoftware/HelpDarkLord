// Hey King · el motor del reino (contenido/sistema.md): las 50 variables, lo que mueve cada sentencia, el cierre de
// cada noche, los avisos, las crisis, las caídas y las elecciones. Sin pantalla ni textos: devuelve claves y sala.html
// pone las palabras (contenido/reino.js). Lo prueba, jugando mil mandatos, tools/simula_reino.js.
//
// Las normas de sistema.md mandan sobre los números: es un juego de chill. El que varía sus sentencias llega al día
// 365 sin sufrir y gana; para caer hay que desoír semanas seguidas lo mismo. Toda amenaza avisa antes: a 60 es un
// rumor (pergamino de la mañana y el político), a 80 una crisis de DURA_CRISIS días y, si al acabar sigue en 100,
// el desenlace. Lo que aún no ha despertado (DESPIERTA, un bloque por mes) no avisa ni puede tumbaros.
//
// Victoria y derrota (usuario, 07-12-2026; medido con 10.000 partidas de tres mandatos en tools/simula_reino.js):
//   · se gana ganando las elecciones, cada 365 días (el juego no acaba: reeleccion() lo deja todo listo para el siguiente).
//     Cualquier derrota, también perderlas, empieza el mandato de cero (sala.html, caeDelTrono);
//   · MOTÍN GOBLIN: la HUELGA GOBLIN, tres días en que todos los de la cola son goblins que piden dinero y mejores
//     condiciones; firmando HUELGA_FIRMAS se acaba (convenio: vuelven a sus mesas y la deuda se aplaza a la mitad del
//     tope). Si no, el motín. Empieza cuando los goblins de la corte se han plantado (sala.html, empiezaHuelga) o al
//     deber más de TOPE_PAGARES en pagarés (con su rumor antes);
//   · INVASIÓN: el ejército (una relación más) flojo y la guerra perdida. La tropa cuesta cada noche según lo chulos que
//     se pongan los vecinos (pagaTropa) y se enfada mientras se le deba en pagarés;
//   · REVUELTA: la mitad de los pueblos vivos hartos (por debajo de 25) a la vez;
//   · EL ELEGIDO: Tobías, que viene a la cola cada dos semanas y crece o se calma con lo que se le sentencia (TOBIAS);
//   · ELECCIONES: menos del 50 %.
"use strict";
const MOTOR = (() => {
  // al empezar partida, todos los pueblos os tienen el mismo aprecio (usuario, 03-12-2026); luego cada uno va a lo suyo
  const PUEBLOS = { humano: 50, orco: 50, goblin: 50, enano: 50, elfo: 50, mediano: 50, troll: 50, esqueleto: 50, zombi: 50, fantasma: 50 };
  const POBLACION = { humano: 24, orco: 12, goblin: 12, enano: 9, elfo: 9, mediano: 10, troll: 7, esqueleto: 7, zombi: 6, fantasma: 4 };
  const MUERTOS = ["esqueleto", "zombi", "fantasma"];       // no votan (están muertos; lo han recurrido)
  const ESTAMENTOS = { campo: 50, villa: 50, papeleo: 55, armas: 55, magia: 45, corte: 40, calle: 50 };
  const ESTAMENTO_DE = { "mala vida": "calle", gente: "calle" };   // los de contenido/npcs.js que van juntos
  const TORRE = { reina: 50, suegra: 30, escriba: 60, politico: 50, tesorero: 50, musico: 50, verdugo: 35, guardias: 60 };
  const AMENAZAS = { conspiracion: 10, resistencia: 10, elegido: 5, nostalgicos: 10, tension: 15, huelga: 5, hambre: 5, corrupcion: 10, rival: 0, bancarrota: 0 };
  // bancarrota no es de las 50: cuenta las noches con el arca vacía o la tropa sin cobrar (acaba en motín)
  const CAIDA = { resistencia: "revuelta", bancarrota: "motin", tension: "invasion", elegido: "elegido" };   // el golpe goblin, en sala.html
  const ESTALLA = ["nostalgicos", "huelga", "hambre", "corrupcion"];   // crisis que no tumban: pasan, cuestan y se olvidan
  // Lo que se concede a un pueblo le quita a su rival una parte (los vivos y los no-muertos, poquito)
  const FRICCION = { orco: [["elfo", 10], ["humano", 15]], elfo: [["orco", 10], ["enano", 12]], enano: [["elfo", 12]], humano: [["orco", 15]], mediano: [["troll", 10]], troll: [["mediano", 10]],
    esqueleto: [["humano", 40]], zombi: [["humano", 40]], fantasma: [["humano", 40]] };
  // El mes en que despierta cada cosa (sistema.md, punto 8). Las crisis que tumban, no antes del mes 3.
  const DESPIERTA = { pueblos: 1, tesoro: 1, reina: 1, miedo: 1, popularidad: 1, impuestos: 2, compromisos: 2, corrupcion: 2, tesorero: 2,
    censo: 3, papeleo: 3, estamentos: 3, escriba: 3, bancarrota: 3, despensa: 4, hambre: 4, elegido: 4, legitimidad: 4, ejercito: 5, nostalgicos: 5, tension: 5,
    palabra: 6, justo: 6, mano: 6, huelga: 7, orden: 8, verdugo: 8, guardias: 8, cementerio: 9, resistencia: 9,
    conspiracion: 10, suegra: 10, rival: 12 };
  const MESES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const mesDe = dia => { let d = ((dia - 1) % 365) + 1; for (let m = 0; m < 12; m++) { if (d <= MESES[m]) return m + 1; d -= MESES[m]; } return 12; };
  const despierto = (k, dia) => mesDe(dia) >= (DESPIERTA[k] || 1) || dia > 365;

  // Lo que hace cada botón a quien pide (sistema.md, punto 4)
  const BASE = { conceder: { raza: 3, est: 2, miedo: -0.35 }, denegar: { raza: -1, est: -1, miedo: 0 },
    mazmorra: { raza: -3, est: -2, miedo: 1.2 }, matar: { raza: -6, est: -3, miedo: 2.4 } };
  // De qué va: a quién empuja conceder [var, sí, no]. Las variables con punto son de un grupo (amenazas.x, torre.x…)
  const ASUNTO = {
    impuestos: [["impuestos", -0.6, 0.3], ["popularidad", 0.3, -0.1]], multa: [["impuestos", -0.4, 0.2]], licencia: [["impuestos", -0.3, 0.15], ["amenazas.corrupcion", 0.2, 0]],
    herencia: [["impuestos", -0.3, 0.15]], seguro: [["impuestos", -0.3, 0.15]], precios: [["impuestos", -0.4, 0.2], ["popularidad", 0.2, -0.1]],
    subvencion: [["compromisos", 40, 0]], pension: [["compromisos", 30, 0]], paga: [["compromisos", 20, 0], ["ejercito", 0.3, 0]],
    comida: [["despensa", -0.6, 0.2], ["amenazas.hambre", -0.6, 0.4]], animales: [["despensa", 0.3, 0], ["amenazas.hambre", -0.3, 0.2]],
    ejercito: [["ejercito", 1, -0.4], ["amenazas.nostalgicos", -0.8, 0.6], ["amenazas.tension", -0.3, 0.1]],
    heroes: [["amenazas.resistencia", 0.6, -0.3], ["amenazas.elegido", 0.3, 0]], profecias: [["amenazas.elegido", 0.6, -0.2], ["legitimidad", -0.3, 0.2]],
    justicia: [["orden", 0.8, -0.4]], vecindad: [["orden", 0.6, -0.3]], lindes: [["orden", 0.6, -0.3]], vivienda: [["orden", 0.4, -0.2], ["popularidad", 0.2, -0.1]],
    mazmorra: [["miedo", -1, 0.6]], miedo: [["miedo", -1, 0.6]],
    trabajo: [["amenazas.huelga", -0.8, 0.5]], gremio: [["amenazas.huelga", -0.8, 0.5]], horario: [["amenazas.huelga", -0.6, 0.4]],
    uniforme: [["palabra", -0.8, 0.5]], censo: [["papeleo", -0.8, 0.5]], cola: [["papeleo", -0.8, 0.5]], perdidos: [["papeleo", -0.6, 0.4]],
    cultura: [["popularidad", 0.5, -0.2], ["legitimidad", 0.4, -0.1]], fiestas: [["popularidad", 0.6, -0.3]], escuela: [["legitimidad", 0.4, -0.1], ["popularidad", 0.3, -0.1]],
    honor: [["legitimidad", 0.5, -0.2]], familia: [["popularidad", 0.4, -0.2]],
    comercio: [["comercio", 0.6, -0.2], ["amenazas.corrupcion", 0.4, 0]], transporte: [["comercio", 0.5, -0.2]], obras: [["comercio", 0.5, -0.2], ["amenazas.corrupcion", 0.3, 0]],
    muerte: [["cementerio", 0.8, 0], ["pueblos.fantasma", 0.5, -0.3]], almas: [["pueblos.fantasma", 1, -0.5]],
    magia: [["estamentos.magia", 1, -0.5]], salud: [["censo", 0.05, -0.02]], corte: [["torre.reina", 1, -0.5]],
  };
  // La tropa cobra cada noche según lo chulos que estén los vecinos (la tensión en la frontera): en paz, unas 1.400 monedas
  const pagaTropa = R => Math.round(1000 + 25 * R.amenazas.tension);
  const HUELGA_DIAS = 3, HUELGA_FIRMAS = 12;
  // EL CAPRICHO DE LA REINA (contenido/jornada.js, caprichos): el dragón, cada CAPRICHO_CADA días hasta que lo tiene.
  // El dinero se apunta en el gasto del día; aquí, lo que le pasa a la Reina (y al tesorero).
  const CAPRICHO_CADA = 14;
  const DRAGON_COMIDA = 6000, DRAGON_COME = 1;   // el dragón concedido come cada semana (el día siguiente al cobro)
  // LAS OFERTAS DEL TESORERO (usuario, 08-12-2026: en qué gastar, «solo para quien tiene mucho dinero»): con más de RICO
  // en el arca, cada OFERTA_CADA días propone una (contenido/jornada.js, ofertas). efectos: [[clave, cuánto]]; «pueblos» es todos.
  const RICO = 90000, OFERTA_CADA = 10;
  function oferta(R, efectos) {
    for (const [k, dv] of efectos) for (const c of k === "pueblos" ? Object.keys(PUEBLOS).map(p => "pueblos." + p) : [k]) mueve(R, c, dv);
  }
  function capricho(R, d, monedas) {
    if (d === "conceder") { mueve(R, "torre.reina", 10); mueve(R, "torre.tesorero", -monedas / 20000); }
    else mueve(R, "torre.reina", -3);
  }
  // TOBÍAS EL ELEGIDO viene a la cola (sala.html): lo que se le sentencia mueve la amenaza. Los rayos le rebotan.
  const TOBIAS = { conceder: -8, mazmorra: -12, denegar: 5, matar: 10 };
  const RECAUDA = 7000, OLVIDO = 0.04, DERIVA = 0.03, DURA_CRISIS = 7;
  // IMPUESTOS POR PUEBLO (usuario, 04-12-2026): cada pueblo vivo paga según los que son y lo contento que está con vos
  // (de 0,3 veces su parte si os odia a 1,7 si os adora; a 50, la parte justa). Los muertos no pagan: lo han recurrido.
  // Y como lo que se le da a uno enfada a su rival (FRICCION), no pueden estar todos contentos a la vez.
  const SEMANA = 7;                      // cada cuántos días pagan los impuestos
  const aportes = R => {
    const vivos = Object.keys(PUEBLOS).filter(p => !MUERTOS.includes(p)), pob = vivos.reduce((s, p) => s + POBLACION[p], 0);
    const base = RECAUDA * (R.impuestos / 50) * (R.censo / 100) * (1 + Math.max(-30, Math.min(60, R.comercio)) / 100);
    const o = {};
    for (const p of vivos) o[p] = (R.boicot && R.boicot[p] > 0) || (R.permanente && R.permanente[p]) ? 0 : Math.round(base * POBLACION[p] / pob * (0.3 + 1.4 * R.pueblos[p] / 100));   // en huelga de impuestos: ni una moneda
    return o;
  };
  // PAGARÉS, la bancarrota creativa (usuario, 04-12-2026): el arca nunca baja de cero; lo que falta se debe en pagarés
  // («vale por 4.000 monedas»). Mientras se deben, la popularidad baja un poco cada noche y lo primero que entra los salda.
  // La tropa, en cambio, solo fía hasta TOPE_TROPA (usuario, 08-12-2026: con la paga semanal la invasión ya no pasaba nunca):
  // si el día de paga se debe más, se queda sin cobrar y de morros toda la semana, y así las guerras se pierden.
  const TOPE_PAGARES = 100000, TOPE_TROPA = 30000;
  // Lo que mueve cada implicado de una crisis (en la amenaza) y de la guerra (en el frente, de -100 a 100), y la guerra:
  // dura de 10 a 20 días, cuesta cada noche y el frente se mueve solo según el ejército, la paga y el miedo.
  const CRISIS_BIEN = 6, CRISIS_MAL = 4, TRAS = 3;           // TRAS: los días que vienen los implicados de una crisis pequeña
  const GUERRA = { bien: 8, aliado: 12, mal: 6, coste: 2000, despensa: 1.5, dura: [10, 20], tributo: 25000, invasion: -50 };
  const frente = v => Math.max(-100, Math.min(100, v));

  const clamp = v => Math.max(0, Math.min(100, v));
  function lugar(R, clave) { const [a, b] = clave.split("."); return b ? [R[a], b] : [R, a]; }
  function mueve(R, clave, dv) {
    const [o, k] = lugar(R, clave);
    if (!o || o[k] === undefined) return;
    o[k] = k === "tesoro" || k === "compromisos" || k === "comercio" ? o[k] + dv : clamp(o[k] + dv);
  }
  const nuevo = () => ({ pueblos: { ...PUEBLOS }, estamentos: { ...ESTAMENTOS }, torre: { ...TORRE }, amenazas: { ...AMENAZAS },
    escala: 100, tesoro: 60000, compromisos: 0, comercio: 0, despensa: 60, impuestos: 50, ejercito: 60, orden: 60, papeleo: 40, censo: 100, cementerio: 50,
    popularidad: 40, miedo: 60, justo: 50, palabra: 50, legitimidad: 30, mano: 0,
    manos: [], zombis: [], precedentes: [], sinCobrar: 0, pagares: 0, crisis: null, guerra: null, tras: {}, rumor: {}, efectos: {}, ultimo: null, caidas: 0 });
  const INICIO = nuevo(), estamentoDe = e => ESTAMENTO_DE[e] || e;

  // --- Una sentencia. x: { raza, estamento, asunto, monedas, conNombre (personaje de cadena) };
  // o: { dia, veces (las que se le ha hecho lo mismo hoy a su raza, contando esta), racha (iguales seguidas),
  //      cumple (edicto: true/false/null), consejo ("seguido" | "desoido" | null, el de la Reina) }
  function sentencia(R, x, d, o = {}) {
    const B = BASE[d];
    if (!B) return;
    if (x.tobias) { mueve(R, "amenazas.elegido", TOBIAS[d]); return; }
    if (x.crisis === "bancarrota" && R.crisis && R.crisis.id === "bancarrota" && d === "conceder") R.crisis.firmas = (R.crisis.firmas || 0) + 1;
    const veces = o.veces || 1, castigo = veces >= 3 ? 2 : veces === 2 ? 1.5 : 1, peso = x.conNombre || x.conjunta ? 2 : 1;   // la delegación de un pueblo (contenido/pueblos.js) vale el doble
    const raza = x.raza in R.pueblos ? x.raza : null;
    if (raza) {
      let dr = B.raza * peso;
      if (dr > 0 && R.pueblos[raza] > 70) dr /= 2;                 // se acostumbran
      if (d === "denegar" && (R.pueblos[raza] < 30 || R.pueblos[raza] > 80)) dr *= 2;   // a los malcriados, un «no» les ofende el doble
      if (dr < 0) dr *= castigo;                                   // repetir castiga
      if (raza === "zombi") R.zombis.push([(o.dia || 0) + 5, dr]); // los zombis se enteran cinco días después
      else mueve(R, "pueblos." + raza, dr);
      if (d === "conceder") for (const [r, parte] of FRICCION[raza] || []) mueve(R, "pueblos." + r, -dr / parte);
    }
    const est = estamentoDe(x.estamento);
    if (est in R.estamentos) mueve(R, "estamentos." + est, B.est * peso * (B.est < 0 ? castigo : 1));
    mueve(R, "miedo", B.miedo);
    if (d === "denegar") mueve(R, "papeleo", 0.04);                // recurrirá
    if (d === "mazmorra") { mueve(R, "orden", 0.5); mueve(R, "torre.guardias", -0.4); mueve(R, "torre.verdugo", 0.5); }
    if (d === "matar") {
      mueve(R, "censo", -0.02); mueve(R, "pueblos.fantasma", -0.2); mueve(R, "torre.verdugo", -1); mueve(R, "torre.reina", -0.6);
      mueve(R, "papeleo", 0.1); mueve(R, "cementerio", 0.3);
      if (x.asunto === "heroes" || x.asunto === "profecias" || x.clase === "heroe") mueve(R, "amenazas.elegido", 2);   // mártires
    }
    const A = ASUNTO[x.asunto];
    if (A) for (const [k, si, no] of A) mueve(R, k, d === "conceder" ? si : no);
    if (x.monedas) mueve(R, "torre.tesorero", -x.monedas / 10000);    // el tesorero sufre con cada gasto
    if ((o.racha || 0) >= 4) mueve(R, "torre.reina", -0.8);       // la cuarta igual seguida la aburre
    if (o.consejo === "seguido") mueve(R, "torre.reina", 1.5); else if (o.consejo === "desoido") mueve(R, "torre.reina", -1);
    if (o.cumple === true) mueve(R, "palabra", 0.4);
    else if (o.cumple === false) { mueve(R, "palabra", -0.6); mueve(R, "torre.escriba", -0.4); }   // romperlo casi no castiga (usuario, 04-12-2026)
    // el precedente: lo mismo, por el mismo asunto, a otro pueblo en los últimos diez días
    if (raza && x.asunto && (d === "conceder" || d === "denegar")) {
      const otro = R.precedentes.find(p => p.asunto === x.asunto && p.raza !== raza && (o.dia || 0) - p.dia <= 10);
      if (otro) mueve(R, "justo", otro.d === d ? 0.3 : -0.8);
      R.precedentes.push({ asunto: x.asunto, raza, d, dia: o.dia || 0 });
      if (R.precedentes.length > 200) R.precedentes.splice(0, R.precedentes.length - 200);
    }
    // Los implicados de una crisis (contenido/crisis.js): la sentencia «bien» la calma y la «mal» la empeora. En la guerra
    // mueven el frente (los aliados, más, y además se lo agradece su pueblo).
    if (x.crisis) {
      const bien = d === x.bien, mal = !!x.mal && d === x.mal;
      if (x.crisis === "guerra") {
        if (R.guerra) {
          R.guerra.frente = frente(R.guerra.frente + (bien ? (x.aliado ? GUERRA.aliado : GUERRA.bien) : mal ? -GUERRA.mal : 0));
          if (bien && x.aliado && x.aliado in R.pueblos) mueve(R, "pueblos." + x.aliado, 2);
        }
      } else if (x.crisis in R.amenazas) mueve(R, "amenazas." + x.crisis, bien ? -CRISIS_BIEN : mal ? CRISIS_MAL : 0);
    }
    R.manos.push({ conceder: -1, denegar: 0.3, mazmorra: 1, matar: 2 }[d]);   // la Mano: las últimas cien
    if (R.manos.length > 100) R.manos.shift();
    R.mano = Math.max(-100, Math.min(100, Math.round(R.manos.reduce((s, v) => s + v, 0) / R.manos.length * 100)));
  }

  // --- La presión de cada noche sobre las amenazas (sistema.md, punto 5)
  const hartos = R => Object.keys(PUEBLOS).filter(p => !MUERTOS.includes(p) && R.pueblos[p] < 25);
  const bajo = (v, u) => v < u ? (u - v) / u : 0, alto = (v, u) => v > u ? (v - u) / (100 - u) : 0;
  const PRESION = {
    conspiracion: () => -1,                 // ya no tumba: el golpe es de los goblins de la corte (sala.html)
    resistencia: R => { const n = hartos(R).length; return n >= 4 ? 3 : n === 3 ? 1 : -1.5; },   // la mitad de los pueblos vivos, hartos
    elegido: R => 2 * bajo(R.legitimidad, 25) + 1 * bajo(R.pueblos.humano, 25) - 0.6,
    nostalgicos: R => 2 * alto(R.pueblos.orco, 85) + (R.sinCobrar > 0 ? 1.5 : 0) + alto(R.ejercito, 85) - 0.5,
    tension: R => 2.5 * bajo(R.ejercito, 40) + 1 * bajo(R.pueblos.elfo, 12) + 1 * bajo(R.pueblos.enano, 25) + 1.5 * bajo(R.miedo, 30) - (R.miedo > 70 ? 0.5 : 0) - 0.5,
    huelga: R => 2 * bajo(R.estamentos.villa, 30) + 1.5 * bajo(R.pueblos.enano, 30) + 1.5 * bajo(R.pueblos.esqueleto, 30) - 0.5,
    hambre: R => (R.despensa <= 0 ? 3 : 0) + 1.5 * bajo(R.estamentos.campo, 30) + 1.5 * bajo(R.pueblos.mediano, 30) - 0.8,
    corrupcion: R => 1.5 * alto(R.pueblos.goblin, 80) + 1.5 * bajo(R.torre.tesorero, 30) + 1.5 * alto(R.papeleo, 70) - 0.5,
    bancarrota: R => R.pagares > TOPE_PAGARES ? 3 : -3,
  };
  const COSECHA = [0.6, 0.6, 0.8, 1, 1.1, 1.2, 1.3, 1.5, 1.4, 1.1, 0.8, 0.6];
  // Lo que se cuenta en el parte de la mañana si se ha movido bastante (y está despierto)
  const PARTE = [["tesoro", 4500, "tesoro"], ["popularidad", 1.5, "popularidad"], ["miedo", 3, "miedo"], ["torre.reina", 2.5, "reina"],
    ["impuestos", 1.5, "impuestos"], ["despensa", 4, "despensa"], ["ejercito", 2, "ejercito"], ["orden", 2, "orden"], ["papeleo", 2, "papeleo"],
    ["palabra", 2, "palabra"], ["justo", 2, "justo"], ["legitimidad", 1.5, "legitimidad"], ["cementerio", 2, "cementerio"],
    ...Object.keys(PUEBLOS).map(p => ["pueblos." + p, 2.5, "pueblos"]), ...Object.keys(ESTAMENTOS).map(e => ["estamentos." + e, 2.5, "estamentos"])];
  const lee = (R, k) => { const [o, c] = lugar(R, k); return o ? o[c] : undefined; };

  // --- La noche: el reino echa cuentas. o: { dia (el que se cierra), gastado (monedas del día), presos }.
  // Devuelve { parte: [{ tipo, clave, ... }], caida: id | null } para el pergamino de la mañana.
  function noche(R, o = {}) {
    const dia = o.dia || 1, mes = mesDe(dia), vivo = k => despierto(k, dia), antes = {};
    for (const [k] of PARTE) antes[k] = lee(R, k);
    R.zombis = R.zombis.filter(([cuando, dr]) => { if (cuando > dia) return true; mueve(R, "pueblos.zombi", dr); return false; });
    // 1. El arca
    R.pagares = R.pagares || 0;
    const porPueblo = aportes(R), cobro = dia % SEMANA === 0;     // los pueblos pagan una vez a la semana (usuario, 08-12-2026: a diario entraba muchísimo)
    const recauda = !cobro || R.efectos.huelga > 0 ? 0 : Object.values(porPueblo).reduce((s, v) => s + v, 0);
    if (cobro) R.ultimaRecauda = recauda;
    const agujero = R.amenazas.corrupcion > 50 ? Math.round(recauda * (R.amenazas.corrupcion - 50) / 200) : 0;
    const entra = recauda + (o.tasas || 0) + (o.premio || 0);     // los impuestos de los pueblos, las tasas de los formularios y el premio del edicto
    R.tesoro += entra - Math.round(R.compromisos) - (o.gastado || 0) - agujero;
    R.comercio *= 0.99; R.compromisos *= 0.99;                    // las subvenciones también se acaban (despacio)
    const saldaPagares = () => { const p = Math.min(R.pagares, Math.max(0, R.tesoro)); R.pagares -= p; R.tesoro -= p; };
    const aPagares = () => { if (R.tesoro < 0) { R.pagares += -R.tesoro; R.tesoro = 0; } };
    aPagares(); saldaPagares();
    // 3. La tropa cobra el día de paga (con pagarés si no hay con qué, hasta su tope); los impuestos pasan factura
    const paga = cobro ? pagaTropa(R) : 0;
    if (!cobro) { if (R.sinCobrar > 0) mueve(R, "ejercito", -1); }
    else if (R.tesoro >= paga) { R.tesoro -= paga; R.sinCobrar = 0; }
    else if (R.pagares + paga <= TOPE_TROPA) { R.pagares += paga; R.sinCobrar = 0; }
    else { R.sinCobrar++; mueve(R, "ejercito", -2); mueve(R, "pueblos.orco", -1); mueve(R, "estamentos.armas", -1); }
    if (R.pagares > 0) { mueve(R, "popularidad", -Math.min(2, 0.3 + R.pagares / 30000) / 3); mueve(R, "ejercito", -0.1); }   // y a la tropa no le gusta cobrar en papel   // la gente no se fía de los pagarés
    if (R.impuestos > 65) { mueve(R, "popularidad", -0.5); mueve(R, "pueblos.humano", -0.3); }
    else if (R.impuestos < 35) { mueve(R, "popularidad", 0.3); mueve(R, "pueblos.humano", 0.2); }
    // 2. La despensa
    mueve(R, "despensa", 3 * COSECHA[mes - 1] * (R.estamentos.campo + R.pueblos.mediano) / 100 - 2.8 - (o.presos || 0) * 0.1);
    // 4. El miedo se olvida; las relaciones vuelven poco a poco a lo de siempre
    mueve(R, "miedo", -R.miedo * OLVIDO);                         // a 60, unos dos por noche
    for (const p in PUEBLOS) mueve(R, "pueblos." + p, (50 - R.pueblos[p]) * DERIVA);
    for (const e in ESTAMENTOS) mueve(R, "estamentos." + e, (50 - R.estamentos[e]) * DERIVA);
    for (const t in TORRE) mueve(R, "torre." + t, (TORRE[t] - R.torre[t]) * DERIVA);
    for (const k of ["impuestos", "orden", "papeleo", "palabra", "justo", "ejercito", "cementerio"]) mueve(R, k, (INICIO[k] - R[k]) * DERIVA);
    // 5. La popularidad se acerca a la media de los pueblos (pesada por cuántos son)
    const media = Object.keys(PUEBLOS).reduce((s, p) => s + R.pueblos[p] * POBLACION[p], 0) / 100;
    mueve(R, "popularidad", (media - R.popularidad) * 0.1);
    mueve(R, "legitimidad", (R.palabra - 50) / 400 + (R.justo - 50) / 400 + (INICIO.legitimidad - R.legitimidad) * DERIVA / 2);
    // 6-10. Las amenazas (solo las despiertas; las dormidas se quedan quietas)
    for (const [k, f] of Object.entries(PRESION)) if (vivo(k)) mueve(R, "amenazas." + k, Math.max(-3, Math.min(3, f(R))));
    // 11. Los jueves, la madre de la Reina pasa revista
    if (dia % 7 === 4 && vivo("suegra")) mueve(R, "torre.reina", (R.torre.suegra - 30) / 10 - (R.tesoro <= 0 ? 2 : 0));
    // 12. El rival suma un poco de todo lo que va mal (cuenta todo el año; se ve desde el mes 12)
    const rojos = Object.values(R.pueblos).filter(v => v < 25).length + (R.popularidad < 30) + (R.pagares > TOPE_PAGARES / 2) + (R.justo < 30) + (R.legitimidad < 20)
      + Object.entries(R.amenazas).filter(([k, v]) => k !== "rival" && v >= 60).length;
    mueve(R, "amenazas.rival", rojos * 0.1 - 0.25);
    for (const k in R.efectos) if (R.efectos[k] > 0) R.efectos[k]--;
    // Un pueblo que os odia (menos de 25) viene en masa a protestar y deja de pagar impuestos unos días (usuario, 05-12-2026:
    // «el precio de denegar es que te llevas mal con las razas»). Conceder a los que protestan acaba la huelga; si no, 4 noches.
    R.boicot = R.boicot || {}; R.enfado = R.enfado || {};
    for (const k in R.boicot) if (R.boicot[k] > 0) R.boicot[k]--;
    for (const k in R.enfado) if (R.enfado[k] > 0) R.enfado[k]--;
    // Los que se fueron por un «denegar» vuelven al cabo de una semana si no ha mejorado lo que os quieren (R.vuelta, ver sala.html)
    R.vuelta = R.vuelta || {};
    let vuelven = null;
    for (const k in R.vuelta) if (dia - R.vuelta[k].dia >= 7) {
      const v = R.vuelta[k]; delete R.vuelta[k];
      if (!(R.pueblos[k] >= v.rel + 10) && !(R.permanente && R.permanente[k]) && !(R.boicot[k] > 0) && !vuelven) vuelven = k;
    }
    const harto = vuelven || (vivo("pueblos") && dia > 7 ? Object.keys(PUEBLOS).filter(p => !MUERTOS.includes(p) && R.pueblos[p] < 25 && !(R.boicot[p] > 0) && !(R.permanente && R.permanente[p]) && !(R.enfado[p] > 0)).sort((a, b) => R.pueblos[a] - R.pueblos[b])[0] : null);
    if (harto) { R.boicot[harto] = 4; R.enfado[harto] = 12; }

    // Avisos y crisis
    const parte = []; let caida = null;
    if (harto) parte.push({ tipo: "boicot", clave: harto, dias: 4 });
    for (const k of Object.keys(R.tras || {})) if (--R.tras[k] <= 0) delete R.tras[k];
    // La guerra (sistema.md, punto 6: «una guerra es un estado, no un botón»)
    const G = R.guerra;
    if (G) {
      G.dias++;
      R.tesoro -= GUERRA.coste; mueve(R, "despensa", -GUERRA.despensa);
      G.frente = frente(G.frente + (R.ejercito - 50) / 10 + (R.sinCobrar > 0 ? -5 : 1.5) + (R.miedo > 60 ? 1 : 0));
      if (G.dias >= G.dura) {
        R.guerra = null; R.rumor.tension = false;
        if (G.frente >= 0) {
          R.amenazas.tension = 15; mueve(R, "miedo", 8); mueve(R, "legitimidad", 6); mueve(R, "ejercito", 4); mueve(R, "popularidad", 3);
          parte.push({ tipo: "victoria", clave: "tension" });
        } else if (G.frente > GUERRA.invasion) {
          R.amenazas.tension = 35; R.tesoro -= GUERRA.tributo; mueve(R, "popularidad", -5);
          parte.push({ tipo: "tributo", clave: "tension" });
        } else { caida = CAIDA.tension; parte.push({ tipo: "desenlace", clave: "tension" }); }
      } else parte.push({ tipo: "guerra", clave: "tension", frente: G.frente, dia: G.dias + 1, de: G.dura });
    }
    const C = R.crisis;
    if (G) { /* en guerra no empieza otra crisis */ }
    else if (C) {
      C.dias++;
      if (C.id === "bancarrota" && (C.firmas || 0) >= HUELGA_FIRMAS) {     // firmado el convenio: la deuda se aplaza
        R.crisis = null; R.amenazas.bancarrota = 20; R.rumor.bancarrota = false; R.pagares = Math.min(R.pagares, TOPE_PAGARES / 2);
        parte.push({ tipo: "superada", clave: "bancarrota" });
      } else if (C.id === "bancarrota" && C.dias >= HUELGA_DIAS) { R.crisis = null; caida = CAIDA.bancarrota; parte.push({ tipo: "desenlace", clave: "bancarrota" }); }
      else if (C.id === "bancarrota") parte.push({ tipo: "crisis", clave: "bancarrota", dia: C.dias + 1, de: HUELGA_DIAS, firmas: C.firmas || 0 });
      else if (C.dias >= DURA_CRISIS) {
        R.crisis = null;
        if (R.amenazas[C.id] >= 100) { caida = CAIDA[C.id]; parte.push({ tipo: "desenlace", clave: C.id }); }
        else { R.amenazas[C.id] = 45; R.rumor[C.id] = false; parte.push({ tipo: "superada", clave: C.id }); }
      } else parte.push({ tipo: "crisis", clave: C.id, dia: C.dias + 1, de: DURA_CRISIS });
    } else if (mes >= 3 || dia > 365) {
      const k = Object.keys(CAIDA).filter(k => vivo(k) && R.amenazas[k] >= 80 && avisada(R, k, dia)).sort((a, b) => R.amenazas[b] - R.amenazas[a])[0];
      if (k === "tension") {                  // la crisis de la frontera es la guerra
        const [a, b] = GUERRA.dura;
        R.guerra = { dias: 0, dura: a + Math.floor((o.azar || Math.random)() * (b - a + 1)), frente: 0 };
        parte.push({ tipo: "empieza", clave: k });
      } else if (k) { R.crisis = { id: k, dias: 0 }; parte.push({ tipo: "empieza", clave: k }); }
    }
    for (const k of ESTALLA) if (vivo(k) && R.amenazas[k] >= 80 && avisada(R, k, dia)) { estalla(R, k); parte.push({ tipo: "estalla", clave: k }); }
    for (const k of Object.keys(AMENAZAS)) {
      if (k === "rival" || !vivo(k) || (R.crisis && R.crisis.id === k) || (R.guerra && k === "tension")) continue;
      if (R.amenazas[k] >= 60 && !R.rumor[k]) { R.rumor[k] = dia; parte.push({ tipo: "rumor", clave: k }); }
      else if (R.amenazas[k] < 50) R.rumor[k] = false;
    }
    if (mes === 12 && !R.rumor.encuesta) { R.rumor.encuesta = true; parte.push({ tipo: "encuesta", clave: "rival" }); }
    // Lo que más se ha movido: una línea, si no hay avisos que dar
    if (parte.length < 2) {
      const mov = PARTE.filter(([k, u, grupo]) => vivo(grupo) && Math.abs(lee(R, k) - antes[k]) >= u && k !== R.ultimo)
        .map(([k, u]) => [k, (lee(R, k) - antes[k]) / u]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0];
      if (mov) { parte.push({ tipo: "novedad", clave: mov[0], dir: mov[1] > 0 ? "sube" : "baja" }); R.ultimo = mov[0]; }
    }
    R.moroso = (R.moroso || 0) * 0.975 + (R.pagares || 0) * 0.025;
    aPagares(); saldaPagares();               // la guerra, la corrupción o el tributo también pueden dejar el arca a cero
    R.cuentas = { recauda, tropa: R.sinCobrar > 0 ? 0 : paga, impago: R.sinCobrar > 0, porPueblo, tasas: o.tasas || 0, premio: o.premio || 0, agujero, compromisos: Math.round(R.compromisos), gastado: o.gastado || 0, pagares: R.pagares };
    return { parte: parte.slice(0, 2), caida };
  }
  const avisada = (R, k, dia) => R.rumor[k] && dia - R.rumor[k] >= 7;   // nada estalla sin una semana de rumor antes
  function estalla(R, k) {                    // las crisis que no tumban: cuestan algo y se olvidan
    R.amenazas[k] = 20; R.rumor[k] = false;
    R.tras = R.tras || {}; R.tras[k] = TRAS;                           // y unos días vienen los implicados
    if (k === "huelga") R.efectos.huelga = 3;                          // tres días sin recaudar
    if (k === "hambre") { mueve(R, "censo", -2); mueve(R, "popularidad", -5); mueve(R, "despensa", 30); }
    if (k === "corrupcion") R.tesoro -= Math.max(0, Math.round(R.tesoro * 0.2));
    if (k === "nostalgicos") { R.tesoro -= 15000; mueve(R, "ejercito", 8); mueve(R, "pueblos.orco", -10); mueve(R, "censo", -1); }
  }
  // Tras una caída, el defecto de forma: se vuelve al principio del mes y la amenaza que os tumbó se queda baja
  function perdona(R, id) {
    const k = Object.keys(CAIDA).find(x => CAIDA[x] === id);
    if (k) { R.amenazas[k] = 30; R.rumor[k] = false; }
    if (k === "bancarrota") { R.tesoro = Math.max(R.tesoro, 30000); R.pagares = 0; }
    R.crisis = null; R.guerra = null; R.caidas = (R.caidas || 0) + 1;
  }

  // --- Lo que va mal, de más a menos grave, con su remedio: para el consejo de ministros, el político y el simulador.
  // remedio: { d, razas?, asuntos?, dinero? } = la sentencia que ayuda (a esos pueblos, en esos asuntos o si cuesta dinero)
  function problemas(R, dia) {
    const l = [], vivo = k => despierto(k, dia), A = R.amenazas;
    const amenaza = (k, ministro, remedio) => { if (vivo(k) && A[k] >= 45) l.push({ id: k, ministro, peso: A[k] + (R.crisis && R.crisis.id === k ? 50 : 0), remedio }); };
    if (R.crisis && R.crisis.id === "bancarrota") l.push({ id: "huelga_goblin", ministro: "tesorero", peso: 200, remedio: { d: "conceder", razas: ["goblin"] } });   // la huelga: firmar
    else amenaza("bancarrota", "tesorero", { d: "denegar", dinero: true });
    if (lastre(R) > 0.05) l.push({ id: "deuda", ministro: "tesorero", peso: 70 + 100 * lastre(R), remedio: { d: "denegar", dinero: true } });
    amenaza("resistencia", "politico", { d: "conceder", razas: hartos(R).length ? hartos(R) : peores(R, 3) });
    amenaza("elegido", "escriba", { d: "conceder", asuntos: ["cultura", "honor", "escuela", "fiestas"] });
    amenaza("tension", "politico", { d: "conceder", asuntos: ["ejercito"] });
    amenaza("nostalgicos", "tesorero", { d: "conceder", asuntos: ["ejercito", "paga"] });
    amenaza("huelga", "tesorero", { d: "conceder", asuntos: ["trabajo", "gremio", "horario"] });
    amenaza("hambre", "tesorero", { d: "conceder", asuntos: ["comida", "animales"] });
    amenaza("corrupcion", "escriba", { d: "denegar", razas: ["goblin"] });
    if (R.guerra) l.push({ id: "guerra", ministro: "politico", peso: 80 - R.guerra.frente / 2, remedio: { d: "conceder", asuntos: ["ejercito", "paga"] } });
    if (vivo("tesoro") && R.tesoro < 15000 && A.bancarrota < 45) l.push({ id: "arca", ministro: "tesorero", peso: 40, remedio: { d: "denegar", dinero: true } });
    if (vivo("pueblos")) {
      const peor = Object.keys(PUEBLOS).sort((a, b) => R.pueblos[a] - R.pueblos[b])[0];
      if (R.pueblos[peor] < 20) l.push({ id: "pueblo", ministro: "politico", raza: peor, peso: 45 - R.pueblos[peor], remedio: { d: "conceder", razas: [peor] } });
    }
    if (vivo("reina") && R.torre.reina < 20) l.push({ id: "reina", ministro: "musico", peso: 45 - R.torre.reina, remedio: { d: "conceder", asuntos: ["corte", "fiestas"] } });
    if (vivo("miedo") && R.miedo < 15) l.push({ id: "sin_miedo", ministro: "musico", peso: 35, remedio: { d: "mazmorra", poco: true } });
    if (vivo("popularidad") && R.popularidad < 20) l.push({ id: "impopular", ministro: "politico", peso: 40, remedio: { d: "conceder", poco: true } });
    if (vivo("rival") && encuesta(R) < 50) l.push({ id: "encuesta", ministro: "politico", raza: peores(R, 1)[0], peso: 60, remedio: { d: "conceder", razas: peores(R, 3) } });
    return l.sort((a, b) => b.peso - a.peso);
  }
  const peores = (R, n) => Object.keys(PUEBLOS).filter(p => !MUERTOS.includes(p)).sort((a, b) => R.pueblos[a] - R.pueblos[b]).slice(0, n);

  // --- Las elecciones (al acabar las audiencias del día 365). Vota cada pueblo vivo según lo que os quiere; el voto
  // por miedo cuenta la mitad; con corrupción alta el recuento se tuerce y con poca fama de justo os lo impugnan.
  // Equilibrio del 08-12-2026 (tres rondas de simulación): tasa 280, deuda desde 50.000, apoyo base 0,11 → el jugador
  // corriente gana 2 de 3 mandatos y el que lo concede todo, menos de 1.
  // LA DEUDA PASA FACTURA (usuario, 08-12-2026: concediéndolo todo se ganaba siempre): los pagarés que pasan de
  // DEUDA.libre restan apoyo en todos los pueblos, hasta DEUDA.tope. Cuenta la fama de moroso (R.moroso: la deuda media
  // de las últimas semanas), no la de esa noche: ni salda un día de paga ni condena un apuro suelto.
  const DEUDA = { libre: 50000, escala: 35000, tope: 0.75 };
  const lastre = R => Math.min(DEUDA.tope, Math.max(0, (R.moroso || 0) - DEUDA.libre) / DEUDA.escala);
  function votos(R) {
    const pueblos = {};
    let total = 0, si = 0;
    for (const p of Object.keys(PUEBLOS)) {
      if (MUERTOS.includes(p)) continue;
      const quiere = R.pueblos[p] / 100, teme = R.miedo > 50 ? (R.miedo - 50) / 100 * 0.5 * (1 - quiere) : 0;
      const apoyo = Math.max(0, Math.min(1, 0.11 + quiere + teme + (R.popularidad - 50) / 400 + (R.legitimidad - 30) / 400 - R.amenazas.rival / 800)) - lastre(R);
      const peso = POBLACION[p] * (p === "humano" ? R.censo / 100 : 1);
      pueblos[p] = apoyo; total += peso; si += peso * apoyo;
    }
    return { pct: total ? si / total * 100 : 0, pueblos };
  }
  const encuesta = R => Math.round(votos(R).pct);
  function elecciones(R, azar = Math.random) {
    const v = votos(R), notas = [];
    let pct = v.pct;
    if (R.amenazas.corrupcion > 60) { const t = (azar() - 0.5) * 8; pct += t; notas.push(t >= 0 ? "corrupcion_a_favor" : "corrupcion_en_contra"); }
    if (R.justo < 30) { pct -= 3; notas.push("impugnaciones"); }
    if (lastre(R) >= 0.05) notas.push("pagares");
    if (R.miedo > 70) notas.push("miedo");
    return { pct: Math.round(pct * 10) / 10, gana: pct >= 50, pueblos: v.pueblos, notas };
  }

  // Quiénes vienen hoy a la cola por una crisis: { clave: cuántos } (la guerra, la crisis en marcha o los días de después
  // de una pequeña). Las peticiones son de contenido/crisis.js, por su campo `crisis`.
  function implicados(R) {
    const o = {};
    if (R.guerra) o.guerra = 4;
    if (R.crisis) o[R.crisis.id] = R.crisis.id === "bancarrota" ? 20 : 3;   // la huelga goblin: todos los de la cola
    for (const [k, d] of Object.entries(R.tras || {})) if (d > 0) o[k] = 2;
    return o;
  }

  // Tras cada elección se empieza otro mandato: el rival vuelve a empezar de cero y la encuesta de diciembre se repite
  // La huelga goblin, sin rumor: los goblins de la corte ya se han ido de sus mesas (sala.html, LOS GOBLINS SE PLANTAN)
  function empiezaHuelga(R) { R.crisis = { id: "bancarrota", dias: 0, firmas: 0, planton: true }; R.guerra = null; }
  function reeleccion(R) { R.amenazas.rival = 0; R.rumor.encuesta = false; }
  const api = { SEMANA, RICO, OFERTA_CADA, oferta, lastre, CAPRICHO_CADA, capricho, DRAGON_COMIDA, DRAGON_COME, empiezaHuelga, reeleccion, pagaTropa, hartos, HUELGA_DIAS, HUELGA_FIRMAS, TOBIAS, nuevo, sentencia, noche, perdona, aportes, TOPE_PAGARES, problemas, elecciones, encuesta, mesDe, despierto, estamentoDe, implicados,
    PUEBLOS, POBLACION, MUERTOS, ESTAMENTOS, TORRE, AMENAZAS, CAIDA, ESTALLA, DESPIERTA, DURA_CRISIS, GUERRA };
  return api;
})();
if (typeof module !== "undefined") module.exports = MOTOR;
