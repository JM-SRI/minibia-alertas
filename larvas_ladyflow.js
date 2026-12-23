// ==UserScript==
// @name         LADY FLOW — LARVAS KNIGHT v1.0
// @namespace    ladyflow
// @version      1.8.5
// @description  v1.8.4 (17-12-2026): re-entra también con «session expired»/desconectado (pulsa OK y sigue). v1.8.3 (17-12-2026): si se desloguea, vuelve a entrar sola (personaje → Entrar → Google → OK), un clic cada 30 s; el verificador no se toca. v1.8.2 (17-12-2026): tras una alerta, al minuto sin nada nuevo RETOMA la caza desde limpio (punto de ruta más cercano); la misma alerta repetida en 5 min ya no la vuelve a parar. v1.8.1 (16-12-2026): si no le quita vida a un bicho (tras el muro) lo suelta en todas las zonas; a la 2ª vez 10 s sin atacar y sigue la ruta (si le pegan, vuelve a atacar). v1.8.0 (16-12-2026): con veneno/campo en el pasillo ('There is no way' o atascada) cruza por encima con flechas siguiendo su ruta. v1.7.9 (16-12-2026): sin voz (titulo + ding suave); parada por alerta 1 min y sigue; ya no se para sin alerta visible. v1.7.7 (16-12-2026): si lleva 3 min sin moverse lo dice en voz y en el titulo de la pestaña. v1.7.6 (15-12-2026): rehacer la ruta al acabar cada vuelta (scarabs) congelaba la pestaña hasta 2 min -> tirones y Reconnecting; ahora misma ruta en 0,3 s. v1.6.3: IDÉNTICO a la grabación — no se salta trozos (tras pelear vuelve a la casilla exacta), espera lo mismo que esperó JM (hasta 12 s). v1.6.2: no se aparta de escaleras. v1.6.1: con 3+ bichos busca (hasta 4 casillas) una casilla con solo 2 huecos alrededor — pasillo de 1, esquina — para que nunca le peguen más de 2 (el escudo solo bloquea 2). v1.6.0: RÉPLICA casilla a casilla de la vuelta grabada por JM (flechas, una por casilla); interior del caracol prohibido; aprende los sitios con muro (si no le quita vida, la próxima vez suelta en 2 s). v1.5.5: más fluido — no se queda esperando a bichos que no puede enganchar (2,5 s), suelta al que no le quita vida en 5 s (tras pared, p. ej. en el caracol) y sigue andando; llega a los puntos a 3 casillas. v1.5.4: sigue la ruta de JM punto por punto, sin saltarse nada ni esperar por el mapa de calor viejo de Matadorr — solo espera donde esperó JM. v1.5.3: con 3+ bichos en Battle al pasillo quieto; con 2 o menos los persigue (y al Fire Elemental siempre). v1.5.2: Cyclopolis con la RUTA GRABADA POR JM (8→11 hasta las puertas y vuelta, sin entrar al caracol), esperando 4 s donde él esperaba los spawns. v1.5.1: prioridad Dwarf Guard > Fire Elemental > el más cercano; si al prioritario no le quita vida en 4 s (está en medio, no llega) lo suelta y 15 s solo los de cerca. v1.5.0: la 11 acaba en las puertas (33323,31685, marcado por JM): fuera los puntos de más allá. v1.4.8: círculos azules de spawn (los que parpadean, no los baúles): se acerca a 2 casillas y espera a que salga el bicho (máx. 12 s). v1.4.7: Fire Elemental reconocido. v1.4.6: el fuego se bordea, pero si tapa el camino se pisa; en las escaleras rota por TODAS las casillas de alrededor (un intento desde cada una). v1.4.5: Fire Elemental primero (clic en él en Battle) y SOLO a él se le persigue; a los cyclops y demás, quieto (Stand). v1.4.4: F1 automático con bicho y sin objetivo, también con la caza parada. v1.4.2: MAPA DE CALOR de spawns encima del minimapa (rojo mucho · naranja/amarillo medio · azul poco · negro prohibido), arrancado con las 6 vueltas de Matadorr y aprendiendo solo; en zona caliente espera el spawn, las frías se las salta 2 de cada 3 vueltas (el caracol nunca). v1.4.1: en Cyclopolis anda SOLO con flechas, paso a paso (nada de clics en pantalla ni minimapa). v1.4.0: caja de la 9 hasta arriba. v1.3.9: explora lo no descubierto. v1.3.5: CARACOL entero en la ruta (entrada, pasillo, centro, fondo, salida); si con el clic no avanza en 2,5 s, anda con las flechas. v1.3.4: en Cyclopolis usa la RUTA DE MATADORR (8→9→10→11 hasta las puertas→10→9→8) con sus escaleras, sin los puntos vacíos de sus estadísticas, sin caracol; cuadrado de orcos bien puesto (33256-33282/31651-31678). v1.3.3: Cyclopolis entera 8→11 (hasta las puertas) y vuelta, cambiando de planta cada 2 vueltas; cuadrado de orcos PROHIBIDO; nunca suelta al bicho (sin F1 de 'bloqueado' en Cyclopolis); no lurea: con bichos en Battle no sigue la ruta (espera hasta 15 s); al pasillo solo si está a 2 casillas o menos. v1.3.2: pasillos ya con 2+ bichos (cualquiera) en Battle — se mete en el pasillo y les espera sin perseguir para que le peguen 2 como mucho. v1.3.1: con la caza PARADA o fuera de zona no toca el botón de perseguir (JM jugando a mano). v1.3.0 (14-12-2026): Cyclopolis plantas 8 y 9 — da vueltas en una, cada 2 vueltas baja/sube por la escalera a la otra (si en 90 s no lo consigue, sigue en la que está); con 3+ cyclops en Battle se mete en un pasillo de 1-2 de ancho y aguanta ahí (sin perseguir) para que no le rodeen. v1.2.1: buscar la posición ya no congela la pestaña (causaba «la página no responde» y Reconnecting fuera de la cueva). v1.2.0: ZONAS — detecta sola si está en larvas (Ankrahmun) o en Cyclopolis planta 8 (ruta de Matadorr/Best Mage, sin orcos ni caracol, evita escaleras y fuego); fuera de la cueva espera y se engancha al entrar. v1.1.2: si 2 veces seguidas (en 10 s) no puede quitar vida a la larva (está en otro lado), deja de atacar 6 s y sigue la ruta para acercarse. v1.1.1: zona prohibida del agujero central a 4 casillas (con 7 la ruta se quedaba en 1 punto); si la ruta sale muy corta se rehace. v1.1.0: botón PARAR/SEGUIR caza abajo a la izquierda (la cura sigue siempre); el aviso de objeto al lado ya NO para el bot (solo staff, anti-bot y te nombran). v1.0.9: con 'Reconnecting'/'You have been reconnected' sigue andando: 60 s sin hacer caso a alertas ni al aviso de staff (el chat se repinta). v1.0.8: al apartarse, solo hacia el lado contrario al agujero (nunca cruzándolo). v1.0.7: dentro de la zona del agujero se aparta SIEMPRE (también pegando), eligiendo la casilla más lejos del agujero; si no encuentra, flecha en dirección contraria. v1.0.6: nunca quieto — con 'There is no way' suelta la larva inalcanzable 3 s y sigue la ruta (o salta al siguiente punto); espera por larvas sin enganchar 4 s (antes 8); atasco a los 2 s. v1.0.5: aprende — desde la 2ª vuelta salta 2 de cada 3 vueltas los puntos donde nunca sale nada (y donde más salen espera más); agujero del centro 33164,32684 (baja a scarabs) prohibido en 7 casillas + chase fuera a ≤2 casillas; también se evita la marca de 33153,32686. v1.0.4: con una larva en Battle no sigue la ruta, va a por ella (solo si en 8 s no puede atacar a ninguna sigue andando). v1.0.3: con cualquier alerta de la extensión Alertas JM (objeto al lado, staff, anti-bot, te nombran) se queda QUIETO 2 min (sigue curando y pegando) y luego sigue solo. v1.0.2: chase SIEMPRE puesto (también cerca de agujeros); si en 2,5 s no le quita vida (bloqueado) cambia a la más cercana. v1.0.1: la lista de amigos (Chancellor en VIP) ya no dispara el QUIETO. v1.0 (13-12-2026): copia de MAGO MALO LARVAS v1.2 para Lady Flow (knight). Ataca con F1 (más cercano), chase siempre, recorre TODA la cueva de larvas de Ankrahmun (planta 8) con el mapa guardado, evita agujeros. NO cura: la curación va aparte (extensión Minibia Curación JM: F2 fluid <100, F3 exura <150, F4 utani hur maná >85). Bucles en Worker para que siga con la ventana minimizada. Graba el recorrido en localStorage "__ladyflow_trail".
// @match        https://minibia.com/play*
// @run-at       document-idle
// @grant        none
// ==/UserScript==
/* 13-12-2026. Barra de Lady Flow: F1 atacar más cercano · F2 life fluid · F3 exura · F4 utani hur (la cura la hace la extensión Minibia Curación JM).
   Comandos consola: __LF.stop()  __LF.walk.on=false (deja de andar)
   Si no arranca la posición: __LOC.pos={x:33153,y:32684,z:8} estando en la cueva. */
(function () {
'use strict';
const MON = /\b(larva|scarab|scorpion|slime|gargoyle|skeleton|mummy|ghoul|crypt|hyaena|snake|cobra|lion|rat|bat|spider|tarantula|beetle|bug|wasp|rotworm|carrion|worm|crocodile|toad|serpent|lizard|stone|golem|djinn|efreet|marid|nomad|bandit|wolf|bear|troll|orc|dwarf|elf|cyclops|minotaur|demon|dragon|ghost|zombie|vampire|banshee|bonelord|ancient|alpha|elemental|fire|guard|soldier|berserker|leader|warrior|behemoth|giant|hero)\b/i;   // v1.4.7: faltaban Fire Elemental y otros de Cyclopolis
let FLOOR = new Set([0x996633, 0x999999]);
/* v1.2.0: ZONAS. Se elige sola según dónde esté Lady Flow (mira cada 8 s mientras no está en ninguna).
   larvas: cueva de larvas de Ankrahmun (planta 8), ruta calculada sola.
   cyclopolis: Cyclopolis de Edron, SOLO planta 8 (sin cuadrado de orcos ni caracol de los dwarf guards), ruta de Matadorr/Best Mage. */
const CYC8 = [[33180,31672],[33182,31663],[33185,31662],[33195,31661],[33194,31670],[33198,31670],[33211,31671],[33218,31657],[33216,31664],[33218,31669],[33231,31671],[33258,31685],[33271,31686],[33273,31684],[33283,31685],[33289,31695],[33291,31704],[33286,31706],[33289,31711],[33289,31717],[33303,31703],[33242,31696],[33251,31713],[33251,31707],[33255,31698],[33268,31698],[33272,31700],[33271,31709],[33272,31717],[33269,31726],[33255,31728],[33244,31727],[33240,31727],[33236,31718],[33234,31716],[33221,31714],[33217,31717],[33251,31689],[33232,31684],[33222,31685],[33215,31684],[33210,31698],[33245,31684],[33251,31674],[33237,31669],[33231,31672]];
const ZONES = {
  larvas:     { name: 'LARVAS', start: { x: 33153, y: 32684 }, rad: 60, z: 8, floor: [0x996633, 0x999999], holes: [[33153, 32686, 2], [33164, 32684, 4]], route: null },
  cyclopolis: { name: 'CYCLOPOLIS 8', start: { x: 33245, y: 31692 }, rad: 70, z: 8, floor: [0x999999, 0x996633, 0x666666], holes: null, route: CYC8,
                box: [33165, 31645, 33320, 31740], cyc: true, ban: [[33255, 31650, 33284, 31679], [33213, 31687, 33224, 31694]] },   // v1.6.0: + interior del caracol (JM: no hace falta entrar)   // v1.3.4: cuadrado de orcos (4 salitas, 33256-33282 / 31651-31678 según el script de Matadorr) PROHIBIDO
  scarabs:    { name: 'SCARABS (larvas planta 10)', start: { x: 33140, y: 32660 }, rad: 95, z: 10, floor: [0x996633, 0x999999], holes: null, route: null, holeR: 2,
                box: [33040, 32560, 33250, 32760] },   /* v1.7.5: caja ampliada (se salía por el este) */   // v1.7.2: zona baja de scarabs, la explora sola; agujeros/escaleras a 2 casillas (sobre todo la bajada de la izquierda)
  cyclopolis9: { name: 'CYCLOPOLIS 9', start: { x: 33201, y: 31689 }, rad: 70, z: 9, floor: [0x999999, 0x996633, 0x666666], holes: null, route: null,
                box: [33165, 31620, 33330, 31760], cyc: true },   // v1.4.0: la 9 llega hasta arriba (33283,31634): antes la caja la cortaba en 31645
  cyclopolis10: { name: 'CYCLOPOLIS 10', start: { x: 33250, y: 31680 }, rad: 70, z: 10, floor: [0x999999, 0x996633, 0x666666], holes: null, route: null,
                box: [33165, 31620, 33330, 31760], cyc: true },
  cyclopolis11: { name: 'CYCLOPOLIS 11', start: { x: 33250, y: 31680 }, rad: 70, z: 11, floor: [0x999999, 0x996633, 0x666666], holes: null, route: null,
                box: [33165, 31620, 33330, 31760], cyc: true },
};
const CYC_TOP = 8, CYC_BOTTOM = 11;
/* v1.5.2: RUTA GRABADA POR JM el 14-12-2026 (8 → 9 → 10 → 11 hasta las puertas → 10 → 9 → 8), un punto cada ~5 casillas; el 6º número = segundos que JM se quedó ahí (spawn).
   (antes: RUTA DE MATADORR (CYCLOPOLIS_HASTA_PUERTAS v1.8): 8 → 9 → 10 → 11 (hasta las puertas, sin cruzar) → 10 → 9 → 8, con sus escaleras.
   Quitados los puntos que en sus 6 vueltas del 20-10-2026 daban < 2 (bichos+cadáveres) por visita y los orcos. El CARACOL entero sí (entrada, pasillo, centro, fondo, salida): es donde más exp hay. [x, y, z, nombre, escalera] */
let CR = [[33181,31679,8,"8.1",0,20],[33181,31674,8,"8.2",0,0],[33181,31669,8,"8.3",0,0],[33181,31664,8,"8.4",0,0],[33186,31662,8,"8.5",0,0],[33187,31661,8,"8.6",0,9],[33192,31665,8,"8.7",0,0],[33194,31670,8,"8.8",0,0],[33199,31670,8,"8.9",0,0],[33204,31672,8,"8.10",0,0],[33209,31671,8,"8.11",0,0],[33214,31671,8,"8.12",0,0],[33219,31671,8,"8.13",0,0],[33224,31671,8,"8.14",0,0],[33229,31671,8,"8.15",0,0],[33234,31672,8,"8.16",0,0],[33239,31671,8,"8.17",0,0],[33244,31671,8,"8.18",0,0],[33249,31671,8,"8.19",0,0],[33250,31676,8,"8.20",0,0],[33250,31681,8,"8.21",0,0],[33245,31684,8,"8.22",0,0],[33241,31684,8,"8.23",0,6],[33246,31684,8,"8.24",0,0],[33251,31684,8,"8.25",0,0],[33256,31684,8,"8.26",0,0],[33257,31684,8,"8.27",0,5],[33262,31684,8,"8.28",0,0],[33264,31684,8,"8.29",0,10],[33269,31684,8,"8.30",0,0],[33270,31684,8,"8.31",0,20],[33265,31684,8,"8.32",0,0],[33260,31684,8,"8.33",0,0],[33255,31684,8,"8.34",0,0],[33251,31689,8,"8.35",0,0],[33251,31694,8,"8.36",0,0],[33250,31695,8,"8.37",0,16],[33245,31696,8,"8.38",0,0],[33250,31698,8,"8.39",0,0],[33255,31698,8,"8.40",0,0],[33260,31698,8,"8.41",0,5],[33255,31698,8,"8.42",0,0],[33252,31703,8,"8.43",0,0],[33252,31708,8,"8.44",0,0],[33252,31707,8,"8.45",0,14],[33252,31711,8,"8.46",0,7],[33252,31706,8,"8.47",0,0],[33252,31701,8,"8.48",0,0],[33252,31696,8,"8.49",0,0],[33251,31691,8,"8.50",0,0],[33251,31686,8,"8.51",0,0],[33250,31681,8,"8.52",0,0],[33250,31676,8,"8.53",0,0],[33250,31673,8,"8.54",0,15],[33250,31678,8,"8.55",0,0],[33250,31683,8,"8.56",0,0],[33245,31684,8,"8.57",0,0],[33240,31684,8,"8.58",0,16],[33235,31684,8,"8.59",0,0],[33230,31684,8,"8.60",0,0],[33225,31684,8,"8.61",0,0],[33220,31684,8,"8.62",0,4],[33215,31684,8,"8.63",0,0],[33210,31684,8,"8.64",0,0],[33209,31689,8,"8.65",0,0],[33209,31694,8,"8.66",0,0],[33209,31696,8,"8.67",0,11],[33214,31696,8,"8.68",0,20],[33209,31696,8,"8.69",0,0],[33209,31691,8,"8.70",0,0],[33209,31686,8,"8.71",0,0],[33214,31685,8,"8.72",0,0],[33219,31685,8,"8.73",0,0],[33224,31685,8,"8.74",0,0],[33229,31685,8,"8.75",0,0],[33234,31685,8,"8.76",0,0],[33239,31685,8,"8.77",0,0],[33180,31679,8,"bajar 8→9",1,0],[33185,31681,9,"9.79",0,0],[33190,31681,9,"9.80",0,0],[33195,31681,9,"9.81",0,0],[33200,31683,9,"9.82",0,11],[33200,31685,9,"9.83",0,0],[33204,31690,9,"9.84",0,20],[33205,31690,9,"9.85",0,0],[33210,31690,9,"9.86",0,0],[33215,31686,9,"9.87",0,0],[33215,31681,9,"9.88",0,0],[33215,31676,9,"9.89",0,0],[33214,31671,9,"9.90",0,0],[33209,31671,9,"9.91",0,0],[33214,31672,9,"9.92",0,0],[33215,31677,9,"9.93",0,0],[33215,31672,9,"9.94",0,0],[33220,31671,9,"9.95",0,0],[33225,31670,9,"9.96",0,0],[33228,31665,9,"9.97",0,0],[33228,31660,9,"9.98",0,0],[33228,31655,9,"9.99",0,0],[33231,31650,9,"9.100",0,0],[33236,31650,9,"9.101",0,0],[33241,31650,9,"9.102",0,0],[33246,31651,9,"9.103",0,0],[33251,31649,9,"9.104",0,0],[33256,31649,9,"9.105",0,0],[33261,31649,9,"9.106",0,0],[33266,31645,9,"9.107",0,0],[33266,31640,9,"9.108",0,0],[33268,31635,9,"9.109",0,0],[33273,31635,9,"9.110",0,0],[33278,31635,9,"9.111",0,0],[33283,31634,9,"9.112",0,20],[33283,31635,9,"bajar 9→10",1,0],[33283,31636,10,"10.114",0,0],[33279,31636,10,"10.115",0,20],[33274,31636,10,"10.116",0,0],[33269,31635,10,"10.117",0,0],[33265,31635,10,"10.118",0,14],[33262,31640,10,"10.119",0,0],[33262,31645,10,"10.120",0,0],[33262,31650,10,"10.121",0,0],[33260,31655,10,"10.122",0,0],[33260,31659,10,"10.123",0,12],[33265,31661,10,"10.124",0,0],[33270,31661,10,"10.125",0,0],[33275,31661,10,"10.126",0,0],[33276,31661,10,"10.127",0,19],[33278,31666,10,"10.128",0,0],[33278,31671,10,"10.129",0,0],[33278,31673,10,"10.130",0,7],[33278,31678,10,"10.131",0,0],[33273,31682,10,"10.132",0,0],[33268,31682,10,"10.133",0,0],[33263,31682,10,"10.134",0,0],[33261,31682,10,"10.135",0,16],[33256,31682,10,"10.136",0,0],[33255,31682,10,"bajar 10→11",1,0],[33313,31689,11,"11.138",0,0],[33314,31665,11,"11.139",0,0],[33319,31666,11,"11.140",0,20],[33318,31666,11,"11.141",0,20],[33317,31667,11,"11.142",0,8],[33314,31672,11,"11.143",0,0],[33314,31677,11,"11.144",0,0],[33314,31681,11,"11.145",0,20],[33319,31683,11,"11.146",0,0],[33314,31684,11,"11.147",0,0],[33314,31687,11,"11.148",0,20],[33314,31689,11,"11.149",0,7],[33313,31690,11,"11.150",0,5],[33315,31689,11,"11.151",0,5],[33314,31684,11,"11.152",0,0],[33315,31685,11,"11.153",0,14],[33314,31690,11,"11.154",0,0],[33313,31690,11,"11.155",0,4],[33315,31689,11,"11.156",0,20],[33314,31684,11,"11.157",0,0],[33319,31683,11,"11.158",0,0],[33323,31685,11,"11.159",0,20],[33318,31683,11,"11.160",0,0],[33314,31686,11,"11.161",0,5],[33314,31687,11,"11.162",0,14],[33309,31691,11,"11.163",0,0],[33313,31686,11,"11.164",0,0],[33312,31681,11,"11.165",0,0],[33313,31676,11,"11.166",0,0],[33313,31671,11,"11.167",0,0],[33313,31666,11,"11.168",0,0],[33313,31661,11,"11.169",0,0],[33313,31656,11,"11.170",0,0],[33313,31651,11,"11.171",0,0],[33308,31649,11,"11.172",0,0],[33303,31649,11,"11.173",0,0],[33298,31649,11,"11.174",0,0],[33293,31649,11,"11.175",0,0],[33288,31649,11,"11.176",0,0],[33289,31648,11,"11.177",0,4],[33287,31653,11,"11.178",0,0],[33282,31657,11,"11.179",0,0],[33277,31657,11,"11.180",0,0],[33276,31657,11,"11.181",0,17],[33271,31657,11,"11.182",0,0],[33270,31662,11,"11.183",0,0],[33270,31667,11,"11.184",0,0],[33270,31672,11,"11.185",0,0],[33270,31677,11,"11.186",0,0],[33268,31682,11,"11.187",0,0],[33263,31682,11,"11.188",0,0],[33260,31682,11,"11.189",0,20],[33255,31682,11,"11.190",0,0],[33254,31682,11,"subir 11→10",1,0],[33256,31681,10,"10.192",0,0],[33261,31682,10,"10.193",0,0],[33266,31682,10,"10.194",0,0],[33267,31682,10,"10.195",0,7],[33272,31682,10,"10.196",0,5],[33277,31682,10,"10.197",0,5],[33277,31677,10,"10.198",0,0],[33277,31672,10,"10.199",0,0],[33277,31667,10,"10.200",0,0],[33277,31662,10,"10.201",0,9],[33272,31660,10,"10.202",0,0],[33267,31660,10,"10.203",0,0],[33262,31660,10,"10.204",0,0],[33261,31655,10,"10.205",0,0],[33260,31650,10,"10.206",0,0],[33261,31645,10,"10.207",0,0],[33261,31640,10,"10.208",0,20],[33266,31636,10,"10.209",0,0],[33271,31636,10,"10.210",0,0],[33276,31636,10,"10.211",0,0],[33277,31636,10,"10.212",0,18],[33282,31636,10,"10.213",0,0],[33283,31635,10,"subir 10→9",1,0],[33283,31634,9,"9.215",0,20],[33278,31635,9,"9.216",0,0],[33273,31635,9,"9.217",0,0],[33268,31635,9,"9.218",0,0],[33266,31640,9,"9.219",0,0],[33266,31645,9,"9.220",0,0],[33261,31649,9,"9.221",0,0],[33256,31649,9,"9.222",0,0],[33251,31649,9,"9.223",0,0],[33246,31651,9,"9.224",0,0],[33241,31650,9,"9.225",0,0],[33236,31650,9,"9.226",0,0],[33231,31650,9,"9.227",0,0],[33228,31655,9,"9.228",0,0],[33228,31660,9,"9.229",0,0],[33228,31665,9,"9.230",0,0],[33225,31670,9,"9.231",0,0],[33220,31671,9,"9.232",0,0],[33215,31672,9,"9.233",0,0],[33215,31677,9,"9.234",0,0],[33214,31672,9,"9.235",0,0],[33209,31671,9,"9.236",0,0],[33214,31671,9,"9.237",0,0],[33215,31676,9,"9.238",0,0],[33215,31681,9,"9.239",0,0],[33215,31686,9,"9.240",0,0],[33210,31690,9,"9.241",0,0],[33205,31690,9,"9.242",0,0],[33204,31690,9,"9.243",0,20],[33200,31685,9,"9.244",0,0],[33200,31683,9,"9.245",0,11],[33195,31681,9,"9.246",0,0],[33190,31681,9,"9.247",0,0],[33185,31681,9,"9.248",0,0],[33181,31681,9,"subir 9→8",1,0]];   // v1.3.3: toda la cueva 8 → 11 (hasta las puertas, sin cruzarlas) y vuelta
/* v1.4.2: MAPA DE CALOR de spawns (casillas de 6x6 por planta): bichos enganchados / pasadas. Arranca con las 6 vueltas de Matadorr (20-10-2026)
   y se va actualizando solo con lo que ve Lady Flow (se guarda en localStorage '__lf_calor'). Rojo = mucho, amarillo = medio, azul = poco, negro = prohibido. */
const SEED = [[33180,31672,8,3,0],[33182,31663,8,5,0],[33185,31662,8,5,3],[33195,31661,8,5,18],[33194,31670,8,5,0],[33198,31670,8,3,0],[33211,31671,8,5,4],[33218,31657,8,6,2],[33216,31664,8,3,0],[33218,31669,8,6,9],[33231,31671,8,6,17],[33258,31685,8,6,1],[33271,31686,8,6,11],[33273,31684,8,3,20],[33283,31685,8,6,6],[33289,31695,8,6,5],[33291,31704,8,6,4],[33286,31706,8,6,5],[33289,31711,8,5,1],[33289,31717,8,6,3],[33303,31703,8,5,1],[33242,31696,8,6,24],[33251,31713,8,6,18],[33251,31707,8,3,2],[33255,31698,8,7,16],[33268,31698,8,7,2],[33272,31700,8,6,6],[33271,31709,8,3,0],[33272,31717,8,3,0],[33269,31726,8,7,14],[33255,31728,8,3,0],[33244,31727,8,3,0],[33240,31727,8,7,0],[33236,31718,8,3,0],[33234,31716,8,6,0],[33221,31714,8,7,20],[33217,31717,8,6,10],[33251,31689,8,7,0],[33232,31684,8,7,17],[33222,31685,8,7,1],[33215,31684,8,6,6],[33210,31698,8,6,12],[33245,31684,8,6,12],[33251,31674,8,5,8],[33237,31669,8,5,7],[33231,31672,8,5,0],[33185,31682,9,3,0],[33197,31682,9,4,28],[33201,31691,9,4,25],[33213,31693,9,4,1],[33214,31704,9,4,8],[33215,31701,9,2,0],[33220,31691,9,4,3],[33244,31704,9,3,0],[33244,31695,9,4,1],[33242,31690,9,3,3],[33233,31691,9,3,0],[33283,31636,9,4,4],[33280,31634,9,1,0],[33269,31636,9,3,0],[33266,31639,9,3,0],[33263,31648,9,5,8],[33250,31650,9,5,1],[33242,31649,9,5,8],[33227,31647,9,5,20],[33229,31650,9,1,36],[33229,31660,9,5,0],[33232,31670,9,3,0],[33223,31671,9,5,1],[33202,31670,9,5,1],[33210,31671,9,5,15],[33214,31681,9,4,1],[33238,31660,10,4,8],[33249,31661,10,4,12],[33261,31663,10,4,5],[33275,31662,10,4,8],[33278,31669,10,4,2],[33278,31673,10,4,1],[33276,31682,10,4,21],[33279,31685,10,3,9],[33264,31683,10,4,1],[33256,31683,10,5,9],[33262,31657,10,4,2],[33261,31648,10,4,1],[33261,31639,10,2,7],[33264,31636,10,4,24],[33277,31635,10,4,6],[33256,31683,11,3,28],[33318,31667,11,5,22],[33311,31692,11,5,18],[33308,31691,11,2,0],[33337,31686,11,5,9],[33335,31682,11,2,6],[33322,31680,11,5,1],[33317,31682,11,5,1],[33316,31675,11,5,3],[33309,31666,11,5,21],[33313,31658,11,5,1],[33315,31648,11,5,10],[33311,31649,11,2,0],[33299,31649,11,3,0],[33291,31649,11,5,5],[33285,31656,11,5,1],[33272,31654,11,5,9],[33271,31657,11,2,14],[33270,31665,11,5,2],[33271,31672,11,3,0],[33269,31681,11,5,8],[33252,31680,11,5,8],[33180,31679,8,6,23],[33284,31634,9,4,20],[33284,31636,10,5,25],[33254,31681,10,5,10],[33254,31683,11,5,6],[33221,31696,8,6,21],[33219,31690,8,1,19],[33214,31691,8,1,9]];
/* v1.6.0: RÉPLICA CASILLA A CASILLA de la vuelta grabada por JM (localStorage '__lf_ruta_tiles', ~1380 casillas). Si está, manda sobre los puntos de arriba. */
let TILES = false; try { const T = JSON.parse(localStorage.getItem('__lf_ruta_tiles') || 'null'); if (T && T.length > 200) { CR = T; TILES = true; } } catch (e) {}
const CELL = 6, ck = (x, y, z) => z + ':' + Math.floor(x / CELL) + ':' + Math.floor(y / CELL);
let HEAT = {}; try { HEAT = JSON.parse(localStorage.getItem('__lf_calor') || '{}') || {}; } catch (e) {}
if (!HEAT.__seed) { for (const [x, y, z, v, b] of SEED) { const k = ck(x, y, z), h = HEAT[k] || (HEAT[k] = { k: 0, v: 0 }); h.k += b; h.v += v; } HEAT.__seed = 1; }
let heatDirty = false; const saveHeat = () => { if (!heatDirty) return; heatDirty = false; try { localStorage.setItem('__lf_calor', JSON.stringify(HEAT)); } catch (e) {} };
const heatCell = (x, y, z) => HEAT[ck(x, y, z)] || (HEAT[ck(x, y, z)] = { k: 0, v: 0 });
const heatOf = (x, y, z) => { const h = HEAT[ck(x, y, z)]; return h && h.v >= 3 ? h.k / h.v : null; };
const ZZ = () => (ZN ? ZN.z : 8);
let ZN = null;
const KC = { F1: 112, F2: 113, F3: 114, F4: 115, F5: 116, F6: 117, F7: 118 };

const bar = id => { const e = document.querySelector('#' + id + ' .percentage'); const m = e && e.textContent.match(/(\d+)\s*\/\s*(\d+)/); return m ? { v: +m[1], max: +m[2] } : null; };
const press = k => { const kc = KC[k]; const o = { key: k, code: k, keyCode: kc, which: kc, bubbles: true, cancelable: true, view: window }; document.body.dispatchEvent(new KeyboardEvent('keydown', o)); setTimeout(() => document.body.dispatchEvent(new KeyboardEvent('keyup', o)), 40); };
const battle = () => [...document.querySelectorAll('#battle-window .battle-window-target-wrapper')].filter(w => w.offsetParent && getComputedStyle(w).display !== 'none');
const mons = () => battle().map(w => ({ w, name: ((w.querySelector('.battle-window-target-title') || {}).textContent || '').trim(), b: w.style.border || '' })).filter(e => MON.test(e.name));
const targeted = () => battle().find(w => /red/i.test(w.style.border || ''));

function clickAt(el, x, y) {
  const pv = (t, b) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons: b, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
  const ev = (t, b) => el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, buttons: b, view: window }));
  pv('pointerdown', 1); ev('mousedown', 1); setTimeout(() => { pv('pointerup', 0); ev('mouseup', 0); ev('click', 0); }, 50);
}
function clickMM(dx, dy) { const m = document.getElementById('minimap'); const r = m.getBoundingClientRect(); const k = r.width / 160; dx = Math.max(-75, Math.min(75, dx)); dy = Math.max(-75, Math.min(75, dy)); clickAt(m, r.x + (80.5 + dx) * k, r.y + (80.5 + dy) * k); }

/* ---------- estado + badge ---------- */
let badge;
if (window.__LF && window.__LF.stop) { try { window.__LF.stop(); } catch (e) {} }
const S = window.__LF = {
  EX: 210, UH: 120, heat: {}, UTANI_MANA: 470, log: [], last: {}, atk: 0, ex: 0, uh: 0, ut: 0,
  L(m) { this.log.push(new Date().toLocaleTimeString('es-ES') + ' ' + m); if (this.log.length > 2000) this.log.shift(); if (badge) badge.textContent = 'LADY FLOW: ' + m; },
  stop() { if (this.worker) this.worker.terminate(); if (badge) badge.remove(); if (this.btn) this.btn.remove(); }
};
const cd = (k, ms) => { const t = Date.now(); if (t - (S.last[k] || 0) < ms) return false; S.last[k] = t; return true; };
// v1.8.5: F6 con cooldown y aviso configurable.
// F6 CON COOLDOWN + GANCHO DE AVISO (23-12-2026). Inerte hasta configurarlo desde consola:
//   __LF.aviso.set({ nombres: ['Fulano'], patrones: ['^pk ', 'te voy a matar'], criaturas: false, ms: 4000 })   ·   __LF.aviso.ver()   ·   __LF.aviso.prueba()
//   nombres = exactos (sin mayúsculas) · patrones = RegExp · criaturas = también dispara con cualquier bicho de Battle · ms entre 3000 y 5000.
//   Los nicks propios (los de ME en alertas.js + el personaje activo) nunca disparan: ni en Battle ni en el texto del log.
const PROPIOS = ['Matadorr', 'Best Mage', 'Lady Flow', 'Don Rascaditas'];
const teclaCd = (k, ms) => { let t0 = 0; return motivo => { const t = Date.now(); if (t - t0 < ms) return false; t0 = t; press(k); S.L('tecla ' + k + ' · ' + motivo); return true; }; };
const aviso = (() => {
  const SK = '__jmAvisoF6Lady', TECLA = 'F6', base = { ms: 4000, nombres: [], patrones: [], criaturas: false };
  const esc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = p => { try { return new RegExp(p, 'i'); } catch (e) { return new RegExp(esc(p), 'i'); } };
  let C = base; try { C = { ...base, ...JSON.parse(localStorage.getItem(SK) || '{}') }; } catch (e) {}
  let RES = [], dispara = () => false;
  const arma = () => { RES = (C.patrones || []).filter(Boolean).map(re); C.ms = Math.min(5000, Math.max(3000, +C.ms || 4000)); dispara = teclaCd(TECLA, C.ms); };
  const activo = () => !!((C.nombres || []).length || RES.length || C.criaturas);
  const yo = () => { const e = document.querySelector('.character-select-row.selected .character-select-name'); return e ? e.textContent.trim() : ''; };
  const propio = n => { const l = String(n || '').toLowerCase(), y = yo().toLowerCase(); return (!!y && l.includes(y)) || PROPIOS.some(p => l.includes(p.toLowerCase())); };
  const coincide = n => (C.nombres || []).some(x => String(x).trim().toLowerCase() === n.toLowerCase()) || RES.some(r => r.test(n));
  const sinPropios = t => [...PROPIOS, yo()].filter(Boolean).reduce((s, p) => s.replace(new RegExp(esc(p), 'gi'), ' '), String(t || ''));
  const scan = () => { if (!activo()) return; for (const w of battle()) {
    const n = ((w.querySelector('.battle-window-target-title') || {}).textContent || '').trim(); if (!n || propio(n)) continue;
    if (coincide(n) || (C.criaturas && MON.test(n))) { dispara('Battle: ' + n); return; } } };
  const log = e => { const k = e && e.detail && e.detail.kind, why = String((e && e.detail && e.detail.why) || ''); if (!activo() || !why || k === 'antibot') return;
    const t = sinPropios(why); if (RES.some(r => r.test(t)) || (C.nombres || []).some(x => String(x).trim() && new RegExp('\\b' + esc(String(x).trim()) + '\\b', 'i').test(t))) dispara('log ' + k + ': ' + why.slice(0, 60)); };
  arma();
  return { scan, log, ver: () => JSON.parse(JSON.stringify(C)), prueba: () => dispara('prueba'),
    set(o) { C = { ...C, ...(o || {}) }; try { localStorage.setItem(SK, JSON.stringify(C)); } catch (e) {} arma(); S.L('aviso ' + TECLA + ': ' + (activo() ? 'ON' : 'inerte')); return this.ver(); } };
})();
window.addEventListener('jm-alerta', aviso.log);
S.aviso = aviso;
{ const st0 = S.stop; S.stop = function () { window.removeEventListener('jm-alerta', aviso.log); return st0.call(this); }; }

/* ---------- localizador (minimapa vs mapa guardado en IndexedDB) ---------- */
const L = window.__LOC = { map: new Map(), pos: null };
async function loadMap() {
  const db = await new Promise((r, j) => { const q = indexedDB.open('game'); q.onsuccess = () => r(q.result); q.onerror = () => j(q.error); });
  const all = await new Promise(r => { const q = db.transaction('minimap', 'readonly').objectStore('minimap').getAll(); q.onsuccess = () => r(q.result); q.onerror = () => r([]); });
  for (const a of all) L.map.set(String(a.chunk), a.data);
}
L.px = (x, y, z) => { const d = L.map.get(Math.floor(x / 128) + '.' + Math.floor(y / 128) + '.' + z); if (!d) return -1; const i = ((y % 128) * 128 + (x % 128)) * 4; return (d.data[i] << 16) | (d.data[i + 1] << 8) | d.data[i + 2]; };
const cv = document.createElement('canvas'); cv.width = 160; cv.height = 160; const cx = cv.getContext('2d', { willReadFrequently: true });
L.samp = () => { cx.drawImage(document.getElementById('minimap'), 0, 0); const d = cx.getImageData(0, 0, 160, 160).data; const o = []; for (let v = 0; v < 160; v += 2) for (let u = 0; u < 160; u += 2) { const i = (v * 160 + u) * 4; if (d[i + 3] < 255) continue; const a = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; if (!a || a === 0xff0000 || a === 0xffff00) continue; o.push([u - 80, v - 80, a]); } return o; };
// v1.2.1: mismo resultado que antes sin congelar la pestaña. El trozo de mapa se copia una vez a una matriz y cada casilla se descarta en cuanto ya no puede llegar al 90 %.
L.zona = (x0, y0, w, h, z) => {
  const o = new Int32Array(w * h).fill(-1);
  for (let cy = Math.floor(y0 / 128); cy * 128 < y0 + h; cy++) for (let cx = Math.floor(x0 / 128); cx * 128 < x0 + w; cx++) {
    const c = L.map.get(cx + '.' + cy + '.' + z); if (!c) continue; const d = c.data;
    const xa = Math.max(x0, cx * 128), xb = Math.min(x0 + w, cx * 128 + 128), ya = Math.max(y0, cy * 128), yb = Math.min(y0 + h, cy * 128 + 128);
    for (let y = ya; y < yb; y++) { let i = ((y - cy * 128) * 128 + xa - cx * 128) * 4, j = (y - y0) * w + xa - x0; for (let x = xa; x < xb; x++, i += 4, j++) o[j] = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; }
  }
  return o;
};
L.loc = (p0, rad, zs) => {
  const Sm = L.samp(), m = Sm.length, w = 2 * rad + 161, off = new Int32Array(m), col = new Int32Array(m), tope = m * 0.1 + 1e-6; let b = { sc: -1 };
  for (let i = 0; i < m; i++) { const [du, dv, a] = Sm[i]; off[i] = (dv + 80) * w + du + 80; col[i] = a; }
  for (const z of zs) { const M = L.zona(p0.x - rad - 80, p0.y - rad - 80, w, w, z);
    for (let ix = 0; ix <= 2 * rad; ix++) for (let iy = 0; iy <= 2 * rad; iy++) { const base = iy * w + ix; let ok = 0, mal = 0;
      for (let i = 0; i < m; i++) { const q = M[base + off[i]]; if (q <= 0) continue; if (q === col[i]) ok++; else if (++mal > tope) break; }
      const n = ok + mal, sc = n > 50 ? ok / n : 0; if (sc > b.sc) b = { x: p0.x - rad + ix, y: p0.y - rad + iy, z, sc, n }; } }
  return b;
};

/* ---------- recorrido de toda la cueva (v1.2: puntos que cubren TODA la zona alcanzable, sin pisar agujeros) ---------- */
S.HOLES = [];   // v1.1.1: radio 4 (con 7 la parte este de la cueva quedaba aislada y la ruta salía de 1 punto)   // agujeros amarillos [x,y,radio prohibido]; el de arriba-dcha ni asomarse
S.danger = (x, y, extra = 0) => S.HOLES.some(h => Math.max(Math.abs(h[0] - x), Math.abs(h[1] - y)) <= h[2] + extra);
const walk = (x, y) => FLOOR.has(L.px(x, y, ZZ())) && !(S.blk && S.blk[x + ',' + y + ',' + ZZ()] > Date.now()) && !S.danger(x, y) && !(ZN && ZN.ban && ZN.ban.some(b => x >= b[0] && y >= b[1] && x <= b[2] && y <= b[3])) && (!ZN || !ZN.box || (x >= ZN.box[0] && y >= ZN.box[1] && x <= ZN.box[2] && y <= ZN.box[3]));
const K = (x, y) => x + ',' + y, DIRS = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
function path(s, g) {
  const D = new Set([K(s.x, s.y)]), P = new Map(), q = [[s.x, s.y]], G = K(g[0], g[1]); let h = 0;
  while (h < q.length) { const [x, y] = q[h++]; if (K(x, y) === G) break;
    for (const [ax, ay] of (ZN && ZN.cyc ? DIRS.slice(0, 4) : DIRS)) { const nx = x + ax, ny = y + ay, kk = K(nx, ny); if (D.has(kk) || (!walk(nx, ny) && kk !== G)) continue; if (ax && ay && (!walk(x + ax, y) || !walk(x, y + ay))) continue; D.add(kk); P.set(kk, [x, y]); q.push([nx, ny]); } }   // v1.6.4: en Cyclopolis caminos SOLO rectos (como las flechas): sin diagonales que le hacían ir y venir
  if (!P.has(G)) return null; const out = []; let c = G; while (c && c !== K(s.x, s.y)) { out.unshift(c.split(',').map(Number)); const p = P.get(c); c = p && p.join(','); } return out;
}
function buildTour(s) {
  /* v-rapida 15-12: misma ruta exacta, sin congelar la pestaña (antes hasta 115 s en scarabs -> Reconnecting) */
  const wc = new Map(), wk = (x, y) => { const k = K(x, y); let v = wc.get(k); if (v === undefined) { v = !!walk(x, y); wc.set(k, v); } return v; };
  const D = new Set([K(s.x, s.y)]), q = [[s.x, s.y]]; let h = 0;
  while (h < q.length) { const [x, y] = q[h++]; for (const [ax, ay] of DIRS) { const nx = x + ax, ny = y + ay, kk = K(nx, ny); if (D.has(kk) || !wk(nx, ny)) continue; if (ax && ay && (!wk(x + ax, y) || !wk(x, y + ay))) continue; D.add(kk); q.push([nx, ny]); } }
  const n = q.length; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of q) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
  const gw = x1 - x0 + 11, gh = y1 - y0 + 7, gi = (x, y) => (y - y0 + 3) * gw + (x - x0 + 5);
  const un = new Uint8Array(gw * gh), cnt = new Int32Array(gw * gh), idx = new Int32Array(n);
  for (let i = 0; i < n; i++) { idx[i] = gi(q[i][0], q[i][1]); un[idx[i]] = 1; }
  for (let i = 0; i < n; i++) { const b = idx[i]; for (let dy = -3; dy <= 3; dy++) for (let dx = -5; dx <= 5; dx++) cnt[b + dy * gw + dx]++; }
  const pts = [], min = (S.zone === 'scarabs' ? 2 : 6); let left = n;
  while (left) { let bi = -1, bc = -1; for (let i = 0; i < n; i++) { const b = idx[i]; if (un[b] && cnt[b] > bc) { bc = cnt[b]; bi = i; } }
    if (bc < min) break; pts.push([q[bi][0], q[bi][1]]); const c0 = idx[bi];
    for (let dy = -3; dy <= 3; dy++) for (let dx = -5; dx <= 5; dx++) { const c = c0 + dy * gw + dx; if (!un[c]) continue; un[c] = 0; left--; for (let ey = -3; ey <= 3; ey++) for (let ex = -5; ex <= 5; ex++) cnt[c + ey * gw + ex]--; } }
  const ord = []; let cur = [s.x, s.y]; while (pts.length) { let bi = 0, bd = 1e9; pts.forEach((p, i) => { const d = Math.abs(p[0] - cur[0]) + Math.abs(p[1] - cur[1]); if (d < bd) { bd = d; bi = i; } }); cur = pts.splice(bi, 1)[0]; ord.push(cur); }
  return ord;
}
function setZone(k, p) {
  ZN = ZONES[k]; FLOOR = new Set(ZN.floor); L.pos = p; S.zone = k;
  if (ZN.holes) S.HOLES = ZN.holes.map(h => h.slice());
  else { S.HOLES = []; const b = ZN.box; for (let x = b[0]; x <= b[2]; x++) for (let y = b[1]; y <= b[3]; y++) { const c = L.px(x, y, ZN.z); if (c === 0xffff00) S.HOLES.push([x, y, ZN.holeR || 1]); else if (c === 0xff6600 || c === 0xff3300) S.HOLES.push([x, y, 0]); } }   // v1.3.6: fuego/lava solo la casilla (con 1 de margen tapaba los pasillos de 1 junto a la lava)   // escaleras/agujeros (amarillo) y fuego/lava (naranja/rojo): 1 casilla de margen
  W.wp = []; W.i = 0; W.path = null; W.st = null; S.corr = false; S.lost = 0; if (!ZN.cyc) { W.laps = 0; S.heat = {}; W.ci = undefined; }
  S.L('zona: ' + ZN.name + ' (' + p.x + ',' + p.y + ') · ' + S.HOLES.length + ' casillas prohibidas');
}
function findZone() { for (const k in ZONES) { const z = ZONES[k]; const p = L.loc(z.start, z.rad, [z.z]); if (p.sc >= 0.9) { setZone(k, p); return true; } } return false; }
const W = S.walk = { on: true, wp: [], i: 0, path: null, clickT: null, lastPos: null, stuckSince: Date.now(), lastClick: 0, trail: [], laps: 0 };
/* v1.4.1: en Cyclopolis se anda SOLO con flechas (nunca clics en pantalla ni en el minimapa): un paso cada vez, sin diagonales. */
const AK = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };
function arrowStep(dx, dy) {   // dx,dy = hacia dónde ir (relativo); da 1 paso con flecha
  const pos = L.pos; if (!pos) return;
  let nx = Math.sign(dx), ny = Math.sign(dy);
  if (Math.abs(dx) > 1 || Math.abs(dy) > 1) { let pp = null; try { pp = path(pos, [pos.x + dx, pos.y + dy]); } catch (e) {} if (pp && pp[0]) { nx = pp[0][0] - pos.x; ny = pp[0][1] - pos.y; } }
  if (nx && ny) { const z = ZZ(), okx = FLOOR.has(L.px(pos.x + nx, pos.y, z)) || L.px(pos.x + nx, pos.y, z) === 0xffff00, oky = FLOOR.has(L.px(pos.x, pos.y + ny, z)) || L.px(pos.x, pos.y + ny, z) === 0xffff00;
    if (okx && !oky) ny = 0; else if (oky && !okx) nx = 0; else if ((W.alt = !W.alt)) nx = 0; else ny = 0; }
  if (!nx && !ny) return;
  const k = nx > 0 ? 'ArrowRight' : nx < 0 ? 'ArrowLeft' : ny > 0 ? 'ArrowDown' : 'ArrowUp';
  KC[k] = AK[k]; press(k); W.arrowTo = [pos.x + nx, pos.y + ny, ZZ(), Date.now()];
}
const screenClick0 = (dx, dy) => { const s = document.getElementById('screen'); const r = s.getBoundingClientRect(); const T = r.width / 15; clickAt(s, r.x + (7.5 + dx) * T, r.y + (5.5 + dy) * T); };
const screenClick = (dx, dy) => (ZN && ZN.cyc ? arrowStep(dx, dy) : screenClick0(dx, dy));
S.rope = () => { press('F5'); setTimeout(() => screenClick0(0, 0), 250); S.L('¡caído a la 9! rope F5'); };
S.staffUntil = 0;
new MutationObserver(list => { for (const r of list) { const t = (r.type === 'characterData' ? [r.target] : [...r.addedNodes]).map(n => (n && n.textContent) || '').find(x => x.length < 200 && /reconnecting|reconnected|there is no way|you cannot walk here/i.test(x)) || ''; if (t.length < 200 && /reconnecting|you have been reconnected/i.test(t)) { if (Date.now() > (S.reconUntil || 0) - 50000) S.L('reconectando → sigo andando'); S.reconUntil = Date.now() + 60000; S.staffUntil = 0; } if (t.length < 200 && /there is no way|you cannot walk here/i.test(t)) { S.noway = Date.now(); return; } } }).observe(document.body, { childList: true, subtree: true, characterData: true });
window.addEventListener('jm-alerta', e => { const k = e.detail && e.detail.kind; if (/god|antibot|nombre/.test(k)) { const why = String((e.detail && e.detail.why) || '').slice(0, 80); S.alSeen = S.alSeen || {}; if (k !== 'antibot' && S.alSeen[k + '|' + why] && Date.now() - S.alSeen[k + '|' + why] < 300000) { S.L('misma alerta repetida (' + k + ') → no paro'); return; } S.alSeen[k + '|' + why] = Date.now(); } if ((Date.now() < (S.reconUntil || 0) || Date.now() < (window.__jmQuietUntil || 0)) && k !== 'antibot') return; if (/god|antibot|nombre/.test(k)) { S.staffUntil = Date.now() + 60000; S.L('⚠ ALERTA ' + k + ' — QUIETO 1 min (sigue curando y pegando). Para seguir ya: __LF.go()'); } });
S.go = () => { S.staffUntil = 1; };   // v1.8.2: el siguiente paso del walker hace retoma()
/* ---------- RE-ENTRADA (17-12-2026, CEO: «si se desloguean, vuélvete a loguear… solamente entras con Google y ya están logueadas mis cuentas») ----------
   Si sale la pantalla de login (#login-wrapper) más de 20 s: pulsa, en este orden, su personaje → Entrar/Play → Google/Continuar → OK/Reconectar.
   Un clic cada 30 s, máx. 20 por hora. NO toca el verificador de Cloudflare (eso va aparte y lo marca JM). Guarda lo que ve en localStorage '__jm_login_dump'. */
(() => {
  const ME = 'Lady Flow', RN = { t0: 0, last: 0, n: [] };
  const txt = e => String(e.innerText || e.value || e.title || e.getAttribute('aria-label') || '').trim();
  const vis = e => e && e.offsetParent && !e.disabled;
  setInterval(() => { try {
    let lw = document.getElementById('login-wrapper'); const n = Date.now();
    if (!vis(lw)) {   // v17-12 «ponía session expired y se ha quedado ahí pillado»: también la ventana de sesión caducada / desconectado
      const EXP = /session (has )?expired|sesi[oó]n (ha )?(caducad|expirad)|disconnected|connection (lost|closed)|conexi[oó]n perdida|you have been logged out/i;
      const c = [...document.querySelectorAll('div, section, dialog, [role=dialog]')].filter(e => vis(e) && !e.closest('#canvas-id') && !e.querySelector('textarea, input[type=text], #battle-window') && EXP.test(e.innerText || '') && (e.innerText || '').length < 600 && e.querySelector('button, a, [role=button], input[type=button], input[type=submit]'));
      lw = c.filter(e => !c.some(o => o !== e && e.contains(o)))[0] || null;
    }
    if (!vis(lw)) { if (RN.t0 && n - RN.t0 > 20000) S.L('dentro otra vez ✓'); RN.t0 = 0; return; }
    if (!RN.t0) { RN.t0 = n; try { localStorage.setItem('__jm_login_dump', new Date().toISOString() + '\n' + lw.outerHTML.slice(0, 6000)); } catch (e) {} S.L('pantalla de login → en 20 s intento entrar'); }
    if (n - RN.t0 < 20000 || n - RN.last < 30000) return;
    if (document.querySelector('iframe[src*="challenges.cloudflare.com"], #challenge-form, .cf-turnstile')) return;   // el verificador NO se toca
    RN.n = RN.n.filter(x => n - x < 3600000); if (RN.n.length >= 20) return;
    const all = [...lw.querySelectorAll('button, a, [role=button], input[type=submit], input[type=button], li, tr, div, span')].filter(e => vis(e) && txt(e) && txt(e).length < 60);
    const leaf = all.filter(e => !all.some(o => o !== e && e.contains(o)));
    const pick = re => leaf.find(e => re.test(txt(e))) || all.find(e => re.test(txt(e)));
    let el = null, que = '';
    const yo = pick(new RegExp('^' + ME + '\\b', 'i'));
    if (yo && !RN.yoT) { el = yo; que = 'mi personaje'; RN.yoT = n; }
    else { RN.yoT = 0;
      for (const [re, q] of [[/enter game|entrar|^play\b|jugar|^login$|log ?in|iniciar/i, 'entrar'], [/google|continu/i, 'google'], [/^ok$|^aceptar$|^close$|^cerrar$|reconnect|reconectar|try again|reintentar|back to login|volver/i, 'ok']]) { el = pick(re); if (el) { que = q + ' «' + txt(el).slice(0, 25) + '»'; break; } } }
    if (!el) { if (n - (RN.nada || 0) > 120000) { RN.nada = n; S.L('login: no veo botón para entrar'); } return; }
    RN.last = n; RN.n.push(n);
    const r = el.getBoundingClientRect(), o = { bubbles: true, cancelable: true, view: window, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 };
    el.dispatchEvent(new MouseEvent('mousedown', o)); el.dispatchEvent(new MouseEvent('mouseup', o)); el.click();
    if (que === 'mi personaje') el.dispatchEvent(new MouseEvent('dblclick', o));
    S.L('login → pulso ' + que);
  } catch (e) {} }, 3000);
})();
const STAFF = /\b(GOD\s*Minibia|Chancellor|Gamemaster)\b/i;
new MutationObserver(list => { for (const r of list) for (const n of r.addedNodes) { if (n.nodeType === 1 ? n.closest('#friend-window, .window.vip, [id*=friend]') : (n.parentElement && n.parentElement.closest('#friend-window, [id*=friend]'))) continue; const t = n.textContent || ''; if (/✕/.test(t)) continue; if (Date.now() < (S.reconUntil || 0)) continue; if (t.length < 400 && STAFF.test(t) && !/LADY FLOW/.test(t)) { if (cd('staffTxt', 30000)) S.L('ⓘ texto con staff sin alerta (no paro): ' + t.slice(0, 80)); }   /* v1.7.9: CEO 16-12 'estaba parada y no habia ninguna alerta' -> esto ya no para */ } }).observe(document.body, { childList: true, subtree: true });

/* ---------- bucles ---------- */
function healAtk() {
  const h = bar('health-bar'), m = bar('mana-bar'); if (!h || h.v <= 0) return;
  // v1.4.4: F1 en cuanto hay un bicho en Battle y no hay objetivo, cada 0,5 s — también con la caza PARADA (andando JM a mano). Con objetivo NO se pulsa (F1 lo quitaría).
  const ms = mons();
  // v1.4.5: FIRE ELEMENTAL primero: si hay uno en Battle y no es el objetivo, clic en él en la lista de Battle
  // v1.5.1: PRIORIDAD Dwarf Guard > Fire Elemental > el resto (el más cercano con F1). Si en 4 s no le quito vida (está en medio/lejos, no llego),
  //         lo suelto y durante 15 s ataco solo a los de cerca — no volverse loco con los del medio.
  const tg = targeted(), now = Date.now(), PRI = [/dwarf guard/i, /fire elemental/i, /scarab/i];   // v1.6.7: en larvas, el scarab antes que las larvas
  if (tg && S.prioT && now - S.prioT > (S.zone === 'scarabs' ? 9000 : 4000)) { const hb = tg.querySelector('.battle-window-target-stats-bar.health'), wd = hb ? hb.style.width : '';
    if (wd === S.prioW) { S.prioBlock = now + 15000; S.prioT = 0; press('F1'); S.L('prioritario sin llegar (en medio) → lo suelto, ataco a los de cerca'); return; } S.prioT = 0; }
  if (now > (S.prioBlock || 0)) for (const re of PRI) { const pe = ms.find(e => re.test(e.name)); if (!pe) continue; if (pe.w === tg) break;
    if (tg && PRI.findIndex(r => r.test((tg.textContent || ''))) >= 0 && PRI.findIndex(r => r.test((tg.textContent || ''))) <= PRI.indexOf(re)) break;
    if (cd('PRI', 800)) { const r = pe.w.getBoundingClientRect(); clickAt(pe.w, r.x + r.width / 2, r.y + r.height / 2); S.prioT = now; const hb = pe.w.querySelector('.battle-window-target-stats-bar.health'); S.prioW = hb ? hb.style.width : ''; S.L(pe.name + ' → prioritario, a por él'); }
    return; }
  if (ms.length && !targeted() && (S.paused || Date.now() > (S.noAtkUntil || 0)) && cd('ATK', 350)) { press('F1'); S.atk++; S.L('ataco (' + ms.map(e => e.name).join(', ') + ')'); }
}
function extras() {
  const h = bar('health-bar'), m = bar('mana-bar'); if (!h || h.v <= 0) return; const t = Date.now();
  if (S.ignHP != null) { if (t > (S.noAtkUntil || 0)) S.ignHP = null; else if (h.v < S.ignHP - h.max * 0.08) { S.noAtkUntil = 0; S.prioBlock = 0; S.ignHP = null; S.L('me pegan → vuelvo a atacar'); } }   // v1.8.1
  if (S.paused || !S.zone || !W.on) return;   // v1.3.1: parada / fuera de zona / jugando a mano → NO toca el modo perseguir
  const tgN = ((targeted() || {}).textContent || '');
  const wantChase = (ZN && ZN.cyc) ? (/fire elemental/i.test(tgN) || (!S.corr && mons().length <= 2)) :   // v1.5.3: con 2 o menos en Battle, perseguir; con 3+ al pasillo quieto
     !S.corr && !(L.pos && S.HOLES.some(h => Math.max(Math.abs(L.pos.x - h[0]), Math.abs(L.pos.y - h[1])) <= (S.zone === 'larvas' ? 2 : 1))); // v1.0.5: perseguir siempre, salvo a 2 casillas o menos del agujero del centro (33164,32684)
  const act = document.querySelector('button.chase-mode-btn.active'); const isChase = act && !/^Stand/.test(act.title);
  if (wantChase !== isChase) { const b = document.querySelector(wantChase ? 'button.chase-mode-btn[title^="Chase"]' : 'button.chase-mode-btn[title^="Stand"]'); if (b) b.click(); }
  const tw = targeted(); if (tw && !S.wasT && ZN && ZN.cyc && L.pos) { heatCell(L.pos.x, L.pos.y, ZN.z).k++; heatDirty = true; }
  if (tw && !S.wasT) { const hk = ZN && ZN.cyc && W.ci >= 0 ? CR[W.ci][3] : W.i; S.heat[hk] = (S.heat[hk] || 0) + 1; } S.wasT = !!tw;
  const w = targeted();
  if (w) { const hb = w.querySelector('.battle-window-target-stats-bar.health'); const key = (w.querySelector('.battle-window-target-title') || {}).textContent + '|' + (hb ? hb.style.width : '');
    if (S.tk !== key) { S.tk = key; S.tkT = t; } else if (ZN && ZN.cyc && !S.paused && t - S.tkT > ((S.muro || (S.muro = (() => { try { return JSON.parse(localStorage.getItem('__lf_muro') || '{}'); } catch (e) { return {}; } })()))[L.pos ? ck(L.pos.x, L.pos.y, ZN.z) : ''] ? 2000 : 5000) && t - (S.last.sw || 0) > 2000) { S.last.sw = t; S.tkT = t; press('F1'); S.noAtkUntil = t + 5000; W.monNoTgt = 0; S.prioBlock = t + 15000; if (L.pos) { S.muro = S.muro || {}; S.muro[ck(L.pos.x, L.pos.y, ZN.z)] = 1; try { localStorage.setItem('__lf_muro', JSON.stringify(S.muro)); } catch (e) {} } S.L('no le quito vida en 5 s (muro/no llego) → lo suelto, lo apunto y sigo andando'); }
    else if (!(ZN && ZN.cyc) && t - S.tkT > (S.zone === 'larvas' ? 2500 : S.zone === 'scarabs' ? 5000 : 4000) && t - (S.last.sw || 0) > 2500) { S.last.sw = t; S.tkT = t; press('F1'); S.blkT = (S.blkT || []).filter(x => t - x < 20000); S.blkT.push(t); if (S.blkT.length >= 2) { S.blkT = []; S.noAtkUntil = t + 10000; S.prioBlock = t + 15000; S.ignHP = h.v; W.monNoTgt = 0; W.path = null; W.clickT = null; W.lastClick = 0; S.L('bichos tras el muro (no les quito vida) → 10 s sin atacarlos y sigo la ruta'); } else S.L('no le quito vida (¿tras el muro?) → lo suelto, al más cercano'); } }   // v1.8.1: en TODAS las zonas (antes solo larvas: en scarabs se quedaba clavada pegando a uno del otro lado del muro)
  else S.tk = null;
}
function retoma() {   // v1.8.2: pasada la alerta (1 min sin nada nuevo) → caza desde limpio, al punto de ruta más cercano
  const n = Date.now(); W.path = null; W.clickT = null; W.lastClick = 0; W.stuckSince = n; W.flechas = 0; W.flTry = 0; W.stk = 0; W.monNoTgt = 0; W.waitT = 0;
  S.noAtkUntil = 0; S.prioBlock = 0; S.ignHP = null;
  if (L.pos && W.wp && W.wp.length) { let bi = W.i, bd = 1e9; W.wp.forEach((q, i) => { const d = Math.abs(q[0] - L.pos.x) + Math.abs(q[1] - L.pos.y); if (d < bd) { bd = d; bi = i; } }); W.i = bi; }
  S.L('alerta pasada sin nada → RETOMO LA CAZA (punto ' + (W.i + 1) + ')'); }
function walker() {
  if (S.staffUntil && Date.now() >= S.staffUntil) { S.staffUntil = 0; retoma(); }
  if (!W.on || !L.pos || S.paused) return;
  let p = L.loc(L.pos, 3, [ZZ()]);
  if (p.sc < 0.9) { p = L.loc(L.pos, 12, [ZZ()]); if (p.sc < 0.9) { S.L('sin posición (' + p.sc.toFixed(2) + ')'); if (++S.lost >= 20) { L.pos = null; ZN = null; S.zone = null; S.L('fuera de la cueva → espero a entrar en una zona'); findZone(); } return; } }
  S.lost = 0; L.pos = p; const pos = p;
  if (!W.wp.length) {
    if (ZN && ZN.route) { const ok = ZN.route.filter(q => walk(q[0], q[1])); let bi = 0, bd = 1e9; ok.forEach((q, i) => { const d = Math.abs(q[0] - pos.x) + Math.abs(q[1] - pos.y); if (d < bd) { bd = d; bi = i; } }); W.wp = ok.slice(bi).concat(ok.slice(0, bi)); }
    else W.wp = buildTour(pos);
    S.L('ruta: ' + W.wp.length + ' puntos'); }
  if (!W.wp.length) { W.wp = []; return; }
  if (W.wp.length < 6 && W.laps >= 2 && !(ZN && ZN.route)) { W.wp = []; W.laps = 0; W.i = 0; S.heat = {}; S.L('ruta muy corta → la rehago'); return; }   // v1.0.8: dentro de la zona del agujero no hay ruta; se reconstruye al salir
  if (!(W.i >= 0 && W.i < W.wp.length)) W.i = 0;
  if (!W.lastPos || W.lastPos.x !== pos.x || W.lastPos.y !== pos.y) { W.trail.push([Date.now(), pos.x, pos.y, ZZ()]); W.stuckSince = Date.now(); try { localStorage.setItem('__ladyflow_trail', JSON.stringify(W.trail.slice(-8000))); } catch (e) {} }
  W.lastPos = { ...pos };
  // v1.7.1: ANTI-ATASCO. Si no se ha movido en 4 s y no está pegando: flechas a una casilla libre (rotando); a los 12 s rehace la ruta.
  { const last = W.trail.length ? W.trail[W.trail.length - 1][0] : Date.now(), quieto = Date.now() - last;
    if (quieto > 4000 && !targeted() && Date.now() > (S.reconUntil || 0) - 55000 && Date.now() >= S.staffUntil && cd('antiatasco', 900)) {
      const libres = [[1,0,'ArrowRight'],[-1,0,'ArrowLeft'],[0,1,'ArrowDown'],[0,-1,'ArrowUp']].filter(([a, b]) => FLOOR.has(L.px(pos.x + a, pos.y + b, ZZ())) && !S.danger(pos.x + a, pos.y + b));
      if (libres.length) { W.aa = ((W.aa || 0) + 1) % libres.length; const k = libres[W.aa][2]; KC[k] = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }[k]; press(k); S.L('quieta ' + Math.round(quieto / 1000) + ' s → flecha ' + k + ' para desatascar'); }
      if (quieto > 12000 && cd('rehaz', 10000)) { W.wp = []; W.i = 0; W.path = null; W.clickT = null; S.L('12 s sin moverme → rehago la ruta desde aquí'); }
    } }
  if (Date.now() < S.staffUntil) return;
  if (ZN && ZN.cyc && corridor(pos)) return;
  // v1.0.6: "There is no way" / "You cannot walk here" → no quedarse quieto: soltar la larva inalcanzable y seguir la ruta
  if (S.noway && Date.now() - S.noway < 1500 && ZN && ZN.cyc && W.arrowTo && Date.now() - W.arrowTo[3] < 2500) { S.noway = 0; S.blk = S.blk || {}; const bk = W.arrowTo.slice(0, 3).join(','); S.blk[bk] = Date.now() + 60000; W.path = null; S.L('casilla ' + bk + ' bloqueada (algo encima) → la rodeo'); }   // v1.6.6
  if (S.noway && Date.now() - S.noway < 1500) { S.noway = 0; S.noways = (S.noways || 0) + 1;
    if (targeted()) { press('F1'); S.noAtkUntil = Date.now() + 1500; W.monNoTgt = Date.now() - 8000; S.L('no way → suelto la larva y sigo'); }
    else if (!(ZN && ZN.cyc)) { if ((W.flTry || 0) < 2) { W.flTry = (W.flTry || 0) + 1; W.flechas = Date.now() + 6000; S.L('no way (veneno o campo en el pasillo) → paso por encima con flechas'); } else { W.flTry = 0; W.i = (W.i + 1) % W.wp.length; S.L('no way → siguiente punto ' + (W.i + 1)); } }
    W.path = null; W.clickT = null; W.stuckSince = Date.now(); W.lastClick = 0; }
  if ((ZN && ZN.cyc) ? false : S.danger(pos.x, pos.y)) {   // v1.6.2: en Cyclopolis NO se aparta de las escaleras (iba y venía al lado de la salida de la 8); sigue la ruta de JM   // v1.0.7 (v1.3.4: no apartarse si voy a una escalera de la ruta): apartarse SIEMPRE, también pegando (antes no encontraba casilla y se quedaba clavado al lado del agujero)
    const h = S.HOLES.map(h => [h, Math.max(Math.abs(h[0] - pos.x), Math.abs(h[1] - pos.y))]).sort((a, b) => a[1] - b[1])[0][0];
    const hd = (x, y) => Math.max(Math.abs(h[0] - x), Math.abs(h[1] - y));
    let b = null, bs = -1e9; for (let dx = -6; dx <= 6; dx++) for (let dy = -4; dy <= 4; dy++) { const x = pos.x + dx, y = pos.y + dy; if (!FLOOR.has(L.px(x, y, ZZ())) || hd(x, y) <= 1) continue; if (dx * (pos.x - h[0]) + dy * (pos.y - h[1]) <= 0) continue; /* solo hacia el lado contrario al agujero, nunca cruzándolo */ const sc = hd(x, y) * 3 - (Math.abs(dx) + Math.abs(dy)); if (sc > bs) { bs = sc; b = [dx, dy]; } }
    if (Date.now() - W.lastClick > 700) { W.lastClick = Date.now();
      if (b) { screenClick(b[0], b[1]); S.L('⚠ zona agujero → me aparto (' + b + ')'); }
      else { const k = Math.abs(pos.x - h[0]) >= Math.abs(pos.y - h[1]) ? (pos.x < h[0] ? 'ArrowLeft' : 'ArrowRight') : (pos.y < h[1] ? 'ArrowUp' : 'ArrowDown'); KC[k] = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }[k]; press(k); S.L('⚠ agujero → flecha ' + k); } }
    return; }
  if (targeted()) { W.stuckSince = Date.now(); W.path = null; W.clickT = null; W.monNoTgt = 0; return; }
  // v1.0.4: si hay una larva en Battle, NO seguir la ruta: esperar a engancharla (F1). Solo si en 8 s no se puede atacar a ninguna, seguir andando.
  if (mons().length) { if (!W.monNoTgt) W.monNoTgt = Date.now(); if (Date.now() - W.monNoTgt < (ZN && ZN.cyc ? 2500 : S.zone === 'scarabs' ? 8000 : 2000) && Date.now() > (S.noAtkUntil || 0)) { W.stuckSince = Date.now(); W.path = null; W.clickT = null; return; } }
  else W.monNoTgt = 0;
  if (ZN && ZN.cyc && spawnWait(pos)) return;
  if (ZN && ZN.cyc) return cycWalk(pos);
  const g = W.wp[W.i];
  if (Math.max(Math.abs(g[0] - pos.x), Math.abs(g[1] - pos.y)) <= 2) {
    /* v1.7.0: sin esperas en los puntos (JM: no pararse nunca, dar vueltas y atacar) */
    if (W.waitT && Date.now() < W.waitT) return; W.waitT = 0;
    W.flechas = 0; W.flTry = 0; W.stk = 0; W.i = (W.i + 1) % W.wp.length; if (!W.i) { W.laps++; if (S.zone === 'scarabs') { W.wp = []; S.L('vuelta ' + W.laps + ' hecha → rehago la ruta con lo nuevo explorado'); return; } }
    // v1.0.5: desde la 2ª vuelta, los puntos donde nunca ha salido nada se saltan 2 de cada 3 vueltas
    if (W.laps >= 1 && W.laps % 3 !== 0 && W.wp.some((_, j) => (S.heat[j] || 0) > 0)) { let g2 = 0; while (!(S.heat[W.i] || 0) && g2++ < W.wp.length) { W.i = (W.i + 1) % W.wp.length; if (!W.i) W.laps++; } }
    W.path = null; W.clickT = null; S.L('punto ' + (W.i + 1) + '/' + W.wp.length + ' (vuelta ' + (W.laps + 1) + ')'); return; }
  if (Date.now() - W.stuckSince > 2000) { W.path = null; W.clickT = null; W.stuckSince = Date.now(); W.stk = (W.stk || 0) + 1; if (W.stk === 1 && Date.now() > (W.flechas || 0)) { W.flechas = Date.now() + 6000; S.L('atascada → pruebo con flechas (por si hay veneno)'); } if (W.stk >= 3) { W.stk = 0; W.i = (W.i + 1) % W.wp.length; S.L('atascado → punto ' + (W.i + 1)); } return; }
  if (!W.path) W.path = path(pos, g); if (!W.path) { W.i = (W.i + 1) % W.wp.length; return; }
  let idx = 0; for (let i = 0; i < W.path.length; i++) if (W.path[i][0] === pos.x && W.path[i][1] === pos.y) idx = i + 1;
  W.path = W.path.slice(idx);
  if (Date.now() < (W.flechas || 0) && W.path.length) { if (Date.now() - W.lastClick >= 230) { arrowStep(W.path[0][0] - pos.x, W.path[0][1] - pos.y); W.lastClick = Date.now(); } return; }   // v1.8.1: CEO 16-12 'si hay veneno en el suelo y no puedes pasar, pasa por encima'
  let tgt = null; for (let i = 0; i < W.path.length; i++) { const [x, y] = W.path[i]; if (Math.abs(x - pos.x) > 6 || Math.abs(y - pos.y) > 4) break; tgt = W.path[i]; if (S.danger(x, y, 3) && i >= 1) break; }
  if (!tgt) { W.path = null; return; }
  const ct = W.clickT, nr = ct && Math.max(Math.abs(ct[0] - pos.x), Math.abs(ct[1] - pos.y)) <= 1;
  if (!ct || nr || Date.now() - W.lastClick > 1500) { screenClick(tgt[0] - pos.x, tgt[1] - pos.y); W.clickT = tgt; W.lastClick = Date.now(); }
}
/* v1.3.0: pasillos. Con 3+ cyclops en Battle: meterse en un pasillo de 1-2 de ancho y aguantar ahí sin perseguir. */
const run = (x, y, dx, dy) => { let n = 1; for (let k = 1; k <= 4 && walk(x + dx * k, y + dy * k); k++) n++; for (let k = 1; k <= 4 && walk(x - dx * k, y - dy * k); k++) n++; return n; };
/* v1.6.1: el escudo solo bloquea a 2: casilla buena = como mucho 2 casillas andables alrededor (8 direcciones) → nunca más de 2 pegando */
const nbr = (x, y) => DIRS.reduce((n, [a, b]) => n + (FLOOR.has(L.px(x + a, y + b, ZZ())) ? 1 : 0), 0);
const isCorr = (x, y) => walk(x, y) && nbr(x, y) <= 2;
function corridor(pos) {
  const n = mons().length;   // v1.3.2: con 2+ bichos de cualquier tipo, al pasillo a esperarles (que peguen 2 como mucho)
  if (n < 3) { if (S.corr) { S.corr = false; S.L('pasillo: quedan 2 o menos → a por ellos'); } return false; }   // v1.5.3: pasillo solo con 3+
  if (isCorr(pos.x, pos.y)) { if (!S.corr) S.L('pasillo: ' + n + ' bichos → les espero aquí'); S.corr = true; return true; }
  S.corr = true;
  let b = null, bd = 99; let b3 = null, n3 = 9; for (let dx = -4; dx <= 4; dx++) for (let dy = -4; dy <= 4; dy++) { const x = pos.x + dx, y = pos.y + dy; if (walk(x, y) && !S.danger(x, y)) { const nn = nbr(x, y); if (nn === 3 && nn < n3 && Math.max(Math.abs(dx), Math.abs(dy)) <= 2) { n3 = nn; b3 = [dx, dy]; } } if (!isCorr(x, y) || S.danger(x, y)) continue; const d = Math.max(Math.abs(dx), Math.abs(dy)); if (d < bd) { const pp = path(pos, [x, y]); if (pp && pp.length <= 6) { bd = d; b = [dx, dy]; } } }
  if (!b) b = b3;   // si no hay hueco de 2, el de 3 vecinos más cercano
  if (!b) { S.corr = false; return false; }
  if ((b[0] || b[1]) && cd('corr', 300)) { screenClick(b[0], b[1]); S.L('pasillo: ' + n + ' bichos → me meto (' + b + ')'); }
  return true;
}
/* v1.3.0: cambio de planta 8 <-> 9 cada 2 vueltas por la escalera que conecta con la otra planta. */
function stairs(pos) {
  if (!W.st && W.laps >= 2) W.st = { t: Date.now() };
  if (!W.st) return false;
  if (Date.now() - W.st.t > 90000) { W.st = null; W.laps = 0; S.L('escalera: 90 s sin cambiar de planta → sigo aquí'); return false; }
  if (mons().length || targeted()) return false;   // primero matar
  if (!S.cdir) S.cdir = 1; if (ZN.z >= CYC_BOTTOM) S.cdir = -1; if (ZN.z <= CYC_TOP) S.cdir = 1;
  const z = ZN.z, o = z + S.cdir, b = ZN.box;
  if (!W.st.s) { let best = null, bl = 1e9;
    for (let x = b[0]; x <= b[2]; x++) for (let y = b[1]; y <= b[3]; y++) { if (L.px(x, y, z) !== 0xffff00) continue;
      let link = false; for (let dx = -2; dx <= 2 && !link; dx++) for (let dy = -2; dy <= 2; dy++) if (L.px(x + dx, y + dy, o) === 0xffff00) { link = true; break; }
      if (!link) continue;
      for (const [ax, ay] of DIRS) { const ap = [x + ax, y + ay]; if (!FLOOR.has(L.px(ap[0], ap[1], z))) continue; const SH = S.HOLES; S.HOLES = []; const pp = path(pos, ap); S.HOLES = SH; if (pp && pp.length < bl) { bl = pp.length; best = { s: [x, y], a: ap }; } } }
    if (!best) { W.st = null; W.laps = 0; S.L('escalera: no encuentro la que va a la ' + o + ' → sigo aquí'); return false; }
    W.st.s = best.s; W.st.a = best.a; S.L('escalera → voy a la planta ' + o + ' (' + best.s + ')'); }
  const [sx, sy] = W.st.s;
  if (Math.max(Math.abs(sx - pos.x), Math.abs(sy - pos.y)) <= 1) { if (cd('stair', 1200)) { screenClick(sx - pos.x, sy - pos.y); S.L('escalera: piso la escalera'); } return true; }
  if (cd('stw', 700)) { const SH = S.HOLES; S.HOLES = SH.filter(h => Math.max(Math.abs(h[0] - sx), Math.abs(h[1] - sy)) > 2); const pp = path(pos, W.st.a); S.HOLES = SH;
    if (!pp) { W.st.s = null; return true; }
    let tgt = null; for (const q of pp) { if (Math.abs(q[0] - pos.x) > 6 || Math.abs(q[1] - pos.y) > 4) break; tgt = q; }
    if (tgt) screenClick(tgt[0] - pos.x, tgt[1] - pos.y); }
  return true;
}
function stepTo(pos, goal, freeR) {   // anda hacia goal; freeR: radio alrededor de goal donde se permiten casillas 'prohibidas' (escaleras)
  if (Date.now() - W.lastClick < (ZN && ZN.cyc ? 260 : 650)) return;
  const SH = S.HOLES; if (freeR) S.HOLES = SH.filter(h => Math.max(Math.abs(h[0] - goal[0]), Math.abs(h[1] - goal[1])) > freeR);
  let pp = null; try { let g2 = goal; if (!walk(goal[0], goal[1])) { const ns = DIRS.map(([ax, ay]) => [goal[0] + ax, goal[1] + ay]).filter(q => walk(q[0], q[1])).sort((a, b) => (Math.abs(a[0] - pos.x) + Math.abs(a[1] - pos.y)) - (Math.abs(b[0] - pos.x) + Math.abs(b[1] - pos.y))); if (ns.length) g2 = ns[0]; }   // v1.4.3: la escalera no es 'suelo' → camino a la casilla de al lado
    pp = path(pos, g2); if (pp && g2 !== goal) pp.push(goal); } finally { S.HOLES = SH; }
  if (!pp) {   // v1.4.6: sin camino bordeando el fuego → se pisa el fuego (solo las escaleras/agujeros siguen prohibidos)
    const SH3 = S.HOLES; S.HOLES = SH3.filter(h => h[2] > 0 && !(freeR && Math.max(Math.abs(h[0] - goal[0]), Math.abs(h[1] - goal[1])) <= freeR)); try { let g3 = goal; if (!walk(goal[0], goal[1])) { const n3 = DIRS.map(([ax, ay]) => [goal[0] + ax, goal[1] + ay]).find(q => walk(q[0], q[1])); if (n3) g3 = n3; } pp = path(pos, g3); if (pp && g3 !== goal) pp.push(goal); } finally { S.HOLES = SH3; } if (pp && cd('fuego', 5000)) S.L('el fuego tapa el camino → lo piso'); }
  if (!pp) { FLOOR.add(0); FLOOR.add(-1); const SH2 = S.HOLES; if (freeR) S.HOLES = SH2.filter(h => Math.max(Math.abs(h[0] - goal[0]), Math.abs(h[1] - goal[1])) > freeR); try { pp = path(pos, goal); } finally { FLOOR.delete(0); FLOOR.delete(-1); S.HOLES = SH2; } if (pp && cd('explora', 4000)) S.L('zona sin explorar en el minimapa → voy explorando hacia ' + goal); }   // v1.3.9: lo no explorado cuenta como andable (se va descubriendo al pasar)
  if (!pp) {   // v1.3.8: el minimapa no tiene camino (zona sin explorar) → clic en el minimapa y que ande el juego solo
    W.lastClick = Date.now(); arrowStep(Math.sign(goal[0] - pos.x), Math.sign(goal[1] - pos.y)); if (cd('sincam', 4000)) S.L('sin camino en mi mapa → flechas hacia ' + goal);
    return true;
  }
  let tgt = null; for (const q of pp) { if (Math.abs(q[0] - pos.x) > 6 || Math.abs(q[1] - pos.y) > 4) break; tgt = q; }
  if (!tgt) return true;
  if (Date.now() - W.stuckSince > 2500 && pp[0]) {   // v1.3.5: con el clic no avanza → flechas, paso a paso
    const dx = Math.sign(pp[0][0] - pos.x), dy = Math.sign(pp[0][1] - pos.y);
    const k = dx && dy ? (Math.random() < 0.5 ? (dx > 0 ? 'ArrowRight' : 'ArrowLeft') : (dy > 0 ? 'ArrowDown' : 'ArrowUp')) : dx > 0 ? 'ArrowRight' : dx < 0 ? 'ArrowLeft' : dy > 0 ? 'ArrowDown' : 'ArrowUp';
    KC[k] = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }[k]; press(k); W.lastClick = Date.now(); if (cd('flechalog', 5000)) S.L('paso a paso con flechas (' + k + ')'); return true;
  }
  if (ZN && ZN.cyc) arrowStep(pp[0][0] - pos.x, pp[0][1] - pos.y); else screenClick(tgt[0] - pos.x, tgt[1] - pos.y);
  W.lastClick = Date.now();
  return true;
}
function cycWalk(pos) {
  if (!(W.ci >= 0)) { const sv = +localStorage.getItem('__lf_ci'); const q = CR[sv]; if (q && q[2] === ZN.z && (q[4] || Math.max(Math.abs(q[0] - pos.x), Math.abs(q[1] - pos.y)) <= 15)) { W.ci = sv; S.L('sigo tu ruta donde iba (casilla ' + sv + ')'); } }   // v1.6.3: al recargar, sigue donde iba
  if (W.ci !== W.ciSv && W.ci >= 0) { W.ciSv = W.ci; try { localStorage.setItem('__lf_ci', W.ci); } catch (e) {} }
  if (!(W.ci >= 0)) { let bi = 0, bd = 1e9; CR.forEach((w, i) => { if (w[2] !== ZN.z) return; const d = Math.abs(w[0] - pos.x) + Math.abs(w[1] - pos.y); if (d < bd) { bd = d; bi = i; } }); W.ci = bi; S.L('ruta Matadorr: empiezo en ' + CR[bi][3]); }
  let w = CR[W.ci];
  if (w[2] !== ZN.z) {   // he cambiado de planta: sigo por el siguiente punto de esta planta
    for (let k = 1; k <= CR.length; k++) { const j = (W.ci + k) % CR.length; if (CR[j][2] === ZN.z) { W.ci = j; break; } }
    w = CR[W.ci]; W.stT = 0; S.L('planta ' + ZN.z + ' → ' + w[3]);
  }
  if (w[4] && !w.yel) {   // v1.3.7: la casilla buena es la amarilla (escalera/agujero) más cercana al punto de Matadorr
    let b = null, bd = 9; for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) { if (L.px(w[0] + dx, w[1] + dy, ZN.z) !== 0xffff00) continue; const dd = Math.max(Math.abs(dx), Math.abs(dy)); if (dd < bd) { bd = dd; b = [w[0] + dx, w[1] + dy]; } }
    w.yel = b || [w[0], w[1]]; S.L(w[3] + ': escalera en ' + w.yel);
  }
  const W0 = w; if (w[4]) w = [w.yel[0], w.yel[1], w[2], w[3], w[4]];
  let d = Math.max(Math.abs(w[0] - pos.x), Math.abs(w[1] - pos.y));
  if (TILES && !w[4]) {   // réplica: casilla a casilla por donde fue JM
    for (let g = 0; g < 6 && S.blk && S.blk[w[0] + ',' + w[1] + ',' + ZN.z] > Date.now() && !CR[(W.ci + 1) % CR.length][4]; g++) { W.ci = (W.ci + 1) % CR.length; w = CR[W.ci]; }   // casilla de tu ruta bloqueada → la siguiente
    d = Math.max(Math.abs(w[0] - pos.x), Math.abs(w[1] - pos.y));
    if (d > 1) { let bi = -1, bd = d; for (let k = 0; k < 8; k++) {   // v1.6.3: nunca se salta trozos de tu ruta: solo se recoloca 8 casillas por delante; si no, vuelve a la casilla exacta donde lo dejó
      const j = (W.ci + k) % CR.length, q = CR[j]; if (q[2] !== ZN.z || q[4]) break; const dd = Math.max(Math.abs(q[0] - pos.x), Math.abs(q[1] - pos.y)); if (dd < bd) { bd = dd; bi = j; } if (dd === 0) break; } if (bi >= 0 && bd <= 1) { W.ci = bi; w = CR[bi]; d = bd; } }
    if (d === 0) { const wt = w[5] || 0; if (false && wt >= 4 && !W.waitT && !(W.waitedCi === W.ci)) { /* v1.6.5: SIN esperas (JM: dale caña) */ W.waitedCi = W.ci; W.waitT = Date.now() + Math.min(wt, 12) * 1000; S.L('aquí JM esperó ' + wt + ' s → espero ' + Math.min(wt, 12) + ' s'); } if (W.waitT && Date.now() < W.waitT) return; W.waitT = 0; W.ci = (W.ci + 1) % CR.length; if (!W.ci) { W.laps++; S.L('VUELTA ' + W.laps + ' completa'); } w = CR[W.ci]; if (w[4] || w[2] !== ZN.z) return; d = Math.max(Math.abs(w[0] - pos.x), Math.abs(w[1] - pos.y)); }
    if (d === 1) { if (Date.now() - W.lastClick >= 200) { arrowStep(w[0] - pos.x, w[1] - pos.y); W.lastClick = Date.now(); } return; }
    if (Date.now() - W.stuckSince > 9000) { W.stuckSince = Date.now(); let k = 1; while (k < 40 && CR[(W.ci + k) % CR.length][2] === ZN.z && !CR[(W.ci + k) % CR.length][4]) k++; W.ci = (W.ci + Math.min(k - 1, 2)) % CR.length; S.L('atascado → 2 casillas más adelante en tu ruta'); return; }
    stepTo(pos, [w[0], w[1]]); return;
  }
  if (w[4]) {   // escalera
    if (!W.stT) W.stT = Date.now();
    if (Date.now() - W.stT > 180000) { S.L('escalera ' + w[3] + ': 3 min sin cambiar de planta → sigo la ruta en esta planta'); W.ci = (W.ci + 1) % CR.length; W.stT = 0; return; }
    if (d <= 1) {
      if (cd('stair', 1100)) {
        const tries = (W.stTries = (W.stTries || 0) + 1);
        if (tries % 2 !== 0) { /* v1.4.6: 1 intento desde aquí, el siguiente desde otra casilla de alrededor (las rota todas) */ screenClick(w[0] - pos.x, w[1] - pos.y); S.L(w[3] + ': piso la escalera'); }
        else {   // no entra: me pongo en otra casilla de alrededor y vuelvo a probar
          const alt = DIRS.map(([ax, ay]) => [w[0] + ax, w[1] + ay]).filter(q => FLOOR.has(L.px(q[0], q[1], ZN.z)) && (q[0] !== pos.x || q[1] !== pos.y));
          const q = alt[(tries / 2) % Math.max(1, alt.length)]; if (q) { screenClick(q[0] - pos.x, q[1] - pos.y); S.L(w[3] + ': pruebo desde otra casilla'); }
        }
      }
      return;
    }
    W.stTries = 0;
    if (stepTo(pos, [w[0], w[1]], 2) === false) { const n = DIRS.map(([ax, ay]) => [w[0] + ax, w[1] + ay]).find(q => FLOOR.has(L.px(q[0], q[1], ZN.z))); if (n) stepTo(pos, n, 2); }
    return;
  }
  W.stT = 0;
  if (d <= 3) {   // v1.5.5: llegada a 3 casillas para ir fluido (puntos cada ~5)   // en el caracol, hasta el fondo de cada punto
    if (!W.waitT) { heatCell(w[0], w[1], ZN.z).v++; heatDirty = true; const r = heatOf(w[0], w[1], ZN.z); if ((w[5] || 0) >= 10) { W.waitT = Date.now() + 4000; S.L(w[3] + ': aquí JM esperaba el spawn → espero 4 s'); } else if (S.saltaFrias && r !== null && r >= 2) { W.waitT = Date.now() + Math.min(5000, 1500 * r); S.L(w[3] + ': zona caliente (' + r.toFixed(1) + '/pasada) → espero el spawn'); } else W.waitT = 1; }
    if (W.waitT > 1 && Date.now() < W.waitT) return; W.waitT = 0;
    W.ci = (W.ci + 1) % CR.length; if (!W.ci) W.laps++;
    for (let g = 0; g < (S.saltaFrias ? 6 : 0); g++) { const n = CR[W.ci];   // v1.5.4: con la ruta de JM NO se salta nada
    if (n[4] || n[2] !== ZN.z || /^caracol/.test(n[3])) break; const r = heatOf(n[0], n[1], n[2]); if (r === null || r >= 0.5 || W.laps % 3 === 2) break; S.L(n[3] + ': zona fría (' + r.toFixed(2) + '/pasada) → me la salto'); W.ci = (W.ci + 1) % CR.length; if (!W.ci) W.laps++; }
    S.L('→ ' + CR[W.ci][3] + ' (vuelta ' + (W.laps + 1) + ')'); return;
  }
  if (Date.now() - W.stuckSince > 9000) { W.stuckSince = Date.now(); W.ci = (W.ci + 1) % CR.length; S.L('atascado → salto a ' + CR[W.ci][3]); return; }
  if (stepTo(pos, [w[0], w[1]]) === false) { W.ci = (W.ci + 1) % CR.length; S.L('sin camino → salto a ' + CR[W.ci][3]); }
}
/* v1.4.8: CÍRCULOS AZULES de spawn. Se lee la pantalla del juego (solo leer píxeles) y se buscan casillas con azul que PARPADEA
   (aparece y desaparece varias veces en ~3 s). Los baúles/cosas azules fijas no parpadean y no cuentan. */
const SPW = S.spawn = { tiles: {}, hot: [], first: {}, ign: {} };
try { SPW.ign = JSON.parse(localStorage.getItem('__lf_azul_fijo') || '{}') || {}; } catch (e) {}
function spawnScan() {
  const sc = document.getElementById('screen'); if (!sc || document.hidden) return;
  const gl = sc.getContext('webgl2') || sc.getContext('webgl'); if (!gl) return;
  requestAnimationFrame(() => { try {
    const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, T = Math.round(w / 15), px = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const cnt = {}; for (let i = 0; i < px.length; i += 8) { const r = px[i], g = px[i + 1], b = px[i + 2]; if (b > 200 && r < 100 && g < 180) { const p = i >> 2, x = p % w, y = h - 1 - Math.floor(p / w); const k = Math.floor(x / T) + ',' + Math.floor(y / T); cnt[k] = (cnt[k] || 0) + 1; } }
    const t = Date.now();
    for (const k of new Set([...Object.keys(cnt), ...Object.keys(SPW.tiles)])) { const on = (cnt[k] || 0) >= 6, st = SPW.tiles[k] || (SPW.tiles[k] = { on: false, fl: [] });
      if (on !== st.on) { st.on = on; st.fl.push(t); } st.fl = st.fl.filter(x => t - x < 3000); if (!st.fl.length && !on) delete SPW.tiles[k]; }
    const p0 = L.pos, z = ZN ? ZN.z : 0;
    const hot = Object.entries(SPW.tiles).filter(([, st]) => st.fl.length >= 4).map(([k]) => { const [tx, ty] = k.split(',').map(Number); return p0 ? [p0.x + tx - 7, p0.y + ty - 5, t] : null; }).filter(Boolean);
    // lo que parpadea más de 10 s seguidos en el mismo sitio NO es un spawn (orbes, cosas fijas): se ignora para siempre
    for (const q of hot) { const mk = q[0] + ',' + q[1] + ',' + z; if (!SPW.first[mk]) SPW.first[mk] = t; else if (t - SPW.first[mk] > 10000 && !SPW.ign[mk]) { SPW.ign[mk] = 1; try { localStorage.setItem('__lf_azul_fijo', JSON.stringify(SPW.ign)); } catch (e) {} S.L('azul fijo en ' + mk + ' (no es spawn) → lo ignoro'); } }
    for (const mk in SPW.first) if (t - SPW.first[mk] > 20000 && !hot.some(q => q[0] + ',' + q[1] + ',' + z === mk)) delete SPW.first[mk];
    SPW.hot = hot.filter(q => !SPW.ign[q[0] + ',' + q[1] + ',' + z] && !SPW.ign[(q[0] + 1) + ',' + q[1] + ',' + z] && !SPW.ign[(q[0] - 1) + ',' + q[1] + ',' + z]);
  } catch (e) {} });
}
function spawnWait(pos) {   // true = me quedo esperando al bicho que va a salir
  const sp = SPW.hot.filter(q => Date.now() - q[2] < 1500); if (!sp.length) { W.spT = 0; return false; }
  if (!W.spT) { W.spT = Date.now(); S.L('círculo azul (spawn) en ' + sp[0][0] + ',' + sp[0][1] + ' → me acerco y espero'); }
  if (Date.now() - W.spT > 12000) return false;   // como mucho 12 s
  const q = sp.sort((a, b) => Math.max(Math.abs(a[0] - pos.x), Math.abs(a[1] - pos.y)) - Math.max(Math.abs(b[0] - pos.x), Math.abs(b[1] - pos.y)))[0];
  if (Math.max(Math.abs(q[0] - pos.x), Math.abs(q[1] - pos.y)) > 2) stepTo(pos, [q[0], q[1]]);
  return true;
}
let hcv = null;
function drawHeat() {
  saveHeat();
  const m = document.getElementById('minimap'); if (!m || !L.pos || !ZN || !ZN.cyc || S.heatOff) { if (hcv) hcv.style.display = 'none'; return; }
  const r = m.getBoundingClientRect(); if (!hcv) { hcv = document.createElement('canvas'); hcv.width = 160; hcv.height = 160; hcv.style.cssText = 'position:fixed;pointer-events:none;z-index:2147482000;opacity:.45'; document.body.appendChild(hcv); }
  Object.assign(hcv.style, { display: '', left: r.x + 'px', top: r.y + 'px', width: r.width + 'px', height: r.height + 'px' });
  const g = hcv.getContext('2d'); g.clearRect(0, 0, 160, 160); const z = ZN.z, p = L.pos;
  for (const k in HEAT) { if (k[0] === '_') continue; const [kz, cx, cy] = k.split(':').map(Number); if (kz !== z) continue; const h = HEAT[k]; if (h.v < 1) continue; const rr = h.k / h.v;
    const x = 80 + cx * CELL - p.x, y = 80 + cy * CELL - p.y; if (x < -CELL || y < -CELL || x > 160 || y > 160) continue;
    g.fillStyle = rr >= 2 ? '#ff2020' : rr >= 1 ? '#ff9900' : rr >= 0.5 ? '#ffee00' : '#2060ff'; g.fillRect(x, y, CELL, CELL); }
  if (ZN.ban) { g.fillStyle = '#000'; for (const b of ZN.ban) g.fillRect(80 + b[0] - p.x, 80 + b[1] - p.y, b[2] - b[0] + 1, b[3] - b[1] + 1); }
}
S.heatMap = () => HEAT; S.heatReset = () => { HEAT = {}; heatDirty = true; saveHeat(); };
function fallCheck() {
  if (!L.pos || S.zone !== 'larvas') return; const p8 = L.loc(L.pos, 2, [8]); if (p8.sc >= 0.9) return;
  const p9 = L.loc(L.pos, 8, [9]); if (p9.sc >= 0.9 && p9.sc > p8.sc && cd('rope', 2500)) S.rope();
}
/* v-aviso 16-12: si lleva 3 min sin moverse, lo pone en el titulo con un ding suave (CEO: nada de voz) de la pestaña. Distinto de Matadorr a proposito. Repite cada 3 min mientras siga parada. */
S.vigia = () => { const n = Date.now(); if (!S.vt0) S.vt0 = n; const tr = W.trail, last = Math.max(S.vt0, tr.length ? tr[tr.length - 1][0] : 0), q = n - last, T0 = S.vTit || (S.vTit = document.title);
  if (S.paused || q < 180000) { S.vAv = 0; if (document.title !== T0) document.title = T0; return; }
  if (n - (S.vAv || 0) < 180000) return; S.vAv = n; const m = Math.floor(q / 60000), porq = S.staffUntil > n ? ' por una alerta' : '';
  document.title = '⏸ LADY FLOW PARADA ' + m + ' MIN'; S.L('⏰ llevo ' + m + ' min sin moverme' + porq);
  try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 520; g.gain.value = 0.04; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.25); setTimeout(() => a.close(), 800); } catch (e) {} };
async function boot() {
  if (!document.getElementById('minimap') || !bar('health-bar')) return setTimeout(boot, 3000);
  badge = document.createElement('div'); badge.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:2147483000;background:rgba(0,0,0,.8);color:#9f9;font:11px monospace;padding:3px 6px;border-radius:4px'; document.body.appendChild(badge);
  // v1.1.0: botón PARAR / SEGUIR caza (la cura sigue siempre). Recuerda el estado aunque recargues.
  try { S.paused = localStorage.getItem('__ladyflow_paused') === '1'; } catch (e) {}
  S.btn = document.createElement('button');
  S.btn.style.cssText = 'position:fixed;left:6px;bottom:28px;z-index:2147483000;font:bold 12px system-ui,sans-serif;padding:4px 10px;border-radius:6px;border:2px solid #fff;color:#fff;cursor:pointer';
  const paint = () => { S.btn.textContent = S.paused ? '▶ SEGUIR CAZA' : '⏸ PARAR CAZA'; S.btn.style.background = S.paused ? '#1a7f1a' : '#a01818'; };
  S.setPaused = v => { S.paused = v; try { localStorage.setItem('__ladyflow_paused', v ? '1' : '0'); } catch (e) {} if (v && targeted()) press('F1'); if (!v) S.staffUntil = 0; paint(); S.L(v ? 'CAZA PARADA (la cura sigue)' : 'CAZA EN MARCHA'); };
  S.btn.onclick = e => { e.stopPropagation(); S.setPaused(!S.paused); };
  paint(); document.body.appendChild(S.btn);
  await loadMap();
  if (!findZone()) S.L('no estoy en ninguna zona de caza (larvas / Cyclopolis 8-11) — espero');
  const safe = f => () => { try { f(); } catch (e) { S.L('err ' + e.message); } };
  const jobs = [[safe(healAtk), 100], [safe(extras), 250], [safe(walker), 150], [() => loadMap().catch(() => {}), 60000], [safe(fallCheck), 1200], [safe(drawHeat), 1000], [safe(spawnScan), 250], [safe(() => { if (!L.pos) findZone(); }), 8000]].map(([f, ms]) => ({ f, ms, t: 0 }));
  S.worker = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(1),50)'], { type: 'text/javascript' })));
  S.worker.onmessage = () => { const n = Date.now(); for (const j of jobs) if (n - j.t >= j.ms) { j.t = n; j.f(); } };
  jobs.push({ f: safe(S.vigia), ms: 10000, t: 0 });   // aviso de 3 min parada
  jobs.push({ f: safe(aviso.scan), ms: 500, t: 0 });   // v1.8.5: aviso F6
  S.L('ON v1.8.5 (knight, F1)' + (TILES ? ' · réplica de la vuelta de JM (' + CR.length + ' casillas)' : ''));
}
boot();
})();
