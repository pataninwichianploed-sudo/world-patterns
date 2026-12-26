import { fill, circle } from '../shapes.mjs';
const r = 40, dy = r / 2, draw = [];
[[0, 0], [r, dy]].forEach(([x, y]) => [[1, 1], [.86, 0], [.68, 1], [.54, 0], [.36, 1], [.22, 0]].forEach(([k, c]) => draw.push(fill(circle(x, y + r, r * k), c, { row: y, step: y ? 1 : 0 }))));
export default { id: 'seigaiha', name: 'Seigaiha', native: '青海波', origin: 'Japan', region: 'East Asia', craft: 'textile printing', make: 'print', stack: true, w: r * 2, h: dy * 2, palette: ['#0b4f6c', '#f4efe6'], about: 'Overlapping arcs that read as waves on a calm sea.', source: 'https://ja.wikipedia.org/wiki/青海波', draw };
