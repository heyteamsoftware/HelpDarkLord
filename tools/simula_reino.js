#!/usr/bin/env node
// Hey King · simulador del motor del reino (juego/motor.js). Uso:  node tools/simula_reino.js [partidas]
//
// Juega mandatos enteros (365 días de 20 peticiones, las de verdad de contenido/peticiones.js, en su día) con varios
// jugadores de pega y cuenta rumores, crisis, caídas y elecciones. Lo que se busca (sistema.md, punto 0):
//   · el normal (varía sus sentencias) y el prudente (además hace caso al consejo) llegan al 365 sin caer y ganan;
//   · nadie cae por sorpresa: antes hay rumor y crisis;
//   · aporrear un botón no gana: el que lo concede todo se arruina, el que lo niega todo o el tirano pierden.
"use strict";
const fs = require("fs"), path = require("path");
const RAIZ = path.join(__dirname, "..");
const carga = (f, nombre) => new Function(fs.readFileSync(path.join(RAIZ, f), "utf8") + `;return ${nombre}`)();
const PETICIONES = carga("contenido/peticiones.js", "PETICIONES_BETA"), NPCS = carga("contenido/npcs.js", "NPCS");
const JORNADA = carga("contenido/jornada.js", "JORNADA"), MOTOR = require(path.join(RAIZ, "juego", "motor.js")), REPARTO = require(path.join(RAIZ, "juego", "reparto.js"));
// Los implicados de las crisis y de la guerra (si ya están escritos)
const CRISIS = fs.existsSync(path.join(RAIZ, "contenido/crisis.js")) ? carga("contenido/crisis.js", "CRISIS_PETICIONES") : [];
const PARTIDAS = +process.argv[2] || 20, POR_DIA = 20, DIAS = 365, CELDAS = 4, SUELTAN = 2;

// Lo que cuesta (como cuesta() en sala.html)
const TEMAS_DINERO = ["subvención", "pensiones", "impuestos", "paga", "tesoro", "multas", "seguros", "herencia"];
const SUENA_A_DINERO = /subvenci|pensi[oó]n|indemniz|reembols|sueldo|salario|jornal|presupuesto|financ|monedas?|impuesto|tribut|exenci|\bbeca|compensaci|costee|\barca\b|tesoro|préstamo|deuda|multa/i;
const deDinero = p => (p.temas || []).some(x => TEMAS_DINERO.includes(x)) || SUENA_A_DINERO.test(p.texto);
const precio = p => { const P = JORNADA.arca.conceder, t = (p.temas || []).find(x => P[x]) || "otro"; return P[t] || 0; };

// Cada mandato con su semilla: su reparto del año (juego/reparto.js), como en el juego
function calendario(semillaPartida) {
  REPARTO.reparteElAño(PETICIONES, semillaPartida);
  const porDia = {};
  for (const p of PETICIONES) if (p.dia) (porDia[p.dia] = porDia[p.dia] || []).push(p);
  for (const l of Object.values(porDia)) l.sort((a, b) => (a.orden || 99) - (b.orden || 99));
  return porDia;
}

let semilla = 1;
const azar = () => { semilla = (semilla * 16807) % 2147483647; return (semilla - 1) / 2147483646; };
const reparte = (w) => { let r = azar() * Object.values(w).reduce((s, v) => s + v, 0); for (const [d, v] of Object.entries(w)) if ((r -= v) < 0) return d; return "denegar"; };
const encaja = (m, x) => m && (!m.razas || m.razas.includes(x.raza)) && (!m.asuntos || m.asuntos.includes(x.asunto)) && (!m.dinero || x.monedas > 0);
// Hace caso al consejo: si la petición encaja con un remedio, lo aplica (los que valen para todos, «poco», de vez en cuando)
const atento = (x, ctx, w) => { if (x.crisis && x.bien && azar() < 0.7) return x.bien;   // el implicado de una crisis se entiende leyéndolo
  const m = ctx.remedios.find(r => encaja(r, x)); return m && azar() < (m.poco ? 0.15 : 0.6) ? m.d : reparte(w); };
const NORMAL = { conceder: 45, denegar: 35, mazmorra: 12, matar: 8 };
const JUGADORES = {
  normal: () => reparte(NORMAL),
  prudente: (x, ctx) => atento(x, ctx, NORMAL),
  carinoso: () => reparte({ conceder: 70, denegar: 25, mazmorra: 4, matar: 1 }),
  carinoso_atento: (x, ctx) => atento(x, ctx, { conceder: 70, denegar: 25, mazmorra: 4, matar: 1 }),
  tirano_atento: (x, ctx) => atento(x, ctx, { denegar: 30, mazmorra: 25, matar: 45 }),
  duro: () => reparte({ conceder: 25, denegar: 45, mazmorra: 18, matar: 12 }),
  azar: () => reparte({ conceder: 25, denegar: 25, mazmorra: 25, matar: 25 }),
  concede: () => "conceder", deniega: () => "denegar", tirano: () => reparte({ denegar: 30, mazmorra: 25, matar: 45 }),
};

function mandato(jugador) {
  const suya = semilla, porDia = calendario(suya);
  const R = REPARTO.reinoAlAzar(MOTOR.nuevo(), suya), presos = [], hechos = { rumores: {}, crisis: {}, estallan: {}, caidas: [], partes: 0, guerras: {}, implicados: 0, caja: { recauda: 0, gastado: 0, compromisos: 0 } };
  let remedios = [];
  for (let dia = 1; dia <= DIAS; dia++) {
    if (dia % 7 === 1) remedios = MOTOR.problemas(R, dia).slice(0, 2).map(p => p.remedio);       // el consejo de la semana
    if (R.crisis) { const c = MOTOR.problemas(R, dia).find(p => p.id === R.crisis.id); if (c && !remedios.includes(c.remedio)) remedios = [c.remedio, ...remedios]; }
    // los implicados de la crisis o de la guerra ocupan el sitio de los últimos del día
    const extra = [];
    for (const [k, n] of Object.entries(MOTOR.implicados(R))) { const l = CRISIS.filter(p => p.crisis === k); for (let i = 0; i < n && l.length; i++) extra.push(l[Math.floor(azar() * l.length)]); }
    hechos.implicados += extra.length;
    const lista = [...extra, ...(porDia[dia] || [])], veces = {};
    let gastado = presos.length * JORNADA.arca.mazmorra, racha = { d: null, n: 0 };
    for (const p of lista.slice(0, POR_DIA)) {
      const N = NPCS.clases[p.clase] || {}, x = { raza: p.raza, clase: p.clase, estamento: N.estamento, asunto: p.asunto, conNombre: !!p.cadena, monedas: deDinero(p) ? precio(p) : 0,
        crisis: p.crisis, bien: p.bien, mal: p.mal, aliado: p.aliado };
      let d = JUGADORES[jugador](x, { remedios, R, dia });
      if (d === "mazmorra" && presos.length >= CELDAS) d = "denegar";      // llena: el botón no hace nada (y acaba en otra cosa)
      const monedas = d === "conceder" ? x.monedas : 0;      // lo de matar («impuestos que ya no pagará») ya lo cuenta el censo
      gastado += monedas;
      if (d === "mazmorra") presos.push(dia);
      const k = p.raza + d; veces[k] = (veces[k] || 0) + 1;
      racha = racha.d === d ? { d, n: racha.n + 1 } : { d, n: 1 };
      const consejo = azar() < 0.3 ? (azar() < 0.4 ? "seguido" : "desoido") : null;
      MOTOR.sentencia(R, { ...x, monedas }, d, { dia, veces: veces[k], racha: racha.n, cumple: azar() < 0.5 ? null : azar() < 0.8, consejo });
    }
    const r = MOTOR.noche(R, { dia, gastado, tasas: 40, presos: presos.length, azar });
    presos.splice(0, SUELTAN);
    for (const k in hechos.caja) hechos.caja[k] += R.cuentas[k] / DIAS;
    for (const a of r.parte) {
      if (a.tipo === "rumor") hechos.rumores[a.clave] = (hechos.rumores[a.clave] || 0) + 1;
      if (a.tipo === "empieza") hechos.crisis[a.clave] = (hechos.crisis[a.clave] || 0) + 1;
      if (a.tipo === "estalla") hechos.estallan[a.clave] = (hechos.estallan[a.clave] || 0) + 1;
      if (["victoria", "tributo"].includes(a.tipo) || (a.tipo === "desenlace" && a.clave === "tension")) hechos.guerras[a.tipo] = (hechos.guerras[a.tipo] || 0) + 1;
      hechos.partes++;
    }
    if (r.caida) { hechos.caidas.push(`${r.caida}@${dia}`); MOTOR.perdona(R, r.caida); }
  }
  const e = MOTOR.elecciones(R, azar);
  return { ...hechos, pct: e.pct, gana: e.gana, R };
}

const suma = (l, f) => { const o = {}; for (const h of l) for (const [k, v] of Object.entries(f(h))) o[k] = (o[k] || 0) + v; return o; };
const fmt = o => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v / PARTIDAS).toFixed(1)}`).join(", ") || "-";
for (const j of Object.keys(JUGADORES)) {
  const l = [];
  for (let i = 0; i < PARTIDAS; i++) { semilla = 1000 + i * 7919; l.push(mandato(j)); }
  const caen = l.filter(h => h.caidas.length).length, ganan = l.filter(h => h.gana).length, pct = l.reduce((s, h) => s + h.pct, 0) / PARTIDAS;
  const primera = l.filter(h => h.caidas.length).map(h => h.caidas[0]);
  const R = l[0].R, pu = Object.keys(R.pueblos).map(k => `${k.slice(0, 3)} ${Math.round(l.reduce((s, h) => s + h.R.pueblos[k], 0) / PARTIDAS)}`).join(" ");
  console.log(`\n== ${j}: caen ${caen}/${PARTIDAS} (${primera.slice(0, 4).join(" ")}) · ganan ${ganan}/${PARTIDAS} · votos ${pct.toFixed(1)} %`);
  console.log(`   rumores: ${fmt(suma(l, h => h.rumores))}`);
  console.log(`   guerras: ${fmt(suma(l, h => h.guerras))} · implicados por mandato ${(l.reduce((s, h) => s + h.implicados, 0) / PARTIDAS).toFixed(0)}`);
  console.log(`   crisis:  ${fmt(suma(l, h => h.crisis))} · estallan: ${fmt(suma(l, h => h.estallan))} · líneas en el parte por mandato ${(l.reduce((s, h) => s + h.partes, 0) / PARTIDAS).toFixed(0)}`);
  console.log(`   al final (1ª): tesoro ${Math.round(R.tesoro)} · pop ${Math.round(R.popularidad)} · miedo ${Math.round(R.miedo)} · legit ${Math.round(R.legitimidad)} · rival ${Math.round(R.amenazas.rival)} · ${pu}`);
  const caja = suma(l, h => h.caja);
  console.log(`   caja al día: recauda ${(caja.recauda / PARTIDAS).toFixed(0)} · gastado ${(caja.gastado / PARTIDAS).toFixed(0)} · compromisos ${(caja.compromisos / PARTIDAS).toFixed(0)} · tropa 15`);
  console.log(`   amenazas: ${Object.entries(R.amenazas).map(([k, v]) => `${k.slice(0, 5)} ${Math.round(v)}`).join(" ")}`);
}
