/* CATÁLOGO COMÚN de alimentos: el mismo para todas las páginas. Aquí no va nada de ninguna persona.
   Origen: la lista «Claude» de la tienda online de Mercadona, con los valores transcritos a mano de la foto de cada
   etiqueta (por 100 g o 100 ml). Lo fresco sin etiqueta lleva valores medios de tablas de composición («tablas»).
   La lista manda: lo que se quita de ella sale del catálogo y lo que se añade entra en la siguiente revisión.
   Revisarlo cada 3 meses o cuando cambie un envase: cambiar «revisado» y la fecha de los productos tocados.

   productos[id] = { n: nombre, g: grupo, f: frecuencia, i: icono, ud: [singular, plural, gramos por unidad],
                     p: [kcal, proteína, hidratos, grasa] por 100 g (null si no se ha leído), est: estado del peso,
                     fu: "etiqueta" | "tablas", nota: opcional, m: opcional, nc: opcional }
   - id: «m» + número del producto en la tienda (no cambiarlo: las páginas de cada persona lo usan). Sin número, un nombre.
   - m: color e intercambios en la página: "p" proteína, "c" hidratos, "g" grasa, "v" verdura. Sale del grupo (prot y
     lac → p; hc, leg y fruta → c; verd → v); solo hace falta en «extra». Sin m en «extra», sin color ni intercambio.
   - nc: true si no debe proponerse como intercambio (p. ej. la proteína en polvo en lugar de una comida).
   - f: "diario" | "aveces" | "ocasional", según las recomendaciones de la AESAN (2022). Nunca «prohibido».
   - Los gramos de ud son la unidad fácil de contar (rebanada, bolsita, lata, bolsa entera…). El plan de cada persona
     la pide en fracciones si hace falta (0.5 = ½ bolsa). Si la unidad es aproximada, lo dice la nota. */
window.CATALOGO = {
  revisado: "2026-12-09",
  fuente: "Etiquetas de la tienda online de Mercadona (fotos del envase), 08/12/2026. Lo fresco, valores medios de tablas de composición. Raciones y frecuencias: AESAN, 2022.",

  grupos: [
    ["prot", "Proteína: carne, pescado y huevo"],
    ["leg", "Legumbres"],
    ["lac", "Lácteos y postres con proteína"],
    ["hc", "Pan, pasta y otros hidratos"],
    ["verd", "Verdura y ensalada"],
    ["fruta", "Fruta"],
    ["extra", "Aceite, frutos secos y café"]
  ],

  productos: {
    // Proteína
    m2787:  { n: "Filetes de pechuga de pollo", g: "prot", f: "aveces", i: "filete", ud: ["filete", "filetes", 100], p: [108, 22, 0.5, 1.8], est: "crudo", fu: "etiqueta", nota: "Un filete mediano son unos 100–125 g: pésalo la primera vez." },
    m2794:  { n: "Filetes de pechuga de pavo", g: "prot", f: "aveces", i: "filete", ud: ["filete", "filetes", 100], p: [103, 24, 0, 0.9], est: "crudo", fu: "etiqueta", nota: "Un filete mediano son unos 100–125 g: pésalo la primera vez." },
    m86395: { n: "Filetes de lomo de cerdo, corte fino", g: "prot", f: "aveces", i: "filete", ud: ["filete", "filetes", 100], p: [162, 18, 0, 8.9], est: "crudo", fu: "etiqueta", nota: "Más grasa que el pollo o el pavo. Pésalo la primera vez." },
    m62228: { n: "Filetes de merluza del Cabo (congelados)", g: "prot", f: "aveces", i: "pez", ud: ["filete", "filetes", 120], p: [82, 18, 0, 1.2], est: "crudo", fu: "etiqueta", nota: "Una ración de pescado son 125–150 g: uno grande o dos pequeños." },
    m86820: { n: "Relleno de fajitas de pollo y verduras (congelado)", g: "prot", f: "aveces", i: "bolsa", ud: ["bolsa", "bolsas", 300], p: [73, 8.9, 7.3, 0.6], est: "tal cual", fu: "etiqueta" },
    m18018: { n: "Atún claro al natural (lata)", g: "prot", f: "aveces", i: "lata", ud: ["lata", "latas", 60], p: [100, 23, 0.7, 0.6], est: "escurrido", fu: "etiqueta" },
    m18817: { n: "Salmón al natural (lata)", g: "prot", f: "aveces", i: "lata", ud: ["lata", "latas", 50], p: [143, 17, 1.8, 7.5], est: "escurrido", fu: "etiqueta", nota: "Pescado azul: buena fuente de omega-3." },
    m30167: { n: "Huevos", g: "prot", f: "aveces", i: "huevo", ud: ["huevo", "huevos", 50], p: [150, 12.5, 0, 11.1], est: "sin cáscara", fu: "etiqueta", nota: "Los de la caja son de tamaños distintos: unos 50 g sin cáscara de media." },
    m31312: { n: "Claras de huevo líquidas", g: "prot", f: "diario", i: "botella", ud: ["clara", "claras", 33], p: [42, 11, 0.5, 0.5], est: "tal cual", fu: "etiqueta", nota: "La botella trae marcas: cada raya es una clara (unos 33 ml)." },
    m56661: { n: "Tiras de pechuga de pollo 99%", g: "prot", f: "aveces", i: "bolsa", ud: ["paquete", "paquetes", 140], p: [107, 23.4, 0.6, 1.2], est: "tal cual", fu: "etiqueta", nota: "Ya cocinadas. Es fiambre: 1,8 g de sal por 100 g." },
    m56652: { n: "Tiras de pechuga de pollo 99% al horno", g: "prot", f: "aveces", i: "bolsa", ud: ["paquete", "paquetes", 140], p: [107, 23.4, 0.6, 1.2], est: "tal cual", fu: "etiqueta", nota: "Ya cocinadas. Es fiambre: 1,8 g de sal por 100 g." },
    m13628: { n: "Filetes de caballa en aceite de oliva (lata)", g: "prot", f: "aveces", i: "lata", ud: ["lata", "latas", 85], p: [202, 23.5, 0.3, 11], est: "escurrido", fu: "etiqueta", nota: "Pescado azul: buena fuente de omega-3. Una lata escurrida: 172 kcal y 20 g de proteína." },
    m12794: { n: "Filetes de caballa en aceite de oliva, sal reducida (lata)", g: "prot", f: "aveces", i: "lata", ud: ["lata", "latas", 85], p: [202, 23.5, 0.3, 11], est: "escurrido", fu: "etiqueta", nota: "Igual que la normal, con menos sal." },
    m18210: { n: "Sardinillas en aceite de oliva (lata)", g: "prot", f: "aveces", i: "lata", ud: ["lata", "latas", 65], p: [212, 18.5, 0, 15], est: "escurrido", fu: "etiqueta", nota: "Pescado azul. Una lata escurrida: 138 kcal y 12 g de proteína." },
    m18214: { n: "Sardinillas en aceite de oliva, sal reducida (lata)", g: "prot", f: "aveces", i: "lata", ud: ["lata", "latas", 65], p: [212, 21.5, 0, 14], est: "escurrido", fu: "etiqueta", nota: "Parecidas a las normales, con algo más de proteína y menos sal (0,57 g por lata escurrida)." },
    m18225: { n: "Sardinas en aceite de oliva (lata)", g: "prot", f: "aveces", i: "lata", ud: ["lata", "latas", 117], p: [289, 20, 0.7, 23], est: "con su aceite", fu: "etiqueta", nota: "Valores con el aceite de la lata: escurridas (84 g) tienen bastante menos grasa." },
    m18436: { n: "Filetes de sardina ahumada", g: "prot", f: "ocasional", i: "pez", ud: ["bandeja", "bandejas", 65], p: [267, 23, 0.9, 19], est: "escurrido", fu: "etiqueta", nota: "Ahumado con 3,8 g de sal por 100 g escurridos." },
    hsn_evowhey: { n: "Proteína whey (HSN Evowhey)", g: "prot", nc: true, f: "aveces", i: "cuchara", ud: ["cacito (dosificador de 70 ml)", "cacitos", 30], p: [359, 76, 7, 3.2], est: "en polvo", fu: "etiqueta", nota: "Comprada en HSN, no en Mercadona. Un cacito: 108 kcal y unos 22 g de proteína (la marca la calcula sobre materia seca y varía algo según el sabor). Es una comodidad, no una obligación: cuenta como comida." },
    m5710:  { n: "Pechuga de pavo 92% en lonchas", g: "prot", f: "ocasional", i: "loncha", ud: ["loncha", "lonchas", 20], p: [89, 19.5, 1, 1.3], est: "tal cual", fu: "etiqueta", nota: "Carne procesada con 1,9 g de sal por 100 g. Peso de la loncha aproximado." },

    // Legumbres
    m26030: { n: "Lenteja cocida (tarro)", g: "leg", f: "aveces", i: "tarrina", ud: ["tarro", "tarros", 400], p: [89, 8.2, 10.7, 0.4], est: "escurrido", fu: "etiqueta", nota: "Medio tarro escurrido es un plato. Lávalas antes: el líquido lleva la sal." },
    m26029: { n: "Garbanzo cocido (tarro)", g: "leg", f: "aveces", i: "tarrina", ud: ["tarro", "tarros", 400], p: [90, 5.5, 9.5, 2.2], est: "escurrido", fu: "etiqueta", nota: "Medio tarro escurrido es un plato. Lávalos antes: el líquido lleva la sal." },

    // Lácteos
    m20908: { n: "Postre lácteo natural +Proteínas (12 g)", g: "lac", f: "diario", i: "tarrina", ud: ["tarrina", "tarrinas", 120], p: [52, 10, 3.1, 0.3], est: "tal cual", fu: "etiqueta" },
    m21256: { n: "Postre lácteo natural +Proteínas, bote de 500 g", g: "lac", f: "diario", i: "tarrina", ud: ["bote", "botes", 500], p: [52, 10, 3.1, 0.3], est: "tal cual", fu: "etiqueta" },
    m51071: { n: "Queso fresco batido 0%", g: "lac", f: "diario", i: "tarrina", ud: ["tarrina", "tarrinas", 500], p: [46, 8, 3.5, 0.3], est: "tal cual", fu: "etiqueta" },
    m52409: { n: "Queso fresco de Burgos 0% (tarrinas pequeñas)", g: "lac", f: "diario", i: "tarrina", ud: ["tarrinita", "tarrinitas", 62.5], p: [67, 12, 3.9, 0.4], est: "tal cual", fu: "etiqueta", nota: "Una tarrinita son 42 kcal y 7,5 g de proteína." },
    m52407: { n: "Queso fresco de Burgos 0% (tarrinas de 250 g)", g: "lac", f: "diario", i: "tarrina", ud: ["tarrina", "tarrinas", 250], p: [67, 12, 3.9, 0.4], est: "tal cual", fu: "etiqueta" },
    m22313: { n: "Yogur natural", g: "lac", f: "diario", i: "tarrina", ud: ["yogur", "yogures", 125], p: [62, 3.7, 4.1, 3.4], est: "tal cual", fu: "etiqueta", nota: "Sin azúcar ni edulcorante añadidos." },
    m21358: { n: "Yogur griego natural ligero 2%", g: "lac", f: "diario", i: "tarrina", ud: ["ración de 125 g", "raciones de 125 g", 125], p: [60, 5.8, 4.7, 2], est: "tal cual", fu: "etiqueta", nota: "Bote de 1 kg: 125 g son la medida de un yogur normal." },
    m20029: { n: "Kéfir natural sabor suave", g: "lac", f: "diario", i: "vaso", ud: ["vaso", "vasos", 200], p: [74, 3.9, 5.1, 4.2], est: "tal cual", fu: "etiqueta" },
    m21151: { n: "Postre lácteo mango y maracuyá +Proteínas", g: "lac", f: "aveces", i: "tarrina", ud: ["tarrina", "tarrinas", 120], p: [56, 8.3, 5.8, 0.3], est: "tal cual", fu: "etiqueta", nota: "Lleva azúcar añadido además de edulcorante." },
    m52855: { n: "Postre lácteo sabor coco +Proteínas", g: "lac", f: "aveces", i: "tarrina", ud: ["tarrina", "tarrinas", 120], p: [61, 8.3, 5.7, 0.5], est: "tal cual", fu: "etiqueta", nota: "Lleva azúcar añadido además de edulcorante." },
    m21073: { n: "Postre lácteo con arándanos +Proteínas", g: "lac", f: "aveces", i: "tarrina", ud: ["tarrina", "tarrinas", 120], p: [53, 8.3, 5, 0.3], est: "tal cual", fu: "etiqueta", nota: "Lleva azúcar añadido además de edulcorante." },
    m20996: { n: "Postre lácteo con fresa +Proteínas", g: "lac", f: "aveces", i: "tarrina", ud: ["tarrina", "tarrinas", 120], p: [53, 8.3, 5, 0.3], est: "tal cual", fu: "etiqueta", nota: "Lleva azúcar añadido además de edulcorante." },
    m12753: { n: "Bebida láctea fresa y plátano +Proteínas (1 kg)", g: "lac", f: "aveces", i: "vaso", ud: ["vaso", "vasos", 250], p: [48, 7, 4.2, 0.4], est: "tal cual", fu: "etiqueta", nota: "Un vaso de 250 g da 17,4 g de proteína. Lleva edulcorante." },
    m19985: { n: "Bebida láctea stracciatella +Proteínas (botellita)", g: "lac", f: "aveces", i: "botella", ud: ["botellita", "botellitas", 280], p: [52, 7.3, 4.1, 0.7], est: "tal cual", fu: "etiqueta", nota: "Una botellita: 146 kcal y 20 g de proteína." },
    m21378: { n: "Bebida láctea tropical +Proteínas (botellita)", g: "lac", f: "aveces", i: "botella", ud: ["botellita", "botellitas", 280], p: [50, 7.2, 4.3, 0.4], est: "tal cual", fu: "etiqueta", nota: "Una botellita: 141 kcal y 20 g de proteína." },
    m35847: { n: "Bebida láctea açaí y plátano +Proteínas (botellita)", g: "lac", f: "aveces", i: "botella", ud: ["botellita", "botellitas", 280], p: [51, 7.3, 4.2, 0.4], est: "tal cual", fu: "etiqueta", nota: "Una botellita: 142 kcal y 20 g de proteína." },
    m21333: { n: "Bebida láctea fresa +Proteínas (botellita)", g: "lac", f: "aveces", i: "botella", ud: ["botellita", "botellitas", 280], p: [50, 7.2, 4.2, 0.4], est: "tal cual", fu: "etiqueta", nota: "Una botellita: 140 kcal y 20 g de proteína." },
    m51230: { n: "Mozzarella fresca «light»", g: "lac", f: "aveces", i: "huevo", ud: ["bola", "bolas", 125], p: [153, 17, 1, 9], est: "escurrido", fu: "etiqueta", nota: "«Light» solo frente a la normal: una bola son 191 kcal y 7,5 g de grasa saturada." },
    m10380: { n: "Leche entera", g: "lac", f: "diario", i: "vaso", ud: ["vaso", "vasos", 250], p: [63, 3.1, 4.6, 3.6], est: "tal cual", fu: "etiqueta", nota: "Brik de 1 L. Valores por 100 ml (un vaso de 250 ml: 158 kcal). Es la base del kéfir casero." },
    m10382: { n: "Leche semidesnatada", g: "lac", f: "diario", i: "vaso", ud: ["vaso", "vasos", 250], p: [46, 3.1, 4.8, 1.6], est: "tal cual", fu: "etiqueta", nota: "Brik de 1 L. Valores por 100 ml (un vaso de 250 ml: 115 kcal)." },
    kefir_casero: { n: "Kéfir casero de leche entera (48 h)", g: "lac", f: "diario", i: "vaso", ud: ["vaso", "vasos", 250], p: [58, 3.2, 3, 3.6], est: "tal cual", fu: "tablas", nota: "Estimación, no etiqueta: leche entera Hacendado fermentada con nódulos 48 h. La fermentación gasta parte de la lactosa (aquí, un tercio menos de hidratos); proteína y grasa casi no cambian. Un vaso de 250 ml: unas 145 kcal." },
    m51110: { n: "Queso rallado mozzarella para pizza", g: "lac", f: "aveces", i: "punado", ud: ["puñado pequeño", "puñados pequeños", 20], p: [283, 21, 2.5, 21], est: "tal cual", fu: "etiqueta", nota: "Puñado aproximado. 13 g de grasa saturada por 100 g: poco cunde mucho." },

    // Pan, pasta y otros hidratos
    m14961: { n: "Pan de molde de espelta 100% integral", g: "hc", f: "diario", i: "rebanada", ud: ["rebanada", "rebanadas", 34], p: [240, 12, 35, 4.1], est: "tal cual", fu: "etiqueta" },
    m82302: { n: "Pan de molde con 55% de centeno", g: "hc", f: "diario", i: "rebanada", ud: ["rebanada", "rebanadas", 45], p: [265, 10, 35, 7.8], est: "tal cual", fu: "etiqueta", nota: "Su rebanada pesa más que la de espelta: 119 kcal frente a 82." },
    m5184:  { n: "Arroz integral largo", g: "hc", f: "diario", i: "plato", ud: ["plato normal", "platos normales", 70], p: [350, 7.6, 72, 2.8], est: "en seco", fu: "etiqueta", nota: "Vaporizado integral: unos 35 min de cocción. Un plato normal son 60–80 g en seco (AESAN). Cuece para varios días y guárdalo en la nevera." },
    m40339: { n: "Panecillos", g: "hc", f: "aveces", i: "rebanada", ud: ["panecillo", "panecillos", 45], p: [259, 8.2, 53, 1.1], est: "tal cual", fu: "etiqueta", nota: "Harina refinada: 117 kcal y poca fibra." },
    m82150: { n: "Pan tostado con copos de avena (Wasa)", g: "hc", f: "diario", i: "rebanada", ud: ["rebanada", "rebanadas", 17.5], p: [370, 12, 63, 5.6], est: "tal cual", fu: "etiqueta", nota: "Una rebanada: 65 kcal y 1,8 g de fibra." },
    m86341: { n: "Copos de avena", g: "hc", f: "diario", i: "cuchara", ud: ["cucharada sopera", "cucharadas soperas", 10], p: [375, 14, 59, 7], est: "en seco", fu: "etiqueta", nota: "Cucharada aproximada: 4 cucharadas soperas son unos 40 g (147 kcal). Pésala la primera vez." },
    m9571:  { n: "Copos de trigo espelta integral 0% azúcares", g: "hc", f: "diario", i: "tarrina", ud: ["bol pequeño", "boles pequeños", 30], p: [364, 14.6, 66, 2.7], est: "en seco", fu: "etiqueta", nota: "Bol de 30 g aproximado: pésalo la primera vez." },
    m61302: { n: "Arroz para microondas (bolsitas)", g: "hc", f: "diario", i: "bolsa", ud: ["bolsita", "bolsitas", 167], p: [126, 2.7, 28, 0.3], est: "cocido", fu: "etiqueta", nota: "Una bolsita: 211 kcal." },
    m69166: { n: "Patatas (malla)", g: "hc", f: "diario", i: "pieza", ud: ["patata mediana", "patatas medianas", 175], p: [80, 2, 17, 0.1], est: "pelada, en crudo", fu: "tablas", nota: "Una patata grande o dos pequeñas (150–200 g) es una ración (AESAN). En la freidora de aire, con una cucharadita de aceite basta." },
    m69484: { n: "Patatas para microondas", g: "hc", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 400], p: [70, 1.7, 15.7, 0.1], est: "tal cual", fu: "etiqueta", nota: "Media bolsa (200 g) es una ración." },
    m69239: { n: "Batata (boniato)", g: "hc", f: "diario", i: "pieza", ud: ["batata", "batatas", 300], p: [86, 1.6, 20, 0.1], est: "pelada, en crudo", fu: "tablas", nota: "Una pieza de unos 380 g deja unos 300 g pelada: media batata es una ración. Va muy bien en la freidora de aire." },
    m69465: { n: "Batatas para microondas", g: "hc", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 400], p: [86, 1.6, 20, 0.1], est: "tal cual", fu: "tablas", nota: "Media bolsa (200 g) es una ración." },
    m80942: { n: "Tortillas de trigo integrales", g: "hc", f: "diario", i: "rebanada", ud: ["tortilla", "tortillas", 36], p: [270, 9.3, 41, 5.8], est: "tal cual", fu: "etiqueta", nota: "Kcal calculadas a partir de la etiqueta." },
    m35777: { n: "Macarrón integral", g: "hc", f: "diario", i: "plato", ud: ["plato normal", "platos normales", 70], p: [345, 13.5, 62, 2.4], est: "en seco", fu: "etiqueta", nota: "Un plato normal son 60–80 g en seco (AESAN). Pesa una vez el vaso con el que lo midas." },
    m6344:  { n: "Hélices con vegetales", g: "hc", f: "diario", i: "plato", ud: ["plato normal", "platos normales", 70], p: [346, 13, 68, 1.5], est: "en seco", fu: "etiqueta", nota: "Un plato normal son 60–80 g en seco (AESAN)." },
    m6175:  { n: "Gnocchi de patata (pasta fresca)", g: "hc", f: "aveces", i: "bolsa", ud: ["paquete", "paquetes", 500], p: [174, 4.5, 37.6, 0.4], est: "tal cual", fu: "etiqueta", nota: "Medio paquete (250 g) es un plato: 435 kcal." },
    m86483: { n: "Tortitas de legumbres y arroz", g: "hc", f: "aveces", i: "bolsa", ud: ["paquetito", "paquetitos", 27.3], p: [366, 25, 55, 3.1], est: "tal cual", fu: "etiqueta", nota: "Cada paquetito: 100 kcal y 7 g de proteína." },

    // Verdura y ensalada
    m61261: { n: "Brócoli (congelado)", g: "verd", f: "diario", i: "plato", ud: ["plato", "platos", 200], p: [29, 3, 1.8, 0.4], est: "tal cual", fu: "etiqueta" },
    m69622: { n: "Floretas de brócoli para microondas", g: "verd", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 230], p: [46, 2.8, 6.6, 0.4], est: "tal cual", fu: "etiqueta" },
    m35781: { n: "Espinaca picada en porciones (congelada)", g: "verd", f: "diario", i: "plato", ud: ["plato", "platos", 200], p: [27, 2.9, 1.6, 0.4], est: "tal cual", fu: "etiqueta" },
    m61283: { n: "Judía verde plana (congelada)", g: "verd", f: "diario", i: "plato", ud: ["plato", "platos", 200], p: [31, 1.9, 4.2, 0.2], est: "tal cual", fu: "etiqueta" },
    m16313: { n: "Judías verdes planas (tarro)", g: "verd", f: "diario", i: "tarrina", ud: ["tarro", "tarros", 360], p: [17, 0.9, 3, 0], est: "escurrido", fu: "etiqueta" },
    m69423: { n: "Salteado de pimientos y cebolla", g: "verd", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 400], p: [37, 1, 6.9, 0.2], est: "tal cual", fu: "etiqueta" },
    m69463: { n: "Salteado de verduras para microondas", g: "verd", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 400], p: [37, 1.2, 6.6, 0.2], est: "tal cual", fu: "etiqueta", nota: "Calabacín, cebolla, pimiento, zanahoria y brócoli: 3–4 min en el microondas." },
    m69937: { n: "Tomate de ensalada", g: "verd", f: "diario", i: "pieza", ud: ["tomate", "tomates", 200], p: [20, 0.9, 3.5, 0.2], est: "tal cual", fu: "tablas" },
    m69990: { n: "Tomates cherry", g: "verd", f: "diario", i: "punado", ud: ["puñado", "puñados", 100], p: [20, 0.9, 3.5, 0.2], est: "tal cual", fu: "tablas", nota: "Unos 8–10 tomatitos." },
    m69669: { n: "Zanahorias", g: "verd", f: "diario", i: "pieza", ud: ["zanahoria", "zanahorias", 80], p: [37, 0.9, 7.5, 0.2], est: "pelada", fu: "tablas" },
    m69697: { n: "Ensalada de canónigos y rúcula", g: "verd", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 100], p: [26, 2.1, 2.4, 0.6], est: "tal cual", fu: "etiqueta" },
    m69757: { n: "Ensalada de brotes tiernos", g: "verd", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 100], p: [27, 2.6, 1.2, 0.9], est: "tal cual", fu: "etiqueta", nota: "Verdura de hoja: muy pocas calorías." },
    m69719: { n: "Canónigos", g: "verd", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 125], p: [14, 1.8, 0.7, 0.4], est: "tal cual", fu: "etiqueta", nota: "Verdura de hoja: muy pocas calorías." },
    m69753: { n: "Rúcula", g: "verd", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 50], p: [22, 2.7, 0.4, 0.7], est: "tal cual", fu: "etiqueta", nota: "Verdura de hoja: muy pocas calorías." },

    // Fruta
    m3824:  { n: "Banana", g: "fruta", f: "diario", i: "pieza", ud: ["banana", "bananas", 120], p: [94, 1.2, 20, 0.3], est: "pelada", fu: "tablas", nota: "Una pieza de unos 180 g deja unos 120 g sin piel." },
    m3028:  { n: "Manzana golden", g: "fruta", f: "diario", i: "pieza", ud: ["manzana", "manzanas", 180], p: [53, 0.3, 12, 0.2], est: "sin corazón", fu: "tablas" },
    m3119:  { n: "Pera conferencia", g: "fruta", f: "diario", i: "pieza", ud: ["pera", "peras", 180], p: [55, 0.4, 12.5, 0.1], est: "sin corazón", fu: "tablas" },
    m3050:  { n: "Mango", g: "fruta", f: "diario", i: "pieza", ud: ["mango", "mangos", 270], p: [60, 0.8, 15, 0.4], est: "pelado y sin hueso", fu: "tablas", nota: "Una pieza de unos 400 g deja unos 270 g de pulpa: medio mango es una ración." },
    m3024:  { n: "Piña natural en rodajas", g: "fruta", f: "diario", i: "pieza", ud: ["rodaja", "rodajas", 80], p: [50, 0.5, 11.5, 0.1], est: "tal cual", fu: "tablas", nota: "Peso de la rodaja aproximado." },
    m3238:  { n: "Mandarina", g: "fruta", f: "diario", i: "pieza", ud: ["mandarina", "mandarinas", 110], p: [44, 0.8, 9, 0.2], est: "pelada", fu: "tablas", nota: "También en malla. Una pieza de unos 150 g deja unos 110 g pelada." },
    m3485:  { n: "Naranja", g: "fruta", f: "diario", i: "pieza", ud: ["naranja", "naranjas", 150], p: [45, 0.9, 9, 0.2], est: "pelada", fu: "tablas", nota: "En malla de 3 o 5 kg. Peso pelada aproximado." },
    m14301: { n: "Fresa y plátano (congelados)", g: "fruta", f: "diario", i: "punado", ud: ["puñado", "puñados", 50], p: [54, 0.9, 11.1, 0.1], est: "tal cual", fu: "etiqueta", nota: "Puñado aproximado." },

    // Aceite, café y otros
    m16043: { n: "Tomate triturado natural", g: "extra", m: "v", f: "diario", i: "cuchara", ud: ["cucharada sopera", "cucharadas soperas", 15], p: [23, 1.1, 3.8, 0], est: "tal cual", fu: "etiqueta", nota: "Bote de 800 g (también de 400 g). La base de salsa con menos calorías: el aceite se añade aparte." },
    m17330: { n: "Tomate frito sin azúcares añadidos", g: "extra", m: "v", f: "diario", i: "cuchara", ud: ["cucharada sopera", "cucharadas soperas", 15], p: [65, 1.5, 6.5, 3.5], est: "tal cual", fu: "etiqueta" },
    m35343: { n: "Salsa de tomate Zero", g: "extra", m: "v", f: "aveces", i: "cuchara", ud: ["cucharada sopera", "cucharadas soperas", 15], p: [83, 1.7, 17.8, 0.5], est: "tal cual", fu: "etiqueta", nota: "Pese al nombre, tiene más calorías que el tomate frito sin azúcares y que el triturado." },
    m34024: { n: "Nueces naturales peladas", g: "extra", m: "g", f: "aveces", i: "punado", ud: ["puñado", "puñados", 25], p: [716, 17, 2.2, 69.6], est: "tal cual", fu: "etiqueta", nota: "Un puñado son 20–30 g (AESAN): unas 180 kcal de grasa de calidad. Varias veces por semana." },
    aove:   { n: "Aceite de oliva virgen extra", g: "extra", m: "g", f: "diario", i: "cuchara", ud: ["cucharada sopera", "cucharadas soperas", 9], p: [899, 0, 0, 99.9], est: "tal cual", fu: "tablas", nota: "Una cucharada sopera son unos 10 ml (9 g). La grasa de referencia de la dieta mediterránea." },
    m19940: { n: "Café en cápsula ristretto", g: "extra", f: "diario", i: "vaso", ud: ["cápsula", "cápsulas", 5.5], p: null, est: "tal cual", fu: "tablas", nota: "Solo, apenas tiene calorías: lo que suma es la leche o el azúcar que le pongas." }
  },

  // Medidas caseras de referencia (raciones de la AESAN, 2022). Para lo que no viene en unidades.
  medidas: [
    ["plato", "Plato de pasta o arroz", "60–80 g en seco"],
    ["plato", "Plato de legumbre", "50–60 g en seco"],
    ["filete", "Filete de carne", "100–125 g en crudo"],
    ["pez", "Filete de pescado", "125–150 g en crudo"],
    ["pieza", "Pieza de fruta mediana", "120–200 g"],
    ["pieza", "Patata", "150–200 g: una grande o dos pequeñas"],
    ["rebanada", "Pan", "40–60 g"],
    ["punado", "Puñado de frutos secos", "20–30 g"],
    ["cuchara", "Cucharada sopera de aceite", "unos 10 ml"],
    ["huevo", "Huevo mediano", "unos 50 g sin cáscara"]
  ],

  // Cambios que suman. de/a: ids de productos o texto libre. Nunca «prohibido»: lo ocasional se puede comer.
  cambios: [
    { de: "m5710", a: ["m2794", "m18018"], porque: "Para el bocadillo: pavo hecho en casa o una lata de atún dan más proteína por caloría y casi nada de sal añadida." },
    { de: "m56661", a: ["m2787"], porque: "Las tiras ya hechas son muy cómodas, pero son fiambre con sal. Unas pechugas a la plancha cortadas en tiras te sirven para varios días." },
    { de: "m51110", a: ["m52407", "m51230"], porque: "El queso rallado tiene 283 kcal por 100 g y mucha grasa saturada. Para la ensalada, unos dados de Burgos 0%; para gratinar, con un puñado pequeño basta." },
    { de: "m51230", a: ["m52409"], porque: "Media bola en la ensalada da el mismo gusto con la mitad de calorías, o una tarrinita de Burgos 0% con muchas menos." },
    { de: "m21151", a: ["m20908", "m22313", "m14301"], porque: "Los postres de sabores llevan azúcar añadido. El natural o un yogur con fruta te dejan elegir el dulzor." },
    { de: "m18436", a: ["m18210", "m13628"], porque: "La sardina ahumada lleva mucha sal. Las sardinillas o la caballa en lata dan el mismo omega-3 con mucha menos." },
    { de: "m19985", a: ["m20908", "m3824"], porque: "Las botellitas son prácticas para llevar. En casa, un postre natural con fruta da proteína parecida y eliges tú el dulzor." },
    { de: "m40339", a: ["m14961"], porque: "El pan integral tiene más del triple de fibra y sacia más: 82 kcal la rebanada frente a 117 el panecillo." },
    { de: "m35343", a: ["m16043", "m17330"], porque: "El tomate triturado tiene menos de un tercio de sus calorías (23 frente a 83 por 100 g), y el frito sin azúcares también tiene menos." },
    { de: "m6175", a: ["m26030", "m26029"], porque: "Si un día quieres un plato de hidratos con más proteína y fibra, medio tarro de legumbre." }
  ],

  // Para añadir a la lista: cosas que la mejorarían. Ninguna es obligatoria.
  sugeridos: []
};
