import { line, fill, poly, rect } from '../shapes.mjs';
const w = 176, h = 188, c = w / 2, draw = [];
const put = (pts, col, step) => draw.push(line(poly(pts), 1, 5, { fill: col, step, miter: true }));
const steps = (k, y0, d, n) => { const p = []; for (let i = 0; i < n; i++) p.push([c - k + i * d, y0 - i * d * 1.1], [c - k + i * d, y0 - (i + 1) * d * 1.1]); return [...p, ...p.map(([x, y]) => [2 * c - x, y]).reverse()]; };
put([[-8, 0], [w + 8, 0], [w + 8, 22], [-8, 22]], 3, 0);
for (let i = 0; i < 4; i++) put([[i * 44, 22], [i * 44 + 44, 22], [i * 44 + 22, 48]], [4, 2][i % 2], 1);
put([[-8, h - 22], [w + 8, h - 22], [w + 8, h], [-8, h]], 5, 0);
put(steps(80, h - 22, 16, 5), 2, 1); put(steps(60, h - 22, 15, 4), 4, 2); put(steps(38, h - 22, 13, 3), 3, 3); put([[c - 14, h - 22], [c - 14, h - 44], [c + 14, h - 44], [c + 14, h - 22]], 0, 4);
export default { id: 'ndebele', name: 'Ndebele wall', native: 'Ndebele', origin: 'South Africa', region: 'Africa', craft: 'house painting', make: 'lay', w: w, h: h, palette: ['#f7f3ea', '#111111', '#1f6fb2', '#e23b2e', '#f4b81c', '#2f9e5b'], about: 'Flat, bright shapes inside heavy black outlines, painted freehand by women on their homes.', source: 'https://en.wikipedia.org/wiki/Ndebele_house_painting', draw };
