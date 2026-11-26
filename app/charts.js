// Small inline-SVG chart builders. No libraries, no network: every chart is drawn
// from the numbers in data.js into an <svg> string the page inserts.

function niceMax(values) {
  const top = Math.max(...values);
  const step = 10 ** Math.floor(Math.log10(top));
  return Math.ceil(top / step) * step;
}

function niceMin(values) {
  const bottom = Math.min(...values);
  if (bottom >= 0) return 0;
  const step = 10 ** Math.floor(Math.log10(Math.abs(bottom)));
  return Math.floor(bottom / step) * step;
}

// Vertical bar chart. labels: year strings, values: numbers, format: value -> label.
export function barChart(labels, values, format, { width = 640, height = 300, color = '#0f766e', highlight = -1 } = {}) {
  const padL = 56;
  const padB = 28;
  const padT = 30;
  const top = niceMax(values);
  const bottom = niceMin(values);
  const span = top - bottom || 1;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const slot = plotW / values.length;
  const barW = Math.min(54, slot * 0.62);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" xmlns="http://www.w3.org/2000/svg">`;
  for (let g = 0; g <= 4; g += 1) {
    const v = bottom + (span * g) / 4;
    const y = padT + plotH - ((v - bottom) / span) * plotH;
    out += `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${Math.round(v)}</text>`;
  }
  values.forEach((v, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const h = ((v - bottom) / span) * plotH;
    const y = padT + plotH - h;
    const fill = i === highlight ? '#d97706' : color;
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="4" fill="${fill}"/>`;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">${format(v)}</text>`;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#64748b">${labels[i]}</text>`;
  });
  return out + '</svg>';
}

// Horizontal bars for shares (age groups, provinces).
export function hbarChart(rows, { width = 640, color = '#0f766e' } = {}) {
  const rowH = 44;
  const height = rows.length * rowH + 16;
  const max = Math.max(...rows.map((r) => r.value));
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Horizontal bar chart" xmlns="http://www.w3.org/2000/svg">`;
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const w = ((r.value / max) * (width - 240)).toFixed(1);
    out += `<text x="0" y="${y + 17}" font-size="13" fill="#0f172a">${r.label}</text>`;
    out += `<rect x="150" y="${y}" width="${w}" height="24" rx="4" fill="${r.color || color}"/>`;
    out += `<text x="${158 + Number(w)}" y="${y + 17}" font-size="13" font-weight="700" fill="#0f172a">${r.text}</text>`;
  });
  return out + '</svg>';
}

// Line chart with dots, for series that cross zero (growth, inflation).
export function lineChart(labels, values, format, { width = 640, height = 300, color = '#0f766e' } = {}) {
  const padL = 56;
  const padB = 28;
  const padT = 30;
  const top = niceMax(values);
  const bottom = niceMin(values);
  const span = top - bottom || 1;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const px = (i) => padL + (plotW * i) / (values.length - 1);
  const py = (v) => padT + plotH - ((v - bottom) / span) * plotH;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart" xmlns="http://www.w3.org/2000/svg">`;
  for (let g = 0; g <= 4; g += 1) {
    const v = bottom + (span * g) / 4;
    const y = py(v);
    out += `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${Math.round(v)}</text>`;
  }
  if (bottom < 0 && top > 0) {
    out += `<line x1="${padL}" y1="${py(0)}" x2="${width - 12}" y2="${py(0)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>`;
  }
  const points = values.map((v, i) => `${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  out += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
  values.forEach((v, i) => {
    out += `<circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="4.5" fill="#fff" stroke="${color}" stroke-width="2.5"/>`;
    out += `<text x="${px(i).toFixed(1)}" y="${(py(v) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">${format(v)}</text>`;
    out += `<text x="${px(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#64748b">${labels[i]}</text>`;
  });
  return out + '</svg>';
}
