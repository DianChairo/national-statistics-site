// Small dependency-free SVG charts. Each function returns an SVG string drawn from plain data,
// with axis labels and value labels so a chart still reads when shrunk into a screenshot.

const W = 640;
const H = 300;
const PAD = { top: 18, right: 16, bottom: 34, left: 46 };

function scaleLinear(domainMin, domainMax, rangeMin, rangeMax) {
  const span = domainMax - domainMin || 1;
  return (v) => rangeMin + ((v - domainMin) / span) * (rangeMax - rangeMin);
}

export function lineChart(points, { unit = '', colour = '#0f766e' } = {}) {
  const values = points.map((p) => p.value);
  let min = Math.min(...values, 0);
  let max = Math.max(...values);
  if (min === max) max = min + 1;
  const padY = (max - min) * 0.12;
  min -= padY; max += padY;
  const x = scaleLinear(points[0].year, points[points.length - 1].year, PAD.left, W - PAD.right);
  const y = scaleLinear(min, max, H - PAD.bottom, PAD.top);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.year).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points[points.length - 1].year).toFixed(1)},${y(Math.max(min, 0)).toFixed(1)} L${x(points[0].year).toFixed(1)},${y(Math.max(min, 0)).toFixed(1)} Z`;
  const dots = points.map((p) => `<circle cx="${x(p.year).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="3.5" fill="${colour}"><title>${p.year}: ${p.value}${unit}</title></circle>`).join('');
  const labels = points.filter((_, i) => i % 2 === 0 || i === points.length - 1)
    .map((p) => `<text x="${x(p.year).toFixed(1)}" y="${H - 10}" class="axis" text-anchor="middle">${p.year}</text>`).join('');
  const last = points[points.length - 1];
  const zeroY = min < 0 ? `<line x1="${PAD.left}" x2="${W - PAD.right}" y1="${y(0)}" y2="${y(0)}" class="zero"/>` : '';
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart, latest value ${last.value}${unit} in ${last.year}">
  <path d="${area}" fill="${colour}" opacity="0.12"/><path d="${line}" fill="none" stroke="${colour}" stroke-width="3" stroke-linejoin="round"/>${zeroY}${dots}${labels}
  <text x="${x(last.year).toFixed(1)}" y="${(y(last.value) - 12).toFixed(1)}" class="last" text-anchor="end">${last.value}${unit}</text>
</svg>`;
}

export function barChart(rows, { unit = '', colour = '#e4572e' } = {}) {
  const rowH = 34;
  const height = rows.length * rowH + 12;
  const max = Math.max(...rows.map((r) => r.share ?? r.value));
  const bars = rows.map((r, i) => {
    const v = r.share ?? r.value;
    const w = Math.max(2, (v / max) * 330);
    const yy = 8 + i * rowH;
    return `<text x="0" y="${yy + 16}" class="bar-label">${r.name}</text><rect x="178" y="${yy}" width="${w.toFixed(1)}" height="20" rx="4" fill="${colour}"/><text x="${(186 + w).toFixed(1)}" y="${yy + 15}" class="bar-value">${v}${unit}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${height}" role="img" aria-label="Bar chart">${bars}</svg>`;
}

export function shareBar(parts) {
  let acc = 0;
  const segs = parts.map((p) => {
    const w = (p.share / 100) * W;
    const seg = `<rect x="${acc.toFixed(1)}" y="6" width="${Math.max(0, w - 2).toFixed(1)}" height="34" rx="5" fill="${p.colour}"><title>${p.name}: ${p.share}%</title></rect>`;
    acc += w;
    return seg;
  }).join('');
  const legend = parts.map((p, i) => `<text x="${(i % 3) * 214}" y="66" class="bar-label"><tspan fill="${p.colour}">■</tspan> ${p.name} — ${p.share}%</text>`).join('');
  return `<svg viewBox="0 0 ${W} 76" role="img" aria-label="Population by age group">${segs}${legend}</svg>`;
}
