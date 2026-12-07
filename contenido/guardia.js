// El guardia de la mazmorra (guardiaDer) habla al llevarse a un preso y cuando ya no caben más. No hay contador de celdas
// en pantalla: lo dicen ellos. Las frases de cada número son las que se dicen cuando, tras llevarse al preso, ya hay ese
// número dentro (una pareja suma dos). Las de «llena» salen al pulsar MAZMORRA con todo ocupado.
// Voz real: grabar cada frase, dejar el .m4a en assets/audio con el nombre de contenido/guardia_voces.txt (lo mismo, la
// frase tal cual), pasar las líneas a contenido/dichos.txt y correr  python -P tools/dichos.py.
const GUARDIA_MAZMORRA = {
  1: [
    "¡El primero en la mazmorra, mi señor!",
    "¡Ya estrenamos celda, mi señor! Aún huele a nuevo.",
    "¡Uno en la mazmorra! Que no se acostumbre.",
    "¡Primer cliente en el calabozo, milord!",
  ],
  2: [
    "¡Dos en la mazmorra, milord, así se harán compañía! ¿Les llevo unas cartas?",
    "¡Dos dentro, mi señor! Ya pueden echar una partida.",
    "¡Segundo huésped, milord! Ya hay tertulia.",
    "¡Van dos, mi señor! Que se cuenten sus penas.",
  ],
  3: [
    "¡Tres en la mazmorra, ya va oliendo!",
    "¡Tres, mi señor! Ya empiezan a cantar a coro.",
    "¡Tres en el calabozo, milord! Se pelean por la esquina buena.",
    "¡Van tres! Como sigan así montan un sindicato, mi señor.",
  ],
  4: [
    "¡Es la última celda, mi señor tenebroso!",
    "¡Última celda ocupada, milord! Ahora sí, completo.",
    "¡Cuatro dentro, mi señor! No me queda ni un cerrojo libre.",
    "¡Hasta la última celda, milord! Al siguiente, que espere fuera.",
  ],
  llena: [
    "¡Mazmorra llena, no cabe ni un goblin ahí dentro!",
    "¡Está llena, mi señor! Ya duermen unos encima de otros.",
    "¡Ni un hueco, milord! Pruebe con la ventana.",
    "¡Completo! Que vuelva mañana, que algunos salen al amanecer.",
  ],
};
