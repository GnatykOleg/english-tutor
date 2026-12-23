import { esc } from './util.js';

// Horizontal bar chart. data: [[label, value], ...]
export function barChart(data, { unit = '', max, color = '#6c5ce7', title = '' } = {}) {
  const top = max ?? Math.max(...data.map((d) => d[1]), 1);
  const rowH = 34;
  const labelW = 90;
  const W = 560;
  const barW = W - labelW - 70;
  const H = data.length * rowH + 8;
  const rows = data
    .map(([label, v], i) => {
      const y = i * rowH + 4;
      const w = Math.max(2, (v / top) * barW);
      return `
        <text x="${labelW - 8}" y="${y + 19}" text-anchor="end">${esc(label)}</text>
        <rect x="${labelW}" y="${y + 4}" width="${barW}" height="20" rx="10" fill="#efecff"/>
        <rect x="${labelW}" y="${y + 4}" width="${w}" height="20" rx="10" fill="${color}"><animate attributeName="width" from="0" to="${w}" dur=".6s" fill="freeze"/></rect>
        <text x="${labelW + barW + 8}" y="${y + 19}" font-weight="700">${esc(v)}${esc(unit)}</text>`;
    })
    .join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">${rows}</svg>`;
}

// Simple past / now / future timeline. marks: [[label, 'past'|'now'|'future'], ...]
export function timelineChart(marks, { title = '' } = {}) {
  const W = 560;
  const H = 120;
  const step = (W - 80) / (marks.length - 1);
  const colors = { past: '#3b82f6', now: '#e17055', future: '#20b26b' };
  const dots = marks
    .map(([label, kind], i) => {
      const x = 40 + i * step;
      const r = kind === 'now' ? 13 : 9;
      return `
        <circle cx="${x}" cy="60" r="${r}" fill="${colors[kind]}"/>
        <text x="${x}" y="95" text-anchor="middle">${esc(label)}</text>
        <text x="${x}" y="30" text-anchor="middle" fill="${colors[kind]}" font-weight="700">${kind}</text>`;
    })
    .join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">
    <line x1="20" y1="60" x2="${W - 20}" y2="60" stroke="#c9c4f2" stroke-width="4" stroke-linecap="round"/>${dots}</svg>`;
}

export function renderChart(chart) {
  if (!chart) return '';
  const body = chart.type === 'timeline'
    ? timelineChart(chart.marks, { title: chart.title })
    : barChart(chart.data, { unit: chart.unit, title: chart.title });
  return `
    <section class="card" style="margin-top:16px">
      <h3>📊 ${esc(chart.title)}</h3>
      ${body}
      ${chart.note ? `<p class="muted">${esc(chart.note)}</p>` : ''}
      <p class="sources muted">Source: <a href="${esc(chart.source.url)}" target="_blank" rel="noopener">${esc(chart.source.text)}</a> · ${esc(chart.source.license)}</p>
    </section>`;
}
