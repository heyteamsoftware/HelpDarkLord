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
  "Esa subvención sale del arca, y el arca no es un pozo": {
   "a": "assets/audio/goblin_esa_subvencion_sale_del_arca_cef1.m4a",
   "ms": 2926,
   "boca": "11110101110111101111011110011000011110110111101111001100100"
  },
  "Otra subvención: apunto un agujero más en las cuentas": {
   "a": "assets/audio/goblin_otra_subvencion_apunto_un_agujero_0fcb.m4a",
   "ms": 2694,
   "boca": "111101011001110000011011110111101111011110111011001000"
  },
  "Subvencionar es regalar con papeleo. Y lo pago yo.": {
   "a": "assets/audio/goblin_subvencionar_es_regalar_con_papeleo_607d.m4a",
   "ms": 3413,
   "boca": "011110101111011110111101111001011000000000000000000000011110111101100"
  },
  "Una pensión se paga todos los meses. Todos. He hecho la cuenta.": {
   "a": "assets/audio/goblin_una_pension_se_paga_todos_fabd.m4a",
   "ms": 5016,
   "boca": "11110111101111011110011110111010000000000000000000000000001111000000000000000000000001111011011101100"
  },
  "Otra pensión: el arca adelgaza y yo con ella": {
   "a": "assets/audio/goblin_otra_pension_el_arca_adelgaza_9127.m4a",
   "ms": 2415,
   "boca": "1111011110111000001111001101011101110110110000000"
  },
  "Si le perdonamos el impuesto, mañana viene el reino entero a por lo mismo": {
   "a": "assets/audio/goblin_si_le_perdonamos_el_impuesto_3baf.m4a",
   "ms": 3460,
   "boca": "0111101111011110111011101100001111011110111101111010111100111100000000"
  },
  "Menos impuestos es menos arca. Me duele hasta apuntarlo.": {
   "a": "assets/audio/goblin_menos_impuestos_es_menos_arca_5fbd.m4a",
   "ms": 3738,
   "boca": "111101110111011110111101111001000000000000000000000011110111101101001100100"
  },
  "Las multas eran lo único que entraba solo, y vamos y las perdonamos": {
   "a": "assets/audio/goblin_las_multas_eran_lo_unico_ead5.m4a",
   "ms": 3274,
   "boca": "111101111011110111101101101111011110000001111011110100111101000000"
  },
  "Concedido… ¿y eso con qué monedas se paga?": {
   "a": "assets/audio/goblin_concedido_y_eso_con_que_bccf.m4a",
   "ms": 2136,
   "boca": "1110111101100000111101111001111011110011110"
  },
  "Eso le va a costar al arca más de lo que parece": {
   "a": "assets/audio/goblin_eso_le_va_a_costar_411c.m4a",
   "ms": 2136,
   "boca": "1111011110011110111101011011011101011100000"
  },
  "Lo apunto en la columna de pérdidas, que ya no cabe": {
   "a": "assets/audio/goblin_lo_apunto_en_la_columna_d497.m4a",
   "ms": 2461,
   "boca": "11110110111101111011101111000000000011011110110000"
  },
  "Cada «concedido» son monedas que no vuelvo a ver": {
   "a": "assets/audio/goblin_cada_concedido_son_monedas_que_2f43.m4a",
   "ms": 2670,
   "boca": "111100000011011110110000001111011110100111101111001000"
  },
  "Si pagamos esto, este mes no hay para velas": {
   "a": "assets/audio/goblin_si_pagamos_esto_este_mes_f9fd.m4a",
   "ms": 2252,
   "boca": "0111101111011001100001101111011110111010000000"
  },
  "Cada preso son dos sopas al día, y la sopa no es gratis": {
   "a": "assets/audio/goblin_cada_preso_son_dos_sopas_cf35.m4a",
   "ms": 2949,
   "boca": "11110111101111011110111101011110000111101111011110011000000"
  },
  "Otro huésped abajo: más paja, más sopa, más gasto": {
   "a": "assets/audio/goblin_otro_huesped_abajo_mas_paja_8524.m4a",
   "ms": 3413,
   "boca": "111101100111101001000000001110011011000000111101011000000111011000100"
  },
  "Encerrarlo sale más caro que soltarlo. Solo lo digo.": {
   "a": "assets/audio/goblin_encerrarlo_sale_mas_caro_que_7c4a.m4a",
   "ms": 3553,
   "boca": "110111101111011110110111011110011000000000000000000000000011110111101100"
  },
  "Ese pagaba impuestos. Ya no.": {
   "a": "assets/audio/goblin_ese_pagaba_impuestos_ya_no_ebec.m4a",
   "ms": 2485,
   "boca": "11110111101111010010000000000000000000000000111100"
  },
  "Un contribuyente menos: lo descuento del presupuesto": {
   "a": "assets/audio/goblin_un_contribuyente_menos_lo_descuento_1ede.m4a",
   "ms": 2694,
   "boca": "111101111011110111100000000011110011101110111001100110"
  },
  "La ceniza no tributa, y barrerla la pagamos nosotros": {
   "a": "assets/audio/goblin_la_ceniza_no_tributa_y_fb93.m4a",
   "ms": 2647,
   "boca": "11011110111101111010000111101111010111101011110000000"
  },
  "Denegado: el arca respira. Y yo también.": {
   "a": "assets/audio/goblin_denegado_el_arca_respira_y_b185.m4a",
   "ms": 3297,
   "boca": "011110111100000111101111010011110000000000000000000001111011110100"
  },
  "Ni una moneda sale de aquí. Así da gusto contar.": {
   "a": "assets/audio/goblin_ni_una_moneda_sale_de_0872.m4a",
   "ms": 3320,
   "boca": "1111011110111101111000000000000000000000000001111011110101011011100"
  },
  "Bien: un aldeano contento son seis vecinos tranquilos": {
   "a": "assets/audio/goblin_bien_un_aldeano_contento_son_f7fd.m4a",
   "ms": 2926,
   "boca": "01111000011110111100110111011110111101110111100110011010000"
  },
  "Las aldeas lo contarán en la taberna, y eso nos conviene": {
   "a": "assets/audio/goblin_las_aldeas_lo_contaran_en_c290.m4a",
   "ms": 2856,
   "boca": "1111011110011011011110111101100110000011110111100110110000"
  },
  "Las aldeas refunfuñarán, pero refunfuñar aún no es delito": {
   "a": "assets/audio/goblin_las_aldeas_refunfunaran_pero_refunfunar_561a.m4a",
   "ms": 3065,
   "boca": "11110111101111010111101000000111101011001111011110111010100100"
  },
  "En las aldeas se acordarán de este «no» cuando toque pagar": {
   "a": "assets/audio/goblin_en_las_aldeas_se_acordaran_9196.m4a",
   "ms": 3274,
   "boca": "111101111011110011110111101001000000011100000000111100111101111000"
  },
  "Cada aldeano muerto es un surco sin arar": {
   "a": "assets/audio/goblin_cada_aldeano_muerto_es_un_2e2c.m4a",
   "ms": 1950,
   "boca": "1111011110101111011110111101011011101000"
  },
  "Los aldeanos son los que pagan los impuestos": {
   "a": "assets/audio/goblin_los_aldeanos_son_los_que_1a92.m4a",
   "ms": 1997,
   "boca": "1111011110111101111001111010010010001000"
  },
  "En las aldeas ya te llaman cosas, y ninguna es «justo»": {
   "a": "assets/audio/goblin_en_las_aldeas_ya_te_2e9a.m4a",
   "ms": 2949,
   "boca": "11110111101011110111101110100000001111011110000000001110110"
  },
  "Un aldeano preso no siembra, y encima hay que darle sopa": {
   "a": "assets/audio/goblin_un_aldeano_preso_no_siembra_09fb.m4a",
   "ms": 2856,
   "boca": "1111011110011110111101111000000111101111010111101111001000"
  },
  "En su aldea preguntarán por él en la próxima romería": {
   "a": "assets/audio/goblin_en_su_aldea_preguntaran_por_c835.m4a",
   "ms": 2392,
   "boca": "111101111001111011110011110111011011110111011100"
  },
  "Si se lo concedemos todo, mañana las aldeas pedirán el doble": {
   "a": "assets/audio/goblin_si_se_lo_concedemos_todo_5f2d.m4a",
   "ms": 3135,
   "boca": "011110101111011110011110000001111011110111101001111011110110000"
  },
  "Tanto mimar a los aldeanos pondrá celosos a los orcos": {
   "a": "assets/audio/goblin_tanto_mimar_a_los_aldeanos_6362.m4a",
   "ms": 2601,
   "boca": "11110111101111011110100011110101111011110111100110000"
  },
  "Con tantos noes, las aldeas dejarán de venir… y de pagar": {
   "a": "assets/audio/goblin_con_tantos_noes_las_aldeas_c50a.m4a",
   "ms": 2995,
   "boca": "111101011110110000000111101111011011110111101000011110101100"
  },
  "Si se lo negamos todo, echarán de menos al rey anterior": {
   "a": "assets/audio/goblin_si_se_lo_negamos_todo_6d2d.m4a",
   "ms": 2786,
   "boca": "01111011110111101111000000010111101111011110111101011100"
  },
  "Si sigues matando aldeanos podría costarnos la cosecha de este año": {
   "a": "assets/audio/goblin_si_sigues_matando_aldeanos_podria_dca5.m4a",
   "ms": 3274,
   "boca": "011110111101111011110111000111101111011110110111101111010011100000"
  },
  "Otro aldeano más y habrá que segar el trigo con los guardias": {
   "a": "assets/audio/goblin_otro_aldeano_mas_y_habra_f4b7.m4a",
   "ms": 2786,
   "boca": "11110111101101111011110011110111100111101111011100000000"
  },
  "A este paso, en invierno nos comeremos los discursos": {
   "a": "assets/audio/goblin_a_este_paso_en_invierno_3c0e.m4a",
   "ms": 2717,
   "boca": "1110111101111000011110111101110111101110111100100010000"
  },
  "Si seguimos encerrando aldeanos, ¿quién recogerá la cosecha?": {
   "a": "assets/audio/goblin_si_seguimos_encerrando_aldeanos_quien_380a.m4a",
   "ms": 2972,
   "boca": "011110111101101111011110111100000000011110110111100100100010"
  },
  "Media aldea en la mazmorra: la otra media dejará de pagar": {
   "a": "assets/audio/goblin_media_aldea_en_la_mazmorra_74ba.m4a",
   "ms": 2902,
   "boca": "11110111101111011100111100000011110111101111011110011011000"
  },
  "Los clanes orcos recordarán el favor: nos conviene tenerlos de buenas": {
   "a": "assets/audio/goblin_los_clanes_orcos_recordaran_el_8df1.m4a",
   "ms": 3437,
   "boca": "111101111011101111011110111101111000000111011110110111101101011000000"
  },
  "Un orco satisfecho es un hacha de nuestro lado": {
   "a": "assets/audio/goblin_un_orco_satisfecho_es_un_a28b.m4a",
   "ms": 2113,
   "boca": "1111011110111011110111101101111010011110100"
  },
  "El líder orco tomará nota de la negativa": {
   "a": "assets/audio/goblin_el_lider_orco_tomara_nota_086e.m4a",
   "ms": 1904,
   "boca": "111101111001011110111101011110100101000"
  },
  "A los orcos un «no» les dura poco: luego vuelven con más orcos": {
   "a": "assets/audio/goblin_a_los_orcos_un_no_aa4f.m4a",
   "ms": 3762,
   "boca": "1111011011110100000111000000111011110110110000111101011110111101111000010000"
  },
  "El líder orco no estará contento con eso": {
   "a": "assets/audio/goblin_el_lider_orco_no_estara_5637.m4a",
   "ms": 1927,
   "boca": "111101111001111001110110011010110000000"
  },
  "Los clanes cuentan a sus muertos, y luego vienen a cobrarlos": {
   "a": "assets/audio/goblin_los_clanes_cuentan_a_sus_e6cd.m4a",
   "ms": 2972,
   "boca": "111011110101111010010111101000000111101111011110111100010000"
  },
  "Encerrar a un orco es invitar a su clan a venir a buscarlo": {
   "a": "assets/audio/goblin_encerrar_a_un_orco_es_9a31.m4a",
   "ms": 2740,
   "boca": "1101111011110110111101111011110101111011110101101100100"
  },
  "El líder orco preguntará por él. A gritos.": {
   "a": "assets/audio/goblin_el_lider_orco_preguntara_por_c934.m4a",
   "ms": 3065,
   "boca": "11110111100111101101110111100000000000000000000001111010110000"
  },
  "Si los orcos lo consiguen todo, creerán que mandan ellos": {
   "a": "assets/audio/goblin_si_los_orcos_lo_consiguen_e619.m4a",
   "ms": 2972,
   "boca": "011110111100111101111010111100000000111101101111011000000000"
  },
  "Tantos favores a los orcos pondrán nerviosas a las aldeas": {
   "a": "assets/audio/goblin_tantos_favores_a_los_orcos_89f8.m4a",
   "ms": 2786,
   "boca": "11110011110111101111001100111101111011110011101101110000"
  },
  "Con tantas negativas, los orcos dejarán de pedir y empezarán a coger": {
   "a": "assets/audio/goblin_con_tantas_negativas_los_orcos_1a99.m4a",
   "ms": 3390,
   "boca": "11101111011110111100000011110110111101111011110111101101111001001100"
  },
  "El líder orco ya tiene una lista de agravios. Es larga.": {
   "a": "assets/audio/goblin_el_lider_orco_ya_tiene_3b9f.m4a",
   "ms": 3622,
   "boca": "1111011110011110001111011110010101110000000000000000000000000011110110100"
  },
  "Si sigues matando orcos nos quedaremos sin ejército para la próxima guerra": {
   "a": "assets/audio/goblin_si_sigues_matando_orcos_nos_5c4e.m4a",
   "ms": 3553,
   "boca": "011110110110111101110110111011110111101101110100100111101111011101101000"
  },
  "Otro orco más y los clanes cruzarán el río, y no de visita": {
   "a": "assets/audio/goblin_otro_orco_mas_y_los_0281.m4a",
   "ms": 2972,
   "boca": "111101101111011110011110001111011110111100001111011110100000"
  },
  "Con tantos orcos presos, la mazmorra ya parece un cuartel enemigo": {
   "a": "assets/audio/goblin_con_tantos_orcos_presos_la_0812.m4a",
   "ms": 3320,
   "boca": "1111010111100110111101000000011110111101111011101110110111101000100"
  },
  "Si seguimos encerrando orcos, el clan vendrá a por todos a la vez": {
   "a": "assets/audio/goblin_si_seguimos_encerrando_orcos_el_6267.m4a",
   "ms": 3297,
   "boca": "011110111101101111011110011100000011001111011110011101111011101000"
  },
  "Los no-muertos son votantes muy fieles: llevan siglos en el censo": {
   "a": "assets/audio/goblin_los_nomuertos_son_votantes_muy_3181.m4a",
   "ms": 3297,
   "boca": "111101111011110111101110011001100000000000111101111010111001000110"
  },
  "El cementerio entero hablará bien de ti. Bajito, pero bien.": {
   "a": "assets/audio/goblin_el_cementerio_entero_hablara_bien_df8e.m4a",
   "ms": 3924,
   "boca": "1101111011110111011110111101111001000000000000000000000001101111000000111101100"
  },
  "Los no-muertos tienen toda la eternidad para guardárnosla": {
   "a": "assets/audio/goblin_los_nomuertos_tienen_toda_la_0e70.m4a",
   "ms": 2554,
   "boca": "1111011110100111100111101011110110011011110010001000"
  },
  "El gremio de no-muertos protestará. Despacio, pero protestará.": {
   "a": "assets/audio/goblin_el_gremio_de_nomuertos_protestara_d815.m4a",
   "ms": 4040,
   "boca": "111101111011110111001010011100000000000000000000001110110011000000011110111011100"
  },
  "Matar a un muerto queda muy feo en los pregones": {
   "a": "assets/audio/goblin_matar_a_un_muerto_queda_4fda.m4a",
   "ms": 2113,
   "boca": "1101111011110100111101101111010001011000000"
  },
  "El gremio de no-muertos pedirá explicaciones por escrito": {
   "a": "assets/audio/goblin_el_gremio_de_nomuertos_pedira_527e.m4a",
   "ms": 2624,
   "boca": "11110111101111001100111101110110100111000111100100100"
  },
  "Un esqueleto preso no come, pero el cementerio entero se entera": {
   "a": "assets/audio/goblin_un_esqueleto_preso_no_come_ff31.m4a",
   "ms": 3274,
   "boca": "111101111011011110110111100000001111001111011110100111101100110000"
  },
  "Los nigromantes dirán que les encerramos la mano de obra": {
   "a": "assets/audio/goblin_los_nigromantes_diran_que_les_88af.m4a",
   "ms": 2508,
   "boca": "111101111011101111000111101011110110111101011000000"
  },
  "Si los muertos lo consiguen todo, los vivos pedirán morirse": {
   "a": "assets/audio/goblin_si_los_muertos_lo_consiguen_b431.m4a",
   "ms": 3042,
   "boca": "0111101111010111101111010111100000111101111011110111101000000"
  },
  "Tanto favor a los no-muertos enfadará a los que aún respiran": {
   "a": "assets/audio/goblin_tanto_favor_a_los_nomuertos_7213.m4a",
   "ms": 2577,
   "boca": "1101111011110011110111101011110111100111101000101000"
  },
  "Con tantas negativas, los no-muertos volverán a sus tumbas… con nuestros impuestos": {
   "a": "assets/audio/goblin_con_tantas_negativas_los_nomuertos_7595.m4a",
   "ms": 4017,
   "boca": "111101111011101111000000111101111010111101111000111100000000111100011100110010000"
  },
  "El cementerio ya murmura, y son muchísimos más que nosotros": {
   "a": "assets/audio/goblin_el_cementerio_ya_murmura_y_e37d.m4a",
   "ms": 3088,
   "boca": "11110111101111011110111000001111011110111101101110111101001000"
  },
  "Si sigues deshaciendo esqueletos, ¿quién hará el turno de noche?": {
   "a": "assets/audio/goblin_si_sigues_deshaciendo_esqueletos_quien_245f.m4a",
   "ms": 2833,
   "boca": "011110111101101111001111011000000011110111011110111100010"
  },
  "Los nigromantes cobran por cada uno que hay que volver a levantar": {
   "a": "assets/audio/goblin_los_nigromantes_cobran_por_cada_7291.m4a",
   "ms": 2786,
   "boca": "11110111101011011110111011110111011110111101110011001100"
  },
  "Si seguimos encerrando esqueletos, nos quedamos sin quien trabaje gratis": {
   "a": "assets/audio/goblin_si_seguimos_encerrando_esqueletos_nos_dd0a.m4a",
   "ms": 3483,
   "boca": "0111101111011011110111011110100000001111011110111101111011110111000000"
  },
  "Otro esqueleto abajo y el gremio de no-muertos irá a la huelga. Eterna.": {
   "a": "assets/audio/goblin_otro_esqueleto_abajo_y_el_9d61.m4a",
   "ms": 4180,
   "boca": "111101011110111100100011011110111101110111101111010100100000000000000000000001011000"
  },
  "Tener al aquelarre contento nos ahorra muchas plagas": {
   "a": "assets/audio/goblin_tener_al_aquelarre_contento_nos_bb8d.m4a",
   "ms": 2438,
   "boca": "1111011110111011101111011110111101110110011010000"
  },
  "Las brujas devuelven los favores. A su manera, pero los devuelven.": {
   "a": "assets/audio/goblin_las_brujas_devuelven_los_favores_0c64.m4a",
   "ms": 4156,
   "boca": "111101111011110111100111100000000000000000000000001111011110100000011110111101010000"
  },
  "El aquelarre se lo tomará como algo personal. Siempre lo hace.": {
   "a": "assets/audio/goblin_el_aquelarre_se_lo_tomara_80d8.m4a",
   "ms": 3971,
   "boca": "11101111011110111101111011110110111011100000000000000000000000001111011110100000"
  },
  "Decirle que no a una bruja nunca sale gratis": {
   "a": "assets/audio/goblin_decirle_que_no_a_una_8301.m4a",
   "ms": 2252,
   "boca": "0110111100111101110110011110011011110110000000"
  },
  "El aquelarre no perdona, y maldice con muy buena puntería": {
   "a": "assets/audio/goblin_el_aquelarre_no_perdona_y_c955.m4a",
   "ms": 2856,
   "boca": "1110111101111010111100000111101101111011110111011011110000"
  },
  "Una bruja muerta son doce brujas enfadadas": {
   "a": "assets/audio/goblin_una_bruja_muerta_son_doce_c156.m4a",
   "ms": 2206,
   "boca": "111101111011110111101101111011110011110100000"
  },
  "Las brujas presas maldicen desde dentro: la sopa ya sabe rara": {
   "a": "assets/audio/goblin_las_brujas_presas_maldicen_desde_4e9b.m4a",
   "ms": 3158,
   "boca": "1111011110111101111011011110111100100000111101111011110111101000"
  },
  "El aquelarre vendrá a pedirla. Volando y de noche.": {
   "a": "assets/audio/goblin_el_aquelarre_vendra_a_pedirla_7383.m4a",
   "ms": 3344,
   "boca": "1110111101111011110111100100000000000000000000000111101111011100000"
  },
  "Si las brujas lo consiguen todo, mañana gobernará el aquelarre": {
   "a": "assets/audio/goblin_si_las_brujas_lo_consiguen_ea20.m4a",
   "ms": 3088,
   "boca": "01111011110111101111011011110000011110111101111011110001110000"
  },
  "Tanto favor a las brujas asustará a las aldeas": {
   "a": "assets/audio/goblin_tanto_favor_a_las_brujas_39dc.m4a",
   "ms": 2252,
   "boca": "1111001111011101101111011101111011011011100000"
  },
  "Con tantas negativas, el aquelarre dejará de pedir permiso": {
   "a": "assets/audio/goblin_con_tantas_negativas_el_aquelarre_d850.m4a",
   "ms": 3019,
   "boca": "1111011110111011110000000111101111011101111011110001100010100"
  },
  "Otra bruja despechada y nos lloverán sapos hasta primavera": {
   "a": "assets/audio/goblin_otra_bruja_despechada_y_nos_ed8d.m4a",
   "ms": 2670,
   "boca": "111101111011010111101111011110111100111101101111011100"
  },
  "Si sigues fulminando brujas, las cosechas nacerán malditas": {
   "a": "assets/audio/goblin_si_sigues_fulminando_brujas_las_b632.m4a",
   "ms": 3158,
   "boca": "0111101110111101111011110000000011101111011110101111011010110000"
  },
  "Otra bruja más y el aquelarre entero nos echará el mal de ojo": {
   "a": "assets/audio/goblin_otra_bruja_mas_y_el_38bc.m4a",
   "ms": 2926,
   "boca": "11110111101111011110111101110011110111001111011110111000100"
  },
  "Si seguimos encerrando brujas, la mazmorra acabará embrujada": {
   "a": "assets/audio/goblin_si_seguimos_encerrando_brujas_la_9f6b.m4a",
   "ms": 3181,
   "boca": "0111101111011011110111101110000000111100111101101111011110110100"
  },
  "Con tantas brujas juntas ahí abajo, ya tienen aquelarre propio": {
   "a": "assets/audio/goblin_con_tantas_brujas_juntas_ahi_8983.m4a",
   "ms": 3228,
   "boca": "11110101101111011011110111101110010000000110111101111011001100000"
  },
  "Bien: los suyos hablarán bien de nosotros": {
   "a": "assets/audio/goblin_bien_los_suyos_hablaran_bien_140d.m4a",
   "ms": 2159,
   "boca": "01111000001111011110111101111011110110010000"
  },
  "Un favor hoy es un apoyo mañana": {
   "a": "assets/audio/goblin_un_favor_hoy_es_un_3a83.m4a",
   "ms": 1509,
   "boca": "1111011110111101101111010000000"
  },
  "Los suyos tomarán nota de la negativa": {
   "a": "assets/audio/goblin_los_suyos_tomaran_nota_de_0832.m4a",
   "ms": 1718,
   "boca": "11110111101111011110111101010111100"
  },
  "Los suyos no estarán contentos con eso": {
   "a": "assets/audio/goblin_los_suyos_no_estaran_contentos_722b.m4a",
   "ms": 1927,
   "boca": "111101111011101111001101111010110000000"
  },
  "Eso no nos hará más queridos": {
   "a": "assets/audio/goblin_eso_no_nos_hara_mas_59e4.m4a",
   "ms": 1393,
   "boca": "1111011110111101100111010000"
  },
  "Los suyos preguntarán por él": {
   "a": "assets/audio/goblin_los_suyos_preguntaran_por_el_3b6e.m4a",
   "ms": 1370,
   "boca": "1111011110111101111001111000"
  },
  "Si sigues así nos quedaremos sin súbditos a los que gobernar": {
   "a": "assets/audio/goblin_si_sigues_asi_nos_quedaremos_0d2f.m4a",
   "ms": 2694,
   "boca": "011110111101111010111101111011110110111101011110001110"
  },
  "Si seguimos así habrá más gente abajo que arriba": {
   "a": "assets/audio/goblin_si_seguimos_asi_habra_mas_5a27.m4a",
   "ms": 2229,
   "boca": "011110111101111011110111011110111010011110100"
  },
  "Pluma mojada y hoja en blanco. Que pasen": {
   "a": "assets/audio/goblin_pluma_mojada_y_hoja_en_eebc.m4a",
   "ms": 2972,
   "boca": "111101111011110111101110001000000000000000000000011110100000"
  },
  "Edicto leído. El que lo incumpla va a mi lista": {
   "a": "assets/audio/goblin_edicto_leido_el_que_lo_e47e.m4a",
   "ms": 3204,
   "boca": "11110011110010000000000000000000001110111100111101111011010001000"
  },
  "Veinte súbditos y un solo tintero. Veremos": {
   "a": "assets/audio/goblin_veinte_subditos_y_un_solo_7d33.m4a",
   "ms": 3228,
   "boca": "01111011110111011110111101110110000000000000000000000001111000000"
  },
  "Abrid la puerta: ya se les oye quejarse": {
   "a": "assets/audio/goblin_abrid_la_puerta_ya_se_c862.m4a",
   "ms": 2159,
   "boca": "11110111101011000000011110111101111011000000"
  },
  "RASCA, RASCA": {
   "a": "assets/audio/goblin_rasca_rasca_09f9.m4a",
   "ms": 1022,
   "boca": "011110111000011110110"
  },
  "¿SIGUIENTE?": {
   "a": "assets/audio/goblin_siguiente_f39f.m4a",
   "ms": 511,
   "boca": "01111011110"
  },
  "ME DUELE LA MUÑECA": {
   "a": "assets/audio/goblin_me_duele_la_muneca_2e3d.m4a",
   "ms": 952,
   "boca": "11110111101000000000"
  },
  "FALTA UN SELLO": {
   "a": "assets/audio/goblin_falta_un_sello_5813.m4a",
   "ms": 813,
   "boca": "01110111000000000"
  },
  "LETRA CLARA, POR FAVOR": {
   "a": "assets/audio/goblin_letra_clara_por_favor_4e6e.m4a",
   "ms": 1231,
   "boca": "1111011110100000110111100"
  },
  "ESTE FOLIO ESTÁ USADO": {
   "a": "assets/audio/goblin_este_folio_esta_usado_c0bc.m4a",
   "ms": 1161,
   "boca": "110101111010111101100000"
  },
  "HMMM": {
   "a": "assets/audio/goblin_hmmm_24b8.m4a",
   "ms": 163,
   "boca": "1110"
  },
  "TINTA, TINTA…": {
   "a": "assets/audio/goblin_tinta_tinta_fbb2.m4a",
   "ms": 906,
   "boca": "1111010000001110110"
  },
  "NO ME LEVANTO, ¿EH?": {
   "a": "assets/audio/goblin_no_me_levanto_eh_58ec.m4a",
   "ms": 1091,
   "boca": "1111011110011100001110"
  },
  "TRIPLICADO SIEMPRE": {
   "a": "assets/audio/goblin_triplicado_siempre_cc65.m4a",
   "ms": 906,
   "boca": "1111001111011100000"
  },
  "CONCEDIDO… QUÉ RARO": {
   "a": "assets/audio/goblin_concedido_que_raro_0205.m4a",
   "ms": 1300,
   "boca": "111011110100000000111100100"
  },
  "APUNTO: MILAGRO": {
   "a": "assets/audio/goblin_apunto_milagro_be66.m4a",
   "ms": 1091,
   "boca": "1001111010000111100100"
  },
  "OTRO SELLO VERDE": {
   "a": "assets/audio/goblin_otro_sello_verde_9a24.m4a",
   "ms": 859,
   "boca": "111101111011100000"
  },
  "SE ACABA LA TINTA": {
   "a": "assets/audio/goblin_se_acaba_la_tinta_2453.m4a",
   "ms": 906,
   "boca": "0111011110011000000"
  },
  "¡BIEN POR ÉL!": {
   "a": "assets/audio/goblin_bien_por_el_3538.m4a",
   "ms": 580,
   "boca": "011110111000"
  },
  "ESTO NO CUADRA": {
   "a": "assets/audio/goblin_esto_no_cuadra_344c.m4a",
   "ms": 836,
   "boca": "11011110011101000"
  },
  "JI, JI, QUÉ SUERTE": {
   "a": "assets/audio/goblin_ji_ji_que_suerte_3ee2.m4a",
   "ms": 1602,
   "boca": "011100000000011100000001111010100"
  },
  "FOLIO 9.412: SÍ": {
   "a": "assets/audio/goblin_folio_9412_si_7056.m4a",
   "ms": 2113,
   "boca": "0111101111011101101011101001100000000001100"
  },
  "A VER QUIÉN LO PAGA": {
   "a": "assets/audio/goblin_a_ver_quien_lo_paga_6dd4.m4a",
   "ms": 859,
   "boca": "111100111101101000"
  },
  "FIRMO Y SELLO": {
   "a": "assets/audio/goblin_firmo_y_sello_80ba.m4a",
   "ms": 743,
   "boca": "011110111100100"
  },
  "POR TRIPLICADO, CLARO": {
   "a": "assets/audio/goblin_por_triplicado_claro_2c21.m4a",
   "ms": 1370,
   "boca": "1111010111101100000000111100"
  },
  "DENEGADO. COMO TODO": {
   "a": "assets/audio/goblin_denegado_como_todo_46b5.m4a",
   "ms": 2090,
   "boca": "011110111100000000000000000000011110111100"
  },
  "TSK, TSK": {
   "a": "assets/audio/goblin_tsk_tsk_a877.m4a",
   "ms": 1463,
   "boca": "111101111010000000011100101100"
  },
  "LO SABÍA": {
   "a": "assets/audio/goblin_lo_sabia_e817.m4a",
   "ms": 534,
   "boca": "11110111100"
  },
  "OTRO NO AL MONTÓN": {
   "a": "assets/audio/goblin_otro_no_al_monton_1026.m4a",
   "ms": 929,
   "boca": "1111011110110011000"
  },
  "ME LO VEÍA VENIR": {
   "a": "assets/audio/goblin_me_lo_veia_venir_b9ac.m4a",
   "ms": 836,
   "boca": "11110111101111000"
  },
  "APUNTO: NO": {
   "a": "assets/audio/goblin_apunto_no_973d.m4a",
   "ms": 813,
   "boca": "10111011100011100"
  },
  "NO ROTUNDO": {
   "a": "assets/audio/goblin_no_rotundo_1fa6.m4a",
   "ms": 697,
   "boca": "01111011100000"
  },
  "A LA CARPETA ROJA": {
   "a": "assets/audio/goblin_a_la_carpeta_roja_7394.m4a",
   "ms": 952,
   "boca": "11101101111011001000"
  },
  "SIGUIENTE FOLIO": {
   "a": "assets/audio/goblin_siguiente_folio_0cfe.m4a",
   "ms": 790,
   "boca": "0111101110111100"
  },
  "QUÉ PENA. FIRME AQUÍ": {
   "a": "assets/audio/goblin_que_pena_firme_aqui_54e2.m4a",
   "ms": 1997,
   "boca": "1111011000000000000000000000011110100110"
  },
  "MOTIVO: PORQUE NO": {
   "a": "assets/audio/goblin_motivo_porque_no_9999.m4a",
   "ms": 1045,
   "boca": "111101110000111101100"
  },
  "¡AY, MADRE!": {
   "a": "assets/audio/goblin_ay_madre_27bf.m4a",
   "ms": 882,
   "boca": "111100000011110000"
  },
  "NO MIRO, NO MIRO": {
   "a": "assets/audio/goblin_no_miro_no_miro_1aba.m4a",
   "ms": 1207,
   "boca": "0111101110000001111011000"
  },
  "APUNTO: CENIZA": {
   "a": "assets/audio/goblin_apunto_ceniza_f76a.m4a",
   "ms": 1115,
   "boca": "10111011000000111100100"
  },
  "ME TIEMBLA LA PLUMA": {
   "a": "assets/audio/goblin_me_tiembla_la_pluma_c2da.m4a",
   "ms": 906,
   "boca": "1110111101101100000"
  },
  "¿CÓMO SE ARCHIVA ESO?": {
   "a": "assets/audio/goblin_como_se_archiva_eso_c239.m4a",
   "ms": 952,
   "boca": "11110111011110110100"
  },
  "BAJA EN EL CENSO": {
   "a": "assets/audio/goblin_baja_en_el_censo_1216.m4a",
   "ms": 882,
   "boca": "011110111011110100"
  },
  "GLUP": {
   "a": "assets/audio/goblin_glup_7319.m4a",
   "ms": 163,
   "boca": "1110"
  },
  "ESTO MANCHA EL FOLIO": {
   "a": "assets/audio/goblin_esto_mancha_el_folio_1c4c.m4a",
   "ms": 952,
   "boca": "10111101011001100000"
  },
  "CAUSA: MIRADA": {
   "a": "assets/audio/goblin_causa_mirada_3c23.m4a",
   "ms": 998,
   "boca": "11110111000111101100"
  },
  "YO SOLO ESCRIBO, ¿EH?": {
   "a": "assets/audio/goblin_yo_solo_escribo_eh_4909.m4a",
   "ms": 1184,
   "boca": "011110111011110100000110"
  },
  "UN EXPEDIENTE MENOS": {
   "a": "assets/audio/goblin_un_expediente_menos_c55d.m4a",
   "ms": 1115,
   "boca": "11110011110111100000000"
  },
  "JE, JE, JE": {
   "a": "assets/audio/goblin_je_je_je_c67a.m4a",
   "ms": 1765,
   "boca": "010111100000001111011000000011110100"
  },
  "TENGO LA LLAVE": {
   "a": "assets/audio/goblin_tengo_la_llave_78e2.m4a",
   "ms": 627,
   "boca": "1111011110000"
  },
  "CELDA… LA QUE QUEDE": {
   "a": "assets/audio/goblin_celda_la_que_quede_1187.m4a",
   "ms": 1091,
   "boca": "0111101000011110011110"
  },
  "APUNTO: A LA SOMBRA": {
   "a": "assets/audio/goblin_apunto_a_la_sombra_ce9f.m4a",
   "ms": 1207,
   "boca": "1011110110001111011110000"
  },
  "OTRO PARA ABAJO": {
   "a": "assets/audio/goblin_otro_para_abajo_a233.m4a",
   "ms": 790,
   "boca": "1111011110110000"
  },
  "SIN FECHA DE SALIDA": {
   "a": "assets/audio/goblin_sin_fecha_de_salida_38f0.m4a",
   "ms": 1068,
   "boca": "0111101111011110111100"
  },
  "JI, JI, QUÉ CARA": {
   "a": "assets/audio/goblin_ji_ji_que_cara_f0d3.m4a",
   "ms": 1532,
   "boca": "0111000000000111000000001011100"
  },
  "FIRME AQUÍ, PRESO": {
   "a": "assets/audio/goblin_firme_aqui_preso_39a2.m4a",
   "ms": 1254,
   "boca": "01111010111000000011110100"
  },
  "LLENITA ESTÁ YA": {
   "a": "assets/audio/goblin_llenita_esta_ya_35be.m4a",
   "ms": 813,
   "boca": "01111011001100000"
  },
  "TINTINEA, TINTINEA": {
   "a": "assets/audio/goblin_tintinea_tintinea_7e7f.m4a",
   "ms": 1231,
   "boca": "1111011110000000110111100"
  },
  "PENSIÓN COMPLETA": {
   "a": "assets/audio/goblin_pension_completa_0505.m4a",
   "ms": 859,
   "boca": "111101101101100000"
  },
  "Lo que se sentencie hoy se recordará en las urnas": {
   "a": "assets/audio/goblin_lo_que_se_sentencie_hoy_5755.m4a",
   "ms": 2345,
   "boca": "11011110110111011110111100111101111011110110000"
  },
  "Buen edicto. Diré que fue idea de todos": {
   "a": "assets/audio/goblin_buen_edicto_dire_que_fue_d336.m4a",
   "ms": 2856,
   "boca": "0111101001000000000000000000000011110110111101110010000000"
  },
  "Hoy conviene no enfadar a nadie que vote": {
   "a": "assets/audio/goblin_hoy_conviene_no_enfadar_a_baf6.m4a",
   "ms": 1811,
   "boca": "1111011110111100111101111000101100000"
  },
  "LAS ENCUESTAS NO VAN BIEN": {
   "a": "assets/audio/goblin_las_encuestas_no_van_bien_4215.m4a",
   "ms": 1207,
   "boca": "1111001111011110111100000"
  },
  "HAY QUE PENSAR EN LAS ALDEAS": {
   "a": "assets/audio/goblin_hay_que_pensar_en_las_8d15.m4a",
   "ms": 1370,
   "boca": "1110101111011110111011110000"
  },
  "LOS CLANES ESTÁN INQUIETOS": {
   "a": "assets/audio/goblin_los_clanes_estan_inquietos_71d3.m4a",
   "ms": 1324,
   "boca": "111011110111011110110010000"
  },
  "CONVIENE NO ENFADAR AL AQUELARRE": {
   "a": "assets/audio/goblin_conviene_no_enfadar_al_aquelarre_2c36.m4a",
   "ms": 1416,
   "boca": "11110111101101111010010110000"
  },
  "EL GREMIO DE NO-MUERTOS OBSERVA": {
   "a": "assets/audio/goblin_el_gremio_de_nomuertos_observa_8df6.m4a",
   "ms": 1463,
   "boca": "111101111011110101110011101100"
  },
  "TODO TIENE CONSECUENCIAS": {
   "a": "assets/audio/goblin_todo_tiene_consecuencias_2bba.m4a",
   "ms": 1277,
   "boca": "11110111101101011100010000"
  },
  "ESTO LO APUNTAN EN LAS TABERNAS": {
   "a": "assets/audio/goblin_esto_lo_apuntan_en_las_9d39.m4a",
   "ms": 1532,
   "boca": "1101111011101111010010100000000"
  },
  "GOBERNAR ES CONTAR ENEMIGOS": {
   "a": "assets/audio/goblin_gobernar_es_contar_enemigos_6937.m4a",
   "ms": 1463,
   "boca": "011110111100111011110011010000"
  },
  "TALÁN, TALÁN: ORDEN": {
   "a": "assets/audio/goblin_talan_talan_orden_6992.m4a",
   "ms": 1579,
   "boca": "11110000000001111000000011110000"
  },
  "EL PUEBLO TIENE MEMORIA. POCA, PERO TIENE": {
   "a": "assets/audio/goblin_el_pueblo_tiene_memoria_poca_f6e7.m4a",
   "ms": 3204,
   "boca": "11110111101111011110100000000000000000000001111010000011110110000"
  },
  "¿Hoy toco algo alegre o algo de mazmorra?": {
   "a": "assets/audio/goblin_hoy_toco_algo_alegre_o_76e0.m4a",
   "ms": 1904,
   "boca": "111011011110111101111011110111100011100"
  },
  "Traigo una melodía nueva. Dura veinte súbditos": {
   "a": "assets/audio/goblin_traigo_una_melodia_nueva_dura_9d3d.m4a",
   "ms": 3297,
   "boca": "111101111011110101110100000000000000000000000111101111011011010000"
  },
  "Si hoy hay ejecuciones, toco en menor": {
   "a": "assets/audio/goblin_si_hoy_hay_ejecuciones_toco_6b8b.m4a",
   "ms": 1974,
   "boca": "0111101111010101111000000001111011011000"
  },
  "Afinado. Más o menos": {
   "a": "assets/audio/goblin_afinado_mas_o_menos_bae4.m4a",
   "ms": 2183,
   "boca": "11110111000000000000000000000111101111010000"
  },
  "El arca amanece llena. A ver cuánto dura": {
   "a": "assets/audio/goblin_el_arca_amanece_llena_a_e8cb.m4a",
   "ms": 2949,
   "boca": "11110011110110101100000000000000000000000111101011110111100"
  },
  "Hoy no se concede nada caro. Es una sugerencia": {
   "a": "assets/audio/goblin_hoy_no_se_concede_nada_f9aa.m4a",
   "ms": 3344,
   "boca": "1111011110110111101110110100000000000000000000011110111101111001100"
  },
  "He contado las monedas al alba. Están todas. De momento": {
   "a": "assets/audio/goblin_he_contado_las_monedas_al_d498.m4a",
   "ms": 4667,
   "boca": "1111011110111101111011110010000000000000000000011101110111100000000000000000000000011110110000"
  },
  "Otro día, otro agujero en las cuentas": {
   "a": "assets/audio/goblin_otro_dia_otro_agujero_en_17c4.m4a",
   "ms": 2043,
   "boca": "11110111100000110111100111100100010000000"
  },
  "Cada edicto gasta un pergamino. Lo apunto": {
   "a": "assets/audio/goblin_cada_edicto_gasta_un_pergamino_0c21.m4a",
   "ms": 2995,
   "boca": "111101011110011110111100000000000000000000000000111101110100"
  },
  "UNA, DOS, UNA, DOS…": {
   "a": "assets/audio/goblin_una_dos_una_dos_87a3.m4a",
   "ms": 1765,
   "boca": "111100000001110000001111000000110000"
  },
  "ME FALTA UNA MONEDA": {
   "a": "assets/audio/goblin_me_falta_una_moneda_c821.m4a",
   "ms": 1022,
   "boca": "110111011110110000000"
  },
  "ESTA ES FALSA. ME LA QUEDO": {
   "a": "assets/audio/goblin_esta_es_falsa_me_la_29fa.m4a",
   "ms": 2368,
   "boca": "110111100111101100000000000000000000111100111100"
  },
  "EL ORO NO SE TOCA": {
   "a": "assets/audio/goblin_el_oro_no_se_toca_7a98.m4a",
   "ms": 882,
   "boca": "111101111010100000"
  },
  "¿QUIÉN HA RESPIRADO AQUÍ?": {
   "a": "assets/audio/goblin_quien_ha_respirado_aqui_8907.m4a",
   "ms": 952,
   "boca": "01111010111101001100"
  },
  "CUADRA. QUÉ MIEDO": {
   "a": "assets/audio/goblin_cuadra_que_miedo_4fc8.m4a",
   "ms": 1672,
   "boca": "0111000000000000000000000111101100"
  },
  "BRILLA, BRILLA": {
   "a": "assets/audio/goblin_brilla_brilla_b821.m4a",
   "ms": 1022,
   "boca": "011101100000011101000"
  },
  "IMPUESTO POR MIRAR": {
   "a": "assets/audio/goblin_impuesto_por_mirar_4538.m4a",
   "ms": 952,
   "boca": "11110101111011110000"
  },
  "TINTINEA DISTINTO HOY": {
   "a": "assets/audio/goblin_tintinea_distinto_hoy_3940.m4a",
   "ms": 1115,
   "boca": "11101111011011101111000"
  },
  "NO ES AVARICIA, ES ORDEN": {
   "a": "assets/audio/goblin_no_es_avaricia_es_orden_721c.m4a",
   "ms": 1556,
   "boca": "11110111101100100001111011000000"
  },
  "¡CONTRA EL EDICTO!": {
   "a": "assets/audio/goblin_contra_el_edicto_7be9.m4a",
   "ms": 743,
   "boca": "111101111000110"
  },
  "¡SE LEVANTA LA SESIÓN!": {
   "a": "assets/audio/goblin_se_levanta_la_sesion_5877.m4a",
   "ms": 1068,
   "boca": "0111101111011010111000"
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
