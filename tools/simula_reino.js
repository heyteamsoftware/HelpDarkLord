#!/usr/bin/env node
// Hey King · simulador del motor del reino (juego/motor.js). Uso:  node tools/simula_reino.js [partidas]
//
// Juega AÑOS (por defecto tres, AÑOS=n) de días de 20 peticiones, las de verdad de contenido/peticiones.js, con varios
// jugadores de pega, con las reglas del 07-12-2026: elecciones cada 365 días; ganarlas deja seguir otro mandato y
// cualquier derrota (también perderlas) empieza el reino de cero. Cuenta mandatos ganados y caídas por causa.
//   · Tobías el Elegido viene cada dos semanas (MOTOR.TOBIAS);
//   · la huelga goblin (crisis de bancarrota): toda la cola son goblins que piden; firmando MOTOR.HUELGA_FIRMAS se acaba;
//   · los goblins se plantan: cada semana con el consejo desoído se va un secretario; con el consejo seguido vuelve uno;
//     con los tres fuera, otra semana mala y empieza el motín goblin (la huelga), como sala.html, LOS GOBLINS SE PLANTAN.
// Lo que se busca: el normal y el prudente ganan casi siempre; nadie cae por sorpresa; aporrear un botón no gana.
// Uso:  node tools/simula_reino.js [partidas por jugador] [jugador]
"use strict";
const fs = require("fs"), path = require("path");
const RAIZ = path.join(__dirname, "..");
const carga = (f, nombre) => new Function(fs.readFileSync(path.join(RAIZ, f), "utf8") + `;return ${nombre}`)();
const PETICIONES = carga("contenido/peticiones.js", "PETICIONES_BETA"), NPCS = carga("contenido/npcs.js", "NPCS");
const JORNADA = carga("contenido/jornada.js", "JORNADA"), MOTOR = require(path.join(RAIZ, "juego", "motor.js")), REPARTO = require(path.join(RAIZ, "juego", "reparto.js"));
// Los implicados de las crisis y de la guerra (si ya están escritos)
const CRISIS = fs.existsSync(path.join(RAIZ, "contenido/crisis.js")) ? carga("contenido/crisis.js", "CRISIS_PETICIONES") : [];
const PARTIDAS = +process.argv[2] || 20, AÑOS = +process.env.AÑOS || 3, SOLO = process.argv[3], POR_DIA = 20, DIAS = 365, CELDAS = 4, SUELTAN = 2;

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


// Lo que se hace con Tobías: los atentos lo calman (conceder o mazmorra); los demás, como con cualquiera
// El caso que se le hace al consejo en una semana (las sentencias que el remedio tocaba): por debajo de MAL_CASO se va
// un goblin; desde BUEN_CASO vuelve uno (igual que sala.html)
const MAL_CASO = 0.3, BUEN_CASO = 0.5;
const conTobias = (jugador, d) => jugador.includes("atento") || jugador === "prudente" ? (azar() < 0.5 ? "conceder" : "mazmorra") : d;
function partida(jugador) {
  const out = { ganadas: 0, caidas: {}, primera: null, rachaMax: 0, arca: 0, debe: 0, noches: 0 };
  let R = null, porDia = null, presos = [], dm = 0, mandato = 0, racha = 0, remedios = [], semana = { si: 0, no: 0 }, fuera = 0, tobias = -99;
  const empieza = () => { R = REPARTO.reinoAlAzar(MOTOR.nuevo(), semilla); presos = []; dm = 0; remedios = []; semana = { si: 0, no: 0 }; fuera = 0; tobias = -99; };
  const cae = (k, dia) => { out.caidas[k] = (out.caidas[k] || 0) + 1; if (!out.primera) out.primera = [k, dia]; racha = 0; empieza(); };
  empieza();
  for (let dia = 1; dia <= AÑOS * DIAS; dia++) {
    dm++;
    if (dm % DIAS === 1) { porDia = calendario(semilla + dia); mandato++; }
    const d = ((dm - 1) % DIAS) + 1, dr = dm;                       // d: el día del calendario del año; dr: el del reino
    if (dr % 7 === 1) {                                             // el consejo de la semana; y los goblins hacen cuentas
      if (dr > 7 && semana.si + semana.no >= 5) {
        const caso = semana.si / (semana.si + semana.no);
        if (caso < MAL_CASO && !(R.crisis && R.crisis.id === "bancarrota")) { if (fuera >= 3) MOTOR.empiezaHuelga(R); else fuera++; }
        else if (caso >= BUEN_CASO && fuera > 0) fuera--;
      }
      semana = { si: 0, no: 0 };
      remedios = MOTOR.problemas(R, dr).slice(0, 2).map(p => p.remedio);
    }
    if (R.crisis) { const c = MOTOR.problemas(R, dr).find(p => p.id === R.crisis.id || (R.crisis.id === "bancarrota" && p.id === "huelga_goblin")); if (c && !remedios.includes(c.remedio)) remedios = [c.remedio, ...remedios]; }
    const extra = [];
    for (const [k, n] of Object.entries(MOTOR.implicados(R))) { const l = CRISIS.filter(p => p.crisis === k); for (let i = 0; i < n && l.length; i++) extra.push(l[Math.floor(azar() * l.length)]); }
    if (MOTOR.despierto("elegido", dr) && dr - tobias >= 14) { tobias = dr; extra.unshift({ tobias: true, raza: "humano", clase: "heroe" }); }
    const lista = [...extra, ...(porDia[d] || [])], veces = {};
    let gastado = presos.length * JORNADA.arca.mazmorra, rach = { d: null, n: 0 }, si = 0, no = 0;
    for (const p of lista.slice(0, POR_DIA)) {
      const N = NPCS.clases[p.clase] || {}, x = { raza: p.raza, clase: p.clase, estamento: N.estamento, asunto: p.asunto, conNombre: !!p.cadena, monedas: p.tobias ? 0 : deDinero(p) ? precio(p) : 0,
        crisis: p.crisis, bien: p.bien, mal: p.mal, aliado: p.aliado, tobias: p.tobias };
      let dd = JUGADORES[jugador](x, { remedios, R, dia: dr });
      if (p.tobias) dd = conTobias(jugador, dd);
      if (dd === "mazmorra" && presos.length >= CELDAS) dd = "denegar";
      const rem = remedios.find(r => !r.poco && encaja(r, x));
      if (rem) { if (rem.d === dd) si++; else no++; }
      const monedas = dd === "conceder" ? x.monedas : 0;
      gastado += monedas;
      if (dd === "mazmorra") presos.push(dr);
      const k = p.raza + dd; veces[k] = (veces[k] || 0) + 1;
      rach = rach.d === dd ? { d: dd, n: rach.n + 1 } : { d: dd, n: 1 };
      const consejo = azar() < 0.3 ? (azar() < 0.4 ? "seguido" : "desoido") : null;
      MOTOR.sentencia(R, { ...x, monedas }, dd, { dia: dr, veces: veces[k], racha: rach.n, cumple: azar() < 0.5 ? null : azar() < 0.8, consejo });
    }
    semana.si += si; semana.no += no;
    if (dr % MOTOR.CAPRICHO_CADA === 3 && !R.dragon) {                          // el capricho de la Reina: los prudentes, solo si sobra
      const C = JORNADA.caprichos, x = C[Math.floor(azar() * C.length)];
      const si_ = jugador === "prudente" || jugador.includes("atento") ? R.tesoro >= 2 * x.precio : JUGADORES[jugador]({ monedas: x.precio }, { remedios: [], R, dia: dr }) === "conceder";
      MOTOR.capricho(R, si_ ? "conceder" : "denegar", x.precio);
      if (si_) R.dragon = true;
      if (si_) gastado += x.precio;
    }
    if (R.dragon && dr % MOTOR.SEMANA === MOTOR.DRAGON_COME) gastado += MOTOR.DRAGON_COMIDA;
    if (dr % MOTOR.OFERTA_CADA === 5) {                            // la oferta del tesorero, solo si el arca rebosa
      const caben = JORNADA.ofertas.filter(o => R.tesoro >= Math.max(MOTOR.RICO, o.precio) && (!o.desde || MOTOR.despierto(o.desde, dr)));
      if (caben.length) {
        const o = caben[Math.floor(azar() * caben.length)];
        if (jugador === "prudente" || jugador.includes("atento") || JUGADORES[jugador]({ monedas: o.precio }, { remedios: [], R, dia: dr }) === "conceder") { MOTOR.oferta(R, o.efectos); gastado += o.precio; }
      }
    }
    const r = MOTOR.noche(R, { dia: dr, gastado, tasas: lista.slice(0, POR_DIA).length * 200, presos: presos.length, azar });
    presos.splice(0, SUELTAN);
    if (r.parte.some(a => a.tipo === "superada" && a.clave === "bancarrota")) fuera = 0;   // convenio: vuelven todos
    out.arca += R.tesoro; out.debe += R.pagares; out.noches++;
    if (r.caida) { cae(r.caida, dia); continue; }
    if (dm % DIAS === 0) {                                          // las elecciones
      const e = MOTOR.elecciones(R, azar);
      if (e.gana) { out.ganadas++; racha++; out.rachaMax = Math.max(out.rachaMax, racha); MOTOR.reeleccion(R); }
      else cae("elecciones", dia);
    }
  }
  return out;
}

const fmt = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v / n).toFixed(2)}`).join(", ") || "-";
if (require.main === module) for (const j of SOLO ? [SOLO] : Object.keys(JUGADORES)) {
  const l = [];
  for (let i = 0; i < PARTIDAS; i++) { semilla = 1000 + (i + (+process.env.DESDE || 0)) * 7919; l.push(partida(j)); }
  if (process.env.JSON) { fs.writeFileSync(process.env.JSON, JSON.stringify({ j, l })); continue; }
  const n = l.length, sin = l.filter(p => !p.primera).length, gana1 = l.filter(p => p.ganadas > 0).length;
  console.log(`== ${j}: en ${AÑOS} años, mandatos ganados ${(l.reduce((s, p) => s + p.ganadas, 0) / n).toFixed(2)} · ganan alguno ${Math.round(100 * gana1 / n)} % · nunca caen ${Math.round(100 * sin / n)} %`);
  const media = k => Math.round(l.reduce((s, p) => s + p[k] / p.noches, 0) / n);
  console.log(`   de media, en el arca ${media("arca")} y en pagarés ${media("debe")}`);
  console.log(`   caídas por partida: ${fmt(Object.assign({}, ...[]), 1) && fmt(l.reduce((o, p) => { for (const [k, v] of Object.entries(p.caidas)) o[k] = (o[k] || 0) + v; return o; }, {}), n)}`);
}
