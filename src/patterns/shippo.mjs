import { fill, line, circle } from '../shapes.mjs';
const r = 34, draw = [];
const lens = (x0, y0, x1, y1) => `M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}A${r} ${r} 0 0 1 ${x0} ${y0}Z`;
for (const l of [[r, 0, 0, r], [r, 0, 2 * r, r], [0, r, r, 2 * r], [2 * r, r, r, 2 * r]]) draw.push(line(lens(...l), 0, 2, { fill: 1 }));
for (const [x, y] of [[0, 0], [r, r]]) draw.push(fill(circle(x, y, 4.5), 2, { step: 1 }));
export default { id: 'shippo', name: 'Shippo', native: '七宝', origin: 'Japan', region: 'East Asia', craft: 'textile printing', make: 'print', w: 2 * r, h: 2 * r, palette: ['#7b2d3b', '#f3e3d3', '#e2a9a1'], about: 'Circles that overlap by a quarter, so every circle holds four petals.', source: 'https://ja.wikipedia.org/wiki/七宝紋', draw };
