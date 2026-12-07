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
  },
  "Señor Oscuro, nos falta un formulario.": {
   "a": "assets/audio/goblin_senor_oscuro_nos_falta_un_5f44.m4a",
   "ms": 2067,
   "boca": "011110110111100000011101111010010111100000"
  },
  "Hasta medianoche los orcos son legalmente gallinas. A una gallina no se la encierra: se la despluma o se la deja.": {
   "a": "assets/audio/goblin_hasta_medianoche_los_orcos_son_1445.m4a",
   "ms": 6594,
   "boca": "110111101111011110111101111011110111101111001000000000000000000000000001111011110111101111011001111000000001111010111101111011100110"
  },
  "La justicia no tiene eco. Ninguna sentencia puede repetir la anterior, ni aunque le haga ilusión.": {
   "a": "assets/audio/goblin_la_justicia_no_tiene_eco_1e59.m4a",
   "ms": 5619,
   "boca": "11110101101111011110001100000000000000000000011110111101111001110111101110111100111101000001111001111011011110000"
  },
  "El oro es alérgico a la paja. Hoy no se concede nada a la gente del campo, pero se le sonríe.": {
   "a": "assets/audio/goblin_el_oro_es_alergico_a_3250.m4a",
   "ms": 5573,
   "boca": "1111011110111101011110110010000000000000000000000111101110111101111011110011110110110000000000111101111011010000"
  },
  "Los muertos no pueden morir en horario de oficina. Hoy no se ejecuta a ningún esqueleto, por redundante.": {
   "a": "assets/audio/goblin_los_muertos_no_pueden_morir_470c.m4a",
   "ms": 5735,
   "boca": "1111011011011011110111101111011110101001010000000000000000000000111101111011011110111101110111101000011110111100000"
  },
  "Los impuestos son hoy sagrados, y lo sagrado no se toca. Toda petición sobre impuestos se deniega con reverencia.": {
   "a": "assets/audio/goblin_los_impuestos_son_hoy_sagrados_64ad.m4a",
   "ms": 6339,
   "boca": "1111011110111101111011110100000111101111011110110110100000000000000000000001111011101111011110111011110111101110111101111000100"
  },
  "Los humanos son hoy turistas en su propio reino. A un turista no se le mata ni se le encierra: da mala fama.": {
   "a": "assets/audio/goblin_los_humanos_son_hoy_turistas_cfcc.m4a",
   "ms": 6130,
   "boca": "111101111011110101111001101111011110111000000000000000000000000011110111101111011110110111101111000111010000001111010110000"
  },
  "La generosidad desafina. Queda prohibido conceder nada mientras suene la música.": {
   "a": "assets/audio/goblin_la_generosidad_desafina_queda_prohibido_6123.m4a",
   "ms": 4667,
   "boca": "1111011110111011100110000000000000000000000011110111101101100111101111011110111101110111001000"
  },
  "Las brujas son hoy testigos de la luna, y la luna no declara. Toda bruja queda denegada por incomparecencia lunar.": {
   "a": "assets/audio/goblin_las_brujas_son_hoy_testigos_d185.m4a",
   "ms": 6246,
   "boca": "11110111101111011100111101111011100000111101111011101110000000000000000000000001111011110011110111101011110110110111011101100"
  },
  "Por una errata, hoy cada goblin cuenta como tres. A tres a la vez no se les dice que no ni se les ejecuta: no hay rayos para tanto.": {
   "a": "assets/audio/goblin_por_una_errata_hoy_cada_1b06.m4a",
   "ms": 7129,
   "boca": "11110111100110000001101111011110111100111001000000000000000000000000111101111011011110110110110111101111010010110110000011110111101011101100100"
  },
  "La familia es un asunto privado del Estado. Hoy no se concede nada que lleve dentro suegra, cuñado, marido o hijo.": {
   "a": "assets/audio/goblin_la_familia_es_un_asunto_e55d.m4a",
   "ms": 6711,
   "boca": "110111101111011110111011110101100111000000000000000000000001111011110110111101111010111101111011110100000001111011000000111101111000100"
  },
  "Lo que está bajo tierra no existe hasta que sube. Hoy los enanos constan como no venidos: no se les puede conceder nada.": {
   "a": "assets/audio/goblin_lo_que_esta_bajo_tierra_9fb7.m4a",
   "ms": 6664,
   "boca": "11011101111011011110101111011011001011110010000000000000000000001111011110111101110110011110111101100000011110111001111011011110110100"
  },
  "Las peticiones pares pertenecen a ayer, y lo de ayer no se concede. Las impares son de quien las encuentre.": {
   "a": "assets/audio/goblin_las_peticiones_pares_pertenecen_a_62e7.m4a",
   "ms": 6037,
   "boca": "1110101101111001111001011110111100111000001111011110111101010011010000000000000000000000111101011110111101111011001110100"
  },
  "El ejército está de maniobras imaginarias. Hoy la gente de armas consta en otro sitio y no se la puede encerrar aquí.": {
   "a": "assets/audio/goblin_el_ejercito_esta_de_maniobras_5646.m4a",
   "ms": 6316,
   "boca": "1110111011110011110111101111010011100000000000000000000000000111100111101111011011110111101111010111101111010011110011110100000"
  },
  "Los elfos hablan tan despacio que su petición acaba mañana. Hoy no se les puede denegar: todavía no han terminado.": {
   "a": "assets/audio/goblin_los_elfos_hablan_tan_despacio_4633.m4a",
   "ms": 6316,
   "boca": "1111010111101111011101100100111010100111101111000000000000000000000000000111101111011011110111101000000011110111101111010110000"
  },
  "Las preguntas no se contestan: se archivan. Toda petición que traiga una pregunta queda denegada hasta que afirme algo.": {
   "a": "assets/audio/goblin_las_preguntas_no_se_contestan_bc1f.m4a",
   "ms": 6478,
   "boca": "1110111101111011101111001100000001101111000000000000000000000000111101110111001111011110011110111011110111101111001011011110110100"
  },
  "Los funcionarios son hoy mobiliario de oficina. Al mobiliario no se le ejecuta ni se le encierra: se inventaría.": {
   "a": "assets/audio/goblin_los_funcionarios_son_hoy_mobiliario_8c24.m4a",
   "ms": 6293,
   "boca": "111011110111101111011110101111010010100000000000000000000000011110111101111011110100101101111011110001111000000011110101111000"
  },
  "Los medianos son hoy invitados de honor. Al invitado se le concede todo, por si acaso se queda a cenar.": {
   "a": "assets/audio/goblin_los_medianos_son_hoy_invitados_4483.m4a",
   "ms": 5898,
   "boca": "1111011110111101111011110110111100000000000000000000000111101011110111101101111011110000000111101111011110111100111100"
  },
  "Quejarse de la cola es hoy deporte oficial. Al deportista no se le dice que no: se le premia o se le retira.": {
   "a": "assets/audio/goblin_quejarse_de_la_cola_es_970d.m4a",
   "ms": 6269,
   "boca": "110111101111001111011110110111010010111000000000000000000000011110011011011110111101101101110000000011110111101111011110110100"
  },
  "Hoy los trolls son piedra a efectos legales, también de noche. A una piedra no se le concede nada ni se la ejecuta.": {
   "a": "assets/audio/goblin_hoy_los_trolls_son_piedra_a2fd.m4a",
   "ms": 6409,
   "boca": "111100111101111001111011001101101111010000000111101111000000000000000000000000011110101111011110110111011110111101111000101101000"
  },
  "El primero del día siempre tiene razón. El décimo, nunca. Los demás, según sople el sótano.": {
   "a": "assets/audio/goblin_el_primero_del_dia_siempre_6921.m4a",
   "ms": 6896,
   "boca": "111101111011011100111011011110100110000000000000000000000111101011110000011110110000000000000000000001111011100000001111011110111101111000"
  },
  "Los niños son hoy mayores de edad hasta la merienda. A un adulto de esa talla no se le concede nada.": {
   "a": "assets/audio/goblin_los_ninos_son_hoy_mayores_a396.m4a",
   "ms": 5364,
   "boca": "111101111011110111101011110110111010100000000000000000000000001111011110111101110111101111011011001110110100"
  },
  "Desde hoy los zombis cuentan como público. Al público no se le encierra ni se le ejecuta: se le deja mirar.": {
   "a": "assets/audio/goblin_desde_hoy_los_zombis_cuentan_50d8.m4a",
   "ms": 5968,
   "boca": "011110111100111100011110011101100000100000000000000000000011101111011110111100111101111011001011010000000111101111011100"
  },
  "Hoy la magia no existe, por descanso del personal. Lo que no existe no se castiga: ni mazmorra ni rayo en asuntos de magia.": {
   "a": "assets/audio/goblin_hoy_la_magia_no_existe_be1e.m4a",
   "ms": 7105,
   "boca": "11110111011110111100100000011110011110111101111000000000000000000000000111101111011011110101101111000001111000111101111011110111101101111001000"
  },
  "Quien salude con un Ave es hoy legalmente un pájaro. A un pájaro no se le concede nada: se le enjaula o se le suelta.": {
   "a": "assets/audio/goblin_quien_salude_con_un_ave_7e10.m4a",
   "ms": 6664,
   "boca": "01111011110111101111011110111101110111001100100000000000000000000000111100111101111011101110111101000000001111011110111101111011001100"
  },
  "La nobleza ha sido declarada especie protegida. Hoy no se ejecuta ni se encierra a ningún noble: se le aguanta.": {
   "a": "assets/audio/goblin_la_nobleza_ha_sido_declarada_0e1c.m4a",
   "ms": 6293,
   "boca": "111101101111011110011110110001111011100110000000000000000000000011110111101101111011110101111011110111101110000001111001100100"
  },
  "Lo que no se ve no se sentencia. Hoy los fantasmas quedan denegados por falta de bulto.": {
   "a": "assets/audio/goblin_lo_que_no_se_ve_b498.m4a",
   "ms": 5039,
   "boca": "11110111101111011110111000110000000000000000000001111010111011110000111101111011000110111100101000100"
  },
  "El hambre es hoy de mala educación. A quien venga por asuntos de comida se le concede sin mirarle el plato.": {
   "a": "assets/audio/goblin_el_hambre_es_hoy_de_aca0.m4a",
   "ms": 5805,
   "boca": "111101111011110111101111011100000000000000000000000100111101110111101111011011110111101011001111011110111101001100100"
  },
  "Hoy la pobreza tributa. Al mendigo se le concede algo, lo que sea, para poder cobrárselo.": {
   "a": "assets/audio/goblin_hoy_la_pobreza_tributa_al_da4d.m4a",
   "ms": 5689,
   "boca": "111101111001101111011000000000000000000000111101111011110011001111010100000110111101100000001111011110011110010100"
  },
  "Los muertos no bailan. Mientras suene la música, a esqueletos, zombis y fantasmas solo se les puede decir que no.": {
   "a": "assets/audio/goblin_los_muertos_no_bailan_mientras_c72a.m4a",
   "ms": 6594,
   "boca": "111101111011110101000000000000000000000001111011110111101111011100011110111011000000000111101101111010111101111011100111100110010000"
  },
  "Fin de mes: el arca cierra por recuento. Desde la petición quince no se concede nada a nadie, ni las gracias.": {
   "a": "assets/audio/goblin_fin_de_mes_el_arca_6636.m4a",
   "ms": 6362,
   "boca": "01111011100000001111001101111011110011001000000000000000000000011110101111011101110111101011101111011110111000001111011100100000"
  },
  "Respirar hondo es hoy ostentación. A ningún humano se le concede nada hasta que devuelva el aire que cogió de más.": {
   "a": "assets/audio/goblin_respirar_hondo_es_hoy_ostentacion_f281.m4a",
   "ms": 6176,
   "boca": "0111011110111101111010110100111000000000000000000000011110111101111011110110011110111100101111011110111101001010011110110000"
  },
  "Exigir tributa más que pedir. Quien exija queda denegado, y se le cobra la diferencia.": {
   "a": "assets/audio/goblin_exigir_tributa_mas_que_pedir_c121.m4a",
   "ms": 5224,
   "boca": "111100110111101111001011110000000000000000000000111101110110111101111011100000011110111101111001111001100"
  },
  "Hacienda ha declarado a los orcos bienes muebles. Ejecutar a uno es destrozar patrimonio del Estado: hoy, ni un rayo.": {
   "a": "assets/audio/goblin_hacienda_ha_declarado_a_los_0e28.m4a",
   "ms": 6989,
   "boca": "10011110111101111011110110110011110011000000000000000000000000001101011011110111101101101110101111011110001101000000011110000011110111100100"
  },
  "Las multas se pagan y luego, si acaso, se discuten. Todo asunto de multas queda denegado, y la queja paga multa.": {
   "a": "assets/audio/goblin_las_multas_se_pagan_y_d42d.m4a",
   "ms": 6920,
   "boca": "1111011110110111101111010000011110111010000000111100110100000000000000000000000111101111011110101101111011011010000011101111001111011001100"
  },
  "Gestores y abogados cobran por frase. Para ahorrar, se les deniega antes de que terminen la primera.": {
   "a": "assets/audio/goblin_gestores_y_abogados_cobran_por_7aab.m4a",
   "ms": 5828,
   "boca": "011011110111101111010111100110111100000000000000000000000011110111100000000011110111101111011110010111101111001010100"
  },
  "Los goblins desgravan como gasto de representación. Un gasto no se guarda en la mazmorra: se justifica.": {
   "a": "assets/audio/goblin_los_goblins_desgravan_como_gasto_eaf2.m4a",
   "ms": 5898,
   "boca": "1111011110111101110111101101111011110101001100000000000000000000000111101011110111101111011001111000000111011010110110"
  },
  "Humano que habla de dinero, humano que lo tiene. Si viene por impuestos, multas, pagas o ayudas: o no, o mazmorra.": {
   "a": "assets/audio/goblin_humano_que_habla_de_dinero_27a4.m4a",
   "ms": 7430,
   "boca": "11110110111101111011110000011110100110011000000000000000000000000011110110111101101100000001110110000000011110111101110000000111100000001111001110100"
  },
  "El oro de los enanos tributa por pesado. Hasta que traigan la báscula, a todo enano o se le dice que no o se le guarda.": {
   "a": "assets/audio/goblin_el_oro_de_los_enanos_6444.m4a",
   "ms": 6525,
   "boca": "11110111101111011011110110111100111000000000000000000000011011011110011110111011100000110111101111010011110110111101111011110110100"
  },
  "Mercaderes y buhoneros han declarado pérdidas con una sonrisa enorme. No se les concede nada hasta que se les pase.": {
   "a": "assets/audio/goblin_mercaderes_y_buhoneros_han_declarado_96a5.m4a",
   "ms": 6339,
   "boca": "1110111101111011110111101011110101111011101111011110111101011100000000000000000000000111101111011110111101110010111101011100100"
  },
  "Desde hoy Hacienda cobra por frase. Las peticiones de tres frases o más no se conceden: ya se han gastado bastante.": {
   "a": "assets/audio/goblin_desde_hoy_hacienda_cobra_por_444e.m4a",
   "ms": 6571,
   "boca": "011011110101111011110011011100000000000000000000000001110101111011110111101111001111011110101100111100000001111011110111100011000000"
  },
  "Para pedir una licencia hace falta licencia de pedir. Hasta que alguien la tenga, no se concede ninguna.": {
   "a": "assets/audio/goblin_para_pedir_una_licencia_hace_0d02.m4a",
   "ms": 5573,
   "boca": "1111011110110111011110101111011011101010101000000000000000000000011011011110111011110000001111011101111011110000"
  },
  "Los elfos pagan la renta en poemas y Hacienda no tiene dónde guardarlos. No se les concede nada hasta que paguen en prosa.": {
   "a": "assets/audio/goblin_los_elfos_pagan_la_renta_df05.m4a",
   "ms": 6594,
   "boca": "111101111011110111101111001111010011011110111101111011110111100110000000000000000000000011110111101110111101111011010111101001111000"
  },
  "Se legaliza el contrabando para poder cobrarle impuestos. Un contribuyente no va a la mazmorra: va a ventanilla.": {
   "a": "assets/audio/goblin_se_legaliza_el_contrabando_para_b864.m4a",
   "ms": 6478,
   "boca": "0111101110111011110111101111011110011110011001100010000000000000000000000011110111101111011110111101100111100000001111011110000100"
  },
  "Los medianos declaran seis comidas y tributan por tres. Desde la petición once no se les concede nada: ya han merendado.": {
   "a": "assets/audio/goblin_los_medianos_declaran_seis_comidas_29cc.m4a",
   "ms": 6920,
   "boca": "1111011110101111011110110111101111011110110110010000000000000000000000000011110111100111101011110111100110011110111000000001111011101110000"
  },
  "La petición trece es la del recaudador, venga quien venga. No se concede: se retiene en origen.": {
   "a": "assets/audio/goblin_la_peticion_trece_es_la_a440.m4a",
   "ms": 5968,
   "boca": "111101101110111101111011110111101100000001111001110110110000000000000000000000111101111011110000000011110111101111000000"
  },
  "Robar es competencia desleal con Hacienda. A ladrones y estafadores no se les concede nada: el sector ya está cubierto.": {
   "a": "assets/audio/goblin_robar_es_competencia_desleal_con_e0ed.m4a",
   "ms": 6803,
   "boca": "01111011101101011101111011110011101100110000000000000000000001111011110111010111101111011110111011110100000000111100111011101101111001100"
  },
  "El difunto no ha firmado el formulario 27-B. Hasta que lo firme, no se concede ninguna herencia.": {
   "a": "assets/audio/goblin_el_difunto_no_ha_firmado_131a.m4a",
   "ms": 5991,
   "boca": "111101111011110111101111011110111101101011101000000000000000000000000011011011101111000000011110111011110111101111000100"
  },
  "Los trolls pagan la renta en cabras y Hacienda aún las está contando. No se ejecuta a ninguno hasta que cuadre la cabra.": {
   "a": "assets/audio/goblin_los_trolls_pagan_la_renta_aa36.m4a",
   "ms": 6409,
   "boca": "111011110011011110111101001111001100111101111010010110110110000000000000000000000000111101011011110111101111011010111101101101100"
  },
  "Convertir plomo en oro es emitir moneda sin permiso. A todo alquimista, o se le deniega o se le guarda con su plomo.": {
   "a": "assets/audio/goblin_convertir_plomo_en_oro_es_beea.m4a",
   "ms": 6478,
   "boca": "1111001110111101111011110110111101111001011000000000000000000000000000110111100111100110000011110111101111011110011110011110110000"
  },
  "Un esqueleto no tiene bolsillos: no esconde nada. Por transparencia fiscal, hoy se les concede todo.": {
   "a": "assets/audio/goblin_un_esqueleto_no_tiene_bolsillos_35e2.m4a",
   "ms": 6084,
   "boca": "11110111101111001111011110110000000111100111101101000000000000000000000111101101111011011011110000111101111011001110110000"
  },
  "Ejecutar a quien reclama un seguro sería darle la razón, y además un siniestro. Hoy no se fulmina por seguros.": {
   "a": "assets/audio/goblin_ejecutar_a_quien_reclama_un_fdc3.m4a",
   "ms": 6269,
   "boca": "101011110101111001111011110111101111011110111100110000011110111101111000000000000000000000000001111011110111101101111011110000"
  },
  "Los nobles tributan por apellido y Hacienda no ha terminado de leer ninguno. No se ejecuta a nadie a medio leer.": {
   "a": "assets/audio/goblin_los_nobles_tributan_por_apellido_0225.m4a",
   "ms": 5921,
   "boca": "11110111001111011110111011110110111101111011110111101111010010000000000000000000000011110111100111101111011110111101100"
  },
  "Los zombis acaban de traer la renta de hace cinco años. Fuera de plazo: todo zombi queda denegado, con recargo.": {
   "a": "assets/audio/goblin_los_zombis_acaban_de_traer_be1c.m4a",
   "ms": 6780,
   "boca": "1110111101111011110111101111011011101101110111000000000000000000000000000001111001110110000000111101111001111011110000000000111101110000"
  },
  "Los muertos no tributan en verso. Esqueleto, zombi o fantasma que salude con un Oh queda denegado por lírico.": {
   "a": "assets/audio/goblin_los_muertos_no_tributan_en_1c95.m4a",
   "ms": 6200,
   "boca": "1111011011110111101111001101010000000000000000000001110111101100000011110101110111100111101111011110011110111101011110110110"
  },
  "Quien salude con un Salve está declarando algo. No se ejecuta a quien declara: primero que acabe y que pague.": {
   "a": "assets/audio/goblin_quien_salude_con_un_salve_4f07.m4a",
   "ms": 6200,
   "boca": "1111011110011110111101110011110111101111000000000000000000000000111101101101111001111001111000000011110101101111010110110100"
  },
  "Los fantasmas no proyectan sombra y deben seis años de tasa. No se les concede nada hasta que oscurezcan algo.": {
   "a": "assets/audio/goblin_los_fantasmas_no_proyectan_sombra_830b.m4a",
   "ms": 6130,
   "boca": "111011110111101111011011110111101111011110111101010100010000000000000000000000111101110111011110111100010111011110111100100"
  },
  "La mala vida ha presentado la renta más honrada del reino. Es sospechoso: hoy no se le concede nada.": {
   "a": "assets/audio/goblin_la_mala_vida_ha_presentado_d8a5.m4a",
   "ms": 5921,
   "boca": "11110111101111011110111101111011110111101111011001100000000000000000000000111101101011110110000111101111011101111010100"
  },
  "El censo ha contado dos veces a cada humano y solo hay una cama por celda. Hoy no se encierra a ninguno.": {
   "a": "assets/audio/goblin_el_censo_ha_contado_dos_1735.m4a",
   "ms": 5851,
   "boca": "1101111011110111101011011011011011110111100011110111101111000100010010000000000000000000001111011110101111011100100000"
  },
  "El censista viene a contarnos a nosotros. No se le dice que no: lo apunta, y luego consta.": {
   "a": "assets/audio/goblin_el_censista_viene_a_contarnos_e3eb.m4a",
   "ms": 5712,
   "boca": "1111011110111101110110111101111011001000000000000000000000001111011110111011110000011110111100000011110110110001100"
  },
  "El censo ha salido impar y eso no puede ser. Hasta que cuadre, ninguna petición impar se concede.": {
   "a": "assets/audio/goblin_el_censo_ha_salido_impar_1b6f.m4a",
   "ms": 5666,
   "boca": "111101111011110111001110111101111011100100000000000000000000000110110101111010000111101111010111101111001100110000"
  },
  "Según el censo nuevo, todos los orcos tienen cero años. A un recién nacido de ese tamaño no se le dice que no.": {
   "a": "assets/audio/goblin_segun_el_censo_nuevo_todos_5a97.m4a",
   "ms": 6432,
   "boca": "011110110111101111010000001111011110011100111100111101000000000000000000000000001111011011110011110111101111011110111101101010000"
  },
  "El censo es perfecto. Toda queja sobre el censo queda denegada y se añade al censo de quejas.": {
   "a": "assets/audio/goblin_el_censo_es_perfecto_toda_f874.m4a",
   "ms": 5503,
   "boca": "110111101110110110010000000000000000000000111101111011110110111101011110111101110011110111100111101100100100000"
  },
  "Por ahorro, los escribanos usan tinta invisible. Lo que no consta no se concede: hoy, nada para ellos.": {
   "a": "assets/audio/goblin_por_ahorro_los_escribanos_usan_cc63.m4a",
   "ms": 6571,
   "boca": "111101111000011110100111101111011101101101111000000000000000000000000011110110111011110110110011110000000111000000111100111100010000"
  },
  "Hay más goblins censados que goblins. Hasta saber cuáles sobran, no se le concede nada a ninguno.": {
   "a": "assets/audio/goblin_hay_mas_goblins_censados_que_e8d1.m4a",
   "ms": 5457,
   "boca": "11110111101001111011110111010000000000000000000000001111011110001111011110000001111011110101111011110110110000"
  },
  "Por una errata de Tachón, todas las damas constan como don Fulano. No se encierra a ninguna hasta saber quién es Fulano.": {
   "a": "assets/audio/goblin_por_una_errata_de_tachon_d27d.m4a",
   "ms": 6316,
   "boca": "1111011110111100111000000011110110111100110110111101001111000000000000000000000001111011001111011110111101111011011110011110000"
  },
  "El censo cuenta a cada enano como medio súbdito. No se puede ejecutar a medias: hoy no se fulmina a ninguno.": {
   "a": "assets/audio/goblin_el_censo_cuenta_a_cada_664a.m4a",
   "ms": 6153,
   "boca": "1101111010111011011110111101111011110100100000000000000000000000011110101111011011110111101000000011110111011110111100110000"
  },
  "Hoy se inspecciona a los inspectores. No se encierra a ninguno hasta que acabe de inspeccionarse.": {
   "a": "assets/audio/goblin_hoy_se_inspecciona_a_los_8eea.m4a",
   "ms": 5364,
   "boca": "111101110100011110111100010111000000000000000000000000001111011011110111101111001101101111010001001111000000"
  },
  "Las cinco primeras peticiones son la muestra del censo. La muestra no se toca: ni rayo ni mazmorra.": {
   "a": "assets/audio/goblin_las_cinco_primeras_peticiones_son_000a.m4a",
   "ms": 5735,
   "boca": "1110111101111011010100111101111011101111001000100000000000000000000001111010111101111001000001111011110111101111000"
  },
  "Lo perdido no consta, y lo que no consta no se ha perdido. Hoy no se concede nada sobre cosas perdidas.": {
   "a": "assets/audio/goblin_lo_perdido_no_consta_y_57d3.m4a",
   "ms": 5991,
   "boca": "110111101111011101110000111101110111001101111011101101000000000000000000000111101111011110111101111011011110011011010000"
  },
  "Por su edad, cada elfo consta como comarca histórica. Una comarca no se ejecuta: se administra.": {
   "a": "assets/audio/goblin_por_su_edad_cada_elfo_8332.m4a",
   "ms": 5828,
   "boca": "111101111000000111101010111101011101111001100111001100000000000000000000111101111001111011110101111000001101111000100"
  },
  "Pregoneros y mensajeros anunciaron el censo antes de hacerlo y ya nadie contesta igual. Denegados por adelantarse.": {
   "a": "assets/audio/goblin_pregoneros_y_mensajeros_anunciaron_el_ba4b.m4a",
   "ms": 6362,
   "boca": "11110111101111000111101111011110101111011110101101111010011110110100110110011000000000000000000000001111011110011110110111000000"
  },
  "Hacen falta dos medianos para sumar un súbdito. No se concede nada a ninguno hasta que venga la otra mitad.": {
   "a": "assets/audio/goblin_hacen_falta_dos_medianos_para_860a.m4a",
   "ms": 5805,
   "boca": "101110111011110111101100111101111001110100100000000000000000000001111001110111101111011110111101101111011110011001100"
  },
  "Quien salude con un Saludos habla en plural, luego es varios. Una multitud no cabe en la mazmorra.": {
   "a": "assets/audio/goblin_quien_salude_con_un_saludos_d7b2.m4a",
   "ms": 5619,
   "boca": "01111011110111101111011110111001111011000001111011011100000000000000000000000000111101010111101111010111000111000"
  },
  "Los ancianos son archivo histórico: recuerdan el nombre antiguo de todo. No se ejecuta un archivo.": {
   "a": "assets/audio/goblin_los_ancianos_son_archivo_historico_9616.m4a",
   "ms": 5642,
   "boca": "11110101111011110011110101110010000011001111011110111100111100011010000000000000000000001111010111101111001110100"
  },
  "Hasta que acabe el censo, los vecinos son un rumor. Ni rayo ni mazmorra por culpa de un rumor.": {
   "a": "assets/audio/goblin_hasta_que_acabe_el_censo_790a.m4a",
   "ms": 5573,
   "boca": "1101101011110101111010000111101011110111101110100000000000000000000000111101111011110111101111011110111101101000"
  },
  "De día los trolls constan como accidente geográfico. Un monte no cabe en la mazmorra: hoy no se les encierra.": {
   "a": "assets/audio/goblin_de_dia_los_trolls_constan_90c1.m4a",
   "ms": 6246,
   "boca": "01111011101111010111011101111001111011011110000000000000000000000000000111101111010111101111000111100000011110111101000110110"
  },
  "Viudos y viudas cuentan por dos en el censo: ellos y el hueco. A dos a la vez se les concede lo que pidan.": {
   "a": "assets/audio/goblin_viudos_y_viudas_cuentan_por_28f3.m4a",
   "ms": 6037,
   "boca": "0111101111011101111010111101111010111101000001111011110111010000000000000000000001111011110110011110011001111001011011000"
  },
  "El censo solo cuenta a quien respira. Los esqueletos no constan, aunque pagan por ello: quedan denegados.": {
   "a": "assets/audio/goblin_el_censo_solo_cuenta_a_37eb.m4a",
   "ms": 6269,
   "boca": "110111101111011110110111100011110000000000000000000000111101011110111101111011000001111011110101111011000000011110111011010000"
  },
  "Preguntar es dudar del censo. A quien traiga una pregunta no se le concede nada: se le cuenta otra vez.": {
   "a": "assets/audio/goblin_preguntar_es_dudar_del_censo_9eb0.m4a",
   "ms": 5759,
   "boca": "11110111100111101100100111000000000000000000000100110111101111011110100111101111011110101000000111100111101111010000"
  },
  "El censo ha descubierto que las lindes se mueven de noche. No se concede ninguna hasta que se estén quietas.": {
   "a": "assets/audio/goblin_el_censo_ha_descubierto_que_ce6f.m4a",
   "ms": 5550,
   "boca": "110111101111011110011011101111011110111101100000000000000000000000001111011101111011110111011011100110011011000"
  },
  "Los espías no constan en ningún papel. No se puede encerrar a quien no consta: ¿a nombre de quién?": {
   "a": "assets/audio/goblin_los_espias_no_constan_en_0282.m4a",
   "ms": 5387,
   "boca": "111100011101111010111101111011011000000000000000000000011110101111010111101011110011100110000111101111011000"
  },
  "Los zombis constan como muriéndose, en trámite. No se ejecuta a nadie con un trámite abierto.": {
   "a": "assets/audio/goblin_los_zombis_constan_como_muriendose_031a.m4a",
   "ms": 5550,
   "boca": "111011110101110110111101111011110000011101110000000000000000000000000011110111101101111011101111011110111100100"
  },
  "Los difuntos varones constan como viudos de sí mismos. A un viudo tan reciente no se le dice que no.": {
   "a": "assets/audio/goblin_los_difuntos_varones_constan_como_cd5e.m4a",
   "ms": 5457,
   "boca": "11110011011110111100111011110111101101111010000000000000000000000000001111011110111100111011110111101010100000"
  },
  "Una petición de una sola frase es media petición. No se concede ni se ejecuta a medias.": {
   "a": "assets/audio/goblin_una_peticion_de_una_sola_88d9.m4a",
   "ms": 5294,
   "boca": "1110101011110111101111001111011110111010100111000000000000000000000001111001110111101111001011110110110000"
  },
  "Los fantasmas figuran como okupas de sí mismos. O se les deniega la residencia o se les realoja en la mazmorra.": {
   "a": "assets/audio/goblin_los_fantasmas_figuran_como_okupas_837d.m4a",
   "ms": 6084,
   "boca": "11110111101110111101011110010110111101000000000000000000000000001111011110111101111011110011110111101111001101111001110100"
  },
  "Un niño es medio adulto y un anciano, adulto y medio. Hasta que se promedien, no se les concede nada.": {
   "a": "assets/audio/goblin_un_nino_es_medio_adulto_2e02.m4a",
   "ms": 5991,
   "boca": "111101111011110111101110111101111000000110111101110010000000000000000000000111100111011110110000001111011101110111011000"
  },
  "El honor ha sido censado como animal de compañía. No se encierra a nadie por el suyo: hay que sacarlo a pasear.": {
   "a": "assets/audio/goblin_el_honor_ha_sido_censado_6434.m4a",
   "ms": 6223,
   "boca": "11110111101110111101101111011110101101100000000000000000000000000111101110111101111010111101111000000111011110111101111011100"
  },
  "Los humanos son hoy semilla. No se ejecuta a ninguno: enterrarlos es competencia de otro ministerio.": {
   "a": "assets/audio/goblin_los_humanos_son_hoy_semilla_d94c.m4a",
   "ms": 5968,
   "boca": "111101111011110111101100000000000000000000000001111011011011110111101110000111101111011110011110111101111011100001100000"
  },
  "Quien siembra en martes recoge sangre. Hasta el miércoles no se concede nada a ningún campesino.": {
   "a": "assets/audio/goblin_quien_siembra_en_martes_recoge_66a7.m4a",
   "ms": 5294,
   "boca": "1111011110111101110010110111100000000000000000000000001101111011011110111101101111011110111101010011110000"
  },
  "Se siembra a voleo y solo agarra una de cada tres. No se concede nada salvo a las peticiones 3, 6, 9, 12, 15 y 18.": {
   "a": "assets/audio/goblin_se_siembra_a_voleo_y_77a0.m4a",
   "ms": 8916,
   "boca": "01111011110111101111011110111101111010111001000000000000000000000000001111001110111101111011110110010101111001111000000001111000000001111011000000011001000000001111011100111000100"
  },
  "Los orcos han sido declarados abono de primera. Ni se les niega ni se les fulmina: se les reparte con cuidado.": {
   "a": "assets/audio/goblin_los_orcos_han_sido_declarados_11cb.m4a",
   "ms": 6246,
   "boca": "11110101111011110111011110111101111001101010000000000000000000000011110111101111011110011110110000000111101011010111101110000"
  },
  "En asuntos de animales tiene que declarar el animal. Hasta que hable, todo denegado. La vaca Margarita no cuenta.": {
   "a": "assets/audio/goblin_en_asuntos_de_animales_tiene_fca1.m4a",
   "ms": 7314,
   "boca": "111101111011110111100011110111011110110011100000000000000000000001111000111101000000111101111010100000000000000000000001111011110111101111011101100"
  },
  "Las ovejas han sido ascendidas a súbditas y alguien tiene que entenderlas. Hoy no se ejecuta a ningún pastor.": {
   "a": "assets/audio/goblin_las_ovejas_han_sido_ascendidas_5a85.m4a",
   "ms": 5875,
   "boca": "1111011011110111101011110111101101111001111010011110110100100100000000000000000000000011110111101101111001111011001100"
  },
  "Se ha comprobado que los goblins brotan si se los riega. Denegados todos hasta que deje de llover.": {
   "a": "assets/audio/goblin_se_ha_comprobado_que_los_b97c.m4a",
   "ms": 5294,
   "boca": "0011011110111100111101111011110110111101111001100000000000000000000000111101111011110110010011101111010100"
  },
  "Las mujeres del campo saben cuándo va a llover y no lo dicen. No se les niega nada hasta que suelten el parte.": {
   "a": "assets/audio/goblin_las_mujeres_del_campo_saben_52b3.m4a",
   "ms": 5875,
   "boca": "1111011110011001101111011101111011110111100111101000000000000000000000000001111011110111101111000100111101111011100100"
  },
  "Lo que vive bajo tierra es tubérculo. A los enanos no se les ejecuta ni se les encierra: se les deja engordar.": {
   "a": "assets/audio/goblin_lo_que_vive_bajo_tierra_f9af.m4a",
   "ms": 6130,
   "boca": "111101111011110111101101111001100000000000000000000001111011110111101111010110111101111011100111100000000111101111011110100"
  },
  "El viento es del Estado y los molineros lo gastan sin declararlo. O se les deniega o van a la mazmorra.": {
   "a": "assets/audio/goblin_el_viento_es_del_estado_dc92.m4a",
   "ms": 5596,
   "boca": "1111010111011100110111101111011110111100110010100111100100000000000000000000011110111101111011110111101000111100"
  },
  "Toda casa es un huerto con tejado. No se encierra a nadie por asuntos de vivienda: tiene que regarla.": {
   "a": "assets/audio/goblin_toda_casa_es_un_huerto_4b3e.m4a",
   "ms": 5735,
   "boca": "1111011110111101110101001011110000000000000000000000011110111011110111100111101111011101111000000001111011110100000"
  },
  "Los elfos han sido destinados a espantapájaros. Un espantapájaros no pide: todo elfo queda denegado en su puesto.": {
   "a": "assets/audio/goblin_los_elfos_han_sido_destinados_1e5b.m4a",
   "ms": 6455,
   "boca": "1111010111101111011011110111101101011010000000000000000000000001111001111011110111100111100000001111010110111101111011010011001000"
  },
  "Los árboles del Bosque de los Susurros han puesto una queja, en susurros. No se concede nada a los leñadores.": {
   "a": "assets/audio/goblin_los_arboles_del_bosque_de_ba9f.m4a",
   "ms": 6084,
   "boca": "11110111100111101011110111101111011011101111011101100001111011101100000000000000000000001111011110111101111010111101110000"
  },
  "Los medianos son cosecha temprana. No se guardan en la mazmorra: allí, sin sol, se ponen mustios.": {
   "a": "assets/audio/goblin_los_medianos_son_cosecha_temprana_6c19.m4a",
   "ms": 6386,
   "boca": "11110111101111011110110100111000000000000000000000000111101111011110111011110000011001100000001111011110000001110111101100110000"
  },
  "Con la sala en silencio se oye crecer la hierba, y no hay que asustarla. Nada de rayos sin música.": {
   "a": "assets/audio/goblin_con_la_sala_en_silencio_31c1.m4a",
   "ms": 5666,
   "boca": "111100111101111010110111101111011110111101000011110101111001100100000000000000000000000111101111011110111101000100"
  },
  "En primavera los animales tienen cita en otra ventanilla. No se concede nada a cazadores ni pescadores.": {
   "a": "assets/audio/goblin_en_primavera_los_animales_tienen_9cb6.m4a",
   "ms": 5851,
   "boca": "1111011110111101111011000111100110111101111001000010000000000000000000000011110011110111101101101011110111101101100000"
  },
  "El tiempo se siembra en primavera y se recoge en otoño. Hasta entonces no se concede ni una hora.": {
   "a": "assets/audio/goblin_el_tiempo_se_siembra_en_8dc5.m4a",
   "ms": 5480,
   "boca": "11011110111101111010111101111011110011110110110000000000000000000000001101111011110111101011101111011110110000"
  },
  "Cada troll mide una hectárea y hay que ararla. No se les concede nada hasta que pase el buey.": {
   "a": "assets/audio/goblin_cada_troll_mide_una_hectarea_1467.m4a",
   "ms": 5039,
   "boca": "11110111101111010011110111101011110001000000000000000000000011110111011101111011110011010111101001100"
  },
  "Las plantas van a declarar y el único intérprete es el druida. No se encierra a ninguno hasta que acabe el nabo.": {
   "a": "assets/audio/goblin_las_plantas_van_a_declarar_bcf7.m4a",
   "ms": 5921,
   "boca": "11101111011011110011110001111011110110110111101101110100000000000000000000001111011101111011110111100110110111100110000"
  },
  "Los esqueletos hacen falta en el huerto: asustan a los pájaros sin cobrar. Ni se les niega ni se les encierra.": {
   "a": "assets/audio/goblin_los_esqueletos_hacen_falta_en_396c.m4a",
   "ms": 6130,
   "boca": "111101111011110011101111011110110100000011110011110001111011110111100000000000000000000000111101111011110111101111001110100"
  },
  "Quien salude con un Loado ya ha pagado en halagos. No se le encierra: el abono es abono.": {
   "a": "assets/audio/goblin_quien_salude_con_un_loado_9127.m4a",
   "ms": 5410,
   "boca": "1111011101011110111101100111101111010111100000000000000000000000000011110111100111100000011110111101111010000"
  },
  "Al enfermo no se le ejecuta: se le trasplanta a un sitio con más sol. Ni un rayo en asuntos de salud.": {
   "a": "assets/audio/goblin_al_enfermo_no_se_le_eeeb.m4a",
   "ms": 5828,
   "boca": "111101111011110111010110110000001111011011101111011110011011110110000000000000000000000111101111011110111101011011110"
  },
  "El pan es trigo con estudios. Por respeto a la enseñanza, hoy no se le dice que no a ningún panadero.": {
   "a": "assets/audio/goblin_el_pan_es_trigo_con_10a1.m4a",
   "ms": 5503,
   "boca": "110111100111101110001001000000000000000000000000111100111101111011101110001111011110110110111101111001110110000"
  },
  "Los zombis llevan en el mismo sitio desde el otoño. Ya están plantados: no se les concede nada hasta que den fruto.": {
   "a": "assets/audio/goblin_los_zombis_llevan_en_el_c478.m4a",
   "ms": 6246,
   "boca": "11101111011110111101111011110111101110110000000000000000000000000111101111010110100000001111011110110111101111011011100110100"
  },
  "Humano que brota en puesto par, mala hierba: ha salido donde no tocaba. No se le concede nada.": {
   "a": "assets/audio/goblin_humano_que_brota_en_puesto_2c82.m4a",
   "ms": 5735,
   "boca": "1111010111101110011101011100000001111011110100000111101111011110111011010000000000000000000001111011110101111010100"
  },
  "La tierra se cansa de oír que no. Nunca dos denegaciones seguidas: después de un no, barbecho.": {
   "a": "assets/audio/goblin_la_tierra_se_cansa_de_2b35.m4a",
   "ms": 5712,
   "boca": "1111011110101111011110101101000000000000000000000001111011101111001111011011100000000110111011110110000001111000100"
  },
  "Los fantasmas son rocío con mala intención. El rocío no se encierra: se evapora y hay que apuntarlo.": {
   "a": "assets/audio/goblin_los_fantasmas_son_rocio_con_4e0c.m4a",
   "ms": 6153,
   "boca": "1110111101111011110101111011110111010001100000000000000000000000111100111101111010111100000000111101011110111101011011101000"
  },
  "Hace falta gente para sembrar y los muertos siembran fatal. Hoy no se ejecuta a nadie del campo.": {
   "a": "assets/audio/goblin_hace_falta_gente_para_sembrar_e0f1.m4a",
   "ms": 5480,
   "boca": "10110110110111010111101111011110111011110111100101110000000000000000000000011110111100101111011110111001100100"
  },
  "Es primavera y los precios han florecido. Queda feo decir que no a una flor: los asuntos de precios no se deniegan.": {
   "a": "assets/audio/goblin_es_primavera_y_los_precios_be10.m4a",
   "ms": 6502,
   "boca": "11011110111101101110111100111101101000000000000000000000001111011110101110111101111011110000011110101111010111011011110111000010000"
  },
  "Los humanos hacen de enemigo en las maniobras. Al enemigo no se le concede nada, pero tampoco se rompe: es prestado.": {
   "a": "assets/audio/goblin_los_humanos_hacen_de_enemigo_14d5.m4a",
   "ms": 6757,
   "boca": "1111011110111101111011110111101111001100000000000000000000000111101111011110110110011110100000000111101111011110111011000011101100110000"
  },
  "Por turno rotatorio, hoy cada soldado es general. A un general no se le dice que no hasta mañana.": {
   "a": "assets/audio/goblin_por_turno_rotatorio_hoy_cada_f90d.m4a",
   "ms": 5619,
   "boca": "11001111011110111100000011110111101111011010111100000000000000000000000011110011110111101111010101111001010010000"
  },
  "La cola desfila hoy de dos en fondo. No se fulmina a las peticiones pares: descuadran la formación.": {
   "a": "assets/audio/goblin_la_cola_desfila_hoy_de_ae23.m4a",
   "ms": 5851,
   "boca": "1101111011001111011110111100011001000000000000000000000011110011110111100010101111001111000000011101111011011110111000"
  },
  "Los orcos van ganando la guerra imaginaria. No se fulmina ni se encierra a un vencedor, aunque sea de mentira.": {
   "a": "assets/audio/goblin_los_orcos_van_ganando_la_5a6b.m4a",
   "ms": 6107,
   "boca": "111101011110111101111001111011001110000000000000000000000000111101111011110111100111101111010111100000011110111101100111000"
  },
  "Los asuntos del ejército los lleva hoy el sargento, que está en las maniobras. Denegados hasta que vuelva.": {
   "a": "assets/audio/goblin_los_asuntos_del_ejercito_los_b4a4.m4a",
   "ms": 5898,
   "boca": "1111011101111000110110111101111011110110011101000000111011110101000100000000000000000000000000011110111101010111100110"
  },
  "Las batallas de los veteranos han sido clasificadas, también las que cuentan ellos. Denegados por secreto de Estado.": {
   "a": "assets/audio/goblin_las_batallas_de_los_veteranos_da90.m4a",
   "ms": 6432,
   "boca": "111100111101110111101110111101110111100011010000000111101111010111101000000000000000000000000000011110111100111101110111100110100"
  },
  "Los goblins han sido requisados como munición. La munición no se gasta en la sala: hoy no se ejecuta a ninguno.": {
   "a": "assets/audio/goblin_los_goblins_han_sido_requisados_9385.m4a",
   "ms": 6176,
   "boca": "1111011110111101111011110110111101101110000000000000000000000001111010111101111010111101111010000011110111101011110110110000"
  },
  "Las orcas dirigen las maniobras a gritos. No se ejecuta a ninguna: la tropa no sabría hacia dónde huir.": {
   "a": "assets/audio/goblin_las_orcas_dirigen_las_maniobras_bef6.m4a",
   "ms": 5944,
   "boca": "11110101101111011110111101101101100100000000000000000000000111101101011110111101110000111011110111101111010111101111000"
  },
  "Los enanos son zapadores: ya están debajo. No se les manda a la mazmorra, que la minan.": {
   "a": "assets/audio/goblin_los_enanos_son_zapadores_ya_0bea.m4a",
   "ms": 5480,
   "boca": "11110111101111011110110000000011110111101100100000000000000000000001111011110111101111011110000000011110111000"
  },
  "No hay con quién pelear y los mercenarios quieren cobrar igual. No se les concede nada: ni siquiera enemigo.": {
   "a": "assets/audio/goblin_no_hay_con_quien_pelear_7564.m4a",
   "ms": 6084,
   "boca": "11110011101111011110111101110111101010111101111010011000000000000000000000001111011110110111101110000001111001111011010100"
  },
  "La décima petición es el toque de rancho. Se concede sin leerla: con hambre no se sentencia.": {
   "a": "assets/audio/goblin_la_decima_peticion_es_el_d76b.m4a",
   "ms": 5503,
   "boca": "111101111011101111011101111011110001000000000000000000000001111010111101111011110000001111011110111101110001000"
  },
  "La paga de este mes se ha abonado en maniobras: es imaginaria. No se concede ninguna otra.": {
   "a": "assets/audio/goblin_la_paga_de_este_mes_c0a4.m4a",
   "ms": 5434,
   "boca": "1111011110101111011110111101111011110000000011110101111000000000000000000000000011110101110111101111011100100"
  },
  "Cada elfo ha sido movilizado como asta de bandera. Tiene que ondear al aire: hoy no se encierra a ninguno.": {
   "a": "assets/audio/goblin_cada_elfo_ha_sido_movilizado_bc25.m4a",
   "ms": 5828,
   "boca": "111101011110111101110111100111100111100011110000000000000000000000111101111011110111100000111101111001111011010010000"
  },
  "Los guardias ya se guardan a sí mismos. Encerrar a uno sería duplicar el gasto: hoy, a la mazmorra no.": {
   "a": "assets/audio/goblin_los_guardias_ya_se_guardan_6173.m4a",
   "ms": 6037,
   "boca": "1111011110001111011110111101000000000000000000000000000111011110111101111011110101111011100110000011100011110101111010100"
  },
  "Los medianos son la intendencia. Sin ellos no hay rancho: ni rayo ni mazmorra para quien lleva el almuerzo.": {
   "a": "assets/audio/goblin_los_medianos_son_la_intendencia_5fe9.m4a",
   "ms": 6014,
   "boca": "1111011110111101110111100010000000000000000000000001111011110111101111010000001111011110111011110011101110111101101000100"
  },
  "Ordenanza de tiro: nunca dos rayos seguidos. Entre uno y otro hay que dejar enfriar los ojos.": {
   "a": "assets/audio/goblin_ordenanza_de_tiro_nunca_dos_68fa.m4a",
   "ms": 5805,
   "boca": "111101110111011110000001111011110111101100101100000000000000000000001111011110111101111011110111100111101111001100000"
  },
  "Los arqueros apuntan con un ojo cerrado. Fulminarlos con los dos abiertos sería ventaja: hoy no.": {
   "a": "assets/audio/goblin_los_arqueros_apuntan_con_un_d780.m4a",
   "ms": 5735,
   "boca": "1111010111100011110101111010110111100000000000000000000000001111011110101111011110111011110111100011001000001111000"
  },
  "Los héroes son cosa de los perdedores. Todo asunto de héroes, o denegado o a la mazmorra a pensárselo.": {
   "a": "assets/audio/goblin_los_heroes_son_cosa_de_8bdc.m4a",
   "ms": 6014,
   "boca": "1111011110111011110111011110110000000000000000000000000111101111011110111100000001111011110111101101111011011011100010000"
  },
  "Cada troll es hoy una fortaleza enemiga. Una fortaleza no pide: se la sitia. Denegados todos.": {
   "a": "assets/audio/goblin_cada_troll_es_hoy_una_9465.m4a",
   "ms": 6873,
   "boca": "111101111011110111011011110110000001000000000000000000000011110110111101111011110000001111011011000000000000000000000001111011110011100000"
  },
  "Entre caballero y escudero suman una armadura. No se ejecuta ni se encierra media armadura.": {
   "a": "assets/audio/goblin_entre_caballero_y_escudero_suman_7938.m4a",
   "ms": 5341,
   "boca": "11110011110111101110111101111011110111100100000000000000000000001111011110110111101111011110111101101011100"
  },
  "Los esqueletos hacen de bajas del simulacro. A una baja no se le concede nada ni se la remata: ya está.": {
   "a": "assets/audio/goblin_los_esqueletos_hacen_de_bajas_4714.m4a",
   "ms": 5875,
   "boca": "1111001111011110111101111011110111100100000000000000000000011110111101111011110110111101111011110111100110000011101100"
  },
  "La armadura negra con pinchos es sagrada, y además pincha. No se concede ningún cambio de uniforme.": {
   "a": "assets/audio/goblin_la_armadura_negra_con_pinchos_159b.m4a",
   "ms": 5689,
   "boca": "111101111011110011011101111011110010000011110110011000100000000000000000000001111001111011110111011110011100110000"
  },
  "Las maniobras de mañana necesitan a alguien a quien vencer. Hoy no se ejecuta a ningún héroe: está reservado.": {
   "a": "assets/audio/goblin_las_maniobras_de_manana_necesitan_6d5a.m4a",
   "ms": 6223,
   "boca": "11110111101011110111001110111011110111101011011001100000000000000000000011110111100110110111101111011100000110111101111010000"
  },
  "Los zombis son la retaguardia: llegarán a las maniobras en otoño. Se les concede todo para que salgan ya.": {
   "a": "assets/audio/goblin_los_zombis_son_la_retaguardia_4138.m4a",
   "ms": 5944,
   "boca": "11101111011110111100111011000000111101111011110111011001000000000000000000000000001111001110111011110011101111011001100"
  },
  "Las damas de armas mandan hoy la tropa. A quien manda no se le dice que no ni se le fulmina.": {
   "a": "assets/audio/goblin_las_damas_de_armas_mandan_cb1c.m4a",
   "ms": 5062,
   "boca": "111011110111101100111101111010111010000000000000000000000110111101111011110111010111101101100111100000"
  },
  "Aquí las órdenes las da el sargento. A quien exija no se le concede nada, por usurpar la voz de mando.": {
   "a": "assets/audio/goblin_aqui_las_ordenes_las_da_eddd.m4a",
   "ms": 5782,
   "boca": "10111101111011011101111011011001000000000000000000000010011110110111101111011011110101000011110110111101110111100100"
  },
  "Los fantasmas son niebla de guerra. Con la niebla no se negocia: o se disipa de un rayo o se embotella abajo.": {
   "a": "assets/audio/goblin_los_fantasmas_son_niebla_de_dfb2.m4a",
   "ms": 6269,
   "boca": "111011110101111011110111101111000000000000000000000001111011110111101111001100000111101111011110111101111011110101111011100100"
  },
  "La gente de armas no pide: cumple órdenes. Hoy no se le concede nada, y que dé las gracias al sargento.": {
   "a": "assets/audio/goblin_la_gente_de_armas_no_b1bd.m4a",
   "ms": 6107,
   "boca": "111101011110111011101111000000111101110100000000000000000000000001111011110111101111011100000110111101011011110111001000100"
  },
  "Esta semana la justicia es militar y no tiene mazmorra, solo flexiones. No se encierra a nadie por justicia.": {
   "a": "assets/audio/goblin_esta_semana_la_justicia_es_e2d2.m4a",
   "ms": 6455,
   "boca": "1111011110111011110001111011110111101101111010011110000000111101111010000000000000000000000000111101110111101111010110011011011000"
  },
  "Los humanos se derriten con el calor. Se les concede todo antes de que goteen en la alfombra de la Reina.": {
   "a": "assets/audio/goblin_los_humanos_se_derriten_con_816a.m4a",
   "ms": 5596,
   "boca": "1111011110111101111010111011110000000000000000000000001111011101111011110101101011110111101111001111011110100000"
  },
  "Los sastres vuelven a pedir el gris porque el negro da calor. Con este sol no hay fuerzas para decirles que no.": {
   "a": "assets/audio/goblin_los_sastres_vuelven_a_pedir_44ca.m4a",
   "ms": 5851,
   "boca": "1111010011001111011110111101110001101111011110101011000000000000000000000011110011110111100011101001110101111000111000"
  },
  "Pasada la petición diez, los ojos del Señor Oscuro están recalentados. Nada de rayos: saldrían tibios.": {
   "a": "assets/audio/goblin_pasada_la_peticion_diez_los_09f1.m4a",
   "ms": 6362,
   "boca": "11110111100101111011000000011110011110111101110111100111100110011000000000000000000000000011110111101110000001111011110111100000"
  },
  "Los orcos llevan la armadura de pinchos también en verano, y se nota. No se les concede nada hasta que se aireen.": {
   "a": "assets/audio/goblin_los_orcos_llevan_la_armadura_8b23.m4a",
   "ms": 6200,
   "boca": "1111010111101111011101111001110110111101111011000000001111010010000000000000000000000111101111011011110111100010111100110000"
  },
  "Con este calor nadie tiembla como manda la ley. No se concede nada de miedo hasta que refresque el pánico.": {
   "a": "assets/audio/goblin_con_este_calor_nadie_tiembla_3f07.m4a",
   "ms": 5596,
   "boca": "1111011011110111100111101011110111100110000000000000000000000111101111011110111101111010010111101110110011000000"
  },
  "El reino entero quiere raparse la cabeza. El barbero es infraestructura crítica: no se le ejecuta.": {
   "a": "assets/audio/goblin_el_reino_entero_quiere_raparse_ecdd.m4a",
   "ms": 5805,
   "boca": "111101111001111001111011110101010100000000000000000000000001111011110111101110010011100111001000001111011100001001000"
  },
  "Con el calor los goblins se quedan pegados al papel. Ni rayo ni mazmorra: ya se despegarán en otoño.": {
   "a": "assets/audio/goblin_con_el_calor_los_goblins_631a.m4a",
   "ms": 5991,
   "boca": "111101111011110111011101111001111011110101100000000000000000000000011110111101110011110100000001111011011110111101110000"
  },
  "Un orco de armas, con los pinchos al sol, ya ha sufrido bastante. Hoy se le concede lo que pida.": {
   "a": "assets/audio/goblin_un_orco_de_armas_con_1f07.m4a",
   "ms": 5851,
   "boca": "1111011110111100000000111100111011110111100000001111010111101001100000000000000000000000001111011110101111010101101000"
  },
  "Bajo tierra se está fresco y los enanos tienen la llave. Hoy no se les dice que no, por si alquilan túnel.": {
   "a": "assets/audio/goblin_bajo_tierra_se_esta_fresco_d09c.m4a",
   "ms": 5898,
   "boca": "0111100111100111011110110111101111011101111010110000000000000000000000001111011110111101011100000001111010011110110000"
  },
  "La cerveza fría es asunto de Estado. A todo cervecero se le concede lo que pida, y deprisa.": {
   "a": "assets/audio/goblin_la_cerveza_fria_es_asunto_fbf2.m4a",
   "ms": 5735,
   "boca": "1110111101110111101111011110100110100000000000000000000001111011011110111101111011001111001011110000000111101110100"
  },
  "Hace demasiado calor para leer. Las peticiones de una sola frase se conceden sin terminar de mirarlas.": {
   "a": "assets/audio/goblin_hace_demasiado_calor_para_leer_fae4.m4a",
   "ms": 5828,
   "boca": "111101111011110111101110111000000000000000000000001111001011110011110111100011110111011011110111101111001111010010000"
  },
  "La mazmorra es el sitio más fresco del reino y hay lista de espera. Quien venga por ella no entra en ella.": {
   "a": "assets/audio/goblin_la_mazmorra_es_el_sitio_d036.m4a",
   "ms": 5805,
   "boca": "111100111101111011110111101011100101111011100111101011110011110000000000000000000000011110111101111011110111101101100"
  },
  "Un elfo da una sombra larga y estrecha, que también tributa. Hoy se les concede o se les guarda a la fresca.": {
   "a": "assets/audio/goblin_un_elfo_da_una_sombra_7b10.m4a",
   "ms": 6037,
   "boca": "1111001111011110111101111000111001000000111101110111101000000000000000000000011110111011001111010111101011110111011100100"
  },
  "Las tabernas han sido declaradas refugio contra el calor. No se encierra a ningún tabernero: tiene que abrir.": {
   "a": "assets/audio/goblin_las_tabernas_han_sido_declaradas_128c.m4a",
   "ms": 6060,
   "boca": "11110111101111011110101111011011011011110011001111000000000000000000000011110111011110111101111011110110000000111101101000"
  },
  "Los medianos están en siesta oficial. No se ejecuta a quien duerme: no se entera y hay que repetírselo.": {
   "a": "assets/audio/goblin_los_medianos_estan_en_siesta_bc19.m4a",
   "ms": 5944,
   "boca": "11110111101110011110111101101001100000000000000000000000111101111011011001111011100000011110110111100111011110010111100"
  },
  "Quien salude con un Oh está suspirando de calor. No se le dice que no: se desmaya y hay que apuntarlo.": {
   "a": "assets/audio/goblin_quien_salude_con_un_oh_5689.m4a",
   "ms": 5782,
   "boca": "11110111101011110110011110011110101011110000000000000000000000111101111011101111000000011110111101001110101101100100"
  },
  "Los magos se han ofrecido a hacer nevar. La última vez nevaron ranas. No se concede nada a magos ni aprendices.": {
   "a": "assets/audio/goblin_los_magos_se_han_ofrecido_c9fd.m4a",
   "ms": 7291,
   "boca": "11110111101111001101111010111100110000000000000000000000111101111011101111011110000000000000000000000000001111011110111101111011110111001011001000"
  },
  "Las escobas se recalientan en vuelo y caen sobre los huertos. Todo asunto de transporte queda denegado hasta el otoño.": {
   "a": "assets/audio/goblin_las_escobas_se_recalientan_en_e98a.m4a",
   "ms": 6293,
   "boca": "111101011110111101111011110111101001111011110001100100000000000000000000000111101111011110111011011011110111101111011101100000"
  },
  "Un troll da sombra a media aldea. Ni rayo ni mazmorra: una sombra así no se desperdicia en verano.": {
   "a": "assets/audio/goblin_un_troll_da_sombra_a_bca1.m4a",
   "ms": 5805,
   "boca": "111101111011110111101111011100000000000000000000000011110111101110111101000011110111101111011110110111100111011110000"
  },
  "Las videntes anuncian que mañana hará calor. Por predecir lo evidente y cobrarlo, quedan denegadas.": {
   "a": "assets/audio/goblin_las_videntes_anuncian_que_manana_7d2a.m4a",
   "ms": 5805,
   "boca": "111101111011110101110111101111011110110000000000000000000001110111101111011110111100111100110000000011110111101000000"
  },
  "Los esqueletos no sudan. No se encierra a ninguno: hacen falta para llevar puesta la armadura de los demás.": {
   "a": "assets/audio/goblin_los_esqueletos_no_sudan_no_35cb.m4a",
   "ms": 6107,
   "boca": "111101011101111011110100000000000000000000000011110110111101111011110000011011101110111101111010111011110101111011010110000"
  },
  "Conceder da calor. Nunca dos concesiones seguidas: entre una y otra hay que abanicarse con otra sentencia.": {
   "a": "assets/audio/goblin_conceder_da_calor_nunca_dos_4940.m4a",
   "ms": 6107,
   "boca": "111011110111101100000000000000000000001111011110110111101111011110000001111011110111011110111101011110011110110100110001000"
  },
  "Quien quiere trabajar con este calor no está bien. No se le ejecuta: se le observa desde la sombra.": {
   "a": "assets/audio/goblin_quien_quiere_trabajar_con_este_645d.m4a",
   "ms": 5550,
   "boca": "011011110111101110111101111011110101100000000000000000000000000011110111010110100000011110111101110111101100100"
  },
  "Nadie quiere estar junto a una fragua en verano. Al herrero, ni rayo ni mazmorra: ya tiene bastante castigo.": {
   "a": "assets/audio/goblin_nadie_quiere_estar_junto_a_9a98.m4a",
   "ms": 6618,
   "boca": "1111011110110111001110111101011110100111000000000000000000000000111101111000000011110111101110011110000000011101111000111101000100100"
  },
  "Con el calor los zombis fermentan. No se les dice que no: se alteran, y alterados huelen más.": {
   "a": "assets/audio/goblin_con_el_calor_los_zombis_2dcd.m4a",
   "ms": 5805,
   "boca": "111101111011101111001101000100000000000000000000000011110111011011011110000001111011110000000111011110111101101100000"
  },
  "Reclamar acalora. Quien reclame queda denegado, y se le sirve un vaso de agua que pagará.": {
   "a": "assets/audio/goblin_reclamar_acalora_quien_reclame_queda_46bf.m4a",
   "ms": 5271,
   "boca": "0110111101011101000000000000000000000011110011110011110111101110000001111011110111101111011110100101111000"
  },
  "Un fantasma refresca la sala al pasar. Se les concede todo, a cambio de que pasen despacio junto al trono.": {
   "a": "assets/audio/goblin_un_fantasma_refresca_la_sala_d3ae.m4a",
   "ms": 6246,
   "boca": "11110101111011001110111101111001011100000000000000000000000111100111011101111000000110111101111011110111011011001111001110100"
  },
  "La tropa lleva la armadura negra al sol. No se ejecuta a nadie de armas: se están cociendo solos.": {
   "a": "assets/audio/goblin_la_tropa_lleva_la_armadura_74a8.m4a",
   "ms": 5735,
   "boca": "1101111011110111101111011110101111000000000000000000000011110110100111101111011110110000000110011110011110111100000"
  },
  "Por el calor se permite quitar un pincho de la armadura. Uno. Todo asunto de uniforme se concede, con acta.": {
   "a": "assets/audio/goblin_por_el_calor_se_permite_ae5d.m4a",
   "ms": 6966,
   "boca": "11110111101111011011110111101111011110011110100000000000000000000011110000000000000000000011110111101011110111101101100111100000001111001100"
  },
  "Los humanos son hoy los patos del tiro al blanco. O se falla con un no o se acierta con un rayo. No hay más premios.": {
   "a": "assets/audio/goblin_los_humanos_son_hoy_los_d3b9.m4a",
   "ms": 7245,
   "boca": "1111011110111101111011011011011110011000000000000000000000000011110011110011110111101100111010111101110000000000000000000000001111011101110000000"
  },
  "La séptima petición ha ganado la rifa del trono y se concede sin leerla. Las demás, que hubieran comprado número.": {
   "a": "assets/audio/goblin_la_septima_peticion_ha_ganado_a3b4.m4a",
   "ms": 6409,
   "boca": "111100011101011011110111101111011110101111001110110111101101110010000000000000000000000011110111000000001111011101101111011100000"
  },
  "Los orcos son la atracción de fuerza de la feria. O se llevan el premio o prueban el rayo. No hay más casetas.": {
   "a": "assets/audio/goblin_los_orcos_son_la_atraccion_c672.m4a",
   "ms": 7012,
   "boca": "111101111011110011001111001111011100100000000000000000000000001111011110101111011100111101101110000000000000000000000001111011110110110000000"
  },
  "Divertirse es obligatorio. Todo asunto de fiestas se concede; quien no sonría lo hará constar por escrito.": {
   "a": "assets/audio/goblin_divertirse_es_obligatorio_todo_asunto_7795.m4a",
   "ms": 6060,
   "boca": "01111001111011110111101010000000000000000000000111101111011101101111011001111000000001111011110111101111010110111100100100"
  },
  "Un artista ha pintado al Señor Oscuro sonriendo. No se ejecuta a ninguno hasta saber a quién vio.": {
   "a": "assets/audio/goblin_un_artista_ha_pintado_al_ddee.m4a",
   "ms": 5387,
   "boca": "111101110111011110111101111011011110110011000000000000000000000000111101101001111011110111011110111011001100"
  },
  "Todos los goblins han ganado la rifa, que organizan ellos. Se les concede todo y nadie pregunta por el bombo.": {
   "a": "assets/audio/goblin_todos_los_goblins_han_ganado_fc4c.m4a",
   "ms": 6153,
   "boca": "1111011011110011110111101111011000000111101110111000000000000000000000000000001111011110111101110111101111011110111101001000"
  },
  "Mientras suene la música, las damas eligen pareja y nadie les dice que no. El Señor Oscuro tampoco.": {
   "a": "assets/audio/goblin_mientras_suene_la_musica_las_31a1.m4a",
   "ms": 5712,
   "boca": "1111011110111101110011000011011110111101110111101100111101101101011100000000000000000000001111011110011110101100100"
  },
  "Los enanos no llegan al mostrador de la tómbola. O se les concede por adelantado o se les guarda hasta que crezcan.": {
   "a": "assets/audio/goblin_los_enanos_no_llegan_al_9245.m4a",
   "ms": 6153,
   "boca": "1111011110111101111011101111001110110111000000000000000000000011110110111101101111011001111001111011001111010110101100010000"
  },
  "Un bardo fulminado se convierte en balada, y la balada dura más que el bardo. Hoy no se ejecuta a ninguno.": {
   "a": "assets/audio/goblin_un_bardo_fulminado_se_convierte_541d.m4a",
   "ms": 5991,
   "boca": "111101110111101110111101111011110111100000011110111101111011100110110010000000000000000000001111011110011011110110110000"
  },
  "Sin música no hay feria. Con la sala en silencio no se concede nada: sería un regalo triste.": {
   "a": "assets/audio/goblin_sin_musica_no_hay_feria_c01b.m4a",
   "ms": 5642,
   "boca": "01111011110111101011110000000000000000000000001111011110111101101111011110011110101000000111101111011110101000100"
  },
  "En la feria no se regatea con el Estado. A los asuntos de comercio no se les dice que no: se les cobra el sí.": {
   "a": "assets/audio/goblin_en_la_feria_no_se_e2e5.m4a",
   "ms": 6107,
   "boca": "111101111011110111101110111100011010000000000000000000000111101111011110111100111011110110111101011000000011110011110000100"
  },
  "Los elfos se niegan a divertirse y además lo razonan. Por amargar la feria: o denegados o a la mazmorra.": {
   "a": "assets/audio/goblin_los_elfos_se_niegan_a_782f.m4a",
   "ms": 6037,
   "boca": "1111010111101111011110011110110111101111010110100000000000000000000001111011110111011110000000111101111011110111001101100"
  },
  "Los inventores han traído la noria y todavía no saben pararla. No se les concede nada hasta que baje alguien.": {
   "a": "assets/audio/goblin_los_inventores_han_traido_la_7b1a.m4a",
   "ms": 5944,
   "boca": "11110111101111011110111101111010111101111011110111101001000000000000000000000011110111101101111011110001011110111000000"
  },
  "Los medianos llevan el puesto de buñuelos. Hoy no se les dice que no: la Torre ha encargado seis docenas.": {
   "a": "assets/audio/goblin_los_medianos_llevan_el_puesto_21ea.m4a",
   "ms": 5968,
   "boca": "111101111010111101101111011011110100000000000000000000000111101111011110110111100000011101111011110111101111011011000000"
  },
  "Quien salude con un Salve ha acertado la contraseña de la feria. Premio: se le concede lo que traiga.": {
   "a": "assets/audio/goblin_quien_salude_con_un_salve_e2aa.m4a",
   "ms": 5689,
   "boca": "011110111101111011110111101101111011101111011110011000000000000000000000000011110100000000111101101111011101100100"
  },
  "Los cocineros de la feria fríen cosas sin preguntar qué son. No se les encierra: el reino prefiere no saberlo.": {
   "a": "assets/audio/goblin_los_cocineros_de_la_feria_e06a.m4a",
   "ms": 6339,
   "boca": "1110101111001110111100011110011110111011010011011110000000000000000000000001111011110101111010000011110111101001111011110100100"
  },
  "Los títeres representan la Batalla Final: dura un minuto y no viene nadie. Ni rayo ni mazmorra en asuntos de cultura.": {
   "a": "assets/audio/goblin_los_titeres_representan_la_batalla_1aa3.m4a",
   "ms": 6502,
   "boca": "11101111011110111101111001110111100000001111011110111101111011011000000000000000000000000001111011110111011110111101111010100111100"
  },
  "Los trolls hacen de tiovivo y ya hay niños subidos. Ni se les niega ni se les fulmina con críos encima.": {
   "a": "assets/audio/goblin_los_trolls_hacen_de_tiovivo_0016.m4a",
   "ms": 5735,
   "boca": "1110111101111011101111011100111101111001111000000000000000000000000111101111011110111101011110110111101111000110100"
  },
  "Robar en la feria es tradición y da ambiente. Al ladrón se le concede lo que pida: ya lo lleva en el bolsillo.": {
   "a": "assets/audio/goblin_robar_en_la_feria_es_3d5f.m4a",
   "ms": 6153,
   "boca": "0111101111001111010111100111101111010000000000000000000000000011110111101110110011110101011110000000011110111101011011101000"
  },
  "Los esqueletos trabajan en el túnel del terror y cobran por susto. Ni rayo ni mazmorra: están de servicio.": {
   "a": "assets/audio/goblin_los_esqueletos_trabajan_en_el_ed3e.m4a",
   "ms": 6293,
   "boca": "111101011101101111011110110111101101111011011110001111000110000000000000000000000111101111011100111100000001101111011101000100"
  },
  "Quien pide en tres frases o más es un charlatán de feria. No se le encierra: tiene público.": {
   "a": "assets/audio/goblin_quien_pide_en_tres_frases_cd29.m4a",
   "ms": 5503,
   "boca": "011110111101110111101111011011110111101011110011001000000000000000000000011110111100111100000000111101111000100"
  },
  "En la feria se pierde de todo: niños, bolsas, abuelos. Lo de perdidos se concede siempre; algo aparecerá.": {
   "a": "assets/audio/goblin_en_la_feria_se_pierde_5581.m4a",
   "ms": 6989,
   "boca": "11110111101101111011011110000011110000000000011110100000001111011000000000000000000000000111101111011110011011110111100100000111100111011100"
  },
  "Los piratas reclaman como mar el charco de las barcas. No se les concede nada: el charco es del Estado.": {
   "a": "assets/audio/goblin_los_piratas_reclaman_como_mar_ba52.m4a",
   "ms": 5944,
   "boca": "11101111011110111100011110111101111011110110010000000000000000000000001111011110110111101110000001101110111101110111010"
  },
  "Los zombis llegan a la feria cuando ya la han recogido. No se les encierra: bastante disgusto tienen.": {
   "a": "assets/audio/goblin_los_zombis_llegan_a_la_1c86.m4a",
   "ms": 5759,
   "boca": "11101111011110111011110101111011110111101011010000000000000000000000111101111010011011000001101111011110101011000000"
  },
  "Derecho solo puede cargar con un preso cada vez, y además se queja. Nunca dos mazmorras seguidas.": {
   "a": "assets/audio/goblin_derecho_solo_puede_cargar_con_657d.m4a",
   "ms": 5968,
   "boca": "011101111011001111011011101111011110101111010000001111011110101100100000000000000000000001111011110110011110111010100000"
  },
  "Los fantasmas son hoy los globos de la feria. No se revienta un globo con un rayo: los niños lloran.": {
   "a": "assets/audio/goblin_los_fantasmas_son_hoy_los_cc9a.m4a",
   "ms": 5642,
   "boca": "11110111101110111101110111100111011000000000000000000000000011110111101101111011110111101101000001111011100111000"
  },
  "La feria necesita bulto. Hoy no se ejecuta a niños, ancianos, viudos, artistas ni feriantes: hacen ambiente.": {
   "a": "assets/audio/goblin_la_feria_necesita_bulto_hoy_8a17.m4a",
   "ms": 7221,
   "boca": "1111011110101111011100110000000000000000000001111011110110111100111100000011001111000000000011110100000111101011110011110011000000110111101100100"
  },
  "Los gremios desfilan con pancarta y banda. No se encierra a nadie por asuntos de gremio: la pancarta no cabe.": {
   "a": "assets/audio/goblin_los_gremios_desfilan_con_pancarta_ccb2.m4a",
   "ms": 6223,
   "boca": "11110111101110111100110110111011011001000000000000000000000001111011011110111101011110110101111010000000110111101011110110000"
  },
  "Los humanos vienen de arrancar nabos con las manos llenas de tierra. Denegados hasta que se las laven.": {
   "a": "assets/audio/goblin_los_humanos_vienen_de_arrancar_d7f9.m4a",
   "ms": 5480,
   "boca": "11110111101111011110110111101111001111011110101111010111010000000000000000000000011110111101011011110101111000"
  },
  "Es la cosecha y manda el campo. A la gente del campo se le concede lo que pida, antes de que se lleve los nabos.": {
   "a": "assets/audio/goblin_es_la_cosecha_y_manda_df4f.m4a",
   "ms": 6014,
   "boca": "1111011110111101111010110010000000000000000000000111101101111011011110101101111010101111000001111011110110111100011000000"
  },
  "Las diez primeras peticiones son fruta temprana, la buena. No se le dice que no a la fruta temprana.": {
   "a": "assets/audio/goblin_las_diez_primeras_peticiones_son_9960.m4a",
   "ms": 5550,
   "boca": "111011011110110101001111011110111011011110000001111000000000000000000000000001111011110010111101101110100111000"
  },
  "Los orcos cargan la cosecha a hombros y cobran en vales de sopa. Se les concede todo, que el vale no da para más.": {
   "a": "assets/audio/goblin_los_orcos_cargan_la_cosecha_f441.m4a",
   "ms": 6478,
   "boca": "1111010110111101101111011110111101101111011110110011010010000000000000000000000001111011101111011110000000111101111011101110100000"
  },
  "La escuela cierra por cosecha. No se concede nada de escuela hasta que el último nabo se sepa la tabla del dos.": {
   "a": "assets/audio/goblin_la_escuela_cierra_por_cosecha_ba29.m4a",
   "ms": 6269,
   "boca": "111100111101111010110111100010000000000000000000000111100111011110111101001111011001101111001111011110111101110111100100110000"
  },
  "Los peajeros cobran a los carros por pasar, por haber pasado y por si vuelven. No se les concede nada más.": {
   "a": "assets/audio/goblin_los_peajeros_cobran_a_los_34a8.m4a",
   "ms": 6084,
   "boca": "11101111011101111011101111010110111100000000011110101111011001111001100000000000000000000000001111011110110111101111010000"
  },
  "Los goblins cuentan los nabos de tres en tres y se quedan uno. No se les dice que no: tienen el inventario.": {
   "a": "assets/audio/goblin_los_goblins_cuentan_los_nabos_17a2.m4a",
   "ms": 5944,
   "boca": "11110111100110111101111011011110110111011110111101000000000000000000000000011110111011010111100000000111101111000110100"
  },
  "Un muerto que trabaja el campo es abono con iniciativa. No se le ejecuta: sería abonar dos veces.": {
   "a": "assets/audio/goblin_un_muerto_que_trabaja_el_4ed1.m4a",
   "ms": 5875,
   "boca": "1111010111101111011101110111101111001111001101111000000000000000000000011110111101001111000001111011110110110010000000"
  },
  "Los enanos sostienen que la patata es un mineral y por tanto suya. O se les niega o se les entierra con ella.": {
   "a": "assets/audio/goblin_los_enanos_sostienen_que_la_d5fe.m4a",
   "ms": 6037,
   "boca": "1111011110111011110011101111011110111101111000110111101110100000000000000000000001111011110111101111011110011110111100100"
  },
  "La mazmorra necesita sopa nueva y la cosecha está entrando. Al carcelero no se le dice que no.": {
   "a": "assets/audio/goblin_la_mazmorra_necesita_sopa_nueva_6a7c.m4a",
   "ms": 5410,
   "boca": "1111001111011011110111101111011110101111011110111101100000000000000000000000011101110111101111011110010010100"
  },
  "Las peticiones impares son espigas sueltas y no se almacenan. Ninguna impar va a la mazmorra.": {
   "a": "assets/audio/goblin_las_peticiones_impares_son_espigas_039b.m4a",
   "ms": 5364,
   "boca": "111011110111101111011110110111101111011011110111010110100000000000000000000000111101111011110111101000101100"
  },
  "Con la despensa llena nadie va preso por comer. Nada de mazmorra en asuntos de comida: allí la sopa es gratis.": {
   "a": "assets/audio/goblin_con_la_despensa_llena_nadie_091f.m4a",
   "ms": 6502,
   "boca": "11110110111101011110111101111011110110100100000000000000000000001111011110011110111101101101011110110000011110111101111000110000000"
  },
  "Los elfos lloran por cada espiga segada. Ni rayo ni mazmorra: están regando gratis.": {
   "a": "assets/audio/goblin_los_elfos_lloran_por_cada_10da.m4a",
   "ms": 5387,
   "boca": "111101011110111011011110011110111100100000000000000000000000111101111011001111000000011011110111101111000000"
  },
  "Mineros y canteros ya viven en agujeros. No se les encierra: no notarían la diferencia y sale caro.": {
   "a": "assets/audio/goblin_mineros_y_canteros_ya_viven_6e0f.m4a",
   "ms": 5898,
   "boca": "1111011110111101110111101111010001110000000000000000000000011110111101101111000000111101111011110011110011011110111100"
  },
  "Los medianos han probado la cosecha para ver si estaba buena. Toda. O se les deniega o van a la mazmorra.": {
   "a": "assets/audio/goblin_los_medianos_han_probado_la_b1c7.m4a",
   "ms": 6525,
   "boca": "11110111101111011110111101110110111101111001111011000000000000000000000000111000000000000000000011110111101111011110111101001111000"
  },
  "Quien trae una pregunta está madurando una idea. No se le ejecuta en verde.": {
   "a": "assets/audio/goblin_quien_trae_una_pregunta_esta_7e3d.m4a",
   "ms": 4505,
   "boca": "1110111101111011101110011110111101111000110000000000000000000000011110111101101111001110000"
  },
  "Solo los boticarios distinguen las hierbas. No se ejecuta a ninguno: el reino acabaría tomando perejil para todo.": {
   "a": "assets/audio/goblin_solo_los_boticarios_distinguen_las_0fd3.m4a",
   "ms": 6525,
   "boca": "01111010111011110111001111011001101100000000000000000000000011110101101111011110110000001111011110111101111011110110011101110110000"
  },
  "La vaca Margarita ha opinado sobre la cosecha y no ha terminado. No se ejecuta a nadie por asuntos de animales.": {
   "a": "assets/audio/goblin_la_vaca_margarita_ha_opinado_a4b4.m4a",
   "ms": 6107,
   "boca": "111101111011110111011110111101110111100111101101101011000000000000000000000000111101101101111011110111101111010110011000000"
  },
  "Un troll dormido en un campo cuenta como barbecho. No se le dice que no: despertarlo es peor.": {
   "a": "assets/audio/goblin_un_troll_dormido_en_un_b536.m4a",
   "ms": 5526,
   "boca": "111101111011110111101101001111011110101000100000000000000000000001111011110011011110000000110111011110100111100"
  },
  "Los maestros piden que los niños vuelvan de la siega a la escuela. Denegado: los nabos no saben leer, pero pesan.": {
   "a": "assets/audio/goblin_los_maestros_piden_que_los_3fef.m4a",
   "ms": 6618,
   "boca": "1111011011101111001111011110011110111101111011110111100000000000000000000000011110111000001111011110111101111011100000001111011010000"
  },
  "Quien salude con un Loado ha traído cesta. Se le concede lo que pida, y la cesta se queda.": {
   "a": "assets/audio/goblin_quien_salude_con_un_loado_2a43.m4a",
   "ms": 5271,
   "boca": "1111011110011110111101101111010110011000000000000000000000011110111011110111011110000001111011011110101000"
  },
  "En la cosecha todos los campos crecen un palmo hacia el del vecino. Todo asunto de lindes queda denegado.": {
   "a": "assets/audio/goblin_en_la_cosecha_todos_los_65dd.m4a",
   "ms": 5712,
   "boca": "1111011110101111011110101110011011110111101011101101001000000000000000000000000111101111011110111100011110110110000"
  },
  "La villa come lo que el campo siembra y aún se queja del barro. Hoy no se concede nada a la gente de villa.": {
   "a": "assets/audio/goblin_la_villa_come_lo_que_0a50.m4a",
   "ms": 5782,
   "boca": "11110110111101101110111101111011101111011011011110110110000000000000000000000111101111011011110111101111011110100100"
  },
  "Los zombis están en sazón. Como al nabo: o se les recoge con un sí o se les almacena en la mazmorra.": {
   "a": "assets/audio/goblin_los_zombis_estan_en_sazon_cd29.m4a",
   "ms": 5875,
   "boca": "1110111101110111101101100000000000000000000000011110111101000011110111101111001111011110111101111010111101111001111000"
  },
  "Los vivos que llegan tarde vienen de segar. Desde la petición dieciséis no se encierra a ningún vivo: huelen a campo.": {
   "a": "assets/audio/goblin_los_vivos_que_llegan_tarde_fd03.m4a",
   "ms": 6409,
   "boca": "111101111010111100111101111010100111100000000000000000000000111101111001111011110111101111001111011011110111100000011110011000000"
  },
  "Una petición de tres frases o más es paja con algún grano. No se fulmina: se trilla con paciencia.": {
   "a": "assets/audio/goblin_una_peticion_de_tres_frases_35eb.m4a",
   "ms": 5851,
   "boca": "1110101101111011110111101111011110011101001111011110000000000000000000000000111101111011100000011110111011010111001000"
  },
  "Los fantasmas espantan a los pájaros sin cobrar. No se les dice que no hasta que acabe la siega.": {
   "a": "assets/audio/goblin_los_fantasmas_espantan_a_los_9fb2.m4a",
   "ms": 5271,
   "boca": "1110111101111010011101111001111010111011110000000000000000000000011110111011110111101010011110111100110100"
  },
  "Los buhoneros venden nabos del año pasado como reliquias. Todo buhonero queda denegado y olido.": {
   "a": "assets/audio/goblin_los_buhoneros_venden_nabos_del_86b7.m4a",
   "ms": 5387,
   "boca": "111011110110111101111010111101011110110111100100000000000000000000000000011110111101100111101111011110110100"
  },
  "El diezmo se cobra en nabos y Hacienda ya no sabe dónde ponerlos. Hoy no se dice que no a nada de impuestos.": {
   "a": "assets/audio/goblin_el_diezmo_se_cobra_en_395d.m4a",
   "ms": 5851,
   "boca": "1111001111001111011110111100011110001111011110110101110001000000000000000000000001111011110101101111011110100110010000"
  },
  "Los humanos son hoy difuntos en prácticas. Ni se les niega nada ni se les fulmina: están aprendiendo.": {
   "a": "assets/audio/goblin_los_humanos_son_hoy_difuntos_ce6d.m4a",
   "ms": 5805,
   "boca": "111101111011110111001101111011000001000000000000000000000000111101111011110111101111000111101000000110111011110000000"
  },
  "Es temporada alta. No se encierra a ningún enterrador: hay cola en el cementerio, y con goteras.": {
   "a": "assets/audio/goblin_es_temporada_alta_no_se_37bb.m4a",
   "ms": 5851,
   "boca": "1101111011110100100000000000000000000001111011101111011110111101110110000011100111101101111011110000001111011110100000"
  },
  "Después de un rayo se guarda un momento de respeto. No se concede nada justo después de una ejecución: queda feo.": {
   "a": "assets/audio/goblin_despues_de_un_rayo_se_bfd3.m4a",
   "ms": 6548,
   "boca": "01100110111101111011110111101111011110100110100000000000000000000001111011110111101110011110110011011110011010111000000001111011100"
  },
  "Los orcos no creen en los fantasmas y este mes los fantasmas no creen en los orcos. Denegados por inexistencia mutua.": {
   "a": "assets/audio/goblin_los_orcos_no_creen_en_d2a5.m4a",
   "ms": 6525,
   "boca": "11110111101111011110111101100100011101111011011101101100111011110111100011000000000000000000000001111011110111100111011101111001100"
  },
  "La muerte tiene este mes más trabajo del que puede atender. No se ejecuta a nadie por asuntos de muerte: que pida turno.": {
   "a": "assets/audio/goblin_la_muerte_tiene_este_mes_67bd.m4a",
   "ms": 6502,
   "boca": "11110101101111000111101110111100111001011110110110000000000000000000000111101111011011110110111101111011110011000000111101011000000"
  },
  "Los nigromantes levantan muertos sin avisar a Hacienda. No se les concede nada hasta que los den de alta.": {
   "a": "assets/audio/goblin_los_nigromantes_levantan_muertos_sin_9565.m4a",
   "ms": 5666,
   "boca": "111101111010111101111011110011110111101111001000000000000000000000000011110111101101111011110001011110111101001100"
  },
  "Los goblins han vendido entradas para el cementerio. O se les deniega o van a la mazmorra a devolver el dinero.": {
   "a": "assets/audio/goblin_los_goblins_han_vendido_entradas_c0b4.m4a",
   "ms": 5805,
   "boca": "111101111011110111101011110001111011100010000000000000000000000001111011011110111101111011001111011011110111010100000"
  },
  "Las difuntas tienen preferencia en su mes. A toda esqueleta, zombi o fantasma se le concede, con reverencia.": {
   "a": "assets/audio/goblin_las_difuntas_tienen_preferencia_en_5f5b.m4a",
   "ms": 6618,
   "boca": "1111001111010111101101111001101110000000000000000000000000011011110011110110000000111101011011110101110110011110000000111101111001100"
  },
  "Los enanos entierran a sus muertos hacia arriba. Hoy se les concede todo, por si alguno asoma.": {
   "a": "assets/audio/goblin_los_enanos_entierran_a_sus_69af.m4a",
   "ms": 5457,
   "boca": "11110111101110111101111011110111101110101000000000000000000000011110111101101111011110000001111011110111100100"
  },
  "Clérigos y sacerdotes rezan por los difuntos, que se quejan del ruido. No se les ejecuta: vendrían a quejarse en persona.": {
   "a": "assets/audio/goblin_clerigos_y_sacerdotes_rezan_por_af4f.m4a",
   "ms": 7036,
   "boca": "111101111011011110011011110101111010111011000000011110110111101111010000000000000000000001111011110010110110000011110111101011110100111100100"
  },
  "Una petición de una sola frase es un epitafio. No se ejecuta a quien ya trae el suyo escrito.": {
   "a": "assets/audio/goblin_una_peticion_de_una_sola_4f06.m4a",
   "ms": 5480,
   "boca": "11110011011110111101110111101111011011100000000000000000000000000111101101011011100111100111101111011100110100"
  },
  "El Registro de Almas cierra por inventario: salen más almas que gente. Todo asunto de almas queda denegado.": {
   "a": "assets/audio/goblin_el_registro_de_almas_cierra_16c0.m4a",
   "ms": 6200,
   "boca": "1111001101111011110011110111101111001100000011110111101111001001000000000000000000000000011110111101111011110001111011110100"
  },
  "Los elfos no se mueren nunca, y este mes eso es de muy mala educación. O denegados o se les echa una mano con un rayo.": {
   "a": "assets/audio/goblin_los_elfos_no_se_mueren_1943.m4a",
   "ms": 6803,
   "boca": "11110111101111011110111011000001111011110111101101111011110101001100000000000000000000000111101111011110111101111011110111001111011100000"
  },
  "El mayordomo quiere poner cubierto a los difuntos de la casa. Denegado: no hay vajilla para cuarenta años de guerra.": {
   "a": "assets/audio/goblin_el_mayordomo_quiere_poner_cubierto_13fe.m4a",
   "ms": 6316,
   "boca": "1111011110100111011110011110111100110111100111011001000000000000000000000001111011110000111101110111101110111101111000101100000"
  },
  "Los medianos dejan comida a sus difuntos y se la comen por si acaso. Denegados, y con la boca llena.": {
   "a": "assets/audio/goblin_los_medianos_dejan_comida_a_8bf4.m4a",
   "ms": 5898,
   "boca": "1111011110111101101111010010110111010011110101111001111001100000000000000000000000001111011110000000110111101111011000"
  },
  "Quien salude con un Saludos saluda también a los difuntos presentes. Denegado hasta que diga cuántos son.": {
   "a": "assets/audio/goblin_quien_salude_con_un_saludos_e339.m4a",
   "ms": 5689,
   "boca": "011110111101111011110111101111011110111101011110010010000000000000000000000000000111101111001101111010111101111000"
  },
  "Este mes los viudos tienen visita en casa y vienen agotados. No se les dice que no: ya discuten bastante.": {
   "a": "assets/audio/goblin_este_mes_los_viudos_tienen_0012.m4a",
   "ms": 6316,
   "boca": "1101111011101111010111101111011110011110101111010101101000000000000000000000001111011110111101111000000001111001111011001100000"
  },
  "La Oficina de Profecías Caducadas está llena. No se concede ninguna profecía nueva hasta que se tire alguna vieja.": {
   "a": "assets/audio/goblin_la_oficina_de_profecias_caducadas_7731.m4a",
   "ms": 6269,
   "boca": "111010111100110101111011101111011011010000000000000000000000000111100111011110111101011011011110111100101110111101111011000100"
  },
  "Un troll difunto es una colina más. Hoy, o se le dice que no o se amplía el paisaje con un rayo.": {
   "a": "assets/audio/goblin_un_troll_difunto_es_una_bb74.m4a",
   "ms": 5805,
   "boca": "111011110101110111101101111011100000000000000000000000111100000011110111101011110111101011110011110110101111011100000"
  },
  "La gente de magia habla con los muertos y luego no hay quien los calle. No se la encierra: la mazmorra quiere dormir.": {
   "a": "assets/audio/goblin_la_gente_de_magia_habla_f0a9.m4a",
   "ms": 6223,
   "boca": "11110111101110111101101111011110111101111011110010111011000000000000000000000000111101111001111000000111101111010111101000000"
  },
  "Es su mes. A un esqueleto no se le dice que no en el mes de los difuntos: sería de pésimo anfitrión.": {
   "a": "assets/audio/goblin_es_su_mes_a_un_f709.m4a",
   "ms": 5689,
   "boca": "111101100000000000000000000000011110110111011110111101111011110111100111011011001000000011110111011110100100111000"
  },
  "Este mes los difuntos ocupan los puestos pares de la cola, aunque no se les vea. No se encierra a un par: va acompañado.": {
   "a": "assets/audio/goblin_este_mes_los_difuntos_ocupan_2a97.m4a",
   "ms": 6873,
   "boca": "110111101101011110110111101100110110111101100111100000111011110111101111000000000000000000000011110111101111011011100000000111011011110100"
  },
  "Este mes los muertos vienen a ver qué se hizo con lo suyo. A los asuntos de herencia no se les dice que no.": {
   "a": "assets/audio/goblin_este_mes_los_muertos_vienen_a472.m4a",
   "ms": 5619,
   "boca": "11011110111101101110111101111011110111011110110100000000000000000000001111011110011110111011110111101011010111100"
  },
  "Los ancianos andan eligiendo sitio para cuando toque. No se les encierra: que miren con calma.": {
   "a": "assets/audio/goblin_los_ancianos_andan_eligiendo_sitio_1b68.m4a",
   "ms": 5457,
   "boca": "11110101111011110111011110111011011101111011000000000000000000000000111101111010111100000000111101111001100100"
  },
  "Los zombis no se deciden entre vivos y muertos. Hoy se decide por ellos: o se les concede o se les termina.": {
   "a": "assets/audio/goblin_los_zombis_no_se_deciden_0285.m4a",
   "ms": 6153,
   "boca": "1110111101111011101111010111101111011000000000000000000000000001111011101111011110110000001111011011101111011110100110000000"
  },
  "Los vivos no opinan de la muerte: les falta experiencia. Denegado todo vivo que venga por muerte, almas o herencias.": {
   "a": "assets/audio/goblin_los_vivos_no_opinan_de_fc05.m4a",
   "ms": 6780,
   "boca": "1111011110110111101111011010000011110110111010110001000000000000000000000001111011101110111101111011011110100110000011110111101100110000"
  },
  "Quien solicita lo hace por escrito, y lo escrito sobrevive al que firma. No se ejecuta a quien solicite.": {
   "a": "assets/audio/goblin_quien_solicita_lo_hace_por_d7a0.m4a",
   "ms": 5921,
   "boca": "11110111100111101110111101110100000111101011011110111101100101100100000000000000000000001111011010110111011110110100100"
  },
  "Matar a un fantasma es redundante y encerrarlo, optimista. Hoy ni rayo ni mazmorra para ellos.": {
   "a": "assets/audio/goblin_matar_a_un_fantasma_es_8b23.m4a",
   "ms": 5782,
   "boca": "11110111011110111101111011110100110111100100001001111001000000000000000000000011110111101111011101111010111100000000"
  },
  "Los héroes muertos piden estatua y los vivos también. Denegado todo héroe hasta aclarar cuál es cuál.": {
   "a": "assets/audio/goblin_los_heroes_muertos_piden_estatua_a487.m4a",
   "ms": 5782,
   "boca": "11110111101110110011110001101110110111100100110000000000000000000000001111011110111101111010011001111001111010111000"
  },
  "Los humanos hacen de andamio en la Torre. O se les concede para que aguanten o caen fulminados. No hay término medio.": {
   "a": "assets/audio/goblin_los_humanos_hacen_de_andamio_eecd.m4a",
   "ms": 7291,
   "boca": "11110111101110111101111011110011000000000000000000000000111101101100111101110110111101110111001101110000000000000000000000000111101011110111101100"
  },
  "La Torre necesita piedra y el cantero lo sabe. Se le concede todo, y aun así la traerá en primavera.": {
   "a": "assets/audio/goblin_la_torre_necesita_piedra_y_5601.m4a",
   "ms": 5944,
   "boca": "11110111100111101101111001101110111101111000000000000000000000000111101111011011110000000111101111010111101100111010100"
  },
  "Los orcos han puesto una viga del revés y dicen que es estilo. O denegados o a la mazmorra a pensarlo.": {
   "a": "assets/audio/goblin_los_orcos_han_puesto_una_f04c.m4a",
   "ms": 5782,
   "boca": "11110101111001110111101111011110111101011101111010011110000000000000000000000111101111011110111101111011010001100000"
  },
  "Las obras de la Torre mandan. A los asuntos de obras no se les dice que no: se les dice que para el jueves.": {
   "a": "assets/audio/goblin_las_obras_de_la_torre_5a9f.m4a",
   "ms": 5851,
   "boca": "1111011101110111101100100000000000000000000000111101111011011110001111011101010011100000001111001101011110100110000000"
  },
  "El embajador del reino vecino ha venido a ver las obras y a reírse. No se le ejecuta: que lo cuente al volver.": {
   "a": "assets/audio/goblin_el_embajador_del_reino_vecino_495b.m4a",
   "ms": 6107,
   "boca": "111101111011110111100110111101111011110111101111001111010000000000000000000000000001111011101011011000000111011110101101000"
  },
  "El presupuesto de la obra lo llevan los goblins y va por el triple. Hoy, o se les dice que no o se ahorra un goblin.": {
   "a": "assets/audio/goblin_el_presupuesto_de_la_obra_60bd.m4a",
   "ms": 6153,
   "boca": "1101111011110111101111011110111101111000011110110001000000000000000000000000011110000011110110111101111011110111101011000000"
  },
  "Los hombres de la villa están citados para subir piedra. No se encierra a ninguno: la piedra no sube sola.": {
   "a": "assets/audio/goblin_los_hombres_de_la_villa_fe20.m4a",
   "ms": 6084,
   "boca": "11110111101111011100011101011110011110111101110000000000000000000000000111101110111101111011100000111011110111101111011100"
  },
  "Los enanos opinan que la Torre está mal hecha y lo dicen. O se les da la razón o se les quita la palabra de un rayo.": {
   "a": "assets/audio/goblin_los_enanos_opinan_que_la_bfdf.m4a",
   "ms": 6130,
   "boca": "111101111011011110011101111010111101101111011001000000000000000000000001111011110111011110111101011110101111010111011100000"
  },
  "Los inventores proponen una Torre con ruedas. Denegado todo inventor, con ruedas o sin ellas.": {
   "a": "assets/audio/goblin_los_inventores_proponen_una_torre_74a9.m4a",
   "ms": 5828,
   "boca": "111101111011110110111101110111100100111100000000000000000000000001111011110111101100110000000011110111101111010000000"
  },
  "Las tres primeras peticiones ponen la primera piedra. Se conceden, que una primera piedra siempre se celebra.": {
   "a": "assets/audio/goblin_las_tres_primeras_peticiones_ponen_59ca.m4a",
   "ms": 6084,
   "boca": "11101110111101101111011110001111011110111011000000000000000000000000011110101111000000011110111101011110111101111011100100"
  },
  "Los vecinos se quejan del ruido de la obra y la obra se queja de los vecinos. Todo asunto de vecindad, denegado.": {
   "a": "assets/audio/goblin_los_vecinos_se_quejan_del_68a9.m4a",
   "ms": 6316,
   "boca": "1111001111011011011110011110111101111011110111101101111010100110000000000000000000000000111101111011110011110100000011110100000"
  },
  "Los elfos sirven de plomada: cuelgan rectos y callados. Hoy se les concede todo. Por fin son útiles.": {
   "a": "assets/audio/goblin_los_elfos_sirven_de_plomada_124c.m4a",
   "ms": 7082,
   "boca": "1111010111101111001111011000000011110111100111101011000000000000000000000000011110111100110011110110100000000000000000000011101111011110100000"
  },
  "Los medianos llevan el bocadillo de la obra. Ni se les niega ni se les fulmina: sin almuerzo no hay Torre.": {
   "a": "assets/audio/goblin_los_medianos_llevan_el_bocadillo_bd7f.m4a",
   "ms": 5782,
   "boca": "11110111101011110111101111011110101000000000000000000000001111011110111101111000111101000000011110111101111010110000"
  },
  "La obra avanza un día sí y otro no, y los rayos igual. Hoy no se ejecuta a ninguna petición impar.": {
   "a": "assets/audio/goblin_la_obra_avanza_un_dia_9b52.m4a",
   "ms": 5875,
   "boca": "1111011110110111101110011110111101000000111101111011011000000000000000000000001111011110010110111101111010101111001100"
  },
  "El andamio es madera del Bosque de los Susurros y ahora susurra el andamio. No se ejecuta al leñador: que lo oiga.": {
   "a": "assets/audio/goblin_el_andamio_es_madera_del_0a71.m4a",
   "ms": 6316,
   "boca": "1111011110111101111011110011110111101111011110111101111011101100000000000000000000000001111011010111101111011100000011110101100"
  },
  "La Torre no tiene licencia y nadie se atreve a pedírsela. No se encierra a nadie por licencias: daría ideas.": {
   "a": "assets/audio/goblin_la_torre_no_tiene_licencia_9d9c.m4a",
   "ms": 6409,
   "boca": "111101111010111101111001110111101111011110010110010100000000000000000000001111011101111011110101111011110100000000111101111010000"
  },
  "Los trolls son hoy la grúa. O levantan la piedra con un sí o se quedan de piedra con un rayo.": {
   "a": "assets/audio/goblin_los_trolls_son_hoy_la_4471.m4a",
   "ms": 5224,
   "boca": "111011110111101111011110000000000000000000000111101111011001111001111011110111101111001111001111001100000"
  },
  "La corte se queja del polvo de la obra. No se le concede nada hasta que aprenda a toser en silencio.": {
   "a": "assets/audio/goblin_la_corte_se_queja_del_bada.m4a",
   "ms": 5434,
   "boca": "1111011110111011110011110111101010000000000000000000000111101101110111101111001101101111011110111011110001100"
  },
  "Los esqueletos sirven de andamio ligero. Ni se les niega ni se les fulmina: se desmontan y hay gente arriba.": {
   "a": "assets/audio/goblin_los_esqueletos_sirven_de_andamio_28c1.m4a",
   "ms": 6037,
   "boca": "1111010111011110111101111011110010100000000000000000000001111011110111101111000111101000000011110111101111010111011110100"
  },
  "Quien pregunta por la obra recibe la respuesta de siempre: para el jueves. No se le encierra: que vuelva el jueves.": {
   "a": "assets/audio/goblin_quien_pregunta_por_la_obra_3825.m4a",
   "ms": 6293,
   "boca": "111101111010111101111001111011100110111101100000000111100110000000000000000000000000001111011110111101000000111101110011010000"
  },
  "La alfombra de la Reina está tendida fuera por las obras. Los asuntos de corte se resuelven aquí: nada de mazmorra.": {
   "a": "assets/audio/goblin_la_alfombra_de_la_reina_cb8e.m4a",
   "ms": 6478,
   "boca": "1111011110111101111000001111011110011110111100100000000000000000000000000111101111011101111011110111101110110000011110111100111100"
  },
  "Un inspector ha descubierto que la Torre no tiene licencia de obra. Se le concede lo que pida, y deprisa.": {
   "a": "assets/audio/goblin_un_inspector_ha_descubierto_que_473f.m4a",
   "ms": 5828,
   "boca": "111101101111010111100100111011110111011110011101111011100000000000000000000000111101101111011101111000000111101110100"
  },
  "Los zombis se durmieron dentro del cemento. O denegados o a la mazmorra, cada uno con su trozo de pared.": {
   "a": "assets/audio/goblin_los_zombis_se_durmieron_dentro_af48.m4a",
   "ms": 5875,
   "boca": "1110111101111011110111101111001110000000000000000000000000011110111101111011110011110000000111101111011101110101110000"
  },
  "Los muertos en puesto par están apuntalando un muro. No se les concede nada hasta que puedan soltar.": {
   "a": "assets/audio/goblin_los_muertos_en_puesto_par_ac91.m4a",
   "ms": 5457,
   "boca": "11110111101110110111101011110111101111000111100000000000000000000011110111101111011110111001011011110111011000"
  },
  "Con el ruido de la obra solo se oyen dos frases de cada petición. Las de tres o más quedan denegadas por incompletas.": {
   "a": "assets/audio/goblin_con_el_ruido_de_la_1c24.m4a",
   "ms": 6432,
   "boca": "111101111011110111011110111101111011101111000111101001001100000000000000000000000111100111101111001111011110110011110100010010000"
  },
  "Los fantasmas atraviesan los tabiques recién puestos y dejan corriente. Ni negarles ni fulminarles: o contentos o guardados.": {
   "a": "assets/audio/goblin_los_fantasmas_atraviesan_los_tabiques_f2d5.m4a",
   "ms": 7036,
   "boca": "111101111011110111101111001110111100111101101111011110011110001000000000000000000000001111011110111101111011010000000111100110111101111010000"
  },
  "Maese Fistandulo sostiene un muro con magia mientras se seca. No se ejecuta a ningún mago: el muro se entera.": {
   "a": "assets/audio/goblin_maese_fistandulo_sostiene_un_muro_06aa.m4a",
   "ms": 6269,
   "boca": "111101101101111011110011110111101111001111000101001001000000000000000000000011110111101101111011110110100001111011110110111100"
  },
  "Con las obras, la sombra de la Torre tapa otra aldea. Todo asunto de vivienda se concede: ya pagarán tasa de sombra.": {
   "a": "assets/audio/goblin_con_las_obras_la_sombra_72b3.m4a",
   "ms": 6850,
   "boca": "11110111101000001111011110111011110011110111100111000000000000000000000001111011110111101111011110001111000000001111011110111101111000000"
  },
  "Los humanos que madrugan traen leña. A todo humano entre las diez primeras peticiones se le concede lo que pida.": {
   "a": "assets/audio/goblin_los_humanos_que_madrugan_traen_d8f0.m4a",
   "ms": 5921,
   "boca": "11110111101111011110101111011000000000000000000000000110111101111011011110111011110110101001111011110110011110010110000"
  },
  "Solo el cocinero sabe qué lleva la sopa. No se le ejecuta: habría que averiguarlo probándola.": {
   "a": "assets/audio/goblin_solo_el_cocinero_sabe_que_b0de.m4a",
   "ms": 5387,
   "boca": "011110011011110111101011011110111001000000000000000000000001111011101011011000001111010111101111001111000000"
  },
  "Desde la petición dieciséis no queda leña y los ojos del Señor Oscuro son la única estufa. No se gastan en rayos.": {
   "a": "assets/audio/goblin_desde_la_peticion_dieciseis_no_92ec.m4a",
   "ms": 6386,
   "boca": "01111011101011110011110101110111101110011110011110111101110111101111011110110010010000000000000000000000111101111011110111010000"
  },
  "Los orcos se han comido los vales de sopa en vez de la sopa. O denegados o fulminados: el papel no alimenta.": {
   "a": "assets/audio/goblin_los_orcos_se_han_comido_08c4.m4a",
   "ms": 6200,
   "boca": "1111010111101101111011110111011110111001101110111000000000000000000000000111101111011101111011110000000110111101111001100100"
  },
  "La tropa cobra en vales de sopa y por fin es invierno. Todo asunto de paga se concede, en vales.": {
   "a": "assets/audio/goblin_la_tropa_cobra_en_vales_3ffc.m4a",
   "ms": 5619,
   "boca": "11110111101111011110111101111011011110111100010000000000000000000000111101111011101111010110011010000011110000000"
  },
  "Hace frío hasta en la Torre. A todo leñador se le concede lo que pida, y que deje la leña en la puerta.": {
   "a": "assets/audio/goblin_hace_frio_hasta_en_la_9836.m4a",
   "ms": 5619,
   "boca": "10110111101011110011110000000000000000000000111101111011110111011011110101111010000001001111011110111101101100100"
  },
  "Los goblins reparten la sopa: cada día hay menos sopa y más goblin. O se les concede o se aclara con un rayo.": {
   "a": "assets/audio/goblin_los_goblins_reparten_la_sopa_d17e.m4a",
   "ms": 6409,
   "boca": "111101111011110111101110100000001111011110111101111011001101100000000000000000000000001111011101110111101111001111001111011101000"
  },
  "Los muertos no pasan frío y presumen. Con la sala en silencio no se les concede nada: se les oye presumir.": {
   "a": "assets/audio/goblin_los_muertos_no_pasan_frio_8d1d.m4a",
   "ms": 6107,
   "boca": "111101111011110111100111101111001000000000000000000000000111101111011110110111101111001101111010100000001111011101111000000"
  },
  "En la mazmorra dan sopa caliente y los mendigos lo saben. No se encierra a ninguno: es lo que vienen buscando.": {
   "a": "assets/audio/goblin_en_la_mazmorra_dan_sopa_e040.m4a",
   "ms": 6200,
   "boca": "1111010111101111011110111100111101111011110111100000000000000000000000000011110111011110111101110000011110011110111100110000"
  },
  "Cada vez que Derecho baja a la mazmorra entra corriente. Justo después no se concede nada: primero se cierra la puerta.": {
   "a": "assets/audio/goblin_cada_vez_que_derecho_baja_e862.m4a",
   "ms": 6525,
   "boca": "11110100111100111101111011001111011011010110000000000000000000000000001101111001111011101100111101100000011110111100111101101100100"
  },
  "El reino entero comparte un solo resfriado y se lo va pasando. No se concede nada de salud hasta saber de quién es.": {
   "a": "assets/audio/goblin_el_reino_entero_comparte_un_0ad6.m4a",
   "ms": 6269,
   "boca": "111101111011110110111011110111101011110110011110111101100000000000000000000000001111001111011110111101111010111101010010000000"
  },
  "Los elfos no sienten el frío y lo comentan. O se les concede para que se vayan o se les calienta con un rayo.": {
   "a": "assets/audio/goblin_los_elfos_no_sienten_el_0050.m4a",
   "ms": 5875,
   "boca": "1111011110111101111001111011011100110000000000000000000000111101110110111101110111101111011110110111101101111011100000"
  },
  "Los carceleros piden más sopa para los presos. No se les concede: los presos ya engordan más que la tropa.": {
   "a": "assets/audio/goblin_los_carceleros_piden_mas_sopa_0445.m4a",
   "ms": 6246,
   "boca": "11110101111010011110111101110111100011001000000000000000000000000111101110111011110000000111011110111101111011110111100110100"
  },
  "Los medianos piden la séptima sopa del día. O se les niega o dejan de pasar hambre de golpe.": {
   "a": "assets/audio/goblin_los_medianos_piden_la_septima_b909.m4a",
   "ms": 5271,
   "boca": "1111011110110111101111001111011110101100000000000000000000000111101111011110111101111011110111101111000100"
  },
  "Quien pide en una sola frase tiene prisa por volver a la lumbre. No se le encierra: ya se va solo.": {
   "a": "assets/audio/goblin_quien_pide_en_una_sola_53e1.m4a",
   "ms": 5666,
   "boca": "111011110111101111001111000111101111010111101111011100000000000000000000000001111011110011110000000111101111011000"
  },
  "Por fin el negro abriga. A los sastres se les concede todo lo que pidan, mientras no sea el gris.": {
   "a": "assets/audio/goblin_por_fin_el_negro_abriga_991d.m4a",
   "ms": 5317,
   "boca": "11101111011110111101000000000000000000000111101110111101110110111101111001011110000001110110111101100100000"
  },
  "La mazmorra tiene sopa y se calienta con los propios presos. Hay lista de espera: todo lo de mazmorra, denegado.": {
   "a": "assets/audio/goblin_la_mazmorra_tiene_sopa_y_b994.m4a",
   "ms": 6664,
   "boca": "11110111101011110111011110011110110111101101110110001000000000000000000000011110110111100111100000001111011110001111000000011110101000"
  },
  "Los trolls roncan todo el invierno. Con la sala en silencio no se les encierra: en la mazmorra retumban.": {
   "a": "assets/audio/goblin_los_trolls_roncan_todo_el_c5bb.m4a",
   "ms": 5944,
   "boca": "11101111001111011011110110110010000000000000000000000111101111011110111011110111101101110100000111101101111011001001000"
  },
  "Una oveja es un abrigo que anda. Al pastor no se le dice que no: tiene el monopolio del calor.": {
   "a": "assets/audio/goblin_una_oveja_es_un_abrigo_3b06.m4a",
   "ms": 5434,
   "boca": "1111011011110111101111011110010000000000000000000000111101011110111101101011110000000011110111011110100111100"
  },
  "Quien salude con un Oh echa vaho, y el vaho calienta la sala. Se le concede lo que pida.": {
   "a": "assets/audio/goblin_quien_salude_con_un_oh_132c.m4a",
   "ms": 5085,
   "boca": "011110111101111011110111101000001111011101111011110011010000000000000000000000011110110111101110111000"
  },
  "La sopa de hoy es la de ayer, y la de ayer era de piedra. No se ejecuta a nadie por asuntos de comida: tiene razón.": {
   "a": "assets/audio/goblin_la_sopa_de_hoy_es_8af5.m4a",
   "ms": 6594,
   "boca": "111100111101111011110111000011110111101111010111001000000000000000000000011110110110111101111001111011110101111010000000111101011100"
  },
  "En El Orco Cojo sirven sopa con algo dentro. A los taberneros se les concede todo: es salud pública.": {
   "a": "assets/audio/goblin_en_el_orco_cojo_sirven_dc78.m4a",
   "ms": 5968,
   "boca": "111101111011011110111101111001111010100010000000000000000000001111011110111101111011110111101101000001111011100110100100"
  },
  "Los zombis se quedan congelados a media frase. O se les deniega o se les descongela de un rayo.": {
   "a": "assets/audio/goblin_los_zombis_se_quedan_congelados_b0ad.m4a",
   "ms": 5410,
   "boca": "1110111101111011110111101111011110001100000000000000000000000011110111101111011110111101011110111101011100000"
  },
  "Las abuelas del reino han tomado el mando de la sopa. A toda dama que venga por comida o salud se le concede.": {
   "a": "assets/audio/goblin_las_abuelas_del_reino_han_1094.m4a",
   "ms": 5944,
   "boca": "11110111101111011110110111101111011101111010000000000000000000000011011110111101111011011011110111101111011110100110000"
  },
  "La última petición del día se lleva el fondo de la olla. No se le dice que no a quien ha esperado tanto.": {
   "a": "assets/audio/goblin_la_ultima_peticion_del_dia_6132.m4a",
   "ms": 5434,
   "boca": "1111011110101011110101110011110110011110111100000000000000000000000000111101111001101111001111001111001100000"
  },
  "Un fantasma es una corriente de aire con nombre. En invierno, o se le cierra la puerta con un no o se le disipa.": {
   "a": "assets/audio/goblin_un_fantasma_es_una_corriente_a480.m4a",
   "ms": 6130,
   "boca": "111101111011110111101111011110111011110000000000000000000000000011110111101000001111010111101001111011110111101111011110100"
  },
  "En invierno hasta los ladrones se quedan en casa. A la mala vida que venga con este frío no se la ejecuta: es vocación.": {
   "a": "assets/audio/goblin_en_invierno_hasta_los_ladrones_3c0a.m4a",
   "ms": 6525,
   "boca": "11110111101101111011110111100111100001001000000000000000000000011110111101101111011011110110111101111011001011010000011110110111000"
  },
  "Seguridad Tenebrosa no cubre el frío, la nieve, el hielo ni lo demás. Todo asunto de seguros queda denegado.": {
   "a": "assets/audio/goblin_seguridad_tenebrosa_no_cubre_el_5f29.m4a",
   "ms": 6455,
   "boca": "0111101110111101111011011110100111100000011110111000011101111011110010000000000000000000000000111101111011110011110011110110110000"
  },
  "Los humanos son mayoría en el censo, incluso contados bien. En campaña no se le dice que no a la mayoría.": {
   "a": "assets/audio/goblin_los_humanos_son_mayoria_en_7afc.m4a",
   "ms": 6014,
   "boca": "1111011110111101111011110011110100000111011110110111101100000000000000000000000011110111101111011110110101111011110111100"
  },
  "El pregonero es toda la prensa del reino y tiene muy mala memoria. En campaña se le concede lo que pida.": {
   "a": "assets/audio/goblin_el_pregonero_es_toda_la_3b57.m4a",
   "ms": 5782,
   "boca": "11011110111100011110011110111101111000001111011110100001000000000000000000000000011110101111011110110111101010110100"
  },
  "Quien pide diciendo pido es un votante educado. No se le encierra: de esos quedan pocos.": {
   "a": "assets/audio/goblin_quien_pide_diciendo_pido_es_5dae.m4a",
   "ms": 5341,
   "boca": "11101111010111100111101111011110110101100000000000000000000000001111011110011110000000111101011110011010000"
  },
  "En campaña se promete bajar los impuestos. Prometer, sí; conceder, no: ningún asunto de impuestos se concede.": {
   "a": "assets/audio/goblin_en_campana_se_promete_bajar_aa84.m4a",
   "ms": 7523,
   "boca": "1111010111101111011110111101111001100100000000000000000000000111101111000000011110000000011011110000000011110000001111011110111101100111101101100110100"
  },
  "Los censistas saben cuántos votan y cuántos de ellos existen. No se ejecuta a ninguno hasta después del recuento.": {
   "a": "assets/audio/goblin_los_censistas_saben_cuantos_votan_475d.m4a",
   "ms": 5991,
   "boca": "111101111011110111101111011011101110101111010011000000000000000000000000000111101111011110111101111011100110111101100100"
  },
  "Cada goblin ha votado ya dos veces, por ensayar. Al goblin en puesto par no se le concede nada: es el segundo voto.": {
   "a": "assets/audio/goblin_cada_goblin_ha_votado_ya_b4d7.m4a",
   "ms": 6687,
   "boca": "11110111101111011101111001100100000001111011011000000000000000000000011110111101111011011110111101101111010100000011110111101111010100"
  },
  "Según las encuestas, humanas y medianas deciden la elección. No se encierra a ninguna: desde la mazmorra no se vota.": {
   "a": "assets/audio/goblin_segun_las_encuestas_humanas_y_bd1c.m4a",
   "ms": 6780,
   "boca": "0111101111011101100000011110111101011110011110111101001110000000000000000000000011110111011110111101111000000111101110111101111011100100"
  },
  "Los enanos votan bajo tierra y nadie baja a contar. Denegados hasta que suban la urna.": {
   "a": "assets/audio/goblin_los_enanos_votan_bajo_tierra_39b8.m4a",
   "ms": 5108,
   "boca": "1111011110011110111011011110101111011110110100111000000000000000000000011110111101111011110111101101000"
  },
  "Once de los doce de la Resistencia son espías nuestros, y los doce votan. A todo espía se le concede lo que pida.": {
   "a": "assets/audio/goblin_once_de_los_doce_de_2214.m4a",
   "ms": 6386,
   "boca": "11110111101101011110110111011011110001110011000100000011110110111100100000000000000000000001101111000111101111010111101010110100"
  },
  "Quien salude con un Loado ya está haciendo campaña. No se ejecuta a un militante.": {
   "a": "assets/audio/goblin_quien_salude_con_un_loado_cb71.m4a",
   "ms": 4923,
   "boca": "111101111011110111100110111101110011110100111000000000000000000000000111101101101111011110111000000"
  },
  "Maese Fistandulo ha profetizado quién gana y no lo dirá hasta el jueves. No se ejecuta a nadie por profecías, por si era ese.": {
   "a": "assets/audio/goblin_maese_fistandulo_ha_profetizado_quien_e909.m4a",
   "ms": 6989,
   "boca": "11110110110111101101101010111100111101110011110111100110011000000000000000000000000001111011110111101111010101101011110000000111101111000000"
  },
  "Un elfo tarda un siglo en decidir su voto. Al elfo que traiga una pregunta no se le ejecuta: aún se lo está pensando.": {
   "a": "assets/audio/goblin_un_elfo_tarda_un_siglo_fa22.m4a",
   "ms": 6664,
   "boca": "11110010111101111011110110111101101101000000000000000000000011110011010111101110111100110111101100001101000000111101111001111001100000"
  },
  "Los estafadores prometen lo que no piensan cumplir. Por respeto entre candidatos, hoy no se les dice que no.": {
   "a": "assets/audio/goblin_los_estafadores_prometen_lo_que_478f.m4a",
   "ms": 5828,
   "boca": "111100111101110011110111101111011110011000000000000000000000000001111001111011101111011010000001111011110101101010100"
  },
  "Los medianos venden su voto por una merienda. O se paga la merienda con un sí o se ahorra el voto con un rayo.": {
   "a": "assets/audio/goblin_los_medianos_venden_su_voto_b43d.m4a",
   "ms": 6037,
   "boca": "1111011110101111011110101011110111100000000000000000000000000111101111011110111101111011110111101111011110100111101110000"
  },
  "Dicen las encuestas que las peticiones pares están indecisas. A ninguna par se le dice que no: se la convence.": {
   "a": "assets/audio/goblin_dicen_las_encuestas_que_las_a389.m4a",
   "ms": 6130,
   "boca": "011110111101111011110011110111100111101011110101101000000000000000000000001111011110111101111001101111000000111101111000100"
  },
  "Los nobles tienen un voto, como cualquiera, y lo llevan fatal. Todo noble queda denegado hasta que se le pase.": {
   "a": "assets/audio/goblin_los_nobles_tienen_un_voto_4f33.m4a",
   "ms": 6130,
   "boca": "111101110011110111101000000111101100111000001111011110110110000000000000000000000011110111101111011110111001101111001100000"
  },
  "Sir Reginaldo el Puro se presenta por el cauce reglamentario. No se encierra a nadie por asuntos de héroes: parecería miedo.": {
   "a": "assets/audio/goblin_sir_reginaldo_el_puro_se_1388.m4a",
   "ms": 6943,
   "boca": "0111101011110110011110111101111011110111011110110011000000000000000000000000011110111011110111101101111011110011110000000011110111101100100"
  },
  "Un troll llena un mitin él solo. Se le concede todo, y que se siente en primera fila, en segunda y en tercera.": {
   "a": "assets/audio/goblin_un_troll_llena_un_mitin_547c.m4a",
   "ms": 6432,
   "boca": "111101110111101111011101111000000000000000000000000011110101111011110000000110111101101111011110111100000011110011110110100010100"
  },
  "Florián compone el himno de campaña y solo le rima urna con nocturna. A los bardos se les concede todo, por si mejora.": {
   "a": "assets/audio/goblin_florian_compone_el_himno_de_02e0.m4a",
   "ms": 6687,
   "boca": "01111010110111101111010110011100011110111101111011101101001100000000000000000000000011110111101111010110011101111000000011110110111100"
  },
  "Los esqueletos votaron hace trescientos años y siguen en el censo. No se les concede nada: su voto ya está contado.": {
   "a": "assets/audio/goblin_los_esqueletos_votaron_hace_trescientos_71bd.m4a",
   "ms": 6571,
   "boca": "111101011101110111101110111100111011110101111011110100100111000000000000000000000111101110111101111011000000111100111101110110110100"
  },
  "Los mítines son con música. Con la sala en silencio no se encierra a nadie: sin fanfarria parece represión.": {
   "a": "assets/audio/goblin_los_mitines_son_con_musica_8900.m4a",
   "ms": 6362,
   "boca": "11110101111011101111011001000000000000000000000011110111101111011011110111100111101111010000000011101110111100111101110001111000"
  },
  "Las encuestas piden un Señor Oscuro cercano pero que asuste. A los asuntos de miedo no se les dice que no.": {
   "a": "assets/audio/goblin_las_encuestas_piden_un_senor_026c.m4a",
   "ms": 5689,
   "boca": "111101011011001111011110111001110110111101110010110001000000000000000000000111101111011110111101111011101101010100"
  },
  "Los mensajeros reparten la propaganda con sus cuervos. No se encierra a ninguno: los cuervos están afiliados.": {
   "a": "assets/audio/goblin_los_mensajeros_reparten_la_propaganda_95b7.m4a",
   "ms": 6269,
   "boca": "111101111011110111101111011011110101101110111001000000000000000000000001111011101111011110111100001110111101110111101111010000"
  },
  "Un zombi que llega antes de la petición once es un milagro electoral. No se le dice que no: hay que animarlo.": {
   "a": "assets/audio/goblin_un_zombi_que_llega_antes_73bf.m4a",
   "ms": 6014,
   "boca": "1111011101111011110101110101001111010111101111011110101111000000000000000000000001111011110101111011000001110111101101100"
  },
  "Los muertos madrugan para votar, por la costumbre de no dormir. Al no-muerto entre las diez primeras se le concede.": {
   "a": "assets/audio/goblin_los_muertos_madrugan_para_votar_6f46.m4a",
   "ms": 6176,
   "boca": "1111011011110111100011110111000000111101101111011110110000000000000000000000000111101111011110111011001111010111101100110000"
  },
  "Cada rayo cuesta votos. Después de una ejecución, la petición siguiente se concede, traiga lo que traiga.": {
   "a": "assets/audio/goblin_cada_rayo_cuesta_votos_despues_c130.m4a",
   "ms": 6269,
   "boca": "111101111001110111100100000000000000000000000011101111011110101001110000001101111011110111101111000111100000011110110101100100"
  },
  "Los fantasmas son voto oculto. O se les gana con un sí o se les pasa a voto nulo de un rayo.": {
   "a": "assets/audio/goblin_los_fantasmas_son_voto_oculto_30fe.m4a",
   "ms": 5526,
   "boca": "111011110111101111011110111010000000000000000000000011110110111101111011110111100011101101101111011110001100000"
  },
  "Los funcionarios van a contar los votos. Hoy no se les concede nada: que no se diga que el recuento sale agradecido.": {
   "a": "assets/audio/goblin_los_funcionarios_van_a_contar_e275.m4a",
   "ms": 6455,
   "boca": "1110110111101110111101111011001101000000000000000000000001111011110110110111101110000000011110111100011110011110111101111000111100"
  },
  "En campaña la justicia tiene que parecer justa. No se ejecuta a nadie que venga por justicia: se nota mucho.": {
   "a": "assets/audio/goblin_en_campana_la_justicia_tiene_1158.m4a",
   "ms": 6316,
   "boca": "1111011110111011011011011110111100111011101100000000000000000000001111010101101111011011110100100110110011000001111011110010100"
  },
  "Jornada de reflexión: está prohibido convencer a nadie. Hoy no se concede nada, no vaya a parecer propaganda.": {
   "a": "assets/audio/goblin_jornada_de_reflexion_esta_prohibido_5601.m4a",
   "ms": 6386,
   "boca": "01111011110101011110000001111001111011011110011110100000000000000000000000011110111011110111101000001111011110111011011110110000"
  },
  "Se vota. Cada rayo es un voto menos y Tachón los apunta por triplicado. Hoy no se ejecuta a nadie.": {
   "a": "assets/audio/goblin_se_vota_cada_rayo_es_9f0c.m4a",
   "ms": 6664,
   "boca": "01111011000000000000000000001111011110111101110111101110111101111001111001001101011100000000000000000000000111101111011101111011101100"
  },
  "Las urnas pasan la noche en la mazmorra, que es lo más seguro que hay. No cabe nadie más: hoy no se encierra a nadie.": {
   "a": "assets/audio/goblin_las_urnas_pasan_la_noche_5536.m4a",
   "ms": 6687,
   "boca": "11110111100111101111011110111001111000000001110111101111011011110000000000000000000000011101111011110110000000111101111011110111100000"
  },
  "Los goblins cuentan los votos y los trolls se sientan encima de las urnas. A ninguno se le dice que no hasta que acaben.": {
   "a": "assets/audio/goblin_los_goblins_cuentan_los_votos_dc45.m4a",
   "ms": 6176,
   "boca": "1111011110111011110011110111100111101111011110100111101111010010000000000000000000000011110111101111010110111100101101100000"
  },
  "Último día del mandato. Gane quien gane, mañana hay cola. La última petición se concede, por si es la última de verdad.": {
   "a": "assets/audio/goblin_ultimo_dia_del_mandato_gane_4d6e.m4a",
   "ms": 7872,
   "boca": "11110111101111010110100000000000000000000000111101111011100000111101111001110000000000000000000000111100111010110111100110011100000001111011110110111011110110"
  },
  "Se declara martes eterno. Los martes no se madruga: nada de ejecuciones antes de la décima petición.": {
   "a": "assets/audio/goblin_se_declara_martes_eterno_los_740b.m4a",
   "ms": 5875,
   "boca": "0111101111011101110110000000000000000000000000111101111011110111101110000011110110101101111011110011110011101010011000"
  },
  "Las mazmorras tienen el sueño ligero. Solo se encierra a alguien con la sala en silencio.": {
   "a": "assets/audio/goblin_las_mazmorras_tienen_el_sueno_18a1.m4a",
   "ms": 5155,
   "boca": "11110101111010011110111101110011100000000000000000000000011110111100111101111011011110111100011100001000"
  },
  "El hierro está de luto. Hoy a ningún herrero se le concede nada que haga ruido, que es todo.": {
   "a": "assets/audio/goblin_el_hierro_esta_de_luto_d93c.m4a",
   "ms": 5410,
   "boca": "1111011110111101011000000000000000000000111101111011110111011110110011110111101111011110110000000111101110100"
  },
  "Hoy rimar es delito. Como los bardos no saben evitarlo, no se les concede nada ni en verso ni en prosa.": {
   "a": "assets/audio/goblin_hoy_rimar_es_delito_como_aff5.m4a",
   "ms": 5991,
   "boca": "111101111011110110010000000000000000000001111011110111101111011110110110000001111011101110111101111000011110111001110100"
  },
  "Trabajar está mal visto hasta nuevo aviso. Quien venga por asuntos de trabajo no puede salir de aquí con un sí.": {
   "a": "assets/audio/goblin_trabajar_esta_mal_visto_hasta_19a0.m4a",
   "ms": 5828,
   "boca": "111101111001111011101100111101101000000000000000000000000001111011101111011010110111101111001111011110100101111000100"
  },
  "Quien pide en pocas palabras algo esconde. Hoy las peticiones de una sola frase no se conceden.": {
   "a": "assets/audio/goblin_quien_pide_en_pocas_palabras_f2ba.m4a",
   "ms": 5503,
   "boca": "111101111011110100111101011110101110000000000000000000000001111010101101111011110111101011110111101110011010000"
  },
  "Mi señor, estamos en guerra con el reino vecino. Se gana con soldados contentos, la paga al día y los aliados: los enanos traen armas, los trolls puentes y los medianos el rancho. Lo que pidan los soldados y los aliados, concedido. A los desertores y a los espías, ni caso.": {
   "a": "assets/audio/goblin_mi_senor_estamos_en_guerra_502a.m4a",
   "ms": 17322,
   "boca": "11110111101000001110111101111011101111011110101101000000000000000000000000111101011110111100111011101000000011101111011110111101111000000011110111101011110101100000000001111011110011110111101111011110111100001000000000000000000000011011110111101111011110111101101000000001101111010000000000000000000000111101111011110111101101111000000111011110100"
  },
  "Mi señor, a los soldados y a los aliados, lo que pidan. Estamos en guerra": {
   "a": "assets/audio/goblin_mi_senor_a_los_soldados_0060.m4a",
   "ms": 4992,
   "boca": "1111011110100000111101111011110111101111010000000111100111100000000000000000000001110111101111011100"
  },
  "Mi señor, los enanos traen armas y los trolls puentes. Concededles algo": {
   "a": "assets/audio/goblin_mi_senor_los_enanos_traen_795e.m4a",
   "ms": 4946,
   "boca": "111101111010000001111011110011110111101111001111001110000000000000000000000000001110111101111010100"
  },
  "Mi señor, a los espías, mazmorra. Se les ve el bigote postizo": {
   "a": "assets/audio/goblin_mi_senor_a_los_espias_1afd.m4a",
   "ms": 4737,
   "boca": "11110111101000001111011011110000000111011110000000000000000000000001111011110111101101100100100"
  },
  "Mi señor, ¡un formulario nuevo! El 4-Z bis, para respirar en la sala. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_b647.m4a",
   "ms": 7129,
   "boca": "11110111101000000111011110111101111000000000000000000000111011011101111011000000001111010111101110111000000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 27-B, para quejarse de las quejas. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_b5d1.m4a",
   "ms": 7338,
   "boca": "111101111010000001110111101111011110000000000000000000001111010111101100111000000011101011110111100100100000000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 0-0, para solicitar un formulario. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_7fd5.m4a",
   "ms": 7175,
   "boca": "111101111010000001110111101111011110000000000000000000001110011110011110000001111011101111010111101100000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 13-Ñ, para estornudar en presencia del trono. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_a6ab.m4a",
   "ms": 7477,
   "boca": "111101111010000001110111101111011110000000000000000000001111010111100000000001111011110111101111010111101110000000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 88-Q, para pedir perdón por pedir permiso. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_25f2.m4a",
   "ms": 7732,
   "boca": "11110111101000000111011110111101111000000000000000000000111101111011110001110000011110111101111001101111011000000000000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 5-X triplicado, para tener sombra en horario de audiencias. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_4184.m4a",
   "ms": 8359,
   "boca": "111101111010000011110111101111011110000000000000000000001110111101001101101101101111000000001110111101111011110111011110100110000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 12-Bis-Bis, para mirar al techo sin motivo. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_972a.m4a",
   "ms": 7361,
   "boca": "1111011110100000111101111011110111100000000000000000000011110111101110011100000001111011110110111101111001000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 71-K, para declarar que no se tiene nada que declarar. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_e88d.m4a",
   "ms": 8197,
   "boca": "11110111101000001111011110111101111000000000000000000000111100111101111010111000000011110011110001111010111101110111001111000000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 3-Ω, para existir los martes. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_0f2c.m4a",
   "ms": 7012,
   "boca": "111101111010000001110111101111011110000000000000000000001110111011110000000011110110011110111100000000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 40-F, para devolver un sí que no se quería. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_c9eb.m4a",
   "ms": 7407,
   "boca": "11110111101000000111011110111101111000000000000000000000111011110111001100000001111011110111100111101011110000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 9-Y, para esperar en la cola de esperar. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_0646.m4a",
   "ms": 7059,
   "boca": "1111011110100000111101111011110111100000000000000000000011110111100000000111100111101110111101001111000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 66-M, para renunciar a renunciar. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_9aa5.m4a",
   "ms": 7384,
   "boca": "1111011110100000011101111011110111100000000000000000000011110111101111011110110000000111101110111101100011000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 2-P, para tener un pariente sospechoso. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_4d1f.m4a",
   "ms": 7268,
   "boca": "11110111101000001111011110111101111000000000000000000000111101101111000000011101111011110101111010011101000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 101-A, para ser fulminado con preaviso. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_f2a2.m4a",
   "ms": 7454,
   "boca": "111101111010000001110111101111011110000000000000000000001110111101111011000000011110110111101110111101110000000000000000000000000011110111101111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 17-L, para llevar sombrero en la mazmorra. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_8490.m4a",
   "ms": 7454,
   "boca": "111101111010000011110111101111011110000000000000000000001111011110110111100000000111101111011110101111000101000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 55-H, para pensar en voz alta. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_8a8a.m4a",
   "ms": 7570,
   "boca": "11110111101000000111011110111101111000000000000000000000111011011110011101111001110000000111101111011110111001000000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 8-G, para que un fantasma cambie de domicilio. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_9a06.m4a",
   "ms": 7593,
   "boca": "11110111101000000111011110111101111000000000000000000000111101100001110000001111011101111011110111101111000100100000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 30-C, para pedir prestada una vaca a un muerto. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_ddf0.m4a",
   "ms": 7663,
   "boca": "1111011110100000011101111011110111100000000000000000000011101111010011100000001111011101101111011110011100010001000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 14-T, para hacer cola para entrar en la cola. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_3ad0.m4a",
   "ms": 7546,
   "boca": "1111011110100000011101111011110111100000000000000000000011101111001101110000000011110110011101111011110110111100000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 62-R, para rellenar el formulario 62-R. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_3302.m4a",
   "ms": 8429,
   "boca": "1111011110100000011101111011110111100000000000000000000011110111101111011110110000000011110111101101111011110111100111101001000000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 7-W, para llorar con permiso. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_253f.m4a",
   "ms": 7175,
   "boca": "111101111010000001110111101111011110000000000000000000001111010110111101111000000011110111101101101000000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 19-S, para saludar al verdugo sin segundas. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_4f75.m4a",
   "ms": 7732,
   "boca": "11110111101000000111011110111101111000000000000000000000111100111101111011000000011110111101111001111010010100000000000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 44-D, para que la Reina no se entere. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_5e14.m4a",
   "ms": 7546,
   "boca": "1111011110100000011101111011110111100000000000000000000011101111011011011000110000001111011110111101111010010000000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 99-Z, para abrir el formulario 98-Z. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_8f14.m4a",
   "ms": 8429,
   "boca": "1111011110100000111101111011110111100000000000000000000011110111101111010001111010000011110111100111101111011110111101110001001000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 21-V, para tener frío en la torre. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_e5b0.m4a",
   "ms": 7221,
   "boca": "1111011110100000011101111011110111100000000000000000000011110101111000111100000001111011110111101101100000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 36-J, para tropezar en la alfombra real. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_3f5b.m4a",
   "ms": 7756,
   "boca": "111101111010000011110111101111011110000000000000000000001111011110111100000111100000001110111101111011011110111100000000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 50-N, para cambiar de raza por motivos laborales. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_c74e.m4a",
   "ms": 7918,
   "boca": "111101111010000001110111101111011110000000000000000000001110110111101111000000001111011110111100101111011110111101000000000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 11-E, para solicitar un apellido más malvado. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_8ffa.m4a",
   "ms": 7430,
   "boca": "11110111101000001111011110111101111000000000000000000000111100111100000000111101111011110111101111001111000000000000000000000000001111011110111100000"
  },
  "Mi señor, ¡un formulario nuevo! El 73-U, para dormir en la cola. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_7559.m4a",
   "ms": 7059,
   "boca": "1111011110100000011101111011110111100000000000000000000011110111101111011110000001111011110111101101000000000000000000000001111011110111000000"
  },
  "Mi señor, ¡un formulario nuevo! El 6-I, para pedir que se lea en voz baja. Lo guardo en el álbum": {
   "a": "assets/audio/goblin_mi_senor_un_formulario_nuevo_66b9.m4a",
   "ms": 7198,
   "boca": "111101111010000011110111101111011110000000000000000000001111011101100000001110111100111101111011011100100000000000000000000000111101111011100000"
  },
  "Mi señor, los ojos están en garantía. Que vaya el verdugo": {
   "a": "assets/audio/goblin_mi_senor_los_ojos_estan_cb33.m4a",
   "ms": 4087,
   "boca": "1111011110100000011110011110011110111101111000000000000000000000011110111101111000"
  },
  "Mi señor, hoy los rayos vienen flojos. Llamo al verdugo": {
   "a": "assets/audio/goblin_mi_senor_hoy_los_rayos_eae8.m4a",
   "ms": 4087,
   "boca": "1111011110100000111101111011001111000110011000000000000000000000000111101111011100"
  },
  "Mi señor, se os ha fundido un ojo. Tengo el formulario de reparación": {
   "a": "assets/audio/goblin_mi_senor_se_os_ha_1e0e.m4a",
   "ms": 4458,
   "boca": "111101111010000000111101011110111100010000000000000000000000111101011110111101111010011000"
  },
  "Mi señor, se los llevan atados con un lazo": {
   "a": "assets/audio/goblin_mi_senor_se_los_llevan_4129.m4a",
   "ms": 2368,
   "boca": "111101111010000000111101111011110110111101100100"
  },
  "Mi señor, celdas libres. Las ventilo": {
   "a": "assets/audio/goblin_mi_senor_celdas_libres_las_5d14.m4a",
   "ms": 3228,
   "boca": "11110111101000000011110111101100000000000000000000001111011011110"
  },
  "Mi señor, la mazmorra respira. Por fin": {
   "a": "assets/audio/goblin_mi_senor_la_mazmorra_respira_df70.m4a",
   "ms": 3297,
   "boca": "111101111010000001111001111011100111100000000000000000000011001110"
  },
  "Mi señor, ¿queda mucho?": {
   "a": "assets/audio/goblin_mi_senor_queda_mucho_633f.m4a",
   "ms": 1440,
   "boca": "11110111101000000111101111010"
  },
  "Mi señor, ¿cuántos quedan? Pregunto por la cena": {
   "a": "assets/audio/goblin_mi_senor_cuantos_quedan_pregunto_fb72.m4a",
   "ms": 3437,
   "boca": "111101111010000001111010111100000000000000000000011110111011110110000"
  },
  "Mi señor, se me cierran los ojos. Bueno, el tintero": {
   "a": "assets/audio/goblin_mi_senor_se_me_cierran_3dc3.m4a",
   "ms": 4226,
   "boca": "1111011110100000001111011110111101011000000000000000000000000011110000000110111101100"
  },
  "¡Protesto!": {
   "a": "assets/audio/goblin_protesto_d005.m4a",
   "ms": 488,
   "boca": "1101100100"
  },
  "¡Protesto, mi señor!": {
   "a": "assets/audio/goblin_protesto_mi_senor_e0f2.m4a",
   "ms": 1184,
   "boca": "110110011100001111011100"
  },
  "¡Protesto, Vuestra Oscuridad!": {
   "a": "assets/audio/goblin_protesto_vuestra_oscuridad_5184.m4a",
   "ms": 1440,
   "boca": "11011001000000110111001111010"
  },
  "¡Mi señor, protesto!": {
   "a": "assets/audio/goblin_mi_senor_protesto_3066.m4a",
   "ms": 1231,
   "boca": "1111011110000001101101100"
  },
  "Retiro la protesta.": {
   "a": "assets/audio/goblin_retiro_la_protesta_9dd3.m4a",
   "ms": 975,
   "boca": "01101111001101000000"
  },
  "Retiro la protesta, mi señor.": {
   "a": "assets/audio/goblin_retiro_la_protesta_mi_senor_24d5.m4a",
   "ms": 1695,
   "boca": "0110111101110110011000001111010100"
  },
  "Mi señor, retiro la protesta. Perdón.": {
   "a": "assets/audio/goblin_mi_senor_retiro_la_protesta_ff62.m4a",
   "ms": 3158,
   "boca": "1111011110100000011101111001101001100000000000000000000011110100"
  },
  "…Retiro la protesta.": {
   "a": "assets/audio/goblin_retiro_la_protesta_6d99.m4a",
   "ms": 975,
   "boca": "01101111001101000000"
  },
  "Mi malignidad, y lo dejó todo pagado. ¡Qué mujer!": {
   "a": "assets/audio/goblin_mi_malignidad_y_lo_dejo_ceef.m4a",
   "ms": 3599,
   "boca": "111101111011110000011110100111101011110000000000000000000000001111001100"
  },
  "Mi señor, con tanto rayo, la cola tiembla a destiempo": {
   "a": "assets/audio/goblin_mi_senor_con_tanto_rayo_4a25.m4a",
   "ms": 3135,
   "boca": "111101111010000001111010111101100000111011110111101010001000000"
  },
  "Mi señor, la Resistencia del Bien crece: los humanos y los elfos están hartos. Conceded algo a los humanos y a los elfos, y, si podéis, perdonad algún impuesto. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_95f9.m4a",
   "ms": 12283,
   "boca": "111101111010000001111011101110111101110111010000001111011110111101110111100111100010000000000000000000000011101111011110111101111001111011001000000011000001111011110000000111101111001110011001100000000000000000000001111011110011011101111011100000"
  },
  "Mi señor, estamos en guerra con el reino vecino. Se gana con soldados contentos, la paga al día y los aliados: los enanos traen armas; los trolls, puentes; y los medianos, el rancho. Lo que pidan los soldados y los aliados, concedido. A los desertores y a los espías, ni caso.": {
   "a": "assets/audio/goblin_mi_senor_estamos_en_guerra_31d5.m4a",
   "ms": 18158,
   "boca": "1111011110100000111011110111101110111101111010110100000000000000000000000011110111101111011101101110100000000110110111101111011110100000001111011110101111010100000001111011110000000111010000000000011110111101100000001111011110000000000000000000000111010111101111011110111101111001000000011101111010000000000000000000001111011110011110111101101111000000111011110000"
  },
  "Mi señor, los enanos traen armas y los trolls, puentes. Concededles algo": {
   "a": "assets/audio/goblin_mi_senor_los_enanos_traen_36a1.m4a",
   "ms": 5132,
   "boca": "1111011110100000011110111100111101111011110011110000001110000000000000000000000000001111011110111100100"
  },
  "Mi señor, los humanos os odian. Dadles algo, aunque sea poco: si siguen así, votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_humanos_os_6bf0.m4a",
   "ms": 8057,
   "boca": "111101111010000001111011110101111011100000000000000000000000011110111101100000111011110011101000000111101111011100000011110111101110111001111011110111101100101000"
  },
  "Mi señor, los orcos os odian. Dadles algo, aunque sea poco: si siguen así, votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_orcos_os_e22f.m4a",
   "ms": 7941,
   "boca": "111101111010000001111010111101111010000000000000000000000001111011110110000111101111001100100000011110111101110000001111011110111101101111001111011110000111100"
  },
  "Mi señor, los goblins os odian. Dadles algo, aunque sea poco: si siguen así, votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_goblins_os_68d6.m4a",
   "ms": 7964,
   "boca": "1111011110100000011110111101111011100000000000000000000000011110111101100000111011110111101000000111101111011100000011110111101110111001111011110111101100101100"
  },
  "Mi señor, los enanos os odian. Dadles algo, aunque sea poco: si siguen así, votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_enanos_os_8721.m4a",
   "ms": 8011,
   "boca": "11110111101000000111101111011110111100000000000000000000000011110111101100000111011110111101000000111101111011100000011110111101110111001111011110111101100101000"
  },
  "Mi señor, los elfos os odian. Dadles algo, aunque sea poco: si siguen así, votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_elfos_os_39a6.m4a",
   "ms": 7941,
   "boca": "111101111010000001111010111101111010000000000000000000000001111011110110000111101111001100100000011110111101110000001111011110111101101111001111011110010011100"
  },
  "Mi señor, los medianos os odian. Dadles algo, aunque sea poco: si siguen así, votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_medianos_os_7a31.m4a",
   "ms": 8057,
   "boca": "111101111010000001111011110111101111010000000000000000000000001111011110100000111101111001101100000011110111101100000001111011110111101101111001111011110000101100"
  },
  "Mi señor, los trolls os odian. Dadles algo, aunque sea poco: si siguen así, votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_trolls_os_cf4d.m4a",
   "ms": 7964,
   "boca": "1111011110100000011101111011110111100000000000000000000000011110111101100000111011110101101100000111101111011100000011110111101111011001111001111011110000101100"
  },
  "Mi señor, los esqueletos os odian. Dadles algo, aunque sea poco: si siguen así, votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_esqueletos_os_c154.m4a",
   "ms": 8197,
   "boca": "11110111101000000111101011110111101111010000000000000000000000001111011110110000011110111101101100000011110111101110000001111011110111101101111001111011110010011100"
  },
  "Mi señor, los zombis os odian. Dadles algo, aunque sea poco: si siguen así, votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_zombis_os_9f73.m4a",
   "ms": 7988,
   "boca": "1111011110100000011101111011110111100000000000000000000000001111011110110000111101111001101100000011110111101110000001111011110111101101111001111011110000111100"
  },
  "Mi señor, los fantasmas os odian. Dadles algo, aunque sea poco: si siguen así, votarán en contra hasta los que no saben escribir.": {
   "a": "assets/audio/goblin_mi_senor_los_fantasmas_os_6b50.m4a",
   "ms": 8150,
   "boca": "11110111101000000111011101111011110111100000000000000000000000001111011110100000111011110101101100000111101111011100000011110111101111011001111001111011110000101100"
  },
  "En campaña de la renta, el recaudador es sagrado. Se le concede lo que pida antes de que mire alrededor.": {
   "a": "assets/audio/goblin_en_campana_de_la_renta_f9b0.m4a",
   "ms": 5968,
   "boca": "111101011110111101111000001111001111011110111100000000000000000000000000111101110111101110111101011011011110111101111000"
  },
  "Mientras suene la música, no se ejecuta a nadie: Hacienda no oiría caer las monedas del fulminado.": {
   "a": "assets/audio/goblin_mientras_suene_la_musica_no_7c34.m4a",
   "ms": 4923,
   "boca": "111101111011110111011000001111011011110111101010000000101111011110111101111010111101010011010110000"
  },
  "El arca pierde la cuenta si la miran. Mientras dure el recuento, no se conceden subvenciones ni pensiones.": {
   "a": "assets/audio/goblin_el_arca_pierde_la_cuenta_1c86.m4a",
   "ms": 5968,
   "boca": "111100101111011011110111101111000000000000000000000001111011110111100111011000011110011101111011110011110010110111000000"
  },
  "Con música, lo denegado rebrota más fuerte. Mientras suene, no se deniega nada.": {
   "a": "assets/audio/goblin_con_musica_lo_denegado_rebrota_628a.m4a",
   "ms": 5132,
   "boca": "1111011101100000111101111011110111101000110000000000000000000000000111101111011000001111011110111100000"
  },
  "La música es hoy marcha militar. Mientras suene, solo hay dos órdenes: adelante con un sí o al calabozo.": {
   "a": "assets/audio/goblin_la_musica_es_hoy_marcha_5922.m4a",
   "ms": 6084,
   "boca": "11110111101111011110111100011000000000000000000000011110111101100000011110111101110100000001111011101111011110101110100100"
  },
  "Los vivos sudan cuando bailan. Mientras suene la música, no se encierra a ningún vivo: la mazmorra no ventila.": {
   "a": "assets/audio/goblin_los_vivos_sudan_cuando_bailan_d249.m4a",
   "ms": 6316,
   "boca": "1111011110111101111011101000000000000000000000001111011110111101110110000011110110011110111101111010000011110011110111100110100"
  },
  "En la feria el feriante siempre gana. Se le concede todo, como en sus tómbolas, pero al revés.": {
   "a": "assets/audio/goblin_en_la_feria_el_feriante_c456.m4a",
   "ms": 5898,
   "boca": "1111001111010111100111101111010000000000000000000000000111101110111101111000000011110111011110010000000011110111100000"
  },
  "Un orco o un troll bailando es un peligro, pero es un espectáculo. Mientras suene la música, no se les ejecuta.": {
   "a": "assets/audio/goblin_un_orco_o_un_troll_9b64.m4a",
   "ms": 6432,
   "boca": "111100111101011110111101111011110110110000001111011110110110110000000000000000000000011110111101111011101100001111011110100100100"
  },
  "Los esqueletos siegan gratis, pero se dejan dedos en el trigo. O se les niega o se les desmonta de un rayo.": {
   "a": "assets/audio/goblin_los_esqueletos_siegan_gratis_pero_49e5.m4a",
   "ms": 348,
   "boca": "1111010"
  },
  "Por un error del censo, los difuntos siguen cobrando pensión. No se ejecuta a nadie por pensiones: cobraría dos.": {
   "a": "assets/audio/goblin_por_un_error_del_censo_40ef.m4a",
   "ms": 6711,
   "boca": "111101111011011011110000111010111101111010111101101000110000000000000000000000001111010100111101111001101101111000000000111101110110000"
  },
  "Cuando calla la música, se oye el martillo. Con la sala en silencio no se deniega nada: nadie oiría el no.": {
   "a": "assets/audio/goblin_cuando_calla_la_musica_se_d56a.m4a",
   "ms": 6246,
   "boca": "01111011110111101011000000111101111000110100000000000000000000000111101111011110110110111101111011110110000111101111011100100"
  },
  "Faltan clavos. Por primera vez en cinco años, alguien necesita a un herrero: hoy no se le dice que no.": {
   "a": "assets/audio/goblin_faltan_clavos_por_primera_vez_68fc.m4a",
   "ms": 5968,
   "boca": "011110101111000000000000000000000001110111101110110011110111000000001111011101111011110111101000000111101111011010110000"
  },
  "Los enanos traen la barba helada y tintinea. Mientras suene la música, no se les ejecuta: llevan el compás.": {
   "a": "assets/audio/goblin_los_enanos_traen_la_barba_5d1f.m4a",
   "ms": 6386,
   "boca": "11110111101111011110111101111001100100000000000000000000000001111011110111101110011000011110111100100111100000011110110100110000"
  },
  "Los esqueletos castañetean de frío fuera de compás. Mientras suene la música, quedan denegados por desafinar.": {
   "a": "assets/audio/goblin_los_esqueletos_castanetean_de_frio_b478.m4a",
   "ms": 6153,
   "boca": "1111001110110111101011110101111001111001000100000000000000000000000011110111101111011110110000001111011110111001010100101100"
  },
  "Los orcos aplauden los mítines rompiendo cosas. Mientras suene la música, no se les encierra: son la claque.": {
   "a": "assets/audio/goblin_los_orcos_aplauden_los_mitines_d82e.m4a",
   "ms": 6455,
   "boca": "1111010111101111011110111101001101111001110100000000000000000000000011110111101111011110110000111101111010111100000011110101100000"
  },
  "Pido atención a toda la corte, ciudadanos y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_7567.m4a",
   "ms": 3715,
   "boca": "111101110011110111100111000000000011110111000111101111011010111101100111000"
  },
  "Ruego silencio a la corte y a su Reina, ciudadanos de la cola y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_corte_40b6.m4a",
   "ms": 4365,
   "boca": "0111101111010111100111011110010111101000000111101111011101111000101011110111101000110000"
  },
  "Pido silencio a toda la corte, incluido el verdugo, ciudadanos con formulario y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_3e06.m4a",
   "ms": 6200,
   "boca": "1111011110011101111001110010000011001111011110111100000000001111011110110111101111001111011110110101111011101111011110011000"
  },
  "Pido atención, sin empujar, a la corte entera, ciudadanos y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_3f87.m4a",
   "ms": 4853,
   "boca": "11110111001111000000111101101110000111101111011110100000000011110111101110111101111011110100111000"
  },
  "Exijo atención a la corte y a su Reina, orcos y aldeanos por igual y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_5aa7.m4a",
   "ms": 5387,
   "boca": "101110110111011110001111011110111101000001110111101111011001111011110111101111011001111011010111101100111100"
  },
  "Suplico atención a la corte, sentada o de pie, súbditos que han madrugado y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_9de7.m4a",
   "ms": 5201,
   "boca": "011011011110101111010111101000001110111101001110000000111100110011110111101100110110011110111101100111100"
  },
  "Pido un minuto de atención a toda la corte y sus goblins, ciudadanos y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_13c8.m4a",
   "ms": 4598,
   "boca": "11110111100111101001111001111001110111100111000000000111101111011110011110111101111010011110"
  },
  "Reclamo atención a la ilustrísima corte, ciudadanos con formulario y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_ilustrisima_0041.m4a",
   "ms": 5062,
   "boca": "011011110111100111101111011110101110110000001111011110011011110111101111010101111011110111101100111100"
  },
  "Solicito atención a toda la corte, súbditos de todas las razas y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_toda_la_5dab.m4a",
   "ms": 4621,
   "boca": "011110110110110011110111101011101000000011101011110111101111001101111011110111101111000111100"
  },
  "Pido atención, sin empujar, a la ilustrísima corte, ciudadanos con formulario y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_6e69.m4a",
   "ms": 6176,
   "boca": "1111011001110000000011110110111000011110110111101001100100000000001111011110011101111011110111101011110111101111011110110100"
  },
  "Pido atención, con sello y por duplicado, a la corte, por orden de antigüedad, súbditos de todas las razas y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_a1b4.m4a",
   "ms": 7338,
   "boca": "111101100011110000001111011110001101011011010000001111011101000000011110111101011110110000000000111101110110111101111001111011110111101111010111100"
  },
  "Ruego silencio a toda la corte y sus goblins, orcos y aldeanos por igual y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_toda_la_b323.m4a",
   "ms": 4830,
   "boca": "1111011110110111101111001110111100110100000000111101111011110101111011110101111011001111010111100"
  },
  "Pido silencio a la corte, sentada o de pie, ciudadanos con formulario y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_ce80.m4a",
   "ms": 6060,
   "boca": "11110111100111100110010000000111011110110011000000000001111011110011011110111101111011110111101111010101111011110100110000"
  },
  "Exijo atención a la muy noble corte, plebe en general y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_muy_73c9.m4a",
   "ms": 4690,
   "boca": "1011101101110111101111011101110010000000111101011110111101111011110101111011101111011100011100"
  },
  "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, ciudadanos del reino y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_1c3a.m4a",
   "ms": 7523,
   "boca": "1111011101110000000011110111100111100101111000000011011110101111011101100000000000111101111011110111101011011000000000001111011101100000011110110111100"
  },
  "Pido un minuto de atención a la corte en pleno, orcos y aldeanos por igual y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_5847.m4a",
   "ms": 4760,
   "boca": "111101111011110110011110101111010011110000001110111101111011001110111101011011110111101100110000"
  },
  "Reclamo atención a toda la corte, incluido el verdugo, súbditos de todas las razas y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_151e.m4a",
   "ms": 5596,
   "boca": "0110111101111001111011110011101100001110111101111011110000000110111101101111011110011011110111101101011110011100"
  },
  "Pido silencio a la corte y a su Reina, ciudadanos vivos y muertos y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_6cd3.m4a",
   "ms": 4505,
   "boca": "1111011110011110111011110011110110000000111101111011110111100110011110110110011110100111000"
  },
  "Pido, por favor, atención a la corte entera, súbditos que han madrugado y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_6c5a.m4a",
   "ms": 5550,
   "boca": "111100000001101111000001111001111010110111011110000001110111100111101111011110111101011101101111011110111011100"
  },
  "Suplico atención a la corte y a su Reina, orcos y aldeanos por igual y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_ed0e.m4a",
   "ms": 5619,
   "boca": "01101101111010111101011101111011110000000000011110111101111011001110111101111011110111101110101101001111000011100"
  },
  "Exijo atención a toda la corte y sus goblins, súbditos con cita y sin ella y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_exijo_atencion_a_toda_la_6745.m4a",
   "ms": 5921,
   "boca": "10111011110001111011110011110111011110000000011101111011101111011110101100101111011110111001111000000000011110011100100"
  },
  "Pido, por favor, atención a la corte y a su Reina, súbditos que han madrugado y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_a5fd.m4a",
   "ms": 6246,
   "boca": "11110000000110111100000111101011110101111011110111100000000000111101111011110111101110111101111011110111101101111011110011100"
  },
  "Ruego atención a toda la corte y sus goblins, ciudadanos y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_ruego_atencion_a_toda_la_10c9.m4a",
   "ms": 5201,
   "boca": "011110111100111101111001111011101100000000000111101101111011110000011110100111100000000111101111001011000"
  },
  "Reclamo atención a la corte, sentada o de pie, plebe en general y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_3056.m4a",
   "ms": 5550,
   "boca": "011011110111101111010111010000000111100111101111000000011110110111101111011110111101001111011010011110100011100"
  },
  "Solicito atención a toda la corte que esté despierta, ciudadanos de la cola y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_toda_la_e4da.m4a",
   "ms": 6316,
   "boca": "0111100101101100111101111001110100100111100111011000000011110111101110111101111001100000000111101110010000000000011110110111100"
  },
  "Imploro atención a toda la corte, ciudadanos con formulario y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_toda_la_593f.m4a",
   "ms": 4737,
   "boca": "11110111101101111011110101110010000001111011110111011110111101111011010111101110001111010011100"
  },
  "Exijo atención a la corte en pleno, plebe en general y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_da27.m4a",
   "ms": 4133,
   "boca": "10111011011001111001111011011110000000011110110111101111011011110111101011100011100"
  },
  "Suplico atención a la corte y al músico, que no escucha, súbditos con cita y sin ella y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_93f7.m4a",
   "ms": 6571,
   "boca": "011011110111101111010111101111011100110000000111100111101000000000111101110111011110111101111011110111101111011110011110111100111100"
  },
  "Exijo atención a la muy noble corte, ciudadanos con formulario y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_muy_f91c.m4a",
   "ms": 4969,
   "boca": "1011101111001111011110111101110010000001111011110111011110111101111011110011001001111001111010111100"
  },
  "Pido atención a la corte, por orden de antigüedad, súbditos que han madrugado y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_8009.m4a",
   "ms": 6293,
   "boca": "111101110111100011001000000111101111010101111000000011110011011110111101110011110111101111010011100000000000111101111001101100"
  },
  "Reclamo atención a la corte, sentada o de pie, ciudadanos con formulario y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_ad65.m4a",
   "ms": 5317,
   "boca": "01101111010110011110011101110000011101111011001110000000111101111011101111011110111101111011110111100111100"
  },
  "Pido un minuto de atención a toda la corte, ciudadanos del reino y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_1286.m4a",
   "ms": 4644,
   "boca": "111101111001111011011110111101011101100000001111011110111101110001111011110111101111000011100"
  },
  "Pido atención, sin empujar, a la corte, por orden de antigüedad, orcos y aldeanos por igual y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_6fdd.m4a",
   "ms": 6502,
   "boca": "11110111001110000000111101101111000111101110000000001111011110011010110000000001111011110111101101111011110111101110111101110111100"
  },
  "Ruego silencio a toda la corte, incluido el verdugo, súbditos que han madrugado y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_toda_la_3286.m4a",
   "ms": 5410,
   "boca": "0111101111010111011110011101100001110111101111011110000001110111100111101111011101111011110100111101100111100"
  },
  "Pido atención, con sello y por duplicado, a la muy noble corte, súbditos de todas las razas y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_83ad.m4a",
   "ms": 6943,
   "boca": "1111011001110000000111101111001111011011110000001111011110110111001000000000011110111101011110111100111101111011011101101111011110110011100"
  },
  "Imploro atención a la ilustrísima corte, súbditos que han madrugado y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_ilustrisima_0e9d.m4a",
   "ms": 4690,
   "boca": "1111011110110111101111011110110111011000000111100110111101111011101111011110101011110100011100"
  },
  "Ruego atención a toda la corte, incluido el verdugo, súbditos y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_ruego_atencion_a_toda_la_2233.m4a",
   "ms": 5828,
   "boca": "011110111101111011110101110100000111101111011110111000000011101101011110101101111011110011100000000111101111001011000"
  },
  "Pido atención, sin empujar, a la corte, por orden de antigüedad, plebe en general y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_22c8.m4a",
   "ms": 6037,
   "boca": "1111011100111000000011110010111100011110111000000000111101111001111011000000000111101101111011110111101111011110100110100"
  },
  "Pido, por favor, atención a toda la corte, incluido el verdugo, orcos y aldeanos por igual y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_1015.m4a",
   "ms": 7268,
   "boca": "11110000000110111101000110110011110111101011100000001110011110101111010000000011101111011110111011110111101111011110111101111011100101111000111000"
  },
  "Pido un minuto de atención a la corte en pleno, ciudadanos vivos y muertos y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_4707.m4a",
   "ms": 5596,
   "boca": "1111011110111101100111100111101011100000000000011110111101111011110111011110111101111001111011011110111100010100"
  },
  "Suplico atención a la corte y a su Reina, plebe en general y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_f252.m4a",
   "ms": 4435,
   "boca": "01101101101110111101011101111011110110000000111101001111011110111101111010111101100111100"
  },
  "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, ciudadanos del reino y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_27e3.m4a",
   "ms": 7152,
   "boca": "111101110111100000001111011110011110010111100000000110111100111011110011000000000000000111101111011110111000111101100110011011110111101100111000"
  },
  "Pido atención a la corte, sentada o de pie, ciudadanos con formulario y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_552b.m4a",
   "ms": 5271,
   "boca": "1111011101111010111011000000111011110110111100000001111011110011011110111101111010011110111101111000011100"
  },
  "Pido, por favor, atención a la corte en pleno, plebe en general y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_0fe0.m4a",
   "ms": 4899,
   "boca": "11110000000111101111000110110111101011110110111100000000011110101111011110111101111011110110011100"
  },
  "Pido atención, sin empujar, a la ilustrísima corte, súbditos que han madrugado y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_38f6.m4a",
   "ms": 6200,
   "boca": "1111011001110000000011110110111000011110110111101001100100000000001110111100111101111011110111101001101110111101111011011110"
  },
  "Pido atención a toda la corte y sus goblins, ciudadanos del reino y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_45df.m4a",
   "ms": 4598,
   "boca": "11110111011110111101011101111001101000000000111101110111101111001111011110111011110110011110"
  },
  "Pido atención, sin empujar, a toda la corte, incluido el verdugo, plebe en general y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_7b7a.m4a",
   "ms": 6850,
   "boca": "11110111011110000000111100101111000011011110011101100001110111101111011110000000011110101111011110111101111011110110111101111011100011100"
  },
  "Solicito atención a la corte, sentada o de pie, súbditos de todas las razas y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_corte_e5a2.m4a",
   "ms": 5666,
   "boca": "011110110110110011110111100100000011110111101101110000000111101011110111101111011100111100011110110111101100111100"
  },
  "Pido, por favor, atención a la corte y a su Reina, ciudadanos vivos y muertos y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_9704.m4a",
   "ms": 6525,
   "boca": "11110000000110111100000110110011110011101111011110111000000111101111011110111101010011101111011110111101111000000000011110011100100"
  },
  "Reclamo atención a toda la corte, súbditos que han madrugado y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_d187.m4a",
   "ms": 4435,
   "boca": "01101111011110011110111100110010000000111010110111101111011110110111011110111101100011100"
  },
  "Suplico atención a la ilustrísima corte, ciudadanos vivos y muertos y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_ilustrisima_354c.m4a",
   "ms": 5085,
   "boca": "011011110111101111011110011110101110110000000111101111011110111100111101111010111101011110111100011100"
  },
  "Pido atención, con sello y por duplicado, a la muy noble corte, súbditos con cita y sin ella y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_8047.m4a",
   "ms": 6641,
   "boca": "1111011001110000000111101111001111011011110000001111011110110111001000000000011110111101110111101111011110111001111011110111100111100"
  },
  "Pido silencio a toda la corte, súbditos que han madrugado y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_b0fa.m4a",
   "ms": 5016,
   "boca": "11110111100111011110011100100000011110101101111011110111001011110111101111001111000000011110011000100"
  },
  "Reclamo atención a la corte en pleno, ciudadanos y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_3dca.m4a",
   "ms": 3971,
   "boca": "01101111011110011110011101110111100000000011110111101111011110111101111000111000"
  },
  "Ruego silencio a toda la corte, súbditos de todas las razas y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_toda_la_0282.m4a",
   "ms": 4435,
   "boca": "01111011110101111011110001110100000011101101111011110111101011110101111011001011110011100"
  },
  "Pido atención, sin empujar, a la corte y a su Reina, ciudadanos del reino y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_060e.m4a",
   "ms": 6037,
   "boca": "1111011101110000000111100100111000111101111011110111100000000000011110111101111011100111101110111011101111011110110110100"
  },
  "Ruego silencio a la corte y al músico, que no escucha, ciudadanos con formulario y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_corte_0ca9.m4a",
   "ms": 5689,
   "boca": "011110111101011110111011110111100110000001111010110111000000011110111101101111011110111101111011110111101110111100"
  },
  "Exijo atención a la corte entera, plebe en general y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_56c1.m4a",
   "ms": 5062,
   "boca": "101110110111011110101111010111100000000011110101111011110111101010000001111011100100000111101110111100"
  },
  "Pido atención a la corte, sentada o de pie, súbditos y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_ce8c.m4a",
   "ms": 4319,
   "boca": "111101110111101011101100000011101111011011110000000111011110111101111011110111100011100"
  },
  "Imploro atención a la corte entera, ciudadanos del reino y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_e551.m4a",
   "ms": 4644,
   "boca": "111011110111011110101111010011100000000011110111011011110100111100101111011110001111010011100"
  },
  "Pido atención, sin empujar, a toda la corte que esté despierta, orcos y aldeanos por igual y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_822b.m4a",
   "ms": 6223,
   "boca": "11110111011110000001111001101110000110111100111101100111100110011000000000111011110111101100111101111011110111101111010111100"
  },
  "Pido un minuto de atención a la corte en pleno, ciudadanos del reino y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_f008.m4a",
   "ms": 4505,
   "boca": "1111011110011110100111101011101100111100000000111101111011110111000111101111011110100111000"
  },
  "Ruego atención a la corte y a su Reina, súbditos y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_corte_bb15.m4a",
   "ms": 4830,
   "boca": "0111101111001111000111101111011110100000011101101111011011110111101111001111000000111100011000100"
  },
  "Pido atención a toda la corte y sus goblins, ciudadanos de la cola y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_4a31.m4a",
   "ms": 5085,
   "boca": "111101110111101111001110111100110000000000011110111011101111001111011110111001111011011110111100011100"
  },
  "Pido, por favor, atención a la corte y al músico, que no escucha, ciudadanos del reino y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_e02e.m4a",
   "ms": 6269,
   "boca": "111100000011101111000011110011110011110111011110001000000011110101100100000000001111011110111101110011110111101111011110110000"
  },
  "Reclamo atención a toda la corte, ciudadanos y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_1a24.m4a",
   "ms": 3947,
   "boca": "0110111101111011110111101011100100000001111011110111101111011110111101110011100"
  },
  "Pido silencio a toda la corte y sus goblins, ciudadanos vivos y muertos y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_8ed0.m4a",
   "ms": 4807,
   "boca": "1111011110011110111100111101110010100000000011110111101111011110111011110111101111011110110111100"
  },
  "Pido, por favor, atención a toda la corte, plebe en general y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_cc74.m4a",
   "ms": 5155,
   "boca": "11110000000110111100000110110011101111001110110000000111101011110111101111010111011011110111101100111000"
  },
  "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, súbditos con cita y sin ella y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_f079.m4a",
   "ms": 7129,
   "boca": "11110111011110000000111101111001111001111011000000011011110011101111001111000000000000111101111011101111011110111101111011110111101111010111100"
  },
  "Solicito atención a la corte, por orden de antigüedad, ciudadanos de la cola y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_corte_4067.m4a",
   "ms": 5573,
   "boca": "0111101111011101111010111001000000111101111010111101100000001111011110111001111001110101111011100011110110111100"
  },
  "Pido, por favor, atención a la ilustrísima corte, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_edea.m4a",
   "ms": 6827,
   "boca": "11110000000111101111000010111011110111101111011011101000000011110111100110111101111011110111101111011110011110000000001111011110101111000"
  },
  "Pido atención, sin empujar, a la corte y a su Reina, súbditos de todas las razas y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_35d3.m4a",
   "ms": 5944,
   "boca": "11110111011110000001111001001110001111011110111101111000000000011110111101111011110110111101111011110111101111011011110"
  },
  "Imploro atención a la muy noble corte, ciudadanos vivos y muertos y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_muy_5667.m4a",
   "ms": 4667,
   "boca": "1111011110110011110111101111011101100000001111011110111101111001001110111101111011110100110100"
  },
  "Pido atención, con sello y por duplicado, a la corte, sentada o de pie, ciudadanos del reino y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_cfb9.m4a",
   "ms": 7477,
   "boca": "111101100111100000001111011110011110110111100000001111011101000000011110111101011100000000000011110111101111011100111101110111001101111011110110110100"
  },
  "Exijo atención a la ilustrísima corte, súbditos con cita y sin ella y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_ilustrisima_7fce.m4a",
   "ms": 4899,
   "boca": "10111101011101111011110111101011101100000011101111001110111101111011110111101111011110111100011110"
  },
  "Ruego atención a toda la corte, incluido el verdugo, orcos y aldeanos por igual y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_toda_la_5169.m4a",
   "ms": 5944,
   "boca": "01111011110011110111100111001000001110111101111011110000000011101111011110111011110111101111010111101110111101110011100"
  },
  "Pido, por favor, atención a toda la corte y sus goblins, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_01a8.m4a",
   "ms": 6920,
   "boca": "1111000000011011110100011011101111011110011101111001011000000011110111101110111101111011110111101111011110111100000000001111011110111011000"
  },
  "Solicito atención a toda la corte que esté despierta, súbditos de todas las razas y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_toda_la_7b78.m4a",
   "ms": 5341,
   "boca": "01111011011110011110011110011101101101111001110011000000111011110101111011110011110111101011110111100011100"
  },
  "Pido, por favor, atención a toda la corte, súbditos y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_b43e.m4a",
   "ms": 5480,
   "boca": "11110000000111011110100110110011110111100011101000000011101101111011110111101111011011110000000011110011000100"
  },
  "Ruego atención a la corte en pleno, ciudadanos y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_corte_c383.m4a",
   "ms": 3994,
   "boca": "01111010110011110001111010011110000000001111011110111101111011110011011100011000"
  },
  "Pido atención a la ilustrísima corte, súbditos con cita y sin ella y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_atencion_a_la_ilustrisima_deab.m4a",
   "ms": 5503,
   "boca": "111101110111101111001111010111101100000111101011011101101111011110111101111011110111100111100000001111011000000"
  },
  "Imploro atención a toda la corte, incluido el verdugo, ciudadanos del reino y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_toda_la_d132.m4a",
   "ms": 5224,
   "boca": "111101111011011110111101011101100000111011110111101111000000011110111101111011100111101110101111000010100"
  },
  "Ruego atención a la corte, por orden de antigüedad, orcos y aldeanos por igual y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_corte_a727.m4a",
   "ms": 6200,
   "boca": "0111101111001111001110000000001111011110001011110000000001110111101111011001111011110111101111010111100111100000111100011000"
  },
  "Pido atención, con sello y por duplicado, a la corte, sentada o de pie, súbditos que han madrugado y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_3a6d.m4a",
   "ms": 7430,
   "boca": "11110110011110000000111101111001111011011110000000111101110100000011110111100101110000000000011110111100111101111011110111101111011110111101110111100"
  },
  "Pido, por favor, atención a la corte y al músico, que no escucha, ciudadanos de la cola y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_71a1.m4a",
   "ms": 7175,
   "boca": "111100000011101111000011110011110001111011110111001000000011110101100100000000001111011110111011110111011110110111101011110000000011110011000000"
  },
  "Suplico atención a la corte entera, súbditos que han madrugado y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_eb46.m4a",
   "ms": 4458,
   "boca": "011011011011001111000110111011100000001111011110111101111011101110011110111101111000111100"
  },
  "Solicito atención a la ilustrísima corte, súbditos y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_ilustrisima_9b40.m4a",
   "ms": 5155,
   "boca": "01111011110011001111011110111101101110110000001110111101111011110100000011110111001000000011110110111100"
  },
  "Reclamo atención a la corte, sentada o de pie, súbditos de todas las razas y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_13bb.m4a",
   "ms": 5387,
   "boca": "011011110111101111010111011000001111011110110111000000011101111011110111101110110111011110111101111010011100"
  },
  "Ruego atención a la ilustrísima corte, plebe en general y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_ilustrisima_1602.m4a",
   "ms": 4830,
   "boca": "0111101111011110111100111101011101000000011110101111011110111101111011011110111011101111000011000"
  },
  "Imploro atención a toda la corte que esté despierta, ciudadanos del reino y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_toda_la_e7b3.m4a",
   "ms": 4923,
   "boca": "111101111011011110111101011101101001111001110110000000111101110111101111001111011110011110100010100"
  },
  "Reclamo atención a toda la corte y sus goblins, ciudadanos vivos y muertos y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_7361.m4a",
   "ms": 4946,
   "boca": "111011110111101111011110101111011101100000000000111101111011110111100111101111011110111101110011100"
  },
  "Ruego atención a la corte, sentada o de pie, ciudadanos con formulario y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_corte_b983.m4a",
   "ms": 6060,
   "boca": "01111011110111101011101000000011110111100011000000000001111011110011011110111101111011110111101111010101100101111000010000"
  },
  "Pido un minuto de atención a toda la corte que esté despierta, súbditos de todas las razas y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_d670.m4a",
   "ms": 6130,
   "boca": "111101111011110110011110111100111100110111100111011000000000011101111011011110111101101111011110011101101111011110110011100"
  },
  "Pido, por favor, atención a toda la corte y sus goblins, ciudadanos del reino y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_a843.m4a",
   "ms": 5573,
   "boca": "1111000000011011110100011011001111011110011101111001111000000001111011110111101110011110111101111001111010111100"
  },
  "Ruego atención a la corte en pleno, ciudadanos con formulario y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_corte_cf7b.m4a",
   "ms": 4458,
   "boca": "011110101100111100011110100111000000000111101111001101111011110100111101111001111000110100"
  },
  "Solicito atención a toda la corte y sus goblins, ciudadanos y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_toda_la_6d9d.m4a",
   "ms": 4899,
   "boca": "01111011110011001111011110101111011101100000000000011110111101111011110011001101111011110111011110"
  },
  "Pido atención a la corte, sentada o de pie, súbditos con cita y sin ella y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_925b.m4a",
   "ms": 6269,
   "boca": "111101110111100011101100000011101111001011100000001110111100110011110101111010001110111101111011101111000000000011110111000000"
  },
  "Exijo atención a la muy noble corte, ciudadanos vivos y muertos y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_muy_1787.m4a",
   "ms": 4876,
   "boca": "10111011011101111011110111101110010000000111101111011110111101110011110010111101011110111100011100"
  },
  "Pido un minuto de atención a toda la corte y sus goblins, súbditos que han madrugado y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_a410.m4a",
   "ms": 5944,
   "boca": "11110111101111011001111011110011101101001000000000000000111101110111101111011110111101111011110111101111011110110011100"
  },
  "Imploro atención a la corte y al músico, que no escucha, plebe en general y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_9e46.m4a",
   "ms": 6130,
   "boca": "111101111011011110111101111011110011000000111101011011000000001111010011110111101111010111101100111100000000001111001110110"
  },
  "Pido, por favor, atención a la ilustrísima corte, súbditos y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_b006.m4a",
   "ms": 5108,
   "boca": "1111000000011101111000011011101111011110111101011101110000001111001111011110101111011110111101110111100"
  },
  "Imploro atención a la corte entera, ciudadanos del reino y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_271b.m4a",
   "ms": 5480,
   "boca": "11110111101101111010111011101111000000001111011110111101110001111011000011110110011110000000111101111001011000"
  },
  "Pido, por favor, atención a toda la corte y sus goblins, súbditos de todas las razas y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_774d.m4a",
   "ms": 5712,
   "boca": "1111000000011101111000011011101111011110101110111100100000000001111010111101111011011110001111011110111101100111100"
  },
  "Pido silencio a toda la corte, súbditos que han madrugado y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_5947.m4a",
   "ms": 4923,
   "boca": "111101111001110111101011101000000011101111001111011110111011110111101111010011110000001111011000000"
  },
  "Pido atención, sin empujar, a la corte y a su Reina, orcos y aldeanos por igual y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_366a.m4a",
   "ms": 6873,
   "boca": "111101100111000000011110001011100011110111101111011110100000111011110111101100111101111011101101101111010111100000000001111011110101011000"
  },
  "Pido un minuto de atención a la ilustrísima corte, súbditos que han madrugado y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_97eb.m4a",
   "ms": 4760,
   "boca": "111101111011110110011110111100111101011101100000011110111011110111101110111101110111101100110100"
  },
  "Ruego atención a la corte y al músico, que no escucha, ciudadanos con formulario y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_corte_073e.m4a",
   "ms": 5712,
   "boca": "0111101111001111001110111101111001110000001111000110110000000011110111101101111011110111101011110111101111000111100"
  },
  "Solicito atención a la corte entera, súbditos que han madrugado y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_corte_c48e.m4a",
   "ms": 5550,
   "boca": "011110010110110011110101111010111100000001110111100111101111011100011011010000000111001100100000001111011011110"
  },
  "Ruego atención a la corte en pleno, súbditos con cita y sin ella y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_corte_c39f.m4a",
   "ms": 4621,
   "boca": "011110111101111010111101011110000000011110011011101101111011110110110111011110111101100111100"
  },
  "Imploro atención a la corte, sentada o de pie, plebe en general y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_16c4.m4a",
   "ms": 5898,
   "boca": "1111011110110111101011101100000011110111101011100000000111101001111011110110111100000001111011101100000001111010011100"
  },
  "Pido silencio a la corte entera, súbditos y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_593a.m4a",
   "ms": 4017,
   "boca": "111101111001111011110101111000000011101111011110111100111011001111011110110011100"
  },
  "Ruego silencio a la corte en pleno, ciudadanos con formulario y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_corte_42a6.m4a",
   "ms": 4458,
   "boca": "111101111011011110111011101111000000000111101111011101111011110001111011110011110100111000"
  },
  "Reclamo atención a toda la corte y sus goblins, ciudadanos y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_f2b2.m4a",
   "ms": 5387,
   "boca": "011011110111100111101111001111011110100000000001111011101111011110110111101110111100000000111101111011011000"
  },
  "Pido atención, con sello y por duplicado, a la corte, sentada o de pie, súbditos con cita y sin ella y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_babb.m4a",
   "ms": 7245,
   "boca": "1111011101111000000011110111100111101101111000000111100111010000001111011110110111000000000001111011110111011110111101111011110111101111010011110"
  },
  "Reclamo atención a la corte y a su Reina, súbditos que han madrugado y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_78ea.m4a",
   "ms": 5224,
   "boca": "011011110011101111001110111011110111000000111010110011110111101111011110111101111011110011101111000011100"
  },
  "Pido atención, con sello y por duplicado, a la corte en pleno, ciudadanos del reino y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_ae05.m4a",
   "ms": 6687,
   "boca": "11110110011100000000111101111001101011011010000001111011101110111000000000000011110111101111011100011110110011001101111011110110011100"
  },
  "Suplico atención a toda la corte que esté despierta, ciudadanos y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_toda_la_7346.m4a",
   "ms": 4458,
   "boca": "011011011110001111011110001101101001111001110010000000111101111011110111100111101100111000"
  },
  "Ruego silencio a toda la corte, orcos y aldeanos por igual y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_toda_la_7c54.m4a",
   "ms": 4272,
   "boca": "01111011110101111011110101100100000111011110111101100111011110111101111001111000111100"
  },
  "Pido atención, con sello y por duplicado, a toda la corte que esté despierta, ciudadanos del reino y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_a42f.m4a",
   "ms": 6989,
   "boca": "11110110011100000000111101111011010110110100000011101111000110101101111000110011000000000001111011110111101110001111011011110111101110011100"
  },
  "Exijo atención a la corte, sentada o de pie, plebe en general y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_4ff9.m4a",
   "ms": 4923,
   "boca": "101110110110111101011101100000011110111101011110000000111101101111011110110111101111011110100111100"
  },
  "Pido, por favor, atención a la corte entera, súbditos con cita y sin ella y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_da97.m4a",
   "ms": 5387,
   "boca": "111100000001111011110001101110111100111101101111000000111011110011101111011110111100111101111011110110111100"
  },
  "Pido atención, con sello y por duplicado, a la ilustrísima corte, plebe en general y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_d29e.m4a",
   "ms": 6502,
   "boca": "11110110011110000000111101111001111011011110000001111011001111011110011000000000111101011110111101111010111011011110111101110111000"
  },
  "Ruego atención a la corte y al músico, que no escucha, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_corte_672f.m4a",
   "ms": 6850,
   "boca": "01111011110111101001111011101111001000000111101011110100000000111101111011011110111100110111101111011110011110000000000111101111001111000"
  },
  "Reclamo atención a toda la corte que esté despierta, súbditos y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_22ef.m4a",
   "ms": 5248,
   "boca": "011011110111101111001111001111001101111001110010000000110110111101111011110111101011110000001111011100000"
  },
  "Imploro atención a la corte, sentada o de pie, plebe en general y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_a478.m4a",
   "ms": 4946,
   "boca": "111101111011011110101100100000001111011110101110000000111101101111011110111101111001001111010011000"
  },
  "Exijo atención a la corte en pleno, orcos y aldeanos por igual y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_d885.m4a",
   "ms": 4389,
   "boca": "1011101101100111100111011101111000000011101111011110110011110111101111011011110110111100"
  },
  "Pido, por favor, atención a toda la corte y sus goblins, ciudadanos del reino y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_2c92.m4a",
   "ms": 6618,
   "boca": "1111000000011110111100011011001111011110011101111001000000000001111011101111011110101101100000000111100110011000000000011110110111100"
  },
  "Exijo atención a la corte y al músico, que no escucha, ciudadanos con formulario y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_fd02.m4a",
   "ms": 5550,
   "boca": "101111010110011110011101111011110011000000111101011011100000001111011110111011110111101111011011011110100011100"
  },
  "Pido atención a la muy noble corte, ciudadanos y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_la_muy_5a08.m4a",
   "ms": 4389,
   "boca": "1111011101111010111101101110000000000111101110011110111101101001111011110011110100011000"
  },
  "Pido, por favor, atención a la corte en pleno, ciudadanos de la cola y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_0754.m4a",
   "ms": 6014,
   "boca": "1111000000011011110100011110001111001110111011110000000001111011110111011110010011110111101111011110000000011110011000000"
  },
  "Suplico atención a la corte entera, súbditos que han madrugado y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_4d64.m4a",
   "ms": 4458,
   "boca": "011011011011101111010111101011110000001111010110111101111011110111101111011110111100111000"
  },
  "Pido, por favor, atención a toda la corte que esté despierta, súbditos y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_6281.m4a",
   "ms": 5619,
   "boca": "11110000000011011110000111101011110111101011101111001111001110110000001110111101111011101111011010111101110111100"
  },
  "Pido un minuto de atención a la corte, sentada o de pie, plebe en general y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_8947.m4a",
   "ms": 5828,
   "boca": "111101111001111010011110101110100000001110111101100110000000001111010111101111011110111101001111011011101111000010100"
  },
  "Solicito atención a la corte, por orden de antigüedad, ciudadanos del reino y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_corte_b3c1.m4a",
   "ms": 6269,
   "boca": "011110110110110011110011100000000011110111101010111100000000111101111011110111001111011110101111010111100000000011110111100000"
  },
  "Reclamo atención a la ilustrísima corte, súbditos con cita y sin ella y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_ilustrisima_0c97.m4a",
   "ms": 5851,
   "boca": "0110111101111011110111100111101001100100000001110111100110010111101111010010111101111011110011110000000111100111001100"
  },
  "Suplico atención a la corte en pleno, plebe en general y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_95f5.m4a",
   "ms": 4203,
   "boca": "0110110110111011110001101110111100000000011110101111011110110111101111011110100111100"
  },
  "Pido atención a la corte entera, súbditos con cita y sin ella y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_510a.m4a",
   "ms": 4807,
   "boca": "1111011101111010110111011110000001110111100111011110111101111011110110111011011110111101100111100"
  },
  "Reclamo atención a la corte y al músico, que no escucha, orcos y aldeanos por igual y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_c1b4.m4a",
   "ms": 6525,
   "boca": "01111011110110011110011101111011110011000000111100110111000011101111011110110111101111011110111011110110011100000000011110111100000"
  },
  "Solicito atención a la corte y a su Reina, ciudadanos con formulario y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_corte_09d5.m4a",
   "ms": 4830,
   "boca": "0111101111001100111100011110111101111010000000111101111011101111011110111101111011110111100011100"
  },
  "Reclamo atención a toda la corte y sus goblins, súbditos y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_93d2.m4a",
   "ms": 4296,
   "boca": "01101111011110111101111010111101110110100000000111011110111101111011110111101110011100"
  },
  "Pido atención a toda la corte, incluido el verdugo, ciudadanos con formulario y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_0bd0.m4a",
   "ms": 5387,
   "boca": "111101110111101111010111011000001110111101111011110000000111101111011101111011110011011011110111101110010100"
  },
  "Exijo atención a toda la corte y sus goblins, súbditos que han madrugado y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_toda_la_076d.m4a",
   "ms": 4830,
   "boca": "1011101101100111101111001110111100101000000001110110110111101111011110111101111011110111100011100"
  },
  "Pido silencio a la corte entera, ciudadanos del reino y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_9082.m4a",
   "ms": 4899,
   "boca": "11110111100111101110110011110000000111101111011110111001111011110111101111001111010011110110011100"
  },
  "Ruego silencio a toda la corte que esté despierta, orcos y aldeanos por igual y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_toda_la_5032.m4a",
   "ms": 5503,
   "boca": "111101111011011101111011110110110111100111101100000111011110111101110111101111011110101111011100111101100111000"
  },
  "Pido atención a la corte, sentada o de pie, súbditos con cita y sin ella y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_58df.m4a",
   "ms": 6502,
   "boca": "11110111011110101100110000011110111101101110000000111011110011001111011110111001111011000000001111001100110000000000011110110111100"
  },
  "Pido, por favor, atención a la muy noble corte, ciudadanos y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_1061.m4a",
   "ms": 5550,
   "boca": "111100000001101111000001101110111101111011110111011000000011110111011110111101110110111100101101011110100011100"
  },
  "Ruego silencio a la corte, sentada o de pie, orcos y aldeanos por igual y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_corte_c9c8.m4a",
   "ms": 6269,
   "boca": "011110111101011110111001000000011110111101101110000001110111101111011001111011110111011010111101100111100000000011110111101100"
  },
  "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, ciudadanos con formulario y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_3b35.m4a",
   "ms": 7663,
   "boca": "1111011101111000000011110111100111100101111000000001101111001110111100111100000000000001111011110011011110111101111011110111101111010101111011110110111100"
  },
  "Pido silencio a la corte y a su Reina, plebe en general y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_72fd.m4a",
   "ms": 4133,
   "boca": "11110111100111101110111101111011100000001111011011110111101111011110111101100111100"
  },
  "Solicito atención a la corte, por orden de antigüedad, ciudadanos del reino y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_corte_3be5.m4a",
   "ms": 5410,
   "boca": "0111101101101100111100011101000000011110111100111101100000000111101110111101110011110011110110111101000110000"
  },
  "Ruego atención a toda la corte, incluido el verdugo, ciudadanos vivos y muertos y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_ruego_atencion_a_toda_la_2973.m4a",
   "ms": 6502,
   "boca": "01111011110011110111100111011000001110111101111011110000000111101111011110111100110011110111101111011001111000000000011110011101100"
  },
  "Pido atención, sin empujar, a la corte en pleno, ciudadanos y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_f9fa.m4a",
   "ms": 4714,
   "boca": "11110111001111000000111101101110001111011110101111000000000111101111011110111101111011110111000"
  },
  "Exijo atención a la corte y a su Reina, súbditos y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_8d0a.m4a",
   "ms": 4249,
   "boca": "1011101101110111101011110111101111010000001111011110111101110111101111011110111011110"
  },
  "Suplico atención a la corte y al músico, que no escucha, ciudadanos vivos y muertos y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_d92e.m4a",
   "ms": 6037,
   "boca": "0110111101111011110101111011110111001100000001111000111100000000000111101111011110111101111011110111101111001111000011000"
  },
  "Exijo atención a la corte y a su Reina, súbditos de todas las razas y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_d045.m4a",
   "ms": 4830,
   "boca": "1011101101100111100111011101111011110000001101111011110111101110101111011110111010111101100111100"
  },
  "Pido atención a toda la corte, orcos y aldeanos por igual y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_554f.m4a",
   "ms": 5248,
   "boca": "111101110111101111010111000000011101111011110100011101111011110110100000001110011101100000011110110011100"
  },
  "Exijo atención a la ilustrísima corte, plebe en general y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_ilustrisima_69b4.m4a",
   "ms": 4133,
   "boca": "10111011011101111011110011110101100100000001111010111101111011110111101111010011100"
  },
  "Pido atención, sin empujar, a toda la corte, incluido el verdugo, súbditos de todas las razas y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_c773.m4a",
   "ms": 7802,
   "boca": "1111011101111000000111100110111000011011110011101100001110111101111011110000000111010110101111011101101101111011110000000000001110111101000000111101110111100"
  },
  "Ruego silencio a la muy noble corte, súbditos con cita y sin ella y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_muy_cd2a.m4a",
   "ms": 4505,
   "boca": "0111101111010111101111011101110110000011101111001100111101111011100111101010111101100111100"
  },
  "Pido, por favor, atención a la corte, por orden de antigüedad, ciudadanos con formulario y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_b4a1.m4a",
   "ms": 7105,
   "boca": "11110000000111011110000110110011110001100000000001111011110011010110000000000111101111011101111011110111101111011110011110111011110111000101000"
  },
  "Suplico atención a toda la corte y sus goblins, súbditos que han madrugado y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_toda_la_716a.m4a",
   "ms": 5178,
   "boca": "01101101111000111101111001110111100111000000001110101110111101111011110111101011101101111011110110011100"
  },
  "Ruego silencio a la muy noble corte, súbditos con cita y sin ella y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_muy_23f8.m4a",
   "ms": 5689,
   "boca": "111101111011011110111101110111011000000111011110011001111010111101101011011000000001111011101100000011110110111100"
  },
  "Exijo atención a toda la corte que esté despierta, orcos y aldeanos por igual y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_toda_la_e4c7.m4a",
   "ms": 5944,
   "boca": "10111011011001111011110011110110011110011001100000000111101111011110110111101111011110111101111011110011110111100011100"
  },
  "Reclamo atención a toda la corte, súbditos y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_d960.m4a",
   "ms": 3738,
   "boca": "011011110111100111101111001110100000001110111101110111101111011110100011100"
  },
  "Solicito atención a la corte, sentada o de pie, ciudadanos vivos y muertos y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_corte_ca0f.m4a",
   "ms": 5596,
   "boca": "0111101101101100111100111011100000111101111011011100000000111101111011110111100110111101011110111101111010011100"
  },
  "Reclamo atención a la corte y a su Reina, ciudadanos del reino y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_2ff1.m4a",
   "ms": 5271,
   "boca": "0110111101111011110001111011110111101000000011110111011011110000111101111011010011110111010111101100111000"
  },
  "Pido atención a la corte, por orden de antigüedad, ciudadanos vivos y muertos y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_756f.m4a",
   "ms": 6176,
   "boca": "1111011101111010111010000000111101111001011110000000011110111101111011110011110111101111011110110111100000000011110111100100"
  },
  "Solicito atención a la muy noble corte, ciudadanos del reino y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_muy_4515.m4a",
   "ms": 4667,
   "boca": "0111101111001100111101011110110111001000000011110111101111011000011110111101000111101100110100"
  },
  "Pido, por favor, atención a toda la corte, plebe en general y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_c20b.m4a",
   "ms": 4923,
   "boca": "111100000001110111100001101110111101111000111010000000011110101111011110111100111101111011100111100"
  },
  "Imploro atención a la corte, sentada o de pie, súbditos de todas las razas y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_dd5a.m4a",
   "ms": 5689,
   "boca": "111101111011011110101111000000001110111101101111000000011101111010111101101110110111100101111011010001111010011100"
  },
  "Pido atención, sin empujar, a la corte y a su Reina, ciudadanos de la cola y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_3b99.m4a",
   "ms": 5271,
   "boca": "1111011001111000000111100110111000111101111011110111101000000011110111101110111100101111010111101110111100"
  },
  "Solicito atención a toda la corte y sus goblins, ciudadanos con formulario y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_toda_la_9e5f.m4a",
   "ms": 5387,
   "boca": "011110111101110011110111100111101111001001000000001111011110111011110111101111011110111011110011110110011100"
  },
  "Reclamo atención a la corte entera, ciudadanos del reino y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_4311.m4a",
   "ms": 4226,
   "boca": "0111101111011001111001111010011100000000111101111011110111011110111100111101110011100"
  },
  "Ruego silencio a toda la corte, incluido el verdugo, ciudadanos con formulario y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_toda_la_f9b6.m4a",
   "ms": 5944,
   "boca": "01111011110101110111101011100100001110111101111011110000000000111101111011101111011110111101101111011110011110110010100"
  },
  "Pido atención, sin empujar, a la ilustrísima corte, orcos y aldeanos por igual y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_cf93.m4a",
   "ms": 5642,
   "boca": "11110110011110000001111001101110000111101101111011110001000001110111101111011001110111101011011110111101110011100"
  },
  "Pido silencio a toda la corte, incluido el verdugo, ciudadanos con formulario y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_a96d.m4a",
   "ms": 6664,
   "boca": "11110111100111011110011110100000111011110111101111000000111101111001110111101111010101101100000000011100111010000000000011110110111100"
  },
  "Pido atención, con sello y por duplicado, a la corte, sentada o de pie, ciudadanos y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_a1bf.m4a",
   "ms": 6827,
   "boca": "11110110011110000000111101111001111011011110000000111101110100000011110111100101110000000000001111011110111101011110111010011110110011100"
  },
  "Pido silencio a toda la corte, incluido el verdugo, ciudadanos del reino y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_9a95.m4a",
   "ms": 6060,
   "boca": "11110111100111011110011100100001110011110111101111000000011110111101111011000101111010111101110111100000000011110111100100"
  },
  "Ruego atención a la muy noble corte, ciudadanos y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_muy_2f30.m4a",
   "ms": 3994,
   "boca": "01111010111011110101111011011100000000001111011100111100011110111101111000011100"
  },
  "Pido silencio a toda la corte, incluido el verdugo, ciudadanos de la cola y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_b2d6.m4a",
   "ms": 6386,
   "boca": "11110111100111011110011100100000111011110111101111000000011110111101110111100101111010111101110111100000000000111101111001111000"
  },
  "Reclamo atención a la corte y al músico, que no escucha, súbditos que han madrugado y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_04f5.m4a",
   "ms": 6386,
   "boca": "01111011110110111101011101111011110010000000111100111101000000111011110011110111101111011110111101111011110000000001111011100000"
  },
  "Pido atención a toda la corte, incluido el verdugo, ciudadanos de la cola y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_f093.m4a",
   "ms": 6014,
   "boca": "1111011101111011110101110100000111011110111101101000000000001111011110111011110011110111101010011110111011110111000110000"
  },
  "Pido atención, con sello y por duplicado, a la muy noble corte, súbditos de todas las razas y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_6f37.m4a",
   "ms": 7314,
   "boca": "111101100111000000011110111100111101101111000000111101111011011100100000000001110111101101111011110011110111101111011110111011110000001111011100000"
  },
  "Pido un minuto de atención a la corte y a su Reina, súbditos y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_607d.m4a",
   "ms": 4899,
   "boca": "11110111101111011001111000111101111011110100000111011110111101111011110111101111011010111100011100"
  },
  "Pido atención a toda la corte, súbditos de todas las razas y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_3d69.m4a",
   "ms": 4435,
   "boca": "11110111011110111101011101100000011101111010111101111011100111101111011110101111010011100"
  },
  "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, ciudadanos vivos y muertos y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_d86e.m4a",
   "ms": 6827,
   "boca": "11110111011110000000111101111001111001111011000000011011110011101111001110000000000000011110111101111011110011110111101111011110110110100"
  },
  "Pido silencio a toda la corte, súbditos de todas las razas y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_c631.m4a",
   "ms": 5550,
   "boca": "111101111001110011110011100100000011101111011110111101110111101111011010111101110111100000000111101111001101100"
  },
  "Imploro atención a toda la corte y sus goblins, súbditos y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_toda_la_612a.m4a",
   "ms": 4714,
   "boca": "11110111101001111011110011101111011000000000111011011110111101111011011110111010111101100111100"
  },
  "Pido un minuto de atención a la muy noble corte, súbditos con cita y sin ella y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_aba4.m4a",
   "ms": 6246,
   "boca": "11110111100111101101111011110111101110010000001110111100110010111101111010010111101111011110011110000000000111101111001111000"
  },
  "Pido silencio a toda la corte que esté despierta, súbditos que han madrugado y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_0845.m4a",
   "ms": 4899,
   "boca": "11110111100111011110011101111001111001110110000001110111100111101111011110011110111101111010011110"
  },
  "Pido atención a la corte y al músico, que no escucha, súbditos y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_1b7b.m4a",
   "ms": 5457,
   "boca": "11110111011110101110111101111001110000001111000110110000001110111101111011110111101110111100000011110111000000"
  },
  "Pido silencio a la corte, por orden de antigüedad, súbditos que han madrugado y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_d2b3.m4a",
   "ms": 5178,
   "boca": "11110111100111101110110000001111011110111101111000000111101110111101111011101111011110111101111010011100"
  },
  "Pido atención, sin empujar, a la corte entera, ciudadanos vivos y muertos y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_c0d6.m4a",
   "ms": 5596,
   "boca": "1111011101111000000111100111101000111101101110111100000000111101111011110111100110111101111011110011110110011100"
  },
  "Ruego silencio a toda la corte y sus goblins, ciudadanos y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_toda_la_9f5d.m4a",
   "ms": 4156,
   "boca": "111101111011011110111100111101111011010000000011110111101110111101111011110100111000"
  },
  "Imploro atención a la ilustrísima corte, plebe en general y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_ilustrisima_ebba.m4a",
   "ms": 5155,
   "boca": "11110111101100111101111011110100111010000000111101011110111100111101111011110011110000000111100011001100"
  },
  "Pido atención a toda la corte, ciudadanos del reino y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_b989.m4a",
   "ms": 4435,
   "boca": "11110111011110111100011101100000001111011101111011100111101110011001101111011110110011100"
  },
  "Solicito atención a toda la corte y sus goblins, súbditos con cita y sin ella y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_toda_la_9c7b.m4a",
   "ms": 5294,
   "boca": "0111101111011101111001111001111011100110100000001111010110111011011110111100011110111101111001111010011100"
  },
  "Imploro atención a la corte y al músico, que no escucha, ciudadanos y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_331c.m4a",
   "ms": 5155,
   "boca": "11101111011101111010111101110111100110000001111000110111000000011110111100111101111011000111101100111000"
  },
  "Pido atención, sin empujar, a toda la corte, incluido el verdugo, súbditos y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_1738.m4a",
   "ms": 5689,
   "boca": "111101110111100000011110011011100001101111001110110000110111101111011110000000111101111011101111011110111100011100"
  },
  "Pido atención, con sello y por duplicado, a la ilustrísima corte, ciudadanos con formulario y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_3f03.m4a",
   "ms": 7779,
   "boca": "111101110011100000001111011110001111001011110000001111011101111011011101000000001111011110111011110111101100111101000000000001111011101100000011110110011100"
  },
  "Exijo atención a la corte y a su Reina, ciudadanos y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_7b88.m4a",
   "ms": 4551,
   "boca": "10111101011001111001110111101111011110000000111101111011110111100111011011110111101100111100"
  },
  "Pido, por favor, atención a la corte en pleno, orcos y aldeanos por igual y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_a79f.m4a",
   "ms": 5410,
   "boca": "1111000000001101111000001111001111010111101001111000000111011110111101110111101111001111011110111101100111000"
  },
  "Pido atención a la corte y al músico, que no escucha, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_d60f.m4a",
   "ms": 6780,
   "boca": "1111011101111010111011110111100110000001111010110111000000001111011101110111101111011101111010111101110011110000000001111011110101011000"
  },
  "Pido, por favor, atención a la corte y a su Reina, súbditos y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_a7ec.m4a",
   "ms": 5224,
   "boca": "111100000001111011110001101110111100111011110111101100000011100101111011110110011001101111001111010011100"
  },
  "Solicito atención a la muy noble corte, ciudadanos con formulario y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_muy_f32a.m4a",
   "ms": 4876,
   "boca": "01111011011011001111011110111101110010000001111011110011001111011110011110011110111101111000011100"
  },
  "Pido atención a toda la corte que esté despierta, ciudadanos vivos y muertos y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_52fe.m4a",
   "ms": 6339,
   "boca": "1111011101111011110101110101101111001110010000000111101111011110111101011110111101111011110110111100000000000111101111001111000"
  },
  "Pido un minuto de atención a la ilustrísima corte, súbditos con cita y sin ella y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_52a8.m4a",
   "ms": 5062,
   "boca": "111101111001111011011110111100111101001101110000011101111001110111101111011100101111011110111100111100"
  },
  "Imploro atención a la corte y al músico, que no escucha, súbditos de todas las razas y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_d7c5.m4a",
   "ms": 6618,
   "boca": "1111011110110111101011110110011110110000001111010110111000001111011110101111011110011011110101101011110110111100000000011110111000000"
  },
  "Pido, por favor, atención a la corte entera, orcos y aldeanos por igual y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_9c6c.m4a",
   "ms": 5271,
   "boca": "1111000000001101111000001101100111100111011001111000001111011110111101101111011110101111011110111100111100"
  },
  "Pido un minuto de atención a la muy noble corte, súbditos de todas las razas y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_4f03.m4a",
   "ms": 5503,
   "boca": "111101111011110110011110111101111011000000000000111101011110111101111001111011110110011001101111011110110111000"
  },
  "Imploro atención a la corte en pleno, súbditos y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_0a61.m4a",
   "ms": 4528,
   "boca": "1111011110110111101011110101111000000011110111101111011110111101111001011110101111000111100"
  },
  "Reclamo atención a la corte y a su Reina, ciudadanos y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_c56e.m4a",
   "ms": 4342,
   "boca": "011011110111100111100111101110111101111000000011110111101111011110111101111011110011100"
  },
  "Pido un minuto de atención a toda la corte, incluido el verdugo, orcos y aldeanos por igual y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_feb7.m4a",
   "ms": 6850,
   "boca": "11110111100111101001111011110101110100000111011110111001101000000001111011110111101100111011110111101111011110111011110000000111101100000"
  },
  "Imploro atención a la ilustrísima corte, súbditos y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_ilustrisima_8623.m4a",
   "ms": 4551,
   "boca": "11110111011101111011110111101101100100000011110110111101111011110011110111010111101100111100"
  },
  "Pido un minuto de atención a toda la corte y sus goblins, ciudadanos de la cola y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_ef7a.m4a",
   "ms": 5062,
   "boca": "111101111001111011011110011110011101111001101000000000111101111011001111001110110111101111011110111100"
  },
  "Solicito atención a la corte, sentada o de pie, súbditos con cita y sin ella y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_corte_db44.m4a",
   "ms": 5642,
   "boca": "01111011110011011110101110110000001110111101101110000000111011110011001111011110111001111011110111101111011011110"
  },
  "Pido un minuto de atención a toda la corte, incluido el verdugo, súbditos que han madrugado y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_42c7.m4a",
   "ms": 5875,
   "boca": "1111011110011110110111101111010111010000011101111011100110100000000011110111100111101111011110011110111101111000111100"
  },
  "Pido atención a la corte y a su Reina, súbditos de todas las razas y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_9eb6.m4a",
   "ms": 4528,
   "boca": "1111011101111010111011101111011110000001101101111011110110111101111001111011001111010011100"
  },
  "Pido atención, sin empujar, a la ilustrísima corte, súbditos y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_506d.m4a",
   "ms": 5991,
   "boca": "111100110111100000001111011011110001111011001111010110110000001111011110111101111010000001111011101100000011110110111100"
  },
  "Suplico atención a la muy noble corte, súbditos con cita y sin ella y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_muy_e1b1.m4a",
   "ms": 6060,
   "boca": "01101101111010011110111101110111001000000111101111011101101111011101110111101111011110100111100000000001111011110111011000"
  },
  "Pido silencio a la corte en pleno, ciudadanos vivos y muertos y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_db02.m4a",
   "ms": 5039,
   "boca": "11110111101111001101100111100000000111101111011110111101010111101111011101100111101011110111100011100"
  },
  "Imploro atención a toda la corte que esté despierta, súbditos que han madrugado y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_toda_la_ee0b.m4a",
   "ms": 4969,
   "boca": "1111011110100111101111001110101101111001110010000000110110110111101111011101011110111101111000010100"
  },
  "Pido silencio a toda la corte y sus goblins, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_4415.m4a",
   "ms": 6037,
   "boca": "1111011110011101111010111101110010100000000011110111101110111101111011110111101011110110011100000000000111101111001111000"
  },
  "Pido atención, sin empujar, a toda la corte, incluido el verdugo, súbditos y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_04f5.m4a",
   "ms": 5782,
   "boca": "11110111011110000000111100101111000110111100011011000011110111101111011100000111101110111101111011110011110110011100"
  },
  "Ruego silencio a toda la corte, plebe en general y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_toda_la_46b7.m4a",
   "ms": 4017,
   "boca": "011110111101011101111001110010000000111101101111011110111101111010111101110011100"
  },
  "Pido silencio a la corte en pleno, súbditos de todas las razas y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_4a12.m4a",
   "ms": 4412,
   "boca": "11110111100111101111011011110000000011101111011011110111100111101011110111101111010111100"
  },
  "Reclamo atención a toda la corte, incluido el verdugo, súbditos y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_5e4e.m4a",
   "ms": 4992,
   "boca": "0110111101111011110111101011101100001110111101111011110000000111011110111101111011110111011110111100"
  },
  "Pido silencio a la corte y a su Reina, plebe en general y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_4862.m4a",
   "ms": 4969,
   "boca": "1111011110011110111011110111101100000000111101001111011110011110101111011011110000000011110011000100"
  },
  "Solicito atención a toda la corte y sus goblins, súbditos que han madrugado y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_solicito_atencion_a_toda_la_44cd.m4a",
   "ms": 5851,
   "boca": "0111101111011100111101111001110111100100000000000111100111011110111101110111101111011110110111100000000011110111000000"
  },
  "Pido silencio a la corte, sentada o de pie, plebe en general y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_9b48.m4a",
   "ms": 4644,
   "boca": "111101111001111011101100000001110111101101110000000011110110111101111011110111101111010011100"
  },
  "Pido atención a la corte y al músico, que no escucha, ciudadanos del reino y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_de3d.m4a",
   "ms": 6176,
   "boca": "1111011101111010111011110111100100000001111010111011000000011110111011110111001111011110101111010111100000000011110111100100"
  },
  "Pido atención, con sello y por duplicado, a toda la corte, ciudadanos y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_859f.m4a",
   "ms": 5410,
   "boca": "1111011101111000000011110111100110101101111000000110011110011101100000001111011110111101110110111101100111100"
  },
  "Imploro atención a toda la corte que esté despierta, ciudadanos vivos y muertos y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_imploro_atencion_a_toda_la_65a8.m4a",
   "ms": 6455,
   "boca": "1111011101110111101111000110110100111100111011000000011110111101111011110011110111101111011110110111100000000001111011110111011000"
  },
  "Solicito atención a la ilustrísima corte, súbditos y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_ilustrisima_e330.m4a",
   "ms": 4389,
   "boca": "0111101111001100111101111001111010111011000000111101111011110111101111011110111100011100"
  },
  "Ruego atención a toda la corte y sus goblins, ciudadanos de la cola y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_toda_la_f0c2.m4a",
   "ms": 4714,
   "boca": "01111010111011110111101011101111001101000000000111101110111101111001110110111101111011110111100"
  },
  "Suplico atención a la ilustrísima corte, ciudadanos vivos y muertos y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_ilustrisima_e8f2.m4a",
   "ms": 4760,
   "boca": "011011110111101111011110011110100110110000000111101111011110111100110111101111011110111100111100"
  },
  "Pido atención a toda la corte que esté despierta, ciudadanos y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_3a18.m4a",
   "ms": 4807,
   "boca": "1111011101111011110101111001101111000110011000000011110111101111011110111011011110111101100110000"
  },
  "Pido atención, sin empujar, a la corte y al músico, que no escucha, súbditos de todas las razas y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_8954.m4a",
   "ms": 6943,
   "boca": "1111011101110000000111101101111000111001101111011110011000000011110101100110000000001111011110011110111100110111101111011110011110110011100"
  },
  "Pido un minuto de atención a la corte, por orden de antigüedad, ciudadanos con formulario y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_45d1.m4a",
   "ms": 6548,
   "boca": "11110111100111101001111000110000000001111011110001011110000000000001111011110110111101111011110111101111001111011101111011110011000"
  },
  "Suplico atención a la corte en pleno, súbditos que han madrugado y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_042e.m4a",
   "ms": 4412,
   "boca": "01101101101110111101011011101111000000001110111100111101111011101011110111101111000111000"
  },
  "Pido silencio a la corte entera, súbditos con cita y sin ella y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_c8a0.m4a",
   "ms": 5224,
   "boca": "111101111001111011110110111100000011101111011101101111011110110111101111011110110111100000001111011100000"
  },
  "Pido un minuto de atención a toda la corte, ciudadanos con formulario y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_68e8.m4a",
   "ms": 5991,
   "boca": "111101111001111011001111011110011100100000001111011110111011110111101011110111101111010011110000000001111011110111011000"
  },
  "Suplico atención a la corte y al músico, que no escucha, orcos y aldeanos por igual y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_e2a7.m4a",
   "ms": 5642,
   "boca": "01101111011110111101011101111011110011000000111101011011000001110111101111011001111011110011110111101111010110100"
  },
  "Pido un minuto de atención a toda la corte que esté despierta, plebe en general y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_d62c.m4a",
   "ms": 5108,
   "boca": "1111011110011110110011110111100111011010011110011001000000011110100111101111010011110111101111000111000"
  },
  "Reclamo atención a la corte y al músico, que no escucha, súbditos con cita y sin ella y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_a658.m4a",
   "ms": 6060,
   "boca": "01111011110110011110011101111011110011000000111101011001100000000111011110011101111011110111101110111101111011110100111100"
  },
  "Ruego silencio a toda la corte que esté despierta, ciudadanos con formulario y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_ruego_silencio_a_toda_la_8df1.m4a",
   "ms": 6176,
   "boca": "0111101111010111011110101110110100111100111011000000011110111101110111101111001101111011110111101111000000000011110011100100"
  },
  "Solicito atención a la ilustrísima corte, súbditos de todas las razas y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_ilustrisima_8f59.m4a",
   "ms": 5224,
   "boca": "011110110110111011110111100111101011100100000011110101111011110111100111101111010111101010111101110011100"
  },
  "Ruego silencio a la muy noble corte, ciudadanos vivos y muertos y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_muy_c8da.m4a",
   "ms": 4481,
   "boca": "011110111101011110011110110111001000000011110111101111011110111011110111101111011110011100"
  },
  "Imploro atención a la corte, sentada o de pie, ciudadanos con formulario y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_341b.m4a",
   "ms": 5782,
   "boca": "11110111011101111000110110000001110111101001100000000000111101111011101111011110111101111001101100111101111010011000"
  },
  "Ruego silencio a la corte en pleno, súbditos que han madrugado y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_corte_3c88.m4a",
   "ms": 4899,
   "boca": "11110111101101111011110101111000000011101011001111011110111101111011110101111011101011110110011100"
  },
  "Pido atención a toda la corte, incluido el verdugo, ciudadanos vivos y muertos y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_24d0.m4a",
   "ms": 5526,
   "boca": "111101110111101111001110110000011101111011110111100000001111011110111101111010100111100011110111100111000110000"
  },
  "Pido atención, sin empujar, a la corte entera, ciudadanos del reino y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_3d77.m4a",
   "ms": 5341,
   "boca": "11110111011110000000111101101110001111011110111101000000001111011110111101110011110111101111011110100011110"
  },
  "Reclamo atención a toda la corte que esté despierta, súbditos que han madrugado y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_41bc.m4a",
   "ms": 5085,
   "boca": "011011110111101111011110101111001001111001110110000001110111100111101111011110011110111101111010011100"
  },
  "Exijo atención a la corte, sentada o de pie, plebe en general y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_dfeb.m4a",
   "ms": 5735,
   "boca": "1011101111010111100111001000000011101111011011100000001111011011110111101011110111101111011110000000011110001100100"
  },
  "Solicito atención a toda la corte, súbditos con cita y sin ella y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_toda_la_3672.m4a",
   "ms": 4830,
   "boca": "0111101111001100111101111001110100000001110111100111011110111101110011110111101010111101100011100"
  },
  "Pido, por favor, atención a toda la corte y sus goblins, ciudadanos de la cola y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_b1bc.m4a",
   "ms": 5317,
   "boca": "11110000000110111100000110110011110111100111011011011010000000001111011101110111100111101111011110110111000"
  },
  "Pido atención a la muy noble corte, ciudadanos y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_la_muy_45e7.m4a",
   "ms": 3808,
   "boca": "11110111011110111101111011100100000001111011101111010110111101111011100110000"
  },
  "Pido atención, sin empujar, a la corte entera, ciudadanos con formulario y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_bd47.m4a",
   "ms": 5619,
   "boca": "11110111011110000001111001111010001111011110111101000000001111011110111011110111101111011110111101111011100111100"
  },
  "Pido, por favor, atención a la muy noble corte, orcos y aldeanos por igual y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_1542.m4a",
   "ms": 5224,
   "boca": "111100000001111011110000111100111101111011110111001000011101111011110100011101111011110111101111000010100"
  },
  "Reclamo atención a toda la corte y sus goblins, plebe en general y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_83e8.m4a",
   "ms": 4574,
   "boca": "11101111001110111101111010110111100110000000000011110101111011110111101111010101111000111100"
  },
  "Pido silencio a la corte, sentada o de pie, ciudadanos de la cola y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_1162.m4a",
   "ms": 5503,
   "boca": "111101111011110011101100000011110111101011100000001111011110111011110011110111101110011110110110111101100111000"
  },
  "Pido, por favor, atención a la muy noble corte, ciudadanos vivos y muertos y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_2018.m4a",
   "ms": 6734,
   "boca": "111100000001101111000001111000111101111011100111010000000011110111101111011110001011110101100000000011110111011000000000011110111011100"
  },
  "Suplico atención a toda la corte, incluido el verdugo, ciudadanos del reino y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_toda_la_da55.m4a",
   "ms": 5224,
   "boca": "011011011011001111011110001110110000111011110111101111000000001111011101111011100111101110111101110111100"
  },
  "Pido atención, sin empujar, a la corte y a su Reina, plebe en general y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_73b4.m4a",
   "ms": 5224,
   "boca": "111101110111100000011110111011100001111011011110111101100000001111011011110111100111101111011110110011100"
  },
  "Pido silencio a toda la corte, súbditos de todas las razas y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_2f78.m4a",
   "ms": 5271,
   "boca": "1111011110011101111000111011000000111011110101111011110101111011011110111101111011110000000011110011000100"
  },
  "Exijo atención a la corte en pleno, ciudadanos con formulario y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_44c4.m4a",
   "ms": 4598,
   "boca": "10111011011001111010111101001111000000001111011110111011110111101111011110111101111010011100"
  },
  "Pido atención, con sello y por duplicado, a toda la corte y sus goblins, súbditos que han madrugado y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_1aa3.m4a",
   "ms": 7709,
   "boca": "11110111011100000000111101111011101011110110000000100111100111011110011000000000011101111001111011110111001110111000000000001111011101100000011110110111100"
  },
  "Suplico atención a la corte y a su Reina, ciudadanos del reino y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_10bc.m4a",
   "ms": 4621,
   "boca": "011011011110100111100011110110111101111000000011110111101111011100011011110111101111000111100"
  },
  "Ruego silencio a la corte entera, orcos y aldeanos por igual y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_corte_38f9.m4a",
   "ms": 4528,
   "boca": "1111011110110111101110111011110000001110111101111011101111011110110111011110111101100111100"
  },
  "Imploro atención a la muy noble corte, ciudadanos y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_muy_1c6e.m4a",
   "ms": 4598,
   "boca": "11110111101100111101111011110111010000000111101110011110111101101101111011101011110110011100"
  },
  "Ruego atención a toda la corte, incluido el verdugo, súbditos con cita y sin ella y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_ruego_atencion_a_toda_la_7785.m4a",
   "ms": 6525,
   "boca": "01111011110011110111100111010000011101111011110110100000011101111001100111100111101000001111011110111001111000000000001111011110100"
  },
  "Pido, por favor, atención a la muy noble corte, plebe en general y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_bec4.m4a",
   "ms": 5294,
   "boca": "1111000000001101111000011110101111011110111101100100000000111101001111011110110101111011110111101110011100"
  },
  "Suplico atención a la corte y a su Reina, ciudadanos y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_a99d.m4a",
   "ms": 4296,
   "boca": "01101101101110111101011101111011110111000000011110111100111101111011010111101110011100"
  },
  "Pido silencio a toda la corte y sus goblins, orcos y aldeanos por igual y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_9318.m4a",
   "ms": 4690,
   "boca": "1111011110011101111001110111100110100000000111011110111101101111011110111100100111101110011100"
  },
  "Pido atención, con sello y por duplicado, a la corte en pleno, súbditos de todas las razas y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_2b64.m4a",
   "ms": 6571,
   "boca": "111101100111000000001111011110011010110110100000011110111011101111000000000001110111101111011110111101111001111011110111101100111100"
  },
  "Solicito atención a toda la corte que esté despierta, ciudadanos con formulario y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_toda_la_06e5.m4a",
   "ms": 5619,
   "boca": "01111011011011001111011110100111100110111100011001100000001111011110111011110111101111011110111101111011100110100"
  },
  "Pido un minuto de atención a la corte y a su Reina, orcos y aldeanos por igual y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_b27d.m4a",
   "ms": 4899,
   "boca": "11110111100111101101111010111010111101111010000111011110111101100111101111011110001011110110011100"
  },
  "Pido, por favor, atención a la muy noble corte, ciudadanos con formulario y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_8081.m4a",
   "ms": 6618,
   "boca": "1111000000011011110000011110001111011110111001110100000001111011110110111101111011110101101000000111101110010000000000011110110111100"
  },
  "Pido un minuto de atención a la corte, por orden de antigüedad, ciudadanos y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_52af.m4a",
   "ms": 5898,
   "boca": "1111011110011110110111101011100000000011110111100111101100000001111011110111011110111101110011100000000001111001110010"
  },
  "Pido atención, con sello y por duplicado, a la corte y a su Reina, súbditos con cita y sin ella y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_4052.m4a",
   "ms": 6827,
   "boca": "11110110011100000000111101111001101011011011000001111011101111011110111000000000111101011011101111011110111101111011011110111101110111100"
  },
  "Solicito atención a la corte en pleno, orcos y aldeanos por igual y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_corte_1469.m4a",
   "ms": 4737,
   "boca": "01111011011011001111010111101001111000000011101111011110110011101111010111101111011110100011100"
  },
  "Reclamo atención a toda la corte, súbditos de todas las razas y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_8457.m4a",
   "ms": 5108,
   "boca": "0110111101111001111011110111001000000111010111101111011110011110111101111001111011110010111101100111100"
  },
  "Pido silencio a la corte entera, ciudadanos con formulario y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_bdad.m4a",
   "ms": 4365,
   "boca": "1111011110011110011011001111000000001111011110011011110111101111011110111101111010111100"
  },
  "Pido, por favor, atención a toda la corte y sus goblins, ciudadanos vivos y muertos y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_4bfc.m4a",
   "ms": 6432,
   "boca": "111100000001101111000001111000111101111001110110101100000000000000001111011110111101111001111011110111011101101111011110110111100"
  },
  "Pido atención, sin empujar, a la corte y a su Reina, plebe en general y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_c066.m4a",
   "ms": 5875,
   "boca": "1111011101110000000111100100111000111101111011110111100000000001111010111101111011110111101011110111011110111100111100"
  },
  "Ruego silencio a la corte en pleno, orcos y aldeanos por igual y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_corte_32ef.m4a",
   "ms": 4389,
   "boca": "0111101111010111100110111011110000000111011110111101110111101111011110011011110110011100"
  },
  "Pido atención a la ilustrísima corte, ciudadanos del reino y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_la_ilustrisima_bd93.m4a",
   "ms": 4319,
   "boca": "111101110111101111001111010011101000000011110111101111011100011110111101111011100111100"
  },
  "Pido silencio a la corte, por orden de antigüedad, ciudadanos de la cola y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_433e.m4a",
   "ms": 5851,
   "boca": "1111011110011110111000000000111101111001101111000000000001111011110111011110011110111101010011110111101111011000110000"
  },
  "Pido atención, sin empujar, a la muy noble corte, ciudadanos y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_c0e2.m4a",
   "ms": 5271,
   "boca": "1111011101111000000111101101110000111101111010111011000000011110111101111011110011011001111001111010110100"
  },
  "Imploro atención a toda la corte y sus goblins, ciudadanos con formulario y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_toda_la_63d0.m4a",
   "ms": 4853,
   "boca": "11110111101101111011110101110111100110100000000111101111011101111011110011110111101011110100111100"
  },
  "Exijo atención a toda la corte, plebe en general y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_toda_la_9e94.m4a",
   "ms": 3971,
   "boca": "10111011110001111011110011001000000011110110111101111011011110111101111000011100"
  },
  "Suplico atención a toda la corte, incluido el verdugo, ciudadanos de la cola y mi muy malvado Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_toda_la_a711.m4a",
   "ms": 5480,
   "boca": "01101101101110111101111000110010000011101111011110111100000001111011110111011110001111011110010111101110111100"
  },
  "Solicito atención a la corte y al músico, que no escucha, orcos y aldeanos por igual y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_la_corte_be19.m4a",
   "ms": 5968,
   "boca": "011110110110110011110001101111011110011000000011110101100100000000111101111011110110011110111100111101111011110110111100"
  },
  "Exijo atención a la ilustrísima corte, ciudadanos de la cola y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_ilustrisima_1edb.m4a",
   "ms": 4342,
   "boca": "101110110110011110111100111101011101100000011110111101110111101101111011110111100011100"
  },
  "Ruego silencio a toda la corte y sus goblins, ciudadanos y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_ruego_silencio_a_toda_la_0f0c.m4a",
   "ms": 5248,
   "boca": "111101111011011101111000110111100110100000000111101111011110101101011110111011110000000011110111100101100"
  },
  "Pido atención a toda la corte, súbditos con cita y sin ella y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_a1c6.m4a",
   "ms": 4760,
   "boca": "111101110111101111001110110000011100101101110110111101111010111101110111011011110111101100111000"
  },
  "Ruego silencio a la corte, sentada o de pie, súbditos y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_corte_3986.m4a",
   "ms": 4783,
   "boca": "111101111011011110111001000000111101111011011100000000111100111101111010111101111011110110011110"
  },
  "Pido atención, con sello y por duplicado, a la corte y al músico, que no escucha, súbditos de todas las razas y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_f777.m4a",
   "ms": 8243,
   "boca": "111101110111000000001111011110111100101111000000111101111011101111001100000001111000110110000000000111101111010111101111001011110111101110111101111001111011110011100"
  },
  "Pido silencio a la muy noble corte, orcos y aldeanos por igual y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_muy_9ae7.m4a",
   "ms": 4296,
   "boca": "11110111100111101111011101110010000011011110111101100111101111010101111011110100011100"
  },
  "Pido atención, con sello y por duplicado, a toda la corte que esté despierta, súbditos y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_0c20.m4a",
   "ms": 6200,
   "boca": "1111011001110000000011110111101101011011010000001110111100011010110111100011001100000000011110101111011110111101111010011100"
  },
  "Ruego atención a toda la corte, ciudadanos con formulario y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_toda_la_eda5.m4a",
   "ms": 4365,
   "boca": "0111101011001111011110101110100000001111011110011011110111101111011110111101111000111000"
  },
  "Imploro atención a la corte y al músico, que no escucha, plebe en general y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_6e1c.m4a",
   "ms": 5132,
   "boca": "1111011110110111101011110111011110011000000111101011011100000001111010111101111011110111001111010011100"
  },
  "Exijo atención a toda la corte que esté despierta, súbditos de todas las razas y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_toda_la_533f.m4a",
   "ms": 5689,
   "boca": "101110110111011110111100111101100111100110011000000000011110111101011110111100111101111001111011010111101110011100"
  },
  "Pido silencio a la corte y a su Reina, ciudadanos con formulario y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_db1f.m4a",
   "ms": 5410,
   "boca": "1111011110011110111101111011110110000000111101111011101111011110111101111010011110110011100000001111011100000"
  },
  "Reclamo atención a la corte entera, ciudadanos vivos y muertos y mi terrible Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_5d6b.m4a",
   "ms": 4528,
   "boca": "0110111101111001111001110110111100000000111101111011110111101010111101111011110111100011100"
  },
  "Solicito atención a toda la corte que esté despierta, ciudadanos y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_solicito_atencion_a_toda_la_9e5a.m4a",
   "ms": 5155,
   "boca": "01111011011110001111011110001101101001111001110010000000011110111101111011110110011011110111101100111000"
  },
  "Suplico atención a toda la corte y sus goblins, orcos y aldeanos por igual y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_toda_la_4123.m4a",
   "ms": 5062,
   "boca": "011011011110101111001111001110110110110000000000111011110111101100111011110101111011110111101100111100"
  },
  "Pido un minuto de atención a la ilustrísima corte, plebe en general y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_e61d.m4a",
   "ms": 4644,
   "boca": "111101111001111010011110111100111101011101000000011110100111101111011110111101001111000011100"
  },
  "Reclamo atención a la corte, por orden de antigüedad, ciudadanos con formulario y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_26f7.m4a",
   "ms": 6362,
   "boca": "01111011110110011110011100000000011110111101010111100000001111011110111011110111101111011110111101110111100000000011110111000000"
  },
  "Exijo atención a toda la corte, incluido el verdugo, súbditos y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_toda_la_74ee.m4a",
   "ms": 4853,
   "boca": "10111101111001111011110011101100001110111101111011110000001111010101111010011110111101111000111000"
  },
  "Pido atención, sin empujar, a toda la corte que esté despierta, súbditos con cita y sin ella y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_ff48.m4a",
   "ms": 6339,
   "boca": "1111011101111000000111100101111000011011110011110110011110011101100000000001111011110111011110111101111011110111101111010011110"
  },
  "Ruego silencio a la corte, sentada o de pie, ciudadanos con formulario y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_corte_05b4.m4a",
   "ms": 6223,
   "boca": "01111011110101111001110110000011110111101101110000000111101111011101111011110011101111011110111100111100000000001111011110110"
  },
  "Imploro atención a la corte, por orden de antigüedad, ciudadanos del reino y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_la_corte_0323.m4a",
   "ms": 5039,
   "boca": "11110111101100111100111001000000111101111001101111000000011110111101111011100011110111011110100011100"
  },
  "Pido atención, sin empujar, a toda la corte y sus goblins, súbditos con cita y sin ella y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_0730.m4a",
   "ms": 6316,
   "boca": "1111011101110000000111100101111000011011110011101111001000000000000001111011110111001111011110111101111011110111101111000111100"
  },
  "Pido atención, con sello y por duplicado, a la muy noble corte, ciudadanos y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_37d7.m4a",
   "ms": 6896,
   "boca": "111101100111000000001111011110011110101110100000111101111011011110100000000111101110111101101111011110110111100000000000111101111001011000"
  },
  "Pido silencio a toda la corte y sus goblins, súbditos con cita y sin ella y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_da7e.m4a",
   "ms": 5062,
   "boca": "111101111001110111100111011110110110000000111011110011101111011110011110111101111011110111101110111100"
  },
  "Exijo atención a la corte y a su Reina, plebe en general y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_4bbf.m4a",
   "ms": 4342,
   "boca": "101110111101011110101111011110111101100000011110110111101111011110011110111101110011110"
  },
  "Reclamo atención a toda la corte, incluido el verdugo, orcos y aldeanos por igual y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_toda_la_5094.m4a",
   "ms": 5759,
   "boca": "01101111011110011110111100110001000011101111010110110000000000111011110111101100111101111011110111101111011000111000"
  },
  "Pido atención a la corte, sentada o de pie, ciudadanos y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_la_corte_24ab.m4a",
   "ms": 4574,
   "boca": "11110111011110101110110000001111011110101111000000011110111101111011110111100101111000011100"
  },
  "Pido silencio a la corte y al músico, que no escucha, ciudadanos de la cola y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_0f5e.m4a",
   "ms": 5851,
   "boca": "1111011110011110111011110111100010000001111010110011000000000011110111101110111101111011110111011011110111101100111000"
  },
  "Suplico atención a la corte, sentada o de pie, ciudadanos del reino y mi malvadísimo Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_3974.m4a",
   "ms": 5201,
   "boca": "011011110111101111010111011000000111101111010111100000001111011110111101110011110111101110111101100111100"
  },
  "Pido un minuto de atención a toda la corte, súbditos que han madrugado y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_ad83.m4a",
   "ms": 4690,
   "boca": "1111011110011110110111101111010111010000001111011110111101111011100111011110111101111000011100"
  },
  "Ruego atención a la corte, sentada o de pie, orcos y aldeanos por igual y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_corte_e521.m4a",
   "ms": 5271,
   "boca": "0111101111001111001110110000000111011110110111100000111011110101111000111101111011110111101111011100111100"
  },
  "Pido atención a toda la corte y sus goblins, plebe en general y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_19e8.m4a",
   "ms": 4807,
   "boca": "1111011101111001111001111011101110000000001111010111101111011110111010011110111011110111000111000"
  },
  "Ruego atención a la corte, por orden de antigüedad, ciudadanos del reino y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_corte_0607.m4a",
   "ms": 5178,
   "boca": "01111010110011110001110100000001111011110011010110000000011110111011110111001110011110111001111000011100"
  },
  "Pido silencio a la ilustrísima corte, súbditos de todas las razas y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_pido_silencio_a_la_ilustrisima_7338.m4a",
   "ms": 5573,
   "boca": "1111011110011110111011110110111011000000111011110111101111011101111011011110111101111011110000000111100011000100"
  },
  "Pido atención, sin empujar, a toda la corte, orcos y aldeanos por igual y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_fdfe.m4a",
   "ms": 5201,
   "boca": "111101110111100000011110011011100001101111001110010000111011110111101101111011110111100110111101000111000"
  },
  "Pido, por favor, atención a la ilustrísima corte, ciudadanos vivos y muertos y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_da74.m4a",
   "ms": 5735,
   "boca": "1111000000011101111000001011101111011110111101001110110000001111011110111101111010101111010011110111101111010011100"
  },
  "Pido atención a toda la corte que esté despierta, plebe en general y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_c807.m4a",
   "ms": 4551,
   "boca": "11110111011110111100111011010011110011001000000011110110111101111001111011110111101000111000"
  },
  "Ruego silencio a toda la corte y sus goblins, ciudadanos de la cola y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_silencio_a_toda_la_24a6.m4a",
   "ms": 4946,
   "boca": "011110111101011110111101111011110001100000000001111011110111011110011110101111011100011110110011100"
  },
  "Ruego atención a toda la corte, súbditos con cita y sin ella y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_ruego_atencion_a_toda_la_2ce9.m4a",
   "ms": 5387,
   "boca": "011110111100111101111001110100000001110111100111011110001111010000011110111101111011110000000111100011000100"
  },
  "Exijo atención a la corte en pleno, súbditos que han madrugado y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_b96b.m4a",
   "ms": 4342,
   "boca": "101110110110011110011101110111100000000111011110011110111101110101111011110111100011100"
  },
  "Pido silencio a toda la corte, incluido el verdugo, súbditos con cita y sin ella y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_c6bd.m4a",
   "ms": 6107,
   "boca": "111101111001110111100111001000001100111101111011110000000011110111100110011110111101111011110110111011110111101111010111100"
  },
  "Reclamo atención a la muy noble corte, ciudadanos del reino y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_muy_4762.m4a",
   "ms": 5108,
   "boca": "0110111101111011110111101111011100100000001111011101111011100011110111011110111011110000001111011100000"
  },
  "Ruego atención a la corte entera, súbditos que han madrugado y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_corte_0253.m4a",
   "ms": 4574,
   "boca": "01111011110111101011101100111000000011101111001111011110111101111011110011110111101110111100"
  },
  "Pido, por favor, atención a la corte, por orden de antigüedad, ciudadanos vivos y muertos y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_04fa.m4a",
   "ms": 6339,
   "boca": "1111000000011101111000011011001111010110000000000111101111001101011000000000011110111101111011110111101111011110111101100010100"
  },
  "Pido silencio a la corte, sentada o de pie, ciudadanos con formulario y mi maligno Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_bcf6.m4a",
   "ms": 5108,
   "boca": "1111011110011110011011100000111101111011011100000000111101111011101111011110111101111011110111100111000"
  },
  "Exijo atención a la corte y al músico, que no escucha, súbditos con cita y sin ella y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_39c3.m4a",
   "ms": 6269,
   "boca": "101110110111011110011101111011110011000000011110101101100000000001111011110111011110111101111011110111101111011110111100111100"
  },
  "Pido atención a toda la corte, plebe en general y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_e147.m4a",
   "ms": 3808,
   "boca": "11110111011110111100111001000000011110100111101111000110111101111011000111000"
  },
  "Exijo atención a toda la corte y sus goblins, súbditos con cita y sin ella y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_toda_la_ba65.m4a",
   "ms": 4946,
   "boca": "101110110111011110111100111011110011110000000111101011011101101111011110011101111011110111100011110"
  },
  "Pido silencio a la corte, por orden de antigüedad, súbditos y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_la_corte_0f1b.m4a",
   "ms": 5526,
   "boca": "111101111001111011101100000011110111101011110110000001110110111101111011100000001110011001100000111101110111100"
  },
  "Pido atención, sin empujar, a la corte, sentada o de pie, ciudadanos y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_85cc.m4a",
   "ms": 6618,
   "boca": "1111011101111000000011110110111000011110111100000000111101111010011100000000111101110111101111011101111010111100000000011110111100000"
  },
  "Pido un minuto de atención a toda la corte, incluido el verdugo, ciudadanos vivos y muertos y mi espantoso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_0717.m4a",
   "ms": 6176,
   "boca": "1111011110011110110111101111010111010000011101111011100110100000000001111011110111101111010111101110110111101111011100110000"
  },
  "Pido atención, sin empujar, a la corte, por orden de antigüedad, ciudadanos y mi lúgubre Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_1e86.m4a",
   "ms": 5596,
   "boca": "1111011101111000000011110010111100011110111001000001111011110101111011000000011110111101111011110101111010111100"
  },
  "Pido atención, con sello y por duplicado, a toda la corte que esté despierta, plebe en general y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_b312.m4a",
   "ms": 6780,
   "boca": "1111011001110000000011110111101101011011010000001110111100011010110111100011001100000000111101101111011110111010111101111011110110010000"
  },
  "Pido atención, sin empujar, a la ilustrísima corte, súbditos que han madrugado y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_c56d.m4a",
   "ms": 6432,
   "boca": "111101100111000000001111011011100001111011011110100110010000000000111101110111101111011110111101111011110111101111011110110011100"
  },
  "Ruego atención a toda la corte que esté despierta, súbditos y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_toda_la_7f0f.m4a",
   "ms": 5410,
   "boca": "1111011110011110111101011101001001111001110110000001110110111101111011000000001111011001100000011110100111100"
  },
  "Exijo atención a la corte y a su Reina, orcos y aldeanos por igual y mi oscurísimo Señor Oscuro": {
   "a": "assets/audio/goblin_exijo_atencion_a_la_corte_7cbf.m4a",
   "ms": 4853,
   "boca": "10111001011101111010111011011110111101000011110111101111010011110111101110111101110110111000111100"
  },
  "Pido silencio a toda la corte, incluido el verdugo, súbditos y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_silencio_a_toda_la_0334.m4a",
   "ms": 5294,
   "boca": "1111011110011110111101100110000111011110111101110000001111001110111101111011110111100101101011110110011010"
  },
  "Ruego atención a la muy noble corte, ciudadanos con formulario y mi tenebroso Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_muy_6a28.m4a",
   "ms": 4574,
   "boca": "01111010110011110111101111001110100000001111011110111011110111100110111101111001111000111100"
  },
  "Imploro atención a toda la corte y sus goblins, ciudadanos del reino y mi requetemalvado Señor Oscuro": {
   "a": "assets/audio/goblin_imploro_atencion_a_toda_la_c7eb.m4a",
   "ms": 5039,
   "boca": "11101111011101111001111001110111100110100000000011110111101101111000111100101111011110011110110011100"
  },
  "Pido silencio a la muy noble corte, plebe en general y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_pido_silencio_a_la_muy_3d25.m4a",
   "ms": 4830,
   "boca": "1111011110011110111101101110010000000111101101111011110011110111101111001111000000111100011000100"
  },
  "Ruego atención a toda la corte, ciudadanos y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_toda_la_e434.m4a",
   "ms": 4319,
   "boca": "011110011101111011110011100100000001111011100111101111011010001111011011101111000011000"
  },
  "Ruego silencio a la muy noble corte, orcos y aldeanos por igual y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_ruego_silencio_a_la_muy_9239.m4a",
   "ms": 5317,
   "boca": "01111011110101111011110111011100100000111011110111101000111011110111101101011110110011110000001111011100000"
  },
  "Pido atención, sin empujar, a la corte y al músico, que no escucha, súbditos y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_4c30.m4a",
   "ms": 7036,
   "boca": "111101100111000000011110110111100011100110111101111001100000011110100101110000011110101111011101111011110110111100000000001111011110101011000"
  },
  "Ruego atención a la ilustrísima corte, ciudadanos vivos y muertos y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_ruego_atencion_a_la_ilustrisima_a22f.m4a",
   "ms": 5317,
   "boca": "01111011110111101111001111010111011000000111101111011110111100010111101111011110001111011011110111100011100"
  },
  "Pido atención, con sello y por duplicado, a toda la corte que esté despierta, plebe en general y mi malvado Señor Oscuro, que ha dormido fatal": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_f8ba.m4a",
   "ms": 7663,
   "boca": "1111011001110000000011110111101101011011010000001110111100011010110111100011001100000000111101100111101111011110110111101110111100000001111011110011011000"
  },
  "Pido un minuto de atención a la muy noble corte, ciudadanos de la cola y mi temible Señor Oscuro, ya despierto": {
   "a": "assets/audio/goblin_pido_un_minuto_de_atencion_94e8.m4a",
   "ms": 5573,
   "boca": "1111011110011110110111101011110111011000000000011110111101110111100100111101111011100111000000000011110011110100"
  },
  "Pido atención, sin empujar, a la corte y a su Reina, súbditos de todas las razas y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_sin_empujar_a_a54f.m4a",
   "ms": 5666,
   "boca": "111101100111000000011110110111000111101110111101111011000000111011110110111101111001111011110111101111011100111100"
  },
  "Pido atención a toda la corte que esté despierta, súbditos con cita y sin ella y mi malvado Señor Oscuro, el de siempre": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_e716.m4a",
   "ms": 6107,
   "boca": "111101110111101111010111100110111100111001000000011110011011101101111011110100111101111011110100111100000000011110111000000"
  },
  "Suplico atención a la corte y al músico, que no escucha, orcos y aldeanos por igual y mi malvado, pero justo, Señor Oscuro": {
   "a": "assets/audio/goblin_suplico_atencion_a_la_corte_9163.m4a",
   "ms": 6850,
   "boca": "01101101101110111100011011110011110010000000111100011101000001110111101111011011110111101110110000000011110111001000000000011110111011110"
  },
  "Reclamo atención a la corte entera, ciudadanos de la cola y mi siniestro y puntual Señor Oscuro": {
   "a": "assets/audio/goblin_reclamo_atencion_a_la_corte_e1f3.m4a",
   "ms": 4737,
   "boca": "01111011110110111101011110101111000000001111011110110011110111101110111011001111001111010011100"
  },
  "Pido atención, con sello y por duplicado, a la muy noble corte, súbditos de todas las razas y mi muy malvado y muy ocupado Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_con_sello_y_198a.m4a",
   "ms": 7198,
   "boca": "111101100111000000011110111100111101101111000000111101111011011100000000000011110101111011110111100111101111011110111101111001101011110110011110"
  },
  "Pido atención a toda la corte, incluido el verdugo, orcos y aldeanos por igual y mi perverso Señor Oscuro": {
   "a": "assets/audio/goblin_pido_atencion_a_toda_la_d47c.m4a",
   "ms": 5317,
   "boca": "11110111011110111101011001000001110111101111011110000001100111101111011011110111101011110111101111000111100"
  },
  "Pido, por favor, atención a la muy noble corte, súbditos de todas las razas y mi muy malvado y muy guapo Señor Oscuro": {
   "a": "assets/audio/goblin_pido_por_favor_atencion_a_821e.m4a",
   "ms": 6153,
   "boca": "1111000000011011110000111101011110111101111011000000000000111100111101111011110011110111101111001111011110011110111100111000"
  },
  "¡Buenos días a la corte, súbditos y sabandijas!": {
   "a": "assets/audio/goblin_buenos_dias_a_la_corte_2f9c.m4a",
   "ms": 2624,
   "boca": "01111001110111101110110000000110110110111101011011000"
  },
  "¡Bienvenidos al oscuro reinado del nuevo señor de estas tierras!": {
   "a": "assets/audio/goblin_bienvenidos_al_oscuro_reinado_del_f315.m4a",
   "ms": 2926,
   "boca": "11110111101111000111101111011110111101111011101100111100000"
  },
  "Pasen y sufran la benevolencia de nuestro lord, el que no fue elegido.": {
   "a": "assets/audio/goblin_pasen_y_sufran_la_benevolencia_e402.m4a",
   "ms": 3181,
   "boca": "1111011110011110111101101111010011110000001110111100111100110100"
  },
  "El edicto de hoy es:": {
   "a": "assets/audio/goblin_el_edicto_de_hoy_es_340e.m4a",
   "ms": 906,
   "boca": "1111000111101100000"
  },
  "¡Protesto! Mi cliente tiene una cita mañana. Con el dentista.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_tiene_una_a1fc.m4a",
   "ms": 4853,
   "boca": "11011001000000000000000000000110111100110111101110111101010000000000000000000000001111011110001000"
  },
  "¡Protesto! No se puede fulminar a nadie sin el formulario de fulminación sellado.": {
   "a": "assets/audio/goblin_protesto_no_se_puede_fulminar_8b61.m4a",
   "ms": 4528,
   "boca": "1101100100000000000000000000011110111100111101111011110111101111011110100111100111100110000"
  },
  "¡Protesto! Mi cliente aún no ha terminado de pagar la hipoteca.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_aun_no_6228.m4a",
   "ms": 3738,
   "boca": "110110010000000000000000000001110111101111011110111101111011110111010100100"
  },
  "¡Protesto! La ceniza no puede recurrir la sentencia.": {
   "a": "assets/audio/goblin_protesto_la_ceniza_no_puede_dd31.m4a",
   "ms": 3390,
   "boca": "11110001000000000000000000000111011101111011110111101111011011001100"
  },
  "¡Protesto! Mi cliente es alérgico a los rayos.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_es_alergico_85f9.m4a",
   "ms": 3204,
   "boca": "11011001000000000000000000000111011110111101111011011110110000000"
  },
  "¡Protesto, mi señor! Muerto, no podrá pagar los impuestos.": {
   "a": "assets/audio/goblin_protesto_mi_senor_muerto_no_08ba.m4a",
   "ms": 4203,
   "boca": "1111010111000011110111000000000000000000000001111011000011101111011110111100110010000"
  },
  "¡Protesto! Mi cliente estaba a punto de arrepentirse. Lo tenía en la punta de la lengua.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_estaba_a_9d0e.m4a",
   "ms": 5898,
   "boca": "1101100100000000000000000000011011110111001111001111011110110011000000000000000000000000011101111011101111011110001100"
  },
  "¡Protesto! Según el artículo tres, eso es desproporcionado. El artículo tres lo acabo de escribir yo.": {
   "a": "assets/audio/goblin_protesto_segun_el_articulo_tres_fe9c.m4a",
   "ms": 6943,
   "boca": "1101100100000000000000000000001111011110101111011100000011110110110101101111000000000000000000000000111101101111011110101111011101111001100"
  },
  "¡Protesto! Mi cliente tiene siete hijos. O siete gatos. No me ha quedado claro.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_tiene_siete_0d7a.m4a",
   "ms": 6803,
   "boca": "11110001000000000000000000000111011110110111101110110011000000000000000000000001111011110101000000000000000000000001111011011110101110000"
  },
  "¡Protesto! Ejecutar en martes da mala suerte.": {
   "a": "assets/audio/goblin_protesto_ejecutar_en_martes_da_b68b.m4a",
   "ms": 3065,
   "boca": "11011001000000000000000000001101011110111100110111101111000000"
  },
  "¡Protesto! El verdugo no se ha lavado las manos.": {
   "a": "assets/audio/goblin_protesto_el_verdugo_no_se_b5f0.m4a",
   "ms": 3112,
   "boca": "110110010000000000000000000001111011110111101111011110111000000"
  },
  "¡Protesto! Mi cliente quería morir de viejo. Lo pone en su instancia.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_queria_morir_a2e5.m4a",
   "ms": 5201,
   "boca": "110110010000000000000000000001110111101101111011110110110011000000000000000000000111101111011100110001000"
  },
  "¡Protesto! Esto no tiene vuelta atrás, mi señor. Y yo no tengo goma de borrar.": {
   "a": "assets/audio/goblin_protesto_esto_no_tiene_vuelta_7898.m4a",
   "ms": 5596,
   "boca": "1101100100000000000000000000111011110111101111011100000001111011100000000000000000000011110110111101111011110100"
  },
  "¡Protesto! Pido clemencia. O, por lo menos, un rayo pequeñito.": {
   "a": "assets/audio/goblin_protesto_pido_clemencia_o_por_05ae.m4a",
   "ms": 5387,
   "boca": "110110010000000000000000000001111011110001000000000000000000000011110000001111011110000001111011101001000110"
  },
  "¡Protesto! Mi cliente no ha firmado el consentimiento para ser ceniza.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_no_ha_6cc5.m4a",
   "ms": 4249,
   "boca": "1101100100000000000000000000011011110011110011110111101111001111001111011110011000110"
  },
  "¡Protesto! ¿Y quién barre luego? El limpiador ya va con retraso.": {
   "a": "assets/audio/goblin_protesto_y_quien_barre_luego_35e3.m4a",
   "ms": 4783,
   "boca": "110110010000000000000000000001011110111101101000000000000000000000111101111011110101111001100000"
  },
  "¡Protesto! Mi cliente es inocente. De algo. Seguro que de algo.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_es_inocente_495e.m4a",
   "ms": 6130,
   "boca": "110110010000000000000000000000110111101111011110110000000000000000000000000111100100000000000000000000001111011011110111100"
  },
  "¡Protesto! Mi cliente no puede morir hoy: tiene la agenda llena.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_no_puede_efc7.m4a",
   "ms": 4087,
   "boca": "1101100100000000000000000000011101111011110011110111101100000011110111011110010000"
  },
  "¡Protesto! Es la primera vez que viene. Por lo menos, una advertencia.": {
   "a": "assets/audio/goblin_protesto_es_la_primera_vez_22f5.m4a",
   "ms": 5271,
   "boca": "1101100100000000000000000000111100111101111001111000000000000000000000000111101111000000111100111101001100"
  },
  "¡Protesto! Esa pena no aparece en el reglamento. Bueno, sí aparece. En negrita.": {
   "a": "assets/audio/goblin_protesto_esa_pena_no_aparece_0692.m4a",
   "ms": 7082,
   "boca": "1101100110000000000000000000111101111011110111101111011110110010000000000000000000000001111000000011110111001000000000000000000000111101111000"
  },
  "¡Protesto! Muerto, mi cliente no podrá votaros en las elecciones.": {
   "a": "assets/audio/goblin_protesto_muerto_mi_cliente_no_6498.m4a",
   "ms": 4226,
   "boca": "1111000100000000000000000000001111011000001110111101111011110111101111010110011100000"
  },
  "¡Protesto! Mi cliente tiene la tensión alta. Un rayo no le conviene.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_tiene_la_edfb.m4a",
   "ms": 5341,
   "boca": "11011001000000000000000000000110111100110011110111011110100000000000000000000000001111011110111100111100000"
  },
  "¡Protesto! Solicito un aplazamiento. De unos cuarenta años.": {
   "a": "assets/audio/goblin_protesto_solicito_un_aplazamiento_de_e6aa.m4a",
   "ms": 4876,
   "boca": "11011001000000000000000000000111100110111101101110000000000000000000000000001111010111101110000000"
  },
  "¡Protesto! El acusado aún no ha dicho sus últimas palabras. Ni las primeras.": {
   "a": "assets/audio/goblin_protesto_el_acusado_aun_no_c9d7.m4a",
   "ms": 5503,
   "boca": "110110010000000000000000000011110111101111011110111101111001110111100000000000000000000000000011110011110100000"
  },
  "¡Protesto! Mi cliente se ofrece a rellenar formularios gratis. De por vida. Bueno, de lo que le quede.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_se_ofrece_d9ee.m4a",
   "ms": 7872,
   "boca": "11011001000000000000000000000111101110111101011011110111100011110111101110000000000000000000000000111101111000000000000000000000000011110000000111101110111100"
  },
  "¡Protesto! Mi cliente tiene claustrofobia.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_tiene_claustrofobia_12db.m4a",
   "ms": 2995,
   "boca": "110110010000000000000000000001110111101100111101101101101100"
  },
  "¡Protesto! En la mazmorra no hay cobertura.": {
   "a": "assets/audio/goblin_protesto_en_la_mazmorra_no_ac7b.m4a",
   "ms": 2879,
   "boca": "1101100100000000000000000000011110101111011110011110011100"
  },
  "¡Protesto! Mi cliente se ha dejado el puchero al fuego.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_se_ha_542d.m4a",
   "ms": 3437,
   "boca": "110110010000000000000000000001101111001111011110111100101111000110000"
  },
  "¡Protesto! La mazmorra no cumple la normativa de humedades.": {
   "a": "assets/audio/goblin_protesto_la_mazmorra_no_cumple_e7ad.m4a",
   "ms": 3738,
   "boca": "110110010000000000000000000001111001111011101110111101111011101111011000000"
  },
  "¡Protesto! Mi cliente es vegetariano, y allí abajo solo dan ratas.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_es_vegetariano_8f4e.m4a",
   "ms": 4551,
   "boca": "11011001000000000000000000000111011110111101011110111100000001111011110111101111011110000000"
  },
  "¡Protesto! Mi cliente tiene que sacar al perro. Tres veces al día.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_tiene_que_0804.m4a",
   "ms": 5155,
   "boca": "11011001000000000000000000000111101111010111101111011110011001000000000000000000000011110110111101111000"
  },
  "¡Protesto! La mazmorra está llena. Lo sé porque mi último cliente sigue allí.": {
   "a": "assets/audio/goblin_protesto_la_mazmorra_esta_llena_6c6d.m4a",
   "ms": 5341,
   "boca": "11011001000000000000000000000111101111011101101000000000000000000000000111100111101111011011110111101100000"
  },
  "¡Protesto! Mi cliente le tiene miedo a la oscuridad. Y a las ratas. Y a vos.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_le_tiene_e504.m4a",
   "ms": 6502,
   "boca": "11011011100000000000000000000111011110111100111101111011110111101000000000000000000000111101111010000000000000000000000011110110000"
  },
  "¡Protesto! ¿Para siempre? Mi cliente no tiene tanta paciencia.": {
   "a": "assets/audio/goblin_protesto_para_siempre_mi_cliente_c441.m4a",
   "ms": 4760,
   "boca": "110110010000000000000000000011110110110000000000000000000001101111011110101111011110110110001000"
  },
  "¡Protesto! Mi cliente propone arresto domiciliario. En vuestro castillo. En la habitación de invitados.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_propone_arresto_4280.m4a",
   "ms": 7663,
   "boca": "1101100100000000000000000000011101111011110111101111011110011110001000000000000000000000111101111011010011000000000000000000000111101111011110111101000000"
  },
  "¡Protesto! La celda no tiene vistas.": {
   "a": "assets/audio/goblin_protesto_la_celda_no_tiene_9687.m4a",
   "ms": 2740,
   "boca": "1111000100000000000000000000011101111011110111100010000"
  },
  "¡Protesto! Mi cliente es inocente hasta que se demuestre lo contrario. Que es ahora, ya lo sé.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_es_inocente_ce6e.m4a",
   "ms": 6432,
   "boca": "110110010000000000000000000001110111101111011110111101011011110111101111010111000000000000000000000000111101111011000000111100000"
  },
  "¡Protesto! El carcelero ronca. Eso es una tortura no autorizada.": {
   "a": "assets/audio/goblin_protesto_el_carcelero_ronca_eso_a056.m4a",
   "ms": 5108,
   "boca": "1101100100000000000000000000111011101111011100010000000000000000000001111011110111101111011101110111100"
  },
  "¡Protesto! Mi cliente pide, al menos, una celda con ventana.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_pide_al_7d28.m4a",
   "ms": 4296,
   "boca": "11011001000000000000000000000111011110110111100000111101111000001111011110111100110000"
  },
  "¡Protesto! Mi cliente tiene que trabajar mañana. Es el carcelero.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_tiene_que_fed3.m4a",
   "ms": 5085,
   "boca": "110110010000000000000000000001111011101101111011110111101110100000000000000000000000011110011101111010"
  },
  "¡Protesto! Encerrarlo no arregla nada. Bueno, arregla que no esté aquí.": {
   "a": "assets/audio/goblin_protesto_encerrarlo_no_arregla_nada_df76.m4a",
   "ms": 5457,
   "boca": "11011001100000000000000000001111011110111101111011110010000000000000000000000011110000011110111101111001100100"
  },
  "¡Protesto! Mi cliente solicita la libertad condicional. Ya. Antes de entrar.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_solicita_la_e2de.m4a",
   "ms": 6571,
   "boca": "110110111000000000000000000001110111101111011110111101110110111100111100000000000000000000000111100000000000000000001111011110111100"
  },
  "¡Protesto! Mi cliente es alérgico al moho.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_es_alergico_daa7.m4a",
   "ms": 2949,
   "boca": "11011001000000000000000000000111011110111101111011011000000"
  },
  "¡Protesto! La comida de la mazmorra atenta contra los derechos del paladar.": {
   "a": "assets/audio/goblin_protesto_la_comida_de_la_5866.m4a",
   "ms": 4249,
   "boca": "1101101110000000000000000000011110111101111000111101011101011011110111011011011110100"
  },
  "¡Protesto! Mi cliente no ha traído pijama.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_no_ha_3b62.m4a",
   "ms": 2972,
   "boca": "110110010000000000000000000001110111100111100111100100110000"
  },
  "¡Protesto! Mi cliente promete portarse bien. Lo jura por su madre. Que también está en la mazmorra.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_promete_portarse_a9c7.m4a",
   "ms": 7546,
   "boca": "1101100100000000000000000000011110111011110111101101111011100000000000000000000000011101111011110110000000000000000000000000111101111001111011000111100"
  },
  "¡Protesto! Ese calabozo tiene goteras desde el reinado anterior.": {
   "a": "assets/audio/goblin_protesto_ese_calabozo_tiene_goteras_7f59.m4a",
   "ms": 3971,
   "boca": "11011001000000000000000000001111011110110110111101011110011110111101111001011100"
  },
  "¡Protesto! Mi cliente exige visitas. Las de su suegra, no.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_exige_visitas_d7b4.m4a",
   "ms": 5085,
   "boca": "110110010000000000000000000001111011110111101111011010000000000000000000000001111011110111101000001110"
  },
  "¡Protesto! Mi cliente no sabe jugar a las cartas. Allí abajo se va a aburrir.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_no_sabe_4082.m4a",
   "ms": 5689,
   "boca": "110110010000000000000000000001101111011110111101011110111011001000000000000000000000000111101111011110111101111000"
  },
  "¡Protesto! Mi cliente es demasiado guapo para la mazmorra.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_es_demasiado_ccf6.m4a",
   "ms": 3738,
   "boca": "111100010000000000000000000001110111101111011110111101110101111011001110100"
  },
  "Hoy es el día 1 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_1_3cb7.m4a",
   "ms": 3344,
   "boca": "1111011110111101110111011110111101011011110011100111100110011100000"
  },
  "Hoy es el día 2 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_2_c4ca.m4a",
   "ms": 3367,
   "boca": "11110111101110110111100111011110110110111100111001111001110011000000"
  },
  "Hoy es el día 3 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_3_2937.m4a",
   "ms": 3413,
   "boca": "111101111011101110111100111011110110110111101111001111001100011000000"
  },
  "Hoy es el día 4 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_4_32fc.m4a",
   "ms": 3460,
   "boca": "1111011110111011110110111011011110110110111011110101111001100111000000"
  },
  "Hoy es el día 5 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_5_7345.m4a",
   "ms": 3460,
   "boca": "1111011110111011101110111011110111101110011011110101111001110011000000"
  },
  "Hoy es el día 6 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_6_923c.m4a",
   "ms": 3390,
   "boca": "11110111101110111011110011110111101011011110111100111100110011100000"
  },
  "Hoy es el día 7 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_7_7c18.m4a",
   "ms": 3437,
   "boca": "111101111011110111101111011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 8 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_8_b4e2.m4a",
   "ms": 3390,
   "boca": "11110111101111011110111011101111011011011110111100111100110011000000"
  },
  "Hoy es el día 9 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_9_d9bf.m4a",
   "ms": 3367,
   "boca": "11110111101111011110110011110111101110011011110101111001100011000000"
  },
  "Hoy es el día 10 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_10_0da7.m4a",
   "ms": 3320,
   "boca": "1111011110111101111010011110111101111011110011100111101110011000000"
  },
  "Hoy es el día 11 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_11_79fc.m4a",
   "ms": 3413,
   "boca": "111101111011110101110110011110111101010011110111101111001110011000000"
  },
  "Hoy es el día 12 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_12_38ed.m4a",
   "ms": 3413,
   "boca": "111101111011110101110110111101111011110111011110101111001110011000000"
  },
  "Hoy es el día 13 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_13_ffa6.m4a",
   "ms": 3483,
   "boca": "1111011110111011101111010011110111101110011011110100111101110011000000"
  },
  "Hoy es el día 14 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_14_1807.m4a",
   "ms": 3553,
   "boca": "111101111011101011101110110111011110110110111011110101111001100011000000"
  },
  "Hoy es el día 15 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_15_ac89.m4a",
   "ms": 3460,
   "boca": "1111011110110011101110110111011110110110111101111001111001100111000000"
  },
  "Hoy es el día 16 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_16_f513.m4a",
   "ms": 3553,
   "boca": "111101111011110011110111100011110111101110011011110101111001100011000000"
  },
  "Hoy es el día 17 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_17_9c6b.m4a",
   "ms": 3599,
   "boca": "111101111011010111101111011101111011110111011101111010111100110001100000"
  },
  "Hoy es el día 18 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_18_c1d6.m4a",
   "ms": 3553,
   "boca": "111101111011110011110111101011110111101110011110111100111101110011000000"
  },
  "Hoy es el día 19 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_19_ec33.m4a",
   "ms": 3646,
   "boca": "1111011110111100111101111011011110111101011011011110100111101110011100000"
  },
  "Hoy es el día 20 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_20_0cfb.m4a",
   "ms": 3390,
   "boca": "11110111101111010111011001111011110011011101111000111100110011100000"
  },
  "Hoy es el día 21 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_21_a3ad.m4a",
   "ms": 3529,
   "boca": "11110111101111001111011110011101111011011011110011110111101110011100000"
  },
  "Hoy es el día 22 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_22_4e5a.m4a",
   "ms": 3529,
   "boca": "11110111101111001111010110011110111101110011011110100111101110011100000"
  },
  "Hoy es el día 23 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_23_3412.m4a",
   "ms": 3553,
   "boca": "111101111011110010111100110011110111101110111011110101111001100011000000"
  },
  "Hoy es el día 24 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_24_1873.m4a",
   "ms": 3646,
   "boca": "1111011110111100101111011011001101111011011011110111100111101110011100000"
  },
  "Hoy es el día 25 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_25_3a4e.m4a",
   "ms": 3646,
   "boca": "1111011110111100101111011110011101111011011011110011110111100110011100000"
  },
  "Hoy es el día 26 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_26_0121.m4a",
   "ms": 3599,
   "boca": "111101111011110011110011110001101111011011011110111100111100110011100000"
  },
  "Hoy es el día 27 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_27_e1b5.m4a",
   "ms": 3669,
   "boca": "11110111101111001111011110110011011110110110111011110101111001100111000000"
  },
  "Hoy es el día 28 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_28_29f3.m4a",
   "ms": 3576,
   "boca": "111101111011110011101111011011101111011110011110111100111101110011000000"
  },
  "Hoy es el día 29 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_29_04b5.m4a",
   "ms": 3599,
   "boca": "111101111011110011110111011001111011110111011101111010011110111001100000"
  },
  "Hoy es el día 30 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_30_bd9a.m4a",
   "ms": 3437,
   "boca": "111101111011101111011110011101111011011011110011100111100110011100000"
  },
  "Hoy es el día 31 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_31_c83c.m4a",
   "ms": 3669,
   "boca": "11110111101110111101111010110011110111101110011011011100111101110011100000"
  },
  "Hoy es el día 32 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_32_d70f.m4a",
   "ms": 3692,
   "boca": "11110111101110111101111010110011110111101111011110011110111100110011100000"
  },
  "Hoy es el día 33 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_33_d291.m4a",
   "ms": 3762,
   "boca": "1111011110111011101101110111100111101111010110111100111101111001100111000000"
  },
  "Hoy es el día 34 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_34_157d.m4a",
   "ms": 3762,
   "boca": "1111011110111011110101101111010011101111011011011110111101111000110011000000"
  },
  "Hoy es el día 35 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_35_4fff.m4a",
   "ms": 3808,
   "boca": "11110111101110111101011110111100011110111100110111011110101111001100011000000"
  },
  "Hoy es el día 36 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_36_3c0d.m4a",
   "ms": 3715,
   "boca": "111101111011101111011110110111011011110110110111100111101111011100111000000"
  },
  "Hoy es el día 37 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_37_08a4.m4a",
   "ms": 3808,
   "boca": "11110111101110111011110111100110011011110110110111101111001111001100111000000"
  },
  "Hoy es el día 38 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_38_6601.m4a",
   "ms": 3785,
   "boca": "1111011110111011110111011110110011110111101110111011110101111001110011000000"
  },
  "Hoy es el día 39 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_39_bd18.m4a",
   "ms": 3715,
   "boca": "111101111011101111011110111101011110111101110011011110100111100110011000000"
  },
  "Hoy es el día 40 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_40_51e2.m4a",
   "ms": 3529,
   "boca": "11110111101110111101111010011110111101110011011110100111101110011100000"
  },
  "Hoy es el día 41 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_41_693b.m4a",
   "ms": 3738,
   "boca": "111101111011001111011110111101011101111011110011110011110111100110011000000"
  },
  "Hoy es el día 42 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_42_74fd.m4a",
   "ms": 3785,
   "boca": "1111011110111011110111101111010011011110111100011011110100111100110011000000"
  },
  "Hoy es el día 43 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_43_0587.m4a",
   "ms": 3808,
   "boca": "11110111101110111101101110111100111011110110110111100111001111011100111000000"
  },
  "Hoy es el día 44 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_44_caa6.m4a",
   "ms": 3854,
   "boca": "111101111011101111011001101110110011110111100110111011110001111001100011000000"
  },
  "Hoy es el día 45 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_45_eef1.m4a",
   "ms": 3854,
   "boca": "111101111011101111011011110111100111011110110110111101111001111001100111000000"
  },
  "Hoy es el día 46 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_46_87ec.m4a",
   "ms": 3785,
   "boca": "1111011110111011110111101011110011101111011011011110111100111101110011100000"
  },
  "Hoy es el día 47 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_47_02ff.m4a",
   "ms": 3808,
   "boca": "11110111101100111101111001110110011110111101110011011110101111001110011000000"
  },
  "Hoy es el día 48 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_48_1319.m4a",
   "ms": 3808,
   "boca": "11110111101100111101111001110110011110111100110011011110101111001100011000000"
  },
  "Hoy es el día 49 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_49_121d.m4a",
   "ms": 3785,
   "boca": "1111011110111011110111101111011001101111011011011110111100111101110011000000"
  },
  "Hoy es el día 50 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_50_d171.m4a",
   "ms": 3529,
   "boca": "11110111101101101110111101001101111011011011110111100111100110011100000"
  },
  "Hoy es el día 51 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_51_1693.m4a",
   "ms": 3785,
   "boca": "1111011110110011011110111101111011101111011011011110011110111100110011100000"
  },
  "Hoy es el día 52 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_52_149f.m4a",
   "ms": 3808,
   "boca": "11110111101101111010111100111100111011110110110111011110101111001100011000000"
  },
  "Hoy es el día 53 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_53_8cf0.m4a",
   "ms": 3831,
   "boca": "11110111101101110111100111100110011110111101110011011110100111101110011000000"
  },
  "Hoy es el día 54 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_54_b7b4.m4a",
   "ms": 3901,
   "boca": "1111011110110011011110011110110110011011110111100111011110001111001100111000000"
  },
  "Hoy es el día 55 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_55_67f8.m4a",
   "ms": 3947,
   "boca": "1111011110111011011110101101111011011101111011011011110011100111100110011100000"
  },
  "Hoy es el día 56 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_56_78f2.m4a",
   "ms": 3831,
   "boca": "11110111101101110110110111101111011101111011011011110011100111101110011100000"
  },
  "Hoy es el día 57 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_57_1816.m4a",
   "ms": 3878,
   "boca": "111101111011011110101111011110110011110111101110011011110100111101110011100000"
  },
  "Hoy es el día 58 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_58_ac2c.m4a",
   "ms": 3878,
   "boca": "111101111011001111001111011110110011110111101111011011110100111101110011000000"
  },
  "Hoy es el día 59 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_59_575d.m4a",
   "ms": 3808,
   "boca": "11110111101101111010111101111011011101111011110011011110101111001100011000000"
  },
  "Hoy es el día 60 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_60_8cf4.m4a",
   "ms": 3506,
   "boca": "11110111101111011110111100011101111011110011110111101111001110011000000"
  },
  "Hoy es el día 61 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_61_9c90.m4a",
   "ms": 3785,
   "boca": "1111011110111101111011110110111011110111101111011011110100111100110011000000"
  },
  "Hoy es el día 62 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_62_426d.m4a",
   "ms": 3808,
   "boca": "11110111101111011110111100111100111011110110110111011110101111001100011000000"
  },
  "Hoy es el día 63 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_63_6a60.m4a",
   "ms": 3831,
   "boca": "11110111101111011110110111100111011110111101111011110111100111100110011100000"
  },
  "Hoy es el día 64 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_64_d203.m4a",
   "ms": 3854,
   "boca": "111101111011110111101001101111010011101111011110011011110101111001100011000000"
  },
  "Hoy es el día 65 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_65_15be.m4a",
   "ms": 3878,
   "boca": "111101111011110111101101111011110011101111011011011110011110111100110011100000"
  },
  "Hoy es el día 66 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_66_ddf3.m4a",
   "ms": 3785,
   "boca": "1111011110111101111011110111101011101111011110011110111100111101110011100000"
  },
  "Hoy es el día 67 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_67_df45.m4a",
   "ms": 3878,
   "boca": "111101111011110111101111001110111011101111011110011011110100111101110011000000"
  },
  "Hoy es el día 68 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_68_9c30.m4a",
   "ms": 3854,
   "boca": "111101111011110111101111011110110111011110110110111101111001111001100111000000"
  },
  "Hoy es el día 69 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_69_0d56.m4a",
   "ms": 3785,
   "boca": "1111011110111101111011110111101011101111011011011110011110111100110011100000"
  },
  "Hoy es el día 70 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_70_6e7b.m4a",
   "ms": 3529,
   "boca": "11110111101111001111011110011101111011110011011110101111001110011100000"
  },
  "Hoy es el día 71 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_71_3d73.m4a",
   "ms": 3762,
   "boca": "1111011110111100111101111011110011110111100110111011110101111001100011000000"
  },
  "Hoy es el día 72 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_72_f941.m4a",
   "ms": 3785,
   "boca": "1111011110111100111101111011110011101111011011011110011100111101110011100000"
  },
  "Hoy es el día 73 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_73_696a.m4a",
   "ms": 3808,
   "boca": "11110111101111011110110111101110011110111101110111011110101111001110011100000"
  },
  "Hoy es el día 74 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_74_61e5.m4a",
   "ms": 3831,
   "boca": "11110111101111001111001111011011101101111011110011101111010111100110011100000"
  },
  "Hoy es el día 75 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_75_6fa9.m4a",
   "ms": 3878,
   "boca": "111101111011110011011011101110110011110111101110011011110100111101110011100000"
  },
  "Hoy es el día 76 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_76_712c.m4a",
   "ms": 3785,
   "boca": "1111011110111100111101111011110101101111011011011110011110111100110011100000"
  },
  "Hoy es el día 77 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_77_f86c.m4a",
   "ms": 3901,
   "boca": "1111011110111100111101111011110110111011110111100111101111001111011100111000000"
  },
  "Hoy es el día 78 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_78_07c6.m4a",
   "ms": 3854,
   "boca": "111101111011110011110111011110110011011110110110011011110101111001100011000000"
  },
  "Hoy es el día 79 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_79_2ea8.m4a",
   "ms": 3785,
   "boca": "1111011110111100111101111011110011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 80 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_80_40c8.m4a",
   "ms": 3506,
   "boca": "11110111101111011110110110111011110110110111011110101111001100011000000"
  },
  "Hoy es el día 81 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_81_60e6.m4a",
   "ms": 3692,
   "boca": "11110111101111011011110111100011101111011011011110011110111100110011100000"
  },
  "Hoy es el día 82 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_82_3110.m4a",
   "ms": 3738,
   "boca": "111101111011110111101111010110011110111101111011110011100111101110011100000"
  },
  "Hoy es el día 83 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_83_535a.m4a",
   "ms": 3738,
   "boca": "111101111011110110110111100110011110111101011011110011110111100110011100000"
  },
  "Hoy es el día 84 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_84_5dc8.m4a",
   "ms": 3808,
   "boca": "11110111101110111101011011110110111011110110110111100111101111001100111000000"
  },
  "Hoy es el día 85 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_85_fccf.m4a",
   "ms": 3854,
   "boca": "111101111011110111100111011110100111011110110110111011110101111001100011000000"
  },
  "Hoy es el día 86 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_86_4c83.m4a",
   "ms": 3738,
   "boca": "111101111011110110111101011110011101111011011011110011100111100110011100000"
  },
  "Hoy es el día 87 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_87_378d.m4a",
   "ms": 3785,
   "boca": "1111011110111011110111101111011001101111011011011110111100111100110011100000"
  },
  "Hoy es el día 88 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_88_000f.m4a",
   "ms": 3785,
   "boca": "1111011110111101111011011110111011110111101011011011110100111100110011000000"
  },
  "Hoy es el día 89 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_89_9cbc.m4a",
   "ms": 3738,
   "boca": "111101111011110110111101111010011110111101111011110011100111100110011000000"
  },
  "Hoy es el día 90 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_90_e48c.m4a",
   "ms": 3483,
   "boca": "1111011110111101111011011011101111011011011110011110111100110011100000"
  },
  "Hoy es el día 91 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_91_876e.m4a",
   "ms": 3715,
   "boca": "111101111011110111101111010110011110111100110111011110101111001100011000000"
  },
  "Hoy es el día 92 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_92_8528.m4a",
   "ms": 3738,
   "boca": "111101111011110111101111010110111101111011110011011110100111100110011100000"
  },
  "Hoy es el día 93 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_93_cae8.m4a",
   "ms": 3785,
   "boca": "1111011110111101111011110111100111011110110110111011110100111101110011000000"
  },
  "Hoy es el día 94 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_94_ee76.m4a",
   "ms": 3785,
   "boca": "1111011110111101101100111101011001111011110111001101111010111100110001100000"
  },
  "Hoy es el día 95 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_95_38da.m4a",
   "ms": 3831,
   "boca": "11110111101111011110001101111011011101111011110011011110100111101110011100000"
  },
  "Hoy es el día 96 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_96_aa10.m4a",
   "ms": 3715,
   "boca": "111101111011110110111101011110011101111011110011110111100111100110011100000"
  },
  "Hoy es el día 97 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_97_113f.m4a",
   "ms": 3785,
   "boca": "1111011110111101101111011110011001101111011110011101111000111100110001100000"
  },
  "Hoy es el día 98 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_98_bc4a.m4a",
   "ms": 3785,
   "boca": "1111011110111101101111011110111011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 99 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_99_83c1.m4a",
   "ms": 3738,
   "boca": "111101111011110111101111011110011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 100 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_100_f9f0.m4a",
   "ms": 3344,
   "boca": "1111011110111011110111011101111011011011110011110111100110011100000"
  },
  "Hoy es el día 101 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_101_054f.m4a",
   "ms": 3669,
   "boca": "11110111101100111011110111100111011110110110111011110101111001100011000000"
  },
  "Hoy es el día 102 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_102_1dcd.m4a",
   "ms": 3715,
   "boca": "111101111011001110111101111010111011110110110111011110001111001100011000000"
  },
  "Hoy es el día 103 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_103_19eb.m4a",
   "ms": 3738,
   "boca": "111101111011101111010111010110011110111101111011110011100111100110011100000"
  },
  "Hoy es el día 104 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_104_000c.m4a",
   "ms": 3738,
   "boca": "111101111011001111001111011011001111011110111001101111000111100110011100000"
  },
  "Hoy es el día 105 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_105_2769.m4a",
   "ms": 3831,
   "boca": "11110111101100111011011110111100111011110111100011011110100111101110011000000"
  },
  "Hoy es el día 106 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_106_d74f.m4a",
   "ms": 3715,
   "boca": "111101111011001111011110111100111011110110110111101111001111001100011000000"
  },
  "Hoy es el día 107 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_107_2950.m4a",
   "ms": 3762,
   "boca": "1111011110110011110111101111010011011110110110111101111001111001100011000000"
  },
  "Hoy es el día 108 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_108_765c.m4a",
   "ms": 3715,
   "boca": "111101111011001110111101110110011110111101110011011110101111001100011000000"
  },
  "Hoy es el día 109 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_109_6b4d.m4a",
   "ms": 3692,
   "boca": "11110111101100111101111011110011101111011011011110011110111100110011100000"
  },
  "Hoy es el día 110 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_110_b3e8.m4a",
   "ms": 3669,
   "boca": "11110111101100111101111011110011110111101110011011110100111100110011000000"
  },
  "Hoy es el día 111 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_111_cf61.m4a",
   "ms": 3738,
   "boca": "111101111011001110111101111011011101111011011011110011100111101110011000000"
  },
  "Hoy es el día 112 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_112_93f5.m4a",
   "ms": 3785,
   "boca": "1111011110110011101111011110110011011110111100011011110101111001110011000000"
  },
  "Hoy es el día 113 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_113_6b19.m4a",
   "ms": 3785,
   "boca": "1111011110110011110101101111011001101111011011011101111010111100110001100000"
  },
  "Hoy es el día 114 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_114_bc6e.m4a",
   "ms": 3854,
   "boca": "111101111011001101111011001111010111011110110110111101111001111001100011000000"
  },
  "Hoy es el día 115 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_115_a2a9.m4a",
   "ms": 3738,
   "boca": "111101111011101111001110111101001111011110111001101111010111100111001100000"
  },
  "Hoy es el día 116 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_116_7774.m4a",
   "ms": 3901,
   "boca": "1111011110110011110110111100111100011011110110110111100111101111001100111000000"
  },
  "Hoy es el día 117 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_117_dbc7.m4a",
   "ms": 3971,
   "boca": "11110111101100110111101111011110111011101111011110011011110101111001110011000000"
  },
  "Hoy es el día 118 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_118_ed19.m4a",
   "ms": 3924,
   "boca": "1111011110110011110110111011110110011011110111100011011110101111001110011000000"
  },
  "Hoy es el día 119 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_119_02ab.m4a",
   "ms": 3924,
   "boca": "1111011110110011110110111101111011011101111011110011011110101111001100011000000"
  },
  "Hoy es el día 120 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_120_03e9.m4a",
   "ms": 3715,
   "boca": "111101111011001111011101110111011101111011110011011110101111001110011000000"
  },
  "Hoy es el día 121 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_121_6b1f.m4a",
   "ms": 3808,
   "boca": "11110111101100110111101111011110001101111011011011110111100111101110011100000"
  },
  "Hoy es el día 122 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_122_5edb.m4a",
   "ms": 3831,
   "boca": "11110111101100111101101111011110011101111011110011011011101111000100011000000"
  },
  "Hoy es el día 123 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_123_3a38.m4a",
   "ms": 3878,
   "boca": "111101111011001111011010111011110001101111011011011110111100111100110011100000"
  },
  "Hoy es el día 124 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_124_d879.m4a",
   "ms": 3924,
   "boca": "1111011110110011011110101111011011001101111011011011101111010111100110011100000"
  },
  "Hoy es el día 125 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_125_20df.m4a",
   "ms": 3924,
   "boca": "1111011110110011011110101111011110011101111011011011110111100111101110011000000"
  },
  "Hoy es el día 126 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_126_a023.m4a",
   "ms": 3878,
   "boca": "111101111011001101111011110011011001101111011110011101111000111100110011100000"
  },
  "Hoy es el día 127 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_127_c271.m4a",
   "ms": 3971,
   "boca": "11110111101100111101101111011110011011101111011011011110111101111000110011100000"
  },
  "Hoy es el día 128 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_128_ba6f.m4a",
   "ms": 3878,
   "boca": "111101111011001111011011101111011001101111011011011110111100111100110011100000"
  },
  "Hoy es el día 129 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_129_17a8.m4a",
   "ms": 3878,
   "boca": "111101111011001111011011110111101001101111011011011110111100111100110011100000"
  },
  "Hoy es el día 130 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_130_7ee1.m4a",
   "ms": 3738,
   "boca": "111101111011101111001111011011001111011110111001101111000111100110011100000"
  },
  "Hoy es el día 131 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_131_3ea4.m4a",
   "ms": 4064,
   "boca": "1111011110111001101111011110111101110111011110110110111101111001111001100111000000"
  },
  "Hoy es el día 132 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_132_d8fc.m4a",
   "ms": 4040,
   "boca": "111101111011100111100111011110011110011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 133 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_133_ccae.m4a",
   "ms": 4040,
   "boca": "111101111011100111100111101011110011001111011110011011101111010111100110001100000"
  },
  "Hoy es el día 134 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_134_700c.m4a",
   "ms": 4110,
   "boca": "11110111101110011110111101011110110110011101111011110011011110101111001110011000000"
  },
  "Hoy es el día 135 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_135_8927.m4a",
   "ms": 4156,
   "boca": "111101111011101110111101110011011110110111011110110110111101111001111001100011000000"
  },
  "Hoy es el día 136 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_136_e90b.m4a",
   "ms": 4064,
   "boca": "1111011110111001111011110111101010111011110111101110011011110101111001110011000000"
  },
  "Hoy es el día 137 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_137_7adc.m4a",
   "ms": 4133,
   "boca": "11110111101110011110111101111001111011011101111011011011110011100111100110011100000"
  },
  "Hoy es el día 138 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_138_2f1a.m4a",
   "ms": 4087,
   "boca": "1111011110111001111011110111101111011001101111011011011101111000111100110011100000"
  },
  "Hoy es el día 139 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_139_47e0.m4a",
   "ms": 4040,
   "boca": "111101111011101110111101111011110011001111011110111011101111010111100110011100000"
  },
  "Hoy es el día 140 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_140_f79f.m4a",
   "ms": 3831,
   "boca": "11110111101100111100111101111011001101111011110011110111101111001110011000000"
  },
  "Hoy es el día 141 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_141_e2ef.m4a",
   "ms": 4040,
   "boca": "111101111011001111001111011110111011001101111011011011110111100111100110011100000"
  },
  "Hoy es el día 142 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_142_b5fb.m4a",
   "ms": 4064,
   "boca": "1111011110111011110011110111101110110011011110110110111011110101111001110011000000"
  },
  "Hoy es el día 143 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_143_9a4f.m4a",
   "ms": 4064,
   "boca": "1111011110110011110011110110111100110011110111101110011011110101111001110011000000"
  },
  "Hoy es el día 144 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_144_589b.m4a",
   "ms": 4133,
   "boca": "11110111101110111100111101101111011011001101111011011011110111100111100110011100000"
  },
  "Hoy es el día 145 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_145_c866.m4a",
   "ms": 4133,
   "boca": "11110111101100110110111101101101111010011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 146 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_146_d44e.m4a",
   "ms": 4064,
   "boca": "1111011110110011110011110111101010110011110111101110011011110101111001100011000000"
  },
  "Hoy es el día 147 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_147_2d4b.m4a",
   "ms": 4110,
   "boca": "11110111101100111100111101111001111011011110111101110011110111101111001110011000000"
  },
  "Hoy es el día 148 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_148_0d4f.m4a",
   "ms": 4110,
   "boca": "11110111101100111100111101111001110110011110111101110011011110101111001100011000000"
  },
  "Hoy es el día 149 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_149_47a2.m4a",
   "ms": 4064,
   "boca": "1111011110110011110111100111101111010011110111101110011011110101111001110011000000"
  },
  "Hoy es el día 150 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_150_c47f.m4a",
   "ms": 3831,
   "boca": "11110111101100110111101111011011001101111011011011110111100111100110011100000"
  },
  "Hoy es el día 151 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_151_1de2.m4a",
   "ms": 4087,
   "boca": "1111011110110011011110111101111010110011110111100110111011110101111001110011000000"
  },
  "Hoy es el día 152 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_152_faf4.m4a",
   "ms": 4087,
   "boca": "1111011110110011011110111011110011110011110111101011011011011110111100110011100000"
  },
  "Hoy es el día 153 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_153_43c2.m4a",
   "ms": 4087,
   "boca": "1111011110110011011110111011011011110011101111011011011110011110111100110011100000"
  },
  "Hoy es el día 154 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_154_2969.m4a",
   "ms": 4180,
   "boca": "111101111011001101111011110101111011110011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 155 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_155_9a08.m4a",
   "ms": 4203,
   "boca": "1111011110110011011110011110011110110110111011110110110111100111101111001100111000000"
  },
  "Hoy es el día 156 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_156_5067.m4a",
   "ms": 4110,
   "boca": "11110111101100110111101111011110010110011110111101110011011110101111001100011000000"
  },
  "Hoy es el día 157 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_157_c061.m4a",
   "ms": 4156,
   "boca": "111101111011001101111011110111101111010011101111011110011011110110111101110011100000"
  },
  "Hoy es el día 158 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_158_56e9.m4a",
   "ms": 4133,
   "boca": "11110111101100110111101111011101111011011101111011011011110011100111101110011000000"
  },
  "Hoy es el día 159 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_159_a589.m4a",
   "ms": 4110,
   "boca": "11110111101100110111101110111101110110011110111101110011011110101111001110011100000"
  },
  "Hoy es el día 160 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_160_f598.m4a",
   "ms": 3785,
   "boca": "1111011110110011110111101111011101110111101111001101111010111100110001100000"
  },
  "Hoy es el día 161 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_161_6f84.m4a",
   "ms": 4087,
   "boca": "1111011110111011101111011011110111101011101111011010011011110110111100110011100000"
  },
  "Hoy es el día 162 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_162_da51.m4a",
   "ms": 4087,
   "boca": "1111011110110011110111101111011110111011110111101110011110011100111100110011100000"
  },
  "Hoy es el día 163 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_163_80cf.m4a",
   "ms": 4133,
   "boca": "11110111101110111011110111100111100110011110111101111011011110100111100110011100000"
  },
  "Hoy es el día 164 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_164_b905.m4a",
   "ms": 4156,
   "boca": "111101111011101111011110111001101110110011101111011110011011110100111101100011000000"
  },
  "Hoy es el día 165 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_165_e25b.m4a",
   "ms": 4203,
   "boca": "1111011110111011101111011110011110110110011011110111100111011110101111001110011000000"
  },
  "Hoy es el día 166 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_166_334b.m4a",
   "ms": 4064,
   "boca": "1111011110110011110111100111101111011011101111011011011110011100111100110011000000"
  },
  "Hoy es el día 167 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_167_1784.m4a",
   "ms": 4180,
   "boca": "111101111011001111011110111101101111011011101111011110011110011100111100110011100000"
  },
  "Hoy es el día 168 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_168_c20a.m4a",
   "ms": 4133,
   "boca": "11110111101100111101111011110101111011011101111011011011110011110111100110011100000"
  },
  "Hoy es el día 169 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_169_b8ea.m4a",
   "ms": 4087,
   "boca": "1111011110110011011110111101111011110001101111011011011110111100111100110001100000"
  },
  "Hoy es el día 170 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_170_fe03.m4a",
   "ms": 3808,
   "boca": "11110111101110111101111011110011001101111011011011101111000111101110011100000"
  },
  "Hoy es el día 171 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_171_8063.m4a",
   "ms": 4087,
   "boca": "1111011110110011101111011110111101110011110111101110011011110100111100110011000000"
  },
  "Hoy es el día 172 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_172_c983.m4a",
   "ms": 4087,
   "boca": "1111011110111011101111011110011010110011110111101110011110111100111100110011100000"
  },
  "Hoy es el día 173 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_173_f6e1.m4a",
   "ms": 4156,
   "boca": "111101111011100111101101111000110111100111011110110110111011110101111001100111000000"
  },
  "Hoy es el día 174 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_174_eddc.m4a",
   "ms": 4133,
   "boca": "11110111101110111101101111000110111101101110111101111001101111010111100110001100000"
  },
  "Hoy es el día 175 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_175_0905.m4a",
   "ms": 4203,
   "boca": "1111011110111011101111011011011110110110011110111101110111011110100111101110011000000"
  },
  "Hoy es el día 176 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_176_9044.m4a",
   "ms": 4087,
   "boca": "1111011110110011110110111101111011011001101111011011011101111010111100111001100000"
  },
  "Hoy es el día 177 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_177_e74c.m4a",
   "ms": 4203,
   "boca": "1111011110111011110110111101111011110100111011110111100111100111001111001100111000000"
  },
  "Hoy es el día 178 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_178_ba2f.m4a",
   "ms": 4156,
   "boca": "111101111011101110111101101111011110111011110111101110111011110101111001100111000000"
  },
  "Hoy es el día 179 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_179_c13c.m4a",
   "ms": 4110,
   "boca": "11110111101100111101101111011110110110011110111101110011011110101111001110011000000"
  },
  "Hoy es el día 180 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_180_cf56.m4a",
   "ms": 3808,
   "boca": "11110111101100111101111011110110111011110110110111011110001111001100011000000"
  },
  "Hoy es el día 181 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_181_5a43.m4a",
   "ms": 3994,
   "boca": "11110111101110111101111011110111100011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 182 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_182_e241.m4a",
   "ms": 4087,
   "boca": "1111011110110011101101110111100111100111011110110110011011110101111001100011000000"
  },
  "Hoy es el día 183 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_183_92a5.m4a",
   "ms": 4064,
   "boca": "1111011110111001111011110110111100110011110111101110011011110101111000110011000000"
  },
  "Hoy es el día 184 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_184_cb21.m4a",
   "ms": 4087,
   "boca": "1111011110110011110111101101111011011001101111011011011101111010111100110011100000"
  },
  "Hoy es el día 185 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_185_ebaa.m4a",
   "ms": 4110,
   "boca": "11110111101110011011110111011101110110011110111101110011011110101111001110011000000"
  },
  "Hoy es el día 186 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_186_ee56.m4a",
   "ms": 4040,
   "boca": "111101111011001110110111100111101011001101111011011011110011100111100110011100000"
  },
  "Hoy es el día 187 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_187_1707.m4a",
   "ms": 4087,
   "boca": "1111011110111011110111101101111011011001101111011011011101111000111100110011100000"
  },
  "Hoy es el día 188 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_188_e3bb.m4a",
   "ms": 4064,
   "boca": "1111011110110011110111101111011110110011110111101110011011110101111001110011100000"
  },
  "Hoy es el día 189 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_189_a148.m4a",
   "ms": 4017,
   "boca": "111101111011001111011110111101111011011110111101111011110111100111101110011000000"
  },
  "Hoy es el día 190 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_190_ea01.m4a",
   "ms": 3785,
   "boca": "1111011110110011110111100111011001101111011011011101111010111100110011100000"
  },
  "Hoy es el día 191 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_191_5246.m4a",
   "ms": 4017,
   "boca": "111101111011001111011110111101110110011110111101110111011110100111101110011000000"
  },
  "Hoy es el día 192 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_192_4b53.m4a",
   "ms": 4064,
   "boca": "1111011110111011101111011110111101100111101111011110111100111001111001100111000000"
  },
  "Hoy es el día 193 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_193_1ae3.m4a",
   "ms": 4110,
   "boca": "11110111101110011110111101101110111100111011110110110111100111001111001100111000000"
  },
  "Hoy es el día 194 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_194_395f.m4a",
   "ms": 4110,
   "boca": "11110111101110111011110111001101110110011110111101110011011110101111001100011000000"
  },
  "Hoy es el día 195 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_195_4aa7.m4a",
   "ms": 4156,
   "boca": "111101111011101111011110110011011110110111011110110110111101111001111001110011000000"
  },
  "Hoy es el día 196 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_196_9ed7.m4a",
   "ms": 4017,
   "boca": "111101111011001111011110110111101111011101111011011011110011100111100110011100000"
  },
  "Hoy es el día 197 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_197_50b8.m4a",
   "ms": 4087,
   "boca": "1111011110110011110111101111011110111011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 198 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_198_f010.m4a",
   "ms": 4087,
   "boca": "1111011110110011101111011110101111010001101111011011011101111010111100110001100000"
  },
  "Hoy es el día 199 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_199_bd48.m4a",
   "ms": 4017,
   "boca": "111101111011001111011110111101111011011101111011110011011011100111100110011000000"
  },
  "Hoy es el día 200 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_200_e959.m4a",
   "ms": 3646,
   "boca": "1111011110111101011110010110011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 201 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_201_0b0a.m4a",
   "ms": 3854,
   "boca": "111101111011110111101111011101100111101111011100110111101001111011100111000000"
  },
  "Hoy es el día 202 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_202_9a50.m4a",
   "ms": 3831,
   "boca": "11110111101111000111100111100110011110111101110011110111101111001110011100000"
  },
  "Hoy es el día 203 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_203_583b.m4a",
   "ms": 3901,
   "boca": "1111011110111101011110101110111100111101111011110111100111001111001100111000000"
  },
  "Hoy es el día 204 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_204_efde.m4a",
   "ms": 3947,
   "boca": "1111011110111101111011001111011110011101111011110011110111100111101110011100000"
  },
  "Hoy es el día 205 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_205_9b56.m4a",
   "ms": 3947,
   "boca": "1111011110111100111011011101111011011101111011011011110111100111100111001100000"
  },
  "Hoy es el día 206 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_206_eba4.m4a",
   "ms": 3878,
   "boca": "111101111011101101111011110111100011011110111100111011110100111101110011100000"
  },
  "Hoy es el día 207 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_207_5e92.m4a",
   "ms": 3901,
   "boca": "1111011110111101011110111101110111011110111101110111011110101111001100011000000"
  },
  "Hoy es el día 208 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_208_4d65.m4a",
   "ms": 3947,
   "boca": "1111011110111101011110111101111010011110111101111011110111100111101110011100000"
  },
  "Hoy es el día 209 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_209_2de9.m4a",
   "ms": 3901,
   "boca": "1111011110111101011110111101110110011011110110110111011110001111001100011000000"
  },
  "Hoy es el día 210 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_210_6a6e.m4a",
   "ms": 3878,
   "boca": "111101111011110101110110111100110011011110111100111011110100111101110011000000"
  },
  "Hoy es el día 211 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_211_6c7e.m4a",
   "ms": 3924,
   "boca": "1111011110111101011110111101110110011110111101111011110111101111001110011000000"
  },
  "Hoy es el día 212 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_212_42cc.m4a",
   "ms": 3901,
   "boca": "1111011110111101011110111101111010111011110110110111100111001111001100011000000"
  },
  "Hoy es el día 213 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_213_47a6.m4a",
   "ms": 3971,
   "boca": "11110111101111010111101011011110110111011110110110111011110101111001100011000000"
  },
  "Hoy es el día 214 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_214_28f4.m4a",
   "ms": 4040,
   "boca": "111101111011110101111001101111011011011101111011011011101111010111100111001100000"
  },
  "Hoy es el día 215 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_215_be64.m4a",
   "ms": 3971,
   "boca": "11110111101101111011110011101111010111011110110110111011110101111001100111000000"
  },
  "Hoy es el día 216 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_216_5bb3.m4a",
   "ms": 4064,
   "boca": "1111011110111101011110011011110011110011101111011110011011110101111001110011000000"
  },
  "Hoy es el día 217 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_217_567a.m4a",
   "ms": 4156,
   "boca": "111101111011110101111011001111011110111011110111101110111011110101111001100111000000"
  },
  "Hoy es el día 218 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_218_70f4.m4a",
   "ms": 4064,
   "boca": "1111011110110110111011110111101110111011110111101110011011110101111001100011000000"
  },
  "Hoy es el día 219 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_219_dc96.m4a",
   "ms": 4087,
   "boca": "1111011110111100111011011011110111011101111011110111011101111010111100110001100000"
  },
  "Hoy es el día 220 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_220_839c.m4a",
   "ms": 3854,
   "boca": "111101111011110011110111101111011011101111011110011110111100111101110011000000"
  },
  "Hoy es el día 221 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_221_9444.m4a",
   "ms": 4040,
   "boca": "111101111011110101101101101111011011001111011110111011101111010111100110001100000"
  },
  "Hoy es el día 222 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_222_37b3.m4a",
   "ms": 4017,
   "boca": "111101111011110111101101101111011110011101111011011011110011101111001110011000000"
  },
  "Hoy es el día 223 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_223_4fed.m4a",
   "ms": 4087,
   "boca": "1111011110111101011110011110011011011001101111011011011101111010111100110011100000"
  },
  "Hoy es el día 224 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_224_4ce6.m4a",
   "ms": 4156,
   "boca": "111101111011110011101111001011110111100011101111011110011011110101111001100011000000"
  },
  "Hoy es el día 225 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_225_ce8e.m4a",
   "ms": 4180,
   "boca": "111101111011110101111001111001101111011011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 226 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_226_4d9f.m4a",
   "ms": 4087,
   "boca": "1111011110111101011011011011110111011001111011110111001101111010111100110001100000"
  },
  "Hoy es el día 227 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_227_3c4c.m4a",
   "ms": 4180,
   "boca": "111101111011110001101101101111001111010001101111011011011110111100111101110011000000"
  },
  "Hoy es el día 228 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_228_d827.m4a",
   "ms": 4087,
   "boca": "1111011110111100111011110011101111011001111011110011011101111000111100110011100000"
  },
  "Hoy es el día 229 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_229_1b6d.m4a",
   "ms": 4087,
   "boca": "1111011110111100111011110011110111011001111011110111001101111010111100110001100000"
  },
  "Hoy es el día 230 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_230_f638.m4a",
   "ms": 3924,
   "boca": "1111011110111101011110101111011011001101111011110011110111100111101110011000000"
  },
  "Hoy es el día 231 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_231_52bc.m4a",
   "ms": 4203,
   "boca": "1111011110111101011101101111011110111100111011110110110111100111101111001100011000000"
  },
  "Hoy es el día 232 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_232_395c.m4a",
   "ms": 4226,
   "boca": "1111011110111101011101101110111100111100111011110110110111101111000111101110011000000"
  },
  "Hoy es el día 233 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_233_d29a.m4a",
   "ms": 4226,
   "boca": "1111011110111101011101101110110111100110011110111100110111011110100111101110011000000"
  },
  "Hoy es el día 234 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_234_9dcf.m4a",
   "ms": 4226,
   "boca": "1111011110111101011110011110101111011011001101111011110011110111100111100110011100000"
  },
  "Hoy es el día 235 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_235_fa48.m4a",
   "ms": 4319,
   "boca": "111101111011110101111010111101011110110110011110111101110011011110100111101110011100000"
  },
  "Hoy es el día 236 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_236_5655.m4a",
   "ms": 4203,
   "boca": "1111011110111101011110101111011110110110011110111101110111011110101111001100011000000"
  },
  "Hoy es el día 237 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_237_f17d.m4a",
   "ms": 4319,
   "boca": "111101111011110101111010111101111011110110011011110110110111100111101111001100011000000"
  },
  "Hoy es el día 238 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_238_07b0.m4a",
   "ms": 4249,
   "boca": "1111011110111101011110101111011101111011011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 239 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_239_6ff0.m4a",
   "ms": 4226,
   "boca": "1111011110111101011101101110111101111011011101111011011011110111100111101110011100000"
  },
  "Hoy es el día 240 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_240_d3a7.m4a",
   "ms": 4017,
   "boca": "111101111011110101111010111101111010011110111101110011011110101111001100011000000"
  },
  "Hoy es el día 241 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_241_aa5e.m4a",
   "ms": 4203,
   "boca": "1111011110111101011011011110111101111010111011110110110111101111001111001110011000000"
  },
  "Hoy es el día 242 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_242_c426.m4a",
   "ms": 4272,
   "boca": "11110111101111010111100111101111011110110111101111011110111100111101111001100011000000"
  },
  "Hoy es el día 243 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_243_a88c.m4a",
   "ms": 4296,
   "boca": "11110111101111010111101011110110111100111011011110111100011011110100111100110011000000"
  },
  "Hoy es el día 244 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_244_840c.m4a",
   "ms": 4272,
   "boca": "11110111101111000110110111101101111011011001101111011011011110111100111101110011100000"
  },
  "Hoy es el día 245 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_245_9887.m4a",
   "ms": 4319,
   "boca": "111101111011110101101101111011011101110111011101111011011011110111100111101110011100000"
  },
  "Hoy es el día 246 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_246_4169.m4a",
   "ms": 4249,
   "boca": "1111011110111101011011011110111101111011011101111011011011110011110111100110001100000"
  },
  "Hoy es el día 247 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_247_08b3.m4a",
   "ms": 4272,
   "boca": "11110111101111010110110111101111001111011011110111101111011011110110111100110011100000"
  },
  "Hoy es el día 248 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_248_536f.m4a",
   "ms": 4319,
   "boca": "111101111011110101101101111001111011110110011011110111100111011110101111001110011000000"
  },
  "Hoy es el día 249 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_249_6e16.m4a",
   "ms": 4272,
   "boca": "11110111101111000110110111101111011110110011011110111100111011110100111101110011000000"
  },
  "Hoy es el día 250 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_250_b68a.m4a",
   "ms": 3994,
   "boca": "11110111101111001111011110111101011001111011110111011101111010111100110011100000"
  },
  "Hoy es el día 251 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_251_9dcf.m4a",
   "ms": 4226,
   "boca": "1111011110111101111011011110111101111010011101111011110011011110100111101110011100000"
  },
  "Hoy es el día 252 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_252_4624.m4a",
   "ms": 4249,
   "boca": "1111011110111101111011011110011110011110011110111101110011011110100111101110011100000"
  },
  "Hoy es el día 253 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_253_4a7e.m4a",
   "ms": 4272,
   "boca": "11110111101111001110110110111100111100110011110111101110011011110100111101110011000000"
  },
  "Hoy es el día 254 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_254_94fa.m4a",
   "ms": 4296,
   "boca": "11110111101111011110110111101100111101111001110111101101101111011110111100111001100000"
  },
  "Hoy es el día 255 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_255_c112.m4a",
   "ms": 4365,
   "boca": "1111011110111101011110011011110011101110111011110111101110011011110101111001110011100000"
  },
  "Hoy es el día 256 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_256_46aa.m4a",
   "ms": 4319,
   "boca": "111101111011110101111001101111011110110111011110111101110011011110101111001110011100000"
  },
  "Hoy es el día 257 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_257_af20.m4a",
   "ms": 4342,
   "boca": "111101111011101101101101101101111011110111011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 258 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_258_64cb.m4a",
   "ms": 4296,
   "boca": "11110111101111001110110110110111100111011101111011110111011101111010111100110011100000"
  },
  "Hoy es el día 259 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_259_d4a0.m4a",
   "ms": 4249,
   "boca": "1111011110110110111100111101111011110011101111011110111011101111010111100110001100000"
  },
  "Hoy es el día 260 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_260_0e3d.m4a",
   "ms": 3971,
   "boca": "11110111101111010110111101111011110011110111101110011011110101111001110011100000"
  },
  "Hoy es el día 261 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_261_ec22.m4a",
   "ms": 4226,
   "boca": "1111011110111101011110111101111011110111011110111101110011011110100111101110011100000"
  },
  "Hoy es el día 262 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_262_a751.m4a",
   "ms": 4272,
   "boca": "11110111101111010111101111010111101111000111011110110110111100111101111001100011000000"
  },
  "Hoy es el día 263 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_263_6681.m4a",
   "ms": 4296,
   "boca": "11110111101111010111011110111101111011110011101111011011011110011110111100110001100000"
  },
  "Hoy es el día 264 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_264_d99c.m4a",
   "ms": 4272,
   "boca": "11110111101111001110111101101101111011011001101111011011011110011100111101110011100000"
  },
  "Hoy es el día 265 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_265_eb43.m4a",
   "ms": 4365,
   "boca": "1111011110111101011110111101111011110111100111101111010110111011110101111001110011000000"
  },
  "Hoy es el día 266 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_266_8791.m4a",
   "ms": 4226,
   "boca": "1111011110111101011110111101111011110011001101111011011011110011110111100110011100000"
  },
  "Hoy es el día 267 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_267_a0db.m4a",
   "ms": 4342,
   "boca": "111101111011110101111011110111101101111011011110111101111011011110110111101110011100000"
  },
  "Hoy es el día 268 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_268_5c6f.m4a",
   "ms": 4319,
   "boca": "111101111011110101111011110101111001110110011011110110110111101111000111101110011000000"
  },
  "Hoy es el día 269 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_269_774a.m4a",
   "ms": 4296,
   "boca": "11110111101111010111101111010111101111011011101111011110011011110110111100110011100000"
  },
  "Hoy es el día 270 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_270_337e.m4a",
   "ms": 3971,
   "boca": "11110111101111010111101101111011011011101111011110011110111101111001110011100000"
  },
  "Hoy es el día 271 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_271_d6c6.m4a",
   "ms": 4226,
   "boca": "1111011110111101011110111101111011110110011110111101110111011110101111001110011000000"
  },
  "Hoy es el día 272 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_272_9ef9.m4a",
   "ms": 4226,
   "boca": "1111011110111101011110110111101111010110011110111101110011011110100111100110011100000"
  },
  "Hoy es el día 273 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_273_1c57.m4a",
   "ms": 4249,
   "boca": "1111011110111101011110111101111011011110011101111011011011110111100111100110001100000"
  },
  "Hoy es el día 274 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_274_914a.m4a",
   "ms": 4296,
   "boca": "11110111101111010111101101111000111101011001111011110111001101111010111100110001100000"
  },
  "Hoy es el día 275 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_275_ac24.m4a",
   "ms": 4365,
   "boca": "1111011110111101011110111101111011110111100111101111011110111011110101111001110011100000"
  },
  "Hoy es el día 276 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_276_e83d.m4a",
   "ms": 4272,
   "boca": "11110111101111010111101111011110111100111011110111101110111011110100111101110011100000"
  },
  "Hoy es el día 277 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_277_fdda.m4a",
   "ms": 4365,
   "boca": "1111011110111101011110111101111011011110110011011110110110111101111001111001100011000000"
  },
  "Hoy es el día 278 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_278_e508.m4a",
   "ms": 4319,
   "boca": "111101111011110101111011110101111011110110111011110110110111101111001111001100011000000"
  },
  "Hoy es el día 279 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_279_1117.m4a",
   "ms": 4272,
   "boca": "11110111101111010111101111011110111100111011110111101110111011110100111101110011100000"
  },
  "Hoy es el día 280 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_280_c25c.m4a",
   "ms": 3947,
   "boca": "1111011110111101111011101111011110101111011110111001101111010111100110001100000"
  },
  "Hoy es el día 281 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_281_fd50.m4a",
   "ms": 4156,
   "boca": "111101111011110101101110111101111011110111011110111100111100111101111001100011000000"
  },
  "Hoy es el día 282 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_282_7b68.m4a",
   "ms": 4249,
   "boca": "1111011110111101011110111101111011110110011011110110110111011110100111101110011100000"
  },
  "Hoy es el día 283 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_283_2c60.m4a",
   "ms": 4272,
   "boca": "11110111101111010111101101111010111101110111011110110110111101111001111001110011000000"
  },
  "Hoy es el día 284 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_284_d7ea.m4a",
   "ms": 4249,
   "boca": "1111011110111100111101101111000110111101101110111101111001101111010111100110001100000"
  },
  "Hoy es el día 285 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_285_ea33.m4a",
   "ms": 4319,
   "boca": "111101111011110101111011110011011110110110011110111101110011011110101111001110011100000"
  },
  "Hoy es el día 286 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_286_b1c3.m4a",
   "ms": 4226,
   "boca": "1111011110111101011110111100111101110111011110111101011011110011110111101110011100000"
  },
  "Hoy es el día 287 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_287_badd.m4a",
   "ms": 4272,
   "boca": "11110111101111011110111011110111101110111011110111101110011011110101111001110011000000"
  },
  "Hoy es el día 288 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_288_a392.m4a",
   "ms": 4296,
   "boca": "11110111101111010111101111011110101111011011110111101111011011110101111001110011000000"
  },
  "Hoy es el día 289 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_289_1084.m4a",
   "ms": 4249,
   "boca": "1111011110111101011110111100111101111011011101111011011011110011110111100110001100000"
  },
  "Hoy es el día 290 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_290_163a.m4a",
   "ms": 4017,
   "boca": "111101111011110101111011110111100110011011110110110111101111001111001100011000000"
  },
  "Hoy es el día 291 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_291_3d95.m4a",
   "ms": 4180,
   "boca": "111101111011110101101111011110111101111011101111011011011110011110111100110001100000"
  },
  "Hoy es el día 292 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_292_7e9d.m4a",
   "ms": 4249,
   "boca": "1111011110111101011110111101111011110110011101111011110011110011110111100110011100000"
  },
  "Hoy es el día 293 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_293_5f24.m4a",
   "ms": 4296,
   "boca": "11110111101111010111011110110110111011110011101111011110011110111100111101110011100000"
  },
  "Hoy es el día 294 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_294_43b4.m4a",
   "ms": 4226,
   "boca": "1111011110111100111101111011100111101011001111011110111001101111010111100110001100000"
  },
  "Hoy es el día 295 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_295_2b88.m4a",
   "ms": 4365,
   "boca": "1111011110111101011110111101111011110110110011110111101110011011110110111101110011100000"
  },
  "Hoy es el día 296 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_296_d75e.m4a",
   "ms": 4249,
   "boca": "1111011110111101011101111011110111101011001101111011011011101111010111100111001110000"
  },
  "Hoy es el día 297 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_297_6e18.m4a",
   "ms": 4296,
   "boca": "11110111101111010111101111011110101111011011101111011011011110011110111101110011100000"
  },
  "Hoy es el día 298 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_298_e8ab.m4a",
   "ms": 4319,
   "boca": "111101111011110101111011110101111001110110011011110110110111101111001111001110011000000"
  },
  "Hoy es el día 299 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_299_1894.m4a",
   "ms": 4249,
   "boca": "1111011110111101011110111101111011110011001101111011110011101111010111100111001110000"
  },
  "Hoy es el día 300 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_300_d092.m4a",
   "ms": 3622,
   "boca": "1111011110111101011110010110011101111011011011110111101111001110011100000"
  },
  "Hoy es el día 301 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_301_ee02.m4a",
   "ms": 3808,
   "boca": "11110111101101110111101111010110011110111101110011011110101111001110011000000"
  },
  "Hoy es el día 302 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_302_8a60.m4a",
   "ms": 3831,
   "boca": "11110111101101100111101011010110011101111011110011011110101111001100011000000"
  },
  "Hoy es el día 303 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_303_5e36.m4a",
   "ms": 3854,
   "boca": "111101111011110101110110111100110011110111101111011011110101111001110011000000"
  },
  "Hoy es el día 304 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_304_0fe0.m4a",
   "ms": 3947,
   "boca": "1111011110110110011110100111101011001101111011011011110111100111100110011100000"
  },
  "Hoy es el día 305 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_305_a2a7.m4a",
   "ms": 3947,
   "boca": "1111011110110110011011011101110111011110111101111011110111100111100110011100000"
  },
  "Hoy es el día 306 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_306_1483.m4a",
   "ms": 3831,
   "boca": "11110111101111010111011110011110011101111011110011011110100111101110011000000"
  },
  "Hoy es el día 307 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_307_a73b.m4a",
   "ms": 3878,
   "boca": "111101111011011001111011110111101011101111011110011110111100111101110011000000"
  },
  "Hoy es el día 308 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_308_4ed0.m4a",
   "ms": 3901,
   "boca": "1111011110110111011110111011110110011110111101110111011110001111001100011000000"
  },
  "Hoy es el día 309 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_309_582e.m4a",
   "ms": 3854,
   "boca": "111101111011011011101101111010110011110111101110111011110101111001100011000000"
  },
  "Hoy es el día 310 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_310_f5c2.m4a",
   "ms": 3854,
   "boca": "111101111011110100110110110110110011011110110110111101111001111001100111000000"
  },
  "Hoy es el día 311 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_311_4bfe.m4a",
   "ms": 3924,
   "boca": "1111011110111101011110111101111011011101111011011011110011100111101110011100000"
  },
  "Hoy es el día 312 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_312_fec4.m4a",
   "ms": 3878,
   "boca": "111101111011110101110110110111101011101111011011011110111100111101110011100000"
  },
  "Hoy es el día 313 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_313_dfd1.m4a",
   "ms": 3947,
   "boca": "1111011110110111011110101101111010011101111011011011110111100111100110001100000"
  },
  "Hoy es el día 314 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_314_dcd3.m4a",
   "ms": 4040,
   "boca": "111101111011011001111001101101111011011101111011011011101111000111100110001100000"
  },
  "Hoy es el día 315 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_315_3a3e.m4a",
   "ms": 3947,
   "boca": "1111011110111101011110101110111011001101111011011011101111000111101110011100000"
  },
  "Hoy es el día 316 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_316_4221.m4a",
   "ms": 4064,
   "boca": "1111011110111101011101111011110011110011101111011011011110111100111100110011000000"
  },
  "Hoy es el día 317 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_317_c7de.m4a",
   "ms": 4133,
   "boca": "11110111101101101110110101111001111011001101111011011011110111100111100110011100000"
  },
  "Hoy es el día 318 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_318_1e54.m4a",
   "ms": 4064,
   "boca": "1111011110110111011110011011101111011011101111011011011110111101111001110011000000"
  },
  "Hoy es el día 319 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_319_c9ef.m4a",
   "ms": 4087,
   "boca": "1111011110110110111011011011110111011001101111011011011101111010111100110001100000"
  },
  "Hoy es el día 320 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_320_dc42.m4a",
   "ms": 3854,
   "boca": "111101111011011001101111011110011011101111011011011110111100111100110011000000"
  },
  "Hoy es el día 321 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_321_0422.m4a",
   "ms": 4087,
   "boca": "1111011110111100011110011101111011110011110111101110011011110101111001110011000000"
  },
  "Hoy es el día 322 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_322_58c6.m4a",
   "ms": 4064,
   "boca": "1111011110111101011110111101111010110011110111100110111011110101111001100011000000"
  },
  "Hoy es el día 323 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_323_05a9.m4a",
   "ms": 4087,
   "boca": "1111011110111100111011110010111011110011101111011011011110011100111101110011100000"
  },
  "Hoy es el día 324 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_324_ecae.m4a",
   "ms": 4133,
   "boca": "11110111101111001110111100101111011011001111011110111011101111010111100110001100000"
  },
  "Hoy es el día 325 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_325_3b40.m4a",
   "ms": 4156,
   "boca": "111101111011011011110101101011101110110011110111101110111011110101111001100011000000"
  },
  "Hoy es el día 326 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_326_41f6.m4a",
   "ms": 4087,
   "boca": "1111011110110110011110011101111011011001111011110111011101111010111100110001100000"
  },
  "Hoy es el día 327 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_327_f261.m4a",
   "ms": 4180,
   "boca": "111101111011110011101111001111011110111011101111011011011110111100111100110011100000"
  },
  "Hoy es el día 328 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_328_3027.m4a",
   "ms": 4087,
   "boca": "1111011110110110011011110011100111011001111011110011011101111010111100110011100000"
  },
  "Hoy es el día 329 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_329_55c3.m4a",
   "ms": 4110,
   "boca": "11110111101111001110111100111101110110011110111101110111011110101111001100011000000"
  },
  "Hoy es el día 330 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_330_98a3.m4a",
   "ms": 3947,
   "boca": "1111011110111101011101101111011011001101111011011011101111000111101110011100000"
  },
  "Hoy es el día 331 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_331_4ab0.m4a",
   "ms": 4203,
   "boca": "1111011110111101011101101111011110111100111011110110110111101111001111001100011000000"
  },
  "Hoy es el día 332 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_332_0d36.m4a",
   "ms": 4203,
   "boca": "1111011110111101011101101110111100101100111011110110110111100111101111001100011000000"
  },
  "Hoy es el día 333 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_333_6f7e.m4a",
   "ms": 4226,
   "boca": "1111011110111101011101101110110111101110011110111101110011011110100111101110011000000"
  },
  "Hoy es el día 334 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_334_b3c6.m4a",
   "ms": 4226,
   "boca": "1111011110111101011101011110100111101011001101111011011011101111000111101110011000000"
  },
  "Hoy es el día 335 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_335_70d0.m4a",
   "ms": 4319,
   "boca": "111101111011110101110110111101011110110111011101111011110011011011101111001110011000000"
  },
  "Hoy es el día 336 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_336_bb8e.m4a",
   "ms": 4203,
   "boca": "1111011110111101011101101111011110110110011110111101110111011110101111001100111000000"
  },
  "Hoy es el día 337 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_337_b6e8.m4a",
   "ms": 4272,
   "boca": "11110111101111010011011011110111101111011011101111011011011110011100111100110011100000"
  },
  "Hoy es el día 338 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_338_1484.m4a",
   "ms": 4272,
   "boca": "11110111101111010111011011101111011110110011011110110110111101111001111001100011000000"
  },
  "Hoy es el día 339 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_339_9a6d.m4a",
   "ms": 4226,
   "boca": "1111011110111101011101101110111101111011011101111011011011110111100111101110011100000"
  },
  "Hoy es el día 340 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_340_7a0b.m4a",
   "ms": 4017,
   "boca": "111101111011110101110110111101111011011101111011110011110111101111001110011000000"
  },
  "Hoy es el día 341 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_341_5519.m4a",
   "ms": 4226,
   "boca": "1111011110111100011110101111011110111101011101111011110011110111100111101110011000000"
  },
  "Hoy es el día 342 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_342_4fd5.m4a",
   "ms": 4249,
   "boca": "1111011110111101011101101111011110010111011110111101111011110011110111100110011100000"
  },
  "Hoy es el día 343 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_343_9e37.m4a",
   "ms": 4249,
   "boca": "1111011110110110011110011110111011011011011101111011011011110011110111100110001100000"
  },
  "Hoy es el día 344 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_344_e2c8.m4a",
   "ms": 4319,
   "boca": "111101111011110101111001111011001101111011011101111011110011110011100111101110011000000"
  },
  "Hoy es el día 345 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_345_8504.m4a",
   "ms": 4342,
   "boca": "111101111011011001111000111101001111011011001111011110011011101111010111100110011100000"
  },
  "Hoy es el día 346 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_346_e7a1.m4a",
   "ms": 4296,
   "boca": "11110111101111010111011011110111101011110011101111011110011011110110111101110011100000"
  },
  "Hoy es el día 347 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_347_bd6a.m4a",
   "ms": 4296,
   "boca": "11110111101101100111100011101101111011011001101111011011011101111010111100110001100000"
  },
  "Hoy es el día 348 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_348_5290.m4a",
   "ms": 4249,
   "boca": "1111011110110110011011011110111100111011101111011110111001101111010111100110011100000"
  },
  "Hoy es el día 349 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_349_7071.m4a",
   "ms": 4249,
   "boca": "1111011110110110011110011110111101111011001111011110111001101111010111100110001100000"
  },
  "Hoy es el día 350 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_350_a73c.m4a",
   "ms": 3971,
   "boca": "11110111101101100110110110111101011001111011110111011101111000111100110011100000"
  },
  "Hoy es el día 351 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_351_8622.m4a",
   "ms": 4203,
   "boca": "1111011110110110111011011011011110111100011110111101110011011110101111001100011000000"
  },
  "Hoy es el día 352 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_352_3d21.m4a",
   "ms": 4249,
   "boca": "1111011110110110011110011110111101111011001101111011011011101111010111100110001100000"
  },
  "Hoy es el día 353 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_353_265e.m4a",
   "ms": 4272,
   "boca": "11110111101101101110110110111101111011110011101111011011011011011110111100110011100000"
  },
  "Hoy es el día 354 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_354_d40f.m4a",
   "ms": 4296,
   "boca": "11110111101101101111010111101100110111011001111011110111001101111010111100110001100000"
  },
  "Hoy es el día 355 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_355_6d67.m4a",
   "ms": 4365,
   "boca": "1111011110110110111011011011110011101110110011110111101110011011110101111001100011000000"
  },
  "Hoy es el día 356 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_356_bc24.m4a",
   "ms": 4319,
   "boca": "111101111011110100110110110110111101011110011101111011110011110011110111100110011100000"
  },
  "Hoy es el día 357 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_357_c919.m4a",
   "ms": 4319,
   "boca": "111101111011110001101101101101101111011110011101111011011011110011110111101110011100000"
  },
  "Hoy es el día 358 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_358_975a.m4a",
   "ms": 4296,
   "boca": "11110111101101100111100110111101110111011001111011110111001101111010111100110011100000"
  },
  "Hoy es el día 359 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_359_7962.m4a",
   "ms": 4296,
   "boca": "11110111101101101110110110111101111011011001101111011011011101111010111100110001100000"
  },
  "Hoy es el día 360 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_360_6932.m4a",
   "ms": 3971,
   "boca": "11110111101101110111101111011110011011101111011110011110111100111101110011100000"
  },
  "Hoy es el día 361 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_361_9eb9.m4a",
   "ms": 4226,
   "boca": "1111011110111100011110111101111011110110011110111100110111011110100111101110011100000"
  },
  "Hoy es el día 362 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_362_1527.m4a",
   "ms": 4226,
   "boca": "1111011110111100011110111101011110010111011110111101110011011110100111100110011100000"
  },
  "Hoy es el día 363 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_363_adf8.m4a",
   "ms": 4249,
   "boca": "1111011110111100011110111101011011110011001111011110011011101111010111100111001100000"
  },
  "Hoy es el día 364 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_364_b630.m4a",
   "ms": 4296,
   "boca": "11110111101111000111101111011100110111101001111011110111001101111010111100110011100000"
  },
  "Hoy es el día 365 de 365 días para las elecciones.": {
   "a": "assets/audio/goblin_hoy_es_el_dia_365_b927.m4a",
   "ms": 4342,
   "boca": "111101111011110101111011110111101111011011011101111011011011110011110111101110011100000"
  },
  "Mi tenebroso señor, esta se llama Sentencia en re menor.": {
   "a": "assets/audio/goblin_mi_tenebroso_senor_esta_se_0087.m4a",
   "ms": 3042,
   "boca": "1110111101110111101111000000110111101111011011101110111101110"
  },
  "Mi malignidad, hoy no hemos gastado nada. Me tiemblan las manos.": {
   "a": "assets/audio/goblin_mi_malignidad_hoy_no_hemos_dffe.m4a",
   "ms": 4319,
   "boca": "111101111011110000011110111101111011110110000000000000000000000001100111101110111000000"
  },
  "¡Oíd, oíd! Hoy queda prohibido oír. Ya podéis dejarlo.": {
   "a": "assets/audio/goblin_oid_oid_hoy_queda_prohibido_e193.m4a",
   "ms": 4644,
   "boca": "111100001111000000000000000000011110111101111011110000000000000000000000001111011110101100000"
  },
  "Mi señor, he apuntado vuestro suspiro. Por triplicado.": {
   "a": "assets/audio/goblin_mi_senor_he_apuntado_vuestro_7895.m4a",
   "ms": 3831,
   "boca": "11110111101000001111011110111100111100111100000000000000000000111101010110100"
  },
  "Vuestra Oscuridad, los esqueletos os apoyan. No tienen lengua para decir lo contrario.": {
   "a": "assets/audio/goblin_vuestra_oscuridad_los_esqueletos_os_564f.m4a",
   "ms": 5526,
   "boca": "011101111001111011000001111011011101111011101101000000000000000000000000111011110111101011110101111011001100000"
  },
  "¡Protesto! Mi cliente ya estaba muerto por dentro.": {
   "a": "assets/audio/goblin_protesto_mi_cliente_ya_estaba_68ac.m4a",
   "ms": 3251,
   "boca": "110110010000000000000000000001101111001111001111011101011011000000"
  },
  "Mi señor, las ventanas las tapiasteis en el último asedio": {
   "a": "assets/audio/goblin_mi_senor_las_ventanas_las_e6a9.m4a",
   "ms": 3088,
   "boca": "11110111101000000111101111010110110111011110111101111011100000"
  },
  "Mi señor, a nadie. El vino viene de camino. Andando": {
   "a": "assets/audio/goblin_mi_senor_a_nadie_el_08b1.m4a",
   "ms": 4807,
   "boca": "1111011110100000111101110000000000000000000001111011110111101000000000000000000000000001111010000"
  },
  "Mi malignidad, a mí no, por favor. Os toco algo para brindar": {
   "a": "assets/audio/goblin_mi_malignidad_a_mi_no_5319.m4a",
   "ms": 4342,
   "boca": "111101111011110000011110111000001110111100000000000000000000001110110111101111000001100"
  },
  "Mi malignidad, aburrido, pero vitalicio. Si ganamos": {
   "a": "assets/audio/goblin_mi_malignidad_aburrido_pero_vitalicio_fa9c.m4a",
   "ms": 4156,
   "boca": "111101111011110000011110111100000001111011110001000000000000000000000001111011100000"
  },
  "Vuestra Oscuridad, el premio no trae dinero. No merece la pena": {
   "a": "assets/audio/goblin_vuestra_oscuridad_el_premio_no_8944.m4a",
   "ms": 4365,
   "boca": "0111011110011110110000011101111011101111010000000000000000000000000001111011011110100000"
  },
  "Vuestra Oscuridad, cerrar antes ahorra una vela. Lo apruebo": {
   "a": "assets/audio/goblin_vuestra_oscuridad_cerrar_antes_ahorra_15f2.m4a",
   "ms": 4272,
   "boca": "01110111100111101100000001111011011110111101111010000000000000000000000000111101110000"
  },
  "Mi señor, apunto «aullar» en la agenda. Después de cenar": {
   "a": "assets/audio/goblin_mi_senor_apunto_aullar_en_a0cd.m4a",
   "ms": 4551,
   "boca": "11110111101000001111011110001111011110001111010111100000000000000000000000111011110111101000"
  },
  "Mi malignidad, aullad bajito. Los lobos también votan": {
   "a": "assets/audio/goblin_mi_malignidad_aullad_bajito_los_8ec5.m4a",
   "ms": 3947,
   "boca": "1111011110111100000111101101001001000000000000000000000011110111001111011101000"
  },
  "Mi señor, con un tal Belcebú. Firmó con una cruz": {
   "a": "assets/audio/goblin_mi_senor_con_un_tal_d65f.m4a",
   "ms": 3715,
   "boca": "111101111010000001111001111000101000000000000000000000001111010111100111000"
  },
  "Mi señor, lo apunté a medianoche, para no equivocarme": {
   "a": "assets/audio/goblin_mi_senor_lo_apunte_a_5af3.m4a",
   "ms": 3181,
   "boca": "1111011110100000011110110111101111011100000001111011011101100000"
  },
  "Mi señor, ¿os gusta? Es un réquiem, pero con ritmo": {
   "a": "assets/audio/goblin_mi_senor_os_gusta_es_384e.m4a",
   "ms": 3947,
   "boca": "1111011110100000111101111000000000000000000000111101111011100000011110111100000"
  },
  "Mi malignidad, ¿os agrada? La compuse para un funeral que se suspendió": {
   "a": "assets/audio/goblin_mi_malignidad_os_agrada_la_4009.m4a",
   "ms": 4528,
   "boca": "1111011110111100000111101111000000000000000000000011110101111011110011110111101111011001100"
  },
  "Vuestra Oscuridad, ¿así está bien? Tengo otra más triste": {
   "a": "assets/audio/goblin_vuestra_oscuridad_asi_esta_bien_3426.m4a",
   "ms": 3924,
   "boca": "0111011110011110110000011110101111011000000000000000000000111101111010011100100"
  },
  "Que tengáis pesadillas bonitas, mi señor": {
   "a": "assets/audio/goblin_que_tengais_pesadillas_bonitas_mi_a8b4.m4a",
   "ms": 2090,
   "boca": "111101110111101110111101100000001111011100"
  },
  "Buenas noches, Vuestra Oscuridad. No os mordáis la capa": {
   "a": "assets/audio/goblin_buenas_noches_vuestra_oscuridad_no_9e5b.m4a",
   "ms": 3924,
   "boca": "0111101111001000000011101110011110000000000000000000000111101111011101101101000"
  },
  "Mi señor, ¿tiene cita previa para mataros?": {
   "a": "assets/audio/goblin_mi_senor_tiene_cita_previa_02b1.m4a",
   "ms": 2299,
   "boca": "1111011110100000011110011110111101111001111000"
  },
  "Mi señor, otro elegido. Voy buscando el impreso": {
   "a": "assets/audio/goblin_mi_senor_otro_elegido_voy_a6e5.m4a",
   "ms": 3762,
   "boca": "1111011110100000111011110011110000000000000000000000011110101111011011100100"
  },
  "Mi señor, este viene a mataros. Lo apunto en «varios»": {
   "a": "assets/audio/goblin_mi_senor_este_viene_a_168c.m4a",
   "ms": 4110,
   "boca": "11110111101000001110111101111001111000000000000000000000011110111101110000111100000"
  },
  "Mi señor, le he dado el formulario de duelo. Cuarenta páginas, por triplicado": {
   "a": "assets/audio/goblin_mi_senor_le_he_dado_d3fc.m4a",
   "ms": 5132,
   "boca": "1111011110100000011110111100111101111010111000000000000000000000000111101111001110000000110110110110000"
  },
  "Mi señor, el formulario de duelo. Que lo traiga firmado por su madre": {
   "a": "assets/audio/goblin_mi_senor_el_formulario_de_f3ed.m4a",
   "ms": 4481,
   "boca": "111101111010000011100111101111011110000000000000000000000001111011110011110110111101100000"
  },
  "Mi señor, a la cola de la mazmorra. Tiene el número cuarenta y tres": {
   "a": "assets/audio/goblin_mi_senor_a_la_cola_7c4e.m4a",
   "ms": 4296,
   "boca": "11110111101000001111011110111100011110000000000000000000000011110111101011110110110000"
  },
  "Mi señor, a la mazmorra. Allí abajo hay otros tres elegidos": {
   "a": "assets/audio/goblin_mi_senor_a_la_mazmorra_9a38.m4a",
   "ms": 4342,
   "boca": "111101111010000011110101111010000000000000000000000111101111011110011001111010011010000"
  },
  "Mi señor, apunto: profecía no cumplida. Otra más": {
   "a": "assets/audio/goblin_mi_senor_apunto_profecia_no_4341.m4a",
   "ms": 4110,
   "boca": "11110111101000001101111011000011110011110011011110000000000000000000000111101110000"
  },
  "Mi señor, carta del reino vecino. La leo": {
   "a": "assets/audio/goblin_mi_senor_carta_del_reino_a32d.m4a",
   "ms": 3437,
   "boca": "111101111010000001111011110111101011000000000000000000000000111101100"
  },
  "Mi señor, ha llegado el cuervo del reino vecino": {
   "a": "assets/audio/goblin_mi_senor_ha_llegado_el_0db7.m4a",
   "ms": 2554,
   "boca": "1111011110100000111101111010111101111011110100100000"
  },
  "Mi señor, correo del reino vecino. Huele a lavanda. Mala señal": {
   "a": "assets/audio/goblin_mi_senor_correo_del_reino_1dd8.m4a",
   "ms": 5503,
   "boca": "111101111010000001111011110111101100100000000000000000000000001111011110001000000000000000000000011110111010000"
  },
  "Mi señor, contesto que sí. Con lacre negro y mi mejor letra": {
   "a": "assets/audio/goblin_mi_senor_contesto_que_si_693d.m4a",
   "ms": 4180,
   "boca": "111101111010000001111010101111000000000000000000000011110011110111101111011101100100"
  },
  "Mi señor, firmado y al cuervo. Que vuele": {
   "a": "assets/audio/goblin_mi_senor_firmado_y_al_9ca5.m4a",
   "ms": 3320,
   "boca": "1111011110100000001111011110110111011000000000000000000000111101100"
  },
  "Mi señor, aceptado. Lo mando antes de que os arrepintáis": {
   "a": "assets/audio/goblin_mi_senor_aceptado_lo_mando_d465.m4a",
   "ms": 4156,
   "boca": "111101111010000011010011110000000000000000000001111011110111101011110111010011000000"
  },
  "Mi señor, contesto que no. Con educación y un poco de veneno": {
   "a": "assets/audio/goblin_mi_senor_contesto_que_no_2a32.m4a",
   "ms": 4133,
   "boca": "11110111101000000111011011010100000000000000000000001111001101111011011011110010000"
  },
  "Mi señor, «no» en tres idiomas. Para que no haya dudas": {
   "a": "assets/audio/goblin_mi_senor_no_en_tres_03d1.m4a",
   "ms": 4389,
   "boca": "1111011110100000011110000000011101111011101000000000000000000000000111011110111101110000"
  },
  "Mi señor, rechazado. Les mando también una mancha de tinta, por si acaso": {
   "a": "assets/audio/goblin_mi_senor_rechazado_les_mando_6af9.m4a",
   "ms": 4899,
   "boca": "11110111101000000111011110100000000000000000000011110111101111011110110111101101100001111010110000"
  },
  "¿Al cuervo, mi señor? Es el único que sabe el camino": {
   "a": "assets/audio/goblin_al_cuervo_mi_senor_es_7f45.m4a",
   "ms": 3599,
   "boca": "110111101100011110101100000000000000000000011110111101111011110011000000"
  },
  "Mi señor, es una carta. No se puede fulminar. Bueno, ya no está": {
   "a": "assets/audio/goblin_mi_senor_es_una_carta_8bbe.m4a",
   "ms": 5759,
   "boca": "11110111101000001111011011101100000000000000000000011110101111011110111000000000000000000000001111000000011110101100"
  },
  "Mi señor, la carta ha ardido. Contesto «fuego», entonces": {
   "a": "assets/audio/goblin_mi_senor_la_carta_ha_9db0.m4a",
   "ms": 4807,
   "boca": "1111011110100000011110101111011110000000000000000000000011110110110000000111101000001101110110000"
  },
  "Mi señor, ¿la carta a la mazmorra? Vale. Celda tres, junto al calcetín": {
   "a": "assets/audio/goblin_mi_senor_la_carta_a_b119.m4a",
   "ms": 6014,
   "boca": "1111011110100000011011110111100111100000000000000000000000111100000000000000000000001111001111000000000111101011011010000"
  },
  "Mi señor, carta encerrada. No creo que se escape: no tiene piernas": {
   "a": "assets/audio/goblin_mi_senor_carta_encerrada_no_ea99.m4a",
   "ms": 4807,
   "boca": "1111011110100000011101110111100000000000000000000000111101111011110011110000000111011101110000000"
  },
  "Mi señor, el reino vecino pregunta por su cuervo. Les he dicho que está de vacaciones": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_6e60.m4a",
   "ms": 5224,
   "boca": "111101111010000011110111101111001111011101111011101000000000000000000000011110111101011011110111011100000"
  },
  "Mi señor, el reino vecino dice que su carta llegó tostada. Esperan que fuera un sí": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_0ad4.m4a",
   "ms": 5248,
   "boca": "111101111010000011110111100011110101101111011110011110110110100000000000000000000001101111011011110011110"
  },
  "Mi señor, el reino vecino reclama la carta que encerramos. Dicen que no ha hecho nada": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_dc66.m4a",
   "ms": 5317,
   "boca": "11110111101000001111011110101111010111101101101101000111100000000000000000000000000011110111101110111100100"
  },
  "Mi señor, el reino vecino pide visitar a su carta en la mazmorra. Los domingos": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_10cd.m4a",
   "ms": 5085,
   "boca": "111101111010000011110111100111100111101101111010111010010100011010000000000000000000000111101111010000"
  },
  "Mi señor, el reino vecino agradece que aceptarais la guerra de los martes. Este martes no pueden: tienen boda": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_f8a6.m4a",
   "ms": 6618,
   "boca": "1111011110100000111101111010111101111001101101001111001101111011100110000000000000000000000000011011110011110011110000000111101110000"
  },
  "Mi señor, el reino vecino retira la guerra de los martes. Dicen que la pasan a los jueves": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_ff2e.m4a",
   "ms": 5573,
   "boca": "1111011110100000111101111010111101011110111101111010110001000000000000000000000000011011110111101111011011010000"
  },
  "Mi señor, la gallina ya tiene pasaporte del reino vecino. Os manda un huevo de recuerdo": {
   "a": "assets/audio/goblin_mi_senor_la_gallina_ya_f2a5.m4a",
   "ms": 5364,
   "boca": "111101111010000001111011110110111011110110111101111010010000000000000000000000001111011110111101111001100000"
  },
  "Mi señor, la gallina ha vuelto. Dice que allí no la entendían": {
   "a": "assets/audio/goblin_mi_senor_la_gallina_ha_adbe.m4a",
   "ms": 4203,
   "boca": "1111011110100000011110011110111001000000000000000000000000110111100111101100111100000"
  },
  "Mi señor, el reino vecino nos devuelve la sal. Con un poco de pimienta, de intereses": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_efa8.m4a",
   "ms": 5642,
   "boca": "11110111101000001111011110101111011110111101110110000000000000000000000001111001111010111100110000001110111000000"
  },
  "Mi señor, el reino vecino ha comido soso toda la semana. Dicen que ahora nos odian un poquito más": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_7125.m4a",
   "ms": 6014,
   "boca": "1111011110100000111101111001111010111101111011011110111011000000000000000000000000011110111101111011110111101010110100000"
  },
  "Mi señor, el reino vecino dice que la torre sigue en pie y que eso no era lo hablado": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_5afd.m4a",
   "ms": 4272,
   "boca": "11110111101000001111011110101111010110111011110111101110111100111101111011110110110000"
  },
  "Mi señor, el reino vecino ha construido una torre más alta. Por despecho": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_cfe3.m4a",
   "ms": 4853,
   "boca": "11110111101000001111011110011110011100111101110111100110110000000000000000000000000011110011010000"
  },
  "Mi señor, la boda del príncipe vecino con el dragón se aplaza. El dragón quiere conocerle antes": {
   "a": "assets/audio/goblin_mi_senor_la_boda_del_8763.m4a",
   "ms": 5782,
   "boca": "11110111101000000111101111011110111101111011110111101111011000000000000000000000000011110111101111011101111010000000"
  },
  "Mi señor, el príncipe del reino vecino os da las gracias. Mucho. Por escrito y llorando": {
   "a": "assets/audio/goblin_mi_senor_el_principe_del_3bb1.m4a",
   "ms": 6525,
   "boca": "11110111101000001110111101111011110111011110111101101110000000000000000000000000001110111000000000000000000001111001111011110100100"
  },
  "Mi señor, el reino vecino dice que el órgano ya suena más bajito. Pero más triste": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_957c.m4a",
   "ms": 5387,
   "boca": "111101111010000011110111101011110111100111101111001111011110111100100000000000000000000000001111011011100100"
  },
  "Mi señor, el reino vecino ha contratado a un gaitero. Lo notaréis por la tarde": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_184e.m4a",
   "ms": 4992,
   "boca": "1111011110100000111101111010111100111101111011101001100000000000000000000000011110111100111101110000"
  },
  "Mi señor, ya somos dueños de medio pozo. De la mitad seca": {
   "a": "assets/audio/goblin_mi_senor_ya_somos_duenos_151b.m4a",
   "ms": 4180,
   "boca": "111101111010000000111101110111101111011011000000000000000000000000111101111010110100"
  },
  "Mi señor, el reino vecino se queda el pozo entero. Dice que ya lo ha decorado": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_e3dd.m4a",
   "ms": 5016,
   "boca": "11110111101000001111011110101111011011110011011001101000000000000000000000001101101111011110011110100"
  },
  "Mi señor, el reino vecino no vino a invadirnos el jueves. Se les pasó la hora": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_e477.m4a",
   "ms": 5132,
   "boca": "1111011110100000111101111000111101111011110111101111001100000000000000000000000000011110011110111101000"
  },
  "Mi señor, el reino vecino ha movido la invasión al año que viene. Por cortesía": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_d312.m4a",
   "ms": 4992,
   "boca": "1111011110100000111101111001111011110111101111011110111101111000000000000000000000000011011011110100"
  },
  "Mi señor, los cuervos han vuelto a nuestras almenas. Ahora opinan de nosotros": {
   "a": "assets/audio/goblin_mi_senor_los_cuervos_han_37ac.m4a",
   "ms": 4853,
   "boca": "11110111101000000111011110111101111011101111011000000000000000000000000001111011011110110010000000"
  },
  "Mi señor, el reino vecino ha puesto espantapájaros. Los cuervos se han hecho amigos suyos": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_309b.m4a",
   "ms": 5550,
   "boca": "111101111010000011110111100111100011011011110110010000000000000000000000000011101111011110110111101111011011000"
  },
  "Mi señor, la visita del rey vecino se comió la despensa entera. Dejaron una nota muy amable": {
   "a": "assets/audio/goblin_mi_senor_la_visita_del_9921.m4a",
   "ms": 5805,
   "boca": "111101111010000001111011110111101110111101110111101111011110100101000000000000000000000001111011110111101111011100000"
  },
  "Mi señor, el rey vecino dice que se ha ofendido, pero que en el fondo se alegra: la cuesta es muy empinada": {
   "a": "assets/audio/goblin_mi_senor_el_rey_vecino_78bc.m4a",
   "ms": 5573,
   "boca": "1111011110100000111101111011110110100111101011011110000000111011110011110111101110000011001101111011110010110100"
  },
  "Mi señor, ya no está el cartel. Ahora el camino dice «Bienvenidos». Asusta más": {
   "a": "assets/audio/goblin_mi_senor_ya_no_esta_9475.m4a",
   "ms": 6478,
   "boca": "1111011110100000001111010111011001100000000000000000000011110111101111011011000000111101101000000000000000000000001111010111100000"
  },
  "Mi señor, el reino vecino ha puesto otro cartel enfrente: «Aquí sí hay esperanza». Qué provocación": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_55bb.m4a",
   "ms": 5968,
   "boca": "111101111010000011110111101111011011101111011110111101110010000110111101110111100010000000000000000000000101111010111000"
  },
  "Mi señor, nos devuelven la niebla. Algo más fina: la han lavado": {
   "a": "assets/audio/goblin_mi_senor_nos_devuelven_la_a749.m4a",
   "ms": 4505,
   "boca": "1111011110100000011110111101111010000000000000000000000000011110111101111000011110111100000"
  },
  "Mi señor, la boda del reino vecino salió soleada. Dicen que fue horrible": {
   "a": "assets/audio/goblin_mi_senor_la_boda_del_70be.m4a",
   "ms": 4853,
   "boca": "11110111101000000111101111011110110011110111101111010000000000000000000000000011110010011110100000"
  },
  "Mi señor, el archivero vecino os agradece la tinta azul. Se ha desmayado igual, de la emoción": {
   "a": "assets/audio/goblin_mi_senor_el_archivero_vecino_b133.m4a",
   "ms": 6084,
   "boca": "11110111101000001111001111011101111011110111101111011110100110000000000000000000000011110111101111011110000011110100111000"
  },
  "Mi señor, el archivero del reino vecino ha dimitido. Por fin": {
   "a": "assets/audio/goblin_mi_senor_el_archivero_del_bfe8.m4a",
   "ms": 4203,
   "boca": "1111011110100000111100111101111011110110111100111001010000000000000000000000110011100"
  },
  "Mi señor, quedasteis segundo en el concurso de risas malvadas. Ganó la tetera otra vez": {
   "a": "assets/audio/goblin_mi_senor_quedasteis_segundo_en_1147.m4a",
   "ms": 5457,
   "boca": "11110111101000000111100111101111011101110111101111011011110010000000000000000000000000111101111011110011010000"
  },
  "Mi señor, la tetera ganó el concurso de risas malvadas. Sin rival": {
   "a": "assets/audio/goblin_mi_senor_la_tetera_gano_24d8.m4a",
   "ms": 4667,
   "boca": "1111011110100000011110111101111011101111011110110011110100000000000000000000000001111011110000"
  },
  "Mi señor, el topo ha movido la frontera otro palmo. Tenemos un granero más": {
   "a": "assets/audio/goblin_mi_senor_el_topo_ha_7a1b.m4a",
   "ms": 4899,
   "boca": "11110111101000001110110111101111010111011110011011000000000000000000000000011110111101111010110000"
  },
  "Mi señor, el reino vecino ha detenido al topo. Le acusan de espionaje": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_c80a.m4a",
   "ms": 4690,
   "boca": "1111011110100000111101111010111101101111010011000000000000000000000000011110111101110111100000"
  },
  "Mi señor, la semana de paz con el reino vecino ha ido bien. Proponen otra, sin compromiso": {
   "a": "assets/audio/goblin_mi_senor_la_semana_de_4343.m4a",
   "ms": 5828,
   "boca": "111101111010000001111011110101100011110111101101111011110110000000000000000000000001101111011110000011110110111100100"
  },
  "Mi señor, el reino vecino dice que sin paz tampoco tienen prisa": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_d8a2.m4a",
   "ms": 3529,
   "boca": "11110111101000001111011110001111010111101100110011101101101110000000100"
  },
  "Mi señor, el perro ya lleva bozal. Dos de las cabezas lo aceptan": {
   "a": "assets/audio/goblin_mi_senor_el_perro_ya_7398.m4a",
   "ms": 4528,
   "boca": "1111011110100000111101111011110111001110000000000000000000000001101111011110110110110011000"
  },
  "Mi señor, el reino vecino se ha comprado un gato de tres cabezas. Hay tensión": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_0abf.m4a",
   "ms": 5178,
   "boca": "11110111101000001111011110011110111101111011110111011110111101110010000000000000000000000011110110011100"
  },
  "Mi señor, el verdugo ha vuelto del reino vecino. Ahora cuenta un chiste antes de cada cabeza": {
   "a": "assets/audio/goblin_mi_senor_el_verdugo_ha_262c.m4a",
   "ms": 5550,
   "boca": "111101111010000011110111101011101011110110100100000000000000000000000001111001111011101110111101010111101100010"
  },
  "Mi señor, el bufón vecino ha venido igual. Está en la puerta haciendo malabares": {
   "a": "assets/audio/goblin_mi_senor_el_bufon_vecino_6947.m4a",
   "ms": 4946,
   "boca": "111101111010000011110101111001111011110110110000000000000000000000110111101011110101111011110100000"
  },
  "Mi señor, el reino vecino agradece los rayos más discretos. Las gallinas vuelven a poner": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_05b1.m4a",
   "ms": 5526,
   "boca": "111101111010000011110111101011110111100111101111001111010110010000000000000000000000011110111101011110110111000"
  },
  "Mi señor, las gallinas del reino vecino ponen huevos negros. Os echan la culpa": {
   "a": "assets/audio/goblin_mi_senor_las_gallinas_del_8ddc.m4a",
   "ms": 5155,
   "boca": "11110111101000000111101111001111011110011110011110111101011001000000000000000000000001111011110011101100"
  },
  "Mi señor, en el reino vecino ya sois candidato. Os votan por miedo. Como aquí": {
   "a": "assets/audio/goblin_mi_senor_en_el_reino_2508.m4a",
   "ms": 6200,
   "boca": "1111011110100000111101111011101111001111011110111100000000000000000000000001111011110111100010000000000000000000000111100110"
  },
  "Mi señor, el reino vecino ha elegido rey a una cabra. Les va bien": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_3814.m4a",
   "ms": 4598,
   "boca": "11110111101000001111011110101111011110111101111011110011000000000000000000000000111101111000"
  },
  "Mi señor, el troll vecino ya cobra en nuestro puente. Más caro, pero con simpatía": {
   "a": "assets/audio/goblin_mi_senor_el_troll_vecino_3f7f.m4a",
   "ms": 5387,
   "boca": "111101111010000011101111010111101101111001101101100000000000000000000000001111011110000001111011110111011000"
  },
  "Mi señor, el troll vecino se ha montado un puente propio. Sin río": {
   "a": "assets/audio/goblin_mi_senor_el_troll_vecino_b715.m4a",
   "ms": 4551,
   "boca": "11110111101000001110111101011110111101111011011110011100000000000000000000000001111011110100"
  },
  "Mi señor, la guerra fría va bien. Nos han mandado una bufanda": {
   "a": "assets/audio/goblin_mi_senor_la_guerra_fria_103c.m4a",
   "ms": 4342,
   "boca": "111101111010000001111011110111101011000000000000000000000000111101111011110111101100110"
  },
  "Mi señor, el reino vecino ha cambiado la guerra fría por una templada. De primavera": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_3609.m4a",
   "ms": 5178,
   "boca": "11110111101000001111011110101111001111011110111100011110111100100011010000000000000000000000111101111000"
  },
  "Mi señor, la reina vecina sirvió la sopa de la mazmorra en su banquete. Se rindieron tres duques": {
   "a": "assets/audio/goblin_mi_senor_la_reina_vecina_252a.m4a",
   "ms": 5991,
   "boca": "111101111010000001111011110011110111101111011110111100111101001110001000000000000000000000000001111011110111100010010000"
  },
  "Mi señor, la reina vecina se ha inventado su propia sopa triste. Es peor": {
   "a": "assets/audio/goblin_mi_senor_la_reina_vecina_68f5.m4a",
   "ms": 4992,
   "boca": "1111011110100000011110111100111100011110101111011001101111011101100100000000000000000000000110011110"
  },
  "Mi señor, el reino vecino ya tiene nuestra hora. Ahora allí también es siempre de noche": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_c4ef.m4a",
   "ms": 5317,
   "boca": "11110111101000001111011110101111001101111011011110000000000000000000000011110111101111011110111101111000000"
  },
  "Mi señor, el reino vecino sigue una hora por delante. Y presume": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_74fb.m4a",
   "ms": 4412,
   "boca": "11110111101000001111011110011110111101111011101101110000000000000000000000000111101111000"
  },
  "Mi señor, el dragón ya ha vuelto. Trae una multa en la cola": {
   "a": "assets/audio/goblin_mi_senor_el_dragon_ya_ee40.m4a",
   "ms": 4180,
   "boca": "111101111010000011110111101111011100100000000000000000000000111101111010111100110000"
  },
  "Mi señor, el dragón sigue en la plaza del reino vecino. Le han puesto una fuente alrededor": {
   "a": "assets/audio/goblin_mi_senor_el_dragon_sigue_6cbb.m4a",
   "ms": 5480,
   "boca": "11110111101000001111011110111101111011101111011110110110000000000000000000000001111001110111100111101110111100"
  },
  "Mi señor, el reino vecino nos devuelve el libro de reclamaciones. Lleno": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_c7e3.m4a",
   "ms": 4667,
   "boca": "1111011110100000111101111001111011110111101111011011101010011000000000000000000000000001111000"
  },
  "Mi señor, el reino vecino ha empezado otro libro de reclamaciones. Solo para vos": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_fd0c.m4a",
   "ms": 5317,
   "boca": "11110111101000001111011110101111011011011110111101111011101010011000000000000000000000000001111011110110000"
  },
  "Mi señor, el reino vecino ha recibido sus planes secretos. Ya no son secretos, pero gracias": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_922b.m4a",
   "ms": 5968,
   "boca": "111101111010000011110111100011110110111101111011110110110000000000000000000000000001111011110011101000000011110100100000"
  },
  "Mi señor, el reino vecino ha cambiado sus planes secretos. Los nuevos nos los mandan el lunes": {
   "a": "assets/audio/goblin_mi_senor_el_reino_vecino_a275.m4a",
   "ms": 5759,
   "boca": "11110111101000001111011110001111001111011110011110010010000000000000000000000000001111011110111101111011110110000000"
  },
  "Mi señor, el rey vecino os ha mandado una pulsera de la amistad. Negra, por respeto": {
   "a": "assets/audio/goblin_mi_senor_el_rey_vecino_7ee8.m4a",
   "ms": 5480,
   "boca": "11110111101000000111101101111011110111101111010111101101110000111000000000000000000000111101100001111010110100"
  },
  "Mi señor, el rey vecino ha marcado él solo la casilla de «ya veremos»": {
   "a": "assets/audio/goblin_mi_senor_el_rey_vecino_a70e.m4a",
   "ms": 3785,
   "boca": "1111011110100000111101111011110111011110111101111011101101000000111101000000"
  },
  "¡Para la campaña, mi señor!": {
   "a": "assets/audio/goblin_para_la_campana_mi_senor_afd7.m4a",
   "ms": 1416,
   "boca": "11110110111100000011110111100"
  },
  "¡Una para redes!": {
   "a": "assets/audio/goblin_una_para_redes_0168.m4a",
   "ms": 790,
   "boca": "1111011110111000"
  },
  "¡Mi señor, sonreíd por dentro, que se nota fuera!": {
   "a": "assets/audio/goblin_mi_senor_sonreid_por_dentro_c070.m4a",
   "ms": 2786,
   "boca": "11110111100000001111011011110111100000001111011110011110"
  },
  "¡Esta va para el calendario del reino!": {
   "a": "assets/audio/goblin_esta_va_para_el_calendario_c131.m4a",
   "ms": 1625,
   "boca": "110111101111001111011110111100000"
  },
  "¡Una para mi madre, que no se cree que trabajo aquí!": {
   "a": "assets/audio/goblin_una_para_mi_madre_que_b102.m4a",
   "ms": 2322,
   "boca": "11101111011110100000011110101111011110110110000"
  },
  "¡Mi señor, no miréis a la cámara, que ya sabemos cómo acaba!": {
   "a": "assets/audio/goblin_mi_senor_no_mireis_a_8bd3.m4a",
   "ms": 3297,
   "boca": "111101111000000011110111101101111011000000111101111011101111011110"
  },
  "¡Para el cartel de «Se busca votante»!": {
   "a": "assets/audio/goblin_para_el_cartel_de_se_5be7.m4a",
   "ms": 1904,
   "boca": "111101111011110000000111100111101100000"
  },
  "¡Una de cercanía con el pueblo, pero sin el pueblo!": {
   "a": "assets/audio/goblin_una_de_cercania_con_el_5f90.m4a",
   "ms": 2485,
   "boca": "11110101101111010111101111000000001111011100111100"
  },
  "¡Mi señor, poned cara de bajar impuestos!": {
   "a": "assets/audio/goblin_mi_senor_poned_cara_de_9cca.m4a",
   "ms": 2136,
   "boca": "1111011100000001111001111011011110111011000"
  },
  "¡Esta para el álbum de ministros!": {
   "a": "assets/audio/goblin_esta_para_el_album_de_d496.m4a",
   "ms": 1370,
   "boca": "1101111011110111101111011000"
  },
  "¡Una informal, de las que se preparan tres días!": {
   "a": "assets/audio/goblin_una_informal_de_las_que_c21b.m4a",
   "ms": 2345,
   "boca": "11110011110100000011110111101011110111001110000"
  },
  "¡Para demostrar que seguís vivo, mi señor!": {
   "a": "assets/audio/goblin_para_demostrar_que_seguis_vivo_c71a.m4a",
   "ms": 2020,
   "boca": "11110110111101111011011110000011110111100"
  },
  "¡Mi señor, el lado bueno! El otro. Bueno, el casco entero.": {
   "a": "assets/audio/goblin_mi_senor_el_lado_bueno_1a45.m4a",
   "ms": 5248,
   "boca": "111101111000001111011110110000000000000000000001111011100000000000000000000001111000000111011110111101100"
  },
  "¡Una para ligar, la mía!": {
   "a": "assets/audio/goblin_una_para_ligar_la_mia_cae9.m4a",
   "ms": 1324,
   "boca": "111101111011110000111101100"
  },
  "¡Para el sello de correos, mi señor!": {
   "a": "assets/audio/goblin_para_el_sello_de_correos_ad32.m4a",
   "ms": 1788,
   "boca": "111101111011011110110000001111011110"
  },
  "¡Que se vea que aquí hay buen ambiente!": {
   "a": "assets/audio/goblin_que_se_vea_que_aqui_b80c.m4a",
   "ms": 1486,
   "boca": "111101111010011110111101100110"
  },
  "¡Mi señor, decid «patata»! O «mazmorra», lo que os salga.": {
   "a": "assets/audio/goblin_mi_senor_decid_patata_o_8c0e.m4a",
   "ms": 4621,
   "boca": "111101111000000110110000011011011000000000000000000001111000001111011110100011110111101111000"
  },
  "¡Esta para las monedas nuevas!": {
   "a": "assets/audio/goblin_esta_para_las_monedas_nuevas_e61b.m4a",
   "ms": 1324,
   "boca": "100111101101111011110111000"
  },
  "¡Una antes de que me despidan!": {
   "a": "assets/audio/goblin_una_antes_de_que_me_2a52.m4a",
   "ms": 1300,
   "boca": "111101111011011101001111000"
  },
  "¡Para la memoria anual del terror!": {
   "a": "assets/audio/goblin_para_la_memoria_anual_del_d65a.m4a",
   "ms": 1393,
   "boca": "1111011110111101111010101100"
  },
  "¡Mi señor, haced como que me apreciáis!": {
   "a": "assets/audio/goblin_mi_senor_haced_como_que_f8c6.m4a",
   "ms": 1858,
   "boca": "11110111100001111001111011110101110000"
  },
  "¡Una espontánea, no os mováis en media hora!": {
   "a": "assets/audio/goblin_una_espontanea_no_os_movais_a0bf.m4a",
   "ms": 2299,
   "boca": "1111001101111010000011110111101111011110111100"
  },
  "¡Para el periódico de la mañana, que es el único que hay!": {
   "a": "assets/audio/goblin_para_el_periodico_de_la_9570.m4a",
   "ms": 2531,
   "boca": "111101111010111101101111000000011110111100111101000"
  },
  "¡Esta la cuelgo en la taberna!": {
   "a": "assets/audio/goblin_esta_la_cuelgo_en_la_767e.m4a",
   "ms": 1184,
   "boca": "101111011110111101110110"
  },
  "¡Mi señor, así, como si supierais gobernar!": {
   "a": "assets/audio/goblin_mi_senor_asi_como_si_9f34.m4a",
   "ms": 2485,
   "boca": "11110111100011011100000001111011110111100111101100"
  },
  "¡Una de equipo! Yo soy el equipo.": {
   "a": "assets/audio/goblin_una_de_equipo_yo_soy_f406.m4a",
   "ms": 2508,
   "boca": "111101001011000000000000000000000011110111101001000"
  },
  "¡Para el expediente de ascenso!": {
   "a": "assets/audio/goblin_para_el_expediente_de_ascenso_fb3a.m4a",
   "ms": 1324,
   "boca": "111100001111001111001100110"
  },
  "¡Que conste que hoy habéis venido a trabajar!": {
   "a": "assets/audio/goblin_que_conste_que_hoy_habeis_ee28.m4a",
   "ms": 1788,
   "boca": "110111011011110111101111010011101110"
  },
  "¡Mi señor, menos ojos rojos, que sale movida!": {
   "a": "assets/audio/goblin_mi_senor_menos_ojos_rojos_5773.m4a",
   "ms": 2786,
   "boca": "11110111100000001111011011110101100000000111101111011110"
  },
  "¡Una para el museo, sección de cosas que dan miedo!": {
   "a": "assets/audio/goblin_una_para_el_museo_seccion_74a7.m4a",
   "ms": 2647,
   "boca": "11110111101001111000000001001111001101100111101111000"
  },
  "¡Para los elfos, para que rabien!": {
   "a": "assets/audio/goblin_para_los_elfos_para_que_5bab.m4a",
   "ms": 1649,
   "boca": "111101110010000000011110111101000"
  },
  "¡Esta es para la felicitación de las fiestas oscuras!": {
   "a": "assets/audio/goblin_esta_es_para_la_felicitacion_e2a0.m4a",
   "ms": 2345,
   "boca": "10011100111100111010100111101001111001000111100"
  },
  "¡Mi señor, un gesto amable! Vale, era mucho pedir.": {
   "a": "assets/audio/goblin_mi_senor_un_gesto_amable_6bca.m4a",
   "ms": 3762,
   "boca": "1111011110000111101011110111000000000000000000000011110000001111010111101000"
  },
  "¡Una para el concurso de goblin del mes!": {
   "a": "assets/audio/goblin_una_para_el_concurso_de_f5d2.m4a",
   "ms": 1695,
   "boca": "1111011101110111101111011110010000"
  },
  "¡Para la portada de «Tiranos de hoy»!": {
   "a": "assets/audio/goblin_para_la_portada_de_tiranos_bb3d.m4a",
   "ms": 1742,
   "boca": "11110110111101100000001111010111100"
  },
  "¡Que salga el trono, que costó un dineral!": {
   "a": "assets/audio/goblin_que_salga_el_trono_que_5e13.m4a",
   "ms": 2020,
   "boca": "11110111101111000000001011101111011110000"
  },
  "¡Mi señor, barbilla arriba! Si es que la tenéis ahí dentro.": {
   "a": "assets/audio/goblin_mi_senor_barbilla_arriba_si_5f66.m4a",
   "ms": 3785,
   "boca": "1111011110000001111011110111100000000000000000000011110111101111011110100100"
  },
  "¡Una de lunes, aunque sea jueves!": {
   "a": "assets/audio/goblin_una_de_lunes_aunque_sea_2591.m4a",
   "ms": 1765,
   "boca": "111101111000000000110110111011110000"
  },
  "¡Para enseñársela a la oposición!": {
   "a": "assets/audio/goblin_para_ensenarsela_a_la_oposicion_b7ab.m4a",
   "ms": 1509,
   "boca": "1111001111001111011010110111000"
  },
  "¡Esta va al formulario de fotos obligatorias!": {
   "a": "assets/audio/goblin_esta_va_al_formulario_de_54ce.m4a",
   "ms": 2067,
   "boca": "110111100111101111011011011110111011110000"
  },
  "¡Mi señor, quietos todos, hasta el verdugo!": {
   "a": "assets/audio/goblin_mi_senor_quietos_todos_hasta_681e.m4a",
   "ms": 2508,
   "boca": "111101111000000001111000111100000001100111100111100"
  },
  "¡Una para el fondo de pantalla de la bola de cristal!": {
   "a": "assets/audio/goblin_una_para_el_fondo_de_12d8.m4a",
   "ms": 2159,
   "boca": "11110111101111010110111100111101010000011000"
  },
  "¡Para que los niños se coman la sopa!": {
   "a": "assets/audio/goblin_para_que_los_ninos_se_dbe4.m4a",
   "ms": 1509,
   "boca": "1110111011110011011110101101100"
  },
  "¡Mi señor, naturalidad! Como la tenéis ensayada.": {
   "a": "assets/audio/goblin_mi_senor_naturalidad_como_la_4eb1.m4a",
   "ms": 3297,
   "boca": "111101111000011110111101000000000000000000001111011110111101011100"
  },
  "¡Esta para el aniversario de la conquista!": {
   "a": "assets/audio/goblin_esta_para_el_aniversario_de_28e2.m4a",
   "ms": 1718,
   "boca": "11011110111101111011110111011001100"
  },
  "¡Una por si mañana no estamos ninguno!": {
   "a": "assets/audio/goblin_una_por_si_manana_no_8058.m4a",
   "ms": 1718,
   "boca": "11110111101111011110011110111101110"
  },
  "¡Para el libro de familia, que ya os considero un padre!": {
   "a": "assets/audio/goblin_para_el_libro_de_familia_df6a.m4a",
   "ms": 2554,
   "boca": "1111011110111101111000000011110110111101111001100000"
  },
  "¡Que se note que la campaña va en serio!": {
   "a": "assets/audio/goblin_que_se_note_que_la_e314.m4a",
   "ms": 1695,
   "boca": "1111011110111101011110111100110110"
  },
  "¡Mi señor, otra, que he salido con los ojos cerrados!": {
   "a": "assets/audio/goblin_mi_senor_otra_que_he_5241.m4a",
   "ms": 2879,
   "boca": "1111011110000011110100000011110111100111101111001111011000"
  },
  "¡Una para el tablón de empleado del siglo!": {
   "a": "assets/audio/goblin_una_para_el_tablon_de_7ddc.m4a",
   "ms": 1788,
   "boca": "111101111011110111101111011100110110"
  },
  "¡Para los enanos, en tamaño pequeño!": {
   "a": "assets/audio/goblin_para_los_enanos_en_tamano_d4cd.m4a",
   "ms": 1904,
   "boca": "111100111101100000011101111010101100000"
  },
  "¡La última, mi señor! Como las cincuenta y una anteriores.": {
   "a": "assets/audio/goblin_la_ultima_mi_senor_como_cb66.m4a",
   "ms": 3808,
   "boca": "11110011110000011110111100000000000000000000011110101111011110111101111000000"
  },
  "¿Se me oye? ¿Se me ve? ¡Pues allá voy!": {
   "a": "assets/audio/goblin_se_me_oye_se_me_e0e6.m4a",
   "ms": 3715,
   "boca": "111101111010000000000000000000001111011110000000000000000000001111011110100"
  },
  "Mi señor, lo votasteis dormido y con la mano levantada": {
   "a": "assets/audio/goblin_mi_senor_lo_votasteis_dormido_e702.m4a",
   "ms": 3019,
   "boca": "1111011110100000011110111011101111011110111101111011100110000"
  },
  "Mi señor, lo ha pedido la Reina para no vernos": {
   "a": "assets/audio/goblin_mi_senor_lo_ha_pedido_b398.m4a",
   "ms": 2601,
   "boca": "11110111101000000111101111011110111101111001100000000"
  },
  "Mi señor, fue el verdugo, que dice que cortar a distancia relaja": {
   "a": "assets/audio/goblin_mi_senor_fue_el_verdugo_2c7e.m4a",
   "ms": 3437,
   "boca": "111101111010000000111101111010000001111011101101111010111011110100100"
  },
  "Mi señor, el castillo huele a ceniza y hay que airear": {
   "a": "assets/audio/goblin_mi_senor_el_castillo_huele_155c.m4a",
   "ms": 2879,
   "boca": "1111011110100000111101101011110111011110011110100110111100"
  },
  "Mi señor, lo firmasteis creyendo que era la carta del desayuno": {
   "a": "assets/audio/goblin_mi_senor_lo_firmasteis_creyendo_d51c.m4a",
   "ms": 3297,
   "boca": "111101111010000001111011100111011110111001111010111101101001010000"
  },
  "Mi señor, un elfo de recursos goblins dijo que éramos más felices lejos": {
   "a": "assets/audio/goblin_mi_senor_un_elfo_de_7507.m4a",
   "ms": 3854,
   "boca": "111101111010000011110101111001111011110110110110111101111011011110101100110000"
  },
  "Mi señor, hay huelga de escaleras y nadie puede subir": {
   "a": "assets/audio/goblin_mi_senor_hay_huelga_de_1ef2.m4a",
   "ms": 2879,
   "boca": "1111011110100000111101111011110111101001111010011110101100"
  },
  "Mi señor, se ahorra en velas, lo dijo el tesorero antes de irse a la playa": {
   "a": "assets/audio/goblin_mi_senor_se_ahorra_en_4f05.m4a",
   "ms": 4110,
   "boca": "11110111101000000011110111100111100000001111001111011110111101101111010111001100000"
  },
  "Mi señor, la oposición lo prometió y nos adelantamos por si acaso": {
   "a": "assets/audio/goblin_mi_senor_la_oposicion_lo_702c.m4a",
   "ms": 3460,
   "boca": "1111011110100000011101111011110111101111011110111011110011110101110000"
  },
  "Mi señor, el troll de la puerta está de baja y no abre nadie": {
   "a": "assets/audio/goblin_mi_senor_el_troll_de_44b1.m4a",
   "ms": 3112,
   "boca": "111101111010000011101111011101110110011110111100011110101000000"
  },
  "Mi señor, lo ha implantado un goblin que ya ha sido ascendido a otra cosa": {
   "a": "assets/audio/goblin_mi_senor_lo_ha_implantado_c046.m4a",
   "ms": 3646,
   "boca": "1111011110100000011110101111011110111100011110111101011110111100101100000"
  },
  "Mi señor, fumigan el trono contra las polillas del mal": {
   "a": "assets/audio/goblin_mi_senor_fumigan_el_trono_ff40.m4a",
   "ms": 2833,
   "boca": "111101111010000000111101111011110111101100111100010011000"
  },
  "Mi señor, en el edicto ponía trabajo en casa del Tele, y Tele no aparece": {
   "a": "assets/audio/goblin_mi_senor_en_el_edicto_c21f.m4a",
   "ms": 3994,
   "boca": "11110111101000001111011101101111011110011100111101101110000000100111101111000000"
  },
  "Mi señor, la bola de cristal nueva había que amortizarla": {
   "a": "assets/audio/goblin_mi_senor_la_bola_de_8361.m4a",
   "ms": 2879,
   "boca": "1111011110100000011110111011011110111101110111100101100100"
  },
  "Mi señor, es por conciliar: tengo tres mil hijos y una olla al fuego": {
   "a": "assets/audio/goblin_mi_senor_es_por_conciliar_5e57.m4a",
   "ms": 3878,
   "boca": "111101111010000011101111010111100000000111100111101111011001111011011000110000"
  },
  "Mi señor, el abogado dice que presentarse en persona es anticonstitucional": {
   "a": "assets/audio/goblin_mi_senor_el_abogado_dice_cfa6.m4a",
   "ms": 3808,
   "boca": "11110111101000001111011110111011110111101111010011110111101101011010100111000"
  },
  "Mi señor, el limpiador barrió la hoja de asistencia y no consta nadie": {
   "a": "assets/audio/goblin_mi_senor_el_limpiador_barrio_cc42.m4a",
   "ms": 3715,
   "boca": "111101111010000011110111101111011110110111101100111001001111011001111000000"
  },
  "Mi señor, lo recomendó el médico, que también teletrabaja y no lo hemos visto": {
   "a": "assets/audio/goblin_mi_senor_lo_recomendo_el_7acf.m4a",
   "ms": 4156,
   "boca": "111101111010000001111011110111101110010000000111101111010111101110011110111001000000"
  },
  "Mi señor, se llama jornada oscura flexible y suena a que mandáis más": {
   "a": "assets/audio/goblin_mi_senor_se_llama_jornada_3d9f.m4a",
   "ms": 3762,
   "boca": "1111011110100000001111011011110111100111011011110111101111001111011100110000"
  },
  "Mi señor, nadie lo sabe, pero llegó un cuervo y todos nos fuimos corriendo": {
   "a": "assets/audio/goblin_mi_senor_nadie_lo_sabe_4740.m4a",
   "ms": 3971,
   "boca": "11110111101000000111101111011100000011110111100111101011110111001111001111000000"
  },
  "¿Se me oye? ¿Se me oye ahora?": {
   "a": "assets/audio/goblin_se_me_oye_se_me_666a.m4a",
   "ms": 2368,
   "boca": "011110110110000000000000000000000111101111011100"
  },
  "¡Alguien se ha dejado el micro abierto!": {
   "a": "assets/audio/goblin_alguien_se_ha_dejado_el_52b1.m4a",
   "ms": 1625,
   "boca": "111101101111001111011101111000100"
  },
  "Estás en silencio. Estás en silencio. ¡ESTÁS EN SILENCIO!": {
   "a": "assets/audio/goblin_estas_en_silencio_estas_en_f091.m4a",
   "ms": 4807,
   "boca": "1101111011110001100000000000000000000001101111011110001100000000000000000000001101111011110101110"
  },
  "Oigo un eco. Eco. Eco.": {
   "a": "assets/audio/goblin_oigo_un_eco_eco_eco_d182.m4a",
   "ms": 3019,
   "boca": "1111011110110000000000000000000001101000000000000000000011010"
  },
  "¿Quién está comiendo patatas?": {
   "a": "assets/audio/goblin_quien_esta_comiendo_patatas_5396.m4a",
   "ms": 1184,
   "boca": "111101111011110111011000"
  },
  "Se te ha quedado la cara congelada. Mejor que antes.": {
   "a": "assets/audio/goblin_se_te_ha_quedado_la_1ac9.m4a",
   "ms": 3437,
   "boca": "011011110111101111011100011101000000000000000000000011110101111010000"
  },
  "Compartid pantalla. Esa no. ¡Esa no!": {
   "a": "assets/audio/goblin_compartid_pantalla_esa_no_esa_c1c4.m4a",
   "ms": 3808,
   "boca": "11110111011101101000000000000000000000011110111000000000000000000001111011110"
  },
  "Perdón, ha pasado mi madre por detrás": {
   "a": "assets/audio/goblin_perdon_ha_pasado_mi_madre_f49d.m4a",
   "ms": 1881,
   "boca": "11110100011011110111101110010000110000"
  },
  "¿Esto se está grabando? Retiro lo de antes": {
   "a": "assets/audio/goblin_esto_se_esta_grabando_retiro_71d7.m4a",
   "ms": 3065,
   "boca": "11011110101111011001100000000000000000000111011110111100000000"
  },
  "No te oigo, pero te noto equivocado": {
   "a": "assets/audio/goblin_no_te_oigo_pero_te_3726.m4a",
   "ms": 1858,
   "boca": "11110111010000001111011101001110110000"
  },
  "Se corta. Sube a una torre más alta": {
   "a": "assets/audio/goblin_se_corta_sube_a_una_43dc.m4a",
   "ms": 2902,
   "boca": "00101110110000000000000000000001111011110011110110011001000"
  },
  "¿Alguien puede apagar a ese dragón?": {
   "a": "assets/audio/goblin_alguien_puede_apagar_a_ese_8fcb.m4a",
   "ms": 1463,
   "boca": "111101011110111101111011110100"
  },
  "Llevo pantalón, por si preguntáis. Uno. Casi.": {
   "a": "assets/audio/goblin_llevo_pantalon_por_si_preguntais_22b0.m4a",
   "ms": 4458,
   "boca": "011110111101100000000111101111001100000000000000000000000011110000000000000000000011110100"
  },
  "Voy a salir y volver a entrar, a ver si mejoro": {
   "a": "assets/audio/goblin_voy_a_salir_y_volver_2844.m4a",
   "ms": 2368,
   "boca": "011110111101111011110011110000011110111100111000"
  },
  "¿Veis mi gato? No es un gato. No preguntéis.": {
   "a": "assets/audio/goblin_veis_mi_gato_no_es_144e.m4a",
   "ms": 4249,
   "boca": "0111101111011000000000000000000000111101111010110000000000000000000000111101111011000"
  },
  "La conexión va con la velocidad del cuervo": {
   "a": "assets/audio/goblin_la_conexion_va_con_la_821a.m4a",
   "ms": 1834,
   "boca": "1101110111101101111011011101100110000"
  },
  "Quien tenga la olla puesta, que se silencie": {
   "a": "assets/audio/goblin_quien_tenga_la_olla_puesta_f8cc.m4a",
   "ms": 2159,
   "boca": "01111011110111100110011000000111101111001000"
  },
  "¿Quién ha puesto de fondo una playa? Descontado del sueldo": {
   "a": "assets/audio/goblin_quien_ha_puesto_de_fondo_2547.m4a",
   "ms": 3599,
   "boca": "111101110111011110110011000000000000000000000000011101111011110111100100"
  },
  "Un momento, que llaman a la puerta de la cueva": {
   "a": "assets/audio/goblin_un_momento_que_llaman_a_ad80.m4a",
   "ms": 2159,
   "boca": "11110111010000001111011110011101111001101000"
  },
  "Yo opino que. Bzzz. Y por eso. Bzz. Dimito.": {
   "a": "assets/audio/goblin_yo_opino_que_bzzz_y_0df3.m4a",
   "ms": 6223,
   "boca": "01111011110011000000000000000000000110111101111011000000000000000000001111011110000000000000000000000011011011110110011110100"
  },
  "Mi señor, el músico no ha venido. Dice que si no se hace caso al consejo, para qué tocar. Se ha llevado el laúd y el taburete.": {
   "a": "assets/audio/goblin_mi_senor_el_musico_no_462d.m4a",
   "ms": 8336,
   "boca": "11110111101000001111011101111011110010000000000000000000000011011110111101110101111010110111011000000111010101110000000000000000000000111101111011110111011110111100000"
  },
  "Mi señor, el músico se ha plantado. Ha dejado una nota: «Sin caso no hay música». La nota está desafinada.": {
   "a": "assets/audio/goblin_mi_senor_el_musico_se_94a5.m4a",
   "ms": 7546,
   "boca": "1111011110100000111101111011110111101111000000000000000000000011110111101111011000001110111101111011110010000000000000000000000111101111011110101111000"
  },
  "Mi señor, el tesorero no ha venido. Dice que el consejo habla y vos ni caso, y que él no cuenta monedas para nadie que no escucha.": {
   "a": "assets/audio/goblin_mi_senor_el_tesorero_no_5e94.m4a",
   "ms": 7407,
   "boca": "11110111101000001110111101111011110100000000000000000000000001101101111011110111101111001011110100000011011110011011110111001111011100111100011001000"
  },
  "Mi señor, el tesorero se ha plantado. Se ha llevado la llave del arca. Bueno, la llave buena. La otra abre la despensa.": {
   "a": "assets/audio/goblin_mi_senor_el_tesorero_se_4629.m4a",
   "ms": 9265,
   "boca": "111101111010000011101111011110111011001101000000000000000000000001111011110111101111011110010000000000000000000000001111000001111011110110000000000000000000000001111011110111101011000100"
  },
  "Mi señor, el político no ha venido. Dice que lleva semanas recordando cosas a la pared y que la pared le hace más caso.": {
   "a": "assets/audio/goblin_mi_senor_el_politico_no_d6e8.m4a",
   "ms": 6711,
   "boca": "111101111010000011101111010111101111010000000000000000000000011011110111101111011101111011011110111011110101111011101111011110011100100"
  },
  "Mi señor, el político se ha plantado. Ha convocado una rueda de prensa en la taberna. Ha ido el tabernero.": {
   "a": "assets/audio/goblin_mi_senor_el_politico_se_a4ae.m4a",
   "ms": 7129,
   "boca": "11110111101000001111011101011110101100110100000000000000000000011011110111101111011110111101111010110010000000000000000000001111011011110110100"
  },
  "Avisamos, mi señor: si nos vamos los cuatro, la Torre la gobernamos desde la taberna. Haced caso al consejo y vuelven.": {
   "a": "assets/audio/goblin_avisamos_mi_senor_si_nos_d340.m4a",
   "ms": 7105,
   "boca": "11110111100000001111011110000001111011110111011101100000111011110111101111010111100111100100000000000000000000110111011110111101111011011110000"
  },
  "Hacedle caso al consejo una semana, mi señor, y vuelve. Si no, mañana falta otro.": {
   "a": "assets/audio/goblin_hacedle_caso_al_consejo_una_e68c.m4a",
   "ms": 5666,
   "boca": "101111001111010111101111011110111100000111101111000011110100000000000000000000000001111010000011110110111011100100"
  },
  "He vuelto, mi señor. Habéis hecho caso al consejo y eso suena mejor que cualquier canción.": {
   "a": "assets/audio/goblin_he_vuelto_mi_senor_habeis_81be.m4a",
   "ms": 5317,
   "boca": "11110011000001111011110000000000000000000001111011110111101101111010111011110111101111001011101111000111000"
  },
  "Vuelvo, mi señor. Me han dicho que ahora escucháis. Pues a tocar.": {
   "a": "assets/audio/goblin_vuelvo_mi_senor_me_han_1f96.m4a",
   "ms": 5085,
   "boca": "011110100000111101111000000000000000000001111011110101111011010111100000000000000000000000111101111000"
  },
  "He vuelto, mi señor. Habéis hecho caso al consejo. He contado las monedas desde la taberna y salían.": {
   "a": "assets/audio/goblin_he_vuelto_mi_senor_habeis_cbee.m4a",
   "ms": 6850,
   "boca": "11110011000001111011110000000000000000000000111101111010111101010101001100000000000000000000110111101111011110110111100111101111011110000"
  },
  "Vuelvo, mi señor. Traigo la llave del arca. La buena.": {
   "a": "assets/audio/goblin_vuelvo_mi_senor_traigo_la_2752.m4a",
   "ms": 4737,
   "boca": "01111010000011110111000000000000000000000011110111101111011110010000000000000000000000111101000"
  },
  "He vuelto, mi señor. Por fin alguien me escucha. Seguid así, que me emociono.": {
   "a": "assets/audio/goblin_he_vuelto_mi_senor_por_7cf8.m4a",
   "ms": 5991,
   "boca": "111100110000011110111100000000000000000000011101111011110110110111000000000000000000000001111011110100000011110110111100"
  },
  "Vuelvo, mi señor. La pared y yo lo hemos dejado. Me quedo con vos.": {
   "a": "assets/audio/goblin_vuelvo_mi_senor_la_pared_9ad9.m4a",
   "ms": 5341,
   "boca": "01111010000011110111000000000000000000000011011110111101111001011100000000000000000000000111011110111100000"
  },
  "No hay músico, mi señor: se ha plantado. Haced caso al consejo y vuelve.": {
   "a": "assets/audio/goblin_no_hay_musico_mi_senor_57f1.m4a",
   "ms": 4807,
   "boca": "1111011110011000001111011110000011110110110000000000000000000000001101100111101011110101111010000"
  },
  "El tesorero no está, mi señor: se ha plantado. Con el arca no puedo ayudaros, solo sé contar hasta diez.": {
   "a": "assets/audio/goblin_el_tesorero_no_esta_mi_53ae.m4a",
   "ms": 6525,
   "boca": "11110111101111001100000011110111000000111101100110000000000000000000000001111011011110011110111101000000001111011101101111011010000"
  },
  "El político se ha plantado, mi señor. Las relaciones, sin él, ni idea.": {
   "a": "assets/audio/goblin_el_politico_se_ha_plantado_f1b6.m4a",
   "ms": 5155,
   "boca": "11011110111101111011110110000001111011100000000000000000000000111101101111000000011110110000011110111000"
  },
  "Mi señor, debemos tanto en pagarés que los goblins de la Torre hablan de huelga. Denegad lo que cueste dinero unos días. Yo ya he empezado a contar también los botones.": {
   "a": "assets/audio/goblin_mi_senor_debemos_tanto_en_eb21.m4a",
   "ms": 9845,
   "boca": "11110111101000000011110101111011110111101111011110011110111101111001101100100000000000000000000000111101011010111011110111101101110000000000000000000000000011110111101111001101111011110101011000000"
  },
  "Mi señor, lo que cueste dinero, mejor que no. Se huele huelga": {
   "a": "assets/audio/goblin_mi_senor_lo_que_cueste_41e7.m4a",
   "ms": 4528,
   "boca": "1111011110100000011110111011110110000001111011001010000000000000000000000011110111101101100"
  },
  "Mi señor, los goblins de abajo ensayan consignas. Riman con pagaré": {
   "a": "assets/audio/goblin_mi_senor_los_goblins_de_54d4.m4a",
   "ms": 4690,
   "boca": "1111011110100000011110111101111011110111101010011000000000000000000000000000011110111101111010"
  },
  "Mi señor, los goblins se han plantado. Durante tres días solo vendrán ellos, a pedir dinero y mejores condiciones. Hay que firmarles doce peticiones. Si no, motín, y el motín goblin no se arregla con sopa.": {
   "a": "assets/audio/goblin_mi_senor_los_goblins_se_13ef.m4a",
   "ms": 13677,
   "boca": "1111011110100000011110111101111011001101000000000000000000000000111101011101111011110111101101100000011011110111101101101111001110011000000000000000000000000011110101111011110111101110111000000000000000000000000001111010000001101111000011110111101111011110111101101011100100"
  },
  "Mi señor, firmad a los goblins. Hacen falta doce": {
   "a": "assets/audio/goblin_mi_senor_firmad_a_los_2e6b.m4a",
   "ms": 3762,
   "boca": "1111011110100000001111011110111100000000000000000000000011011101111011100100"
  },
  "Mi señor, cada «concedido» a un huelguista es una firma. Doce, mi señor": {
   "a": "assets/audio/goblin_mi_senor_cada_concedido_a_7133.m4a",
   "ms": 5782,
   "boca": "11110111101000000111100000011101111011000000111101111010111101111011001000000000000000000000000110111000001111011110"
  },
  "Mi señor, la Resistencia del Bien crece: hay demasiados pueblos hartos de vos. Si llegan a la mitad, revuelta. Conceded algo a los humanos y a los que estén peor en las Relaciones. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_551a.m4a",
   "ms": 13444,
   "boca": "11110111101000000111101101110111101110111011000001111011110111011110111101001010000000000000000000000000111101111011101100000001111010010000000000000000000000111101111011110111101110111101011011101111011110110111000000000000000000000000001111011110011110111101111000000"
  },
  "Mi señor, la Resistencia del Bien crece: hay demasiados pueblos hartos de vos. Si llegan a la mitad, revuelta. Conceded algo a los orcos y a los que estén peor en las Relaciones. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_8b62.m4a",
   "ms": 13491,
   "boca": "111101111010000001111011011101111011101110110000011110111101110111101111010010100000000000000000000000001111011110111011000000011110100100000000000000000000001110111101111011110011110111101110111011110111101110110000000000000000000000000001111011110011011110111101100000"
  },
  "Mi señor, la Resistencia del Bien crece: hay demasiados pueblos hartos de vos. Si llegan a la mitad, revuelta. Conceded algo a los goblins y a los que estén peor en las Relaciones. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_84d6.m4a",
   "ms": 13468,
   "boca": "111101111010000001111011011101111011101110110000011110111101110111101111010010100000000000000000000000001111011110111011000000011110100100000000000000000000001110111101111011011110011110101101111011110111101101110000000000000000000000000011110111100111011101111011101100"
  },
  "Mi señor, la Resistencia del Bien crece: hay demasiados pueblos hartos de vos. Si llegan a la mitad, revuelta. Conceded algo a los enanos y a los que estén peor en las Relaciones. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_6ade.m4a",
   "ms": 13444,
   "boca": "11110111101000000111101101110111101110111011000001111011110111011110111101001010000000000000000000000000111101111011101100000001111010010000000000000000000000111101111011110111101101111010111011101111011110110111000000000000000000000000001111011110011110111101111000000"
  },
  "Mi señor, la Resistencia del Bien crece: hay demasiados pueblos hartos de vos. Si llegan a la mitad, revuelta. Conceded algo a los elfos y a los que estén peor en las Relaciones. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_ec67.m4a",
   "ms": 13444,
   "boca": "11110111101000000111101101110111101110111011000001111011110111011110111101001010000000000000000000000000111101111011101100000001111010010000000000000000000000111011110111101111001101111010110111101111011110100110000000000000000000000000001111011110011011101111011100000"
  },
  "Mi señor, la Resistencia del Bien crece: hay demasiados pueblos hartos de vos. Si llegan a la mitad, revuelta. Conceded algo a los medianos y a los que estén peor en las Relaciones. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_caf7.m4a",
   "ms": 13560,
   "boca": "11110111101000000111101101110111101110111011000001111011110111011110111101001010000000000000000000000000111101111011101100000001111010010000000000000000000000111011110111101111011110011110101100111011110111101101110000000000000000000000000011110111100111101101111011000000"
  },
  "Mi señor, la Resistencia del Bien crece: hay demasiados pueblos hartos de vos. Si llegan a la mitad, revuelta. Conceded algo a los trolls y a los que estén peor en las Relaciones. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_50d5.m4a",
   "ms": 13444,
   "boca": "11110111101000000111101101110111101110111011000001111011110111011110111011011010000000000000000000000000111101111011101100000001111010010000000000000000000000111011110111101101111011110101110111011110111101110111000000000000000000000000001111011110011110111101111000000"
  },
  "Mi señor, la Resistencia del Bien crece: hay demasiados pueblos hartos de vos. Si llegan a la mitad, revuelta. Conceded algo a los esqueletos y a los que estén peor en las Relaciones. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_572f.m4a",
   "ms": 13653,
   "boca": "1111011110100000011110110111011110111011101100000111101111011101111011101100101000000000000000000000000011110111101110110000000111101001000000000000000000000011110111101111011101111011011110101110111011110111101101110000000000000000000000000011110111100111101111010111000000"
  },
  "Mi señor, la Resistencia del Bien crece: hay demasiados pueblos hartos de vos. Si llegan a la mitad, revuelta. Conceded algo a los zombis y a los que estén peor en las Relaciones. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_c58a.m4a",
   "ms": 13421,
   "boca": "11110111101000000111101101110111101110111011000001111011110111011110111011001010000000000000000000000000111101111011101100000001111010010000000000000000000000111011110111101101111011110110110111011110111101100110000000000000000000000000011110111101111011101111011100100"
  },
  "Mi señor, la Resistencia del Bien crece: hay demasiados pueblos hartos de vos. Si llegan a la mitad, revuelta. Conceded algo a los fantasmas y a los que estén peor en las Relaciones. Lo de las antorchas va en serio.": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_del_d364.m4a",
   "ms": 13607,
   "boca": "111101111010000001111011011101111011101110110000011110111101110111101110110010100000000000000000000000001111011110111011000000011110100100000000000000000000001110111101111011110011110101111011110111011110111101101110000000000000000000000000011110111100111011101111011100000"
  },
  "Mi señor, algo para los humanos. Lo de las antorchas va en serio": {
   "a": "assets/audio/goblin_mi_senor_algo_para_los_0847.m4a",
   "ms": 4505,
   "boca": "1111011110100000111101011110111100000000000000000000000000011110111100111011101111001100000"
  },
  "Mi señor, algo para los orcos. Lo de las antorchas va en serio": {
   "a": "assets/audio/goblin_mi_senor_algo_para_los_0150.m4a",
   "ms": 4481,
   "boca": "111101111010000011110101111011100110000000000000000000000011110111101111011101111011100000"
  },
  "Mi señor, algo para los goblins. Lo de las antorchas va en serio": {
   "a": "assets/audio/goblin_mi_senor_algo_para_los_1f59.m4a",
   "ms": 4481,
   "boca": "111101111010000011110101111001101000000000000000000000000001111011110011011101111001100000"
  },
  "Mi señor, algo para los enanos. Lo de las antorchas va en serio": {
   "a": "assets/audio/goblin_mi_senor_algo_para_los_dd42.m4a",
   "ms": 4481,
   "boca": "111101111010000011110111101110111000000000000000000000000011110111101111011101111011100000"
  },
  "Mi señor, algo para los elfos. Lo de las antorchas va en serio": {
   "a": "assets/audio/goblin_mi_senor_algo_para_los_0921.m4a",
   "ms": 4458,
   "boca": "111101111010000011110101111011000100000000000000000000000011110111100111011101111001100000"
  },
  "Mi señor, algo para los medianos. Lo de las antorchas va en serio": {
   "a": "assets/audio/goblin_mi_senor_algo_para_los_4cc3.m4a",
   "ms": 4551,
   "boca": "11110111101000001111011110110101110000000000000000000000000011110111100111101111010111000000"
  },
  "Mi señor, algo para los trolls. Lo de las antorchas va en serio": {
   "a": "assets/audio/goblin_mi_senor_algo_para_los_c760.m4a",
   "ms": 4435,
   "boca": "11110111101000001111010111100111000000000000000000000000011110111101111011101111001100000"
  },
  "Mi señor, algo para los esqueletos. Lo de las antorchas va en serio": {
   "a": "assets/audio/goblin_mi_senor_algo_para_los_3a27.m4a",
   "ms": 4644,
   "boca": "111101111010000011110101111011101110100000000000000000000000001111011110011110111101000100000"
  },
  "Mi señor, algo para los zombis. Lo de las antorchas va en serio": {
   "a": "assets/audio/goblin_mi_senor_algo_para_los_0910.m4a",
   "ms": 4458,
   "boca": "111101111010000011110101111001110000000000000000000000000011110110110111011101111001100000"
  },
  "Mi señor, algo para los fantasmas. Lo de las antorchas va en serio": {
   "a": "assets/audio/goblin_mi_senor_algo_para_los_af8a.m4a",
   "ms": 4644,
   "boca": "111101111010000011110111101101101100100000000000000000000000001111011110011101111011000100000"
  },
  "Mi señor, la Resistencia ya vende camisetas. Algo para los orcos": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_ya_54d9.m4a",
   "ms": 4690,
   "boca": "1111011110100000011110111011101111011110111101011000000000000000000000001111011110111100110000"
  },
  "Mi señor, la Resistencia ya vende camisetas. Algo para los goblins": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_ya_7b88.m4a",
   "ms": 4690,
   "boca": "1111011110100000011110111011101111011110110111011000000000000000000000001111011110110100100000"
  },
  "Mi señor, la Resistencia ya vende camisetas. Algo para los enanos": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_ya_d211.m4a",
   "ms": 4667,
   "boca": "1111011110100000011110111011101111011110110111011000000000000000000000001111011110111101000000"
  },
  "Mi señor, la Resistencia ya vende camisetas. Algo para los elfos": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_ya_8a99.m4a",
   "ms": 4667,
   "boca": "1111011110100000011110111011101111011110110111011000000000000000000000001111011110111100010000"
  },
  "Mi señor, la Resistencia ya vende camisetas. Algo para los medianos": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_ya_c46d.m4a",
   "ms": 4760,
   "boca": "111101111010000001111011101110111101111011110101100000000000000000000000111101111011110111100000"
  },
  "Mi señor, la Resistencia ya vende camisetas. Algo para los trolls": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_ya_db6b.m4a",
   "ms": 4667,
   "boca": "1111011110100000011110111011101111011110110111011000000000000000000000000111100111100011000000"
  },
  "Mi señor, la Resistencia ya vende camisetas. Algo para los esqueletos": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_ya_8f9b.m4a",
   "ms": 4853,
   "boca": "11110111101000000111101110111011110111101101110110000000000000000000000011110111101111011110100000"
  },
  "Mi señor, la Resistencia ya vende camisetas. Algo para los zombis": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_ya_f11f.m4a",
   "ms": 4667,
   "boca": "1111011110100000011110111011101111011110110111011000000000000000000000001111011110110110000000"
  },
  "Mi señor, la Resistencia ya vende camisetas. Algo para los fantasmas": {
   "a": "assets/audio/goblin_mi_senor_la_resistencia_ya_9494.m4a",
   "ms": 4853,
   "boca": "11110111101000000111101110111011110111101111010110000000000000000000000001111011110101101100100000"
  },
  "Mi señor, os avisamos: no nos hacíais caso. Esta noche los goblins de la corte hemos votado y habéis perdido. Por unanimidad. El trono es ahora de una comisión de goblins. Vuestra silla tiene ya tres subcomisiones.": {
   "a": "assets/audio/goblin_mi_senor_os_avisamos_no_97a9.m4a",
   "ms": 14396,
   "boca": "111101111010000011110111101100000000111101011110011001000000000000000000000110111101111011110101111011110111101111011001111001111001000000000000000000000011110111101000000000000000000001111011110111101110111101111011110110000000000000000000000000000110111101110011110101111000111101100000"
  },
  "Mi señor, la huelga no se arregló y los goblins se han amotinado. Han cambiado la cerradura de la Torre y os han dejado fuera, con un pagaré por las molestias.": {
   "a": "assets/audio/goblin_mi_senor_la_huelga_no_f913.m4a",
   "ms": 8359,
   "boca": "111101111010000001111011110111101111011110111100111101110111100000000000000000000000011110111101110111101111010111100111101101111011110000001111011110111010011100000000"
  },
  "Mi señor, he encontrado un trono de repuesto en el sótano y un reino de segunda mano que nadie quería. Es el vuestro. Empezamos de cero: día uno, pueblos nuevos y el arca recién barrida.": {
   "a": "assets/audio/goblin_mi_senor_he_encontrado_un_287c.m4a",
   "ms": 11494,
   "boca": "11110111101000001111011110111100111101111011101111011101111011110111101111011110111100011110101011100000000000000000000001111011100110000000000000000000011110011110110111100000000111101100000000111101111010011110011110111101010100"
  },
  "Mi señor, habéis ganado las elecciones. El pueblo os quiere y además os ha votado, que no siempre va junto. Gobernáis otro año, y dentro de un año, otras elecciones. ¡Larga vida al Señor Oscuro! Y a la Reina, que está mirando.": {
   "a": "assets/audio/goblin_mi_senor_habeis_ganado_las_ffe5.m4a",
   "ms": 15674,
   "boca": "11110111101000001111010111101111010011000000000000000000000000011101111011001111011110111101110110100000001111011101111001001000000000000000000000000111101111011110100000000111101111011110000000011110111100111000000000000000000000000001111011110111101111001111000000000000000000000111101111011000000111101111000000"
  },
  "Mi señor, por ganar las elecciones el reglamento os concede un privilegio: el Mandato real. Gobernar al ritmo del calendario, un día de audiencias por cada día de verdad, como los reyes de antes. Lo podéis cambiar cuando queráis en Opciones.": {
   "a": "assets/audio/goblin_mi_senor_por_ganar_las_5ba0.m4a",
   "ms": 14048,
   "boca": "11110111101000000111101111011100111101111011110101111011101111010111100011000000111101111010111100000000000000000000000011110111101111011110111101111000011110111101111001100110111101111011110100000011110111101101110010000000000000000000000001101111001111011011110111100110011100000"
  },
  "Avisamos, mi señor: si seguís así, motín goblin. Haced caso al consejo y vuelven.": {
   "a": "assets/audio/goblin_avisamos_mi_senor_si_seguis_9d54.m4a",
   "ms": 5712,
   "boca": "1111011110000000111101110000001111011110111100000011011110111000000000000000000000011011001111010111101011110101000"
  },
  "Hacedle caso al consejo una semana, mi señor, y vuelve. Si no, mañana falta otro, y luego, motín.": {
   "a": "assets/audio/goblin_hacedle_caso_al_consejo_una_093e.m4a",
   "ms": 7036,
   "boca": "101111001111010111101111011110111100000111101111000011011100000000000000000000000001111010000001111011011110110111000001111011100000111011000"
  },
  "Mi señor, los goblins se han plantado del todo. Durante tres días solo vendrán ellos, a pedir dinero y mejores condiciones. Hay que firmarles doce peticiones y volverán a sus mesas. Si no, os quitan el trono, y el motín goblin no se arregla con sopa.": {
   "a": "assets/audio/goblin_mi_senor_los_goblins_se_3f53.m4a",
   "ms": 15534,
   "boca": "11110111101000000111101111011110111011110101110000000000000000000000001111011110011110111101111011101000000110111101111011011011110011010111000000000000000000000000011110011110111101111011101111011110111101111011001100000000000000000000000011110100000111011110101111000000011110111101111011110111101101011100100"
  },
  "Mi señor, no les firmasteis y los goblins se han amotinado. Han cambiado la cerradura de la Torre y os han dejado fuera, con un pagaré por las molestias. El trono lo gobierna ahora una comisión de goblins.": {
   "a": "assets/audio/goblin_mi_senor_no_les_firmasteis_be19.m4a",
   "ms": 11471,
   "boca": "11110111101000000111101011110011110111011110111101110111101000000000000000000000011110111101101111011110101111000111101101111011110000001111011110011110011100000000000000000000000000011110111101111011110111101101111011110100000000"
  },
  "Mi señor, mientras dormíais, los goblins cambiaron la cerradura de la Torre.": {
   "a": "assets/audio/goblin_mi_senor_mientras_dormiais_los_4f75.m4a",
   "ms": 3854,
   "boca": "111101111010000001111010111101100000011110111100111101111001111011110101110000"
  },
  "Mi señor, llamasteis a la puerta. Os contestaron por debajo, con un pagaré.": {
   "a": "assets/audio/goblin_mi_senor_llamasteis_a_la_dceb.m4a",
   "ms": 5178,
   "boca": "11110111101000000011110011110110110011000000000000000000001110111100111100110111101110000001111001110100"
  },
  "Mi señor, los pueblos se juntaron en la plaza con laúdes, flores y muchas ganas.": {
   "a": "assets/audio/goblin_mi_senor_los_pueblos_se_7144.m4a",
   "ms": 4296,
   "boca": "11110111101000000111011110111011011110110111010111101110000000001111011110111011000000"
  },
  "Mi señor, os sacaron de la Torre en volandas. Cantando. Fue casi bonito.": {
   "a": "assets/audio/goblin_mi_senor_os_sacaron_de_9542.m4a",
   "ms": 5875,
   "boca": "1111011110100000111101011110111011110111101100100000000000000000000000111101000000000000000000000000011011110111101100"
  },
  "Mi señor, la tropa llevaba meses sin cobrar y se fue a pescar.": {
   "a": "assets/audio/goblin_mi_senor_la_tropa_llevaba_cdaf.m4a",
   "ms": 3251,
   "boca": "111101111010000001111011110111101111011110111101111001110101011000"
  },
  "Mi señor, los vecinos entraron en fila, muy ordenados, con su formulario de entrada.": {
   "a": "assets/audio/goblin_mi_senor_los_vecinos_entraron_cfd5.m4a",
   "ms": 4667,
   "boca": "1111011110100000011110011110110111101001111000000111101111011000000011110011110111101100110100"
  },
  "Mi señor, Tobías, el aprendiz de la cola, volvió hecho un príncipe. Con espada.": {
   "a": "assets/audio/goblin_mi_senor_tobias_el_aprendiz_2d0e.m4a",
   "ms": 5503,
   "boca": "111101111010000001111010000000111101111011110111100000000111101101110011001000000000000000000000000111100110100"
  },
  "Mi señor, os pidió el trono por favor. Y no había formulario para decirle que no.": {
   "a": "assets/audio/goblin_mi_senor_os_pidio_el_22d5.m4a",
   "ms": 5016,
   "boca": "11110111101000000111011110101111011011110000000000000000000001111011110111101111010111100111100111000"
  },
  "Mi señor, el recuento duró toda la noche. Las papeletas del rubio no cabían en la caja.": {
   "a": "assets/audio/goblin_mi_senor_el_recuento_duro_b4e3.m4a",
   "ms": 5387,
   "boca": "111101111010000011110011101111010111101100000000000000000000000001110110111101111011110111011110100101100100"
  },
  "Mi señor, el rubio repartió caramelos a todos. A vos os dio la llave de la salida.": {
   "a": "assets/audio/goblin_mi_senor_el_rubio_repartio_9a1d.m4a",
   "ms": 5155,
   "boca": "11110111101000001111011110111100111101111010110000000000000000000000000111101111011110111101111011101000"
  },
  "Mi señor, acabado el recuento, la Torre entera salió a celebrarlo. Hasta los esqueletos.": {
   "a": "assets/audio/goblin_mi_senor_acabado_el_recuento_ee31.m4a",
   "ms": 5712,
   "boca": "1111011110100000110111101111011110100000111101111011110111101101111010010000000000000000000001111011110101110110000"
  },
  "Mi señor, y a la mañana siguiente, la cola ya daba la vuelta a la Torre. Otro año.": {
   "a": "assets/audio/goblin_mi_senor_y_a_la_e022.m4a",
   "ms": 5132,
   "boca": "1111011110100000011110111101111011110000011101111011110111101111010110000000000000000000000011110111000"
  }
 },
 "reina": {
  "Los vecinos. Siempre con sus cosas, amor.": {
   "a": "assets/audio/reina_cartas_01.m4a",
   "ms": 3499,
   "boca": "0111101110111000000000000000000111101111011011101111011110111101000000"
  },
  "Esa reina vecina me copia los vestidos.": {
   "a": "assets/audio/reina_cartas_02.m4a",
   "ms": 2560,
   "boca": "0001101111011110001111011011110111001000000000000000"
  },
  "Contéstales mal, cari. Que se note quién manda.": {
   "a": "assets/audio/reina_cartas_03.m4a",
   "ms": 3840,
   "boca": "00000000000001111000111101100001111000000001111011110011011110111000000000000"
  },
  "La sopa se enfría. Como tú.": {
   "a": "assets/audio/reina_reposo_01.m4a",
   "ms": 2347,
   "boca": "00111101111011100111100000000001111000110000000"
  },
  "Este trono es más bajo que el tuyo.": {
   "a": "assets/audio/reina_reposo_02.m4a",
   "ms": 2325,
   "boca": "00110010111101111011110111011011001100000000000"
  },
  "Me aburro. Fulmina a alguien.": {
   "a": "assets/audio/reina_reposo_03.m4a",
   "ms": 2752,
   "boca": "00011110111101000000000000000111101111011110000000000000"
  },
  "Esa antorcha está torcida.": {
   "a": "assets/audio/reina_reposo_04.m4a",
   "ms": 1813,
   "boca": "0001111010111011110011110000000000000"
  },
  "Tu escriba me mira raro.": {
   "a": "assets/audio/reina_reposo_05.m4a",
   "ms": 1835,
   "boca": "0001111011110111101111011110100000000"
  },
  "Cuánta gente y qué poca ropa buena.": {
   "a": "assets/audio/reina_reposo_06.m4a",
   "ms": 2923,
   "boca": "00011110011101111000000001100011100111101111011110111000000"
  },
  "Me voy. Bueno, me quedo un rato.": {
   "a": "assets/audio/reina_reposo_07.m4a",
   "ms": 2731,
   "boca": "0001111011100000000000111100000001110111100100000000000"
  },
  "¿Has visto al visir? Yo tampoco. Malo.": {
   "a": "assets/audio/reina_reposo_08.m4a",
   "ms": 3477,
   "boca": "0000111101011110011100000000011110111010000000000000011110111000000000"
  },
  "Siéntate recto, que te miran.": {
   "a": "assets/audio/reina_reposo_09.m4a",
   "ms": 2048,
   "boca": "00011110110111100011110111101111010000000"
  },
  "Cuánto esqueleto. Parece mi familia.": {
   "a": "assets/audio/reina_reposo_10.m4a",
   "ms": 2837,
   "boca": "000111101111011110111011000000001111011110111101111000000"
  },
  "Mi madre viene el jueves. Avisado estás.": {
   "a": "assets/audio/reina_reposo_11.m4a",
   "ms": 2731,
   "boca": "0001111011110111100111000000000001111001111000010000000"
  },
  "Ese bicho de la pared me cae bien.": {
   "a": "assets/audio/reina_reposo_12.m4a",
   "ms": 2155,
   "boca": "00011011110111101111011011101111011000000000"
  },
  "Querido, te estás ablandando.": {
   "a": "assets/audio/reina_conceder_01.m4a",
   "ms": 2197,
   "boca": "00011110110111000011101111011110111101100000"
  },
  "¿Otra vez sí? Luego se acostumbran.": {
   "a": "assets/audio/reina_conceder_02.m4a",
   "ms": 2731,
   "boca": "0000110111100000110000000000111101111011001000000000000"
  },
  "Mi madre ya me lo advirtió: es bueno.": {
   "a": "assets/audio/reina_conceder_03.m4a",
   "ms": 2731,
   "boca": "0000111101111011110111011000100000000011101111011000000"
  },
  "Qué generoso. Qué asco.": {
   "a": "assets/audio/reina_conceder_04.m4a",
   "ms": 2411,
   "boca": "0001111011110110001100000000011110111100011000000"
  },
  "A mí nunca me concedes nada.": {
   "a": "assets/audio/reina_conceder_05.m4a",
   "ms": 1792,
   "boca": "001111011110111101110111100010000000"
  },
  "Eso lo pagamos nosotros, ¿lo sabes?": {
   "a": "assets/audio/reina_conceder_06.m4a",
   "ms": 2283,
   "boca": "0000111101101111011110011001000111101110000000"
  },
  "Anota, escriba: hoy ha sonreído.": {
   "a": "assets/audio/reina_conceder_07.m4a",
   "ms": 2987,
   "boca": "000111100110000110111100000000001111000111101111000000000000"
  },
  "Por menos fulminaste a mi primo.": {
   "a": "assets/audio/reina_conceder_08.m4a",
   "ms": 1941,
   "boca": "000111101111001111011100111100100000000"
  },
  "El mal ya no es lo que era.": {
   "a": "assets/audio/reina_conceder_09.m4a",
   "ms": 1941,
   "boca": "000011110111101111011110110110000000000"
  },
  "Muy bien. ¿Y lo mío para cuándo?": {
   "a": "assets/audio/reina_conceder_10.m4a",
   "ms": 2517,
   "boca": "000111101111011010000000011110111101111011100000000"
  },
  "Que no se entere el otro reino.": {
   "a": "assets/audio/reina_conceder_11.m4a",
   "ms": 1963,
   "boca": "0001111011110101111011101111011110000000"
  },
  "Me ha gustado. Que no se repita.": {
   "a": "assets/audio/reina_conceder_12.m4a",
   "ms": 2560,
   "boca": "0001111011100111100000000001111011110110100000000000"
  },
  "Un día te van a pedir el trono.": {
   "a": "assets/audio/reina_conceder_13.m4a",
   "ms": 1941,
   "boca": "000111101111011110111101111001100000000"
  },
  "Vaya, hoy has desayunado bien.": {
   "a": "assets/audio/reina_conceder_14.m4a",
   "ms": 2261,
   "boca": "0001111001110000001111001111011110101110100000"
  },
  "Concedido, concedido… ¡Qué ordinariez!": {
   "a": "assets/audio/reina_conceder_15.m4a",
   "ms": 3285,
   "boca": "111101111011100001111001111001000000000001111011110100011100000000"
  },
  "Si yo fuera Señor Oscuro… En fin.": {
   "a": "assets/audio/reina_conceder_16.m4a",
   "ms": 3051,
   "boca": "00011110111001111011110111101011110100000000001111001111000000"
  },
  "Te van a perder el miedo, cariño.": {
   "a": "assets/audio/reina_conceder_17.m4a",
   "ms": 2005,
   "boca": "00001111010111101111011110111101000000000"
  },
  "Ese me caía bien. Raro en mí.": {
   "a": "assets/audio/reina_conceder_18.m4a",
   "ms": 2688,
   "boca": "001111011110011110110100000000000000111101111011100000"
  },
  "Aplaudo porque toca, no por ganas.": {
   "a": "assets/audio/reina_conceder_19.m4a",
   "ms": 2581,
   "boca": "0011101111010011011011010000011110011011000000000000"
  },
  "¿Ves? Cuando quieres, eres un encanto.": {
   "a": "assets/audio/reina_conceder_20.m4a",
   "ms": 2709,
   "boca": "0011110000000000111101111011000011110011100110000000000"
  },
  "Bien dicho. Que trabaje.": {
   "a": "assets/audio/reina_denegar_01.m4a",
   "ms": 2176,
   "boca": "00011110111100000000000001111011100000000000"
  },
  "Yo le habría dicho que no más alto.": {
   "a": "assets/audio/reina_denegar_02.m4a",
   "ms": 2176,
   "boca": "00111101111011110110111101111010100000000000"
  },
  "Pobre. En fin, ¿qué hay de cenar?": {
   "a": "assets/audio/reina_denegar_03.m4a",
   "ms": 2667,
   "boca": "000111000000000000001111011110000001111010111100000000"
  },
  "¿No? Pues a mí me parecía razonable.": {
   "a": "assets/audio/reina_denegar_04.m4a",
   "ms": 2560,
   "boca": "0001111000000000111101111001111011110001111011000000"
  },
  "Así me gusta: firme y antipático.": {
   "a": "assets/audio/reina_denegar_05.m4a",
   "ms": 2816,
   "boca": "000111101111010000000000000111101111011101101100000000000"
  },
  "Se ha ido sin hacer reverencia.": {
   "a": "assets/audio/reina_denegar_06.m4a",
   "ms": 1920,
   "boca": "000000111101111011101111011110000000000"
  },
  "Ni que fuéramos una beneficencia.": {
   "a": "assets/audio/reina_denegar_07.m4a",
   "ms": 2133,
   "boca": "0000011101101111011011110110110111001000000"
  },
  "Lo mismo me dijiste de la boda.": {
   "a": "assets/audio/reina_denegar_08.m4a",
   "ms": 1963,
   "boca": "0000111101011110110110111101011000000000"
  },
  "Ese vuelve mañana, ya verás.": {
   "a": "assets/audio/reina_denegar_09.m4a",
   "ms": 2005,
   "boca": "00111011110111100100000011110100000000000"
  },
  "Tanto «no» me da sueño, querido.": {
   "a": "assets/audio/reina_denegar_10.m4a",
   "ms": 2581,
   "boca": "0001111001111011110100111101111011110101111001000000"
  },
  "Un no elegante. Casi me emociono.": {
   "a": "assets/audio/reina_denegar_11.m4a",
   "ms": 2923,
   "boca": "00011110111101111011110000000000011110111101111011110110000"
  },
  "Ese «no» te ha quedado precioso.": {
   "a": "assets/audio/reina_denegar_12.m4a",
   "ms": 2560,
   "boca": "0001110111101111010001110111101101110001110000000000"
  },
  "Mira qué carita ha puesto. Delicioso.": {
   "a": "assets/audio/reina_denegar_13.m4a",
   "ms": 3051,
   "boca": "00001111011110111101110111100100000000011110110001110000000000"
  },
  "Eso, que se busque otro Señor Oscuro.": {
   "a": "assets/audio/reina_denegar_14.m4a",
   "ms": 2539,
   "boca": "000111011000011110111011110011110111100011000000000"
  },
  "Denegar es gratis. Me encanta.": {
   "a": "assets/audio/reina_denegar_15.m4a",
   "ms": 3029,
   "boca": "0000000011110111100011110111000000000000011110110111100100000"
  },
  "Qué petición más vulgar, por favor.": {
   "a": "assets/audio/reina_denegar_16.m4a",
   "ms": 2539,
   "boca": "000011001011001111011110111101111001000010011100000"
  },
  "Yo no digo nada, pero lo habría dado.": {
   "a": "assets/audio/reina_denegar_17.m4a",
   "ms": 2304,
   "boca": "00001111011110111000000111101111011101100000000"
  },
  "Otro disgustado. Ya van cuarenta.": {
   "a": "assets/audio/reina_denegar_18.m4a",
   "ms": 2219,
   "boca": "000011101111010110011000000000111101110111100"
  },
  "Has estado seco. Como tu madre.": {
   "a": "assets/audio/reina_denegar_19.m4a",
   "ms": 2368,
   "boca": "000011110011110111101000000001111001111010100000"
  },
  "No es no. Eso lo aprendiste de mí.": {
   "a": "assets/audio/reina_denegar_20.m4a",
   "ms": 2880,
   "boca": "0001111011110011110110000000111101111011110100111000000000"
  },
  "¡La alfombra, querido, la alfombra!": {
   "a": "assets/audio/reina_matar_01.m4a",
   "ms": 2496,
   "boca": "00011110001111011101111011110011110001111011000000"
  },
  "Otra vez ceniza en mi vestido.": {
   "a": "assets/audio/reina_matar_02.m4a",
   "ms": 2069,
   "boca": "000111011110100011110011110111000000000000"
  },
  "Avisa antes, que me despeinas.": {
   "a": "assets/audio/reina_matar_03.m4a",
   "ms": 2027,
   "boca": "00111100111100111100111101001111011000000"
  },
  "Ese no había hecho nada. En fin.": {
   "a": "assets/audio/reina_matar_04.m4a",
   "ms": 2645,
   "boca": "00011101111011110111101101000000000000011100110000000"
  },
  "Qué mirada. Así me enamoraste.": {
   "a": "assets/audio/reina_matar_05.m4a",
   "ms": 2667,
   "boca": "000111101101110110000000001111011110111101110001000000"
  },
  "¿Era necesario? Sí, claro que sí.": {
   "a": "assets/audio/reina_matar_06.m4a",
   "ms": 2667,
   "boca": "001111010011011011100000000111101110011110011101000000"
  },
  "Luego no hay quien pague impuestos.": {
   "a": "assets/audio/reina_matar_07.m4a",
   "ms": 1920,
   "boca": "000111101111011011110111101100000000000"
  },
  "Huele a pollo. Qué hambre me entra.": {
   "a": "assets/audio/reina_matar_08.m4a",
   "ms": 2901,
   "boca": "00001111011110011110100000000001111011110111101110110000000"
  },
  "El tercero de hoy. Te noto tenso.": {
   "a": "assets/audio/reina_matar_09.m4a",
   "ms": 2688,
   "boca": "000111011100111101111000000000001111001001111000000000"
  },
  "A ese le debía dinero. Gracias.": {
   "a": "assets/audio/reina_matar_10.m4a",
   "ms": 2560,
   "boca": "0000111100111101111011100000000000000011110000000000"
  },
  "Barred eso antes de la cena.": {
   "a": "assets/audio/reina_matar_11.m4a",
   "ms": 2325,
   "boca": "00000000000011110111101011110110111000000000000"
  },
  "Con lo que cuesta criar un súbdito.": {
   "a": "assets/audio/reina_matar_12.m4a",
   "ms": 2240,
   "boca": "000111101110011110111101111011110001100000000"
  },
  "Menos rayos y más diálogo. Es broma.": {
   "a": "assets/audio/reina_matar_13.m4a",
   "ms": 3051,
   "boca": "00011110111101111000111101011110100000000000011110111101000000"
  },
  "Me has dejado sorda del ojo.": {
   "a": "assets/audio/reina_matar_14.m4a",
   "ms": 2048,
   "boca": "00001111011110111101111001111011001000000"
  },
  "Un día te vas a quedar bizco.": {
   "a": "assets/audio/reina_matar_15.m4a",
   "ms": 1920,
   "boca": "000111101111011110110111100000000000000"
  },
  "Las botas están bien. Me las quedo.": {
   "a": "assets/audio/reina_matar_16.m4a",
   "ms": 2347,
   "boca": "00011110111101101111010000000011110001100000000"
  },
  "No mires así a mi madre el jueves.": {
   "a": "assets/audio/reina_matar_17.m4a",
   "ms": 1877,
   "boca": "00011110111101110111101111011100110000"
  },
  "¿Te has quedado a gusto? Pues ya está.": {
   "a": "assets/audio/reina_matar_18.m4a",
   "ms": 2837,
   "boca": "000000000000011100111101111000100000000011110110000000000"
  },
  "Qué pena. Tenía buena letra.": {
   "a": "assets/audio/reina_matar_19.m4a",
   "ms": 2240,
   "boca": "000001110011110100000001111011110111100100000"
  },
  "Así no llegamos al censo, cariño.": {
   "a": "assets/audio/reina_matar_20.m4a",
   "ms": 2240,
   "boca": "000111011110111101111000111100101111010000000"
  },
  "La mazmorra está llena, te lo dije.": {
   "a": "assets/audio/reina_mazmorra_01.m4a",
   "ms": 2325,
   "boca": "00011110111101110111101111000001111011001000000"
  },
  "A ese ponedle celda interior.": {
   "a": "assets/audio/reina_mazmorra_02.m4a",
   "ms": 1984,
   "boca": "0001111001101111011100111101111000000000"
  },
  "Otro inquilino que no paga.": {
   "a": "assets/audio/reina_mazmorra_03.m4a",
   "ms": 1835,
   "boca": "0011110111101111011110111001000000000"
  },
  "Que le den sopa. La de ayer.": {
   "a": "assets/audio/reina_mazmorra_04.m4a",
   "ms": 2219,
   "boca": "001111011110111010000000011110111011000000000"
  },
  "Llevadlo despacio, que lo vea bien.": {
   "a": "assets/audio/reina_mazmorra_05.m4a",
   "ms": 2517,
   "boca": "000000001111011110110110000000000111101111010000000"
  },
  "Allí abajo hay más gente que arriba.": {
   "a": "assets/audio/reina_mazmorra_06.m4a",
   "ms": 2091,
   "boca": "000111101111000111101100111100111010000000"
  },
  "Mi madre visita el jueves. Juntadlos.": {
   "a": "assets/audio/reina_mazmorra_07.m4a",
   "ms": 2667,
   "boca": "000111101111011110111001100000000000011110100000000000"
  },
  "Ni matas ni perdonas. Qué tibieza.": {
   "a": "assets/audio/reina_mazmorra_08.m4a",
   "ms": 2795,
   "boca": "00011110111100110111100111101011010000000011110111101100"
  },
  "Guardia, espalda recta al arrastrar.": {
   "a": "assets/audio/reina_mazmorra_09.m4a",
   "ms": 2880,
   "boca": "0000000000000111101100000010001111011100111101100111000000"
  },
  "A la sombra, que aquí sobra.": {
   "a": "assets/audio/reina_mazmorra_10.m4a",
   "ms": 2005,
   "boca": "00000111101111011000001111011110110000000"
  },
  "Ya veremos qué hacemos con él. O no.": {
   "a": "assets/audio/reina_mazmorra_11.m4a",
   "ms": 2581,
   "boca": "0000111101111010110111100111100000000000111101000000"
  },
  "Ese canta. Ponedlo lejos de mi torre.": {
   "a": "assets/audio/reina_mazmorra_12.m4a",
   "ms": 2816,
   "boca": "000110110111101100000000111101111011101111011011000000000"
  },
  "La llave no la pierdas otra vez.": {
   "a": "assets/audio/reina_mazmorra_13.m4a",
   "ms": 2155,
   "boca": "00011110111101111000111101101111001000000000"
  },
  "Un añito allí y sale hecho un sol.": {
   "a": "assets/audio/reina_mazmorra_14.m4a",
   "ms": 2304,
   "boca": "00011110110111101110011101111010111000110000000"
  },
  "Qué manera de llenar el sótano.": {
   "a": "assets/audio/reina_mazmorra_15.m4a",
   "ms": 1963,
   "boca": "0001011110111101111011110111100110000000"
  },
  "Se lo ha tomado bien. Sospechoso.": {
   "a": "assets/audio/reina_mazmorra_16.m4a",
   "ms": 2603,
   "boca": "00000011110111101111011000000000011100110111000000000"
  },
  "Habrá que ampliar. Otra derrama.": {
   "a": "assets/audio/reina_mazmorra_17.m4a",
   "ms": 2091,
   "boca": "000111101111011110000000000111001111010100"
  },
  "A pan y agua. Bueno, a agua.": {
   "a": "assets/audio/reina_mazmorra_18.m4a",
   "ms": 2539,
   "boca": "000111011110111101100000000110000000011110000000000"
  },
  "No lo juntéis con el bardo. Es cruel.": {
   "a": "assets/audio/reina_mazmorra_19.m4a",
   "ms": 2496,
   "boca": "00011110101111011110111101000000000111011110000000"
  },
  "Me da pena. Ya se me ha pasado.": {
   "a": "assets/audio/reina_mazmorra_20.m4a",
   "ms": 2219,
   "boca": "000111101010000000000001111011110110010000000"
  },
  "Voy a tomar algo. No me esperes, querido.": {
   "a": "assets/audio/reina_descanso_sale_01.m4a",
   "ms": 2453,
   "boca": "00011110111101101000000011110101111010011110110000"
  },
  "Me voy a empolvar la nariz. Y a criticar a alguien.": {
   "a": "assets/audio/reina_descanso_sale_02.m4a",
   "ms": 3115,
   "boca": "000011110111101111011110000000000001111011101011110111000000000"
  },
  "Salgo a que me dé el aire. Aquí huele a plebe.": {
   "a": "assets/audio/reina_descanso_sale_03.m4a",
   "ms": 2965,
   "boca": "000001111011110111101111010000000011011110111100011100000000"
  },
  "Voy a cambiarme de corona. Esta no pega con el día.": {
   "a": "assets/audio/reina_descanso_sale_04.m4a",
   "ms": 3264,
   "boca": "000011110111101111011110000000000001000111100111100111100110000000"
  },
  "Me ha llamado mi madre. Sí, la del volcán.": {
   "a": "assets/audio/reina_descanso_sale_05.m4a",
   "ms": 2880,
   "boca": "0001111011110111101110000000000111100000111101111011010000"
  },
  "Voy a mirarme al espejo, a ver qué opina.": {
   "a": "assets/audio/reina_descanso_sale_06.m4a",
   "ms": 2411,
   "boca": "0000111101111011110011000000001111001101100000000"
  },
  "Me aburro. Voy a aburrirme a otra sala.": {
   "a": "assets/audio/reina_descanso_sale_07.m4a",
   "ms": 2709,
   "boca": "0000111101110000000000001111011110111101011100000000000"
  },
  "Ya estoy, amor. ¿Has fulminado a alguien sin mí?": {
   "a": "assets/audio/reina_descanso_vuelve_01.m4a",
   "ms": 3008,
   "boca": "0001111011110111100000000011101111011110111101111011001100000"
  },
  "Ya volví. ¿Me has echado de menos? Di que sí.": {
   "a": "assets/audio/reina_descanso_vuelve_02.m4a",
   "ms": 3413,
   "boca": "000011110111101000000011110101111011110100000000000111101111011100000"
  },
  "¡Qué aburrido es ahí fuera! Como aquí, pero con viento.": {
   "a": "assets/audio/reina_descanso_vuelve_03.m4a",
   "ms": 3627,
   "boca": "0001111011110111101111010001111000000001111010111000011110111101101000000"
  },
  "Dáselo, que me da pena.": {
   "a": "assets/audio/reina_consejo_conceder_01.m4a",
   "ms": 1643,
   "boca": "011110111101000111101100111100000"
  },
  "Dáselo. Es tan poca cosa como él.": {
   "a": "assets/audio/reina_consejo_conceder_02.m4a",
   "ms": 2731,
   "boca": "0011110111101000000001101111011011011110111101111000000"
  },
  "Ni se te ocurra, amor.": {
   "a": "assets/audio/reina_consejo_denegar_01.m4a",
   "ms": 1579,
   "boca": "00011110111011001110100111000000"
  },
  "Dile que no y ya está.": {
   "a": "assets/audio/reina_consejo_denegar_02.m4a",
   "ms": 1536,
   "boca": "0111101011110101111011001110000"
  },
  "Me cae mal. Fulmínalo.": {
   "a": "assets/audio/reina_consejo_matar_01.m4a",
   "ms": 2005,
   "boca": "00011101111011000000000011110111101000000"
  },
  "Ese sombrero merece un rayo.": {
   "a": "assets/audio/reina_consejo_matar_02.m4a",
   "ms": 1899,
   "boca": "00011110111101111011101110111000000000"
  },
  "Al sótano, y que piense.": {
   "a": "assets/audio/reina_consejo_mazmorra_01.m4a",
   "ms": 1941,
   "boca": "000111101111010000000111101111000000000"
  },
  "Enciérralo un ratito.": {
   "a": "assets/audio/reina_consejo_mazmorra_02.m4a",
   "ms": 1429,
   "boca": "00111001111011110101000000000"
  },
  "Así me gusta.": {
   "a": "assets/audio/reina_consejo_seguido_01.m4a",
   "ms": 1216,
   "boca": "0001111011110011000110000"
  },
  "¡Qué bien me escuchas!": {
   "a": "assets/audio/reina_consejo_seguido_02.m4a",
   "ms": 1707,
   "boca": "00011110111101111000110111100000000"
  },
  "Ya no me escuchas.": {
   "a": "assets/audio/reina_consejo_desoido_01.m4a",
   "ms": 1131,
   "boca": "00001111011110010000000"
  },
  "Luego hablamos. En privado.": {
   "a": "assets/audio/reina_consejo_desoido_02.m4a",
   "ms": 2325,
   "boca": "00000000111101111000000000000111101111000000000"
  },
  "Este me da mala espina, amor.": {
   "a": "assets/audio/reina_opina_general_01.m4a",
   "ms": 2027,
   "boca": "00011100111101111011110011110111101000000"
  },
  "Qué zapatos lleva. Deniégaselo por los zapatos.": {
   "a": "assets/audio/reina_opina_general_02.m4a",
   "ms": 3392,
   "boca": "00101001100110111000110100000000011110111101111011110011110000000000"
  },
  "A mí me cae bien. No sé por qué, pero bien.": {
   "a": "assets/audio/reina_opina_general_03.m4a",
   "ms": 2837,
   "boca": "001111011011110110000000011110101101111000001111011000000"
  },
  "Habla mucho. Yo lo mandaría abajo.": {
   "a": "assets/audio/reina_opina_general_04.m4a",
   "ms": 2581,
   "boca": "0000111101111010000000000111101111011110111100000000"
  },
  "Este viene a por tu trono, cari. Se le nota.": {
   "a": "assets/audio/reina_opina_general_05.m4a",
   "ms": 3008,
   "boca": "0001110111101111011011001111010111100000000011110110000000000"
  },
  "Precioso. Dale lo que pida, que hoy estoy de buenas.": {
   "a": "assets/audio/reina_opina_general_06.m4a",
   "ms": 3413,
   "boca": "111000011101000000000001111011110011000000111101111011110011000000000"
  },
  "Mírale las manos. Este roba.": {
   "a": "assets/audio/reina_opina_general_07.m4a",
   "ms": 2133,
   "boca": "1111010111101100000000011100111101111010000"
  },
  "Me recuerda a mi primer marido. Rayo.": {
   "a": "assets/audio/reina_opina_general_08.m4a",
   "ms": 2987,
   "boca": "000111101011110111101111011110100000000000011110110000000000"
  },
  "Qué aburrido. Siguiente, amor.": {
   "a": "assets/audio/reina_opina_general_09.m4a",
   "ms": 2411,
   "boca": "0001111011001110000000000001111011011110111000000"
  },
  "Ese peinado es una provocación.": {
   "a": "assets/audio/reina_opina_general_10.m4a",
   "ms": 2112,
   "boca": "0011110111101111011110011110111000110000000"
  },
  "Cariño, si hoy no fulminas a nadie, me aburro.": {
   "a": "assets/audio/reina_opina_general_11.m4a",
   "ms": 3157,
   "boca": "0001111011110001111011110001111011101111001110011110111000000000"
  },
  "Los orcos huelen a guerra, cari.": {
   "a": "assets/audio/reina_opina_orco_01.m4a",
   "ms": 1771,
   "boca": "001111011101111011110110111101001110"
  },
  "Este orco me ha guiñado un ojo.": {
   "a": "assets/audio/reina_opina_orco_02.m4a",
   "ms": 2005,
   "boca": "00011001111001111011110111101010000000000"
  },
  "No le veo la cara. Bueno, sí: es todo cara.": {
   "a": "assets/audio/reina_opina_esqueleto_01.m4a",
   "ms": 3307,
   "boca": "0011110111101011000000000011110000011100000011110001111001110000000"
  },
  "Este necesita comer, amor.": {
   "a": "assets/audio/reina_opina_esqueleto_02.m4a",
   "ms": 1899,
   "boca": "00011101111011110011110111001111000000"
  },
  "Que no toque la alfombra, que se le caen cosas.": {
   "a": "assets/audio/reina_opina_zombi_01.m4a",
   "ms": 2517,
   "boca": "000111101011011110001111000011110111100111100000000"
  },
  "Este ya viene enterrado de casa.": {
   "a": "assets/audio/reina_opina_zombi_02.m4a",
   "ms": 2091,
   "boca": "000011001111011110110111101111001000000000"
  },
  "Los goblins siempre piden algo más. Vigílalo.": {
   "a": "assets/audio/reina_opina_goblin_01.m4a",
   "ms": 3200,
   "boca": "0011110111101111011110111011110111100100000000001111011110000000"
  },
  "Este es primo de tu escriba. No te fíes.": {
   "a": "assets/audio/reina_opina_goblin_02.m4a",
   "ms": 2816,
   "boca": "000111001111001111011011101111000000001111011001110000000"
  },
  "No cabe por la puerta y aun así pide.": {
   "a": "assets/audio/reina_opina_troll_01.m4a",
   "ms": 2368,
   "boca": "000111101111011110011101110111101110111001100000"
  },
  "Qué grandote. Me lo quedo de mueble.": {
   "a": "assets/audio/reina_opina_troll_02.m4a",
   "ms": 2837,
   "boca": "000000000101111011000110010000000111101111011110111100000"
  },
  "Los elfos se creen más guapos que tú. Ni caso.": {
   "a": "assets/audio/reina_opina_elfo_01.m4a",
   "ms": 3179,
   "boca": "0000111101100110111101111011110011001000000000001111011100000000"
  },
  "Este canta. Lo sé. No le dejes.": {
   "a": "assets/audio/reina_opina_elfo_02.m4a",
   "ms": 2987,
   "boca": "000111001011110001000000001111011110000001111011110010000000"
  },
  "Habla con la barba, amor. No se le entiende.": {
   "a": "assets/audio/reina_opina_enano_01.m4a",
   "ms": 2688,
   "boca": "000111101111011110111101110000000111101111001100000000"
  },
  "Este trae oro en los bolsillos. Me lo huelo.": {
   "a": "assets/audio/reina_opina_enano_02.m4a",
   "ms": 2816,
   "boca": "000111001101111011110111100111011000000000011110111101000"
  },
  "Qué mono. No le veo desde aquí, pero qué mono.": {
   "a": "assets/audio/reina_opina_mediano_01.m4a",
   "ms": 3392,
   "boca": "00101111011101110000000111101111011110110111100011100111101111010000"
  },
  "Este ya ha desayunado dos veces.": {
   "a": "assets/audio/reina_opina_mediano_02.m4a",
   "ms": 2453,
   "boca": "00011100111101111011110111101101111001100000000000"
  },
  "Un fantasma en mi salón. Qué vergüenza, amor.": {
   "a": "assets/audio/reina_opina_fantasma_01.m4a",
   "ms": 3477,
   "boca": "0001110011110111101111011110111100000000011110110111100111101111000000"
  },
  "Ese es el de ayer. Qué insistente.": {
   "a": "assets/audio/reina_opina_fantasma_02.m4a",
   "ms": 2624,
   "boca": "00011110111101111010000000001011110111000111100000000"
  },
  "Vienen todos juntos para que no los fulmines. Listos.": {
   "a": "assets/audio/reina_opina_grupo_01.m4a",
   "ms": 3691,
   "boca": "00011110110011110001110110011101111011100110000000000000000111100000000000"
  },
  "A estos los mandaba abajo a todos, cari.": {
   "a": "assets/audio/reina_opina_grupo_02.m4a",
   "ms": 2304,
   "boca": "00011110100110111101111011110101100100000011100"
  },
  "Otro elegido, amor. Este mes van tres.": {
   "a": "assets/audio/reina_heroe_01.m4a",
   "ms": 3029,
   "boca": "0011110111101011110111101100000000011011110101111001110000000"
  },
  "Qué espada más pequeña. Me da hasta pena.": {
   "a": "assets/audio/reina_heroe_02.m4a",
   "ms": 3029,
   "boca": "0001111010011110111101101111011100000011110111011001111000000"
  },
  "Amor, ni te levantes. No lo merece.": {
   "a": "assets/audio/reina_heroe_03.m4a",
   "ms": 2795,
   "boca": "00011110100000111101111011000000000001111011010000000000"
  },
  "El del mes pasado por lo menos traía caballo.": {
   "a": "assets/audio/reina_heroe_04.m4a",
   "ms": 2624,
   "boca": "00011110111101111011101111011110011110101111001000000"
  },
  "Qué capa más vulgar. Se la habrá prestado su madre.": {
   "a": "assets/audio/reina_heroe_05.m4a",
   "ms": 3456,
   "boca": "0011100111011110111101110111100000000011110110111011110011110000000000"
  },
  "No preguntes de qué, querido.": {
   "a": "assets/audio/reina_respuesta_limpiado_trono_01.m4a",
   "ms": 1728,
   "boca": "00111011110111101101100011110100000"
  },
  "El mío es comodísimo. Lo elegí yo.": {
   "a": "assets/audio/reina_respuesta_trono_incomodo_01.m4a",
   "ms": 2432,
   "boca": "0011110111101000111100100000000000011110100110100"
  },
  "Cenarás cuando acabes con todos, amor.": {
   "a": "assets/audio/reina_respuesta_la_cena_01.m4a",
   "ms": 2581,
   "boca": "1000000001111011100111101111011110011000010111100000"
  },
  "Te dije que conquistaras uno más pequeño.": {
   "a": "assets/audio/reina_respuesta_para_esto_01.m4a",
   "ms": 2624,
   "boca": "00001111010011011110111011110111101110011011110100000"
  },
  "En la tintorería. Tenía sangre. De otro.": {
   "a": "assets/audio/reina_respuesta_capa_buena_01.m4a",
   "ms": 3477,
   "boca": "0000111101111011110000000000000111101100110010000000000011110000000000"
  },
  "Pues quítatelo, amor. Ah, no, que no sale.": {
   "a": "assets/audio/reina_respuesta_duele_el_yelmo_01.m4a",
   "ms": 3456,
   "boca": "0001110001101101111011110111000000001111001111000000111101111010000000"
  },
  "Descansarás cuando seas un espectro, querido.": {
   "a": "assets/audio/reina_respuesta_el_mal_no_descansa_01.m4a",
   "ms": 2603,
   "boca": "11110111101110111101111010111100110000100111101000000"
  },
  "Lo prometiste en la boda. Yo lo oí.": {
   "a": "assets/audio/reina_respuesta_audiencias_diarias_01.m4a",
   "ms": 2517,
   "boca": "001110111101110111101111000000011110111101110000000"
  },
  "Te miro como me da la gana, cari.": {
   "a": "assets/audio/reina_respuesta_reina_mia_01.m4a",
   "ms": 1856,
   "boca": "00011110110011110111101110110010001100"
  },
  "No te miro a ti. Miro la cola que queda.": {
   "a": "assets/audio/reina_respuesta_reina_mia_02.m4a",
   "ms": 2731,
   "boca": "0001111011110110110000000011110111101111001001000000000"
  },
  "Así miraba mi madre. Y conquistó tres reinos.": {
   "a": "assets/audio/reina_respuesta_reina_mia_03.m4a",
   "ms": 3755,
   "boca": "0011110111101111011110101000000000001111010111011100011110100110000000000000"
  },
  "No me des ideas, amor.": {
   "a": "assets/audio/reina_respuesta_derrocarme_01.m4a",
   "ms": 1771,
   "boca": "000111101111011011100001111000000000"
  }
 },
 "guardia": {
  "FIRMES": {
   "a": "assets/audio/guardia_comentarios_reposo_01.m4a",
   "ms": 836,
   "boca": "01111011000000000"
  },
  "ME PICA EL CASCO": {
   "a": "assets/audio/guardia_comentarios_reposo_02.m4a",
   "ms": 1579,
   "boca": "11110011101111001100011000000000"
  },
  "¿CUÁNTO QUEDA?": {
   "a": "assets/audio/guardia_comentarios_reposo_03.m4a",
   "ms": 1138,
   "boca": "00111101101110000000000"
  },
  "TÚ ERES EL IZQUIERDO": {
   "a": "assets/audio/guardia_comentarios_reposo_04.m4a",
   "ms": 1718,
   "boca": "00000111101110111100011110000000000"
  },
  "NO, ESE ERES TÚ": {
   "a": "assets/audio/guardia_comentarios_reposo_05.m4a",
   "ms": 2206,
   "boca": "111101111000011110111101110011110000000000000"
  },
  "ALTO AHÍ. BUENO, SIGA": {
   "a": "assets/audio/guardia_comentarios_reposo_06.m4a",
   "ms": 2763,
   "boca": "11100111101100000000000001111000000000110110000000000000"
  },
  "NO PISEN FUERA": {
   "a": "assets/audio/guardia_comentarios_reposo_07.m4a",
   "ms": 1393,
   "boca": "1111001111011100111100000000"
  },
  "CIRCULEN": {
   "a": "assets/audio/guardia_comentarios_reposo_08.m4a",
   "ms": 1463,
   "boca": "000000011100111101000000000000"
  },
  "SIN ARMAS EN LA COLA": {
   "a": "assets/audio/guardia_comentarios_reposo_09.m4a",
   "ms": 1834,
   "boca": "0011110111101011110101111000000000000"
  },
  "ACHÍS. PERDÓN, SEÑOR": {
   "a": "assets/audio/guardia_comentarios_reposo_10.m4a",
   "ms": 2368,
   "boca": "100011110111000000000111101111011110111000000001"
  },
  "ME SUDA LA ALABARDA": {
   "a": "assets/audio/guardia_comentarios_reposo_11.m4a",
   "ms": 1950,
   "boca": "1010000111011110111101111010000000000000"
  },
  "CIRCULE, AFORTUNADO": {
   "a": "assets/audio/guardia_comentarios_conceder_01.m4a",
   "ms": 1718,
   "boca": "01100011110111011001111010000000000"
  },
  "SALGA POR LA DERECHA": {
   "a": "assets/audio/guardia_comentarios_conceder_02.m4a",
   "ms": 1881,
   "boca": "00011110011011110101111001100000000000"
  },
  "ENHORABUENA. FUERA": {
   "a": "assets/audio/guardia_comentarios_conceder_03.m4a",
   "ms": 2252,
   "boca": "1111011110110111000000000000111101100000000000"
  },
  "QUÉ SUERTE TIENEN": {
   "a": "assets/audio/guardia_comentarios_conceder_04.m4a",
   "ms": 1649,
   "boca": "011100011110011001111010000000000"
  },
  "NO CORRA": {
   "a": "assets/audio/guardia_comentarios_conceder_05.m4a",
   "ms": 1231,
   "boca": "1111000111101110000000000"
  },
  "A MÍ NUNCA ME TOCA": {
   "a": "assets/audio/guardia_comentarios_conceder_06.m4a",
   "ms": 1532,
   "boca": "1111011110101111000110010000000"
  },
  "CIRCULE": {
   "a": "assets/audio/guardia_comentarios_denegar_01.m4a",
   "ms": 1138,
   "boca": "00000011100111101000000"
  },
  "YA HA OÍDO. FUERA": {
   "a": "assets/audio/guardia_comentarios_denegar_02.m4a",
   "ms": 2276,
   "boca": "0000011110111101010000000000011110100000000000"
  },
  "NO INSISTA": {
   "a": "assets/audio/guardia_comentarios_denegar_03.m4a",
   "ms": 1184,
   "boca": "111101111011001110000000"
  },
  "LA SALIDA, POR ALLÍ": {
   "a": "assets/audio/guardia_comentarios_denegar_04.m4a",
   "ms": 1927,
   "boca": "001111011110011100011110111100000000000"
  },
  "OTRO DÍA SERÁ": {
   "a": "assets/audio/guardia_comentarios_denegar_05.m4a",
   "ms": 1370,
   "boca": "1110111101111000111100000000"
  },
  "SIN LLORAR EN LA SALA": {
   "a": "assets/audio/guardia_comentarios_denegar_06.m4a",
   "ms": 1997,
   "boca": "0000111100111101111011101111010000000000"
  },
  "A CUBIERTO": {
   "a": "assets/audio/guardia_comentarios_matar_01.m4a",
   "ms": 1161,
   "boca": "110011110100110000000001"
  },
  "NO HE VISTO NADA": {
   "a": "assets/audio/guardia_comentarios_matar_02.m4a",
   "ms": 1486,
   "boca": "111101011100111101100000000000"
  },
  "¿BARRO YO?": {
   "a": "assets/audio/guardia_comentarios_matar_03.m4a",
   "ms": 1161,
   "boca": "001111011110110000000001"
  },
  "CASI ME DA": {
   "a": "assets/audio/guardia_comentarios_matar_04.m4a",
   "ms": 1300,
   "boca": "111101111011011110000000000"
  },
  "OTRA VEZ LA ESCOBA": {
   "a": "assets/audio/guardia_comentarios_matar_05.m4a",
   "ms": 1742,
   "boca": "11100111101100111100111101100000000"
  },
  "MENOS MAL QUE NO A MÍ": {
   "a": "assets/audio/guardia_comentarios_matar_06.m4a",
   "ms": 1858,
   "boca": "11110111101111000111101111010000000000"
  },
  "FIRMES Y SIN PARPADEAR": {
   "a": "assets/audio/guardia_comentarios_matar_07.m4a",
   "ms": 2136,
   "boca": "0011110011101101111011101111011100000000000"
  },
  "HUELE A QUEMADO": {
   "a": "assets/audio/guardia_comentarios_matar_08.m4a",
   "ms": 1416,
   "boca": "01111011101111011110000000000"
  },
  "BUEN TIRO, SEÑOR": {
   "a": "assets/audio/guardia_comentarios_matar_09.m4a",
   "ms": 1602,
   "boca": "011110011110110011110110000000000"
  },
  "UNO MENOS QUE VIGILAR": {
   "a": "assets/audio/guardia_comentarios_matar_10.m4a",
   "ms": 1834,
   "boca": "1111011110111101111001111000000000001"
  },
  "ACOMPÁÑEME": {
   "a": "assets/audio/guardia_comentarios_mazmorraDerecho_01.m4a",
   "ms": 1207,
   "boca": "1101101111011000000000000"
  },
  "POR AQUÍ, MAJO": {
   "a": "assets/audio/guardia_comentarios_mazmorraDerecho_02.m4a",
   "ms": 859,
   "boca": "111100111101111010"
  },
  "SIN EMPUJAR, QUE LLEVO": {
   "a": "assets/audio/guardia_comentarios_mazmorraDerecho_03.m4a",
   "ms": 2461,
   "boca": "11100000000011110101100111101011110111100000000000"
  },
  "OTRA VEZ YO": {
   "a": "assets/audio/guardia_comentarios_mazmorraDerecho_04.m4a",
   "ms": 1463,
   "boca": "011000111101100001111000000000"
  },
  "SIEMPRE ME TOCA A MÍ": {
   "a": "assets/audio/guardia_comentarios_mazmorraDerecho_05.m4a",
   "ms": 1858,
   "boca": "00111100011110101110111101110000000000"
  },
  "TRANQUILO, HAY SOPA": {
   "a": "assets/audio/guardia_comentarios_mazmorraDerecho_06.m4a",
   "ms": 2020,
   "boca": "11100111101111000011110011101110000000001"
  },
  "ANDANDO": {
   "a": "assets/audio/guardia_comentarios_mazmorraDerecho_07.m4a",
   "ms": 1091,
   "boca": "1111011110110000000000"
  },
  "NO ME LLORE EL GUANTE": {
   "a": "assets/audio/guardia_comentarios_mazmorraDerecho_08.m4a",
   "ms": 1718,
   "boca": "11110111011110110111100100000000000"
  },
  "LA CELDA TIENE VISTAS": {
   "a": "assets/audio/guardia_comentarios_mazmorraDerecho_09.m4a",
   "ms": 2020,
   "boca": "11100111101110011110111100111000000000000"
  },
  "VUELVO ENSEGUIDA": {
   "a": "assets/audio/guardia_comentarios_mazmorraDerecho_10.m4a",
   "ms": 1440,
   "boca": "00111011110111100000000000001"
  },
  "ESCALONES, CUIDADO": {
   "a": "assets/audio/guardia_comentarios_mazmorraDerecho_11.m4a",
   "ms": 1742,
   "boca": "10011110111100001111010111000000000"
  },
  "LLÉVALO TÚ, DERECHO": {
   "a": "assets/audio/guardia_comentarios_mazmorraIzquierdo_01.m4a",
   "ms": 1742,
   "boca": "00111101101110000011110001000000000"
  },
  "YO VIGILO EL TRONO": {
   "a": "assets/audio/guardia_comentarios_mazmorraIzquierdo_02.m4a",
   "ms": 1742,
   "boca": "00011110110011110110111100000000000"
  },
  "ÁNIMO, COMPAÑERO": {
   "a": "assets/audio/guardia_comentarios_mazmorraIzquierdo_03.m4a",
   "ms": 1672,
   "boca": "1110111101101110111101110000000000"
  },
  "A MÍ ME DUELE EL BRAZO": {
   "a": "assets/audio/guardia_comentarios_mazmorraIzquierdo_04.m4a",
   "ms": 1811,
   "boca": "1101111010111101111011000100000000010"
  },
  "TE GUARDO EL SITIO": {
   "a": "assets/audio/guardia_comentarios_mazmorraIzquierdo_05.m4a",
   "ms": 1393,
   "boca": "1111011110001100000000000000"
  },
  "¡VOY AL BAÑO! ¡VIGILAD VOSOTROS!": {
   "a": "assets/audio/guardia_descanso_sale_01.m4a",
   "ms": 2786,
   "boca": "01110111101000000000000011001111000110110011100000000000"
  },
  "¡CAMBIO DE GUARDIA! ¡ME CAMBIO POR NADIE!": {
   "a": "assets/audio/guardia_descanso_sale_02.m4a",
   "ms": 2810,
   "boca": "111101111011110111100000000001110011100111001111011101000"
  },
  "¡SALGO A FUMAR! ¡CON EL CASCO PUESTO!": {
   "a": "assets/audio/guardia_descanso_sale_03.m4a",
   "ms": 3646,
   "boca": "0000000000011101110011110000000000011110110011100011001111000111000000000"
  },
  "¡VOY A ENGRASAR LA ARMADURA! ¡CHIRRÍA!": {
   "a": "assets/audio/guardia_descanso_sale_04.m4a",
   "ms": 3135,
   "boca": "011110111101011110111101111000000000000111100111101110000000000"
  },
  "¡VOY A POR UN BOCADILLO! ¡QUE NADIE ASALTE EL TRONO HASTA QUE VUELVA!": {
   "a": "assets/audio/guardia_descanso_sale_05.m4a",
   "ms": 4481,
   "boca": "011101101111011101101100000000000011110100111100110001110011110111001101111011110000000000"
  },
  "¡ME VOY A HACER LA RONDA! ¡LA RONDA DE CERVEZAS!": {
   "a": "assets/audio/guardia_descanso_sale_06.m4a",
   "ms": 3622,
   "boca": "0110110011101111011110100000000000111101111001101101111011011100000000000"
  },
  "¡YA ESTOY! ¡SIN NOVEDAD! ¡CREO!": {
   "a": "assets/audio/guardia_descanso_vuelve_01.m4a",
   "ms": 3135,
   "boca": "001110011110000000000011110111101110000000000011110100000000000"
  },
  "¡DE VUELTA EN MI PUESTO! ¡QUÉ PUESTO TAN BONITO!": {
   "a": "assets/audio/guardia_descanso_vuelve_02.m4a",
   "ms": 3483,
   "boca": "0110111001111010111000100000000011100011110011011110111100011000000000"
  },
  "¡MI SEÑOR, LE TOCABA AL OTRO GUARDIA!": {
   "a": "assets/audio/guardia_respuesta_limpiado_trono_01.m4a",
   "ms": 2763,
   "boca": "11110111101100111100110011011110110111101110110000000000"
  },
  "¡MI SEÑOR, TRAÍAN TODOS CITA!": {
   "a": "assets/audio/guardia_respuesta_tanta_gente_01.m4a",
   "ms": 2508,
   "boca": "111101111011000111101111000110110001100110000000010"
  },
  "¡MI SEÑOR, LA TORRE NO TIENE VENTANAS!": {
   "a": "assets/audio/guardia_respuesta_huele_a_aldeano_01.m4a",
   "ms": 2485,
   "boca": "11110111101000111100011110111100111101111001111000"
  },
  "¡MI SEÑOR, AL COPERO YA LO FULMINASTEIS AYER!": {
   "a": "assets/audio/guardia_respuesta_vino_01.m4a",
   "ms": 3692,
   "boca": "00000000011110111101100011110111011110011110001111011110111011101110000000"
  },
  "¡MI SEÑOR, YA HAY CELDA PREPARADA!": {
   "a": "assets/audio/guardia_respuesta_majestad_01.m4a",
   "ms": 2717,
   "boca": "0001111011110100000111101001110011011110111000000000000"
  },
  "¡MI SEÑOR, YA PASA EL SIGUIENTE!": {
   "a": "assets/audio/guardia_respuesta_la_sopa_01.m4a",
   "ms": 2438,
   "boca": "1111011110100000111011110111011101111011000000000"
  },
  "¡MI SEÑOR, LAS SOMBRAS ESTÁN DE PERMISO!": {
   "a": "assets/audio/guardia_respuesta_ejercito_de_sombras_01.m4a",
   "ms": 3042,
   "boca": "1111011110110011110101111011110111001111011110111101000000000"
  },
  "¡MI SEÑOR, YO NO! ¡HA SIDO EL OTRO!": {
   "a": "assets/audio/guardia_respuesta_mi_maza_01.m4a",
   "ms": 2879,
   "boca": "1111011110111000111101111000000111011110111100111000000000"
  },
  "¡MI SEÑOR, CUANDO QUERÁIS, INVADIMOS ALGO!": {
   "a": "assets/audio/guardia_respuesta_las_guerras_01.m4a",
   "ms": 3112,
   "boca": "111101111011000011110111101111000011110111101101110000000000001"
  },
  "¡MÁS FIRMES, MI SEÑOR!": {
   "a": "assets/audio/guardia_respuesta_guardias_firmes_01.m4a",
   "ms": 1811,
   "boca": "1111000111101111011110111101100000000"
  },
  "¡FIRMÍSIMOS, MI SEÑOR!": {
   "a": "assets/audio/guardia_respuesta_guardias_firmes_02.m4a",
   "ms": 1997,
   "boca": "0011110111101111011011110111101000000001"
  },
  "¡MANDÁIS, MI SEÑOR! ¡SE NOTA!": {
   "a": "assets/audio/guardia_respuesta_guardias_firmes_03.m4a",
   "ms": 2647,
   "boca": "11110111101101111011110110000000000111101110111000000"
  },
  "¡MI SEÑOR, SI QUERÉIS, LO INTENTAMOS NOSOTROS!": {
   "a": "assets/audio/guardia_respuesta_derrocarme_01.m4a",
   "ms": 3344,
   "boca": "0011110111101100001110111101100011110101110111100111011101110000000"
  },
  "¡MI SEÑOR, YA PASA! ¡DESPACITO!": {
   "a": "assets/audio/guardia_respuesta_sin_prisa_01.m4a",
   "ms": 3390,
   "boca": "00111101111011100001110111100100000000001110001110111101111000000000"
  },
  "¡SIN NOVEDAD!": {
   "a": "assets/audio/guardia_rareza_firmes_01.m4a",
   "ms": 1207,
   "boca": "0011110111101111000000000"
  },
  "¡YO SOLO VIGILO! ¡OPINAR ES OTRO SUELDO!": {
   "a": "assets/audio/guardia_rareza_firmes_02.m4a",
   "ms": 3553,
   "boca": "001111001111011110011000000000001100111101111010111011101111011000000000"
  },
  "¡SIN NOVEDAD, MI SEÑOR!": {
   "a": "assets/audio/guardia_rareza_firmes_03.m4a",
   "ms": 1811,
   "boca": "0011110111101110111101111011000000000"
  },
  "¡TODO EN ORDEN!": {
   "a": "assets/audio/guardia_rareza_firmes_04.m4a",
   "ms": 1207,
   "boca": "1111011110110111000000000"
  },
  "¡FIRMES Y ATENTOS!": {
   "a": "assets/audio/guardia_rareza_firmes_05.m4a",
   "ms": 1834,
   "boca": "0001111011100111011100110000000000000"
  },
  "AAAAH… SIN NOVEDAD": {
   "a": "assets/audio/guardia_rareza_bostezo_01.m4a",
   "ms": 2276,
   "boca": "1111011100000000000000000111101111011110000000"
  },
  "¿EH? ¡SIN NOVEDAD! CREO": {
   "a": "assets/audio/guardia_rareza_bostezo_02.m4a",
   "ms": 2810,
   "boca": "000111100000000001111011110011110000000001111011000000000"
  },
  "NO DORMÍA. VIGILABA CON LOS OJOS CERRADOS": {
   "a": "assets/audio/guardia_rareza_bostezo_03.m4a",
   "ms": 3553,
   "boca": "111101111011110100000000110011110111011110011101110011110100000000000010"
  },
  "¡AL FINAL, LISTILLO!": {
   "a": "assets/audio/guardia_colado_guardia_01.m4a",
   "ms": 1950,
   "boca": "1110111101110000111101001110111000000000"
  },
  "¡A LA COLA, COMO TODOS!": {
   "a": "assets/audio/guardia_colado_guardia_02.m4a",
   "ms": 1742,
   "boca": "11110001111011011011011110000000000"
  },
  "¡CIRCULE HACIA ATRÁS!": {
   "a": "assets/audio/guardia_colado_guardia_03.m4a",
   "ms": 1881,
   "boca": "00001100011110111011101111000000000000"
  },
  "¡Atrás, chusma!": {
   "a": "assets/audio/guardia_refuerzo_01.m4a",
   "ms": 1532,
   "boca": "1110111101000111101111000000000"
  },
  "¡Nadie pasa de aquí!": {
   "a": "assets/audio/guardia_refuerzo_02.m4a",
   "ms": 1486,
   "boca": "001111000110011101101110011000"
  },
  "¡Orden en la sala!": {
   "a": "assets/audio/guardia_refuerzo_03.m4a",
   "ms": 1834,
   "boca": "0000001111011110111100111101000000000"
  },
  "¡Guardad la fila!": {
   "a": "assets/audio/guardia_refuerzo_04.m4a",
   "ms": 1416,
   "boca": "01111011000110111100000000000"
  },
  "¡NO CABEN LOS DOS!": {
   "a": "assets/audio/guardia_mazmorra_pareja_01.m4a",
   "ms": 1602,
   "boca": "111100111101111010111100000000000"
  },
  "¡NO CABE NI UNO MÁS!": {
   "a": "assets/audio/guardia_mazmorra_pareja_02.m4a",
   "ms": 1881,
   "boca": "11110001111011110111101111000000000000"
  },
  "¡El primero en la mazmorra, mi señor!": {
   "a": "assets/audio/guardia_mazmorra_1_01.m4a",
   "ms": 2508,
   "boca": "111001111011110111101011110111101101111011000000000"
  },
  "¡Ya estrenamos celda, mi señor! Aún huele a nuevo.": {
   "a": "assets/audio/guardia_mazmorra_1_02.m4a",
   "ms": 3831,
   "boca": "01111001111011110011110111101101111011000000001111010111101111011011000000001"
  },
  "¡Uno en la mazmorra! Que no se acostumbre.": {
   "a": "assets/audio/guardia_mazmorra_1_03.m4a",
   "ms": 3204,
   "boca": "11110111101110111101111000000001111011011101100111101110000000010"
  },
  "¡Primer cliente en el calabozo, milord!": {
   "a": "assets/audio/guardia_mazmorra_1_04.m4a",
   "ms": 2786,
   "boca": "11110100111101101111011001111011001111011110110000000000"
  },
  "¡Dos en la mazmorra, milord, así se harán compañía! ¿Les llevo unas cartas?": {
   "a": "assets/audio/guardia_mazmorra_2_01.m4a",
   "ms": 5341,
   "boca": "01111011110111101111011110111101100000111011101111011011101111010000000000111101111011110001100110000000000"
  },
  "¡Dos dentro, mi señor! Ya pueden echar una partida.": {
   "a": "assets/audio/guardia_mazmorra_2_02.m4a",
   "ms": 3576,
   "boca": "001111011110011110111011110110000000001100111101110011110111100011100000"
  },
  "¡Segundo huésped, milord! Ya hay tertulia.": {
   "a": "assets/audio/guardia_mazmorra_2_03.m4a",
   "ms": 3715,
   "boca": "000000011110111101111001111011110111000000001111011100111001111010000000011"
  },
  "¡Van dos, mi señor! Que se cuenten sus penas.": {
   "a": "assets/audio/guardia_mazmorra_2_04.m4a",
   "ms": 3437,
   "boca": "011110111101001111011110100000000111100111100111011100110000000000000"
  },
  "¡Tres en la mazmorra, ya va oliendo!": {
   "a": "assets/audio/guardia_mazmorra_3_01.m4a",
   "ms": 2694,
   "boca": "111101111011110111100000000101111011110111100000000011"
  },
  "¡Tres, mi señor! Ya empiezan a cantar a coro.": {
   "a": "assets/audio/guardia_mazmorra_3_02.m4a",
   "ms": 3413,
   "boca": "111101011110111101100000001111010011101111001111011110011100000000000"
  },
  "¡Tres en el calabozo, milord! Se pelean por la esquina buena.": {
   "a": "assets/audio/guardia_mazmorra_3_03.m4a",
   "ms": 4156,
   "boca": "111100111100011110110011110111101000000000110111101110111101110111101111011000000000"
  },
  "¡Van tres! Como sigan así montan un sindicato, mi señor.": {
   "a": "assets/audio/guardia_mazmorra_3_04.m4a",
   "ms": 4389,
   "boca": "1111010011110000000000111101110111101111011110111101101111010111001111011110111100000011"
  },
  "¡Es la última celda, mi señor tenebroso!": {
   "a": "assets/audio/guardia_mazmorra_4_01.m4a",
   "ms": 2926,
   "boca": "11001111010011110011110111101011110110111101111000000000001"
  },
  "¡Última celda ocupada, milord! Ahora sí, completo.": {
   "a": "assets/audio/guardia_mazmorra_4_02.m4a",
   "ms": 3878,
   "boca": "111001111001110011110101110111101111000000000011110111100111100000011110111100"
  },
  "¡Cuatro dentro, mi señor! No me queda ni un cerrojo libre.": {
   "a": "assets/audio/guardia_mazmorra_4_03.m4a",
   "ms": 4667,
   "boca": "0000000000111100111101110111101110111101000000011110100111101111010011110110011110000000000011"
  },
  "¡Hasta la última celda, milord! Al siguiente, que espere fuera.": {
   "a": "assets/audio/guardia_mazmorra_4_04.m4a",
   "ms": 4458,
   "boca": "110001111011100111100111101111011110100000000111011110110111000001110011110011100000000010"
  },
  "¡Mazmorra llena, no cabe ni un goblin ahí dentro!": {
   "a": "assets/audio/guardia_mazmorra_llena_01.m4a",
   "ms": 3646,
   "boca": "1111011110111101111000011110011110111101111011110111101111010000000000011"
  },
  "¡Está llena, mi señor! Ya duermen unos encima de otros.": {
   "a": "assets/audio/guardia_mazmorra_llena_02.m4a",
   "ms": 3994,
   "boca": "11001111011110111101111011110000101111011110111101111011011110111100000000000000"
  },
  "¡Ni un hueco, milord! Pruebe con la ventana.": {
   "a": "assets/audio/guardia_mazmorra_llena_03.m4a",
   "ms": 3204,
   "boca": "11110111101111001111011110100000001111010111101111011000000000010"
  },
  "¡Completo! Que vuelva mañana, que algunos salen al amanecer.": {
   "a": "assets/audio/guardia_mazmorra_llena_04.m4a",
   "ms": 3878,
   "boca": "111101111011000000001111011110111101111000011110111100011110111101111001110000"
  }
 }
};
