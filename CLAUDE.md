# Bitácora de IA & Startups — landing page personal

Landing page de una sola página (SPA estática, sin framework ni build step) para
documentar en público el aprendizaje de Sofía en Inteligencia Artificial y
startups: métricas de experimentos, bitácora estilo blog y resumen de eventos.

## Flujo de trabajo para features nuevos

Para cualquier feature o cambio nuevo que se pida en este proyecto, seguir
este proceso en orden:

1. **Entender el feature** — antes de tocar código, confirmar qué se pide:
   alcance, para qué sirve, qué problema resuelve. Si algo es ambiguo,
   preguntar en vez de asumir.
2. **Explorar** — revisar `index.html`, `styles.css` y `script.js` para ver
   qué ya existe y se puede reutilizar (clases, componentes, funciones de
   render, tokens de color) antes de escribir algo nuevo desde cero.
3. **Generar un plan** — antes de implementar, escribir qué archivos van a
   cambiar y qué se va a agregar/modificar/quitar en cada uno.
4. **Implementar** — ejecutar el plan.
5. **Verificar contra el plan** — una vez implementado, revisar punto por
   punto que lo hecho cumple lo planeado: probar en el navegador (preview),
   confirmar que no hay errores de consola, y chequear que no quedó nada del
   plan sin resolver.

## Stack

HTML + CSS + JS vanilla. Sin frameworks, sin bundler, sin dependencias de npm.
Se sirve como archivos estáticos.

## Estructura de archivos

```
landing-ia-startups/
├── index.html   # estructura semántica de las 3 secciones + drawer del editor
├── styles.css   # design tokens, componentes, responsive, tema claro/oscuro
├── script.js    # datos, cálculo de métricas, render, editor CRUD, interacción
└── serve.js     # servidor estático mínimo en Node (http nativo) para preview local
```

No hay `package.json` ni build step. `serve.js` se lanza con `node serve.js`
(puerto 5173) solo para previsualizar localmente; para publicar basta con
subir los 3 archivos (`index.html`, `styles.css`, `script.js`) a cualquier
hosting estático (GitHub Pages, Vercel, Netlify).

## Qué hace cada archivo

### `index.html`
- Header sticky con logo, nav de anclas (`#dashboard`, `#bitacora`, `#eventos`),
  botón "Editar contenido", toggle de tema y menú hamburguesa (mobile).
- Hero siempre oscuro (independiente del tema claro/oscuro del resto del sitio).
- Tres `<section>` principales con contenedores vacíos (`#stat-grid`,
  `#bar-chart`, `#status-bar`, `#bitacora-feed`, `#event-grid`, etc.) que
  `script.js` llena en runtime — el HTML no tiene contenido hardcodeado de
  posts ni eventos.
- Al final del `<body>`: overlay + drawer del **editor de contenido** (panel
  lateral con tabs "Bitácora" / "Eventos" / "Datos"), con los formularios de
  alta/edición ya maquetados pero ocultos (`hidden`) hasta que se usan.

### `styles.css`
- Custom properties en `:root` (paleta + tipografía + radios + sombra).
- Tema oscuro vía `:root[data-theme="dark"]` (toggle manual, persistido en
  `localStorage`) **y** vía `@media (prefers-color-scheme: dark)` como
  default si no hay preferencia guardada.
- Regla global `[hidden] { display: none !important; }` — necesaria porque
  varios componentes (`.editor-panel`, `#post-form`, `#event-form`) se les
  puso `display: flex` explícito, que si no fuera por el `!important` le
  ganaría en especificidad al atributo `hidden` nativo del navegador. Si se
  agregan nuevos componentes que se ocultan con `hidden`, esta regla ya los
  cubre — no hace falta repetir la solución.
- Mobile-first no estricto pero con breakpoints en 860px / 720px / 560px / 480px / 420px.

### `script.js`
Organizado en bloques, de arriba hacia abajo:
1. `ICONS` — íconos SVG inline reutilizados en toda la UI.
2. `TAG_CLASS` / `EVENT_TYPE_CLASS` — mapeo de categoría → clase de color.
3. `DEFAULT_DATA` — datos semilla (6 posts, 4 eventos) que se usan la primera
   vez que alguien abre el sitio, o tras un "Restablecer datos de ejemplo".
4. Capa de almacenamiento (`loadData`, `saveData`, `generateId`) sobre
   `localStorage`, clave `sofia-bitacora-data-v1`.
5. Métricas derivadas (`monthlyBuckets`, `computeMetrics`, `computeStatus`) —
   **todo el dashboard se calcula a partir de `data.posts`**, no hay números
   fijos en ningún lado.
6. Funciones de render (`renderStats`, `renderBarChart`, `renderStatusBar`,
   `renderFilters`, `renderFeed`, `renderEvents`) + `renderAll()` como
   orquestador que se llama después de cualquier cambio en los datos.
7. Editor: listas dentro del drawer (`renderPostsList`, `renderEventsList`),
   formularios (`showPostForm`/`showEventForm` para alta y edición,
   `postFormSubmit`/`eventFormSubmit` para guardar), y `setupEditor()` que
   conecta todos los listeners (abrir/cerrar drawer, tabs, exportar/importar/
   restablecer JSON).
8. Interacción general: tema, menú móvil, nav activo por scroll
   (`IntersectionObserver`), animaciones de aparición (`data-reveal`).

## Decisiones de diseño

### Paleta de colores
Punto de partida: la skill interna `dataviz` (paleta accesible validada:
azul/aqua/amarillo/verde/violeta/rojo/magenta/naranja + tokens de superficie
para modo claro/oscuro). **Luego Sofía pidió un giro de estilo** hacia una
referencia visual que compartió (fondo negro, botones lavanda/violeta con un
punto amarillo, pills en fuente monoespaciada) — a partir de ahí la paleta de
marca real es:

- **Violeta/lavanda** (`--brand-violet` `#b6a6f7`, `--brand-violet-strong`
  `#8f7ff0`) — acento principal: botón primario, barras del gráfico, tab
  activo, nav activo.
- **Amarillo pastel** (`--brand-yellow` `#f3e766`) — acento secundario, punto
  decorativo dentro del botón primario (`.btn-dot::after`).
- **Rosa/rosado** (`--brand-pink` `#f7abd1`) — tercer acento, pedido
  explícito de Sofía ("agrégale rosado"). Se usa en la palabra "startups" del
  H1, en tags de categoría "Herramientas" y en los tags de eventos.
- Estos tres acentos son **constantes entre tema claro y oscuro** (pasteles
  con texto oscuro encima, `--brand-ink` `#120f1e`), a diferencia del resto
  de la paleta que sí cambia con el tema.
- El **hero siempre es negro** (`--hero-bg` `#0a0a0a`) sin importar el tema
  claro/oscuro elegido — es una decisión de impacto visual tomada de la
  referencia que compartió Sofía, no un bug.
- Semáforo de estado (éxito/fallo/en curso) usa la paleta de status de
  `dataviz`, NO los acentos de marca: verde `--good`, rojo `--critical`,
  amarillo `--warning`. Esto es intencional — el significado (funcionó / no
  funcionó / en progreso) no debe confundirse visualmente con las categorías
  de contenido (IA/Startups/Herramientas), que usan violeta/amarillo/rosa.

### Tipografía
- Texto general: `system-ui, -apple-system, "Segoe UI", sans-serif` (sin
  fuente custom, coherente con la skill `dataviz`).
- **Monoespaciada** (`--font-mono`) reservada para el detalle "estilo
  builder/terminal" de la referencia: eyebrows (`APRENDIENDO EN PÚBLICO`),
  tags/pills, fecha de posts y eventos. Es un acento tipográfico deliberado,
  no el body font.

### Layout
- Una sola página (`index.html`), navegación por anclas + scroll suave.
- Header sticky con blur (`backdrop-filter`).
- Grid de 4 stat-tiles en dashboard (2 en mobile), 2 cards de gráfico lado a
  lado (apiladas en mobile).
- Bitácora en feed vertical de una columna (no grid) — es contenido tipo
  blog, se lee en orden.
- Eventos en grid de 2 columnas (1 en mobile).
- Editor de contenido como **drawer lateral** (no modal centrado, no página
  aparte) — permite ver que el sitio sigue ahí detrás mientras se edita.

## Preferencias de Sofía observadas en este proyecto

- Da feedback de diseño mostrando una **captura de referencia** en vez de
  describir colores con palabras — hay que leer la imagen (tono, forma de
  los botones, tipografía) y traducirla a tokens, no solo copiar el hex.
- Pide iterar sobre lo ya construido en vez de rehacer desde cero (cambio de
  paleta se aplicó como edición dirigida sobre el CSS existente).
- Le importa que el contenido sea **editable por ella misma sin tocar
  código** — de ahí el panel "Editar contenido" con formularios, no solo
  arrays hardcodeados en `script.js`.
- Prefiere que las cosas "se reflejen solas" — pidió explícitamente que el
  dashboard se recalcule a partir de lo que carga en la bitácora, en vez de
  mantener métricas manuales separadas.
- Escribe en español — todo el copy del sitio y los mensajes de la UI del
  editor están en español.

## Secciones / páginas que existen

Es una sola página con tres vistas ancladas, más un panel lateral:

1. **Hero** (`.hero`, sin `id` de sección) — intro + CTAs a Dashboard y
   Bitácora.
2. **Dashboard de resultados** (`#dashboard`) — 4 stat-tiles (experimentos
   corridos, tasa de éxito, herramientas probadas, horas invertidas) +
   gráfico de barras "Experimentos por mes" (últimos 6 meses) + barra de
   estado apilada "Resultado de los experimentos" (éxito/fallo/en curso).
3. **Bitácora de detalles** (`#bitacora`) — filtros por categoría (Todos/IA/
   Startups/Herramientas, dinámicos según los datos) + feed de posts con
   fecha, tags, resumen y paso a paso expandible ("Ver el paso a paso").
4. **Eventos y aprendizajes** (`#eventos`) — grid de tarjetas de charlas/
   talleres/webinars con tipo, fecha, organizador, insights clave y tags.
5. **Editor de contenido** (drawer, no es una sección de scroll) — botón
   "Editar contenido" en el header abre un panel con 3 tabs:
   - **Bitácora**: alta/edición/borrado de experimentos.
   - **Eventos**: alta/edición/borrado de eventos.
   - **Datos**: exportar JSON, importar JSON, restablecer a datos de ejemplo.

## Importante: dónde viven los datos

Los datos editados (posts y eventos) se guardan en `localStorage` del
navegador (clave `sofia-bitacora-data-v1`), **no en los archivos del
proyecto**. Esto significa:

- Los cambios que Sofía haga desde el panel editor solo se ven en el
  navegador/dispositivo donde los hizo.
- Para que un cambio quede visible para cualquier visitante del sitio
  publicado, hay que exportar el JSON desde la pestaña "Datos" y reemplazar
  el contenido de `DEFAULT_DATA` en `script.js` con esos datos antes de
  publicar (o pedirle a Claude que lo haga).
- Si en el futuro se quiere que la edición persista para todos sin ese paso
  manual, el siguiente paso natural es un backend real (API + base de datos,
  p. ej. Supabase) en vez de `localStorage`. Todavía no se implementó.

## Servidor de preview

`.claude/launch.json` (en la raíz de `DESKTOP CLAUDE CODE`, un nivel arriba
de este proyecto) define la config `landing-ia-startups` que corre
`node CARPETA CODE/landing-ia-startups/serve.js` en el puerto 5173. Es un
servidor HTTP mínimo hecho a mano (sin `serve` de npm) porque `npx serve`
falló en este entorno Windows por un problema de rutas con espacios.
