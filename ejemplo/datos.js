/* PLAN DE EJEMPLO con datos inventados: no corresponde a ninguna persona.
   Sirve para probar la plantilla común (comun/) y como punto de partida para dar de alta a alguien nuevo
   (ver README.md). Recuerda: este repositorio es público, aquí nunca van nombres, pesos, medidas ni datos de salud.

   Campos de cada ejercicio (entreno.dias[].ej[]):
     id     identificador estable; enlaza el historial de cargas (no cambiarlo si el ejercicio sigue siendo el mismo)
     n      nombre que se muestra
     s      número de series que se apuntan; st, texto opcional si se quiere describir de otra forma
     min, max  rango de repeticiones (doble progresión: al llegar a max en todas las series, se sube peso)
     rir    RIR objetivo, como texto
     d      descanso; notas, notas técnicas (admiten HTML)
     inc    OPCIONAL: kg que se suben cuando toca (p. ej. 2.5). Sin él, la página dice «súbelo lo mínimo posible». */
window.PLAN = {
  titulo: "Plan de ejemplo",
  subtitulo: "Recomposición · 3 días · Datos inventados",
  // Claves del navegador: únicas por persona (ver README.md).
  claves: { peso: "plan-ejemplo-registro-v1", cargas: "plan-ejemplo-cargas-v1" },

  resumen: {
    kpis: [["3 días", "de fuerza por semana"], ["2.300 kcal", "al día, de media"], ["150 g", "de proteína al día"], ["8.000", "pasos al día"]],
    // Días con estas abreviaturas exactas (Lun, Mar, Mié, Jue, Vie, Sáb, Dom): la pestaña Comida las usa para poner
    // el entrenamiento de cada día bajo su botón; con otras («L», «M»…) no lo encuentra y no sale.
    semana: [["Lun", "Fuerza A", "t"], ["Mar", "Paseo"], ["Mié", "Fuerza B", "t"], ["Jue", "Paseo"], ["Vie", "Fuerza C", "t"], ["Sáb", "Libre"], ["Dom", "Descanso", "x"]],
    dia: [["8:00", "Desayuno"], ["14:00", "Comida"], ["18:30", "Entreno (L, X, V)"], ["21:00", "Cena"]],
    tipDia: "Ejemplo de consejo del día: si un día no puedes entrenar, muévelo al siguiente hueco libre sin juntar dos días seguidos de piernas.",
    bloques: [{ titulo: "Objetivo de ejemplo", lista: ["Ganar fuerza en los básicos.", "Mantener el peso estable mientras mejora la composición."] }]
  },

  entreno: {
    intro: [
      "<b>Series efectivas:</b> las que se hacen cerca del fallo; el calentamiento no cuenta.",
      "<b>RIR:</b> repeticiones que te quedan en reserva al terminar la serie.",
      "<b>Doble progresión:</b> primero sube repeticiones dentro del rango; cuando llegues al tope en todas las series, sube peso."
    ],
    dias: [
      { id: "a", nombre: "Lunes · Fuerza A", ej: [
        { id: "sentadilla", n: "Sentadilla trasera", s: 3, min: 6, max: 8, rir: "2", d: "2-3 min", notas: "Profundidad cómoda, rodillas en la línea de los pies.", inc: 5 },
        { id: "press-banca", n: "Press de banca", s: 3, min: 6, max: 10, rir: "1-2", d: "2-3 min", notas: "Escápulas atrás, pies firmes.", inc: 2.5 },
        { id: "remo-polea", n: "Remo en polea baja", s: 3, min: 10, max: 12, rir: "1-2", d: "90 s", notas: "Sin balancear el tronco." }
      ], tip: "Ejemplo de consejo del día A." },
      { id: "b", nombre: "Miércoles · Fuerza B", ej: [
        { id: "peso-muerto-rumano", n: "Peso muerto rumano", s: 3, min: 8, max: 10, rir: "2", d: "2 min", notas: "Cadera atrás, espalda neutra.", inc: 5 },
        { id: "press-militar", n: "Press militar con mancuernas", s: 3, min: 8, max: 12, rir: "1-2", d: "90 s", notas: "Apunta el peso de una mancuerna." },
        { id: "jalon", n: "Jalón al pecho", s: 3, min: 10, max: 12, rir: "1-2", d: "90 s", notas: "Lleva la barra a la parte alta del pecho." }
      ] },
      { id: "c", nombre: "Viernes · Fuerza C", ej: [
        { id: "prensa", n: "Prensa de piernas", s: 3, min: 10, max: 12, rir: "2", d: "2 min", notas: "Sin despegar la zona lumbar." },
        { id: "press-banca", n: "Press de banca", s: 2, min: 6, max: 10, rir: "1-2", d: "2-3 min", notas: "Igual que el lunes.", inc: 2.5 },
        { id: "curl", n: "Curl de bíceps", s: 2, min: 10, max: 15, rir: "0-1", d: "60 s", notas: "Codos quietos." }
      ] }
    ],
    extra: { titulo: "Calentamiento de ejemplo", lista: ["5 min de cardio suave.", "2-3 series de aproximación en el primer ejercicio."] }
  },

  comida: {
    // [nombre, gramos, g por kg, kcal, % de la barra, color (variable CSS)]
    // [nombre, gramos, kcal, % de la barra, color]. Nunca g/kg ni el peso: junto a los gramos revelan el peso corporal.
    macros: [["Proteína", "150 g", 600, 26, "p"], ["Hidratos", "260 g", 1040, 45, "c"], ["Grasa", "73 g", 660, 29, "g"]],
    total: "2.300 kcal",
    notaMacros: "Cifras de ejemplo: no corresponden a ninguna persona.",
    pesos: "Pesos de ejemplo <b>en crudo</b> salvo que se indique lo contrario.",
    comidas: [
      ["Desayuno", "8:00", "60 g de copos de avena · 250 ml de leche · 1 pieza de fruta"],
      ["Comida", "14:00", "90 g de arroz (crudo) · 150 g de pechuga de pollo · verdura al gusto · 10 g de aceite de oliva"],
      ["Merienda", "17:30", "1 yogur natural · 30 g de frutos secos"],
      ["Cena", "21:00", "200 g de patata · 2 huevos · ensalada · 10 g de aceite de oliva"]
    ],
    tipComida: "Ejemplo: si un día sales a cenar, no hace falta compensarlo al día siguiente.",
    // OPCIONAL: el día tipo en unidades fáciles de contar (pestaña Comida › Sin pesar). Necesita comun/catalogo.js en
    // index.html. Cada item es [cuántas unidades, id del catálogo]; si el id no está en el catálogo, se muestra el texto.
    // Admite fracciones: 0.5 (½), 0.25 (¼), 0.75 (¾), 1/3 (⅓) y 2/3 (⅔). Las calorías se calculan con el catálogo: revisa que el total cuadre con «total».
    sinPesar: [
      { comida: "Desayuno", hora: "8:00", items: [[3, "m14961"], [2, "m52409"], [1, "m3824"], [1, "aove"]] },
      { comida: "Comida", hora: "14:00", items: [[1.5, "m6344"], [1.5, "m2787"], [0.5, "m69423"], [1.5, "aove"], [1, "m3028"]] },
      { comida: "Merienda", hora: "17:30", items: [[1, "m20908"], [2, "m14301"], [1, "m86483"]] },
      { comida: "Cena", hora: "21:00", items: [[0.75, "m26029"], [2, "m30167"], [1, "m69937"], [1, "aove"], [2, "m14961"]], nota: "Ejemplo de nota: los garbanzos y los huevos se pueden saltear juntos en la sartén." }
    ],
    // OPCIONAL: menú por días. Con «semana», la pestaña Comida muestra una fila de días (Lun… Dom), se abre en el de
    // hoy y cambia «Con báscula» y «Sin pesar»; los intercambios no cambian. Claves: lun, mar, mie, jue, vie, sab, dom.
    // Cada día: comidas (como «comidas»), sinPesar (como «sinPesar») y nota (opcional). Un día que falta, o un
    // apartado que falta, muestra el día tipo. La etiqueta de cada botón sale de resumen.semana. Ejemplo:
    // semana: { lun: { comidas: [["Comida", "14:00", "…"]], sinPesar: [{ comida: "Comida", items: [[1, "m61302"]] }], nota: "…" } },
    // OPCIONAL: colores por macro en «Con báscula». En lugar del texto de una comida, una lista de [macro, texto]:
    // "p" proteína, "c" hidratos y fruta, "g" grasa, "v" verdura ("" sin color). Ejemplo:
    // ["Comida", "14:00", [["c", "90 g de arroz"], ["p", "150 g de pollo"], ["v", "verdura al gusto"], ["g", "10 g de aceite"]]]
    // En «Sin pesar» el color y los intercambios del día salen solos del catálogo (campo m o grupo del producto).
    equivalencias: [
      ["Hidratos", "c", ["90 g de arroz = 90 g de pasta = 350 g de patata = 120 g de pan"]],
      ["Proteína", "p", ["150 g de pollo = 150 g de pavo = 180 g de merluza = 4 claras + 1 huevo"]],
      ["Grasa", "g", ["10 g de aceite = 30 g de aguacate = 15 g de frutos secos"]]
    ]
  }
};
