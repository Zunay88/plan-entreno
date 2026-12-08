/* CATÁLOGO COMÚN de alimentos: el mismo para todas las páginas. Aquí no va nada de ninguna persona.
   Origen: la cesta habitual de la tienda online de Mercadona, con los valores transcritos a mano de la foto de cada
   etiqueta (por 100 g o 100 ml). Lo fresco sin etiqueta lleva valores medios de tablas de composición («tablas»).
   Revisarlo cada 3 meses o cuando cambie un envase: cambiar «revisado» y la fecha de los productos tocados.

   productos[id] = { n: nombre, g: grupo, f: frecuencia, i: icono, ud: [singular, plural, gramos por unidad],
                     p: [kcal, proteína, hidratos, grasa] por 100 g (null si no se ha leído), est: estado del peso,
                     fu: "etiqueta" | "tablas", nota: opcional }
   - id: «m» + número del producto en la tienda (no cambiarlo: las páginas de cada persona lo usan). Sin número, un nombre.
   - f: "diario" | "aveces" | "ocasional", según las recomendaciones de la AESAN (2022). Nunca «prohibido».
   - Los gramos de ud son la unidad fácil de contar (rebanada, bolsita, lata, bolsa entera…). El plan de cada persona
     la pide en fracciones si hace falta (0.5 = ½ bolsa). Si la unidad es aproximada, lo dice la nota. */
window.CATALOGO = {
  revisado: "2026-12-08",
  fuente: "Etiquetas de la tienda online de Mercadona (fotos del envase), 08/12/2026. Lo fresco, valores medios de tablas de composición. Raciones y frecuencias: AESAN, 2022.",

  grupos: [
    ["prot", "Proteína: carne, pescado y huevo"],
    ["lac", "Lácteos y postres con proteína"],
    ["hc", "Pan, arroz, pasta y patata"],
    ["verd", "Verdura y cremas"],
    ["fruta", "Fruta"],
    ["extra", "Aceite, salsas y otros"]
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
    m5710:  { n: "Pechuga de pavo 92% en lonchas", g: "prot", f: "ocasional", i: "loncha", ud: ["loncha", "lonchas", 20], p: [89, 19.5, 1, 1.3], est: "tal cual", fu: "etiqueta", nota: "Carne procesada con 1,9 g de sal por 100 g. Peso de la loncha aproximado." },
    m86444: { n: "Lomo embuchado en lonchas", g: "prot", f: "ocasional", i: "loncha", ud: ["paquetito", "paquetitos", 37.5], p: [199, 38, 0.5, 5], est: "tal cual", fu: "etiqueta", nota: "Carne procesada con 3 g de sal por 100 g. Viene en 4 paquetitos de 37,5 g." },

    // Lácteos
    m20908: { n: "Postre lácteo natural +Proteínas (12 g)", g: "lac", f: "diario", i: "tarrina", ud: ["tarrina", "tarrinas", 120], p: [52, 10, 3.1, 0.3], est: "tal cual", fu: "etiqueta" },
    m21256: { n: "Postre lácteo natural +Proteínas, bote de 500 g", g: "lac", f: "diario", i: "tarrina", ud: ["bote", "botes", 500], p: [52, 10, 3.1, 0.3], est: "tal cual", fu: "etiqueta" },
    m51071: { n: "Queso fresco batido 0%", g: "lac", f: "diario", i: "tarrina", ud: ["tarrina", "tarrinas", 500], p: [46, 8, 3.5, 0.3], est: "tal cual", fu: "etiqueta" },
    m21358: { n: "Yogur griego natural ligero 2%", g: "lac", f: "diario", i: "tarrina", ud: ["ración de 125 g", "raciones de 125 g", 125], p: [60, 5.8, 4.7, 2], est: "tal cual", fu: "etiqueta", nota: "Bote de 1 kg: 125 g son la medida de un yogur normal." },
    m20029: { n: "Kéfir natural sabor suave", g: "lac", f: "diario", i: "vaso", ud: ["vaso", "vasos", 200], p: [74, 3.9, 5.1, 4.2], est: "tal cual", fu: "etiqueta" },
    m10381: { n: "Leche semidesnatada", g: "lac", f: "diario", i: "vaso", ud: ["vaso", "vasos", 250], p: [46, 3.2, 4.7, 1.6], est: "tal cual", fu: "tablas" },
    m12753: { n: "Bebida láctea fresa y plátano +Proteínas", g: "lac", f: "aveces", i: "vaso", ud: ["vaso", "vasos", 250], p: [48, 7, 4.2, 0.4], est: "tal cual", fu: "etiqueta", nota: "Un vaso de 250 g da 17,4 g de proteína. Lleva edulcorante." },
    m21151: { n: "Postre lácteo mango y maracuyá +Proteínas", g: "lac", f: "aveces", i: "tarrina", ud: ["tarrina", "tarrinas", 120], p: [56, 8.3, 5.8, 0.3], est: "tal cual", fu: "etiqueta", nota: "Lleva azúcar añadido además de edulcorante." },
    m52855: { n: "Postre lácteo sabor coco +Proteínas", g: "lac", f: "aveces", i: "tarrina", ud: ["tarrina", "tarrinas", 120], p: [61, 8.3, 5.7, 0.5], est: "tal cual", fu: "etiqueta", nota: "Lleva azúcar añadido además de edulcorante." },
    m21073: { n: "Postre lácteo con arándanos +Proteínas", g: "lac", f: "aveces", i: "tarrina", ud: ["tarrina", "tarrinas", 120], p: [53, 8.3, 5, 0.3], est: "tal cual", fu: "etiqueta", nota: "Lleva azúcar añadido además de edulcorante." },
    m20996: { n: "Postre lácteo con fresa +Proteínas", g: "lac", f: "aveces", i: "tarrina", ud: ["tarrina", "tarrinas", 120], p: [53, 8.3, 5, 0.3], est: "tal cual", fu: "etiqueta", nota: "Lleva azúcar añadido además de edulcorante." },
    m21061: { n: "Natillas de chocolate +Proteínas", g: "lac", f: "aveces", i: "tarrina", ud: ["tarrina", "tarrinas", 120], p: [81, 8.4, 8.7, 1.1], est: "tal cual", fu: "etiqueta", nota: "8 g de azúcares por tarrina." },
    m51230: { n: "Mozzarella fresca «light»", g: "lac", f: "aveces", i: "huevo", ud: ["bola", "bolas", 125], p: [153, 17, 1, 9], est: "escurrido", fu: "etiqueta", nota: "«Light» solo frente a la normal: una bola son 191 kcal y 7,5 g de grasa saturada." },
    m50546: { n: "Queso en lonchas cremoso «light»", g: "lac", f: "aveces", i: "loncha", ud: ["loncha", "lonchas", 25], p: [267, 27, 1.6, 17], est: "tal cual", fu: "etiqueta", nota: "«Light» solo frente al normal: 67 kcal por loncha, la mitad de su grasa es saturada." },

    // Pan, arroz, pasta y patata
    m14961: { n: "Pan de molde de espelta 100% integral", g: "hc", f: "diario", i: "rebanada", ud: ["rebanada", "rebanadas", 34], p: [240, 12, 35, 4.1], est: "tal cual", fu: "etiqueta" },
    m82302: { n: "Pan de molde con 55% de centeno", g: "hc", f: "diario", i: "rebanada", ud: ["rebanada", "rebanadas", 45], p: [265, 10, 35, 7.8], est: "tal cual", fu: "etiqueta", nota: "Su rebanada pesa más que la de espelta: 119 kcal frente a 82." },
    m80942: { n: "Tortillas de trigo integrales", g: "hc", f: "diario", i: "rebanada", ud: ["tortilla", "tortillas", 36], p: [270, 9.3, 41, 5.8], est: "tal cual", fu: "etiqueta", nota: "Kcal calculadas a partir de la etiqueta." },
    m61302: { n: "Arroz para microondas (bolsitas)", g: "hc", f: "diario", i: "bolsa", ud: ["bolsita", "bolsitas", 167], p: [126, 2.7, 28, 0.3], est: "cocido", fu: "etiqueta" },
    m12756: { n: "Arroz con verduras para microondas (bolsitas)", g: "hc", f: "diario", i: "bolsa", ud: ["bolsita", "bolsitas", 200], p: [101, 2.8, 21, 0.4], est: "cocido", fu: "etiqueta" },
    m35777: { n: "Macarrón integral", g: "hc", f: "diario", i: "plato", ud: ["plato normal", "platos normales", 70], p: [345, 13.5, 62, 2.4], est: "en seco", fu: "etiqueta", nota: "Un plato normal son 60–80 g en seco (AESAN). Pesa una vez el vaso con el que lo midas." },
    m69484: { n: "Patatas para microondas", g: "hc", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 400], p: [70, 1.7, 15.7, 0.1], est: "tal cual", fu: "etiqueta" },
    m69465: { n: "Batatas para microondas", g: "hc", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 400], p: [86, 1.6, 20, 0.1], est: "tal cual", fu: "tablas" },

    // Verdura y cremas
    m61261: { n: "Brócoli (congelado)", g: "verd", f: "diario", i: "plato", ud: ["plato", "platos", 200], p: [29, 3, 1.8, 0.4], est: "tal cual", fu: "etiqueta" },
    m61034: { n: "Parrillada de verduras con batata (congelada)", g: "verd", f: "diario", i: "plato", ud: ["bolsa", "bolsas", 400], p: [55, 2.2, 10, 0], est: "tal cual", fu: "etiqueta" },
    m11617: { n: "Wok de verduras (congelado)", g: "verd", f: "diario", i: "plato", ud: ["bolsa", "bolsas", 450], p: [59, 2.5, 5.3, 2.5], est: "tal cual", fu: "etiqueta" },
    m35653: { n: "Pisto de verduras (congelado)", g: "verd", f: "diario", i: "plato", ud: ["bolsa", "bolsas", 450], p: [60, 1.7, 7.2, 2.2], est: "tal cual", fu: "etiqueta" },
    m61065: { n: "Salteado de verduras (congelado)", g: "verd", f: "diario", i: "plato", ud: ["bolsa", "bolsas", 600], p: null, est: "tal cual", fu: "etiqueta", nota: "Etiqueta pendiente de leer." },
    m69463: { n: "Salteado de verduras para microondas", g: "verd", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 400], p: null, est: "tal cual", fu: "etiqueta", nota: "Unas 37 kcal por 100 g; el resto de la etiqueta, pendiente." },
    m69697: { n: "Ensalada de canónigos y rúcula", g: "verd", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 100], p: [26, 2.1, 2.4, 0.6], est: "tal cual", fu: "etiqueta" },
    m69719: { n: "Canónigos lavados", g: "verd", f: "diario", i: "bolsa", ud: ["bolsa", "bolsas", 125], p: null, est: "tal cual", fu: "etiqueta", nota: "Verdura de hoja: muy pocas calorías. Etiqueta pendiente de leer." },
    m69669: { n: "Zanahorias", g: "verd", f: "diario", i: "pieza", ud: ["zanahoria", "zanahorias", 80], p: [37, 0.9, 7.5, 0.2], est: "pelada", fu: "tablas" },
    m8448:  { n: "Crema de pollo con verduras (brik)", g: "verd", f: "aveces", i: "brik", ud: ["vaso", "vasos", 250], p: [47, 1, 4, 2.6], est: "tal cual", fu: "etiqueta", nota: "2,5 g de sal por vaso: casi la mitad de lo recomendado al día." },
    m13499: { n: "Crema de calabaza (brik)", g: "verd", f: "aveces", i: "brik", ud: ["vaso", "vasos", 250], p: [36, 0.7, 4.9, 1.3], est: "tal cual", fu: "etiqueta", nota: "1,8 g de sal por vaso." },
    m60308: { n: "Crema de verduras (brik)", g: "verd", f: "aveces", i: "brik", ud: ["vaso", "vasos", 250], p: [33, 0.4, 4.9, 1.3], est: "tal cual", fu: "etiqueta", nota: "1,7 g de sal por vaso." },

    // Fruta
    m3824:  { n: "Banana", g: "fruta", f: "diario", i: "pieza", ud: ["banana", "bananas", 120], p: [94, 1.2, 20, 0.3], est: "pelada", fu: "tablas", nota: "Una pieza de unos 180 g deja unos 120 g sin piel." },
    m3028:  { n: "Manzana golden", g: "fruta", f: "diario", i: "pieza", ud: ["manzana", "manzanas", 180], p: [53, 0.3, 12, 0.2], est: "sin corazón", fu: "tablas" },
    m3024:  { n: "Piña natural en rodajas", g: "fruta", f: "diario", i: "pieza", ud: ["rodaja", "rodajas", 80], p: [50, 0.5, 11.5, 0.1], est: "tal cual", fu: "tablas", nota: "Peso de la rodaja aproximado." },
    m61093: { n: "Arándanos (congelados)", g: "fruta", f: "diario", i: "punado", ud: ["puñado", "puñados", 50], p: [52, 0.7, 11, 0], est: "tal cual", fu: "etiqueta", nota: "Puñado aproximado." },
    m14301: { n: "Fresa y plátano (congelados)", g: "fruta", f: "diario", i: "punado", ud: ["puñado", "puñados", 50], p: [54, 0.9, 11.1, 0.1], est: "tal cual", fu: "etiqueta", nota: "Puñado aproximado." },

    // Aceite, salsas y otros
    aove:   { n: "Aceite de oliva virgen extra", g: "extra", f: "diario", i: "cuchara", ud: ["cucharada sopera", "cucharadas soperas", 9], p: [899, 0, 0, 99.9], est: "tal cual", fu: "tablas", nota: "Una cucharada sopera son unos 10 ml (9 g). La grasa de referencia de la dieta mediterránea." },
    m17330: { n: "Tomate frito sin azúcares añadidos", g: "extra", f: "diario", i: "cuchara", ud: ["cucharada sopera", "cucharadas soperas", 15], p: [65, 1.5, 6.5, 3.5], est: "tal cual", fu: "etiqueta" },
    m35343: { n: "Salsa de tomate Zero", g: "extra", f: "aveces", i: "cuchara", ud: ["cucharada sopera", "cucharadas soperas", 15], p: [83, 1.7, 17.8, 0.5], est: "tal cual", fu: "etiqueta", nota: "Tiene más calorías que el tomate frito sin azúcares de la lista." },
    m19820: { n: "Edulcorante líquido de stevia", g: "extra", f: "aveces", i: "botella", ud: ["dosis de 15 gotas", "dosis de 15 gotas", 1], p: [0, 0, 0, 0], est: "tal cual", fu: "etiqueta", nota: "15 gotas endulzan como 6 g de azúcar." }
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
    { de: "m86444", a: ["m2787", "m18018"], porque: "La misma proteína con mucha menos sal y sin ser carne procesada. Haz unas pechugas a la plancha y córtalas en tiras para varios días." },
    { de: "m5710", a: ["m2794", "m18018"], porque: "Para el bocadillo: pavo hecho en casa o una lata de atún dan más proteína por caloría y casi nada de sal añadida." },
    { de: "m50546", a: ["m51071"], porque: "Una loncha de queso son 67 kcal y casi la mitad de su grasa es saturada. Si te apetece, una loncha en vez de dos." },
    { de: "m51230", a: ["m51071"], porque: "Media bola en la ensalada da el mismo gusto con la mitad de calorías." },
    { de: "m21061", a: ["m20908", "m61093"], porque: "El postre natural con un puñado de arándanos tiene más proteína y menos azúcar que las natillas." },
    { de: "m21151", a: ["m20908", "m14301"], porque: "Los postres de sabores llevan azúcar añadido. El natural con fruta te deja elegir el dulzor." },
    { de: "m35343", a: ["m17330"], porque: "El tomate frito sin azúcares de la lista tiene menos calorías (65 frente a 83 por 100 g)." },
    { de: "m8448", a: ["m61261", "aove"], porque: "Las verduras congeladas al microondas con un hilo de aceite dan más fibra y mucha menos sal que la crema de brik." }
  ],

  // Para añadir a la cesta: faltan grupos que la AESAN recomienda a diario o varias veces por semana.
  sugeridos: [
    ["Garbanzos o lentejas cocidos en bote", "La lista no tiene legumbres y la AESAN recomienda al menos 4 raciones por semana. Lávalos antes y tendrás proteína y fibra en 2 minutos."],
    ["Nueces naturales", "Un puñado (20–30 g) varias veces por semana: grasa de calidad sin cocinar nada."],
    ["Sardinas o caballa en lata", "Pescado azul tan cómodo como el atún, con más omega-3."],
    ["Copos de avena", "Un hidrato fácil de medir a cucharadas para el desayuno."],
    ["Tomate triturado natural", "Base de salsa con muy pocas calorías: se le añade el aceite que toque."],
    ["Fruta fresca de temporada", "Variar la fruta (naranjas y mandarinas en invierno) cuenta para las 2–3 piezas al día."]
  ]
};
