const PASO_BOCA = 50;
const DICHOS = {
 "Mi señor, vos. Firmasteis «puertas abiertas»": {
  "a": "assets/audio/goblin_01_puertas_abiertas.m4a",
  "ms": 2902,
  "boca": "00001111011000000000011110001111010011000011101101111000000"
 },
 "Mi malignidad, cada uno de esos es un voto": {
  "a": "assets/audio/goblin_02_un_voto.m4a",
  "ms": 2601,
  "boca": "00111101000111100000111101001111000000000001110000000"
 },
 "Mi malignidad, porque los muertos no pagan impuestos": {
  "a": "assets/audio/goblin_03_muertos_impuestos.m4a",
  "ms": 2786,
  "boca": "00101111000101110011100111001110011001001111000011110000"
 },
 "Mi señor, porque los muertos no votan. Aún": {
  "a": "assets/audio/goblin_04_muertos_no_votan.m4a",
  "ms": 2995,
  "boca": "001011110110110011100111011011110101100000000000001111011000"
 },
 "Mi tenebroso señor, serían demasiadas actas de defunción": {
  "a": "assets/audio/goblin_05_actas_defuncion.m4a",
  "ms": 3065,
  "boca": "01101111011110011110100111101111001111011001101111000001110000"
 },
 "Mi señor, un cojín no entra en el presupuesto": {
  "a": "assets/audio/goblin_06_cojin.m4a",
  "ms": 2670,
  "boca": "001011110111000111011100101111001110110110101111000000"
 },
 "Mi malignidad, son calaveras. No dan más de sí": {
  "a": "assets/audio/goblin_07_calaveras.m4a",
  "ms": 3320,
  "boca": "0011110100011110000000011001111011100000000001111010011110010000000"
 },
 "Mi malignidad, hoy hay sopa. Es lo que da el arca": {
  "a": "assets/audio/goblin_08_hoy_hay_sopa.m4a",
  "ms": 3065,
  "boca": "00101111000101110000001111011001110000000011101100111101110000"
 },
 "Mi señor, tiemblan igual. Mirad qué letra traen": {
  "a": "assets/audio/goblin_09_tiemblan_igual.m4a",
  "ms": 2972,
  "boca": "001001001110001101111001111000000000111100011110110111100000"
 },
 "Mi malignidad, el formulario asusta más que la maza": {
  "a": "assets/audio/goblin_10_formulario_asusta.m4a",
  "ms": 3135,
  "boca": "011110110011110100011001101111011110110010011011100111011100000"
 },
 "Vuestra Oscuridad, cada formulario lleva tasa. Cobramos": {
  "a": "assets/audio/goblin_11_formulario_tasa.m4a",
  "ms": 3854,
  "boca": "011100111001111011100001111001110111101110011110111000000000000000111101100000"
 },
 "Mi señor, las tapiasteis en el último asedio": {
  "a": "assets/audio/goblin_12_tapiasteis.m4a",
  "ms": 2786,
  "boca": "00110111101000011101100111001100001111010010110111101000"
 },
 "Mi malignidad, yo creía que era el político": {
  "a": "assets/audio/goblin_13_era_el_politico.m4a",
  "ms": 2531,
  "boca": "001011110001111000000110011110110011110101111000000"
 },
 "Mi señor, conquistar es fácil. Lo difícil es gobernar": {
  "a": "assets/audio/goblin_14_conquistar_facil.m4a",
  "ms": 3251,
  "boca": "011011011110111000011110011100110000111100010011001100111100110000"
 },
 "Mi señor, a mí no. El vino ya viene de camino": {
  "a": "assets/audio/goblin_15_vino_de_camino.m4a",
  "ms": 2740,
  "boca": "0010011110100010111101000000001111011110111101011110110"
 },
 "Mi malignidad, a mí tampoco: yo solo toco": {
  "a": "assets/audio/goblin_16_yo_solo_toco.m4a",
  "ms": 2601,
  "boca": "01111011000101110000000111011100000110011100111000000"
 },
 "Mi señor, ¿y «Alteza»? Pregunto por un amigo": {
  "a": "assets/audio/goblin_17_alteza.m4a",
  "ms": 2601,
  "boca": "01101111011000000100111000000000111100101111011110110"
 },
 "Mi malignidad, apuntado: «Majestad», mazmorra": {
  "a": "assets/audio/goblin_18_majestad_mazmorra.m4a",
  "ms": 2670,
  "boca": "011110100111101101000101111000010000011100000011110000"
 },
 "Mi señor, hoy en día viene a ser lo mismo": {
  "a": "assets/audio/goblin_19_lo_mismo.m4a",
  "ms": 2090,
  "boca": "011011110110111101111011110101111011100000"
 },
 "Mi malignidad, el funcionario soy yo. Vos firmáis": {
  "a": "assets/audio/goblin_20_funcionario_soy_yo.m4a",
  "ms": 3437,
  "boca": "001111010011110000000000101111011110111011100000000011110011110110000"
 },
 "Vuestra Oscuridad, el funcionario al menos cobra": {
  "a": "assets/audio/goblin_21_funcionario_cobra.m4a",
  "ms": 2902,
  "boca": "01110011100011110110000010011011110111011101101001111000000"
 },
 "Mi señor, la lleváis puesta": {
  "a": "assets/audio/goblin_22_la_llevais_puesta.m4a",
  "ms": 1532,
  "boca": "0110111101111011110100111000000"
 },
 "Mi malignidad, la empeñamos. Era algo temporal": {
  "a": "assets/audio/goblin_23_la_empenamos.m4a",
  "ms": 2995,
  "boca": "001011110011110000011100111101000000011110111100110011110000"
 },
 "Mi señor, aguantad así hasta las elecciones": {
  "a": "assets/audio/goblin_24_aguantad.m4a",
  "ms": 2368,
  "boca": "011011110110111101011110001110111101110011110000"
 },
 "Mi malignidad, que se os pase pronto: sale caro": {
  "a": "assets/audio/goblin_25_se_os_pase.m4a",
  "ms": 2670,
  "boca": "001011110001111000010010011110011110110011110011110000"
 },
 "Vuestra Oscuridad, lo apunto por si no se repite": {
  "a": "assets/audio/goblin_26_por_si_no_se_repite.m4a",
  "ms": 2763,
  "boca": "01110111100111101110000111001101101100001101010011000000"
 },
 "Mi señor, apuntado. Vendrán igual": {
  "a": "assets/audio/goblin_27_vendran_igual.m4a",
  "ms": 2531,
  "boca": "000011011110011000001111000000000001110111100111100"
 },
 "Mi malignidad, eso mismo apunté ayer": {
  "a": "assets/audio/goblin_28_apunte_ayer.m4a",
  "ms": 2415,
  "boca": "0111101000111101001001111001101100100111101110000"
 },
 "Vuestra Oscuridad, lo apunto. No servirá de nada": {
  "a": "assets/audio/goblin_29_no_servira.m4a",
  "ms": 3112,
  "boca": "011011110011110111000011110011100000000001110111101111011110000"
 },
 "Mi señor, lo pone el formulario. Casilla uno": {
  "a": "assets/audio/goblin_30_casilla_uno.m4a",
  "ms": 2949,
  "boca": "01101111011101111010111101111000000000000001101101111011000"
 },
 "Mi malignidad, probaron «Eh, tú» y acabó mal": {
  "a": "assets/audio/goblin_31_eh_tu.m4a",
  "ms": 3320,
  "boca": "0011110100010111100001111011000011110000000011110000110011101110000"
 },
 "Mi señor, porque «Oh» afina mejor que «Eh»": {
  "a": "assets/audio/goblin_32_oh_afina.m4a",
  "ms": 2508,
  "boca": "011011110101110110111100011001111000110011001100000"
 },
 "Mi señor, eso es la cabeza. El yelmo no duele": {
  "a": "assets/audio/goblin_33_es_la_cabeza.m4a",
  "ms": 2624,
  "boca": "00101111010011101101001111000000011011110111101111000"
 },
 "Mi malignidad, ¿toco más bajito?": {
  "a": "assets/audio/goblin_34_mas_bajito.m4a",
  "ms": 2113,
  "boca": "0111101101111010000001101111011101100110000"
 },
 "Mi señor, consta. Folio tres, con buena letra": {
  "a": "assets/audio/goblin_35_folio_tres.m4a",
  "ms": 2995,
  "boca": "001011110110011100000000000111101100110000001011110111011000"
 },
 "Mi malignidad, por eso lo llaman «legislatura»": {
  "a": "assets/audio/goblin_36_legislatura.m4a",
  "ms": 3019,
  "boca": "0011110110011110100001111001110001101101100001100001001111000"
 },
 "Mi señor, para eso estoy yo. ¿Otra pieza?": {
  "a": "assets/audio/goblin_37_otra_pieza.m4a",
  "ms": 2694,
  "boca": "000011110101111011100110111100000000001101100111000000"
 },
 "Mi señor, las cartas tendría que leerlas yo": {
  "a": "assets/audio/goblin_38_leer_cartas.m4a",
  "ms": 2229,
  "boca": "010111101111000111011001001100111100111011100"
 },
 "Mi malignidad, cada carta es un cuervo. Sale caro": {
  "a": "assets/audio/goblin_39_cuervo.m4a",
  "ms": 3251,
  "boca": "000110100001110000111100111011101000000111000000000011110011110000"
 },
 "Vuestra Oscuridad, al votante le gusta veros el yelmo": {
  "a": "assets/audio/goblin_40_veros_el_yelmo.m4a",
  "ms": 2972,
  "boca": "011101110001111011100111100111001111010011110111011001110000"
 },
 "Mi señor, el mal no tiene vacaciones. Lo miré": {
  "a": "assets/audio/goblin_41_sin_vacaciones.m4a",
  "ms": 2786,
  "boca": "01101111011100111101111001111010100111100000011110111000"
 },
 "Mi malignidad, descansar no da monedas. Seguid": {
  "a": "assets/audio/goblin_42_seguid.m4a",
  "ms": 2949,
  "boca": "01111011001111000011100110011110111100111101100000110111000"
 },
 "Mi señor, la sopa fría alimenta igual y ahorra leña": {
  "a": "assets/audio/goblin_43_sopa_fria.m4a",
  "ms": 2949,
  "boca": "01101111011110110110111100011101101111011100111101111010000"
 },
 "Mi señor, lo prometí yo en vuestro nombre. Campaña": {
  "a": "assets/audio/goblin_44_campana.m4a",
  "ms": 2763,
  "boca": "00101111011110111100001111001100010111000000000111100000"
 },
 "Mi malignidad, lo firmasteis. Sin leerlo, como todo": {
  "a": "assets/audio/goblin_45_sin_leerlo.m4a",
  "ms": 3460,
  "boca": "0011110100010111101100100110000000000000001111011110100111100111100000"
 },
 "Mi señor, ¿y «res»? Lo pregunto por el registro": {
  "a": "assets/audio/goblin_46_res.m4a",
  "ms": 2879,
  "boca": "0011011110110000100111100000010111101110111101101100011000"
 },
 "Mi malignidad, arrasar aldeas baja la recaudación": {
  "a": "assets/audio/goblin_47_recaudacion.m4a",
  "ms": 2902,
  "boca": "01111011011110110111100111100111101110111101001111001110000"
 },
 "Mi señor, lo llamaremos «incidente bovino»": {
  "a": "assets/audio/goblin_48_incidente_bovino.m4a",
  "ms": 2461,
  "boca": "01111011110111101111011100011101111001111011100000"
 },
 "Mi señor, desde que tienen gremio. Y abogado": {
  "a": "assets/audio/goblin_49_gremio_y_abogado.m4a",
  "ms": 2856,
  "boca": "0010110111100100100000000001110011000000000111100111100000"
 },
 "Mi malignidad, desde que aprendieron a escribir": {
  "a": "assets/audio/goblin_50_aprendieron_a_escribir.m4a",
  "ms": 2902,
  "boca": "00101111000101110000001110110111011001111011001000011110000"
 },
 "Vuestra Oscuridad, al menos no piden de comer": {
  "a": "assets/audio/goblin_51_no_piden_de_comer.m4a",
  "ms": 3181,
  "boca": "0111101111000111101100000000001111011011000100011110100111100000"
 },
 "Mi señor, las sombras no saben sellar. Se probó": {
  "a": "assets/audio/goblin_52_sombras_sellar.m4a",
  "ms": 3274,
  "boca": "001011011110000000111011101111011011110011011100000011001111010000"
 },
 "Mi malignidad, las sombras al menos no cobran": {
  "a": "assets/audio/goblin_53_sombras_no_cobran.m4a",
  "ms": 2926,
  "boca": "01111011001111010000001110011110100011011110001100111100000"
 },
 "Mi malignidad, solo la usé de metrónomo": {
  "a": "assets/audio/goblin_54_metronomo.m4a",
  "ms": 2299,
  "boca": "0000111100011110000000111101110111010011100000"
 },
 "Mi señor, la limpié yo. Tenía… restos": {
  "a": "assets/audio/goblin_55_la_limpie_yo.m4a",
  "ms": 2601,
  "boca": "00011110111101001110111000000010111100000011110000000"
 }
};
