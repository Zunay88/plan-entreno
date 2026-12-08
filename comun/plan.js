/* Página de plan común. Lee window.PLAN (definido en <alias>/datos.js) y monta las pestañas.
   Los textos de PLAN los escribe el entrenador (se insertan como HTML); lo que apunta la persona se inserta
   siempre como texto. */
(function(){
  "use strict";
  var P = window.PLAN;
  if (!P) { document.body.textContent = "Falta el fichero de datos del plan."; return; }

  // ---------- utilidades ----------
  function el(tag, txt, cls){ var e = document.createElement(tag); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; }
  function h(tag, html, cls){ var e = document.createElement(tag); e.innerHTML = html; if (cls) e.className = cls; return e; }
  function lista(items){ var ul = el("ul"); items.forEach(function(t){ ul.appendChild(h("li", t)); }); return ul; }
  function card(titulo){ var c = el("div", null, "card"); if (titulo) c.appendChild(el("h2", titulo)); return c; }
  function tabla(cab, filas, html){
    var w = el("div", null, "scroll"), t = el("table"), r = el("tr");
    cab.forEach(function(x){ r.appendChild(el("th", x)); }); t.appendChild(r);
    filas.forEach(function(f){ var tr = el("tr"); f.forEach(function(x){ tr.appendChild(html ? h("td", x) : el("td", x)); }); t.appendChild(tr); });
    w.appendChild(t); return w;
  }
  function num(s){ s = String(s || "").trim().replace(",", "."); if (!s) return null; var n = Number(s); return isFinite(n) ? Math.round(n*10)/10 : NaN; }
  function fmt(n, dec){ return n == null ? "–" : n.toFixed(dec == null ? 1 : dec).replace(".", ","); }
  function fmtKg(n){ return Number.isInteger(n) ? String(n) : fmt(n); }
  function parseDate(s){ var p = s.split("-"); return new Date(+p[0], +p[1]-1, +p[2]); }
  function iso(d){ return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
  function ddmm(s){ var p = s.split("-"); return p[2] + "/" + p[1]; }
  function monday(s){ var d = parseDate(s); var w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return iso(d); }

  // ---------- nombre ----------
  // El nombre va en el enlace que se le manda (…/alias/#Nombre): lo que sigue a # no llega al servidor ni está en el
  // repositorio. Se guarda también en el navegador por si un día abre la página sin él.
  var claveNombre = P.claves.peso + "-nombre", nombre = null;
  try {
    var hs = decodeURIComponent(location.hash.slice(1)).trim();
    if (/^[\p{L} '-]{1,30}$/u.test(hs)) { nombre = hs; localStorage.setItem(claveNombre, nombre); }
    else nombre = localStorage.getItem(claveNombre);
  } catch(e) {}
  var titulo = nombre ? "Plan de " + nombre : P.titulo;

  // ---------- cabecera y pestañas ----------
  document.title = titulo;
  var mt = document.querySelector('meta[name="apple-mobile-web-app-title"]'); if (mt) mt.setAttribute("content", titulo);
  var head = el("header"); head.appendChild(el("h1", titulo)); head.appendChild(h("p", P.subtitulo));
  var nav = el("nav"); nav.setAttribute("role", "tablist");
  var main = el("main");
  var TABS = [["resumen","Resumen"],["entreno","Entreno"],["comida","Comida"],["cargas","Cargas"],["registro","Peso"]];
  var secciones = {};
  TABS.forEach(function(t, i){
    var b = el("button", t[1]); b.setAttribute("role", "tab"); b.dataset.tab = t[0]; b.setAttribute("aria-selected", i === 0 ? "true" : "false");
    nav.appendChild(b);
    var s = el("section"); s.id = t[0]; s.hidden = i !== 0; secciones[t[0]] = s; main.appendChild(s);
  });
  nav.addEventListener("click", function(ev){
    var b = ev.target.closest("button"); if (!b) return;
    nav.querySelectorAll("button").forEach(function(x){ x.setAttribute("aria-selected", x === b ? "true" : "false"); secciones[x.dataset.tab].hidden = x !== b; });
    window.scrollTo(0, 0);
  });
  var foot = el("footer", "Plan orientativo entre amigos, basado en la evidencia científica actual. No sustituye a un dietista-nutricionista colegiado ni a un médico.");
  document.body.textContent = "";
  [head, nav, main, foot].forEach(function(x){ document.body.appendChild(x); });

  // ---------- aviso de versión nueva ----------
  // En el iPhone, la página guardada en la pantalla de inicio no se recarga al volver a ella: se reanuda. Al volver
  // a la página se comprueba comun/version.json (lo lee el cargador de index.html) y, si se ha publicado otra
  // versión, se avisa. No se recarga sola para no perder lo que esté apuntando sin guardar.
  if (typeof window.leerVersion === "function") {
    var avisoV = el("div", null, "aviso-version"); avisoV.setAttribute("role", "status"); avisoV.hidden = true;
    avisoV.appendChild(el("span", "Hay una versión nueva del plan. Guarda antes lo que estés apuntando."));
    var bAct = el("button", "Actualizar"); bAct.type = "button";
    bAct.addEventListener("click", function(){ location.reload(); });
    avisoV.appendChild(bAct);
    document.body.insertBefore(avisoV, nav);
    var comprobando = false;
    var comprobarVersion = function(){
      if (comprobando || !avisoV.hidden) return; comprobando = true;
      window.leerVersion().then(function(v){ if (v !== window.PLAN_VERSION) avisoV.hidden = false; }, function(){})
        .then(function(){ comprobando = false; });
    };
    document.addEventListener("visibilitychange", function(){ if (document.visibilityState === "visible") comprobarVersion(); });
    window.addEventListener("pageshow", function(ev){ if (ev.persisted) comprobarVersion(); });
  }

  // ---------- Resumen ----------
  (function(){
    var R = P.resumen, s = secciones.resumen;
    var c1 = card("Tu plan en una mirada"), k = el("div", null, "kpis");
    R.kpis.forEach(function(x){ var d = el("div", null, "kpi"); d.appendChild(el("b", x[0])); d.appendChild(el("span", x[1])); k.appendChild(d); });
    c1.appendChild(k); s.appendChild(c1);
    var c2 = card("Tu semana"), wk = el("div", null, "week");
    R.semana.forEach(function(x){ var d = el("div", x[0], x[2] || null); d.appendChild(el("small", x[1])); wk.appendChild(d); });
    c2.appendChild(wk);
    if (R.dia){ c2.appendChild(el("h3", "Tu día")); c2.appendChild(lista(R.dia.map(function(x){ return "<b>" + x[0] + "</b> · " + x[1]; }))); }
    if (R.tipDia) c2.appendChild(h("p", R.tipDia, "tip"));
    s.appendChild(c2);
    (R.bloques || []).forEach(function(b){ var c = card(b.titulo); if (b.texto) c.appendChild(h("p", b.texto)); if (b.lista) c.appendChild(lista(b.lista)); s.appendChild(c); });
  })();

  // ---------- Entreno ----------
  // Sin prototipo: los ids vienen también de copias importadas, y uno como «constructor» no debe parecer del plan.
  var EJ = Object.create(null);
  P.entreno.dias.forEach(function(d){ d.ej.forEach(function(e){ if (!EJ[e.id]) EJ[e.id] = e; }); });
  (function(){
    var E = P.entreno, s = secciones.entreno;
    var c1 = card("Cómo leer la rutina"); c1.appendChild(lista(E.intro)); s.appendChild(c1);
    var c2 = card(), botones = el("div", null, "tabs2"); c2.appendChild(botones);
    var cajas = {};
    E.dias.forEach(function(d, i){
      var b = el("button", d.nombre); b.type = "button"; b.dataset.dia = d.id; b.setAttribute("aria-pressed", i === 0 ? "true" : "false"); botones.appendChild(b);
      var caja = el("div"); caja.hidden = i !== 0; cajas[d.id] = caja;
      caja.appendChild(tabla(["Ejercicio","Series efectivas","Rango de reps","RIR objetivo","Descanso","Notas técnicas clave"],
        d.ej.map(function(e){ return [e.n, e.st || String(e.s), e.min + "-" + e.max, e.rir, e.d, e.notas]; })));
      if (d.tip) caja.appendChild(h("p", d.tip, "tip"));
      c2.appendChild(caja);
    });
    botones.addEventListener("click", function(ev){
      var b = ev.target.closest("button"); if (!b) return;
      botones.querySelectorAll("button").forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); cajas[x.dataset.dia].hidden = x !== b; });
    });
    s.appendChild(c2);
    if (E.extra){ var c3 = card(E.extra.titulo); c3.appendChild(lista(E.extra.lista)); s.appendChild(c3); }
  })();

  // ---------- Comida ----------
  // Con comun/catalogo.js cargado, la pestaña se parte en tres: el plan con báscula, el plan en unidades fáciles de
  // contar y los intercambios. Sin él (index.html antiguo), se ve como siempre.
  var K = window.CATALOGO && window.CATALOGO.productos ? window.CATALOGO : null;
  var cajasComida = null;
  // Menú por días (opcional, comida.semana en datos.js): fila de días encima; se abre en el de hoy. Un día sin menú
  // propio muestra el día tipo. Cambia «Con báscula» y «Sin pesar»; los intercambios valen para todos los días.
  var SEMDIAS = [["lun","Lun","Lunes"],["mar","Mar","Martes"],["mie","Mié","Miércoles"],["jue","Jue","Jueves"],["vie","Vie","Viernes"],["sab","Sáb","Sábado"],["dom","Dom","Domingo"]];
  var SEM = P.comida.semana || null, hoyIdx = (new Date().getDay() + 6) % 7, diaSel = SEM ? hoyIdx : null;
  var selDias = null, alCambiarDia = [];
  // Colores por macro (suaves, los mismos tonos que la barra de «Tus números al día»). Leyenda bajo los botones.
  var MACROS = {p: "Proteína", c: "Hidratos y fruta", g: "Grasa", v: "Verdura"};
  function esMacro(k){ return Object.prototype.hasOwnProperty.call(MACROS, k); }
  function leyendaMacros(){
    var d = el("div", null, "leymac"); d.setAttribute("aria-label", "Qué significa cada color");
    Object.keys(MACROS).forEach(function(k){ d.appendChild(el("span", MACROS[k], "m-" + k)); });
    return d;
  }
  // Texto de una comida con báscula: un texto (sin colores) o una lista de [macro, texto], cada trozo con su color.
  function trozos(x){
    if (!Array.isArray(x)) return h("div", x);
    var d = el("div", null, "segs");
    x.forEach(function(t){ d.appendChild(h("span", t[1], "seg" + (esMacro(t[0]) ? " m-" + t[0] : ""))); });
    return d;
  }
  function etiquetaDia(i){
    var r = ((P.resumen && P.resumen.semana) || []).filter(function(x){ return x[0] === SEMDIAS[i][1]; })[0];
    return r && r[1] ? r[1] : "";
  }
  function menuDia(){ return SEM && Object.prototype.hasOwnProperty.call(SEM, SEMDIAS[diaSel][0]) ? SEM[SEMDIAS[diaSel][0]] : null; }
  function tituloDia(propio){
    var sub = etiquetaDia(diaSel);
    return SEMDIAS[diaSel][2] + (sub ? " · " + sub : "") + (diaSel === hoyIdx ? " (hoy)" : "") + (propio ? "" : ": tu día tipo");
  }
  if (SEM) (function(){
    selDias = el("div", null, "semcomida"); selDias.setAttribute("role", "group"); selDias.setAttribute("aria-label", "Día de la semana");
    SEMDIAS.forEach(function(x, i){
      var b = el("button", x[1]); b.type = "button"; b.dataset.i = i; b.setAttribute("aria-pressed", i === diaSel ? "true" : "false");
      if (i === hoyIdx) { b.classList.add("hoy"); b.title = "Hoy"; }
      var sub = etiquetaDia(i); if (sub) b.appendChild(el("small", sub));
      selDias.appendChild(b);
    });
    selDias.addEventListener("click", function(ev){
      var b = ev.target.closest("button"); if (!b) return;
      diaSel = +b.dataset.i;
      selDias.querySelectorAll("button").forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      alCambiarDia.forEach(function(f){ f(); });
    });
    secciones.comida.appendChild(selDias);
  })();
  if (K) (function(){
    var s = secciones.comida, botones = el("div", null, "tabs2 sub"); s.appendChild(botones);
    cajasComida = {};
    [["dia","Con báscula"],["sinpesar","Sin pesar"],["cambios","Intercambios"]].forEach(function(t, i){
      var b = el("button", t[1]); b.type = "button"; b.dataset.caja = t[0]; b.setAttribute("aria-pressed", i === 0 ? "true" : "false"); botones.appendChild(b);
      var c = el("div"); c.hidden = i !== 0; cajasComida[t[0]] = c; s.appendChild(c);
    });
    botones.addEventListener("click", function(ev){
      var b = ev.target.closest("button"); if (!b) return;
      botones.querySelectorAll("button").forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); cajasComida[x.dataset.caja].hidden = x !== b; });
    });
    s.insertBefore(leyendaMacros(), botones.nextSibling);
  })();
  (function(){
    var C = P.comida, s = cajasComida ? cajasComida.dia : secciones.comida;
    // Sin catálogo no hay botones: la leyenda va arriba si algún día tiene trozos de color.
    var conColor = [C.comidas].concat(SEM ? Object.keys(SEM).map(function(k){ return SEM[k].comidas || []; }) : [])
      .some(function(l){ return (l || []).some(function(m){ return Array.isArray(m[2]); }); });
    if (!cajasComida && conColor) s.appendChild(leyendaMacros());
    var c1 = card("Tus números al día"), bar = el("div", null, "bar"); bar.setAttribute("aria-hidden", "true");
    // macros: [nombre, gramos, kcal, % de la barra, color]. Sin g/kg a propósito: junto a los gramos revela el peso.
    C.macros.forEach(function(m){ var d = el("div"); d.style.width = m[3] + "%"; d.style.background = "var(--" + m[4] + ")"; bar.appendChild(d); });
    c1.appendChild(bar);
    var filas = C.macros.map(function(m){ return ['<span class="dot" style="background:var(--' + m[4] + ')"></span>' + m[0], m[1], String(m[2])]; });
    filas.push(["Total", "", "<b>" + C.total + "</b>"]);
    c1.appendChild(tabla(["Macro","Gramos","kcal"], filas, true));
    if (C.notaMacros) c1.appendChild(h("p", C.notaMacros));
    s.appendChild(c1);
    var c2 = card();
    function pintarDia(){
      var md = menuDia(), propio = !!(md && md.comidas);
      c2.textContent = "";
      c2.appendChild(el("h2", SEM ? tituloDia(propio) : "Día tipo"));
      if (C.pesos) c2.appendChild(h("p", C.pesos, "note"));
      (propio ? md.comidas : C.comidas).forEach(function(m){
        var d = el("div", null, "meal"), cab = el("div", null, "cab");
        cab.appendChild(el("span", m[0])); cab.lastChild.style.cssText = "color:inherit;font-weight:700;white-space:normal"; cab.appendChild(el("span", m[1]));
        d.appendChild(cab); d.appendChild(trozos(m[2])); c2.appendChild(d);
      });
      if (md && md.nota) c2.appendChild(h("p", md.nota, "tip"));
      if (C.tipComida) c2.appendChild(h("p", C.tipComida, "tip"));
    }
    pintarDia(); alCambiarDia.push(pintarDia);
    s.appendChild(c2);
    var c3 = card("Cambia alimentos sin descuadrar");
    c3.appendChild(h("p", "Cambia cualquier alimento por otro del <b>mismo grupo</b> y en la cantidad indicada."));
    C.equivalencias.forEach(function(g){ c3.appendChild(h("h3", '<span class="dot" style="background:var(--' + g[1] + ')"></span>' + g[0])); c3.appendChild(lista(g[2])); });
    s.appendChild(c3);
    (C.bloques || []).forEach(function(b){ var c = card(b.titulo); if (b.texto) c.appendChild(h("p", b.texto)); if (b.lista) c.appendChild(lista(b.lista)); s.appendChild(c); });
  })();

  // ---------- Comida sin pesar e intercambios (catálogo común) ----------
  if (K) (function(){
    var NS = "http://www.w3.org/2000/svg";
    // Iconos de trazo, 24×24: dibujan la unidad que se cuenta.
    var ICO = {
      rebanada: "M5 11a7 6 0 0 1 14 0v9H5z",
      bolsa: "M6 7h12v13H6z M6 7l1.5-3h9L18 7 M10 11h4",
      lata: "M5 7a7 2.5 0 0 0 14 0a7 2.5 0 0 0-14 0z M5 7v10a7 2.5 0 0 0 14 0V7",
      vaso: "M6 4h12l-1.5 16h-9z M6.7 10h10.6",
      brik: "M7 8l2-4h6l2 4v12H7z M7 8h10",
      pieza: "M12 8c-4 0-7 2.5-7 6s3 7 7 7 7-3.5 7-7-3-6-7-6z M12 8c0-2 1-3.5 3-4.5",
      cuchara: "M7 3c2.4 0 4 2 4 4.5S9.4 12 7 12 3 10 3 7.5 4.6 3 7 3z M10 10.5L20.5 21",
      loncha: "M4 8l16-3v12L4 20z M9 11.5h.01 M14 9.5h.01 M13 14.5h.01",
      huevo: "M12 3c3.6 0 6.5 5.5 6.5 10a6.5 6.5 0 0 1-13 0C5.5 8.5 8.4 3 12 3z",
      filete: "M4 13c0-5 6-8.5 11-6.5s6 8 1 11-12 .5-12-4.5z M9 12.5c2-1 4-1 6 0",
      pez: "M3 12c3-5 10-6 14-1l4-3v8l-4-3c-4 5-11 4-14-1z M8 11h.01",
      tarrina: "M4 8h16l-2 12H6z M3 5h18v3H3z",
      plato: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z",
      punado: "M4 12h16c0 4.5-3.6 8-8 8s-8-3.5-8-8z M8 12a1.6 1.6 0 1 1 3.2 0 M12.8 12a1.6 1.6 0 1 1 3.2 0 M10.4 9.6a1.6 1.6 0 1 1 3.2 0",
      botella: "M10 3h4v3l2 3v12H8V9l2-3z M8 13h8"
    };
    function ico(nombre){
      var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "ico");
      var p = document.createElementNS(NS, "path"); p.setAttribute("d", ICO[nombre] || ICO.plato); s.appendChild(p); return s;
    }
    var FREC = {
      diario: ["A diario", "La base de cada día."],
      aveces: ["A veces", "Varias veces por semana, alternando con otras opciones."],
      ocasional: ["Ocasional", "De vez en cuando y sin culpa: nada está prohibido."]
    };
    function uno(x){ return fmtKg(Math.round(x * 10) / 10); }
    function etiqueta(f){ var t = el("span", FREC[f] ? FREC[f][0] : f, "frec " + f); return t; }
    // ½, 1½… para que se lea como en una receta.
    function cant(n){
      var F = [[0, ""], [1/4, "¼"], [1/3, "⅓"], [1/2, "½"], [2/3, "⅔"], [3/4, "¾"], [1, ""]];
      var e = Math.floor(n + 1e-9), x = n - e, best = F[0];
      F.forEach(function(f){ if (Math.abs(f[0] - x) < Math.abs(best[0] - x)) best = f; });
      if (Math.abs(best[0] - x) > 0.04) return fmtKg(Math.round(n * 10) / 10);
      if (best[0] === 1) e += 1;
      return (e ? String(e) : (best[1] ? "" : "0")) + best[1];
    }
    function racion(n, id){
      var p = Object.prototype.hasOwnProperty.call(K.productos, id) ? K.productos[id] : null;
      if (!p) return { texto: String(id) };
      var g = n * p.ud[2], r = { p: p, g: g, ud: n > 1 ? p.ud[1] : p.ud[0] };
      if (p.p){ r.kcal = p.p[0] * g / 100; r.prot = p.p[1] * g / 100; }
      return r;
    }
    function cifras(r){
      var t = Math.round(r.g) + " g" + (r.p.est && r.p.est !== "tal cual" ? " " + r.p.est : "");
      if (r.kcal != null) t += " · " + Math.round(r.kcal) + " kcal · " + uno(r.prot) + " g de proteína";
      return t;
    }
    // Color (macro) de un producto: el campo m del catálogo o, si no lo tiene, el de su grupo.
    var MGRUPO = {prot: "p", lac: "p", hc: "c", leg: "c", fruta: "c", verd: "v"};
    function macroDe(p){ return p.m || (Object.prototype.hasOwnProperty.call(MGRUPO, p.g) ? MGRUPO[p.g] : ""); }
    function linea(n, id, conFrec){
      var r = racion(n, id), mk = r.p ? macroDe(r.p) : "", d = el("div", null, "racion" + (esMacro(mk) ? " m-" + mk : ""));
      d.appendChild(el("span", cant(n), "cant"));
      var ic = el("span", null, "pic"); ic.appendChild(ico(r.p ? r.p.i : "plato")); d.appendChild(ic);
      var q = el("div", null, "que");
      if (!r.p){ q.appendChild(el("b", r.texto)); d.appendChild(q); return { el: d }; }
      var t = el("b", r.ud); q.appendChild(t);
      if (conFrec) { q.appendChild(document.createTextNode(" ")); q.appendChild(etiqueta(r.p.f)); }
      q.appendChild(el("span", r.p.n, "nom"));
      q.appendChild(el("small", cifras(r)));
      if (r.p.nota && conFrec) q.appendChild(el("small", r.p.nota, "nota"));
      d.appendChild(q);
      return { el: d, kcal: r.kcal, prot: r.prot };
    }

    // --- Intercambios calculados ---
    // Para una ración del menú, productos de la misma familia y color en la cantidad que da lo mismo de su macro
    // principal (proteína, hidratos o grasa), redondeada a ¼, ⅓, ½… Avisa si cambia mucho la grasa o la proteína.
    var EQ = {p: [1, 8, "de proteína"], c: [2, 8, "de hidratos"], g: [3, 30, "de grasa"]};   // [índice en p, mínimo por 100 g, texto]
    var FAM = {prot: ["prot"], lac: ["lac"], hc: ["hc", "leg"], leg: ["leg", "hc"], fruta: ["fruta"], extra: ["extra"]};
    function redondea(x){
      var best = 0;
      for (var e = 0; e <= 6; e++) [0, 1/4, 1/3, 1/2, 2/3, 3/4].forEach(function(f){ if (Math.abs(e + f - x) < Math.abs(best - x)) best = e + f; });
      return best;
    }
    function prod(id){ return Object.prototype.hasOwnProperty.call(K.productos, id) ? K.productos[id] : null; }
    var enMenu = Object.create(null);           // productos que salen en algún día de su menú
    [P.comida.sinPesar].concat(SEM ? Object.keys(SEM).map(function(k){ return SEM[k].sinPesar; }) : []).forEach(function(l){
      (l || []).forEach(function(m){ (m.items || []).forEach(function(it){ enMenu[it[1]] = true; }); });
    });
    function equivalentes(n, id){
      var p0 = prod(id); if (!p0 || !p0.p || p0.nc) return null;
      var mk = macroDe(p0), e = Object.prototype.hasOwnProperty.call(EQ, mk) ? EQ[mk] : null;
      if (!e || p0.p[e[0]] < e[1]) return null;
      var g0 = n * p0.ud[2], obj = g0 * p0.p[e[0]] / 100, k0 = g0 * p0.p[0] / 100, fam = FAM[p0.g] || [p0.g], vistos = {}, out = [];
      Object.keys(K.productos).forEach(function(id2){
        var q = K.productos[id2];
        if (id2 === id || !q.p || q.nc || fam.indexOf(q.g) < 0 || macroDe(q) !== mk || q.p[e[0]] < e[1]) return;
        // En proteína, nada con menos de la mitad de proteína por 100 g: saldrían raciones enormes (500 g de relleno).
        if (mk === "p" && q.p[1] < p0.p[1] / 2) return;
        var firma = q.p.join(",") + "/" + q.ud[2];          // mismo producto en otro envase o sabor: solo uno
        if (firma === p0.p.join(",") + "/" + p0.ud[2] || vistos[firma]) return;
        var x = obj / (q.ud[2] * q.p[e[0]] / 100), r = redondea(x);
        if (r < 0.25 || r > 6 || Math.abs(r - x) / x > 0.2) return;
        vistos[firma] = true;
        var g = r * q.ud[2];
        out.push({ id: id2, q: q, n: r, g: g, kcal: g * q.p[0] / 100, dP: (g * q.p[1] - g0 * p0.p[1]) / 100, dG: (g * q.p[3] - g0 * p0.p[3]) / 100 });
      });
      // Primero lo que ya sale en su menú (lo que compra), luego lo que no es ocasional y, a igualdad, lo más parecido en kcal.
      out.sort(function(a, b){
        var ma = enMenu[a.id] ? 0 : 1, mb = enMenu[b.id] ? 0 : 1, oa = a.q.f === "ocasional" ? 1 : 0, ob = b.q.f === "ocasional" ? 1 : 0;
        return ma - mb || oa - ob || Math.abs(a.kcal - k0) - Math.abs(b.kcal - k0);
      });
      return { mk: mk, obj: obj, texto: e[2], lista: out.slice(0, 5) };
    }
    function avisos(x, mk){
      var t = [];
      if (mk !== "g" && Math.abs(x.dG) >= 4.5) {
        var c = Math.round(Math.abs(x.dG) / 9 * 2) / 2, cu = cant(c) + (c > 1 ? " cucharadas" : " cucharada");
        t.push(x.dG > 0 ? "lleva más grasa: quita " + cu + " de aceite" : "lleva menos grasa: puedes añadir " + cu + " de aceite");
      }
      if (mk !== "p" && Math.abs(x.dP) >= 8) t.push(Math.round(Math.abs(x.dP)) + " g " + (x.dP < 0 ? "menos" : "más") + " de proteína");
      return t;
    }
    function nUd(n, p){ return cant(n) + " " + (n > 1 ? p.ud[1] : p.ud[0]); }

    // --- Sin pesar ---
    var box = cajasComida.sinpesar, cajaSP = el("div"); box.appendChild(cajaSP);
    function pintarSinPesar(){
      cajaSP.textContent = "";
      var md = menuDia(), propio = !!(md && md.sinPesar && md.sinPesar.length), SP = propio ? md.sinPesar : P.comida.sinPesar;
      var tituloSP = SEM ? tituloDia(propio) : "Tu día contando unidades";
      if (SP && SP.length){
        var tot = { kcal: 0, prot: 0, falta: false }, tomas = [];
        SP.forEach(function(m){
          var c = el("div", null, "card toma"), cab = el("div", null, "cab");
          cab.appendChild(el("h2", m.comida)); if (m.hora) cab.appendChild(el("span", m.hora, "hora"));
          c.appendChild(cab);
          var k = 0, pr = 0, falta = false;
          (m.items || []).forEach(function(it){
            var l = linea(it[0], it[1], false); c.appendChild(l.el);
            if (l.kcal == null) falta = true; else { k += l.kcal; pr += l.prot; }
          });
          if (m.nota) c.appendChild(h("p", m.nota, "tip"));
          c.appendChild(el("p", (falta ? "Más de " : "Unas ") + Math.round(k) + " kcal y " + uno(pr) + " g de proteína", "suma"));
          tot.kcal += k; tot.prot += pr; tot.falta = tot.falta || falta;
          tomas.push(c);
        });
        var c0 = card(tituloSP);
        c0.appendChild(h("p", "Cada línea dice <b>cuántas</b> unidades tomar. Los gramos y las calorías son orientativos: cuando tengas la báscula, pesa alguna vez lo que sueles servirte para afinar el ojo."));
        c0.appendChild(el("p", "Todo el día: " + (tot.falta ? "más de " : "unas ") + Math.round(tot.kcal) + " kcal y " + uno(tot.prot) + " g de proteína.", "suma"));
        cajaSP.appendChild(c0);
        tomas.forEach(function(t){ cajaSP.appendChild(t); });
      } else {
        var cv = card(tituloSP);
        cv.appendChild(h("p", "Tu plan en unidades (rebanadas, bolsitas, latas…) aparecerá aquí cuando lo preparemos. Mientras, abajo tienes cuánto es cada unidad de los alimentos de la lista."));
        cajaSP.appendChild(cv);
      }
    }
    pintarSinPesar(); alCambiarDia.push(pintarSinPesar);
    var cu = card("Cuánto es cada unidad");
    cu.appendChild(h("p", "Lo que pesa y aporta <b>una</b> unidad de cada alimento de la lista.", "sub"));
    K.grupos.forEach(function(gr){
      var ids = Object.keys(K.productos).filter(function(id){ return K.productos[id].g === gr[0]; });
      if (!ids.length) return;
      var det = el("details"), sm = el("summary", gr[1]); det.appendChild(sm);
      ids.forEach(function(id){ det.appendChild(linea(1, id, true).el); });
      cu.appendChild(det);
    });
    box.appendChild(cu);
    var cm = card("Medidas caseras de referencia"), gm = el("div", null, "medidas");
    K.medidas.forEach(function(m){
      var d = el("div", null, "medida"); d.appendChild(ico(m[0]));
      var t = el("div"); t.appendChild(el("b", m[1])); t.appendChild(el("span", m[2])); d.appendChild(t); gm.appendChild(d);
    });
    cm.appendChild(gm);
    cm.appendChild(h("p", "Truco: pesa una sola vez tu cucharón, tu taza y tu vaso de siempre y apúntalo. A partir de ahí, la medida casera es tan buena como la báscula.", "tip"));
    box.appendChild(cm);
    box.appendChild(el("p", K.fuente + " Si tu envase dice otra cosa, manda una foto de la etiqueta.", "fuente"));

    // --- Intercambios ---
    var bc = cajasComida.cambios, cajaIC = el("div"); bc.appendChild(cajaIC);
    function pintarIntercambios(){
      cajaIC.textContent = "";
      var md = menuDia(), propio = !!(md && md.sinPesar && md.sinPesar.length), SP = propio ? md.sinPesar : P.comida.sinPesar;
      if (!SP || !SP.length) return;
      var grupos = {p: [], c: [], g: []}, hayVerdura = false;
      SP.forEach(function(m){
        (m.items || []).forEach(function(it){
          var p = prod(it[1]); if (p && macroDe(p) === "v") hayVerdura = true;
          var eq = equivalentes(it[0], it[1]);
          if (eq && eq.lista.length) grupos[eq.mk].push({ toma: m.comida, n: it[0], p: p, eq: eq });
        });
      });
      var c = card(SEM ? "Intercambios del " + tituloDia(propio).charAt(0).toLowerCase() + tituloDia(propio).slice(1) : "Intercambios de tu día");
      c.appendChild(h("p", "¿Te falta algo del menú? Cámbialo por otra opción <b>del mismo color</b> en la cantidad indicada: aporta lo mismo de proteína, de hidratos o de grasa.", "sub"));
      ["p", "c", "g"].forEach(function(k){
        if (!grupos[k].length) return;
        c.appendChild(el("h3", MACROS[k], "titmac m-" + k));
        grupos[k].forEach(function(x){
          var d = el("div", null, "inter m-" + k), de = el("p", null, "de");
          de.appendChild(document.createTextNode("En vez de ")); de.appendChild(el("b", nUd(x.n, x.p)));
          de.appendChild(document.createTextNode(" · " + x.p.n + " "));
          de.appendChild(el("small", "(" + x.toma + ": " + uno(x.eq.obj) + " g " + x.eq.texto + ")"));
          d.appendChild(de);
          var ul = el("ul");
          x.eq.lista.forEach(function(o){
            var li = el("li"); li.appendChild(el("b", nUd(o.n, o.q))); li.appendChild(document.createTextNode(" · " + o.q.n));
            var det = [Math.round(o.g) + " g", Math.round(o.kcal) + " kcal"].concat(avisos(o, k));
            li.appendChild(el("small", det.join(" · ")));
            ul.appendChild(li);
          });
          d.appendChild(ul); c.appendChild(d);
        });
      });
      if (hayVerdura) {
        c.appendChild(el("h3", MACROS.v, "titmac m-v"));
        c.appendChild(h("p", "Cualquier verdura por otra, en la misma cantidad (un plato por otro plato, una bolsa por otra bolsa): aporta tan poco que no descuadra nada.", "inter m-v"));
      }
      cajaIC.appendChild(c);
    }
    pintarIntercambios(); alCambiarDia.push(pintarIntercambios);
    var cl = card("Cómo leer las frecuencias"), ley = el("div", null, "leyfrec");
    Object.keys(FREC).forEach(function(f){ var d = el("div"); d.appendChild(etiqueta(f)); d.appendChild(el("span", FREC[f][1])); ley.appendChild(d); });
    cl.appendChild(ley); bc.appendChild(cl);
    var cc = card("Cambios que suman");
    cc.appendChild(h("p", "Ideas para cuando quieras afinar. Lo de la izquierda no está mal: es para tomarlo con menos frecuencia.", "sub"));
    function esProd(id){ return Object.prototype.hasOwnProperty.call(K.productos, id); }
    function nombre(id){ return esProd(id) ? K.productos[id].n : String(id); }
    K.cambios.forEach(function(x){
      var d = el("div", null, "cambio"), de = el("p", null, "de");
      de.appendChild(document.createTextNode("En vez de ")); de.appendChild(el("b", nombre(x.de)));
      if (esProd(x.de)) { de.appendChild(document.createTextNode(" ")); de.appendChild(etiqueta(K.productos[x.de].f)); }
      var a = el("p", null, "a"); a.appendChild(document.createTextNode("prueba "));
      x.a.forEach(function(id, i){ if (i) a.appendChild(document.createTextNode(i === x.a.length - 1 ? " o " : ", ")); a.appendChild(el("b", nombre(id))); });
      d.appendChild(de); d.appendChild(a); d.appendChild(el("p", x.porque, "porque")); cc.appendChild(d);
    });
    bc.appendChild(cc);
    Object.keys(FREC).forEach(function(f){
      var ids = Object.keys(K.productos).filter(function(id){ return K.productos[id].f === f; });
      if (!ids.length) return;
      var c = el("div", null, "card"), h2 = el("h2"); h2.appendChild(etiqueta(f)); c.appendChild(h2);
      var ch = el("div", null, "chips");
      ids.forEach(function(id){ var s = el("span", null, "chip"); s.appendChild(ico(K.productos[id].i)); s.appendChild(document.createTextNode(K.productos[id].n)); ch.appendChild(s); });
      c.appendChild(ch); bc.appendChild(c);
    });
    if (K.sugeridos && K.sugeridos.length){
      var cs = card("Para añadir a la cesta");
      cs.appendChild(lista(K.sugeridos.map(function(x){ return "<b>" + x[0] + "</b>: " + x[1]; })));
      bc.appendChild(cs);
    }
  })();

  // ---------- almacenamiento ----------
  var KEY = P.claves.peso, KEYC = P.claves.cargas;
  var store = null;
  try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); store = localStorage; } catch(e) {}

  function valid(e){
    return e && /^\d{4}-\d{2}-\d{2}$/.test(e.fecha) && typeof e.peso === "number" && e.peso > 30 && e.peso < 250 &&
      (e.cintura == null || (typeof e.cintura === "number" && e.cintura > 40 && e.cintura < 200));
  }
  // Solo se comprueba la forma, no que el ejercicio siga en el plan: si el entrenador quita o cambia un ejercicio,
  // sus registros se conservan (en el navegador y en la copia) aunque no se muestren, y reaparecen si vuelve al plan.
  // Exigir EJ[e.id] aquí descartaba la sesión entera y el siguiente guardado la borraba para siempre.
  function validC(x){
    return x && /^\d{4}-\d{2}-\d{2}$/.test(x.fecha) && typeof x.dia === "string" && Array.isArray(x.ej) && x.ej.every(function(e){
      return e && typeof e.id === "string" && e.id !== "" && typeof e.kg === "number" && e.kg >= 0 && e.kg < 500 && Array.isArray(e.reps) && e.reps.length > 0 &&
        e.reps.every(function(r){ return Number.isInteger(r) && r >= 0 && r <= 60; });
    });
  }
  function leer(k, ok){ if (!store) return []; try { var d = JSON.parse(store.getItem(k) || "[]"); return Array.isArray(d) ? d.filter(ok) : []; } catch(e){ return []; } }
  function load(){ return leer(KEY, valid); }
  function save(d){ if (store) store.setItem(KEY, JSON.stringify(d)); }
  function loadC(){ return leer(KEYC, validC); }
  function saveC(d){ if (store) store.setItem(KEYC, JSON.stringify(d)); }

  // ---------- Cargas ----------
  var DIAS = Object.create(null); P.entreno.dias.forEach(function(d){ DIAS[d.id] = d; });
  function nombreDia(id){ return DIAS[id] ? DIAS[id].nombre : id; }
  function historial(id){
    var out = [];
    loadC().forEach(function(s){ s.ej.forEach(function(e){ if (e.id === id) out.push({fecha:s.fecha, dia:s.dia, kg:e.kg, reps:e.reps}); }); });
    return out.sort(function(a,b){ return a.fecha < b.fecha ? -1 : 1; });
  }
  // Pauta de un ejercicio en un día concreto: un mismo ejercicio puede tener distintas series según el día
  // (p. ej. 3 el lunes y 2 el viernes). Si el día ya no existe en el plan, se usa su primera aparición.
  function pauta(id, dia){
    var d = DIAS[dia], e = d && d.ej.filter(function(x){ return x.id === id; })[0];
    return e || EJ[id];
  }
  // Se juzga con la pauta del día en que se hizo la sesión.
  function tocaSubir(id, reg){ var e = pauta(id, reg.dia); return reg.reps.length >= e.s && reg.reps.every(function(r){ return r >= e.max; }); }
  // Qué toca hoy según la doble progresión, a partir de la última sesión (W1). La carga inicial la fija el entrenador:
  // sin registros no se sugiere ningún peso. eHoy es la pauta del día elegido (su mínimo y su incremento).
  function consejoHoy(eHoy, last){
    var s = el("div", null, "hoy");
    if (!last){ s.textContent = "Primera vez: usa el peso que te haya indicado tu entrenador y apúntalo."; return s; }
    if (tocaSubir(eHoy.id, last)){
      s.appendChild(el("span", "Sube peso", "sube"));
      var inc = typeof eHoy.inc === "number" && eHoy.inc > 0 ? eHoy.inc : null;
      s.appendChild(document.createTextNode(inc
        ? " Hoy: " + fmtKg(Math.round((last.kg + inc) * 100) / 100) + " kg y vuelve a " + eHoy.min + " reps."
        : " Hoy: súbelo lo mínimo posible y vuelve a " + eHoy.min + " reps."));
      return s;
    }
    var eAnt = pauta(eHoy.id, last.dia), faltan = [];
    for (var i = 0; i < Math.max(eAnt.s, last.reps.length); i++){
      var r = last.reps[i];
      if (r == null) faltan.push("serie " + (i+1) + " (sin hacer)");
      else if (r < eAnt.max) faltan.push("serie " + (i+1) + " (" + r + " → " + eAnt.max + ")");
    }
    s.textContent = faltan.length
      ? "Hoy: mantén " + fmtKg(last.kg) + " kg y busca una repetición más en " + faltan.join(", ") + "."
      : "Hoy: mantén " + fmtKg(last.kg) + " kg y busca llegar a " + eAnt.max + " reps en todas las series.";
    return s;
  }
  function textoReg(r){ return ddmm(r.fecha) + " · " + fmtKg(r.kg) + " kg × " + r.reps.join(", "); }
  function ultimasCargas(){
    return Object.keys(EJ).map(function(id){
      var hh = historial(id); if (!hh.length) return null;
      var u = hh[hh.length-1]; return {nombre:EJ[id].n, fecha:u.fecha, kg:u.kg, reps:u.reps, sube:tocaSubir(id, u)};
    }).filter(Boolean);
  }

  var sc = secciones.cargas;
  var cc = card("Apunta tu entreno");
  cc.appendChild(h("p", "Elige el día, escribe el peso y las repeticiones de cada serie y pulsa <b>Guardar</b>. Debajo de cada serie verás lo que hiciste la última vez."));
  cc.appendChild(h("p", "<b>Regla de doble progresión:</b> cuando hagas el tope del rango de repeticiones en <b>todas</b> las series con el RIR objetivo, la próxima vez sube peso y vuelve al mínimo del rango. Si no, mantén el peso y busca una repetición más.", "tip"));
  var cDias = el("div", null, "tabs2"); cc.appendChild(cDias);
  var lf = el("label", "Fecha"); lf.style.maxWidth = "200px"; var cFecha = el("input"); cFecha.type = "date"; cFecha.value = iso(new Date()); lf.appendChild(cFecha); cc.appendChild(lf);
  var cEj = el("div"); cEj.style.marginTop = "12px"; cc.appendChild(cEj);
  var rowG = el("div", null, "row"), bG = el("button", "Guardar entreno", "btn"); bG.type = "button"; rowG.appendChild(bG); cc.appendChild(rowG);
  var cMsg = el("div", null, "msg"); cMsg.setAttribute("role", "status"); cc.appendChild(cMsg);
  cc.appendChild(h("p", "Subir «lo mínimo» suele ser 2,5-5 kg en torso y 5-10 kg en piernas. En mancuernas, apunta el peso de una mancuerna.", "sub"));
  cc.appendChild(h("p", "La copia de seguridad de tus cargas y tu peso está en la pestaña <b>Peso</b>, en «Tus datos».", "sub"));
  sc.appendChild(cc);
  var ch = card("Historial por ejercicio"), cHist = el("div"); ch.appendChild(cHist); sc.appendChild(ch);

  var porDiaSemana = {};
  P.entreno.dias.forEach(function(d){
    var abrev = {"Lun":1,"Mar":2,"Mié":3,"Jue":4,"Vie":5,"Sáb":6,"Dom":0}[d.nombre.slice(0,3)];
    if (abrev != null && porDiaSemana[abrev] == null) porDiaSemana[abrev] = d.id;
  });
  var diaSel = porDiaSemana[new Date().getDay()] || P.entreno.dias[0].id;
  P.entreno.dias.forEach(function(d){ var b = el("button", d.nombre); b.type = "button"; b.dataset.dia = d.id; cDias.appendChild(b); });
  cDias.addEventListener("click", function(ev){ var b = ev.target.closest("button"); if (!b) return; diaSel = b.dataset.dia; renderC(); });
  cFecha.addEventListener("change", renderC);

  function renderC(){
    cDias.querySelectorAll("button").forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.dia === diaSel ? "true" : "false"); });
    var hoy = loadC().filter(function(x){ return x.fecha === cFecha.value && x.dia === diaSel; })[0];
    cEj.textContent = "";
    DIAS[diaSel].ej.forEach(function(e){
      var c = el("div", null, "ej"); c.dataset.id = e.id;
      c.appendChild(el("h4", e.n));
      c.appendChild(el("div", (e.st || e.s + " series") + " de " + e.min + "-" + e.max + " reps" + (e.rir != null && e.rir !== "" ? " · RIR " + e.rir : ""), "obj"));
      var prev = historial(e.id).filter(function(r){ return r.fecha < cFecha.value; });
      var last = prev.length ? prev[prev.length-1] : null;
      c.appendChild(el("div", last ? "Última vez: " + textoReg(last) : "Aún no hay registros.", "ult"));
      c.appendChild(consejoHoy(e, last));
      var guardado = hoy && hoy.ej.filter(function(x){ return x.id === e.id; })[0];
      var fila = el("div", null, "series");
      var lk = el("label", "Peso (kg)", "kg"), ik = el("input"); ik.inputMode = "decimal"; ik.className = "kgIn";
      ik.placeholder = last ? fmtKg(last.kg) : "kg"; if (guardado) ik.value = fmtKg(guardado.kg);
      lk.appendChild(ik); lk.appendChild(el("span", last ? "antes " + fmtKg(last.kg) : " ", "antes")); fila.appendChild(lk);
      // Si el plan ahora tiene menos series que las guardadas ese día, se muestran también las de más: si no, volver
      // a guardar las borraría sin avisar.
      for (var i = 0; i < Math.max(e.s, guardado ? guardado.reps.length : 0); i++){
        var lr = el("label", "Serie " + (i+1)), ir = el("input"); ir.inputMode = "numeric"; ir.className = "repIn";
        ir.placeholder = "reps";
        if (guardado && guardado.reps[i] != null) ir.value = String(guardado.reps[i]);
        lr.appendChild(ir); lr.appendChild(el("span", last && last.reps[i] != null ? "antes " + last.reps[i] : " ", "antes")); fila.appendChild(lr);
      }
      c.appendChild(fila); cEj.appendChild(c);
    });
    renderHist(); renderDatos();
  }

  bG.addEventListener("click", function(){
    var ses = {fecha:cFecha.value, dia:diaSel, ej:[]}, error = "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ses.fecha)) error = "Elige una fecha.";
    cEj.querySelectorAll(".ej").forEach(function(c){
      if (error) return;
      var kgTxt = c.querySelector(".kgIn").value.trim();
      var todas = Array.prototype.map.call(c.querySelectorAll(".repIn"), function(i){ return i.value.trim(); });
      var reps = todas.filter(function(v){ return v !== ""; });
      if (!kgTxt && !reps.length) return;
      // Cada posición es una serie («antes N» y el consejo de hoy dependen de ello): solo se pueden dejar en blanco
      // las últimas series, no una del medio.
      if (todas.slice(0, reps.length).indexOf("") !== -1){
        error = "En «" + EJ[c.dataset.id].n + "», apunta las series en orden: solo puedes dejar en blanco las últimas."; return;
      }
      var kg = num(kgTxt), r = reps.map(Number);
      if (kg === null || isNaN(kg) || kg < 0 || kg >= 500 || !r.length || !r.every(function(x){ return Number.isInteger(x) && x >= 0 && x <= 60; })){
        error = "Revisa «" + EJ[c.dataset.id].n + "»: peso en kg y repeticiones en números enteros."; return;
      }
      ses.ej.push({id:c.dataset.id, kg:kg, reps:r});
    });
    if (!error && !ses.ej.length) error = "No has apuntado ningún ejercicio.";
    if (error){ cMsg.style.color = "var(--warn)"; cMsg.textContent = error; return; }
    var n = ses.ej.length, todasC = loadC();
    // Si ya había una sesión de esa fecha y ese día, se sustituye, pero se conservan los ejercicios que el formulario
    // no muestra (quitados del plan o movidos a otro día): si no, volver a guardar los borraría.
    var enForm = Object.create(null); cEj.querySelectorAll(".ej").forEach(function(c){ enForm[c.dataset.id] = true; });
    todasC.forEach(function(x){
      if (x.fecha === ses.fecha && x.dia === ses.dia) x.ej.forEach(function(e){ if (!enForm[e.id]) ses.ej.push(e); });
    });
    var d = todasC.filter(function(x){ return !(x.fecha === ses.fecha && x.dia === ses.dia); });
    d.push(ses); d.sort(function(a,b){ return a.fecha < b.fecha ? -1 : 1; }); saveC(d);
    cMsg.style.color = ""; cMsg.textContent = "Entreno guardado: " + n + (n === 1 ? " ejercicio." : " ejercicios.");
    renderC();
  });

  function renderHist(){
    cHist.textContent = ""; var alguno = false;
    Object.keys(EJ).forEach(function(id){
      var hh = historial(id); if (!hh.length) return; alguno = true;
      var det = el("details"); det.appendChild(el("summary", EJ[id].n + " · " + fmtKg(hh[0].kg) + " → " + fmtKg(hh[hh.length-1].kg) + " kg"));
      var ul = el("ul");
      hh.slice().reverse().forEach(function(r){ var li = el("li", textoReg(r)); if (tocaSubir(id, r)) li.appendChild(el("span", "Sube peso", "sube")); ul.appendChild(li); });
      det.appendChild(ul); cHist.appendChild(det);
    });
    var todas = loadC(), fuera = Object.create(null);
    todas.forEach(function(x){ x.ej.forEach(function(e){ if (!EJ[e.id]) fuera[e.id] = true; }); });
    var nf = Object.keys(fuera).length;
    if (!alguno) cHist.appendChild(el("p", nf ? "Aún no hay registros de los ejercicios de tu plan actual." : "Cuando guardes tu primer entreno, aquí verás cómo progresa cada ejercicio."));
    if (nf) cHist.appendChild(el("p", "Hay registros de " + (nf === 1 ? "1 ejercicio que ya no está" : nf + " ejercicios que ya no están") + " en tu plan. No se muestran, pero se conservan en este navegador y en la copia; si vuelven al plan, reaparecen.", "sub"));
    if (todas.length){
      var det2 = el("details"); det2.appendChild(el("summary", "Borrar un entreno"));
      todas.slice().reverse().forEach(function(x){
        var p = el("p", ddmm(x.fecha) + "/" + x.fecha.slice(0,4) + " · " + nombreDia(x.dia) + " "), b = el("button", "Borrar", "btn del"); b.type = "button";
        b.addEventListener("click", function(){
          // Avisa si se llevan por delante registros que no se ven (ejercicios que ya no están en el plan).
          var ocultos = x.ej.filter(function(e){ return !EJ[e.id]; }).length;
          if (!confirm("¿Borrar el entreno del " + ddmm(x.fecha) + " (" + nombreDia(x.dia) + ")?" + (ocultos
            ? " Incluye " + (ocultos === 1 ? "1 ejercicio que ya no está" : ocultos + " ejercicios que ya no están") + " en tu plan y no se ve en el historial."
            : ""))) return;
          saveC(loadC().filter(function(y){ return !(y.fecha === x.fecha && y.dia === x.dia); })); renderC();
        });
        p.appendChild(b); det2.appendChild(p);
      });
      cHist.appendChild(det2);
    }
  }

  // ---------- Peso ----------
  var sr = secciones.registro;
  // Cifra principal: la media de la semana, no la pesada del día (S2), y aviso neutro si hay pocas pesadas (S3).
  var c0 = card(), hero = el("div", null, "hero"); hero.setAttribute("role", "status"); c0.appendChild(hero); sr.appendChild(c0);
  var c1 = card("Apunta tu peso");
  c1.appendChild(h("p", "Pésate <b>en ayunas, después de ir al baño</b>, entre 3 y 7 mañanas por semana. La cintura, una vez por semana, a la altura del ombligo."));
  var form = el("form"); form.autocomplete = "off";
  function campo(txt, tipo){ var l = el("label", txt), i = el("input"); if (tipo === "date") i.type = "date"; else { i.type = "text"; i.inputMode = "decimal"; } l.appendChild(i); form.appendChild(l); return i; }
  var fFecha = campo("Fecha", "date"), fPeso = campo("Peso (kg)"), fCin = campo("Cintura (cm, opcional)");
  fFecha.required = true; fPeso.required = true; fPeso.placeholder = "Ej.: 82,4"; fCin.placeholder = "Opcional"; fFecha.value = iso(new Date());
  var bS = el("button", "Guardar", "btn"); bS.type = "submit"; form.appendChild(bS); c1.appendChild(form);
  var msg = el("div", null, "msg"); msg.setAttribute("role", "status"); c1.appendChild(msg);
  if (!store) c1.appendChild(h("p", "Este navegador no deja guardar datos. Abre la página desde su dirección web en Safari o Chrome.", "note"));
  sr.appendChild(c1);
  var c2 = card("Medias semanales");
  c2.appendChild(el("p", "La que cuenta es la media de cada semana (de lunes a domingo), no la pesada de un día: el peso sube y baja unos cientos de gramos de un día a otro por agua y comida.", "sub"));
  var graf = el("div", null, "graf"), tSem = el("table"), wS = el("div", null, "scroll"); wS.appendChild(tSem);
  c2.appendChild(graf); c2.appendChild(wS); sr.appendChild(c2);
  var c3 = card("Enviar por WhatsApp");
  c3.appendChild(el("p", "Pulsa el botón y pega el texto por WhatsApp antes de cada revisión. Incluye tus pesadas y la última carga de cada ejercicio."));
  var rowC = el("div", null, "row"), bCop = el("button", "Copiar resumen", "btn"); bCop.type = "button"; rowC.appendChild(bCop); c3.appendChild(rowC);
  var ta = el("textarea"); ta.readOnly = true; ta.hidden = true; c3.appendChild(ta); sr.appendChild(c3);
  var c4 = card("Todas las pesadas"), tDias = el("table"), wD = el("div", null, "scroll"); wD.appendChild(tDias); c4.appendChild(wD);
  sr.appendChild(c4);

  // ---------- Tus datos: copia, recuperación y borrado (S1) ----------
  var KEYCOPIA = KEY + "-copia";
  var c5 = card("Tus datos");
  c5.appendChild(h("p", "Tus pesadas y tus cargas se guardan <b>solo en este navegador</b>, sin cifrar: no se envían a ningún sitio, pero las puede ver cualquiera que use este móvil. Si borras los datos del navegador, usas el modo incógnito o cambias de móvil, <b>se pierden</b>. Descarga una copia de vez en cuando, por ejemplo antes de cada revisión.", "note"));
  c5.appendChild(el("p", "La copia contiene tu peso: guárdala en un sitio tuyo y envíala solo por un canal privado, como un mensaje directo a tu entrenador.", "sub"));
  var dEstado = el("p", null, "sub"); c5.appendChild(dEstado);
  var rowB = el("div", null, "row"), bExp = el("button", "Descargar copia", "btn sec"); bExp.type = "button";
  var lImp = el("label", "Recuperar copia", "btn sec"); lImp.style.cssText = "flex-direction:row;color:var(--accent)";
  var fImp = el("input"); fImp.type = "file"; fImp.accept = "application/json,.json"; fImp.hidden = true; lImp.appendChild(fImp);
  var bBor = el("button", "Borrar todo", "btn del"); bBor.type = "button";
  rowB.appendChild(bExp); rowB.appendChild(lImp); rowB.appendChild(bBor); c5.appendChild(rowB);
  // Confirmación en la página, sin ventanas emergentes (Q3).
  var conf = el("div", null, "confirma"); conf.hidden = true;
  var confTxt = el("p"), rowConf = el("div", null, "row");
  var bConfExp = el("button", "Descargar copia antes", "btn sec"), bConfSi = el("button", "Sí, borrar todo", "btn peligro"), bConfNo = el("button", "Cancelar", "btn sec");
  [bConfExp, bConfSi, bConfNo].forEach(function(b){ b.type = "button"; rowConf.appendChild(b); });
  conf.appendChild(confTxt); conf.appendChild(rowConf); c5.appendChild(conf);
  var dMsg = el("div", null, "msg"); dMsg.setAttribute("role", "status"); c5.appendChild(dMsg);
  // Antes de «Todas las pesadas», que crece con el tiempo: así no queda al fondo de la página.
  c5.classList.add("datos"); sr.insertBefore(c5, c4);

  function diasDesde(s){ return Math.round((parseDate(iso(new Date())).getTime() - parseDate(s).getTime()) / 864e5); }
  function renderDatos(){
    var np = load().length, nc = loadC().length, u = null;
    try { u = store && store.getItem(KEYCOPIA); } catch(e) {}
    if (u && !/^\d{4}-\d{2}-\d{2}$/.test(u)) u = null;
    if (!np && !nc) dEstado.textContent = "Aún no hay datos guardados en este navegador.";
    else if (!u) dEstado.textContent = "Aún no has descargado ninguna copia (" + np + " pesadas y " + nc + " entrenos guardados).";
    else { var n = diasDesde(u);
      dEstado.textContent = "Última copia: " + (n <= 0 ? "hoy" : n === 1 ? "ayer" : "hace " + n + " días") + " (" + ddmm(u) + "/" + u.slice(0,4) + ")."; }
    bBor.disabled = !np && !nc;
    // Si la confirmación está abierta y los datos cambian (se recupera una copia, se apunta algo), recalcula lo que
    // se va a borrar para que el texto diga siempre la verdad.
    if (!conf.hidden) textoConf();
  }
  function decir(txt, aviso){ dMsg.style.color = aviso ? "var(--warn)" : ""; dMsg.textContent = txt; }

  function weeks(d){
    var m = {};
    d.forEach(function(e){
      var k = monday(e.fecha);
      (m[k] = m[k] || {inicio:k, pesos:[], cintura:null, fc:""}).pesos.push(e.peso);
      if (e.cintura != null && e.fecha >= m[k].fc) { m[k].cintura = e.cintura; m[k].fc = e.fecha; }
    });
    return Object.keys(m).sort().map(function(k){ var w = m[k]; w.media = w.pesos.reduce(function(a,b){ return a+b; }, 0) / w.pesos.length; return w; });
  }

  form.addEventListener("submit", function(ev){
    ev.preventDefault();
    var e = {fecha: fFecha.value, peso: num(fPeso.value), cintura: num(fCin.value)};
    if (!valid(e)) { msg.textContent = "Revisa los datos: peso en kg (por ejemplo 82,4) y cintura en cm."; msg.style.color = "var(--warn)"; return; }
    var d = load().filter(function(x){ return x.fecha !== e.fecha; });
    d.push(e); d.sort(function(a,b){ return a.fecha < b.fecha ? -1 : 1; }); save(d);
    msg.style.color = ""; msg.textContent = "Guardado: " + ddmm(e.fecha) + " · " + fmt(e.peso) + " kg" + (e.cintura != null ? " · " + fmt(e.cintura) + " cm" : "");
    fPeso.value = ""; fCin.value = ""; render();
  });

  // Cambio entre dos medias, calculado con las cifras redondeadas que se ven (sin «+0,0 kg»). Color neutro siempre.
  function cambio(a, b){
    var dif = Math.round(a*10)/10 - Math.round(b*10)/10; if (Math.abs(dif) < 0.05) return null;
    var pct = dif / b * 100;
    return (dif > 0 ? "+" : "") + fmt(dif) + " kg (" + (pct > 0 ? "+" : "") + fmt(pct) + " %)";
  }
  function renderHero(w){
    hero.textContent = "";
    if (!w.length){ hero.appendChild(el("p", "Cuando apuntes tus pesadas, aquí verás la media de tu semana.", "sub")); return; }
    var x = w[w.length-1], enCurso = x.inicio === monday(iso(new Date()));
    hero.appendChild(el("div", enCurso ? "Media de esta semana (en curso)" : "Media de la semana del " + ddmm(x.inicio), "eti"));
    var v = el("div", null, "valor"); v.appendChild(document.createTextNode(fmt(x.media))); v.appendChild(el("small", " kg")); hero.appendChild(v);
    var det = x.pesos.length + (x.pesos.length === 1 ? " pesada" : " pesadas");
    if (w.length > 1){
      var p = w[w.length-2], cb = cambio(x.media, p.media);
      det += " · " + (cb ? cb + " respecto a" : "igual que") + " la semana del " + ddmm(p.inicio);
    }
    hero.appendChild(el("div", det, "sub"));
    if (x.pesos.length < 3) hero.appendChild(el("p", (enCurso ? "Esta semana hay " : "Esa semana hubo ") + (x.pesos.length === 1 ? "1 pesada" : x.pesos.length + " pesadas") + "; con 3 o más la media es más fiable.", "sub"));
  }

  function render(){
    var d = load(), w = weeks(d);
    renderHero(w); renderDatos();
    tSem.textContent = "";
    var hr = el("tr"); ["Semana","Nº","Media","Cambio","Cintura"].forEach(function(x){ hr.appendChild(el("th", x)); }); tSem.appendChild(hr);
    if (!w.length){ var r0 = el("tr"), c0 = el("td", "Aún no hay datos."); c0.colSpan = 5; r0.appendChild(c0); tSem.appendChild(r0); }
    w.forEach(function(x, i){
      var r = el("tr");
      r.appendChild(el("td", ddmm(x.inicio))); r.appendChild(el("td", String(x.pesos.length))); r.appendChild(el("td", fmt(x.media) + " kg"));
      if (i === 0) r.appendChild(el("td", "–"));
      else r.appendChild(el("td", cambio(x.media, w[i-1].media) || "="));
      r.appendChild(el("td", x.cintura != null ? fmt(x.cintura) + " cm" : "–"));
      tSem.appendChild(r);
    });
    tDias.textContent = "";
    var hd = el("tr"); ["Fecha","Peso","Cintura",""].forEach(function(x){ hd.appendChild(el("th", x)); }); tDias.appendChild(hd);
    d.slice().reverse().forEach(function(e){
      var r = el("tr");
      r.appendChild(el("td", ddmm(e.fecha) + "/" + e.fecha.slice(0,4))); r.appendChild(el("td", fmt(e.peso) + " kg"));
      r.appendChild(el("td", e.cintura != null ? fmt(e.cintura) + " cm" : "–"));
      var c = el("td"), b = el("button", "Borrar", "btn del"); b.type = "button";
      b.addEventListener("click", function(){ if (!confirm("¿Borrar la pesada del " + ddmm(e.fecha) + "?")) return; save(load().filter(function(x){ return x.fecha !== e.fecha; })); render(); });
      c.appendChild(b); r.appendChild(c); tDias.appendChild(r);
    });
    chart(d, w);
  }

  // Gráfico de dos líneas (S2): cada pesada, fina y clara, y la media semanal, gruesa. SVG propio, sin librerías.
  // Colores comprobados con el validador de la skill dataviz (contraste, croma y daltonismo) sobre fondo blanco.
  var COL_DIA = "#5b8fd6", COL_MEDIA = "#008574", DSEM = ["dom","lun","mar","mié","jue","vie","sáb"];
  function chart(d, w){
    graf.textContent = "";
    if (!w.length) return;
    var ws = w.slice(-12), desde = ws[0].inicio;
    var dd = d.filter(function(e){ return e.fecha >= desde; });
    if (dd.length < 2){ graf.appendChild(el("p", "El gráfico aparece a partir de la segunda pesada.", "sub")); return; }
    var mediaDe = {}; ws.forEach(function(x){ mediaDe[x.inicio] = x.media; });

    var ley = el("div", null, "leyenda");
    [["dia", "Cada pesada"], ["media", "Media de la semana"]].forEach(function(x){ var s = el("span"); s.appendChild(el("i", null, x[0])); s.appendChild(document.createTextNode(x[1])); ley.appendChild(s); });
    graf.appendChild(ley);

    // Se dibuja al ancho real de la tarjeta para que los textos no encojan en el móvil.
    // main tiene 16 px de margen por lado y la tarjeta 18 px más 1 px de borde: 70 px en total. graf no sirve
    // porque la pestaña puede estar oculta (ancho 0) al dibujar.
    var W = Math.max(250, Math.min(760, (graf.clientWidth || main.clientWidth - 70))), H = W < 480 ? 220 : 260, L = 36, R = 44, T = 14, B = 28, NS = "http://www.w3.org/2000/svg";
    var f0 = dd[0].fecha, f1 = dd[dd.length-1].fecha;
    var t0 = parseDate(f0).getTime(), t1 = parseDate(f1).getTime(); if (t1 === t0) t1 = t0 + 864e5;
    var vals = dd.map(function(e){ return e.peso; }).concat(ws.map(function(x){ return x.media; }));
    var mn = Math.min.apply(null, vals) - 0.3, mx = Math.max.apply(null, vals) + 0.3, rng = mx - mn;
    var step = rng <= 2 ? 0.5 : rng <= 5 ? 1 : rng <= 12 ? 2 : 5;
    var lo = Math.floor(mn / step) * step, hi = Math.ceil(mx / step) * step;
    function X(s){ return L + (parseDate(s).getTime() - t0) / (t1 - t0) * (W - L - R); }
    function Y(v){ return T + (hi - v) / (hi - lo) * (H - T - B); }
    var svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("width", "100%");
    svg.setAttribute("role", "img");
    var ult = ws[ws.length-1];
    svg.setAttribute("aria-label", "Evolución del peso desde el " + ddmm(f0) + ": " + dd.length + " pesadas; media de la última semana " + fmt(ult.media) + " kg. Los datos están en la tabla de debajo.");
    function add(tag, attrs, txt){ var n = document.createElementNS(NS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); if (txt) n.textContent = txt; svg.appendChild(n); return n; }

    // Rejilla y ejes, discretos.
    for (var v = lo; v <= hi + 1e-9; v += step){
      add("line", {x1:L, x2:W-R, y1:Y(v), y2:Y(v), stroke:"#e4e0da", "stroke-width":1});
      add("text", {x:L-6, y:Y(v)+4, "text-anchor":"end"}, step < 1 ? fmt(v) : String(Math.round(v)));
    }
    var lunes = [], m = parseDate(monday(f0)); if (iso(m) < f0) m.setDate(m.getDate() + 7);
    for (; iso(m) <= f1; m.setDate(m.getDate() + 7)) lunes.push(iso(m));
    if (!lunes.length) lunes = [f0];
    var cada = Math.ceil(lunes.length / (W < 420 ? 4 : 6));
    lunes.forEach(function(s, i){ if (i % cada) return; add("text", {x:X(s), y:H-10, "text-anchor":"middle"}, ddmm(s)); });

    // Línea de cada pesada.
    add("polyline", {points: dd.map(function(e){ return X(e.fecha) + "," + Y(e.peso); }).join(" "), fill:"none", stroke:COL_DIA, "stroke-width":1.5, "stroke-linejoin":"round", "stroke-linecap":"round"});
    dd.forEach(function(e){ add("circle", {cx:X(e.fecha), cy:Y(e.peso), r:3.5, fill:COL_DIA, stroke:"#fff", "stroke-width":1.5}); });

    // Línea de la media: un punto por semana a mitad de semana (jueves), sin salirse de las fechas con datos.
    // Con una sola semana, un tramo horizontal entre su primera y su última pesada.
    function enRango(s){ return s < f0 ? f0 : s > f1 ? f1 : s; }
    var pts;
    if (ws.length === 1) pts = [[X(f0), Y(ult.media)], [X(f1), Y(ult.media)]];
    else pts = ws.map(function(x){ var j = parseDate(x.inicio); j.setDate(j.getDate() + 3); return [X(enRango(iso(j))), Y(x.media)]; });
    add("polyline", {points: pts.map(function(p){ return p.join(","); }).join(" "), fill:"none", stroke:COL_MEDIA, "stroke-width":3, "stroke-linejoin":"round", "stroke-linecap":"round"});
    var fin = pts[pts.length-1];
    add("circle", {cx:fin[0], cy:fin[1], r:4.5, fill:COL_MEDIA, stroke:"#fff", "stroke-width":2});
    add("text", {x:fin[0]+8, y:fin[1]+4, "class":"fin"}, fmt(ult.media));

    // Al tocar o pasar el ratón: línea vertical y la pesada más cercana con la media de su semana.
    var cruz = add("line", {y1:T, y2:H-B, stroke:"#9aa3ad", "stroke-width":1, visibility:"hidden"});
    var caja = el("div"); caja.style.position = "relative"; caja.appendChild(svg);
    var tip = el("div", null, "tipgraf"); tip.hidden = true; caja.appendChild(tip);
    function mostrar(ev){
      var rc = svg.getBoundingClientRect(); if (!rc.width) return;
      var x = (ev.clientX - rc.left) / rc.width * W, best = dd[0];
      dd.forEach(function(e){ if (Math.abs(X(e.fecha) - x) < Math.abs(X(best.fecha) - x)) best = e; });
      var bx = X(best.fecha); cruz.setAttribute("x1", bx); cruz.setAttribute("x2", bx); cruz.setAttribute("visibility", "visible");
      tip.textContent = "";
      tip.appendChild(el("b", DSEM[parseDate(best.fecha).getDay()] + " " + ddmm(best.fecha) + ": " + fmt(best.peso) + " kg"));
      tip.appendChild(el("div", "Media de su semana: " + fmt(mediaDe[monday(best.fecha)]) + " kg"));
      tip.hidden = false;
      var px = bx / W * rc.width; tip.style.left = Math.max(0, Math.min(rc.width - tip.offsetWidth, px - tip.offsetWidth / 2)) + "px";
    }
    function ocultar(){ tip.hidden = true; cruz.setAttribute("visibility", "hidden"); }
    svg.addEventListener("pointermove", mostrar); svg.addEventListener("pointerdown", mostrar); svg.addEventListener("pointerleave", function(ev){ if (ev.pointerType === "mouse") ocultar(); });
    graf.appendChild(caja);
    if (w.length > ws.length) graf.appendChild(el("p", "El gráfico muestra las últimas 12 semanas con pesadas; la tabla, todas.", "sub"));
  }

  bCop.addEventListener("click", function(){
    var d = load(), w = weeks(d), lines = ["Mi registro"];
    w.forEach(function(x){
      lines.push(""); lines.push("Semana del " + ddmm(x.inicio) + ": media " + fmt(x.media) + " kg (" + x.pesos.length + (x.pesos.length === 1 ? " pesada)" : " pesadas)") + (x.cintura != null ? ", cintura " + fmt(x.cintura) + " cm" : ""));
      d.filter(function(e){ return monday(e.fecha) === x.inicio; }).forEach(function(e){ lines.push("  " + ddmm(e.fecha) + ": " + fmt(e.peso) + " kg" + (e.cintura != null ? " · " + fmt(e.cintura) + " cm" : "")); });
    });
    var ult = ultimasCargas();
    if (ult.length){ lines.push(""); lines.push("Cargas (última vez de cada ejercicio)");
      ult.forEach(function(u){ lines.push("  " + u.nombre + ": " + ddmm(u.fecha) + " · " + fmtKg(u.kg) + " kg × " + u.reps.join(", ") + (u.sube ? " → toca subir" : "")); }); }
    var txt = lines.join("\n");
    function fallback(){ ta.hidden = false; ta.value = txt; ta.focus(); ta.select(); }
    if (navigator.clipboard && window.isSecureContext){
      navigator.clipboard.writeText(txt).then(function(){ ta.hidden = true; bCop.textContent = "✓ Copiado"; setTimeout(function(){ bCop.textContent = "Copiar resumen"; }, 2000); }, fallback);
    } else fallback();
  });

  // Descarga: mismo formato de siempre (version 2) para que las copias antiguas y nuevas sigan siendo compatibles (Q2).
  // El nombre del fichero no lleva el nombre de la persona.
  function descargar(){
    var blob = new Blob([JSON.stringify({version:2, peso:load(), cargas:loadC()}, null, 1)], {type:"application/json"});
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "mi-plan-copia-" + iso(new Date()) + ".json"; document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500);
    try { if (store) store.setItem(KEYCOPIA, iso(new Date())); } catch(e) {}
    renderDatos(); decir("Copia preparada: comprueba que está en tu carpeta de descargas (en el iPhone, en la app Archivos). Si no está, vuelve a pulsar el botón.");
  }
  bExp.addEventListener("click", descargar);
  bConfExp.addEventListener("click", descargar);

  // Recuperar: se mezcla con lo que ya hay; si una fecha (o fecha y día de entreno) está en los dos con valores
  // distintos, manda la copia y se dice cuántos se han sustituido. Las dos claves se escriben juntas: si falla una,
  // se deja todo como estaba.
  fImp.addEventListener("change", function(ev){
    var f = ev.target.files[0]; if (!f) return;
    if (!store){ decir("Este navegador no deja guardar datos: no se puede recuperar la copia.", true); ev.target.value = ""; return; }
    var rd = new FileReader();
    rd.onload = function(){
      ev.target.value = "";
      var inc, incC = [];
      try {
        var raw = JSON.parse(rd.result);
        if (Array.isArray(raw)) inc = raw;
        else if (raw && Array.isArray(raw.peso)) { inc = raw.peso; incC = Array.isArray(raw.cargas) ? raw.cargas : []; }
        else throw 0;
      } catch(e){ decir("Ese fichero no es una copia válida.", true); return; }
      var tot = inc.length + incC.length;
      inc = inc.filter(valid); incC = incC.filter(validC);
      var fuera = tot - inc.length - incC.length, cambian = 0;
      function mezclar(actual, nuevos, clave){
        var m = {}; actual.forEach(function(x){ m[clave(x)] = x; });
        nuevos.forEach(function(x){ var k = clave(x); if (m[k] && JSON.stringify(m[k]) !== JSON.stringify(x)) cambian++; m[k] = x; });
        return Object.keys(m).sort().map(function(k){ return m[k]; });
      }
      var nP = mezclar(load(), inc, function(e){ return e.fecha; });
      var nC = mezclar(loadC(), incC, function(x){ return x.fecha + "|" + x.dia; });
      var antesP = store.getItem(KEY), antesC = store.getItem(KEYC);
      try { save(nP); saveC(nC); }
      catch(e){
        try { [[KEY, antesP], [KEYC, antesC]].forEach(function(p){ if (p[1] == null) store.removeItem(p[0]); else store.setItem(p[0], p[1]); }); } catch(e2) {}
        decir("No se ha podido guardar la copia en este navegador (puede que no quede espacio). Tus datos siguen como estaban.", true); return;
      }
      render(); renderC();
      decir("Copia recuperada: " + inc.length + " pesadas y " + incC.length + " entrenos." +
        (cambian ? " " + cambian + (cambian === 1 ? " registro ya existía con otros valores y se ha sustituido" : " registros ya existían con otros valores y se han sustituido") + " por los de la copia." : "") +
        (fuera ? " " + fuera + (fuera === 1 ? " registro no se ha podido leer" : " registros no se han podido leer") + " (datos incompletos o dañados): coméntaselo a tu entrenador." : ""), fuera > 0 || cambian > 0);
    };
    rd.readAsText(f);
  });

  // Borrar todo: confirmación en dos pasos dentro de la página. Solo borra las claves de este plan.
  function textoConf(){
    var np = load().length, nc = loadC().length;
    confTxt.textContent = "Se borrarán de este navegador " + np + (np === 1 ? " pesada" : " pesadas") + " y " + nc + (nc === 1 ? " entreno" : " entrenos") + ", además del nombre guardado. No se puede deshacer: si no tienes copia, descárgala antes.";
  }
  bBor.addEventListener("click", function(){ textoConf(); conf.hidden = false; bBor.hidden = true; decir(""); });
  bConfNo.addEventListener("click", function(){ conf.hidden = true; bBor.hidden = false; });
  bConfSi.addEventListener("click", function(){
    try { [KEY, KEYC, claveNombre, KEYCOPIA].forEach(function(k){ store.removeItem(k); }); }
    catch(e){ decir("No se han podido borrar los datos.", true); return; }
    // El nombre también: se quita de la cabecera y del enlace (#Nombre) para que no se vuelva a guardar al recargar.
    nombre = null; document.title = P.titulo; head.querySelector("h1").textContent = P.titulo;
    if (mt) mt.setAttribute("content", P.titulo);
    try { if (location.hash) history.replaceState(null, "", location.pathname + location.search); } catch(e) {}
    conf.hidden = true; bBor.hidden = false; render(); renderC(); decir("Datos borrados de este navegador.");
  });

  var anchoAnt = main.clientWidth, tRes = null;
  window.addEventListener("resize", function(){
    clearTimeout(tRes);
    tRes = setTimeout(function(){ if (main.clientWidth !== anchoAnt){ anchoAnt = main.clientWidth; var d = load(); chart(d, weeks(d)); } }, 200);
  });

  render();
  renderC();
})();
