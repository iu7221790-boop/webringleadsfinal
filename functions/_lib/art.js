// Block illustrations drawn in code. Seen from above at an angle, a cube has the outline of a hexagon,
// so everything here is the same shape as the hero grid. Colours come from CSS (.t top, .l left, .r right).
const K = 0.8660254, n1 = (v) => +v.toFixed(1);

function scene(unit, bounds) {
  let out = '', x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const pt = (x, y, z) => { const a = n1((x - y) * unit * K), b = n1((x + y) * unit * 0.5 - z * unit); x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); return a + ' ' + b; };
  const poly = (ps) => 'M' + ps.map((p) => pt(...p)).join('L') + 'Z';
  const path = (c, d, a = '') => (d ? `<path class="${c}" d="${d}"${a}/>` : '');
  const s = {
    add(h) { out += h; return s; }, poly, path,
    faces(x, y, z, w, d, h) {
      return { t: poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]), l: poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]), r: poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]) };
    },
    block(x, y, z, w, d, h) { const f = s.faces(x, y, z, w, d, h); return path('l', f.l) + path('r', f.r) + path('t', f.t); },
    // one storey with windows; some are lit
    floor(x, y, z, w, d, h, seed, lit, at) {
      let dim = '', on = ''; const a = z + h * 0.24, b = z + h * 0.76;
      const nw = Math.max(2, Math.round(w * 1.7)), nd = Math.max(2, Math.round(d * 1.7));
      const put = (i, p) => { const k = (seed * 7 + i * 5) % 11; if (k < lit) on += poly(p); if (k >= lit || at != null) dim += poly(p); };
      for (let i = 0; i < nw; i++) { const u = x + (w * (i + 0.22)) / nw, v = x + (w * (i + 0.78)) / nw; put(i, [[u, y + d, a], [v, y + d, a], [v, y + d, b], [u, y + d, b]]); }
      for (let i = 0; i < nd; i++) { const u = y + (d * (i + 0.22)) / nd, v = y + (d * (i + 0.78)) / nd; put(i + 4, [[x + w, u, a], [x + w, v, a], [x + w, v, b], [x + w, u, b]]); }
      return s.block(x, y, z, w, d, h) + path('wi', dim) + (at == null ? path('li', on) : `<g class="q" style="--s:${at.toFixed(2)}">${path('li', on)}</g>`);
    },
    svg(cls, pad = 6) { const [a, b, c, d] = bounds || [x0 - pad, y0 - pad, x1 - x0 + pad * 2, y1 - y0 + pad * 2]; return `<svg class="art ${cls}" viewBox="${n1(a)} ${n1(b)} ${n1(c)} ${n1(d)}" aria-hidden="true">${out}</svg>`; },
  };
  return s;
}
const g = (start, lift, body) => `<g class="f" style="--s:${start.toFixed(3)};--n:${lift}">${body}</g>`;

function tower(s, [x, y, w, d, floors], h, t0, span, lit) {
  let r = ''; for (let i = 0; i < floors; i++) r += g(t0 + (span * i) / 10, i, s.floor(x, y, i * h, w, d, h * 0.9, i * 3 + x * 2 + y, lit)); return r;
}

// Corporate: office towers that stack floor by floor
export function offices() {
  const s = scene(30);
  s.add(`<g class="gr">${s.block(-0.6, -0.6, -0.35, 8.4, 8.4, 0.35)}</g>`);
  [[0.6, 0.6, 2.8, 2.8, 10, 0], [4.4, 0.6, 2.4, 2.8, 6, 0.1], [0.6, 4.4, 2.8, 2.4, 4, 0.16], [4.6, 4.6, 2, 2, 2, 0.24]].forEach(([x, y, w, d, n, t]) => s.add(tower(s, [x, y, w, d, n], 0.86, t, 0.55, 4)));
  return s.svg('a-off');
}

// Ecommerce: parcels that drop onto a pile
export function parcels() {
  const s = scene(40), T = 1.55;
  const box = (x, y, z, w, d, h) => {
    const m = y + d * 0.4, n = y + d * 0.6;
    return s.block(x, y, z, w, d, h) + s.path('tp', s.poly([[x, m, z + h], [x + w, m, z + h], [x + w, n, z + h], [x, n, z + h]]) + s.poly([[x + w, m, z + h], [x + w, n, z + h], [x + w, n, z + h * 0.62], [x + w, m, z + h * 0.62]]))
      + s.path('lb', s.poly([[x + w * 0.58, y + d, z + h * 0.2], [x + w * 0.88, y + d, z + h * 0.2], [x + w * 0.88, y + d, z + h * 0.52], [x + w * 0.58, y + d, z + h * 0.52]]));
  };
  s.add(`<g class="gr">${s.block(-0.7, -0.7, -0.3, 6.6, 6.6, 0.3)}</g>`);
  [[0, 0, 0, 2, 2, T], [2.1, 0, 0, 2, 2, T], [0, 2.1, 0, 2, 2, T], [2.1, 2.1, 0, 2, 2, T], [0.1, 0.1, T, 1.9, 1.9, T], [2.1, 0.2, T, 1.7, 1.7, 1.2], [0.2, 2.1, T, 1.7, 1.9, T], [0.3, 0.4, T * 2, 1.5, 1.5, 1.1], [4.5, 0.5, 0, 1.1, 1.5, 1], [4.5, 2.6, 0, 1.2, 1.2, 1.2], [1.2, 4.5, 0, 1.7, 1.1, 0.9]]
    .forEach((b, i) => s.add(g(i * 0.05, Math.round(b[2] / T) + 1, box(...b))));
  return s.svg('a-par');
}

// Process: one site that is drawn, framed, built and lit as the page scrolls.
// --w on the section runs from 0 to 4 (one unit per step); --s on each part says when it arrives.
export function site() {
  const s = scene(34), H = 0.86, G = 9.6;
  const q = (cls, at, body) => `<g class="q ${cls}" style="--s:${at.toFixed(2)}">${body}</g>`;
  const line = (a, b, at) => `<path class="gd q" pathLength="1" style="--s:${at.toFixed(2)}" d="${s.poly([a, b]).replace('Z', '')}"/>`;
  s.add(`<g class="gr">${s.block(0, 0, -0.35, G, G, 0.35)}</g>`);
  for (let i = 1; i < 12; i++) { const v = (i * G) / 12; s.add(line([0, v, 0], [G, v, 0], i * 0.045) + line([v, G, 0], [v, 0, 0], 0.12 + i * 0.045)); }
  // x, y, width, depth, floors, step it belongs to, delay
  const T = [[0.8, 0.8, 1.6, 1.6, 2, 3, 0.3], [3.2, 0.8, 1.6, 1.4, 3, 3, 0.4], [5.6, 0.8, 1.6, 1.4, 2, 3, 0.5], [0.8, 3.2, 1.4, 1.6, 3, 3, 0.45], [2.8, 2.8, 2.6, 2.6, 9, 2, 0], [6.1, 2.8, 1.8, 2.6, 5, 2, 0.12], [0.8, 5.6, 1.4, 1.6, 2, 3, 0.6], [2.8, 6.1, 2.6, 1.8, 3, 2, 0.2], [6.2, 6.2, 1.7, 1.7, 2, 3, 0.7], [8.3, 3.2, 0.8, 1.6, 1, 3, 0.75], [3.2, 8.3, 1.6, 0.8, 1, 3, 0.8]];
  const main = T.filter((t) => t[5] === 2);
  main.forEach(([x, y, w, d], i) => s.add(q('fo', 0.5 + i * 0.12, s.path('ft', s.poly([[x, y, 0], [x + w, y, 0], [x + w, y + d, 0], [x, y + d, 0]])))));
  T.forEach(([x, y, w, d, n, step, late]) => {
    if (step === 2) for (let i = 0; i < n; i++) { const f = s.faces(x, y, i * H, w, d, H); s.add(q('wf', 1 + late + i * 0.075, s.path('wr', f.l + f.r + f.t))); }
    for (let i = 0; i < n; i++) s.add(q('fl', step === 2 ? 2 + late + i * 0.08 : 3 + late * 0.7 + i * 0.06, s.floor(x, y, i * H, w, d, H * 0.9, i * 3 + x * 2 + y, 7, 3.1 + (((i * 5 + x * 3 + y * 7) % 9) / 9) * 0.6 + (step === 3 ? 0.15 : 0))));
  });
  return s.svg('a-site', 10);
}

// Small drawings that sit inside a sentence
export function chip(kind) {
  const s = scene(10);
  if (kind === 'store') { s.add(s.block(0, 0, 0, 3, 3, 2.6) + s.path('tp', s.poly([[0, 1.15, 2.6], [3, 1.15, 2.6], [3, 1.85, 2.6], [0, 1.85, 2.6]]) + s.poly([[3, 1.15, 2.6], [3, 1.85, 2.6], [3, 1.85, 1.6], [3, 1.15, 1.6]]))); }
  else for (let i = 0; i < 3; i++) s.add(s.floor(0, 0, i * 1.2, 2.6, 2.6, 1.08, i * 3, 5));
  return s.svg('chip', 1);
}

// Still version of the hero: the block with lit tiles around it
export function honeycomb() {
  const W = 46, R = W / Math.sqrt(3), hex = (x, y, r) => 'M' + [0, 1, 2, 3, 4, 5].map((i) => { const t = Math.PI / 6 + (i * Math.PI) / 3; return n1(x + r * Math.cos(t)) + ' ' + n1(y + r * Math.sin(t)); }).join('L') + 'Z';
  const lv = ['', '', '', '', '']; let edge = ['', '', ''];
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) {
    const x = i * W + (j & 1 ? W / 2 : 0), y = j * W * K, d = Math.hypot(x, y); if (d < 50 || d > 262) continue;
    const v = (1 - d / 262) * (0.55 + 0.45 * Math.abs(Math.sin(i * 12.9 + j * 78.2))); lv[Math.min(4, Math.floor(v * 6))] += hex(x, y, R - 1); edge[Math.min(2, Math.floor((1 - d / 262) * 3.4))] += hex(x, y, R - 0.5);
  }
  const c = 74, p = (i) => { const t = Math.PI / 6 + 0.18 + (i * Math.PI) / 3; return n1(c * Math.cos(t)) + ' ' + n1(c * Math.sin(t)); };
  return `<svg class="art a-hc" viewBox="-262 -262 524 524" aria-hidden="true">${lv.map((d, i) => (d ? `<path class="hf" opacity="${n1(i * 0.7 + 0.2) / 10}" d="${d}"/>` : '')).join('')}${edge.map((d, i) => `<path class="hs" opacity="${[0.07, 0.2, 0.42][i]}" d="${d}"/>`).join('')}<path class="c1" d="M0 0L${p(3)}L${p(4)}L${p(5)}Z"/><path class="c2" d="M0 0L${p(5)}L${p(0)}L${p(1)}Z"/><path class="c3" d="M0 0L${p(1)}L${p(2)}L${p(3)}Z"/></svg>`;
}
