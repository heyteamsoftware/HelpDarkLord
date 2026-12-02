const PASO_BOCA = 50;
const DICHOS = {
 "goblin": {
  "Mi señor, desde que votan. Fue idea vuestra": {
   "a": "assets/audio/goblin_mi_senor_desde_que_votan_9695.m4a",
   "ms": 3390,
   "boca": "11110111101000000011110111101100000000000000000000000111101111000100"
  },
  "Mi malignidad, desde el edicto doce. Lo firmasteis": {
   "a": "assets/audio/goblin_mi_malignidad_desde_el_edicto_65d2.m4a",
   "ms": 3808,
   "boca": "11110111101111000000011110111001111000000000000000000000000011101111000100000"
  },
  "Vuestra Oscuridad, las sabandijas también tributan": {
   "a": "assets/audio/goblin_vuestra_oscuridad_las_sabandijas_tambien_a1e1.m4a",
   "ms": 2717,
   "boca": "0111011110011110110000001111011110011011110111101110000"
  },
  "Mi señor, yo no. Yo soy de letras": {
   "a": "assets/audio/goblin_mi_senor_yo_no_yo_f664.m4a",
   "ms": 3158,
   "boca": "1111011110100000001111000000000000000000000000111101111000110000"
  },
  "Mi malignidad, despedimos al de la limpieza. Ahorro": {
   "a": "assets/audio/goblin_mi_malignidad_despedimos_al_de_5f5c.m4a",
   "ms": 3669,
   "boca": "11110111101111000000111011110111101111001100100000000000000000000011110100"
  },
  "Mi señor, vos. Firmasteis «puertas abiertas»": {
   "a": "assets/audio/goblin_mi_senor_vos_firmasteis_puertas_d553.m4a",
   "ms": 3947,
   "boca": "1111011110100000001111000000000000000000000001111010111100000011101111010011000"
  },
  "Mi malignidad, cada uno de esos es un voto": {
   "a": "assets/audio/goblin_mi_malignidad_cada_uno_de_78fc.m4a",
   "ms": 2345,
   "boca": "11110111101111000000111101111011110111101110100"
  },
  "Mi malignidad, porque los muertos no pagan impuestos": {
   "a": "assets/audio/goblin_mi_malignidad_porque_los_muertos_29ba.m4a",
   "ms": 2740,
   "boca": "1111011110111100000011011110111011110011110000110000000"
  },
  "Mi señor, porque los muertos no votan. Aún": {
   "a": "assets/audio/goblin_mi_senor_porque_los_muertos_787e.m4a",
   "ms": 3344,
   "boca": "1111011110100000011011110111011110110010000000000000000000000011110"
  },
  "Mi tenebroso señor, serían demasiadas actas de defunción": {
   "a": "assets/audio/goblin_mi_tenebroso_senor_serian_demasiadas_09b1.m4a",
   "ms": 3228,
   "boca": "11101111011101111011110000000011110111101111011011011100100011000"
  },
  "Mi señor, un cojín no entra en el presupuesto": {
   "a": "assets/audio/goblin_mi_senor_un_cojin_no_e57b.m4a",
   "ms": 2485,
   "boca": "11110111101000001111011110111100111100111101100100"
  },
  "Mi malignidad, son calaveras. No dan más de sí": {
   "a": "assets/audio/goblin_mi_malignidad_son_calaveras_no_579f.m4a",
   "ms": 3646,
   "boca": "1111011110111100000011110111101100000000000000000000000011110111100100110"
  },
  "Mi señor, faltan 2 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_2_subditos_cfba.m4a",
   "ms": 4040,
   "boca": "111101111010000000111101111011001011000000000000000000000001111011100001110111100"
  },
  "Mi señor, faltan 3 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_3_subditos_1946.m4a",
   "ms": 4064,
   "boca": "1111011110100000001111010111101001011000000000000000000000011110111100001110111100"
  },
  "Mi señor, faltan 4 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_4_subditos_0a48.m4a",
   "ms": 4133,
   "boca": "11110111101000000011110101111011101001000000000000000000000001111011100001110011100"
  },
  "Mi señor, faltan 5 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_5_subditos_b87f.m4a",
   "ms": 4133,
   "boca": "11110111101000000011110101111011101101100000000000000000000001111011100001110011100"
  },
  "Mi señor, faltan 6 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_6_subditos_60c7.m4a",
   "ms": 4087,
   "boca": "1111011110100000001111011110111001011000000000000000000000001111011100001110011110"
  },
  "Mi señor, faltan 7 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_7_subditos_c449.m4a",
   "ms": 4156,
   "boca": "111101111010000000111101111011110011010000000000000000000000011110111000011100111000"
  },
  "Mi señor, faltan 8 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_8_subditos_2dc0.m4a",
   "ms": 4064,
   "boca": "1111011110100000001111011110111011011000000000000000000000011110111100001110111100"
  },
  "Mi señor, faltan 9 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_9_subditos_e9e3.m4a",
   "ms": 4064,
   "boca": "1111011110100000001111011110111001011000000000000000000000011110111100001110111100"
  },
  "Mi señor, faltan 10 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_10_subditos_51b4.m4a",
   "ms": 4064,
   "boca": "1111011110100000001111011110111011011000000000000000000000011110111000001110111100"
  },
  "Mi señor, faltan 11 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_11_subditos_0818.m4a",
   "ms": 4110,
   "boca": "11110111101000000011110111101111011011000000000000000000000011110111000011110111000"
  },
  "Mi señor, faltan 12 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_12_subditos_978b.m4a",
   "ms": 4110,
   "boca": "11110111101000000011110111101111011011000000000000000000000011110111100001110111100"
  },
  "Mi señor, faltan 13 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_13_subditos_d559.m4a",
   "ms": 4180,
   "boca": "111101111010000000111101101101111001011000000000000000000000011110111100001110111100"
  },
  "Mi señor, faltan 14 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_14_subditos_0a36.m4a",
   "ms": 4249,
   "boca": "1111011110100000001111011101111011100101100000000000000000000001111011100001111011110"
  },
  "Mi señor, faltan 15 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_15_subditos_2a1b.m4a",
   "ms": 4203,
   "boca": "1111011110100000001111010111101111011010000000000000000000000011110111000011100111000"
  },
  "Mi señor, faltan 16 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_16_subditos_5bca.m4a",
   "ms": 4203,
   "boca": "1111011110100000001101111001111011001011000000000000000000000011110111100001110111100"
  },
  "Mi señor, faltan 17 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_17_subditos_9f9f.m4a",
   "ms": 4296,
   "boca": "11110111101000000111011110011110111101101000000000000000000000001111011100001110011110"
  },
  "Mi señor, faltan 18 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_18_subditos_f5a8.m4a",
   "ms": 4296,
   "boca": "11110111101000000011110111011110111101011000000000000000000000011110111100001110111100"
  },
  "Mi señor, faltan 19 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_19_subditos_7def.m4a",
   "ms": 4272,
   "boca": "11110111101000000011110111011110111011011000000000000000000000011110111100001110111100"
  },
  "Mi malignidad, hoy hay sopa. Es lo que da el arca": {
   "a": "assets/audio/goblin_mi_malignidad_hoy_hay_sopa_75e6.m4a",
   "ms": 3553,
   "boca": "111101111011110000011110111100100000000000000000000011110111101111001100"
  },
  "Mi señor, tiemblan igual. Mirad qué letra traen": {
   "a": "assets/audio/goblin_mi_senor_tiemblan_igual_mirad_48bb.m4a",
   "ms": 3576,
   "boca": "111101111010000001111011110100000000000000000000001111010011110101110000"
  },
  "Mi malignidad, el formulario asusta más que la maza": {
   "a": "assets/audio/goblin_mi_malignidad_el_formulario_asusta_f4f3.m4a",
   "ms": 2763,
   "boca": "11110111101111000001110111101111011110111101011110000100"
  },
  "Vuestra Oscuridad, cada formulario lleva tasa. Cobramos": {
   "a": "assets/audio/goblin_vuestra_oscuridad_cada_formulario_lleva_f453.m4a",
   "ms": 4064,
   "boca": "0111011110011110110000011110111101111011110111000000000000000000000000011110000000"
  },
  "Mi señor, las tapiasteis en el último asedio": {
   "a": "assets/audio/goblin_mi_senor_las_tapiasteis_en_ff13.m4a",
   "ms": 2531,
   "boca": "111101111010000001110111100111101111011110111100000"
  },
  "Mi malignidad, yo creía que era el político": {
   "a": "assets/audio/goblin_mi_malignidad_yo_creia_que_7881.m4a",
   "ms": 2392,
   "boca": "111101110011110000000110111101011110001110100100"
  },
  "Mi señor, conquistar es fácil. Lo difícil es gobernar": {
   "a": "assets/audio/goblin_mi_senor_conquistar_es_facil_1044.m4a",
   "ms": 3994,
   "boca": "11110111101000000111100011110110000000000000000000000000011110110111101111011100"
  },
  "Mi malignidad, para esto y para 2 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_967b.m4a",
   "ms": 2229,
   "boca": "111101111011110000011110100111011110110110000"
  },
  "Mi malignidad, para esto y para 3 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_8ab9.m4a",
   "ms": 2229,
   "boca": "111101111011110000011110100111101101110110000"
  },
  "Mi malignidad, para esto y para 4 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_d130.m4a",
   "ms": 2322,
   "boca": "11110111101111000001111010011101110111100100000"
  },
  "Mi malignidad, para esto y para 5 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_b2c4.m4a",
   "ms": 2368,
   "boca": "111101111011110000011110100111101100110111100000"
  },
  "Mi malignidad, para esto y para 6 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_d6aa.m4a",
   "ms": 2229,
   "boca": "111101111011110000011110110111101111010010000"
  },
  "Mi malignidad, para esto y para 7 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_4d2a.m4a",
   "ms": 2322,
   "boca": "11110111101111000001111010011101110111101100000"
  },
  "Mi malignidad, para esto y para 8 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_803e.m4a",
   "ms": 2299,
   "boca": "1111011110111100000111101001111011110111100000"
  },
  "Mi malignidad, para esto y para 9 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_e596.m4a",
   "ms": 2299,
   "boca": "1111011110111100000111101101110111101111000000"
  },
  "Mi malignidad, para esto y para 10 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_2eee.m4a",
   "ms": 2276,
   "boca": "1111011110111100000111101001110111101100100000"
  },
  "Mi malignidad, para esto y para 11 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_0ad6.m4a",
   "ms": 2276,
   "boca": "1111011110111100000111101001110111101011100000"
  },
  "Mi malignidad, para esto y para 12 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_ac05.m4a",
   "ms": 2276,
   "boca": "1111011110111100000111101001110111011011100000"
  },
  "Mi malignidad, para esto y para 13 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_739f.m4a",
   "ms": 2368,
   "boca": "111101111011110000011110100111011110110111100000"
  },
  "Mi malignidad, para esto y para 14 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_15c1.m4a",
   "ms": 2415,
   "boca": "1111011110111100000111101001111010110110111100000"
  },
  "Mi malignidad, para esto y para 15 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_6f10.m4a",
   "ms": 2299,
   "boca": "1111011110111100000111101101111011011101110000"
  },
  "Mi malignidad, para esto y para 16 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_5f02.m4a",
   "ms": 2415,
   "boca": "1111011110111100000111101101111010110111100100000"
  },
  "Mi malignidad, para esto y para 17 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_9874.m4a",
   "ms": 2554,
   "boca": "1111011110111100000111101001111011110111101111000000"
  },
  "Mi malignidad, para esto y para 18 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_1902.m4a",
   "ms": 2485,
   "boca": "11110111101111000001111010011110111101111010100000"
  },
  "Mi malignidad, para esto y para 19 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_dc68.m4a",
   "ms": 2508,
   "boca": "111101111011110000011110100111101111011110111100000"
  },
  "Mi señor, a mí no. El vino ya viene de camino": {
   "a": "assets/audio/goblin_mi_senor_a_mi_no_86cc.m4a",
   "ms": 3483,
   "boca": "1111011110100000111101110000000000000000000011110111101111011110000000"
  },
  "Mi malignidad, a mí tampoco: yo solo toco": {
   "a": "assets/audio/goblin_mi_malignidad_a_mi_tampoco_411d.m4a",
   "ms": 2647,
   "boca": "11110111101111000001111011101101100000011110110110000"
  },
  "Mi señor, ¿y «Alteza»? Pregunto por un amigo": {
   "a": "assets/audio/goblin_mi_senor_y_alteza_pregunto_9c4b.m4a",
   "ms": 3831,
   "boca": "11110111101000001111000000111011001100000000000000000000111101110111101110100"
  },
  "Mi malignidad, apuntado: «Majestad», mazmorra": {
   "a": "assets/audio/goblin_mi_malignidad_apuntado_majestad_mazmorra_16ae.m4a",
   "ms": 2972,
   "boca": "111101111011110000011011011110000001111010111000111001111000"
  },
  "Mi señor, hoy en día viene a ser lo mismo": {
   "a": "assets/audio/goblin_mi_senor_hoy_en_dia_7be1.m4a",
   "ms": 2322,
   "boca": "11110111101000001111011110111101101111001000000"
  },
  "Mi malignidad, el funcionario soy yo. Vos firmáis": {
   "a": "assets/audio/goblin_mi_malignidad_el_funcionario_soy_1dd0.m4a",
   "ms": 3947,
   "boca": "1111011110111100000111011110111101111001100000000000000000000000111101111010000"
  },
  "Vuestra Oscuridad, el funcionario al menos cobra": {
   "a": "assets/audio/goblin_vuestra_oscuridad_el_funcionario_al_0fdc.m4a",
   "ms": 2601,
   "boca": "01110111100111101100000111011110111101111011101000000"
  },
  "Mi señor, la lleváis puesta": {
   "a": "assets/audio/goblin_mi_senor_la_llevais_puesta_034f.m4a",
   "ms": 1695,
   "boca": "1111011110100000011110111001100100"
  },
  "Mi malignidad, la empeñamos. Era algo temporal": {
   "a": "assets/audio/goblin_mi_malignidad_la_empenamos_era_91e0.m4a",
   "ms": 3599,
   "boca": "111101111011110000001111011100000000000000000000000011110111101101111000"
  },
  "Mi señor, aguantad así hasta las elecciones": {
   "a": "assets/audio/goblin_mi_senor_aguantad_asi_hasta_4caa.m4a",
   "ms": 2438,
   "boca": "1111011110100000111101111011110011110110011000000"
  },
  "Mi malignidad, que se os pase pronto: sale caro": {
   "a": "assets/audio/goblin_mi_malignidad_que_se_os_5ec2.m4a",
   "ms": 2810,
   "boca": "111101111011110000001111011011110111101000000011110110000"
  },
  "Vuestra Oscuridad, lo apunto por si no se repite": {
   "a": "assets/audio/goblin_vuestra_oscuridad_lo_apunto_por_edc4.m4a",
   "ms": 2647,
   "boca": "01110111100111101100000111101111001111011110110000000"
  },
  "Mi señor, apuntado. Vendrán igual": {
   "a": "assets/audio/goblin_mi_senor_apuntado_vendran_igual_2c1e.m4a",
   "ms": 3019,
   "boca": "1111011110100000110110111100000000000000000000011110111101000"
  },
  "Mi malignidad, eso mismo apunté ayer": {
   "a": "assets/audio/goblin_mi_malignidad_eso_mismo_apunte_54ea.m4a",
   "ms": 2113,
   "boca": "1111011110111100000111101111011110111000000"
  },
  "Vuestra Oscuridad, lo apunto. No servirá de nada": {
   "a": "assets/audio/goblin_vuestra_oscuridad_lo_apunto_no_559e.m4a",
   "ms": 3715,
   "boca": "011101111001111011000001111011101100000000000000000000111101111011110100000"
  },
  "Mi señor, lo pone el formulario. Casilla uno": {
   "a": "assets/audio/goblin_mi_senor_lo_pone_el_a746.m4a",
   "ms": 3529,
   "boca": "11110111101000000111101111011110110000000000000000000000001111011110000"
  },
  "Mi malignidad, probaron «Eh, tú» y acabó mal": {
   "a": "assets/audio/goblin_mi_malignidad_probaron_eh_tu_81b7.m4a",
   "ms": 3320,
   "boca": "1111011110111100000011110110000001110000000001100000011101111011000"
  },
  "Mi señor, porque «Oh» afina mejor que «Eh»": {
   "a": "assets/audio/goblin_mi_senor_porque_oh_afina_4b51.m4a",
   "ms": 3088,
   "boca": "11110111101000000111011100001111000001101111010111011100001100"
  },
  "Mi señor, eso es la cabeza. El yelmo no duele": {
   "a": "assets/audio/goblin_mi_senor_eso_es_la_be41.m4a",
   "ms": 3669,
   "boca": "11110111101000001111011110111100110000000000000000000001111011110111100000"
  },
  "Mi malignidad, ¿toco más bajito?": {
   "a": "assets/audio/goblin_mi_malignidad_toco_mas_bajito_486b.m4a",
   "ms": 1788,
   "boca": "111101110011110000011110111100010110"
  },
  "Mi señor, consta. Folio tres, con buena letra": {
   "a": "assets/audio/goblin_mi_senor_consta_folio_tres_39fc.m4a",
   "ms": 3831,
   "boca": "11110111101000000111101100000000000000000000011110011100000000111101111000100"
  },
  "Mi malignidad, por eso lo llaman «legislatura»": {
   "a": "assets/audio/goblin_mi_malignidad_por_eso_lo_76df.m4a",
   "ms": 2647,
   "boca": "11110111101111000000111101111011110000111011011010100"
  },
  "Mi señor, para eso estoy yo. ¿Otra pieza?": {
   "a": "assets/audio/goblin_mi_senor_para_eso_estoy_434f.m4a",
   "ms": 3274,
   "boca": "111101111010000011110111100111100000000000000000000000111101110110"
  },
  "Mi señor, las cartas tendría que leerlas yo": {
   "a": "assets/audio/goblin_mi_senor_las_cartas_tendria_c520.m4a",
   "ms": 2415,
   "boca": "1111011110100000011101111001111011011110111001100"
  },
  "Mi malignidad, cada carta es un cuervo. Sale caro": {
   "a": "assets/audio/goblin_mi_malignidad_cada_carta_es_a219.m4a",
   "ms": 3808,
   "boca": "11110111101111000000111101111011110101110000000000000000000000000111100111100"
  },
  "Vuestra Oscuridad, al votante le gusta veros el yelmo": {
   "a": "assets/audio/goblin_vuestra_oscuridad_al_votante_le_2dee.m4a",
   "ms": 2856,
   "boca": "0111011110011110110000011110011101110111101111001001000000"
  },
  "Mi señor, el mal no tiene vacaciones. Lo miré": {
   "a": "assets/audio/goblin_mi_senor_el_mal_no_e314.m4a",
   "ms": 3669,
   "boca": "11110111101000001111011110011110111011100000000000000000000000000111101100"
  },
  "Mi malignidad, descansar no da monedas. Seguid": {
   "a": "assets/audio/goblin_mi_malignidad_descansar_no_da_689a.m4a",
   "ms": 3715,
   "boca": "111101111011110000000111101111011110111100100000000000000000000000000011110"
  },
  "Mi señor, la sopa fría alimenta igual y ahorra leña": {
   "a": "assets/audio/goblin_mi_senor_la_sopa_fria_4ac5.m4a",
   "ms": 2856,
   "boca": "1111011110100000011110011011110111101110111101111001000000"
  },
  "Mi malignidad, quedan 2 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_2_subditos_d209.m4a",
   "ms": 2508,
   "boca": "111101111011110000001111011110001011001111011101100"
  },
  "Mi malignidad, quedan 3 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_3_subditos_a4e0.m4a",
   "ms": 2601,
   "boca": "11110111101111000000111100111101011011110111101101000"
  },
  "Mi malignidad, quedan 4 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_4_subditos_7933.m4a",
   "ms": 2670,
   "boca": "111101111011110000001111001101111001101001111011101100"
  },
  "Mi malignidad, quedan 5 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_5_subditos_b795.m4a",
   "ms": 2694,
   "boca": "111101111011110000001111001111011101101111011110110100"
  },
  "Mi malignidad, quedan 6 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_6_subditos_7c37.m4a",
   "ms": 2554,
   "boca": "1111011110111100000011110111101101101111011110101100"
  },
  "Mi malignidad, quedan 7 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_7_subditos_238b.m4a",
   "ms": 2670,
   "boca": "111101111011110000001111011110111101101110111101100100"
  },
  "Mi malignidad, quedan 8 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_8_subditos_1af3.m4a",
   "ms": 2577,
   "boca": "1111011110111100000011110111101100101111011110101100"
  },
  "Mi malignidad, quedan 9 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_9_subditos_dc33.m4a",
   "ms": 2577,
   "boca": "1111011110111100000011110111101100101011110111101100"
  },
  "Mi malignidad, quedan 10 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_10_subditos_b078.m4a",
   "ms": 2577,
   "boca": "1111011110111100000011110111011101101111011110101100"
  },
  "Mi malignidad, quedan 11 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_11_subditos_4da9.m4a",
   "ms": 2601,
   "boca": "11110111101111000000111101101111001001001111011101100"
  },
  "Mi malignidad, quedan 12 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_12_subditos_b73a.m4a",
   "ms": 2624,
   "boca": "11110111101111000000111101101111001101011110111100100"
  },
  "Mi malignidad, quedan 13 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_13_subditos_4537.m4a",
   "ms": 2647,
   "boca": "11110111101111000000111100111101110100100111101110110"
  },
  "Mi malignidad, quedan 14 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_14_subditos_4556.m4a",
   "ms": 2763,
   "boca": "11110111101111000000111101101111011100101111011110101100"
  },
  "Mi malignidad, quedan 15 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_15_subditos_befa.m4a",
   "ms": 2694,
   "boca": "111101111011110000001111001110111101101110111101110100"
  },
  "Mi malignidad, quedan 16 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_16_subditos_8058.m4a",
   "ms": 2763,
   "boca": "11110111101111000000111101101111011101101011110111101100"
  },
  "Mi malignidad, quedan 17 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_17_subditos_988a.m4a",
   "ms": 2879,
   "boca": "1111011110111100000011110111101101111001101001111011101100"
  },
  "Mi malignidad, quedan 18 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_18_subditos_8afb.m4a",
   "ms": 2810,
   "boca": "111101111011110000001111011110111101101011001111011101100"
  },
  "Mi malignidad, quedan 19 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_19_subditos_d0f8.m4a",
   "ms": 2833,
   "boca": "111101111011110000001111011011110111101001010111101100100"
  },
  "Mi señor, lo prometí yo en vuestro nombre. Campaña": {
   "a": "assets/audio/goblin_mi_senor_lo_prometi_yo_8ac0.m4a",
   "ms": 3715,
   "boca": "111101111010000001111011110111101110111100000000000000000000000000110110000"
  },
  "Mi malignidad, lo firmasteis. Sin leerlo, como todo": {
   "a": "assets/audio/goblin_mi_malignidad_lo_firmasteis_sin_1575.m4a",
   "ms": 4319,
   "boca": "111101111011110000001111011110110000000000000000000000000111101111010000000011110110100"
  },
  "Mi señor, ¿y «res»? Lo pregunto por el registro": {
   "a": "assets/audio/goblin_mi_senor_y_res_lo_7cce.m4a",
   "ms": 3854,
   "boca": "111101111010000011110000111100000000000000000000000111101111011110111011000100"
  },
  "Mi malignidad, arrasar aldeas baja la recaudación": {
   "a": "assets/audio/goblin_mi_malignidad_arrasar_aldeas_baja_9a41.m4a",
   "ms": 2670,
   "boca": "111101111011110000011110011110111101101111001110011000"
  },
  "Mi señor, lo llamaremos «incidente bovino»": {
   "a": "assets/audio/goblin_mi_senor_lo_llamaremos_incidente_8dd7.m4a",
   "ms": 2577,
   "boca": "1111011110100000011110111101100000110111101111010000"
  },
  "Mi señor, desde que tienen gremio. Y abogado": {
   "a": "assets/audio/goblin_mi_senor_desde_que_tienen_1f4d.m4a",
   "ms": 3460,
   "boca": "1111011110100000001101110111101110000000000000000000000001111011110100"
  },
  "Mi malignidad, desde que aprendieron a escribir": {
   "a": "assets/audio/goblin_mi_malignidad_desde_que_aprendieron_3a9a.m4a",
   "ms": 2299,
   "boca": "1111011110111100000001111011110111101110010100"
  },
  "Vuestra Oscuridad, al menos no piden de comer": {
   "a": "assets/audio/goblin_vuestra_oscuridad_al_menos_no_af05.m4a",
   "ms": 2438,
   "boca": "0111011110011110110000011110111101101111010100000"
  },
  "Mi señor, las sombras no saben sellar. Se probó": {
   "a": "assets/audio/goblin_mi_senor_las_sombras_no_e73d.m4a",
   "ms": 3738,
   "boca": "111101111010000001111011110111101111010111000000000000000000000001111011110"
  },
  "Mi malignidad, las sombras al menos no cobran": {
   "a": "assets/audio/goblin_mi_malignidad_las_sombras_al_0dd6.m4a",
   "ms": 2461,
   "boca": "11110111101111000000111101111011110111101011110000"
  },
  "Mi malignidad, solo la usé de metrónomo": {
   "a": "assets/audio/goblin_mi_malignidad_solo_la_use_0bcb.m4a",
   "ms": 2229,
   "boca": "111101110011110000000111101111011110011000000"
  },
  "Mi señor, la limpié yo. Tenía… restos": {
   "a": "assets/audio/goblin_mi_senor_la_limpie_yo_d89e.m4a",
   "ms": 3529,
   "boca": "11110111101000000111100111101000000000000000000000111101000001111011000"
  },
  "Mi señor, y más caras. Mucho más caras": {
   "a": "assets/audio/goblin_mi_senor_y_mas_caras_6f1c.m4a",
   "ms": 3553,
   "boca": "111101111010000011110111101100000000000000000000000011110111100111100000"
  },
  "Mi malignidad, una guerra antes de votar siempre ayuda": {
   "a": "assets/audio/goblin_mi_malignidad_una_guerra_antes_7033.m4a",
   "ms": 2902,
   "boca": "11110111101111000001111011110111100111101111011101101101000"
  },
  "Mi señor, los de lindes son cuatro de cada diez": {
   "a": "assets/audio/goblin_mi_senor_los_de_lindes_64c0.m4a",
   "ms": 2485,
   "boca": "11110111101000000111101111011110011011110111010000"
  },
  "Mi malignidad, el linde es el terror del campo": {
   "a": "assets/audio/goblin_mi_malignidad_el_linde_es_9cda.m4a",
   "ms": 2438,
   "boca": "1111011110111100000111101111011101111001101100000"
  },
  "Mi señor, cada linde paga tasa. Dejadlos reñir": {
   "a": "assets/audio/goblin_mi_senor_cada_linde_paga_c297.m4a",
   "ms": 3738,
   "boca": "111101111010000001111011110111101100000000000000000000000001111011110100000"
  },
  "Mi señor, paciencia. Las elecciones ya llegan": {
   "a": "assets/audio/goblin_mi_senor_paciencia_las_elecciones_6d56.m4a",
   "ms": 3529,
   "boca": "11110111101000001100111011000000000000000000001111011001111011101111000"
  },
  "Mi malignidad, hay lista de espera. Va despacio": {
   "a": "assets/audio/goblin_mi_malignidad_hay_lista_de_5251.m4a",
   "ms": 3599,
   "boca": "111101111011110000011110110111100110100000000000000000000001111001100100"
  },
  "Mi señor, despacio vienen. Quedan 2": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_680f.m4a",
   "ms": 3274,
   "boca": "111101111010000000110110111101000000000000000000000000111101110000"
  },
  "Mi señor, despacio vienen. Quedan 3": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_50e3.m4a",
   "ms": 3274,
   "boca": "111101111010000000110110111101000000000000000000000000111101110000"
  },
  "Mi señor, despacio vienen. Quedan 4": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_2774.m4a",
   "ms": 3344,
   "boca": "1111011110100000001101101111010000000000000000000000001111001110100"
  },
  "Mi señor, despacio vienen. Quedan 5": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_17cc.m4a",
   "ms": 3320,
   "boca": "1111011110100000001101101111010000000000000000000000001111001100110"
  },
  "Mi señor, despacio vienen. Quedan 6": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_82af.m4a",
   "ms": 3344,
   "boca": "1111011110100000001101101111010000000000000000000000001111011110000"
  },
  "Mi señor, despacio vienen. Quedan 7": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_8d8e.m4a",
   "ms": 3320,
   "boca": "1111011110100000001101101111010000000000000000000000001111011110100"
  },
  "Mi señor, despacio vienen. Quedan 8": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_63b2.m4a",
   "ms": 3297,
   "boca": "111101111010000000110110111101000000000000000000000000111101110100"
  },
  "Mi señor, despacio vienen. Quedan 9": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_749c.m4a",
   "ms": 3274,
   "boca": "111101111010000000110110111101000000000000000000000000111101110100"
  },
  "Mi señor, despacio vienen. Quedan 10": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_8dc9.m4a",
   "ms": 3251,
   "boca": "111101111010000000110110111101000000000000000000000000111101111000"
  },
  "Mi señor, despacio vienen. Quedan 11": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_10a0.m4a",
   "ms": 3320,
   "boca": "1111011110100000001101101111010000000000000000000000001111011000100"
  },
  "Mi señor, despacio vienen. Quedan 12": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_a397.m4a",
   "ms": 3320,
   "boca": "1111011110100000001101101111010000000000000000000000001111011100100"
  },
  "Mi señor, despacio vienen. Quedan 13": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_4c39.m4a",
   "ms": 3297,
   "boca": "111101111010000000110110111101000000000000000000000000111101110000"
  },
  "Mi señor, despacio vienen. Quedan 14": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_cf9a.m4a",
   "ms": 3483,
   "boca": "1111011110100000001101101111010000000000000000000000001111011011100100"
  },
  "Mi señor, despacio vienen. Quedan 15": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_9753.m4a",
   "ms": 3390,
   "boca": "11110111101000000011011011110100000000000000000000000011110011100100"
  },
  "Mi señor, despacio vienen. Quedan 16": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_d877.m4a",
   "ms": 3437,
   "boca": "111101111010000000110110111101000000000000000000000001111011011110000"
  },
  "Mi señor, despacio vienen. Quedan 17": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_4ca9.m4a",
   "ms": 3483,
   "boca": "1111011110100000001101101111010000000000000000000000001111011011110010"
  },
  "Mi señor, despacio vienen. Quedan 18": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_77ef.m4a",
   "ms": 3483,
   "boca": "1111011110100000001101101111010000000000000000000000001111011011101110"
  },
  "Mi señor, despacio vienen. Quedan 19": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_9aba.m4a",
   "ms": 3483,
   "boca": "1111011110100000001101101111010000000000000000000000001111011011110100"
  },
  "Mi malignidad, les pongo una marcha lenta": {
   "a": "assets/audio/goblin_mi_malignidad_les_pongo_una_71c7.m4a",
   "ms": 2299,
   "boca": "1111011110111100000011101111011110100110000000"
  },
  "Mi señor, quedan 2": {
   "a": "assets/audio/goblin_mi_senor_quedan_2_ade4.m4a",
   "ms": 1416,
   "boca": "11110111101000000111101110000"
  },
  "Mi señor, quedan 3": {
   "a": "assets/audio/goblin_mi_senor_quedan_3_dbce.m4a",
   "ms": 1416,
   "boca": "11110111101000000111101110000"
  },
  "Mi señor, quedan 4": {
   "a": "assets/audio/goblin_mi_senor_quedan_4_38f6.m4a",
   "ms": 1463,
   "boca": "111101111010000001111001110100"
  },
  "Mi señor, quedan 5": {
   "a": "assets/audio/goblin_mi_senor_quedan_5_f8ed.m4a",
   "ms": 1463,
   "boca": "111101111010000001111001100100"
  },
  "Mi señor, quedan 6": {
   "a": "assets/audio/goblin_mi_senor_quedan_6_4068.m4a",
   "ms": 1463,
   "boca": "111101111010000001111011110000"
  },
  "Mi señor, quedan 7": {
   "a": "assets/audio/goblin_mi_senor_quedan_7_ea1a.m4a",
   "ms": 1463,
   "boca": "111101111010000001111011110100"
  },
  "Mi señor, quedan 8": {
   "a": "assets/audio/goblin_mi_senor_quedan_8_3ce4.m4a",
   "ms": 1440,
   "boca": "11110111101000000111101010100"
  },
  "Mi señor, quedan 9": {
   "a": "assets/audio/goblin_mi_senor_quedan_9_4b81.m4a",
   "ms": 1416,
   "boca": "11110111101000000111101110100"
  },
  "Mi señor, quedan 10": {
   "a": "assets/audio/goblin_mi_senor_quedan_10_f48c.m4a",
   "ms": 1393,
   "boca": "1111011110100000011110111100"
  },
  "Mi señor, quedan 11": {
   "a": "assets/audio/goblin_mi_senor_quedan_11_6354.m4a",
   "ms": 1463,
   "boca": "111101111010000001111011000100"
  },
  "Mi señor, quedan 12": {
   "a": "assets/audio/goblin_mi_senor_quedan_12_b8ed.m4a",
   "ms": 1463,
   "boca": "111101111010000001111011100100"
  },
  "Mi señor, quedan 13": {
   "a": "assets/audio/goblin_mi_senor_quedan_13_42a2.m4a",
   "ms": 1440,
   "boca": "11110111101000000111101110010"
  },
  "Mi señor, quedan 14": {
   "a": "assets/audio/goblin_mi_senor_quedan_14_cd44.m4a",
   "ms": 1602,
   "boca": "111101111010000001111011011101100"
  },
  "Mi señor, quedan 15": {
   "a": "assets/audio/goblin_mi_senor_quedan_15_58ea.m4a",
   "ms": 1532,
   "boca": "1111011110100000011110011100100"
  },
  "Mi señor, quedan 16": {
   "a": "assets/audio/goblin_mi_senor_quedan_16_902f.m4a",
   "ms": 1625,
   "boca": "111101111010000001111011011110000"
  },
  "Mi señor, quedan 17": {
   "a": "assets/audio/goblin_mi_senor_quedan_17_2437.m4a",
   "ms": 1625,
   "boca": "111101111010000001111011011110000"
  },
  "Mi señor, quedan 18": {
   "a": "assets/audio/goblin_mi_senor_quedan_18_37e6.m4a",
   "ms": 1625,
   "boca": "111101111010000001111011011100100"
  },
  "Mi señor, quedan 19": {
   "a": "assets/audio/goblin_mi_senor_quedan_19_5da0.m4a",
   "ms": 1625,
   "boca": "111101111010000001111011011110100"
  },
  "Mi malignidad, 2. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_2_los_he_ae0a.m4a",
   "ms": 2601,
   "boca": "11110111101111000000011110111100111101111010110000000"
  },
  "Mi malignidad, 3. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_3_los_he_b977.m4a",
   "ms": 2601,
   "boca": "11110111101111000000111011110101111011110101100000000"
  },
  "Mi malignidad, 4. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_4_los_he_905e.m4a",
   "ms": 2717,
   "boca": "1111011110111100000011110101111011110111101101100000000"
  },
  "Mi malignidad, 5. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_5_los_he_90ef.m4a",
   "ms": 2717,
   "boca": "1111011110111100000001110110111100111101111010110000000"
  },
  "Mi malignidad, 6. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_6_los_he_bed2.m4a",
   "ms": 2624,
   "boca": "11110111101111000000011110011110111011110110010000000"
  },
  "Mi malignidad, 7. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_7_los_he_075c.m4a",
   "ms": 2717,
   "boca": "1111011110111100000001110111101111011110101110110000000"
  },
  "Mi malignidad, 8. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_8_los_he_d8e5.m4a",
   "ms": 2670,
   "boca": "111101111011110000011110111101110111101111010110000000"
  },
  "Mi malignidad, 9. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_9_los_he_261a.m4a",
   "ms": 2717,
   "boca": "1111011110111100000011110100111100111101111010110000000"
  },
  "Mi malignidad, 10. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_10_los_he_a0a7.m4a",
   "ms": 2624,
   "boca": "11110111101111000000011101111010111101111010110010000"
  },
  "Mi malignidad, 11. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_11_los_he_214c.m4a",
   "ms": 2717,
   "boca": "1111011110111100000111101101111011110111101101100000000"
  },
  "Mi malignidad, 12. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_12_los_he_561a.m4a",
   "ms": 2786,
   "boca": "11110111101111000000011011101111011110111101110110010000"
  },
  "Mi malignidad, 13. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_13_los_he_d684.m4a",
   "ms": 2694,
   "boca": "111101111011110000001110110111100111101111010110000000"
  },
  "Mi malignidad, 14. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_14_los_he_b8a3.m4a",
   "ms": 2902,
   "boca": "11110111101111000000111100011001111001111011110101000000000"
  },
  "Mi malignidad, 15. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_15_los_he_724e.m4a",
   "ms": 2717,
   "boca": "1111011110111100000011100111101111010111101110100000000"
  },
  "Mi malignidad, 16. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_16_los_he_86eb.m4a",
   "ms": 2926,
   "boca": "11110111101111000000011011110001111010111101111000100000000"
  },
  "Mi malignidad, 17. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_17_los_he_2bbf.m4a",
   "ms": 2995,
   "boca": "111101111011110000000111101101100111101111011110110110000000"
  },
  "Mi malignidad, 18. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_18_los_he_84ca.m4a",
   "ms": 2995,
   "boca": "111101111011110000000110111101100111101111011110110110000000"
  },
  "Mi malignidad, 19. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_19_los_he_42ff.m4a",
   "ms": 3019,
   "boca": "1111011110111100000001101111011001111010110111101110100000000"
  },
  "Mi señor, aún quedan 2. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_2_bce2.m4a",
   "ms": 3251,
   "boca": "111101111010000011110011110111000000000000000000000000111101101100"
  },
  "Mi señor, aún quedan 3. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_3_ce5e.m4a",
   "ms": 3320,
   "boca": "1111011110100000111100111100111000000000000000000000000111101101100"
  },
  "Mi señor, aún quedan 4. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_4_f3fe.m4a",
   "ms": 3251,
   "boca": "111101111010000011110011110111000000000000000000000000111101111000"
  },
  "Mi señor, aún quedan 5. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_5_3f6a.m4a",
   "ms": 3297,
   "boca": "111101111010000011110011110011101000000000000000000000011110110110"
  },
  "Mi señor, aún quedan 6. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_6_c0f6.m4a",
   "ms": 3320,
   "boca": "1111011110100000111100111101111000000000000000000000000111101101100"
  },
  "Mi señor, aún quedan 7. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_7_00ab.m4a",
   "ms": 3251,
   "boca": "111101111010000011110011110111000000000000000000000000111101101100"
  },
  "Mi señor, aún quedan 8. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_8_beb7.m4a",
   "ms": 3274,
   "boca": "111101111010000011110011110100010000000000000000000000111101110100"
  },
  "Mi señor, aún quedan 9. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_9_d239.m4a",
   "ms": 3204,
   "boca": "11110111101000001111001111011000000000000000000000000111101111000"
  },
  "Mi señor, aún quedan 10. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_10_cb03.m4a",
   "ms": 3181,
   "boca": "1111011110100000111100111101110000000000000000000000111101110100"
  },
  "Mi señor, aún quedan 11. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_11_9993.m4a",
   "ms": 3297,
   "boca": "111101111010000011110011110110001000000000000000000000011110110100"
  },
  "Mi señor, aún quedan 12. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_12_5e94.m4a",
   "ms": 3297,
   "boca": "111101111010000011110111101111001000000000000000000000011110110110"
  },
  "Mi señor, aún quedan 13. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_13_7931.m4a",
   "ms": 3320,
   "boca": "1111011110100000111100111100111000000000000000000000000111101110100"
  },
  "Mi señor, aún quedan 14. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_14_8ef3.m4a",
   "ms": 3437,
   "boca": "111101111010000011110011110010110001000000000000000000000111101110100"
  },
  "Mi señor, aún quedan 15. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_15_3320.m4a",
   "ms": 3344,
   "boca": "1111011110100000111100111100111001000000000000000000000011110110110"
  },
  "Mi señor, aún quedan 16. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_16_b7ed.m4a",
   "ms": 3483,
   "boca": "1111011110100000111100111101101111000000000000000000000000011110110100"
  },
  "Mi señor, aún quedan 17. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_17_a56c.m4a",
   "ms": 3437,
   "boca": "111101111010000011110011110110111100000000000000000000000011110110100"
  },
  "Mi señor, aún quedan 18. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_18_2974.m4a",
   "ms": 3460,
   "boca": "1111011110100000111100111101111000010000000000000000000000111101101100"
  },
  "Mi señor, aún quedan 19. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_19_f614.m4a",
   "ms": 3437,
   "boca": "111101111010000011110011110110111100000000000000000000000011110110100"
  },
  "Vuestra Oscuridad, 2 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_2_mas_y_f05f.m4a",
   "ms": 2183,
   "boca": "01110111100111101100000001111011001101111000"
  },
  "Vuestra Oscuridad, 3 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_3_mas_y_fcac.m4a",
   "ms": 2159,
   "boca": "01110111100111101100000011101111011101111000"
  },
  "Vuestra Oscuridad, 4 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_4_mas_y_3413.m4a",
   "ms": 2206,
   "boca": "011101111001111011000000111101111011101111000"
  },
  "Vuestra Oscuridad, 5 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_5_mas_y_cbfc.m4a",
   "ms": 2252,
   "boca": "0111011110011110110000000111101111011001110000"
  },
  "Vuestra Oscuridad, 6 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_6_mas_y_f45e.m4a",
   "ms": 2229,
   "boca": "011101111001111011000000011110111001100111100"
  },
  "Vuestra Oscuridad, 7 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_7_mas_y_c458.m4a",
   "ms": 2252,
   "boca": "0111011110011110110000000111101111011101111000"
  },
  "Vuestra Oscuridad, 8 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_8_mas_y_edaa.m4a",
   "ms": 2159,
   "boca": "01110111100111101100000111101111011101111000"
  },
  "Vuestra Oscuridad, 9 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_9_mas_y_a51d.m4a",
   "ms": 2183,
   "boca": "01110111100111101100000011110111101100101000"
  },
  "Vuestra Oscuridad, 10 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_10_mas_y_5afd.m4a",
   "ms": 2206,
   "boca": "011101111001111011000000011101111011101111000"
  },
  "Vuestra Oscuridad, 11 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_11_mas_y_b4c7.m4a",
   "ms": 2206,
   "boca": "011101111001111011000001111011110011001110000"
  },
  "Vuestra Oscuridad, 12 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_12_mas_y_d11a.m4a",
   "ms": 2229,
   "boca": "011101111001111011000000011011110011101111000"
  },
  "Vuestra Oscuridad, 13 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_13_mas_y_3d5e.m4a",
   "ms": 2206,
   "boca": "011101111001111011000000111011110011001011000"
  },
  "Vuestra Oscuridad, 14 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_14_mas_y_d93c.m4a",
   "ms": 2276,
   "boca": "0111011110011110110000011011101111001101111000"
  },
  "Vuestra Oscuridad, 15 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_15_mas_y_d849.m4a",
   "ms": 2206,
   "boca": "011101111001111011000000111011110011101011000"
  },
  "Vuestra Oscuridad, 16 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_16_mas_y_3d4e.m4a",
   "ms": 2438,
   "boca": "0111011110011110110000000110111101011101110101100"
  },
  "Vuestra Oscuridad, 17 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_17_mas_y_8719.m4a",
   "ms": 2438,
   "boca": "0111011110011110110000000110111101111010110111100"
  },
  "Vuestra Oscuridad, 18 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_18_mas_y_3c38.m4a",
   "ms": 2438,
   "boca": "0111011110011110110000000110111011110101110111000"
  },
  "Vuestra Oscuridad, 19 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_19_mas_y_23fc.m4a",
   "ms": 2415,
   "boca": "0111011110011110110000000110111101111001100111000"
  },
  "Mi señor, quedan 2. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_2_la_b28f.m4a",
   "ms": 3738,
   "boca": "111101111010000001111011100000000000000000000000111011110111101011001110100"
  },
  "Mi señor, quedan 3. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_3_la_25b8.m4a",
   "ms": 3738,
   "boca": "111101111010000001111011100000000000000000000000111011110111101011001110100"
  },
  "Mi señor, quedan 4. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_4_la_6285.m4a",
   "ms": 3785,
   "boca": "1111011110100000011110011101000000000000000000000111011110111101011001110100"
  },
  "Mi señor, quedan 5. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_5_la_6e88.m4a",
   "ms": 3762,
   "boca": "1111011110100000011110011001000000000000000000000111011110111100111011110100"
  },
  "Mi señor, quedan 6. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_6_la_e9b9.m4a",
   "ms": 3785,
   "boca": "1111011110100000011110111100000000000000000000000111011110111101011001110100"
  },
  "Mi señor, quedan 7. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_7_la_bccb.m4a",
   "ms": 3715,
   "boca": "111101111010000001111011110100000000000000000000111011110111101011011110100"
  },
  "Mi señor, quedan 8. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_8_la_8f17.m4a",
   "ms": 3738,
   "boca": "111101111010000001111010101000000000000000000000011011110111101011001110100"
  },
  "Mi señor, quedan 9. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_9_la_4150.m4a",
   "ms": 3715,
   "boca": "111101111010000001111011101000000000000000000000111011110111100111011110100"
  },
  "Mi señor, quedan 10. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_10_la_4e12.m4a",
   "ms": 3669,
   "boca": "11110111101000000111101110000000000000000000000111011110111101111011110100"
  },
  "Mi señor, quedan 11. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_11_la_7455.m4a",
   "ms": 3762,
   "boca": "1111011110100000011110110001000000000000000000000111011110111100111011110100"
  },
  "Mi señor, quedan 12. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_12_la_6a46.m4a",
   "ms": 3762,
   "boca": "1111011110100000011110111001000000000000000000000111011110111100111011110000"
  },
  "Mi señor, quedan 13. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_13_la_c39c.m4a",
   "ms": 3738,
   "boca": "111101111010000001111011100100000000000000000000111011110111101011001110100"
  },
  "Mi señor, quedan 14. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_14_la_93a0.m4a",
   "ms": 3901,
   "boca": "1111011110100000011110110111011000000000000000000000111011110111100111011110000"
  },
  "Mi señor, quedan 15. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_15_la_0e11.m4a",
   "ms": 3808,
   "boca": "11110111101000000111100111001000000000000000000000111011110111100111011110000"
  },
  "Mi señor, quedan 16. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_16_la_ba27.m4a",
   "ms": 3947,
   "boca": "1111011110100000011110110111100000000000000000000000111011110111101011001110100"
  },
  "Mi señor, quedan 17. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_17_la_184d.m4a",
   "ms": 3901,
   "boca": "1111011110100000011110111101100000000000000000000000111011110111100111011110000"
  },
  "Mi señor, quedan 18. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_18_la_e40b.m4a",
   "ms": 3901,
   "boca": "1111011110100000011110110111001000000000000000000000111011110111100111011110000"
  },
  "Mi señor, quedan 19. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_19_la_6343.m4a",
   "ms": 3924,
   "boca": "1111011110100000011110110111101000000000000000000000111011110111100111011110000"
  },
  "Mi señor, solo 2. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_2_ya_f139.m4a",
   "ms": 3344,
   "boca": "1111011110100000001111011100000000000000000000000001111011110110100"
  },
  "Mi señor, solo 3. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_3_ya_bc6c.m4a",
   "ms": 3344,
   "boca": "1111011110100000001111011100000000000000000000000001111011110110100"
  },
  "Mi señor, solo 4. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_4_ya_2098.m4a",
   "ms": 3367,
   "boca": "11110111101000000011110111001000000000000000000000001111011110110000"
  },
  "Mi señor, solo 5. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_5_ya_ccb6.m4a",
   "ms": 3390,
   "boca": "11110111101000000011110011001000000000000000000000001111011110110000"
  },
  "Mi señor, solo 6. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_6_ya_fdc9.m4a",
   "ms": 3367,
   "boca": "11110111101000000011110111100000000000000000000000001111011100110000"
  },
  "Mi señor, solo 7. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_7_ya_d7fa.m4a",
   "ms": 3297,
   "boca": "111101111010000001111011110000000000000000000000001111011110010000"
  },
  "Mi señor, solo 8. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_8_ya_18d1.m4a",
   "ms": 3344,
   "boca": "1111011110100000001111011101000000000000000000000001111011110110000"
  },
  "Mi señor, solo 9. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_9_ya_2e8b.m4a",
   "ms": 3344,
   "boca": "1111011110100000001111011101000000000000000000000001111011110110000"
  },
  "Mi señor, solo 10. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_10_ya_df02.m4a",
   "ms": 3274,
   "boca": "111101111010000000111101110000000000000000000000001111011110110000"
  },
  "Mi señor, solo 11. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_11_ya_345d.m4a",
   "ms": 3344,
   "boca": "1111011110100000001111011100000000000000000000000001111011110110000"
  },
  "Mi señor, solo 12. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_12_ya_dac0.m4a",
   "ms": 3344,
   "boca": "1111011110100000011110111000000000000000000000000001111011110110000"
  },
  "Mi señor, solo 13. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_13_ya_b588.m4a",
   "ms": 3390,
   "boca": "11110111101000000011110111001000000000000000000000001111011110110000"
  },
  "Mi señor, solo 14. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_14_ya_2de1.m4a",
   "ms": 3460,
   "boca": "1111011110100000001111010111001000000000000000000000011110111100100000"
  },
  "Mi señor, solo 15. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_15_ya_677b.m4a",
   "ms": 3390,
   "boca": "11110111101000000111101011000000000000000000000000001111011110110000"
  },
  "Mi señor, solo 16. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_16_ya_bb74.m4a",
   "ms": 3553,
   "boca": "111101111010000000111101101111000000000000000000000000011110111101101000"
  },
  "Mi señor, solo 17. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_17_ya_7817.m4a",
   "ms": 3506,
   "boca": "11110111101000000011110111101100000000000000000000000011110111100100000"
  },
  "Mi señor, solo 18. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_18_ya_d832.m4a",
   "ms": 3553,
   "boca": "111101111010000000111101101110000000000000000000000000011110111100100000"
  },
  "Mi señor, solo 19. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_19_ya_9791.m4a",
   "ms": 3553,
   "boca": "111101111010000000111101101111000000000000000000000000011110111100100000"
  },
  "Mi malignidad, quedan 2. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_2_casi_ce7e.m4a",
   "ms": 3320,
   "boca": "1111011110111100000011110111000000000000000000000001111010011000000"
  },
  "Mi malignidad, quedan 3. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_3_casi_e45f.m4a",
   "ms": 3297,
   "boca": "111101111011110000001111011100000000000000000000000111101001100000"
  },
  "Mi malignidad, quedan 4. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_4_casi_af37.m4a",
   "ms": 3344,
   "boca": "1111011110111100000011110011101000000000000000000000111101001100000"
  },
  "Mi malignidad, quedan 5. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_5_casi_bd66.m4a",
   "ms": 3344,
   "boca": "1111011110111100000011110011001000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 6. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_6_casi_5fec.m4a",
   "ms": 3344,
   "boca": "1111011110111100000011110111100000000000000000000000111101001100000"
  },
  "Mi malignidad, quedan 7. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_7_casi_972b.m4a",
   "ms": 3297,
   "boca": "111101111011110000001111011110100000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 8. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_8_casi_993a.m4a",
   "ms": 3320,
   "boca": "1111011110111100000011110101110000000000000000000001111010011000000"
  },
  "Mi malignidad, quedan 9. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_9_casi_cf3e.m4a",
   "ms": 3297,
   "boca": "111101111011110000001111011101000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 10. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_10_casi_606d.m4a",
   "ms": 3228,
   "boca": "11110111101111000000111101110000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 11. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_11_casi_fc69.m4a",
   "ms": 3344,
   "boca": "1111011110111100000011110110010000000000000000000000111101011000000"
  },
  "Mi malignidad, quedan 12. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_12_casi_7a9b.m4a",
   "ms": 3344,
   "boca": "1111011110111100000011110111001000000000000000000000111101011000000"
  },
  "Mi malignidad, quedan 13. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_13_casi_b07d.m4a",
   "ms": 3320,
   "boca": "1111011110111100000011110111010000000000000000000001111010011000000"
  },
  "Mi malignidad, quedan 14. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_14_casi_8fc6.m4a",
   "ms": 3483,
   "boca": "1111011110111100000011110110111011000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 15. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_15_casi_fcac.m4a",
   "ms": 3390,
   "boca": "11110111101111000000111100111001000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 16. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_16_casi_9b84.m4a",
   "ms": 3506,
   "boca": "11110111101111000000111101111011000000000000000000000001111010011000000"
  },
  "Mi malignidad, quedan 17. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_17_casi_9479.m4a",
   "ms": 3483,
   "boca": "1111011110111100000011110111101100000000000000000000001111011011000000"
  },
  "Mi malignidad, quedan 18. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_18_casi_d9e7.m4a",
   "ms": 3483,
   "boca": "1111011110111100000011110110111001000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 19. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_19_casi_ae13.m4a",
   "ms": 3483,
   "boca": "1111011110111100000011110110111101000000000000000000000111101011100000"
  },
  "Mi señor, queda uno": {
   "a": "assets/audio/goblin_mi_senor_queda_uno_5788.m4a",
   "ms": 1324,
   "boca": "111101111010000001111010000"
  },
  "Mi malignidad, el último. Lo juro por mi pluma": {
   "a": "assets/audio/goblin_mi_malignidad_el_ultimo_lo_71e2.m4a",
   "ms": 3506,
   "boca": "11110111101111000001111001110000000000000000000000111011110111101111000"
  },
  "Mi señor, ¿os gusta la música?": {
   "a": "assets/audio/goblin_mi_senor_os_gusta_la_5371.m4a",
   "ms": 1742,
   "boca": "11110111101000001110110111101110110"
  },
  "Mi malignidad, ¿os agrada esta pieza?": {
   "a": "assets/audio/goblin_mi_malignidad_os_agrada_esta_80b4.m4a",
   "ms": 1974,
   "boca": "1111011110111100000111101111010111100100"
  },
  "Vuestra Oscuridad, ¿va bien así la música?": {
   "a": "assets/audio/goblin_vuestra_oscuridad_va_bien_asi_2395.m4a",
   "ms": 2229,
   "boca": "011101111001111011000000011110111101111010100"
  },
  "Mi señor, ¿es de vuestro gusto? La he compuesto yo": {
   "a": "assets/audio/goblin_mi_senor_es_de_vuestro_1f10.m4a",
   "ms": 3553,
   "boca": "111101111010000011110111101110010000000000000000000001111011101101111000"
  },
  "A la corte no se la toca, mi señor. Aún.": {
   "a": "assets/audio/goblin_a_la_corte_no_se_1c81.m4a",
   "ms": 3019,
   "boca": "1110111101111011110010000111101110000000000000000000000111100"
  },
  "Mi señor, soy Tachón, vuestro escriba. Lo apunto todo por triplicado. Tocadme y os enseño lo que lleváis sentenciado hoy, y el archivo entero.": {
   "a": "assets/audio/goblin_mi_senor_soy_tachon_vuestro_b3ac.m4a",
   "ms": 9334,
   "boca": "1111011110100000011110111101000001111011011110000000000000000000000111101101111011110111010111100000000000000000000001111011110111101111011011110111101110111101110000001111010111100011000"
  },
  "Mi malignidad, soy el tesorero. Cuento las monedas y sufro con cada una. Tocadme para ver lo que ha salido hoy del arca.": {
   "a": "assets/audio/goblin_mi_malignidad_soy_el_tesorero_24c5.m4a",
   "ms": 7779,
   "boca": "111101111011110000001111011110111100000000000000000000000111101111011110111101011011011110010000000000000000000000011110110111011110011101111011110011000100"
  },
  "Vuestra Oscuridad, soy el político. Sé quién os quiere y quién os la tiene guardada. Tocadme para ver cómo anda la corte.": {
   "a": "assets/audio/goblin_vuestra_oscuridad_soy_el_politico_c244.m4a",
   "ms": 7663,
   "boca": "0111011110011110110000001111010111010010000000000000000000000011001111001111001111011001111010110100000000000000000000001111011011110100111101111011000000"
  },
  "Mi tenebroso señor, soy el músico. Toco mientras gobernáis. Si os canso, tocadme y me callo. Si me echáis de menos, otra vez.": {
   "a": "assets/audio/goblin_mi_tenebroso_senor_soy_el_315e.m4a",
   "ms": 9892,
   "boca": "111101111011011110111100000001111011110101100000000000000000000011011110111011110111000000000000000000000000011110011110100000111100111100110000000000000000000000000011110011110111100000001111011000"
  },
  "Mi señor, esta semana lo habéis concedido casi todo. La cola ya entra con la bolsa abierta. Probad a decir que no: es gratis y no mancha.": {
   "a": "assets/audio/goblin_mi_senor_esta_semana_lo_753f.m4a",
   "ms": 8940,
   "boca": "11110111101000001111011110111101111011101111001111011100000000000000000000000011110111101111011110111101101110010000000000000000000000111101110111011110000000111101011110111000100"
  },
  "Mi señor, casi todo ha sido «concedido». He gastado el sello. Literalmente: ya no tiene letras. Un «no» de vez en cuando, por variar.": {
   "a": "assets/audio/goblin_mi_senor_casi_todo_ha_5349.m4a",
   "ms": 10960,
   "boca": "1111011110100000011110111101111011000000011011110100000000000000000000011110011110111101100000000000000000000001101111011110100000011110111101000000000000000000000000000111100000111100000000111101111011110000011110111000"
  },
  "Mi señor, un «no» de vez en cuando. Por variar": {
   "a": "assets/audio/goblin_mi_senor_un_no_de_cc91.m4a",
   "ms": 4064,
   "boca": "1111011110100000111100001111000000000111101101110100000000000000000000011110111100"
  },
  "Mi señor, el sello de conceder pide vacaciones": {
   "a": "assets/audio/goblin_mi_senor_el_sello_de_bb82.m4a",
   "ms": 2670,
   "boca": "111101111010000011110111100110111100111101110110000000"
  },
  "Mi señor, esta semana lo habéis denegado casi todo. Gasto más tinta en «no» que en el resto junto. Conceded algo de vez en cuando: alegra.": {
   "a": "assets/audio/goblin_mi_senor_esta_semana_lo_3d69.m4a",
   "ms": 9776,
   "boca": "1111011110100000111101111011110111101111011101111011010000000000000000000000011101111010111101000000111100000000111101111011011001000000000000000000000001111011110111101110111011110100001111000100"
  },
  "Mi señor, casi todo ha sido «denegado». La cola ya viene llorada de casa, para ahorrar tiempo. Algún «sí» suelto no os mataría.": {
   "a": "assets/audio/goblin_mi_senor_casi_todo_ha_c19c.m4a",
   "ms": 9381,
   "boca": "11110111101000000111100111101111010000001111011000000000000000000000001110111101111011110111100110010000001111011110011000000000000000000000000011110110000001110000001111011110111101111000"
  },
  "Mi señor, un «sí» de vez en cuando. Alegra mucho": {
   "a": "assets/audio/goblin_mi_senor_un_si_de_92ab.m4a",
   "ms": 4412,
   "boca": "11110111101000001111000000011110000000011110111101010000000000000000000001111011110010100"
  },
  "Mi señor, la cola ya ni pide. Solo suspira. Algún «sí»": {
   "a": "assets/audio/goblin_mi_senor_la_cola_ya_8d30.m4a",
   "ms": 5341,
   "boca": "11110111101000000111101111011011010000000000000000000000111101111011100000000000000000000011110110000001110"
  },
  "Mi señor, esta semana habéis fulminado a muchísimos. La cola viene con las botas ya quitadas, por ahorrar. Probad otro botón: hay cuatro.": {
   "a": "assets/audio/goblin_mi_senor_esta_semana_habeis_0bd9.m4a",
   "ms": 8940,
   "boca": "11110111101000001110111101111011101111011110101110000000000000000000000000001111011110110111100110110100011110000000011110111100000000000000000000011110111101111000000111011110100"
  },
  "Mi señor, demasiados rayos. Ya no apunto nombres: apunto «botas, par». Y me quedan pocas hojas. Probad a denegar, que no deja ceniza.": {
   "a": "assets/audio/goblin_mi_senor_demasiados_rayos_ya_c66e.m4a",
   "ms": 10588,
   "boca": "11110111101000000011110111101110000000000000000000000000001111001111011110000001101111010000111101000000001110000000000000000000001111011110110111101100000000000000000000000111101111011110000001111011110111000100"
  },
  "Mi señor, hay cuatro botones. Lo digo por el escriba": {
   "a": "assets/audio/goblin_mi_senor_hay_cuatro_botones_5532.m4a",
   "ms": 3831,
   "boca": "11110111101000001111011011110110000000000000000000000001111011101111010111100"
  },
  "Mi señor, el escriba ya solo apunta botas": {
   "a": "assets/audio/goblin_mi_senor_el_escriba_ya_4f19.m4a",
   "ms": 2531,
   "boca": "111101111010000011110011110111101111011110110110000"
  },
  "Mi señor, la mazmorra no es el único botón. Ni el más barato": {
   "a": "assets/audio/goblin_mi_senor_la_mazmorra_no_9d64.m4a",
   "ms": 4481,
   "boca": "111101111010000001111001111011110111101101110111000000000000000000000000111101111011110100"
  },
  "Mi señor, esta semana habéis roto más edictos de los que habéis cumplido. Y los firmáis vos. Leed bien el pergamino de la mañana.": {
   "a": "assets/audio/goblin_mi_senor_esta_semana_habeis_3461.m4a",
   "ms": 8220,
   "boca": "111101111010000011101111011110111101111011110111011101111011110101100111100000000000000000000011110111101101110000000000000000000000001111001111011110111101111000000"
  },
  "Mi señor, el edicto de hoy. Por si acaso": {
   "a": "assets/audio/goblin_mi_senor_el_edicto_de_2258.m4a",
   "ms": 3297,
   "boca": "111101111010000011110100111101000000000000000000000001111001111000"
  },
  "Mi señor, el edicto. Lo firmasteis vos, os recuerdo": {
   "a": "assets/audio/goblin_mi_senor_el_edicto_lo_d4b3.m4a",
   "ms": 4226,
   "boca": "1111011110100000111101001100000000000000000000011101111010111001110000001111001110100"
  },
  "Mi señor, las sentencias van bien: de todo un poco, como en botica. Lo he apuntado por triplicado y las tres copias aplauden.": {
   "a": "assets/audio/goblin_mi_senor_las_sentencias_van_5bf5.m4a",
   "ms": 7709,
   "boca": "11110111101000000111101111011110111101000000101111010110110000011110111010010000000000000000000000111101101111011011011011011110111001110011110100111010000"
  },
  "Mi señor, buena semana: síes, noes, algún rayo y su poquito de mazmorra. Gobernáis como quien hace un cocido. Seguid así.": {
   "a": "assets/audio/goblin_mi_senor_buena_semana_sies_c9c0.m4a",
   "ms": 9056,
   "boca": "11110111101000000011110111101000000011110000000001111000000011110111101111001101011110001111000000000000000000000000111101110111101111011101101101000000000000000000000001111011110100"
  },
  "Mi malignidad, el arca va mal: concedéis mucho de lo que cuesta monedas. Ya pago a los guardias en botones. Denegad algún gasto, por piedad.": {
   "a": "assets/audio/goblin_mi_malignidad_el_arca_va_d6f7.m4a",
   "ms": 8986,
   "boca": "111101111011110000011110011110110000000111011110111101111011011011110101000000000000000000000000111101111010111101111001100000000000000000000000000011110111101111000100000111011110"
  },
  "Mi señor, el arca va mal: cada «concedido» que cuesta dinero es un agujero. Ya se le ve el fondo, y tiene telarañas. Denegad alguna paga.": {
   "a": "assets/audio/goblin_mi_senor_el_arca_va_ff7c.m4a",
   "ms": 9845,
   "boca": "11110111101000001111001111011100000000111100000011011110110000001101111011110111101111001101000000000000000000000001111011110101111000000111101011110000000000000000000000000000111101111011110110100"
  },
  "Mi señor, acordaos del tesorero: menos «sí» a lo que cuesta monedas": {
   "a": "assets/audio/goblin_mi_senor_acordaos_del_tesorero_ab30.m4a",
   "ms": 4481,
   "boca": "111101111010000011011110111101111011110000000111100000000011110000011110110110111101010000"
  },
  "Mi señor, el arca. Lo digo y me voy": {
   "a": "assets/audio/goblin_mi_senor_el_arca_lo_622e.m4a",
   "ms": 3088,
   "boca": "11110111101000001111010110000000000000000000011110111101111000"
  },
  "Mi malignidad, el arca va mal: fulmináis a los que pagan impuestos. La ceniza no tributa, lo he comprobado. Menos rayos, más contribuyentes.": {
   "a": "assets/audio/goblin_mi_malignidad_el_arca_va_a4a8.m4a",
   "ms": 9636,
   "boca": "1111011110111100000111100111101100000000111101111011010111100001000100000000000000000000000011101110111101111010000011110011110110000000000000000000000001111011110110000000111011110111100000000"
  },
  "Mi señor, el tesorero pide que no fulminéis a los que pagan impuestos": {
   "a": "assets/audio/goblin_mi_senor_el_tesorero_pide_0929.m4a",
   "ms": 3529,
   "boca": "11110111101000001110111101110111100111011110111011100111101000110010000"
  },
  "Mi malignidad, el arca va de maravilla: no ha salido ni una moneda. Me he comprado un candado nuevo. Con mis monedas, claro.": {
   "a": "assets/audio/goblin_mi_malignidad_el_arca_va_6178.m4a",
   "ms": 8243,
   "boca": "111101111011110000011110011110111101111000011110111101111011110000000000000000000000000001111011110111101111011110100000000000000000000000011110111101100000000111100"
  },
  "Mi señor, el arca va bien. He contado las monedas once veces y salen todas. Seguid así: algún «sí» y algún «no».": {
   "a": "assets/audio/goblin_mi_senor_el_arca_va_4cae.m4a",
   "ms": 8708,
   "boca": "1111011110100000111101011110110000000000000000000000011110111101111011110111011110111101111000111000000000000000000000000011110111101100000111101100000111100001111011110001100"
  },
  "Mi malignidad, el arca va bien. Hasta me sobra para una vela más. No la encenderé, pero me gusta saberlo.": {
   "a": "assets/audio/goblin_mi_malignidad_el_arca_va_116d.m4a",
   "ms": 7430,
   "boca": "11110111101111000001111010111101100000000000000000000001110111101111011110111101111000000000000000000000000011110111101111000000011110111011110100100"
  },
  "Mi señor, los aldeanos están que trinan: rayo o mazmorra a casi todos los suyos. Ya ensayan pancartas. Dadles algún «sí».": {
   "a": "assets/audio/goblin_mi_senor_los_aldeanos_estan_81ff.m4a",
   "ms": 8800,
   "boca": "111101111010000001111011110111101110101111000000111101111010111101101111001111011110011000000000000000000000001111011110111101110110000000000000000000000001111011110110000111100"
  },
  "Mi señor, los orcos están que trinan: rayo o mazmorra a casi todos los suyos. Ya ensayan pancartas. Dadles algún «sí».": {
   "a": "assets/audio/goblin_mi_senor_los_orcos_estan_4228.m4a",
   "ms": 8708,
   "boca": "1111011110100000011110101111011110101111000000011110111100111101100111101111011110001000000000000000000000000111101111011101110110000000000000000000000001111011110110000011100"
  },
  "Mi señor, los esqueletos están que trinan: rayo o mazmorra a casi todos los suyos. Ya ensayan pancartas. Dadles algún «sí».": {
   "a": "assets/audio/goblin_mi_senor_los_esqueletos_estan_44bf.m4a",
   "ms": 8870,
   "boca": "1111011110100000011110101110111101110111101100000011110111101011110110111100111101111001100000000000000000000000111101111011100111011000000000000000000000001111011110110000011110"
  },
  "Mi señor, las brujas están que trinan: rayo o mazmorra a casi todos los suyos. Ya ensayan pancartas. Dadles algún «sí».": {
   "a": "assets/audio/goblin_mi_senor_las_brujas_estan_ed86.m4a",
   "ms": 8708,
   "boca": "1111011110100000011110111101101111011110100000011110111101011110101111001111011110111000000000000000000000000111101111011101110010000000000000000000000001111011110110000011100"
  },
  "Mi señor, los aldeanos siguen mirándoos mal. Un «sí» les vendría bien": {
   "a": "assets/audio/goblin_mi_senor_los_aldeanos_siguen_cd85.m4a",
   "ms": 5294,
   "boca": "1111011110100000011110111101111011110111101111000000000000000000000001111000000111100000011110111101111000"
  },
  "Mi señor, los orcos siguen mirándoos mal. Un «sí» les vendría bien": {
   "a": "assets/audio/goblin_mi_senor_los_orcos_siguen_897c.m4a",
   "ms": 5201,
   "boca": "111101111010000001111010111101111011110111011000000000000000000000001110000001111000000111101111011110000"
  },
  "Mi señor, los esqueletos siguen mirándoos mal. Un «sí» les vendría bien": {
   "a": "assets/audio/goblin_mi_senor_los_esqueletos_siguen_3271.m4a",
   "ms": 5387,
   "boca": "111101111010000001111010111011110111101111011011100000000000000000000001111000000111100000111101111011110000"
  },
  "Mi señor, las brujas siguen mirándoos mal. Un «sí» les vendría bien": {
   "a": "assets/audio/goblin_mi_senor_las_brujas_siguen_1331.m4a",
   "ms": 5178,
   "boca": "11110111101000000111101111011110111101111011100000000000000000000001111000001111000000111101111011110000"
  },
  "Mi señor, cuidado con los aldeanos. Ya tienen pancartas": {
   "a": "assets/audio/goblin_mi_senor_cuidado_con_los_fd7c.m4a",
   "ms": 4133,
   "boca": "11110111101000000111101101111011110000000000000000000000000001111011101101100010000"
  },
  "Mi señor, cuidado con los orcos. Ya tienen pancartas": {
   "a": "assets/audio/goblin_mi_senor_cuidado_con_los_8412.m4a",
   "ms": 4040,
   "boca": "111101111010000001111011011110110011000000000000000000000001101111001101100110000"
  },
  "Mi señor, cuidado con los esqueletos. Ya tienen pancartas": {
   "a": "assets/audio/goblin_mi_senor_cuidado_con_los_60dc.m4a",
   "ms": 4156,
   "boca": "111101111010000001111011110111101110010000000000000000000000001101111011101100100000"
  },
  "Mi señor, cuidado con las brujas. Ya tienen pancartas": {
   "a": "assets/audio/goblin_mi_senor_cuidado_con_las_0b5f.m4a",
   "ms": 4064,
   "boca": "1111011110100000011110110111101110110000000000000000000000001101111011101100100000"
  },
  "Vuestra Oscuridad, a los aldeanos les habéis dicho que no a todo. Ya votan en contra por costumbre. Concededles algo pequeño.": {
   "a": "assets/audio/goblin_vuestra_oscuridad_a_los_aldeanos_f62c.m4a",
   "ms": 8034,
   "boca": "01110111100111101100000111101111011110111101110110110111100110000000000000000000000000111101111001111001101001100000000000000000000000001111011110111101110100000"
  },
  "Vuestra Oscuridad, a los orcos les habéis dicho que no a todo. Ya votan en contra por costumbre. Concededles algo pequeño.": {
   "a": "assets/audio/goblin_vuestra_oscuridad_a_los_orcos_f197.m4a",
   "ms": 7848,
   "boca": "0111011110011110110000011110111101111011110110110011110110000000000000000000000000011110111101111001101001100000000000000000000000001110111101111011010100000"
  },
  "Vuestra Oscuridad, a los esqueletos les habéis dicho que no a todo. Ya votan en contra por costumbre. Concededles algo pequeño.": {
   "a": "assets/audio/goblin_vuestra_oscuridad_a_los_esqueletos_9791.m4a",
   "ms": 8057,
   "boca": "011101111001111011000001111011101110110111101110111100111100110000000000000000000000000111101111011110111011011000000000000000000000000011101111011110110101100000"
  },
  "Vuestra Oscuridad, a las brujas les habéis dicho que no a todo. Ya votan en contra por costumbre. Concededles algo pequeño.": {
   "a": "assets/audio/goblin_vuestra_oscuridad_a_las_brujas_fa36.m4a",
   "ms": 7848,
   "boca": "0111011110011110110000011110111101111011110011110011110011010000000000000000000000011110111101111011101101110000000000000000000000001110111101111011010110000"
  },
  "Mi señor, a los aldeanos no les vendría mal algún «sí»": {
   "a": "assets/audio/goblin_mi_senor_a_los_aldeanos_fc5e.m4a",
   "ms": 3065,
   "boca": "11110111101000001111011110111101111011110111101100100000000100"
  },
  "Mi señor, a los orcos no les vendría mal algún «sí»": {
   "a": "assets/audio/goblin_mi_senor_a_los_orcos_5610.m4a",
   "ms": 2972,
   "boca": "111101111010000011110111011011110011110111101101000000001100"
  },
  "Mi señor, a los esqueletos no les vendría mal algún «sí»": {
   "a": "assets/audio/goblin_mi_senor_a_los_esqueletos_9251.m4a",
   "ms": 3135,
   "boca": "111101111010000011110111011101101111011110111101101100000000100"
  },
  "Mi señor, a las brujas no les vendría mal algún «sí»": {
   "a": "assets/audio/goblin_mi_senor_a_las_brujas_37b3.m4a",
   "ms": 2949,
   "boca": "11110111101000001111001111011110101111011110110110000000110"
  },
  "Mi señor, a los aldeanos se lo concedéis todo y los demás pueblos tienen celos. Hay pucheros en la cola. Repartid el cariño.": {
   "a": "assets/audio/goblin_mi_senor_a_los_aldeanos_7f21.m4a",
   "ms": 8197,
   "boca": "11110111101000001111011110111011110110011110011110111011110011110101111000100000000000000000000000001111010111101111001111000000000000000000000011110101111001110000"
  },
  "Mi señor, a los orcos se lo concedéis todo y los demás pueblos tienen celos. Hay pucheros en la cola. Repartid el cariño.": {
   "a": "assets/audio/goblin_mi_senor_a_los_orcos_f162.m4a",
   "ms": 8081,
   "boca": "111101111010000011110111011110110110111100011110110111100111101011110001101000000000000000000000001110111101111011001110000000000000000000000011011011110011100000"
  },
  "Mi señor, a los esqueletos se lo concedéis todo y los demás pueblos tienen celos. Hay pucheros en la cola. Repartid el cariño.": {
   "a": "assets/audio/goblin_mi_senor_a_los_esqueletos_b967.m4a",
   "ms": 8266,
   "boca": "1111011110100000111101110111101111010110111100011110111101110011110001111001101000000000000000000000001110111101111011011110000000000000000000000111101011110011100000"
  },
  "Mi señor, a las brujas se lo concedéis todo y los demás pueblos tienen celos. Hay pucheros en la cola. Repartid el cariño.": {
   "a": "assets/audio/goblin_mi_senor_a_las_brujas_8136.m4a",
   "ms": 8011,
   "boca": "11110111101000001111001111011110111011110011110111101110011110001111001101000000000000000000000011110111101111011011110000000000000000000000111101011110111100000"
  },
  "Mi señor, los demás pueblos siguen celosos de los aldeanos": {
   "a": "assets/audio/goblin_mi_senor_los_demas_pueblos_a0f1.m4a",
   "ms": 3158,
   "boca": "1111011110100000011110111001111011110110111101011110101110000000"
  },
  "Mi señor, los demás pueblos siguen celosos de los orcos": {
   "a": "assets/audio/goblin_mi_senor_los_demas_pueblos_8c5e.m4a",
   "ms": 3042,
   "boca": "1111011110100000011110111001111011110100111101011110110010000"
  },
  "Mi señor, los demás pueblos siguen celosos de los esqueletos": {
   "a": "assets/audio/goblin_mi_senor_los_demas_pueblos_99cf.m4a",
   "ms": 3181,
   "boca": "1111011110100000011110111001111011110110111101011110101110010000"
  },
  "Mi señor, los demás pueblos siguen celosos de las brujas": {
   "a": "assets/audio/goblin_mi_senor_los_demas_pueblos_990f.m4a",
   "ms": 3065,
   "boca": "11110111101000000111101110111101111011110111100111100100110000"
  },
  "Vuestra Oscuridad, los pueblos van bien: nadie os quiere del todo y nadie os odia del todo. En política, eso es amor. Seguid así.": {
   "a": "assets/audio/goblin_vuestra_oscuridad_los_pueblos_van_4f44.m4a",
   "ms": 8940,
   "boca": "01110111100111101100000111101111011110111100000011110111100111101101111011110111101111010011000000000000000000000000111101101011100011110111101000000000000000000000000111101111000"
  },
  "Mi tenebroso señor, la sala se ha llenado tanto que los guardias la han vaciado varias veces. Sentenciad más ligero: yo os pongo ritmo.": {
   "a": "assets/audio/goblin_mi_tenebroso_senor_la_sala_07e0.m4a",
   "ms": 8011,
   "boca": "11101111011101111011110000001111011110111101110111010011100111100011110111101101111001100000000000000000000000000011110111101111011011110000000111100111101100000"
  },
  "Mi señor, que no se os llene la sala. Ligerito": {
   "a": "assets/audio/goblin_mi_senor_que_no_se_547e.m4a",
   "ms": 3529,
   "boca": "11110111101000000111101111011110101111000000000000000000000011101111010"
  },
  "Mi tenebroso señor, la Reina está de morros: no le hacéis caso cuando opina. Su madre ya ha preguntado por vos. Escuchadla un poco.": {
   "a": "assets/audio/goblin_mi_tenebroso_senor_la_reina_9514.m4a",
   "ms": 8893,
   "boca": "1111011110111101111011000000111101111011110111100000001111010111101111011110001100000000000000000000000011110111101110111101111011101100000000000000000000000111011110111101100100"
  },
  "Mi señor, la Reina. Escuchadla un poquito": {
   "a": "assets/audio/goblin_mi_senor_la_reina_escuchadla_a04a.m4a",
   "ms": 3413,
   "boca": "111101111010000001111011110000000000000000000011101111011110111101100"
  },
  "Mi tenebroso señor, en la sala hay mucho miedo: la cola tiembla tanto que me desafina. Menos rayos y os toco algo alegre.": {
   "a": "assets/audio/goblin_mi_tenebroso_senor_en_la_a528.m4a",
   "ms": 7245,
   "boca": "1110111101110111101111000000111101111011110111101100000011101110111101011100010010100100000000000000000000000001111011101110111101101111011110000"
  },
  "Mi señor, el músico pide menos rayos. Que desafina": {
   "a": "assets/audio/goblin_mi_senor_el_musico_pide_3a34.m4a",
   "ms": 3924,
   "boca": "1111011110100000111101111010111101111011101000000000000000000000001111010111100"
  },
  "Mi tenebroso señor, la Reina tararea mis canciones. Eso no pasaba desde la boda. Lo que sea que hacéis, seguid haciéndolo.": {
   "a": "assets/audio/goblin_mi_tenebroso_senor_la_reina_b8c5.m4a",
   "ms": 8313,
   "boca": "11101111011110111101110000001111011110111101111001100110000000000000000000000000111101101111011110111100110000000000000000000000110111101011001110000011110110111011100"
  },
  "Mi tenebroso señor, el ambiente va bien: la cola tiembla lo justo y la Reina sonríe a ratos. Hasta su madre ha dicho algo amable. Casi.": {
   "a": "assets/audio/goblin_mi_tenebroso_senor_el_ambiente_a4d9.m4a",
   "ms": 9033,
   "boca": "1110111101110111101111000000111101110111101100000011101111011110111011101111011110111101111011100100000000000000000000000110111101111011101111011110100000000000000000000000001110100"
  },
  "Mi señor, lo que dijo el consejo ya se nota. Bien hecho": {
   "a": "assets/audio/goblin_mi_senor_lo_que_dijo_d52d.m4a",
   "ms": 4133,
   "boca": "11110111101000000111101111010111101011110111100010000000000000000000000001111011100"
  },
  "Mi señor, el consejo estaría orgulloso. El tesorero no, pero él nunca": {
   "a": "assets/audio/goblin_mi_senor_el_consejo_estaria_887f.m4a",
   "ms": 4946,
   "boca": "111101111010000011101111010111011110111101110100000000000000000000011110111101111000000111101100100"
  },
  "Mi señor, así sí. Lo apunto para las elecciones": {
   "a": "assets/audio/goblin_mi_senor_asi_si_lo_595c.m4a",
   "ms": 3692,
   "boca": "11110111101000001111011110000000000000000000001111011110111101111001100000"
  },
  "Mi señor, esta semana habéis mandado gente a la mazmorra llena una y otra vez. Abajo ya hay bingo los jueves. Hay otros tres botones.": {
   "a": "assets/audio/goblin_mi_senor_esta_semana_habeis_5abc.m4a",
   "ms": 8708,
   "boca": "1111011110100000111011110111101111011110110111101111001111010111101111011101000000000000000000000001111001111011110111100011000000000000000000000000011110111101111011110000000"
  },
  "Mi señor, la mazmorra está llena y vos seguís pulsando. Los presos ya se turnan para tumbarse. Mirad las celdas antes de mandar a nadie.": {
   "a": "assets/audio/goblin_mi_senor_la_mazmorra_esta_2a14.m4a",
   "ms": 8824,
   "boca": "111101111010000001111001111011110111101101111011101111010000000000000000000000001111011110011110011110001101111001010000000000000000000000111100111011110111101101111011110100000"
  },
  "Mi señor, mirad las celdas antes de mandar a nadie abajo": {
   "a": "assets/audio/goblin_mi_senor_mirad_las_celdas_b218.m4a",
   "ms": 3112,
   "boca": "111101111010000001111001110111101111011011110111101111001000000"
  },
  "Mi señor, abajo ya no cabe ni el bingo": {
   "a": "assets/audio/goblin_mi_senor_abajo_ya_no_dc48.m4a",
   "ms": 2299,
   "boca": "1111011110100000111100111101101111011001110000"
  },
  "Mi señor, la ceniza no paga impuestos. Lo dice el tesorero": {
   "a": "assets/audio/goblin_mi_senor_la_ceniza_no_0270.m4a",
   "ms": 4226,
   "boca": "1111011110100000011011110111101111001100110000000000000000000000011110011101111011100"
  },
  "Mi señor, los aldeanos ya votan en contra por costumbre": {
   "a": "assets/audio/goblin_mi_senor_los_aldeanos_ya_d9ec.m4a",
   "ms": 2902,
   "boca": "11110111101000000111101111011110111101101111001011001000000"
  },
  "Mi señor, los orcos ya votan en contra por costumbre": {
   "a": "assets/audio/goblin_mi_senor_los_orcos_ya_0051.m4a",
   "ms": 2786,
   "boca": "11110111101000000111101011011110111101111001101101100100"
  },
  "Mi señor, los esqueletos ya votan en contra por costumbre": {
   "a": "assets/audio/goblin_mi_senor_los_esqueletos_ya_1c4e.m4a",
   "ms": 2949,
   "boca": "11110111101000000111100111101111011110110111101101100110000"
  },
  "Mi señor, las brujas ya votan en contra por costumbre": {
   "a": "assets/audio/goblin_mi_senor_las_brujas_ya_d820.m4a",
   "ms": 2833,
   "boca": "111101111010000001111011110011110111101111001101001100000"
  },
  "Mi señor, repartid el cariño. Hay pucheros en la cola": {
   "a": "assets/audio/goblin_mi_senor_repartid_el_carino_349d.m4a",
   "ms": 3994,
   "boca": "11110111101000000011110011110011100000000000000000000000111101111011110110111100"
  },
  "Mi señor, la cola crece. El músico ya toca más rápido": {
   "a": "assets/audio/goblin_mi_senor_la_cola_crece_db7d.m4a",
   "ms": 4110,
   "boca": "11110111101000000111101101110100000000000000000000011110111101111011110110110101100"
  },
  "Mi señor, cuando la Reina opine, haced como que la escucháis": {
   "a": "assets/audio/goblin_mi_senor_cuando_la_reina_ab7e.m4a",
   "ms": 3251,
   "boca": "111101111010000001111011110111101111000011011001110111101101100000"
  },
  "Mi señor, con tanto rayo la cola tiembla a destiempo": {
   "a": "assets/audio/goblin_mi_senor_con_tanto_rayo_6188.m4a",
   "ms": 2926,
   "boca": "11110111101000000111101111011011110111100111101010011000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 1 minuto": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_aa53.m4a",
   "ms": 3669,
   "boca": "11110111100111101111010110000000000000000000000000111011110111101111000100"
  },
  "El Señor Oscuro todavía duerme. Despertará en 2 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_038e.m4a",
   "ms": 3808,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111011100000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 3 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_af5f.m4a",
   "ms": 3901,
   "boca": "1111011110011110111101011000000000000000000000000011101101111010111011110010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 4 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_341b.m4a",
   "ms": 3947,
   "boca": "1111011110011110111101011000000000000000000000000011101111011110111101000000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 5 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_02fd.m4a",
   "ms": 3947,
   "boca": "1111011110011110111101011000000000000000000000000011101111011110111101110011000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 6 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_63c6.m4a",
   "ms": 3901,
   "boca": "1111011110011110111101011000000000000000000000000011101101111011110011110010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 7 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_1718.m4a",
   "ms": 3947,
   "boca": "1111011110011110111101011000000000000000000000000011101101111011110111100000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 8 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_9a2d.m4a",
   "ms": 3878,
   "boca": "111101111001111011110101100000000000000000000000001110111101111001111000010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 9 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_dbeb.m4a",
   "ms": 3901,
   "boca": "1111011110011110111101011000000000000000000000000011101101111011110111100000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 10 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_9245.m4a",
   "ms": 3878,
   "boca": "111101111001111011110101110000000000000000000000001110111101111011011100000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 15 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_568a.m4a",
   "ms": 3924,
   "boca": "1111011110011110111101011000000000000000000000000011101111011101110111100000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 20 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_a87f.m4a",
   "ms": 3994,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111101111010000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 25 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_1dc8.m4a",
   "ms": 4180,
   "boca": "111101111001111011110101100000000000000000000000001111010111101110110110111100000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 30 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_0b34.m4a",
   "ms": 3994,
   "boca": "11110111100111101111010110000000000000000000000000111011011110101110111100000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 35 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_8808.m4a",
   "ms": 4342,
   "boca": "111101111001111011110101110000000000000000000000000110111101111011110100110111100011000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 40 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_95fa.m4a",
   "ms": 4017,
   "boca": "111101111001111011110101110000000000000000000000001110110111101111011101000000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 45 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_5ad6.m4a",
   "ms": 4365,
   "boca": "1111011110011110111101011000000000000000000000000011101101111010111101101111011010010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 50 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_10a1.m4a",
   "ms": 4040,
   "boca": "111101111001111011110101100000000000000000000000001111011110110110111101100001000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 55 minutos": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_80d2.m4a",
   "ms": 4435,
   "boca": "11110111100111101111010111000000000000000000000000111101111011101101111010111101110010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en una hora": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_6457.m4a",
   "ms": 3622,
   "boca": "1111011110011110111101011000000000000000000000000011101101111011110110000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 2 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_d59d.m4a",
   "ms": 3971,
   "boca": "11110111100111101111010110000000000000000000000000110111101111011110111101100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 3 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_ccc0.m4a",
   "ms": 4064,
   "boca": "1111011110011110111101011000000000000000000000000011011110111101111001111011100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 4 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_a172.m4a",
   "ms": 4110,
   "boca": "11110111100111101111010110000000000000000000000000110111101111011110011011110100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 5 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_51e1.m4a",
   "ms": 4087,
   "boca": "1111011110011110111101011000000000000000000000000011110111101111011101111011010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 6 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_050e.m4a",
   "ms": 4064,
   "boca": "1111011110011110111101011000000000000000000000000011101101111011110111101111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 7 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_94c9.m4a",
   "ms": 4110,
   "boca": "11110111100111101111010111000000000000000000000000110111101111011110111101111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 8 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_20f5.m4a",
   "ms": 4017,
   "boca": "111101111001111011110101100000000000000000000000001101111011110111101011110100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 9 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_9e4e.m4a",
   "ms": 4017,
   "boca": "111101111001111011110101100000000000000000000000001101111011110111101111011000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 10 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_8137.m4a",
   "ms": 4017,
   "boca": "111101111001111011110101100000000000000000000000001110110111101111010110011100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 11 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_6edd.m4a",
   "ms": 4064,
   "boca": "1111011110011110111101011100000000000000000000000011110111101111011110101111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 12 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_46ac.m4a",
   "ms": 3994,
   "boca": "11110111100111101111010111000000000000000000000000110111101111011110110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 13 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_fe60.m4a",
   "ms": 4087,
   "boca": "1111011110011110111101011100000000000000000000000011110111101111011101110111010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 14 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_e6d1.m4a",
   "ms": 4180,
   "boca": "111101111001111011110101110000000000000000000000001101111011110111101101100111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 15 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_506e.m4a",
   "ms": 4064,
   "boca": "1111011110011110111101011100000000000000000000000011011110111101111001101111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 16 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_c049.m4a",
   "ms": 4272,
   "boca": "11110111100111101111010110000000000000000000000000110111101111011110110111101111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 17 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_7cec.m4a",
   "ms": 4296,
   "boca": "11110111100111101111010110000000000000000000000000110111101111011110110111100111010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 18 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_6f28.m4a",
   "ms": 4180,
   "boca": "111101111001111011110101110000000000000000000000001101111011110111011011101111010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 19 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_2cda.m4a",
   "ms": 4272,
   "boca": "11110111100111101111010110000000000000000000000000110111101111011110110111101111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 20 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_b64f.m4a",
   "ms": 4110,
   "boca": "11110111100111101111010111000000000000000000000000111011011110111101011101111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 21 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_1023.m4a",
   "ms": 4203,
   "boca": "1111011110011110111101011000000000000000000000000011101101111011110111101111011100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 22 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_ccf4.m4a",
   "ms": 4180,
   "boca": "111101111001111011110101100000000000000000000000001101111011110111101001111011100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 23 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_4c1e.m4a",
   "ms": 4249,
   "boca": "1111011110011110111101011000000000000000000000000011011110111101111011010111101110000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 24 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_a783.m4a",
   "ms": 4296,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111101110101110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 25 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_0487.m4a",
   "ms": 4342,
   "boca": "111101111001111011110101100000000000000000000000001111010111101111011101011101111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 26 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_c945.m4a",
   "ms": 4226,
   "boca": "1111011110011110111101011000000000000000000000000011011110111101111011011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 27 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_8c62.m4a",
   "ms": 4319,
   "boca": "111101111001111011110101100000000000000000000000001111011110111101101100111101111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 28 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_6590.m4a",
   "ms": 4203,
   "boca": "1111011110011110111101011000000000000000000000000011101111011110111101011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 29 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_5954.m4a",
   "ms": 4272,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111100111101111011100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 30 horas": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_2007.m4a",
   "ms": 4110,
   "boca": "11110111100111101111010111000000000000000000000000110111101111011110111101110100000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 1 minuto": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_b47e.m4a",
   "ms": 5944,
   "boca": "01111001111001111011100000000000000000000000011110111100111101111011110000000000000000000000000011011011110111101100100"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 2 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_fb3a.m4a",
   "ms": 6084,
   "boca": "01111001111001111011100000000000000000000000011110111100111101111011110000000000000000000000000011011110111101101110010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 3 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_1855.m4a",
   "ms": 6176,
   "boca": "0111101111010111101110000000000000000000000001111011110011110111101111000000000000000000000000001101111011110111101110010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 4 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_7946.m4a",
   "ms": 6223,
   "boca": "01111001111001111011100000000000000000000000011110111100111101111011110000000000000000000000000011011011110101111011000010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 5 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_a9a9.m4a",
   "ms": 6200,
   "boca": "0111100111100111101110000000000000000000000001111011110011110111101111000000000000000000000000001101101111010111101101001000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 6 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_f813.m4a",
   "ms": 6176,
   "boca": "0111100111100111101110001000000000000000000001111011110011110111101111000000000000000000000000001101111011110111101110010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 7 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_a785.m4a",
   "ms": 6223,
   "boca": "01111011110101111011100010000000000000000000011110111100111101111011110000000000000000000000000011011110111101110111100010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 8 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_1091.m4a",
   "ms": 6130,
   "boca": "011110111101011110111000100000000000000000000111101111001111011110111100000000000000000000000000110110111101111011110010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 9 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_aff4.m4a",
   "ms": 6176,
   "boca": "0111100111100111101110001000000000000000000001111011110011110111101111000000000000000000000000001101111011110111101110000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 10 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_d911.m4a",
   "ms": 6153,
   "boca": "0111100111100111101110000000000000000000000001111011110011110111101111000000000000000000000000001101111011110110011100000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 15 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_4132.m4a",
   "ms": 6200,
   "boca": "0111101111010111101110001000000000000000000001111011110011110111101111000000000000000000000000001101101111000110111101000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 20 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_84b2.m4a",
   "ms": 6269,
   "boca": "011110011110011110111000000000000000000000000111101111001111011110111100000000000000000000000000110111101111011101111010010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 25 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_d194.m4a",
   "ms": 6455,
   "boca": "0111101111010111101110001000000000000000000001111011110011110111101111000000000000000000000000001101111011110110101111011110010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 30 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_ca1e.m4a",
   "ms": 6246,
   "boca": "01111011110101111011100010000000000000000000011110111100111101111011110000000000000000000000000011011110111101111011110001000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 35 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_4bde.m4a",
   "ms": 6594,
   "boca": "011110011110011110111000100000000000000000000111101111001111011110111100000000000000000000000000110111011110111101110111101111001000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 40 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_1257.m4a",
   "ms": 6269,
   "boca": "011110011110011110111000100000000000000000000111101111001111011110111100000000000000000000000000110111101111011110111100010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 45 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_bcb5.m4a",
   "ms": 6641,
   "boca": "0111100111100111101110001000000000000000000001111011110011110111101111000000000000000000000000001101111011110111101100111101110001000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 50 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_d5ee.m4a",
   "ms": 6316,
   "boca": "0111101111010111101110001000000000000000000001111011110011110111101111000000000000000000000000001101101111010110111101000010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en 55 minutos": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_f0ba.m4a",
   "ms": 6687,
   "boca": "01111011110101111011100010000000000000000000011110111100111101111011110000000000000000000000000011011110111101111010110111101111001000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en una hora": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_dd8b.m4a",
   "ms": 5875,
   "boca": "0111100111100111101110000000000000000000000001111011110011110111101111000000000000000000000000011101111011110111100000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 2 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_0c6d.m4a",
   "ms": 6246,
   "boca": "01111001111001111011100010000000000000000000011110111100111101111011110000000000000000000000000111011011110111101011110110000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 3 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_2a04.m4a",
   "ms": 6339,
   "boca": "0111100111100111101110000000000000000000000001111011110011110111101111000000000000000000000000011101101111011110100111101110000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 4 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_2501.m4a",
   "ms": 6362,
   "boca": "01111001111001111011100000000000000000000000011110111100111101111011110000000000000000000000000111011011110111101011101111000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 5 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_09c6.m4a",
   "ms": 6362,
   "boca": "01111001111001111011100000000000000000000000011110111100111101111011110000000000000000000000000111011011110111101011101111000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 6 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_9788.m4a",
   "ms": 6316,
   "boca": "0111101111010111101110000000000000000000000001111011110011110111101111000000000000000000000000001101101111011110111101111010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 7 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_bf0f.m4a",
   "ms": 6386,
   "boca": "01111001111001111011100000000000000000000000011110111100111101111011110000000000000000000000000111011011110111101111011110010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 8 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_bc33.m4a",
   "ms": 6293,
   "boca": "011110011110011110111000100000000000000000000111101111001111011110111100000000000000000000000001110110111101111011110111100000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 9 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_ab68.m4a",
   "ms": 6293,
   "boca": "011110011110011110111000000000000000000000000111101111001111011110111100000000000000000000000001110110111101111011110111010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 10 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_6b76.m4a",
   "ms": 6269,
   "boca": "011110011110011110111000000000000000000000000111101111001111011110111100000000000000000000000000110111101111011110111011100000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 11 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_09b4.m4a",
   "ms": 6339,
   "boca": "0111100111100111101110000000000000000000000001111011110011110111101111000000000000000000000000011101101111011110111101111000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 12 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_3af8.m4a",
   "ms": 6269,
   "boca": "011110011110011110111000000000000000000000000111101111001111011110111100000000000000000000000001110110111101111000110111100000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 13 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_20f1.m4a",
   "ms": 6362,
   "boca": "01111001111001111011100010000000000000000000011110111100111101111011110000000000000000000000000111011011110111101011101111000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 14 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_4443.m4a",
   "ms": 6455,
   "boca": "0111100111100111101110000000000000000000000001111011110011110111101111000000000000000000000000011101101111011110101011101111000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 15 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_d422.m4a",
   "ms": 6339,
   "boca": "0111100111100111101110001000000000000000000001111011110011110111101111000000000000000000000000011101101111011110101110111010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 16 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_75cd.m4a",
   "ms": 6548,
   "boca": "01111011110101111011100000000000000000000000011110111100111101111011110000000000000000000000000111011011110111101110111101111010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 17 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_cdd5.m4a",
   "ms": 6594,
   "boca": "011110011110011110111000100000000000000000000111101111001111011110111100000000000000000000000001110110111101111010111101101111000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 18 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_ba71.m4a",
   "ms": 6455,
   "boca": "0111100111100111101110001000000000000000000001111011110011110111101111000000000000000000000000011101101111011110010111101111000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 19 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_6e62.m4a",
   "ms": 6548,
   "boca": "01111001111001111011100000000000000000000000011110111100111101111011110000000000000000000000000111011011110111100110111101111010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 20 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_5e8b.m4a",
   "ms": 6362,
   "boca": "01111001111001111011100010000000000000000000011110111100111101111011110000000000000000000000000011011011110111101111011110100000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 21 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_6b77.m4a",
   "ms": 6455,
   "boca": "0111100111100111101110000000000000000000000001111011110011110111101111000000000000000000000000001101101111011110111101111011100000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 22 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_98e2.m4a",
   "ms": 6432,
   "boca": "011110011110011110111000000000000000000000000111101111001111011110111100000000000000000000000001110110111101111011101111011110000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 23 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_b889.m4a",
   "ms": 6525,
   "boca": "01111001111001111011100000000000000000000000011110111100111101111011110000000000000000000000000111011011110111101111011110111100000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 24 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_c31c.m4a",
   "ms": 6571,
   "boca": "011110011110011110111000000000000000000000000111101111001111011110111100000000000000000000000000110111101111011101101011101111000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 25 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_4d39.m4a",
   "ms": 6618,
   "boca": "0111101111010111101110001000000000000000000001111011110011110111101111000000000000000000000000001101111011110111101101011110111100000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 26 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_4bff.m4a",
   "ms": 6525,
   "boca": "01111001111001111011100000000000000000000000011110111100111101111011110000000000000000000000000111011011110111100110111101111000000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 27 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_8e11.m4a",
   "ms": 6594,
   "boca": "011110011110011110111000000000000000000000000111101111001111011110111100000000000000000000000001110110111101111011110111101111010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 28 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_f2b0.m4a",
   "ms": 6478,
   "boca": "0111101111010111101110000000000000000000000001111011110011110111101111000000000000000000000000001101111011110111101011101111010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 29 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_4a09.m4a",
   "ms": 6548,
   "boca": "01111001111001111011100000000000000000000000011110111100111101111011110000000000000000000000000011011110111101110111011110111010000"
  },
  "Chsss. El Señor Oscuro todavía duerme. Despertará en unas 30 horas": {
   "a": "assets/audio/goblin_chsss_el_senor_oscuro_todavia_019b.m4a",
   "ms": 6386,
   "boca": "01111001111001111011100000000000000000000000011110111100111101111011110000000000000000000000000111011011110111100111101111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 1 minuto, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_e030.m4a",
   "ms": 4505,
   "boca": "1111011110011110111101011000000000000000000000000011101101111011110110010000011110111101000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 2 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_54b4.m4a",
   "ms": 4551,
   "boca": "11110111100111101111010110000000000000000000000000111011110111101111000100000011110111010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 3 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_77f1.m4a",
   "ms": 4714,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111101111001100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 4 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_417d.m4a",
   "ms": 4690,
   "boca": "1111011110011110111101011000000000000000000000000011110101111001101111010100000001111011110000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 5 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_8671.m4a",
   "ms": 4690,
   "boca": "1111011110011110111101011100000000000000000000000011101111011101111011110110000001111011100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 6 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_2c7f.m4a",
   "ms": 4690,
   "boca": "1111011110011110111101011000000000000000000000000011101101111011110111100100000001111011110000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 7 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_b99c.m4a",
   "ms": 4714,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111101111010100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 8 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_07ba.m4a",
   "ms": 4621,
   "boca": "111101111001111011110101100000000000000000000000001110110111101011110100100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 9 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_8dd1.m4a",
   "ms": 4644,
   "boca": "111101111001111011110101100000000000000000000000001110110111101111011110100000001111011110000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 10 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_aa9d.m4a",
   "ms": 4644,
   "boca": "111101111001111011110101100000000000000000000000001110110111101111011110110000001111011100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 15 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_0edc.m4a",
   "ms": 4783,
   "boca": "111101111001111011110101110000000000000000000000000110111101110011110111101100000011110111010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 20 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_1804.m4a",
   "ms": 4737,
   "boca": "11110111100111101111010111000000000000000000000000111011011110111101111010100000001111011110000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 25 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_30c4.m4a",
   "ms": 4992,
   "boca": "1111011110011110111101011100000000000000000000000011101101111011101111001111010100000001111011110000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 30 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_43be.m4a",
   "ms": 4737,
   "boca": "11110111100111101111010110000000000000000000000000111011011110011110111101100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 35 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_f12a.m4a",
   "ms": 5062,
   "boca": "111101111001111011110101110000000000000000000000001110110111101111011011110111101100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 40 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_00ad.m4a",
   "ms": 4760,
   "boca": "111101111001111011110101110000000000000000000000001110110111100111101111010100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 45 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_f463.m4a",
   "ms": 5108,
   "boca": "1111011110011110111101011000000000000000000000000011101111011110111011001101111010100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 50 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_f13c.m4a",
   "ms": 4853,
   "boca": "11110111100111101111010110000000000000000000000000111011110111011011110111100100000011110111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en 55 minutos, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_ce08.m4a",
   "ms": 5178,
   "boca": "11110111100111101111010110000000000000000000000000111011011110011101101101101111010100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en una hora, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_ee94.m4a",
   "ms": 4435,
   "boca": "11110111100111101111010110000000000000000000000000110011011110111101110000011110111101000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 2 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_f1fb.m4a",
   "ms": 4690,
   "boca": "1111011110011110111101011100000000000000000000000011101101111011110011110100000001111011100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 3 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_eeef.m4a",
   "ms": 4807,
   "boca": "1111011110011101111011011100000000000000000000000011101101111011110011110111100000011110111010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 4 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_2b50.m4a",
   "ms": 4830,
   "boca": "1111011110011110111101011000000000000000000000000011101001111011110001111011100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 5 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_35a1.m4a",
   "ms": 4853,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111100111011110100000011110111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 6 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_fa9d.m4a",
   "ms": 4783,
   "boca": "111101111001111011110101100000000000000000000000001110110111101111011110111100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 7 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_7b20.m4a",
   "ms": 4830,
   "boca": "1111011110011110111101011100000000000000000000000011101101111011110111101111000000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 8 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_4537.m4a",
   "ms": 4760,
   "boca": "111101111001111011110101100000000000000000000000001110110111101111011110111000000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 9 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_473c.m4a",
   "ms": 4783,
   "boca": "111101111001111011110101100000000000000000000000001110110111101111011110111100000011110111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 10 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_c4ce.m4a",
   "ms": 4760,
   "boca": "111101111001111011110101100000000000000000000000001110110111101111001110111100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 11 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_c3f7.m4a",
   "ms": 4760,
   "boca": "111101111001111011110101100000000000000000000000001110111101111011110001111000000011110111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 12 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_f11a.m4a",
   "ms": 4783,
   "boca": "111101111001110111101101110000000000000000000000001110110111101111011101111000000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 13 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_222b.m4a",
   "ms": 4876,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111100011011110100000011110111010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 14 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_de68.m4a",
   "ms": 4899,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111101101110111100000001111011100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 15 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_c7a6.m4a",
   "ms": 4830,
   "boca": "1111011110011110111101011000000000000000000000000011101101111011110011101111010000011110111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 16 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_dcf6.m4a",
   "ms": 5016,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111101101111011110100000011110111010000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 17 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_2f4c.m4a",
   "ms": 5062,
   "boca": "111101111001111011110101100000000000000000000000001110110111101111001101111011110100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 18 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_9294.m4a",
   "ms": 4969,
   "boca": "1111011110011110111101011000000000000000000000000011101111011110110110111101111000000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 19 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_8276.m4a",
   "ms": 4992,
   "boca": "1111011110011110111101011000000000000000000000000011101111011110110110111101111010000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 20 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_49be.m4a",
   "ms": 4830,
   "boca": "1111011110011110111101011000000000000000000000000011101101111011110111101111010000001111011110000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 21 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_8aa3.m4a",
   "ms": 4969,
   "boca": "1111011110011110111101011000000000000000000000000011101101111011110011101111011100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 22 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_b479.m4a",
   "ms": 4923,
   "boca": "111101111001111011110101100000000000000000000000001110110111101111011011110111100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 23 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_845a.m4a",
   "ms": 5016,
   "boca": "11110111100111101111010111000000000000000000000000111011011110111101110101111011100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 24 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_a347.m4a",
   "ms": 5085,
   "boca": "111101111001111011110101100000000000000000000000000110110111101111011101011110111100000011110111101000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 25 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_a984.m4a",
   "ms": 5085,
   "boca": "111101111001111011110101110000000000000000000000001110110111101111011000011011110110000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 26 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_638e.m4a",
   "ms": 5039,
   "boca": "11110111100111101111010111000000000000000000000000111011011110111100110011110111100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 27 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_995b.m4a",
   "ms": 5108,
   "boca": "1111011110011110111101011100000000000000000000000011101101111011110011001111011110000000111101111000000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 28 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_5bfd.m4a",
   "ms": 5016,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111101100111101111000000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 29 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_eebf.m4a",
   "ms": 4992,
   "boca": "1111011110011110111101011100000000000000000000000011101101111011110111011110111100000011110111100000"
  },
  "El Señor Oscuro todavía duerme. Despertará en unas 30 horas, y de mal humor": {
   "a": "assets/audio/goblin_el_senor_oscuro_todavia_duerme_5ac7.m4a",
   "ms": 4853,
   "boca": "11110111100111101111010110000000000000000000000000111011011110111100111101111000000011110111100000"
  },
  "¡Oíd, oíd! ¡El Señor Oscuro ha despertado y trae edicto!": {
   "a": "assets/audio/goblin_oid_oid_el_senor_oscuro_e4ff.m4a",
   "ms": 3622,
   "boca": "1111000011110000000000000000000111101111001111011001001111010111100100110"
  },
  "Que descanséis, mi señor": {
   "a": "assets/audio/goblin_que_descanseis_mi_senor_d2db.m4a",
   "ms": 1393,
   "boca": "1111011110110000001111011110"
  },
  "Buenas noches, Vuestra Oscuridad": {
   "a": "assets/audio/goblin_buenas_noches_vuestra_oscuridad_3958.m4a",
   "ms": 1765,
   "boca": "011110111100100000001110111001111000"
  },
  "Mañana más, mi señor. Por desgracia": {
   "a": "assets/audio/goblin_manana_mas_mi_senor_por_62e1.m4a",
   "ms": 3065,
   "boca": "11110111101000000011110111100000000000000000000011110111101110"
  },
  "Mi señor, faltan 20 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_20_subditos_bdd1.m4a",
   "ms": 4133,
   "boca": "11110111101000000011011110111101001011000000000000000000000001111011100001110111100"
  },
  "Mi señor, faltan 21 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_21_subditos_996e.m4a",
   "ms": 4203,
   "boca": "1111011110100000001111011110111101011011000000000000000000000011110111000011110111000"
  },
  "Mi señor, faltan 22 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_22_subditos_caae.m4a",
   "ms": 4249,
   "boca": "1111011110100000001111011110111101101101000000000000000000000001111011100001111011110"
  },
  "Mi señor, faltan 23 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_23_subditos_501f.m4a",
   "ms": 4319,
   "boca": "111101111010000000111101111011110111001011000000000000000000000011110111100001110111100"
  },
  "Mi señor, faltan 24 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_24_subditos_a42e.m4a",
   "ms": 4365,
   "boca": "1111011110100000001101111011011110111011010000000000000000000000011110111000011100111000"
  },
  "Mi señor, faltan 25 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_25_subditos_e45e.m4a",
   "ms": 4319,
   "boca": "111101111010000001111011110101101111001011000000000000000000000011110111000011110111000"
  },
  "Mi señor, faltan 26 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_26_subditos_61bc.m4a",
   "ms": 4272,
   "boca": "11110111101000000011110111101111011001011000000000000000000000011110111000001110111000"
  },
  "Mi señor, faltan 27 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_27_subditos_0e34.m4a",
   "ms": 4342,
   "boca": "111101111010000001110111101111011110101001000000000000000000000001111011100001110111100"
  },
  "Mi señor, faltan 28 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_28_subditos_fc41.m4a",
   "ms": 4342,
   "boca": "111101111010000000110111101111011110011011000000000000000000000011110111100001110111100"
  },
  "Mi señor, faltan 29 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_29_subditos_e68a.m4a",
   "ms": 4319,
   "boca": "111101111010000000110111101111011110011010000000000000000000000011110111000001110111100"
  },
  "Mi señor, faltan 30 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_30_subditos_8289.m4a",
   "ms": 4156,
   "boca": "111101111010000000110111011110111001011000000000000000000000011110111100001110111100"
  },
  "Mi señor, faltan 31 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_31_subditos_6fc0.m4a",
   "ms": 4365,
   "boca": "1111011110100000001101111011110111101011011000000000000000000000011110111000011110111100"
  },
  "Mi señor, faltan 32 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_32_subditos_daea.m4a",
   "ms": 4342,
   "boca": "111101111010000000110111101111011110001011000000000000000000000001111011100001110111100"
  },
  "Mi señor, faltan 33 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_33_subditos_61a4.m4a",
   "ms": 4412,
   "boca": "11110111101000000011110101111011110111011010000000000000000000000011110111000011101111000"
  },
  "Mi señor, faltan 34 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_34_subditos_1e48.m4a",
   "ms": 4481,
   "boca": "111101111010000000111101011110101111011001011000000000000000000000011110111100001110111100"
  },
  "Mi señor, faltan 35 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_35_subditos_347f.m4a",
   "ms": 4458,
   "boca": "111101111010000000110111101111011110111011010000000000000000000000011110111000011101111000"
  },
  "Mi señor, faltan 36 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_36_subditos_8b79.m4a",
   "ms": 4389,
   "boca": "1111011110100000001101110111101111011101011000000000000000000000001111011100001110111100"
  },
  "Mi señor, faltan 37 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_37_subditos_9d39.m4a",
   "ms": 4435,
   "boca": "11110111101000000011011110111101111011101011000000000000000000000001111011100001110111100"
  },
  "Mi señor, faltan 38 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_38_subditos_3edf.m4a",
   "ms": 4412,
   "boca": "11110111101000000011110111101111011110011011000000000000000000000011110111000011110111000"
  },
  "Mi señor, faltan 39 súbditos. Y luego, la cena": {
   "a": "assets/audio/goblin_mi_senor_faltan_39_subditos_4341.m4a",
   "ms": 4412,
   "boca": "11110111101000000011011110111101111011011010000000000000000000000011110111000011110111100"
  },
  "Mi malignidad, para esto y para 20 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_1b68.m4a",
   "ms": 2299,
   "boca": "1111011110111100000111101101110111101111010000"
  },
  "Mi malignidad, para esto y para 21 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_9473.m4a",
   "ms": 2438,
   "boca": "1111011110111100000111101101110111101011110110000"
  },
  "Mi malignidad, para esto y para 22 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_8010.m4a",
   "ms": 2368,
   "boca": "111101111011110000011110100111101110111100110000"
  },
  "Mi malignidad, para esto y para 23 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_de6e.m4a",
   "ms": 2415,
   "boca": "1111011110111100000111101011110111101111000100000"
  },
  "Mi malignidad, para esto y para 24 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_9f85.m4a",
   "ms": 2531,
   "boca": "111101111011110000011110110111101111010111100100000"
  },
  "Mi malignidad, para esto y para 25 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_9e55.m4a",
   "ms": 2531,
   "boca": "111101111011110000011110100111101111010111101100000"
  },
  "Mi malignidad, para esto y para 26 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_7ec3.m4a",
   "ms": 2415,
   "boca": "1111011110111100000111101001111011110111100110000"
  },
  "Mi malignidad, para esto y para 27 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_1f11.m4a",
   "ms": 2508,
   "boca": "111101111011110000011110100111101111011110111100000"
  },
  "Mi malignidad, para esto y para 28 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_64c0.m4a",
   "ms": 2461,
   "boca": "11110111101111000001111010011110111101110111100000"
  },
  "Mi malignidad, para esto y para 29 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_d738.m4a",
   "ms": 2461,
   "boca": "11110111101111000001111010011110111101111011100000"
  },
  "Mi malignidad, para esto y para 30 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_d4a0.m4a",
   "ms": 2345,
   "boca": "11110111101111000001111011011101111011110010000"
  },
  "Mi malignidad, para esto y para 31 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_9c52.m4a",
   "ms": 2601,
   "boca": "11110111101111000001111011011101111011110111101100000"
  },
  "Mi malignidad, para esto y para 32 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_7593.m4a",
   "ms": 2577,
   "boca": "1111011110111100000111101001110111001111001100100000"
  },
  "Mi malignidad, para esto y para 33 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_b9c0.m4a",
   "ms": 2647,
   "boca": "11110111101111000001111011011101111011110101100110000"
  },
  "Mi malignidad, para esto y para 34 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_23d2.m4a",
   "ms": 2717,
   "boca": "1111011110111100000111101101110111101111000110110100000"
  },
  "Mi malignidad, para esto y para 35 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_bd49.m4a",
   "ms": 2717,
   "boca": "1111011110111100000111101001110111001111000111101100000"
  },
  "Mi malignidad, para esto y para 36 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_98c3.m4a",
   "ms": 2670,
   "boca": "111101111011110000011110110111011110111101011100110000"
  },
  "Mi malignidad, para esto y para 37 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_f083.m4a",
   "ms": 2694,
   "boca": "111101111011110000011110100111011100111100111011110000"
  },
  "Mi malignidad, para esto y para 38 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_d0b5.m4a",
   "ms": 2647,
   "boca": "11110111101111000001111011011101111011110111101110000"
  },
  "Mi malignidad, para esto y para 39 más": {
   "a": "assets/audio/goblin_mi_malignidad_para_esto_y_4212.m4a",
   "ms": 2670,
   "boca": "111101111011110000011110110111011110111101111010100000"
  },
  "Mi malignidad, quedan 20 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_20_subditos_b549.m4a",
   "ms": 2647,
   "boca": "11110111101111000000111101110111100101100111101100100"
  },
  "Mi malignidad, quedan 21 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_21_subditos_ca25.m4a",
   "ms": 2763,
   "boca": "11110111101111000000111101110111101101011001111011101100"
  },
  "Mi malignidad, quedan 22 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_22_subditos_7605.m4a",
   "ms": 2763,
   "boca": "11110111101111000000111101101111011101011001111011101100"
  },
  "Mi malignidad, quedan 23 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_23_subditos_5519.m4a",
   "ms": 2833,
   "boca": "111101111011110000001111011010111101101011001111011101100"
  },
  "Mi malignidad, quedan 24 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_24_subditos_37b3.m4a",
   "ms": 2879,
   "boca": "1111011110111100000011110110101111011110101110111101101100"
  },
  "Mi malignidad, quedan 25 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_25_subditos_2bc2.m4a",
   "ms": 2856,
   "boca": "1111011110111100000011110110101111011101101011110111101100"
  },
  "Mi malignidad, quedan 26 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_26_subditos_33af.m4a",
   "ms": 2786,
   "boca": "11110111101111000000111101111011110101101101111011100100"
  },
  "Mi malignidad, quedan 27 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_27_subditos_63ba.m4a",
   "ms": 2902,
   "boca": "11110111101111000000111101111011101111011011011110111001000"
  },
  "Mi malignidad, quedan 28 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_28_subditos_b6d0.m4a",
   "ms": 2833,
   "boca": "111101111011110000001111011011101111001101100111101100100"
  },
  "Mi malignidad, quedan 29 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_29_subditos_fa83.m4a",
   "ms": 2856,
   "boca": "1111011110111100000011110110111101011110011001111011101000"
  },
  "Mi malignidad, quedan 30 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_30_subditos_c110.m4a",
   "ms": 2670,
   "boca": "111101111011110000001111001111011110101110111101110100"
  },
  "Mi malignidad, quedan 31 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_31_subditos_5306.m4a",
   "ms": 2856,
   "boca": "1111011110111100000011110011101111011101101111011110100100"
  },
  "Mi malignidad, quedan 32 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_32_subditos_92c5.m4a",
   "ms": 2926,
   "boca": "11110111101111000000111100111101111011110011001111011101100"
  },
  "Mi malignidad, quedan 33 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_33_subditos_292c.m4a",
   "ms": 2926,
   "boca": "11110111101111000000111100111011011110101001001111011100100"
  },
  "Mi malignidad, quedan 34 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_34_subditos_d95f.m4a",
   "ms": 2972,
   "boca": "111101111011110000001111011110100111101101101001111011101100"
  },
  "Mi malignidad, quedan 35 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_35_subditos_84b1.m4a",
   "ms": 2995,
   "boca": "111101111011110000001111001111000110111101101100111101110100"
  },
  "Mi malignidad, quedan 36 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_36_subditos_b063.m4a",
   "ms": 2926,
   "boca": "11110111101111000000111100111011110111101101100111101100100"
  },
  "Mi malignidad, quedan 37 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_37_subditos_760a.m4a",
   "ms": 3019,
   "boca": "1111011110111100000011110011110111101111001011001111011101100"
  },
  "Mi malignidad, quedan 38 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_38_subditos_19a8.m4a",
   "ms": 2926,
   "boca": "11110111101111000000111100111101111011110100101111011100100"
  },
  "Mi malignidad, quedan 39 súbditos y una sopa": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_39_subditos_2b6b.m4a",
   "ms": 2995,
   "boca": "111101111011110000001111001111011110111101101001111011100100"
  },
  "Mi señor, despacio vienen. Quedan 20": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_3c90.m4a",
   "ms": 3344,
   "boca": "1111011110100000001101101111010000000000000000000000001111011100100"
  },
  "Mi señor, despacio vienen. Quedan 21": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_1c9d.m4a",
   "ms": 3437,
   "boca": "111101111010000000110110111101000000000000000000000000111101111010100"
  },
  "Mi señor, despacio vienen. Quedan 22": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_28c3.m4a",
   "ms": 3483,
   "boca": "1111011110100000001101101111010000000000000000000000001111011011110000"
  },
  "Mi señor, despacio vienen. Quedan 23": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_06d6.m4a",
   "ms": 3506,
   "boca": "11110111101000000011011011110100000000000000000000000011110111101110000"
  },
  "Mi señor, despacio vienen. Quedan 24": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_02d5.m4a",
   "ms": 3576,
   "boca": "111101111010000000110110111101000000000000000000000000111101111011100100"
  },
  "Mi señor, despacio vienen. Quedan 25": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_0c86.m4a",
   "ms": 3553,
   "boca": "111101111010000000110110111101000000000000000000000000111101111011100100"
  },
  "Mi señor, despacio vienen. Quedan 26": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_f41d.m4a",
   "ms": 3483,
   "boca": "1111011110100000001101101111010000000000000000000000001111011110110000"
  },
  "Mi señor, despacio vienen. Quedan 27": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_0c19.m4a",
   "ms": 3529,
   "boca": "11110111101000000011011011110100000000000000000000000011110111101110000"
  },
  "Mi señor, despacio vienen. Quedan 28": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_688f.m4a",
   "ms": 3529,
   "boca": "11110111101000000011011011110100000000000000000000000011110111011100100"
  },
  "Mi señor, despacio vienen. Quedan 29": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_5998.m4a",
   "ms": 3529,
   "boca": "11110111101000000011011011110100000000000000000000000011110111101110000"
  },
  "Mi señor, despacio vienen. Quedan 30": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_f135.m4a",
   "ms": 3320,
   "boca": "1111011110100000001101101111010000000000000000000000001111011110100"
  },
  "Mi señor, despacio vienen. Quedan 31": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_4db9.m4a",
   "ms": 3529,
   "boca": "11110111101000000011011011110100000000000000000000000011110111101110000"
  },
  "Mi señor, despacio vienen. Quedan 32": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_434a.m4a",
   "ms": 3622,
   "boca": "1111011110100000001101101111010000000000000000000000001111011110110110000"
  },
  "Mi señor, despacio vienen. Quedan 33": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_3c42.m4a",
   "ms": 3622,
   "boca": "1111011110100000001101101111010000000000000000000000000111101111010110000"
  },
  "Mi señor, despacio vienen. Quedan 34": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_5e8b.m4a",
   "ms": 3669,
   "boca": "11110111101000000011011011110100000000000000000000000011110011110011100100"
  },
  "Mi señor, despacio vienen. Quedan 35": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_e3ef.m4a",
   "ms": 3646,
   "boca": "1111011110100000001101101111010000000000000000000000001111011110100110110"
  },
  "Mi señor, despacio vienen. Quedan 36": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_7e94.m4a",
   "ms": 3622,
   "boca": "1111011110100000001101101111010000000000000000000000001111001111001110000"
  },
  "Mi señor, despacio vienen. Quedan 37": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_68b0.m4a",
   "ms": 3646,
   "boca": "1111011110100000001101101111010000000000000000000000001111011110101110100"
  },
  "Mi señor, despacio vienen. Quedan 38": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_be63.m4a",
   "ms": 3669,
   "boca": "11110111101000000011011011110100000000000000000000000011110111101111000100"
  },
  "Mi señor, despacio vienen. Quedan 39": {
   "a": "assets/audio/goblin_mi_senor_despacio_vienen_quedan_1066.m4a",
   "ms": 3622,
   "boca": "1111011110100000001101101111010000000000000000000000001111011110111100100"
  },
  "Mi señor, quedan 20": {
   "a": "assets/audio/goblin_mi_senor_quedan_20_2d4e.m4a",
   "ms": 1463,
   "boca": "111101111010000001111011100100"
  },
  "Mi señor, quedan 21": {
   "a": "assets/audio/goblin_mi_senor_quedan_21_f935.m4a",
   "ms": 1579,
   "boca": "11110111101000000111101101110000"
  },
  "Mi señor, quedan 22": {
   "a": "assets/audio/goblin_mi_senor_quedan_22_3842.m4a",
   "ms": 1602,
   "boca": "111101111010000001111011011110000"
  },
  "Mi señor, quedan 23": {
   "a": "assets/audio/goblin_mi_senor_quedan_23_189d.m4a",
   "ms": 1649,
   "boca": "111101111010000001111011011110000"
  },
  "Mi señor, quedan 24": {
   "a": "assets/audio/goblin_mi_senor_quedan_24_b8c2.m4a",
   "ms": 1718,
   "boca": "11110111101000000111101101011101100"
  },
  "Mi señor, quedan 25": {
   "a": "assets/audio/goblin_mi_senor_quedan_25_f75a.m4a",
   "ms": 1695,
   "boca": "1111011110100000011110110101100000"
  },
  "Mi señor, quedan 26": {
   "a": "assets/audio/goblin_mi_senor_quedan_26_fadf.m4a",
   "ms": 1649,
   "boca": "111101111010000001111011011110000"
  },
  "Mi señor, quedan 27": {
   "a": "assets/audio/goblin_mi_senor_quedan_27_1459.m4a",
   "ms": 1672,
   "boca": "1111011110100000011110110111100000"
  },
  "Mi señor, quedan 28": {
   "a": "assets/audio/goblin_mi_senor_quedan_28_595d.m4a",
   "ms": 1672,
   "boca": "1111011110100000011110111101000100"
  },
  "Mi señor, quedan 29": {
   "a": "assets/audio/goblin_mi_senor_quedan_29_fda8.m4a",
   "ms": 1649,
   "boca": "111101111010000001111011011110000"
  },
  "Mi señor, quedan 30": {
   "a": "assets/audio/goblin_mi_senor_quedan_30_2166.m4a",
   "ms": 1486,
   "boca": "111101111010000001111011110100"
  },
  "Mi señor, quedan 31": {
   "a": "assets/audio/goblin_mi_senor_quedan_31_ea8c.m4a",
   "ms": 1672,
   "boca": "1111011110100000011110011110110000"
  },
  "Mi señor, quedan 32": {
   "a": "assets/audio/goblin_mi_senor_quedan_32_a4f9.m4a",
   "ms": 1788,
   "boca": "111101111010000001111001110110110000"
  },
  "Mi señor, quedan 33": {
   "a": "assets/audio/goblin_mi_senor_quedan_33_7e2c.m4a",
   "ms": 1765,
   "boca": "111101111010000001111001111000110000"
  },
  "Mi señor, quedan 34": {
   "a": "assets/audio/goblin_mi_senor_quedan_34_ff81.m4a",
   "ms": 1811,
   "boca": "1111011110100000011110011110011101100"
  },
  "Mi señor, quedan 35": {
   "a": "assets/audio/goblin_mi_senor_quedan_35_54d6.m4a",
   "ms": 1788,
   "boca": "111101111010000001111001111001100100"
  },
  "Mi señor, quedan 36": {
   "a": "assets/audio/goblin_mi_senor_quedan_36_4992.m4a",
   "ms": 1765,
   "boca": "111101111010000001111001110101110000"
  },
  "Mi señor, quedan 37": {
   "a": "assets/audio/goblin_mi_senor_quedan_37_a9ae.m4a",
   "ms": 1788,
   "boca": "111101111010000001111001111011110000"
  },
  "Mi señor, quedan 38": {
   "a": "assets/audio/goblin_mi_senor_quedan_38_7b2b.m4a",
   "ms": 1811,
   "boca": "1111011110100000011110011110111001000"
  },
  "Mi señor, quedan 39": {
   "a": "assets/audio/goblin_mi_senor_quedan_39_1ac3.m4a",
   "ms": 1765,
   "boca": "111101111010000001111001111011100000"
  },
  "Mi malignidad, 20. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_20_los_he_5841.m4a",
   "ms": 2717,
   "boca": "1111011110111100000001111010111101011011110110110000000"
  },
  "Mi malignidad, 21. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_21_los_he_ef72.m4a",
   "ms": 2926,
   "boca": "11110111101111000000011101111000111100111101111010100000000"
  },
  "Mi malignidad, 22. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_22_los_he_0e58.m4a",
   "ms": 2879,
   "boca": "1111011110111100000001111011110111101111011110110110000000"
  },
  "Mi malignidad, 23. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_23_los_he_5682.m4a",
   "ms": 2972,
   "boca": "111101111011110000000111010111000111100111101111001100000000"
  },
  "Mi malignidad, 24. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_24_los_he_6d92.m4a",
   "ms": 3042,
   "boca": "1111011110111100000001111001101100011110111011110110010000000"
  },
  "Mi malignidad, 25. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_25_los_he_32bd.m4a",
   "ms": 2949,
   "boca": "11110111101111000000011110011110011110011110111101010000000"
  },
  "Mi malignidad, 26. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_26_los_he_e7ef.m4a",
   "ms": 2926,
   "boca": "11110111101111000000011101111000111100111101111010100000000"
  },
  "Mi malignidad, 27. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_27_los_he_2319.m4a",
   "ms": 2995,
   "boca": "111101111011110000001110111100110111101011011110110110000000"
  },
  "Mi malignidad, 28. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_28_los_he_c4b5.m4a",
   "ms": 2972,
   "boca": "111101111011110000000111011101110111101011011110110110000000"
  },
  "Mi malignidad, 29. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_29_los_he_0c21.m4a",
   "ms": 3042,
   "boca": "1111011110111100000001110111101000111101111011110110110000000"
  },
  "Mi malignidad, 30. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_30_los_he_5e88.m4a",
   "ms": 2670,
   "boca": "111101111011110000001111011110111100111101100100000000"
  },
  "Mi malignidad, 31. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_31_los_he_060e.m4a",
   "ms": 2902,
   "boca": "11110111101111000000111011110101111011110111101101100000000"
  },
  "Mi malignidad, 32. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_32_los_he_a648.m4a",
   "ms": 2995,
   "boca": "111101111011110000001111011110000111100111101111010110000000"
  },
  "Mi malignidad, 33. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_33_los_he_6e68.m4a",
   "ms": 3019,
   "boca": "1111011110111100000011110101110001111011110111101101100000000"
  },
  "Mi malignidad, 34. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_34_los_he_4a56.m4a",
   "ms": 3088,
   "boca": "11110111101111000000111101011101100111100111101111010110000000"
  },
  "Mi malignidad, 35. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_35_los_he_0d57.m4a",
   "ms": 3042,
   "boca": "1111011110111100000011110101110110111101111011110110110000000"
  },
  "Mi malignidad, 36. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_36_los_he_e174.m4a",
   "ms": 2995,
   "boca": "111101111011110000001110111101101111010111101111010110000000"
  },
  "Mi malignidad, 37. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_37_los_he_065c.m4a",
   "ms": 3042,
   "boca": "1111011110111100000011110111100110111100111101111010110000000"
  },
  "Mi malignidad, 38. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_38_los_he_29b9.m4a",
   "ms": 3019,
   "boca": "1111011110111100000011101111011101111010110111101101100000000"
  },
  "Mi malignidad, 39. Los he contado dos veces": {
   "a": "assets/audio/goblin_mi_malignidad_39_los_he_2353.m4a",
   "ms": 3065,
   "boca": "11110111101111000000111101111011001111011110111101100100000000"
  },
  "Mi señor, aún quedan 20. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_20_66db.m4a",
   "ms": 3274,
   "boca": "111101111010000011110011110111000000000000000000000000111101111000"
  },
  "Mi señor, aún quedan 21. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_21_6c58.m4a",
   "ms": 3413,
   "boca": "111101111010000011110011110111101000000000000000000000000111101101100"
  },
  "Mi señor, aún quedan 22. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_22_a954.m4a",
   "ms": 3437,
   "boca": "111101111010000011110011110111101100000000000000000000000111101111000"
  },
  "Mi señor, aún quedan 23. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_23_363e.m4a",
   "ms": 3483,
   "boca": "1111011110100000111100111101101011000000000000000000000000011110110100"
  },
  "Mi señor, aún quedan 24. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_24_0968.m4a",
   "ms": 3529,
   "boca": "11110111101000001111001111011110111000000000000000000000000111101111000"
  },
  "Mi señor, aún quedan 25. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_25_7111.m4a",
   "ms": 3483,
   "boca": "1111011110100000111100111101101011000000000000000000000000011110110100"
  },
  "Mi señor, aún quedan 26. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_26_5700.m4a",
   "ms": 3483,
   "boca": "1111011110100000111100111101101111000000000000000000000000011110110110"
  },
  "Mi señor, aún quedan 27. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_27_9325.m4a",
   "ms": 3460,
   "boca": "1111011110100000111100111101101111000000000000000000000000111101101100"
  },
  "Mi señor, aún quedan 28. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_28_164b.m4a",
   "ms": 3529,
   "boca": "11110111101000001111001111011110110010000000000000000000000111101110100"
  },
  "Mi señor, aún quedan 29. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_29_0710.m4a",
   "ms": 3460,
   "boca": "1111011110100000111100111101101111000000000000000000000000111101101100"
  },
  "Mi señor, aún quedan 30. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_30_292f.m4a",
   "ms": 3251,
   "boca": "111101111010000011110011110111000000000000000000000000111101101100"
  },
  "Mi señor, aún quedan 31. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_31_66a0.m4a",
   "ms": 3506,
   "boca": "11110111101000001111001111011101111000000000000000000000000111101101100"
  },
  "Mi señor, aún quedan 32. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_32_250a.m4a",
   "ms": 3576,
   "boca": "111101111010000011110011110011101101100000000000000000000000111101111000"
  },
  "Mi señor, aún quedan 33. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_33_db54.m4a",
   "ms": 3622,
   "boca": "1111011110100000111100111100111101011000000000000000000000000111101101100"
  },
  "Mi señor, aún quedan 34. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_34_b460.m4a",
   "ms": 3669,
   "boca": "11110111101000001111001111001110100110010000000000000000000000111101110100"
  },
  "Mi señor, aún quedan 35. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_35_e9f0.m4a",
   "ms": 3622,
   "boca": "1111011110100000111100111100111100011001000000000000000000000011110110100"
  },
  "Mi señor, aún quedan 36. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_36_f925.m4a",
   "ms": 3599,
   "boca": "111101111010000011110011110111101011100000000000000000000000011110110110"
  },
  "Mi señor, aún quedan 37. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_37_e76b.m4a",
   "ms": 3599,
   "boca": "111101111010000011110011110111101011100000000000000000000000011110110110"
  },
  "Mi señor, aún quedan 38. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_38_a205.m4a",
   "ms": 3599,
   "boca": "111101111010000011110011110111101110001000000000000000000000011110110110"
  },
  "Mi señor, aún quedan 39. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_aun_quedan_39_fd15.m4a",
   "ms": 3576,
   "boca": "111101111010000011110011110011110111100000000000000000000000011110110100"
  },
  "Vuestra Oscuridad, 20 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_20_mas_y_abc7.m4a",
   "ms": 2299,
   "boca": "0111011110011110110000000111011110101100111100"
  },
  "Vuestra Oscuridad, 21 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_21_mas_y_1575.m4a",
   "ms": 2392,
   "boca": "011101111001111011000000111011110111101100101100"
  },
  "Vuestra Oscuridad, 22 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_22_mas_y_47b0.m4a",
   "ms": 2392,
   "boca": "011101111001111011000000111011110111101100101000"
  },
  "Vuestra Oscuridad, 23 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_23_mas_y_e78f.m4a",
   "ms": 2461,
   "boca": "01110111100111101100000011110101110111101100101000"
  },
  "Vuestra Oscuridad, 24 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_24_mas_y_d4ce.m4a",
   "ms": 2485,
   "boca": "01110111100111101100000011110101101111000110111100"
  },
  "Vuestra Oscuridad, 25 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_25_mas_y_efe9.m4a",
   "ms": 2508,
   "boca": "011101111001111011000000111101011011110001101111000"
  },
  "Vuestra Oscuridad, 26 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_26_mas_y_6bf1.m4a",
   "ms": 2438,
   "boca": "0111011110011110110000001111011110111101110111100"
  },
  "Vuestra Oscuridad, 27 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_27_mas_y_be39.m4a",
   "ms": 2485,
   "boca": "01110111100111101100000011110111101111001100111100"
  },
  "Vuestra Oscuridad, 28 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_28_mas_y_e03a.m4a",
   "ms": 2438,
   "boca": "0111011110011110110000001110111011110101110101100"
  },
  "Vuestra Oscuridad, 29 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_29_mas_y_6299.m4a",
   "ms": 2438,
   "boca": "0111011110011110110000001111011110111101110101100"
  },
  "Vuestra Oscuridad, 30 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_30_mas_y_ec4e.m4a",
   "ms": 2276,
   "boca": "0111011110011110110000001111011110011001011000"
  },
  "Vuestra Oscuridad, 31 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_31_mas_y_0867.m4a",
   "ms": 2461,
   "boca": "01110111100111101100000011101111011110001101111000"
  },
  "Vuestra Oscuridad, 32 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_32_mas_y_2678.m4a",
   "ms": 2531,
   "boca": "011101111001111011000000111101101110111001100101100"
  },
  "Vuestra Oscuridad, 33 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_33_mas_y_346b.m4a",
   "ms": 2554,
   "boca": "0111011110011110110000001111011110101111011101011000"
  },
  "Vuestra Oscuridad, 34 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_34_mas_y_24a3.m4a",
   "ms": 2624,
   "boca": "01110111100111101100000011101100110110111011101111000"
  },
  "Vuestra Oscuridad, 35 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_35_mas_y_3219.m4a",
   "ms": 2601,
   "boca": "01110111100111101100000011101100110111101011101011000"
  },
  "Vuestra Oscuridad, 36 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_36_mas_y_b244.m4a",
   "ms": 2577,
   "boca": "0111011110011110110000001110111101100111001100111100"
  },
  "Vuestra Oscuridad, 37 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_37_mas_y_2584.m4a",
   "ms": 2577,
   "boca": "0111011110011110110000001110110111011110001100111000"
  },
  "Vuestra Oscuridad, 38 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_38_mas_y_b284.m4a",
   "ms": 2554,
   "boca": "0111011110011110110000001110111101011110011001111000"
  },
  "Vuestra Oscuridad, 39 más y a cenar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_39_mas_y_0004.m4a",
   "ms": 2508,
   "boca": "011101111001111011000000111011110111101011101111000"
  },
  "Mi señor, quedan 20. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_20_la_a4b1.m4a",
   "ms": 3762,
   "boca": "1111011110100000011110111001000000000000000000000111011110111100111011101000"
  },
  "Mi señor, quedan 21. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_21_la_71ce.m4a",
   "ms": 3878,
   "boca": "111101111010000001111011011100000000000000000000000111011110111101011001110100"
  },
  "Mi señor, quedan 22. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_22_la_e202.m4a",
   "ms": 3924,
   "boca": "1111011110100000011110110111100000000000000000000000111011110111101111001110100"
  },
  "Mi señor, quedan 23. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_23_la_0eaf.m4a",
   "ms": 3971,
   "boca": "11110111101000000111101101111000000000000000000000000111011110111101111011110100"
  },
  "Mi señor, quedan 24. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_24_la_4178.m4a",
   "ms": 4017,
   "boca": "111101111010000001111011010111011000000000000000000000111011110111100111011110100"
  },
  "Mi señor, quedan 25. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_25_la_7c5b.m4a",
   "ms": 3971,
   "boca": "11110111101000000111101101011001000000000000000000000111011110111101011001110100"
  },
  "Mi señor, quedan 26. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_26_la_3d6b.m4a",
   "ms": 3971,
   "boca": "11110111101000000111101101111000000000000000000000000111011110111101111011110100"
  },
  "Mi señor, quedan 27. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_27_la_e728.m4a",
   "ms": 3924,
   "boca": "1111011110100000011110110111100000000000000000000000111011110111101111001110100"
  },
  "Mi señor, quedan 28. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_28_la_3ec7.m4a",
   "ms": 3947,
   "boca": "1111011110100000011110111101000100000000000000000000011101111011110011101111000"
  },
  "Mi señor, quedan 29. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_29_la_6c5f.m4a",
   "ms": 3947,
   "boca": "1111011110100000011110110111100000000000000000000000011101111011110011101111000"
  },
  "Mi señor, quedan 30. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_30_la_16a8.m4a",
   "ms": 3762,
   "boca": "1111011110100000011110111101000000000000000000000111011110111100111011110000"
  },
  "Mi señor, quedan 31. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_31_la_317e.m4a",
   "ms": 3994,
   "boca": "11110111101000000111100111101101000000000000000000000111101111011110011001110100"
  },
  "Mi señor, quedan 32. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_32_la_d61b.m4a",
   "ms": 4064,
   "boca": "1111011110100000011110011101101100000000000000000000000111011110111101111001110100"
  },
  "Mi señor, quedan 33. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_33_la_43f3.m4a",
   "ms": 4064,
   "boca": "1111011110100000011110011110001100000000000000000000000111011110111101011011110100"
  },
  "Mi señor, quedan 34. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_34_la_ef6f.m4a",
   "ms": 4133,
   "boca": "11110111101000000111100111100111001000000000000000000000111011110111101011001110100"
  },
  "Mi señor, quedan 35. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_35_la_9b19.m4a",
   "ms": 4087,
   "boca": "1111011110100000011110011110011001100000000000000000000111011110111101011001110100"
  },
  "Mi señor, quedan 36. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_36_la_00d2.m4a",
   "ms": 4064,
   "boca": "1111011110100000011110011101011100000000000000000000000111011110111101011011110100"
  },
  "Mi señor, quedan 37. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_37_la_c9ff.m4a",
   "ms": 4064,
   "boca": "1111011110100000011110011110111100000000000000000000000111011110111100111011110000"
  },
  "Mi señor, quedan 38. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_38_la_1072.m4a",
   "ms": 4087,
   "boca": "1111011110100000011110111101111011000000000000000000000011110111101111011101110100"
  },
  "Mi señor, quedan 39. La cola llega hasta el foso": {
   "a": "assets/audio/goblin_mi_senor_quedan_39_la_9954.m4a",
   "ms": 4040,
   "boca": "111101111010000001111001111011110000000000000000000000011011110111101011001110100"
  },
  "Mi señor, solo 20. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_20_ya_d411.m4a",
   "ms": 3297,
   "boca": "111101111010000000111101100000000000000000000000001111011110010000"
  },
  "Mi señor, solo 21. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_21_ya_df30.m4a",
   "ms": 3460,
   "boca": "1111011110100000001111011011000000000000000000000000011110111100100000"
  },
  "Mi señor, solo 22. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_22_ya_e41b.m4a",
   "ms": 3506,
   "boca": "11110111101000000011110110111100000000000000000000000011110111100100000"
  },
  "Mi señor, solo 23. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_23_ya_59e2.m4a",
   "ms": 3553,
   "boca": "111101111010000000111101101011000000000000000000000000011110111101100000"
  },
  "Mi señor, solo 24. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_24_ya_cd1f.m4a",
   "ms": 3576,
   "boca": "111101111010000000111101101011001000000000000000000000001111011110110000"
  },
  "Mi señor, solo 25. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_25_ya_e4a5.m4a",
   "ms": 3529,
   "boca": "11110111101000000011110111101000000000000000000000000001111011110110000"
  },
  "Mi señor, solo 26. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_26_ya_6d70.m4a",
   "ms": 3506,
   "boca": "11110111101000000011110111101000000000000000000000000011110111100100000"
  },
  "Mi señor, solo 27. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_27_ya_5077.m4a",
   "ms": 3483,
   "boca": "1111011110100000001111011110110000000000000000000000001111011110110000"
  },
  "Mi señor, solo 28. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_28_ya_b060.m4a",
   "ms": 3529,
   "boca": "11110111101000000011110110111000000000000000000000000001111011110110000"
  },
  "Mi señor, solo 29. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_29_ya_59c3.m4a",
   "ms": 3529,
   "boca": "11110111101000000011110110111100000000000000000000000011110111100110000"
  },
  "Mi señor, solo 30. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_30_ya_a2ba.m4a",
   "ms": 3320,
   "boca": "1111011110100000001111011101000000000000000000000001111011100110000"
  },
  "Mi señor, solo 31. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_31_ya_9c31.m4a",
   "ms": 3576,
   "boca": "111101111010000000111101110111100000000000000000000000011110111100110000"
  },
  "Mi señor, solo 32. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_32_ya_c990.m4a",
   "ms": 3599,
   "boca": "111101111010000000111101111011110000000000000000000000001111011110011010"
  },
  "Mi señor, solo 33. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_33_ya_d638.m4a",
   "ms": 3669,
   "boca": "11110111101000000011110011110011100000000000000000000000011110111100110100"
  },
  "Mi señor, solo 34. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_34_ya_3f63.m4a",
   "ms": 3669,
   "boca": "11110111101000000011110111011011101000000000000000000000001111011100110000"
  },
  "Mi señor, solo 35. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_35_ya_3c06.m4a",
   "ms": 3715,
   "boca": "111101111010000000111101111010111001000000000000000000000011110111100110000"
  },
  "Mi señor, solo 36. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_36_ya_47f2.m4a",
   "ms": 3669,
   "boca": "11110111101000000011110111101011100000000000000000000000001111011100110100"
  },
  "Mi señor, solo 37. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_37_ya_b2e7.m4a",
   "ms": 3646,
   "boca": "1111011110100000001111011110111100000000000000000000000001111011110110000"
  },
  "Mi señor, solo 38. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_38_ya_39bd.m4a",
   "ms": 3669,
   "boca": "11110111101000000011110111101110001000000000000000000000001111011100110000"
  },
  "Mi señor, solo 39. Ya huele a cena": {
   "a": "assets/audio/goblin_mi_senor_solo_39_ya_48dc.m4a",
   "ms": 3692,
   "boca": "11110111101000000011110111101111000000000000000000000000001111011100110100"
  },
  "Mi malignidad, quedan 20. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_20_casi_7885.m4a",
   "ms": 3320,
   "boca": "1111011110111100000011110110001000000000000000000000111101011000000"
  },
  "Mi malignidad, quedan 21. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_21_casi_6454.m4a",
   "ms": 3460,
   "boca": "1111011110111100000011110110111000000000000000000000001111010011000000"
  },
  "Mi malignidad, quedan 22. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_22_casi_7666.m4a",
   "ms": 3483,
   "boca": "1111011110111100000011110111101100000000000000000000000111101001100000"
  },
  "Mi malignidad, quedan 23. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_23_casi_c073.m4a",
   "ms": 3529,
   "boca": "11110111101111000000111101101111000000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 24. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_24_casi_3dbe.m4a",
   "ms": 3576,
   "boca": "111101111011110000001111011010111011000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 25. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_25_casi_719d.m4a",
   "ms": 3553,
   "boca": "111101111011110000001111011010110010000000000000000000001111010011000000"
  },
  "Mi malignidad, quedan 26. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_26_casi_718c.m4a",
   "ms": 3553,
   "boca": "111101111011110000001111011011110000000000000000000000001111010111000000"
  },
  "Mi malignidad, quedan 27. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_27_casi_5314.m4a",
   "ms": 3506,
   "boca": "11110111101111000000111101101111000000000000000000000001111010011000000"
  },
  "Mi malignidad, quedan 28. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_28_casi_ba76.m4a",
   "ms": 3529,
   "boca": "11110111101111000000111101111010001000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 29. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_29_casi_67a7.m4a",
   "ms": 3506,
   "boca": "11110111101111000000111101101111000000000000000000000001111010011000000"
  },
  "Mi malignidad, quedan 30. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_30_casi_8fb8.m4a",
   "ms": 3320,
   "boca": "1111011110111100000011110111001000000000000000000000111101011000000"
  },
  "Mi malignidad, quedan 31. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_31_casi_5253.m4a",
   "ms": 3576,
   "boca": "111101111011110000001111011110111010000000000000000000001111010011000000"
  },
  "Mi malignidad, quedan 32. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_32_casi_54fc.m4a",
   "ms": 3646,
   "boca": "1111011110111100000011110011110111100000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 33. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_33_casi_b403.m4a",
   "ms": 3646,
   "boca": "1111011110111100000011110011110011100000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 34. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_34_casi_8ffb.m4a",
   "ms": 3692,
   "boca": "11110111101111000000111100111100111001000000000000000000000111101001100000"
  },
  "Mi malignidad, quedan 35. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_35_casi_589c.m4a",
   "ms": 3669,
   "boca": "11110111101111000000111101111010110011000000000000000000001111010011000000"
  },
  "Mi malignidad, quedan 36. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_36_casi_3964.m4a",
   "ms": 3646,
   "boca": "1111011110111100000011110011110011100000000000000000000000111101011100000"
  },
  "Mi malignidad, quedan 37. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_37_casi_c1c4.m4a",
   "ms": 3622,
   "boca": "1111011110111100000011110111101011100000000000000000000000111101011000000"
  },
  "Mi malignidad, quedan 38. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_38_casi_5642.m4a",
   "ms": 3669,
   "boca": "11110111101111000000111100111101110111000000000000000000000111100011000000"
  },
  "Mi malignidad, quedan 39. Casi estamos": {
   "a": "assets/audio/goblin_mi_malignidad_quedan_39_casi_aef1.m4a",
   "ms": 3622,
   "boca": "1111011110111100000011110111101111000000000000000000000001111010011000000"
  },
  "¡Oíd, oíd! ¡Se proclama el edicto del día!": {
   "a": "assets/audio/goblin_oid_oid_se_proclama_el_5d92.m4a",
   "ms": 2949,
   "boca": "11110000111100000000000000000000011110111101111001111011110"
  },
  "¡Oíd, oíd! ¡Edicto nuevo, recién salido de la cama!": {
   "a": "assets/audio/goblin_oid_oid_edicto_nuevo_recien_5379.m4a",
   "ms": 3669,
   "boca": "11110000111100000000000000000001111001111011100000111011110111101111010110"
  },
  "Las doce de la noche, mi señor. Se acabaron las audiencias": {
   "a": "assets/audio/goblin_las_doce_de_la_noche_0eed.m4a",
   "ms": 3947,
   "boca": "1110111101111001000000111101110000000000000000000000011101111011110111100010000"
  },
  "Fin de las audiencias por hoy. ¡Todos a cenar!": {
   "a": "assets/audio/goblin_fin_de_las_audiencias_por_4f5e.m4a",
   "ms": 2995,
   "boca": "011110111100111011001111000000000000000000000011110110111100"
  },
  "Apago la vela del tintero. Hasta mañana": {
   "a": "assets/audio/goblin_apago_la_vela_del_tintero_c32c.m4a",
   "ms": 2856,
   "boca": "1111011110111100110011100000000000000000000011110111100000"
  },
  "Mi señor, el arca está vacía y la tropa no cobra. Si sigue así, se amotinan. Denegad lo que cueste dinero unos días. Yo ya he empezado a contar también los botones.": {
   "a": "assets/audio/goblin_mi_senor_el_arca_esta_f053.m4a",
   "ms": 11262,
   "boca": "1111011110100000111101111001111011110110110111101111000000000000000000000001111011110111000000111101101000000000000000000000001111011011110111101111011110011100000000000000000000000000111101111001111011110111101111001011000000"
  },
  "Mi señor, lo que cueste dinero, mejor que no. La tropa no cobra": {
   "a": "assets/audio/goblin_mi_senor_lo_que_cueste_92b7.m4a",
   "ms": 4505,
   "boca": "1111011110100000011110111011110111000001111011001010000000000000000000000110111101101101000"
  },
  "Mi señor, la tropa pregunta por su paga. Otra vez": {
   "a": "assets/audio/goblin_mi_senor_la_tropa_pregunta_cf1b.m4a",
   "ms": 3738,
   "boca": "111101111010000001101101111011110011110110100000000000000000000001101111000"
  },
  "Mi señor, el arca se vacía deprisa. Si concedéis menos cosas que cuesten dinero, aguanta. Si no, pronto pagaremos a la tropa con abrazos.": {
   "a": "assets/audio/goblin_mi_senor_el_arca_se_6ef4.m4a",
   "ms": 9381,
   "boca": "11110111101000001111000111101011110111101000000000000000000000011011101111011110101111001101111011110110000011110001000000000000000000000001111010000001111011110111101110110110111100000000"
  },
  "Mi señor, el arca se vacía. Menos cosas que cuesten dinero": {
   "a": "assets/audio/goblin_mi_senor_el_arca_se_1ab2.m4a",
   "ms": 4296,
   "boca": "11110111101000001111010111101011100000000000000000000000111101011110101001101111011110"
  },
  "Mi señor, el tesorero ha empezado a llorar en verso": {
   "a": "assets/audio/goblin_mi_senor_el_tesorero_ha_54df.m4a",
   "ms": 2763,
   "boca": "11110111101000001110111101111011110111101111010010000000"
  },
  "Mi señor, en la Torre se conspira: nadie os tiene miedo y hay quien ya se prueba la corona. Que os teman un poco: un rayo de vez en cuando, o la mazmorra. Yo toco algo tenso para ambientar.": {
   "a": "assets/audio/goblin_mi_senor_en_la_torre_b870.m4a",
   "ms": 11471,
   "boca": "11110111101000001111001111011110101111000001111011110011110111100111011110111101111010111101000000000000000000000011110111101011011100001111011110111011011110000011110100110010000000000000000000000011110011110111101101110011011100"
  },
  "Mi señor, se conspira. Un rayo de vez en cuando no viene mal": {
   "a": "assets/audio/goblin_mi_senor_se_conspira_un_63f2.m4a",
   "ms": 4272,
   "boca": "11110111101000000011110101111000000000000000000001111011110111101110111101111011011000"
  },
  "Mi señor, alguien se prueba vuestra corona. Un poco de miedo, por favor": {
   "a": "assets/audio/goblin_mi_senor_alguien_se_prueba_0f49.m4a",
   "ms": 4876,
   "boca": "11110111101000001111011110011110111101011110000000000000000000000011110111101111010000001101111000"
  },
  "Mi señor, la Resistencia del Bien crece: los humanos y los elfos están hartos. Conceded algo a los humanos y a los elfos, y si podéis, perdonad algún impuesto. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_5fed.m4a",
   "ms": 11935,
   "boca": "11110111101000000111101110111011110111011101000000111101111011110111011110011110001000000000000000000000001110111101111011110111101111011101100000111101111010000001111011110011100010001000000000000000000000011110111101111011101111011100100"
  },
  "Mi señor, algo para los humanos y los elfos. Lo de las antorchas va en serio": {
   "a": "assets/audio/goblin_mi_senor_algo_para_los_e0d8.m4a",
   "ms": 5039,
   "boca": "11110111101000001111010111101111011110111100000000000000000000000000001111011110011011110111001100000"
  },
  "Mi señor, la Resistencia ya vende camisetas. Algo para los humanos": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_ya_9acb.m4a",
   "ms": 4714,
   "boca": "11110111101000000111101110111011110111101101110110000000000000000000000011110111101111011000000"
  },
  "Mi señor, Tobías el Elegido se está despertando: os ven como un usurpador. Conceded lo de cultura, honor, escuelas y fiestas, y no fulminéis a más héroes, que cada mártir lo despierta un poco. Tengo la profecía archivada, por si acaso.": {
   "a": "assets/audio/goblin_mi_senor_tobias_el_elegido_4529.m4a",
   "ms": 14512,
   "boca": "111101111010000001111011110101111011100111101111011100000111101111011110110011110000000000000000000000111011110111011011110000111101000011101111011011100100000011110011110111101011110000000000001011110110111101100111101001101000000000000000000000011110101111011110111100100000001111001110100"
  },
  "Mi señor, nada de fulminar héroes. Y algo de cultura, por favor": {
   "a": "assets/audio/goblin_mi_senor_nada_de_fulminar_d555.m4a",
   "ms": 4505,
   "boca": "1111011110100000011110111011110111101000000000000000000000001111011101101111000011101111000"
  },
  "Mi señor, Tobías ha bostezado. Fiestas y escuelas, que eso duerme a cualquiera": {
   "a": "assets/audio/goblin_mi_senor_tobias_ha_bostezado_b6c5.m4a",
   "ms": 5178,
   "boca": "11110111101000000111101111010101110000000000000000000000001110111101011110000000011110111101110110111100"
  },
  "Mi señor, el reino vecino se crece: el ejército está flojo y al otro lado del río no os temen. Conceded lo que pidan los soldados. Allí ya han comprado flotadores.": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_83bf.m4a",
   "ms": 10333,
   "boca": "111101111010000011110111101011110101110100000011110111100110110111011110110111101111011110111100110000000000000000000000000111011110110101111011110111010000000000000000000000011110111100111101110111101100000"
  },
  "Mi señor, lo que pidan los soldados, concedido. Hay flotadores en el río": {
   "a": "assets/audio/goblin_mi_senor_lo_que_pidan_e560.m4a",
   "ms": 4969,
   "boca": "1111011110100000011110111101111011110000000011101111010000000000000000000001110111100111101110111100"
  },
  "Mi señor, el reino vecino nos mira raro. Más ejército": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_bd8c.m4a",
   "ms": 4226,
   "boca": "1111011110100000111101111010111101111011110100000000000000000000000001111010111100100"
  },
  "Mi señor, los orcos veteranos echan de menos la guerra. Atended lo que pidan los soldados y que cobren a su hora, o se irán a invadir algo por su cuenta. Y eso se paga.": {
   "a": "assets/audio/goblin_mi_senor_los_orcos_veteranos_eca7.m4a",
   "ms": 10101,
   "boca": "11110111101000000111101011011110111101111011110111101110110000000000000000000001101111011110011110111101111011101011110111101110000011110111101111011110010110110001000000000000000000000011110111101101100"
  },
  "Mi señor, a los soldados, algo. Los veteranos se aburren": {
   "a": "assets/audio/goblin_mi_senor_a_los_soldados_fa57.m4a",
   "ms": 4342,
   "boca": "111101111010000011110111101110000001110010000000000000000000000111101111011110111100000"
  },
  "Mi señor, un orco veterano ha invadido una huerta. De momento, una": {
   "a": "assets/audio/goblin_mi_senor_un_orco_veterano_2799.m4a",
   "ms": 4737,
   "boca": "11110111101000001111010111011110111101111011110110010000000000000000000000001111011010000011110"
  },
  "Mi señor, se prepara una huelga: los oficios y las minas están descontentos. Conceded lo de trabajo, gremios y horarios. Si paran, no entra una moneda.": {
   "a": "assets/audio/goblin_mi_senor_se_prepara_una_3ed1.m4a",
   "ms": 10240,
   "boca": "1111011110100000001101111011110111100000011110111011110111101101101111001100100000000000000000000000000011110111101101111001100000011110111101110000000000000000000000000001111011100000011110111101111000100"
  },
  "Mi señor, lo de trabajo y gremios, concedido. Que viene huelga": {
   "a": "assets/audio/goblin_mi_senor_lo_de_trabajo_5131.m4a",
   "ms": 4621,
   "boca": "111101111010000001111011110011110110000000000011011110100000000000000000000001111011110101100"
  },
  "Mi señor, los gremios ensayan consignas. Riman fatal": {
   "a": "assets/audio/goblin_mi_senor_los_gremios_ensayan_2bc3.m4a",
   "ms": 4226,
   "boca": "1111011110100000011110111101111011101101110000000000000000000000000000111101011110000"
  },
  "Mi señor, hay hambre en el reino. Conceded lo de comida y animales unos días. He visto a un mediano mirar con cariño a otro mediano.": {
   "a": "assets/audio/goblin_mi_senor_hay_hambre_en_e1aa.m4a",
   "ms": 8406,
   "boca": "1111011110100000111101111011110100000000000000000000000001111011110110111101111011110111101011100000000000000000000000011110011110111101111011001101111011110111101100000"
  },
  "Mi señor, lo de comida, concedido. Hay hambre": {
   "a": "assets/audio/goblin_mi_senor_lo_de_comida_e0b5.m4a",
   "ms": 3901,
   "boca": "1111011110100000011110111101100000000111011110100000000000000000000011110111100"
  },
  "Mi señor, en las aldeas ya cuecen las suelas. Algo de comida": {
   "a": "assets/audio/goblin_mi_senor_en_las_aldeas_a931.m4a",
   "ms": 4249,
   "boca": "1111011110100000111101111011011001101110111100000000000000000000000001111011011110100"
  },
  "Mi señor, hay corrupción: los goblins se han acomodado y el papeleo esconde cosas. Decid que no a los goblins de vez en cuando. A mí no, que soy primo.": {
   "a": "assets/audio/goblin_mi_senor_hay_corrupcion_los_2ec6.m4a",
   "ms": 9567,
   "boca": "111101111010000011110111001110000011110111101111011110111100110111101111011110011001000000000000000000000000110110011110101111001111001001100000000000000000000000011110111000000011110101110000"
  },
  "Mi señor, a los goblins, algún «no». Menos a mí": {
   "a": "assets/audio/goblin_mi_senor_a_los_goblins_dfb7.m4a",
   "ms": 3901,
   "boca": "1111011110100000111101111010000011110110011110000000000000000000001111011110000"
  },
  "Mi señor, el arca tiene un agujero con forma de goblin": {
   "a": "assets/audio/goblin_mi_senor_el_arca_tiene_593b.m4a",
   "ms": 2902,
   "boca": "11110111101000001111001100111101110111101110111101010000000"
  },
  "Mi señor, los humanos os odian. Dadles algo, aunque sea poco: si siguen así votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_humanos_os_4458.m4a",
   "ms": 7732,
   "boca": "11110111101000000111101111010111101110000000000000000000000001111011110110000011101111001101100000011110111101111011110110111101101111001111011110000111100"
  },
  "Mi señor, los orcos os odian. Dadles algo, aunque sea poco: si siguen así votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_orcos_os_d7a2.m4a",
   "ms": 7593,
   "boca": "11110111101000000111101011110111101000000000000000000000000111101111010000011110111100110110000001111011110111101111011011110100111101111011110110010100"
  },
  "Mi señor, los goblins os odian. Dadles algo, aunque sea poco: si siguen así votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_goblins_os_75c2.m4a",
   "ms": 7616,
   "boca": "111101111010000001111011110111101110000000000000000000000001111011110110000011101111011100100000011110111101111011110111101111001111001111011110000111100"
  },
  "Mi señor, los enanos os odian. Dadles algo, aunque sea poco: si siguen así votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_enanos_os_5739.m4a",
   "ms": 7686,
   "boca": "1111011110100000011110111101111011110000000000000000000000001111011110110000011101111011100100000011110111101111011110111101111001111001111011110000111100"
  },
  "Mi señor, los elfos os odian. Dadles algo, aunque sea poco: si siguen así votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_elfos_os_ec2c.m4a",
   "ms": 7616,
   "boca": "111101111010000001111010111101111010000000000000000000000001111011110100000011110111101101100000011110111101111011110110111101101111001111011110100101100"
  },
  "Mi señor, los medianos os odian. Dadles algo, aunque sea poco: si siguen así votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_medianos_os_47c4.m4a",
   "ms": 7756,
   "boca": "111101111010000001111011110111101111010000000000000000000000001111011110100000111101111001101100000011110111101111011110110111101001111001111011110100101000"
  },
  "Mi señor, los trolls os odian. Dadles algo, aunque sea poco: si siguen así votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_trolls_os_71dc.m4a",
   "ms": 7639,
   "boca": "111101111010000001110111101111011110000000000000000000000001111011110110000011101111011110100000011110111101111011110111101111000111101111011110000111100"
  },
  "Mi señor, los esqueletos os odian. Dadles algo, aunque sea poco: si siguen así votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_esqueletos_os_6443.m4a",
   "ms": 7848,
   "boca": "1111011110100000011110101111011110111101000000000000000000000000111101111011000001111011110110110000001111011110111101111011011110110111100111101111010010110"
  },
  "Mi señor, los zombis os odian. Dadles algo, aunque sea poco: si siguen así votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_zombis_os_9c40.m4a",
   "ms": 7663,
   "boca": "1111011110100000011101111011110111100000000000000000000000001111011110100000111101111001101100000011110111101111011110110111101001111011110111101100111000"
  },
  "Mi señor, los fantasmas os odian. Dadles algo, aunque sea poco: si siguen así votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_fantasmas_os_9323.m4a",
   "ms": 7848,
   "boca": "1111011110100000011101110111101111011110000000000000000000000001111011110110000011101111011110100000011110111101111001111011110111101111001111011110000111100"
  },
  "Mi señor, a los humanos, algo. Os odian": {
   "a": "assets/audio/goblin_mi_senor_a_los_humanos_a140.m4a",
   "ms": 3622,
   "boca": "1111011110100000111101111011000000111100000000000000000000000111101111000"
  },
  "Mi señor, a los orcos, algo. Os odian": {
   "a": "assets/audio/goblin_mi_senor_a_los_orcos_0154.m4a",
   "ms": 3646,
   "boca": "1111011110100000111101111011100000111101000000000000000000000011110111100"
  },
  "Mi señor, a los goblins, algo. Os odian": {
   "a": "assets/audio/goblin_mi_senor_a_los_goblins_49ac.m4a",
   "ms": 3553,
   "boca": "111101111010000011110111101000000111010000000000000000000000111101111000"
  },
  "Mi señor, a los enanos, algo. Os odian": {
   "a": "assets/audio/goblin_mi_senor_a_los_enanos_93e4.m4a",
   "ms": 3576,
   "boca": "111101111010000011110111101100000111101000000000000000000000111101111000"
  },
  "Mi señor, a los elfos, algo. Os odian": {
   "a": "assets/audio/goblin_mi_senor_a_los_elfos_abc5.m4a",
   "ms": 3576,
   "boca": "111101111010000011110111011100000111011000000000000000000000111101111000"
  },
  "Mi señor, a los medianos, algo. Os odian": {
   "a": "assets/audio/goblin_mi_senor_a_los_medianos_8c49.m4a",
   "ms": 3622,
   "boca": "1111011110100000111101111011100000011110000000000000000000000111101111000"
  },
  "Mi señor, a los trolls, algo. Os odian": {
   "a": "assets/audio/goblin_mi_senor_a_los_trolls_2d7b.m4a",
   "ms": 3669,
   "boca": "11110111101000001111001111010000000111101000000000000000000000111101111000"
  },
  "Mi señor, a los esqueletos, algo. Os odian": {
   "a": "assets/audio/goblin_mi_senor_a_los_esqueletos_820e.m4a",
   "ms": 3762,
   "boca": "1111011110100000111101110111011000000111001000000000000000000000111101110000"
  },
  "Mi señor, a los zombis, algo. Os odian": {
   "a": "assets/audio/goblin_mi_senor_a_los_zombis_12b7.m4a",
   "ms": 3576,
   "boca": "111101111010000011110011110100000111101000000000000000000000111101111000"
  },
  "Mi señor, a los fantasmas, algo. Os odian": {
   "a": "assets/audio/goblin_mi_senor_a_los_fantasmas_eefe.m4a",
   "ms": 3762,
   "boca": "1111011110100000111100111101011000000111101000000000000000000000111101111000"
  },
  "Mi señor, los humanos han puesto vuestro nombre a una enfermedad": {
   "a": "assets/audio/goblin_mi_senor_los_humanos_han_55ec.m4a",
   "ms": 3112,
   "boca": "111101111010000001111011110111011110011101111011110110010001110"
  },
  "Mi señor, los orcos han puesto vuestro nombre a una enfermedad": {
   "a": "assets/audio/goblin_mi_senor_los_orcos_han_47e7.m4a",
   "ms": 3065,
   "boca": "11110111101000000111101011110011011011011110111101110010001100"
  },
  "Mi señor, los goblins han puesto vuestro nombre a una enfermedad": {
   "a": "assets/audio/goblin_mi_senor_los_goblins_han_dc20.m4a",
   "ms": 3065,
   "boca": "11110111101000000111101111011011011011011110111101110010001100"
  },
  "Mi señor, los enanos han puesto vuestro nombre a una enfermedad": {
   "a": "assets/audio/goblin_mi_senor_los_enanos_han_fba0.m4a",
   "ms": 3065,
   "boca": "11110111101000000111101111011011101111001111011110110010101100"
  },
  "Mi señor, los elfos han puesto vuestro nombre a una enfermedad": {
   "a": "assets/audio/goblin_mi_senor_los_elfos_han_211c.m4a",
   "ms": 3019,
   "boca": "1111011110100000011110011110111101111001111011110110010001100"
  },
  "Mi señor, los medianos han puesto vuestro nombre a una enfermedad": {
   "a": "assets/audio/goblin_mi_senor_los_medianos_han_cc2c.m4a",
   "ms": 3158,
   "boca": "1111011110100000011110111101111011011011011110111101110010001100"
  },
  "Mi señor, los trolls han puesto vuestro nombre a una enfermedad": {
   "a": "assets/audio/goblin_mi_senor_los_trolls_han_93a2.m4a",
   "ms": 3088,
   "boca": "11110111101000000111011110111011101011011110111101110011000110"
  },
  "Mi señor, los esqueletos han puesto vuestro nombre a una enfermedad": {
   "a": "assets/audio/goblin_mi_senor_los_esqueletos_han_e3b3.m4a",
   "ms": 3228,
   "boca": "11110111101000000111100111101111001101111001111011110110011000110"
  },
  "Mi señor, los zombis han puesto vuestro nombre a una enfermedad": {
   "a": "assets/audio/goblin_mi_senor_los_zombis_han_6b99.m4a",
   "ms": 3065,
   "boca": "11110111101000000111011110111011101111001111011110110010000100"
  },
  "Mi señor, los fantasmas han puesto vuestro nombre a una enfermedad": {
   "a": "assets/audio/goblin_mi_senor_los_fantasmas_han_d936.m4a",
   "ms": 3228,
   "boca": "11110111101000000111101011110011101110101101111011110111011010110"
  },
  "Mi señor, la Reina está harta. Conceded lo de la corte y las fiestas, y no repitáis siempre la misma sentencia. Ayer suspiró tan fuerte que se apagaron tres velas.": {
   "a": "assets/audio/goblin_mi_senor_la_reina_esta_1c19.m4a",
   "ms": 10356,
   "boca": "1111011110100000011110111101001111001000000000000000000000011011110111100111011110011100110000001111011110111101111011110111010010001100000000000000000000011110111101111011101111010111101111011110110110100000"
  },
  "Mi señor, la Reina. Algo de fiestas, por favor": {
   "a": "assets/audio/goblin_mi_senor_la_reina_algo_98a7.m4a",
   "ms": 3854,
   "boca": "111101111010000001111011110000000000000000000011110111101011000000001101111000"
  },
  "Mi señor, la Reina ha preguntado cuánto cuesta un divorcio. Por saber": {
   "a": "assets/audio/goblin_mi_senor_la_reina_ha_6859.m4a",
   "ms": 4574,
   "boca": "11110111101000000111101111011110011110111010011011110111000100000000000000000000000111101100"
  },
  "Mi señor, ya no os teme nadie. Un niño os ha imitado en la plaza y le ha salido muy bien. Un poco de mazmorra de vez en cuando.": {
   "a": "assets/audio/goblin_mi_senor_ya_no_os_13b0.m4a",
   "ms": 8127,
   "boca": "1111011110100000001111011110111101000000000000000000000011110111101111011110101101110111101111011110110110000000000000000000000001110111101110011110011110110110100"
  },
  "Mi señor, un poco de mazmorra. Ya no os teme ni el gato": {
   "a": "assets/audio/goblin_mi_senor_un_poco_de_eef2.m4a",
   "ms": 4110,
   "boca": "11110111101000001111011110111011110100000000000000000000000111101011110111101101000"
  },
  "Mi señor, la cola entra silbando. Eso no puede ser": {
   "a": "assets/audio/goblin_mi_senor_la_cola_entra_8c2a.m4a",
   "ms": 3831,
   "boca": "11110111101000000111011110111101111000000000000000000000000111101101111011100"
  },
  "Mi señor, el pueblo no os quiere. Decid que sí más a menudo: casi siempre sale gratis.": {
   "a": "assets/audio/goblin_mi_senor_el_pueblo_no_627d.m4a",
   "ms": 5596,
   "boca": "1111011110100000111101111011110110000000000000000000000001101100111101111011110100000001111011110111101011000000"
  },
  "Mi señor, algún «sí» más. Casi siempre sale gratis": {
   "a": "assets/audio/goblin_mi_senor_algun_si_mas_a123.m4a",
   "ms": 4621,
   "boca": "111101111010000011110111000001111000000011110000000000000000000000011110111101111011110010000"
  },
  "Mi señor, han quemado un muñeco con vuestra cara. Lo han hecho muy parecido": {
   "a": "assets/audio/goblin_mi_senor_han_quemado_un_b7a8.m4a",
   "ms": 4714,
   "boca": "11110111101000001111011110111101101101111001101110000000000000000000000111101111011110101101000"
  },
  "Mi señor, si las elecciones fueran hoy, las perderíais. Los que menos os votan son los humanos: dadles algo antes del último día.": {
   "a": "assets/audio/goblin_mi_senor_si_las_elecciones_fb33.m4a",
   "ms": 7895,
   "boca": "11110111101000000011110111011110000111101100000011001111011000000000000000000000000001111011110111101111011110111101010000000011110111101111010111101110111100"
  },
  "Mi señor, si las elecciones fueran hoy, las perderíais. Los que menos os votan son los orcos: dadles algo antes del último día.": {
   "a": "assets/audio/goblin_mi_senor_si_las_elecciones_55bd.m4a",
   "ms": 7848,
   "boca": "1111011110100000001111011101111000011110110000001110111101100000000000000000000000000111101111011110111101111011110001000000001111011110111100011110110011100"
  },
  "Mi señor, si las elecciones fueran hoy, las perderíais. Los que menos os votan son los goblins: dadles algo antes del último día.": {
   "a": "assets/audio/goblin_mi_senor_si_las_elecciones_a191.m4a",
   "ms": 7709,
   "boca": "11110111101000000011110111011110100111101110000011101111011000000000000000000000000001111011110111101111011110111101000000001111011110111100111101110111000"
  },
  "Mi señor, si las elecciones fueran hoy, las perderíais. Los que menos os votan son los enanos: dadles algo antes del último día.": {
   "a": "assets/audio/goblin_mi_senor_si_las_elecciones_3b55.m4a",
   "ms": 7895,
   "boca": "11110111101000000011110111011110100111101100000011110111101000000000000000000000000001111011110111101111001111011110110000000011110111101111010111100110011100"
  },
  "Mi señor, si las elecciones fueran hoy, las perderíais. Los que menos os votan son los elfos: dadles algo antes del último día.": {
   "a": "assets/audio/goblin_mi_senor_si_las_elecciones_98f4.m4a",
   "ms": 7779,
   "boca": "111101111010000000111101110111101001111011100000111011110110000000000000000000000000011110111101111011110111101111001000000011110111101111010111101110011100"
  },
  "Mi señor, si las elecciones fueran hoy, las perderíais. Los que menos os votan son los medianos: dadles algo antes del último día.": {
   "a": "assets/audio/goblin_mi_senor_si_las_elecciones_3af3.m4a",
   "ms": 7941,
   "boca": "111101111010000000111101110111101001111011100000110011110110000000000000000000000000011101111011110011110111101111011110000000011110111101111010111101111011100"
  },
  "Mi señor, si las elecciones fueran hoy, las perderíais. Los que menos os votan son los trolls: dadles algo antes del último día.": {
   "a": "assets/audio/goblin_mi_senor_si_las_elecciones_e127.m4a",
   "ms": 7802,
   "boca": "1111011110100000001111011101111010011110111000011110111101100000000000000000000000000011110111101110111101111011011110100000111101111011110101111011101111000"
  },
  "Mi señor, si las elecciones fueran hoy, las perderíais. Los que menos os votan son los esqueletos: dadles algo antes del último día.": {
   "a": "assets/audio/goblin_mi_senor_si_las_elecciones_f9d9.m4a",
   "ms": 8011,
   "boca": "11110111101000000011110111011110100111101110000111101111011000000000000000000000000001110111101111011110111101111001111010000000011110111101110110111101110111000"
  },
  "Mi señor, si las elecciones fueran hoy, las perderíais. Los que menos os votan son los zombis: dadles algo antes del último día.": {
   "a": "assets/audio/goblin_mi_senor_si_las_elecciones_bb22.m4a",
   "ms": 7756,
   "boca": "111101111010000000111101110111101001111011000000111101111010000000000000000000000000011101111011110011110111101101111000000011110111101110111101101110111000"
  },
  "Mi señor, si las elecciones fueran hoy, las perderíais. Los que menos os votan son los fantasmas: dadles algo antes del último día.": {
   "a": "assets/audio/goblin_mi_senor_si_las_elecciones_9c7a.m4a",
   "ms": 8011,
   "boca": "11110111101000000011110111011110100111101100000011110111101000000000000000000000000001110111101111011110111101110110110010000000011110111101111010111101110111100"
  },
  "Mi señor, la encuesta va mal. Algo para los humanos": {
   "a": "assets/audio/goblin_mi_senor_la_encuesta_va_866e.m4a",
   "ms": 3878,
   "boca": "111101111010000001111011101111011000000000000000000000011110111101111011000000"
  },
  "Mi señor, la encuesta va mal. Algo para los orcos": {
   "a": "assets/audio/goblin_mi_senor_la_encuesta_va_1f95.m4a",
   "ms": 3854,
   "boca": "111101111010000001111011101111011000000000000000000000011110111101111000110000"
  },
  "Mi señor, la encuesta va mal. Algo para los goblins": {
   "a": "assets/audio/goblin_mi_senor_la_encuesta_va_736e.m4a",
   "ms": 3854,
   "boca": "111101111010000001111011101111011000000000000000000000011110101111001001000000"
  },
  "Mi señor, la encuesta va mal. Algo para los enanos": {
   "a": "assets/audio/goblin_mi_senor_la_encuesta_va_bbb3.m4a",
   "ms": 3831,
   "boca": "11110111101000000111101110111101100000000000000000000001111011110111011000000"
  },
  "Mi señor, la encuesta va mal. Algo para los elfos": {
   "a": "assets/audio/goblin_mi_senor_la_encuesta_va_039b.m4a",
   "ms": 3831,
   "boca": "11110111101000000111101110111101100000000000000000000001111011110111100010000"
  },
  "Mi señor, la encuesta va mal. Algo para los medianos": {
   "a": "assets/audio/goblin_mi_senor_la_encuesta_va_18d3.m4a",
   "ms": 3924,
   "boca": "1111011110100000011110111011110110000000000000000000000111101111011110111000000"
  },
  "Mi señor, la encuesta va mal. Algo para los trolls": {
   "a": "assets/audio/goblin_mi_senor_la_encuesta_va_0e41.m4a",
   "ms": 3831,
   "boca": "11110111101000000111101110111101100000000000000000000000111101111010011000000"
  },
  "Mi señor, la encuesta va mal. Algo para los esqueletos": {
   "a": "assets/audio/goblin_mi_senor_la_encuesta_va_2bc3.m4a",
   "ms": 4017,
   "boca": "111101111010000001111011101111011000000000000000000000011110101111011101110110000"
  },
  "Mi señor, la encuesta va mal. Algo para los zombis": {
   "a": "assets/audio/goblin_mi_senor_la_encuesta_va_3990.m4a",
   "ms": 3831,
   "boca": "11110111101000000111101110111101100000000000000000000001111011110110111000000"
  },
  "Mi señor, la encuesta va mal. Algo para los fantasmas": {
   "a": "assets/audio/goblin_mi_senor_la_encuesta_va_9639.m4a",
   "ms": 4017,
   "boca": "111101111010000001111011101111011000000000000000000000001111001111001101110110000"
  },
  "Mi señor, el rival ha besado otro bebé. Algo para los humanos": {
   "a": "assets/audio/goblin_mi_senor_el_rival_ha_8b57.m4a",
   "ms": 4296,
   "boca": "11110111101000001111011110111101111011010000000000000000000000001111001111011110000000"
  },
  "Mi señor, el rival ha besado otro bebé. Algo para los orcos": {
   "a": "assets/audio/goblin_mi_senor_el_rival_ha_6677.m4a",
   "ms": 4272,
   "boca": "11110111101000001111011110111101111011010000000000000000000000001111001111011100110000"
  },
  "Mi señor, el rival ha besado otro bebé. Algo para los goblins": {
   "a": "assets/audio/goblin_mi_senor_el_rival_ha_7429.m4a",
   "ms": 4249,
   "boca": "1111011110100000111101111011110111101101000000000000000000000000111100111100110100000"
  },
  "Mi señor, el rival ha besado otro bebé. Algo para los enanos": {
   "a": "assets/audio/goblin_mi_senor_el_rival_ha_39e4.m4a",
   "ms": 4249,
   "boca": "1111011110100000111101111011110111101101000000000000000000000000111100111101111000000"
  },
  "Mi señor, el rival ha besado otro bebé. Algo para los elfos": {
   "a": "assets/audio/goblin_mi_senor_el_rival_ha_4fbb.m4a",
   "ms": 4249,
   "boca": "1111011110100000111101111011110111101101000000000000000000000000111100111101110000000"
  },
  "Mi señor, el rival ha besado otro bebé. Algo para los medianos": {
   "a": "assets/audio/goblin_mi_senor_el_rival_ha_640c.m4a",
   "ms": 4342,
   "boca": "111101111010000011110111101111011110110100000000000000000000000011110011110011110000000"
  },
  "Mi señor, el rival ha besado otro bebé. Algo para los trolls": {
   "a": "assets/audio/goblin_mi_senor_el_rival_ha_0514.m4a",
   "ms": 4249,
   "boca": "1111011110100000111101111011110111101101000000000000000000000000111101111010011100000"
  },
  "Mi señor, el rival ha besado otro bebé. Algo para los esqueletos": {
   "a": "assets/audio/goblin_mi_senor_el_rival_ha_3795.m4a",
   "ms": 4435,
   "boca": "11110111101000001111011110111101111011010000000000000000000000001111011110111101110010000"
  },
  "Mi señor, el rival ha besado otro bebé. Algo para los zombis": {
   "a": "assets/audio/goblin_mi_senor_el_rival_ha_28e9.m4a",
   "ms": 4249,
   "boca": "1111011110100000111101111011110111101101000000000000000000000000111100111100011000000"
  },
  "Mi señor, el rival ha besado otro bebé. Algo para los fantasmas": {
   "a": "assets/audio/goblin_mi_senor_el_rival_ha_9ccd.m4a",
   "ms": 4435,
   "boca": "11110111101000001111011110111101111011010000000000000000000000001111001111001110110010000"
  },
  "Mi señor, esta noche os han derrocado. Los conjurados entraron por la puerta de la cocina, que no vigila nadie, y os han sentado en un taburete. El trono ya tiene otro culo.": {
   "a": "assets/audio/goblin_mi_senor_esta_noche_os_caa2.m4a",
   "ms": 10658,
   "boca": "1111011110100000111011110111101111011110101000000000000000000000011110110111101111011110111101111011101001110000000111101011110111100000111101111011110111101111000000000000000000000000011101111011101111010110111100"
  },
  "Mi señor, la Resistencia del Bien ha tomado la Torre. Han cantado canciones con moraleja, han abierto la mazmorra y os han dejado el trono lleno de flores. Es horrible.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_54ea.m4a",
   "ms": 10101,
   "boca": "11110111101000000111101110111101111011101111011101100000000000000000000000111101101111011011110011110111001100001111011110111101111011110111100011110011110011101001110000000000000000000000001111011110100"
  },
  "Mi señor, la tropa llevaba días sin cobrar y se ha amotinado. Os han cambiado por un sargento que paga en sopa. Y la sopa está buena.": {
   "a": "assets/audio/goblin_mi_senor_la_tropa_llevaba_da12.m4a",
   "ms": 8545,
   "boca": "111101111010000001101111001111011110111101111011110111101011100000000000000000000000111101011110111011110110111100101111001110110000000000000000000000111101111010111100000"
  },
  "Mi señor, el reino vecino ha ganado la guerra. Han colgado su bandera en la Torre. Es blanca y pone «Bien».": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_55e9.m4a",
   "ms": 7430,
   "boca": "11110111101000001111011110101111011110111100110100000000000000000000001111011110111101111011011011100000000000000000000001111011110101111000000011100"
  },
  "Mi señor, Tobías el Elegido se ha despertado del todo, ha desenvainado y os ha vencido en el patio. Luego se ha vuelto a dormir. La profecía estaba bien archivada.": {
   "a": "assets/audio/goblin_mi_senor_tobias_el_elegido_cd9e.m4a",
   "ms": 10008,
   "boca": "111101111010000001111011110101111011110110110111101001101000000011110111101111011110111101111011011000000000000000000000000111101111011110111100000000000000000000000000111100110111101111011110111101100"
  },
  "Mi señor, ayer perdisteis las elecciones y el rival ha dormido en vuestro trono. Ha dejado migas.": {
   "a": "assets/audio/goblin_mi_senor_ayer_perdisteis_las_dafa.m4a",
   "ms": 5782,
   "boca": "11110111101000001111010111100111011110001111001111011110111101111001100110110000000000000000000000011110111101010000"
  },
  "Mi señor, un momento: lo he revisado y le falta un sello. Es nulo. Así os ganasteis vos el trono y así lo conserváis. Eso sí, el trámite obliga a repetir el mes desde el principio. Cada uno a su sitio.": {
   "a": "assets/audio/goblin_mi_senor_un_momento_lo_5b6d.m4a",
   "ms": 14420,
   "boca": "1111011110100000011110111011000011110111101111001101101100101000000000000000000000000111101111000000000000000000000111101111010111001111001111010011110111101111010000000000000000000000001111011110000001110111101111011110101011110110111100100010010000000000000000000000111101111011110001100"
  },
  "Mi señor, se acabaron las audiencias del último día del mandato. Se abren las urnas. Bueno, la urna: es un caldero.": {
   "a": "assets/audio/goblin_mi_senor_se_acabaron_las_db78.m4a",
   "ms": 8359,
   "boca": "111101111010000000111101111011110111101101111011110111100110110000000000000000000000000011110111101110010000000000000000000000000011110000011110111100001111011110111000"
  },
  "Mi señor, habéis ganado las elecciones. El pueblo os quiere y además os ha votado, que no siempre va junto. Gobernáis otro mandato. ¡Larga vida al Señor Oscuro! Y a la Reina, que está mirando.": {
   "a": "assets/audio/goblin_mi_senor_habeis_ganado_las_a263.m4a",
   "ms": 13514,
   "boca": "1111011110100000111101111011110111001100000000000000000000000001110111101100111101111011110111011010000000111101110111101100100000000000000000000000111101111011110110110100000000000000000000011110111101111011110001111000000000000000000000111101111011000000111101111000000"
  },
  "Mi señor, el rival ha ganado las elecciones. Voy recogiendo las cosas del trono. Mañana ya veremos qué se puede hacer con el reglamento.": {
   "a": "assets/audio/goblin_mi_senor_el_rival_ha_7d74.m4a",
   "ms": 8591,
   "boca": "1111011110100000111101111011110111101100110000000000000000000000000000111101110111101101111001101111000000000000000000000001111011110111101110111011110011101111010111000000"
  },
  "Mi señor, un momento: lo he revisado y le falta un sello. Es nulo. Así os ganasteis vos el trono y así lo conserváis. Eso sí, el trámite os deja elegir: repetir el mes desde su primer día o empezar el mandato desde cero.": {
   "a": "assets/audio/goblin_mi_senor_un_momento_lo_b7ed.m4a",
   "ms": 14652,
   "boca": "111101111010000001111011101100001111011110111101110110110011100000000000000000000000011110111100000000000000000000011110111101011110111101111011001111011110111101000000000000000000000000111101111000000111011110111101111011101110000001111011110111100111101111011110111100111101111011010110111100"
  },
  "Mi señor, yo creí que era zumo": {
   "a": "assets/audio/goblin_mi_senor_yo_crei_que_3078.m4a",
   "ms": 1904,
   "boca": "111101111010000000111101101111001100000"
  },
  "Mi malignidad, la vendí. Daban muy buen precio": {
   "a": "assets/audio/goblin_mi_malignidad_la_vendi_daban_eb1d.m4a",
   "ms": 3460,
   "boca": "1111011110111100000011110011000000000000000000000011110111101011001000"
  },
  "Vuestra Oscuridad, la repartí en campaña. Arrasamos": {
   "a": "assets/audio/goblin_vuestra_oscuridad_la_reparti_en_374e.m4a",
   "ms": 3924,
   "boca": "0111011110011110110000011110111011110101100000000000000000000000011110111100000"
  },
  "Mi señor, le dimos al recaudador. Cuenta como comida": {
   "a": "assets/audio/goblin_mi_senor_le_dimos_al_bbcf.m4a",
   "ms": 3831,
   "boca": "11110111101000000111101111011110101110000000000000000000000111101111011110100"
  },
  "Mi malignidad, el dragón come más que la corte entera": {
   "a": "assets/audio/goblin_mi_malignidad_el_dragon_come_0d60.m4a",
   "ms": 2694,
   "boca": "111101111011110000011110111101111011001110110110010000"
  },
  "Vuestra Oscuridad, lo alimenta el pueblo. Voluntariamente": {
   "a": "assets/audio/goblin_vuestra_oscuridad_lo_alimenta_el_893e.m4a",
   "ms": 4017,
   "boca": "011101111001111011000001111011110111101000000000000000000000000111100111101000000"
  },
  "Mi señor, y solo es la primera página": {
   "a": "assets/audio/goblin_mi_senor_y_solo_es_03a5.m4a",
   "ms": 2206,
   "boca": "111101111010000011110111101101111001110000000"
  },
  "Mi malignidad, una firma vuestra vale más que mil votos": {
   "a": "assets/audio/goblin_mi_malignidad_una_firma_vuestra_33fc.m4a",
   "ms": 2879,
   "boca": "1111011110111100000111100111101110111101111001111010010000"
  },
  "Vuestra Oscuridad, firmad con menos tinta. Es cara": {
   "a": "assets/audio/goblin_vuestra_oscuridad_firmad_con_menos_aa36.m4a",
   "ms": 3878,
   "boca": "011101111001111011000000011110001111011100100100000000000000000000001111011000"
  },
  "Mi señor, las escaleras no piden sueldo": {
   "a": "assets/audio/goblin_mi_senor_las_escaleras_no_cfb7.m4a",
   "ms": 2368,
   "boca": "111101111010000001111011110111101011110111100100"
  },
  "Mi malignidad, son seiscientos escalones. Los conté": {
   "a": "assets/audio/goblin_mi_malignidad_son_seiscientos_escalones_983d.m4a",
   "ms": 3947,
   "boca": "1111011110111100000011110111101111011011110000000000000000000000000011101111010"
  },
  "Vuestra Oscuridad, al pueblo le gusta veros sudar": {
   "a": "assets/audio/goblin_vuestra_oscuridad_al_pueblo_le_858e.m4a",
   "ms": 2601,
   "boca": "01110111100111101100000111011110111100110111011110000"
  },
  "Mi señor, la profecía tenía erratas. La copié yo": {
   "a": "assets/audio/goblin_mi_senor_la_profecia_tenia_b4d7.m4a",
   "ms": 3854,
   "boca": "111101111010000001111001101111011110110000000000000000000000000011110011101100"
  },
  "Mi malignidad, el mundo lo dejamos para el segundo mandato": {
   "a": "assets/audio/goblin_mi_malignidad_el_mundo_lo_12b1.m4a",
   "ms": 2995,
   "boca": "111101111011110000011110111101101111001111011011110101110000"
  },
  "Vuestra Oscuridad, el mundo sale carísimo": {
   "a": "assets/audio/goblin_vuestra_oscuridad_el_mundo_sale_d12c.m4a",
   "ms": 2345,
   "boca": "01110111100111101100000111101111011110111100000"
  },
  "Mi señor, ha pedido cita. Para dentro de un año": {
   "a": "assets/audio/goblin_mi_senor_ha_pedido_cita_f367.m4a",
   "ms": 3437,
   "boca": "111101111010000011011110101100000000000000000000011110110111101100000"
  },
  "Mi malignidad, los héroes ya no salen en las encuestas": {
   "a": "assets/audio/goblin_mi_malignidad_los_heroes_ya_8d6b.m4a",
   "ms": 2810,
   "boca": "111101111011110000001111011101111011110100101001100100000"
  },
  "Mi señor, le tenía preparada una música épica": {
   "a": "assets/audio/goblin_mi_senor_le_tenia_preparada_b416.m4a",
   "ms": 2670,
   "boca": "111101111010000001101111001111011110111101011100000100"
  },
  "Mi señor, yo os acompaño. ¿En re menor?": {
   "a": "assets/audio/goblin_mi_senor_yo_os_acompano_4d69.m4a",
   "ms": 3320,
   "boca": "1111011110100000001111010110111000000000000000000000001111011110110"
  },
  "Mi malignidad, apunto «risa» en vuestra agenda": {
   "a": "assets/audio/goblin_mi_malignidad_apunto_risa_en_9d5d.m4a",
   "ms": 3065,
   "boca": "11110111101111000001101110111000011110110000011110011101100100"
  },
  "Vuestra Oscuridad, mejor no. Baja la intención de voto": {
   "a": "assets/audio/goblin_vuestra_oscuridad_mejor_no_baja_1fd6.m4a",
   "ms": 3971,
   "boca": "01110111100111101100000111101111000000000000000000000001111011101100111101100100"
  },
  "Mi señor, ya lo hemos devuelto a su aldea": {
   "a": "assets/audio/goblin_mi_senor_ya_lo_hemos_bb5c.m4a",
   "ms": 2299,
   "boca": "1111011110100000001111011110111100111100111100"
  },
  "Mi malignidad, el mediano reclama daños": {
   "a": "assets/audio/goblin_mi_malignidad_el_mediano_reclama_9b60.m4a",
   "ms": 2322,
   "boca": "11110111101111000001111011110111001111010000000"
  },
  "Vuestra Oscuridad, los medianos votan poco. No pasa nada": {
   "a": "assets/audio/goblin_vuestra_oscuridad_los_medianos_votan_f77f.m4a",
   "ms": 4156,
   "boca": "011101111001111011000001111011110110111100110000000000000000000000001111011110100000"
  },
  "Mi señor, cada uno trae una factura": {
   "a": "assets/audio/goblin_mi_senor_cada_uno_trae_e522.m4a",
   "ms": 2113,
   "boca": "1111011110100000011110111101111011100111000"
  },
  "Mi malignidad, es el correo. Traen todas las quejas": {
   "a": "assets/audio/goblin_mi_malignidad_es_el_correo_3fdb.m4a",
   "ms": 3808,
   "boca": "11110111101111000001111010111101000000000000000000000011110011110110100100000"
  },
  "Vuestra Oscuridad, son espías. Míos": {
   "a": "assets/audio/goblin_vuestra_oscuridad_son_espias_mios_9875.m4a",
   "ms": 3274,
   "boca": "011101111001111011000000111100111100000000000000000000000011110000"
  },
  "Mi señor, la puse en el archivo. Por orden alfabético": {
   "a": "assets/audio/goblin_mi_senor_la_puse_en_441c.m4a",
   "ms": 3924,
   "boca": "1111011110100000011101111011110011110000000000000000000000111101111011110100100"
  },
  "Mi malignidad, la usé de tambor. Suena preciosa": {
   "a": "assets/audio/goblin_mi_malignidad_la_use_de_c21a.m4a",
   "ms": 3692,
   "boca": "11110111101111000000111101111011110000000000000000000000001111011100111000"
  },
  "Vuestra Oscuridad, la tasaron. Vale muy poco": {
   "a": "assets/audio/goblin_vuestra_oscuridad_la_tasaron_vale_108f.m4a",
   "ms": 3553,
   "boca": "011101111001111011000001111011110000000000000000000000001111011110100100"
  },
  "Mi señor, desde el edicto cuarenta. Lo firmasteis dormido": {
   "a": "assets/audio/goblin_mi_senor_desde_el_edicto_68aa.m4a",
   "ms": 4133,
   "boca": "11110111101000000011110111001011110001000000000000000000000011101111010111101110100"
  },
  "Mi malignidad, el que duerme no sale en los cuadros": {
   "a": "assets/audio/goblin_mi_malignidad_el_que_duerme_20ac.m4a",
   "ms": 2670,
   "boca": "111101111011110000011101111011110111101101100110000000"
  },
  "Mi señor, os toco una nana. Muy oscura": {
   "a": "assets/audio/goblin_mi_senor_os_toco_una_f5ee.m4a",
   "ms": 3390,
   "boca": "11110111101000001110111101111000000000000000000000000011110110111100"
  },
  "Mi señor, por fin lo entendéis": {
   "a": "assets/audio/goblin_mi_senor_por_fin_lo_2140.m4a",
   "ms": 1811,
   "boca": "1111011110100000011001111011110100000"
  },
  "Mi malignidad, hoy llevamos cuarenta velas": {
   "a": "assets/audio/goblin_mi_malignidad_hoy_llevamos_cuarenta_0988.m4a",
   "ms": 2322,
   "boca": "11110111101111000001111011110110111101010000000"
  },
  "Vuestra Oscuridad, la llamaremos «penumbra sostenible»": {
   "a": "assets/audio/goblin_vuestra_oscuridad_la_llamaremos_penumbra_c519.m4a",
   "ms": 3042,
   "boca": "0111011110011110110000011110111101000000001111011110011100000"
  },
  "Mi señor, pero vos tenéis más cuernos": {
   "a": "assets/audio/goblin_mi_senor_pero_vos_teneis_a9f2.m4a",
   "ms": 2136,
   "boca": "1111011110100000111101101111011110110000000"
  },
  "Mi malignidad, mide lo mismo. Con alzas": {
   "a": "assets/audio/goblin_mi_malignidad_mide_lo_mismo_ab7d.m4a",
   "ms": 3320,
   "boca": "1111011110111100000011110111100000000000000000000000000111100010000"
  },
  "Vuestra Oscuridad, y tiene más deudas. Lo comprobé": {
   "a": "assets/audio/goblin_vuestra_oscuridad_y_tiene_mas_ff43.m4a",
   "ms": 3785,
   "boca": "0111011110011110110000011011110110011010000000000000000000000000111101111000"
  },
  "Mi señor, cobraba menos. Mucho menos": {
   "a": "assets/audio/goblin_mi_senor_cobraba_menos_mucho_89c6.m4a",
   "ms": 3367,
   "boca": "11110111101000000111101111000000000000000000000000001111011110100000"
  },
  "Mi malignidad, traía buenas referencias. De otros ogros": {
   "a": "assets/audio/goblin_mi_malignidad_traia_buenas_referencias_48d5.m4a",
   "ms": 4087,
   "boca": "1111011110111100000011110111101110111000100000000000000000000000001111011110110000"
  },
  "Vuestra Oscuridad, los ogros son un colectivo importante": {
   "a": "assets/audio/goblin_vuestra_oscuridad_los_ogros_son_a931.m4a",
   "ms": 2949,
   "boca": "01110111100111101100000111101111011110111101111001101100000"
  },
  "Mi señor, ya medimos las puertas. Faltan dos palmos": {
   "a": "assets/audio/goblin_mi_senor_ya_medimos_las_c66f.m4a",
   "ms": 4040,
   "boca": "111101111010000000111101111011011101000000000000000000000000001111011110110000000"
  },
  "Mi malignidad, agrandarlas cuesta un dineral": {
   "a": "assets/audio/goblin_mi_malignidad_agrandarlas_cuesta_un_0cda.m4a",
   "ms": 2438,
   "boca": "1111011110111100000111101111011001110111101111000"
  },
  "Mi señor, al menos suenan bonito al rozar": {
   "a": "assets/audio/goblin_mi_senor_al_menos_suenan_e699.m4a",
   "ms": 2322,
   "boca": "11110111101000001111011110111101111011110001100"
  },
  "Mi señor, los aplausos los guardo para el mitin": {
   "a": "assets/audio/goblin_mi_senor_los_aplausos_los_f9e8.m4a",
   "ms": 2554,
   "boca": "1111011110100000011110111101111001111001111000000000"
  },
  "Mi malignidad, os toco una fanfarria. Sale más barata": {
   "a": "assets/audio/goblin_mi_malignidad_os_toco_una_3836.m4a",
   "ms": 4040,
   "boca": "111101111011110000011100101111011101100000000000000000000000000111101111011100100"
  },
  "Vuestra Oscuridad, los aplaudidores cobran por palmada": {
   "a": "assets/audio/goblin_vuestra_oscuridad_los_aplaudidores_cobran_523f.m4a",
   "ms": 2926,
   "boca": "01110111100111101100000111100111101111001111001101101100000"
  },
  "Mi señor, siete años de mala suerte. Lo apunté": {
   "a": "assets/audio/goblin_mi_senor_siete_anos_de_f351.m4a",
   "ms": 3692,
   "boca": "11110111101000000011101111011110111101000000000000000000000000011101100110"
  },
  "Mi malignidad, y el espejo no estaba pagado": {
   "a": "assets/audio/goblin_mi_malignidad_y_el_espejo_fb68.m4a",
   "ms": 2485,
   "boca": "11110111101111000000111100110011110101111011110000"
  },
  "Mi señor, yo sigo diciendo que sois el más oscuro": {
   "a": "assets/audio/goblin_mi_senor_yo_sigo_diciendo_cff2.m4a",
   "ms": 2763,
   "boca": "11110111101000000011110111100111100111101111011110111100"
  },
  "Mi señor, y lo peor del papeleo es que no se acaba": {
   "a": "assets/audio/goblin_mi_senor_y_lo_peor_5a79.m4a",
   "ms": 2856,
   "boca": "1111011110100000111101111011110111101111001111011101101000"
  },
  "Mi malignidad, perderla llevaba aún más papeleo": {
   "a": "assets/audio/goblin_mi_malignidad_perderla_llevaba_aun_9d5a.m4a",
   "ms": 2577,
   "boca": "1111011100111100000111101111011110111101100101000000"
  },
  "Vuestra Oscuridad, y aún llegan facturas de la guerra": {
   "a": "assets/audio/goblin_vuestra_oscuridad_y_aun_llegan_c5ab.m4a",
   "ms": 2694,
   "boca": "011101111001111011000001111011110110100111101110100000"
  },
  "Mi señor, el nigromante está de baja. Se le murió alguien": {
   "a": "assets/audio/goblin_mi_senor_el_nigromante_esta_2d23.m4a",
   "ms": 4087,
   "boca": "1111011110100000111101111010111011110110000000000000000000000000011110111101000000"
  },
  "Mi malignidad, un consejero callado no da votos": {
   "a": "assets/audio/goblin_mi_malignidad_un_consejero_callado_f762.m4a",
   "ms": 2670,
   "boca": "111101111011110000011101111001111010111101111010000000"
  },
  "Vuestra Oscuridad, el nigromante cobra por cadáver": {
   "a": "assets/audio/goblin_vuestra_oscuridad_el_nigromante_cobra_143a.m4a",
   "ms": 2647,
   "boca": "01110111100111101100000111101111011101111011011110000"
  },
  "Mi señor, es la torre. Sin chimenea, por ahorro": {
   "a": "assets/audio/goblin_mi_senor_es_la_torre_2edd.m4a",
   "ms": 3808,
   "boca": "11110111101000001111010111100000000000000000000000011101111011100001111011000"
  },
  "Mi malignidad, el alma no gasta leña. Mejor así": {
   "a": "assets/audio/goblin_mi_malignidad_el_alma_no_b445.m4a",
   "ms": 3762,
   "boca": "1111011110111100000111101111011110110000000000000000000000000001111011110100"
  },
  "Mi señor, os toco algo que caliente. Un bolero": {
   "a": "assets/audio/goblin_mi_senor_os_toco_algo_30c6.m4a",
   "ms": 3622,
   "boca": "1111011110100000111011011110111101010000000000000000000000000111101111000"
  },
  "Mi señor, brillan como dos brasas": {
   "a": "assets/audio/goblin_mi_senor_brillan_como_dos_555e.m4a",
   "ms": 2113,
   "boca": "1111011110100000001111010111101111010110000"
  },
  "Mi malignidad, más brillo asusta al votante": {
   "a": "assets/audio/goblin_mi_malignidad_mas_brillo_asusta_411c.m4a",
   "ms": 2461,
   "boca": "11110111101111000000111101111011110011110011000000"
  },
  "Vuestra Oscuridad, a menos brillo, menos gasto": {
   "a": "assets/audio/goblin_vuestra_oscuridad_a_menos_brillo_fe53.m4a",
   "ms": 2763,
   "boca": "01110111100111101100000111101101110100000011110111000100"
  },
  "Mi señor, los cocodrilos salían carísimos": {
   "a": "assets/audio/goblin_mi_senor_los_cocodrilos_salian_46fb.m4a",
   "ms": 2485,
   "boca": "11110111101000000111010111101111011110111101000000"
  },
  "Mi malignidad, vinieron solos. Traen una petición": {
   "a": "assets/audio/goblin_mi_malignidad_vinieron_solos_traen_d765.m4a",
   "ms": 3785,
   "boca": "1111011110111100000001111011110110000000000000000000000001111011011100111000"
  },
  "Vuestra Oscuridad, los patos dan muy buena imagen": {
   "a": "assets/audio/goblin_vuestra_oscuridad_los_patos_dan_0b4e.m4a",
   "ms": 2670,
   "boca": "011101111001111011000001111011110111101111011011000000"
  },
  "Mi señor, cuando acabe el mandato. Si lo acabáis": {
   "a": "assets/audio/goblin_mi_senor_cuando_acabe_el_232f.m4a",
   "ms": 3738,
   "boca": "111101111010000001111010111101110110000000000000000000000001111011110100000"
  },
  "Mi malignidad, después de las elecciones. Si ganamos": {
   "a": "assets/audio/goblin_mi_malignidad_despues_de_las_e040.m4a",
   "ms": 3878,
   "boca": "111101111011110000000110011110111100111000000000000000000000000001111011100000"
  },
  "Vuestra Oscuridad, las vacaciones no están presupuestadas": {
   "a": "assets/audio/goblin_vuestra_oscuridad_las_vacaciones_no_42bb.m4a",
   "ms": 3088,
   "boca": "01110111100111101100000111101110111100111101111011011011000000"
  },
  "Mi señor, las maldiciones tardan tres días hábiles": {
   "a": "assets/audio/goblin_mi_senor_las_maldiciones_tardan_7581.m4a",
   "ms": 2902,
   "boca": "11110111101000000111101111011110011110101110011011000000000"
  },
  "Mi malignidad, mejor así. El maldito tenía familia votante": {
   "a": "assets/audio/goblin_mi_malignidad_mejor_asi_el_6c78.m4a",
   "ms": 4203,
   "boca": "1111011110111100000011110111101000000000000000000001111011110011110011110111101000000"
  },
  "Mi señor, quizá fui yo. Desafiné justo al final": {
   "a": "assets/audio/goblin_mi_senor_quiza_fui_yo_365c.m4a",
   "ms": 3785,
   "boca": "1111011110100000011011001101110000000000000000000000111101111011110101111000"
  },
  "Mi señor, por eso subimos el impuesto al granjero": {
   "a": "assets/audio/goblin_mi_senor_por_eso_subimos_0a9a.m4a",
   "ms": 2647,
   "boca": "11110111101000000111101111011110111101111011100011100"
  },
  "Mi malignidad, ese libro lo prohibimos. ¿Dónde lo leísteis?": {
   "a": "assets/audio/goblin_mi_malignidad_ese_libro_lo_9254.m4a",
   "ms": 4040,
   "boca": "111101111011110000011110111101101110100000000000000000000000000011110111100111000"
  },
  "Vuestra Oscuridad, los granjeros no pueden permitírselo": {
   "a": "assets/audio/goblin_vuestra_oscuridad_los_granjeros_no_0ac4.m4a",
   "ms": 2902,
   "boca": "01110111100111101100000111101101111011101111011110100000000"
  },
  "Mi señor, es la sopa de anoche. Tiene vida propia": {
   "a": "assets/audio/goblin_mi_senor_es_la_sopa_b06c.m4a",
   "ms": 3669,
   "boca": "11110111101000001111011110111101000000000000000000000000011110111011001000"
  },
  "Mi malignidad, no gasta leña. Lo considero un avance": {
   "a": "assets/audio/goblin_mi_malignidad_no_gasta_lena_2c2c.m4a",
   "ms": 3994,
   "boca": "11110111101111000000111101011110000000000000000000000000011110111101111011100000"
  },
  "Mi señor, burbujea a ritmo. Me gusta": {
   "a": "assets/audio/goblin_mi_senor_burbujea_a_ritmo_fa11.m4a",
   "ms": 3274,
   "boca": "111101111010000000111101111011100100000000000000000000011110100110"
  },
  "Mi señor, hoy libran. Es el día del orco": {
   "a": "assets/audio/goblin_mi_senor_hoy_libran_es_3311.m4a",
   "ms": 3320,
   "boca": "1111011110100000111101111000000000000000000000011110111101111000100"
  },
  "Mi malignidad, los mandé a casa. Ahorro en rancho": {
   "a": "assets/audio/goblin_mi_malignidad_los_mande_a_7b37.m4a",
   "ms": 3715,
   "boca": "111101111011110000001111011110110000000000000000000000001111011110111000000"
  },
  "Vuestra Oscuridad, están repartiendo panfletos": {
   "a": "assets/audio/goblin_vuestra_oscuridad_estan_repartiendo_panfletos_6891.m4a",
   "ms": 2601,
   "boca": "01110111100111101100000110111101111011110100010000000"
  },
  "Mi señor, yo lo recordaré por vos. Todo": {
   "a": "assets/audio/goblin_mi_senor_yo_lo_recordare_587d.m4a",
   "ms": 3367,
   "boca": "11110111101000000011110111101111011011000000000000000000000000111100"
  },
  "Mi malignidad, se os olvidarían las promesas. Mejor": {
   "a": "assets/audio/goblin_mi_malignidad_se_os_olvidarian_b9a7.m4a",
   "ms": 3924,
   "boca": "1111011110111100000001111011110111101101111000100000000000000000000000011101110"
  },
  "Mi señor, a mí las partituras se me olvidan solas": {
   "a": "assets/audio/goblin_mi_senor_a_mi_las_1a8f.m4a",
   "ms": 2763,
   "boca": "11110111101000001111011011010111101111011110101111000000"
  },
  "Mi señor, os traje tinta roja. Nadie lo notará": {
   "a": "assets/audio/goblin_mi_senor_os_traje_tinta_f8aa.m4a",
   "ms": 3808,
   "boca": "11110111101000001111011110011110111001100000000000000000000001111011110111100"
  },
  "Mi malignidad, la tinta es más barata. Por poco": {
   "a": "assets/audio/goblin_mi_malignidad_la_tinta_es_4127.m4a",
   "ms": 3762,
   "boca": "1111011110111100000011110111101111011110001000000000000000000000011101101100"
  },
  "Vuestra Oscuridad, pálido estáis muy interesante": {
   "a": "assets/audio/goblin_vuestra_oscuridad_palido_estais_muy_9d8d.m4a",
   "ms": 2601,
   "boca": "01110111100111101100000111101110111101111011011000000"
  },
  "Mi señor, todo. Y gratis": {
   "a": "assets/audio/goblin_mi_senor_todo_y_gratis_4ef5.m4a",
   "ms": 2601,
   "boca": "11110111101000001111000000000000000000000111100010000"
  },
  "Mi malignidad, dinero. Siempre es dinero": {
   "a": "assets/audio/goblin_mi_malignidad_dinero_siempre_es_ce5f.m4a",
   "ms": 3297,
   "boca": "111101111011110000000111101000000000000000000000111101111011110100"
  },
  "Vuestra Oscuridad, lo tengo apuntado. En doce tomos": {
   "a": "assets/audio/goblin_vuestra_oscuridad_lo_tengo_apuntado_b853.m4a",
   "ms": 3854,
   "boca": "011101111001111011000001110111100110110000000000000000000000011110111011000000"
  },
  "Mi señor, y chillan afinados. Mejor que el coro": {
   "a": "assets/audio/goblin_mi_senor_y_chillan_afinados_faea.m4a",
   "ms": 3692,
   "boca": "11110111101000001101111011011110100000000000000000000000111011101110111100"
  },
  "Mi malignidad, no pagan alquiler": {
   "a": "assets/audio/goblin_mi_malignidad_no_pagan_alquiler_612b.m4a",
   "ms": 1881,
   "boca": "11110111001111000000111011110100101000"
  },
  "Vuestra Oscuridad, ya los censé. Son cuarenta": {
   "a": "assets/audio/goblin_vuestra_oscuridad_ya_los_cense_1b3e.m4a",
   "ms": 3599,
   "boca": "011101111001111011000000011110110111000000000000000000000001111011100100"
  },
  "Mi señor, no consta. Nadie lo vio": {
   "a": "assets/audio/goblin_mi_senor_no_consta_nadie_d4cb.m4a",
   "ms": 3088,
   "boca": "11110111101000000111011100110000000000000000000001111011101100"
  },
  "Mi malignidad, lástima. Queda muy bien en los retratos": {
   "a": "assets/audio/goblin_mi_malignidad_lastima_queda_muy_00f9.m4a",
   "ms": 3692,
   "boca": "11110111101111000000111011100000000000000000000011110111101111010011010000"
  },
  "Mi señor, fue mi música. Lo sabía": {
   "a": "assets/audio/goblin_mi_senor_fue_mi_musica_cd10.m4a",
   "ms": 3135,
   "boca": "111101111010000000111101111001100000000000000000000011110111100"
  },
  "Mi señor, los rayos se cobran aparte": {
   "a": "assets/audio/goblin_mi_senor_los_rayos_se_ea93.m4a",
   "ms": 2159,
   "boca": "11110111101000000111101111011011110111000000"
  },
  "Mi malignidad, lo colgaremos en cada aldea": {
   "a": "assets/audio/goblin_mi_malignidad_lo_colgaremos_en_a567.m4a",
   "ms": 2345,
   "boca": "11110111101111000000110111101111011011110011000"
  },
  "Vuestra Oscuridad, el pintor huyó. Dejó la tela": {
   "a": "assets/audio/goblin_vuestra_oscuridad_el_pintor_huyo_94c4.m4a",
   "ms": 3599,
   "boca": "011101111001111011000001110111101101100000000000000000000001111011011100"
  },
  "Mi señor, quedasteis segundo. Detrás del recaudador": {
   "a": "assets/audio/goblin_mi_senor_quedasteis_segundo_detras_959d.m4a",
   "ms": 3762,
   "boca": "1111011110100000011110011110110010000000000000000000000111101111011110111000"
  },
  "Mi malignidad, el jurado está en la mazmorra": {
   "a": "assets/audio/goblin_mi_malignidad_el_jurado_esta_9149.m4a",
   "ms": 2368,
   "boca": "111101111011110000011110111101101111011000111000"
  },
  "Vuestra Oscuridad, el premio no trae dinero. No merece": {
   "a": "assets/audio/goblin_vuestra_oscuridad_el_premio_no_a226.m4a",
   "ms": 4040,
   "boca": "011101111001111011000001110111101110111101000000000000000000000000000111101100000"
  },
  "Mi señor, según el pueblo, sí": {
   "a": "assets/audio/goblin_mi_senor_segun_el_pueblo_bcdd.m4a",
   "ms": 2090,
   "boca": "111101111010000000111101101111010000001110"
  },
  "Mi malignidad, hay doce quejas por la lluvia. Firmadas": {
   "a": "assets/audio/goblin_mi_malignidad_hay_doce_quejas_0909.m4a",
   "ms": 4040,
   "boca": "111101111011110000011110111101101100111101101110000000000000000000000011110110000"
  },
  "Vuestra Oscuridad, la lluvia no tributa. Una pena": {
   "a": "assets/audio/goblin_vuestra_oscuridad_la_lluvia_no_b574.m4a",
   "ms": 3692,
   "boca": "01110111100111101100000011110111101111010110000000000000000000001111011000"
  },
  "Mi señor, el albañil también era malvado": {
   "a": "assets/audio/goblin_mi_senor_el_albanil_tambien_3fe6.m4a",
   "ms": 2299,
   "boca": "1111011110100000111101111010111101111010110000"
  },
  "Mi malignidad, la maldad no impermeabiliza. Lo miré": {
   "a": "assets/audio/goblin_mi_malignidad_la_maldad_no_ff44.m4a",
   "ms": 3808,
   "boca": "11110111101111000000111101111011110111100100100000000000000000000000111101100"
  },
  "Mi señor, la humedad me desafina las teclas": {
   "a": "assets/audio/goblin_mi_senor_la_humedad_me_3486.m4a",
   "ms": 2415,
   "boca": "1111011110100000011110111101111001111000110000000"
  },
  "Mi señor, el horario lo marca el reglamento": {
   "a": "assets/audio/goblin_mi_senor_el_horario_lo_70b6.m4a",
   "ms": 2438,
   "boca": "1111011110100000111101111011110101101101100000000"
  },
  "Mi malignidad, el poder absoluto también tiene horario": {
   "a": "assets/audio/goblin_mi_malignidad_el_poder_absoluto_d29d.m4a",
   "ms": 2879,
   "boca": "1111011110111100000111101111011110111011110101111011100000"
  },
  "Vuestra Oscuridad, cerrar antes no ahorra nada": {
   "a": "assets/audio/goblin_vuestra_oscuridad_cerrar_antes_no_8c3d.m4a",
   "ms": 2577,
   "boca": "0111011110011110110000000111101111001111011110100000"
  },
  "Mi señor, lo usamos de formulario. Faltaba papel": {
   "a": "assets/audio/goblin_mi_senor_lo_usamos_de_ae66.m4a",
   "ms": 3785,
   "boca": "1111011110100000011110111101101111011000000000000000000000000111101111011000"
  },
  "Mi malignidad, era de pergamino del caro": {
   "a": "assets/audio/goblin_mi_malignidad_era_de_pergamino_65e5.m4a",
   "ms": 2206,
   "boca": "111101111011110000011110101111011110100110000"
  },
  "Vuestra Oscuridad, la mitad no sabe leer. Da igual": {
   "a": "assets/audio/goblin_vuestra_oscuridad_la_mitad_no_ac29.m4a",
   "ms": 3831,
   "boca": "01110111100111101100000111100111101111011110000000000000000000000001111011100"
  },
  "Mi señor, y no pagabais la leña": {
   "a": "assets/audio/goblin_mi_senor_y_no_pagabais_3282.m4a",
   "ms": 1950,
   "boca": "1111011110100000011110111101101111000000"
  },
  "Mi malignidad, el infierno también tenía colas": {
   "a": "assets/audio/goblin_mi_malignidad_el_infierno_tambien_ed85.m4a",
   "ms": 2601,
   "boca": "11110111101111000001111001111001111010111100111100000"
  },
  "Mi señor, y la música era mejor. Lo reconozco": {
   "a": "assets/audio/goblin_mi_senor_y_la_musica_8840.m4a",
   "ms": 3762,
   "boca": "1111011110100000111101111011110111101100000000000000000000000111101111001100"
  },
  "Mi señor, vendrán veinte. Como todos los días": {
   "a": "assets/audio/goblin_mi_senor_vendran_veinte_como_31d1.m4a",
   "ms": 3599,
   "boca": "111101111010000000111101111001000000000000000000000011110111101101110000"
  },
  "Mi malignidad, quizá sea un votante indeciso": {
   "a": "assets/audio/goblin_mi_malignidad_quiza_sea_un_c2c2.m4a",
   "ms": 2461,
   "boca": "11110111101111000000110111101111011110110101100000"
  },
  "Mi señor, quizá sea yo. Llevo aquí todo el rato": {
   "a": "assets/audio/goblin_mi_senor_quiza_sea_yo_c5cd.m4a",
   "ms": 3692,
   "boca": "11110111101000000110111101101100000000000000000000000111100111101111010100"
  },
  "Mi señor, porque salimos baratos": {
   "a": "assets/audio/goblin_mi_senor_porque_salimos_baratos_d486.m4a",
   "ms": 1997,
   "boca": "1111011110100000011011110111101110000000"
  },
  "Mi malignidad, porque sabemos escribir. Algunos": {
   "a": "assets/audio/goblin_mi_malignidad_porque_sabemos_escribir_e010.m4a",
   "ms": 3599,
   "boca": "111101111011110000011101111011110101111000000000000000000000011110111000"
  },
  "Vuestra Oscuridad, porque nadie más se presentó": {
   "a": "assets/audio/goblin_vuestra_oscuridad_porque_nadie_mas_a8c7.m4a",
   "ms": 2415,
   "boca": "0111011110011110110000011101111011110101001001000"
  },
  "Mi señor, vale con el puño. Lo dice el reglamento": {
   "a": "assets/audio/goblin_mi_senor_vale_con_el_1b7a.m4a",
   "ms": 3854,
   "boca": "111101111010000000111101111011000000000000000000000000011110111101111010000000"
  },
  "Mi malignidad, el sello nuevo tarda una semana": {
   "a": "assets/audio/goblin_mi_malignidad_el_sello_nuevo_7a4f.m4a",
   "ms": 2508,
   "boca": "111101111011110000011110111101111011110110010110000"
  },
  "Mi señor, el puño marca un ritmo estupendo": {
   "a": "assets/audio/goblin_mi_senor_el_puno_marca_a007.m4a",
   "ms": 2461,
   "boca": "11110111101000001111011110110111101101100101100100"
  },
  "Mi señor, hablan así a todo el mundo. Es su acento": {
   "a": "assets/audio/goblin_mi_senor_hablan_asi_a_b296.m4a",
   "ms": 3785,
   "boca": "1111011110100000111101111011011110011011000000000000000000000111101111001100"
  },
  "Mi malignidad, es que hablan muy despacio": {
   "a": "assets/audio/goblin_mi_malignidad_es_que_hablan_35b8.m4a",
   "ms": 2206,
   "boca": "111101111011110000011110111101111010110000000"
  },
  "Vuestra Oscuridad, y luego no pagan": {
   "a": "assets/audio/goblin_vuestra_oscuridad_y_luego_no_9ff5.m4a",
   "ms": 2067,
   "boca": "011101111001111011000001111011110011010000"
  },
  "Mi señor, hay petición formal. Con escalera": {
   "a": "assets/audio/goblin_mi_senor_hay_peticion_formal_1504.m4a",
   "ms": 3460,
   "boca": "1111011110100000111011110111011011000000000000000000000001111011110100"
  },
  "Mi malignidad, son un voto bajito pero fiel": {
   "a": "assets/audio/goblin_mi_malignidad_son_un_voto_19ea.m4a",
   "ms": 2438,
   "boca": "1111011110111100000011110111101110110101110011000"
  },
  "Vuestra Oscuridad, bajar el trono cuesta. Subirlos a ellos, no": {
   "a": "assets/audio/goblin_vuestra_oscuridad_bajar_el_trono_fe64.m4a",
   "ms": 4690,
   "boca": "0111011110011110110000001111011101111011001100000000000000000000001111011110111101110000001100"
  },
  "Mi señor, decidlo más bajo. Son mucho censo": {
   "a": "assets/audio/goblin_mi_senor_decidlo_mas_bajo_cc18.m4a",
   "ms": 3785,
   "boca": "1111011110100000001101111011101100100000000000000000000001111011110111101100"
  },
  "Mi malignidad, se les cae algo. Lo voy recogiendo": {
   "a": "assets/audio/goblin_mi_malignidad_se_les_cae_ecee.m4a",
   "ms": 3808,
   "boca": "11110111101111000000011110101111000000000000000000000000001111011101101100000"
  },
  "Vuestra Oscuridad, no comen. Eso me gusta": {
   "a": "assets/audio/goblin_vuestra_oscuridad_no_comen_eso_c180.m4a",
   "ms": 3390,
   "boca": "01110111100111101100000111101111000000000000000000000111101111000100"
  },
  "Mi señor, desde el martes. Le da miedo pasar": {
   "a": "assets/audio/goblin_mi_senor_desde_el_martes_cb8a.m4a",
   "ms": 3506,
   "boca": "11110111101000000011110111001000000000000000000000001111011110111101000"
  },
  "Mi malignidad, es un troll de los nuestros. Votará": {
   "a": "assets/audio/goblin_mi_malignidad_es_un_troll_db03.m4a",
   "ms": 3529,
   "boca": "11110111101111000001111011110111100111001100000000000000000000000110110"
  },
  "Mi señor, se duerme con mi música. Lo siento": {
   "a": "assets/audio/goblin_mi_senor_se_duerme_con_9953.m4a",
   "ms": 3646,
   "boca": "1111011110100000001111011110111101111001000000000000000000000011110110110"
  },
  "Mi señor, una guerra pequeñita y tan contentos": {
   "a": "assets/audio/goblin_mi_senor_una_guerra_pequenita_e7b6.m4a",
   "ms": 2554,
   "boca": "1111011110100000111101111011110101101110110100010000"
  },
  "Mi malignidad, no hay guerras pequeñitas. Todas son caras": {
   "a": "assets/audio/goblin_mi_malignidad_no_hay_guerras_5ce3.m4a",
   "ms": 4017,
   "boca": "111101111011110000001111011110010100001000000000000000000000000111101111011100000"
  },
  "Vuestra Oscuridad, apunto «menos orcos». Para el censo": {
   "a": "assets/audio/goblin_vuestra_oscuridad_apunto_menos_orcos_4529.m4a",
   "ms": 4249,
   "boca": "0111011110011110110000011011101100000111101111011000000000000000000000001111011110110"
  },
  "Mi señor, sudan cuando os ven. Es buena señal": {
   "a": "assets/audio/goblin_mi_senor_sudan_cuando_os_85c3.m4a",
   "ms": 3669,
   "boca": "11110111101000000011110101111010011000000000000000000000011101111011010000"
  },
  "Mi malignidad, húmedos pero numerosos": {
   "a": "assets/audio/goblin_mi_malignidad_humedos_pero_numerosos_e1cd.m4a",
   "ms": 2206,
   "boca": "111101111011110000011110111011110111101110000"
  },
  "Mi señor, y desafinan al llorar": {
   "a": "assets/audio/goblin_mi_senor_y_desafinan_al_dcf4.m4a",
   "ms": 1881,
   "boca": "11110111101000001111011011110111101100"
  },
  "Mi señor, firmó en el libro de visitas": {
   "a": "assets/audio/goblin_mi_senor_firmo_en_el_afbe.m4a",
   "ms": 2252,
   "boca": "1111011110100000001111011110111101111010100000"
  },
  "Mi malignidad, las galletas os las cargué en la cuenta": {
   "a": "assets/audio/goblin_mi_malignidad_las_galletas_os_58f4.m4a",
   "ms": 2786,
   "boca": "11110111101111000000111101111011110111011110111101000100"
  },
  "Mi señor, y la Muerte tararea fatal": {
   "a": "assets/audio/goblin_mi_senor_y_la_muerte_7024.m4a",
   "ms": 2113,
   "boca": "1111011110100000011110110111101111011110000"
  },
  "Mi señor, la hora del papeleo": {
   "a": "assets/audio/goblin_mi_senor_la_hora_del_9c49.m4a",
   "ms": 1811,
   "boca": "1111011110100000011110111101111011000"
  },
  "Mi malignidad, la hora de un vals. ¿Os animáis?": {
   "a": "assets/audio/goblin_mi_malignidad_la_hora_de_7162.m4a",
   "ms": 3576,
   "boca": "111101111011110000001111011110111100000000000000000000000001111011110000"
  },
  "Vuestra Oscuridad, la hora de salir en los retratos": {
   "a": "assets/audio/goblin_vuestra_oscuridad_la_hora_de_a6f7.m4a",
   "ms": 2670,
   "boca": "011101111001111011000001111011110111101111000111000000"
  },
  "Mi señor, de aguantaros. Con todo respeto": {
   "a": "assets/audio/goblin_mi_senor_de_aguantaros_con_eb5e.m4a",
   "ms": 3437,
   "boca": "111101111010000001111010111100000000000000000000000111011110110110100"
  },
  "Mi malignidad, de horas. Llevo ciento doce": {
   "a": "assets/audio/goblin_mi_malignidad_de_horas_llevo_30ce.m4a",
   "ms": 3460,
   "boca": "1111011110111100000001111000000000000000000000000001111001111011100000"
  },
  "Mi señor, de música. Cada nota cuesta lo suyo": {
   "a": "assets/audio/goblin_mi_senor_de_musica_cada_41f5.m4a",
   "ms": 3669,
   "boca": "11110111101000000011110110110000000000000000000001111011100110111101100100"
  },
  "Mi señor, vuestros enemigos están en la cola": {
   "a": "assets/audio/goblin_mi_senor_vuestros_enemigos_estan_bf31.m4a",
   "ms": 2485,
   "boca": "11110111101000000011110111101111011101111010111100"
  },
  "Mi malignidad, se esconden en las encuestas": {
   "a": "assets/audio/goblin_mi_malignidad_se_esconden_en_ffa3.m4a",
   "ms": 2345,
   "boca": "11110111101111000000011101111011110100111010000"
  },
  "Mi señor, la luna llena me inspira. Compondré algo": {
   "a": "assets/audio/goblin_mi_senor_la_luna_llena_a9fb.m4a",
   "ms": 3831,
   "boca": "11110111101000000111101111011110000110100000000000000000000000111101111010100"
  },
  "Mi señor, un poquito. Lo justo para imponer": {
   "a": "assets/audio/goblin_mi_senor_un_poquito_lo_7ac0.m4a",
   "ms": 3460,
   "boca": "1111011110100000111101011011000000000000000000001110111010111101111000"
  },
  "Mi malignidad, el azufre está carísimo este año": {
   "a": "assets/audio/goblin_mi_malignidad_el_azufre_esta_5e32.m4a",
   "ms": 2601,
   "boca": "11110111101111000001111011110101101111011110011100000"
  },
  "Vuestra Oscuridad, con un toque de menta ganáis votos": {
   "a": "assets/audio/goblin_vuestra_oscuridad_con_un_toque_af83.m4a",
   "ms": 2879,
   "boca": "0111011110011110110000001111011011110110111101100110000000"
  },
  "Mi señor, la pesadilla comía demasiado heno": {
   "a": "assets/audio/goblin_mi_senor_la_pesadilla_comia_01e0.m4a",
   "ms": 2438,
   "boca": "1111011110100000011011110111011110111101111000000"
  },
  "Mi malignidad, la vendimos. Ahora tira de un carro": {
   "a": "assets/audio/goblin_mi_malignidad_la_vendimos_ahora_5289.m4a",
   "ms": 3808,
   "boca": "11110111101111000000111100110000000000000000000000000111101011110111011101000"
  },
  "Mi señor, os toco un galope. Cerrad los ojos": {
   "a": "assets/audio/goblin_mi_senor_os_toco_un_04e9.m4a",
   "ms": 3808,
   "boca": "11110111101000001111011011110111000000000000000000000000001111001111000110000"
  },
  "Mi señor, y solo es el índice": {
   "a": "assets/audio/goblin_mi_senor_y_solo_es_f0e8.m4a",
   "ms": 1881,
   "boca": "11110111101000000111101111011110100100"
  },
  "Mi malignidad, es el programa electoral. Resumido": {
   "a": "assets/audio/goblin_mi_malignidad_es_el_programa_33ec.m4a",
   "ms": 3785,
   "boca": "1111011110111100000111101111011110110111100000000000000000000000111101111000"
  },
  "Vuestra Oscuridad, el pergamino lo pagó el súbdito": {
   "a": "assets/audio/goblin_vuestra_oscuridad_el_pergamino_lo_b09e.m4a",
   "ms": 2740,
   "boca": "0111011110011110110000011101111011110101011110100100000"
  },
  "Mi señor, trescientas doce. Las conté yo": {
   "a": "assets/audio/goblin_mi_senor_trescientas_doce_las_fb22.m4a",
   "ms": 3367,
   "boca": "11110111101000000111011110101100100000000000000000000111101111011100"
  },
  "Mi malignidad, cada oveja paga diezmo. Contadlas bien": {
   "a": "assets/audio/goblin_mi_malignidad_cada_oveja_paga_5ed0.m4a",
   "ms": 3924,
   "boca": "1111011110111100000011110110110111101100000000000000000000000000111101100110000"
  },
  "Vuestra Oscuridad, los pastores lo agradecen mucho": {
   "a": "assets/audio/goblin_vuestra_oscuridad_los_pastores_lo_f8f7.m4a",
   "ms": 2717,
   "boca": "0111011110011110110000011110100111101111011011110000000"
  },
  "Mi señor, así no se mella. Ahorro": {
   "a": "assets/audio/goblin_mi_senor_asi_no_se_eca8.m4a",
   "ms": 3042,
   "boca": "1111011110100000111101111011101100000000000000000000001111000"
  },
  "Mi malignidad, la usé para abrir una carta. Perdón": {
   "a": "assets/audio/goblin_mi_malignidad_la_use_para_0c7e.m4a",
   "ms": 3762,
   "boca": "1111011110111100000011110111101111011110111001000000000000000000000011110100"
  },
  "Vuestra Oscuridad, la vaina está en el archivo": {
   "a": "assets/audio/goblin_vuestra_oscuridad_la_vaina_esta_64ff.m4a",
   "ms": 2438,
   "boca": "0111011110011110110000011110111101011110110110000"
  },
  "Mi señor, por eso lo dice": {
   "a": "assets/audio/goblin_mi_senor_por_eso_lo_6b6a.m4a",
   "ms": 1602,
   "boca": "111101111010000001111011110100000"
  },
  "Mi malignidad, los cuernos cuentan como corona": {
   "a": "assets/audio/goblin_mi_malignidad_los_cuernos_cuentan_76b5.m4a",
   "ms": 2461,
   "boca": "11110111101111000000111011110100111101111011101000"
  },
  "Vuestra Oscuridad, una corona no entra en el presupuesto": {
   "a": "assets/audio/goblin_vuestra_oscuridad_una_corona_no_7f64.m4a",
   "ms": 2879,
   "boca": "0111011110011110110000011110111101111010111100101001100000"
  },
  "Mi señor, llegaron tres. Las archivé": {
   "a": "assets/audio/goblin_mi_senor_llegaron_tres_las_5a9a.m4a",
   "ms": 3204,
   "boca": "11110111101000000011110110111000000000000000000000001111011110100"
  },
  "Mi malignidad, es buena señal. Subís en las encuestas": {
   "a": "assets/audio/goblin_mi_malignidad_es_buena_senal_a36a.m4a",
   "ms": 3924,
   "boca": "1111011110111100000111101111011110000000000000000000000011110111101110111011000"
  },
  "Mi señor, una era mía. Era una canción": {
   "a": "assets/audio/goblin_mi_senor_una_era_mia_e899.m4a",
   "ms": 3367,
   "boca": "11110111101000001111011110100000000000000000000000011110111100111000"
  },
  "Mi señor, las bibliotecas tienen más telarañas": {
   "a": "assets/audio/goblin_mi_senor_las_bibliotecas_tienen_4f28.m4a",
   "ms": 2670,
   "boca": "111101111010000001111011110101100111101100111100000000"
  },
  "Mi malignidad, las arañas trabajan gratis. Me gustan": {
   "a": "assets/audio/goblin_mi_malignidad_las_aranas_trabajan_c76a.m4a",
   "ms": 3947,
   "boca": "1111011110111100000011110111100111101111010000000000000000000000000011110101100"
  },
  "Mi señor, las arañas no se quejan de mi música": {
   "a": "assets/audio/goblin_mi_senor_las_aranas_no_9098.m4a",
   "ms": 2647,
   "boca": "11110111101000000111101111011110101111011110111100100"
  },
  "Mi señor, con el banco. A plazos": {
   "a": "assets/audio/goblin_mi_senor_con_el_banco_fc76.m4a",
   "ms": 3042,
   "boca": "1111011110100000011110111011000000000000000000000110110010000"
  },
  "Mi malignidad, con el banco. Vence el viernes": {
   "a": "assets/audio/goblin_mi_malignidad_con_el_banco_b3b5.m4a",
   "ms": 3437,
   "boca": "111101111011110000001111011101000000000000000000000011110111101000000"
  },
  "Vuestra Oscuridad, conmigo. Era para la campaña": {
   "a": "assets/audio/goblin_vuestra_oscuridad_conmigo_era_para_3896.m4a",
   "ms": 3553,
   "boca": "011101111001111011000000111101100000000000000000000111101111010011000000"
  },
  "Mi señor, lo apunté para que no se os olvide": {
   "a": "assets/audio/goblin_mi_senor_lo_apunte_para_8ff4.m4a",
   "ms": 2461,
   "boca": "11110111101000000111101101101110111101111010110000"
  },
  "Mi malignidad, llevo toda la semana ensayando el cántico": {
   "a": "assets/audio/goblin_mi_malignidad_llevo_toda_la_7838.m4a",
   "ms": 2926,
   "boca": "11110111101111000000011110111101011110111101111000110000000"
  },
  "Vuestra Oscuridad, las velas del ritual corren de vuestra cuenta": {
   "a": "assets/audio/goblin_vuestra_oscuridad_las_velas_del_0e85.m4a",
   "ms": 3204,
   "boca": "01110111100111101100000111101110111101111000111101111011010001000"
  },
  "Mi señor, son los presos. Se están mudando de celda": {
   "a": "assets/audio/goblin_mi_senor_son_los_presos_91cd.m4a",
   "ms": 3901,
   "boca": "1111011110100000011110111101110000000000000000000000001110111101111011101001100"
  },
  "Mi malignidad, es el sótano. Ya cobramos alquiler": {
   "a": "assets/audio/goblin_mi_malignidad_es_el_sotano_ffe1.m4a",
   "ms": 3669,
   "boca": "11110111101111000001111011110100000000000000000000000001101111011110010000"
  },
  "Mi señor, era yo. Buscaba el atril": {
   "a": "assets/audio/goblin_mi_senor_era_yo_buscaba_ff17.m4a",
   "ms": 3088,
   "boca": "11110111101000001111011100000000000000000000011101111010011000"
  },
  "Mi señor, tienen cola. Como nosotros": {
   "a": "assets/audio/goblin_mi_senor_tienen_cola_como_4411.m4a",
   "ms": 3158,
   "boca": "1111011110100000011110011110000000000000000000001111011110110000"
  },
  "Mi malignidad, los dioses no votan. No les hagáis caso": {
   "a": "assets/audio/goblin_mi_malignidad_los_dioses_no_3046.m4a",
   "ms": 4017,
   "boca": "111101111011110000001110111101111010000000000000000000000000011110111101101100100"
  },
  "Mi señor, quizá falta música. Os toco algo de culto": {
   "a": "assets/audio/goblin_mi_senor_quiza_falta_musica_065d.m4a",
   "ms": 3971,
   "boca": "11110111101000000110110111101111001100000000000000000000011101101111011001101100"
  },
  "Mi señor, el queso está racionado": {
   "a": "assets/audio/goblin_mi_senor_el_queso_esta_515f.m4a",
   "ms": 2067,
   "boca": "111101111010000011110111101011110010110000"
  },
  "Mi malignidad, apunto: poder y queso": {
   "a": "assets/audio/goblin_mi_malignidad_apunto_poder_y_ca2b.m4a",
   "ms": 2322,
   "boca": "11110111101111000001101110111000011110101110100"
  },
  "Vuestra Oscuridad, el poder engorda menos": {
   "a": "assets/audio/goblin_vuestra_oscuridad_el_poder_engorda_aed9.m4a",
   "ms": 2345,
   "boca": "01110111100111101100000111011110111101110000000"
  },
  "Mi señor, ¡bum! ¿Así?": {
   "a": "assets/audio/goblin_mi_senor_bum_asi_2e53.m4a",
   "ms": 2368,
   "boca": "111101111010000001111000000000000000000001111010"
  },
  "Mi malignidad, un trueno de alquiler vale un ojo": {
   "a": "assets/audio/goblin_mi_malignidad_un_trueno_de_1003.m4a",
   "ms": 2554,
   "boca": "1111011110111100000111101111011100111101111001000000"
  },
  "Vuestra Oscuridad, el mago del tiempo está de baja": {
   "a": "assets/audio/goblin_vuestra_oscuridad_el_mago_del_315b.m4a",
   "ms": 2694,
   "boca": "011101111001111011000001111011110101110110011110100100"
  },
  "Mi señor, viene mañana. Con factura": {
   "a": "assets/audio/goblin_mi_senor_viene_manana_con_fc59.m4a",
   "ms": 3112,
   "boca": "111101111010000000111101111010000000000000000000000111100011100"
  },
  "Mi malignidad, las de dormir no hacen falta. Dormís en las audiencias": {
   "a": "assets/audio/goblin_mi_malignidad_las_de_dormir_e86b.m4a",
   "ms": 4667,
   "boca": "1111011110111100000011110111101111001110110010000000000000000000000011110111101111011100100000"
  },
  "Vuestra Oscuridad, la bruja quiere un ministerio": {
   "a": "assets/audio/goblin_vuestra_oscuridad_la_bruja_quiere_94db.m4a",
   "ms": 2461,
   "boca": "01110111100111101100000111101111011110111001100000"
  },
  "Mi señor, vais por el siete. Lo llevo yo": {
   "a": "assets/audio/goblin_mi_senor_vais_por_el_7ec8.m4a",
   "ms": 3344,
   "boca": "1111011110100000001111011110111000000000000000000000000111101111010"
  },
  "Mi malignidad, os marco el ritmo. Uno, dos…": {
   "a": "assets/audio/goblin_mi_malignidad_os_marco_el_7fd8.m4a",
   "ms": 3692,
   "boca": "11110111101111000001111011011110100000000000000000000000011110100000111000"
  },
  "Vuestra Oscuridad, contad hasta cien. Hay elecciones": {
   "a": "assets/audio/goblin_vuestra_oscuridad_contad_hasta_cien_3950.m4a",
   "ms": 3854,
   "boca": "011101111001111011000000111101110110110000000000000000000000111101100011000000"
  },
  "Mi señor, su retrato aún asusta al servicio": {
   "a": "assets/audio/goblin_mi_senor_su_retrato_aun_cca4.m4a",
   "ms": 2601,
   "boca": "11110111101000000011110111101111011110111101010001000"
  },
  "Mi malignidad, y lo dejó todo pagado. Qué mujer": {
   "a": "assets/audio/goblin_mi_malignidad_y_lo_dejo_4cd4.m4a",
   "ms": 3599,
   "boca": "111101111011110000011110100111101011110000000000000000000000000111101100"
  },
  "Mi señor, le tocaba nanas. Y lloraba de rabia": {
   "a": "assets/audio/goblin_mi_senor_le_tocaba_nanas_3737.m4a",
   "ms": 3738,
   "boca": "111101111010000001111011110110000000000000000000000000111101111011011100000"
  },
  "Mi señor, avergonzado. Me escribió una carta": {
   "a": "assets/audio/goblin_mi_senor_avergonzado_me_escribio_47fd.m4a",
   "ms": 3576,
   "boca": "111101111010000011110111011010000000000000000000011110011110111101100100"
  },
  "Mi malignidad, orgulloso. Lo diremos así": {
   "a": "assets/audio/goblin_mi_malignidad_orgulloso_lo_diremos_4f67.m4a",
   "ms": 3413,
   "boca": "111101111011110000011110111101100000000000000000000001111011110100100"
  },
  "Mi señor, yo estoy orgulloso. Por si sirve de algo": {
   "a": "assets/audio/goblin_mi_senor_yo_estoy_orgulloso_ee91.m4a",
   "ms": 3854,
   "boca": "111101111010000000111101111011110010000000000000000000000111101111011110101000"
  }
 }
};
