import { line, poly } from '../shapes.mjs';
const s = 112, h = s * Math.sqrt(3) / 2, draw = [];
const tri = (x, y, k, c, step) => { const q = k * Math.sqrt(3) / 2; draw.push(line(poly([[x, y], [x + k / 2, y + q], [x - k / 2, y + q]]), 0, 1.6, { fill: c, step, miter: true })); };
const split = (x, y, k, n, c) => { if (!n) return tri(x, y, k, n === 0 ? c : 3, 1); const q = k * Math.sqrt(3) / 4; split(x, y, k / 2, n - 1, c); split(x - k / 4, y + q, k / 2, n - 1, c); split(x + k / 4, y + q, k / 2, n - 1, c); };
const down = (x, y, k, c) => { const q = k * Math.sqrt(3) / 2; draw.push(line(poly([[x - k / 2, y], [x + k / 2, y], [x, y + q]]), 0, 2, { fill: c })); };
[[s / 2, 0, 1], [s * 1.5, 0, 2], [0, h, 2], [s, h, 1]].forEach(([x, y, c]) => split(x, y, s, 3, c));
[[s, 0, 3], [0, 0, 3], [s / 2, h, 3], [s * 1.5, h, 3]].forEach(([x, y, c]) => { const k = s * .5; down(x, y + h * .167, k, c); });
export default { id: 'cosmatesque', name: 'Cosmatesque', native: 'Opus alexandrinum', origin: 'Rome, Italy', region: 'Europe', craft: 'marble inlay', make: 'lay', w: 2 * s, h: 2 * h, palette: ['#efe6d6', '#7d1f2b', '#2c5a47', '#d9a441'], about: 'Triangles inside triangles, cut from old porphyry and serpentine for church floors.', source: 'https://en.wikipedia.org/wiki/Cosmatesque', draw };
