/* Plan «t». Repositorio público: aquí nunca van nombres, pesos corporales, medidas, g/kg ni datos de salud
   (ver README.md). El expediente con los datos y los cálculos es privado. Campos: ver ejemplo/datos.js. */
window.PLAN = {
  titulo: "Mi plan",
  subtitulo: "Recomposición · Torso / Pierna · 4 días",
  claves: { peso: "plan-t-registro-v1", cargas: "plan-t-cargas-v1" },

  resumen: {
    kpis: [["4 días", "de fuerza por semana"], ["2.150 kcal", "al día, de media"], ["160 g", "de proteína al día"], ["8.000–10.000", "pasos al día"]],
    semana: [["L", "Torso A", "t"], ["M", "Pierna A", "t"], ["X", "Caminar"], ["J", "Torso B", "t"], ["V", "Pierna B", "t"], ["S", "Extra opcional o caminar"], ["D", "Descanso", "x"]],
    dia: [["Hora fija", "Levantarse · café solo"], ["14:00", "Comida (abre la ventana)"], ["17:00", "Merienda pre-entreno"], ["17:30–18:00", "Entreno (L, M, J, V)"], ["20:30", "Cena"], ["21:30", "Última toma (la ventana cierra a las 22:00)"], ["7–8 h", "de sueño"]],
    tipDia: "Si un día no puedes entrenar, muévelo al siguiente hueco libre sin poner dos días de pierna seguidos. El fin de semana suma, pero no hace falta: el plan está completo de lunes a viernes.",
    bloques: [
      { titulo: "Objetivo", lista: ["Perder grasa sin perder fuerza: cargas subiendo y cintura bajando.", "Ritmo esperado: alrededor de medio kilo por semana. Se decide con la media semanal y 2–3 semanas de tendencia, nunca con una pesada suelta."] },
      { titulo: "Suplementos", lista: ["Creatina monohidrato: 5 g al día, también los días sin entreno (pesa el cacito una vez).", "Proteína whey: 1 cacito al día. Es una comodidad y cuenta como comida.", "Omega-3: dosis de la etiqueta mientras comas poco pescado azul. Mejor aún, 2–3 raciones por semana (latas de sardinas o caballa, salmón en la freidora de aire). Coméntalo con tu médico o farmacéutico.", "Cafeína: el café de la mañana; nada después de las 14:00, por el sueño."] },
      { titulo: "Sueño", lista: ["Objetivo: 7–8 horas, con la misma hora de levantarte todos los días.", "Dormir poco en déficit hace perder más músculo y menos grasa: es lo que más vas a notar."] }
    ]
  },

  entreno: {
    intro: [
      "<b>Semanas 1 y 2 (vuelta del parón):</b> 2 series por ejercicio, RIR 3–4 y cargas algo por debajo de las de antes. Desde la semana 3, las series de la tabla.",
      "<b>Fatiga:</b> no se llega al fallo salvo en los ejercicios pequeños. Si la sesión pasa de 75 min, o tus cargas bajan dos semanas seguidas durmiendo y comiendo bien, quita primero una serie de los ejercicios del final.",
      "<b>Sábado (opcional, desde la semana 3):</b> solo si te apetece y estás descansado. Si no vas, no se pierde nada.",
      "<b>Series efectivas:</b> las que se hacen cerca del fallo; el calentamiento no cuenta.",
      "<b>RIR:</b> repeticiones que te quedan en reserva al terminar la serie.",
      "<b>Doble progresión:</b> primero sube repeticiones dentro del rango; cuando llegues al tope en todas las series con el RIR indicado, sube el peso lo mínimo posible."
    ],
    dias: [
      { id: "ta", nombre: "Lunes · Torso A", ej: [
        { id: "press-banca", n: "Press de banca (barra o multipower)", s: 3, min: 6, max: 10, rir: "1-3", d: "2-3 min", notas: "Escápulas atrás y abajo, pies firmes, bajada controlada al esternón.", inc: 2.5 },
        { id: "remo-apoyo-pecho", n: "Remo con apoyo en el pecho (máquina o barra T)", s: 3, min: 8, max: 12, rir: "1-2", d: "2 min", notas: "Pecho pegado al apoyo, codos hacia la cadera, pausa breve arriba." },
        { id: "press-militar-mancuernas", n: "Press militar con mancuernas sentado", s: 3, min: 8, max: 12, rir: "1-2", d: "2 min", notas: "Respaldo casi vertical, sin arquear la zona lumbar. Apunta el peso de una mancuerna." },
        { id: "jalon-prono", n: "Jalón al pecho (agarre prono)", s: 3, min: 8, max: 12, rir: "1-2", d: "2 min", notas: "Pecho alto, tira con los codos, sin balanceo." },
        { id: "laterales-mancuernas", n: "Elevaciones laterales con mancuernas", s: 3, min: 12, max: 20, rir: "0-1", d: "1-1,5 min", notas: "Hasta la altura del hombro, sin impulso." },
        { id: "curl-mancuernas", n: "Curl de bíceps con mancuernas", s: 2, min: 10, max: 15, rir: "0-1", d: "1-1,5 min", notas: "Codo fijo, bajada lenta." },
        { id: "triceps-polea", n: "Extensión de tríceps en polea", s: 2, min: 10, max: 15, rir: "0-1", d: "1-1,5 min", notas: "Codos pegados, extensión completa." }
      ], tip: "Si te apetece cardio, 20–30 min de cinta inclinada al terminar el torso. Caminar no resta músculo ni fuerza." },
      { id: "pa", nombre: "Martes · Pierna A", ej: [
        { id: "sentadilla", n: "Sentadilla (barra, o hack si no dominas la técnica)", s: 3, min: 6, max: 10, rir: "2-3", d: "2-3 min", notas: "Baja hasta donde mantengas la zona lumbar neutra; rodillas en la línea de los pies.", inc: 2.5 },
        { id: "peso-muerto-rumano", n: "Peso muerto rumano", s: 3, min: 8, max: 10, rir: "2", d: "2-3 min", notas: "Cadera atrás, barra pegada a las piernas, estira el femoral sin redondear la espalda.", inc: 2.5 },
        { id: "prensa", n: "Prensa de piernas", s: 3, min: 10, max: 15, rir: "1-2", d: "2 min", notas: "Recorrido completo sin despegar la pelvis del respaldo." },
        { id: "femoral-sentado", n: "Curl femoral sentado", s: 3, min: 10, max: 15, rir: "0-1", d: "1,5 min", notas: "Bajada controlada, cadera pegada." },
        { id: "gemelo-pie", n: "Elevación de gemelos de pie (o en prensa)", s: 3, min: 10, max: 15, rir: "0-1", d: "1-1,5 min", notas: "Pausa de 1–2 s abajo, en estiramiento." },
        { id: "crunch-polea", n: "Crunch en polea", s: 2, min: 10, max: 15, rir: "1", d: "1 min", notas: "Flexiona el tronco; no tires con los brazos." }
      ] },
      { id: "tb", nombre: "Jueves · Torso B", ej: [
        { id: "press-inclinado-mancuernas", n: "Press inclinado con mancuernas (30°)", s: 3, min: 8, max: 12, rir: "1-2", d: "2-3 min", notas: "Baja hasta notar estiramiento, codos a unos 45°." },
        { id: "dominada-asistida", n: "Dominadas asistidas o jalón supino", s: 3, min: 6, max: 10, rir: "1-2", d: "2 min", notas: "Recorrido completo, sin balanceo. Apunta siempre la misma variante." },
        { id: "press-pecho-maquina", n: "Press de pecho en máquina", s: 3, min: 10, max: 12, rir: "0-1", d: "2 min", notas: "Hombros atrás, bajada controlada." },
        { id: "remo-polea-neutro", n: "Remo sentado en polea (agarre neutro)", s: 3, min: 10, max: 12, rir: "1", d: "2 min", notas: "Pecho alto, sin balancear el tronco." },
        { id: "face-pull", n: "Face pull o pájaros en máquina", s: 2, min: 12, max: 20, rir: "0-1", d: "1-1,5 min", notas: "Tira hacia la frente y gira los brazos hacia fuera al final." },
        { id: "laterales-polea", n: "Elevaciones laterales en polea", s: 2, min: 12, max: 20, rir: "0-1", d: "1 min", notas: "Polea baja, desde detrás del cuerpo." },
        { id: "curl-polea", n: "Curl de bíceps en polea", s: 2, min: 10, max: 15, rir: "0-1", d: "sin descanso", notas: "<b>Superserie</b> con el siguiente: haz una serie de cada uno y descansa después." },
        { id: "triceps-sobre-cabeza", n: "Extensión de tríceps sobre la cabeza (polea)", s: 2, min: 10, max: 15, rir: "0-1", d: "1,5 min", notas: "Descansa al terminar la pareja. Codos apuntando arriba." }
      ] },
      { id: "pb", nombre: "Viernes · Pierna B", ej: [
        { id: "hip-thrust", n: "Hip thrust (barra o máquina)", s: 3, min: 8, max: 12, rir: "1-2", d: "2 min", notas: "Barbilla recogida, pausa de 1 s arriba, sin arquear la zona lumbar.", inc: 2.5 },
        { id: "prensa-inclinada", n: "Prensa inclinada (pies en la parte media-baja)", s: 3, min: 8, max: 12, rir: "1-2", d: "2-3 min", notas: "Rodilla más adelantada para cargar el cuádriceps." },
        { id: "bulgara", n: "Sentadilla búlgara con mancuernas", s: 2, st: "2 por pierna", min: 8, max: 12, rir: "1-2", d: "1,5 min", notas: "Tronco algo inclinado. Empieza por la pierna débil. Apunta el peso de una mancuerna." },
        { id: "extension-cuadriceps", n: "Extensión de cuádriceps", s: 3, min: 12, max: 15, rir: "0-1", d: "1,5 min", notas: "Pausa arriba, bajada lenta." },
        { id: "femoral-tumbado", n: "Curl femoral tumbado", s: 3, min: 10, max: 15, rir: "0-1", d: "1,5 min", notas: "Cadera pegada al banco." },
        { id: "gemelo-sentado", n: "Elevación de gemelos sentado", s: 3, min: 12, max: 20, rir: "0-1", d: "1 min", notas: "Pausa abajo." }
      ] },
      { id: "sx", nombre: "Sábado · Extra opcional (30–40 min)", ej: [
        { id: "press-inclinado-maquina", n: "Press inclinado en máquina", s: 2, min: 8, max: 12, rir: "1-2", d: "2 min", notas: "Hombros atrás, bajada controlada." },
        { id: "remo-mancuerna", n: "Remo con mancuerna a una mano", s: 2, st: "2 por brazo", min: 10, max: 12, rir: "1-2", d: "1,5 min", notas: "Apoya mano y rodilla en el banco, tira hacia la cadera." },
        { id: "laterales-maquina", n: "Elevaciones laterales en máquina (o mancuernas)", s: 2, min: 12, max: 20, rir: "0-1", d: "1 min", notas: "Sin impulso. Apunta siempre la misma variante." },
        { id: "curl-martillo", n: "Curl martillo con mancuernas", s: 2, min: 10, max: 15, rir: "0-1", d: "sin descanso", notas: "<b>Superserie</b> con el siguiente." },
        { id: "triceps-cuerda", n: "Extensión de tríceps con cuerda", s: 2, min: 10, max: 15, rir: "0-1", d: "1,5 min", notas: "Descansa al terminar la pareja. Separa la cuerda abajo." }
      ], tip: "Sin pierna: el viernes ya la trabajaste. Si un sábado no puedes, sal a caminar o descansa." }
    ],
    extra: { titulo: "Calentamiento", lista: ["5 min de cinta o bici suave.", "2–3 series de aproximación en el primer ejercicio, subiendo el peso y bajando las repeticiones.", "En los demás ejercicios, una serie ligera si es el primero de ese músculo."] }
  },

  comida: {
    // [nombre, gramos, kcal, % de la barra, color]. Nunca g/kg ni el peso corporal.
    macros: [["Proteína", "160 g", 640, 30, "p"], ["Hidratos", "220 g", 880, 41, "c"], ["Grasa", "70 g", 630, 29, "g"]],
    total: "2.150 kcal",
    notaMacros: "Estimación de partida: se ajusta con la media semanal del peso tras 2–3 semanas, de 100 en 100 o de 200 en 200 kcal.",
    pesos: "Pesos <b>en crudo</b> salvo que se indique lo contrario. Ayuno 16/8: la ventana va de 14:00 a 22:00 (café solo, té o infusiones fuera de ella).",
    comidas: [
      ["Comida", "14:00", [["p", "250 g de pechuga de pollo (freidora de aire)"], ["c", "90 g de arroz"], ["v", "250 g de verdura"], ["g", "10 g de aceite de oliva"]]],
      ["Pre-entreno", "17:00", [["p", "1 cacito de whey + 250 ml de leche semidesnatada"], ["c", "1 plátano"], ["", "5 g de creatina"]]],
      ["Cena", "20:30", [["p", "Tortilla de 3 huevos + 100 g de claras"], ["c", "80 g de pan integral · 1 pieza de fruta"], ["v", "200 g de verdura o ensalada"], ["g", "5 g de aceite de oliva"]]],
      ["Última toma", "21:30", [["p", "250 ml de kéfir"], ["c", "30 g de copos de avena"], ["g", "20 g de nueces"]]]
    ],
    tipComida: "Alcohol: no está prohibido, se cuenta en las calorías del día. Mejor una noche del fin de semana que las dos. Si sales a cenar, no compenses al día siguiente: vuelve al plan sin más.",
    equivalencias: [
      ["Proteína", "p", ["100 g de pollo = 100 g de pavo = 120 g de merluza o bacalao = 100 g de ternera magra = 1,5 latas de atún al natural = 250 g de queso fresco batido 0%"]],
      ["Hidratos", "c", ["90 g de arroz = 90 g de pasta = 400 g de patata = 150 g de pan integral = 110 g de avena"]],
      ["Grasa", "g", ["10 g de aceite = 15 g de nueces = 70 g de aguacate"]]
    ]
  }
};
