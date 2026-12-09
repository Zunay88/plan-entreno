/* Datos del plan de esta persona. Solo el plan: nunca peso, medidas ni datos de salud.
   Los textos admiten <b> y <small>. Los registros que apunta la persona se guardan en su navegador. */
// El batido postentreno es el mismo cada día del menú semanal (comida.semana).
var batidoBascula = ["Al terminar de entrenar · Batido", "~315 kcal", [["p", "1 cacito de whey (30 g)"], ["c", "1 plátano (120 g)"], ["p", "200 ml de leche semidesnatada"], ["", "la creatina"]]];
var batidoUnidades = { comida: "Batido", hora: "Al terminar de entrenar", items: [[1, "hsn_evowhey"], [1, "m3824"], [0.8, "m10382"]],
  nota: "200 ml de leche (un vaso no muy lleno) y la creatina. El kéfir va ahora de postre en la comida." };
window.PLAN = {
  // Nombres con los que se guardan sus registros en el navegador. No cambiarlos: se perderían los datos.
  claves: {peso: "plan-registro-v1", cargas: "plan-cargas-v1"},
  titulo: "Mi plan",
  subtitulo: "Recomposición con prioridad a perder grasa · desde el 7 de diciembre de 2026 · primera revisión el 28 de diciembre",

  resumen: {
    kpis: [["~1.800 kcal", "al día"], ["130 g", "de proteína al día"], ["4 + 2", "días de pesas + CrossFit"], ["−0,5 kg", "por semana, aprox."]],
    semana: [["Lun", "Torso A", "t"], ["Mar", "CrossFit", "x"], ["Mié", "Pierna A", "t"], ["Jue", "CrossFit", "x"],
             ["Vie", "Torso B", "t"], ["Sáb", "Pierna B", "t"], ["Dom", "Descanso", ""]],
    dia: [["15:15", "Comida (también te sirve de comida antes de entrenar)"], ["17:00-18:30", "Entreno + 20-30 min de cinta inclinada"],
          ["Al terminar", "Batido de proteína con leche y plátano"], ["21:30", "Cena"], ["00:00", "A dormir (intenta llegar a 7-8 h)"]],
    tipDia: "Entrena al principio de tu franja (17:00): así cenas tranquila a las 21:30, el batido no se junta con la cena y tienes margen si un día se complica.",
    bloques: [
      {titulo: "Qué esperar hasta marzo",
       texto: "Con constancia, entre <b>5 y 8 kg menos</b> y <b>5-10 cm menos de cintura</b>, levantando cada vez más peso. Es un cambio muy visible, pero no una meta final: lo importante es que se convierta en hábito.",
       lista: ["La primera semana bajarás más rápido, sobre todo por agua. Es normal y luego se estabiliza.",
               "Antes de la regla puedes retener líquidos y pesar 1-2 kg más. Compara siempre con la misma fase del ciclo.",
               "En Navidad, los días de fiesta come con normalidad y vuelve al plan al día siguiente, sin compensar."]},
      {titulo: "Avisos de salud",
       lista: ["Te conviene una <b>analítica rutinaria</b> con tu médico de cabecera (glucosa y colesterol), para tener una referencia.",
               "Si notas dolor en una articulación (no agujetas), mareo, dolor en el pecho o palpitaciones, para y avísanos.",
               "Si se te retrasa o se te corta la regla, estás muy cansada todo el día o rindes cada vez peor, avísanos: habría que subir la comida."]}
    ]
  },

  entreno: {
    intro: ["<b>RIR</b> = repeticiones que te quedan en reserva. RIR 2 significa terminar la serie cuando aún podrías hacer 2 más con buena técnica.",
            "<b>Primera semana:</b> todo a RIR 3-4 para aprender la técnica y ajustar pesos.",
            "<b>Cuándo subir peso:</b> cuando hagas todas las series en el número más alto del rango (por ejemplo, 3 × 12), sube lo mínimo (2,5-5 kg en torso, 5-10 kg en prensa o sentadilla) y vuelve a empezar desde abajo del rango.",
            "Baja el peso siempre controlando (2-3 segundos). No lo dejes caer.",
            "Calienta 5 min y haz 1-2 series ligeras del primer ejercicio."],
    // id: identificador del ejercicio para el registro (mismo id en dos días = mismo historial).
    // s: series; min/max: rango de reps; st: texto de series si no es un número simple.
    dias: [
      {id: "ta", nombre: "Lun · Torso A", ej: [
        {id: "press_pecho", n: "Press de pecho en máquina", s: 3, min: 8, max: 12, rir: "2-3", d: "2 min", notas: "Escápulas atrás, bajar en 2-3 s"},
        {id: "jalon_prono", n: "Jalón al pecho prono", s: 3, min: 8, max: 12, rir: "2-3", d: "2 min", notas: "Barra a la clavícula, sin balanceo. Empieza con 32 kg"},
        {id: "press_militar", n: "Press militar en máquina", s: 2, min: 8, max: 12, rir: "2-3", d: "2 min", notas: "Abdomen firme, sin arquear la espalda. Empieza con 18 kg"},
        {id: "remo_maquina", n: "Remo en máquina con apoyo de pecho", s: 3, min: 10, max: 12, rir: "2", d: "1,5-2 min", notas: "Codos hacia la cadera, pausa de 1 s"},
        {id: "laterales", n: "Elevaciones laterales (polea o máquina)", s: 2, min: 12, max: 15, rir: "1-2", d: "1 min", notas: "Subir hasta la altura del hombro"},
        {id: "curl_polea", n: "Curl en polea", s: 2, min: 12, max: 15, rir: "1-2", d: "—", notas: "Superserie con el siguiente: uno detrás de otro, sin descanso. Codos quietos"},
        {id: "triceps_polea", n: "Extensión de tríceps en polea", s: 2, min: 12, max: 15, rir: "1-2", d: "1 min", notas: "Descansa al terminar la pareja. Codos quietos"}]},
      {id: "pa", nombre: "Mié · Pierna A", tip: "Mañana tienes CrossFit: deja siempre 2-3 repeticiones en reserva y, si llegas con las piernas muy cargadas, baja el peso en los ejercicios de pierna de la clase.", ej: [
        {id: "prensa", n: "Prensa inclinada", s: 3, min: 8, max: 12, rir: "2-3", d: "2-3 min", notas: "La zona lumbar no se despega del respaldo. Empieza con 75 kg"},
        {id: "hip_thrust", n: "Hip thrust (máquina o Smith)", s: 3, min: 8, max: 12, rir: "2", d: "2 min", notas: "Mentón al pecho, pausa de 1 s arriba"},
        {id: "femoral_sentado", n: "Curl femoral sentado", s: 3, min: 10, max: 12, rir: "1-2", d: "1,5 min", notas: "Bajada controlada"},
        {id: "extension_cuadriceps", n: "Extensión de cuádriceps", s: 2, min: 12, max: 15, rir: "1-2", d: "1 min", notas: "Pausa arriba"},
        {id: "abduccion", n: "Abducción de cadera en máquina", s: 2, min: 15, max: 20, rir: "1-2", d: "1 min", notas: "Tronco algo inclinado hacia delante"}]},
      {id: "tb", nombre: "Vie · Torso B", ej: [
        {id: "remo_polea", n: "Remo sentado en polea, agarre neutro", s: 3, min: 8, max: 12, rir: "2-3", d: "2 min", notas: "Pecho alto, sin tirar con la zona lumbar"},
        {id: "press_inclinado", n: "Press inclinado (máquina o mancuernas)", s: 3, min: 8, max: 12, rir: "2-3", d: "2 min", notas: "Banco a 30°, bajada en 2-3 s. En mancuernas, apunta el peso de una"},
        {id: "jalon_neutro", n: "Jalón con agarre neutro o supino", s: 3, min: 10, max: 12, rir: "2", d: "1,5-2 min", notas: "Estirar del todo arriba"},
        {id: "pec_deck", n: "Aperturas en contractor (pec deck)", s: 2, min: 12, max: 15, rir: "1-2", d: "1 min", notas: "Codos algo flexionados"},
        {id: "face_pull", n: "Face pull en polea", s: 2, min: 12, max: 15, rir: "1-2", d: "1 min", notas: "Tirar hacia la frente con los codos altos"},
        {id: "laterales", n: "Elevaciones laterales", s: 2, min: 12, max: 15, rir: "1-2", d: "1 min", notas: "Igual que el lunes"}]},
      {id: "pb", nombre: "Sáb · Pierna B", ej: [
        {id: "sentadilla", n: "Sentadilla hack o en Smith", s: 3, min: 8, max: 12, rir: "2-3", d: "2-3 min", notas: "Las rodillas siguen la punta del pie"},
        {id: "rumano", n: "Peso muerto rumano con mancuernas", s: 3, min: 8, max: 12, rir: "2-3", d: "2 min", notas: "Cadera atrás, espalda neutra, baja hasta notar el femoral. Apunta el peso de una mancuerna"},
        {id: "zancada", n: "Zancada atrás o búlgara en Smith", s: 2, st: "2 por pierna", min: 10, max: 12, rir: "2", d: "1,5 min", notas: "Torso algo inclinado para trabajar más el glúteo. Apunta las reps de una pierna"},
        {id: "femoral_tumbado", n: "Curl femoral tumbado", s: 2, min: 10, max: 15, rir: "1-2", d: "1 min", notas: "Sin levantar la cadera"},
        {id: "gemelos", n: "Elevación de gemelos en máquina", s: 2, min: 12, max: 15, rir: "1-2", d: "1 min", notas: "Pausa de 1-2 s abajo"}]}
    ],
    extra: {titulo: "Cinta y pasos", lista: [
      "<b>Cinta inclinada después de las pesas:</b> 20-30 min a un ritmo en el que puedas hablar. Los días de CrossFit, solo si no acabas muy cansada.",
      "<b>Pasos:</b> mira cuántos haces de media y súmale 1.000 al día cada 1-2 semanas hasta llegar a 8.000-10.000. Con trabajo de oficina es lo que más ayuda a gastar."]}
  },

  comida: {
    // [nombre, gramos, kcal, % de la barra, color]. Nunca g/kg ni el peso: junto a los gramos revelan el peso corporal.
    macros: [["Proteína", "130 g", 520, 29, "p"], ["Carbohidratos", "185 g", 740, 41, "c"], ["Grasa", "60 g", 540, 30, "g"]],
    total: "~1.800",
    notaMacros: "Lo que más importa es llegar a la <b>proteína</b> y no pasarte de las calorías. No hace falta clavar los números cada día: mira la media de la semana.",
    pesos: "Todos los pesos son <b>en crudo</b>, salvo que se diga otra cosa.",
    comidas: [
      ["15:15 · Comida", "~830 kcal", [["c", "60 g de arroz"], ["p", "180 g de pechuga de pollo"], ["v", "250 g de verdura"], ["g", "15 g de aceite de oliva (1½ cucharadas)"], ["c", "1 manzana (150 g)"], ["p", "de postre, 1 vaso de kéfir natural (200 ml)"]]],
      ["Al terminar de entrenar · Batido", "~320 kcal", [["p", "1 cazo de whey (30 g)"], ["p", "200 ml de leche semidesnatada"], ["c", "1 plátano (120 g)"], ["", "<small>Sin batido: 250 g de skyr o yogur proteico + 1 plátano + 10 g de nueces.</small>"]]],
      ["21:30 · Cena", "~685 kcal", [["p", "125 g de salmón"], ["c", "220 g de patata"], ["v", "200 g de verdura"], ["g", "10 g de aceite de oliva"], ["p", "de postre, 250 g de queso fresco batido 0 %"]]]],
    tipComida: "Tu whey de HSN (Evowhey) da unos 22 g de proteína por cacito de 30 g: con la leche y el plátano, el batido aporta unos 30 g. La creatina puedes echarla en el mismo batido; da igual la hora, lo que importa es tomarla todos los días. Con <b>medio dosificador</b> (unos 3,4 g) basta: el entero (unos 6,8 g) no da más resultado, aunque tampoco hace daño, y el bote te dura la mitad.",
    // Día tipo en unidades (Comida › Sin pesar): [unidades, id de comun/catalogo.js]. Total ~1.830 kcal y ~136 g de proteína.
    sinPesar: [
      { comida: "Comida", hora: "15:15", items: [[2, "m2787"], [1, "m61302"], [0.5, "m69463"], [1.5, "aove"], [1, "m3028"], [1, "m20029"]],
        nota: "Pollo a la plancha con el arroz y el salteado de microondas: listo en 15 min. Si haces pasta, 1 plato normal en lugar de la bolsita. De postre, el vaso de kéfir." },
      batidoUnidades,
      { comida: "Cena", hora: "21:30", items: [[1, "m13628"], [1.5, "m69166"], [1, "m61261"], [1, "aove"], [0.5, "m51071"]],
        nota: "Patata y media, en dados en la freidora de aire (unos 20 min), con la cucharada de aceite. Pescado azul (caballa, sardinillas o salmón) <b>al menos 3 cenas por semana</b>: ponle días fijos, por ejemplo lunes, miércoles y viernes, para no depender de acordarte. Los demás días, 1 filete de merluza y 1 cucharada más de aceite. De postre, la media tarrina de queso batido." }
    ],
    // Menú de lunes a viernes (fila de días en Comida; se abre en el de hoy). Sábado y domingo: el día tipo de arriba.
    // comidas: como «comidas» (con báscula, en crudo); sinPesar: como «sinPesar». Cada día, ~1.720-1.840 kcal y
    // ~128-151 g de proteína con el batido de leche y el kéfir de la comida (desde el 9-12-2026). Viernes: menos aceite por el alcohol.
    semana: {
      lun: {
        comidas: [
          ["15:15 · Comida", "~795 kcal", [["c", "70 g de macarrones integrales (en seco)"], ["p", "2 latas de atún al natural"], ["v", "4 cucharadas de tomate triturado"], ["g", "2 cucharadas de aceite de oliva (18 g)"], ["v", "50 g de brotes tiernos"], ["c", "2 mandarinas"], ["p", "1 vaso de kéfir natural (200 ml)"]]],
          batidoBascula,
          ["21:30 · Cena", "~690 kcal", [["p", "1 lata de caballa en aceite, escurrida (85 g)"], ["c", "300 g de batata pelada"], ["v", "200 g de judía verde"], ["g", "1 cucharada de aceite (9 g)"], ["p", "250 g de queso fresco batido 0 %"]]]],
        nota: "Pescado azul. La batata, en dados en la freidora de aire (unos 20 min a 200 °C).",
        sinPesar: [
          { comida: "Comida", hora: "15:15", items: [[1, "m35777"], [2, "m18018"], [4, "m16043"], [2, "aove"], [0.5, "m69757"], [2, "m3238"], [1, "m20029"]],
            nota: "Macarrones con atún y tomate: cuece la pasta y mézclalo todo en la sartén. Los brotes, en ensalada. De postre, el kéfir." },
          batidoUnidades,
          { comida: "Cena", hora: "21:30", items: [[1, "m13628"], [1, "m69239"], [1, "m61283"], [1, "aove"], [0.5, "m51071"]],
            nota: "Pescado azul. La batata, en dados en la freidora de aire (unos 20 min)." }]
      },
      mar: {
        comidas: [
          ["15:15 · Comida", "~785 kcal", [["c", "200 g de lenteja cocida de bote, lavada (½ tarro)"], ["p", "100 g de pechuga de pollo"], ["v", "200 g de pimiento y cebolla"], ["g", "1½ cucharadas de aceite (14 g)"], ["c", "34 g de pan de espelta (1 rebanada)"], ["c", "1 naranja"], ["p", "1 vaso de kéfir natural (200 ml)"]]],
          batidoBascula,
          ["21:30 · Cena", "~720 kcal", [["p", "Tortilla de 2 huevos y 4 claras (130 ml)"], ["v", "200 g de espinacas"], ["c", "350 g de patata"], ["v", "1 tomate"], ["g", "1 cucharada de aceite (9 g)"], ["p", "1 postre lácteo natural +Proteínas"]]]],
        nota: "Las lentejas, en la cazuela con el pollo en dados y el pimiento: 15 min. Las patatas, en la freidora de aire.",
        sinPesar: [
          { comida: "Comida", hora: "15:15", items: [[0.5, "m26030"], [1, "m2787"], [0.5, "m69423"], [1.5, "aove"], [1, "m14961"], [1, "m3485"], [1, "m20029"]],
            nota: "Lentejas en la cazuela con el pollo en dados y el pimiento y la cebolla: 15 min. De postre, el kéfir." },
          batidoUnidades,
          { comida: "Cena", hora: "21:30", items: [[2, "m30167"], [4, "m31312"], [1, "m35781"], [2, "m69166"], [1, "m69937"], [1, "aove"], [1, "m20908"]],
            nota: "Tortilla de espinacas a la sartén. Las patatas, en dados en la freidora de aire." }]
      },
      mie: {
        comidas: [
          ["15:15 · Comida", "~845 kcal", [["p", "200 g de pechuga de pavo"], ["c", "1 bolsita de arroz de microondas (167 g cocido; o 60 g en crudo)"], ["v", "200 g de brócoli"], ["g", "1½ cucharadas de aceite (14 g)"], ["c", "1 manzana"], ["p", "1 vaso de kéfir natural (200 ml)"]]],
          batidoBascula,
          ["21:30 · Cena", "~635 kcal", [["p", "2 latas de sardinillas, escurridas (130 g)"], ["c", "68 g de pan de espelta tostado (2 rebanadas)"], ["v", "1 tomate"], ["v", "50 g de canónigos y rúcula"], ["p", "62 g de queso de Burgos 0 % (1 tarrinita)"], ["c", "1 pera"]]]],
        nota: "Pescado azul: las sardinillas, sobre el pan tostado con tomate. Las sardinillas ya traen su aceite: no hace falta añadir.",
        sinPesar: [
          { comida: "Comida", hora: "15:15", items: [[2, "m2794"], [1, "m61302"], [1, "m61261"], [1.5, "aove"], [1, "m3028"], [1, "m20029"]],
            nota: "Pavo a la plancha con el arroz y el brócoli de microondas: 15 min. De postre, el kéfir." },
          batidoUnidades,
          { comida: "Cena", hora: "21:30", items: [[2, "m18214"], [2, "m14961"], [1, "m69937"], [0.5, "m69697"], [1, "m52409"], [1, "m3119"]],
            nota: "Pescado azul: tostadas con tomate y sardinillas, y ensalada con el Burgos en dados." }]
      },
      jue: {
        comidas: [
          ["15:15 · Comida", "~800 kcal", [["c", "2 tortillas de trigo integrales"], ["p", "150 g de relleno de fajitas"], ["p", "100 g de pechuga de pollo"], ["v", "100 g de pimiento y cebolla"], ["g", "1 cucharada de aceite (9 g)"], ["p", "125 g de yogur griego ligero"], ["c", "1 mandarina"], ["p", "1 vaso de kéfir natural (200 ml)"]]],
          batidoBascula,
          ["21:30 · Cena", "~695 kcal", [["p", "180 g de merluza"], ["c", "260 g de patata"], ["v", "200 g de judía verde"], ["g", "2 cucharadas de aceite (18 g)"], ["p", "250 g de queso fresco batido 0 %"]]]],
        nota: "Fajitas: todo a la sartén y a la tortilla. La merluza, a la sartén o en la freidora de aire (10-12 min).",
        sinPesar: [
          { comida: "Comida", hora: "15:15", items: [[2, "m80942"], [0.5, "m86820"], [1, "m2787"], [0.25, "m69423"], [1, "aove"], [1, "m21358"], [1, "m3238"], [1, "m20029"]],
            nota: "Fajitas: el relleno, el pollo en tiras y el pimiento a la sartén, y a la tortilla. De postre, el yogur griego y el kéfir." },
          batidoUnidades,
          { comida: "Cena", hora: "21:30", items: [[1.5, "m62228"], [1.5, "m69166"], [1, "m61283"], [2, "aove"], [0.5, "m51071"]],
            nota: "La merluza, a la sartén o en la freidora de aire (10-12 min). Las patatas, también en la freidora." }]
      },
      vie: {
        comidas: [
          ["15:15 · Comida", "~900 kcal", [["c", "200 g de garbanzo cocido de bote, lavado (½ tarro)"], ["p", "2 huevos y 3 claras (100 ml)"], ["v", "200 g de espinacas"], ["g", "1 cucharada de aceite (9 g)"], ["c", "68 g de pan de espelta (2 rebanadas)"], ["c", "½ mango"], ["p", "1 vaso de kéfir natural (200 ml)"]]],
          batidoBascula,
          ["21:30 · Cena", "~575 kcal", [["p", "125 g de salmón fresco, sin aceite: suelta su grasa (o 1 lata de caballa y 1 cucharada de aceite)"], ["c", "175 g de patata (la mitad de lo normal: noche de copas)"], ["v", "200 g de brócoli"], ["p", "250 g de queso fresco batido 0 %"]]]],
        nota: "Pescado azul. La cena lleva menos patata para dejar sitio a unas 2 consumiciones.",
        sinPesar: [
          { comida: "Comida", hora: "15:15", items: [[0.5, "m26029"], [2, "m30167"], [3, "m31312"], [1, "m35781"], [1, "aove"], [2, "m14961"], [0.5, "m3050"], [1, "m20029"]],
            nota: "Garbanzos salteados con las espinacas y el huevo revuelto: 10 min en la sartén. De postre, el kéfir." },
          batidoUnidades,
          { comida: "Cena", hora: "21:30", items: [[1, "m13628"], [1, "m69166"], [1, "m61261"], [1, "aove"], [0.5, "m51071"]],
            nota: "Pescado azul: caballa, o 125 g de salmón fresco a la plancha sin aceite (y sin la cucharada). La mitad de patata de lo normal: noche de copas." }]
      }
    },
    equivalencias: [
      ["Proteína (~25 g)", "p", ["110 g de pollo o pavo crudo = 120 g de ternera magra = 150 g de merluza o bacalao",
        "= 2 latas de atún al natural = 250 g de skyr = 300 g de queso fresco batido 0 % = 1 cazo de whey",
        "125 g de salmón o 3 huevos también valen, pero llevan más grasa: ese día quita 1,5 cucharadas de aceite."]],
      ["Carbohidrato (~40 g)", "c", ["50 g de arroz o pasta en crudo (≈140 g cocido) = 240 g de patata = 90 g de pan integral",
        "= 65 g de copos de avena = 250 g de legumbre de bote (aporta además ~20 g de proteína) = 2 piezas de fruta"]],
      ["Grasa (~10 g)", "g", ["10 g de aceite de oliva (1 cucharada) = 70 g de aguacate = 15-20 g de frutos secos"]]],
    bloques: [
      {titulo: "Cocina rápida (menos de 30 min)", lista: [
        "Freidora de aire: patata o batata en dados (unos 20 min a 200 °C) y pollo o pescado (10-12 min), con el aceite medido con la cuchara. Pesa siempre en crudo: al hacerse pierden agua.",
        "Legumbre de bote lavada + atún o huevo + verdura: plato hecho en 5 min.",
        "Verdura congelada salteada y arroz de vasito para los días sin tiempo.",
        "Cocina doble ración de proteína un día y guarda la mitad para el siguiente."]},
      {titulo: "El kéfir: qué está demostrado", lista: [
        "Es un buen lácteo: proteína, calcio y microorganismos vivos. Te lo hemos puesto de postre en la comida, 1 vaso al día.",
        "Lo mejor probado: se digiere mejor que la leche si la lactosa te sienta mal (gases, hinchazón).",
        "Microbiota, inflamación, tensión, azúcar o peso: hay pocos estudios, pequeños, y los resultados son modestos o no se confirman. Tómalo porque te gusta y te sienta bien, no como un tratamiento."]},
      {titulo: "Fines de semana y alcohol", lista: [
        "Viernes y sábado: hasta unas <b>2 consumiciones</b> cada día. Esos días quita la mitad del arroz o la patata de la cena.",
        "Elige mejor vino, caña o combinado con refresco zero; la cerveza 0,0 casi no cuenta.",
        "El alcohol empeora el sueño y la recuperación, así que cuanto menos, mejor. Pero no está prohibido."]}]
  }
};
