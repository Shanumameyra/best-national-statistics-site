// Nusantara in Numbers — router and page wiring. Hash routes only, so the site
// works from plain static files with no server-side routing.
import { viewOverview, viewPopulation, viewEconomy, viewPeople, viewRegions, viewData,
  INDICATORS, PROVINCES, YEARS, GDP_GROWTH, INFLATION, GDP_NOMINAL } from "./views.js";
import { lineChart, barChart } from "./charts.js";

const view = document.getElementById("view");
const searchInput = document.getElementById("q");

const ECONOMY_SERIES = {
  growth: { title: "Real GDP growth, 2015–2024", sub: "Percent change year on year.", html: () => barChart({ labels: YEARS.map(String), values: GDP_GROWTH, unit: "%" }) },
  inflation: { title: "Inflation, 2015–2024", sub: "Consumer prices, December year on year, percent.", html: () => barChart({ labels: YEARS.map(String), values: INFLATION, unit: "%" }) },
  gdp: { title: "GDP at current prices, 2015–2024", sub: "Trillion rupiah.", html: () => lineChart({ labels: YEARS.map(String), values: GDP_NOMINAL, unit: "" }) },
};

function wireEconomy() {
  const box = document.getElementById("economy-chart");
  if (!box) return;
  const render = (key) => {
    const s = ECONOMY_SERIES[key];
    box.innerHTML = `<h2 class="chart-title">${s.title}</h2><p class="chart-sub">${s.sub}</p>${s.html()}`;
    document.querySelectorAll(".chart-tabs button").forEach((b) =>
      b.classList.toggle("active", b.dataset.series === key));
  };
  document.querySelectorAll(".chart-tabs button").forEach((b) =>
    b.addEventListener("click", () => render(b.dataset.series)));
  render("growth");
}

function wireRegions() {
  const select = document.getElementById("province-select");
  if (select) select.addEventListener("change", () => {
    location.hash = "#/regions?province=" + encodeURIComponent(select.value);
  });
  const rowsEl = document.getElementById("province-rows");
  const searchEl = document.getElementById("province-search");
  const countEl = document.getElementById("province-count");
  if (!rowsEl) return;
  let sortKey = "pop", sortDir = -1;
  const render = () => {
    const q = (searchEl.value || "").trim().toLowerCase();
    let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
    list = [...list].sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      const cmp = typeof av === "string" ? av.localeCompare(bv) : av - bv;
      return cmp * sortDir;
    });
    rowsEl.innerHTML = list.map((p) => `<tr>
      <td><a href="#/regions?province=${encodeURIComponent(p.name)}">${p.name}</a></td>
      <td>${p.capital}</td>
      <td class="num">${p.pop.toFixed(2)}</td>
      <td class="num">${p.poverty.toFixed(2)}</td>
      <td class="num">${p.grdpPc.toFixed(1)}</td></tr>`).join("") ||
      `<tr><td colspan="5" class="empty">No province matches “${searchEl.value}”.</td></tr>`;
    countEl.textContent = `${list.length} of ${PROVINCES.length} provinces`;
  };
  document.querySelectorAll("#province-table th button").forEach((b) =>
    b.addEventListener("click", () => {
      const key = b.dataset.sort;
      if (sortKey === key) sortDir = -sortDir; else { sortKey = key; sortDir = key === "name" || key === "capital" ? 1 : -1; }
      render();
    }));
  searchEl.addEventListener("input", render);
  render();
}

function wireData(initialQuery) {
  const rowsEl = document.getElementById("indicator-rows");
  if (!rowsEl) return;
  const searchEl = document.getElementById("indicator-search");
  const topicEl = document.getElementById("topic-filter");
  const countEl = document.getElementById("indicator-count");
  const emptyEl = document.getElementById("indicator-empty");
  const render = () => {
    const q = (searchEl.value || "").trim().toLowerCase();
    const topic = topicEl.value;
    const list = INDICATORS.filter((d) =>
      (!q || d.name.toLowerCase().includes(q) || d.source.toLowerCase().includes(q)) &&
      (topic === "All topics" || d.topic === topic));
    rowsEl.innerHTML = list.map((d) => `<tr>
      <td>${d.name}</td><td><strong>${d.value}</strong><br><span style="color:#66748e;font-size:13px">${d.change}</span></td>
      <td class="num">${d.year}</td><td>${d.topic}</td><td>${d.source}</td></tr>`).join("");
    countEl.textContent = `${list.length} of ${INDICATORS.length} indicators`;
    emptyEl.hidden = list.length > 0;
  };
  searchEl.addEventListener("input", render);
  topicEl.addEventListener("change", render);
  document.getElementById("download-csv").addEventListener("click", () => {
    const head = "Indicator,Value,Year,Topic,Source\n";
    const body = INDICATORS.map((d) =>
      [d.name, d.value + " (" + d.change + ")", d.year, d.topic, d.source]
        .map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([head + body], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = "nusantara-in-numbers-indicators.csv"; a.click();
    URL.revokeObjectURL(url);
  });
  render();
}

function route() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [pathPart, queryPart] = raw.split("?");
  const params = new URLSearchParams(queryPart || "");
  const path = pathPart || "";
  let html = "";
  if (path === "" || path === "overview") html = viewOverview();
  else if (path === "population") html = viewPopulation();
  else if (path === "economy") html = viewEconomy();
  else if (path === "people") html = viewPeople();
  else if (path === "regions") html = viewRegions(params.get("province"));
  else if (path === "data") html = viewData(params.get("q") || searchInput.value);
  else html = `<h1 class="page-title">Page not found</h1><p class="lede">That page does not exist on this site. <a href="#/">Back to the overview</a>.</p>`;
  view.innerHTML = html;
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const key = a.dataset.nav;
    a.classList.toggle("active", (path === "" && key === "overview") || path === key);
  });
  window.scrollTo(0, 0);
  wireEconomy();
  wireRegions();
  wireData();
}

// The header search jumps to the data page with the query applied.
document.querySelector(".topsearch").addEventListener("submit", (e) => {
  e.preventDefault();
  location.hash = "#/data?q=" + encodeURIComponent(searchInput.value.trim());
  if (location.hash.startsWith("#/data")) route();
});

window.addEventListener("hashchange", route);
route();
