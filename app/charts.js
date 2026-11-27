// Small SVG chart builders for the DanaRumah budget site. Pure functions: data
// in, an SVG string out. No libraries, no network, deterministic.

export function fmt(value, decimals = 0) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

// Donut chart with a centre total.
export function donutChart({ parts, size = 200, centreLabel = '', centreValue = '' }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  let angle = -90;
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img">`;
  for (const p of parts) {
    if (p.value <= 0) continue;
    const frac = p.value / total;
    const a0 = (angle * Math.PI) / 180;
    const a1 = ((angle + frac * 360) * Math.PI) / 180;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    s += `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${p.colour}"/>`;
    angle += frac * 360;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${r - 34}" fill="#ffffff"/>`;
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="11" fill="#64748b">${esc(centreLabel)}</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">${esc(centreValue)}</text>`;
  return s + '</svg>';
}

// Vertical bars, one value per label, with value labels on top.
export function barChart({ labels, values, colours, colour = '#0f766e', height = 220, decimals = 0, title = '' }) {
  const w = 640;
  const h = height;
  const padL = 56;
  const padR = 14;
  const padT = 24;
  const padB = 30;
  const max = Math.max(...values);
  const hi = max * 1.15;
  const slot = (w - padL - padR) / labels.length;
  const bw = Math.min(64, slot * 0.6);
  const y = (v) => padT + ((hi - v) * (h - padT - padB)) / hi;
  const ticks = niceTicks(0, hi, 4);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmt(t, decimals)}</text>`;
  }
  values.forEach((v, i) => {
    const cx = padL + slot * i + slot / 2;
    const fill = colours ? colours[i] : colour;
    s += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y(v).toFixed(1)}" width="${bw}" height="${(y(0) - y(v)).toFixed(1)}" rx="3" fill="${fill}"/>`;
    s += `<text x="${cx}" y="${(y(v) - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${fmt(v, decimals)}</text>`;
    s += `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748b">${esc(labels[i])}</text>`;
  });
  return s + '</svg>';
}

// Line chart for a growing balance, with a dashed target line.
export function growthChart({ values, target, height = 220, title = '' }) {
  const w = 640;
  const h = height;
  const padL = 56;
  const padR = 14;
  const padT = 14;
  const padB = 30;
  const max = Math.max(target * 1.05, ...values);
  const y = (v) => padT + ((max - v) * (h - padT - padB)) / max;
  const x = (i) => padL + (i * (w - padL - padR)) / (values.length - 1);
  const ticks = niceTicks(0, max, 4);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmt(t)}</text>`;
  }
  s += `<line x1="${padL}" y1="${y(target)}" x2="${w - padR}" y2="${y(target)}" stroke="#b91c1c" stroke-width="1.5" stroke-dasharray="6 4"/>`;
  s += `<text x="${w - padR}" y="${y(target) - 6}" text-anchor="end" font-size="11" font-weight="700" fill="#b91c1c">Target AR ${fmt(target)}</text>`;
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  s += `<polyline points="${points}" fill="none" stroke="#15803d" stroke-width="2.5" stroke-linejoin="round"/>`;
  values.forEach((v, i) => {
    if (i % Math.ceil(values.length / 6) === 0 || i === values.length - 1) {
      s += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#ffffff" stroke="#15803d" stroke-width="2"/>`;
    }
  });
  s += `<text x="${padL}" y="${h - 8}" font-size="11" fill="#64748b">Now</text>`;
  s += `<text x="${w - padR}" y="${h - 8}" text-anchor="end" font-size="11" fill="#64748b">${values.length - 1} months</text>`;
  return s + '</svg>';
}
