/* ============================================================
   ÍCONOS
   ============================================================ */
const ICONS = {
  flask:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v6L4 18a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-5-10V2"/><path d="M9 2h6"/><path d="M6.5 15h11"/></svg>',
  check:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  x:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  clock:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
  tool:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L2 19l3 3 7.3-7.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-2Z"/></svg>',
  up:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
  down:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
};

const TAG_CLASS = { IA: "tag-violet", Startups: "tag-yellow", Herramientas: "tag-pink" };
const EVENT_TYPE_CLASS = { Conferencia: "tag-violet", Taller: "tag-yellow", Webinar: "tag-pink" };

/* ============================================================
   DATOS DE EJEMPLO — se usan solo la primera vez, o si restableces
   ============================================================ */
const DEFAULT_DATA = {
  posts: [
    {
      id: "seed-1",
      date: "2026-07-08",
      tags: ["IA", "Herramientas"],
      tool: "n8n + GPT",
      hours: 6,
      result: "success",
      title: "Armé un agente en n8n para triage de leads con GPT",
      excerpt: "Probé conectar un formulario a un flujo de n8n que clasifica leads entrantes con un LLM y los prioriza automáticamente antes de tocar el CRM.",
      steps: [
        "Formulario de entrada conectado vía webhook a n8n.",
        "Nodo de LLM clasifica el lead por intención, tamaño de empresa y urgencia.",
        "Ruteo automático: leads calientes van a Slack, el resto a una hoja de seguimiento.",
        "Medí tiempo de respuesta antes/después: bajó de 4h a 12 min en promedio.",
      ],
    },
    {
      id: "seed-2",
      date: "2026-07-02",
      tags: ["Startups"],
      tool: "Guion de entrevistas",
      hours: 8,
      result: "success",
      title: "Corrí 15 entrevistas de descubrimiento en 5 días",
      excerpt: "Probé un guion corto de 20 minutos para validar el problema antes de mostrar cualquier producto. El objetivo era no vender, solo escuchar.",
      steps: [
        "Reclutamiento por LinkedIn + comunidad de Slack del nicho.",
        "Guion de 5 preguntas abiertas, sin mencionar la solución.",
        "Grabé y transcribí todas las llamadas para buscar patrones.",
        "3 de 15 personas mencionaron el mismo dolor sin que se los preguntara: señal fuerte.",
      ],
    },
    {
      id: "seed-3",
      date: "2026-06-24",
      tags: ["IA"],
      tool: "Agente autónomo",
      hours: 10,
      result: "fail",
      title: "Intenté automatizar reportes con un agente autónomo — no funcionó",
      excerpt: "Quería que un agente generara el reporte semanal solo, sin supervisión. La calidad fue inconsistente y terminé revisando todo de todas formas.",
      steps: [
        "Configuré un agente con acceso a la base de datos y a un generador de texto.",
        "Le di instrucciones abiertas: 'genera el reporte semanal'.",
        "El agente alucinó cifras en 2 de 4 corridas.",
        "Conclusión: mejor un flujo semi-automático con checkpoints humanos, no un agente 100% autónomo para esto.",
      ],
    },
    {
      id: "seed-4",
      date: "2026-06-15",
      tags: ["Herramientas"],
      tool: "Bubble / Retool / Softr",
      hours: 12,
      result: "success",
      title: "Comparé 3 herramientas de no-code para el MVP",
      excerpt: "Probé Bubble, Retool y una combinación de Airtable + Softr para armar el mismo mini-MVP y medir tiempo de construcción y limitaciones.",
      steps: [
        "Mismo alcance funcional en las 3 herramientas: login, listado y un flujo de pago simple.",
        "Bubble: más flexible pero curva de aprendizaje más alta (2 días).",
        "Retool: rapidísimo para paneles internos, no pensado para cara al usuario.",
        "Airtable + Softr: el más rápido para validar (4 horas), pero se queda corto si el producto crece.",
      ],
    },
    {
      id: "seed-5",
      date: "2026-06-05",
      tags: ["Startups"],
      tool: "Landing + waitlist paga",
      hours: 5,
      result: "success",
      title: "Probé cobrar antes de tener el producto terminado",
      excerpt: "Abrí una lista de espera con pago simbólico reembolsable para medir intención real de compra antes de seguir invirtiendo tiempo en construir.",
      steps: [
        "Landing simple con la propuesta de valor y un botón de 'reservar mi cupo' ($5 reembolsables).",
        "Tráfico: solo orgánico desde LinkedIn y una comunidad de Discord.",
        "12 personas pagaron en la primera semana sobre ~300 visitas.",
        "Validé que hay disposición a pagar antes de escribir una línea de código del producto final.",
      ],
    },
    {
      id: "seed-6",
      date: "2026-05-28",
      tags: ["IA"],
      tool: "Fine-tuning modelo base",
      hours: 9,
      result: "fail",
      title: "Fine-tuning casero para clasificar tickets de soporte",
      excerpt: "Intenté un fine-tuning ligero para clasificar tickets por categoría. El dataset era muy chico y el resultado no superó a un prompt bien diseñado.",
      steps: [
        "Dataset de 180 ejemplos etiquetados a mano.",
        "Fine-tuning sobre un modelo base pequeño.",
        "Comparé contra un prompt few-shot con 8 ejemplos en el mismo modelo base.",
        "El prompt few-shot ganó en precisión y costó cero tiempo de entrenamiento.",
      ],
    },
  ],
  events: [
    {
      id: "seed-e1",
      type: "Conferencia",
      date: "Jun 2026",
      title: "Cómo construyen producto los equipos de IA que sí escalan",
      org: "AI Builders Summit — charla de producto",
      insights: [
        "El equipo más rápido no es el que más prueba, es el que mejor mata experimentos temprano.",
        "Métricas de adopción real (uso repetido) importan más que señales de vanidad como registros.",
        "La mayoría de los agentes que funcionan en producción tienen un humano en el loop en algún punto.",
      ],
      tags: ["IA", "Producto"],
    },
    {
      id: "seed-e2",
      type: "Taller",
      date: "May 2026",
      title: "Taller práctico de RAG para founders no técnicos",
      org: "Taller de 3 horas, comunidad local de builders",
      insights: [
        "Un RAG simple con buenos chunks supera a uno complejo con mal preprocesamiento de datos.",
        "Empezar con 20-30 documentos reales, no con datos sintéticos, para detectar errores rápido.",
        "El costo de evaluación (medir si las respuestas son buenas) se subestima siempre.",
      ],
      tags: ["IA", "RAG"],
    },
    {
      id: "seed-e3",
      type: "Webinar",
      date: "May 2026",
      title: "Fundraising temprano: qué miran los inversores pre-seed",
      org: "Webinar en vivo con una VC de la región",
      insights: [
        "Antes de la ronda, importa más la evidencia de tracción que el tamaño del mercado en el slide.",
        "Un founder que conoce sus números de memoria genera más confianza que un deck pulido.",
        "Preguntar por el 'por qué ahora' es casi siempre la primera objeción real.",
      ],
      tags: ["Startups", "Fundraising"],
    },
    {
      id: "seed-e4",
      type: "Conferencia",
      date: "Abr 2026",
      title: "Agentes en producción: lo que nadie cuenta en el hype",
      org: "DevDay regional — track de IA aplicada",
      insights: [
        "Observabilidad de agentes (logs, trazas, costos) es tan importante como el prompt mismo.",
        "Los casos de uso más rentables hoy son los más aburridos: soporte, back-office, reportes.",
        "Diseñar para fallos parciales, no solo para el camino feliz del agente.",
      ],
      tags: ["IA", "Producción"],
    },
  ],
};

/* ============================================================
   ALMACÉN — localStorage, con export/import/reset
   ============================================================ */
const STORAGE_KEY = "sofia-bitacora-data-v1";

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.posts) && Array.isArray(parsed.events)) return parsed;
    }
  } catch (e) {
    console.warn("No se pudieron leer los datos guardados, se usan los datos de ejemplo.", e);
  }
  return clone(DEFAULT_DATA);
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function generateId() {
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

let data = loadData();

/* ============================================================
   UTILIDADES
   ============================================================ */
function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00");
  const day = d.getDate();
  const month = d.toLocaleDateString("es-ES", { month: "short" }).replace(".", "");
  return { day, month };
}

function estimateReadTime(post) {
  const words = `${post.excerpt} ${(post.steps || []).join(" ")}`.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 120));
}

function sparklinePath(values, w = 64, h = 22) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const step = w / (Math.max(values.length, 2) - 1);
  return values
    .map((v, i) => {
      const x = i * step;
      const y = h - ((v - min) / range) * h;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

/* ============================================================
   MÉTRICAS DERIVADAS — todo sale de data.posts, nada hardcodeado
   ============================================================ */
function monthlyBuckets(n = 6) {
  const now = new Date();
  const months = [];
  for (let i = n - 1; i >= 0; i--) months.push(new Date(now.getFullYear(), now.getMonth() - i, 1));

  return months.map((d) => {
    const monthPosts = data.posts.filter((p) => {
      const pd = new Date(p.date + "T00:00:00");
      return pd.getFullYear() === d.getFullYear() && pd.getMonth() === d.getMonth();
    });
    const success = monthPosts.filter((p) => p.result === "success").length;
    const toolSet = new Set(monthPosts.map((p) => p.tool).filter(Boolean));
    const hours = monthPosts.reduce((s, p) => s + (Number(p.hours) || 0), 0);
    const rawLabel = d.toLocaleDateString("es-ES", { month: "short" }).replace(".", "");
    return {
      label: rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1),
      count: monthPosts.length,
      success,
      rate: monthPosts.length ? Math.round((success / monthPosts.length) * 100) : 0,
      toolsCount: toolSet.size,
      hours,
    };
  });
}

function computeMetrics() {
  const posts = data.posts;
  const total = posts.length;
  const successTotal = posts.filter((p) => p.result === "success").length;
  const rateTotal = total ? Math.round((successTotal / total) * 100) : 0;
  const toolsAll = new Set(posts.map((p) => p.tool).filter(Boolean));
  const hoursTotal = posts.reduce((s, p) => s + (Number(p.hours) || 0), 0);

  const buckets = monthlyBuckets(6);
  const last = buckets[buckets.length - 1];
  const prev = buckets[buckets.length - 2] || { count: 0, rate: 0, toolsCount: 0, hours: 0 };

  const countDiff = last.count - prev.count;
  const toolsDiff = last.toolsCount - prev.toolsCount;
  const hoursDiff = last.hours - prev.hours;
  const dir = (n) => (n > 0 ? "up" : n < 0 ? "down" : "flat");

  return [
    {
      label: "Experimentos corridos",
      value: String(total),
      icon: ICONS.flask,
      iconClass: "stat-icon-violet",
      delta: { dir: dir(countDiff), text: `${countDiff > 0 ? "+" : ""}${countDiff !== 0 ? countDiff : last.count} este mes` },
      trend: buckets.map((b) => b.count),
    },
    {
      label: "Tasa de éxito",
      value: total ? `${rateTotal}%` : "—",
      icon: ICONS.check,
      iconClass: "stat-icon-mint",
      delta: { dir: total ? (rateTotal >= 50 ? "up" : "down") : "flat", text: total ? `${successTotal}/${total} experimentos` : "Sin datos aún" },
      trend: buckets.map((b) => b.rate),
    },
    {
      label: "Herramientas probadas",
      value: String(toolsAll.size),
      icon: ICONS.tool,
      iconClass: "stat-icon-yellow",
      delta: { dir: toolsDiff > 0 ? "up" : "flat", text: toolsDiff > 0 ? `+${toolsDiff} nuevas este mes` : `${last.toolsCount} este mes` },
      trend: buckets.map((b) => b.toolsCount),
    },
    {
      label: "Horas invertidas",
      value: `${hoursTotal}h`,
      icon: ICONS.clock,
      iconClass: "stat-icon-pink",
      delta: { dir: dir(hoursDiff), text: `${hoursDiff >= 0 ? "+" : ""}${hoursDiff}h este mes` },
      trend: buckets.map((b) => b.hours),
    },
  ];
}

function computeStatus() {
  return [
    { label: "Exitosos", value: data.posts.filter((p) => p.result === "success").length, color: "var(--good)" },
    { label: "Fallidos", value: data.posts.filter((p) => p.result === "fail").length, color: "var(--critical)" },
    { label: "En curso", value: data.posts.filter((p) => p.result === "progress").length, color: "var(--warning)" },
  ];
}

/* ============================================================
   RENDER — dashboard
   ============================================================ */
function renderStats() {
  const grid = document.getElementById("stat-grid");
  grid.innerHTML = computeMetrics()
    .map((m) => {
      const deltaIcon = m.delta.dir === "up" ? ICONS.up : m.delta.dir === "down" ? ICONS.down : "";
      return `
      <article class="card stat-tile" data-reveal>
        <div class="stat-tile-top">
          <span class="stat-icon ${m.iconClass}">${m.icon}</span>
        </div>
        <p class="stat-label">${m.label}</p>
        <p class="stat-value">${m.value}</p>
        <div class="stat-bottom">
          <span class="stat-delta ${m.delta.dir}">${deltaIcon}${m.delta.text}</span>
          <svg class="sparkline" viewBox="0 0 64 22" preserveAspectRatio="none">
            <path d="${sparklinePath(m.trend)}" fill="none" stroke="var(--brand-violet-strong)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </article>`;
    })
    .join("");
}

function renderBarChart() {
  const el = document.getElementById("bar-chart");
  const monthly = monthlyBuckets(6).map((b) => ({ label: b.label, value: b.count }));
  const max = Math.max(1, ...monthly.map((m) => m.value));
  el.innerHTML = monthly
    .map((m) => {
      const pct = m.value ? Math.max((m.value / max) * 100, 6) : 2;
      return `
      <div class="bar-chart-col">
        <span class="bar-chart-value">${m.value}</span>
        <div class="bar-chart-bar" style="height:${pct}%"></div>
        <span class="bar-chart-label">${m.label}</span>
      </div>`;
    })
    .join("");
}

function renderStatusBar() {
  const bar = document.getElementById("status-bar");
  const legend = document.getElementById("status-legend");
  const STATUS = computeStatus();
  const total = STATUS.reduce((s, x) => s + x.value, 0);

  if (!total) {
    bar.innerHTML = "";
    legend.innerHTML = `<li class="legend-item">Aún no hay experimentos registrados. Agrega el primero desde "Editar contenido".</li>`;
    return;
  }

  bar.innerHTML = STATUS.map((s) => {
    const pct = ((s.value / total) * 100).toFixed(1);
    return `<div class="status-bar-seg" style="width:${pct}%;background:${s.color}" title="${s.label}: ${s.value}"></div>`;
  }).join("");

  legend.innerHTML = STATUS.map((s) => {
    const pct = Math.round((s.value / total) * 100);
    return `
      <li class="legend-item">
        <span class="legend-swatch" style="background:${s.color}"></span>
        <span>${s.label} — <b>${s.value}</b> (${pct}%)</span>
      </li>`;
  }).join("");
}

/* ============================================================
   RENDER — bitácora
   ============================================================ */
let activeFilter = "Todos";

function renderFilters() {
  const wrap = document.getElementById("bitacora-filters");
  const tags = ["Todos", ...new Set(data.posts.flatMap((p) => p.tags))];
  if (!tags.includes(activeFilter)) activeFilter = "Todos";

  wrap.innerHTML = tags
    .map((t) => `<button type="button" class="filter-chip ${t === activeFilter ? "active" : ""}" data-filter="${escapeHtml(t)}">${escapeHtml(t)}</button>`)
    .join("");

  wrap.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderFeed();
    });
  });
}

function renderFeed() {
  const feed = document.getElementById("bitacora-feed");
  const posts = [...data.posts]
    .filter((p) => activeFilter === "Todos" || p.tags.includes(activeFilter))
    .sort((a, b) => b.date.localeCompare(a.date));

  if (!posts.length) {
    feed.innerHTML = `<p class="editor-list-empty">Todavía no hay entradas en esta categoría.</p>`;
    return;
  }

  const resultBadge = (result) => {
    if (result === "success") return `<span class="stat-delta up">${ICONS.check} Funcionó</span>`;
    if (result === "fail") return `<span class="stat-delta down">${ICONS.x} No funcionó</span>`;
    return `<span class="stat-delta flat">${ICONS.clock} En curso</span>`;
  };

  feed.innerHTML = posts
    .map((p, i) => {
      const { day, month } = fmtDate(p.date);
      return `
        <article class="card post-card" data-reveal>
          <div class="post-date">
            <span class="day">${day}</span>
            <span class="month">${month}</span>
          </div>
          <div>
            <div class="post-tags">
              ${p.tags.map((t) => `<span class="tag ${TAG_CLASS[t] || "tag-violet"}">${escapeHtml(t)}</span>`).join("")}
            </div>
            <h3>${escapeHtml(p.title)}</h3>
            <p class="post-excerpt">${escapeHtml(p.excerpt)}</p>
            <div class="post-steps" id="steps-${i}">
              <ol>${(p.steps || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
            </div>
            <div class="post-foot">
              <span class="post-meta">${resultBadge(p.result)} · ${estimateReadTime(p)} min de lectura</span>
              ${p.steps && p.steps.length ? `<button type="button" class="post-toggle" data-toggle="steps-${i}">Ver el paso a paso</button>` : ""}
            </div>
          </div>
        </article>`;
    })
    .join("");

  feed.querySelectorAll(".post-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.toggle);
      const open = target.classList.toggle("open");
      btn.textContent = open ? "Ocultar el paso a paso" : "Ver el paso a paso";
    });
  });

  observeReveal();
}

/* ============================================================
   RENDER — eventos
   ============================================================ */
function renderEvents() {
  const grid = document.getElementById("event-grid");
  const events = [...data.events];

  if (!events.length) {
    grid.innerHTML = `<p class="editor-list-empty">Todavía no registraste eventos. Agrega el primero desde "Editar contenido".</p>`;
    return;
  }

  grid.innerHTML = events
    .map(
      (e) => `
    <article class="card event-card" data-reveal>
      <div class="event-top">
        <span class="event-type ${EVENT_TYPE_CLASS[e.type] || "tag-violet"}">${escapeHtml(e.type)}</span>
        <span class="event-date">${escapeHtml(e.date)}</span>
      </div>
      <h3>${escapeHtml(e.title)}</h3>
      <p class="event-org">${escapeHtml(e.org)}</p>
      <ul class="event-insights">
        ${(e.insights || []).map((i) => `<li>${ICONS.check}<span>${escapeHtml(i)}</span></li>`).join("")}
      </ul>
      <div class="event-tags">
        ${(e.tags || []).map((t) => `<span class="tag tag-pink">${escapeHtml(t)}</span>`).join("")}
      </div>
    </article>`
    )
    .join("");
  observeReveal();
}

/* ============================================================
   RENDER — orquestador
   ============================================================ */
function renderAll() {
  renderStats();
  renderBarChart();
  renderStatusBar();
  renderFilters();
  renderFeed();
  renderEvents();
  renderPostsList();
  renderEventsList();
}

/* ============================================================
   EDITOR — listas dentro del panel
   ============================================================ */
function renderPostsList() {
  const wrap = document.getElementById("posts-list");
  if (!wrap) return;
  const sorted = [...data.posts].sort((a, b) => b.date.localeCompare(a.date));

  if (!sorted.length) {
    wrap.innerHTML = `<p class="editor-list-empty">Todavía no agregaste experimentos.</p>`;
    return;
  }

  wrap.innerHTML = sorted
    .map(
      (p) => `
    <div class="editor-list-row">
      <div class="editor-list-row-main">
        <p class="editor-list-row-title">${escapeHtml(p.title)}</p>
        <p class="editor-list-row-meta">${p.date} · ${p.tags.join(", ")}</p>
      </div>
      <div class="editor-list-row-actions">
        <button type="button" data-edit-post="${p.id}">Editar</button>
        <button type="button" class="danger" data-delete-post="${p.id}">Eliminar</button>
      </div>
    </div>`
    )
    .join("");

  wrap.querySelectorAll("[data-edit-post]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const post = data.posts.find((p) => p.id === btn.dataset.editPost);
      if (post) showPostForm(post);
    })
  );
  wrap.querySelectorAll("[data-delete-post]").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (confirm("¿Eliminar este experimento de la bitácora?")) {
        data.posts = data.posts.filter((p) => p.id !== btn.dataset.deletePost);
        saveData();
        renderAll();
      }
    })
  );
}

function renderEventsList() {
  const wrap = document.getElementById("events-list");
  if (!wrap) return;
  const sorted = [...data.events];

  if (!sorted.length) {
    wrap.innerHTML = `<p class="editor-list-empty">Todavía no agregaste eventos.</p>`;
    return;
  }

  wrap.innerHTML = sorted
    .map(
      (e) => `
    <div class="editor-list-row">
      <div class="editor-list-row-main">
        <p class="editor-list-row-title">${escapeHtml(e.title)}</p>
        <p class="editor-list-row-meta">${escapeHtml(e.date)} · ${escapeHtml(e.type)}</p>
      </div>
      <div class="editor-list-row-actions">
        <button type="button" data-edit-event="${e.id}">Editar</button>
        <button type="button" class="danger" data-delete-event="${e.id}">Eliminar</button>
      </div>
    </div>`
    )
    .join("");

  wrap.querySelectorAll("[data-edit-event]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const event = data.events.find((e) => e.id === btn.dataset.editEvent);
      if (event) showEventForm(event);
    })
  );
  wrap.querySelectorAll("[data-delete-event]").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (confirm("¿Eliminar este evento?")) {
        data.events = data.events.filter((e) => e.id !== btn.dataset.deleteEvent);
        saveData();
        renderAll();
      }
    })
  );
}

/* ============================================================
   EDITOR — formularios
   ============================================================ */
function showPostForm(post) {
  const panel = document.querySelector('.editor-panel[data-panel="posts"]');
  panel.querySelector('[data-view="list"]').hidden = true;
  const form = document.getElementById("post-form");
  form.hidden = false;

  document.getElementById("post-id").value = post ? post.id : "";
  document.getElementById("post-title").value = post ? post.title : "";
  document.getElementById("post-date").value = post ? post.date : new Date().toISOString().slice(0, 10);
  document.getElementById("post-result").value = post ? post.result : "success";
  document.getElementById("post-tool").value = post ? post.tool || "" : "";
  document.getElementById("post-hours").value = post ? post.hours || "" : "";
  document.getElementById("post-excerpt").value = post ? post.excerpt : "";
  document.getElementById("post-steps").value = post ? (post.steps || []).join("\n") : "";
  form.querySelectorAll('input[name="post-tag"]').forEach((cb) => (cb.checked = post ? post.tags.includes(cb.value) : false));
}

function hidePostForm() {
  const panel = document.querySelector('.editor-panel[data-panel="posts"]');
  document.getElementById("post-form").hidden = true;
  panel.querySelector('[data-view="list"]').hidden = false;
}

function postFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const tags = [...form.querySelectorAll('input[name="post-tag"]:checked')].map((cb) => cb.value);
  if (!tags.length) {
    alert("Selecciona al menos una categoría (IA, Startups o Herramientas).");
    return;
  }
  const id = document.getElementById("post-id").value || generateId();
  const postObj = {
    id,
    title: document.getElementById("post-title").value.trim(),
    date: document.getElementById("post-date").value,
    result: document.getElementById("post-result").value,
    tool: document.getElementById("post-tool").value.trim(),
    hours: Number(document.getElementById("post-hours").value) || 0,
    excerpt: document.getElementById("post-excerpt").value.trim(),
    steps: document.getElementById("post-steps").value.split("\n").map((s) => s.trim()).filter(Boolean),
    tags,
  };

  const idx = data.posts.findIndex((p) => p.id === id);
  if (idx >= 0) data.posts[idx] = postObj;
  else data.posts.push(postObj);

  saveData();
  renderAll();
  hidePostForm();
}

function showEventForm(event) {
  const panel = document.querySelector('.editor-panel[data-panel="events"]');
  panel.querySelector('[data-view="list"]').hidden = true;
  const form = document.getElementById("event-form");
  form.hidden = false;

  document.getElementById("event-id").value = event ? event.id : "";
  document.getElementById("event-title").value = event ? event.title : "";
  document.getElementById("event-type").value = event ? event.type : "Conferencia";
  document.getElementById("event-date").value = event ? event.date : "";
  document.getElementById("event-org").value = event ? event.org : "";
  document.getElementById("event-insights").value = event ? (event.insights || []).join("\n") : "";
  document.getElementById("event-tags").value = event ? (event.tags || []).join(", ") : "";
}

function hideEventForm() {
  const panel = document.querySelector('.editor-panel[data-panel="events"]');
  document.getElementById("event-form").hidden = true;
  panel.querySelector('[data-view="list"]').hidden = false;
}

function eventFormSubmit(e) {
  e.preventDefault();
  const id = document.getElementById("event-id").value || generateId();
  const eventObj = {
    id,
    title: document.getElementById("event-title").value.trim(),
    type: document.getElementById("event-type").value,
    date: document.getElementById("event-date").value.trim(),
    org: document.getElementById("event-org").value.trim(),
    insights: document.getElementById("event-insights").value.split("\n").map((s) => s.trim()).filter(Boolean),
    tags: document.getElementById("event-tags").value.split(",").map((s) => s.trim()).filter(Boolean),
  };

  const idx = data.events.findIndex((ev) => ev.id === id);
  if (idx >= 0) data.events[idx] = eventObj;
  else data.events.push(eventObj);

  saveData();
  renderAll();
  hideEventForm();
}

/* ============================================================
   EDITOR — apertura, tabs, datos (export/import/reset)
   ============================================================ */
function setupEditor() {
  const overlay = document.getElementById("editor-overlay");
  const drawer = document.getElementById("editor-drawer");

  function openEditor() {
    overlay.hidden = false;
    requestAnimationFrame(() => {
      overlay.classList.add("open");
      drawer.classList.add("open");
    });
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }
  function closeEditor() {
    overlay.classList.remove("open");
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    setTimeout(() => {
      overlay.hidden = true;
    }, 220);
  }

  document.getElementById("editor-open").addEventListener("click", () => {
    renderPostsList();
    renderEventsList();
    openEditor();
  });
  document.getElementById("editor-close").addEventListener("click", closeEditor);
  overlay.addEventListener("click", closeEditor);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) closeEditor();
  });

  document.querySelectorAll(".editor-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".editor-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      document.querySelectorAll(".editor-panel").forEach((p) => {
        p.hidden = p.dataset.panel !== tab.dataset.tab;
      });
    });
  });

  document.getElementById("new-post-btn").addEventListener("click", () => showPostForm(null));
  document.getElementById("post-cancel").addEventListener("click", hidePostForm);
  document.getElementById("post-form").addEventListener("submit", postFormSubmit);

  document.getElementById("new-event-btn").addEventListener("click", () => showEventForm(null));
  document.getElementById("event-cancel").addEventListener("click", hideEventForm);
  document.getElementById("event-form").addEventListener("submit", eventFormSubmit);

  document.getElementById("export-data").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bitacora-datos-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  document.getElementById("import-data").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || !Array.isArray(parsed.posts) || !Array.isArray(parsed.events)) throw new Error("Formato inválido");
        data = parsed;
        saveData();
        renderAll();
        alert("Datos importados correctamente.");
      } catch (err) {
        alert("El archivo no tiene el formato esperado. Verifica que sea un JSON exportado desde este mismo panel.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  document.getElementById("reset-data").addEventListener("click", () => {
    if (confirm("Esto reemplaza tus datos actuales por los datos de ejemplo. ¿Continuar?")) {
      data = clone(DEFAULT_DATA);
      saveData();
      renderAll();
    }
  });
}

/* ============================================================
   INTERACCIÓN — tema, menú móvil, nav activo, reveal-on-scroll
   ============================================================ */
function setupTheme() {
  const btn = document.getElementById("theme-toggle");
  const stored = localStorage.getItem("theme");
  if (stored) document.documentElement.setAttribute("data-theme", stored);

  btn.addEventListener("click", () => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const current = document.documentElement.getAttribute("data-theme") || (prefersDark ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}

function setupMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

function setupActiveNav() {
  const links = document.querySelectorAll("[data-nav]");
  const sections = ["dashboard", "bitacora", "eventos"].map((id) => document.getElementById(id));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((s) => s && io.observe(s));
}

let revealObserver;
function observeReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }
  document.querySelectorAll("[data-reveal]:not(.in-view)").forEach((el) => revealObserver.observe(el));
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderAll();
  setupTheme();
  setupMobileNav();
  setupActiveNav();
  observeReveal();
  setupEditor();
});
