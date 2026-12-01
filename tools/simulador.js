#!/usr/bin/env node
// Hey King · simulador del sistema (sin pantalla, sin dependencias). Uso:  node tools/simulador.js [semillas] [semanas]
//
// Juega muchas partidas con varios «jugadores de pega» y mira si el sistema cumple las tres normas de
// contenido/sistema.md (punto 0): que sea de chill (el jugador normal no recibe broncas), que no valga pulsar siempre
// el mismo botón (el consejo de ministros lo dice claro la primera semana) y que el jugador sepa cómo va (consejo
// semanal y recordatorios del político sin agobiar).
//
// CÓMO FUNCIONA
// · Los datos son los de verdad: contenido/peticiones.js, edictos.js, jornada.js, npcs.js y assets/iso/enteros.js
//   (las hojas de súbditos que ya pueden venir a la cola).
// · La lógica también: el simulador lee sala.html y saca de él, con expresiones regulares y un pequeño analizador de
//   llaves, el código de las funciones y constantes que deciden la partida (anota, empiezaDia, siguienteDia,
//   hazConsejo, CORREGIDO, recuerdaConsejo, edictoDe, cuesta, peticion, pideLaCorte…). Ese código se ejecuta dentro
//   de un `with` sobre un Proxy: lo que el código lee y no es suyo (partida, hoy, fila, actor, dicho…) lo pone el
//   simulador; lo que es de pantalla (DOM, audio, pergaminos) es un «agujero» que acepta cualquier cosa y no hace nada.
//   Si el código pide un nombre que nadie le ha dado y sala.html lo declara (function/const/let en columna 0), se
//   saca también y se vuelve a montar: así sigue valiendo cuando sala.html cambie.
// · Reimplementado aquí, pequeño, porque en sala.html va pegado a la animación y a los temporizadores:
//     - decide(): el flujo de una sentencia (mazmorra llena = el botón no hace nada; la cuenta de frases sueltas).
//     - entra(): quién entra por la puerta (raza al azar distinta de la última; la mitad de las veces el capítulo
//       pendiente de una cadena). Si sala.html aún no saca las peticiones con `dia` en su día, aquí se emulan.
//     - presenta()/aconseja(): la Reina aconseja en el 30 % de las peticiones y solo cuenta si el jugador tarda más
//       de lo que ella tarda en hablar (1,3 s + lo que espere turno).
//     - el tiempo de la cola: cada jugador tarda un rato en sentenciar; si pasa de PACIENCIA entra más gente cada
//       LLEGA ms hasta topeDeHoy(), y si la sala está a tope (AFORO) más de AGUANTE ms, desalojo. Con eso salen los
//       desalojos del músico.
//     - no se simulan las peticiones enfrentadas (rival) ni la música (se da por puesta, como viene).
// · Lo que mide va a progreso/simulacion.txt.
"use strict";
const fs = require("fs"), path = require("path");
const RAIZ = path.join(__dirname, "..");
const SALA = path.join(RAIZ, "sala.html");
const PROGRESO = path.join(RAIZ, "progreso", "simulador.json");
const INFORME = path.join(RAIZ, "progreso", "simulacion.txt");
const SEMILLAS = +process.argv[2] || 6, SEMANAS = +process.argv[3] || 8, DIAS_JUEGO = SEMANAS * 7;

const progreso = (pct, paso) => { try { fs.writeFileSync(PROGRESO, JSON.stringify({ pct, paso })); } catch (e) { /* el tablero es opcional */ } };
const duerme = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const carga = (f, nombre) => new Function(fs.readFileSync(path.join(RAIZ, f), "utf8") + `;return typeof ${nombre} !== "undefined" ? ${nombre} : undefined`)();

// ---------------------------------------------------------------------------------------------------------------
//  1. SACAR CÓDIGO DE sala.html
// ---------------------------------------------------------------------------------------------------------------
// Avanza por código JS desde i y devuelve dónde acaba lo pedido: con `funcion`, al cerrar la llave del cuerpo; si no,
// en el primer «;» fuera de paréntesis, corchetes y llaves. Se salta cadenas, plantillas (con ${} anidados),
// expresiones regulares y comentarios.
function saltaCadena(s, i, q) { for (i++; i < s.length; i++) { if (s[i] === "\\") i++; else if (s[i] === q) return i; } return i; }
function saltaRegex(s, i) {
  let clase = false;
  for (i++; i < s.length; i++) {
    const c = s[i];
    if (c === "\\") i++; else if (c === "[") clase = true; else if (c === "]") clase = false;
    else if (c === "/" && !clase) { while (/[a-z]/i.test(s[i + 1])) i++; return i; }
    else if (c === "\n") return i;
  }
  return i;
}
function saltaPlantilla(s, i) {
  for (i++; i < s.length; i++) {
    if (s[i] === "\\") i++;
    else if (s[i] === "`") return i;
    else if (s[i] === "$" && s[i + 1] === "{") i = recorre(s, i + 2, "llave");
  }
  return i;
}
// modo "llave": hasta la } que cierra (devuelve su índice) · "funcion": fin del cuerpo · "sentencia": tras el ;
function recorre(s, i, modo) {
  let hondo = 0, abierto = false, antes = "(";
  for (; i < s.length; i++) {
    const c = s[i], n = s[i + 1];
    if (c === "/" && n === "/") { i = s.indexOf("\n", i); if (i < 0) return s.length; continue; }
    if (c === "/" && n === "*") { i = s.indexOf("*/", i + 2) + 1; continue; }
    if (c === '"' || c === "'") { i = saltaCadena(s, i, c); antes = "a"; continue; }
    if (c === "`") { i = saltaPlantilla(s, i); antes = "a"; continue; }
    if (c === "/" && /[(,=:[!&|?{};+\-*%<>~^]/.test(antes)) { i = saltaRegex(s, i); antes = "a"; continue; }
    if ("({[".includes(c)) { hondo++; abierto = true; }
    else if (")}]".includes(c)) {
      if (hondo === 0 && modo === "llave") return i;
      hondo--;
      if (modo === "funcion" && abierto && hondo === 0 && c === "}") return i + 1;
    } else if (c === ";" && hondo === 0 && modo === "sentencia") return i + 1;
    if (!/\s/.test(c)) antes = c;
  }
  return s.length;
}
const escapa = t => t.replace(/[$]/g, "\\$");
// La declaración de primer nivel (en columna 0) de un nombre: { ini, fin, texto, tipo }
function buscaDecl(src, nombre) {
  const n = escapa(nombre);
  let m = new RegExp(`^(async\\s+)?function\\s+${n}\\s*\\(`, "m").exec(src);
  if (m) { const fin = recorre(src, m.index, "funcion"); return { ini: m.index, fin, texto: src.slice(m.index, fin), tipo: "function" }; }
  m = new RegExp(`^(const|let|var)\\s+(?:[^;\\n]*?[,\\s])?${n}\\s*=(?![=>])`, "m").exec(src);
  if (m) { const fin = recorre(src, m.index, "sentencia"); return { ini: m.index, fin, texto: src.slice(m.index, fin), tipo: m[1] }; }
  return null;
}

// Lo que se saca siempre (lo demás llega solo, si hace falta).
const SACAR = [
  "POR_DIA", "CELDAS", "A_CONSEJO", "A_ENFRENTADA", "ESPERA_CADENA", "SEMANA", "CADA_CUENTA", "RODAJE", "rodaje", "topeDeHoy", "calmaDeHoy",
  "MINIMA", "PACIENCIA", "LLEGA", "AGUANTE", "AFORO", "LINEA", "azar", "entre", "hojaDe", "peticion", "eslabones", "eslabon",
  "expediente", "casa", "cumpleEdicto", "puedeTocar", "edictoDe", "nuevoHoy", "semanaNueva", "partidaNueva",
  "TEMAS_DINERO", "SUENA_A_DINERO", "esDeDinero", "cuesta", "opinan", "anota", "EFECTOS", "pideLaCorte", "decideCorte",
  "apuntaSemana", "hazConsejo", "CORREGIDO", "recuerdaConsejo", "siguienteDia", "empiezaDia", "gastadoHoy", "DE_BAJA", "CORTE",
  "siguienteFija", "fijasDe", "vieneHoy", "barajaEdictos",       // (si sala.html aún no los tiene, no pasa nada)
];
// Lo que pone el simulador (nunca se saca de sala.html): estado de la partida y todo lo que es de pantalla o sonido.
const ESTADO = ["partida", "hoy", "edicto", "racha", "turno", "anuncio", "audiencia", "cerrando", "cerrado", "pausado", "ocupado",
  "verdugoDeBaja", "hachaSegura", "pendienteRival", "guardiasHasta", "llegada", "acta", "consejoForzado", "tutorialForzado",
  "hablaLaCorte", "faltanSuelta", "fila", "fuera", "plazaOcupada", "bocadillos", "nombres", "J", "NPCS", "PETICIONES_BETA",
  "EDICTOS", "JORNADA", "ENT", "corte", "sinCabeza", "desalojando", "reforzado", "sinResponder", "colaCorte"];
const STUBS = ["actor", "dicho", "pide", "dice", "setTimeout", "clearTimeout", "tocando", "abreTutorial", "abreConsejo", "abreHojas", "abreLibro",
  "pintaDia", "guarda", "respondeEscriba", "escribe", "reacciona", "suena", "estampa", "sello", "capaEdicto", "hojaEdicto", "libro",
  "document", "window", "location", "localStorage", "quitaCorte", "amanecen", "colaReacciona", "callaCorte", "sueltaFrase", "img", "SPR",
  "rotuloDia", "rotuloCeldas", "botonMazmorra", "juego", "capaTutorial", "tutorialSalta", "requestAnimationFrame"];

const AGUJERO = new Proxy(function () {}, {
  get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? function* () {} : k === "then" ? undefined : k === "length" ? 0 : AGUJERO,
  apply: () => AGUJERO, construct: () => AGUJERO, set: () => true, has: () => false, deleteProperty: () => true,
});

// Monta el código sacado y devuelve { api, store, desconocidos }. `extra`: nombres descubiertos en vueltas anteriores.
function monta(src, extra, datos) {
  const trozos = new Map(), faltan = [], exporta = [];
  for (const n of [...SACAR, ...extra]) {
    const d = buscaDecl(src, n);
    if (!d) { faltan.push(n); continue; }
    if (!trozos.has(d.ini)) trozos.set(d.ini, d);
    if (d.tipo !== "let") exporta.push(n);
  }
  const codigo = [...trozos.values()].sort((a, b) => a.ini - b.ini)
    .map(d => d.tipo === "let" ? d.texto.replace(/^let\s+/, "") : d.texto)       // un let de sala.html es estado: va al store
    .join("\n");
  const store = Object.create(null), desconocidos = new Map();
  DESC_ACTUAL = desconocidos;
  Object.assign(store, datos);
  const ctx = new Proxy(store, {
    has: (t, k) => typeof k === "string",
    get: (t, k) => {
      if (typeof k !== "string") return undefined;
      if (k in t) return t[k];
      if (k in globalThis) return globalThis[k];
      desconocidos.set(k, (desconocidos.get(k) || 0) + 1);
      return AGUJERO;
    },
    set: (t, k, v) => { t[k] = v; return true; },
  });
  const f = new Function("ctx", `with (ctx) {\n${codigo}\n;return { ${[...new Set(exporta)].join(", ")} };\n}`);
  return { api: f(ctx), store, desconocidos, faltan, codigo };
}

// ---------------------------------------------------------------------------------------------------------------
//  2. UNA PARTIDA
// ---------------------------------------------------------------------------------------------------------------
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const azarS = l => l[Math.floor(Math.random() * l.length)];
const entreS = (a, b) => a + Math.random() * (b - a);
const BOTONES = ["conceder", "denegar", "matar", "mazmorra"];
function pesado(w) { const tot = BOTONES.reduce((s, d) => s + (w[d] || 0), 0); let r = Math.random() * tot; for (const d of BOTONES) { r -= w[d] || 0; if (r < 0) return d; } return "denegar"; }

let SRC = null, EXTRA = [], DESC_ACTUAL = new Map();
const leeSala = () => { SRC = fs.readFileSync(SALA, "utf8"); };

function datosFrescos() {
  const JORNADA = carga("contenido/jornada.js", "JORNADA"), EDICTOS = carga("contenido/edictos.js", "EDICTOS");
  const PETICIONES_BETA = carga("contenido/peticiones.js", "PETICIONES_BETA"), NPCS = carga("contenido/npcs.js", "NPCS");
  const ENT = carga("assets/iso/enteros.js", "ENT");
  const J = JORNADA; J.edictos = EDICTOS || J.edictos || [];
  return { JORNADA, EDICTOS, PETICIONES_BETA, NPCS, ENT, J, nombres: Object.keys(ENT) };
}

// La clave de lo que dijo cada ministro (escriba.conceder, politico.maltratada…), reconocida por su texto.
function claveDe(M, foco, paso) {
  const quien = M[foco] || {};
  for (const [k, h] of Object.entries(quien)) {
    const variantes = Array.isArray(h.texto) ? h.texto : [h.texto || ""];
    for (const v of variantes) {
      const re = new RegExp("^" + v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\\{pueblo\\\}/g, ".*?").replace(/\\\{semana\\\}/g, "\\d+") + "$");
      if (h.titulo === paso.titulo && re.test(paso.texto)) return k;
    }
  }
  return "?";
}
const MINISTROS = ["escriba", "tesorero", "politico", "musico"];

function juega(estr, semilla, dias, opts = {}) {      // opts: { PACIENCIA, AGUANTE } para probar otros valores
  Math.random = mulberry32(semilla * 7919 + estr.id.length * 104729);
  const datos = datosFrescos();
  const dichos = [];                         // todo lo que se dice en la sala: { dia, quien, frase }
  const st0 = {
    ...datos, edicto: null, racha: { d: null, n: 0 }, turno: 0, anuncio: null, audiencia: null, cerrando: 0, cerrado: false, pausado: false,
    ocupado: false, verdugoDeBaja: false, hachaSegura: false, pendienteRival: null, guardiasHasta: 0, llegada: 0, acta: false,
    consejoForzado: false, tutorialForzado: false, hablaLaCorte: false, faltanSuelta: 3, fila: [], fuera: [], plazaOcupada: [],
    bocadillos: [], sinCabeza: false, desalojando: false, reforzado: false, sinResponder: 0, colaCorte: [],
  };
  const consejos = [];
  for (const n of STUBS) st0[n] = AGUJERO;
  let S;
  Object.assign(st0, {
    setTimeout: fn => { if (typeof fn === "function") fn(); return 0; }, clearTimeout: () => {},
    tocando: () => true,                     // la música viene puesta
    dicho: (a, frase) => { if (a && frase) dichos.push({ dia: S.store.partida.dia, n: S.store.hoy.n, quien: a.id, frase }); },
    pide: (a, frase) => { if (a && frase) dichos.push({ dia: S.store.partida.dia, n: S.store.hoy.n, quien: a.id, frase }); },
    dice: () => {}, pintaDia: () => {}, guarda: () => {}, respondeEscriba: () => {}, escribe: () => {}, reacciona: () => {},
    suena: () => {}, estampa: () => {}, quitaCorte: () => {}, amanecen: () => 350, colaReacciona: () => {}, callaCorte: () => {}, sueltaFrase: () => {},
    abreTutorial: () => { S.store.partida.tutorial = true; return true; },
    abreConsejo: () => {
      const K = S.store.partida.consejo;
      if (!K) return false;
      K.visto = true;
      const M = S.store.J.ministros || {};
      const claves = {}, mal = {};
      for (const p of K.pasos) if (p.foco) { claves[p.foco] = claveDe(M, p.foco, p); mal[p.foco] = /\bvan? mal\b/i.test(p.titulo); }
      consejos.push({ semana: K.semana, claves, mal, avisos: K.avisos.map(a => a.id + (a.raza && a.id.startsWith("politico") ? ":" + a.raza : "")), raza: (K.avisos.find(a => a.raza) || {}).raza });
      return true;
    },
  });
  S = monta(SRC, EXTRA, st0);
  const { api, store: st } = S;
  // Los actores: los de CORTE menos los que están de baja
  const corteSrc = (buscaDecl(SRC, "CORTE") || { texto: "" }).texto;
  const ids = [...corteSrc.matchAll(/\bid: "(\w+)"|\["(refuerzo\w)"/g)].map(m => m[1] || m[2]).filter(id => !(api.DE_BAJA || []).includes(id));
  const actores = Object.fromEntries(ids.map(id => [id, { id, oculto: false, ausente: false, ruta: [], casa: [0, 0], x: 0, y: 0, cola: [] }]));
  st.actor = id => actores[id];
  st.corte = Object.values(actores);
  st.partida = api.partidaNueva();
  st.hoy = api.nuevoHoy();
  st.faltanSuelta = Math.round(entreS(2, 4));
  const POR_DIA = api.POR_DIA ?? 20, CELDAS = api.CELDAS ?? 4, MINIMA = api.MINIMA ?? 4, AFORO = api.AFORO ?? 30;
  const PACIENCIA = opts.PACIENCIA ?? api.PACIENCIA ?? 7000, LLEGA = api.LLEGA ?? [1500, 3200], AGUANTE = opts.AGUANTE ?? api.AGUANTE ?? 6000, A_CONSEJO = api.A_CONSEJO ?? 0.3;
  const CADA_SUELTA = [3, 6];                // (sala.html: CADA_SUELTA, solo para la cuenta de frases sueltas)

  // Las peticiones con `dia`: si sala.html ya las saca él solo (siguienteFija, con hoy.fijas), se usa lo suyo; si
  // no, se emulan aquí: entran en su día, por su orden.
  const ya = !!api.siguienteFija;
  const delDia = () => st.PETICIONES_BETA.filter(p => p.dia === st.partida.dia && !usadasHoy.has(p) && st.nombres.includes(api.hojaDe(p))).sort((a, b) => (a.orden || 99) - (b.orden || 99));
  let usadasHoy = new Set();
  function entra() {                         // reimplementado (en sala.html va con la animación): uno más por la puerta
    const fila = st.fila;
    let fija = null;
    if (ya) fija = api.siguienteFija();
    else { const l = delDia(); if (l.length) { fija = l[0]; usadasHoy.add(fija); } }
    if (fija) { fila.push({ nombre: api.hojaDe(fija), pide: fija, fija: true, consejo: null, rival: null }); return; }
    let raza;
    const capitulos = api.eslabones();
    if (capitulos.length && Math.random() < 0.5) raza = api.hojaDe(azarS(capitulos));
    else do raza = azarS(st.nombres); while (st.nombres.length > 1 && fila.length && raza === fila[fila.length - 1].nombre);
    fila.push({ nombre: raza, pide: api.peticion(raza, false), consejo: null, rival: null });   // sin enfrentadas (el rival no se simula)
  }

  const M = { dias: [], celebraFalsa: 0, celebra: 0, bloqueosMazmorra: 0, bloqueosCorte: 0, llenas: 0, recuerdos: [], fraseSeguida: 0, desalojos: 0, edictos: { propio: 0, sustituto: 0, sinEscrito: 0, ninguno: 0, sinTocarANadie: 0 } };
  let ultimoRecuerdo = null, semanaRecuerdo = null;
  const MEJORA = new Set((st.J.ministros || {}).mejora || []);

  api.empiezaDia();
  for (let dia = 1; dia <= dias; dia++) {
    usadasHoy = new Set();
    st.fila.length = 0;                      // la sala amanece vacía
    const de = (st.partida.baraja && st.partida.baraja[st.partida.dia - 1]) || st.partida.dia;   // con la baraja, el que le toca hoy
    const propio = st.J.edictos.find(e => e.dia === de);
    let bloqueosHoy = 0, reinaN = 0, reinaSi = 0;
    const K0 = st.partida.consejo, yaCelebrados = new Set(K0 ? K0.avisos.filter(a => a.celebrado).map(a => a.id) : []);
    if (!st.edicto) M.edictos.ninguno++; else if (st.edicto === propio) M.edictos.propio++; else if (propio) M.edictos.sustituto++; else M.edictos.sinEscrito++;
    let tocados = 0, tocadosCumplidos = 0, llenaAntes = st.partida.presos.length >= CELDAS;
    const antesDichos = dichos.length;
    while (st.hoy.n < POR_DIA) {
      while (st.fila.length < MINIMA) entra();
      if (api.pideLaCorte && api.pideLaCorte(0)) {           // un cortesano pide la palabra: solo conceder o denegar
        let d = estr.corte(st);
        if (d !== "conceder" && d !== "denegar") { M.bloqueosCorte++; d = Math.random() < 0.5 ? "conceder" : "denegar"; }
        st.ocupado = false; api.decideCorte(d); st.audiencia = null; st.ocupado = false;
        continue;
      }
      const c = st.fila[0];
      c.consejo = null;
      const T = estr.piensa() * 1000;
      // presenta() + aconseja(): la Reina opina; cuenta solo si llega a decirlo antes de la sentencia
      if (Math.random() < A_CONSEJO && actores.reina) {
        const l = ((st.J.consejos || {}).reina) || {};
        const ds = Object.keys(l).filter(d => l[d].length && !(d === "mazmorra" && st.partida.presos.length >= CELDAS));
        const d = ds.length ? azarS(ds) : null, llega = 1300 + entreS(0, 1500);
        if (d && T > llega) c.consejo = { quien: "reina", d };
      }
      // el rato que tarda: si pasa de la paciencia entra más gente; con la sala a tope un rato, desalojo
      const calma = api.calmaDeHoy ? api.calmaDeHoy() : 1, tope = api.topeDeHoy ? api.topeDeHoy() : AFORO;
      let sin = 0, prox = PACIENCIA * calma, llenoDesde = null;
      for (let ms = 0; ms < T; ms += 100) {
        sin += 100;
        if (sin > prox && st.fila.length < tope) { entra(); prox = sin + entreS(...LLEGA) * calma; }
        if (st.fila.length >= AFORO) { if (llenoDesde === null) llenoDesde = ms; else if (ms - llenoDesde > AGUANTE) {
          for (const o of st.fila.splice(1)) if (o.fija && st.hoy.fijas) st.hoy.fijas.push(o.pide);   // la del día vuelve luego
          if (st.hoy.fijas) st.hoy.fijas.sort((a, b) => (a.orden || 99) - (b.orden || 99));
          st.hoy.desalojos = (st.hoy.desalojos || 0) + 1; st.partida.archivo.desalojos++; M.desalojos++;
          while (st.fila.length < MINIMA) entra();
          sin = 0; prox = PACIENCIA * calma; llenoDesde = null;
        } } else llenoDesde = null;
      }
      const x = { ...api.expediente(c), n: st.hoy.n + 1, anterior: st.racha.d, musica: true };
      const permitidas = st.edicto ? BOTONES.filter(d => api.cumpleEdicto(st.edicto, { ...x, d })) : BOTONES.slice();
      if (st.edicto && st.edicto.reglas.some(r => api.casa(r.si, x))) tocados++;
      const info = { c, x, st, api, permitidas, llena: st.partida.presos.length >= CELDAS, consejos };
      let d = estr.decide(info);
      if (d === "mazmorra" && st.partida.presos.length >= CELDAS) {   // el botón no hace nada: «¡NO CABE NI UNO MÁS!»
        M.bloqueosMazmorra++; bloqueosHoy++;
        if ("llena" in st.hoy) st.hoy.llena++;   // lo que hace decide() en sala.html al pulsar con la mazmorra llena
        d = estr.siLlena ? estr.siLlena(info) : azarS(BOTONES.filter(b => b !== "mazmorra"));
      }
      const touched = st.edicto && st.edicto.reglas.some(r => api.casa(r.si, x));
      st.fila.shift();
      if (c.consejo) { reinaN++; if (c.consejo.d === d) reinaSi++; }
      const rotasAntes = st.hoy.rotas;
      api.anota(c, d, 0);
      if (touched && st.hoy.rotas === rotasAntes) tocadosCumplidos++;
      if (--st.faltanSuelta <= 0 && !st.hablaLaCorte) st.faltanSuelta = Math.round(entreS(...CADA_SUELTA));
      const llena = st.partida.presos.length >= CELDAS;
      if (llena && !llenaAntes) M.llenas++;
      llenaAntes = llena;
    }
    if (!st.edicto || !tocados) M.edictos.sinTocarANadie++;
    // recordatorios del político hoy
    const hoyDichos = dichos.slice(antesDichos).filter(o => o.quien === "politico");
    const consejoK = st.partida.consejo;
    const recs = hoyDichos.filter(o => consejoK && (o.frase === consejoK.ultima || MEJORA.has(o.frase) || (consejoK.avisos || []).some(a => (a.recuerda || []).includes(o.frase))));
    if (K0) for (const a of K0.avisos) if (a.celebrado && !yaCelebrados.has(a.id)) {   // lo celebró hoy: ¿de verdad se corrigió?
      M.celebra++;
      const f = api.CORREGIDO[a.id];
      if (f && !f(st.hoy, a)) M.celebraFalsa++;
    }
    for (const r of recs) {                  // misma frase seguida: dentro del mismo consejo (la semana) o al cambiar de consejo
      if (r.frase === ultimoRecuerdo) { if (semanaRecuerdo === (consejoK && consejoK.semana)) M.fraseSeguida++; else M.fraseSeguidaOtraSemana = (M.fraseSeguidaOtraSemana || 0) + 1; }
      ultimoRecuerdo = r.frase; semanaRecuerdo = consejoK && consejoK.semana; M.recuerdos.push(r.frase);
    }
    const h = st.hoy;
    M.dias.push({ dia: st.partida.dia, conceder: h.conceder, denegar: h.denegar, matar: h.matar, mazmorra: h.mazmorra, cumplidas: h.cumplidas, rotas: h.rotas,
      tocados, tocadosCumplidos, recuerdos: h.recuerdos || 0, recs: recs.length, gastado: api.gastadoHoy ? api.gastadoHoy() : h.gastos.reduce((s, g) => s + g.monedas, 0), desalojos: h.desalojos || 0,
      edicto: st.edicto ? st.edicto.id : null, bloqueos: bloqueosHoy, reinaN, reinaSi, presosFin: st.partida.presos.length,
      gPor: Object.fromEntries(["conceder", "matar", "mazmorra"].map(d => [d, h.gastos.filter(g => g.d === d).reduce((s, g) => s + g.monedas, 0)])) });
    api.siguienteDia();
    st.fila.length = 0;
  }
  M.consejos = consejos;
  M.reina = st.partida.lealtad.reina;
  M.desconocidos = S.desconocidos;
  return M;
}

// ---------------------------------------------------------------------------------------------------------------
//  3. LOS JUGADORES DE PEGA
// ---------------------------------------------------------------------------------------------------------------
const NORMAL = { conceder: 35, denegar: 40, matar: 10, mazmorra: 15 };
const sinLlena = info => azarS(BOTONES.filter(b => b !== "mazmorra"));
const corte5050 = () => Math.random() < 0.5 ? "conceder" : "denegar";
const ESTRATEGIAS = [
  { id: "solo_conceder", nombre: "Solo CONCEDER", spam: "conceder", piensa: () => entreS(1, 3), decide: () => "conceder", corte: () => "conceder" },
  { id: "solo_denegar", nombre: "Solo DENEGAR", spam: "denegar", piensa: () => entreS(1, 3), decide: () => "denegar", corte: () => "denegar" },
  { id: "solo_matar", nombre: "Solo MATAR", spam: "matar", piensa: () => entreS(1, 3), decide: () => "matar", corte: () => "matar" },
  { id: "solo_mazmorra", nombre: "Solo MAZMORRA (llena: denegar)", spam: "mazmorra", piensa: () => entreS(1, 3), decide: () => "mazmorra", siLlena: () => "denegar", corte: () => "mazmorra" },
  { id: "solo_mazmorra_azar", nombre: "Solo MAZMORRA (llena: al azar)", spam: "mazmorra", piensa: () => entreS(1, 3), decide: () => "mazmorra", siLlena: sinLlena, corte: () => "mazmorra" },
  { id: "azar", nombre: "Al azar", piensa: () => entreS(2, 6), decide: () => azarS(BOTONES), corte: corte5050 },
  { id: "normal", nombre: "Jugador normal (35/40/10/15)", normal: true, piensa: () => entreS(3, 9), decide: () => pesado(NORMAL), siLlena: () => pesado({ ...NORMAL, mazmorra: 0 }), corte: corte5050 },
  { id: "normal_lento", nombre: "Normal que lee despacio (9-16 s)", normal: true, piensa: () => entreS(9, 16), decide: () => pesado(NORMAL), siLlena: () => pesado({ ...NORMAL, mazmorra: 0 }), corte: corte5050 },
  { id: "edicto", nombre: "Obedece el edicto", piensa: () => entreS(4, 10), decide: i => azarS(i.permitidas.filter(d => d !== "mazmorra" || !i.llena).length ? i.permitidas.filter(d => d !== "mazmorra" || !i.llena) : BOTONES), siLlena: i => azarS(i.permitidas.filter(d => d !== "mazmorra").length ? i.permitidas.filter(d => d !== "mazmorra") : ["denegar"]), corte: corte5050 },
  { id: "consejo", nombre: "Hace caso al consejo", normal: true, piensa: () => entreS(4, 10), corte: corte5050,
    decide: i => {
      const K = i.consejos[i.consejos.length - 1], w = { ...NORMAL };
      let soloPermitidas = false;
      if (K) {
        const c = K.claves;
        if (c.escriba === "conceder") w.conceder *= 0.3;
        if (c.escriba === "denegar") { w.denegar *= 0.4; w.conceder *= 1.5; }
        if (c.escriba === "matar") w.matar *= 0.1;
        if (c.escriba === "mazmorra") w.mazmorra *= 0.3;
        if (c.escriba === "edictos") soloPermitidas = true;
        if (c.tesorero === "mucho_conceder" && i.api.esDeDinero(i.c)) w.conceder *= 0.3;
        if (c.tesorero === "mucho_matar") w.matar *= 0.3;
        if (c.tesorero === "mucho_mazmorra") w.mazmorra *= 0.3;
        if (c.musico === "miedo") w.matar *= 0.3;
        if ((c.politico === "maltratada" || c.politico === "ninguneada") && i.c.nombre === K.raza) return "conceder";
        if (c.politico === "mimada" && i.c.nombre === K.raza) w.conceder = 0;
        if (c.musico === "reina_mal" && i.c.consejo && (!i.llena || i.c.consejo.d !== "mazmorra")) return i.c.consejo.d;
      }
      if (i.llena) w.mazmorra = 0;
      if (soloPermitidas) for (const d of BOTONES) if (!i.permitidas.includes(d)) w[d] = 0;
      return pesado(w);
    },
    siLlena: () => pesado({ ...NORMAL, mazmorra: 0 }) },
];

// ---------------------------------------------------------------------------------------------------------------
//  4. A JUGAR
// ---------------------------------------------------------------------------------------------------------------
function preparar() {                        // lee sala.html y descubre lo que falte; si está a medias, reintenta
  for (let intento = 1; intento <= 4; intento++) {
    leeSala(); EXTRA = [];
    let error = null;
    for (let vuelta = 0; vuelta < 15; vuelta++) {
      error = null;
      try {
        juega(ESTRATEGIAS.find(e => e.id === "azar"), 99, 15);
        juega(ESTRATEGIAS.find(e => e.id === "solo_matar"), 98, 8);
        juega(ESTRATEGIAS.find(e => e.id === "solo_conceder"), 97, 8);
      } catch (e) { error = e; }
      const nuevos = [...DESC_ACTUAL.keys()].filter(n => !STUBS.includes(n) && !EXTRA.includes(n) && buscaDecl(SRC, n));
      if (!nuevos.length && !error) return DESC_ACTUAL;
      if (!nuevos.length) break;
      EXTRA.push(...nuevos);
    }
    console.error(`Intento ${intento}: sala.html no se deja montar (${error && error.stack}). ${intento < 4 ? "Reintento en 3 s (quizá lo están editando)." : ""}`);
    if (intento === 4) throw error;
    duerme(3000);
  }
}

progreso(35, "Montando la lógica de sala.html");
const desconocidos = preparar();
const resultados = {};
ESTRATEGIAS.forEach((e, k) => {
  progreso(40 + Math.round(45 * k / ESTRATEGIAS.length), `Simulando: ${e.nombre}`);
  resultados[e.id] = [];
  for (let s = 1; s <= SEMILLAS; s++) resultados[e.id].push(juega(e, s, DIAS_JUEGO));
});
// Desalojos según lo que tarda el jugador en sentenciar, con la PACIENCIA de sala.html y con otras más largas
const BARRIDO = { tiempos: [[3, 7], [5, 9], [7, 11], [9, 13], [11, 15], [13, 17]], paciencias: [null, 10000, 12000, 15000] };
const barrido = [];
BARRIDO.paciencias.forEach((pac, k) => {
  progreso(85 + k, `Desalojos con paciencia ${pac || "actual"}`);
  for (const [a, b] of BARRIDO.tiempos) {
    const e = { ...ESTRATEGIAS.find(x => x.id === "normal"), id: "barrido", piensa: () => entreS(a, b) };
    const R = [1, 2, 3].map(sm => juega(e, sm, 28, pac ? { PACIENCIA: pac } : {}));
    const sem = R.flatMap(r => r.consejos.filter(k => k.semana >= 2));
    barrido.push({ pac, a, b, porSemana: R.reduce((s, r) => s + r.dias.filter(d => d.dia > 7).reduce((x, d) => x + d.desalojos, 0), 0) / (R.length * 3),
      musico: sem.filter(k => k.claves.musico === "desalojos").length / Math.max(1, sem.length) });
  }
});
progreso(88, "Escribiendo el informe");

// ---------------------------------------------------------------------------------------------------------------
//  5. EL INFORME
// ---------------------------------------------------------------------------------------------------------------
const pct = (a, b) => b ? Math.round(100 * a / b) + " %" : "-";
const media = l => l.length ? l.reduce((s, x) => s + x, 0) / l.length : 0;
const r1 = x => Math.round(x * 10) / 10;
const cuenta = l => { const m = {}; for (const x of l) m[x] = (m[x] || 0) + 1; return Object.entries(m).sort((a, b) => b[1] - a[1]); };
const L = [];
const out = s => L.push(s);
const datos0 = datosFrescos();
const api0 = monta(SRC, EXTRA, { ...datos0 }).api;
out(`HEY KING · SIMULACIÓN DEL SISTEMA   (${new Date().toISOString().slice(0, 16).replace("T", " ")})`);
out(`${ESTRATEGIAS.length} jugadores de pega × ${SEMILLAS} semillas × ${SEMANAS} semanas (${DIAS_JUEGO} días, ${api0.POR_DIA} peticiones al día).`);
out("Cómo: tools/simulador.js saca de sala.html el código de verdad (anota, empiezaDia, siguienteDia, hazConsejo, CORREGIDO, recuerdaConsejo,");
out("edictoDe, cuesta, peticion, pideLaCorte…) y lo ejecuta con los datos de contenido/. Reimplementado aparte, en pequeño: el flujo del botón");
out("(decide), quién entra por la puerta, el consejo de la Reina (cuenta si el jugador tarda más de lo que ella tarda en decirlo) y el tiempo de");
out("la cola (si se tarda más de PACIENCIA entra más gente; a tope AGUANTE ms, desalojo). Sin peticiones enfrentadas; la música, puesta.");
out("Cada jugador tarda en sentenciar: los que aporrean un botón 1-3 s, el normal 3-9 s, el lento 9-16 s, el del edicto y el del consejo 4-10 s.");
out(`Constantes leídas de sala.html: POR_DIA ${api0.POR_DIA} · CELDAS ${api0.CELDAS} · SEMANA ${api0.SEMANA} · CADA_CUENTA ${api0.CADA_CUENTA} · RODAJE ${api0.RODAJE} · AFORO ${api0.AFORO} · MINIMA ${api0.MINIMA} · PACIENCIA ${api0.PACIENCIA} ms · AGUANTE ${api0.AGUANTE} ms · A_CONSEJO ${api0.A_CONSEJO}`);
{ const m = (buscaDecl(SRC, "CELDAS") || { texto: "" }).texto.match(/SUELTAN\s*=\s*(\d+)/); out(`SUELTAN ${m ? m[1] : "?"} (presos que salen cada amanecer).`); }
out(`Código sacado de sala.html: ${SACAR.length} nombres fijos${EXTRA.length ? " + descubiertos: " + EXTRA.join(", ") : ""}.`);
const otros = [...desconocidos.keys()].filter(n => !STUBS.includes(n));
if (otros.length) out(`Nombres que el código pide y nadie le da (se tratan como «agujero»): ${otros.join(", ")}.`);
out(`Súbditos que pueden venir hoy (hojas): ${datos0.nombres.join(", ")}. Peticiones: ${datos0.PETICIONES_BETA.length}, de ellas con «dia»: ${datos0.PETICIONES_BETA.filter(p => p.dia).length}. Edictos: ${datos0.EDICTOS.length} (${datos0.EDICTOS.filter(e => e.dia).length} con día).`);
const validos = datos0.EDICTOS.filter(e => api0.puedeTocar(e));
out(`Edictos que pueden tocar a alguien con los súbditos de hoy (puedeTocar): ${validos.length} de ${datos0.EDICTOS.length}.`);
out("");

const fila = [];
for (const e of ESTRATEGIAS) {
  const R = resultados[e.id], dias = R.flatMap(r => r.dias), K = R.flatMap(r => r.consejos);
  const mal = K.map(k => MINISTROS.filter(m => k.mal[m]).length);
  const sem1 = R.map(r => r.consejos.find(k => k.semana === 1)).filter(Boolean);
  const spamOk = e.spam ? sem1.filter(k => k.claves.escriba === e.spam).length : null;
  fila.push({
    e, n: K.length, todoBien: K.filter((k, i) => mal[i] === 0).length, malMedia: media(mal),
    porMinistro: Object.fromEntries(MINISTROS.map(m => [m, K.filter(k => k.mal[m]).length])),
    spamOk, sem1: sem1.length, escriba1: cuenta(sem1.map(k => k.claves.escriba)),
    recDia: media(dias.map(d => d.recuerdos)), recMax: Math.max(...dias.map(d => d.recuerdos)), recDias0: dias.filter(d => !d.recuerdos).length,
    seguida: R.reduce((s, r) => s + r.fraseSeguida, 0), monedas: media(dias.map(d => d.gastado)), monedasMax: Math.max(...dias.map(d => d.gastado)),
    llenas: R.reduce((s, r) => s + r.llenas, 0) / R.length, bloqueos: R.reduce((s, r) => s + r.bloqueosMazmorra, 0) / R.length,
    bloqueosCorte: R.reduce((s, r) => s + r.bloqueosCorte, 0) / R.length,
    conformes: pct(dias.reduce((s, d) => s + d.cumplidas, 0), dias.reduce((s, d) => s + d.cumplidas + d.rotas, 0)),
    tocadosOk: pct(dias.reduce((s, d) => s + d.tocadosCumplidos, 0), dias.reduce((s, d) => s + d.tocados, 0)),
    diasLimpios: pct(dias.filter(d => !d.rotas).length, dias.length),
    ed: R.reduce((a, r) => { for (const k in r.edictos) a[k] = (a[k] || 0) + r.edictos[k]; return a; }, {}),
    desalojos: R.reduce((s, r) => s + r.desalojos, 0) / R.length / SEMANAS, reina: media(R.map(r => r.reina)),
    reparto: Object.fromEntries(BOTONES.map(b => [b, media(dias.map(d => d[b]))])),
  });
}

out("== TABLA RESUMEN (media de todas las semillas) ==");
out("estrategia                        | semanas «todo va bien» | ministros «va mal» por consejo | spam visto en semana 1 | recordatorios/día (máx) | misma frase seguida | monedas/día | mazmorra llena (veces/partida) | sentencias conformes al edicto | de las tocadas por el edicto | desalojos/semana | Reina al final");
for (const f of fila) {
  out(`${f.e.nombre.padEnd(33)} | ${pct(f.todoBien, f.n).padStart(6)} | ${r1(f.malMedia).toString().padStart(4)} de 4 | ${f.spamOk === null ? "   -" : (f.spamOk + "/" + f.sem1).padStart(4)} | ${r1(f.recDia)} (${f.recMax}) | ${f.seguida} | ${Math.round(f.monedas)} (máx ${f.monedasMax}) | ${r1(f.llenas)} · botón lleno pulsado ${r1(f.bloqueos)} | ${f.conformes} | ${f.tocadosOk} | ${r1(f.desalojos)} | ${r1(f.reina)}`);
}
out("");
out("Edictos (todas las partidas, en días): propio = el que le toca en la baraja (afinaBaraja ya ha cambiado los que no tocaban por otros que sí) · sustituto = el suyo no tocaba a casi nadie y se repite uno ya leído que sí (edictoDe) · sin escrito = ese día no tiene edicto · sin tocar a nadie = ninguna de las 20 peticiones casaba con sus reglas.");
{ const f = fila[0], tot = Object.values(f.ed).reduce((s, x) => s + x, 0) - (f.ed.sinTocarANadie || 0);
  out(`  propio ${f.ed.propio || 0} · sustituto ${f.ed.sustituto || 0} · sin escrito ${f.ed.sinEscrito || 0} · ninguno ${f.ed.ninguno || 0} · de ${tot} días; sin tocar a nadie: ${pct(media(fila.map(x => x.ed.sinTocarANadie || 0)), tot)} de los días.`); }
out("");

out("== QUÉ DICE CADA MINISTRO (todas las semanas de todas las semillas) ==");
for (const f of fila) {
  const R = resultados[f.e.id], K = R.flatMap(r => r.consejos);
  out(`${f.e.nombre}  (reparto medio al día: ${BOTONES.map(b => b + " " + r1(f.reparto[b])).join(" · ")})`);
  for (const m of MINISTROS) out(`   ${m.padEnd(9)} va mal ${pct(f.porMinistro[m], f.n).padStart(5)} · ${cuenta(K.map(k => k.claves[m])).map(([k, n]) => `${k} ${n}`).join(", ")}`);
  if (f.e.spam) out(`   semana 1, el escriba dice: ${f.escriba1.map(([k, n]) => `${k} ${n}`).join(", ")}  (spam de ${f.e.spam}: ${f.spamOk === f.sem1 ? "SE DETECTA CLARO" : f.spamOk ? "se detecta a veces" : "NO SE DETECTA"})`);
  if (f.bloqueosCorte) out(`   pulsó un botón que la corte no admite: ${r1(f.bloqueosCorte)} veces por partida`);
}
out("");

out("== SEMANA A SEMANA (semilla 1) ==  E escriba · T tesorero · P político · M músico (en MAYÚSCULAS si «va mal») · recordatorios del político esa semana");
for (const e of ESTRATEGIAS) {
  const r = resultados[e.id][0];
  out(e.nombre);
  for (const k of r.consejos) {
    const s = m => k.mal[m] ? k.claves[m].toUpperCase() : k.claves[m];
    const dSem = r.dias.filter(d => Math.ceil((d.dia) / 7) === k.semana + 1);
    out(`   sem ${String(k.semana).padStart(2)}: E ${s("escriba")} · T ${s("tesorero")} · P ${s("politico")}${k.raza && k.claves.politico !== "bien" ? "(" + k.raza + ")" : ""} · M ${s("musico")}   → recuerda: ${k.avisos.join(", ") || "nada"}; la semana siguiente dice ${dSem.reduce((s, d) => s + d.recuerdos, 0)} recordatorios en ${dSem.length} días`);
  }
}
out("");

// --- Comprobaciones de las normas y recomendaciones con números
// --- Semana a semana, con lo que mira hazConsejo (para probar umbrales sin tocar el juego)
const semanasDe = id => resultados[id].flatMap(r => {
  const l = [];
  for (let w = 1; w <= SEMANAS; w++) {
    const D = r.dias.filter(d => Math.ceil(d.dia / 7) === w), n = D.reduce((s, d) => s + d.conceder + d.denegar + d.matar + d.mazmorra, 0) || 1;
    const sum = f => D.reduce((s, d) => s + f(d), 0);
    l.push({ w, n, parte: Object.fromEntries(BOTONES.map(b => [b, sum(d => d[b]) / n])), dia: Object.fromEntries(["conceder", "matar", "mazmorra"].map(c => [c, sum(d => d.gPor[c]) / D.length])),
      total: sum(d => d.gastado) / D.length, bloqueos: sum(d => d.bloqueos), reinaN: sum(d => d.reinaN), reinaSi: sum(d => d.reinaSi), desalojos: sum(d => d.desalojos), recuerdos: sum(d => d.recuerdos) });
  }
  return l;
});
const cuantil = (l, q) => { const o = [...l].sort((a, b) => a - b); return o.length ? o[Math.min(o.length - 1, Math.max(0, Math.round(q * (o.length - 1))))] : 0; };
const W = Object.fromEntries(ESTRATEGIAS.map(e => [e.id, semanasDe(e.id)]));
const NORMALES = ["normal", "normal_lento", "consejo"], wN = NORMALES.flatMap(id => W[id]);
out("== LO QUE MIRA EL CONSEJO, POR SEMANA (cuantiles 10 % · 50 % · 90 %) ==");
out("estrategia                        | monedas/día total | por conceder | por matar | por mazmorra | caso a la Reina (consejos/semana) | mazmorra llena pulsada/semana | recordatorios/semana");
for (const e of ESTRATEGIAS) {
  const l = W[e.id], q = f => [0.1, 0.5, 0.9].map(x => Math.round(cuantil(l.map(f), x))).join(" · ");
  const ratio = l.filter(s => s.reinaN).map(s => 100 * s.reinaSi / s.reinaN);
  out(`${e.nombre.padEnd(33)} | ${q(s => s.total)} | ${q(s => s.dia.conceder)} | ${q(s => s.dia.matar)} | ${q(s => s.dia.mazmorra)} | ${[0.1, 0.5, 0.9].map(x => Math.round(cuantil(ratio, x))).join(" · ")} % (${Math.round(media(l.map(s => s.reinaN)))}) | ${q(s => s.bloqueos)} | ${q(s => s.recuerdos)}`);
}
out("");
out("== DESALOJOS SEGÚN LO QUE TARDA EL JUGADOR (jugador normal, semanas 2 a 4; el músico se queja con 2 o más a la semana) ==");
for (const pac of BARRIDO.paciencias) out(`PACIENCIA ${pac || api0.PACIENCIA + " (la de ahora)"} ms: ` + barrido.filter(b => b.pac === pac).map(b => `${b.a}-${b.b} s → ${r1(b.porSemana)}/sem (músico ${Math.round(100 * b.musico)} %)`).join(" · "));
out("");

out("== ¿CUMPLE LAS NORMAS? ==");
const fN = fila.find(f => f.e.id === "normal"), fC = fila.find(f => f.e.id === "consejo");
const ok = (c, t) => out(`${c ? "[SÍ]" : "[NO]"} ${t}`);
ok(fN.malMedia <= 0.5, `Chill: el jugador normal recibe de media ${r1(fN.malMedia)} «va mal» por consejo (objetivo ≤ 0,5) y «todo va bien» en ${pct(fN.todoBien, fN.n)} de las semanas.`);
for (const m of MINISTROS) if (fN.porMinistro[m] / fN.n > 0.25) out(`      · el ${m} le riñe al jugador normal en ${pct(fN.porMinistro[m], fN.n)} de las semanas`);
for (const f of fila.filter(f => f.e.spam)) ok(f.spamOk === f.sem1, `Spam de ${f.e.nombre}: el escriba lo dice la primera semana en ${f.spamOk}/${f.sem1} partidas (${f.escriba1.map(([k, n]) => k + " " + n).join(", ")}).`);
ok(fila.every(f => f.recMax <= 2), `Recordatorios del político: como mucho ${Math.max(...fila.map(f => f.recMax))} al día (norma: 2). Media del jugador normal: ${r1(fN.recDia)} al día.`);
const seguidas = fila.reduce((s, f) => s + f.seguida, 0), otraSemana = ESTRATEGIAS.reduce((s, e) => s + resultados[e.id].reduce((x, r) => x + (r.fraseSeguidaOtraSemana || 0), 0), 0);
ok(!seguidas, `Nunca la misma frase dos veces seguidas en una semana: ${seguidas} veces (y ${otraSemana} veces la última de una semana se repite al empezar la siguiente, con el consejo nuevo).`);
const cel = ESTRATEGIAS.reduce((a, e) => { for (const r of resultados[e.id]) { a[0] += r.celebra; a[1] += r.celebraFalsa; } return a; }, [0, 0]);
ok(cel[1] <= cel[0] * 0.2, `Cuando el político celebra que ya se corrige, ¿es verdad al acabar el día? Falsas: ${cel[1]} de ${cel[0]} (${pct(cel[1], cel[0])}).`);
ok(fC.malMedia <= fN.malMedia, `Hacer caso al consejo mejora: ${r1(fC.malMedia)} «va mal» por consejo frente a ${r1(fN.malMedia)} del normal.`);
out("");

// --- Recomendaciones, con los números de esta simulación
out("== RECOMENDACIONES (con los números de esta simulación; no se ha tocado sala.html) ==");
const spamC = W.solo_conceder, spamM = W.solo_matar, spamZ = [...W.solo_mazmorra, ...W.solo_mazmorra_azar];
const nC90 = cuantil(wN.map(s => s.dia.conceder), 0.95), sC10 = cuantil(spamC.map(s => s.dia.conceder), 0.05);
const umbralC = Math.round((nC90 + sC10) / 2 / 5) * 5;
const nM90 = cuantil(wN.map(s => s.dia.matar), 0.95), sM10 = cuantil(spamM.map(s => s.dia.matar), 0.05);
const umbralM = Math.max(Math.round((nM90 + sM10) / 2 / 10) * 10, 50);
const bN = cuantil(wN.map(s => s.bloqueos), 0.95), bZ = cuantil(spamZ.map(s => s.bloqueos), 0.05);
const umbralB = Math.max(10, Math.round((bN + bZ) / 2 / 5) * 5);
const ratiosN = wN.filter(s => s.reinaN >= 8).map(s => s.reinaSi / s.reinaN);
const prueba = R => pct(ratiosN.filter(x => x < R).length, ratiosN.length);
let k = 1;
const rec = t => out(`${k++}. ${t}`);
rec(`EL TESORERO riñe al jugador normal porque suma todo el gasto (umbral 60 monedas/día) y echa la culpa a lo que más pesa. El normal gasta ${Math.round(cuantil(wN.map(s => s.total), 0.5))}/día de mediana (${Math.round(cuantil(wN.map(s => s.dia.conceder), 0.5))} por conceder, ${Math.round(cuantil(wN.map(s => s.dia.matar), 0.5))} por matar y ${Math.round(cuantil(wN.map(s => s.dia.mazmorra), 0.5))} de sopa), casi lo mismo que quien lo concede todo (${Math.round(cuantil(spamC.map(s => s.total), 0.5))}/día): con solo 2 rayos al día le sale «mucho_matar».` +
  ` Propuesta: mirar cada causa por separado: mucho_conceder si lo concedido pasa de ${umbralC} monedas/día (normal: 95 % de las semanas por debajo de ${Math.round(nC90)}; el que lo concede todo, 95 % por encima de ${Math.round(sC10)}); mucho_matar solo si los rayos pasan de ${umbralM}/día (normal ≤ ${Math.round(nM90)}); y quitar mucho_mazmorra: con ${api0.CELDAS} celdas la sopa no pasa de ${Math.round(cuantil(spamZ.map(s => s.dia.mazmorra), 0.95))}/día ni encerrando a todo el que se puede, y el normal ya llega a ${Math.round(cuantil(wN.map(s => s.dia.mazmorra), 0.5))}.`);
rec(`EL MÚSICO (la Reina) riñe al jugador normal el ${pct(fN.porMinistro.musico, fN.n)} de las semanas: la lealtad de la Reina es acumulada (nunca vuelve a 0) y quien no la escucha a propósito acierta su consejo por casualidad en un ${Math.round(100 * cuantil(ratiosN, 0.5))} % (le hace caso a ${Math.round(cuantil(wN.map(s => s.reinaSi), 0.5))} de ${Math.round(cuantil(wN.map(s => s.reinaN), 0.5))} a la semana), así que acaba en ${r1(fN.reina)} tras ${SEMANAS} semanas.` +
  ` Propuesta: que reina_mal mire solo la semana (seguidos/consejos de esos 7 días, con 8 consejos o más) y salte por debajo del 10 % (le saldría al normal en ${prueba(0.10)} de las semanas; con el 15 %, en ${prueba(0.15)}; con el 20 %, en ${prueba(0.20)}). Y que reina_bien salga con el 50 % o más. Si se quiere más chill aún: que la lealtad se acerque a 0 cada amanecer (×0,8).`);
rec(`LA MAZMORRA no se puede spamear de forma visible: con ${api0.CELDAS} celdas y 2 que salen al amanecer, como mucho entran 2 al día (10 %), por debajo del umbral del escriba (15 %), y el jugador normal llega a lo mismo. El que la aporrea acaba pulsando el botón lleno ${Math.round(cuantil(spamZ.map(s => s.bloqueos), 0.5))} veces a la semana (el normal, ${Math.round(cuantil(wN.map(s => s.bloqueos), 0.5))}), y el consejo le dice otra cosa (lo que haga con el resto: «denegar» o nada).` +
  ` Propuesta: contar en decide() las pulsaciones con la mazmorra llena (hoy.llena++, a la semana en apuntaSemana) y que el escriba diga «mazmorra» si pasan de ${umbralB} a la semana, mirándolo ANTES que conceder/denegar. El umbral de parte («mazmorra» ≥ 0,15) sobra: nunca se alcanza.`);
const lento = barrido.filter(b => b.pac === null), primero = lento.find(b => b.musico >= 0.5);
const buena = BARRIDO.paciencias.filter(Boolean).find(p => barrido.filter(b => b.pac === p && b.a <= 11).every(b => b.musico < 0.25));
rec(`LOS DESALOJOS castigan al que lee despacio: con PACIENCIA ${api0.PACIENCIA} ms el músico se queja ${primero ? `en cuanto se tarda ${primero.a}-${primero.b} s por petición` : "poco"} (el «normal que lee despacio», ${r1(fila.find(f => f.e.id === "normal_lento").desalojos)} desalojos/semana). Leer una petición, reírse y decidir se lleva fácil 10 s.` +
  ` Propuesta: ${buena ? `PACIENCIA ${buena} ms (hasta 11-15 s por petición el músico ya no se queja: ${Math.round(100 * (barrido.find(b => b.pac === buena && b.a === 11) || {}).musico)} % de las semanas)` : "PACIENCIA más larga y AGUANTE mayor"}, y que el músico pida 3 desalojos o más en la semana en vez de 2.`);
const tocaNada = media(fila.map(f => f.ed.sinTocarANadie || 0)), totDias = DIAS_JUEGO * SEMILLAS;
rec(`LOS EDICTOS: con las 4 hojas que hay (${datos0.nombres.join(", ")}), ${validos.length} de ${datos0.EDICTOS.length} edictos pueden tocar a alguien; el resto se cambia por un sustituto (${pct(fila[0].ed.sustituto || 0, (fila[0].ed.propio || 0) + (fila[0].ed.sustituto || 0) + (fila[0].ed.sinEscrito || 0))} de los días). Aun así, ${pct(tocaNada, totDias)} de los días ninguna de las 20 peticiones casa con el edicto: ese día el edicto no da juego (ni chiste). El jugador que lo ignora cumple igual el ${fN.conformes} de las sentencias; de las que el edicto sí toca, el ${fN.tocadosOk}.` +
  ` Propuesta: que puedeTocar mire también cuántas peticiones de la baraja casan (p. ej. al menos 1 de cada 20, contando razas, clases y asuntos de las hojas que hay) o que las peticiones de tanda «edicto» entren siempre con su edicto. El escriba («edictos», si se rompen más de los que se cumplen) no salta casi nunca porque toda sentencia que el edicto no toca cuenta como cumplida: mejor contar solo las tocadas (rotas > tocadas/2 y rotas ≥ 3).`);
rec(`EL POLÍTICO recuerda poco al jugador normal (${r1(fN.recDia)} al día; al que aporrea un botón, 2 al día): los avisos con una sola frase (reina_mal, desalojos, mucho_matar…) solo se pueden decir una vez por semana por la regla de no repetir, y la felicitación (CORREGIDO) solo sale en el segundo recordatorio del día, desde la sentencia 14 y dando por malas las que faltan: ${pct(cel[1], cel[0])} de las celebraciones no se cumplen al final del día (${cel[0]} en total).` +
  ` Propuesta: 2 o 3 frases por aviso en jornada.js${cel[1] > cel[0] * 0.15 ? ", y CORREGIDO más prudente (más ritmo malo en lo que falta del día)" : ""}.`);
rec(`LO QUE YA FUNCIONA: el spam de conceder, denegar y matar se dice claro la primera semana en todas las partidas (escriba, con la cosilla del goblin), el político nunca pasa de 2 recordatorios al día ni repite frase dentro de la semana, y el político de pueblos no le riñe nunca al jugador normal. Los umbrales del escriba (0,6 · 0,6 · 0,35) dejan en paz al normal (su semana con más rayos: ${Math.round(100 * cuantil(wN.map(s => s.parte.matar), 0.95))} %; con más «sí»: ${Math.round(100 * cuantil(wN.map(s => s.parte.conceder), 0.95))} %).`);
out("");
fs.writeFileSync(INFORME, L.join("\n") + "\n");
console.log(L.join("\n"));
progreso(100, "Terminado: informe en progreso/simulacion.txt");
module.exports = { fila, resultados };
