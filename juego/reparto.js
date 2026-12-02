// Hey King · PARTIDAS ÚNICAS (usuario, 02-12-2026: «me gustaría randomizar las partidas todavía más, que ningún jugador
// pueda jugar la misma partida que otro»). Cada partida nace con su semilla (partida.semilla, 32 bits) y de ella sale,
// siempre igual para esa partida y distinto para cualquier otra:
//
//   · el reparto del año: qué peticiones vienen cada día y en qué orden (reparteElAño);
//   · cómo empieza el reino: el humor de cada pueblo, oficio y cortesano, el arca y lo demás (reinoAlAzar);
//   · y, en sala.html, cuáles de los implicados vienen en cada crisis y en la guerra (con su propio azar).
//
// Lo que NO se mueve, porque cuenta una historia: el día 1 entero (el manual del trono cuenta con él), las peticiones de
// tanda «edicto» (viajan con su edicto, que ya va barajado; ver sala.html) y el orden de los capítulos de cada cadena.
// Lo demás se baraja:
//   · cada cadena se corre entera unos días (de -14 a +21), sin tocar el día 1;
//   · las de tanda «mes» cambian de día dentro de su mes (siguen hablando del tema del mes);
//   · las sueltas se barajan dentro de su estación (bloques de 46 días), por si alguna habla de la cosecha o del frío;
//   · y el orden dentro de cada día, al azar.
// Cada día sigue teniendo las mismas peticiones que tenía (salvo lo que muevan las cadenas, que se compensa).
// Lo usa también el simulador (tools/simula_reino.js), con las mismas reglas.
"use strict";
const REPARTO = (() => {
  // mulberry32: un generador pequeño y bueno; el mismo número de partida da siempre la misma serie
  function generador(semilla) {
    let a = semilla >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const nuevaSemilla = () => ((Math.random() * 4294967296) ^ Date.now()) >>> 0;
  const baraja = (l, az) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(az() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const MESES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const mesDe = dia => { let d = ((dia - 1) % 365) + 1; for (let m = 0; m < 12; m++) { if (d <= MESES[m]) return m + 1; d -= MESES[m]; } return 12; };
  const ESTACION = 46;

  // Reparte el año para esa semilla: cambia p.dia y p.orden de las peticiones (guarda los de fábrica en p.dia0 y
  // p.orden0, y con la misma lista se puede repartir otra vez con otra semilla).
  function reparteElAño(peticiones, semilla, DIAS = 365) {
    const az = generador(semilla ^ 0x5EED);
    for (const p of peticiones) {
      if (p.dia0 === undefined) { p.dia0 = p.dia; p.orden0 = p.orden; }
      p.dia = p.dia0; p.orden = p.orden0;
    }
    const conDia = peticiones.filter(p => p.dia0);
    const cuenta = {}, puesto = {};                // cuántas tenía cada día (sin las del edicto) · cuántas lleva ya
    for (const p of conDia) if (p.tanda !== "edicto") cuenta[p.dia0] = (cuenta[p.dia0] || 0) + 1;
    const pon = (p, d) => { p.dia = d; puesto[d] = (puesto[d] || 0) + 1; };
    const queda = new Set(conDia.filter(p => p.tanda !== "edicto"));
    const hecha = p => queda.delete(p);
    // 1. El día 1, quieto
    for (const p of [...queda]) if (p.dia0 === 1) { pon(p, 1); hecha(p); }
    // 2. Las cadenas, enteras y en su orden, unos días antes o después (las que tocan el día 1 o una tanda, quietas)
    const cadenas = {};
    for (const p of queda) if (p.cadena) (cadenas[p.cadena.nombre] = cadenas[p.cadena.nombre] || []).push(p);
    for (const nombre of Object.keys(cadenas).sort()) {
      const l = cadenas[nombre], dias = l.map(p => p.dia0), min = Math.min(...dias), max = Math.max(...dias);
      let k = 0;
      if (!l.some(p => p.tanda) && !peticiones.some(p => p.cadena && p.cadena.nombre === nombre && p.dia0 === 1)) {
        const lo = Math.max(2 - min, -14), hi = Math.min(DIAS - max, 21);
        if (lo <= hi) k = lo + Math.floor(az() * (hi - lo + 1));
      }
      for (const p of l) { pon(p, p.dia0 + k); hecha(p); }
    }
    // 3. Las del mes: cambian de día dentro de su mes
    const delMes = {};
    for (const p of queda) if (p.tanda === "mes") (delMes[mesDe(p.dia0)] = delMes[mesDe(p.dia0)] || []).push(p);
    for (const m of Object.keys(delMes).sort()) {
      const l = delMes[m], dias = baraja(l.map(p => p.dia0), az);
      l.forEach((p, i) => { pon(p, dias[i]); hecha(p); });
    }
    // 4. Las sueltas, barajadas dentro de su estación, a los huecos que quedan
    const sueltas = [...queda];
    for (let ini = 2; ini <= DIAS; ini += ESTACION) {
      const fin = Math.min(DIAS, ini + ESTACION - 1);
      const l = baraja(sueltas.filter(p => p.dia0 >= ini && p.dia0 <= fin), az), huecos = [];
      for (let d = ini; d <= fin; d++) for (let n = Math.max(0, (cuenta[d] || 0) - (puesto[d] || 0)); n > 0; n--) huecos.push(d);
      baraja(huecos, az);
      l.forEach((p, i) => pon(p, i < huecos.length ? huecos[i] : ini + Math.floor(az() * (fin - ini + 1))));
    }
    // 5. El orden de cada día, al azar (el día 1 no). Las del edicto, en un puesto al azar del día en que se lean.
    const porDia = {};
    for (const p of conDia) if (p.tanda !== "edicto" && p.dia !== 1) (porDia[p.dia] = porDia[p.dia] || []).push(p);
    for (const d of Object.keys(porDia)) baraja(porDia[d], az).forEach((p, i) => { p.orden = i + 1; });
    for (const p of conDia) if (p.tanda === "edicto" && p.dia0 !== 1) p.orden = 1 + Math.floor(az() * 20);
  }

  // Cómo empieza el reino en esta partida: cada pueblo, oficio y cortesano con su humor (y dos pueblos que ya os
  // tienen manía y dos que os tienen simpatía), el arca, la despensa y algo de miedo, popularidad y ejército.
  // Todo dentro de lo cómodo: nada que haga difícil el principio (el juego es chill).
  function reinoAlAzar(R, semilla) {
    const az = generador(semilla ^ 0xC0FFEE), mas = (v, a) => Math.max(5, Math.min(95, Math.round(v + (az() * 2 - 1) * a)));
    for (const k in R.pueblos) R.pueblos[k] = mas(R.pueblos[k], 7);
    const vivos = baraja(Object.keys(R.pueblos).filter(k => k !== "fantasma"), az);
    for (const k of vivos.slice(0, 2)) R.pueblos[k] = Math.max(25, R.pueblos[k] - 10);   // manía
    for (const k of vivos.slice(2, 4)) R.pueblos[k] = Math.min(75, R.pueblos[k] + 10);   // simpatía
    for (const k in R.estamentos) R.estamentos[k] = mas(R.estamentos[k], 6);
    for (const k in R.torre) R.torre[k] = mas(R.torre[k], 6);
    R.tesoro = Math.round(R.tesoro * (0.8 + az() * 0.4));
    for (const k of ["despensa", "popularidad", "miedo", "ejercito", "orden", "papeleo", "impuestos"]) R[k] = mas(R[k], 5);
    return R;
  }

  return { generador, nuevaSemilla, baraja, reparteElAño, reinoAlAzar };
})();
if (typeof module !== "undefined") module.exports = REPARTO;
