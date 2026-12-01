// Las peticiones de la jornada, en el orden en que entran en la sala.
// nombre: quién habla · sprite: assets/sprites/<sprite>.png · texto: lo que pide.
// Para probar frases nuevas basta con cambiar el texto y recargar la página.
const PETICIONES = [
  {
    nombre: 'Anselmo, campesino',
    sprite: 'campesino',
    texto: '¡Mi señor! Mi vaca ha sido maldecida y ahora da opiniones en vez de leche. ¿Me concedéis una subvención?',
  },
  {
    nombre: 'Huesos Pérez, contribuyente difunto',
    sprite: 'esqueleto',
    texto: 'Majestad tenebrosa, llevo 300 años muerto y sigo pagando el impuesto de respiración. Exijo la devolución.',
  },
  {
    nombre: 'Grumbo, Sindicato de Esbirros',
    sprite: 'goblin',
    texto: 'El sindicato pide pasar los saqueos del martes al jueves. Los martes tenemos pilates.',
  },
  {
    nombre: 'Sir Aldric, paladín derrotado',
    sprite: 'paladin',
    texto: 'Solicito permiso para seguir odiándoos, pero solo en horario de oficina.',
  },
  {
    nombre: 'Brunilda, bruja',
    sprite: 'bruja',
    texto: 'Oh, oscuro señor: mi escoba ha suspendido la inspección técnica por «exceso de barrer». Solicito un indulto.',
  },
];
