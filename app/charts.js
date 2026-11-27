// Nusantara in Numbers — small SVG chart builders. No library: every chart is
// drawn from the numbers in data.js, so the page works with no network at all.

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceMax(values) {
  const m = Math.max(...values);
  if (m <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(m)));
  return Math.ceil(m / pow) * pow;
}

// Line chart with an optional area fill and value labels on every point.
export function lineChart({ labels, values, height = 260, color = "#0e7c6b", unit = "", min = null }) {
  const W = 640, H = height, L = 46, R = 14, T = 18, B = 30;
  const lo = min !== null ? min : Math.min(0, ...values);
  const hi = niceMax(values);
  const span = hi - lo || 1;
  const x = (i) => L + (i * (W - L - R)) / (labels.length - 1);
  const y = (v) => T + ((hi - v) / span) * (H - T - B);
  const ticks = 4;
  let grid = "";
  for (let t = 0; t <= ticks; t++) {
    const v = lo + ((hi - lo) * t) / ticks;
    const yy = y(v);
    grid += `<line class="gridline" x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}"/>` +
      `<text class="tick" x="${L - 6}" y="${yy + 4}" text-anchor="end">${v.toFixed(v % 1 ? 1 : 0)}${unit}</text>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `M ${x(0).toFixed(1)},${y(lo)} L ` +
    values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" L ") +
    ` L ${x(values.length - 1).toFixed(1)},${y(lo)} Z`;
  const dots = values.map((v, i) =>
    `<circle class="dot" cx="${x(i)}" cy="${y(v)}" r="3.5"><title>${labels[i]}: ${v}${unit}</title></circle>`).join("");
  const labelsSvg = labels.map((lb, i) =>
    `<text class="tick" x="${x(i)}" y="${H - 8}" text-anchor="middle">${esc(lb)}</text>`).join("");
  const valueLabels = values.map((v, i) =>
    `<text class="value-label" x="${x(i)}" y="${y(v) - 9}" text-anchor="middle">${v}${unit}</text>`).join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart, values ${values.join(", ")}">
    ${grid}<path class="area-path" d="${area}"/><polyline class="line-path" points="${pts}" style="stroke:${color}"/>${dots}${valueLabels}${labelsSvg}
    <line class="axis" x1="${L}" y1="${T}" x2="${L}" y2="${H - B}"/><line class="axis" x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}"/></svg>`;
}

// Vertical bar chart. `colors` may be a function (value, index) => class or color.
export function barChart({ labels, values, height = 260, unit = "", color = "#0e7c6b", showValues = true }) {
  const W = 640, H = height, L = 46, R = 10, T = 20, B = 30;
  const lo = Math.min(0, ...values);
  const hi = niceMax(values);
  const span = hi - lo || 1;
  const y = (v) => T + ((hi - v) / span) * (H - T - B);
  const zeroY = y(0);
  const slot = (W - L - R) / labels.length;
  const bw = Math.min(46, slot * 0.62);
  let grid = "";
  for (let t = 0; t <= 4; t++) {
    const v = lo + ((hi - lo) * t) / 4;
    const yy = y(v);
    grid += `<line class="gridline" x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}"/>` +
      `<text class="tick" x="${L - 6}" y="${yy + 4}" text-anchor="end">${v.toFixed(v % 1 ? 1 : 0)}${unit}</text>`;
  }
  const bars = values.map((v, i) => {
    const cx = L + slot * i + slot / 2;
    const top = Math.min(y(v), zeroY);
    const h = Math.abs(zeroY - y(v));
    const fill = typeof color === "function" ? color(v, i) : color;
    const negative = v < 0;
    return `<rect class="bar" x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="3" fill="${fill}" ${negative ? 'style="fill:#b3374e"' : ""}>
      <title>${labels[i]}: ${v}${unit}</title></rect>` +
      (showValues ? `<text class="value-label" x="${cx}" y="${(top - 6).toFixed(1)}" text-anchor="middle">${v}${unit}</text>` : "") +
      `<text class="tick" x="${cx}" y="${H - 8}" text-anchor="middle">${esc(labels[i])}</text>`;
  }).join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart, values ${values.join(", ")}">
    ${grid}${bars}<line class="axis" x1="${L}" y1="${T}" x2="${L}" y2="${H - B}"/><line class="axis" x1="${L}" y1="${zeroY}" x2="${W - R}" y2="${zeroY}"/></svg>`;
}

// Donut chart with a centre label and a matching legend list.
export function donutChart({ items, size = 260, centre }) {
  const total = items.reduce((a, b) => a + b.value, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r - 34;
  const palette = ["#0e7c6b", "#2b3a8f", "#b97b0e", "#5b8c5a", "#7a5fb0", "#c25e7a", "#3d7ea6", "#8a6d3b", "#4a9a8c", "#9aa5c4"];
  let a0 = -Math.PI / 2;
  let paths = "";
  items.forEach((it, i) => {
    const a1 = a0 + (it.value / total) * Math.PI * 2;
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${palette[i % palette.length]}"><title>${esc(it.name)}: ${it.value}%</title></path>`;
    a0 = a1;
  });
  const legend = items.map((it, i) =>
    `<span><i style="background:${palette[i % palette.length]}"></i>${esc(it.name)} — <strong>${it.value}%</strong></span>`).join("");
  return `<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
    <svg class="chart" style="max-width:${size}px" viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart of shares">${paths}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" style="font-size:22px;font-weight:800;fill:#16233a">${esc(centre.value)}</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" style="font-size:12px;fill:#66748e">${esc(centre.label)}</text></svg>
    <div class="legend" style="flex-direction:column;gap:6px;align-items:flex-start">${legend}</div></div>`;
}

// Horizontal bars for the age pyramid / shares: label, bar, value.
export function hbarList(items, maxValue) {
  const max = maxValue || Math.max(...items.map((i) => i.value));
  return items.map((it) => {
    const pct = Math.max(2, (it.value / max) * 100);
    return `<div style="display:grid;grid-template-columns:150px 1fr 64px;gap:10px;align-items:center;margin:9px 0">
      <span style="font-size:14px">${esc(it.name)}</span>
      <span style="background:#e8edf3;border-radius:6px;height:18px;display:block;overflow:hidden"><span style="display:block;height:100%;width:${pct.toFixed(1)}%;background:#0e7c6b;border-radius:6px"></span></span>
      <strong style="text-align:right;font-variant-numeric:tabular-nums">${it.value}%</strong></div>`;
  }).join("");
}
