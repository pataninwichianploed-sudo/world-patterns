// Small helpers for writing patterns. Everything becomes an SVG path with absolute commands.
const r = n => Math.round(n * 100) / 100;
const TAU = Math.PI * 2;

/** One layer of a pattern. `fill` and `stroke` are palette indexes. `step` says when it is made (0 first). */
export const shape = (d, o = {}) => ({ d, step: 0, ...o });
export const fill = (d, color, o) => shape(d, { fill: color, ...o });
export const line = (d, color, width = 2, o) => shape(d, { stroke: color, width, ...o });

export const poly = pts => 'M' + pts.map(p => `${r(p[0])} ${r(p[1])}`).join('L') + 'Z';
export const path = pts => 'M' + pts.map(p => `${r(p[0])} ${r(p[1])}`).join('L');
export const rect = (x, y, w, h) => `M${r(x)} ${r(y)}H${r(x + w)}V${r(y + h)}H${r(x)}Z`;
export const circle = (x, y, q) => `M${r(x - q)} ${r(y)}A${r(q)} ${r(q)} 0 1 1 ${r(x + q)} ${r(y)}A${r(q)} ${r(q)} 0 1 1 ${r(x - q)} ${r(y)}Z`;
export const arc = (x0, y0, q, x1, y1, sweep = 1, large = 0) => `M${r(x0)} ${r(y0)}A${r(q)} ${r(q)} 0 ${large} ${sweep} ${r(x1)} ${r(y1)}`;
export const curve = (...p) => `M${r(p[0])} ${r(p[1])}C${p.slice(2).map(r).join(' ')}`;
export const polar = (x, y, q, deg) => [x + q * Math.cos(deg * TAU / 360), y + q * Math.sin(deg * TAU / 360)];
export const ngon = (x, y, q, n, turn = 0) => Array.from({ length: n }, (_, i) => polar(x, y, q, turn + i * 360 / n));
export const star = (x, y, outer, inner, n, turn = 0) => Array.from({ length: n * 2 }, (_, i) => polar(x, y, i % 2 ? inner : outer, turn + i * 180 / n));

/** A petal (pointed oval) from one point to another. `fat` is its half width compared with its length. */
export function petal(x0, y0, x1, y1, fat = 0.25) {
  const nx = -(y1 - y0) * fat, ny = (x1 - x0) * fat, a = 0.5;
  const mx = x0 + (x1 - x0) * a, my = y0 + (y1 - y0) * a, k = 4 / 3;
  return `M${r(x0)} ${r(y0)}Q${r(mx + nx * k * 1.5)} ${r(my + ny * k * 1.5)} ${r(x1)} ${r(y1)}Q${r(mx - nx * k * 1.5)} ${r(my - ny * k * 1.5)} ${r(x0)} ${r(y0)}Z`;
}

/** An ellipse turned by `deg`. */
export function oval(x, y, a, b, deg = 0) {
  const c = Math.cos(deg * TAU / 360), s = Math.sin(deg * TAU / 360), p = (u, v) => `${r(x + u * c - v * s)} ${r(y + u * s + v * c)}`, k = 0.5523;
  return `M${p(a, 0)}C${p(a, b * k)} ${p(a * k, b)} ${p(0, b)}C${p(-a * k, b)} ${p(-a, b * k)} ${p(-a, 0)}C${p(-a, -b * k)} ${p(-a * k, -b)} ${p(0, -b)}C${p(a * k, -b)} ${p(a, -b * k)} ${p(a, 0)}Z`;
}

/**
 * A pattern drawn on squared paper. `rows` are strings; `key` maps a character to a palette index.
 * kind: 'square' (weaving, tiles), 'knit' (V stitches) or 'cross' (cross stitch).
 */
export function cells(rows, key, size, { kind = 'square', height = size, x: ox = 0, y: oy = 0 } = {}) {
  const out = [];
  rows.forEach((row, j) => {
    const by = new Map();
    for (let i = 0; i < row.length; i++) {
      const c = key[row[i]];
      if (c === undefined) continue;
      const x = ox + i * size, y = oy + j * height;
      let d;
      if (kind === 'square') { let n = 1; while (row[i + n] === row[i]) n++; d = rect(x, y, n * size, height); i += n - 1; }
      else if (kind === 'knit') {
        const w = size, h = height, m = x + w / 2, t = 0.04 * w;
        d = poly([[x + t, y - h * .28], [m - t, y + h * .42], [m - t, y + h * 1.06], [x + t, y + h * .36]]) + poly([[x + w - t, y - h * .28], [m + t, y + h * .42], [m + t, y + h * 1.06], [x + w - t, y + h * .36]]);
      } else d = path([[x + size * .16, y + height * .16], [x + size * .84, y + height * .84]]) + path([[x + size * .84, y + height * .16], [x + size * .16, y + height * .84]]);
      by.set(c, (by.get(c) ?? '') + d);
    }
    for (const [c, d] of by) out.push(kind === 'cross' ? line(d, c, size * .26, { step: j, crisp: false }) : fill(d, c, { step: j, crisp: kind === 'square' }));
  });
  return out;
}
export const mirror = s => s + [...s].reverse().slice(1).join('');

/**
 * A knot: one or more lines that walk between the cells of a grid (kolam, Celtic knotwork).
 * right[j][i] and down[j][i] are '1' where a cell is open to the next one, so that lines cross there,
 * and '0' where the line turns back. Returns the strand pieces and the crossings.
 */
export function knot(right, down, s, turn = .74) {
  const rows = right.length, cols = right[0].length, strands = [], crossings = [], dots = [], port = { E: [1, 0], W: [-1, 0], S: [0, 1], N: [0, -1] };
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = (i + .5) * s, y = (j + .5) * s, h = s / 2;
    const open = { E: right[j][i], W: right[j][(i + cols - 1) % cols], S: down[j][i], N: down[(j + rows - 1) % rows][i] };
    dots.push([x, y]);
    if (open.E === '1') crossings.push([x + h, y, 1]);
    if (open.S === '1') crossings.push([x, y + h, -1]);
    const end = (k, o) => { const [u, v] = port[k], [p, q] = port[o], R = open[k] === '1' ? h : h * turn, e = [x + u * R, y + v * R]; return open[k] === '1' ? [e, [e[0] + (p - u) * h * .36, e[1] + (q - v) * h * .36]] : [e, [e[0] + p * h * .43, e[1] + q * h * .43]]; };
    for (const [a, b] of ['NE', 'ES', 'SW', 'WN']) { const [p0, c0] = end(a, b), [p1, c1] = end(b, a); strands.push(curve(...p0, ...c0, ...c1, ...p1)); }
  }
  return { strands, crossings, dots };
}
/** Repeatable "random" numbers, for hand-made irregularity that is the same every time. */
export function rng(seed) { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** Builds squared-paper rows from a function of column and row. */
export const grid = (cols, rows, f) => Array.from({ length: rows }, (_, j) => Array.from({ length: cols }, (_, i) => f(i, j)).join(''));
