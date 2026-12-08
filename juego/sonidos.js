// Hey King · los efectos de sonido hechos por nosotros (usuario, 04-12-2026): sintetizados con WebAudio, como la trompeta
// y los pitidos de sala.html (de ahí sonido(): el contexto de audio, que no existe hasta la primera pulsación).
//   rayoFinal   el chisporroteo y el «puf» al acabar el rayo de los ojos (el zumbido es assets/audio/laser.m4a)
//   mazmorra    cadena arrastrada, portazo con eco y cerrojo (al mandar a alguien abajo)
//   denegar     el suspiro de la cola · matar: el «ooh» de la cola (el rayo lo pone ejecuta)
//   murmullo    el rumor de la cola, más alto cuanta más gente espera (suena solo, mientras se juega)
//   ronquido    el Señor Oscuro durmiendo (de noche y la siesta del día 1)
//   dinero      lo que sale del arca, según cuánto: un tintineo, un puñado o un derrumbe (y el tesorero suspira)
//   cuervo      llega la carta del reino vecino · alarma: la campana de la mañana en que estalla una crisis
// SFX.verbo() se llama desde decide() (sala.html) con la sentencia: denegar, mazmorra, matar.
"use strict";
window.SFX = (() => {
  let ruido = null, murmura = null;
  const buf = c => {
    if (ruido && ruido.sampleRate === c.sampleRate) return ruido;
    ruido = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = ruido.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ruido;
  };
  const fuente = (c, t, dura, bucle = false) => { const s = c.createBufferSource(); s.buffer = buf(c); s.loop = true; s.start(t, Math.random()); if (!bucle) s.stop(t + dura + 0.05); return s; };
  const sobre = (g, t, ataque, pico, dura) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(pico, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, t + dura); };
  // ruido filtrado: tipo de filtro, frecuencia (con barrido de f0 a f1), Q, volumen y ataque
  const soplo = (c, t, dura, tipo, f0, f1, q, vol, ataque = 0.01) => {
    const s = fuente(c, t, dura), f = c.createBiquadFilter(), g = c.createGain();
    f.type = tipo; f.Q.value = q; f.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t + dura);
    sobre(g, t, ataque, vol, dura); s.connect(f); f.connect(g); g.connect(c.destination);
  };
  const tono = (c, t, dura, onda, f0, f1, vol, ataque = 0.005, filtro = 0) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = onda; o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dura);
    sobre(g, t, ataque, vol, dura);
    let fin = g;
    if (filtro) { const f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = filtro; g.connect(f); fin = f; }
    o.connect(g); fin.connect(c.destination); o.start(t); o.stop(t + dura + 0.03);
    return o;
  };
  const clin = (c, t, vol) => { for (const hz of [2250, 3180, 4720]) tono(c, t, 0.14, "triangle", hz * (0.9 + Math.random() * 0.22), hz * 0.98, vol, 0.003); };

  const rayoFinal = () => {
    const c = sonido(); if (!c) return;
    const t = c.currentTime + 0.3;
    for (let i = 0; i < 9; i++) soplo(c, t + i * 0.035 + Math.random() * 0.02, 0.05, "highpass", 3500 + Math.random() * 2500, 3000, 1, 0.045, 0.002);   // chisporroteo
    const p = t + 0.3;
    soplo(c, p, 0.4, "bandpass", 900, 160, 0.8, 0.16, 0.01);        // el «puf»
    tono(c, p, 0.3, "sine", 95, 38, 0.2, 0.01);
  };
  const cadena = (c, t) => { let k = t; for (let i = 0; i < 9; i++) { clin(c, k, 0.02 * (1 - i / 11)); k += 0.055 + Math.random() * 0.05; } };
  const portazo = (c, t) => {
    for (const [d, v] of [[0, 1], [0.2, 0.4], [0.4, 0.17]]) {       // el golpe y su eco de sótano
      tono(c, t + d, 0.45, "sine", 125, 34, 0.26 * v, 0.004);
      soplo(c, t + d, 0.22, "lowpass", 520, 120, 0.7, 0.2 * v, 0.003);
    }
  };
  const cerrojo = (c, t) => { for (const d of [0, 0.13]) { tono(c, t + d, 0.05, "square", 1900, 850, 0.04, 0.002, 4200); soplo(c, t + d, 0.03, "highpass", 2500, 2500, 1, 0.05, 0.001); } };
  const puerta = new Audio("assets/audio/puerta_mazmorra.m4a"); puerta.preload = "auto"; puerta.volume = 0.9;   // la puerta de la cárcel al cerrarse (usuario, 04-12-2026)
  const mazmorra = () => { try { puerta.currentTime = 0; puerta.play().catch(() => {}); } catch (e) { /* sin sonido */ } };
  const suspiro = () => {                                            // «haaaah» de la cola
    const c = sonido(); if (!c) return;
    const t = c.currentTime + 0.05;
    for (const [f, d] of [[760, 0], [620, 0.08], [880, 0.15]]) soplo(c, t + d, 0.95, "bandpass", f, f * 0.45, 1.6, 0.045, 0.3);
  };
  const ooh = () => {                                                // «ooooh» de la cola
    const c = sonido(); if (!c) return;
    const t = c.currentTime + 0.05;
    for (const f of [190, 245, 160, 215]) { const o = tono(c, t + Math.random() * 0.1, 0.8, "triangle", f * 1.25, f * 0.8, 0.022, 0.25, 650); o.detune.value = Math.random() * 30 - 15; }
    soplo(c, t, 0.8, "bandpass", 500, 320, 1.2, 0.02, 0.25);
  };
  const gasps = Array.from({ length: 2 }, (_, i) => { const a = new Audio("assets/audio/gasp_" + String(i + 1).padStart(2, "0") + ".m4a"); a.preload = "auto"; a.volume = 0.75; return a; });
  let ultimoGasp = -1;
  const gasp = () => {                                               // la cola se queda boquiabierta al matar (usuario, 04-12-2026): uno de los dos primeros, al azar
    let i; do i = Math.floor(Math.random() * gasps.length); while (i === ultimoGasp && gasps.length > 1);
    ultimoGasp = i;
    try { gasps[i].currentTime = 0; gasps[i].play().catch(() => {}); } catch (e) { /* sin sonido */ }
  };
  const ronquido = () => {
    const c = sonido(); if (!c) return;
    const t = c.currentTime + 0.05;
    soplo(c, t, 0.9, "bandpass", 170, 320, 1.1, 0.05, 0.6);          // toma aire
    const o = tono(c, t + 0.95, 1.1, "sawtooth", 64, 46, 0.07, 0.05, 240);   // lo suelta con el yelmo de caja
    const lfo = c.createOscillator(), amp = c.createGain();          // y le tiembla (el ronquido)
    lfo.frequency.value = 26; amp.gain.value = 9; lfo.connect(amp); amp.connect(o.frequency); lfo.start(t + 0.95); lfo.stop(t + 2.1);
    soplo(c, t + 0.95, 1.0, "lowpass", 330, 150, 0.7, 0.04, 0.05);
  };

  // LO QUE SALE DEL ARCA (usuario, 08-12-2026): suena según lo que cueste. Con lo gordo, el derrumbe, el golpe del saco y
  // el suspiro del tesorero.
  const dinero = monedas => {
    const c = sonido(); if (!c || !(monedas > 0)) return;
    const t = c.currentTime + 0.35, gordo = monedas >= 20000, n = Math.max(3, Math.min(60, Math.round(monedas / (gordo ? 1500 : 600))));
    const dura = gordo ? 1.7 : Math.min(0.9, 0.18 + n * 0.05);
    for (let i = 0; i < n; i++) clin(c, t + dura * (gordo ? Math.pow(i / n, 1.4) : i / n) + Math.random() * 0.04, (gordo ? 0.03 : 0.022) * (1 - 0.4 * i / n));
    if (gordo) { tono(c, t + dura, 0.4, "sine", 110, 40, 0.2, 0.01); soplo(c, t + dura, 0.3, "lowpass", 600, 150, 0.7, 0.14, 0.005); }
    if (monedas >= 5000) {                                         // «ay…», agudo, de goblin
      const o = tono(c, t + dura + 0.35, 0.85, "triangle", 520, 250, 0.05, 0.12, 1500);
      o.detune.value = 8; soplo(c, t + dura + 0.35, 0.85, "bandpass", 1400, 600, 1.4, 0.03, 0.2);
    }
  };
  const cuervo = () => {                                             // «¡craac! ¡craac!»
    const c = sonido(); if (!c) return;
    for (const d of [0.05, 0.5]) {
      const t = c.currentTime + d, o = tono(c, t, 0.3, "sawtooth", 640, 410, 0.09, 0.02, 2200);
      const lfo = c.createOscillator(), amp = c.createGain();        // la garganta que rasca
      lfo.type = "square"; lfo.frequency.value = 55; amp.gain.value = 90; lfo.connect(amp); amp.connect(o.frequency); lfo.start(t); lfo.stop(t + 0.35);
      soplo(c, t, 0.3, "bandpass", 1700, 900, 1.2, 0.06, 0.02);
    }
  };
  const alarma = () => {                                             // la campana de rebato
    const c = sonido(); if (!c) return;
    for (let i = 0; i < 7; i++) {
      const t = c.currentTime + 0.05 + i * 0.26;
      for (const [hz, v] of [[523, 0.07], [1244, 0.04], [1865, 0.022], [2637, 0.012]]) tono(c, t, 0.55, "sine", hz * (i % 2 ? 1 : 1.012), hz, v, 0.003);
      soplo(c, t, 0.05, "highpass", 3000, 3000, 1, 0.04, 0.001);
    }
  };

  // el murmullo de la cola: un ruido grave y suave que sube con la gente que espera; arranca con la primera pulsación
  const hayContexto = () => typeof ctxSon !== "undefined" && !!ctxSon;     // no crear el contexto sin pulsación: así queda mudo en el móvil
  const rumor = () => {
    if (!hayContexto()) return;
    const c = sonido();
    if (!c || typeof fila === "undefined") return;
    if (!murmura) {
      const s = fuente(c, c.currentTime, 0, true), f = c.createBiquadFilter(), g = c.createGain();
      f.type = "bandpass"; f.frequency.value = 420; f.Q.value = 0.6; g.gain.value = 0.0001;
      s.connect(f); f.connect(g); g.connect(c.destination);
      murmura = { g, f };
    }
    const dentro = (document.getElementById("menu") || {}).hidden !== false && typeof dormido !== "undefined" && !dormido && !(typeof pausado !== "undefined" && pausado);
    const gente = dentro ? Math.min(fila.length, 14) : 0;
    const nivel = gente ? 0.004 + gente * 0.0028 * (0.8 + Math.random() * 0.4) : 0.0001;
    murmura.g.gain.setTargetAtTime(nivel, c.currentTime, 0.6);
    murmura.f.frequency.setTargetAtTime(360 + Math.random() * 160, c.currentTime, 0.8);
  };
  setInterval(rumor, 900);
  setInterval(() => {
    if (!hayContexto() || typeof dormido === "undefined" || !dormido || document.hidden || (document.getElementById("menu") || {}).hidden === false) return;
    ronquido();
  }, 4200);

  return { rayoFinal, mazmorra, suspiro, ooh, ronquido, dinero, cuervo, alarma, denegar: suspiro, matar: gasp };
})();
