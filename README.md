# Mi plan

Páginas estáticas de planes de entrenamiento y nutrición, publicadas con GitHub Pages en
`https://zunay88.github.io/plan-entreno/<alias>/`.

**Repositorio público:** aquí solo va el plan (rutina, dieta, consejos). Nunca nombres reales, pesos, medidas ni
datos de salud. Lo que cada persona apunta (peso, cargas) se guarda solo en el navegador de su móvil.
Tampoco van los macros en g/kg (ni notas del tipo «sobre ~N kg»): junto a los gramos, dividir uno entre otro da el
peso corporal. En `datos.js`, cada macro es `[nombre, gramos, kcal, % de la barra, color]`; el g/kg se queda en el
expediente privado.

## Estructura
- `comun/plan.js` y `comun/plan.css`: la página, igual para todos. Un arreglo aquí llega a todos los planes.
- `<alias>/datos.js`: el plan de cada persona (`window.PLAN`).
- `comun/catalogo.js`: alimentos de la lista de la compra común, con la unidad fácil de contar de cada uno (rebanada,
  bolsita, lata…), sus valores por 100 g transcritos de la etiqueta y su frecuencia (a diario, a veces, ocasional).
  Revisarlo cada 3 meses o cuando cambie un envase. **No cambiar el `id` de un producto** que use algún plan.
- `<alias>/index.html`: cáscara con un cargador que pide los anteriores (lista `ARCHIVOS`); es igual en todas las
  carpetas. Sin `catalogo.js` en `ARCHIVOS`, la pestaña Comida se ve como antes (sin «Sin pesar» ni «Intercambios»).
- `comun/version.json`: la versión publicada (`{"v": "AAAAMMDD-N"}`). Ver «Publicar un cambio».
- `ejemplo/`: un plan con **datos inventados**, para probar la plantilla y como punto de partida de un alta nueva.
- `index.html` de la raíz: redirige a `g/`, porque fue el primer enlace que se repartió.

## Publicar un cambio (caché)
GitHub Pages deja cada fichero 10 min en la caché del navegador (`Cache-Control: max-age=600`) y no deja cambiarlo.
Para que se vea al momento, el cargador de `<alias>/index.html` pide `comun/version.json` sin caché y carga los
ficheros con `?v=<versión>`.
- **En cada subida que cambie `comun/` o un `datos.js`, subir también el número de `comun/version.json`**
  (`20261208-1`, `20261208-2`… o la fecha del día). Si se olvida, no se rompe nada: el cambio tarda hasta 10 min,
  como antes.
- Al volver a la página (en el iPhone, la que está en la pantalla de inicio se reanuda sin recargarse), comprueba la
  versión y, si hay una nueva, muestra un aviso con el botón «Actualizar». No recarga sola, para no perder series sin
  guardar.
- Sin conexión, o si `version.json` tarda más de 3 s, usa la última versión conocida.
- Un cambio en el propio `<alias>/index.html` sí puede tardar hasta 10 min: tocarlo lo menos posible.

## Nombre de cada persona
El nombre no se escribe en ningún fichero. Va en el enlace que se le manda, detrás de `#`:
`https://zunay88.github.io/plan-entreno/<alias>/#<Nombre>`. Lo que sigue a `#` no llega al servidor; la página
muestra «Plan de <Nombre>» y lo guarda en el navegador. Sin `#`, muestra el título de `datos.js`.

## Añadir una persona
1. Copiar la carpeta `ejemplo/` con un alias nuevo, corto y sin nombre real (no copiar la de otra persona).
2. En `<alias>/datos.js`, cambiar **`claves`** a `plan-<alias>-registro-v1` y `plan-<alias>-cargas-v1`. Todas las
   páginas comparten el mismo dominio: si dos personas usan las mismas claves en un mismo móvil, sus registros se
   mezclan.
3. Rellenar el resto de `datos.js` con su plan y subir los cambios. Los campos de cada ejercicio están explicados al
   principio de `ejemplo/datos.js`; `inc` (kg que se suben cuando toca) es opcional.

## Cambiar un plan
Editar `<alias>/datos.js` y subirlo. Los registros no se pierden mientras no cambien sus `claves`.
Los `id` de los ejercicios enlazan el historial de cargas: **no cambiar nunca el `id` de un ejercicio que ya tiene
registros** (ni para corregir una errata). Si el ejercicio cambia, darle un `id` nuevo. Los registros de un ejercicio
que se quita del plan no se borran: se conservan en el navegador y en la copia sin mostrarse, y reaparecen si vuelve
al plan con el mismo `id`.

## Lo que ve cada persona
- **Peso:** la media de la semana como cifra principal (con aviso si hay menos de 3 pesadas), un gráfico con cada
  pesada y la media semanal (últimas 12 semanas), la tabla de medias y el resumen para WhatsApp.
- **Tus datos (pestaña Peso):** descargar copia (JSON `version: 2`, sin nombre en el fichero), recuperarla (se mezcla
  con lo que haya y avisa de lo que no se puede leer) y borrar todo lo de ese plan, con confirmación en la página.
  Recordar en cada revisión que descarguen una copia: el navegador no guarda copia de seguridad.
- **Cargas:** lo que hizo la última vez bajo cada serie y qué toca hoy según la doble progresión.
- **Comida › Sin pesar:** el día tipo en unidades (`comida.sinPesar` en `datos.js`, explicado en `ejemplo/datos.js`),
  con gramos y calorías calculados con el catálogo, más cuánto es cada unidad y las medidas caseras de la AESAN.
  Comprobar que el total del día cuadra con `comida.total` antes de subirlo.
- **Comida › menú por días (opcional):** con `comida.semana` en `datos.js` (explicado en `ejemplo/datos.js`) sale
  una fila de días que se abre en el de hoy y cambia «Con báscula» y «Sin pesar». Los días sin menú propio muestran
  el día tipo. Comprobar que cada día cuadra con `comida.total`.
- **Comida › colores e intercambios calculados:** proteína, hidratos, grasa y verdura con su color y leyenda. En «Con
  báscula», si la comida es una lista de `[macro, texto]` (ver `ejemplo/datos.js`); en «Sin pesar», del catálogo. En
  «Intercambios», cada ración del día con alternativas de la misma familia que dan lo mismo de su macro principal,
  primero lo que ya sale en su menú, con aviso si cambia mucho la grasa o la proteína. El campo `nc` del catálogo
  saca un producto de las alternativas (la proteína en polvo).
- **Comida › Intercambios:** frecuencias, «cambios que suman» y productos que conviene añadir. Nunca «prohibido».
- Cambiar el formato de la copia o de las claves obliga a migrar los datos guardados: no hacerlo sin una migración.

## Probar cambios
Servir la carpeta en local (`python -m http.server 8765 --bind 127.0.0.1`) y abrir
`http://127.0.0.1:8765/ejemplo/`. Para tener datos, usar «Recuperar copia» con un fichero de datos inventados.
