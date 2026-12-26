import { fill, line, circle, polar } from '../shapes.mjs';
const s = 132, draw = [], dot = (x, y, c, k = 1, step = 0) => draw.push(line(circle(x, y, 2.9 * k), c, 2 * k, { step }));
for (let i = 0; i < 6; i++) for (const [a, b] of [[1, 1], [1, -1]]) dot(i * s / 6, (b > 0 ? i : 6 - i) * s / 6 % s, 1);
for (const [x, y] of [[s / 2, 0], [0, s / 2]]) { dot(x, y, 2, 1.5, 1); for (let i = 0; i < 8; i++) dot(...polar(x, y, 15, i * 45), 1, 1, 1); for (let i = 0; i < 14; i++) dot(...polar(x, y, 28, i * 360 / 14), 2, .9, 2); }
draw.splice(6, 1);
export default { id: 'bandhani', name: 'Bandhani', native: 'બાંધણી', origin: 'Gujarat and Rajasthan, India', region: 'South Asia', craft: 'tie-dye', make: 'print', w: s, h: s, palette: ['#b3122a', '#fff1d6', '#f7b32b'], about: 'Pinches of cloth are tied with thread before dyeing, and each knot leaves a ring.', source: 'https://en.wikipedia.org/wiki/Bandhani', draw };
