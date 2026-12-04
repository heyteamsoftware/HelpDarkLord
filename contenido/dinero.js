// Hey King · el dinero del reino (usuario, 04-12-2026): la tasa de cada formulario, el premio del edicto y lo que dice el
// tesorero cuando el arca se queda a cero y se paga con pagarés (la «bancarrota creativa»). No es JSON estricto.
// Las cuentas están en juego/motor.js (aportes de cada pueblo, pagarés) y se ven en el libro del tesorero y en el del político.
const DINERO = {
  tasa: 2,        // monedas que paga cada súbdito por el formulario, se sentencie lo que se sentencie
  premio: 25,     // si en todo el día no se rompe el edicto
  // al conceder algo que cuesta cuando ya no queda ni una moneda ({monedas}: lo que vale)
  pagare: [
    "Mi malignidad, sin monedas, pero con pagaré: vale por {monedas}",
    "Mi señor, he firmado un pagaré por {monedas}. Con letra muy bonita, para que parezca dinero",
    "Vuestra Oscuridad, os lo pago con un vale. Que sea de buen papel, ya os digo",
    "Mi tenebroso señor, apunto {monedas} a deber. Ya me las pagará el futuro",
    "Mi señor, otro pagaré. Ya hay tantos que empapelo con ellos el despacho",
  ],
  // la primera vez que se queda el arca a cero (cada día)
  quiebra: [
    "Mi tenebroso señor, el arca está vacía. Lo llamamos bancarrota creativa. Ahora pagamos con pagarés",
    "Vuestra Oscuridad, no queda ni una moneda. Pero no os preocupéis: tengo una pluma y mucha cara",
    "Mi señor, el arca está a cero. Desde hoy, todo a crédito. El crédito es el dinero de los valientes",
  ],
  // el día en que se salda la deuda
  saldado: [
    "Mi malignidad, hemos saldado los pagarés. Casi echo de menos tanto papel",
  ],
};
