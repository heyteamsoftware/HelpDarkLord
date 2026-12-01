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
  }
 }
};
